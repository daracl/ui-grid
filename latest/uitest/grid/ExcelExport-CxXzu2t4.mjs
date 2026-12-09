import { d as K } from "./downloadExport-CW3JbE8t.mjs";
import { G as q, S as J, g as Q } from "./index-CnufCL6C.mjs";
/*!
* @daracl/grid v0.0.47
* Copyright 2023-2026 darainfo;
* Licensed MIT
*/
function U(a) {
  let t = "";
  for (let i = a + 1; i > 0; i = Math.floor((i - 1) / 26))
    t = String.fromCharCode(65 + (i - 1) % 26) + t;
  return t;
}
function oe(a, t = []) {
  const c = (a.groupingFields.length ? new q(a) : new J(a)).render(), s = a.lineNumberField ? 1 : 0, w = a.fields.some((n) => n.renderer?.type === "tree"), b = a.viewItems.map((n) => Math.max(0, Math.floor(n.depth ?? 0))), e = w ? a.viewItems.map((n, x) => [
    ...s ? [0] : [],
    ...a.fields.map((g) => g.renderer?.type === "tree" ? Math.min(250, b[x]) : 0)
  ]) : void 0, F = c.rows.map((n, x) => {
    const g = [...n], h = a.viewItems[x];
    return s && (g[0] = (a.lineNumberStart ?? 0) + x + 1), a.fields.forEach((u, $) => {
      if (h.groupRowType) {
        const y = h.groupSums?.[u.name];
        y !== void 0 && a.summaryFieldNames.includes(u.name) && n[$ + s] === String(y) && (g[$ + s] = y);
      } else if (!u.displayFormat && ["text", "number"].includes(u.renderer?.type ?? "text")) {
        const y = u.$renderer.getValue(a.getRowItem(h.id));
        (typeof y == "number" && Number.isFinite(y) || typeof y == "boolean") && n[$ + s] === String(y) && (g[$ + s] = y);
      }
    }), g;
  }), m = [];
  return c.cellCharts?.forEach(
    (n, x) => n.forEach((g, h) => {
      g && (F[x][h] = "");
    })
  ), Q(a.viewItems, a.getRowItem, t, a.groupingFields).forEach(
    ({ field: n, start: x, end: g }) => {
      const h = a.fields.findIndex(($) => $.name === n);
      if (h < 0) return;
      const u = U(h + s);
      m.push(`${u}${x + 2}:${u}${g + 2}`);
      for (let $ = x + 1; $ <= g; $++)
        F[$][h + s] = "", c.cellCharts?.[$] && (c.cellCharts[$][h + s] = void 0);
    }
  ), {
    ...c,
    rows: F,
    merges: m,
    cellIndents: e,
    outlineLevels: w ? b.map((n) => Math.min(7, n)) : void 0,
    rowHeight: a.rowHeight
  };
}
const z = new TextEncoder(), Y = Uint32Array.from({ length: 256 }, (a, t) => {
  let i = t;
  for (let c = 0; c < 8; c++) i = i >>> 1 ^ (i & 1 ? 3988292384 : 0);
  return i >>> 0;
});
function ee(a) {
  const t = Object.entries(a).map(([m, n]) => ({
    name: z.encode(m),
    data: z.encode(n)
  })), i = t.reduce((m, n) => m + n.data.length + n.name.length * 2 + 76, 22);
  if (t.length > 65535 || i > 4294967295) throw new RangeError("XLSX exceeds ZIP32 limits");
  const c = new Uint8Array(i), s = new DataView(c.buffer), w = [], b = [];
  let e = 0;
  for (const m of t) {
    let n = 4294967295;
    for (const x of m.data) n = n >>> 8 ^ Y[(n ^ x) & 255];
    n = (n ^ 4294967295) >>> 0, w.push(e), b.push(n), s.setUint32(e, 67324752, !0), s.setUint16(e + 4, 20, !0), s.setUint16(e + 6, 2048, !0), s.setUint16(e + 12, 33, !0), s.setUint32(e + 14, n, !0), s.setUint32(e + 18, m.data.length, !0), s.setUint32(e + 22, m.data.length, !0), s.setUint16(e + 26, m.name.length, !0), c.set(m.name, e + 30), c.set(m.data, e + 30 + m.name.length), e += 30 + m.name.length + m.data.length;
  }
  const F = e;
  return t.forEach((m, n) => {
    s.setUint32(e, 33639248, !0), s.setUint16(e + 4, 20, !0), s.setUint16(e + 6, 20, !0), s.setUint16(e + 8, 2048, !0), s.setUint16(e + 14, 33, !0), s.setUint32(e + 16, b[n], !0), s.setUint32(e + 20, m.data.length, !0), s.setUint32(e + 24, m.data.length, !0), s.setUint16(e + 28, m.name.length, !0), s.setUint32(e + 42, w[n], !0), c.set(m.name, e + 46), e += 46 + m.name.length;
  }), s.setUint32(e, 101010256, !0), s.setUint16(e + 8, t.length, !0), s.setUint16(e + 10, t.length, !0), s.setUint32(e + 12, e - F, !0), s.setUint32(e + 16, F, !0), c;
}
function te(a, t, i, c = 1) {
  const s = [];
  let w = 1;
  const b = (F, m = "FF222222") => t(F, m).slice(2), e = (F) => Math.round(F);
  return a.cellCharts?.forEach(
    (F, m) => F.forEach((n, x) => {
      if (!n || !a.columns[x]) return;
      const g = Math.max(12, a.columns[x].width ?? 100), h = Math.max(12, a.rowHeight ?? 26), u = g - 8, $ = h - 8, y = [], R = (p, f, v, C) => `<a:xfrm><a:off x="${e(p)}" y="${e(f)}"/><a:ext cx="${Math.max(1, e(v))}" cy="${Math.max(
        1,
        e(C)
      )}"/></a:xfrm>`, k = (p, f, v, C, S, r) => {
        y.push(
          `<xdr:sp><xdr:nvSpPr><xdr:cNvPr id="${w++}" name="${p} ${w}"/><xdr:cNvSpPr/></xdr:nvSpPr><xdr:spPr>${R(
            f,
            v,
            C,
            S
          )}<a:prstGeom prst="${p}"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val="${r}"/></a:solidFill><a:ln><a:noFill/></a:ln></xdr:spPr></xdr:sp>`
        );
      };
      if (n.type === "bar") {
        if (![n.value, n.minimum, n.maximum].every(Number.isFinite)) return;
        const p = Math.min(n.minimum, n.maximum), f = Math.max(n.minimum, n.maximum), v = f - p || 1, C = Math.max(p, Math.min(f, n.value)), S = p < 0 && f > 0 ? -p / v * u : p >= 0 ? 0 : u, r = p < 0 && f > 0 ? Math.abs(C) / v * u : p >= 0 ? (C - p) / v * u : Math.abs(C - f) / v * u;
        r > 0 && k("rect", 4 + S - (p < 0 && C < 0 || f <= 0 ? r : 0), 4, r, $, b(n.color));
        const o = b(a.cellTextColors?.[m]?.[x]);
        y.push(
          `<xdr:sp><xdr:nvSpPr><xdr:cNvPr id="${w++}" name="Bar label"/><xdr:cNvSpPr txBox="1"/></xdr:nvSpPr><xdr:spPr>${R(
            0,
            0,
            g,
            h
          )}<a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/><a:ln><a:noFill/></a:ln></xdr:spPr><xdr:txBody><a:bodyPr wrap="none" anchor="ctr" lIns="0" rIns="0" tIns="0" bIns="0"/><a:lstStyle/><a:p><a:pPr algn="ctr"/><a:r><a:rPr lang="ko-KR" sz="900"><a:solidFill><a:srgbClr val="${o}"/></a:solidFill><a:latin typeface="Calibri"/></a:rPr><a:t>${i(
            n.label
          )}</a:t></a:r><a:endParaRPr lang="ko-KR"/></a:p></xdr:txBody></xdr:sp>`
        );
      } else {
        const p = n.values;
        if (!p.length || !p.every(Number.isFinite)) return;
        let f = 1 / 0, v = -1 / 0;
        for (const r of p)
          f = Math.min(f, r), v = Math.max(v, r);
        const C = v - f || 1, S = (r, o) => r === v ? "28A745" : r === f ? "DC3545" : o === 0 || o === p.length - 1 ? "0000FF" : "FF9900";
        if (n.type === "sparklineBar") {
          const r = u / p.length;
          p.forEach((o, l) => {
            const d = (o - f) / C * $;
            d > 0 && k(
              "rect",
              4 + l * r + Math.min(1, r / 4),
              4 + $ - d,
              Math.max(0.5, r - 2),
              d,
              S(o, l)
            );
          });
        } else {
          const r = p.map((l, d) => ({
            x: 4 + (p.length > 1 ? d / (p.length - 1) * u : u / 2),
            y: 4 + (1 - (l - f) / C) * $
          })), o = r.map(
            (l, d) => `<a:${d ? "lnTo" : "moveTo"}><a:pt x="${e(l.x)}" y="${e(l.y)}"/></a:${d ? "lnTo" : "moveTo"}>`
          ).join("");
          y.push(
            `<xdr:sp><xdr:nvSpPr><xdr:cNvPr id="${w++}" name="Sparkline"/><xdr:cNvSpPr/></xdr:nvSpPr><xdr:spPr>${R(
              0,
              0,
              g,
              h
            )}<a:custGeom><a:avLst/><a:gdLst/><a:ahLst/><a:cxnLst/><a:rect l="0" t="0" r="r" b="b"/><a:pathLst><a:path w="${e(
              g
            )}" h="${e(
              h
            )}" fill="none">${o}</a:path></a:pathLst></a:custGeom><a:noFill/><a:ln w="7144"><a:solidFill><a:srgbClr val="007ACC"/></a:solidFill></a:ln></xdr:spPr></xdr:sp>`
          ), r.forEach(
            (l, d) => k("ellipse", l.x - 1.875, l.y - 1.875, 3.75, 3.75, S(p[d], d))
          );
        }
      }
      y.length && s.push(
        `<xdr:twoCellAnchor editAs="oneCell"><xdr:from><xdr:col>${x}</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>${m + c}</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:from><xdr:to><xdr:col>${x + 1}</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>${m + c + 1}</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:to><xdr:grpSp><xdr:nvGrpSpPr><xdr:cNvPr id="${w++}" name="Cell chart ${m + c + 1}-${x + 1}"/><xdr:cNvGrpSpPr/></xdr:nvGrpSpPr><xdr:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${e(
          g * 9525
        )}" cy="${e(h * 9525)}"/><a:chOff x="0" y="0"/><a:chExt cx="${e(g)}" cy="${e(
          h
        )}"/></a:xfrm></xdr:grpSpPr>${y.join("")}</xdr:grpSp><xdr:clientData/></xdr:twoCellAnchor>`
      );
    })
  ), s.length ? `<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">${s.join(
    ""
  )}</xdr:wsDr>` : void 0;
}
const re = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", j = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", T = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", D = (a) => Array.from(a).filter((t) => {
  const i = t.codePointAt(0);
  return i === 9 || i === 10 || i === 13 || i >= 32 && i <= 55295 || i >= 57344 && i <= 65533 || i >= 65536;
}).join("").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
function N(a, t) {
  if (!a) return t;
  const i = a.match(/^#([\da-f]{3}|[\da-f]{6})$/i);
  if (i) return "FF" + (i[1].length === 3 ? [...i[1]].map((e) => e + e).join("") : i[1]).toUpperCase();
  const c = a.match(/^rgba?\(([^)]+)\)$/i);
  if (!c) return t;
  const s = c[1].split(/[,\s/]+/).filter(Boolean), w = s[3] === void 0 ? 1 : Math.min(1, Math.max(0, parseFloat(s[3]) / (s[3].endsWith("%") ? 100 : 1))), b = s.slice(0, 3).map((e) => Math.max(0, Math.min(255, parseFloat(e) * (e.endsWith("%") ? 2.55 : 1))));
  return b.length !== 3 || b.some((e) => !Number.isFinite(e)) || !Number.isFinite(w) ? t : "FF" + b.map(
    (e) => Math.round(e * w + 255 * (1 - w)).toString(16).padStart(2, "0")
  ).join("").toUpperCase();
}
class le {
  convert(t, i = {}) {
    const c = t.headerRows?.length || 1;
    if (!t.columns.length || t.columns.length > 16384 || t.rows.length + c > 1048576)
      throw new RangeError("Invalid XLSX worksheet dimensions");
    const s = i.sheetName ?? "Grid";
    if (!s.trim() || s.length > 31 || /[\\/*?:[\]]/.test(s) || /^'|'$/.test(s))
      throw new Error("Invalid Excel sheet name");
    const w = ['<font><sz val="11"/><color rgb="FF222222"/><name val="Calibri"/></font>'], b = [
      '<fill><patternFill patternType="none"/></fill>',
      '<fill><patternFill patternType="gray125"/></fill>'
    ], e = ["<border><left/><right/><top/><bottom/><diagonal/></border>"], F = ['<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'], m = /* @__PURE__ */ new Map(), n = (r, o) => {
      const l = r.indexOf(o);
      return l >= 0 ? l : (r.push(o), r.length - 1);
    }, x = (r, o, l, d) => {
      const I = N(
        r ? d?.textColor ?? t.headerTextColors?.[o] : t.cellTextColors?.[l]?.[o],
        "FF222222"
      ), M = r ? d?.background ?? t.headerBackgrounds?.[o] ?? "#e9edf2" : t.cellBackgrounds?.[l]?.[o], E = r ? d?.gradient ?? t.headerGradients?.[o] : void 0, A = (r ? d?.borders ?? t.headerCellBorders?.[o] : t.cellBorders?.[l]?.[o]) ?? {
        right: { color: "#cdcdcd", width: 1 },
        bottom: { color: "#cdcdcd", width: 1 }
      }, L = r ? 0 : Math.max(0, Math.min(250, Math.floor(t.cellIndents?.[l]?.[o] ?? 0))), B = L ? "left" : r ? "center" : t.columns[o].align ?? "left", G = JSON.stringify([r, I, M, E, A, B, L]), _ = m.get(G);
      if (_ !== void 0) return _;
      const X = n(
        w,
        `<font><sz val="11"/><color rgb="${I}"/><name val="Calibri"/>${r ? "<b/>" : ""}</font>`
      ), V = E ? n(
        b,
        `<fill><gradientFill degree="90"><stop position="0"><color rgb="${N(
          E.startColor,
          "FFFFFFFF"
        )}"/></stop><stop position="1"><color rgb="${N(
          E.endColor,
          "FFF1F1F1"
        )}"/></stop></gradientFill></fill>`
      ) : M ? n(
        b,
        `<fill><patternFill patternType="solid"><fgColor rgb="${N(
          M,
          "FFFFFFFF"
        )}"/><bgColor indexed="64"/></patternFill></fill>`
      ) : 0, W = n(
        e,
        "<border>" + ["left", "right", "top", "bottom"].map((O) => {
          const P = A[O];
          if (!P || !Number.isFinite(P.width) || P.width <= 0) return `<${O}/>`;
          const Z = P.style === "dashed" || P.style === "dotted" || P.style === "double" ? P.style : P.width >= 3 ? "thick" : P.width >= 2 ? "medium" : "thin";
          return `<${O} style="${Z}"><color rgb="${N(P.color, "FFCDCDCD")}"/></${O}>`;
        }).join("") + "<diagonal/></border>"
      ), H = F.length;
      return F.push(
        `<xf numFmtId="0" fontId="${X}" fillId="${V}" borderId="${W}" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="${B}" vertical="center" wrapText="1"${L ? ` indent="${L}"` : ""}/></xf>`
      ), m.set(G, H), H;
    }, g = (r, o, l) => {
      const d = `${U(l)}${o + 1}`, I = `r="${d}" s="${x(
        o < c,
        l,
        o - c,
        u[o]?.[l]
      )}"`;
      if (typeof r == "number" && Number.isFinite(r)) return `<c ${I}><v>${r}</v></c>`;
      if (typeof r == "boolean") return `<c ${I} t="b"><v>${r ? 1 : 0}</v></c>`;
      const M = String(r ?? "");
      if (M.length > 32767) throw new RangeError(`Excel cell ${d} exceeds 32767 characters`);
      return `<c ${I} t="inlineStr"><is><t xml:space="preserve">${D(M)}</t></is></c>`;
    }, h = Array.from({ length: c }, () => t.columns.map(() => "")), u = Array.from({ length: c }, () => []), $ = [];
    t.headerRows?.length ? t.headerRows.forEach(
      (r, o) => r.forEach((l) => {
        h[o][l.column] = l.label;
        for (let d = o; d < o + l.rowSpan; d++)
          for (let I = l.column; I < l.column + l.colSpan; I++) u[d][I] = l;
        (l.rowSpan > 1 || l.colSpan > 1) && $.push(
          `${U(l.column)}${o + 1}:${U(l.column + l.colSpan - 1)}${o + l.rowSpan}`
        );
      })
    ) : h[0] = t.columns.map((r) => r.label ?? "");
    const y = Math.max(12, t.rowHeight ?? 26) * 0.75, R = [...h, ...t.rows].map(
      (r, o) => `<row r="${o + 1}" ht="${y}" customHeight="1"${o >= c && t.outlineLevels ? ` outlineLevel="${t.outlineLevels[o - c]}"` : ""}>${t.columns.map((l, d) => g(r[d] ?? "", o, d)).join("")}</row>`
    ).join(""), k = `${U(t.columns.length - 1)}${t.rows.length + c}`, p = i.mergeCells === !1 ? [] : [
      ...$,
      ...t.merges.map(
        (r) => r.replace(/([A-Z]+)(\d+)/g, (o, l, d) => `${l}${Number(d) + c - 1}`)
      )
    ], f = te(t, N, D, c), v = t.outlineLevels?.reduce((r, o) => Math.max(r, o), 0) ?? 0, C = `<worksheet xmlns="${j}" xmlns:r="${T}">${t.outlineLevels ? '<sheetPr><outlinePr summaryBelow="0"/></sheetPr>' : ""}<dimension ref="A1:${k}"/><sheetViews><sheetView workbookViewId="0">${i.freezeHeader === !1 ? "" : `<pane ySplit="${c}" topLeftCell="A${c + 1}" activePane="bottomLeft" state="frozen"/>`}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="${y}"${v ? ` outlineLevelRow="${v}"` : ""}/><cols>${t.columns.map(
      (r, o) => `<col min="${o + 1}" max="${o + 1}" width="${Math.min(
        255,
        Math.max(1, ((r.width ?? 100) - 5) / 7)
      ).toFixed(2)}" customWidth="1"/>`
    ).join("")}</cols><sheetData>${R}</sheetData>${i.autoFilter ? `<autoFilter ref="A${c}:${k}"/>` : ""}${p.length ? `<mergeCells count="${p.length}">${p.map((r) => `<mergeCell ref="${D(r)}"/>`).join("")}</mergeCells>` : ""}${f ? '<drawing r:id="rId1"/>' : ""}</worksheet>`, S = {
      "[Content_Types].xml": '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>',
      "_rels/.rels": `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${T}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
      "xl/workbook.xml": `<workbook xmlns="${j}" xmlns:r="${T}"><sheets><sheet name="${D(
        s
      )}" sheetId="1" r:id="rId1"/></sheets></workbook>`,
      "xl/_rels/workbook.xml.rels": `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${T}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${T}/styles" Target="styles.xml"/></Relationships>`,
      "xl/styles.xml": `<styleSheet xmlns="${j}"><fonts count="${w.length}">${w.join(
        ""
      )}</fonts><fills count="${b.length}">${b.join("")}</fills><borders count="${e.length}">${e.join(
        ""
      )}</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${F.length}">${F.join(
        ""
      )}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
      "xl/worksheets/sheet1.xml": C
    };
    return f && (S["[Content_Types].xml"] = S["[Content_Types].xml"].replace(
      "</Types>",
      '<Override PartName="/xl/drawings/drawing1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/></Types>'
    ), S["xl/drawings/drawing1.xml"] = f, S["xl/worksheets/_rels/sheet1.xml.rels"] = `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${T}/drawing" Target="../drawings/drawing1.xml"/></Relationships>`), new Blob([ee(S)], { type: re });
  }
  download(t, i = "grid-export.xlsx") {
    K(t, i, "grid-export.xlsx", "xlsx");
  }
}
export {
  le as ExcelConverter,
  oe as createExcelData
};
//# sourceMappingURL=ExcelExport-CxXzu2t4.mjs.map
