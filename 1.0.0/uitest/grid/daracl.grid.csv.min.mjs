const b = {
  left: "dg-text-al",
  center: "dg-text-ac"
}, L = {
  pre: "pre",
  wrap: "pre-wrap",
  line: "pre-line",
  normal: "normal"
}, k = {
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
function E(e, t) {
  const l = /[0,.]+/.exec(t);
  if (!l) return t;
  const n = l[0], s = t.slice(0, t.indexOf(n)), r = t.slice(t.indexOf(n) + n.length), [a, c] = n.split("."), o = a.includes(",");
  let h = "";
  if (c) {
    const u = e.toFixed(c.length), [g, v] = u.split("."), w = v.replace(/0+$/, "");
    h = o ? x(g) : g, w.length > 0 && (h += `.${w}`);
  } else {
    const u = Math.round(e).toString();
    h = o ? x(u) : u;
  }
  return `${s}${h}${r}`;
}
function x(e) {
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function S(e, t) {
  return t.type === "number" && !isNaN(e) ? E(e, t.format ?? "0,0") : e;
}
function R(e) {
  return Array.isArray(e);
}
function f(e) {
  return typeof e == "function";
}
function p(e) {
  return typeof e == "string";
}
function y(e) {
  return e == null || p(e) && e.trim() === "";
}
function H(e) {
  return e == null;
}
function B(e, t) {
  return (e || "").split(t);
}
function d(e, ...t) {
  return e.reduce((i, l, n) => {
    const s = t[n];
    return i + l + (s == null ? "" : String(s));
  }, "");
}
d`<svg viewBox="0 0 24 24"><path d="M10 2a8 8 0 105.293 14l4.853 4.853 1.414-1.414-4.853-4.853A8 8 0 0010 2zm0 2a6 6 0 110 12 6 6 0 010-12z" /></svg>`, d`<svg viewBox="0 0 24 24"><path d="M17.65 6.35A7.95 7.95 0 0012 4V1L7 6l5 5V7a5 5 0 015 5c0 2.76-2.24 5-5 5a5 5 0 01-4.9-4H5.02a7 7 0 006.98 6c3.87 0 7-3.13 7-7 0-1.93-.78-3.68-2.35-4.65z" /></svg>`, d`<svg viewBox="0 0 24 24"><path d="M17 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V7l-4-4zm-5 16a3 3 0 110-6 3 3 0 010 6zM6 5h8v4H6V5z" /></svg>`, d`<svg viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" /></svg>`, d`<svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM8 9h8v10H8V9zm7.5-5l-1-1h-5l-1 1H5v2h14V4z" /></svg>`, d`<svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" /></svg>`, d`<svg viewBox="0 0 24 24"><path d="M16 1H4a2 2 0 00-2 2v14h2V3h12V1zm3 4H8a2 2 0 00-2 2v14a2 2 0 002 2h11a2 2 0 002-2V7a2 2 0 00-2-2zm0 16H8V7h11v14z" /></svg>`, d`<svg viewBox="0 0 24 24"><path d="M13 5.83V2L8 7l5 5V8.17c3.39.49 6 3.42 6 6.83 0 .34-.03.67-.08 1h2.02c.04-.33.06-.66.06-1 0-4.52-3.51-8.25-8-8.17zM5.08 10H3.06c-.04.33-.06.66-.06 1 0 4.52 3.51 8.25 8 8.17V22l5-5-5-5v3.83c-3.39-.49-6-3.42-6-6.83 0-.34.03-.67.08-1z" /></svg>`, d`<svg viewBox="0 0 24 24"><path class="dg-icon-fill" d="M9.64 7.64C9.87 7.14 10 6.59 10 6C10 3.79 8.21 2 6 2C3.79 2 2 3.79 2 6C2 8.21 3.79 10 6 10C6.59 10 7.14 9.87 7.64 9.64L10 12L7.64 14.36C7.14 14.13 6.59 14 6 14C3.79 14 2 15.79 2 18C2 20.21 3.79 22 6 22C8.21 22 10 20.21 10 18C10 17.41 9.87 16.86 9.64 16.36L12 14L19 21H22V20L9.64 7.64ZM6 8C4.9 8 4 7.1 4 6C4 4.9 4.9 4 6 4C7.1 4 8 4.9 8 6C8 7.1 7.1 8 6 8ZM6 20C4.9 20 4 19.1 4 18C4 16.9 4.9 16 6 16C7.1 16 8 16.9 8 18C8 19.1 7.1 20 6 20Z" /><!-- Top blade tip --><path class="dg-icon-fill" d="M19 3L13 9L15 11L22 4V3H19Z" /></svg>`, d`<svg viewBox="0 0 24 24"><!-- Excel file --><path class="dg-icon-fill" d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2Z" /><!-- File corner --><path class="dg-icon-fill icon-corner" d="M14 2V8H20" /><!-- Upload arrow --><path class="dg-icon-fill-stroke" d="M12 17V11" stroke-width="2" stroke-linecap="round" /><path class="dg-icon-fill-stroke" d="M9.5 13.5L12 11L14.5 13.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>`, d`<svg viewBox="0 0 24 24"><!-- Excel file --><path class="dg-icon-fill" d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2Z" ></path><!-- File corner --><path class="dg-icon-fill icon-corner" d="M14 2V8H20" /><!-- Download arrow --><path class="dg-icon-fill-stroke" d="M12 10V16" stroke-width="2" stroke-linecap="round"></path><path class="dg-icon-fill-stroke" d="M9.5 13.5L12 16L14.5 13.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ></path></svg>`, d`<svg viewBox="0 0 16 16"><!-- Left --><rect class="dg-icon-stroke" x="1.5" y="6.5" width="3" height="3" /><!-- Right Top --><rect class="dg-icon-stroke" x="11.5" y="2" width="3" height="3" /><!-- Right Bottom --><rect class="dg-icon-stroke" x="11.5" y="11" width="3" height="3" /><!-- Connection --><path class="dg-icon-stroke" d="M4.5 8H8M8 8V3.5M8 8V12.5M8 3.5H11.5M8 12.5H11.5" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /><!-- Arrow --><path class="dg-icon-stroke" d="M7.5 8H10" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /><path class="dg-icon-stroke" d="M9 6.8L10.5 8L9 9.2" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /></svg>`, d`<svg viewBox="0 0 24 24"><!-- Eye --><path class="dg-icon-fill" d="M12 4C6.5 4 2 7.6 1 12c1 4.4 5.5 8 11 8s10-3.6 11-8c-1-4.4-5.5-8-11-8z" /><!-- Iris --><circle class="dg-icon-fill-stroke" cx="12" cy="12" r="4" /><!-- Pupil --><circle class="dg-icon-fill-stroke" cx="12" cy="12" r="1.5" /></svg>`, d`<svg viewBox="0 0 24 24"><!-- User --><circle class="dg-icon-fill" cx="8" cy="9" r="3" /><path class="dg-icon-fill" d=" M3 19 c0-2.8 2.3-5 5-5 s5 2.2 5 5 Z " /><!-- Shield --><path class="dg-icon-fill" d=" M17 3 l4 1.5 V10 c0 3.4-2.1 6-5 7.5 c-2.9-1.5-5-4.1-5-7.5 V4.5 Z " /><!-- Check --><path class="dg-icon-stroke" d=" M15.6 9.5 l1.2 1.2 l2.4-2.4 " fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>`, d`<svg viewBox="0 0 24 24"><!-- Left brace --><path d=" M10 3 H8 C6.9 3 6 3.9 6 5 V8 C6 9.2 5.4 10 4 10 V14 C5.4 14 6 14.8 6 16 V19 C6 20.1 6.9 21 8 21 H10 V19 H8V16 C8 14.8 7.4 13.8 6.3 13.2 C7.4 12.6 8 11.6 8 10.4 V5H10 Z" /><rect x="10" y="10" width="4" height="1.8" rx=".9" /><rect x="10" y="13" width="4" height="1.8" rx=".9" /><!-- Right brace --><path d=" M14 3 H16 C17.1 3 18 3.9 18 5 V8 C18 9.2 18.6 10 20 10 V14 C18.6 14 18 14.8 18 16 V19 C18 20.1 17.1 21 16 21 H14 V19 H16V16 C16 14.8 16.6 13.8 17.7 13.2 C16.6 12.6 16 11.6 16 10.4 V5H14 Z" /></svg>`, d`<svg viewBox="0 0 24 24"><path d=" M8.5 5.5 C8.5 4.9 9.2 4.5 9.8 4.9 L18 10.3 C18.7 10.8 18.7 13.2 18 13.7 L9.8 19.1 C9.2 19.5 8.5 19.1 8.5 18.5 Z " /></svg>`, d`<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2.5" /></svg>`, d`<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>`, d`<svg viewBox="0 0 24 24"><path d=" M12 4 c-4.42 0-8 3.58-8 8 s3.58 8 8 8 c3.73 0 6.86-2.55 7.74-6H17.6 c-.77 2.3-2.94 4-5.6 4 a6 6 0 1 1 4.24-10.24 L13 11h7V4l-2.34 2.34 A7.95 7.95 0 0 0 12 4Z" /></svg>`, d`<svg viewBox="0 0 24 24"><path d=" M13 3v8h-2V3h2Zm5.7 2.3 1.4 1.4A8.97 8.97 0 0 1 21 12 a9 9 0 1 1-18 0 c0-2.5 1-4.8 2.9-6.4 l1.4 1.4 A7 7 0 1 0 17.3 7 l1.4-1.7Z" /></svg>`, d`<svg class="dg-header-help" viewBox="0 0 100 100"><g><polygon class="dg-header-help-btn" points="0 0,0 100,100 0"></polygon></g></svg>`, d`<svg viewBox="0 0 1024 1024" style="fill: currentColor;"><path d="M951.1626 819.412438 72.8374 819.412438 511.999488 204.586538Z"></path></svg>`, d`<svg viewBox="0 0 1024 1024" style="fill: currentColor;"><path d="M511.999488 819.413462 72.8374 204.586538 951.1626 204.586538Z"></path></svg>`, d`<svg viewBox="0 0 1024 1024" style="fill: currentColor;"><path d="M819.41295 72.835865 819.41295 951.161065 204.586027 512Z"></path></svg>`, d`<svg viewBox="0 0 1024 1024" style="fill: currentColor;"><path d="M204.58705 951.162088 204.58705 72.836889 819.41295 511.998977Z"></path></svg>`, d`<svg width="12" height="12" viewBox="0 0 12 12"><path class="dg-asc" d="M10 5H2a.5.5 0 01-.46-.31.47.47 0 01.11-.54L5.29.5A1 1 0 016.7.5l3.65 3.65a.49.49 0 01.11.54A.51.51 0 0110 5z" /><path class="dg-desc" d="M2 7a.5.5 0 00-.46.31.47.47 0 00.11.54L5.3 11.5a1 1 0 001.41 0l3.65-3.65a.49.49 0 00.11-.54A.53.53 0 0010 7z" /></svg>`;
const I = "$all$", C = (e) => Number.parseInt(e, 10), z = (e) => H(e), A = (e) => e ? e.match(/\S+/g) ?? [] : [], F = (e, t) => {
  if (!e)
    return [];
  let i;
  return f(e) ? i = e(t) : i = `${e}`, A(i);
}, $ = (e) => {
  if (!e.whiteSpace)
    return {
      style: "",
      className: ""
    };
  const t = L[e.whiteSpace];
  return t ? {
    style: `white-space: ${t}`,
    className: "dg-white-space"
  } : {
    style: "",
    className: ""
  };
}, T = (e) => {
  const t = e.variant;
  if (!t) return "";
  const i = e.type;
  return k[i]?.[t] ?? "";
};
class N {
  constructor(t, i) {
    this.field = t, this.fieldName = t.name, this.gridMain = i, this.language = this.gridMain.i18n(), this.enabledTooltip = i.options().enabledTooltip;
  }
  getClosestCellElement(t) {
    return t.closest(".dg-cell");
  }
  supportsInteraction() {
    return !1;
  }
  /**
   * 보기 전용 renderer 인지 여부.
   * true 이면 그리드가 편집 가능해도 이 필드는 편집하지 않는다.
   *
   * @returns {boolean}
   */
  isReadOnly() {
    return !1;
  }
  /**
   * 그리드를 파괴할 때 호출된다. 그리드 바깥(document 등)에 만든 요소가 있으면 여기서 제거한다.
   */
  destroy() {
  }
  bindEvents(t, i, l) {
    return !1;
  }
  /**
   *  값 정렬 스타일
   * @returns {string} align style
   */
  alignStyle() {
    return b.left;
  }
  /**
   *
   * @param cfg 설정
   * @param opts 옵션
   * @returns
   */
  getMinWidth(t, i) {
    return i.header.resize.minWidth;
  }
  /** 자동 너비 계산에 필요한 셀 전체 너비를 반환한다. */
  measureContentWidth(t, i, l, n) {
    const s = this.getValue(i);
    if (z(s)) return 16;
    const r = t.canvasContext;
    if (!r) return 16;
    const a = String(s);
    if (!n) return r.measureText(a).width + 16;
    if (!n.textStyleReady) {
      const o = t.currentFields.indexOf(this.field), h = this.gridMain.element().getElement().querySelector(`.dg-body .dg-cell[data-cell-position$=",${o}"] > .dg-cell-renderer`);
      if (h) {
        const u = getComputedStyle(h), g = [
          u.fontStyle === "normal" ? "" : u.fontStyle,
          u.fontVariant === "normal" ? "" : u.fontVariant,
          u.fontWeight === "normal" || u.fontWeight === "400" ? "" : u.fontWeight,
          u.fontSize,
          u.fontFamily
        ].filter(Boolean).join(" ");
        r.font !== g && (r.font = g);
      }
      n.textStyleReady = !0;
    }
    if (!n.textCacheEnabled) return r.measureText(a).width + 16;
    let c = n.textWidths.get(a);
    return c === void 0 ? (c = r.measureText(a).width + 16, n.textWidths.set(a, c), n.textWidths.size === 16 && n.textCacheHits === 0 && (n.textCacheEnabled = !1, n.textWidths.clear())) : n.textCacheHits++, c;
  }
  applyRendererRefState(t, i) {
    const l = i?.hide ?? !1, n = t.classList;
    if (n.contains("dg-hide") !== l && n.toggle("dg-hide", l), l) return !1;
    const s = i?.disabled ?? !1;
    n.contains("dg-disabled") !== s && n.toggle("dg-disabled", s);
  }
}
class M extends N {
  constructor(t, i) {
    super(t, i), this.isClick = !1, this.cfg = this.gridMain.config();
    const l = t.renderer.refValue;
    this.isRefFunction = f(l), this.isRefString = p(l), this.isVauleFunction = f(t.getValue), this.isRefString || this.isRefFunction ? this.refValue = l : this.refValue = l ?? {}, this.isClick = f(this.field.renderer.click);
  }
  /** 실제 그리드의 스타일 문맥에서 이벤트 없는 콘텐츠의 자연 너비를 측정한다. */
  measureDomContent(t, i, l, n) {
    const s = this.gridMain.element().getElement(), r = this.cfg.currentFields.indexOf(this.field), a = r < this.cfg.fixedLeftIndex ? "left" : this.cfg.fixedRightIndex > 0 && r >= this.cfg.fixedRightIndex ? "right" : "center", c = s.querySelector(`.dg-body > .dg-region[data-region="${a}"]`);
    if (!c) return super.measureContentWidth(this.cfg, t, i, n);
    const o = document.createElement("table");
    o.className = "dg-body-table", o.setAttribute("aria-hidden", "true"), o.style.cssText = "position:absolute;visibility:hidden;pointer-events:none;left:0;top:0;width:max-content!important;max-width:none;table-layout:auto;";
    const h = o.createTBody().insertRow();
    h.className = "dg-row", h.dataset.row = String(i);
    const u = h.insertCell();
    u.className = "dg-cell", u.classList.add(
      ...F(this.field.cellClassName, { rowIdx: i, col: r, field: this.field, item: t })
    ), u.style.cssText = "width:max-content;max-width:none;";
    const g = document.createElement("div"), v = $(this.field);
    g.className = [
      "dg-cell-renderer",
      "dg-ellipsis",
      `dg-${this.field.renderer.type}`,
      this.field.$alignStyle,
      v.className,
      T(this.field.renderer)
    ].filter(Boolean).join(" "), g.style.cssText = v.style || "", g.style.width = "max-content", g.style.maxWidth = "none", g.style.overflow = "visible", u.appendChild(g);
    try {
      return l(g), n ? (n.add(c, o, u), 0) : (c.appendChild(o), Math.ceil(u.getBoundingClientRect().width));
    } finally {
      n || o.remove();
    }
  }
  getRefValue(t, i) {
    return this.isRefFunction ? this.refValue.call(null, this.field, t, i) : this.isRefString ? { label: this.refValue } : this.refValue[t];
  }
  /**
   * 값 얻기
   * @param rowItem row item
   * @returns
   */
  getValue(t) {
    const i = t[this.fieldName];
    return this.isVauleFunction ? this.field.getValue?.({ field: this.field, item: t }) : this.field.displayFormat ? S(i, this.field.displayFormat) : y(i) && !y(this.field.defaultValue) ? this.field.defaultValue : i;
  }
  tooltip(t, i) {
    this.enabledTooltip && t.setAttribute("title", i);
  }
  /**
   * cell click event
   * @param e click event object
   * @param eventElement  event element
   * @param cellInfo  cell info
   */
  click(t, i, l) {
    this.isClick && this.field.renderer.click?.call(null, l);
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
const Z = (e, t) => {
  const i = j(t), l = e.scroll.startIdx + i.r, n = i.c, s = e.dataManager.getViewItems()[l];
  return {
    r: i.r,
    c: n,
    rowIndex: l,
    field: e.currentFields[i.c],
    item: e.dataManager.getRowItem(s.id),
    viewItem: s
  };
}, j = (e) => {
  const t = (W(e) ?? "").split(",");
  return {
    r: C(t[0]),
    c: C(t[1])
  };
}, W = (e) => e.dataset.cellPosition, D = (e) => e?.listItem?.valueField ?? "value", _ = (e) => e?.listItem?.labelField ?? "label";
function V(e, t, i) {
  const l = /* @__PURE__ */ new Map(), n = p(e[0]), s = [];
  for (const r of e) {
    let a, c;
    if (n) {
      a = r, c = r;
      const o = {};
      o[i] = r, o[t] = r, s.push(o);
    } else
      a = r?.[i] ?? "", c = r?.[t] ?? "", s.push(r);
    l.set(a, c);
  }
  return { list: s, map: l };
}
function O(e, t, i) {
  const l = p(e) ? B(e || "", t) : Array.isArray(e) ? e : [e], n = new Set(l.map(String));
  if (n.has(I))
    return [...i.values()];
  const s = [];
  for (const r of n) {
    const a = i.get(r);
    a !== void 0 && s.push(a);
  }
  return s;
}
class P extends M {
  constructor(t, i) {
    super(t, i), this.listItems = [];
    const l = this.field.editRenderer, n = _(l), s = D(l);
    if (l?.listItem) {
      this.valueDelimiter = l.listItem?.delimiter ?? ",";
      const r = l.listItem?.list;
      if (R(r)) {
        const a = V(r, n, s);
        this.listItems = a.list, this.valueLabelMap = a.map;
      } else f(r) && r({ init: !0 }, (a) => {
        const c = V(a, n, s);
        this.listItems = c.list, this.valueLabelMap = c.map;
      });
    } else
      this.valueDelimiter = ",", this.valueLabelMap = /* @__PURE__ */ new Map();
  }
  render(t, i) {
    const l = t.item, n = this.getValue(l), s = this.getRefValue(n, l);
    let r = i.firstElementChild;
    if (!r) {
      r = document.createElement("div"), r.className = "dg-cell-content";
      const o = document.createElement("div");
      o.className = `dg-cell-content-label ${this.field.$alignStyle}`;
      const h = document.createElement("div");
      h.className = "dg-cell-content-icon", r.appendChild(o), r.appendChild(h), i.appendChild(r), this.initEvent(r);
    }
    const a = r.querySelector(".dg-cell-content-label");
    if (this.applyRendererRefState(r, s) === !1)
      return;
    let c = "";
    if (s)
      c = s.label ?? (p(s) ? s : "");
    else {
      let o = n;
      if (this.valueLabelMap.size > 0) {
        let h = this.getLabel(n);
        h.length < 1 && this.field.defaultValue && (h = this.getLabel(this.field.defaultValue)), o = h.join(this.valueDelimiter);
      }
      c = o;
    }
    this.tooltip(a, c), a.textContent = c;
  }
  getLabel(t) {
    return O(t, this.valueDelimiter, this.valueLabelMap);
  }
  initEvent(t) {
    this.cfg.eventManager.on({ el: t, type: "click" }, (i) => {
      const l = i.target, n = this.getClosestCellElement(l), s = Z(this.cfg, n);
      this.click(i, n, s);
    });
  }
  /**
   * click
   * @param e event
   * @param cellElement cell element
   * @param cellInfo cell info
   * @returns
   */
  click(t, i, l) {
    this.field.$editRenderer.render(l, i);
  }
  supportsEdit() {
    return !0;
  }
  alignStyle() {
    return b.center;
  }
  getMinWidth(t, i) {
    return 70;
  }
}
function m(e) {
  return e == null ? "" : e instanceof Date ? e.toISOString() : typeof e == "object" ? JSON.stringify(e) : String(e);
}
function U(e, t) {
  return e.map((i) => {
    const l = i.$renderer;
    if (i.renderer?.type === "password") return "********";
    if (i.renderer?.type === "hidden") return "";
    const n = l.getValue(t);
    if (l instanceof M && ["dropdown", "link", "button"].includes(i.renderer?.type)) {
      const s = l.getRefValue(n, t);
      if (typeof s == "string") return s;
      if (s?.hide) return "";
      if (s?.label !== void 0) return m(s.label);
      if (l instanceof P) {
        let r = l.getLabel(n);
        if (r.length === 0 && i.defaultValue && (r = l.getLabel(i.defaultValue)), r.length > 0) return r.join(i.editRenderer?.listItem?.delimiter ?? ",");
      }
    }
    return m(n);
  });
}
const q = 1e4;
function K(e, t, i, l) {
  const n = URL.createObjectURL(e), s = document.createElement("a"), r = t.trim() || i;
  s.href = n, s.download = r.toLowerCase().endsWith(`.${l}`) ? r : `${r}.${l}`, s.style.display = "none";
  try {
    document.body.appendChild(s), s.click();
  } finally {
    s.remove(), setTimeout(() => URL.revokeObjectURL(n), q);
  }
}
class Y {
  serialize(t, i, l = {}) {
    const n = l.delimiter ?? ",", s = l.quote ?? '"', r = l.lineEnding ?? `\r
`;
    if (!n || /[\r\n]/.test(n) || !s || Array.from(s).length !== 1 || /[\r\n]/.test(s) || n.includes(s))
      throw new RangeError("CSV delimiter 또는 quote 옵션이 올바르지 않습니다.");
    if (![`\r
`, `
`, "\r"].includes(r)) throw new RangeError("CSV lineEnding 옵션이 올바르지 않습니다.");
    const a = (c) => {
      let o = c == null ? l.nullValue ?? "" : m(c);
      return l.escapeFormula !== !1 && typeof c != "number" && (/^\s*[=+\-@]/.test(o) || /^[\t\r\n]/.test(o)) && (o = `'${o}`), o.includes(n) || o.includes(s) || /[\r\n]/.test(o) ? s + o.split(s).join(s + s) + s : o;
    };
    return [...l.includeHeader === !1 ? [] : [t], ...i].map((c) => c.map(a).join(n)).join(r);
  }
  convert(t, i, l = {}) {
    const n = l.encoding ?? "utf-8";
    if (n !== "utf-8" && n !== "utf-16le") throw new RangeError("지원하지 않는 CSV encoding입니다.");
    const s = (l.bom === !1 ? "" : "\uFEFF") + this.serialize(t, i, l);
    if (n === "utf-16le") {
      const r = new Uint8Array(s.length * 2);
      for (let a = 0; a < s.length; a++)
        r[a * 2] = s.charCodeAt(a) & 255, r[a * 2 + 1] = s.charCodeAt(a) >>> 8;
      return new Blob([r], { type: `text/csv;charset=${n}` });
    }
    return new Blob([s], { type: `text/csv;charset=${n}` });
  }
  download(t, i = "export.csv") {
    K(t, i, "export.csv", "csv");
  }
}
function G(e, t = {}) {
  const i = e.viewItems.filter((n) => !n.groupRowType), l = t.useFormatter !== !1;
  return {
    headers: e.fields.map((n) => n.label ?? n.name),
    rows: i.map((n) => {
      const s = e.getRowItem(n.id), r = l ? U(e.fields, s) : void 0;
      return e.fields.map((a, c) => {
        const o = s[a.name];
        if (o == null && (!r || !a.getValue && a.defaultValue == null))
          return t.nullValue ?? "";
        if (!r) return o;
        const h = r[c];
        return typeof o == "number" && h === String(o) ? o : h;
      });
    })
  };
}
export {
  Y as CsvConverter,
  G as createCsvData
};
