export const imprimirTicketVenta = (venta, empresa = null) => {
  if (!venta) return;
  const suc = venta.sucursal?.nombre || 'Sucursal Central';
  const emp = empresa?.razon_social || empresa?.nombre_corto || 'Lotus POS & ERP';
  const rfc = empresa?.rfc || '';
  const fecha = new Date(venta.fecha_hora).toLocaleString('es-MX');

  const filas = (venta.partidas || [])
    .map(
      (p) => `
      <tr>
        <td colspan="3" style="padding-top:4px;font-weight:600;">${p.producto?.nombre || 'Producto'}</td>
      </tr>
      <tr>
        <td>${Number(p.cantidad).toFixed(p.producto?.es_pesable ? 3 : 0)} ${p.presentacion || ''}</td>
        <td style="text-align:right;">$${Number(p.precio_unitario).toFixed(2)}</td>
        <td style="text-align:right;font-weight:600;">$${Number(p.total).toFixed(2)}</td>
      </tr>
      ${Number(p.descuento_linea) > 0 ? `<tr><td colspan="3" style="font-size:10px;color:#444;">  Desc: -$${Number(p.descuento_linea).toFixed(2)}</td></tr>` : ''}
    `
    )
    .join('');

  const pagos = (venta.pagos || [])
    .map(
      (pg) => `
      <div style="display:flex;justify-content:space-between;font-size:11px;">
        <span>${pg.metodo_pago.replace('_', ' ')}${pg.referencia ? ` (${pg.referencia})` : ''}</span>
        <span>$${Number(pg.monto).toFixed(2)}</span>
      </div>
    `
    )
    .join('');

  const vouchers = (venta.pagos || [])
    .filter((pg) => pg.transaccion_terminal?.voucher_texto)
    .map(
      (pg) => `
      <div style="border-top:1px dashed #000;margin-top:10px;padding-top:8px;white-space:pre-wrap;font-size:10px;text-align:center;">
        ${pg.transaccion_terminal.voucher_texto}
      </div>
    `
    )
    .join('');

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8" />
      <title>Ticket ${venta.folio_venta}</title>
      <style>
        @page { margin: 4mm; size: 80mm auto; }
        body { font-family: 'Courier New', monospace; font-size: 12px; width: 72mm; margin: 0 auto; color: #000; }
        .center { text-align: center; }
        .line { border-top: 1px dashed #000; margin: 6px 0; }
        table { width: 100%; border-collapse: collapse; font-size: 11px; }
        .row { display: flex; justify-content: space-between; font-size: 12px; }
        .bold { font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="center">
        <div class="bold" style="font-size:14px;">${emp}</div>
        ${rfc ? `<div style="font-size:11px;">RFC: ${rfc}</div>` : ''}
        <div style="font-size:11px;">${suc}</div>
        <div style="font-size:11px;">Caja: ${venta.caja?.nombre || venta.cve_caja}</div>
        <div style="font-size:11px;">Folio: <strong>${venta.folio_venta}</strong></div>
        <div style="font-size:10px;">${fecha}</div>
        <div style="font-size:10px;">Cajero: ${venta.usuario?.nombre_completo || venta.usuario?.username || ''}</div>
        <div style="font-size:10px;">Cliente: ${venta.cliente?.razon_social || 'Público en General'}</div>
      </div>
      <div class="line"></div>
      <table>
        <thead>
          <tr style="border-bottom:1px solid #000;font-size:10px;">
            <th style="text-align:left;">Cant</th>
            <th style="text-align:right;">P.Unit</th>
            <th style="text-align:right;">Importe</th>
          </tr>
        </thead>
        <tbody>${filas}</tbody>
      </table>
      <div class="line"></div>
      <div class="row"><span>Subtotal:</span><span>$${Number(venta.subtotal).toFixed(2)}</span></div>
      ${Number(venta.descuento) > 0 ? `<div class="row"><span>Descuento:</span><span>-$${Number(venta.descuento).toFixed(2)}</span></div>` : ''}
      <div class="row"><span>IVA:</span><span>$${Number(venta.impuesto_iva).toFixed(2)}</span></div>
      ${Number(venta.impuesto_ieps) > 0 ? `<div class="row"><span>IEPS:</span><span>$${Number(venta.impuesto_ieps).toFixed(2)}</span></div>` : ''}
      <div class="row bold" style="font-size:15px;margin-top:4px;"><span>TOTAL:</span><span>$${Number(venta.total).toFixed(2)}</span></div>
      <div class="line"></div>
      <div style="font-size:11px;font-weight:bold;margin-bottom:2px;">Formas de Pago</div>
      ${pagos}
      <div class="row" style="margin-top:4px;"><span>Recibido:</span><span>$${Number(venta.monto_pagado).toFixed(2)}</span></div>
      <div class="row bold"><span>Cambio:</span><span>$${Number(venta.cambio_entregado).toFixed(2)}</span></div>
      ${vouchers}
      <div class="line"></div>
      <div class="center" style="font-size:11px;margin-top:6px;">¡Gracias por su compra!</div>
      <script>window.onload = () => { window.print(); setTimeout(() => window.close(), 400); };</script>
    </body>
    </html>
  `;

  const w = window.open('', '_blank', 'width=360,height=650');
  if (w) {
    w.document.open();
    w.document.write(html);
    w.document.close();
  }
};

export const imprimirVoucherTexto = (voucherTexto, titulo = 'Voucher Terminal') => {
  if (!voucherTexto) return;
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8" />
      <title>${titulo}</title>
      <style>
        @page { margin: 4mm; size: 80mm auto; }
        body { font-family: 'Courier New', monospace; font-size: 11px; width: 72mm; margin: 0 auto; white-space: pre-wrap; text-align: center; }
      </style>
    </head>
    <body>${voucherTexto}<script>window.onload = () => { window.print(); setTimeout(() => window.close(), 400); };</script></body>
    </html>
  `;
  const w = window.open('', '_blank', 'width=340,height=480');
  if (w) {
    w.document.open();
    w.document.write(html);
    w.document.close();
  }
};
