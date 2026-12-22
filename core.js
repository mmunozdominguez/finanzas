var FinCore = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __defNormalProp = (obj, key2, value) => key2 in obj ? __defProp(obj, key2, { enumerable: true, configurable: true, writable: true, value }) : obj[key2] = value;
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
  var __publicField = (obj, key2, value) => __defNormalProp(obj, typeof key2 !== "symbol" ? key2 + "" : key2, value);

  // src/core/index.ts
  var index_exports = {};
  __export(index_exports, {
    ASSET_KIND_LABEL: () => ASSET_KIND_LABEL,
    BROKER_MANUAL_LABEL: () => BROKER_MANUAL_LABEL,
    CASH: () => CASH,
    CATEGORIES: () => CATEGORIES,
    CHAIN_LABEL: () => CHAIN_LABEL,
    CLASES: () => CLASES,
    CONNECTOR: () => CONNECTOR,
    EVM_NETS: () => EVM_NETS,
    EXPENSE_GROUPS: () => EXPENSE_GROUPS,
    FREQ_LABEL: () => FREQ_LABEL,
    MANUAL_KIND_LABEL: () => MANUAL_KIND_LABEL,
    MANUAL_MOVE_LABEL: () => MANUAL_MOVE_LABEL,
    MIN_PASS: () => MIN_PASS,
    PENSION_LIMIT_AUTONOMO: () => PENSION_LIMIT_AUTONOMO,
    REGIONES: () => REGIONES,
    SEED_RULES: () => SEED_RULES,
    VERSION: () => VERSION,
    addBrokerManual: () => addBrokerManual,
    addCash: () => addCash,
    addCashIn: () => addCashIn,
    addCategory: () => addCategory,
    addManualInvestment: () => addManualInvestment,
    addManualMove: () => addManualMove,
    addManualPrice: () => addManualPrice,
    addPlanItem: () => addPlanItem,
    addWallet: () => addWallet,
    addWalletSwap: () => addWalletSwap,
    allCategories: () => allCategories,
    applyCategory: () => applyCategory,
    applyInbox: () => applyInbox,
    autoGroup: () => autoGroup,
    autoTax: () => autoTax,
    brokerSummary: () => brokerSummary,
    byDay: () => byDay,
    cashBalance: () => cashBalance,
    cashCount: () => cashCount,
    categoriesOf: () => categoriesOf,
    categorize: () => categorize,
    cgPrices: () => cgPrices,
    checkAsset: () => checkAsset,
    clearPlanYear: () => clearPlanYear,
    closedSymbols: () => closedSymbols,
    combinedPositions: () => combinedPositions,
    conceptWords: () => conceptWords,
    connectorAlive: () => connectorAlive,
    contributionsByYear: () => contributionsByYear,
    copyPlanYear: () => copyPlanYear,
    correct: () => correct,
    correctMany: () => correctMany,
    createLoan: () => createLoan,
    cryptoPriceOn: () => cryptoPriceOn,
    decryptJson: () => decryptJson,
    defaultQuoteCode: () => defaultQuoteCode,
    deleteCategory: () => deleteCategory,
    derive: () => derive,
    detectChain: () => detectChain,
    emptyStore: () => emptyStore,
    encryptJson: () => encryptJson,
    fillPlanRight: () => fillPlanRight,
    findSimilar: () => findSimilar,
    firstDate: () => firstDate,
    groupBy: () => groupBy,
    groupKindOf: () => groupKindOf,
    groupMembers: () => groupMembers,
    hash: () => hash,
    history: () => history,
    holdings: () => holdings,
    ibanFromCcc: () => ibanFromCcc,
    importAssetDoc: () => importAssetDoc,
    importBrokerDoc: () => importBrokerDoc,
    importCapitalCall: () => importCapitalCall,
    importParsed: () => importParsed,
    incomeByYear: () => incomeByYear,
    investedAt: () => investedAt,
    isAtm: () => isAtm,
    isBankMirror: () => isBankMirror,
    isBtcLike: () => isBtcLike,
    isBuiltinCategory: () => isBuiltinCategory,
    isBuiltinGroup: () => isBuiltinGroup,
    isCashDeposit: () => isCashDeposit,
    isGenericKey: () => isGenericKey,
    isGenericText: () => isGenericText,
    isIncomeGroup: () => isIncomeGroup,
    isIsin: () => isIsin,
    isManual: () => isManual,
    isTooBroad: () => isTooBroad,
    kindOfGroup: () => kindOfGroup,
    lastFx: () => lastFx,
    loanAccrual: () => loanAccrual,
    manualUnits: () => manualUnits,
    migratePlan: () => migratePlan,
    missingShares: () => missingShares,
    monthSpan: () => monthSpan,
    nameKey: () => nameKey,
    newInboxId: () => newInboxId,
    newVaultKey: () => newVaultKey,
    normText: () => normText,
    normalizeMerchant: () => normalizeMerchant,
    num: () => num,
    occurs: () => occurs,
    opId: () => opId,
    openVault: () => openVault,
    openVaultWith: () => openVaultWith,
    parseBybitAssetChanges: () => parseBybitAssetChanges,
    parseCapitalCall: () => parseCapitalCall,
    parseCriptanCsv: () => parseCriptanCsv,
    parseCriptanInvestaxes: () => parseCriptanInvestaxes,
    parseCsv: () => parseCsv,
    parseDegiroAccount: () => parseDegiroAccount,
    parseDegiroTransactions: () => parseDegiroTransactions,
    parseIbkrTransactions: () => parseIbkrTransactions,
    parseIngCardRows: () => parseIngCardRows,
    parseIngCertificateLines: () => parseIngCertificateLines,
    parseIngPdf: () => parseIngPdf,
    parseIngPdfLines: () => parseIngPdfLines,
    parseIngSheet: () => parseIngSheet,
    parseIngXlsRows: () => parseIngXlsRows,
    parseMyInvestorFiscal: () => parseMyInvestorFiscal,
    parsePensionPdf: () => parsePensionPdf,
    parseTradeRepublicCsv: () => parseTradeRepublicCsv,
    periodReturn: () => periodReturn,
    pickAvMatch: () => pickAvMatch,
    planAt: () => planAt,
    planAuto: () => planAuto,
    planned: () => planned,
    portfolioSeries: () => portfolioSeries,
    position: () => position,
    priceAt: () => priceAt,
    priceBrokerCrypto: () => priceBrokerCrypto,
    priceHistDays: () => priceHistDays,
    pullInbox: () => pullInbox,
    pushInbox: () => pushInbox,
    readInbox: () => readInbox,
    refreshLoans: () => refreshLoans,
    refreshQuotes: () => refreshQuotes,
    refreshWallet: () => refreshWallet,
    refreshYahoo: () => refreshYahoo,
    removeAsset: () => removeAsset,
    removeBroker: () => removeBroker,
    removeBrokerManual: () => removeBrokerManual,
    removeCash: () => removeCash,
    removeManualTx: () => removeManualTx,
    removePlanItem: () => removePlanItem,
    removeWallet: () => removeWallet,
    removeWalletSwap: () => removeWalletSwap,
    renameCategory: () => renameCategory,
    resolveAsset: () => resolveAsset,
    ruleMatches: () => ruleMatches,
    sameRule: () => sameRule,
    sealVault: () => sealVault,
    setAccount: () => setAccount,
    setBrokerPrice: () => setBrokerPrice,
    setCombine: () => setCombine,
    setPlanCell: () => setPlanCell,
    setPlanYear: () => setPlanYear,
    settleLoan: () => settleLoan,
    shiftMonth: () => shiftMonth,
    similarityKey: () => similarityKey,
    splitParty: () => splitParty,
    suggestRule: () => suggestRule,
    twrSeries: () => twrSeries,
    txId: () => txId,
    unitsAt: () => unitsAt,
    unitsHeld: () => unitsHeld,
    updatePlanItem: () => updatePlanItem,
    validateStore: () => validateStore,
    vaultName: () => vaultName,
    walletCost: () => walletCost,
    walletPools: () => walletPools,
    walletsValue: () => walletsValue,
    xirr: () => xirr,
    yahooChart: () => yahooChart,
    yahooSearch: () => yahooSearch,
    yearsBetween: () => yearsBetween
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
      const base2 = [date, Math.round(amount * 100), description.replace(/\s+/g, " ")].join("|");
      const n2 = (seen.get(base2) ?? 0) + 1;
      seen.set(base2, n2);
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
  var normText = (x) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z0-9]+/g, " ").trim();
  var isGenericText = (v) => /^(TRANSFERENCIA|BIZUM|TRASPASO|TRANSF|PAGO|RECIBO|INGRESO|ABONO|CARGO|ADEUDO)( (BIZUM|EMITIDA|RECIBIDA|EMITIDO|RECIBIDO|ENVIADO|INMEDIATA|SEPA|PERIODICA|PERIODICO|TARJETA|A|DE|EN))*$/.test(normText(v.replace(/\(.*$/, "")));
  var isGenericKey = (c) => c.field === "merchant" && isGenericText(c.value);
  var isTransferTx = (t) => /^(BIZUM|TRANSFERENCIA)/i.test(t.description);
  var STOP = new Set("ENERO FEBRERO MARZO ABRIL MAYO JUNIO JULIO AGOSTO SEPTIEMBRE OCTUBRE NOVIEMBRE DICIEMBRE ENE FEB MAR ABR MAY JUN JUL AGO SEP SEPT OCT NOV DIC PARA POR DEL LOS LAS UNA CON MES PAGO CONCEPTO SIN".split(" "));
  function conceptWords(t) {
    const par = t.description.match(/\(([^)]*)\)/)?.[1];
    return normText(t.concept || (t.counterparty ? "" : par ?? "")).split(" ").filter((w) => w.length > 2 && !/\d/.test(w) && !STOP.has(w));
  }
  function ruleMatches(r, t) {
    if (!(r.field === "merchant" ? r.value === t.merchant : r.field === "counterparty" ? r.value === t.counterparty : normText(t.description).includes(normText(r.value)))) return false;
    if (r.sign && r.sign === "in" !== t.amount > 0) return false;
    if (r.concept && !normText(t.description).includes(normText(r.concept))) return false;
    const a = Math.abs(t.amount);
    if (r.min != null && a < r.min - 5e-3 || r.max != null && a > r.max + 5e-3) return false;
    return !r.except?.includes(t.id);
  }
  var isTooBroad = (r) => isGenericKey(r) && !r.concept && r.min == null && r.max == null;
  var sameRule = (a, b) => a.field === b.field && a.value === b.value && a.sign === b.sign && normText(a.concept ?? "") === normText(b.concept ?? "") && a.min === b.min && a.max === b.max;
  function suggestRule(t) {
    const k = similarityKey(t);
    if (!isTransferTx(t) && !isGenericKey(k)) return k;
    const r = { ...k, sign: t.amount > 0 ? "in" : "out" }, up = normText(t.description), ws = conceptWords(t);
    let best = "";
    for (let i = 0; i < ws.length; i++) for (let j = i + 1; j <= ws.length; j++) {
      const x = ws.slice(i, j).join(" ");
      if (x.length > best.length && up.includes(x)) best = x;
    }
    if (best) return { ...r, concept: best };
    const a = Math.abs(t.amount);
    return { ...r, min: Math.floor(a * 95) / 100, max: Math.ceil(a * 105) / 100 };
  }
  function findSimilar(all, cond, seed) {
    const ws = seed ? conceptWords(seed).filter((w) => w.length > 3) : normText(cond.concept ?? "").split(" ").filter((w) => w.length > 3), a = seed ? Math.abs(seed.amount) : null, gen = isGenericKey(cond);
    const out = [];
    for (const t of all) {
      if (t.id === seed?.id || /^TRASPASO/i.test(t.description)) continue;
      const exact = ruleMatches({ ...cond, except: void 0 }, t), k = similarityKey(t), d = a ? Math.abs(Math.abs(t.amount) - a) / a : 0;
      const near = exact || k.field === cond.field && k.value === cond.value || ws.length > 0 && ws.some((w) => conceptWords(t).includes(w)) || gen && isTransferTx(t) && d <= 0.05 && Math.sign(t.amount) === Math.sign(seed?.amount ?? -1);
      if (near) out.push({ tx: t, exact, d });
    }
    out.sort((x, y) => Number(y.exact) - Number(x.exact) || (gen ? x.d - y.d : 0) || y.tx.date.localeCompare(x.tx.date));
    const ex = out.filter((x) => x.exact).length;
    return out.slice(0, ex + 300);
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
    const size = (r) => Number(!!r.concept) * 2 + Number(r.min != null || r.max != null) * 2 + Number(!!r.sign);
    const active = rules.filter((r) => !isTooBroad(r)).sort((a, b) => size(b) - size(a) || b.created.localeCompare(a.created));
    for (const c of out) {
      const r = active.find((u) => ruleMatches(u, c));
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
      combine: {},
      wallets: [],
      walletCost: null,
      walletOps: [],
      accounts: [{ iban: CASH, name: "Efectivo", scope: "personal", kind: "cash", role: "Gastos en efectivo apuntados a mano" }]
    };
  }
  function validateStore(x) {
    if (!x || x.app !== "finanzas" || !Array.isArray(x.raw) || !Array.isArray(x.accounts)) throw new Error("El archivo no es una copia de Finanzas.");
    const e = emptyStore();
    return { ...e, ...x, groups: Array.isArray(x.groups) ? x.groups : [], categories: Array.isArray(x.categories) ? x.categories : [], rules: x.rules ?? [], overrides: x.overrides ?? {}, balances: x.balances ?? {}, imports: x.imports ?? [], plan: migratePlan(x.plan), assets: Array.isArray(x.assets) ? x.assets : [], ops: Array.isArray(x.ops) ? x.ops : [], prices: Array.isArray(x.prices) ? x.prices : [], brokers: Array.isArray(x.brokers) ? x.brokers : [], taxonomy: x.taxonomy && typeof x.taxonomy === "object" ? x.taxonomy : {}, combine: x.combine && typeof x.combine === "object" ? x.combine : {}, wallets: Array.isArray(x.wallets) ? x.wallets : [], walletCost: typeof x.walletCost === "number" ? x.walletCost : null, walletOps: Array.isArray(x.walletOps) ? x.walletOps : [] };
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
    if (!similar) return applyCategory(s, [tx], group, category, scope).moved;
    const cond = suggestRule(tx), all = derive(s), hit = all.filter((t) => t.id === tx.id || ruleMatches(cond, t));
    return applyCategory(s, hit, group, category, scope, cond).moved;
  }
  function applyCategory(s, txs, group, category, scope, cond) {
    let kept = 0;
    const ids = new Set(txs.map((t) => t.id));
    if (cond) kept = putRule(s, cond, ids, group, category, scope);
    for (const t of txs) {
      const prev = s.overrides[t.id] ?? {};
      s.overrides[t.id] = { ...prev, group, category, scope: scope ?? prev.scope };
    }
    s.updated = (/* @__PURE__ */ new Date()).toISOString();
    return { moved: txs.length, kept };
  }
  function putRule(s, cond, ids, group, category, scope) {
    const out = derive(s).filter((t) => !ids.has(t.id) && ruleMatches({ ...cond, except: void 0 }, t) && !(t.group === group && t.category === category)), except = out.map((t) => t.id);
    for (const t of out) if (t.origin === "tu regla" && t.category) s.overrides[t.id] = { group: t.group, category: t.category, scope: t.scope };
    s.rules = s.rules.filter((r) => !sameRule(r, cond));
    const c = { field: cond.field, value: cond.value };
    if (cond.sign) c.sign = cond.sign;
    if (cond.concept?.trim()) c.concept = cond.concept.trim();
    if (cond.min != null) c.min = cond.min;
    if (cond.max != null) c.max = cond.max;
    if (except.length) c.except = except;
    s.rules.push({ id: hash(JSON.stringify([c.field, c.value, c.sign, c.concept, c.min, c.max])), ...c, group, category, scope, created: (/* @__PURE__ */ new Date()).toISOString() });
    return except.length;
  }
  function correctMany(s, txs, group, category, scope, remember) {
    const conds = [], ids = new Set(txs.map((t) => t.id));
    if (remember) for (const t of txs) {
      const c = suggestRule(t);
      if (!isGenericKey(c) && !conds.some((x) => sameRule(x, c))) conds.push(c);
    }
    for (const c of conds) putRule(s, c, ids, group, category, scope);
    applyCategory(s, txs, group, category, scope);
    return { moved: txs.length, rules: conds.length };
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
  var FREQ_LABEL = { monthly: "Mensual", quarterly: "Trimestral", semiannual: "Semestral", annual: "Anual", once: "Puntual", manual: "A mano, mes a mes" };
  var STEP = { monthly: 1, quarterly: 3, semiannual: 6, annual: 12, once: 0, manual: 0 };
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
  var r2 = (n2) => Math.round(n2 * 100) / 100;
  function occurs(it, ym) {
    if (it.freq === "manual") return false;
    if (it.freq === "once") return it.once === ym;
    return ((Number(ym.slice(5)) - it.month) % STEP[it.freq] + 12) % 12 % STEP[it.freq] === 0;
  }
  function planAuto(it, ym) {
    if (it.from && ym < it.from || it.to && ym > it.to) return 0;
    const r = it.prev?.find((p) => ym <= p.until) ?? it;
    return occurs(r, ym) ? r.amount : 0;
  }
  var planAt = (it, ym) => it.cells?.[ym] ?? planAuto(it, ym);
  function planned(items, months, filter = () => true) {
    let t = 0;
    for (const it of items) if (filter(it)) for (const m of months) t += planAt(it, m);
    return r2(t);
  }
  var okMonth = (m) => !m || /^\d{4}-\d{2}$/.test(m);
  function checkItem(x) {
    if (!x.name?.trim()) throw new Error("Pon un nombre a la partida.");
    if (x.freq !== "manual" && !(x.amount > 0)) throw new Error("El importe debe ser mayor que cero.");
    if (!(x.month >= 1 && x.month <= 12)) throw new Error("Mes no v\xE1lido.");
    if (x.freq === "once" && !/^\d{4}-\d{2}$/.test(x.once ?? "")) throw new Error("Indica el mes de la partida puntual.");
    if (!okMonth(x.from) || !okMonth(x.to)) throw new Error("Mes de inicio o de fin no v\xE1lido.");
    if (x.from && x.to && x.to < x.from) throw new Error("El mes de fin es anterior al de inicio.");
  }
  function addPlanItem(s, x) {
    checkItem(x);
    const it = newItem({ ...x, name: x.name.trim(), amount: r2(x.amount || 0) });
    s.plan.items.push(it);
    s.updated = (/* @__PURE__ */ new Date()).toISOString();
    return it;
  }
  function updatePlanItem(s, id, patch, since) {
    const it = s.plan.items.find((x) => x.id === id);
    if (!it) throw new Error("Partida no encontrada.");
    const next = { ...it, ...patch, amount: r2(patch.amount ?? it.amount) };
    checkItem(next);
    const ruleChanged = next.amount !== it.amount || next.freq !== it.freq || next.month !== it.month || next.once !== it.once;
    if (ruleChanged && since) {
      const until = shiftMonth(since, -1), old = (it.prev ?? []).filter((p) => p.until < until);
      const was = (it.prev ?? []).find((p) => until <= p.until) ?? it;
      next.prev = [...old, { until, amount: was.amount, freq: was.freq, month: was.month, ...was.once ? { once: was.once } : {} }];
    }
    Object.assign(it, next);
    s.updated = (/* @__PURE__ */ new Date()).toISOString();
  }
  function setPlanCell(s, id, ym, v) {
    const it = s.plan.items.find((x) => x.id === id);
    if (!it) throw new Error("Partida no encontrada.");
    if (v != null && !(v >= 0)) throw new Error("Importe no v\xE1lido.");
    const cells = { ...it.cells ?? {} };
    if (v == null || r2(v) === planAuto(it, ym)) delete cells[ym];
    else cells[ym] = r2(v);
    if (Object.keys(cells).length) it.cells = cells;
    else delete it.cells;
    s.updated = (/* @__PURE__ */ new Date()).toISOString();
  }
  var yearMonths = (y) => monthSpan(y + "-01", y + "-12");
  function fillPlanRight(s, id, ym) {
    const it = s.plan.items.find((x) => x.id === id), v = planAt(it, ym);
    for (const m of yearMonths(ym.slice(0, 4))) if (m > ym) setPlanCell(s, id, m, v);
  }
  function copyPlanYear(s, from, to, pct = 0) {
    for (const it of s.plan.items) {
      if (it.freq === "once") continue;
      for (const m of yearMonths(from)) setPlanCell(s, it.id, to + m.slice(4), r2(planAt(it, m) * (1 + pct)));
    }
  }
  function clearPlanYear(s, y) {
    for (const it of s.plan.items) for (const m of yearMonths(y)) setPlanCell(s, it.id, m, 0);
  }
  function setPlanYear(s, y, rows) {
    clearPlanYear(s, y);
    for (const r of rows) {
      const it = s.plan.items.find((i) => i.kind === r.kind && i.group === r.group && i.category === r.category) ?? addPlanItem(s, { name: r.name, kind: r.kind, group: r.group, category: r.category, amount: 0, freq: "manual", month: 1 });
      yearMonths(y).forEach((m, i) => setPlanCell(s, it.id, m, Math.max(0, r.values[i] || 0)));
    }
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

  // src/core/vault.ts
  var enc = new TextEncoder();
  var dec = new TextDecoder();
  var ITER = 6e5;
  var b64 = (u) => {
    let s = "";
    for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768));
    return btoa(s);
  };
  var unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  async function derive2(pass, salt, iter) {
    if (!globalThis.crypto?.subtle) throw new Error("Este navegador no permite cifrar en esta p\xE1gina.");
    const k = await crypto.subtle.importKey("raw", enc.encode(pass.normalize("NFC")), "PBKDF2", false, ["deriveKey"]);
    return { key: await crypto.subtle.deriveKey({ name: "PBKDF2", salt: unb64(salt), iterations: iter, hash: "SHA-256" }, k, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]), salt, iter };
  }
  var MIN_PASS = 8;
  async function newVaultKey(pass) {
    if (pass.length < MIN_PASS) throw new Error(`La contrase\xF1a debe tener al menos ${MIN_PASS} caracteres.`);
    return derive2(pass, b64(crypto.getRandomValues(new Uint8Array(16))), ITER);
  }
  async function sealVault(json, k, name) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k.key, enc.encode(json)));
    return JSON.stringify({ app: "finanzas-cifrado", v: 1, name, salt: k.salt, iter: k.iter, iv: b64(iv), data: b64(ct) });
  }
  function vaultName(txt) {
    if (!txt.slice(0, 200).includes("finanzas-cifrado")) return null;
    try {
      const o = JSON.parse(txt);
      return o?.app === "finanzas-cifrado" ? String(o.name ?? "") : null;
    } catch {
      return null;
    }
  }
  async function openVault(txt, pass) {
    const o = JSON.parse(txt);
    if (o?.app !== "finanzas-cifrado") throw new Error("El archivo no es una cartera cifrada.");
    if (o.v !== 1) throw new Error("Esta cartera se guard\xF3 con una versi\xF3n m\xE1s nueva de la app.");
    const key2 = await derive2(pass, o.salt, Math.min(Number(o.iter) || ITER, 5e6));
    let buf;
    try {
      buf = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(o.iv) }, key2.key, unb64(o.data));
    } catch {
      throw new Error("Contrase\xF1a incorrecta.");
    }
    return { json: dec.decode(buf), key: key2, name: String(o.name ?? "") };
  }
  async function openVaultWith(txt, key2) {
    const o = JSON.parse(txt);
    if (o?.app !== "finanzas-cifrado" || o.salt !== key2.salt) throw new Error("Contrase\xF1a incorrecta.");
    return { json: dec.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(o.iv) }, key2.key, unb64(o.data))), key: key2, name: String(o.name ?? "") };
  }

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
  var ORD = { split: -1, deposit: 0, buy: 1, sell: 2 };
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
    const base2 = summ("Divisa base") ?? summ("Base Currency") ?? "EUR";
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
        ccy: (r[C.pccy] ?? "").trim().replace("-", "") || base2,
        amount: net,
        commission: n(r[C.comm]),
        fx: n(r[C.fx]) || 1,
        description: desc
      });
    }
    txs.sort(byDay);
    return { broker: "Interactive Brokers", account, base: base2, from: txs[0]?.date ?? "", to: txs.at(-1)?.date ?? "", cashEnd: cashEnd != null ? Number(cashEnd) : null, txs };
  }
  function importBrokerDoc(s, d) {
    var _a, _b;
    let b = s.brokers.find((x) => x.name === d.broker && x.account === d.account);
    if (!b) {
      b = { id: "br" + hash(d.broker + d.account), name: d.broker, account: d.account, base: d.base, cash: null, txs: [], prices: {}, names: {} };
      s.brokers.push(b);
    }
    let replaced = 0;
    if (d.src === "csv") {
      const n2 = b.txs.length;
      b.txs = b.txs.filter((t) => t.manual || t.src === "csv" || t.date > d.to);
      replaced = n2 - b.txs.length;
    }
    const csvTo = b.txs.filter((t) => t.src === "csv").reduce((m, t) => t.date > m ? t.date : m, "");
    const have = new Set(b.txs.map((t) => t.id));
    let added = 0, dup = 0;
    for (const t of d.txs) {
      if (d.src !== "csv" && csvTo && t.date <= csvTo) {
        dup++;
        continue;
      }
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
    if (d.kind) b.kind = d.kind;
    const val = [...d.prices ?? [], ...(d.holdings ?? []).filter((h) => h.qty > 0).map((h) => ({ symbol: h.symbol, date: d.to, price: h.value / h.qty, ccy: d.base }))];
    for (const p of val) {
      ((_a = b.priceHist ?? (b.priceHist = {}))[_b = p.symbol] ?? (_a[_b] = {}))[p.date] = { price: p.price, fx: 1 };
      if (!b.prices[p.symbol] || b.prices[p.symbol].date <= p.date) b.prices[p.symbol] = { date: p.date, price: p.price, ccy: p.ccy, fx: 1, source: "posiciones" };
    }
    if (d.cashEnd != null && (!b.cash || d.to >= b.cash.date)) b.cash = { date: d.to, amount: Math.round(d.cashEnd * 100) / 100 };
    const sumNet = Math.round(b.txs.reduce((a, t) => a + t.amount, 0) * 100) / 100;
    return { broker: b, added, duplicates: dup, replaced, cashCheck: b.cash ? Math.abs(sumNet - b.cash.amount) < 0.05 : null, sumNet };
  }
  function unitsHeld(b, sym, d = "9999-12-31") {
    let q = 0;
    for (const x of b.txs) {
      if (x.date > d) break;
      if (x.symbol !== sym) continue;
      if (x.type === "buy" || x.type === "sell") q += x.qty;
      else if (x.type === "split") q *= x.qty;
    }
    return q;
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
    const heldAt = (sym, d) => unitsHeld(b, sym, d);
    const buys = (sym) => b.txs.filter((t) => t.type === "buy" && t.symbol === sym && !t.xfer);
    const xfers = [];
    for (const t of b.txs) {
      const y = Y(t.date);
      if (t.type === "buy" || t.type === "sell") last[t.symbol] = { price: t.price, date: t.date, ccy: t.ccy, fx: t.fx };
      if (t.type === "split") {
        for (const l of lots.get(t.symbol) ?? []) l.qty *= t.qty;
        if (last[t.symbol]) last[t.symbol] = { ...last[t.symbol], price: last[t.symbol].price / t.qty };
        continue;
      }
      if (t.type === "buy") {
        const c = t.xfer ? t.qty * t.price * (t.fx || 1) : -t.amount;
        (lots.get(t.symbol) ?? lots.set(t.symbol, []).get(t.symbol)).push({ date: t.date, qty: t.qty, cost: c, costNative: t.qty * t.price });
        if (t.xfer) {
          xfers.push({ date: t.date, amount: c, symbol: t.symbol, qty: t.qty });
          y.deposits += c;
        }
      } else if (t.type === "sell") {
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
        if (t.xfer) {
          xfers.push({ date: t.date, amount: -cost, symbol: t.symbol, qty: t.qty });
          y.withdrawals -= cost;
          continue;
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
      open.push({ symbol: sym, name: b.names[sym] ?? b.txs.find((t) => t.symbol === sym && t.name)?.name ?? sym, ccy, qty, cost, avgNative: costN / qty, price, priceDate: useM ? mp.date : lp.date, priceSource: useM ? mp.source : "operaci\xF3n", fx, value: value2, gain: value2 - cost, gainPct: cost ? (value2 - cost) / cost : 0 });
    }
    open.sort((a, x) => x.value - a.value);
    const cashKnown = b.cash != null || b.txs.some((t) => t.type === "deposit" || t.type === "withdrawal");
    const cash = !cashKnown ? 0 : b.cash?.amount ?? Math.round(b.txs.filter((t) => !t.xfer).reduce((a, t) => a + t.amount, 0) * 100) / 100;
    const posValue = open.reduce((a, p) => a + p.value, 0);
    const deposits = b.txs.filter((t) => t.type === "deposit").reduce((a, t) => a + t.amount, 0) + xfers.filter((x) => x.amount > 0).reduce((a, x) => a + x.amount, 0);
    const withdrawals = -b.txs.filter((t) => t.type === "withdrawal").reduce((a, t) => a + t.amount, 0) - xfers.filter((x) => x.amount < 0).reduce((a, x) => a + x.amount, 0);
    const value = posValue + cash, netIn = deposits - withdrawals;
    const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    const flows = [...b.txs.filter((t) => t.type === "deposit" || t.type === "withdrawal").map((t) => ({ date: t.date, amount: -t.amount })), ...xfers.map((x) => ({ date: x.date, amount: -x.amount }))].sort((a, x) => a.date.localeCompare(x.date));
    flows.push({ date: today, amount: value });
    const stale = open.filter((p) => (Date.parse(today) - Date.parse(p.priceDate)) / 864e5 > 7);
    const live = open.filter((p) => p.priceSource === "mercado").length;
    return { open, realized, years, cash, cashKnown, posValue, value, deposits, withdrawals, netIn, result: cashKnown ? value - netIn : null, irr: cashKnown ? xirr(flows) : null, stale, live, cost: open.reduce((a, p) => a + p.cost, 0), xfers };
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
    const base2 = (c) => c.split(".")[0].toUpperCase(), rank = (x) => (base2(x.code) === symbol.toUpperCase() ? 10 : 0) + (/xetra/i.test(x.region) ? 2 : /paris|amsterdam/i.test(x.region) ? 1 : 0) + x.score;
    const best = m.sort((a, b) => rank(b) - rank(a))[0];
    return { provider: "alphavantage", code: best.code, name: best.name };
  }
  async function refreshQuotes(b, keys, fetchFn, onProgress = () => {
  }, wait = (ms) => new Promise((r) => setTimeout(r, ms))) {
    var _a, _b;
    b.quoteMap ?? (b.quoteMap = {});
    const sm = brokerSummary(b), res = { updated: [], failed: [], fx: {}, at: (/* @__PURE__ */ new Date()).toISOString(), avLimit: false };
    if (b.manual || b.kind === "crypto") return res;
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
  var BROKER_MANUAL_LABEL = { gift: "Entrada de t\xEDtulos: regalo, premio o promoci\xF3n", transferIn: "Entrada de t\xEDtulos: traspaso desde otro br\xF3ker", transferOut: "Salida de t\xEDtulos: traspaso a otro br\xF3ker", split: "Desdoblamiento (split)" };
  function addBrokerManual(b, o) {
    var _a;
    const sym = o.symbol.trim().toUpperCase();
    if (!sym) throw new Error("Indica el t\xEDtulo.");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(o.date)) throw new Error("Fecha no v\xE1lida.");
    if (!(o.qty > 0)) throw new Error(o.kind === "split" ? "Indica la proporci\xF3n (por ejemplo 4 para un 4 por 1)." : "Indica la cantidad de t\xEDtulos.");
    const ccy = o.ccy || b.txs.filter((t) => t.symbol === sym && (t.type === "buy" || t.type === "sell")).at(-1)?.ccy || b.base, fx = ccy === b.base ? 1 : lastFx(b, ccy), cost = Math.max(0, o.cost ?? 0);
    const name = o.name || b.names[sym] || sym, k = (x) => hash([b.id, o.kind, sym, o.date, o.qty, cost, x, b.txs.length].join("|"));
    const base2 = { date: o.date, symbol: sym, name, ccy, fx, commission: 0, manual: true, description: o.note || BROKER_MANUAL_LABEL[o.kind] };
    let out;
    if (o.kind === "split") out = [{ ...base2, id: k("s"), type: "split", qty: o.qty, price: 0, amount: 0 }];
    else if (o.kind === "transferOut") {
      const held = unitsHeld(b, sym, o.date);
      if (o.qty > held + 1e-6) throw new Error(`En esa fecha solo ten\xEDas ${held.toLocaleString("es-ES", { maximumFractionDigits: 4 })} t\xEDtulos.`);
      const probe = { ...base2, id: k("o"), type: "sell", qty: -o.qty, price: 0, amount: 0 };
      const txs = [...b.txs.filter((t) => t.date <= o.date), probe].sort(byDay), r = brokerSummary({ ...b, txs }).realized.find((x) => x.date === o.date && x.symbol === sym && x.proceeds === 0 && Math.abs(x.qty - o.qty) < 1e-9);
      const c = r?.cost ?? 0;
      out = [{ ...probe, price: c / o.qty / fx, amount: c }, { ...base2, id: k("w"), type: "withdrawal", qty: 0, price: 0, symbol: "", amount: -c }];
    } else {
      const buy = { ...base2, id: k("b"), type: "buy", qty: o.qty, price: cost / o.qty / fx, amount: -cost };
      out = [buy, { ...base2, id: k("c"), type: o.kind === "transferIn" ? "deposit" : "other", qty: 0, price: 0, symbol: "", amount: cost }];
    }
    b.txs.push(...out);
    b.txs.sort(byDay);
    if (o.name) (_a = b.names)[sym] ?? (_a[sym] = o.name);
    return out;
  }
  function removeBrokerManual(b, id) {
    const t = b.txs.find((x) => x.id === id);
    if (!t?.manual) return;
    const pair = b.txs.find((x) => x !== t && x.manual && x.date === t.date && !x.symbol && Math.abs(Math.abs(x.amount) - Math.abs(t.amount)) < 5e-3 && (t.type === "buy" || t.type === "sell"));
    b.txs = b.txs.filter((x) => x !== t && x !== pair);
  }
  function missingShares(b) {
    const out = [];
    const traded = new Set(b.txs.filter((t) => t.type === "buy" || t.type === "sell").map((t) => t.symbol));
    const symOf = (t) => traded.has(t.symbol) ? t.symbol : t.description.match(/^([A-Z0-9.]+)\(/)?.[1] ?? t.symbol;
    const divs = b.txs.filter((t) => t.type === "dividend" && t.symbol), syms = [...new Set(divs.map(symOf))].filter((x) => traded.has(x));
    for (const sym of syms) {
      const days = /* @__PURE__ */ new Map();
      divs.filter((t) => symOf(t) === sym).forEach((t) => (days.get(t.date) ?? days.set(t.date, []).get(t.date)).push(t));
      let best = null, since = "";
      for (const [date, ts] of days) {
        const dps = ts.map((t) => t.description.match(/(?:USD|EUR|GBP|CHF|CAD)\s+([\d.]+)\s+(?:por acci[oó]n|per share)/i)).find(Boolean);
        if (!dps) continue;
        const native = ts.reduce((a, t) => a + t.amount / (t.fx || 1), 0), implied = native / Number(dps[1]);
        const lo = new Date(Date.parse(date) - 75 * 864e5).toISOString().slice(0, 10);
        const held = Math.max(unitsHeld(b, sym, lo), ...b.txs.filter((t) => t.symbol === sym && t.date > lo && t.date <= date).map((t) => unitsHeld(b, sym, t.date)));
        if (!(implied > 0)) continue;
        const missing = implied - Math.max(0, held);
        if (missing > Math.max(0.5, implied * 0.05)) {
          if (!since || lo < since) since = lo;
          if (!best || date > best.date) best = { symbol: sym, name: b.names[sym] ?? sym, date, since: "", implied, held, missing };
        }
      }
      if (best) best.since = since;
      if (best && (b.txs.filter((t) => t.symbol === sym && t.manual).length === 0 || unitsHeld(b, sym, best.date) + 0.5 < best.implied)) out.push(best);
    }
    return out;
  }
  function closedSymbols(b) {
    const syms = [...new Set(b.txs.filter((t) => t.type === "buy" || t.type === "sell").map((t) => t.symbol))];
    return syms.filter((s) => unitsHeld(b, s) <= 1e-6).map((s) => {
      const ts = b.txs.filter((t) => t.symbol === s && (t.type === "buy" || t.type === "sell"));
      return { symbol: s, name: b.names[s] ?? ts.find((t) => t.name)?.name ?? s, ccy: ts.at(-1).ccy, first: ts[0].date, last: ts.at(-1).date };
    }).sort((a, x) => x.last.localeCompare(a.last));
  }
  function priceHistDays(b, sym) {
    return Object.keys(b.priceHist?.[sym] ?? {}).length;
  }

  // src/core/manual.ts
  var MANUAL_KIND_LABEL = { loan: "Pr\xE9stamo concedido", pe: "Capital privado", property: "Inmueble", deposit: "Dep\xF3sito", other: "Otra inversi\xF3n" };
  var MANUAL_MOVE_LABEL = { aport: "Aportaci\xF3n", income: "Intereses o rendimiento cobrado", return: "Devoluci\xF3n de capital / venta", value: "Valoraci\xF3n" };
  var SYM = "M";
  var r22 = (x) => Math.round(x * 100) / 100;
  function isManual(b) {
    return !!b.manual;
  }
  function manualUnits(b, date = "9999-12-31") {
    return b.txs.filter((t) => t.symbol === SYM && t.date <= date).reduce((a, t) => a + t.qty, 0);
  }
  function addManualInvestment(s, name, kind, note = "") {
    const nm = name.trim();
    if (!nm) throw new Error("Pon un nombre a la inversi\xF3n.");
    if (s.brokers.some((b2) => b2.name.toLowerCase() === nm.toLowerCase())) throw new Error(`Ya hay una inversi\xF3n o br\xF3ker llamado \xAB${nm}\xBB.`);
    const b = { id: "mn" + hash(nm + Date.now()), name: nm, account: "Manual", base: "EUR", cash: null, txs: [], prices: {}, names: { [SYM]: nm }, manual: { kind, note } };
    s.brokers.push(b);
    return b;
  }
  function addManualMove(b, type, date, amount, note = "") {
    if (!isManual(b)) throw new Error("Solo en inversiones manuales.");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error("Fecha no v\xE1lida.");
    if (!(amount > 0)) throw new Error("El importe tiene que ser mayor que cero.");
    const k = (t) => hash([b.id, type, date, amount, note, t, b.txs.length].join("|"));
    const mk2 = (t) => ({ id: k(t.type), date, type: "other", symbol: "", name: "", qty: 0, price: 0, ccy: "EUR", amount: 0, commission: 0, fx: 1, description: note || MANUAL_MOVE_LABEL[type], ...t });
    let out = [];
    if (type === "aport") out = [mk2({ type: "deposit", amount }), mk2({ type: "buy", symbol: SYM, name: b.name, qty: amount, price: 1, amount: -amount })];
    else if (type === "income") out = [mk2({ type: "interest", amount }), mk2({ type: "withdrawal", amount: -amount })];
    else if (type === "return") {
      const held = manualUnits(b, date);
      if (held <= 5e-3) throw new Error("No hay capital invertido en esa fecha.");
      const q = Math.min(held, amount), px = amount / q;
      out = [mk2({ type: "sell", symbol: SYM, name: b.name, qty: -q, price: px, amount }), mk2({ type: "withdrawal", amount: -amount })];
    } else {
      const held = manualUnits(b, date);
      if (held <= 5e-3) throw new Error("No hay capital invertido en esa fecha para valorar.");
      setBrokerPrice(b, SYM, amount / held, 1, date, "EUR");
      return [];
    }
    b.txs.push(...out);
    b.txs.sort(byDay);
    return out;
  }
  function yearsBetween(a, b) {
    const [y1, m1, d1] = a.split("-").map(Number), [y2, m2, d2] = b.split("-").map(Number);
    let months = (y2 - y1) * 12 + (m2 - m1);
    if (d2 < d1) months--;
    const anchor = new Date(Date.UTC(y1, m1 - 1 + months, d1));
    return months / 12 + (Date.parse(b + "T00:00:00Z") - anchor.getTime()) / 864e5 / 365;
  }
  function createLoan(s, o, today) {
    if (!(o.capital > 0)) throw new Error("Indica el capital prestado.");
    if (!(o.end > o.start)) throw new Error("La fecha de vencimiento tiene que ser posterior a la de inicio.");
    const yrs = yearsBetween(o.start, o.end);
    const rate = o.rate != null && o.rate > 0 ? o.rate : o.totalPct != null && o.totalPct > 0 ? o.totalPct / yrs : NaN;
    if (!(rate > 0)) throw new Error("Indica el tipo anual o el rendimiento total.");
    const total = r22(o.totalPct != null && o.totalPct > 0 ? o.capital * o.totalPct : o.capital * rate * yrs);
    const b = addManualInvestment(s, o.name, "loan", o.note);
    b.manual.loan = { capital: o.capital, start: o.start, end: o.end, rate, total, repaid: o.repaid };
    addManualMove(b, "aport", o.start, o.capital, "Capital prestado");
    if (o.repaid) {
      addManualMove(b, "income", o.end, total, "Intereses del pr\xE9stamo");
      addManualMove(b, "return", o.end, o.capital, "Devoluci\xF3n del capital");
    } else loanAccrual(b, today);
    return b;
  }
  function loanAccrual(b, today) {
    if (!isManual(b) || !b.manual.loan || b.manual.loan.repaid) return;
    const L = b.manual.loan, end = today < L.end ? today : L.end, span = Date.parse(L.end) - Date.parse(L.start);
    b.priceHist = { [SYM]: {} };
    delete b.prices[SYM];
    const at = (d2) => 1 + L.total / L.capital * Math.min(1, (Date.parse(d2) - Date.parse(L.start)) / span);
    const d = /* @__PURE__ */ new Date(L.start + "T12:00:00Z");
    d.setUTCMonth(d.getUTCMonth() + 1, 1);
    for (; d.toISOString().slice(0, 10) < end; d.setUTCMonth(d.getUTCMonth() + 1)) b.priceHist[SYM][d.toISOString().slice(0, 10)] = { price: at(d.toISOString().slice(0, 10)), fx: 1 };
    if (end > L.start) setBrokerPrice(b, SYM, at(end), 1, end, "EUR");
  }
  function refreshLoans(s, today) {
    s.brokers.forEach((b) => loanAccrual(b, today));
  }
  function settleLoan(b, date, interest, capital) {
    if (!isManual(b) || !b.manual.loan) throw new Error("No es un pr\xE9stamo.");
    const L = b.manual.loan;
    L.repaid = true;
    b.priceHist = {};
    delete b.prices[SYM];
    if (interest > 0) addManualMove(b, "income", date, interest, "Intereses del pr\xE9stamo");
    addManualMove(b, "return", date, capital ?? manualUnits(b, date), "Devoluci\xF3n del capital");
  }
  function removeManualTx(b, id) {
    b.txs = b.txs.filter((t) => t.id !== id);
  }
  var DROP = /* @__PURE__ */ new Set(["INC", "CORP", "CORPORATION", "CO", "LTD", "PLC", "NV", "SA", "AG", "SE", "CLASS", "A", "B", "C", "THE", "HOLDINGS", "HOLDING", "GROUP", "COMPANY", "REG", "ORD", "SHS", "ADR", "SPA", "AB", "ASA", "LIMITED"]);
  function nameKey(name) {
    return name.toUpperCase().replace(/[^A-Z0-9 ]+/g, " ").split(/\s+/).filter((w) => w && !DROP.has(w)).slice(0, 2).join(" ");
  }
  function autoGroup(h) {
    if (h.clase === "Acciones") {
      const k = nameKey(h.name);
      if (k) return k;
    }
    const isin = [h.key.split(":").pop() ?? "", h.symbol].find((x) => isIsin(x));
    return isin || h.yahoo || h.symbol || h.name;
  }
  function setCombine(s, keys, label) {
    s.combine ?? (s.combine = {});
    const l = label.trim();
    for (const k of keys) {
      if (l) s.combine[k] = l;
      else delete s.combine[k];
    }
  }
  function parseCapitalCall(lines) {
    const T = lines.map((l) => l.replace(/\s+/g, " ").trim()).join(" ");
    if (!/Llamada de capital/i.test(T) || !/Importe a ingresar|Desembolso actual/i.test(T)) throw new Error("No es una notificaci\xF3n de llamada de capital.");
    const n2 = (re) => {
      const m = T.match(re);
      return m ? Number(m[1].replace(/\./g, "").replace(",", ".")) : NaN;
    };
    const dmy2 = (re) => T.match(re)?.[1].split("/").reverse().join("-") ?? "";
    const fund = (T.match(/en tu fondo (.+?) por valor de/i)?.[1] ?? "").replace(/\s+/g, " ").trim();
    const manager = /crescenta/i.test(T) ? "Crescenta" : fund.split(" ")[0] || "Capital privado";
    const call = n2(/Importe llamada de capital (-?[\d.]+,\d{2}) ?€/i), pay = n2(/Importe a ingresar (-?[\d.]+,\d{2}) ?€/i);
    const paidTotal = n2(/Total desembolsado (-?[\d.]+,\d{2}) ?€/i), pending = n2(/Total pendiente desembolso (-?[\d.]+,\d{2}) ?€/i);
    const order = T.match(/se ha producido la (\S+) llamada/i)?.[1] ?? "";
    if (!fund || !(pay > 0) || !(call > 0)) throw new Error("No encuentro el fondo o el importe de la llamada de capital.");
    return { manager, fund, date: dmy2(/Fecha de env[ií]o (\d{2}\/\d{2}\/\d{4})/i), deadline: dmy2(/Fecha l[ií]mite (\d{2}\/\d{2}\/\d{4})/i), call, fee: Math.round((pay - call) * 100) / 100, pay, paidTotal, pending, commitment: Math.round(((paidTotal || 0) + (pending || 0)) * 100) / 100, order };
  }
  function importCapitalCall(s, cc) {
    var _a;
    let b = s.brokers.find((x) => isManual(x) && x.name.toLowerCase() === cc.fund.toLowerCase());
    const created = !b;
    if (!b) b = addManualInvestment(s, cc.fund, "pe", cc.manager);
    const key2 = `${cc.date}|${cc.pay}|${cc.paidTotal}`;
    (_a = b.manual).calls ?? (_a.calls = []);
    if (b.manual.calls.includes(key2)) return { broker: b, created, added: false };
    if (cc.commitment > 0) b.manual.commitment = cc.commitment;
    addManualMove(b, "aport", cc.date || cc.deadline, cc.pay, `Llamada de capital${cc.order ? " " + cc.order : ""}${cc.fee ? ` (con ${cc.fee.toLocaleString("es-ES", { minimumFractionDigits: 2 })} \u20AC de comisi\xF3n)` : ""}`);
    b.manual.calls.push(key2);
    return { broker: b, created, added: true };
  }

  // src/core/wallets.ts
  function detectChain(a) {
    const x = a.trim();
    if (/^0x[0-9a-fA-F]{40}$/.test(x)) return "evm";
    if (/^(bc1[02-9ac-hj-np-z]{11,71}|[13][1-9A-HJ-NP-Za-km-z]{25,34})$/.test(x)) return "btc";
    if (/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(x)) return "sol";
    return null;
  }
  var CHAIN_LABEL = { btc: "Bitcoin", evm: "EVM (Ethereum y redes compatibles)", sol: "Solana" };
  function addWallet(s, address, label = "") {
    const a = address.trim(), chain2 = detectChain(a);
    if (!chain2) throw new Error("No reconozco la direcci\xF3n: tiene que ser de Bitcoin (bc1\u2026, 1\u2026, 3\u2026), EVM (0x\u2026) o Solana.");
    s.wallets ?? (s.wallets = []);
    if (s.wallets.some((w2) => w2.address.toLowerCase() === a.toLowerCase())) throw new Error("Esa cartera ya est\xE1 a\xF1adida.");
    const w = { id: "wl" + a.slice(-10).toLowerCase(), label: label.trim() || `${chain2 === "btc" ? "Bitcoin" : chain2 === "sol" ? "Solana" : "EVM"} ${a.slice(0, 6)}\u2026${a.slice(-4)}`, chain: chain2, address: a };
    s.wallets.push(w);
    return w;
  }
  function removeWallet(s, id) {
    s.wallets = (s.wallets ?? []).filter((w) => w.id !== id);
  }
  var CG = "https://api.coingecko.com/api/v3";
  var CG_ID = { BTC: "bitcoin", ETH: "ethereum", WETH: "ethereum", WBTC: "wrapped-bitcoin", cbBTC: "coinbase-wrapped-btc", USDC: "usd-coin", "USDC.e": "usd-coin", USDbC: "usd-coin", USDT: "tether", DAI: "dai", ARB: "arbitrum", OP: "optimism", POL: "polygon-ecosystem-token", MATIC: "polygon-ecosystem-token", SOL: "solana", JitoSOL: "jito-staked-sol", mSOL: "msol", JUP: "jupiter-exchange-solana", BONK: "bonk", wstETH: "wrapped-steth", AAVE: "aave", UNI: "uniswap", LINK: "chainlink" };
  async function cgPrices(f, symbols) {
    const ids = [...new Set(symbols.map((s) => CG_ID[s]).filter(Boolean))];
    if (!ids.length) return {};
    const r = await f(`${CG}/simple/price?ids=${ids.join(",")}&vs_currencies=eur,usd`);
    if (!r.ok) throw new Error(`CoinGecko respondi\xF3 ${r.status}`);
    const j = await r.json(), out = {};
    for (const s of symbols) {
      const v = j[CG_ID[s]]?.eur;
      if (v > 0) out[s] = v;
    }
    const u = j["usd-coin"];
    if (u?.eur > 0 && u?.usd > 0) out.__EURUSD = u.eur / u.usd;
    return out;
  }
  async function cgTokenPrice(f, platform, contract) {
    try {
      const r = await f(`${CG}/simple/token_price/${platform}?contract_addresses=${contract}&vs_currencies=eur`);
      if (!r.ok) return null;
      const j = await r.json();
      return j[contract.toLowerCase()]?.eur ?? j[contract]?.eur ?? null;
    } catch {
      return null;
    }
  }
  var NPM = "0xC36442b4a4522E871399CD717aBDD847Ab11FE88";
  var FACT = "0x1F98431c8aD98523631AE4a59f267346ea31F984";
  var AAVE_L2 = "0x794a61358D6845594F94dc1DB02A252b5b4814aD";
  var EVM_NETS = [
    {
      key: "ethereum",
      name: "Ethereum",
      rpc: ["https://ethereum-rpc.publicnode.com", "https://eth.llamarpc.com"],
      native: "ETH",
      platform: "ethereum",
      aave: "0x87870Bca3F3fD6335C3F4ce8392D69350B4fA4E2",
      npm: NPM,
      factory: FACT,
      tokens: { USDC: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", USDT: "0xdAC17F958D2ee523a2206206994597C13D831ec7", WETH: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2", WBTC: "0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599", DAI: "0x6B175474E89094C44Da98b954EedeAC495271d0F", cbBTC: "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf" }
    },
    {
      key: "arbitrum",
      name: "Arbitrum",
      rpc: ["https://arbitrum-one-rpc.publicnode.com", "https://arb1.arbitrum.io/rpc"],
      native: "ETH",
      platform: "arbitrum-one",
      aave: AAVE_L2,
      npm: NPM,
      factory: FACT,
      tokens: { USDC: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831", "USDC.e": "0xFF970A61A04b1cA14834A43f5dE4533eBDDB5CC8", USDT: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9", WETH: "0x82aF49447D8a07e3bd95BD0d56f35241523fBab1", WBTC: "0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f", ARB: "0x912CE59144191C1204E64559FE8253a0e49E6548" }
    },
    {
      key: "base",
      name: "Base",
      rpc: ["https://base-rpc.publicnode.com", "https://mainnet.base.org"],
      native: "ETH",
      platform: "base",
      aave: "0xA238Dd80C259a72e81d7e4664a9801593F98d1c5",
      npm: "0x03a520b32C04BF3bEEf7BEb72E919cf822Ed34f1",
      factory: "0x33128a8fC17869897dcE68Ed026d694621f6FDfD",
      tokens: { USDC: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", WETH: "0x4200000000000000000000000000000000000006", cbBTC: "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf" }
    },
    {
      key: "optimism",
      name: "Optimism",
      rpc: ["https://optimism-rpc.publicnode.com", "https://mainnet.optimism.io"],
      native: "ETH",
      platform: "optimistic-ethereum",
      aave: AAVE_L2,
      npm: NPM,
      factory: FACT,
      tokens: { USDC: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85", USDT: "0x94b008aA00579c1307B0EF2c499aD98a8ce58e58", WETH: "0x4200000000000000000000000000000000000006", OP: "0x4200000000000000000000000000000000000042" }
    },
    {
      key: "polygon",
      name: "Polygon",
      rpc: ["https://polygon-bor-rpc.publicnode.com", "https://polygon-rpc.com"],
      native: "POL",
      platform: "polygon-pos",
      aave: AAVE_L2,
      npm: NPM,
      factory: FACT,
      tokens: { USDC: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359", "USDC.e": "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174", USDT: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F", WETH: "0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619", WBTC: "0x1BFD67037B42Cf73acF2047067bd4F2C47D9BfD6" }
    }
  ];
  var SEL = { balanceOf: "0x70a08231", decimals: "0x313ce567", symbol: "0x95d89b41", getReserveData: "0x35ea6a75", getUserAccountData: "0xbf92857c", tokenOfOwnerByIndex: "0x2f745c59", positions: "0x99fbab88", getPool: "0x1698ee82", slot0: "0x3850c7bd" };
  var pad = (h) => h.replace(/^0x/, "").toLowerCase().padStart(64, "0");
  var words = (hex) => {
    const h = (hex ?? "").replace(/^0x/, "");
    const out = [];
    for (let i = 0; i + 64 <= h.length; i += 64) out.push(h.slice(i, i + 64));
    return out;
  };
  var big = (w) => BigInt("0x" + (w || "0"));
  var addr = (w) => "0x" + w.slice(24);
  var int24 = (w) => {
    let v = Number(BigInt("0x" + w.slice(-6)));
    if (v >= 8388608) v -= 16777216;
    return v;
  };
  var toNum = (v, dec3) => Number(v) / 10 ** dec3;
  function abiString(hex) {
    const h = (hex ?? "").replace(/^0x/, "");
    if (!h) return "";
    if (h.length === 64) return Buffer_from_hex(h).replace(/\0+$/, "");
    const ws = words(h), len = Number(big(ws[1] ?? "0"));
    return Buffer_from_hex(h.slice(128, 128 + len * 2));
  }
  function Buffer_from_hex(h) {
    let s = "";
    for (let i = 0; i + 2 <= h.length; i += 2) {
      const c = parseInt(h.slice(i, i + 2), 16);
      if (c) s += String.fromCharCode(c);
    }
    try {
      return decodeURIComponent(escape(s));
    } catch {
      return s;
    }
  }
  var Rpc = class {
    constructor(f, urls) {
      __publicField(this, "f", f);
      __publicField(this, "urls", urls);
      __publicField(this, "i", 0);
    }
    async call(method, params) {
      let last = "";
      for (let k = 0; k < this.urls.length; k++) {
        const url = this.urls[(this.i + k) % this.urls.length];
        try {
          const r = await this.f(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }) });
          if (!r.ok) {
            last = `${r.status}`;
            continue;
          }
          const j = await r.json();
          if (j.error) {
            if (/execution reverted|revert/i.test(j.error.message ?? "")) return null;
            last = j.error.message ?? "error";
            continue;
          }
          this.i = (this.i + k) % this.urls.length;
          return j.result;
        } catch (e) {
          last = e?.message ?? "sin conexi\xF3n";
        }
      }
      throw new Error(last || "sin respuesta");
    }
    eth(to, data) {
      return this.call("eth_call", [{ to, data }, "latest"]);
    }
  };
  async function evmNet(f, net, owner, px, out, errors, unpriced) {
    const rpc = new Rpc(f, net.rpc), o = pad(owner), price = (s) => px[s] ?? null;
    const decCache = {}, symCache = {};
    const dec3 = async (t) => decCache[t] ?? (decCache[t] = Number(big(words(await rpc.eth(t, SEL.decimals))[0] ?? "12")) || 18);
    const sym = async (t) => {
      if (symCache[t]) return symCache[t];
      const k = Object.entries(net.tokens).find(([, a]) => a.toLowerCase() === t.toLowerCase())?.[0];
      return symCache[t] = k ?? (abiString(await rpc.eth(t, SEL.symbol)) || t.slice(0, 8));
    };
    const tokPrice = async (t, s) => {
      var _a;
      return price(s) ?? (px[_a = "c:" + net.key + t.toLowerCase()] ?? (px[_a] = await cgTokenPrice(f, net.platform, t) ?? NaN));
    };
    const bal = toNum(BigInt(await rpc.call("eth_getBalance", [owner, "latest"]) ?? "0x0"), 18);
    if (bal > 1e-9) {
      const p = price(net.native);
      out.push({ network: net.name, protocol: "Cartera", kind: "native", symbol: net.native, name: net.native, qty: bal, price: p, value: p ? bal * p : 0 });
      if (!p) unpriced.push(net.native);
    }
    for (const [s, t] of Object.entries(net.tokens)) {
      const w = words(await rpc.eth(t, SEL.balanceOf + o))[0];
      if (!w || big(w) === 0n) continue;
      const q = toNum(big(w), await dec3(t));
      if (q < 1e-9) continue;
      const p = price(s);
      out.push({ network: net.name, protocol: "Cartera", kind: "token", symbol: s, name: s, qty: q, price: p, value: p ? q * p : 0 });
      if (!p) unpriced.push(s);
    }
    if (net.aave) {
      try {
        const acc = words(await rpc.eth(net.aave, SEL.getUserAccountData + o));
        if (acc.length >= 6 && (big(acc[0]) > 0n || big(acc[1]) > 0n)) {
          const parts = [];
          let value = 0;
          for (const [s, t] of Object.entries(net.tokens)) {
            const rd = words(await rpc.eth(net.aave, SEL.getReserveData + pad(t)));
            if (rd.length < 11) continue;
            const aTok = addr(rd[8]), dTok = addr(rd[10]), d = await dec3(t), p = price(s) ?? 0;
            const sup = toNum(big(words(await rpc.eth(aTok, SEL.balanceOf + o))[0] ?? "0"), d), debt = toNum(big(words(await rpc.eth(dTok, SEL.balanceOf + o))[0] ?? "0"), d);
            if (sup > 1e-9) {
              parts.push({ symbol: s, qty: sup, value: sup * p });
              value += sup * p;
              if (!p) unpriced.push(s);
            }
            if (debt > 1e-9) {
              parts.push({ symbol: s, qty: -debt, value: -debt * p });
              value -= debt * p;
              if (!p) unpriced.push(s);
            }
          }
          const hf = Number(big(acc[5])) / 1e18, usd = (Number(big(acc[0])) - Number(big(acc[1]))) / 1e8;
          if (!parts.length && px.__EURUSD) value = usd * px.__EURUSD;
          out.push({ network: net.name, protocol: "Aave v3", kind: "aave", symbol: "AAVE-" + net.key.toUpperCase(), name: `Aave v3 \xB7 ${net.name}`, qty: 1, price: value, value, parts, detail: `Dep\xF3sitos ${(Number(big(acc[0])) / 1e8).toLocaleString("es-ES", { maximumFractionDigits: 0 })} $ \xB7 deuda ${(Number(big(acc[1])) / 1e8).toLocaleString("es-ES", { maximumFractionDigits: 0 })} $${big(acc[1]) > 0n ? ` \xB7 factor de salud ${hf > 1e6 ? "\u221E" : hf.toFixed(2)}` : ""}` });
        }
      } catch (e) {
        errors.push(`${net.name} \xB7 Aave: ${e.message}`);
      }
    }
    if (net.npm && net.factory) {
      try {
        const n2 = Number(big(words(await rpc.eth(net.npm, SEL.balanceOf + o))[0] ?? "0"));
        for (let i = 0; i < Math.min(n2, 30); i++) {
          const id = big(words(await rpc.eth(net.npm, SEL.tokenOfOwnerByIndex + o + pad(i.toString(16))))[0] ?? "0");
          const p = words(await rpc.eth(net.npm, SEL.positions + pad(id.toString(16))));
          if (p.length < 12) continue;
          const t0 = addr(p[2]), t1 = addr(p[3]), fee = Number(big(p[4])), tl = int24(p[5]), tu = int24(p[6]), L = Number(big(p[7])), ow0 = big(p[10]), ow1 = big(p[11]);
          if (L === 0 && ow0 === 0n && ow1 === 0n) continue;
          const pool = addr(words(await rpc.eth(net.factory, SEL.getPool + pad(t0) + pad(t1) + pad(fee.toString(16))))[0] ?? "0".repeat(64));
          const s0w = words(await rpc.eth(pool, SEL.slot0));
          const sp = Number(big(s0w[0] ?? "0")) / 2 ** 96, tick = int24(s0w[1] ?? "0".repeat(64));
          const sa = Math.pow(1.0001, tl / 2), sb = Math.pow(1.0001, tu / 2);
          let a0 = 0, a1 = 0;
          if (sp <= sa) a0 = L * (sb - sa) / (sa * sb);
          else if (sp < sb) {
            a0 = L * (sb - sp) / (sp * sb);
            a1 = L * (sp - sa);
          } else a1 = L * (sb - sa);
          const d0 = await dec3(t0), d1 = await dec3(t1), s0 = await sym(t0), s1 = await sym(t1);
          const q0 = a0 / 10 ** d0 + toNum(ow0, d0), q1 = a1 / 10 ** d1 + toNum(ow1, d1);
          const p0 = await tokPrice(t0, s0), p1 = await tokPrice(t1, s1), v0 = Number.isFinite(p0) ? q0 * p0 : 0, v1 = Number.isFinite(p1) ? q1 * p1 : 0;
          if (!Number.isFinite(p0) && q0 > 0) unpriced.push(s0);
          if (!Number.isFinite(p1) && q1 > 0) unpriced.push(s1);
          const inRange = tick >= tl && tick < tu;
          out.push({ network: net.name, protocol: "Uniswap v3", kind: "lp", symbol: `${s0}/${s1}`, name: `Uniswap v3 ${s0}/${s1} ${fee / 1e4} % \xB7 n\xBA ${id}`, qty: 1, price: v0 + v1, value: v0 + v1, parts: [{ symbol: s0, qty: q0, value: v0 }, { symbol: s1, qty: q1, value: v1 }], detail: inRange ? "Dentro de rango" : "Fuera de rango: no genera comisiones" });
        }
      } catch (e) {
        errors.push(`${net.name} \xB7 Uniswap: ${e.message}`);
      }
    }
  }
  var SOL_RPC = ["https://api.mainnet-beta.solana.com", "https://solana-rpc.publicnode.com"];
  var SPL = { EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v: "USDC", Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB: "USDT", J1toso1uCk3RLmjorhTtrVwY9HJ7X8V9yYac6Y7kGCPn: "JitoSOL", mSoLzYCxHdYgdzU16g5QSh3i5K3z3KZK7ytfqcJm7So: "mSOL", JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN: "JUP", DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263: "BONK" };
  var TOKEN_PROGRAMS = ["TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA", "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"];
  async function solana(f, owner, px, out, unpriced) {
    const rpc = new Rpc(f, SOL_RPC);
    const lam = (await rpc.call("getBalance", [owner]))?.value ?? 0, sol = lam / 1e9;
    if (sol > 1e-9) {
      const p = px.SOL ?? null;
      out.push({ network: "Solana", protocol: "Cartera", kind: "native", symbol: "SOL", name: "SOL", qty: sol, price: p, value: p ? sol * p : 0 });
      if (!p) unpriced.push("SOL");
    }
    for (const prog of TOKEN_PROGRAMS) {
      const res = await rpc.call("getTokenAccountsByOwner", [owner, { programId: prog }, { encoding: "jsonParsed" }]);
      for (const acc of res?.value ?? []) {
        const info = acc.account?.data?.parsed?.info, q = Number(info?.tokenAmount?.uiAmount ?? 0);
        if (!(q > 0)) continue;
        const mint = info.mint, s = SPL[mint] ?? `${mint.slice(0, 4)}\u2026${mint.slice(-4)}`;
        const p = px[s] ?? await cgTokenPrice(f, "solana", mint);
        if (!p) unpriced.push(s);
        out.push({ network: "Solana", protocol: "Cartera", kind: "token", symbol: s, name: SPL[mint] ?? `Token ${mint}`, qty: q, price: p ?? null, value: p ? q * p : 0 });
      }
    }
  }
  async function bitcoin(f, address, px, out, unpriced) {
    const r = await f(`https://mempool.space/api/address/${address}`);
    if (!r.ok) throw new Error(`mempool.space respondi\xF3 ${r.status}`);
    const j = await r.json(), c = j.chain_stats ?? {}, m = j.mempool_stats ?? {};
    const sats = (c.funded_txo_sum ?? 0) - (c.spent_txo_sum ?? 0) + (m.funded_txo_sum ?? 0) - (m.spent_txo_sum ?? 0), q = sats / 1e8;
    const p = px.BTC ?? null;
    if (!p) unpriced.push("BTC");
    out.push({ network: "Bitcoin", protocol: "Cartera", kind: "native", symbol: "BTC", name: "BTC", qty: q, price: p, value: p ? q * p : 0, detail: `${c.tx_count ?? 0} transacciones` });
  }
  async function refreshWallet(w, f, today) {
    const out = [], errors = [], unpriced = [];
    let px = {};
    try {
      px = await cgPrices(f, w.chain === "btc" ? ["BTC", "USDC"] : w.chain === "sol" ? ["SOL", "USDC", "USDT", "JitoSOL", "mSOL", "JUP", "BONK"] : ["ETH", "POL", "USDC", "USDT", "DAI", "WBTC", "cbBTC", "ARB", "OP"]);
    } catch (e) {
      errors.push(`Precios: ${e.message}`);
    }
    px["USDC.e"] ?? (px["USDC.e"] = px.USDC);
    px.WETH ?? (px.WETH = px.ETH);
    try {
      if (w.chain === "btc") await bitcoin(f, w.address, px, out, unpriced);
      else if (w.chain === "sol") await solana(f, w.address, px, out, unpriced);
      else for (const net of EVM_NETS) {
        try {
          await evmNet(f, net, w.address, px, out, errors, unpriced);
        } catch (e) {
          errors.push(`${net.name}: ${e.message}`);
        }
      }
    } catch (e) {
      errors.push(e.message);
    }
    const value = out.reduce((a, p) => a + p.value, 0);
    const snap = { at: (/* @__PURE__ */ new Date()).toISOString(), positions: out.filter((p) => p.kind !== "native" || p.qty > 0 || w.chain === "btc").sort((a, b) => b.value - a.value), value: Math.round(value * 100) / 100, errors, unpriced: [...new Set(unpriced)] };
    if (!out.length && errors.length && w.snap) return { ...w.snap, errors };
    w.snap = snap;
    (w.hist ?? (w.hist = {}))[today] = snap.value;
    return snap;
  }
  var BTC_LIKE = /^(BTC|WBTC|cbBTC|tBTC|BTCB)$/;
  function walletPools(s, bs) {
    var _a;
    const ev = [], pool = {}, P = (k) => pool[k] ?? (pool[k] = { qty: 0, cost: 0 });
    const swaps = [];
    const carry = {}, Cy = (k) => carry[k] ?? (carry[k] = { qty: 0, cost: 0 });
    for (const b of s.brokers) for (const x of bs(b).xfers) ev.push({ date: x.date, k: 0, f: () => {
      const p = P(x.symbol);
      if (x.qty < 0) {
        const cy = Cy(b.id + ":" + x.symbol), q = Math.min(cy.qty, -x.qty), extra = cy.qty > 0 ? cy.cost * q / cy.qty : 0;
        cy.qty -= q;
        cy.cost -= extra;
        p.qty += -x.qty;
        p.cost += -x.amount + extra;
      } else {
        const q = Math.min(p.qty, x.qty), c = p.qty ? p.cost * q / p.qty : 0;
        p.qty -= q;
        p.cost -= c;
        if (!(x.amount > 0)) {
          const cy = Cy(b.id + ":" + x.symbol);
          cy.qty += x.qty;
          cy.cost += c;
        }
      }
    } });
    for (const o of s.walletOps ?? []) ev.push({ date: o.date, k: 1, f: () => {
      const p = P(o.fromSym), q = Math.min(p.qty, o.fromQty), cost = p.qty > 0 ? p.cost * q / p.qty : 0;
      p.qty -= q;
      p.cost -= cost;
      const t = P(o.toSym);
      t.qty += o.toQty;
      t.cost += o.value;
      const short = o.fromQty - q > Math.max(1e-8, o.fromQty * 0.01) ? o.fromQty - q : 0;
      const where = short ? Object.entries(carry).filter(([k, c]) => k.endsWith(":" + o.fromSym) && c.qty > 1e-8).map(([k]) => s.brokers.find((b) => b.id === k.split(":")[0])?.name ?? "").filter(Boolean) : [];
      swaps.push({ ...o, cost, gain: o.value - cost, short, where });
    } });
    ev.sort((a, b) => a.date.localeCompare(b.date) || a.k - b.k).forEach((e) => e.f());
    const years = {};
    for (const w of swaps) {
      const y = years[_a = w.date.slice(0, 4)] ?? (years[_a] = { gain: 0, n: 0 });
      y.gain += w.gain;
      y.n++;
    }
    return { pool, swaps, years, cost: Object.values(pool).reduce((a, p) => a + Math.max(0, p.cost), 0) };
  }
  function addWalletSwap(s, o) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(o.date)) throw new Error("Fecha no v\xE1lida.");
    if (!o.fromSym || !o.toSym || !(o.fromQty > 0) || !(o.toQty > 0)) throw new Error("Indica qu\xE9 entregaste y qu\xE9 recibiste, con sus cantidades.");
    if (!(o.value >= 0)) throw new Error("Indica el valor en euros del intercambio.");
    const op = { id: "ws" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), type: "swap", ...o, fromSym: o.fromSym.trim(), toSym: o.toSym.trim() };
    (s.walletOps ?? (s.walletOps = [])).push(op);
    s.walletOps.sort((a, b) => a.date.localeCompare(b.date));
    return op;
  }
  function removeWalletSwap(s, id) {
    s.walletOps = (s.walletOps ?? []).filter((o) => o.id !== id);
  }
  var isBtcLike = (sym) => BTC_LIKE.test(sym);
  function walletCost(s, brokerSummary2) {
    if (s.walletCost != null && s.walletCost >= 0) return { cost: s.walletCost, manual: true };
    return { cost: walletPools(s, brokerSummary2).cost, manual: false };
  }
  function walletsValue(s) {
    return (s.wallets ?? []).reduce((a, w) => a + (w.snap?.value ?? 0), 0);
  }
  async function cryptoPriceOn(f, sym, date, yahoo) {
    const id = CG_ID[sym];
    if (id) {
      try {
        const [y, m, d] = date.split("-");
        const r = await f(`${CG}/coins/${id}/history?date=${d}-${m}-${y}&localization=false`);
        if (r.ok) {
          const v = (await r.json())?.market_data?.current_price?.eur;
          if (v > 0) return v;
        }
      } catch {
      }
    }
    if (yahoo) {
      const base2 = BTC_LIKE.test(sym) ? "BTC" : sym === "WETH" ? "ETH" : sym.replace(/\.e$/, "");
      try {
        const from = new Date(Date.parse(date) - 6 * 864e5).toISOString().slice(0, 10), c = await yahoo(`${base2}-EUR`, from);
        const row = c?.rows.filter((r) => r[0] <= date).at(-1);
        if (row) return row[1];
      } catch {
      }
    }
    return null;
  }
  async function priceBrokerCrypto(b, f, yahoo) {
    let done = 0, miss = 0;
    const cache = {};
    for (const t of b.txs.filter((x) => x.needsPrice && x.type === "buy")) {
      const k = t.symbol + t.date;
      const p = k in cache ? cache[k] : cache[k] = await cryptoPriceOn(f, t.symbol, t.date, yahoo);
      if (!p) {
        miss++;
        continue;
      }
      const v = Math.round(t.qty * p * 100) / 100, pair = b.txs.find((x) => x !== t && x.needsPrice && x.date === t.date && x.time === t.time && (x.type === "deposit" || x.type === "interest"));
      t.price = p;
      t.amount = -v;
      delete t.needsPrice;
      if (pair) {
        pair.amount = v;
        delete pair.needsPrice;
      }
      done++;
    }
    return { done, miss };
  }

  // src/core/analytics.ts
  var CLASES = ["Acciones", "Fondos y ETF", "Materias primas", "Plan de pensiones", "Cripto", "Capital privado", "Pr\xE9stamos", "Inmuebles", "Liquidez", "Otros"];
  var REGIONES = ["EE. UU.", "Europa", "Global", "Asia", "Emergentes", "Otros"];
  var EU = ["ES", "FR", "DE", "IT", "NL", "BE", "PT", "IE", "LU", "AT", "FI", "DK", "SE", "NO", "CH", "GB"];
  var MANUAL_CLASS = { loan: "Pr\xE9stamos", pe: "Capital privado", property: "Inmuebles", deposit: "Liquidez", other: "Otros" };
  var CRYPTO = /^(BTC|ETH|USDC|USDT|SOL|ADA|DOT|XRP|BNB|AVAX|MATIC|POL|LINK|UNI|AAVE|DAI|EURC|ARB|OP|DOGE|LTC|ATOM|NEAR|TON|TRX)$/;
  function autoTax(h) {
    if (h.kind?.startsWith("manual:")) return { clase: MANUAL_CLASS[h.kind.slice(7)] ?? "Otros", region: "Europa", tema: "" };
    if (h.kind === "crypto" || !h.isCash && CRYPTO.test(h.symbol)) return { clase: "Cripto", region: "Global", tema: "" };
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
    const cb = s.combine ?? {};
    const withTax = (h, kind, yahoo) => {
      const a = autoTax({ ...h, kind }), o = tx[h.key] ?? {};
      const tax = { clase: o.clase || a.clase, region: o.region || a.region, tema: o.tema || a.tema || "Sin tema" };
      return { ...h, tax, group: h.isCash ? h.name : cb[h.key] || autoGroup({ name: h.name, symbol: h.symbol, key: h.key, clase: tax.clase, yahoo }) };
    };
    for (const b of s.brokers) {
      const sm = brokerSummary(b);
      const kind = b.manual ? "manual:" + b.manual.kind : b.kind;
      for (const p of sm.open) out.push(withTax({ key: `${b.id}:${p.symbol}`, source: b.id, sourceName: b.name, symbol: b.manual ? b.name : isIsin(p.symbol) ? b.quoteMap?.[p.symbol]?.yahoo || b.quoteMap?.[p.symbol]?.code || p.name : p.symbol, brokerSymbol: p.symbol, name: p.name, ccy: p.ccy, units: p.qty, value: p.value, cost: p.cost, gain: p.gain, gainPct: p.gainPct, priceDate: p.priceDate, live: p.priceSource === "mercado" || !!b.manual }, kind, b.quoteMap?.[p.symbol]?.yahoo));
      if (sm.cashKnown && Math.abs(sm.cash) > 0.5) out.push(withTax({ key: `${b.id}:cash`, source: b.id, sourceName: b.name, symbol: "Efectivo", name: `Efectivo en ${b.name}`, ccy: b.base, units: 0, value: sm.cash, cost: sm.cash, gain: 0, gainPct: 0, priceDate: "", live: true, isCash: true }));
    }
    const wv = walletsValue(s), wc = s.wallets?.length ? walletCost(s, brokerSummary).cost : 0;
    for (const w of s.wallets ?? []) for (const p of w.snap?.positions ?? []) {
      if (!(p.value > 5e-3)) continue;
      const cost = wv > 0 ? wc * p.value / wv : 0;
      out.push(withTax({ key: `w:${w.id}:${p.network}:${p.symbol}`, source: w.id, sourceName: w.label, symbol: p.symbol, name: p.protocol === "Cartera" ? `${p.name} \xB7 ${p.network}` : p.name, ccy: "EUR", units: p.qty, value: p.value, cost, gain: p.value - cost, gainPct: cost ? (p.value - cost) / cost : 0, priceDate: w.snap.at.slice(0, 10), live: true }, "crypto"));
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
      const k = dim === "divisa" ? h.ccy : dim === "cuenta" ? h.sourceName : dim === "posicion" ? h.group : h.tax[dim];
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
    const gsel = scope.startsWith("g:") ? groupMembers(s, scope.slice(2)) : null;
    for (const b of s.brokers) {
      const only = gsel ? gsel.get(b.id) : null;
      if (gsel ? !only : scope !== "all" && scope !== b.id) continue;
      const cashKnown = !only && (b.cash != null || b.txs.some((t) => t.type === "deposit" || t.type === "withdrawal"));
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
      const txs = only ? b.txs.filter((t) => only.has(t.symbol)) : b.txs;
      pts.forEach((pt) => {
        const units = /* @__PURE__ */ new Map();
        let cash = 0, inv = 0, off = 0;
        for (const t of txs) {
          if (t.date > pt.date) break;
          if (!t.xfer) cash += t.amount;
          if (t.type === "buy" || t.type === "sell") units.set(t.symbol, (units.get(t.symbol) ?? 0) + t.qty);
          else if (t.type === "split") units.set(t.symbol, (units.get(t.symbol) ?? 0) * t.qty);
          if (t.xfer) {
            const v = t.qty * (t.price ? t.price * (t.fx || 1) : priceOn(t.symbol, t.date));
            if (scope === "all") off -= v;
            else inv += v;
            continue;
          }
          if (cashKnown) {
            if (t.type === "deposit" || t.type === "withdrawal") inv += t.amount;
          } else if (t.type === "buy" || t.type === "sell") inv -= t.amount;
        }
        let pos = 0;
        for (const [sym, q] of units) if (q > 1e-6) pos += q * priceOn(sym, pt.date);
        pt.value += pos + (cashKnown ? cash : 0);
        pt.invested += inv;
        pt.off = (pt.off ?? 0) + off;
      });
    }
    for (const a of s.assets) {
      if (gsel ? !gsel.has(a.id) : scope !== "all" && scope !== a.id) continue;
      pts.forEach((pt) => {
        const u = unitsAt(s, a.id, pt.date), p = priceAt(s, a.id, pt.date);
        pt.value += u * (p?.price ?? 0);
        pt.invested += investedAt(s, a.id, pt.date);
      });
    }
    if (scope === "all") {
      const ws = s.wallets;
      pts.forEach((pt) => {
        let hv = 0, any = false;
        for (const w of ws ?? []) {
          const ds = Object.keys(w.hist ?? {}).filter((d2) => d2 <= pt.date).sort();
          if (ds.length) {
            hv += w.hist[ds.at(-1)];
            any = true;
          }
        }
        pt.value += any ? hv : pt.off ?? 0;
      });
    }
    return pts.map((p) => ({ date: p.date, value: Math.round(p.value * 100) / 100, invested: Math.round(p.invested * 100) / 100, gain: Math.round((p.value - p.invested) * 100) / 100 }));
  }
  function groupMembers(s, label) {
    const m = /* @__PURE__ */ new Map(), cb = s.combine ?? {}, tx = s.taxonomy ?? {};
    for (const b of s.brokers) {
      const syms = [...new Set(b.txs.filter((t) => t.type === "buy" || t.type === "sell").map((t) => t.symbol))];
      for (const sym of syms) {
        const key2 = `${b.id}:${sym}`, name = b.names[sym] ?? sym, a = autoTax({ name, symbol: sym, key: key2, ccy: b.base, kind: b.manual ? "manual:" + b.manual.kind : b.kind });
        const g = cb[key2] || autoGroup({ name: b.manual ? b.name : name, symbol: sym, key: key2, clase: tx[key2]?.clase || a.clase, yahoo: b.quoteMap?.[sym]?.yahoo });
        if (g === label) (m.get(b.id) ?? m.set(b.id, /* @__PURE__ */ new Set()).get(b.id)).add(sym);
      }
    }
    for (const a of s.assets) {
      const key2 = `asset:${a.id}`;
      if ((cb[key2] || autoGroup({ name: a.name, symbol: a.code || a.name, key: key2, clase: "Plan de pensiones" })) === label) m.set(a.id, /* @__PURE__ */ new Set());
    }
    return m;
  }
  function combinedPositions(hs) {
    const g = /* @__PURE__ */ new Map();
    for (const h of hs) if (!h.isCash) (g.get(h.group) ?? g.set(h.group, []).get(h.group)).push(h);
    return [...g.entries()].map(([label, items]) => {
      const value = items.reduce((a, h) => a + h.value, 0), cost = items.reduce((a, h) => a + h.cost, 0), units = items.reduce((a, h) => a + h.units, 0);
      const sameUnit = items.every((h) => h.brokerSymbol !== "M") && new Set(items.map((h) => h.ccy)).size === 1 && (items.length === 1 || new Set(items.map((h) => h.name.toUpperCase())).size === 1 || items.every((h) => h.tax.clase === "Acciones"));
      return { label, items, value, cost, gain: value - cost, gainPct: cost ? (value - cost) / cost : 0, units: sameUnit ? units : null, bep: sameUnit && units ? cost / units : null, clase: items[0].tax.clase, sources: [...new Set(items.map((h) => h.sourceName))] };
    }).sort((a, b) => b.value - a.value);
  }
  function firstDate(s, scope) {
    const ds = [];
    if (scope.startsWith("g:")) {
      const m = groupMembers(s, scope.slice(2));
      for (const b of s.brokers) {
        const only = m.get(b.id);
        const t = only && b.txs.find((x) => only.has(x.symbol));
        if (t) ds.push(t.date);
      }
      for (const a of s.assets) if (m.has(a.id)) {
        const o = s.ops.find((x) => x.asset === a.id);
        if (o) ds.push(o.date);
      }
      return ds.sort()[0] ?? "";
    }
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
    const a = pts[0], z = pts.at(-1), flows = z.invested - a.invested, result = z.value - a.value - flows, base2 = a.value + flows / 2;
    return { result, pct: base2 > 0 ? result / base2 : 0 };
  }
  function incomeByYear(s, scope) {
    var _a;
    const y = {};
    if (scope.startsWith("g:")) {
      const m = groupMembers(s, scope.slice(2));
      for (const b of s.brokers) {
        const only = m.get(b.id);
        if (!only) continue;
        for (const r of brokerSummary(b).realized) if (only.has(r.symbol)) (y[_a = r.date.slice(0, 4)] ?? (y[_a] = { realized: 0, income: 0 })).realized += r.gain;
      }
      return y;
    }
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
        const a = pts[i - 1], flow = b.invested - a.invested, base2 = a.value + Math.max(0, flow), end = b.value + Math.max(0, -flow);
        if (base2 > 1 && end > 0) acc *= end / base2;
      }
      out.push({ date: b.date, pct: acc - 1 });
    });
    return out;
  }

  // src/core/yahoo.ts
  var CONNECTOR = "http://127.0.0.1:47615";
  var unix = (d) => Math.floor(Date.parse(d + "T00:00:00Z") / 1e3);
  var day = (t) => new Date(t * 1e3).toISOString().slice(0, 10);
  async function yahooChart(fetchFn, sym, from, base2 = CONNECTOR) {
    const r = await fetchFn(`${base2}/y/v8/finance/chart/${encodeURIComponent(sym)}?period1=${unix(from)}&period2=${Math.floor(Date.now() / 1e3) + 86400}&interval=1d&events=split`);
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
      for (const r3 of rows) for (const sp of splits) if (r3[0] < sp.date) r3[1] *= sp.ratio;
    }
    const m = res.meta ?? {}, lastT = m.regularMarketTime ? day(m.regularMarketTime + (m.gmtoffset ?? 0)) : rows.at(-1)?.[0];
    return { currency: m.currency ?? "", rows, last: m.regularMarketPrice > 0 ? { date: lastT ?? "", price: m.regularMarketPrice } : rows.length ? { date: rows.at(-1)[0], price: rows.at(-1)[1] } : null, splits };
  }
  async function yahooSearch(fetchFn, q, base2 = CONNECTOR) {
    const j = await (await fetchFn(`${base2}/y/v1/finance/search?q=${encodeURIComponent(q)}&quotesCount=10&newsCount=0`)).json();
    return (j?.quotes ?? []).filter((x) => x.symbol).map((x) => ({ symbol: x.symbol, exchange: x.exchange ?? "", name: x.longname || x.shortname || "", type: x.quoteType ?? "" }));
  }
  var EUR_SUFFIX = [".DE", ".MI", ".PA", ".AS", ".MC", ".F", ".BR", ".LS"];
  async function candidates(fetchFn, sym, name, ccy, base2) {
    const out = [];
    if (/^(BTC|ETH|USDC|USDT|SOL|ADA|DOT|XRP|BNB|AVAX|MATIC|POL|LINK|UNI|AAVE|DAI|EURC|ARB|OP|DOGE|LTC|ATOM|NEAR|TON|TRX)$/.test(sym)) return [`${sym === "UNI" ? "UNI7083" : sym}-${ccy || "EUR"}`, `${sym}-USD`];
    if (!isIsin(sym) && ccy === "USD") out.push(sym.replace(/\s+/g, "-"));
    const q = await yahooSearch(fetchFn, isIsin(sym) ? sym : sym.replace(/\s+/g, "-"), base2).catch(() => []);
    const pref = (s) => ccy === "EUR" ? EUR_SUFFIX.indexOf("." + (s.split(".")[1] ?? "")) + 1 || 99 : s.includes(".") ? 50 : 0;
    q.sort((a, b) => pref(a.symbol) - pref(b.symbol)).forEach((x) => out.push(x.symbol));
    if (!isIsin(sym) && ccy === "EUR") EUR_SUFFIX.slice(0, 4).forEach((s) => out.push(sym + s));
    if (out.length < 2 && name && name !== sym) (await yahooSearch(fetchFn, name.split(/\s+/).slice(0, 3).join(" "), base2).catch(() => [])).forEach((x) => out.push(x.symbol));
    return [...new Set(out)].slice(0, 8);
  }
  async function refreshYahoo(b, fetchFn, onProgress = () => {
  }, base2 = CONNECTOR, wait = (ms) => new Promise((r) => setTimeout(r, ms))) {
    var _a;
    b.quoteMap ?? (b.quoteMap = {});
    b.priceHist ?? (b.priceHist = {});
    const res = { updated: [], failed: [], days: 0, at: (/* @__PURE__ */ new Date()).toISOString() };
    if (b.manual) return res;
    const trades = b.txs.filter((t) => t.type === "buy" || t.type === "sell"), syms = [...new Set(trades.map((t) => t.symbol))];
    const info = (s) => {
      const ts = trades.filter((t) => t.symbol === s);
      const held = unitsHeld(b, s);
      return { first: ts[0].date, last: held > 1e-6 ? "" : ts.at(-1).date, ccy: ts.at(-1).ccy, name: b.names[s] ?? ts.at(-1).name ?? s, trades: ts };
    };
    const ccys = [...new Set(trades.map((t) => t.ccy).filter((c) => c && c !== b.base))], fx = {};
    const first = trades[0]?.date ?? (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    for (const c of ccys) {
      const ch = await yahooChart(fetchFn, `${b.base}${c}=X`, first, base2).catch(() => null);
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
      const mapped = b.quoteMap[s]?.yahoo;
      if (mapped === "-") continue;
      const hist0 = b.priceHist[s] ?? {}, have0 = Object.keys(hist0).sort();
      if (inf.last && have0.length && have0[0] <= inf.first && have0.at(-1) >= inf.last) continue;
      if (inf.last && !mapped && b.yahooMiss?.[s] && Date.now() - Date.parse(b.yahooMiss[s]) < 30 * 864e5) {
        res.failed.push({ symbol: s, reason: "Ya vendido: no encuentro su ticker en Yahoo; ind\xEDcalo en Ajustes o m\xE1rcalo \xABsin hist\xF3rico\xBB", closed: true });
        continue;
      }
      const hist = (_a = b.priceHist)[s] ?? (_a[s] = {}), have = Object.keys(hist).sort();
      const from = have.length && have[0] <= inf.first && b.splitChecked?.[s] ? (() => {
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
        if (ysym) ch = await yahooChart(fetchFn, ysym, from, base2);
        else {
          const ref = inf.trades.filter((t) => !t.manual && t.price > 0).at(-1) ?? inf.trades.at(-1);
          for (const cand of await candidates(fetchFn, s, inf.name, inf.ccy, base2)) {
            await wait(150);
            const c = await yahooChart(fetchFn, cand, inf.first, base2).catch(() => null);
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
          if (inf.last && !ysym) (b.yahooMiss ?? (b.yahooMiss = {}))[s] = res.at;
          res.failed.push({ symbol: s, reason: ysym ? `Yahoo no devuelve datos para ${ysym}` : inf.last ? "Ya vendido: no encuentro su ticker en Yahoo; ind\xEDcalo en Ajustes o m\xE1rcalo \xABsin hist\xF3rico\xBB" : "No encuentro su cotizaci\xF3n en Yahoo con la divisa y el precio de tus operaciones: indica el ticker de Yahoo a mano", closed: !!inf.last });
          continue;
        }
        if (b.yahooMiss) delete b.yahooMiss[s];
        (b.splitChecked ?? (b.splitChecked = {}))[s] = res.at;
        for (const sp of ch.splits ?? []) {
          const before = /* @__PURE__ */ new Date(sp.date + "T00:00:00Z");
          before.setUTCDate(before.getUTCDate() - 1);
          if (unitsHeld(b, s, before.toISOString().slice(0, 10)) > 1e-6 && !b.txs.some((t) => t.type === "split" && t.symbol === s && Math.abs(Date.parse(t.date) - Date.parse(sp.date)) < 10 * 864e5) && !(b.splitHints ?? []).some((h) => h.symbol === s && h.date === sp.date))
            (b.splitHints ?? (b.splitHints = [])).push({ symbol: s, date: sp.date, ratio: sp.ratio });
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
  async function connectorAlive(fetchFn, base2 = CONNECTOR) {
    try {
      const r = await fetchFn(`${base2}/ping`);
      return r.ok && (await r.json())?.ok === true;
    } catch {
      return false;
    }
  }

  // src/core/sync.ts
  var enc2 = new TextEncoder();
  var dec2 = new TextDecoder();
  var b642 = (u) => {
    let s = "";
    u.forEach((c) => s += String.fromCharCode(c));
    return btoa(s);
  };
  var unb642 = (s) => Uint8Array.from(atob(s.replace(/\s/g, "")), (c) => c.charCodeAt(0));
  async function key(pass, salt) {
    const k = await crypto.subtle.importKey("raw", enc2.encode(pass), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: 15e4, hash: "SHA-256" }, k, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  async function encryptJson(obj, pass) {
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await key(pass, salt), enc2.encode(JSON.stringify(obj))));
    return JSON.stringify({ v: 1, app: "finanzas-bandeja", salt: b642(salt), iv: b642(iv), data: b642(ct) });
  }
  async function decryptJson(txt, pass) {
    const o = JSON.parse(txt);
    if (o?.app !== "finanzas-bandeja") throw new Error("El archivo de la bandeja no es de Finanzas.");
    try {
      return JSON.parse(dec2.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb642(o.iv) }, await key(pass, unb642(o.salt)), unb642(o.data))));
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
    const j = await r.json(), txt = dec2.decode(unb642(j.content));
    return { entries: (await decryptJson(txt, c.pass)).entries ?? [], sha: j.sha };
  }
  async function writeInbox(c, fetchFn, entries, sha, msg) {
    const body = { message: msg, content: b642(enc2.encode(await encryptJson({ entries }, c.pass))), ...sha ? { sha } : {} };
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

  // src/core/more.ts
  var ORD2 = { deposit: 0, interest: 1, buy: 2, sell: 3 };
  var sortTx = (a, b) => a.date.localeCompare(b.date) || (a.time ?? "").localeCompare(b.time ?? "") || (ORD2[a.type] ?? 4) - (ORD2[b.type] ?? 4);
  function mk(broker, seen, t) {
    const k = [broker, t.date, t.time ?? "", t.type, t.symbol, t.qty.toFixed(8), t.amount.toFixed(4), t.description].join("|"), n2 = seen.get(k) ?? 0;
    seen.set(k, n2 + 1);
    return { id: hash(k + "#" + n2), ...t };
  }
  var base = (t) => ({ date: "", type: "other", symbol: "", name: "", qty: 0, price: 0, ccy: "EUR", amount: 0, commission: 0, fx: 1, description: "", ...t });
  function parseTradeRepublicCsv(text) {
    const rows = parseCsv(text.replace(/^\uFEFF/, "")), h = rows[0]?.map((x) => x.trim().toLowerCase()) ?? [];
    const c = (n2) => h.indexOf(n2);
    if (c("datetime") < 0 || c("category") < 0 || c("type") < 0 || c("amount") < 0 || c("transaction_id") < 0) throw new Error("No es una exportaci\xF3n de transacciones de Trade Republic.");
    const g = (r, n2) => c(n2) >= 0 ? (r[c(n2)] ?? "").trim() : "", f = (r, n2) => {
      const v = g(r, n2);
      return v === "" ? 0 : Number(v);
    };
    const seen = /* @__PURE__ */ new Map(), txs = [];
    for (const r of rows.slice(1)) {
      const type = g(r, "type").toUpperCase(), cat = g(r, "category").toUpperCase(), date = g(r, "date"), time = g(r, "datetime").slice(11, 19), amount = f(r, "amount"), fee = f(r, "fee"), tax = f(r, "tax");
      const isin = g(r, "symbol"), name = g(r, "name").trim() || g(r, "description"), ccy = g(r, "currency") || "EUR", desc = g(r, "description"), id0 = g(r, "transaction_id");
      if (!date) continue;
      let t = "other";
      if (type === "BUY" || type === "SAVINGS_PLAN_EXECUTION" || type === "SAVEBACK" || type === "ROUND_UP") t = "buy";
      else if (type === "SELL") t = "sell";
      else if (/DIVIDEND|DISTRIBUTION/.test(type)) t = "dividend";
      else if (/INTEREST/.test(type)) t = "interest";
      else if (/INBOUND|DEPOSIT|TOP_UP/.test(type)) t = "deposit";
      else if (/OUTBOUND|WITHDRAW|CARD_TRANSACTION|PAYOUT/.test(type)) t = "withdrawal";
      else if (/FEE/.test(type)) t = "fee";
      else if (/TAX/.test(type)) t = "withholding";
      const shares = f(r, "shares"), qty = t === "buy" ? Math.abs(shares) : t === "sell" ? -Math.abs(shares) : 0;
      const gross = t === "buy" || t === "sell" ? amount + fee : amount;
      txs.push(mk("TR", seen, base({ date, time, type: t, symbol: t === "buy" || t === "sell" ? isin : "", name, qty, price: f(r, "price"), ccy, amount: gross, commission: fee, description: `${desc} \xB7 ${id0.slice(0, 8)}` })));
      if (tax && t !== "buy" && t !== "sell") txs.push(mk("TR", seen, base({ date, time, type: "withholding", amount: tax, description: `Retenci\xF3n \xB7 ${desc}` })));
      if (tax && (t === "buy" || t === "sell")) txs.push(mk("TR", seen, base({ date, time, type: "withholding", amount: tax, description: `Impuesto de la operaci\xF3n \xB7 ${desc}` })));
    }
    txs.sort(sortTx);
    return { broker: "Trade Republic", account: "Trade Republic", base: "EUR", from: txs[0]?.date ?? "", to: txs.at(-1)?.date ?? "", cashEnd: null, txs };
  }
  var P_UNIT = 41950;
  function parseMyInvestorFiscal(lines) {
    const L = lines.map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean);
    if (!L.some((l) => /MyInvestor/i.test(l)) || !L.some((l) => /^INFORMACI[ÓO]N FISCAL \d{4}/.test(l))) throw new Error("No es un informe fiscal de MyInvestor.");
    const year = +L.find((l) => /^INFORMACI[ÓO]N FISCAL \d{4}/.test(l)).match(/(\d{4})/)[1];
    const seen = /* @__PURE__ */ new Map(), txs = [], prices = [];
    const dmy2 = (s) => s.split("/").reverse().join("-"), N2 = "(-?[\\d.]+,\\d{2})";
    for (let i = 0; i < L.length; i++) {
      const head = L[i].match(/^(.*?) (SUSCRIPCI[ÓO]N|REEMBOLSO)$/);
      if (head) {
        const isinL = L.slice(i + 1, i + 3).find((x) => /^[A-Z]{2}[A-Z0-9]{9}\d\//.test(x)), isin = isinL?.slice(0, 12) ?? "";
        const data = L.slice(i + 1, i + 4).map((x) => x.match(new RegExp(`^(.*?) (EUR|USD) (\\d{2}/\\d{2}/\\d{4}) FONDOS? ${N2} ${N2} ${N2} ${N2} ${N2} ${N2} ${N2}$`))).find(Boolean);
        if (!isin || !data) continue;
        const tail = (L.slice(i + 2, i + 6).find((x) => /INVERSI[ÓO]N$/.test(x)) ?? "").replace(/ ?INVERSI[ÓO]N$/, "");
        const name = `${head[1]} ${data[1]} ${tail}`.replace(/\s+/g, " ").trim(), date = dmy2(data[3]);
        const gross = num(data[4]), ret = num(data[6]), result = num(data[8]);
        if (/SUSCRIP/.test(head[2])) txs.push(mk("MI", seen, base({ date, type: "buy", symbol: isin, name, qty: gross / P_UNIT, price: P_UNIT, ccy: data[2], amount: -gross, description: `Suscripci\xF3n ${name}` })));
        else {
          const cost = gross - result, q = cost / P_UNIT;
          txs.push(mk("MI", seen, base({ date, type: "sell", symbol: isin, name, qty: -q, price: gross / q, ccy: data[2], amount: gross, description: `Reembolso ${name}` })));
          if (ret) txs.push(mk("MI", seen, base({ date, type: "withholding", amount: -ret, description: `Retenci\xF3n IRPF del reembolso de ${name}` })));
        }
        continue;
      }
      const val = L[i].match(/^(.*) ([A-Z]{2}[A-Z0-9]{9}\d) ([\d.,]+) ([\d.,]+) ([\d.,]+) ([\d.,]+) (EUR|USD) [A-Z]{2} (\d{2}\/\d{2}\/\d{4}) ([\d.,]+)$/);
      if (val) {
        const value = num(val[9]), held = txs.filter((t) => t.symbol === val[2]).reduce((a, t) => a + t.qty, 0);
        if (held > 0) prices.push({ symbol: val[2], date: dmy2(val[8]), price: value / held, ccy: val[7] });
        continue;
      }
      const intr = L[i].match(new RegExp(`^CUENTA DE EFECTIVO [\\d ]+ \\d+ EUR ${N2} ${N2} ${N2}$`));
      if (intr) {
        txs.push(mk("MI", seen, base({ date: `${year}-12-31`, type: "interest", amount: num(intr[1]), description: `Intereses de la cuenta ${year}` })));
        if (num(intr[2])) txs.push(mk("MI", seen, base({ date: `${year}-12-31`, type: "withholding", amount: -num(intr[2]), description: `Retenci\xF3n de intereses ${year}` })));
        continue;
      }
      const promo = L[i].match(new RegExp(`^ABONO PROMOCION DINERARIA .*? ${N2} ${N2} ${N2} ${N2}$`));
      if (promo) {
        txs.push(mk("MI", seen, base({ date: `${year}-12-31`, type: "interest", amount: num(promo[2]), description: `Promoci\xF3n ${year}` })));
        if (num(promo[3])) txs.push(mk("MI", seen, base({ date: `${year}-12-31`, type: "withholding", amount: -num(promo[3]), description: `Retenci\xF3n promoci\xF3n ${year}` })));
      }
    }
    txs.sort(sortTx);
    return { broker: "MyInvestor", account: "MyInvestor", base: "EUR", from: txs[0]?.date ?? `${year}-01-01`, to: txs.at(-1)?.date ?? `${year}-12-31`, cashEnd: null, txs, prices, year };
  }
  function parseCriptanInvestaxes(lines) {
    const L = lines.map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean);
    if (!L.some((l) => /^CRIPTAN /.test(l)) || !L.some((l) => /INVESTAXES/i.test(l))) throw new Error("No es un informe fiscal de Criptan (Investaxes).");
    const yi = L.findIndex((l) => l === "INFORME FISCAL"), year = +(L[yi + 1]?.match(/^(\d{4})$/)?.[1] ?? 0);
    const seen = /* @__PURE__ */ new Map(), txs = [];
    const v = (s) => num(s.replace("\u20AC", "")), q = (s) => num(s);
    const start = L.findIndex((l) => /HISTORIAL COMPLETO/.test(l));
    for (let i = Math.max(0, start); i < L.length; i++) {
      if (!/^CRIPTAN /.test(L[i])) continue;
      const inline = L[i].match(/^CRIPTAN (\d{2}\/\d{2}\/\d{4}) (.*)$/);
      const before = inline ? null : L[i - 1]?.match(/^(\d{2}\/\d{2}\/\d{4})(?: (\S+))?$/), after = inline ? null : L[i + 1]?.match(/^(\d{1,2}:\d{2}:\d{2})(?: (\S+))?$/);
      if (!inline && !before) continue;
      const tok = inline ? inline[2].split(" ") : L[i].split(" ").slice(1);
      const opWord = /^[A-Z_]+$/.test(tok[0]) && !/^(EUR|USDC|USDT|BTC|ETH)$/.test(tok[0]) && tok[0].length > 4 ? tok.shift() : "";
      let op = `${before?.[2] ?? ""}${opWord}${after?.[2] ?? ""}`.toUpperCase();
      if (op.startsWith("WITHDRAW")) op = "WITHDRAWAL";
      else if (op.startsWith("WITHHOLD")) op = "WITHHOLDING";
      else if (op.startsWith("INCOME")) op = "INCOME_NOT_TAXABLE";
      const date = (inline?.[1] ?? before[1]).split("/").reverse().join("-");
      const time = after?.[1] ?? (inline ? L.slice(i + 1, i + 3).find((x) => /^\d{1,2}:\d{2}:\d{2}$/.test(x)) ?? "" : "");
      const legs = [];
      for (let k = 0; k + 2 < tok.length; k += 3) legs.push({ asset: tok[k], qty: q(tok[k + 1]), value: v(tok[k + 2]) });
      if (!legs.length) continue;
      if (op === "INCOME_NOT_TAXABLE" || op === "DEPOSIT" && legs[0].asset === "EUR") {
        txs.push(mk("CR", seen, base({ date, time, type: "deposit", amount: legs[0].value, description: "Ingreso de euros en Criptan" })));
        continue;
      }
      if (op === "WITHDRAWAL" && legs[0].asset === "EUR") {
        txs.push(mk("CR", seen, base({ date, time, type: "withdrawal", amount: -legs[0].value, description: "Retirada de euros de Criptan" })));
        continue;
      }
      if (op === "TRADE" && legs.length >= 2) {
        const [inn, out] = legs;
        if (out.asset !== "EUR") txs.push(mk("CR", seen, base({ date, time, type: "sell", symbol: out.asset, name: out.asset, qty: -out.qty, price: out.value / out.qty, amount: out.value, description: `Cambio ${out.asset} \u2192 ${inn.asset}` })));
        if (inn.asset !== "EUR") txs.push(mk("CR", seen, base({ date, time, type: "buy", symbol: inn.asset, name: inn.asset, qty: inn.qty, price: inn.value / inn.qty, amount: -inn.value, description: `Compra de ${inn.asset}` })));
        continue;
      }
      if (op === "INTEREST" && legs[0].qty > 0) {
        const l = legs[0];
        txs.push(mk("CR", seen, base({ date, time, type: "interest", amount: l.value, description: `Intereses en ${l.asset}` })));
        txs.push(mk("CR", seen, base({ date, time, type: "buy", symbol: l.asset, name: l.asset, qty: l.qty, price: l.value / l.qty, amount: -l.value, description: `Intereses cobrados en ${l.asset}` })));
      }
    }
    txs.sort(sortTx);
    const holdings2 = L.map((l) => l.match(/^P-100 ([A-Z0-9]+) ([\d.,]+) ([\d.,]+)€$/)).filter(Boolean).map((m) => ({ symbol: m[1], qty: num(m[2]), value: num(m[3]) }));
    return { broker: "Criptan", account: "Criptan", base: "EUR", from: txs[0]?.date ?? `${year}-01-01`, to: `${year}-12-31`, cashEnd: null, txs, holdings: holdings2, year, kind: "crypto" };
  }
  function parseDegiroAccount(text) {
    const rows = parseCsv(text.replace(/^\uFEFF/, "")), h = (rows[0] ?? []).map((x) => x.trim().toLowerCase());
    const iD = h.findIndex((x) => x === "fecha" || x === "date"), iDesc = h.findIndex((x) => x === "descripci\xF3n" || x === "description"), iProd = h.findIndex((x) => x === "producto" || x === "product");
    const iIsin = h.indexOf("isin"), iFx = h.findIndex((x) => x === "tipo" || x === "fx"), iCh = h.findIndex((x) => x === "variaci\xF3n" || x === "change"), iOrd = h.findIndex((x) => /id orden|order id/.test(x)), iTime = h.findIndex((x) => x === "hora" || x === "time");
    if (iD < 0 || iDesc < 0 || iCh < 0 || iFx < 0 || h.some((x) => x === "n\xFAmero" || x === "quantity")) throw new Error("No es un estado de cuenta de Degiro.");
    const R2 = [];
    for (const r of rows.slice(1)) {
      if (!r[iD]?.trim()) {
        if (R2.length && r[iDesc]) R2.at(-1).desc += " " + r[iDesc].trim();
        continue;
      }
      const [d, m, y] = r[iD].trim().split("-");
      if (!y) continue;
      R2.push({ date: `${y}-${m}-${d}`, time: r[iTime] ?? "", prod: (r[iProd] ?? "").trim(), isin: (r[iIsin] ?? "").trim(), desc: (r[iDesc] ?? "").trim(), fx: r[iFx] ? num(r[iFx]) : 0, ccy: (r[iCh] ?? "").trim(), amt: r[iCh + 1] ? num(r[iCh + 1]) : 0, ord: (r[iOrd] ?? "").trim() });
    }
    R2.reverse();
    const seen = /* @__PURE__ */ new Map(), txs = [];
    const fxRows = R2.filter((r) => !r.ord && /Retirada Cambio de Divisa|FX Withdrawal/i.test(r.desc) && r.ccy !== "EUR" && r.fx);
    const rateFor = (r) => fxRows.filter((x) => x.ccy === r.ccy && x.date >= r.date && Date.parse(x.date) - Date.parse(r.date) < 12 * 864e5).sort((a, b) => a.date.localeCompare(b.date))[0]?.fx ?? fxRows.filter((x) => x.ccy === r.ccy).sort((a, b) => Math.abs(Date.parse(a.date) - Date.parse(r.date)) - Math.abs(Date.parse(b.date) - Date.parse(r.date)))[0]?.fx ?? 1;
    const eurOf = (r) => r.ccy === "EUR" || !r.ccy ? r.amt : r.amt / rateFor(r);
    for (const r of R2) {
      const d = r.desc;
      if (r.ord || /^(Compra|Venta|Buy|Sell) |CAMBIO DE PRODUCTO|PRODUCT CHANGE|Costes de transacción|Transaction (and\/or third party )?(costs|fees)|Cambio de Divisa|FX (Credit|Debit|Withdrawal|Deposit)|Cash Sweep|^Transferir (a|desde) su Cuenta|Transfer (to|from) your Cash Account/i.test(d)) continue;
      if (!r.amt) continue;
      let type = null;
      if (/Withdrawal|Retirada/i.test(d)) type = "withdrawal";
      else if (/^(flatex )?Deposit$|^Ingreso$|^flatex Deposit|Ingreso SEPA|iDEAL|^Deposit/i.test(d)) type = "deposit";
      else if (/Retenci[oó]n|Dividend Tax|Withholding/i.test(d)) type = "withholding";
      else if (/Dividendo|Dividend|Distribuci[oó]n|Capital return/i.test(d)) type = "dividend";
      else if (/Inter[eé]s|Interest|Promoci[oó]n|Promotion|Reembolso/i.test(d)) type = "interest";
      else if (/Comisi[oó]n|Fee|Tasa|ADR/i.test(d)) type = "fee";
      if (!type) continue;
      const eur = eurOf(r), isDiv = type === "dividend" || type === "withholding";
      txs.push(mk("DGA", seen, base({ date: r.date, time: r.time, type, symbol: isDiv ? r.isin : "", name: isDiv ? r.prod : "", ccy: r.ccy || "EUR", fx: r.ccy && r.ccy !== "EUR" ? 1 / rateFor(r) : 1, amount: eur, description: d })));
    }
    txs.sort(sortTx);
    return { broker: "Degiro", account: "Degiro", base: "EUR", from: R2[0]?.date ?? "", to: R2.at(-1)?.date ?? "", cashEnd: null, txs };
  }
  var CR_INTERNAL = /DEPOSIT$|reinvestment|savings-transfer|custody|^EARN-FLEX-VARIABLE$|^EARN_90-RETURN$|WITHDRAWAL$/i;
  function parseCriptanCsv(text) {
    const raw = text.replace(/^\uFEFF/, "").split(/\r?\n/).filter((l) => l.trim()).map((l) => /^".*"$/.test(l.trim()) ? l.trim().slice(1, -1).replace(/""/g, '"') : l).join("\n");
    const rows = parseCsv(raw), h = (rows[0] ?? []).map((x) => x.trim().toLowerCase());
    const c = (n2) => h.indexOf(n2);
    if (c("type") < 0 || c("o_amount") < 0 || c("d_amount") < 0 || c("market_price") < 0 || c("created") < 0) throw new Error("No es una exportaci\xF3n de movimientos de Criptan.");
    const seen = /* @__PURE__ */ new Map(), txs = [];
    const g = (r, n2) => (r[c(n2)] ?? "").trim(), f = (r, n2) => {
      const v = g(r, n2);
      return v === "" ? 0 : Number(v);
    };
    const all = rows.slice(1).filter((r) => g(r, "created")).sort((a, b) => g(a, "created").localeCompare(g(b, "created")));
    for (const r of all) {
      const type = g(r, "type"), date = g(r, "created").slice(0, 10), time = g(r, "created").slice(11, 19), px = f(r, "market_price");
      const o = g(r, "origin"), oa = f(r, "o_amount"), dst = g(r, "destination"), da = f(r, "d_amount"), fee = f(r, "fee"), feeC = g(r, "fee_currency") || o || dst, id0 = g(r, "id");
      const t0 = { date, time, description: `${type} \xB7 ${id0.slice(0, 10)}` };
      const feeSell = (asset, q) => {
        if (q > 0 && asset && asset !== "EUR") txs.push(mk("CRC", seen, base({ ...t0, type: "sell", symbol: asset, name: asset, qty: -q, price: 0, amount: 0, description: `Comisi\xF3n en ${asset} \xB7 ${type}` })));
      };
      if (type === "fiat-deposit") {
        txs.push(mk("CRC", seen, base({ ...t0, type: "deposit", amount: da, description: "Ingreso de euros en Criptan" })));
        continue;
      }
      if (type === "fiat-withdrawal") {
        txs.push(mk("CRC", seen, base({ ...t0, type: "withdrawal", amount: -(oa || da), description: "Retirada de euros de Criptan" })));
        continue;
      }
      if (type === "crypto-buy" || type === "crypto-sell" || type === "crypto-swap") {
        const value = dst === "EUR" ? da : o === "EUR" ? oa : da * px;
        if (o !== "EUR") txs.push(mk("CRC", seen, base({ ...t0, type: "sell", symbol: o, name: o, qty: -oa, price: value / oa, amount: value, description: `Cambio ${o} \u2192 ${dst}` })));
        if (dst !== "EUR") txs.push(mk("CRC", seen, base({ ...t0, type: "buy", symbol: dst, name: dst, qty: da, price: value / da, amount: -value, description: `Compra de ${dst}${fee ? ` (comisi\xF3n ${fee} ${feeC} incluida)` : ""}` })));
        continue;
      }
      if (/REWARD/i.test(type) && da > 0 && dst) {
        const v = da * px;
        txs.push(mk("CRC", seen, base({ ...t0, type: "interest", amount: v, description: `Intereses en ${dst} (${type})` })));
        txs.push(mk("CRC", seen, base({ ...t0, type: "buy", symbol: dst, name: dst, qty: da, price: px, amount: -v, description: `Intereses cobrados en ${dst}` })));
        continue;
      }
      if (type === "crypto-send" && o && oa > 0) {
        txs.push(mk("CRC", seen, base({ ...t0, type: "sell", symbol: o, name: o, qty: -oa, price: 0, amount: 0, description: `Env\xEDo de ${o} fuera de Criptan`, manual: false, xfer: true })));
        continue;
      }
      if (type === "crypto-receive" && dst && da > 0) {
        txs.push(mk("CRC", seen, base({ ...t0, type: "buy", symbol: dst, name: dst, qty: da, price: px, amount: -da * px, description: `Recepci\xF3n de ${dst} en Criptan`, xfer: true })));
        continue;
      }
      if (CR_INTERNAL.test(type)) {
        if (/WITHDRAWAL$/i.test(type)) feeSell(feeC, fee);
        continue;
      }
    }
    txs.sort(sortTx);
    txs.forEach((t) => t.src = "csv");
    return { broker: "Criptan", account: "Criptan", base: "EUR", from: txs[0]?.date ?? "", to: txs.at(-1)?.date ?? "", cashEnd: null, txs, kind: "crypto", src: "csv" };
  }
  function parseBybitAssetChanges(text) {
    const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/), hi = lines.findIndex((l) => /^Uid,Date & Time\(UTC\),Coin,QTY,Type/i.test(l.trim()));
    if (hi < 0) throw new Error("No es un historial de activos de Bybit.");
    const rows = parseCsv(lines.slice(hi).join("\n")), h = rows[0].map((x) => x.trim().toLowerCase()), c = (n2) => h.indexOf(n2);
    const seen = /* @__PURE__ */ new Map(), txs = [];
    const sorted = rows.slice(1).filter((r) => r[c("date & time(utc)")]).sort((a, b) => a[c("date & time(utc)")].localeCompare(b[c("date & time(utc)")]));
    for (const r of sorted) {
      const dt = r[c("date & time(utc)")].trim(), date = dt.slice(0, 10), time = dt.slice(11, 19), coin = (r[c("coin")] ?? "").trim(), q = Number(r[c("qty")]), type = (r[c("type")] ?? "").trim(), desc = (r[c("description")] ?? "").trim();
      if (!coin || !q) continue;
      const t0 = { date, time, symbol: coin, name: coin, description: `${type}${desc ? " \xB7 " + desc : ""}` };
      const priced = (kind) => {
        const flag = { needsPrice: kind };
        if (kind === "buy") txs.push(mk("BY", seen, base({ ...t0, symbol: "", name: "", type: "deposit", amount: 0, description: `Pago con tarjeta \xB7 ${coin}`, ...flag })));
        else txs.push(mk("BY", seen, base({ ...t0, symbol: "", name: "", type: "interest", amount: 0, description: `${desc || type} en ${coin}`, ...flag })));
        txs.push(mk("BY", seen, base({ ...t0, type: "buy", qty: q, price: 0, amount: 0, ...flag })));
      };
      if (/^Deposit$/i.test(type) && q > 0) txs.push(mk("BY", seen, base({ ...t0, type: "buy", qty: q, price: 0, amount: 0, xfer: true, description: `Recibido en Bybit \xB7 ${coin}` })));
      else if (/^Withdraw/i.test(type) && q < 0) txs.push(mk("BY", seen, base({ ...t0, type: "sell", qty: q, price: 0, amount: 0, xfer: true, description: `Enviado desde Bybit \xB7 ${coin}` })));
      else if (/^Fiat$/i.test(type) && q > 0) priced("buy");
      else if (/Airdrop|Bonus|Reward|Yield|Interest|Distribution/i.test(type + " " + desc) && q > 0) priced("income");
      else if (/^Fee$/i.test(type) && q < 0) txs.push(mk("BY", seen, base({ ...t0, type: "sell", qty: q, price: 0, amount: 0, description: `Comisi\xF3n en ${coin}` })));
    }
    txs.sort(sortTx);
    return { broker: "Bybit", account: "Bybit", base: "EUR", from: txs[0]?.date ?? "", to: txs.at(-1)?.date ?? "", cashEnd: null, txs, kind: "crypto" };
  }

  // src/core/index.ts
  var VERSION = true ? "20261222162920" : "dev";
  return __toCommonJS(index_exports);
})();
