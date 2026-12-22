import React, { useState, useEffect } from 'react';
import Modal from '../../../shared/components/Modal';
import Button from '../../../shared/components/Button';
import { PosService } from '../services/posService';
import {
  Banknote,
  CreditCard,
  Ticket,
  ArrowLeftRight,
  UserCheck,
  Trash2,
  CheckCircle2,
  Loader2,
  XCircle,
  RefreshCw,
} from 'lucide-react';

const METODOS = [
  { id: 'EFECTIVO', label: 'Efectivo', icon: Banknote },
  { id: 'TARJETA_DEBITO', label: 'Tarjeta Débito', icon: CreditCard },
  { id: 'TARJETA_CREDITO', label: 'Tarjeta Crédito', icon: CreditCard },
  { id: 'TRANSFERENCIA', label: 'Transferencia', icon: ArrowLeftRight },
  { id: 'VALES', label: 'Vales', icon: Ticket },
  { id: 'CREDITO_CLIENTE', label: 'Crédito Cliente', icon: UserCheck },
];

const CobroModal = ({ isOpen, onClose, ticket, terminales = [], onCobroExitoso }) => {
  const totalTicket = Number(ticket?.total || 0);
  const [pagos, setPagos] = useState([]);
  const [metodo, setMetodo] = useState('EFECTIVO');
  const [monto, setMonto] = useState('');
  const [montoRecibido, setMontoRecibido] = useState('');
  const [referencia, setReferencia] = useState('');
  const [descuentoGlobalPct, setDescuentoGlobalPct] = useState(0);

  // Estado para Terminal de Pago
  const [terminalId, setTerminalId] = useState('');
  const [msi, setMsi] = useState(0);
  const [trxActiva, setTrxActiva] = useState(null);
  const [manualAuth, setManualAuth] = useState('');
  const [manualLast4, setManualLast4] = useState('');
  const [manualMarca, setManualMarca] = useState('VISA');
  const [terminalBusy, setTerminalBusy] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const totalConDesc = Math.max(0, Number((totalTicket * (1 - Number(descuentoGlobalPct || 0) / 100)).toFixed(2)));
  const totalPagado = pagos.reduce((acc, p) => acc + Number(p.monto), 0);
  const restante = Math.max(0, Number((totalConDesc - totalPagado).toFixed(2)));

  useEffect(() => {
    if (isOpen && ticket) {
      setPagos([]);
      setMetodo('EFECTIVO');
      setMonto(String(Number(ticket.total || 0).toFixed(2)));
      setMontoRecibido(String(Number(ticket.total || 0).toFixed(2)));
      setReferencia('');
      setDescuentoGlobalPct(0);
      setTrxActiva(null);
      setManualAuth('');
      setManualLast4('');
      setError(null);
      const defTerm = terminales.find((t) => t.es_default && t.activo) || terminales.find((t) => t.activo);
      setTerminalId(defTerm ? String(defTerm.clave) : '');
    }
  }, [isOpen, ticket, terminales]);

  useEffect(() => {
    setMonto(restante > 0 ? restante.toFixed(2) : '0.00');
    if (metodo === 'EFECTIVO') {
      setMontoRecibido(restante > 0 ? restante.toFixed(2) : '0.00');
    }
  }, [pagos.length, totalConDesc, metodo]);

  // Polling automático cuando hay una transacción API_CLOUD en PROCESANDO
  useEffect(() => {
    if (!trxActiva || trxActiva.estatus !== 'PROCESANDO') return;
    const interval = setInterval(async () => {
      try {
        const updated = await PosService.consultarEstadoTerminal(trxActiva.uuid_operacion);
        setTrxActiva(updated);
        if (updated.estatus === 'APROBADA') {
          agregarPagoDeTransaccion(updated);
        }
      } catch {
        // Silenciar error transitorio de polling
      }
    }, 2500);
    return () => clearInterval(interval);
  }, [trxActiva]);

  const terminalSeleccionada = terminales.find((t) => String(t.clave) === String(terminalId));
  const esTarjeta = metodo === 'TARJETA_DEBITO' || metodo === 'TARJETA_CREDITO';

  const agregarPagoDeTransaccion = (trx) => {
    const tipoTarjetaMetodo = trx.tipo_tarjeta === 'CREDITO' ? 'TARJETA_CREDITO' : metodo;
    setPagos((prev) => [
      ...prev,
      {
        metodo_pago: tipoTarjetaMetodo,
        monto: Number(trx.monto),
        monto_recibido: Number(trx.monto),
        referencia: trx.codigo_autorizacion || trx.referencia_externa,
        cve_terminal: trx.cve_terminal,
        cve_transaccion_terminal: trx.clave,
        labelExtra: `${trx.terminal?.nombre || 'Terminal'} (${trx.ultimos_4_digitos ? `****${trx.ultimos_4_digitos}` : 'Aprobada'})`,
      },
    ]);
    setTrxActiva(null);
    setManualAuth('');
    setManualLast4('');
  };

  const handleIniciarTerminal = async () => {
    setError(null);
    const montoNum = Number(monto);
    if (!montoNum || montoNum <= 0) {
      setError('El monto a cobrar en terminal debe ser mayor a cero.');
      return;
    }
    if (!terminalSeleccionada) {
      setError('Selecciona una terminal de pago.');
      return;
    }

    setTerminalBusy(true);
    try {
      const esManual = terminalSeleccionada.modo_integracion === 'MANUAL';
      const trx = await PosService.iniciarCobroTerminal({
        cve_terminal: terminalSeleccionada.clave,
        cve_ticket: ticket.clave,
        monto: montoNum,
        msi: metodo === 'TARJETA_CREDITO' ? Number(msi || 0) : 0,
        datos_manual: esManual && manualAuth
          ? {
              aprobado_directo: true,
              codigo_autorizacion: manualAuth,
              ultimos_4_digitos: manualLast4 || null,
              marca_tarjeta: manualMarca,
              tipo_tarjeta: metodo === 'TARJETA_CREDITO' ? 'CREDITO' : 'DEBITO',
            }
          : null,
      });

      if (trx.estatus === 'APROBADA') {
        agregarPagoDeTransaccion(trx);
      } else {
        setTrxActiva(trx);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setTerminalBusy(false);
    }
  };

  const handleConfirmarTerminal = async (aprobado = true) => {
    if (!trxActiva) return;
    setTerminalBusy(true);
    setError(null);
    try {
      const updated = await PosService.confirmarCobroTerminal(trxActiva.uuid_operacion, {
        aprobado,
        codigo_autorizacion: manualAuth || undefined,
        ultimos_4_digitos: manualLast4 || undefined,
        marca_tarjeta: manualMarca,
        tipo_tarjeta: metodo === 'TARJETA_CREDITO' ? 'CREDITO' : 'DEBITO',
      });
      if (updated.estatus === 'APROBADA') {
        agregarPagoDeTransaccion(updated);
      } else {
        setTrxActiva(null);
        setError('La transacción fue marcada como RECHAZADA.');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setTerminalBusy(false);
    }
  };

  const handleCancelarTerminal = async () => {
    if (!trxActiva) return;
    setTerminalBusy(true);
    try {
      await PosService.cancelarIntentoTerminal(trxActiva.uuid_operacion);
      setTrxActiva(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setTerminalBusy(false);
    }
  };

  const handleAgregarPagoSimple = () => {
    setError(null);
    const montoNum = Number(monto);
    if (!montoNum || montoNum <= 0) {
      setError('Ingresa un monto válido.');
      return;
    }
    const recibidoNum = metodo === 'EFECTIVO' ? Number(montoRecibido || montoNum) : montoNum;
    if (metodo === 'EFECTIVO' && recibidoNum < montoNum) {
      setError('El efectivo recibido no puede ser menor al monto aplicado.');
      return;
    }

    setPagos((prev) => [
      ...prev,
      {
        metodo_pago: metodo,
        monto: montoNum,
        monto_recibido: recibidoNum,
        referencia: referencia || null,
      },
    ]);
    setReferencia('');
  };

  const handleFinalizarVenta = async () => {
    setError(null);
    let pagosFinales = [...pagos];

    // Si aún no agrega pagos a la lista y el método actual no es tarjeta pendiente, permitir cobro directo en 1 clic
    if (pagosFinales.length === 0 && !esTarjeta) {
      const montoAplicado = totalConDesc;
      const recibido = metodo === 'EFECTIVO' ? Number(montoRecibido || montoAplicado) : montoAplicado;
      if (metodo === 'EFECTIVO' && recibido < montoAplicado) {
        setError('El efectivo recibido es menor al total a cobrar.');
        return;
      }
      pagosFinales = [
        {
          metodo_pago: metodo,
          monto: montoAplicado,
          monto_recibido: recibido,
          referencia: referencia || null,
        },
      ];
    }

    const suma = pagosFinales.reduce((a, p) => a + Number(p.monto), 0);
    if (Number(suma.toFixed(2)) < Number(totalConDesc.toFixed(2))) {
      setError(`Falta cubrir $${(totalConDesc - suma).toFixed(2)} para completar el cobro.`);
      return;
    }

    setSubmitting(true);
    try {
      const venta = await PosService.cobrarTicket(ticket.clave, {
        descuento_global_pct: Number(descuentoGlobalPct || 0),
        permitir_stock_negativo: true,
        pagos: pagosFinales.map((p) => ({
          metodo_pago: p.metodo_pago,
          monto: p.monto,
          monto_recibido: p.monto_recibido,
          referencia: p.referencia,
          cve_terminal: p.cve_terminal,
          cve_transaccion_terminal: p.cve_transaccion_terminal,
        })),
      });
      onCobroExitoso(venta);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const cambioPrevio =
    metodo === 'EFECTIVO'
      ? Math.max(0, Number(montoRecibido || 0) - Number(monto || 0))
      : pagos.reduce((a, p) => a + Math.max(0, Number(p.monto_recibido || p.monto) - Number(p.monto)), 0);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Cobrar Ticket ${ticket?.folio_ticket || ''}`} maxWidth="max-w-3xl">
      <div className="space-y-4">
        {/* Resumen Total */}
        <div className="grid grid-cols-3 gap-3 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5">
          <div>
            <div className="text-[11px] uppercase font-semibold text-slate-500">Total a Pagar</div>
            <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">${totalConDesc.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-[11px] uppercase font-semibold text-slate-500">Restante</div>
            <div className={`text-2xl font-bold ${restante > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
              ${restante.toFixed(2)}
            </div>
          </div>
          <div>
            <div className="text-[11px] uppercase font-semibold text-slate-500">Cambio</div>
            <div className="text-2xl font-bold text-emerald-600">${cambioPrevio.toFixed(2)}</div>
          </div>
        </div>

        {/* Selección de método de pago */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {METODOS.map((m) => {
            const Icon = m.icon;
            const active = metodo === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMetodo(m.id);
                  setError(null);
                }}
                className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-[11px] font-semibold transition-all ${
                  active
                    ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-rose-300'
                }`}
              >
                <Icon size={16} className="mb-1" />
                <span className="text-center leading-tight">{m.label}</span>
              </button>
            );
          })}
        </div>

        {/* Panel según método */}
        <div className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Monto a Aplicar</label>
              <input
                type="number"
                step="0.01"
                value={monto}
                onChange={(e) => setMonto(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold"
              />
            </div>

            {metodo === 'EFECTIVO' && (
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Efectivo Recibido</label>
                <input
                  type="number"
                  step="0.01"
                  value={montoRecibido}
                  onChange={(e) => setMontoRecibido(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold text-emerald-700 dark:text-emerald-400"
                />
              </div>
            )}

            {!esTarjeta && metodo !== 'EFECTIVO' && (
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Referencia / Folio</label>
                <input
                  type="text"
                  value={referencia}
                  onChange={(e) => setReferencia(e.target.value)}
                  placeholder="Opcional"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                />
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Desc. Global %</label>
              <input
                type="number"
                min="0"
                max="50"
                step="0.5"
                value={descuentoGlobalPct}
                onChange={(e) => setDescuentoGlobalPct(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
            </div>
          </div>

          {metodo === 'EFECTIVO' && (
            <div className="flex flex-wrap gap-1.5">
              {[20, 50, 100, 200, 500, 1000].map((billete) => (
                <button
                  key={billete}
                  type="button"
                  onClick={() => setMontoRecibido(String(billete))}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 hover:text-rose-600 text-xs font-semibold border border-slate-200 dark:border-slate-700"
                >
                  ${billete}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setMontoRecibido(String(restante || totalConDesc))}
                className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-semibold border border-emerald-200 dark:border-emerald-800"
              >
                Exacto
              </button>
            </div>
          )}

          {esTarjeta ? (
            <div className="space-y-3 pt-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Terminal Bancaria</label>
                  <select
                    value={terminalId}
                    onChange={(e) => setTerminalId(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                  >
                    {terminales.map((t) => (
                      <option key={t.clave} value={t.clave}>
                        {t.nombre} ({t.proveedor?.nombre} - {t.modo_integracion})
                      </option>
                    ))}
                  </select>
                </div>

                {metodo === 'TARJETA_CREDITO' && terminalSeleccionada?.permite_msi && (
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Meses Sin Intereses</label>
                    <select
                      value={msi}
                      onChange={(e) => setMsi(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                    >
                      <option value={0}>Contado (1 exhibición)</option>
                      <option value={3}>3 MSI</option>
                      <option value={6}>6 MSI</option>
                      <option value={9}>9 MSI</option>
                      <option value={12}>12 MSI</option>
                    </select>
                  </div>
                )}
              </div>

              {/* Datos manuales para terminal externa o confirmación */}
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  placeholder="No. Autorización"
                  value={manualAuth}
                  onChange={(e) => setManualAuth(e.target.value)}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
                <input
                  type="text"
                  maxLength={4}
                  placeholder="Últimos 4 dígitos"
                  value={manualLast4}
                  onChange={(e) => setManualLast4(e.target.value)}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
                <select
                  value={manualMarca}
                  onChange={(e) => setManualMarca(e.target.value)}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                >
                  <option value="VISA">VISA</option>
                  <option value="MASTERCARD">MASTERCARD</option>
                  <option value="AMEX">AMEX</option>
                </select>
              </div>

              {!trxActiva ? (
                <Button onClick={handleIniciarTerminal} disabled={terminalBusy || restante <= 0}>
                  {terminalBusy ? <Loader2 size={14} className="animate-spin" /> : <CreditCard size={14} />}
                  Enviar Cobro a Terminal
                </Button>
              ) : (
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-amber-800 dark:text-amber-200">
                    <span className="flex items-center gap-1.5">
                      <Loader2 size={14} className="animate-spin" />
                      Estatus Terminal: {trxActiva.estatus} ({trxActiva.referencia_externa})
                    </span>
                    <button
                      type="button"
                      onClick={() => PosService.consultarEstadoTerminal(trxActiva.uuid_operacion).then(setTrxActiva)}
                      className="text-xs underline flex items-center gap-1"
                    >
                      <RefreshCw size={12} /> Consultar
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleConfirmarTerminal(true)}
                      disabled={terminalBusy}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1"
                    >
                      <CheckCircle2 size={14} /> Aprobar Cobro
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelarTerminal}
                      disabled={terminalBusy}
                      className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold flex items-center gap-1"
                    >
                      <XCircle size={14} /> Cancelar Intento
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex justify-end">
              <Button variant="secondary" onClick={handleAgregarPagoSimple} disabled={restante <= 0}>
                + Agregar a Pagos Mixtos
              </Button>
            </div>
          )}
        </div>

        {/* Lista de pagos agregados */}
        {pagos.length > 0 && (
          <div className="border border-slate-200 dark:border-slate-700 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
            {pagos.map((p, idx) => (
              <div key={idx} className="px-3.5 py-2 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-100">{p.metodo_pago.replace('_', ' ')}</span>
                  {p.labelExtra && <span className="ml-2 text-slate-500">{p.labelExtra}</span>}
                  {p.referencia && <span className="ml-2 text-slate-400">Ref: {p.referencia}</span>}
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-emerald-600">${Number(p.monto).toFixed(2)}</span>
                  {!p.cve_transaccion_terminal && (
                    <button
                      type="button"
                      onClick={() => setPagos((prev) => prev.filter((_, i) => i !== idx))}
                      className="text-rose-500 hover:text-rose-700"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-300 text-xs font-medium">
            {error}
          </div>
        )}

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
          <Button variant="outline" onClick={onClose} disabled={submitting}>
            Cancelar
          </Button>
          <Button onClick={handleFinalizarVenta} disabled={submitting || Boolean(trxActiva)}>
            {submitting ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle2 size={14} />}
            Confirmar Venta (${totalConDesc.toFixed(2)})
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default CobroModal;
