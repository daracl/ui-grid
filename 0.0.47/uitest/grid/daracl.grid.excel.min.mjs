function ie(t, e, n, o) {
  const s = URL.createObjectURL(t), l = document.createElement("a"), i = e.trim() || n;
  l.href = s, l.download = i.toLowerCase().endsWith(`.${o}`) ? i : `${i}.${o}`, l.style.display = "none";
  try {
    document.body.appendChild(l), l.click();
  } finally {
    l.remove(), setTimeout(() => URL.revokeObjectURL(s), 1e4);
  }
}
function ae(t, e) {
  const o = /[0,.]+/.exec(e);
  if (!o) return e;
  const s = o[0], l = e.slice(0, e.indexOf(s)), i = e.slice(e.indexOf(s) + s.length), [r, d] = s.split("."), c = r.includes(",");
  let a = "";
  if (d) {
    const p = t.toFixed(d.length), [g, x] = p.split("."), v = x.replace(/0+$/, "");
    a = c ? K(g) : g, v.length > 0 && (a += "." + v);
  } else {
    const p = Math.round(t).toString();
    a = c ? K(p) : p;
  }
  return `${l}${a}${i}`;
}
function K(t) {
  return t.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function ee(t, e) {
  return e.type == "number" && !isNaN(t) ? ae(t, e.format ?? "0,0") : t;
}
const ce = "$all$";
function de(t) {
  return t.field ?? t.name ?? "";
}
function he(t, e, n) {
  const o = e?.displayFormat ?? n.displayFormat;
  return String(o ? ee(t, o) : t);
}
function U(t) {
  return t == null ? "" : t instanceof Date ? t.toISOString() : typeof t == "object" ? JSON.stringify(t) : String(t);
}
const z = {
  left: "dg-text-al",
  center: "dg-text-ac",
  right: "dg-text-ar"
}, pe = {
  pre: "pre",
  wrap: "pre-wrap",
  line: "pre-line",
  normal: "normal"
}, fe = {
  /** Progress Bar Renderer */
  bar: {},
  /** Button Renderer */
  button: {
    primary: "dg-primary",
    secondary: "dg-secondary",
    info: "dg-info",
    success: "dg-success",
    warning: "dg-warning",
    danger: "dg-danger"
  },
  /** Checkbox Renderer */
  checkbox: {},
  /** Choice Renderer */
  choice: {},
  /** Custom Renderer */
  custom: {},
  /** Date Renderer */
  date: {},
  /** Dropdown Renderer */
  dropdown: {},
  /** Hidden Renderer */
  hidden: {},
  /** HTML Renderer */
  html: {},
  /** Image Renderer */
  image: {},
  /** Link Renderer */
  link: {},
  /** Number Renderer */
  number: {},
  /** Password Renderer */
  password: {},
  /** Range Renderer */
  range: {},
  /** Search Renderer */
  search: {},
  /** Sparkline Renderer */
  sparkline: {},
  /** Sparkline Bar Renderer */
  sparklineBar: {},
  /** Switch Renderer */
  switch: {
    box: "dg-box",
    round: "dg-round"
  },
  /** Text Renderer */
  text: {},
  /** TextArea Renderer */
  textarea: {},
  /** Tree Renderer */
  tree: {}
};
function ge(t) {
  return Array.isArray(t);
}
function N(t) {
  return typeof t == "function";
}
function P(t) {
  return typeof t == "string";
}
function q(t) {
  return t == null || P(t) && t.trim() === "";
}
function ue(t) {
  return t == null;
}
function me(t, e) {
  return (t || "").split(e);
}
const Y = (t) => Number.parseInt(t, 10), xe = (t) => ue(t), ve = (t, e) => {
  const n = ye(e), o = t.scroll.startIdx + n.r, s = n.c, l = t.dataManager.getViewItems()[o];
  return {
    r: n.r,
    c: s,
    rowIndex: o,
    field: t.currentFields[n.c],
    item: t.dataManager.getRowItem(l.id),
    viewItem: l
  };
}, ye = (t) => {
  const e = (we(t) ?? "").split(",");
  return {
    r: Y(e[0]),
    c: Y(e[1])
  };
}, we = (t) => t.dataset.cellPosition, be = (t) => t?.listItem?.valueField ?? "value", Ce = (t) => t?.listItem?.labelField ?? "label";
function w(t, ...e) {
  return t.reduce((n, o, s) => {
    const l = e[s];
    return n + o + (l == null ? "" : String(l));
  }, "");
}
w`<svg viewBox="0 0 24 24"><path d="M10 2a8 8 0 105.293 14l4.853 4.853 1.414-1.414-4.853-4.853A8 8 0 0010 2zm0 2a6 6 0 110 12 6 6 0 010-12z" /></svg>`, w`<svg viewBox="0 0 24 24"><path d="M17.65 6.35A7.95 7.95 0 0012 4V1L7 6l5 5V7a5 5 0 015 5c0 2.76-2.24 5-5 5a5 5 0 01-4.9-4H5.02a7 7 0 006.98 6c3.87 0 7-3.13 7-7 0-1.93-.78-3.68-2.35-4.65z" /></svg>`, w`<svg viewBox="0 0 24 24"><path d="M17 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V7l-4-4zm-5 16a3 3 0 110-6 3 3 0 010 6zM6 5h8v4H6V5z" /></svg>`, w`<svg viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" /></svg>`, w`<svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM8 9h8v10H8V9zm7.5-5l-1-1h-5l-1 1H5v2h14V4z" /></svg>`, w`<svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" /></svg>`, w`<svg viewBox="0 0 24 24"><path d="M16 1H4a2 2 0 00-2 2v14h2V3h12V1zm3 4H8a2 2 0 00-2 2v14a2 2 0 002 2h11a2 2 0 002-2V7a2 2 0 00-2-2zm0 16H8V7h11v14z" /></svg>`, w`<svg viewBox="0 0 24 24"><path d="M13 5.83V2L8 7l5 5V8.17c3.39.49 6 3.42 6 6.83 0 .34-.03.67-.08 1h2.02c.04-.33.06-.66.06-1 0-4.52-3.51-8.25-8-8.17zM5.08 10H3.06c-.04.33-.06.66-.06 1 0 4.52 3.51 8.25 8 8.17V22l5-5-5-5v3.83c-3.39-.49-6-3.42-6-6.83 0-.34.03-.67.08-1z" /></svg>`, w`<svg viewBox="0 0 24 24"><path class="dg-icon-fill" d="M9.64 7.64C9.87 7.14 10 6.59 10 6C10 3.79 8.21 2 6 2C3.79 2 2 3.79 2 6C2 8.21 3.79 10 6 10C6.59 10 7.14 9.87 7.64 9.64L10 12L7.64 14.36C7.14 14.13 6.59 14 6 14C3.79 14 2 15.79 2 18C2 20.21 3.79 22 6 22C8.21 22 10 20.21 10 18C10 17.41 9.87 16.86 9.64 16.36L12 14L19 21H22V20L9.64 7.64ZM6 8C4.9 8 4 7.1 4 6C4 4.9 4.9 4 6 4C7.1 4 8 4.9 8 6C8 7.1 7.1 8 6 8ZM6 20C4.9 20 4 19.1 4 18C4 16.9 4.9 16 6 16C7.1 16 8 16.9 8 18C8 19.1 7.1 20 6 20Z" /><!-- Top blade tip --><path class="dg-icon-fill" d="M19 3L13 9L15 11L22 4V3H19Z" /></svg>`, w`<svg viewBox="0 0 24 24"><!-- Excel file --><path class="dg-icon-fill" d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2Z" /><!-- File corner --><path class="dg-icon-fill icon-corner" d="M14 2V8H20" /><!-- Upload arrow --><path class="dg-icon-fill-stroke" d="M12 17V11" stroke-width="2" stroke-linecap="round" /><path class="dg-icon-fill-stroke" d="M9.5 13.5L12 11L14.5 13.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>`, w`<svg viewBox="0 0 24 24"><!-- Excel file --><path class="dg-icon-fill" d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2Z" ></path><!-- File corner --><path class="dg-icon-fill icon-corner" d="M14 2V8H20" /><!-- Download arrow --><path class="dg-icon-fill-stroke" d="M12 10V16" stroke-width="2" stroke-linecap="round"></path><path class="dg-icon-fill-stroke" d="M9.5 13.5L12 16L14.5 13.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ></path></svg>`, w`<svg viewBox="0 0 16 16"><!-- Left --><rect class="dg-icon-stroke" x="1.5" y="6.5" width="3" height="3" /><!-- Right Top --><rect class="dg-icon-stroke" x="11.5" y="2" width="3" height="3" /><!-- Right Bottom --><rect class="dg-icon-stroke" x="11.5" y="11" width="3" height="3" /><!-- Connection --><path class="dg-icon-stroke" d="M4.5 8H8M8 8V3.5M8 8V12.5M8 3.5H11.5M8 12.5H11.5" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /><!-- Arrow --><path class="dg-icon-stroke" d="M7.5 8H10" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /><path class="dg-icon-stroke" d="M9 6.8L10.5 8L9 9.2" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /></svg>`, w`<svg viewBox="0 0 24 24"><!-- Eye --><path class="dg-icon-fill" d="M12 4C6.5 4 2 7.6 1 12c1 4.4 5.5 8 11 8s10-3.6 11-8c-1-4.4-5.5-8-11-8z" /><!-- Iris --><circle class="dg-icon-fill-stroke" cx="12" cy="12" r="4" /><!-- Pupil --><circle class="dg-icon-fill-stroke" cx="12" cy="12" r="1.5" /></svg>`, w`<svg viewBox="0 0 24 24"><!-- User --><circle class="dg-icon-fill" cx="8" cy="9" r="3" /><path class="dg-icon-fill" d=" M3 19 c0-2.8 2.3-5 5-5 s5 2.2 5 5 Z " /><!-- Shield --><path class="dg-icon-fill" d=" M17 3 l4 1.5 V10 c0 3.4-2.1 6-5 7.5 c-2.9-1.5-5-4.1-5-7.5 V4.5 Z " /><!-- Check --><path class="dg-icon-stroke" d=" M15.6 9.5 l1.2 1.2 l2.4-2.4 " fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>`, w`<svg viewBox="0 0 24 24"><!-- Left brace --><path d=" M10 3 H8 C6.9 3 6 3.9 6 5 V8 C6 9.2 5.4 10 4 10 V14 C5.4 14 6 14.8 6 16 V19 C6 20.1 6.9 21 8 21 H10 V19 H8V16 C8 14.8 7.4 13.8 6.3 13.2 C7.4 12.6 8 11.6 8 10.4 V5H10 Z" /><rect x="10" y="10" width="4" height="1.8" rx=".9" /><rect x="10" y="13" width="4" height="1.8" rx=".9" /><!-- Right brace --><path d=" M14 3 H16 C17.1 3 18 3.9 18 5 V8 C18 9.2 18.6 10 20 10 V14 C18.6 14 18 14.8 18 16 V19 C18 20.1 17.1 21 16 21 H14 V19 H16V16 C16 14.8 16.6 13.8 17.7 13.2 C16.6 12.6 16 11.6 16 10.4 V5H14 Z" /></svg>`, w`<svg viewBox="0 0 24 24"><path d=" M8.5 5.5 C8.5 4.9 9.2 4.5 9.8 4.9 L18 10.3 C18.7 10.8 18.7 13.2 18 13.7 L9.8 19.1 C9.2 19.5 8.5 19.1 8.5 18.5 Z " /></svg>`, w`<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2.5" /></svg>`, w`<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>`, w`<svg viewBox="0 0 24 24"><path d=" M12 4 c-4.42 0-8 3.58-8 8 s3.58 8 8 8 c3.73 0 6.86-2.55 7.74-6H17.6 c-.77 2.3-2.94 4-5.6 4 a6 6 0 1 1 4.24-10.24 L13 11h7V4l-2.34 2.34 A7.95 7.95 0 0 0 12 4Z" /></svg>`, w`<svg viewBox="0 0 24 24"><path d=" M13 3v8h-2V3h2Zm5.7 2.3 1.4 1.4A8.97 8.97 0 0 1 21 12 a9 9 0 1 1-18 0 c0-2.5 1-4.8 2.9-6.4 l1.4 1.4 A7 7 0 1 0 17.3 7 l1.4-1.7Z" /></svg>`, w`<svg class="dg-header-help" viewBox="0 0 100 100"><g><polygon class="dg-header-help-btn" points="0 0,0 100,100 0"></polygon></g></svg>`, w`<svg viewBox="0 0 1024 1024" style="fill: currentColor;"><path d="M951.1626 819.412438 72.8374 819.412438 511.999488 204.586538Z"></path></svg>`, w`<svg viewBox="0 0 1024 1024" style="fill: currentColor;"><path d="M511.999488 819.413462 72.8374 204.586538 951.1626 204.586538Z"></path></svg>`, w`<svg viewBox="0 0 1024 1024" style="fill: currentColor;"><path d="M819.41295 72.835865 819.41295 951.161065 204.586027 512Z"></path></svg>`, w`<svg viewBox="0 0 1024 1024" style="fill: currentColor;"><path d="M204.58705 951.162088 204.58705 72.836889 819.41295 511.998977Z"></path></svg>`, w`<svg width="12" height="12" viewBox="0 0 12 12"><path class="dg-asc" d="M10 5H2a.5.5 0 01-.46-.31.47.47 0 01.11-.54L5.29.5A1 1 0 016.7.5l3.65 3.65a.49.49 0 01.11.54A.51.51 0 0110 5z" /><path class="dg-desc" d="M2 7a.5.5 0 00-.46.31.47.47 0 00.11.54L5.3 11.5a1 1 0 001.41 0l3.65-3.65a.49.49 0 00.11-.54A.53.53 0 0010 7z" /></svg>`;
const $e = (t) => t ? t.match(/\S+/g) ?? [] : [], Fe = (t, e) => {
  if (!t)
    return [];
  let n;
  return N(t) ? n = t(e) : n = t + "", $e(n);
}, Se = (t) => {
  if (!t.whiteSpace)
    return {
      style: "",
      className: ""
    };
  const e = pe[t.whiteSpace];
  return e ? {
    style: `white-space: ${e}`,
    className: "dg-white-space"
  } : {
    style: "",
    className: ""
  };
}, Me = (t) => {
  const e = t.variant;
  if (!e) return "";
  const n = t.type;
  return fe[n]?.[e] ?? "";
};
function J(t, e, n) {
  const o = /* @__PURE__ */ new Map(), s = P(t[0]), l = [];
  for (const i of t) {
    let r, d;
    if (s) {
      r = i, d = i;
      const c = {};
      c[n] = i, c[e] = i, l.push(c);
    } else
      r = i?.[n] ?? "", d = i?.[e] ?? "", l.push(i);
    o.set(r, d);
  }
  return { list: l, map: o };
}
function ke(t, e, n) {
  const o = P(t) ? me(t || "", e) : Array.isArray(t) ? t : [t], s = new Set(o.map(String));
  if (s.has(ce))
    return [...n.values()];
  const l = [];
  for (const i of s) {
    const r = n.get(i);
    r !== void 0 && l.push(r);
  }
  return l;
}
class Ve {
  constructor(e, n) {
    this.field = e, this.fieldName = e.name, this.gridMain = n, this.language = this.gridMain.i18n(), this.enabledTooltip = n.options().enabledTooltip;
  }
  getClosestCellElement(e) {
    return e.closest(".dg-cell");
  }
  supportsInteraction() {
    return !1;
  }
  /**
   * 그리드를 파괴할 때 호출된다. 그리드 바깥(document 등)에 만든 요소가 있으면 여기서 제거한다.
   */
  destroy() {
  }
  bindEvents(e, n, o) {
    return !1;
  }
  /**
   *  값 정렬 스타일
   * @returns {string} align style
   */
  alignStyle() {
    return z.left;
  }
  /**
   *
   * @param cfg 설정
   * @param opts 옵션
   * @returns
   */
  getMinWidth(e, n) {
    return n.header.resize.minWidth;
  }
  /** 자동 너비 계산에 필요한 셀 전체 너비를 반환한다. */
  measureContentWidth(e, n, o, s) {
    const l = this.getValue(n);
    if (xe(l)) return 16;
    const i = e.canvasContext;
    if (!i) return 16;
    const r = String(l);
    if (!s) return i.measureText(r).width + 16;
    if (!s.textStyleReady) {
      const c = e.currentFields.indexOf(this.field), a = this.gridMain.element().getElement().querySelector('.dg-body .dg-cell[data-cell-position$=",' + c + '"] > .dg-cell-renderer');
      if (a) {
        const p = getComputedStyle(a), g = [
          p.fontStyle === "normal" ? "" : p.fontStyle,
          p.fontVariant === "normal" ? "" : p.fontVariant,
          p.fontWeight === "normal" || p.fontWeight === "400" ? "" : p.fontWeight,
          p.fontSize,
          p.fontFamily
        ].filter(Boolean).join(" ");
        i.font !== g && (i.font = g);
      }
      s.textStyleReady = !0;
    }
    if (!s.textCacheEnabled) return i.measureText(r).width + 16;
    let d = s.textWidths.get(r);
    return d === void 0 ? (d = i.measureText(r).width + 16, s.textWidths.set(r, d), s.textWidths.size === 16 && s.textCacheHits === 0 && (s.textCacheEnabled = !1, s.textWidths.clear())) : s.textCacheHits++, d;
  }
  applyRendererRefState(e, n) {
    const o = n?.hide ?? !1, s = e.classList;
    if (s.contains("dg-hide") !== o && s.toggle("dg-hide", o), o) return !1;
    const l = n?.disabled ?? !1;
    s.contains("dg-disabled") !== l && s.toggle("dg-disabled", l);
  }
}
class te extends Ve {
  constructor(e, n) {
    super(e, n), this.isClick = !1, this.cfg = this.gridMain.config();
    const o = e.renderer.refValue;
    this.isRefFunction = N(o), this.isRefString = P(o), this.isVauleFunction = N(e.getValue), this.isRefString || this.isRefFunction ? this.refValue = o : this.refValue = o ?? {}, this.isClick = N(this.field.renderer.click);
  }
  /** 실제 그리드의 스타일 문맥에서 이벤트 없는 콘텐츠의 자연 너비를 측정한다. */
  measureDomContent(e, n, o, s) {
    const l = this.gridMain.element().getElement(), i = this.cfg.currentFields.indexOf(this.field), r = i < this.cfg.fixedLeftIndex ? "left" : this.cfg.fixedRightIndex > 0 && i >= this.cfg.fixedRightIndex ? "right" : "center", d = l.querySelector('.dg-body > .dg-region[data-region="' + r + '"]');
    if (!d) return super.measureContentWidth(this.cfg, e, n, s);
    const c = document.createElement("table");
    c.className = "dg-body-table", c.setAttribute("aria-hidden", "true"), c.style.cssText = "position:absolute;visibility:hidden;pointer-events:none;left:0;top:0;width:max-content!important;max-width:none;table-layout:auto;";
    const a = c.createTBody().insertRow();
    a.className = "dg-row", a.dataset.row = String(n);
    const p = a.insertCell();
    p.className = "dg-cell", p.classList.add(
      ...Fe(this.field.cellClassName, { rowIdx: n, col: i, field: this.field, item: e })
    ), p.style.cssText = "width:max-content;max-width:none;";
    const g = document.createElement("div"), x = Se(this.field);
    g.className = [
      "dg-cell-renderer",
      "dg-ellipsis",
      "dg-" + this.field.renderer.type,
      this.field.$alignStyle,
      x.className,
      Me(this.field.renderer)
    ].filter(Boolean).join(" "), g.style.cssText = x.style || "", g.style.width = "max-content", g.style.maxWidth = "none", g.style.overflow = "visible", p.appendChild(g);
    try {
      return o(g), s ? (s.add(d, c, p), 0) : (d.appendChild(c), Math.ceil(p.getBoundingClientRect().width));
    } finally {
      s || c.remove();
    }
  }
  getRefValue(e, n) {
    return this.isRefFunction ? this.refValue.call(null, this.field, e, n) : this.isRefString ? { label: this.refValue } : this.refValue[e];
  }
  /**
   * 값 얻기
   * @param rowItem row item
   * @returns
   */
  getValue(e) {
    const n = e[this.fieldName];
    return this.isVauleFunction ? this.field.getValue?.({ field: this.field, item: e }) : this.field.displayFormat ? ee(n, this.field.displayFormat) : q(n) && !q(this.field.defaultValue) ? this.field.defaultValue : n;
  }
  tooltip(e, n) {
    this.enabledTooltip && e.setAttribute("title", n);
  }
  /**
   * cell click event
   * @param e click event object
   * @param eventElement  event element
   * @param cellInfo  cell info
   */
  click(e, n, o) {
    this.isClick && this.field.renderer.click?.call(null, o);
  }
  /**
   * 랜더러가 editor 랜더러 인지 여부
   *
   * @returns {boolean}
   */
  supportsEdit() {
    return !1;
  }
  isClickEnabled() {
    return this.isClick;
  }
}
class Re extends te {
  constructor(e, n) {
    super(e, n), this.listItems = [];
    const o = this.field.editRenderer, s = Ce(o), l = be(o);
    if (o?.listItem) {
      this.valueDelimiter = o.listItem?.delimiter ?? ",";
      const i = o.listItem?.list;
      if (ge(i)) {
        const r = J(i, s, l);
        this.listItems = r.list, this.valueLabelMap = r.map;
      } else N(i) && i({ init: !0 }, (r) => {
        const d = J(r, s, l);
        this.listItems = d.list, this.valueLabelMap = d.map;
      });
    } else
      this.valueDelimiter = ",", this.valueLabelMap = /* @__PURE__ */ new Map();
  }
  render(e, n) {
    const o = e.item, s = this.getValue(o), l = this.getRefValue(s, o);
    let i = n.firstElementChild;
    if (!i) {
      i = document.createElement("div"), i.className = "dg-cell-content";
      const c = document.createElement("div");
      c.className = "dg-cell-content-label " + this.field.$alignStyle;
      const a = document.createElement("div");
      a.className = "dg-cell-content-icon", i.appendChild(c), i.appendChild(a), n.appendChild(i), this.initEvent(i);
    }
    const r = i.querySelector(".dg-cell-content-label");
    if (this.applyRendererRefState(i, l) === !1)
      return;
    let d = "";
    if (l)
      d = l.label ?? (P(l) ? l : "");
    else {
      let c = s;
      if (this.valueLabelMap.size > 0) {
        let a = this.getLabel(s);
        a.length < 1 && this.field.defaultValue && (a = this.getLabel(this.field.defaultValue)), c = a.join(this.valueDelimiter);
      }
      d = c;
    }
    this.tooltip(r, d), r.textContent = d;
  }
  getLabel(e) {
    return ke(e, this.valueDelimiter, this.valueLabelMap);
  }
  initEvent(e) {
    this.cfg.eventManager.on({ el: e, type: "click" }, (n) => {
      const o = n.target, s = this.getClosestCellElement(o), l = ve(this.cfg, s);
      this.click(n, s, l);
    });
  }
  /**
   * click
   * @param e event
   * @param cellElement cell element
   * @param cellInfo cell info
   * @returns
   */
  click(e, n, o) {
    this.field.$editRenderer.render(o, n);
  }
  supportsEdit() {
    return !0;
  }
  alignStyle() {
    return z.center;
  }
  getMinWidth(e, n) {
    return 70;
  }
}
function Le(t, e) {
  return t.map((n) => {
    const o = n.$renderer;
    if (n.renderer?.type === "password") return "********";
    if (n.renderer?.type === "hidden") return "";
    const s = o.getValue(e);
    if (o instanceof te && ["dropdown", "link", "button"].includes(n.renderer?.type)) {
      const l = o.getRefValue(s, e);
      if (typeof l == "string") return l;
      if (l?.hide) return "";
      if (l?.label !== void 0) return U(l.label);
      if (o instanceof Re) {
        let i = o.getLabel(s);
        if (i.length === 0 && n.defaultValue && (i = o.getLabel(n.defaultValue)), i.length > 0) return i.join(n.editRenderer?.listItem?.delimiter ?? ",");
      }
    }
    return U(s);
  });
}
class ne {
  constructor(e) {
    this.context = e;
  }
  render() {
    const { fields: e, viewItems: n } = this.context, o = {
      columns: [...this.context.lineNumberField ? [this.context.lineNumberField] : [], ...e].map((l) => ({
        name: l.name,
        label: l.label,
        width: l.$width,
        align: l.align ?? (l.$alignStyle === z.right ? "right" : l.$alignStyle === z.center ? "center" : "left")
      })),
      rows: n.map((l, i) => {
        const r = this.renderRow(l);
        return this.context.lineNumberField ? [String((this.context.lineNumberStart ?? 0) + i + 1), ...r] : r;
      })
    };
    this.context.tableBorders && (o.tableBorders = this.context.tableBorders);
    const s = this.context.getCellStyles;
    if (s) {
      const l = n.map((r, d) => s(r, d)), i = l.map((r) => r.backgrounds);
      i.some((r) => r.some((d) => d !== void 0)) && (o.cellBackgrounds = i), o.cellBorders = l.map((r) => r.borders), o.cellTextColors = l.map((r) => r.textColors ?? []);
    }
    if (this.context.getCellCharts) {
      const l = n.map((i, r) => this.context.getCellCharts?.(i, r) ?? []);
      o.cellCharts = l.map((i) => this.context.lineNumberField ? [void 0, ...i] : i);
    }
    if (this.context.getHeaderCellBorders && (o.headerCellBorders = this.context.getHeaderCellBorders()), this.context.getHeaderCellStyles) {
      const l = this.context.getHeaderCellStyles();
      o.headerBackgrounds = l.backgrounds, o.headerTextColors = l.textColors, o.headerGradients = l.gradients;
    }
    return o;
  }
  renderRow(e) {
    if (e.groupRowType)
      return this.context.fields.map(() => "");
    const n = this.context.getRowItem(e.id);
    return this.renderDataRow(n);
  }
  renderDataRow(e) {
    return Le(this.context.fields, e);
  }
}
class Ee extends ne {
  render() {
    return this.previousDataItem = void 0, super.render();
  }
  renderRow(e) {
    const { fields: n, getRowItem: o } = this.context;
    if (!e.groupRowType) {
      const r = o(e.id), d = this.renderDataRow(r), c = this.groupingFields();
      return c.forEach((a, p) => {
        const g = n.find((v) => v.name === a), x = this.previousDataItem !== void 0 && c.slice(0, p + 1).every((v) => Object.is(r[v], this.previousDataItem?.[v]));
        g && x && (d[n.indexOf(g)] = "");
      }), this.previousDataItem = r, d;
    }
    const s = super.renderRow(e), l = new Set(this.context.summaryFieldNames), i = n.find((r) => !l.has(r.name)) ?? n[0];
    if (e.groupRowType === "group") {
      const r = n.find((d) => d.name === e.groupField) ?? n[0];
      return r && (s[n.indexOf(r)] = `${e.groupField}: ${U(e.groupValue)}`), s;
    }
    if (e.groupRowType === "groupSummary") {
      const r = e.groupField ? n.find((d) => d.name === e.groupField) ?? i : i;
      r && (s[n.indexOf(r)] = e.groupField ? `${U(e.groupValue)} 합계` : "Subtotal");
    } else i && (s[n.indexOf(i)] = "Grand Total");
    for (const [r, d] of Object.entries(e.groupSums ?? {})) {
      const c = n.findIndex((a) => a.name === r);
      c >= 0 && (s[c] = he(d, this.context.summaryItems?.find((a) => de(a) === r), n[c]));
    }
    return s;
  }
  groupingFields() {
    return this.context.groupingFields;
  }
}
class Ie extends ne {
}
function Te(t, e) {
  const n = e && t ? t.indexOf(e) : -1;
  return n < 0 ? [] : t.slice(0, n + 1);
}
function Be(t, e, n, o) {
  const s = n.map((d) => o.indexOf(d)), l = s.some((d) => d < 0) ? 1 / 0 : Math.max(-1, ...s), i = (d) => {
    const c = t[d];
    if (c) {
      if (!c.groupRowType) {
        const a = e(c.id);
        return n.map((p) => a?.[p]);
      }
      if (!(c.groupRowType !== "groupSummary" || !c.groupValues || (c.groupDepth ?? -1) <= l))
        return s.map((a) => c.groupValues?.[a]);
    }
  };
  return { valuesAt: i, isSame: (d, c) => {
    if (!d)
      return !1;
    const a = i(c);
    return !!a && d.every((p, g) => Object.is(p, a[g]));
  } };
}
function Ne(t, e, n, o, s = t.length, l = []) {
  let i = o + 1;
  if (n.length === 0 || i >= s || t[o]?.groupRowType)
    return i;
  const r = Be(t, e, n, l), d = r.valuesAt(o);
  for (; i < s && r.isSame(d, i); )
    i++;
  return i;
}
function Pe(t, e, n, o = []) {
  const s = [];
  for (const l of n) {
    const i = Te(n, l);
    for (let r = 0; r < t.length; ) {
      const d = Ne(t, e, i, r, t.length, o);
      d - r > 1 && s.push({ field: l, start: r, end: d - 1 }), r = d;
    }
  }
  return s;
}
function B(t) {
  let e = "";
  for (let n = t + 1; n > 0; n = Math.floor((n - 1) / 26))
    e = String.fromCharCode(65 + (n - 1) % 26) + e;
  return e;
}
function Ue(t, e = []) {
  const o = (t.groupingFields.length ? new Ee(t) : new Ie(t)).render(), s = t.lineNumberField ? 1 : 0, l = t.fields.some((a) => a.renderer?.type === "tree"), i = t.viewItems.map((a) => Math.max(0, Math.floor(a.depth ?? 0))), r = l ? t.viewItems.map((a, p) => [
    ...s ? [0] : [],
    ...t.fields.map((g) => g.renderer?.type === "tree" ? Math.min(250, i[p]) : 0)
  ]) : void 0, d = o.rows.map((a, p) => {
    const g = [...a], x = t.viewItems[p];
    return s && (g[0] = (t.lineNumberStart ?? 0) + p + 1), t.fields.forEach((v, C) => {
      if (x.groupRowType) {
        const $ = x.groupSums?.[v.name];
        $ !== void 0 && t.summaryFieldNames.includes(v.name) && a[C + s] === String($) && (g[C + s] = $);
      } else if (!v.displayFormat && ["text", "number"].includes(v.renderer?.type ?? "text")) {
        const $ = v.$renderer.getValue(t.getRowItem(x.id));
        (typeof $ == "number" && Number.isFinite($) || typeof $ == "boolean") && a[C + s] === String($) && (g[C + s] = $);
      }
    }), g;
  }), c = [];
  return o.cellCharts?.forEach(
    (a, p) => a.forEach((g, x) => {
      g && (d[p][x] = "");
    })
  ), Pe(t.viewItems, t.getRowItem, e, t.groupingFields).forEach(
    ({ field: a, start: p, end: g }) => {
      const x = t.fields.findIndex((C) => C.name === a);
      if (x < 0) return;
      const v = B(x + s);
      c.push(`${v}${p + 2}:${v}${g + 2}`);
      for (let C = p + 1; C <= g; C++)
        d[C][x + s] = "", o.cellCharts?.[C] && (o.cellCharts[C][x + s] = void 0);
    }
  ), {
    ...o,
    rows: d,
    merges: c,
    cellIndents: r,
    outlineLevels: l ? i.map((a) => Math.min(7, a)) : void 0,
    rowHeight: t.rowHeight
  };
}
const Q = new TextEncoder(), He = Uint32Array.from({ length: 256 }, (t, e) => {
  let n = e;
  for (let o = 0; o < 8; o++) n = n >>> 1 ^ (n & 1 ? 3988292384 : 0);
  return n >>> 0;
});
function Ae(t) {
  const e = Object.entries(t).map(([c, a]) => ({
    name: Q.encode(c),
    data: Q.encode(a)
  })), n = e.reduce((c, a) => c + a.data.length + a.name.length * 2 + 76, 22);
  if (e.length > 65535 || n > 4294967295) throw new RangeError("XLSX exceeds ZIP32 limits");
  const o = new Uint8Array(n), s = new DataView(o.buffer), l = [], i = [];
  let r = 0;
  for (const c of e) {
    let a = 4294967295;
    for (const p of c.data) a = a >>> 8 ^ He[(a ^ p) & 255];
    a = (a ^ 4294967295) >>> 0, l.push(r), i.push(a), s.setUint32(r, 67324752, !0), s.setUint16(r + 4, 20, !0), s.setUint16(r + 6, 2048, !0), s.setUint16(r + 12, 33, !0), s.setUint32(r + 14, a, !0), s.setUint32(r + 18, c.data.length, !0), s.setUint32(r + 22, c.data.length, !0), s.setUint16(r + 26, c.name.length, !0), o.set(c.name, r + 30), o.set(c.data, r + 30 + c.name.length), r += 30 + c.name.length + c.data.length;
  }
  const d = r;
  return e.forEach((c, a) => {
    s.setUint32(r, 33639248, !0), s.setUint16(r + 4, 20, !0), s.setUint16(r + 6, 20, !0), s.setUint16(r + 8, 2048, !0), s.setUint16(r + 14, 33, !0), s.setUint32(r + 16, i[a], !0), s.setUint32(r + 20, c.data.length, !0), s.setUint32(r + 24, c.data.length, !0), s.setUint16(r + 28, c.name.length, !0), s.setUint32(r + 42, l[a], !0), o.set(c.name, r + 46), r += 46 + c.name.length;
  }), s.setUint32(r, 101010256, !0), s.setUint16(r + 8, e.length, !0), s.setUint16(r + 10, e.length, !0), s.setUint32(r + 12, r - d, !0), s.setUint32(r + 16, d, !0), o;
}
function De(t, e, n, o = 1) {
  const s = [];
  let l = 1;
  const i = (d, c = "FF222222") => e(d, c).slice(2), r = (d) => Math.round(d);
  return t.cellCharts?.forEach(
    (d, c) => d.forEach((a, p) => {
      if (!a || !t.columns[p]) return;
      const g = Math.max(12, t.columns[p].width ?? 100), x = Math.max(12, t.rowHeight ?? 26), v = g - 8, C = x - 8, $ = [], T = (m, b, F, S) => `<a:xfrm><a:off x="${r(m)}" y="${r(b)}"/><a:ext cx="${Math.max(1, r(F))}" cy="${Math.max(
        1,
        r(S)
      )}"/></a:xfrm>`, R = (m, b, F, S, M, h) => {
        $.push(
          `<xdr:sp><xdr:nvSpPr><xdr:cNvPr id="${l++}" name="${m} ${l}"/><xdr:cNvSpPr/></xdr:nvSpPr><xdr:spPr>${T(
            b,
            F,
            S,
            M
          )}<a:prstGeom prst="${m}"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val="${h}"/></a:solidFill><a:ln><a:noFill/></a:ln></xdr:spPr></xdr:sp>`
        );
      };
      if (a.type === "bar") {
        if (![a.value, a.minimum, a.maximum].every(Number.isFinite)) return;
        const m = Math.min(a.minimum, a.maximum), b = Math.max(a.minimum, a.maximum), F = b - m || 1, S = Math.max(m, Math.min(b, a.value)), M = m < 0 && b > 0 ? -m / F * v : m >= 0 ? 0 : v, h = m < 0 && b > 0 ? Math.abs(S) / F * v : m >= 0 ? (S - m) / F * v : Math.abs(S - b) / F * v;
        h > 0 && R("rect", 4 + M - (m < 0 && S < 0 || b <= 0 ? h : 0), 4, h, C, i(a.color));
        const f = i(t.cellTextColors?.[c]?.[p]);
        $.push(
          `<xdr:sp><xdr:nvSpPr><xdr:cNvPr id="${l++}" name="Bar label"/><xdr:cNvSpPr txBox="1"/></xdr:nvSpPr><xdr:spPr>${T(
            0,
            0,
            g,
            x
          )}<a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/><a:ln><a:noFill/></a:ln></xdr:spPr><xdr:txBody><a:bodyPr wrap="none" anchor="ctr" lIns="0" rIns="0" tIns="0" bIns="0"/><a:lstStyle/><a:p><a:pPr algn="ctr"/><a:r><a:rPr lang="ko-KR" sz="900"><a:solidFill><a:srgbClr val="${f}"/></a:solidFill><a:latin typeface="Calibri"/></a:rPr><a:t>${n(
            a.label
          )}</a:t></a:r><a:endParaRPr lang="ko-KR"/></a:p></xdr:txBody></xdr:sp>`
        );
      } else {
        const m = a.values;
        if (!m.length || !m.every(Number.isFinite)) return;
        let b = 1 / 0, F = -1 / 0;
        for (const h of m)
          b = Math.min(b, h), F = Math.max(F, h);
        const S = F - b || 1, M = (h, f) => h === F ? "28A745" : h === b ? "DC3545" : f === 0 || f === m.length - 1 ? "0000FF" : "FF9900";
        if (a.type === "sparklineBar") {
          const h = v / m.length;
          m.forEach((f, u) => {
            const y = (f - b) / S * C;
            y > 0 && R(
              "rect",
              4 + u * h + Math.min(1, h / 4),
              4 + C - y,
              Math.max(0.5, h - 2),
              y,
              M(f, u)
            );
          });
        } else {
          const h = m.map((u, y) => ({
            x: 4 + (m.length > 1 ? y / (m.length - 1) * v : v / 2),
            y: 4 + (1 - (u - b) / S) * C
          })), f = h.map(
            (u, y) => `<a:${y ? "lnTo" : "moveTo"}><a:pt x="${r(u.x)}" y="${r(u.y)}"/></a:${y ? "lnTo" : "moveTo"}>`
          ).join("");
          $.push(
            `<xdr:sp><xdr:nvSpPr><xdr:cNvPr id="${l++}" name="Sparkline"/><xdr:cNvSpPr/></xdr:nvSpPr><xdr:spPr>${T(
              0,
              0,
              g,
              x
            )}<a:custGeom><a:avLst/><a:gdLst/><a:ahLst/><a:cxnLst/><a:rect l="0" t="0" r="r" b="b"/><a:pathLst><a:path w="${r(
              g
            )}" h="${r(
              x
            )}" fill="none">${f}</a:path></a:pathLst></a:custGeom><a:noFill/><a:ln w="7144"><a:solidFill><a:srgbClr val="007ACC"/></a:solidFill></a:ln></xdr:spPr></xdr:sp>`
          ), h.forEach(
            (u, y) => R("ellipse", u.x - 1.875, u.y - 1.875, 3.75, 3.75, M(m[y], y))
          );
        }
      }
      $.length && s.push(
        `<xdr:twoCellAnchor editAs="oneCell"><xdr:from><xdr:col>${p}</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>${c + o}</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:from><xdr:to><xdr:col>${p + 1}</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>${c + o + 1}</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:to><xdr:grpSp><xdr:nvGrpSpPr><xdr:cNvPr id="${l++}" name="Cell chart ${c + o + 1}-${p + 1}"/><xdr:cNvGrpSpPr/></xdr:nvGrpSpPr><xdr:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${r(
          g * 9525
        )}" cy="${r(x * 9525)}"/><a:chOff x="0" y="0"/><a:chExt cx="${r(g)}" cy="${r(
          x
        )}"/></a:xfrm></xdr:grpSpPr>${$.join("")}</xdr:grpSp><xdr:clientData/></xdr:twoCellAnchor>`
      );
    })
  ), s.length ? `<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">${s.join(
    ""
  )}</xdr:wsDr>` : void 0;
}
const Oe = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", j = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", E = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", O = (t) => Array.from(t).filter((e) => {
  const n = e.codePointAt(0);
  return n === 9 || n === 10 || n === 13 || n >= 32 && n <= 55295 || n >= 57344 && n <= 65533 || n >= 65536;
}).join("").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
function I(t, e) {
  if (!t) return e;
  const n = t.match(/^#([\da-f]{3}|[\da-f]{6})$/i);
  if (n) return "FF" + (n[1].length === 3 ? [...n[1]].map((r) => r + r).join("") : n[1]).toUpperCase();
  const o = t.match(/^rgba?\(([^)]+)\)$/i);
  if (!o) return e;
  const s = o[1].split(/[,\s/]+/).filter(Boolean), l = s[3] === void 0 ? 1 : Math.min(1, Math.max(0, parseFloat(s[3]) / (s[3].endsWith("%") ? 100 : 1))), i = s.slice(0, 3).map((r) => Math.max(0, Math.min(255, parseFloat(r) * (r.endsWith("%") ? 2.55 : 1))));
  return i.length !== 3 || i.some((r) => !Number.isFinite(r)) || !Number.isFinite(l) ? e : "FF" + i.map(
    (r) => Math.round(r * l + 255 * (1 - l)).toString(16).padStart(2, "0")
  ).join("").toUpperCase();
}
class ze {
  convert(e, n = {}) {
    const o = e.headerRows?.length || 1;
    if (!e.columns.length || e.columns.length > 16384 || e.rows.length + o > 1048576)
      throw new RangeError("Invalid XLSX worksheet dimensions");
    const s = n.sheetName ?? "Grid";
    if (!s.trim() || s.length > 31 || /[\\/*?:[\]]/.test(s) || /^'|'$/.test(s))
      throw new Error("Invalid Excel sheet name");
    const l = ['<font><sz val="11"/><color rgb="FF222222"/><name val="Calibri"/></font>'], i = [
      '<fill><patternFill patternType="none"/></fill>',
      '<fill><patternFill patternType="gray125"/></fill>'
    ], r = ["<border><left/><right/><top/><bottom/><diagonal/></border>"], d = ['<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'], c = /* @__PURE__ */ new Map(), a = (h, f) => {
      const u = h.indexOf(f);
      return u >= 0 ? u : (h.push(f), h.length - 1);
    }, p = (h, f, u, y) => {
      const k = I(
        h ? y?.textColor ?? e.headerTextColors?.[f] : e.cellTextColors?.[u]?.[f],
        "FF222222"
      ), L = h ? y?.background ?? e.headerBackgrounds?.[f] ?? "#e9edf2" : e.cellBackgrounds?.[u]?.[f], H = h ? y?.gradient ?? e.headerGradients?.[f] : void 0, Z = (h ? y?.borders ?? e.headerCellBorders?.[f] : e.cellBorders?.[u]?.[f]) ?? {
        right: { color: "#cdcdcd", width: 1 },
        bottom: { color: "#cdcdcd", width: 1 }
      }, A = h ? 0 : Math.max(0, Math.min(250, Math.floor(e.cellIndents?.[u]?.[f] ?? 0))), _ = A ? "left" : h ? "center" : e.columns[f].align ?? "left", W = JSON.stringify([h, k, L, H, Z, _, A]), G = c.get(W);
      if (G !== void 0) return G;
      const re = a(
        l,
        `<font><sz val="11"/><color rgb="${k}"/><name val="Calibri"/>${h ? "<b/>" : ""}</font>`
      ), se = H ? a(
        i,
        `<fill><gradientFill degree="90"><stop position="0"><color rgb="${I(
          H.startColor,
          "FFFFFFFF"
        )}"/></stop><stop position="1"><color rgb="${I(
          H.endColor,
          "FFF1F1F1"
        )}"/></stop></gradientFill></fill>`
      ) : L ? a(
        i,
        `<fill><patternFill patternType="solid"><fgColor rgb="${I(
          L,
          "FFFFFFFF"
        )}"/><bgColor indexed="64"/></patternFill></fill>`
      ) : 0, oe = a(
        r,
        "<border>" + ["left", "right", "top", "bottom"].map((D) => {
          const V = Z[D];
          if (!V || !Number.isFinite(V.width) || V.width <= 0) return `<${D}/>`;
          const le = V.style === "dashed" || V.style === "dotted" || V.style === "double" ? V.style : V.width >= 3 ? "thick" : V.width >= 2 ? "medium" : "thin";
          return `<${D} style="${le}"><color rgb="${I(V.color, "FFCDCDCD")}"/></${D}>`;
        }).join("") + "<diagonal/></border>"
      ), X = d.length;
      return d.push(
        `<xf numFmtId="0" fontId="${re}" fillId="${se}" borderId="${oe}" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="${_}" vertical="center" wrapText="1"${A ? ` indent="${A}"` : ""}/></xf>`
      ), c.set(W, X), X;
    }, g = (h, f, u) => {
      const y = `${B(u)}${f + 1}`, k = `r="${y}" s="${p(
        f < o,
        u,
        f - o,
        v[f]?.[u]
      )}"`;
      if (typeof h == "number" && Number.isFinite(h)) return `<c ${k}><v>${h}</v></c>`;
      if (typeof h == "boolean") return `<c ${k} t="b"><v>${h ? 1 : 0}</v></c>`;
      const L = String(h ?? "");
      if (L.length > 32767) throw new RangeError(`Excel cell ${y} exceeds 32767 characters`);
      return `<c ${k} t="inlineStr"><is><t xml:space="preserve">${O(L)}</t></is></c>`;
    }, x = Array.from({ length: o }, () => e.columns.map(() => "")), v = Array.from({ length: o }, () => []), C = [];
    e.headerRows?.length ? e.headerRows.forEach(
      (h, f) => h.forEach((u) => {
        x[f][u.column] = u.label;
        for (let y = f; y < f + u.rowSpan; y++)
          for (let k = u.column; k < u.column + u.colSpan; k++) v[y][k] = u;
        (u.rowSpan > 1 || u.colSpan > 1) && C.push(
          `${B(u.column)}${f + 1}:${B(u.column + u.colSpan - 1)}${f + u.rowSpan}`
        );
      })
    ) : x[0] = e.columns.map((h) => h.label ?? "");
    const $ = Math.max(12, e.rowHeight ?? 26) * 0.75, T = [...x, ...e.rows].map(
      (h, f) => `<row r="${f + 1}" ht="${$}" customHeight="1"${f >= o && e.outlineLevels ? ` outlineLevel="${e.outlineLevels[f - o]}"` : ""}>${e.columns.map((u, y) => g(h[y] ?? "", f, y)).join("")}</row>`
    ).join(""), R = `${B(e.columns.length - 1)}${e.rows.length + o}`, m = n.mergeCells === !1 ? [] : [
      ...C,
      ...e.merges.map(
        (h) => h.replace(/([A-Z]+)(\d+)/g, (f, u, y) => `${u}${Number(y) + o - 1}`)
      )
    ], b = De(e, I, O, o), F = e.outlineLevels?.reduce((h, f) => Math.max(h, f), 0) ?? 0, S = `<worksheet xmlns="${j}" xmlns:r="${E}">${e.outlineLevels ? '<sheetPr><outlinePr summaryBelow="0"/></sheetPr>' : ""}<dimension ref="A1:${R}"/><sheetViews><sheetView workbookViewId="0">${n.freezeHeader === !1 ? "" : `<pane ySplit="${o}" topLeftCell="A${o + 1}" activePane="bottomLeft" state="frozen"/>`}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="${$}"${F ? ` outlineLevelRow="${F}"` : ""}/><cols>${e.columns.map(
      (h, f) => `<col min="${f + 1}" max="${f + 1}" width="${Math.min(
        255,
        Math.max(1, ((h.width ?? 100) - 5) / 7)
      ).toFixed(2)}" customWidth="1"/>`
    ).join("")}</cols><sheetData>${T}</sheetData>${n.autoFilter ? `<autoFilter ref="A${o}:${R}"/>` : ""}${m.length ? `<mergeCells count="${m.length}">${m.map((h) => `<mergeCell ref="${O(h)}"/>`).join("")}</mergeCells>` : ""}${b ? '<drawing r:id="rId1"/>' : ""}</worksheet>`, M = {
      "[Content_Types].xml": '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>',
      "_rels/.rels": `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${E}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
      "xl/workbook.xml": `<workbook xmlns="${j}" xmlns:r="${E}"><sheets><sheet name="${O(
        s
      )}" sheetId="1" r:id="rId1"/></sheets></workbook>`,
      "xl/_rels/workbook.xml.rels": `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${E}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${E}/styles" Target="styles.xml"/></Relationships>`,
      "xl/styles.xml": `<styleSheet xmlns="${j}"><fonts count="${l.length}">${l.join(
        ""
      )}</fonts><fills count="${i.length}">${i.join("")}</fills><borders count="${r.length}">${r.join(
        ""
      )}</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${d.length}">${d.join(
        ""
      )}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
      "xl/worksheets/sheet1.xml": S
    };
    return b && (M["[Content_Types].xml"] = M["[Content_Types].xml"].replace(
      "</Types>",
      '<Override PartName="/xl/drawings/drawing1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/></Types>'
    ), M["xl/drawings/drawing1.xml"] = b, M["xl/worksheets/_rels/sheet1.xml.rels"] = `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${E}/drawing" Target="../drawings/drawing1.xml"/></Relationships>`), new Blob([Ae(M)], { type: Oe });
  }
  download(e, n = "grid-export.xlsx") {
    ie(e, n, "grid-export.xlsx", "xlsx");
  }
}
export {
  ze as ExcelConverter,
  Ue as createExcelData
};
