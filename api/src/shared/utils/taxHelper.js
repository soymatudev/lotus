/**
 * Calcula impuestos (IVA / IEPS) para un producto a partir de su configuración en `ma_impuesto`.
 * Soporta tasas porcentuales compuestas o cuota fija por unidad.
 */
exports.getPorcentajeCombinado = (impuesto1, impuesto2) => {
    const t1 = impuesto1 && impuesto1.tipo_calculo === 'PORCENTAJE' ? Number(impuesto1.tasa) / 100 : 0;
    const t2 = impuesto2 && impuesto2.tipo_calculo === 'PORCENTAJE' ? Number(impuesto2.tasa) / 100 : 0;
    return { t1, t2 };
};

/**
 * Desglosa subtotal base, IVA e IEPS dado un precio público (impuestos incluidos) o un precio base sin impuesto.
 */
exports.desglosarImpuestos = ({ precioPublico, precioSinImpuesto, impuesto1, impuesto2, cantidad = 1 }) => {
    const cant = Number(cantidad) || 0;
    const { t1, t2 } = exports.getPorcentajeCombinado(impuesto1, impuesto2);

    const cuota1 = impuesto1 && impuesto1.tipo_calculo === 'CUOTA_FIJA' ? Number(impuesto1.tasa) : 0;
    const cuota2 = impuesto2 && impuesto2.tipo_calculo === 'CUOTA_FIJA' ? Number(impuesto2.tasa) : 0;

    // En México, cuando coexisten IEPS (003) e IVA (002), el IVA suele aplicarse sobre (base + IEPS).
    const factorImpuesto = (1 + t1) * (1 + t2);

    let baseUnitaria;
    if (precioSinImpuesto !== undefined && precioSinImpuesto !== null) {
        baseUnitaria = Number(precioSinImpuesto);
    } else {
        const netoSinCuotas = Math.max(0, Number(precioPublico || 0) - cuota1 - cuota2);
        baseUnitaria = factorImpuesto > 0 ? netoSinCuotas / factorImpuesto : netoSinCuotas;
    }

    const calcImp = (imp, base, otherPct) => {
        if (!imp) return 0;
        if (imp.tipo_calculo === 'CUOTA_FIJA') return Number(imp.tasa);
        const tasa = Number(imp.tasa) / 100;
        // Si es IVA (002) y el otro es IEPS (003), IVA grava base * (1 + IEPS)
        if (imp.clave_sat === '002' && otherPct > 0) {
            return base * (1 + otherPct) * tasa;
        }
        return base * tasa;
    };

    const pctIeps =
        impuesto1?.clave_sat === '003' && impuesto1?.tipo_calculo === 'PORCENTAJE'
            ? Number(impuesto1.tasa) / 100
            : impuesto2?.clave_sat === '003' && impuesto2?.tipo_calculo === 'PORCENTAJE'
              ? Number(impuesto2.tasa) / 100
              : 0;

    const imp1Unit = calcImp(impuesto1, baseUnitaria, impuesto1?.clave_sat === '002' ? pctIeps : 0);
    const imp2Unit = calcImp(impuesto2, baseUnitaria, impuesto2?.clave_sat === '002' ? pctIeps : 0);

    let ivaUnit = 0;
    let iepsUnit = 0;
    if (impuesto1?.clave_sat === '003') iepsUnit += imp1Unit;
    else if (impuesto1) ivaUnit += imp1Unit;

    if (impuesto2?.clave_sat === '003') iepsUnit += imp2Unit;
    else if (impuesto2) ivaUnit += imp2Unit;

    const publicoUnit = baseUnitaria + ivaUnit + iepsUnit;

    return {
        precio_sin_impuesto: Number(baseUnitaria.toFixed(4)),
        precio_publico: Number(publicoUnit.toFixed(2)),
        subtotal: Number((baseUnitaria * cant).toFixed(2)),
        impuesto_iva: Number((ivaUnit * cant).toFixed(2)),
        impuesto_ieps: Number((iepsUnit * cant).toFixed(2)),
        total: Number((publicoUnit * cant).toFixed(2)),
    };
};
