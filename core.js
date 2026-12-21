var FinCore = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key2 of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key2) && key2 !== except)
          __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/core/index.ts
  var index_exports = {};
  __export(index_exports, {
    ASSET_KIND_LABEL: () => ASSET_KIND_LABEL,
    CASH: () => CASH,
    CATEGORIES: () => CATEGORIES,
    CLASES: () => CLASES,
    CONNECTOR: () => CONNECTOR,
    EXPENSE_GROUPS: () => EXPENSE_GROUPS,
    FREQ_LABEL: () => FREQ_LABEL,
    PENSION_LIMIT_AUTONOMO: () => PENSION_LIMIT_AUTONOMO,
    REGIONES: () => REGIONES,
    SEED_RULES: () => SEED_RULES,
    addCash: () => addCash,
    addCashIn: () => addCashIn,
    addCategory: () => addCategory,
    addManualPrice: () => addManualPrice,
    addPlanItem: () => addPlanItem,
    allCategories: () => allCategories,
    applyInbox: () => applyInbox,
    autoTax: () => autoTax,
    brokerSummary: () => brokerSummary,
    cashBalance: () => cashBalance,
    cashCount: () => cashCount,
    categoriesOf: () => categoriesOf,
    categorize: () => categorize,
    checkAsset: () => checkAsset,
    connectorAlive: () => connectorAlive,
    contributionsByYear: () => contributionsByYear,
    correct: () => correct,
    correctMany: () => correctMany,
    decryptJson: () => decryptJson,
    defaultQuoteCode: () => defaultQuoteCode,
    deleteCategory: () => deleteCategory,
    derive: () => derive,
    emptyStore: () => emptyStore,
    encryptJson: () => encryptJson,
    firstDate: () => firstDate,
    groupBy: () => groupBy,
    groupKindOf: () => groupKindOf,
    hash: () => hash,
    history: () => history,
    holdings: () => holdings,
    ibanFromCcc: () => ibanFromCcc,
    importAssetDoc: () => importAssetDoc,
    importBrokerDoc: () => importBrokerDoc,
    importParsed: () => importParsed,
    incomeByYear: () => incomeByYear,
    investedAt: () => investedAt,
    isAtm: () => isAtm,
    isBankMirror: () => isBankMirror,
    isBuiltinCategory: () => isBuiltinCategory,
    isBuiltinGroup: () => isBuiltinGroup,
    isCashDeposit: () => isCashDeposit,
    isIncomeGroup: () => isIncomeGroup,
    isIsin: () => isIsin,
    kindOfGroup: () => kindOfGroup,
    lastFx: () => lastFx,
    migratePlan: () => migratePlan,
    monthSpan: () => monthSpan,
    newInboxId: () => newInboxId,
    normalizeMerchant: () => normalizeMerchant,
    num: () => num,
    occurs: () => occurs,
    opId: () => opId,
    parseCsv: () => parseCsv,
    parseDegiroTransactions: () => parseDegiroTransactions,
    parseIbkrTransactions: () => parseIbkrTransactions,
    parseIngCardRows: () => parseIngCardRows,
    parseIngCertificateLines: () => parseIngCertificateLines,
    parseIngPdf: () => parseIngPdf,
    parseIngPdfLines: () => parseIngPdfLines,
    parseIngSheet: () => parseIngSheet,
    parseIngXlsRows: () => parseIngXlsRows,
    parsePensionPdf: () => parsePensionPdf,
    perYear: () => perYear,
    periodReturn: () => periodReturn,
    pickAvMatch: () => pickAvMatch,
    planned: () => planned,
    portfolioSeries: () => portfolioSeries,
    position: () => position,
    priceAt: () => priceAt,
    pullInbox: () => pullInbox,
    pushInbox: () => pushInbox,
    readInbox: () => readInbox,
    refreshQuotes: () => refreshQuotes,
    refreshYahoo: () => refreshYahoo,
    removeAsset: () => removeAsset,
    removeBroker: () => removeBroker,
    removeCash: () => removeCash,
    removePlanItem: () => removePlanItem,
    renameCategory: () => renameCategory,
    resolveAsset: () => resolveAsset,
    setAccount: () => setAccount,
    setBrokerPrice: () => setBrokerPrice,
    shiftMonth: () => shiftMonth,
    similarityKey: () => similarityKey,
    splitParty: () => splitParty,
    twrSeries: () => twrSeries,
    txId: () => txId,
    unitsAt: () => unitsAt,
    updatePlanItem: () => updatePlanItem,
    validateStore: () => validateStore,
    xirr: () => xirr,
    yahooChart: () => yahooChart,
    yahooSearch: () => yahooSearch
  });

  // src/core/parsers.ts
  var MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  var num = (s) => Number(s.replace(/\./g, "").replace(",", "."));
  var cents = (n2) => Math.round(n2 * 100);
  function hash(s) {
    let h1 = 2166136261, h2 = 16777619;
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 16777619);
      h2 = Math.imul(h2 ^ c, 2246822507);
    }
    return (h1 >>> 0).toString(16).padStart(8, "0") + (h2 >>> 0).toString(16).padStart(8, "0");
  }
  var txId = (iban, date, amount, balance, extra = "") => hash([iban, date, cents(amount), balance == null ? "" : cents(balance), extra].join("|"));
  function ibanFromCcc(ccc) {
    const digits = ccc.replace(/\D/g, "") + "142800";
    let rem = 0;
    for (const d of digits) rem = (rem * 10 + Number(d)) % 97;
    return "ES" + String(98 - rem).padStart(2, "0") + ccc.replace(/\D/g, "");
  }
  function chain(a) {
    if (a.opening == null) {
      a.ok = a.txs.every((t, i) => i === 0 || cents(a.txs[i - 1].balance) + cents(t.amount) === cents(t.balance));
      return;
    }
    let run = cents(a.opening);
    for (const t of a.txs) {
      run += cents(t.amount);
      if (t.balance != null && run !== cents(t.balance)) a.errors.push(`${t.date} ${t.description}: esperado ${run / 100}, extracto ${t.balance}`);
      if (t.balance != null) run = cents(t.balance);
    }
    if (a.closing != null && run !== cents(a.closing)) a.errors.push(`Saldo final: calculado ${run / 100}, extracto ${a.closing}`);
    a.ok = a.errors.length === 0;
  }
  function parseIngPdfLines(lines) {
    let year = 0, month = 0;
    const accounts = [];
    let cur = null;
    const head = /^(Enero|Febrero|Marzo|Abril|Mayo|Junio|Julio|Agosto|Septiembre|Octubre|Noviembre|Diciembre) (\d{4})/i;
    const acct = /Cuenta ([A-ZÁÉÍÓÚÑ ]+?) - IBAN: (ES\d{22}) Saldo final (-?[\d.]+,\d{2}) ?€/;
    const open = /^Saldo inicial (-?[\d.]+,\d{2}) ?€$/;
    const close = /^Saldo final( -?[\d.]+,\d{2} ?€?)?$/;
    const tx = /^(\d{2})\/(\d{2}) (\d{2})\/(\d{2}) (.+?) (-?[\d.]+,\d{2}) ?€ (-?[\d.]+,\d{2}) ?€?$/;
    for (const raw of lines) {
      const l = raw.replace(/(\d)€/g, "$1 \u20AC").replace(/\s+/g, " ").trim();
      let m;
      if (!year && (m = l.match(head))) {
        month = MONTHS.indexOf(m[1].toLowerCase()) + 1;
        year = +m[2];
        continue;
      }
      if (m = l.match(acct)) {
        cur = { iban: m[2], product: m[1].trim(), opening: null, closing: num(m[3]), from: "", to: "", txs: [], ok: false, errors: [] };
        accounts.push(cur);
        continue;
      }
      if (!cur) continue;
      if (m = l.match(open)) {
        cur.opening = num(m[1]);
        continue;
      }
      if (m = l.match(tx)) {
        const [, dd, mm, vd, vm, desc, amt, bal] = m;
        const y = (mo) => mo > month ? year - 1 : year;
        const iso = (d, mo) => `${y(+mo)}-${mo}-${d}`;
        const date = iso(dd, mm), amount = num(amt), balance = num(bal);
        cur.txs.push({ id: txId(cur.iban, date, amount, balance), iban: cur.iban, date, valueDate: iso(vd, vm), description: desc.trim(), amount, balance, source: "pdf", seq: cur.txs.length + 1 });
        continue;
      }
      if (close.test(l)) cur = null;
    }
    if (!year) throw new Error("No parece un extracto mensual de ING: falta la cabecera con mes y a\xF1o.");
    if (!accounts.length) throw new Error("No se ha encontrado ninguna cuenta en el PDF.");
    const period = `${year}-${String(month).padStart(2, "0")}`;
    for (const a of accounts) {
      a.from = `${period}-01`;
      a.to = `${period}-31`;
      chain(a);
    }
    return { kind: "ing-pdf", period, accounts };
  }
  function parseIngCertificateLines(lines) {
    const L = lines.map((r) => r.replace(/(\d)€/g, "$1 \u20AC").replace(/\s+/g, " ").trim());
    const ibanL = L.find((l) => /^ES\d{2}( ?\d{4}){2} ?\d{2} ?\d{10}$/.test(l));
    if (!ibanL) throw new Error("No se ha encontrado el IBAN en el certificado.");
    const iban = ibanL.replace(/\s/g, "");
    const d = (x) => x.split(/[-/]/).reverse().join("-");
    const pick = (re) => {
      for (const l of L) {
        const m = l.match(re);
        if (m) return m[1];
      }
      return "";
    };
    const from = d(pick(/^Fecha inicio: (\d{2}\/\d{2}\/\d{4})/)), to = d(pick(/^Fecha fin: (\d{2}\/\d{2}\/\d{4})/));
    const fin = pick(/^Saldo final de periodo: (-?[\d.]+,\d{2})/);
    const tx = /^(\d{2}-\d{2}-\d{4}) (\d{2}-\d{2}-\d{4}) (.+?) (-?[\d.]+,\d{2}) ?€ (-?[\d.]+,\d{2}) ?€$/;
    const rows = [];
    for (const l of L) {
      const m = l.match(tx);
      if (m) rows.push({ date: d(m[1]), valueDate: d(m[2]), description: m[3].trim(), amount: num(m[4]), balance: num(m[5]) });
    }
    if (!rows.length) throw new Error("El certificado no tiene movimientos en el periodo.");
    rows.reverse();
    const a = {
      iban,
      product: "N\xD3MINA",
      accountKind: "checking",
      opening: Math.round((rows[0].balance - rows[0].amount) * 100) / 100,
      closing: fin ? num(fin) : rows.at(-1).balance,
      from: from || rows[0].date,
      to: to || rows.at(-1).date,
      txs: [],
      ok: false,
      errors: []
    };
    rows.forEach((r, i) => a.txs.push({ id: txId(iban, r.date, r.amount, r.balance), iban, ...r, source: "pdf", seq: i + 1 }));
    chain(a);
    return { kind: "ing-cert", period: `${a.from} \u2192 ${a.to}`, accounts: [a] };
  }
  function parseIngPdf(lines) {
    return lines.some((l) => /^Certificado de Movimientos/i.test(l.trim())) ? parseIngCertificateLines(lines) : parseIngPdfLines(lines);
  }
  function parseIngXlsRows(rows) {
    if (!String(rows[0]?.[0] ?? "").includes("Movimientos de la Cuenta")) throw new Error("No parece una exportaci\xF3n de movimientos de ING.");
    const ccc = String(rows[0][3]).replace(/\s/g, "");
    const iban = ibanFromCcc(ccc);
    const head = rows.findIndex((r) => String(r[0]).trim() === "F. VALOR");
    if (head < 0) throw new Error("Falta la fila de cabecera (F. VALOR).");
    const toIso = (v) => {
      if (typeof v === "number") return new Date(Date.UTC(1899, 11, 30) + Math.round(v) * 864e5).toISOString().slice(0, 10);
      const m = String(v).match(/(\d{2})\/(\d{2})\/(\d{4})/);
      return m ? `${m[3]}-${m[2]}-${m[1]}` : "";
    };
    const body = rows.slice(head + 1).filter((r) => r[0] !== "" && r[0] != null).reverse();
    const txs = body.map((r, i) => {
      const date = toIso(r[0]), amount = Number(r[5]), balance = Number(r[6]);
      return {
        id: txId(iban, date, amount, balance),
        iban,
        date,
        description: String(r[3]).trim(),
        amount,
        balance,
        bankCategory: String(r[1] ?? ""),
        bankSubcategory: String(r[2] ?? ""),
        source: "xls",
        seq: i + 1
      };
    });
    const a = { iban, product: "Cuenta", opening: null, closing: txs.at(-1)?.balance ?? null, from: txs[0]?.date ?? "", to: txs.at(-1)?.date ?? "", txs, ok: false, errors: [] };
    chain(a);
    if (!a.ok) a.errors.push("Los saldos no encadenan: puede faltar alg\xFAn movimiento.");
    return { kind: "ing-xls", period: `${a.from} \u2192 ${a.to}`, holder: String(rows[1]?.[3] ?? ""), accounts: [a] };
  }
  function parseIngCardRows(rows) {
    if (!/^Tarjeta/i.test(String(rows[0]?.[0] ?? ""))) throw new Error("No parece una exportaci\xF3n de tarjeta de ING.");
    const digits = String(rows[0][2] ?? "").replace(/\D/g, "");
    if (digits.length < 4) throw new Error("No encuentro el n\xFAmero de tarjeta en la cabecera.");
    const key2 = "CARD-" + digits.slice(-4);
    const head = rows.findIndex((r) => /FECHA VALOR/i.test(String(r[0])));
    if (head < 0) throw new Error("Falta la fila de cabecera (FECHA VALOR).");
    const H = rows[head].map((h) => String(h).toUpperCase());
    const col = (re) => H.findIndex((h) => re.test(h));
    const cDate = 0, cCat = col(/^CATEGOR/), cSub = col(/SUBCATEGOR/), cDesc = col(/DESCRIPCI/), cState = col(/ESTADO/), cAmt = col(/IMPORTE/);
    const toIso = (v) => typeof v === "number" ? new Date(Date.UTC(1899, 11, 30) + Math.round(v) * 864e5).toISOString().slice(0, 10) : (String(v).match(/(\d{2})\/(\d{2})\/(\d{4})/) || []).slice(1).reverse().join("-");
    const body = rows.slice(head + 1).filter((r) => r[cDate] !== "" && r[cDate] != null).reverse();
    const seen = /* @__PURE__ */ new Map();
    const txs = body.map((r, i) => {
      const date = toIso(r[cDate]), amount = Number(r[cAmt]), description = String(r[cDesc]).replace(/\s+$/, "");
      const base = [date, Math.round(amount * 100), description.replace(/\s+/g, " ")].join("|");
      const n2 = (seen.get(base) ?? 0) + 1;
      seen.set(base, n2);
      return {
        id: txId(key2, date, amount, null, description.replace(/\s+/g, " ") + "#" + n2),
        iban: key2,
        date,
        description,
        amount,
        balance: null,
        bankCategory: String(r[cCat] ?? ""),
        bankSubcategory: String(r[cSub] ?? ""),
        state: cState >= 0 ? String(r[cState]) : void 0,
        source: "xls",
        seq: i + 1
      };
    });
    const bad = txs.filter((t) => !t.date || isNaN(t.amount));
    const a = {
      iban: key2,
      product: "TARJETA",
      accountKind: "card",
      opening: null,
      closing: null,
      from: txs[0]?.date ?? "",
      to: txs.at(-1)?.date ?? "",
      txs,
      ok: bad.length === 0,
      errors: bad.length ? [`${bad.length} filas sin fecha o importe`] : []
    };
    return { kind: "ing-card", period: `${a.from} \u2192 ${a.to}`, holder: String(rows[1]?.[2] ?? ""), accounts: [a] };
  }
  function parseIngSheet(rows) {
    return /^Tarjeta/i.test(String(rows[0]?.[0] ?? "")) ? parseIngCardRows(rows) : parseIngXlsRows(rows);
  }

  // src/core/categorize.ts
  var CATEGORIES = {
    "Vivienda": ["Alquiler / hipoteca", "Suministros", "Hogar y mantenimiento"],
    "Alimentaci\xF3n": ["Supermercado", "Mercado y tiendas"],
    "Restauraci\xF3n y ocio": ["Restaurantes", "Bares y copas", "Comida a domicilio", "Ocio y cultura"],
    "Transporte": ["Taxi / VTC", "Transporte p\xFAblico", "Coche y combustible", "Parking y peajes"],
    "Salud y cuidado": ["Farmacia", "Deporte", "Cuidado personal", "M\xE9dico y dentista"],
    "Compras": ["Ropa", "Tecnolog\xEDa", "Varios"],
    "Suscripciones": ["Suscripciones"],
    "Viajes": ["Viajes"],
    "Regalos y otros": ["Regalos y otros", "Efectivo sin detallar"],
    "Actividad profesional": ["Cuota aut\xF3nomo", "Colegio profesional y seguros RC", "Software y equipos", "Desplazamientos de obra", "Telefon\xEDa e internet", "Comidas con clientes", "Gestor\xEDa"],
    "Impuestos y seguros": ["IRPF / IVA", "Seguros"],
    "Ingresos profesionales": ["Facturaci\xF3n"],
    "Otros ingresos": ["Devoluciones y Bizum recibidos", "Intereses cuenta", "Otros ingresos", "Efectivo recibido"],
    "Ahorro e inversi\xF3n": ["Aportaci\xF3n broker", "Aportaci\xF3n plan pensiones", "Compra cripto", "Pr\xE9stamo concedido"],
    "Traspasos internos": ["Traspasos internos"],
    "Ignorar": ["Ignorar"]
  };
  var EXPENSE_GROUPS = ["Vivienda", "Alimentaci\xF3n", "Restauraci\xF3n y ocio", "Transporte", "Salud y cuidado", "Compras", "Suscripciones", "Viajes", "Regalos y otros", "Impuestos y seguros", "Actividad profesional"];
  var kindOfGroup = (g, custom = []) => {
    const c = custom.find((x) => x.name === g);
    if (c) return c.kind === "income" ? null : c.kind;
    return g === "Traspasos internos" || g === "Ahorro e inversi\xF3n" || g === "Ignorar" ? "transfer" : g === "Ingresos profesionales" || g === "Otros ingresos" ? null : "expense";
  };
  var isIncomeGroup = (g, custom = []) => (custom.find((x) => x.name === g)?.kind ?? (g === "Ingresos profesionales" || g === "Otros ingresos" ? "income" : "")) === "income";
  function allCategories(groups = [], cats = []) {
    var _a, _b;
    const out = {};
    for (const [g, cs] of Object.entries(CATEGORIES)) out[g] = [...cs];
    for (const g of groups) out[_a = g.name] ?? (out[_a] = []);
    for (const c of cats) {
      out[_b = c.group] ?? (out[_b] = []);
      if (!out[c.group].includes(c.name)) out[c.group].push(c.name);
    }
    return out;
  }
  var title = (s) => s.toLowerCase().replace(/(^|[\s.'-])\S/g, (m) => m.toUpperCase());
  function splitParty(orig) {
    const legal = orig.match(/^(.*?\b(?:S\.? ?L\.? ?P|S\.? ?L\.? ?U|S\.? ?L|S\.? ?A)\b\.?)\s*(.*)$/);
    if (legal && legal[1].split(" ").length <= 9) return [legal[1], legal[2]];
    const w = orig.split(/\s+/);
    let i = 0;
    while (i < w.length && /^[A-ZÁÉÍÓÚÑÜ.-]{2,}$/.test(w[i])) i++;
    if (i >= 2) return [w.slice(0, i).join(" "), w.slice(i).join(" ")];
    return [w.slice(0, 3).join(" "), w.slice(3).join(" ")];
  }
  function normalizeMerchant(desc) {
    const raw = desc.toUpperCase();
    const alias = [
      [/GLOVO/, "Glovo"],
      [/HBOMAX/, "HBO Max"],
      [/AMAZON PRIME/, "Amazon Prime"],
      [/AMAZON/, "Amazon"],
      [/MERCADONA/, "Mercadona"],
      [/SIMPLY/, "Simply"],
      [/REPSOL WAYLET/, "Repsol Waylet"],
      [/RECIBO REPSOL/, "Repsol (recibo)"],
      [/IKEA/, "IKEA"],
      [/LEROY MERLIN/, "Leroy Merlin"],
      [/TELPARK/, "Telpark"],
      [/LICENCIA \d+|\bLIC\d{3,}|TAXI \d+/, "Taxi"],
      [/METRO DE MADRID/, "Metro de Madrid"],
      [/APP CRTM/, "Consorcio de Transportes"],
      [/NATURGY/, "Naturgy"],
      [/CANAL DE ISABEL II/, "Canal de Isabel II"],
      [/COMERCIALIZADORA REGULADA/, "Comercializadora regulada (gas)"],
      [/DIGI SPAIN/, "Digi"],
      [/PEPE MOBILE/, "Pepemobile"],
      [/COLEGIO APAREJADORES/, "Colegio de Aparejadores"],
      [/AXARNET/, "Axarnet"],
      [/MODELO: 130/, "AEAT \xB7 Modelo 130"],
      [/MODELO: 303/, "AEAT \xB7 Modelo 303"],
      [/SEG\. SOCIAL/, "Seguridad Social (RETA)"],
      [/FCIA\.|FARMACIA/, "Farmacia"],
      [/SEITT|AUTOPISTAS/, "Peaje"],
      [/JG FITNESS/, "JG Fitness"],
      [/CLUB DEPORTIVO/, "Club deportivo"],
      [/CHAMPIONS CUT/, "Champions Cut"],
      [/MCDONALDS/, "McDonald's"],
      [/MAISON KAYSER/, "Maison Kayser"],
      [/FNAC/, "Fnac"],
      [/8011 CL LOPEZ HOYOS/, "8011 L\xF3pez de Hoyos"],
      [/HB GRUPO EMPRESARIAL/, "HB Grupo Empresarial"],
      [/REINTEGRO|CAJERO/, "Cajero"],
      [/REVOLUT/, "Revolut"],
      [/IBERIA/, "Iberia"],
      [/RYANAIR/, "Ryanair"],
      [/VUELING/, "Vueling"],
      [/SHELL/, "Shell"],
      [/^TRASPASO/, "Traspaso entre cuentas"],
      [/^INTERESES A SU FAVOR/, "Intereses"],
      [/^IMPUESTOS RETENIDOS/, "Retenci\xF3n intereses"]
    ];
    for (const [re, name] of alias) if (re.test(raw)) return name;
    const pp = raw.match(/^PAYPAL \*(\S+)/);
    if (pp) return "PayPal \xB7 " + title(pp[1]);
    if (/\S\s{3,}\S/.test(desc)) return title(desc.split(/\s{3,}/)[0].replace(/\*+\S*$/, "").trim());
    const m = desc.match(/^(?:Bizum (?:enviado a|recibido de)|Transferencia (?:emitida a|recibida de)) (.+)$/i);
    if (m) return title(splitParty(m[1])[0]);
    const s = raw.replace(/^PAGO (EN |DE )?/, "").replace(/^RECIBO /, "").replace(/\*{3}\d{4}/g, "").replace(/\b(MADRID|LAS ROZAS DE|MAIRENA DEL|S\.SEBASTIAN DE|ALCALA HENARE|COLMENAR VIEJ|RIVAS -VACIAM|LEGANES|GETAFE|SAN RAFAEL|LUXEMBOURG)\b ?(ES|S|LU)?\b/g, "").replace(/\bES$/, "").replace(/\b\d{6,}\b/g, "").replace(/[*]/g, " ").replace(/\s+/g, " ").trim();
    return title(s || desc);
  }
  var R = (re, group, category, conf, extra = {}) => ({ re, group, category, conf, ...extra });
  var SEED_RULES = [
    R(/REVOLUT/, "Traspasos internos", "Traspasos internos", 0.7, { kind: "transfer", flag: "Recarga de Revolut: si es tu cuenta, no es gasto" }),
    R(/RYANAIR|IBERIA|VUELING|IBERIA EXPRESS|AIR EUROPA|GOLDCAR|RENT ?A ?CAR|\bRENTAL\b|MEX RENT|ESQUIADES|BOOKING\.COM|AIRBNB|HOTEL/, "Viajes", "Viajes", 0.88),
    R(/MODELO: ?(130|303|111|115|390|100)/, "Impuestos y seguros", "IRPF / IVA", 0.99, { scope: "business" }),
    R(/SEG\. SOCIAL|CUOTA AUTONOMO|TGSS/, "Actividad profesional", "Cuota aut\xF3nomo", 0.99, { scope: "business" }),
    R(/COLEGIO APAREJADORES|COAATM/, "Actividad profesional", "Colegio profesional y seguros RC", 0.98, { scope: "business" }),
    R(/AXARNET/, "Actividad profesional", "Software y equipos", 0.9, { scope: "business", flag: "Hosting/dominio" }),
    R(/PEPE MOBILE/, "Actividad profesional", "Telefon\xEDa e internet", 0.9, { scope: "business" }),
    R(/^TRANSFERENCIA RECIBIDA DE .*\b(F\d{4,}|FACTURA|FRA\.? ?\d+)/, "Ingresos profesionales", "Facturaci\xF3n", 0.95, { kind: "income", scope: "business", flag: "Factura cobrada" }),
    R(/NOTA DE GASTOS|\bNG [A-Z]{3}\b/, "Otros ingresos", "Devoluciones y Bizum recibidos", 0.9, { kind: "income", scope: "business", flag: "Reembolso de nota de gastos" }),
    R(/COBAS EMPLEO|PLAN DE PENSIONES|\bPPES?\b/, "Ahorro e inversi\xF3n", "Aportaci\xF3n plan pensiones", 0.95, { kind: "transfer", flag: "Aportaci\xF3n al plan de pensiones" }),
    R(/^TRANSFERENCIA EMITIDA A .*ALQUILER/, "Vivienda", "Alquiler / hipoteca", 0.97),
    R(/FIANZA/, "Vivienda", "Alquiler / hipoteca", 0.8, { flag: "Fianza: dinero recuperable" }),
    R(/NATURGY|CANAL DE ISABEL|COMERCIALIZADORA REGULADA|RECIBO REPSOL|IBERDROLA|ENDESA|DIGI SPAIN/, "Vivienda", "Suministros", 0.93),
    R(/IKEA|LEROY MERLIN|BRICOMART|BRICO DEPOT/, "Vivienda", "Hogar y mantenimiento", 0.85),
    R(/PAGO (EN )?LICENCIA \d+|\bLIC\d{3,}|PAGO (EN )?TAXI \d+|CABIFY|FREENOW|FREE NOW|UBER \*TRIP|BOLT\.EU/, "Transporte", "Taxi / VTC", 0.95),
    R(/METRO DE MADRID|APP CRTM|RENFE|\bEMT\b/, "Transporte", "Transporte p\xFAblico", 0.95),
    R(/TELPARK|SEITT|AUTOPISTAS|PARKING|APARCAMIENTO/, "Transporte", "Parking y peajes", 0.93),
    R(/REPSOL WAYLET|SHELL|CEPSA|\bE\. ?S\. |GASOLINERA|BALLENOIL|PLENOIL/, "Transporte", "Coche y combustible", 0.88),
    R(/MERCADONA|SIMPLY|CARREFOUR|LIDL|ALCAMPO|\bDIA\b|FRUTAS Y VERDURAS|AHORRAMAS/, "Alimentaci\xF3n", "Supermercado", 0.95),
    R(/GLOVO|JUST EAT|UBER EATS/, "Restauraci\xF3n y ocio", "Comida a domicilio", 0.95),
    R(/TAXI BAR|CAFETERIA|\bBAR\b|TABERNA|BARRILETES|PERRETXICO|HB GRUPO EMPRESARIAL|CERVECERIA/, "Restauraci\xF3n y ocio", "Bares y copas", 0.8),
    R(/RTE |RESTAURANTE|GASTRONOMOS|NOODLES|MCDONALDS|UEMURA|KAYSER|DULCE PASO|CAKES|VIVARI|BURGER|PIZZ/, "Restauraci\xF3n y ocio", "Restaurantes", 0.82),
    R(/CINE|F1 ARCADE|TEATRO|LQMSDP/, "Restauraci\xF3n y ocio", "Ocio y cultura", 0.85),
    R(/FCIA\.|FARMACIA/, "Salud y cuidado", "Farmacia", 0.95),
    R(/FITNESS|CLUB DEPORTIVO|PADEL|GRAN MATCH/, "Salud y cuidado", "Deporte", 0.85),
    R(/CHAMPIONS CUT|PELUQUER/, "Salud y cuidado", "Cuidado personal", 0.85),
    R(/HBOMAX|AMAZON PRIME|NETFLIX|SPOTIFY|DISNEY/, "Suscripciones", "Suscripciones", 0.95),
    R(/FNAC|MEDIA ?MARKT/, "Compras", "Tecnolog\xEDa", 0.85),
    R(/^INTERESES A SU FAVOR/, "Otros ingresos", "Intereses cuenta", 0.99, { kind: "income" }),
    R(/^IMPUESTOS RETENIDOS/, "Impuestos y seguros", "IRPF / IVA", 0.95, { flag: "Retenci\xF3n sobre intereses" }),
    R(/ABONO POR CAMPA/, "Otros ingresos", "Otros ingresos", 0.9, { kind: "income", flag: "Cashback ING" }),
    R(/OPTIMALPRINT/, "Actividad profesional", "Software y equipos", 0.5, { scope: "business", flag: "\xBFProfesional?" }),
    R(/COLEGIO DE REGISTRADORES/, "Actividad profesional", "Software y equipos", 0.45, { scope: "business", flag: "Nota simple: \xBFtrabajo o personal?" })
  ];
  var CONCEPT = [
    [/PADEL|PÁDEL|PISTA|CLASE/, "Salud y cuidado", "Deporte"],
    [/TAXI|CABIFY|UBER/, "Transporte", "Taxi / VTC"],
    [/TARTA|CUMPLE|CENA|COMIDA|POTXOLA|CA[ÑN]AS|COPAS|BRUNCH|DESAYUNO|PIZZA|ARROCITO|ARROZ|TRUNKY|BURGER|SUSHI/, "Restauraci\xF3n y ocio", "Restaurantes"],
    [/HIPODROMO|HIPÓDROMO|LOTER|CONCIERTO|ENTRADAS|PULSERA/, "Restauraci\xF3n y ocio", "Ocio y cultura"],
    [/RODAPI|OBRA CASA|PINTURA|FONTANER|MUDANZA/, "Vivienda", "Hogar y mantenimiento"],
    [/ESQUI|ESQUÍ|APARTAMENTO|VIAJE|HOTEL|VUELO|BILLETE/, "Viajes", "Viajes"],
    [/GASOLINA|PEAJE/, "Transporte", "Coche y combustible"],
    [/REGALO/, "Regalos y otros", "Regalos y otros"]
  ];
  var BANK_MAP = {
    "Supermercados y alimentaci\xF3n": ["Alimentaci\xF3n", "Supermercado"],
    "Cafeter\xEDas y restaurantes": ["Restauraci\xF3n y ocio", "Restaurantes"],
    "Cine, teatro y espect\xE1culos": ["Restauraci\xF3n y ocio", "Ocio y cultura"],
    "Ocio y viajes (otros)": ["Restauraci\xF3n y ocio", "Ocio y cultura"],
    "Hotel y alojamiento": ["Viajes", "Viajes"],
    "Taxis y Carsharing": ["Transporte", "Taxi / VTC"],
    "Transporte p\xFAblico": ["Transporte", "Transporte p\xFAblico"],
    "Gasolina y combustible": ["Transporte", "Coche y combustible"],
    "Peajes": ["Transporte", "Parking y peajes"],
    "Parking y garaje": ["Transporte", "Parking y peajes"],
    "Mantenimiento de veh\xEDculo": ["Transporte", "Coche y combustible"],
    "Agua": ["Vivienda", "Suministros"],
    "Luz y gas": ["Vivienda", "Suministros"],
    "Tel\xE9fono, TV e internet": ["Vivienda", "Suministros"],
    "Mantenimiento del hogar": ["Vivienda", "Hogar y mantenimiento"],
    "Decoraci\xF3n y mobiliario": ["Vivienda", "Hogar y mantenimiento"],
    "Farmacia, herbolario y nutrici\xF3n": ["Salud y cuidado", "Farmacia"],
    "Belleza, peluquer\xEDa y perfumer\xEDa": ["Salud y cuidado", "Cuidado personal"],
    "Ropa y complementos": ["Compras", "Ropa"],
    "Electr\xF3nica": ["Compras", "Tecnolog\xEDa"],
    "Regalos y juguetes": ["Regalos y otros", "Regalos y otros"],
    "Suscripciones": ["Suscripciones", "Suscripciones"],
    "Billetes de viaje": ["Viajes", "Viajes"],
    "Deporte y gimnasio": ["Salud y cuidado", "Deporte"],
    "Dentista, m\xE9dico": ["Salud y cuidado", "M\xE9dico y dentista"],
    "Veh\xEDculo y transporte (otros)": ["Transporte", "Coche y combustible"],
    "Loter\xEDas y apuestas": ["Restauraci\xF3n y ocio", "Ocio y cultura"],
    "Pago de impuestos": ["Impuestos y seguros", "IRPF / IVA"]
  };
  var isCashDeposit = (t) => t.amount > 0 && (/^INGRESO (DE |EN )?EFECTIVO|INGRESO EN CAJERO|^DEP[OÓ]SITO EN EFECTIVO/i.test(t.description) || /ingreso.*efectivo/i.test(t.bankSubcategory ?? ""));
  var isAtm = (t) => /^REINTEGRO|CAJERO/i.test(t.description) || t.bankSubcategory === "Cajeros";
  function similarityKey(t) {
    if (t.counterparty) return { field: "counterparty", value: t.counterparty };
    return { field: "merchant", value: t.merchant };
  }
  function categorize(raw, accounts, rules = [], overrides = {}, groups = []) {
    const acc = new Map(accounts.map((o) => [o.iban, o]));
    const out = raw.map((t) => {
      const a = acc.get(t.iban) ?? { iban: t.iban, name: `Cuenta \xB7\xB7\xB7${t.iban.slice(-4)}`, scope: "personal", kind: "checking" };
      const up = t.description.toUpperCase();
      const c = {
        ...t,
        account: a.name,
        merchant: normalizeMerchant(t.description),
        group: "",
        category: "",
        kind: t.amount < 0 ? "expense" : "income",
        origin: "bandeja",
        confidence: 0,
        scope: a.scope
      };
      const party = t.description.match(/^(?:Bizum (?:enviado a|recibido de)|Transferencia (?:emitida a|recibida de)) (.+)$/i);
      if (party) {
        const [n2, con] = splitParty(party[1]);
        c.counterparty = title(n2);
        c.concept = con || void 0;
      }
      const seed = SEED_RULES.find((r) => r.re.test(up));
      if (seed) Object.assign(c, { group: seed.group, category: seed.category, origin: "regla", confidence: seed.conf, scope: seed.scope ?? a.scope, flag: seed.flag, kind: seed.kind ?? c.kind });
      else if (/^BIZUM|^TRANSFERENCIA/.test(up)) {
        const k = CONCEPT.find(([re]) => re.test((c.concept ?? "").toUpperCase()));
        if (k) Object.assign(c, { group: k[1], category: k[2], origin: "concepto", confidence: 0.75, kind: "expense", flag: t.amount > 0 ? `Te devuelven parte de un gasto (\xAB${c.concept}\xBB)` : `Pagado por Bizum/transferencia (\xAB${c.concept}\xBB)` });
        else c.flag = c.concept ? `Concepto \xAB${c.concept}\xBB sin regla` : "Sin concepto";
      } else if (t.bankSubcategory && BANK_MAP[t.bankSubcategory]) {
        const [g2, cat] = BANK_MAP[t.bankSubcategory];
        Object.assign(c, { group: g2, category: cat, origin: "banco", confidence: 0.6, flag: `Seg\xFAn el banco: ${t.bankSubcategory}` });
      } else c.flag = t.bankSubcategory ? `Banco: ${t.bankSubcategory}` : "Comercio desconocido";
      if (/^REINTEGRO|CAJERO/.test(up) || t.bankSubcategory === "Cajeros")
        Object.assign(c, { group: "Traspasos internos", category: "Traspasos internos", origin: "traspaso", confidence: 0.97, kind: "transfer", flag: "Efectivo retirado \u2192 cuenta Efectivo" });
      if (isCashDeposit(t))
        Object.assign(c, { group: "Traspasos internos", category: "Traspasos internos", origin: "traspaso", confidence: 0.97, kind: "transfer", flag: "Efectivo ingresado desde la cuenta Efectivo" });
      if (/LIQUIDACI[ÓO]N TARJETA/.test(up) || t.bankSubcategory === "Liquidaci\xF3n tarjeta de cr\xE9dito ING")
        Object.assign(c, { group: "Traspasos internos", category: "Traspasos internos", origin: "traspaso", confidence: 0.9, kind: "transfer", flag: "Pago de la tarjeta de cr\xE9dito" });
      const inv = up.match(/\b(F\d{4,})\b/);
      if (inv && c.category === "Facturaci\xF3n") c.invoice = inv[1];
      return c;
    });
    for (const c of out) if (c.group && c.kind === "income" && kindOfGroup(c.group) === "expense") c.kind = "expense";
    const isTr = (c) => /^TRASPASO/i.test(c.description) || c.bankSubcategory === "Traspaso entre cuentas";
    const trs = out.filter(isTr);
    for (const o of trs) Object.assign(o, { group: "Traspasos internos", category: "Traspasos internos", origin: "traspaso", confidence: 0.9, kind: "transfer", flag: "Traspaso a otra cuenta propia" });
    let g = 0;
    for (const o of trs.filter((x) => x.amount < 0)) {
      const i = trs.find((x) => !x.transferGroup && x.amount === -o.amount && x.date === o.date && x.iban !== o.iban);
      if (!i) continue;
      const id = `T${++g}`, s = acc.get(o.iban), d = acc.get(i.iban);
      for (const x of [o, i]) Object.assign(x, { confidence: 0.99, transferGroup: id, flag: `${s?.name ?? o.iban} \u2192 ${d?.name ?? i.iban}${s && d && s.scope !== d.scope ? " \xB7 a la reserva fiscal" : ""}` });
    }
    const days = (a, b) => (Date.parse(a) - Date.parse(b)) / 864e5;
    for (const b of out.filter((x) => x.amount > 0 && /^BIZUM RECIBIDO/i.test(x.description))) {
      const mirror = out.find((e2) => e2.amount === -b.amount && e2.counterparty === b.counterparty && e2.id !== b.id && Math.abs(days(b.date, e2.date)) <= 5);
      if (mirror && mirror.category) {
        Object.assign(b, { group: mirror.group, category: mirror.category, linkedTo: mirror.id, confidence: 0.9, flag: `Devuelve el Bizum enviado a ${mirror.counterparty}` });
        continue;
      }
      const word = (b.concept ?? "").toUpperCase().split(/\s+/).find((w) => w.length > 4);
      const cand = out.filter((e2) => e2.amount < 0 && e2.kind === "expense" && e2.iban === b.iban && days(b.date, e2.date) >= 0 && days(b.date, e2.date) <= 5 && (word && e2.description.toUpperCase().includes(word) || b.category && e2.category === b.category));
      const has = (e2) => Number(!!word && e2.description.toUpperCase().includes(word));
      const e = cand.sort((x, y) => has(y) - has(x) || y.date.localeCompare(x.date) || Math.abs(y.amount) - Math.abs(x.amount))[0];
      if (e) Object.assign(b, { group: e.group, category: e.category, linkedTo: e.id, confidence: Math.max(b.confidence, 0.85), flag: `Compensa \xAB${e.merchant}\xBB (${e.amount.toFixed(2)} \u20AC) del ${e.date.slice(8)}/${e.date.slice(5, 7)}` });
    }
    for (const c of out) {
      const r = rules.find((u) => u.field === "merchant" && u.value === c.merchant || u.field === "counterparty" && u.value === c.counterparty || u.field === "text" && c.description.toUpperCase().includes(u.value.toUpperCase()));
      if (r) apply(c, r.group, r.category, r.scope, "tu regla", 1, groups);
      const o = overrides[c.id];
      if (o) {
        apply(c, o.group, o.category, o.scope, "correcci\xF3n", 1, groups);
        c.note = o.note;
      }
    }
    return out;
  }
  function apply(c, group, category, scope, origin, conf, groups) {
    c.group = group;
    c.category = category;
    c.origin = origin;
    c.confidence = conf;
    if (scope) c.scope = scope;
    const k = kindOfGroup(group, groups);
    c.kind = k ?? (c.amount < 0 ? "expense" : "income");
    if (isIncomeGroup(group, groups)) c.kind = c.amount >= 0 ? "income" : "expense";
    c.flag = origin === "correcci\xF3n" ? "Corregido por ti" : "Regla tuya";
  }

  // src/core/store.ts
  var CASH = "CASH";
  function emptyStore() {
    return {
      app: "finanzas",
      version: 1,
      updated: (/* @__PURE__ */ new Date()).toISOString(),
      raw: [],
      imports: [],
      rules: [],
      overrides: {},
      balances: {},
      groups: [],
      categories: [],
      plan: { items: [] },
      assets: [],
      ops: [],
      prices: [],
      brokers: [],
      taxonomy: {},
      accounts: [{ iban: CASH, name: "Efectivo", scope: "personal", kind: "cash", role: "Gastos en efectivo apuntados a mano" }]
    };
  }
  function validateStore(x) {
    if (!x || x.app !== "finanzas" || !Array.isArray(x.raw) || !Array.isArray(x.accounts)) throw new Error("El archivo no es una copia de Finanzas.");
    const e = emptyStore();
    return { ...e, ...x, groups: Array.isArray(x.groups) ? x.groups : [], categories: Array.isArray(x.categories) ? x.categories : [], rules: x.rules ?? [], overrides: x.overrides ?? {}, balances: x.balances ?? {}, imports: x.imports ?? [], plan: migratePlan(x.plan), assets: Array.isArray(x.assets) ? x.assets : [], ops: Array.isArray(x.ops) ? x.ops : [], prices: Array.isArray(x.prices) ? x.prices : [], brokers: Array.isArray(x.brokers) ? x.brokers : [], taxonomy: x.taxonomy && typeof x.taxonomy === "object" ? x.taxonomy : {} };
  }
  function importParsed(s, p, fileName, now = (/* @__PURE__ */ new Date()).toISOString()) {
    const have = new Set(s.raw.map((t) => t.id));
    let added = 0, dup = 0;
    for (const a of p.accounts) {
      if (!s.accounts.some((x) => x.iban === a.iban))
        s.accounts.push({
          iban: a.iban,
          name: a.accountKind === "card" ? `Tarjeta de cr\xE9dito \xB7\xB7\xB7${a.iban.slice(-4)}` : `${a.product === "NARANJA" ? "Naranja" : "Cuenta"} \xB7\xB7\xB7${a.iban.slice(-4)}`,
          scope: "personal",
          kind: a.accountKind ?? (a.product === "NARANJA" ? "savings" : "checking"),
          role: a.accountKind === "card" ? "Se paga desde la cuenta con la \xABLiquidaci\xF3n tarjeta\xBB" : void 0
        });
      for (const t of a.txs) {
        if (have.has(t.id)) {
          const old = s.raw.find((r) => r.id === t.id);
          if (t.source === "xls" && old.source === "pdf") Object.assign(old, { description: t.description, bankCategory: t.bankCategory, bankSubcategory: t.bankSubcategory, source: "xls" });
          if (t.state && old.state !== t.state) old.state = t.state;
          dup++;
          continue;
        }
        s.raw.push(t);
        have.add(t.id);
        added++;
        if (/^REINTEGRO|CAJERO/i.test(t.description) || t.bankSubcategory === "Cajeros") {
          const m = { id: "c" + t.id, iban: CASH, date: t.date, description: "Traspaso recibido \xB7 retirada de cajero", amount: -t.amount, balance: null, source: "manual", seq: 0 };
          if (!have.has(m.id)) {
            s.raw.push(m);
            have.add(m.id);
          }
        }
        if (isCashDeposit(t)) {
          const m = { id: "c" + t.id, iban: CASH, date: t.date, description: "Traspaso emitido \xB7 ingreso de efectivo en el banco", amount: -t.amount, balance: null, source: "manual", seq: 0 };
          if (!have.has(m.id)) {
            s.raw.push(m);
            have.add(m.id);
          }
        }
      }
      if (a.closing != null && a.to && (!s.balances[a.iban] || s.balances[a.iban].date <= a.to)) s.balances[a.iban] = { date: a.to, balance: a.closing };
    }
    const rec = {
      id: hash(fileName + now),
      file: fileName,
      kind: p.kind,
      period: p.period,
      at: now,
      added,
      duplicates: dup,
      accounts: p.accounts.map((a) => a.iban.slice(-4)),
      ok: p.accounts.every((a) => a.ok),
      errors: p.accounts.flatMap((a) => a.errors.map((e) => `\xB7\xB7\xB7${a.iban.slice(-4)}: ${e}`))
    };
    s.imports.push(rec);
    s.updated = now;
    return rec;
  }
  var isBankMirror = (id) => id.length === 17 && id[0] === "c";
  var cashId = (date, amount, d) => txId(CASH, date, amount, null, d + Date.now() + Math.random());
  function addCashIn(s, date, amount, description, group = "Otros ingresos", category = "Efectivo recibido") {
    if (!(amount > 0)) throw new Error("Importe no v\xE1lido");
    const t = { id: cashId(date, amount, description), iban: CASH, date, description, amount: Math.abs(amount), balance: null, source: "manual", seq: 0 };
    s.raw.push(t);
    s.overrides[t.id] = { group, category };
    s.updated = (/* @__PURE__ */ new Date()).toISOString();
    return t;
  }
  var cashBalance = (s, upTo = "9999-12-31") => Math.round(s.raw.filter((r) => r.iban === CASH && r.date <= upTo).reduce((a, r) => a + r.amount, 0) * 100) / 100;
  function cashCount(s, date, counted) {
    if (!(counted >= 0)) throw new Error("Importe no v\xE1lido");
    const diff = Math.round((counted - cashBalance(s, date)) * 100) / 100;
    if (Math.abs(diff) < 5e-3) return null;
    const t = { id: cashId(date, diff, "arqueo"), iban: CASH, date, description: diff < 0 ? "Arqueo \xB7 gastos en efectivo sin apuntar" : "Arqueo \xB7 efectivo de m\xE1s", amount: diff, balance: null, source: "manual", seq: 9 };
    s.raw.push(t);
    s.overrides[t.id] = diff < 0 ? { group: "Regalos y otros", category: "Efectivo sin detallar" } : { group: "Otros ingresos", category: "Efectivo recibido" };
    s.updated = (/* @__PURE__ */ new Date()).toISOString();
    return t;
  }
  function removeCash(s, id) {
    const t = s.raw.find((r) => r.id === id);
    if (!t || t.iban !== CASH || isBankMirror(id) || id[0] === "c" && s.raw.some((r) => r.id === id.slice(1) && r.iban !== CASH)) throw new Error("Este movimiento viene del banco y no se puede borrar.");
    s.raw = s.raw.filter((r) => r.id !== id);
    delete s.overrides[id];
    s.updated = (/* @__PURE__ */ new Date()).toISOString();
  }
  function addCash(s, date, amount, description, group, category) {
    if (!(amount > 0)) throw new Error("Importe no v\xE1lido");
    const t = { id: cashId(date, -Math.abs(amount), description), iban: CASH, date, description, amount: -Math.abs(amount), balance: null, source: "manual", seq: 0 };
    s.raw.push(t);
    s.overrides[t.id] = { group, category };
    s.updated = (/* @__PURE__ */ new Date()).toISOString();
    return t;
  }
  function correct(s, tx, group, category, scope, similar) {
    s.overrides[tx.id] = { ...s.overrides[tx.id] ?? {}, group, category, scope };
    let n2 = 1;
    if (similar) {
      const key2 = similarityKey(tx);
      s.rules = s.rules.filter((r) => !(r.field === key2.field && r.value === key2.value));
      s.rules.push({ id: hash(key2.field + key2.value), ...key2, group, category, scope, created: (/* @__PURE__ */ new Date()).toISOString() });
      n2 = derive(s).filter((t) => (key2.field === "merchant" ? t.merchant : t.counterparty) === key2.value).length;
    }
    s.updated = (/* @__PURE__ */ new Date()).toISOString();
    return n2;
  }
  function correctMany(s, txs, group, category, scope, similar) {
    const keys = /* @__PURE__ */ new Map();
    for (const tx of txs) {
      const prev = s.overrides[tx.id] ?? {};
      s.overrides[tx.id] = { ...prev, group, category, scope: scope ?? prev.scope };
      if (similar) {
        const k = similarityKey(tx);
        if (k.value) keys.set(k.field + "|" + k.value, k);
      }
    }
    for (const k of keys.values()) {
      s.rules = s.rules.filter((r) => !(r.field === k.field && r.value === k.value));
      s.rules.push({ id: hash(k.field + k.value), ...k, group, category, scope, created: (/* @__PURE__ */ new Date()).toISOString() });
    }
    s.updated = (/* @__PURE__ */ new Date()).toISOString();
    if (!similar) return { moved: txs.length, rules: 0 };
    const set = new Set([...keys.values()].map((k) => k.field + "|" + k.value));
    const moved = derive(s).filter((t) => {
      const k = similarityKey(t);
      return set.has(k.field + "|" + k.value);
    }).length;
    return { moved: Math.max(moved, txs.length), rules: keys.size };
  }
  function setAccount(s, iban, patch) {
    const a = s.accounts.find((x) => x.iban === iban);
    if (a) Object.assign(a, patch);
    s.updated = (/* @__PURE__ */ new Date()).toISOString();
  }
  var derive = (s) => categorize(s.raw, s.accounts, s.rules, s.overrides, s.groups).sort((a, b) => a.date.localeCompare(b.date) || a.iban.localeCompare(b.iban) || a.seq - b.seq);
  var categoriesOf = (s) => allCategories(s.groups, s.categories);
  var isBuiltinCategory = (group, name) => !!CATEGORIES[group]?.includes(name);
  var isBuiltinGroup = (group) => group in CATEGORIES;
  var groupKindOf = (s, g) => s.groups.find((x) => x.name === g)?.kind ?? (g === "Traspasos internos" || g === "Ahorro e inversi\xF3n" || g === "Ignorar" ? "transfer" : g === "Ingresos profesionales" || g === "Otros ingresos" ? "income" : "expense");
  function addCategory(s, group, name, kind = "expense") {
    group = group.trim();
    name = name.trim();
    if (!group || !name) throw new Error("Pon nombre al grupo y a la categor\xEDa.");
    if (group.includes("|") || name.includes("|")) throw new Error("El nombre no puede llevar \xAB|\xBB.");
    const all = categoriesOf(s);
    if (all[group]?.some((c) => c.toLowerCase() === name.toLowerCase())) throw new Error(`\xAB${name}\xBB ya existe en ${group}.`);
    if (!all[group]) s.groups.push({ name: group, kind });
    s.categories.push({ group, name });
    s.updated = (/* @__PURE__ */ new Date()).toISOString();
  }
  function renameCategory(s, group, from, to) {
    to = to.trim();
    if (isBuiltinCategory(group, from)) throw new Error("Las categor\xEDas predefinidas no se pueden renombrar.");
    if (!to || to.includes("|")) throw new Error("Nombre no v\xE1lido.");
    if (categoriesOf(s)[group]?.some((c2) => c2.toLowerCase() === to.toLowerCase() && c2 !== from)) throw new Error(`\xAB${to}\xBB ya existe en ${group}.`);
    const c = s.categories.find((x) => x.group === group && x.name === from);
    if (!c) throw new Error("Categor\xEDa no encontrada.");
    c.name = to;
    return reassign(s, group, from, group, to);
  }
  function deleteCategory(s, group, name, toGroup, toCat) {
    if (isBuiltinCategory(group, name)) throw new Error("Las categor\xEDas predefinidas no se pueden borrar.");
    s.categories = s.categories.filter((x) => !(x.group === group && x.name === name));
    const n2 = reassign(s, group, name, toGroup, toCat);
    if (!isBuiltinGroup(group) && !s.categories.some((x) => x.group === group)) s.groups = s.groups.filter((g) => g.name !== group);
    return n2;
  }
  function reassign(s, g, c, ng, nc) {
    let n2 = 0;
    for (const r of s.rules) if (r.group === g && r.category === c) {
      r.group = ng;
      r.category = nc;
      n2++;
    }
    for (const o of Object.values(s.overrides)) if (o.group === g && o.category === c) {
      o.group = ng;
      o.category = nc;
      n2++;
    }
    s.updated = (/* @__PURE__ */ new Date()).toISOString();
    return n2;
  }
  var FREQ_LABEL = { monthly: "Mensual", quarterly: "Trimestral", semiannual: "Semestral", annual: "Anual", once: "Puntual" };
  var STEP = { monthly: 1, quarterly: 3, semiannual: 6, annual: 12, once: 0 };
  function migratePlan(p) {
    if (p && Array.isArray(p.items)) return { items: p.items };
    const items = [];
    for (const [k, v] of Object.entries(p?.budgets ?? {})) {
      const [g, c] = k.split("|");
      items.push(newItem({ name: c, kind: "gasto", group: g, category: c, amount: Number(v), freq: "monthly", month: 1 }));
    }
    if (p?.income) items.push(newItem({ name: "Ingresos", kind: "ingreso", group: "Ingresos profesionales", category: "Facturaci\xF3n", amount: p.income, freq: "monthly", month: 1 }));
    if (p?.pro) items.push(newItem({ name: "Profesional e impuestos", kind: "profesional", group: "Actividad profesional", category: "Cuota aut\xF3nomo", amount: p.pro, freq: "monthly", month: 1 }));
    return { items };
  }
  function newItem(x) {
    return { id: hash(JSON.stringify(x) + Math.random()), ...x };
  }
  function occurs(it, ym) {
    const m = Number(ym.slice(5));
    if (it.freq === "once") return it.once === ym;
    return ((m - it.month) % STEP[it.freq] + 12) % 12 % STEP[it.freq] === 0;
  }
  function planned(items, months, filter = () => true) {
    let t = 0;
    for (const it of items) if (filter(it)) {
      for (const m of months) if (occurs(it, m)) t += it.amount;
    }
    return Math.round(t * 100) / 100;
  }
  var perYear = (it) => it.freq === "once" ? it.amount : it.amount * (12 / STEP[it.freq]);
  function addPlanItem(s, x) {
    if (!x.name?.trim()) throw new Error("Pon un nombre a la partida.");
    if (!(x.amount > 0)) throw new Error("El importe debe ser mayor que cero.");
    if (!(x.month >= 1 && x.month <= 12)) throw new Error("Mes no v\xE1lido.");
    if (x.freq === "once" && !/^\d{4}-\d{2}$/.test(x.once ?? "")) throw new Error("Indica el mes de la partida puntual.");
    const it = newItem({ ...x, name: x.name.trim(), amount: Math.round(x.amount * 100) / 100 });
    s.plan.items.push(it);
    s.updated = (/* @__PURE__ */ new Date()).toISOString();
    return it;
  }
  function updatePlanItem(s, id, patch) {
    const it = s.plan.items.find((x) => x.id === id);
    if (!it) throw new Error("Partida no encontrada.");
    const next = { ...it, ...patch };
    if (!(next.amount > 0)) throw new Error("El importe debe ser mayor que cero.");
    if (!next.name?.trim()) throw new Error("Pon un nombre a la partida.");
    Object.assign(it, next);
    s.updated = (/* @__PURE__ */ new Date()).toISOString();
  }
  function removePlanItem(s, id) {
    s.plan.items = s.plan.items.filter((x) => x.id !== id);
    s.updated = (/* @__PURE__ */ new Date()).toISOString();
  }
  function monthSpan(from, to) {
    const out = [];
    let [y, m] = from.split("-").map(Number);
    const [ty, tm] = to.split("-").map(Number);
    while (y < ty || y === ty && m <= tm) {
      out.push(`${y}-${String(m).padStart(2, "0")}`);
      if (++m > 12) {
        m = 1;
        y++;
      }
      if (out.length > 1200) break;
    }
    return out;
  }
  var shiftMonth = (ym, n2) => {
    const [y, m] = ym.split("-").map(Number);
    const t = y * 12 + (m - 1) + n2;
    return `${Math.floor(t / 12)}-${String(t % 12 + 1).padStart(2, "0")}`;
  };

  // src/core/assets.ts
  var ASSET_KIND_LABEL = { pension: "Plan de pensiones", fund: "Fondo de inversi\xF3n", stock: "Acciones", etf: "ETF", crypto: "Cripto", pe: "Capital privado", loan: "Pr\xE9stamo concedido", other: "Otro" };
  var PENSION_LIMIT_AUTONOMO = 5750;
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  var dmy = (s) => s.split("/").reverse().join("-");
  var longDate = (s) => {
    const m = s.toLowerCase().match(/(\d{1,2}) de (\w+) de (\d{4})/);
    if (!m) return "";
    const mi = MESES.indexOf(m[2]);
    return mi < 0 ? "" : `${m[3]}-${String(mi + 1).padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  };
  var N = "(-?[\\d.]+,\\d+)";
  function parsePensionPdf(lines) {
    const L = lines.map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean), T = L.join("\n");
    if (!/cobas/i.test(T)) return null;
    const code = (T.match(/Cod\. DGS: (N\d{4})\b/) || T.match(/-(N\d{4})\b/) || [])[1];
    const asset = { name: "Cobas Aut\xF3nomos PPES", provider: "Cobas", kind: "pension", code };
    const get = (re) => {
      for (const l of L) {
        const m = l.match(re);
        if (m) return m;
      }
      return null;
    };
    if (/Resguardo de Operaci/i.test(T)) {
      const tipo = get(/^Tipo de operación (.+)$/)?.[1] ?? "", date = longDate(get(/^Fecha de la operación (.+)$/)?.[1] ?? "");
      const units = num(get(new RegExp(`^Unidades de cuenta ${N}$`))?.[1] ?? "NaN"), price = num(get(new RegExp(`^Valor unitario de la operaci\xF3n ${N}$`))?.[1] ?? "NaN");
      const amount = num(get(new RegExp(`^Importe de la operaci\xF3n ${N} ?\u20AC?$`))?.[1] ?? "NaN");
      if (!date || !(units > 0) || !(amount > 0)) throw new Error("No se han encontrado los datos de la operaci\xF3n en el resguardo.");
      const out = /rescate|traspaso de salida|prestaci/i.test(tipo);
      return { kind: "pension-op", asset, period: date, ops: [{ date, type: out ? "withdrawal" : "contribution", units: out ? -units : units, price, amount: out ? -amount : amount, source: "resguardo" }], prices: [{ date, price, source: "resguardo" }] };
    }
    if (/Información Fiscal/i.test(T)) {
      const year = +(get(/Ejercicio (\d{4})/)?.[1] ?? 0);
      const units = num(get(new RegExp(`^Unidades de cuenta ${N}$`))?.[1] ?? "NaN"), price = num(get(new RegExp(`^Valor unitario de participaci\xF3n ${N}$`))?.[1] ?? "NaN");
      const value = num(get(new RegExp(`^Derechos consolidados ${N}$`))?.[1] ?? "NaN"), contrib = num(get(new RegExp(`^Aportaciones propias ${N}$`))?.[1] ?? "0");
      if (!year || !(units > 0) || !(price > 0)) throw new Error("No se han encontrado los datos fiscales del ejercicio.");
      const date = `${year}-12-31`;
      return { kind: "pension-fiscal", asset, period: `Ejercicio ${year}`, year, contributionsYear: contrib, ops: [], prices: [{ date, price, units, value, source: "fiscal" }], check: { date, units } };
    }
    if (/Estado de posiciones a (\d{2}\/\d{2}\/\d{4})/.test(T)) {
      const date = dmy(T.match(/Estado de posiciones a (\d{2}\/\d{2}\/\d{4})/)[1]);
      const units = num(get(new RegExp(`^Participaciones ${N}$`))?.[1] ?? "NaN");
      const price = num(get(new RegExp(`^\\S+ \\S+ \\d{2}/\\d{2}/\\d{4} (\\d+,\\d{6}) \u20AC$`))?.[1] ?? "NaN");
      const value = num(get(new RegExp(`^\\S+ \\S+ \\d{2}/\\d{2}/\\d{4} ([\\d.]+,\\d{2}) \u20AC$`))?.[1] ?? "NaN");
      if (!(units > 0) || !(price > 0)) throw new Error("No se han encontrado las participaciones en el estado de posiciones.");
      const ops = [];
      for (const l of L) {
        const m = l.match(/^(\d{2}\/\d{2}\/\d{4}) (\d+,\d+) (\d+,\d+) € ([\d.]+,\d{2}) € ([\d.]+,\d{2}) € ([\d.]+,\d{2}) €$/);
        if (m) ops.push({ date: dmy(m[1]), type: "contribution", units: num(m[2]), price: num(m[3]), amount: num(m[4]), source: "estado" });
      }
      return { kind: "pension-position", asset, period: date, ops, prices: [{ date, price, units, value: value > 0 ? value : Math.round(units * price * 100) / 100, source: "estado" }, ...ops.map((o) => ({ date: o.date, price: o.price, source: "estado" }))], check: { date, units } };
    }
    return null;
  }
  var opId = (asset, o) => hash([asset, o.date, o.units.toFixed(6), o.amount.toFixed(2)].join("|"));
  function resolveAsset(s, a) {
    let x = a.code && s.assets.find((y) => y.code === a.code) || s.assets.find((y) => y.provider === a.provider && y.kind === a.kind && y.name === a.name) || (s.assets.filter((y) => y.provider === a.provider && y.kind === a.kind).length === 1 ? s.assets.find((y) => y.provider === a.provider && y.kind === a.kind) : void 0);
    if (!x) {
      x = { id: "as" + hash(a.provider + a.name + (a.code ?? "")), name: a.name, kind: a.kind, provider: a.provider, code: a.code, currency: "EUR" };
      s.assets.push(x);
    } else if (a.code && !x.code) x.code = a.code;
    return x;
  }
  function importAssetDoc(s, d) {
    const asset = resolveAsset(s, d.asset);
    let added = 0, dup = 0, pr = 0;
    for (const o of d.ops) {
      const id = opId(asset.id, o);
      if (s.ops.some((x) => x.id === id)) {
        dup++;
        continue;
      }
      s.ops.push({ id, asset: asset.id, ...o });
      added++;
    }
    for (const p of d.prices) {
      const i = s.prices.findIndex((x) => x.asset === asset.id && x.date === p.date);
      const rank = (src) => ({ resguardo: 1, estado: 2, fiscal: 3, manual: 4 })[src] ?? 0;
      if (i < 0) {
        s.prices.push({ asset: asset.id, ...p });
        pr++;
      } else if (rank(p.source) >= rank(s.prices[i].source) || p.units != null && s.prices[i].units == null) s.prices[i] = { ...s.prices[i], ...p, asset: asset.id };
    }
    s.ops.sort((a, b) => a.date.localeCompare(b.date));
    s.prices.sort((a, b) => a.date.localeCompare(b.date));
    return { asset, added, duplicates: dup, prices: pr, warnings: checkAsset(s, asset.id) };
  }
  function checkAsset(s, id) {
    const w = [];
    for (const p of s.prices.filter((x) => x.asset === id && x.units != null)) {
      const u = unitsAt(s, id, p.date);
      if (Math.abs(u - p.units) > 5e-4) w.push(`A ${p.date.split("-").reverse().join("/")} la gestora indica ${p.units.toLocaleString("es-ES", { maximumFractionDigits: 6 })} participaciones y con las operaciones importadas salen ${u.toLocaleString("es-ES", { maximumFractionDigits: 6 })}: falta alg\xFAn resguardo de aportaci\xF3n${u > p.units ? " o hay un rescate sin importar" : ""}.`);
    }
    return w;
  }
  var unitsAt = (s, id, date = "9999-12-31") => Math.round(s.ops.filter((o) => o.asset === id && o.date <= date).reduce((a, o) => a + o.units, 0) * 1e6) / 1e6;
  var investedAt = (s, id, date = "9999-12-31") => Math.round(s.ops.filter((o) => o.asset === id && o.date <= date && (o.type === "contribution" || o.type === "buy" || o.type === "withdrawal" || o.type === "sell")).reduce((a, o) => a + o.amount, 0) * 100) / 100;
  var priceAt = (s, id, date = "9999-12-31") => s.prices.filter((p) => p.asset === id && p.date <= date).at(-1);
  function position(s, id, date = "9999-12-31") {
    const asset = s.assets.find((a) => a.id === id), units = unitsAt(s, id, date), invested = investedAt(s, id, date), p = priceAt(s, id, date);
    const price = p?.price ?? 0, value = p && p.value != null && Math.abs((p.units ?? units) - units) < 5e-4 ? p.value : Math.round(units * price * 100) / 100;
    const flows = s.ops.filter((o) => o.asset === id && o.date <= date).map((o) => ({ date: o.date, amount: -o.amount }));
    if (p && value) flows.push({ date: p.date, amount: value });
    return { asset, units, invested, avgCost: units ? invested / units : 0, price, priceDate: p?.date ?? "", value, gain: value - invested, gainPct: invested ? (value - invested) / invested : 0, irr: xirr(flows) };
  }
  function history(s, id) {
    return s.prices.filter((p) => p.asset === id).map((p) => {
      const u = unitsAt(s, id, p.date);
      return { date: p.date, value: p.value != null && p.units != null && Math.abs(p.units - u) < 5e-4 ? p.value : Math.round(u * p.price * 100) / 100, invested: investedAt(s, id, p.date), price: p.price };
    });
  }
  function contributionsByYear(s, id) {
    const y = {};
    s.ops.filter((o) => o.asset === id && o.type === "contribution").forEach((o) => {
      y[o.date.slice(0, 4)] = (y[o.date.slice(0, 4)] ?? 0) + o.amount;
    });
    return y;
  }
  function xirr(flows) {
    if (flows.length < 2 || !flows.some((f) => f.amount > 0) || !flows.some((f) => f.amount < 0)) return null;
    const t0 = Date.parse(flows[0].date), yr = (d) => (Date.parse(d) - t0) / 315576e5;
    if (Math.max(...flows.map((f) => yr(f.date))) < 0.05) return null;
    const npv = (r) => flows.reduce((a, f) => a + f.amount / Math.pow(1 + r, yr(f.date)), 0);
    let lo = -0.99, hi = 10;
    if (npv(lo) * npv(hi) > 0) return null;
    for (let i = 0; i < 200; i++) {
      const m = (lo + hi) / 2;
      if (npv(lo) * npv(m) <= 0) hi = m;
      else lo = m;
    }
    return (lo + hi) / 2;
  }
  function removeAsset(s, id) {
    s.assets = s.assets.filter((a) => a.id !== id);
    s.ops = s.ops.filter((o) => o.asset !== id);
    s.prices = s.prices.filter((p) => p.asset !== id);
  }
  function addManualPrice(s, id, date, price) {
    if (!(price > 0) || !/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error("Valor no v\xE1lido");
    const i = s.prices.findIndex((p2) => p2.asset === id && p2.date === date), p = { asset: id, date, price, source: "manual" };
    if (i < 0) s.prices.push(p);
    else s.prices[i] = p;
    s.prices.sort((a, b) => a.date.localeCompare(b.date));
  }

  // src/core/brokers.ts
  function parseCsv(text) {
    const out = [];
    let row = [], f = "", q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) {
        if (c === '"') {
          if (text[i + 1] === '"') {
            f += '"';
            i++;
          } else q = false;
        } else f += c;
      } else if (c === '"') q = true;
      else if (c === ",") {
        row.push(f);
        f = "";
      } else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(f);
        out.push(row);
        row = [];
        f = "";
      } else f += c;
    }
    if (f !== "" || row.length) {
      row.push(f);
      out.push(row);
    }
    return out.filter((r) => r.some((x) => x.trim() !== ""));
  }
  var ORD = { deposit: 0, buy: 1, sell: 2 };
  var byDay = (a, b) => a.date.localeCompare(b.date) || (a.time ?? "").localeCompare(b.time ?? "") || (ORD[a.type] ?? 3) - (ORD[b.type] ?? 3);
  var n = (x) => x == null || x.trim() === "" || x.trim() === "-" ? 0 : Number(x);
  var isIsin = (x) => /^[A-Z]{2}[A-Z0-9]{9}\d$/.test(x);
  var nEs = (x) => x == null || x.trim() === "" ? 0 : Number(x.trim().replace(/\./g, "").replace(",", "."));
  function parseDegiroTransactions(text) {
    const rows = parseCsv(text.replace(/^\uFEFF/, ""));
    const h = rows[0]?.map((x) => x.trim().toLowerCase()) ?? [];
    if (!(h[0] === "fecha" || h[0] === "date") || !(h[3] === "isin") || !h.some((x) => /total eur/.test(x))) throw new Error("No es un informe de transacciones de Degiro.");
    const iTot = h.findIndex((x) => /total eur/.test(x)), iEur = h.findIndex((x) => /valor eur|value eur/.test(x)), iFx = h.findIndex((x) => /tipo de cambio|exchange rate/.test(x));
    const iFee = h.findIndex((x) => /costes de transacci|transaction and\/or third|transaction costs/.test(x)), iAuto = h.findIndex((x) => /autofx/.test(x)), iOrd = h.findIndex((x) => /id orden|order id/.test(x));
    const raw = rows.slice(1).filter((r) => /^\d{2}-\d{2}-\d{4}$/.test((r[0] ?? "").trim())).map((r) => ({
      date: r[0].trim().split("-").reverse().join("-"),
      time: (r[1] ?? "").trim(),
      name: r[2].trim(),
      isin: r[3].trim(),
      venue: (r[4] ?? "").trim(),
      qty: nEs(r[6]),
      price: nEs(r[7]),
      ccy: (r[8] ?? "").trim() || "EUR",
      total: nEs(r[iTot]),
      eur: nEs(r[iEur]),
      fx: nEs(r[iFx]),
      fee: nEs(r[iFee]) + (iAuto >= 0 ? nEs(r[iAuto]) : 0),
      order: iOrd >= 0 ? (r[iOrd] ?? "").trim() : ""
    }));
    const skip = /* @__PURE__ */ new Set();
    raw.forEach((a, i) => {
      if (a.order || skip.has(i)) return;
      const j = raw.findIndex((b, k) => k !== i && !skip.has(k) && !b.order && b.isin === a.isin && b.date === a.date && b.qty === -a.qty && b.price === a.price);
      if (j >= 0) {
        skip.add(i);
        skip.add(j);
      }
    });
    const seen = /* @__PURE__ */ new Map(), txs = [];
    raw.forEach((r, i) => {
      const key2 = ["DEGIRO", r.date, r.time, r.isin, r.qty, r.total.toFixed(2), r.order].join("|"), k = seen.get(key2) ?? 0;
      seen.set(key2, k + 1);
      const listing = skip.has(i);
      txs.push({
        id: hash(key2 + "#" + k),
        date: r.date,
        type: listing ? "other" : r.qty > 0 ? "buy" : "sell",
        symbol: r.isin,
        name: r.name,
        qty: listing ? 0 : r.qty,
        price: r.price,
        ccy: r.ccy,
        amount: listing ? 0 : r.total,
        commission: r.fee,
        fx: r.ccy === "EUR" || !r.fx ? 1 : 1 / r.fx,
        description: listing ? `Cambio de bolsa (${r.venue}) sin efecto` : `${r.name} \xB7 ${r.venue}`,
        time: r.time
      });
    });
    txs.sort(byDay);
    return { broker: "Degiro", account: "Degiro", base: "EUR", from: txs[0]?.date ?? "", to: txs.at(-1)?.date ?? "", cashEnd: null, txs };
  }
  function parseIbkrTransactions(text) {
    const rows = parseCsv(text.replace(/^\uFEFF/, ""));
    const head = rows.find((r) => r[0] === "Transaction History" && r[1] === "Header");
    if (!head) throw new Error("No es un historial de transacciones de Interactive Brokers.");
    const col = (name) => head.findIndex((h) => h.trim().toLowerCase() === name.toLowerCase());
    const C = { date: col("Date"), acc: col("Account"), desc: col("Description"), type: col("Transaction Type"), sym: col("Symbol"), qty: col("Quantity"), price: col("Price"), pccy: col("Price Currency"), gross: col("Gross Amount"), comm: col("Commission"), net: col("Net Amount"), fx: col("Exchange Rate") };
    if (C.date < 0 || C.net < 0 || C.type < 0) throw new Error("Faltan columnas en el historial de IBKR.");
    const summ = (k) => rows.find((r) => r[0] === "Summary" && r[1] === "Data" && r[2] === k)?.[3];
    const base = summ("Divisa base") ?? summ("Base Currency") ?? "EUR";
    const cashEnd = summ("Efectivo final") ?? summ("Ending Cash");
    const seen = /* @__PURE__ */ new Map();
    let account = "";
    const txs = [];
    for (const r of rows.filter((x) => x[0] === "Transaction History" && x[1] === "Data")) {
      const t = r[C.type].trim(), desc = r[C.desc].trim(), sym = r[C.sym].trim();
      account || (account = r[C.acc].trim());
      let type = "other";
      if (t === "Buy") type = "buy";
      else if (t === "Sell") type = "sell";
      else if (t === "Dividend" || t === "Payment in Lieu") type = "dividend";
      else if (t === "Foreign Tax Withholding" || /Withholding/i.test(t)) type = "withholding";
      else if (/Interest/i.test(t)) type = "interest";
      else if (/Fee|Commission/i.test(t)) type = "fee";
      else if (t === "Deposit") type = "deposit";
      else if (t === "Withdrawal") type = "withdrawal";
      else if (/Forex|Adjustment/i.test(t)) type = "fx";
      const net = n(r[C.net]), qty = type === "buy" || type === "sell" ? n(r[C.qty]) : 0;
      const base_ = [account, r[C.date], t, sym, qty, net.toFixed(6), desc].join("|"), k = seen.get(base_) ?? 0;
      seen.set(base_, k + 1);
      txs.push({
        id: hash(base_ + "#" + k),
        date: r[C.date].trim(),
        type,
        symbol: sym === "-" ? "" : sym,
        name: type === "buy" || type === "sell" ? desc : "",
        qty,
        price: type === "buy" || type === "sell" ? n(r[C.price]) : 0,
        ccy: (r[C.pccy] ?? "").trim().replace("-", "") || base,
        amount: net,
        commission: n(r[C.comm]),
        fx: n(r[C.fx]) || 1,
        description: desc
      });
    }
    txs.sort(byDay);
    return { broker: "Interactive Brokers", account, base, from: txs[0]?.date ?? "", to: txs.at(-1)?.date ?? "", cashEnd: cashEnd != null ? Number(cashEnd) : null, txs };
  }
  function importBrokerDoc(s, d) {
    let b = s.brokers.find((x) => x.name === d.broker && x.account === d.account);
    if (!b) {
      b = { id: "br" + hash(d.broker + d.account), name: d.broker, account: d.account, base: d.base, cash: null, txs: [], prices: {}, names: {} };
      s.brokers.push(b);
    }
    const have = new Set(b.txs.map((t) => t.id));
    let added = 0, dup = 0;
    for (const t of d.txs) {
      if (have.has(t.id)) {
        dup++;
        continue;
      }
      b.txs.push(t);
      have.add(t.id);
      added++;
      if (t.name && t.symbol) b.names[t.symbol] = t.name;
    }
    b.txs.sort(byDay);
    if (d.cashEnd != null && (!b.cash || d.to >= b.cash.date)) b.cash = { date: d.to, amount: Math.round(d.cashEnd * 100) / 100 };
    const sumNet = Math.round(b.txs.reduce((a, t) => a + t.amount, 0) * 100) / 100;
    return { broker: b, added, duplicates: dup, cashCheck: b.cash ? Math.abs(sumNet - b.cash.amount) < 0.05 : null, sumNet };
  }
  function lastFx(b, ccy) {
    if (ccy === b.base) return 1;
    return b.txs.filter((t) => t.ccy === ccy && t.fx).at(-1)?.fx ?? 1;
  }
  function brokerSummary(b) {
    const lots = /* @__PURE__ */ new Map(), realized = [], years = {};
    const Y = (d) => {
      var _a;
      return years[_a = d.slice(0, 4)] ?? (years[_a] = { realized: 0, gains: 0, losses: 0, lossesBlocked: 0, dividends: 0, withholdingDiv: 0, interest: 0, withholdingInt: 0, fees: 0, fx: 0, deposits: 0, withdrawals: 0 });
    };
    const last = {};
    const heldAt = (sym, d) => b.txs.filter((x) => x.symbol === sym && x.date <= d && (x.type === "buy" || x.type === "sell")).reduce((a, x) => a + x.qty, 0);
    const buys = (sym) => b.txs.filter((t) => t.type === "buy" && t.symbol === sym);
    for (const t of b.txs) {
      const y = Y(t.date);
      if (t.type === "buy" || t.type === "sell") last[t.symbol] = { price: t.price, date: t.date, ccy: t.ccy, fx: t.fx };
      if (t.type === "buy") (lots.get(t.symbol) ?? lots.set(t.symbol, []).get(t.symbol)).push({ date: t.date, qty: t.qty, cost: -t.amount, costNative: t.qty * t.price });
      else if (t.type === "sell") {
        let left = -t.qty, cost = 0;
        const L = lots.get(t.symbol) ?? [];
        while (left > 1e-9 && L.length) {
          const l = L[0], q = Math.min(left, l.qty), f = q / l.qty;
          cost += l.cost * f;
          l.cost -= l.cost * f;
          l.costNative -= l.costNative * f;
          l.qty -= q;
          left -= q;
          if (l.qty < 1e-9) L.shift();
        }
        const gain = t.amount - cost;
        const d0 = new Date(t.date);
        const lo = new Date(d0);
        lo.setMonth(lo.getMonth() - 2);
        const hi = new Date(d0);
        hi.setMonth(hi.getMonth() + 2);
        const yEnd = t.date.slice(0, 4) + "-12-31";
        const rebought = buys(t.symbol).filter((x) => x.date !== t.date && new Date(x.date) >= lo && new Date(x.date) <= hi).reduce((a, x) => a + x.qty, 0);
        const blockedQty = gain < 0 ? Math.min(-t.qty, rebought, Math.max(0, heldAt(t.symbol, yEnd))) : 0, blocked = blockedQty > 1e-9 ? gain * blockedQty / -t.qty : 0;
        realized.push({ date: t.date, symbol: t.symbol, qty: -t.qty, proceeds: t.amount, cost, gain, twoMonth: blocked < -5e-3, blocked });
        y.realized += gain;
        if (gain >= 0) y.gains += gain;
        else {
          y.losses += gain;
          y.lossesBlocked += blocked;
        }
      } else if (t.type === "dividend") y.dividends += t.amount;
      else if (t.type === "withholding") {
        if (/inter[eé]s/i.test(t.description)) y.withholdingInt += t.amount;
        else y.withholdingDiv += t.amount;
      } else if (t.type === "interest") y.interest += t.amount;
      else if (t.type === "fee") y.fees += t.amount;
      else if (t.type === "fx") y.fx += t.amount;
      else if (t.type === "deposit") y.deposits += t.amount;
      else if (t.type === "withdrawal") y.withdrawals += t.amount;
    }
    const open = [];
    for (const [sym, L] of lots) {
      const qty = L.reduce((a, l) => a + l.qty, 0);
      if (qty < 1e-6) continue;
      const cost = L.reduce((a, l) => a + l.cost, 0), costN = L.reduce((a, l) => a + l.costNative, 0);
      const lp = last[sym], mp = b.prices[sym], useM = mp && (!lp || mp.date >= lp.date);
      const price = useM ? mp.price : lp.price, ccy = useM ? mp.ccy : lp.ccy, fx = useM ? mp.fx : ccy === b.base ? 1 : lastFx(b, ccy);
      const value2 = qty * price * fx;
      open.push({ symbol: sym, name: b.names[sym] ?? sym, ccy, qty, cost, avgNative: costN / qty, price, priceDate: useM ? mp.date : lp.date, priceSource: useM ? mp.source : "operaci\xF3n", fx, value: value2, gain: value2 - cost, gainPct: cost ? (value2 - cost) / cost : 0 });
    }
    open.sort((a, x) => x.value - a.value);
    const cashKnown = b.cash != null || b.txs.some((t) => t.type === "deposit" || t.type === "withdrawal");
    const cash = !cashKnown ? 0 : b.cash?.amount ?? Math.round(b.txs.reduce((a, t) => a + t.amount, 0) * 100) / 100;
    const posValue = open.reduce((a, p) => a + p.value, 0), deposits = b.txs.filter((t) => t.type === "deposit").reduce((a, t) => a + t.amount, 0), withdrawals = -b.txs.filter((t) => t.type === "withdrawal").reduce((a, t) => a + t.amount, 0);
    const value = posValue + cash, netIn = deposits - withdrawals;
    const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    const flows = b.txs.filter((t) => t.type === "deposit" || t.type === "withdrawal").map((t) => ({ date: t.date, amount: -t.amount }));
    flows.push({ date: today, amount: value });
    const stale = open.filter((p) => (Date.parse(today) - Date.parse(p.priceDate)) / 864e5 > 7);
    const live = open.filter((p) => p.priceSource === "mercado").length;
    return { open, realized, years, cash, cashKnown, posValue, value, deposits, withdrawals, netIn, result: cashKnown ? value - netIn : null, irr: cashKnown ? xirr(flows) : null, stale, live, cost: open.reduce((a, p) => a + p.cost, 0) };
  }
  function setBrokerPrice(b, symbol, price, fx, date, ccy) {
    var _a;
    if (!(price > 0) || !(fx > 0)) throw new Error("Precio no v\xE1lido");
    b.prices[symbol] = { date, price, ccy, fx, source: "manual" };
    ((_a = b.priceHist ?? (b.priceHist = {}))[symbol] ?? (_a[symbol] = {}))[date] = { price, fx };
  }
  function removeBroker(s, id) {
    s.brokers = s.brokers.filter((b) => b.id !== id);
  }
  function defaultQuoteCode(symbol, ccy) {
    if (ccy === "USD" && !isIsin(symbol)) return { provider: "finnhub", code: symbol.replace(/\s+/g, ".") };
    return null;
  }
  var EU_REGION = /xetra|frankfurt|paris|amsterdam|brussels|milan|madrid|lisbon|dublin|vienna|united kingdom|london/i;
  function pickAvMatch(matches, symbol, ccy) {
    const m = (matches ?? []).map((x) => ({ code: x["1. symbol"], name: x["2. name"], region: x["4. region"], ccy: x["8. currency"], score: Number(x["9. matchScore"] ?? 0) })).filter((x) => x.code && x.ccy === ccy && (ccy !== "EUR" || EU_REGION.test(x.region)));
    if (!m.length) return null;
    const base = (c) => c.split(".")[0].toUpperCase(), rank = (x) => (base(x.code) === symbol.toUpperCase() ? 10 : 0) + (/xetra/i.test(x.region) ? 2 : /paris|amsterdam/i.test(x.region) ? 1 : 0) + x.score;
    const best = m.sort((a, b) => rank(b) - rank(a))[0];
    return { provider: "alphavantage", code: best.code, name: best.name };
  }
  async function refreshQuotes(b, keys, fetchFn, onProgress = () => {
  }, wait = (ms) => new Promise((r) => setTimeout(r, ms))) {
    var _a, _b;
    b.quoteMap ?? (b.quoteMap = {});
    const sm = brokerSummary(b), res = { updated: [], failed: [], fx: {}, at: (/* @__PURE__ */ new Date()).toISOString(), avLimit: false };
    const ccys = [...new Set(sm.open.map((p) => p.ccy).filter((c) => c !== b.base))];
    for (const c of ccys) {
      try {
        const r = await fetchFn(`https://api.frankfurter.dev/v1/latest?base=${c}&symbols=${b.base}`);
        const j = await r.json();
        if (j?.rates?.[b.base] > 0) res.fx[c] = j.rates[b.base];
      } catch {
      }
      (_a = res.fx)[c] ?? (_a[c] = lastFx(b, c));
    }
    const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    let i = 0;
    for (const p of sm.open) {
      onProgress(i++, sm.open.length, p.symbol);
      let map = b.quoteMap[p.symbol] ?? defaultQuoteCode(p.symbol, p.ccy);
      try {
        if (map?.provider === "manual") continue;
        if (!map && isIsin(p.symbol) && p.ccy === "USD" && keys.finnhub) {
          const j = await (await fetchFn(`https://finnhub.io/api/v1/search?q=${p.symbol}&token=${encodeURIComponent(keys.finnhub)}`)).json();
          const hit = (j?.result ?? []).find((x) => x.symbol && !x.symbol.includes(".")) ?? (j?.result ?? [])[0];
          if (hit) map = b.quoteMap[p.symbol] = { provider: "finnhub", code: hit.symbol, name: hit.description };
        }
        if (!map || map.provider === "alphavantage") {
          if (!keys.alphavantage) {
            res.failed.push({ symbol: p.symbol, reason: "Falta la clave de Alpha Vantage (valores europeos)" });
            continue;
          }
          if (res.avLimit) {
            res.failed.push({ symbol: p.symbol, reason: "L\xEDmite diario de Alpha Vantage alcanzado" });
            continue;
          }
          const av = async (q2) => {
            await wait(1100);
            const j = await (await fetchFn(`https://www.alphavantage.co/query?${q2}&apikey=${encodeURIComponent(keys.alphavantage)}`)).json();
            if (j?.Information || j?.Note) {
              res.avLimit = true;
              throw new Error("L\xEDmite diario de Alpha Vantage alcanzado");
            }
            return j;
          };
          if (!map) {
            let j = isIsin(p.symbol) ? { bestMatches: [] } : await av(`function=SYMBOL_SEARCH&keywords=${encodeURIComponent(p.symbol)}`), found = pickAvMatch(j.bestMatches, p.symbol, p.ccy);
            if (!found && p.name && p.name !== p.symbol) {
              j = await av(`function=SYMBOL_SEARCH&keywords=${encodeURIComponent(p.name.split(/\s+/).slice(0, 3).join(" "))}`);
              found = pickAvMatch(j.bestMatches, isIsin(p.symbol) ? "" : p.symbol, p.ccy);
            }
            if (!found) {
              res.failed.push({ symbol: p.symbol, reason: "No encuentro en qu\xE9 bolsa cotiza: ind\xEDcalo a mano" });
              continue;
            }
            map = b.quoteMap[p.symbol] = found;
          }
          const q = (await av(`function=GLOBAL_QUOTE&symbol=${encodeURIComponent(map.code)}`))["Global Quote"] ?? {};
          const price = Number(q["05. price"]), date = q["07. latest trading day"] || today;
          if (!(price > 0)) {
            res.failed.push({ symbol: p.symbol, reason: `Sin cotizaci\xF3n para ${map.code}` });
            continue;
          }
          b.prices[p.symbol] = { date, price, ccy: p.ccy, fx: p.ccy === b.base ? 1 : res.fx[p.ccy], source: "mercado" };
        } else {
          if (!keys.finnhub) {
            res.failed.push({ symbol: p.symbol, reason: "Falta la clave de Finnhub (valores de EE. UU.)" });
            continue;
          }
          const r = await fetchFn(`https://finnhub.io/api/v1/quote?symbol=${encodeURIComponent(map.code)}&token=${encodeURIComponent(keys.finnhub)}`);
          if (r.status === 429) {
            await wait(61e3);
          }
          if (!r.ok && r.status !== 429) {
            res.failed.push({ symbol: p.symbol, reason: r.status === 401 || r.status === 403 ? "Clave de Finnhub no v\xE1lida o valor no incluido en el plan gratuito" : `Error ${r.status}` });
            continue;
          }
          const j = await r.json();
          if (!(j?.c > 0)) {
            res.failed.push({ symbol: p.symbol, reason: `Finnhub no tiene cotizaci\xF3n para ${map.code}` });
            continue;
          }
          b.prices[p.symbol] = { date: j.t ? new Date(j.t * 1e3).toISOString().slice(0, 10) : today, price: j.c, ccy: p.ccy, fx: p.ccy === b.base ? 1 : res.fx[p.ccy], source: "mercado" };
        }
        res.updated.push(p.symbol);
      } catch (e) {
        res.failed.push({ symbol: p.symbol, reason: /Failed to fetch|NetworkError|Load failed/i.test(e?.message ?? "") ? "Sin conexi\xF3n o el proveedor no permite consultas desde el navegador" : e?.message ?? "Error" });
      }
    }
    onProgress(sm.open.length, sm.open.length, "");
    if (res.updated.length) {
      b.quotesAt = res.at;
      for (const sym of res.updated) {
        const p = b.prices[sym];
        ((_b = b.priceHist ?? (b.priceHist = {}))[sym] ?? (_b[sym] = {}))[p.date] = { price: p.price, fx: p.fx };
      }
      const after = brokerSummary(b);
      (b.snapshots ?? (b.snapshots = {}))[today] = { value: Math.round(after.value * 100) / 100, cost: Math.round(after.cost * 100) / 100, cash: after.cash };
    }
    return res;
  }

  // src/core/analytics.ts
  var CLASES = ["Acciones", "Fondos y ETF", "Materias primas", "Plan de pensiones", "Cripto", "Capital privado", "Liquidez", "Otros"];
  var REGIONES = ["EE. UU.", "Europa", "Global", "Asia", "Emergentes", "Otros"];
  var EU = ["ES", "FR", "DE", "IT", "NL", "BE", "PT", "IE", "LU", "AT", "FI", "DK", "SE", "NO", "CH", "GB"];
  function autoTax(h) {
    const isin = [h.symbol, (h.key ?? "").split(":").pop() ?? ""].find((x) => isIsin(x)) ?? "";
    const n2 = h.name.toUpperCase();
    const clase = h.isCash ? "Liquidez" : h.kind === "pension" ? "Plan de pensiones" : /\bETC\b|PHYSICAL GOLD|\bGOLD\b(?!.*MINER)|\bORO\b|SILVER|COMMODIT/.test(n2) ? "Materias primas" : /\bETF\b|UCITS|ISHARES|AMUNDI|VANECK|XTRACKERS|INVESCO|SPDR|LYXOR|VANGUARD|\bFUND\b|FONDO|\bFI\b/.test(n2) ? "Fondos y ETF" : "Acciones";
    let region = "Otros";
    if (h.isCash) region = h.ccy === "USD" ? "EE. UU." : "Europa";
    else if (clase === "Plan de pensiones" || clase === "Materias primas" || /WORLD|ACWI|GLOBAL|ALL.?COUNTRY|URANIUM|NUCLEAR|RARE EARTH|GOLD MINER|AI AND BIG DATA/.test(n2)) region = "Global";
    else if (/S&P ?500|\bUS\b|U\.S\.|NASDAQ|USA|TREASURY|RUSSELL/.test(n2)) region = "EE. UU.";
    else if (/EURO|STOXX|EUROPE|IBEX|DAX|CAC/.test(n2)) region = "Europa";
    else if (/EMERGING|EMERGENTES/.test(n2)) region = "Emergentes";
    else if (isin) {
      const c = isin.slice(0, 2);
      region = c === "US" ? "EE. UU." : EU.includes(c) ? "Europa" : ["SG", "JP", "HK", "CN", "KR", "TW", "IN"].includes(c) ? "Asia" : clase === "Acciones" && h.ccy === "USD" ? "EE. UU." : "Otros";
    } else region = h.ccy === "USD" ? "EE. UU." : h.ccy === "EUR" ? "Europa" : "Otros";
    return { clase, region, tema: "" };
  }
  function holdings(s, opts = {}) {
    const tx = s.taxonomy ?? {}, out = [];
    const withTax = (h, kind) => {
      const a = autoTax({ ...h, kind }), o = tx[h.key] ?? {};
      return { ...h, tax: { clase: o.clase || a.clase, region: o.region || a.region, tema: o.tema || a.tema || "Sin tema" } };
    };
    for (const b of s.brokers) {
      const sm = brokerSummary(b);
      for (const p of sm.open) out.push(withTax({ key: `${b.id}:${p.symbol}`, source: b.id, sourceName: b.name, symbol: isIsin(p.symbol) ? b.quoteMap?.[p.symbol]?.code || p.name : p.symbol, name: p.name, ccy: p.ccy, units: p.qty, value: p.value, cost: p.cost, gain: p.gain, gainPct: p.gainPct, priceDate: p.priceDate, live: p.priceSource === "mercado" }));
      if (sm.cashKnown && Math.abs(sm.cash) > 0.5) out.push(withTax({ key: `${b.id}:cash`, source: b.id, sourceName: b.name, symbol: "Efectivo", name: `Efectivo en ${b.name}`, ccy: b.base, units: 0, value: sm.cash, cost: sm.cash, gain: 0, gainPct: 0, priceDate: "", live: true, isCash: true }));
    }
    for (const a of s.assets) {
      const p = position(s, a.id);
      out.push(withTax({ key: `asset:${a.id}`, source: a.id, sourceName: a.name, symbol: a.code || a.name, name: a.name, ccy: a.currency, units: p.units, value: p.value, cost: p.invested, gain: p.gain, gainPct: p.gainPct, priceDate: p.priceDate, live: true }, a.kind));
    }
    for (const c of opts.cash ?? []) out.push(withTax({ key: c.key, source: "liquidez", sourceName: "Bancos y efectivo", symbol: c.label, name: c.label, ccy: "EUR", units: 0, value: c.value, cost: c.value, gain: 0, gainPct: 0, priceDate: "", live: true, isCash: true }));
    return out;
  }
  function groupBy(hs, dim, top = 9) {
    const g = /* @__PURE__ */ new Map();
    for (const h of hs) {
      const k = dim === "divisa" ? h.ccy : dim === "cuenta" ? h.sourceName : dim === "posicion" ? h.symbol : h.tax[dim];
      g.set(k, (g.get(k) ?? 0) + h.value);
    }
    let arr = [...g.entries()].map(([label, value]) => ({ label, value })).filter((x) => x.value > 0.5).sort((a, b) => b.value - a.value);
    if (arr.length > top) {
      const rest = arr.slice(top - 1).reduce((a, x) => a + x.value, 0);
      arr = [...arr.slice(0, top - 1), { label: "Otros", value: rest }];
    }
    return arr;
  }
  function portfolioSeries(s, scope, from, to, step = 7) {
    const dates = [];
    const d = /* @__PURE__ */ new Date(from + "T12:00:00Z"), end = /* @__PURE__ */ new Date(to + "T12:00:00Z");
    while (d < end) {
      dates.push(d.toISOString().slice(0, 10));
      d.setUTCDate(d.getUTCDate() + step);
    }
    dates.push(to);
    const pts = dates.map((date) => ({ date, value: 0, invested: 0 }));
    for (const b of s.brokers) {
      if (scope !== "all" && scope !== b.id) continue;
      const cashKnown = b.cash != null || b.txs.some((t) => t.type === "deposit" || t.type === "withdrawal");
      const px = /* @__PURE__ */ new Map(), fxs = /* @__PURE__ */ new Map(), ccyOf = /* @__PURE__ */ new Map();
      const push = (m, k, date, v) => {
        if (!(v > 0)) return;
        (m.get(k) ?? m.set(k, []).get(k)).push([date, v]);
      };
      for (const t of b.txs) {
        if ((t.type === "buy" || t.type === "sell") && t.price) {
          push(px, t.symbol, t.date, t.price);
          ccyOf.set(t.symbol, t.ccy);
        }
        if (t.ccy && t.ccy !== b.base && t.fx && t.fx !== 1) push(fxs, t.ccy, t.date, t.fx);
      }
      for (const [sym, hist] of Object.entries(b.priceHist ?? {})) for (const [date, v] of Object.entries(hist)) {
        push(px, sym, date, v.price);
        const c = ccyOf.get(sym);
        if (c && c !== b.base) push(fxs, c, date, v.fx);
      }
      for (const [sym, p] of Object.entries(b.prices)) {
        push(px, sym, p.date, p.price);
        if (p.ccy !== b.base) push(fxs, p.ccy, p.date, p.fx);
      }
      for (const m of [px, fxs]) for (const a of m.values()) a.sort((x, y) => x[0].localeCompare(y[0]));
      const last = (a, date) => {
        if (!a) return 0;
        let v = 0;
        for (const [dd, p] of a) {
          if (dd > date) break;
          v = p;
        }
        return v;
      };
      const priceOn = (sym, date) => {
        const c = ccyOf.get(sym) ?? b.base;
        return last(px.get(sym), date) * (c === b.base ? 1 : last(fxs.get(c), date) || 1);
      };
      const txs = b.txs;
      pts.forEach((pt) => {
        const units = /* @__PURE__ */ new Map();
        let cash = 0, inv = 0;
        for (const t of txs) {
          if (t.date > pt.date) break;
          cash += t.amount;
          if (t.type === "buy" || t.type === "sell") units.set(t.symbol, (units.get(t.symbol) ?? 0) + t.qty);
          if (cashKnown) {
            if (t.type === "deposit" || t.type === "withdrawal") inv += t.amount;
          } else if (t.type === "buy" || t.type === "sell") inv -= t.amount;
        }
        let pos = 0;
        for (const [sym, q] of units) if (q > 1e-6) pos += q * priceOn(sym, pt.date);
        pt.value += pos + (cashKnown ? cash : 0);
        pt.invested += inv;
      });
    }
    for (const a of s.assets) {
      if (scope !== "all" && scope !== a.id) continue;
      pts.forEach((pt) => {
        const u = unitsAt(s, a.id, pt.date), p = priceAt(s, a.id, pt.date);
        pt.value += u * (p?.price ?? 0);
        pt.invested += investedAt(s, a.id, pt.date);
      });
    }
    return pts.map((p) => ({ ...p, value: Math.round(p.value * 100) / 100, invested: Math.round(p.invested * 100) / 100, gain: Math.round((p.value - p.invested) * 100) / 100 }));
  }
  function firstDate(s, scope) {
    const ds = [];
    for (const b of s.brokers) if (scope === "all" || scope === b.id) {
      if (b.txs[0]) ds.push(b.txs[0].date);
    }
    for (const a of s.assets) if (scope === "all" || scope === a.id) {
      const o = s.ops.find((x) => x.asset === a.id);
      if (o) ds.push(o.date);
    }
    return ds.sort()[0] ?? "";
  }
  function periodReturn(pts) {
    if (pts.length < 2) return { result: 0, pct: 0 };
    const a = pts[0], z = pts.at(-1), flows = z.invested - a.invested, result = z.value - a.value - flows, base = a.value + flows / 2;
    return { result, pct: base > 0 ? result / base : 0 };
  }
  function incomeByYear(s, scope) {
    const y = {};
    for (const b of s.brokers) {
      if (scope !== "all" && scope !== b.id) continue;
      for (const [yr, v] of Object.entries(brokerSummary(b).years)) {
        const e = y[yr] ?? (y[yr] = { realized: 0, income: 0 });
        e.realized += v.realized;
        e.income += v.dividends + v.withholdingDiv + v.interest + v.withholdingInt;
      }
    }
    return y;
  }
  function twrSeries(pts) {
    let acc = 1;
    const out = [];
    pts.forEach((b, i) => {
      if (i > 0) {
        const a = pts[i - 1], flow = b.invested - a.invested, base = a.value + Math.max(0, flow), end = b.value + Math.max(0, -flow);
        if (base > 1 && end > 0) acc *= end / base;
      }
      out.push({ date: b.date, pct: acc - 1 });
    });
    return out;
  }

  // src/core/yahoo.ts
  var CONNECTOR = "http://127.0.0.1:47615";
  var unix = (d) => Math.floor(Date.parse(d + "T00:00:00Z") / 1e3);
  var day = (t) => new Date(t * 1e3).toISOString().slice(0, 10);
  async function yahooChart(fetchFn, sym, from, base = CONNECTOR) {
    const r = await fetchFn(`${base}/y/v8/finance/chart/${encodeURIComponent(sym)}?period1=${unix(from)}&period2=${Math.floor(Date.now() / 1e3) + 86400}&interval=1d&events=split`);
    const j = await r.json(), res = j?.chart?.result?.[0];
    if (!res) return null;
    const ts = res.timestamp ?? [], cl = res.indicators?.quote?.[0]?.close ?? [];
    const rows = [];
    ts.forEach((t, i) => {
      const c = cl[i];
      if (c != null && c > 0) rows.push([day(t + (res.meta?.gmtoffset ?? 0)), c]);
    });
    const splits = Object.values(res.events?.splits ?? {}).map((x) => ({ date: day(x.date), ratio: x.numerator / x.denominator })).filter((x) => x.ratio > 0 && x.ratio !== 1);
    if (splits.length) {
      for (const r2 of rows) for (const sp of splits) if (r2[0] < sp.date) r2[1] *= sp.ratio;
    }
    const m = res.meta ?? {}, lastT = m.regularMarketTime ? day(m.regularMarketTime + (m.gmtoffset ?? 0)) : rows.at(-1)?.[0];
    return { currency: m.currency ?? "", rows, last: m.regularMarketPrice > 0 ? { date: lastT ?? "", price: m.regularMarketPrice } : rows.length ? { date: rows.at(-1)[0], price: rows.at(-1)[1] } : null, splits };
  }
  async function yahooSearch(fetchFn, q, base = CONNECTOR) {
    const j = await (await fetchFn(`${base}/y/v1/finance/search?q=${encodeURIComponent(q)}&quotesCount=10&newsCount=0`)).json();
    return (j?.quotes ?? []).filter((x) => x.symbol).map((x) => ({ symbol: x.symbol, exchange: x.exchange ?? "", name: x.longname || x.shortname || "", type: x.quoteType ?? "" }));
  }
  var EUR_SUFFIX = [".DE", ".MI", ".PA", ".AS", ".MC", ".F", ".BR", ".LS"];
  async function candidates(fetchFn, sym, name, ccy, base) {
    const out = [];
    if (!isIsin(sym) && ccy === "USD") out.push(sym.replace(/\s+/g, "-"));
    const q = await yahooSearch(fetchFn, isIsin(sym) ? sym : sym.replace(/\s+/g, "-"), base).catch(() => []);
    const pref = (s) => ccy === "EUR" ? EUR_SUFFIX.indexOf("." + (s.split(".")[1] ?? "")) + 1 || 99 : s.includes(".") ? 50 : 0;
    q.sort((a, b) => pref(a.symbol) - pref(b.symbol)).forEach((x) => out.push(x.symbol));
    if (!isIsin(sym) && ccy === "EUR") EUR_SUFFIX.slice(0, 4).forEach((s) => out.push(sym + s));
    if (out.length < 2 && name && name !== sym) (await yahooSearch(fetchFn, name.split(/\s+/).slice(0, 3).join(" "), base).catch(() => [])).forEach((x) => out.push(x.symbol));
    return [...new Set(out)].slice(0, 8);
  }
  async function refreshYahoo(b, fetchFn, onProgress = () => {
  }, base = CONNECTOR, wait = (ms) => new Promise((r) => setTimeout(r, ms))) {
    var _a;
    b.quoteMap ?? (b.quoteMap = {});
    b.priceHist ?? (b.priceHist = {});
    const res = { updated: [], failed: [], days: 0, at: (/* @__PURE__ */ new Date()).toISOString() };
    const trades = b.txs.filter((t) => t.type === "buy" || t.type === "sell"), syms = [...new Set(trades.map((t) => t.symbol))];
    const info = (s) => {
      const ts = trades.filter((t) => t.symbol === s);
      const held = ts.reduce((a, t) => a + t.qty, 0);
      return { first: ts[0].date, last: held > 1e-6 ? "" : ts.at(-1).date, ccy: ts.at(-1).ccy, name: b.names[s] ?? ts.at(-1).name ?? s, trades: ts };
    };
    const ccys = [...new Set(trades.map((t) => t.ccy).filter((c) => c && c !== b.base))], fx = {};
    const first = trades[0]?.date ?? (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    for (const c of ccys) {
      const ch = await yahooChart(fetchFn, `${b.base}${c}=X`, first, base).catch(() => null);
      fx[c] = new Map((ch?.rows ?? []).map(([d, v]) => [d, 1 / v]));
    }
    const fxOn = (c, d) => {
      if (c === b.base) return 1;
      const m = fx[c];
      if (!m?.size) return 0;
      let v = 0;
      for (const [dd, x] of m) {
        if (dd > d) break;
        v = x;
      }
      return v || [...m.values()][0];
    };
    let i = 0;
    for (const s of syms) {
      const inf = info(s);
      onProgress(i++, syms.length, s);
      const hist = (_a = b.priceHist)[s] ?? (_a[s] = {}), have = Object.keys(hist).sort();
      const from = have.length && have[0] <= inf.first ? (() => {
        const d = /* @__PURE__ */ new Date(have.at(-1) + "T00:00:00Z");
        d.setUTCDate(d.getUTCDate() - 7);
        return d.toISOString().slice(0, 10);
      })() : (() => {
        const d = /* @__PURE__ */ new Date(inf.first + "T00:00:00Z");
        d.setUTCDate(d.getUTCDate() - 7);
        return d.toISOString().slice(0, 10);
      })();
      try {
        let ysym = b.quoteMap[s]?.yahoo, ch = null;
        if (ysym) ch = await yahooChart(fetchFn, ysym, from, base);
        else {
          const ref = inf.trades.at(-1);
          for (const cand of await candidates(fetchFn, s, inf.name, inf.ccy, base)) {
            await wait(150);
            const c = await yahooChart(fetchFn, cand, inf.first, base).catch(() => null);
            if (!c || !c.rows.length || c.currency.toUpperCase() !== inf.ccy.toUpperCase()) continue;
            const near = c.rows.filter(([d]) => d <= ref.date).at(-1) ?? c.rows[0];
            if (Math.abs(near[1] / ref.price - 1) > 0.08) continue;
            ysym = cand;
            ch = c;
            break;
          }
          if (ysym) b.quoteMap[s] = { ...b.quoteMap[s] ?? { provider: "finnhub", code: "" }, yahoo: ysym };
        }
        if (!ch || !ysym) {
          res.failed.push({ symbol: s, reason: ysym ? `Yahoo no devuelve datos para ${ysym}` : "No encuentro su cotizaci\xF3n en Yahoo con la divisa y el precio de tus operaciones: indica el ticker de Yahoo a mano" });
          continue;
        }
        const ccy = inf.ccy;
        for (const [d, c] of ch.rows) {
          if (inf.last && d > inf.last) break;
          if (!hist[d]) res.days++;
          hist[d] = { price: c, fx: fxOn(ccy, d) || hist[d]?.fx || 1 };
        }
        if (!inf.last && ch.last) b.prices[s] = { date: ch.last.date, price: ch.last.price, ccy, fx: fxOn(ccy, ch.last.date) || b.prices[s]?.fx || 1, source: "mercado" };
        res.updated.push(s);
      } catch (e) {
        res.failed.push({ symbol: s, reason: /Failed to fetch|NetworkError|Load failed/i.test(e?.message ?? "") ? "El conector no responde: abre la app con Finanzas.app" : e?.message ?? "Error" });
      }
    }
    onProgress(syms.length, syms.length, "");
    if (res.updated.length) b.quotesAt = res.at;
    return res;
  }
  async function connectorAlive(fetchFn, base = CONNECTOR) {
    try {
      const r = await fetchFn(`${base}/ping`);
      return r.ok && (await r.json())?.ok === true;
    } catch {
      return false;
    }
  }

  // src/core/sync.ts
  var enc = new TextEncoder();
  var dec = new TextDecoder();
  var b64 = (u) => {
    let s = "";
    u.forEach((c) => s += String.fromCharCode(c));
    return btoa(s);
  };
  var unb64 = (s) => Uint8Array.from(atob(s.replace(/\s/g, "")), (c) => c.charCodeAt(0));
  async function key(pass, salt) {
    const k = await crypto.subtle.importKey("raw", enc.encode(pass), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: 15e4, hash: "SHA-256" }, k, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  async function encryptJson(obj, pass) {
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await key(pass, salt), enc.encode(JSON.stringify(obj))));
    return JSON.stringify({ v: 1, app: "finanzas-bandeja", salt: b64(salt), iv: b64(iv), data: b64(ct) });
  }
  async function decryptJson(txt, pass) {
    const o = JSON.parse(txt);
    if (o?.app !== "finanzas-bandeja") throw new Error("El archivo de la bandeja no es de Finanzas.");
    try {
      return JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(o.iv) }, await key(pass, unb64(o.salt)), unb64(o.data))));
    } catch {
      throw new Error("Contrase\xF1a de la bandeja incorrecta.");
    }
  }
  var api = (c) => `https://api.github.com/repos/${c.repo.replace(/^https:\/\/github\.com\//, "").replace(/\/$/, "")}/contents/${c.path ?? "bandeja.json"}`;
  var hdr = (c) => ({ Authorization: `Bearer ${c.token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" });
  function ghError(status) {
    return status === 401 ? "Token de GitHub no v\xE1lido o caducado." : status === 403 ? "El token no tiene permiso de escritura en ese repositorio (Contents: Read and write)." : status === 404 ? "No encuentro el repositorio: revisa usuario/nombre y que el token tenga acceso a \xE9l." : `GitHub respondi\xF3 ${status}.`;
  }
  async function readInbox(c, fetchFn) {
    const r = await fetchFn(api(c) + `?t=${Date.now()}`, { headers: hdr(c), cache: "no-store" });
    if (r.status === 404) {
      const repo = await fetchFn(api(c).replace(/\/contents\/.*$/, ""), { headers: hdr(c) });
      if (!repo.ok) throw new Error(ghError(repo.status));
      return { entries: [], sha: null };
    }
    if (!r.ok) throw new Error(ghError(r.status));
    const j = await r.json(), txt = dec.decode(unb64(j.content));
    return { entries: (await decryptJson(txt, c.pass)).entries ?? [], sha: j.sha };
  }
  async function writeInbox(c, fetchFn, entries, sha, msg) {
    const body = { message: msg, content: b64(enc.encode(await encryptJson({ entries }, c.pass))), ...sha ? { sha } : {} };
    const r = await fetchFn(api(c), { method: "PUT", headers: { ...hdr(c), "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (r.status === 409 || r.status === 422) return false;
    if (!r.ok) throw new Error(ghError(r.status));
    return true;
  }
  async function pushInbox(c, fetchFn, add) {
    for (let i = 0; i < 4; i++) {
      const { entries, sha } = await readInbox(c, fetchFn), have = new Set(entries.map((e) => e.id));
      if (await writeInbox(c, fetchFn, [...entries, ...add.filter((e) => !have.has(e.id))], sha, `Finanzas: ${add.length} apunte(s) desde el m\xF3vil`)) return entries.length + add.length;
    }
    throw new Error("No se ha podido guardar en la bandeja: int\xE9ntalo de nuevo.");
  }
  async function pullInbox(c, fetchFn, s) {
    for (let i = 0; i < 4; i++) {
      const { entries, sha } = await readInbox(c, fetchFn);
      if (!entries.length) return { added: 0, entries: [] };
      const added = applyInbox(s, entries);
      if (await writeInbox(c, fetchFn, [], sha, `Finanzas: ${entries.length} apunte(s) incorporados en el Mac`)) return { added, entries };
    }
    throw new Error("No se ha podido vaciar la bandeja: int\xE9ntalo de nuevo.");
  }
  function applyInbox(s, entries) {
    const have = new Set(s.raw.map((r) => r.id));
    let n2 = 0;
    for (const e of entries) {
      const id = "ph" + e.id;
      if (have.has(id)) continue;
      const amount = e.kind === "in" ? Math.abs(e.amount) : -Math.abs(e.amount);
      s.raw.push({ id, iban: CASH, date: e.date, description: e.description, amount, balance: null, source: "manual", seq: 0 });
      s.overrides[id] = { group: e.group, category: e.category };
      have.add(id);
      n2++;
    }
    if (n2) s.updated = (/* @__PURE__ */ new Date()).toISOString();
    return n2;
  }
  var newInboxId = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => b.toString(16).padStart(2, "0")).join("");
  return __toCommonJS(index_exports);
})();
