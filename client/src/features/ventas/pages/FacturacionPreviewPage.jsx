import React from 'react';
import { FileSpreadsheet } from 'lucide-react';

const FacturacionPreviewPage = () => {
  return (
    <div className="max-w-3xl mx-auto mt-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center">
      <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 flex items-center justify-center mx-auto mb-3">
        <FileSpreadsheet size={24} />
      </div>
      <h1 className="text-lg font-bold text-slate-900 dark:text-slate-100">Facturación CFDI 4.0 (Fase 5)</h1>
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
        Las ventas ya registran automáticamente el desglose de IVA, IEPS, forma de pago SAT dominante y método PUE/PPD.
        En la Fase 5 se conectará el timbrado PAC individual por ticket y la Factura Global Diaria (<code className="font-mono">XAXX010101000</code>).
      </p>
    </div>
  );
};

export default FacturacionPreviewPage;
