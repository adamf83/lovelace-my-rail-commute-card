/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e=globalThis,t=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),a=new WeakMap;let r=class{constructor(e,t,a){if(this._$cssResult$=!0,a!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const i=this.t;if(t&&void 0===e){const t=void 0!==i&&1===i.length;t&&(e=a.get(i)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&a.set(i,e))}return e}toString(){return this.cssText}};const n=e=>new r("string"==typeof e?e:e+"",void 0,i),o=(e,...t)=>{const a=1===e.length?e[0]:t.reduce((t,i,a)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[a+1],e[0]);return new r(a,e,i)},s=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return n(t)})(e):e,{is:l,defineProperty:c,getOwnPropertyDescriptor:d,getOwnPropertyNames:p,getOwnPropertySymbols:h,getPrototypeOf:u}=Object,m=globalThis,g=m.trustedTypes,f=g?g.emptyScript:"",v=m.reactiveElementPolyfillSupport,y=(e,t)=>e,_={toAttribute(e,t){switch(t){case Boolean:e=e?f:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},b=(e,t)=>!l(e,t),x={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:b};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=x){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),a=this.getPropertyDescriptor(e,i,t);void 0!==a&&c(this.prototype,e,a)}}static getPropertyDescriptor(e,t,i){const{get:a,set:r}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:a,set(t){const n=a?.call(this);r?.call(this,t),this.requestUpdate(e,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??x}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const e=u(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const e=this.properties,t=[...p(e),...h(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(s(e))}else void 0!==e&&t.push(s(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,a)=>{if(t)i.adoptedStyleSheets=a.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const t of a){const a=document.createElement("style"),r=e.litNonce;void 0!==r&&a.setAttribute("nonce",r),a.textContent=t.cssText,i.appendChild(a)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),a=this.constructor._$Eu(e,i);if(void 0!==a&&!0===i.reflect){const r=(void 0!==i.converter?.toAttribute?i.converter:_).toAttribute(t,i.type);this._$Em=e,null==r?this.removeAttribute(a):this.setAttribute(a,r),this._$Em=null}}_$AK(e,t){const i=this.constructor,a=i._$Eh.get(e);if(void 0!==a&&this._$Em!==a){const e=i.getPropertyOptions(a),r="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:_;this._$Em=a;const n=r.fromAttribute(t,e.type);this[a]=n??this._$Ej?.get(a)??n,this._$Em=null}}requestUpdate(e,t,i,a=!1,r){if(void 0!==e){const n=this.constructor;if(!1===a&&(r=this[e]),i??=n.getPropertyOptions(e),!((i.hasChanged??b)(r,t)||i.useDefault&&i.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:a,wrapped:r},n){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,n??t??this[e]),!0!==r||void 0!==n)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===a&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,a=this[t];!0!==e||this._$AL.has(t)||void 0===a||this.C(t,void 0,i,a)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[y("elementProperties")]=new Map,w[y("finalized")]=new Map,v?.({ReactiveElement:w}),(m.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const $=globalThis,k=e=>e,C=$.trustedTypes,A=C?C.createPolicy("lit-html",{createHTML:e=>e}):void 0,T="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,E="?"+S,j=`<${E}>`,D=document,z=()=>D.createComment(""),N=e=>null===e||"object"!=typeof e&&"function"!=typeof e,I=Array.isArray,O="[ \t\n\f\r]",M=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,R=/-->/g,L=/>/g,B=RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),U=/'/g,H=/"/g,P=/^(?:script|style|textarea|title)$/i,q=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),Z=q(1),W=q(2),F=Symbol.for("lit-noChange"),Q=Symbol.for("lit-nothing"),K=new WeakMap,Y=D.createTreeWalker(D,129);function G(e,t){if(!I(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(t):t}const V=(e,t)=>{const i=e.length-1,a=[];let r,n=2===t?"<svg>":3===t?"<math>":"",o=M;for(let t=0;t<i;t++){const i=e[t];let s,l,c=-1,d=0;for(;d<i.length&&(o.lastIndex=d,l=o.exec(i),null!==l);)d=o.lastIndex,o===M?"!--"===l[1]?o=R:void 0!==l[1]?o=L:void 0!==l[2]?(P.test(l[2])&&(r=RegExp("</"+l[2],"g")),o=B):void 0!==l[3]&&(o=B):o===B?">"===l[0]?(o=r??M,c=-1):void 0===l[1]?c=-2:(c=o.lastIndex-l[2].length,s=l[1],o=void 0===l[3]?B:'"'===l[3]?H:U):o===H||o===U?o=B:o===R||o===L?o=M:(o=B,r=void 0);const p=o===B&&e[t+1].startsWith("/>")?" ":"";n+=o===M?i+j:c>=0?(a.push(s),i.slice(0,c)+T+i.slice(c)+S+p):i+S+(-2===c?t:p)}return[G(e,n+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),a]};class X{constructor({strings:e,_$litType$:t},i){let a;this.parts=[];let r=0,n=0;const o=e.length-1,s=this.parts,[l,c]=V(e,t);if(this.el=X.createElement(l,i),Y.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(a=Y.nextNode())&&s.length<o;){if(1===a.nodeType){if(a.hasAttributes())for(const e of a.getAttributeNames())if(e.endsWith(T)){const t=c[n++],i=a.getAttribute(e).split(S),o=/([.?@])?(.*)/.exec(t);s.push({type:1,index:r,name:o[2],strings:i,ctor:"."===o[1]?ae:"?"===o[1]?re:"@"===o[1]?ne:ie}),a.removeAttribute(e)}else e.startsWith(S)&&(s.push({type:6,index:r}),a.removeAttribute(e));if(P.test(a.tagName)){const e=a.textContent.split(S),t=e.length-1;if(t>0){a.textContent=C?C.emptyScript:"";for(let i=0;i<t;i++)a.append(e[i],z()),Y.nextNode(),s.push({type:2,index:++r});a.append(e[t],z())}}}else if(8===a.nodeType)if(a.data===E)s.push({type:2,index:r});else{let e=-1;for(;-1!==(e=a.data.indexOf(S,e+1));)s.push({type:7,index:r}),e+=S.length-1}r++}}static createElement(e,t){const i=D.createElement("template");return i.innerHTML=e,i}}function J(e,t,i=e,a){if(t===F)return t;let r=void 0!==a?i._$Co?.[a]:i._$Cl;const n=N(t)?void 0:t._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),void 0===n?r=void 0:(r=new n(e),r._$AT(e,i,a)),void 0!==a?(i._$Co??=[])[a]=r:i._$Cl=r),void 0!==r&&(t=J(e,r._$AS(e,t.values),r,a)),t}class ee{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,a=(e?.creationScope??D).importNode(t,!0);Y.currentNode=a;let r=Y.nextNode(),n=0,o=0,s=i[0];for(;void 0!==s;){if(n===s.index){let t;2===s.type?t=new te(r,r.nextSibling,this,e):1===s.type?t=new s.ctor(r,s.name,s.strings,this,e):6===s.type&&(t=new oe(r,this,e)),this._$AV.push(t),s=i[++o]}n!==s?.index&&(r=Y.nextNode(),n++)}return Y.currentNode=D,a}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class te{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,a){this.type=2,this._$AH=Q,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=J(this,e,t),N(e)?e===Q||null==e||""===e?(this._$AH!==Q&&this._$AR(),this._$AH=Q):e!==this._$AH&&e!==F&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>I(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==Q&&N(this._$AH)?this._$AA.nextSibling.data=e:this.T(D.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,a="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=X.createElement(G(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===a)this._$AH.p(t);else{const e=new ee(a,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=K.get(e.strings);return void 0===t&&K.set(e.strings,t=new X(e)),t}k(e){I(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,a=0;for(const r of e)a===t.length?t.push(i=new te(this.O(z()),this.O(z()),this,this.options)):i=t[a],i._$AI(r),a++;a<t.length&&(this._$AR(i&&i._$AB.nextSibling,a),t.length=a)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=k(e).nextSibling;k(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ie{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,a,r){this.type=1,this._$AH=Q,this._$AN=void 0,this.element=e,this.name=t,this._$AM=a,this.options=r,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=Q}_$AI(e,t=this,i,a){const r=this.strings;let n=!1;if(void 0===r)e=J(this,e,t,0),n=!N(e)||e!==this._$AH&&e!==F,n&&(this._$AH=e);else{const a=e;let o,s;for(e=r[0],o=0;o<r.length-1;o++)s=J(this,a[i+o],t,o),s===F&&(s=this._$AH[o]),n||=!N(s)||s!==this._$AH[o],s===Q?e=Q:e!==Q&&(e+=(s??"")+r[o+1]),this._$AH[o]=s}n&&!a&&this.j(e)}j(e){e===Q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ae extends ie{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===Q?void 0:e}}class re extends ie{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==Q)}}class ne extends ie{constructor(e,t,i,a,r){super(e,t,i,a,r),this.type=5}_$AI(e,t=this){if((e=J(this,e,t,0)??Q)===F)return;const i=this._$AH,a=e===Q&&i!==Q||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,r=e!==Q&&(i===Q||a);a&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class oe{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){J(this,e)}}const se=$.litHtmlPolyfillSupport;se?.(X,te),($.litHtmlVersions??=[]).push("3.3.2");const le=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class ce extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const a=i?.renderBefore??t;let r=a._$litPart$;if(void 0===r){const e=i?.renderBefore??null;a._$litPart$=r=new te(t.insertBefore(z(),e),e,void 0,i??{})}return r._$AI(e),r})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return F}}ce._$litElement$=!0,ce.finalized=!0,le.litElementHydrateSupport?.({LitElement:ce});const de=le.litElementPolyfillSupport;de?.({LitElement:ce}),(le.litElementVersions??=[]).push("4.2.2");const pe=o`
  :host {
    display: block;
    container-type: inline-size;
    container-name: mrc;

    --mrc-scale: 1;
    --mrc-gap: 12px;
    --mrc-pad: 16px;
    --mrc-radius: 16px;
    --mrc-radius-sm: 12px;
    --mrc-touch: 44px;
    --mrc-font: var(--primary-font-family, Roboto, system-ui, -apple-system, 'Segoe UI', sans-serif);

    /* HA theme surfaces */
    --mrc-surface: var(--card-background-color, #1c1c1c);
    --mrc-surface-2: var(--secondary-background-color, #282828);
    --mrc-text: var(--primary-text-color, #e1e1e1);
    --mrc-text-2: var(--secondary-text-color, #9b9b9b);
    --mrc-divider: var(--divider-color, rgba(127, 127, 127, 0.25));
    --mrc-accent: var(--primary-color, #03a9f4);

    /* Status solids (user colours win) */
    --mrc-ok: var(--custom-on-time-color, #4caf50);
    --mrc-warn: var(--custom-minor-delay-color, #ffb300);
    --mrc-major: var(--custom-major-delay-color, #f44336);
    --mrc-cancel: var(--custom-cancelled-color, #d32f2f);
    --mrc-muted: var(--custom-no-service-color, #9e9e9e);

    font-family: var(--mrc-font);
    color: var(--mrc-text);
  }

  :host([scheme='dark']) {
    --mrc-ok-fg: var(--custom-on-time-color, #86e693);
    --mrc-warn-fg: var(--custom-minor-delay-color, #ffcc66);
    --mrc-major-fg: var(--custom-major-delay-color, #ff9a90);
    --mrc-cancel-fg: var(--custom-cancelled-color, #ff8a80);
    --mrc-muted-fg: var(--custom-no-service-color, #b3b3b3);
    --mrc-tint: 20%;
  }
  :host([scheme='light']) {
    --mrc-ok-fg: var(--custom-on-time-color, #1b6b2a);
    --mrc-warn-fg: var(--custom-minor-delay-color, #8a5300);
    --mrc-major-fg: var(--custom-major-delay-color, #b3261e);
    --mrc-cancel-fg: var(--custom-cancelled-color, #a4161a);
    --mrc-muted-fg: var(--custom-no-service-color, #5f5f5f);
    --mrc-tint: 14%;
  }

  :host([font-size='small']) { --mrc-scale: 0.9; }
  :host([font-size='large']) { --mrc-scale: 1.15; }
  :host([compact-height]) { --mrc-gap: 8px; --mrc-pad: 12px; }

  /* Status kinds set the tone used by chips, panels, rings, rows */
  .k-on-time { --tone: var(--mrc-ok); --tone-fg: var(--mrc-ok-fg); }
  .k-minor-delay { --tone: var(--mrc-warn); --tone-fg: var(--mrc-warn-fg); }
  .k-major-delay { --tone: var(--mrc-major); --tone-fg: var(--mrc-major-fg); }
  .k-cancelled { --tone: var(--mrc-cancel); --tone-fg: var(--mrc-cancel-fg); }
  .k-no-service, .k-unknown { --tone: var(--mrc-muted); --tone-fg: var(--mrc-muted-fg); }

  /* Reduced motion: honour the OS setting and the card's own toggle */
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
  }
  :host([no-animations]) *, :host([no-animations]) *::before, :host([no-animations]) *::after {
    animation: none !important; transition: none !important;
  }
`,he=o`
  * { box-sizing: border-box; }
  ha-icon { --mdc-icon-size: 1.15em; flex: none; }

  /* ---- touch targets: every interactive control is at least 44px ---- */
  button {
    font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0;
    cursor: pointer; -webkit-tap-highlight-color: transparent;
  }
  .btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 6px;
    min-height: var(--mrc-touch); min-width: var(--mrc-touch); padding: 0 14px;
    border-radius: 999px; border: 1px solid var(--mrc-divider);
    background: var(--mrc-surface-2); font-weight: 600; font-size: calc(0.9rem * var(--mrc-scale));
  }
  .btn.primary { background: var(--mrc-accent); border-color: transparent; color: var(--text-primary-color, #fff); }
  .btn.icon { padding: 0; }
  .btn[disabled] { opacity: 0.5; cursor: default; }
  :focus-visible { outline: 3px solid var(--mrc-accent); outline-offset: 2px; border-radius: 6px; }
  [data-train-id] { cursor: pointer; }
  [data-train-id]:focus-visible { outline-offset: -3px; }

  /* ---- status badge: icon + text, never colour alone ---- */
  .status {
    display: inline-flex; align-items: center; gap: 0.35em; font-weight: 600;
    color: var(--tone-fg, var(--mrc-text)); line-height: 1.2;
  }
  .status.strike-time { text-decoration: none; }

  /* ---- chips ---- */
  .chip {
    display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; min-height: 24px;
    border-radius: 999px; font-size: calc(0.75rem * var(--mrc-scale)); font-weight: 600; line-height: 1.3;
    border: 1px solid currentColor; background: transparent; white-space: nowrap;
  }
  .chip ha-icon { --mdc-icon-size: 14px; }
  .chip-tap { /* chips that act as buttons get a 44px hit area without growing */
    position: relative;
  }
  .chip-tap::after { content: ''; position: absolute; inset: -10px -4px; }
  .chip.leave-by { color: var(--mrc-accent); }
  .chip.leave-by.estimated { border-style: dashed; }
  .chip.leave-by.passed { text-decoration: line-through; opacity: 0.7; }
  .chip.claim { color: var(--mrc-warn-fg); }
  .chip.platform-changed { color: var(--mrc-warn-fg); background: color-mix(in srgb, var(--mrc-warn) 18%, transparent); }
  .chip.not-catchable { color: var(--mrc-major-fg); }

  /* ---- banners ---- */
  .banner {
    display: flex; align-items: center; gap: 10px; width: 100%; text-align: left;
    padding: 10px var(--mrc-pad); min-height: var(--mrc-touch);
    background: color-mix(in srgb, var(--tone, var(--mrc-muted)) var(--mrc-tint), var(--mrc-surface));
    border-left: 4px solid var(--tone, var(--mrc-muted)); color: var(--mrc-text);
    font-size: calc(0.9rem * var(--mrc-scale));
  }
  .banner > ha-icon { --mdc-icon-size: 22px; color: var(--tone-fg, var(--mrc-text)); }
  .banner .grow { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .banner .title { font-weight: 700; color: var(--tone-fg, var(--mrc-text)); }
  .banner .detail { color: var(--mrc-text-2); font-size: 0.9em; }
  button.banner { border-top: 0; border-right: 0; border-bottom: 0; cursor: pointer; }
  .banner.sev-minor { --tone: var(--mrc-warn); --tone-fg: var(--mrc-warn-fg); }
  .banner.sev-major, .banner.sev-severe { --tone: var(--mrc-major); --tone-fg: var(--mrc-major-fg); }
  .banner.sev-critical, .banner.sev-infeasible { --tone: var(--mrc-cancel); --tone-fg: var(--mrc-cancel-fg); }
  .banner.lb-later { --tone: var(--mrc-accent); --tone-fg: var(--mrc-accent); }
  .banner.lb-soon { --tone: var(--mrc-warn); --tone-fg: var(--mrc-warn-fg); }
  .banner.lb-now { --tone: var(--mrc-major); --tone-fg: var(--mrc-major-fg); }
  .banner.repay { --tone: var(--mrc-accent); --tone-fg: var(--mrc-accent); }

  /* ---- rows ---- */
  .row {
    display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 2px 12px;
    padding: 10px var(--mrc-pad); min-height: var(--mrc-touch);
  }
  .row + .row, .group + .group { border-top: 1px solid var(--mrc-divider); }
  .row .time { font-size: calc(1.35rem * var(--mrc-scale)); font-weight: 800; font-variant-numeric: tabular-nums; letter-spacing: -0.01em; }
  .row .time s { font-size: 0.6em; font-weight: 500; color: var(--mrc-text-2); margin-right: 4px; }
  .row .sub { color: var(--mrc-text-2); font-size: calc(0.85rem * var(--mrc-scale)); display: flex; flex-wrap: wrap; gap: 2px 8px; align-items: center; }
  .row .reason { grid-column: 1 / -1; color: var(--mrc-text-2); font-size: calc(0.85rem * var(--mrc-scale)); }
  .row .extra { grid-column: 1 / -1; color: var(--mrc-text-2); font-size: calc(0.85rem * var(--mrc-scale)); }
  .row.k-cancelled .time { text-decoration: line-through; text-decoration-thickness: 2px; }
  .row.dim { opacity: 0.6; }

  .group-head {
    display: flex; align-items: center; gap: 8px; padding: 8px var(--mrc-pad) 4px;
    font-size: calc(0.8rem * var(--mrc-scale)); font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase;
    color: var(--mrc-text-2); background: var(--mrc-surface-2);
  }
  .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--tone, var(--mrc-muted)); flex: none; }
  .dot.sev-normal { --tone: var(--mrc-ok); }
  .dot.sev-minor { --tone: var(--mrc-warn); }
  .dot.sev-major { --tone: var(--mrc-major); }
  .dot.sev-critical { --tone: var(--mrc-cancel); }

  .connection {
    display: flex; align-items: center; gap: 10px; padding: 8px var(--mrc-pad);
    border-top: 1px dashed var(--mrc-divider); border-bottom: 1px dashed var(--mrc-divider);
    background: color-mix(in srgb, var(--tone) 10%, var(--mrc-surface));
  }
  .connection ha-icon { --mdc-icon-size: 22px; color: var(--tone-fg); }
  .connection .station { font-weight: 700; color: var(--tone-fg); }
  .connection .detail { color: var(--mrc-text-2); font-size: calc(0.85rem * var(--mrc-scale)); }
  .connection.t-ok { --tone: var(--mrc-ok); --tone-fg: var(--mrc-ok-fg); }
  .connection.t-warn { --tone: var(--mrc-warn); --tone-fg: var(--mrc-warn-fg); }
  .connection.t-bad { --tone: var(--mrc-cancel); --tone-fg: var(--mrc-cancel-fg); }
  .connection.t-muted { --tone: var(--mrc-muted); --tone-fg: var(--mrc-muted-fg); }

  /* ---- states ---- */
  .state {
    display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center;
    padding: 32px var(--mrc-pad); color: var(--mrc-text-2);
  }
  .state ha-icon { --mdc-icon-size: 48px; opacity: 0.7; }
  .state .title { color: var(--mrc-text); font-weight: 700; font-size: calc(1.05rem * var(--mrc-scale)); }
`,ue=["hero","line","board","compact","next-only","full"],me="hero",ge=Object.freeze({view:me,theme:"auto",show_header:!0,show_route:!0,show_last_updated:!1,show_platform:!0,show_operator:!0,show_calling_points:!1,show_delay_reason:!0,show_journey_time:!1,show_service_type:!1,max_calling_points:3,hide_on_time_trains:!1,only_show_disrupted:!1,min_delay_to_show:0,auto_refresh:!0,refresh_interval:60,card_style:"departure-board",font_size:"medium",compact_height:!1,show_animations:!0,status_icons:!0,show_history_panel:!1,history_days:7,show_delay_repay:!1,show_leave_by:!1,group_by_destination:!0,show_connection_details:!0,show_non_catchable_indicator:!0,show_reliability_chips:!0,leave_by_countdown:!0,platform_change_highlight:!0,history_bands:{good:99,ok:95},long_gap_minutes:30,line_highlight_stops:[]}),fe=["small","medium","large"],ve=["auto","light","dark"];const ye=()=>new Date;function _e(e){return String(e||"").replace("sensor.","").replace("_summary","").replace("_commute_summary","")}const be=(e,t)=>`sensor.${e}_${t}`;function xe(e){const t=/^sensor\.(.+?)_(?:leg_1_)?train_(\d+)$/.exec(String(e||""));return t?`sensor.${t[1]}_train_${t[2]}_leave_by`:null}function we(e,t={},i={}){const a=new Set;if(!e)return a;a.add(e);const r=_e(e);if(a.add(t.status_entity||be(r,"status")),t.disruption_entity&&a.add(t.disruption_entity),a.add(be(r,"historical_reliability")),a.add(be(r,"historical_delays")),a.add(be(r,"delay_repay_claims")),a.add(`binary_sensor.${r}_delay_repay_eligible`),a.add(be(r,"next_leave_by")),(i.trainIds||[]).forEach(e=>{a.add(e);const t=xe(e);t&&a.add(t)}),i.returnId){a.add(i.returnId);const e=_e(i.returnId);a.add(be(e,"status")),a.add(be(e,"historical_reliability")),a.add(be(e,"historical_delays")),a.add(be(e,"delay_repay_claims")),a.add(be(e,"next_leave_by"))}return a}const $e=/(\d{1,2}):(\d{2})(?::\d{2})?/;function ke(e){return $e.test(String(null==e?"":e))}function Ce(e){if(null==e)return"—";const t=String(e).trim();if(!t||/^unknown$/i.test(t))return"—";const i=t.match($e);if(i){const e=Number(i[1]),t=Number(i[2]);return e>23||t>59?"—":`${String(e).padStart(2,"0")}:${i[2]}`}const a=new Date(t);return Number.isNaN(a.getTime())?"—":a.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",hour12:!1})}function Ae(e){const t=String(null==e?"":e).match($e);if(!t)return null;const i=Number(t[1]),a=Number(t[2]);return i>23||a>59?null:60*i+a}function Te(e,t=new Date){const i=Ae(e);if(null==i)return null;const a=new Date(t.getTime());a.setHours(Math.floor(i/60),i%60,0,0);const r=a.getTime()-t.getTime(),n=432e5;return r<-432e5?a.setDate(a.getDate()+1):r>n&&a.setDate(a.getDate()-1),a}function Se(e,t=new Date){if(!(e instanceof Date)||Number.isNaN(e.getTime()))return null;const i=Math.ceil((e.getTime()-t.getTime())/6e4);return 0===i?0:i}function Ee(e,t){if(!e||!t)return null;const i=new Date(e),a=new Date(t);if(!Number.isNaN(i.getTime())&&!Number.isNaN(a.getTime())){const e=Math.round((a-i)/6e4);return e>0?e:null}const r=Ae(e),n=Ae(t);if(null==r||null==n)return null;let o=n-r;return o<0&&(o+=1440),o>0?o:null}function je(e,t=!1){const i=Math.round(Number(e));if(!Number.isFinite(i))return"";if(i<60)return t?`${i}m`:`${i} ${1===i?"min":"mins"}`;const a=Math.floor(i/60),r=i%60;if(t)return r?`${a}h ${r}m`:`${a}h`;const n=1===a?"hr":"hrs";return r?`${a} ${n} ${r} mins`:`${a} ${n}`}function De(e){if(null==e||Number.isNaN(e))return"";if(e<=0)return"Now";if(e<60)return String(e);return`${Math.floor(e/60)}h ${String(e%60).padStart(2,"0")}m`}function ze(e){return null==e||e<=0?"":e<60?1===e?"min":"mins":""}function Ne(e,t){const i={hour:"2-digit",minute:"2-digit",hour12:!1};try{return e.toLocaleTimeString("en-GB",t?{...i,timeZone:t}:i)}catch(t){return e.toLocaleTimeString("en-GB",i)}}function Ie(e=new Date){const t=e=>String(e).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function Oe(e){const t=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(e||""));return t?new Date(Number(t[1]),Number(t[2])-1,Number(t[3])):null}const Me=/^(on[\s-]?time|right\s*time)$/i;function Re(e){const t=e.expected_departure,i=e.scheduled_departure,a=ke(t),r=!a&&!!t&&t!==i&&!Me.test(String(t).trim());return{duration:Ee(a?t:i,ke(e.estimated_arrival)?e.estimated_arrival:e.scheduled_arrival),approx:r}}function Le(e,t,i){return Array.isArray(e)?e.map((e,a)=>{const r=null!=e.train_number&&""!==e.train_number?String(e.train_number).toLowerCase().replace(/[^a-z0-9]/g,"_"):String(a+1),n=null!=i?`leg_${i}_train_${r}`:`train_${r}`,o=Re(e);return{...e,journey_duration:e.journey_duration||o.duration,journey_time_approx:e.journey_time_approx||o.approx,train_id:`sensor.${t}_${n}`}}):[]}const Be=(e,t,i="")=>{for(const i of t){const t=e[i];if(null!=t&&""!==t)return t}return i};function Ue(e,t){return function(e,t){const i=_e(t),a=[`sensor.${i}_train_`,`sensor.${i}_train`,`sensor.${i.replace(/_/g,"-")}_train_`,`sensor.${i.replace(/_/g,"")}_train_`];let r=[];for(const t of a)if(r=Object.keys(e).filter(e=>e.startsWith(t)&&!e.endsWith("_leave_by")),r.length)break;const n=e=>parseInt((e.match(/train[_-]?(\d+)$/i)||[])[1]||"0",10);return r.sort((e,t)=>n(e)-n(t))}(e,t).map(t=>e[t]?function(e,t){const i=t.attributes||{};let a=Be(i,["calling_points","stops","calling_at","Calling at"],[]);"string"==typeof a&&(a=a.split(",").map(e=>e.trim()).filter(Boolean));const r=Be(i,["scheduled_departure","scheduled","departure","departure_time","std","aimed_departure_time","Scheduled Departure"],t.state),n=Be(i,["expected_departure","expected","estimated","estimated_departure","etd","expected_arrival","Expected Departure"],r),o=Be(i,["scheduled_arrival","sta","Scheduled Arrival"],null),s={train_id:e,scheduled_departure:r,expected_departure:n,scheduled_arrival:o,estimated_arrival:Be(i,["estimated_arrival","eta","Estimated Arrival"],o),platform:Be(i,["platform","Platform"]),platform_changed:!0===i.platform_changed,previous_platform:i.previous_platform||null,operator:Be(i,["operator","service_operator","Operator"]),service_id:i.service_id,is_cancelled:!(!i.is_cancelled&&!i.cancelled&&"Cancelled"!==t.state&&"Canceled"!==t.state),is_no_service:!(!i.is_no_service&&!i.no_service&&"No service"!==t.state&&"No Service"!==t.state),delay_minutes:parseInt(Be(i,["delay_minutes","delay","minutes_late","Delay minutes"],"0"),10)||0,delay_reason:Be(i,["delay_reason","reason","Delay reason"]),cancel_reason:Be(i,["cancel_reason","cancellation_reason","Cancel reason","Cancellation reason"]),calling_points:a,service_type:Be(i,["service_type","type"]),catchable:i.catchable},l=Re(s);return s.journey_duration=Be(i,["journey_duration","duration"],null)||l.duration,s.journey_time_approx=l.approx,s}(t,e[t]):null).filter(Boolean)}class He{constructor(){this._first=new Map,this._changed=new Map}observe(e){if(!0===e.platform_changed)return{changed:!0,previous:e.previous_platform||null};const t=e.service_id||`${e.scheduled_departure}|${e.destination||""}`,i=String(null==e.platform?"":e.platform).trim();if(!i||/bus/i.test(i))return this._changed.get(t)||{changed:!1,previous:null};if(!this._first.has(t))return this._first.set(t,i),{changed:!1,previous:null};const a=this._first.get(t);if(a!==i){const e={changed:!0,previous:a};return this._changed.set(t,e),e}return this._changed.get(t)||{changed:!1,previous:null}}prune(e){const t=new Set(e.map(e=>e.service_id||`${e.scheduled_departure}|${e.destination||""}`));for(const e of[...this._first.keys()])t.has(e)||(this._first.delete(e),this._changed.delete(e))}}function Pe(e){const t=e%100;return t>=11&&t<=13?`${e}th`:`${e}${{1:"st",2:"nd",3:"rd"}[e%10]||"th"}`}function qe({origin:e,destination:t,calling:i=[],highlight:a=new Set}){const r=e=>a.has(String(e||"").trim().toLowerCase()),n=[];e&&n.push({name:e,role:"origin",key:!0});const o=(i||[]).filter(i=>i&&String(i).trim().toLowerCase()!==String(t||"").trim().toLowerCase()&&String(i).trim().toLowerCase()!==String(e||"").trim().toLowerCase());return o.forEach(e=>n.push({name:e,role:"stop",key:r(e)})),t&&n.push({name:t,role:"destination",key:!0}),n}const Ze=/^(on[\s-]?time|right\s*time)$/i;function We(e){if(!e||!e.expected_departure)return!1;if(e.expected_departure===e.scheduled_departure)return!1;const t=String(e.expected_departure).trim();return!Ze.test(t)&&!ke(t)}function Fe(e){return e?e.is_cancelled?"Cancelled":e.is_no_service?"No service":e.delay_minutes>0?`Delayed ${e.delay_minutes} min${1!==e.delay_minutes?"s":""}`:We(e)?"Delayed":"On time":"Unknown"}const Qe={"on-time":{tone:"ok",icon:"mdi:check-circle"},"minor-delay":{tone:"warn",icon:"mdi:alert"},"major-delay":{tone:"bad",icon:"mdi:clock-alert"},cancelled:{tone:"bad",icon:"mdi:close-circle"},"no-service":{tone:"muted",icon:"mdi:minus-circle-outline"},unknown:{tone:"muted",icon:"mdi:help-circle-outline"}};function Ke(e){const t=function(e){return e?e.is_cancelled?"cancelled":e.is_no_service?"no-service":e.delay_minutes>=10?"major-delay":e.delay_minutes>0||We(e)?"minor-delay":"on-time":"unknown"}(e);return{kind:t,...Qe[t],label:Fe(e)}}function Ye(e){if(!e)return"";const t=e.cancel_reason||e.cancellation_reason||e["Cancel reason"]||e["Cancellation reason"]||"",i=e.delay_reason||e.reason||e["Delay reason"]||"";return e.is_cancelled&&t||i}const Ge={"Missed Connection":{cls:"connection-critical",icon:"mdi:alert-octagon",tone:"bad"},"Delayed Connection":{cls:"connection-major",icon:"mdi:clock-alert",tone:"bad"},"Tight Connection":{cls:"connection-minor",icon:"mdi:clock-alert-outline",tone:"warn"},"Connection OK":{cls:"connection-normal",icon:"mdi:transit-connection-variant",tone:"ok"},Unknown:{cls:"connection-normal",icon:"mdi:help-circle-outline",tone:"muted"}};function Ve(e){return Ge[e]||Ge.Unknown}function Xe(e,t={}){if(!e||!e.length)return[];let i=[...e];return t.hide_on_time_trains&&(i=i.filter(e=>e.is_cancelled||e.is_no_service||e.delay_minutes>0||We(e))),t.min_delay_to_show>0&&(i=i.filter(e=>e.is_cancelled||e.is_no_service||We(e)||e.delay_minutes>=t.min_delay_to_show)),i}function Je(e,t=new Date){if(!e||!e.length)return[];const i=60*t.getHours()+t.getMinutes(),a=e=>{const t=Ae(e.scheduled_departure);if(null==t)return null;let a=t-i;return a<-720?a+=1440:a>720&&(a-=1440),a};return e.map((e,t)=>({t:e,i:t,k:a(e)})).sort((e,t)=>null==e.k&&null==t.k?e.i-t.i:null==e.k?1:null==t.k?-1:e.k-t.k||e.i-t.i).map(e=>e.t)}function et(e){if(!e)return null;const t=e.state;if(!t||"unknown"===t||"unavailable"===t)return null;const i=new Date(t);if(Number.isNaN(i.getTime()))return null;const a=e.attributes||{};return{at:i,confirmed:!1!==a.departure_confirmed,source:"live"===a.travel_time_source?"live":"fixed",travelMinutes:a.travel_minutes,bufferMinutes:a.buffer_minutes,departureTime:a.departure_time||"",delayMinutes:Number(a.delay_minutes)||0}}const tt=(e,t)=>Ne(e,t),it=(e,t=new Date)=>Se(e,t);function at(e){if(null==e)return"";if(e<=0)return"now";if(e<60)return`in ${e} min`;const t=Math.floor(e/60),i=e%60;return i?`in ${t}h ${i}m`:`in ${t}h`}function rt(e){const t=[];null!=e.travelMinutes&&t.push(`${e.travelMinutes} min ${"live"===e.source?"live travel time":"travel time"}`),null!=e.bufferMinutes&&t.push(`${e.bufferMinutes} min buffer`);let i=t.join(" + ");return e.departureTime&&(i+=`${i?" before the ":"Before the "}${e.departureTime} departure`,e.confirmed||(i+=" (no new time given, using the scheduled time)")),i}function nt(e,t,i=Ie()){const a=_e(t),r=`sensor.${a}_delay_repay_claims`,n=e[r],o=e[`binary_sensor.${a}_delay_repay_eligible`],s=n?n.attributes||{}:null,l=n?parseInt(n.state,10):NaN,c=Array.isArray(s&&s.pending_claims)?s.pending_claims:[],d=new Set,p=new Set,h=e=>{e&&(e.date&&e.date!==i||(e.service_id&&d.add(String(e.service_id)),e.scheduled_departure&&p.add(String(e.scheduled_departure))))};return(s&&s.claims||[]).forEach(h),c.forEach(h),h(o&&o.attributes?o.attributes.latest:null),{available:!(!n&&!o),entityId:n?r:null,attrs:s,count:Number.isFinite(l)?l:0,pending:c,pendingTotal:s&&"number"==typeof s.pending_count?s.pending_count:c.length,serviceIds:d,departures:p}}function ot(e,t){return!(!t||!t.available)&&(!(!e.service_id||!t.serviceIds.has(String(e.service_id)))||!!e.scheduled_departure&&t.departures.has(String(e.scheduled_departure)))}function st(e,t){const i=new Map,a=e=>{const t=(e=>`${e.leg??1}|${e.origin}|${e.destination}|${e.scheduled_departure}`)(e);return i.has(t)||i.set(t,{key:t,origin:e.origin,destination:e.destination,scheduled_departure:e.scheduled_departure,claims:[],pending:[]}),i.get(t)};return e.forEach(e=>a(e).claims.push(e)),t.forEach(e=>a(e).pending.push(e)),[...i.values()]}const lt=e=>e.attributes||{},ct=e=>e.origin_name||e.origin||e.from_station||"",dt=e=>e.destination_name||e.destination||e.to_station||"";class pt{constructor(){this._platform=new He,this._ids=new Set,this._returnKey=null,this._returnId=null,this._warned=new Set,this._dark=void 0}shouldUpdate(e,t){if(!e)return!0;return!(!t.themes||!t.themes.darkMode)!==!(!e.themes||!e.themes.darkMode)||((t.config&&t.config.time_zone)!==(e.config&&e.config.time_zone)||function(e,t,i){if(!t||!i)return!0;for(const a of e)if(t.states[a]!==i.states[a])return!0;return!1}(this._ids,e,t))}returnEntityId(){return this._returnId}derive(e,t,i={}){const a=ye(),r={phase:"ready",now:a,entityId:t.entity,activeEntityId:t.entity,base:"",origin:"",destination:"",multiDestination:!1,servicesByDestination:null,trains:[],hasTrainsBeforeFilter:!1,isMultiLeg:!1,legs:[],connections:[],journeyFeasible:!0,disruption:null,stats:null,history:null,dr:nt({},t.entity||"sensor.x_summary"),leaveBy:{next:null,byTrainId:{}},returnEntityId:null,showingReturn:!1,lastUpdated:"",sensorState:""};if(!t.entity)return r.phase="noentity",this._ids=new Set,r;const n=e.states[t.entity];if(!n)return r.phase="missing",this._ids=we(t.entity,t),r;const o=lt(n),s=ct(o),l=dt(o),c=`${s}|${l}`;(c!==this._returnKey||this._returnId&&!e.states[this._returnId])&&(this._returnKey=c,this._returnId=this._findReturnEntity(e,t.entity,s,l,!0===o.multi_destination)),r.returnEntityId=this._returnId;const d=!(!i.showReturn||!this._returnId),p=d?this._returnId:t.entity,h=e.states[p];r.showingReturn=d,r.activeEntityId=p,r.base=_e(p),r.sensorState=h?h.state:"";const u=[];if(!h)return r.phase="missing",this._ids=we(t.entity,t,{returnId:this._returnId}),r;const m=lt(h);if(r.lastUpdated=m.last_updated||h.last_updated||h.last_changed||"","unavailable"===h.state||"unknown"===h.state)return r.phase="unavailable",this._ids=we(t.entity,t,{returnId:this._returnId}),r;const g=r.base;let f=Array.isArray(m.all_trains)&&m.all_trains.length?Le(m.all_trains,g):Ue(e.states,p);r.multiDestination=!0===m.multi_destination,r.servicesByDestination=m.services_by_destination||null,r.isMultiLeg=!0===m.is_multi_leg,r.journeyFeasible=!1!==m.journey_feasible,r.connections=r.isMultiLeg&&m.connections||[];const v=r.isMultiLeg?(m.legs||[]).map((e,t)=>({...e,services:Le(e.services||[],g,t+1)})):[];r.origin=d?l:s,r.destination=r.multiDestination?"":d?s:l,f=function(e,t,i){return e.map(e=>{const a=e.train_id&&i&&i[e.train_id],r=a&&a.attributes;if(r&&!0===r.platform_changed&&!0!==e.platform_changed)return{...e,platform_changed:!0,previous_platform:r.previous_platform||null};const n=t.observe(e);return n.changed?{...e,platform_changed:!0,previous_platform:n.previous}:e})}(Je(f,a),this._platform,e.states),this._platform.prune(f),r.hasTrainsBeforeFilter=f.length>0,f.forEach(e=>e.train_id&&u.push(e.train_id)),v.forEach(e=>e.services.forEach(e=>e.train_id&&u.push(e.train_id)));let y=null;if(d){const t=be(_e(p),"status");e.states[t]&&(y=t)}else y=t.status_entity||be(_e(t.entity),"status"),e.states[y]||(y=null);if(y){const t=e.states[y],i=function(e){const t=String(e||"").toLowerCase().trim();return t&&"normal"!==t&&"unknown"!==t&&"unavailable"!==t?t.includes("critical")?"critical":t.includes("severe")?"severe":t.includes("major")?"major":"minor":null}(t.state);if(i){const e=t.attributes||{};r.disruption={severity:i,entityId:y,message:e.message||e.reason||e.disruption_message||""}}}const _=be(g,"historical_reliability"),b=be(g,"historical_delays"),x=e.states[_],w=e.states[b],$=x?x.attributes:null,k=w?w.attributes:null,C=e=>$&&null!=$[e]?$[e]:null!=m[e]?m[e]:null,A={today:C("on_time_pct_today"),d7:C("on_time_pct_7day"),d30:C("on_time_pct_30day"),avgDelay7:k&&null!=k.avg_delay_7day?k.avg_delay_7day:m.avg_delay_7day??null,best:k&&k.best_day||m.best_day||null,worst:k&&k.worst_day||m.worst_day||null};if(r.stats=[A.today,A.d7,A.d30].some(e=>null!=e)?A:null,r.history=$&&Array.isArray($.daily_breakdown)?$.daily_breakdown:null,!t.show_history_panel||x||w||this._warned.has("hist")||(this._warned.add("hist"),console.warn("my-rail-commute-card: show_history_panel is enabled but no history sensors were found.",`Expected: ${_} / ${b}`)),t.show_delay_repay&&(r.dr=nt(e.states,p,Ie(a)),r.dr.available||this._warned.has("dr")||(this._warned.add("dr"),console.warn("my-rail-commute-card: show_delay_repay is enabled but no Delay Repay sensors were found.",`Expected: ${be(g,"delay_repay_claims")} / binary_sensor.${g}_delay_repay_eligible`,'(enable "Track Delay Repay claims" in the integration options)'))),t.show_leave_by){const t=be(g,"next_leave_by");e.states[t]||this._warned.has("lb")||(this._warned.add("lb"),console.warn("my-rail-commute-card: show_leave_by is enabled but no Leave By sensors were found.",`Expected: ${t}`,'(enable "Leave by" in the integration options)'));const i={},a=r.isMultiLeg?v[0]&&v[0].services||[]:f;for(const t of a){const a=xe(t.train_id),r=a?et(e.states[a]):null;r&&(i[t.train_id]=r)}r.leaveBy={next:et(e.states[t]),byTrainId:i}}var T;return r.trains=Xe(f,t),r.legs=v.map(e=>({...e,services:Xe(Je(e.services,a),t)})),T=!!r.disruption,t.only_show_disrupted&&!T&&(r.phase="no-disruption"),this._ids=we(t.entity,t,{trainIds:u,returnId:this._returnId}),y&&this._ids.add(y),r}_findReturnEntity(e,t,i,a,r){if(!i||!a||r)return null;const n=i.toLowerCase().trim(),o=a.toLowerCase().trim();for(const[i,a]of Object.entries(e.states)){if(i===t||!a.attributes)continue;const e=a.attributes;if(!(e.all_trains||e.origin_name||e.origin||e.from_station))continue;const r=ct(e).toLowerCase().trim(),s=dt(e).toLowerCase().trim();if(r&&s&&r===o&&s===n)return i}return null}}function ht(e){const t="function"==typeof e.composedPath?e.composedPath():[];for(const e of t)if(e&&e.getAttribute){if(e.hasAttribute("data-no-gesture")||"A"===e.tagName||"BUTTON"===e.tagName)return null;if(e.hasAttribute("data-train-id"))return e.getAttribute("data-train-id")}return null}class ut{constructor(e){this._h=e,this._timer=null,this._lastTap=null,this._press=null,this.down=this.down.bind(this),this.move=this.move.bind(this),this.up=this.up.bind(this),this.cancel=this.cancel.bind(this),this.key=this.key.bind(this)}down(e){if(e.button>0)return;const t=ht(e);this.cancel(),t&&(this._press={id:t,x:e.clientX,y:e.clientY,held:!1,moved:!1},this._timer=setTimeout(()=>{this._timer=null,this._press&&!this._press.moved&&(this._press.held=!0,this._h.onHold(this._press.id))},500))}move(e){const t=this._press;t&&(Math.abs(e.clientX-t.x)>10||Math.abs(e.clientY-t.y)>10)&&(t.moved=!0,this._clearHold())}up(){const e=this._press;this._press=null,this._clearHold(),!e||e.held||e.moved||this._tap(e.id)}key(e){if("Enter"!==e.key&&" "!==e.key)return;const t=ht(e);t&&(e.preventDefault(),this._tap(t))}_tap(e){if(this._h.hasDouble()){if(this._lastTap&&this._lastTap.id===e)return clearTimeout(this._lastTap.timer),this._lastTap=null,void this._h.onDouble(e);this._lastTap&&(clearTimeout(this._lastTap.timer),this._h.onTap(this._lastTap.id)),this._lastTap={id:e,timer:setTimeout(()=>{const e=this._lastTap;this._lastTap=null,e&&this._h.onTap(e.id)},280)}}else this._h.onTap(e)}_clearHold(){this._timer&&(clearTimeout(this._timer),this._timer=null)}cancel(){this._clearHold(),this._press=null}dispose(){this.cancel(),this._lastTap&&(clearTimeout(this._lastTap.timer),this._lastTap=null)}}const mt=e=>e&&e.message?e.message:"unknown error",gt=e=>"dismiss_delay_repay"===e?"dismiss":"mark as claimed",ft="Could not find the commute's config entry. Update the My Rail Commute integration to the latest version.";class vt{constructor(e,t,i){this.host=e,this._getHass=t,this._getDr=i,this.state={open:!1,busy:new Set,allBusy:null,expanded:new Set,details:{},error:""}}_set(e){this.state={...this.state,...e},this.host.requestUpdate()}toggle(){this._set({open:!this.state.open,error:""})}open(){this.state.open||this._set({open:!0,error:""})}close(){this.state.open&&this._set({open:!1})}_entryId(){return function(e,t){const i=e&&e.attrs&&e.attrs.entry_id;if(i)return i;const a=e&&e.entityId,r=t&&t.entities&&a?t.entities[a]:null;return r&&r.config_entry_id||null}(this._getDr(),this._getHass())}async act(e,t){const i=this._getHass(),a=t.filter(e=>!this.state.busy.has(e));if(!i||!a.length)return;const r=this._entryId();if(r){this._set({error:"",busy:new Set([...this.state.busy,...a])});try{await i.callService("my_rail_commute",e,{entry_id:r,journeys:a})}catch(t){this._set({error:`Could not ${gt(e)}${a.length>1?" all":""}: ${mt(t)}`})}finally{const e=new Set(this.state.busy);a.forEach(t=>e.delete(t)),this._set({busy:e})}}else this._set({error:ft})}async actAll(e){const t=this._getHass();if(!t||this.state.allBusy)return;const i=this._entryId();if(i){this._set({error:"",allBusy:e});try{const a=await t.callWS({type:"call_service",domain:"my_rail_commute",service:"get_delay_repay_claims",service_data:{entry_id:i,include_handled:"dismiss_delay_repay"===e},return_response:!0}),r=function(e,t){const i="dismiss_delay_repay"===t;return e.filter(e=>"eligible"===e.status||i&&"pending"===e.status).map(e=>e.key)}(a&&a.response&&Array.isArray(a.response.claims)?a.response.claims:[],e);r.length&&await t.callService("my_rail_commute",e,{entry_id:i,journeys:r})}catch(t){this._set({error:`Could not ${gt(e)} all: ${mt(t)}`})}finally{this._set({allBusy:null})}}else this._set({error:ft})}async toggleDetails(e){const t=new Set(this.state.expanded);if(t.has(e.key))return t.delete(e.key),void this._set({expanded:t});t.add(e.key),this._set({expanded:t}),await this._fetchDetails(e)}async _fetchDetails(e){const t=this._getHass(),i=this._entryId(),a=t=>this._set({details:{...this.state.details,[e.key]:t}});if(!t||!i)return void a({status:"error",claim:e,error:"Could not find the commute's config entry."});const r=this.state.details[e.key];a({status:"loading",claim:r&&r.claim||e});try{const r=await t.callWS({type:"call_service",domain:"my_rail_commute",service:"get_delay_repay_claims",service_data:{entry_id:i,journeys:[e.key]},return_response:!0}),n=r&&r.response&&Array.isArray(r.response.claims)?r.response.claims.find(t=>t.key===e.key):null;a({status:"ready",claim:n||e})}catch(t){a({status:"error",claim:e,error:`Could not load service details: ${mt(t)}`})}}}class yt extends ce{static properties={title:{type:String},origin:{type:String},destination:{type:String},multiDestination:{type:Boolean},showRoute:{type:Boolean},canSwap:{type:Boolean},swapped:{type:Boolean},live:{type:Object}};static styles=[pe,he,o`
    :host { display: block; }
    .head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: var(--mrc-pad); padding-bottom: calc(var(--mrc-pad) - 4px); min-height: var(--mrc-touch); }
    .left { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
    .title { font-size: calc(0.8rem * var(--mrc-scale)); font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--mrc-text-2); }
    .route { font-size: calc(1.15rem * var(--mrc-scale)); font-weight: 700; color: var(--mrc-text); overflow-wrap: anywhere; }
    .route .arrow { color: var(--mrc-text-2); margin: 0 2px; }
    .right { display: flex; align-items: center; gap: 8px; flex: none; }
    .live { display: inline-flex; align-items: center; gap: 6px; font-weight: 700; font-size: calc(0.95rem * var(--mrc-scale)); }
    .live .d { width: 10px; height: 10px; border-radius: 50%; background: currentColor; }
    .live.live-live { color: var(--mrc-ok-fg); }
    .live.live-stale { color: var(--mrc-warn-fg); }
    .live.live-offline { color: var(--mrc-muted-fg); }
    .live.live-live .d { animation: beat 2.4s ease-in-out infinite; }
    @keyframes beat { 50% { opacity: 0.45; } }
    .swap[aria-pressed='true'] { background: var(--mrc-accent); color: var(--text-primary-color, #fff); border-color: transparent; }
  `];render(){const e=!!this.title,t=!1!==this.showRoute&&this.origin;return e||t||this.canSwap||this.live&&this.live.label?Z`
      <div class="head">
        <div class="left">
          ${e?Z`<span class="title">${this.title}</span>`:Q}
          ${t?Z`<span class="route">${this.multiDestination?Z`from ${this.origin}`:Z`${this.origin}<span class="arrow" aria-label="to"> → </span>${this.destination}`}</span>`:Q}
        </div>
        <div class="right">
          ${this.live&&this.live.label?Z`<span class="live live-${this.live.kind}" role="status"><span class="d" aria-hidden="true"></span>${this.live.label}</span>`:Q}
          ${this.canSwap?Z`<button class="btn icon swap" data-no-gesture data-action="swap" aria-pressed="${this.swapped?"true":"false"}"
            title="${this.swapped?"Show outbound journey":"Show return journey"}" aria-label="${this.swapped?"Show outbound journey":"Show return journey"}">
            <ha-icon icon="mdi:swap-horizontal"></ha-icon></button>`:Q}
        </div>
      </div>`:Q}}customElements.define("mrc-header",yt);const _t={minor:{label:"Minor delays",icon:"mdi:alert"},major:{label:"Major delays",icon:"mdi:alert"},severe:{label:"Severe disruption",icon:"mdi:alert-circle"},critical:{label:"Critical disruption",icon:"mdi:alert-octagon"}};class bt extends ce{static properties={disruption:{type:Object},infeasible:{type:Boolean},leaveBy:{type:Object},leaveByTrainLabel:{type:String},repayCount:{type:Number},now:{type:Object},timeZone:{type:String}};static styles=[pe,he,o`:host { display: block; } .chev { margin-left: auto; color: var(--mrc-text-2); } .count { font-variant-numeric: tabular-nums; }`];_disruption(){const e=this.disruption;if(!e)return Q;const t=_t[e.severity]||_t.minor,i=!!e.entityId,a=Z`<ha-icon icon="${t.icon}"></ha-icon>
      <span class="grow"><span class="title">${t.label} on this route</span>${e.message?Z`<span class="detail">${e.message}</span>`:Q}</span>
      ${i?Z`<ha-icon class="chev" icon="mdi:chevron-right"></ha-icon>`:Q}`;return i?Z`<button class="banner sev-${e.severity}" data-no-gesture data-action="open-disruption">${a}</button>`:Z`<div class="banner sev-${e.severity}" role="alert">${a}</div>`}_leaveBy(){const e=this.leaveBy;if(!e)return Q;const t=it(e.at,this.now),i=null==(a=t)?"later":a<=0?"now":a<=5?"soon":"later";var a;return Z`<div class="banner lb-${i}" title="${rt(e)}" role="status">
      <ha-icon icon="${"live"===e.source?"mdi:car-clock":"mdi:walk"}"></ha-icon>
      <span class="grow"><span class="title">Leave by ${e.confirmed?"":"~"}${tt(e.at,this.timeZone)}${e.departureTime?Z` for the ${e.departureTime}`:Q}</span>
        <span class="detail">${"now"===i?"Time to go now":at(t)}</span></span>
    </div>`}_repay(){if(!(this.repayCount>0))return Q;const e=this.repayCount;return Z`<button class="banner repay" data-no-gesture data-action="open-delay-repay">
      <ha-icon icon="mdi:cash-refund"></ha-icon>
      <span class="grow"><span class="title"><span class="count">${e}</span> journey${1===e?"":"s"} may be eligible for Delay Repay</span>
        <span class="detail">Review and claim</span></span>
      <ha-icon class="chev" icon="mdi:chevron-right"></ha-icon></button>`}render(){return Z`${this._disruption()}
      ${this.infeasible?Z`<div class="banner sev-infeasible" role="alert"><ha-icon icon="mdi:alert-octagon"></ha-icon>
        <span class="grow"><span class="title">This journey is not currently achievable</span><span class="detail">A connection will be missed.</span></span></div>`:Q}
      ${this._leaveBy()}${this._repay()}`}}function xt(e,t=new Date){return e?Te(e.expected_departure,t)||Te(e.scheduled_departure,t):null}function wt(e,t,i={},a=new Date){let r="departure",n=null;if(!0===i.show_leave_by&&!1!==i.leave_by_countdown&&t&&t.at instanceof Date&&!Number.isNaN(t.at.getTime())?(r="leave-by",n=t.at):n=xt(e,a),!n)return{mode:"none",target:null,minutes:null,label:"—",unit:"",caption:"",urgent:!1,passed:!1};const o=Se(n,a),s=function(e,t=new Date){return e instanceof Date&&!Number.isNaN(e.getTime())?Math.floor((e.getTime()-t.getTime())/1e3):null}(n,a),l=s<=0,c=l?0:o;return{mode:r,target:n,minutes:c,label:De(c),unit:ze(c),caption:"leave-by"===r?"to leave":"to departure",urgent:!l&&c<=5,passed:l}}customElements.define("mrc-banners",bt);const $t={good:99,ok:95};function kt(e,t=$t){if(null==e||Number.isNaN(Number(e)))return"none";const i=Number(e);return i>=t.good?"good":i>=t.ok?"ok":"poor"}function Ct(e,t=30,i=$t){const a=(Array.isArray(e)?e:[]).slice(-Math.min(Math.max(1,t),30)).map(e=>{const t=Oe(e.date),a=(r=e)&&null!=r.on_time_pct?0===r.total_observations?null:Number(r.on_time_pct):null;var r;return{date:e.date,day:t?t.getDate():null,pct:a,band:kt(a,i),avgDelay:null==e.avg_delay_minutes?null:Number(e.avg_delay_minutes)}}),r=a.filter(e=>null!=e.pct);let n=null,o=null;for(const e of r)(!n||e.pct>n.pct)&&(n=e),(!o||e.pct<o.pct)&&(o=e);return{cells:a,best:n,worst:o,hasData:r.length>0}}function At(e,t="en-GB"){const i=Oe(e);return i?i.toLocaleDateString(t,{day:"numeric",month:"short"}):""}function Tt(e){if(null==e||Number.isNaN(Number(e)))return"—";const t=Math.round(10*Number(e))/10;return`${Number.isInteger(t)?t:t.toFixed(1)}%`}function St(e,{icons:t=!0,extra:i=Q}={}){return Z`<span class="status">${t?Z`<ha-icon icon="${e.icon}"></ha-icon>`:Q}<span>${e.label}</span>${i}</span>`}function Et(e,t="Platform"){const i=null==e?"":String(e).trim();return i?/bus/i.test(i)?i:`${t} ${i}`:`${t} TBC`}function jt(e){return Z`<span class="chip platform-changed" title="Platform changed${e.previous_platform?` from ${e.previous_platform}`:""}">
    <ha-icon icon="mdi:swap-horizontal-bold"></ha-icon>Platform changed${e.previous_platform?Z` · was ${e.previous_platform}`:Q}</span>`}function Dt(e,t){if(!e)return Q;const i=e.at.getTime()<ye().getTime();return Z`<span class="chip leave-by ${i?"passed":""} ${e.confirmed?"":"estimated"}" title="${rt(e)}">
    <ha-icon icon="${"live"===e.source?"mdi:car-clock":"mdi:walk"}"></ha-icon>Leave by ${e.confirmed?"":"~"}${tt(e.at,t)}</span>`}function zt(e){return Z`<button class="chip chip-tap claim" data-no-gesture data-action="open-delay-repay" title="${e}" aria-label="${e}">Claim</button>`}class Nt extends ce{static properties={fraction:{type:Number},label:{type:String},unit:{type:String},description:{type:String},icon:{type:String},urgent:{type:Boolean}};static styles=o`
    :host { display: block; width: 100%; aspect-ratio: 1; max-width: 190px; }
    .wrap { position: relative; width: 100%; height: 100%; }
    svg { width: 100%; height: 100%; transform: rotate(-90deg); }
    .track { stroke: color-mix(in srgb, var(--tone-fg, currentColor) 22%, transparent); }
    .arc { stroke: var(--tone-fg, currentColor); stroke-linecap: round; transition: stroke-dashoffset 0.8s ease; }
    :host([urgent]) .arc { animation: pulse 1.6s ease-in-out infinite; }
    @keyframes pulse { 50% { opacity: 0.55; } }
    .centre { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; line-height: 1; }
    .num { font-size: calc(var(--ring-num, 3.4rem) * var(--mrc-scale, 1)); font-weight: 800; font-variant-numeric: tabular-nums; letter-spacing: -0.03em; }
    .num.long { font-size: calc(2.2rem * var(--mrc-scale, 1)); }
    .unit { margin-top: 4px; font-size: calc(1rem * var(--mrc-scale, 1)); color: var(--mrc-text-2, inherit); }
    ha-icon { --mdc-icon-size: 56px; color: var(--tone-fg); }
  `;render(){const e=2*Math.PI*52,t=Math.max(0,Math.min(1,Number(this.fraction)||0)),i=String(this.label||"").length>3;return Z`
      <div class="wrap" role="img" aria-label="${this.description||""}">
        ${W`<svg viewBox="0 0 120 120" aria-hidden="true">
          <circle class="track" cx="60" cy="60" r="${52}" fill="none" stroke-width="11"></circle>
          <circle class="arc" cx="60" cy="60" r="${52}" fill="none" stroke-width="11"
            stroke-dasharray="${e}" stroke-dashoffset="${e*(1-t)}"></circle>
        </svg>`}
        <div class="centre" aria-hidden="true">
          ${this.icon?Z`<ha-icon icon="${this.icon}"></ha-icon>`:Z`<span class="num ${i?"long":""}">${this.label}</span>${this.unit?Z`<span class="unit">${this.unit}</span>`:""}`}
        </div>
      </div>
    `}}customElements.define("mrc-ring",Nt);class It extends ce{static properties={train:{type:Object},following:{type:Object},config:{type:Object},now:{type:Object},leaveBy:{type:Object},followingLeaveBy:{type:Object},claimable:{type:Boolean},followingClaimable:{type:Boolean},stats:{type:Object},historyToggle:{type:Boolean},historyOpen:{type:Boolean},timeZone:{type:String},showDestination:{type:Boolean}};static styles=[pe,he,o`
    :host { display: flex; flex-direction: column; flex: 1; gap: var(--mrc-gap); padding: 0 var(--mrc-pad) var(--mrc-pad); }
    .panel {
      display: grid; grid-template-columns: minmax(96px, 38%) 1fr; align-items: center; gap: 16px;
      padding: 16px; border-radius: var(--mrc-radius);
      background: color-mix(in srgb, var(--tone) var(--mrc-tint), var(--mrc-surface));
      border: 1.5px solid color-mix(in srgb, var(--tone) 45%, transparent);
    }
    .panel:focus-visible { outline-offset: 2px; }
    .time { font-size: calc(3.1rem * var(--mrc-scale)); font-weight: 800; line-height: 1; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
    .time.cancelled { text-decoration: line-through; text-decoration-thickness: 3px; opacity: 0.85; }
    .sched { display: block; font-size: calc(0.95rem * var(--mrc-scale)); color: var(--mrc-text-2); font-weight: 500; letter-spacing: 0; margin-bottom: 2px; }
    .sched s { text-decoration-thickness: 2px; }
    .meta { margin-top: 8px; display: flex; flex-direction: column; gap: 5px; font-size: calc(1.05rem * var(--mrc-scale)); }
    .meta .line { color: var(--tone-fg); opacity: 0.95; }
    .meta .line strong { font-weight: 800; }
    .meta .status { font-size: calc(1.15rem * var(--mrc-scale)); }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 4px; }
    .reason { margin-top: 2px; font-size: calc(0.9rem * var(--mrc-scale)); color: var(--mrc-text-2); }
    .dest { color: var(--mrc-text-2); font-size: calc(0.95rem * var(--mrc-scale)); }

    .next { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 2px 12px; padding: 14px 16px; border-radius: var(--mrc-radius-sm); background: var(--mrc-surface-2); min-height: var(--mrc-touch); }
    .next .time-s { font-size: calc(1.7rem * var(--mrc-scale)); font-weight: 800; line-height: 1.1; font-variant-numeric: tabular-nums; letter-spacing: -0.02em; }
    .next .time-s s { font-size: 0.55em; font-weight: 500; color: var(--mrc-text-2); margin-right: 6px; }
    .next.k-cancelled .time-s { text-decoration: line-through; }
    .next .sub { color: var(--mrc-text-2); font-size: calc(0.95rem * var(--mrc-scale)); grid-column: 1; display: flex; flex-wrap: wrap; gap: 4px 6px; align-items: center; }
    .next .status { grid-row: 1; grid-column: 2; font-size: calc(1.05rem * var(--mrc-scale)); }
    .next .chips { grid-column: 1 / -1; margin: 2px 0 0; }

    .gap { display: flex; align-items: center; gap: 10px; padding: 12px 16px; border-radius: var(--mrc-radius-sm); background: var(--mrc-surface-2); color: var(--mrc-text-2); font-size: calc(1rem * var(--mrc-scale)); }
    .gap ha-icon { color: var(--mrc-warn-fg); --mdc-icon-size: 22px; }
    .gap strong { color: var(--mrc-warn-fg); font-weight: 800; }

    .spacer { flex: 1; min-height: 0; }
    .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .stat { display: flex; flex-direction: column; justify-content: center; gap: 2px; text-align: left; min-height: 64px; padding: 10px 14px; border-radius: var(--mrc-radius-sm); background: var(--mrc-surface-2); }
    .stat .v { font-size: calc(1.55rem * var(--mrc-scale)); font-weight: 800; font-variant-numeric: tabular-nums; letter-spacing: -0.02em; }
    .stat .l { font-size: calc(0.85rem * var(--mrc-scale)); color: var(--mrc-text-2); }
    button.stat { border: 1px solid transparent; }
    button.stat[aria-expanded='true'] { border-color: var(--mrc-accent); }

    @container mrc (max-width: 340px) {
      .panel { grid-template-columns: 1fr; justify-items: center; text-align: center; }
      .meta, .chips { align-items: center; justify-content: center; }
    }
    @container mrc (min-width: 560px) {
      .panel { grid-template-columns: 200px 1fr; padding: 24px; gap: 28px; }
      .time { font-size: calc(4.2rem * var(--mrc-scale)); }
      .stats { max-width: 560px; }
    }
  `];_statusFor(e){return Ke(e)}_renderPanel(){const e=this.train,t=this.config,i=this._statusFor(e),a=wt(e,this.leaveBy,t,this.now),r=!!e.is_cancelled,n=!r&&ke(e.expected_departure)&&Ce(e.expected_departure)!==Ce(e.scheduled_departure),o=Ce(n?e.expected_departure:e.scheduled_departure),s=e.estimated_arrival&&ke(e.estimated_arrival)?e.estimated_arrival:e.scheduled_arrival,l=!1!==t.show_delay_reason?Ye(e):"",c=!1!==t.platform_change_highlight&&!0===e.platform_changed,d=!1!==t.show_platform,p=!1!==t.show_operator&&e.operator,h=r?`Cancelled: the ${Ce(e.scheduled_departure)}`:"none"===a.mode?`${o} departure`:a.passed?"leave-by"===a.mode?"Time to leave now":"Departing now":`${a.minutes} minute${1===a.minutes?"":"s"} ${a.caption}`,u=`${Ce(e.scheduled_departure)} to ${e.destination||""}, ${i.label}${d?`, ${Et(e.platform)}`:""}. Tap for details.`;return Z`
      <div class="panel k-${i.kind}" data-train-id="${e.train_id}" tabindex="0" role="button" aria-label="${u}">
        <mrc-ring
          fraction="${r?0:function(e,t=30){return null==e||Number.isNaN(e)||e<=0?0:Math.min(1,e/t)}(a.minutes,30)}"
          label="${a.label}" unit="${a.unit}" description="${h}"
          icon="${r?"mdi:close-circle-outline":""}"
          ?urgent="${a.urgent}"></mrc-ring>
        <div>
          ${n?Z`<span class="sched">Scheduled <s>${Ce(e.scheduled_departure)}</s></span>`:Q}
          <div class="time ${r?"cancelled":""}">${o}</div>
          <div class="meta">
            ${this.showDestination&&e.destination?Z`<div class="dest">to ${e.destination}</div>`:Q}
            ${d||p?Z`<div class="line">
              ${d?Z`${c?Z`<strong>${Et(e.platform)}</strong>`:Et(e.platform)}`:Q}${d&&p?" · ":""}${p?e.operator:Q}
            </div>`:Q}
            ${St(i,{icons:!1!==t.status_icons})}
            ${s&&!r?Z`<div class="line">Arrives ${Ce(s)}${t.show_journey_time&&e.journey_duration?Z` · ${je(e.journey_duration)}${e.journey_time_approx?"*":""}`:Q}</div>`:Q}
            ${"leave-by"!==a.mode||r?Q:Z`<div class="line">${a.passed?"Time to leave now":`Leave in ${a.minutes} min`}</div>`}
            ${c||this.claimable||this.leaveBy?Z`<div class="chips">
              ${c?jt(e):Q}
              ${Dt(this.leaveBy,this.timeZone)}
              ${this.claimable?zt(e.is_cancelled?"Cancelled - may be eligible for Delay Repay. Open the claims panel.":"May be eligible for Delay Repay. Open the claims panel."):Q}
            </div>`:Q}
            ${l?Z`<div class="reason">${l}</div>`:Q}
          </div>
        </div>
      </div>
    `}_renderFollowing(){const e=this.following;if(!e)return Q;const t=this.config,i=this._statusFor(e),a=!e.is_cancelled&&ke(e.expected_departure)&&Ce(e.expected_departure)!==Ce(e.scheduled_departure),r=e.estimated_arrival&&ke(e.estimated_arrival)?e.estimated_arrival:e.scheduled_arrival,n=[];r&&!e.is_cancelled&&n.push(`Arrives ${Ce(r)}`),!1!==t.show_platform&&n.push(Et(e.platform,"platform").replace(/^platform TBC$/,"platform TBC"));const o=!1!==t.platform_change_highlight&&!0===e.platform_changed;return Z`
      <div class="next k-${i.kind}" data-train-id="${e.train_id}" tabindex="0" role="button"
        aria-label="Following train ${Ce(e.scheduled_departure)}, ${i.label}">
        <div class="time-s">${a?Z`<s>${Ce(e.scheduled_departure)}</s>${Ce(e.expected_departure)}`:Ce(e.scheduled_departure)}</div>
        ${St(i,{icons:!1!==t.status_icons})}
        <div class="sub">${n.join(" · ")}</div>
        ${o||this.followingLeaveBy||this.followingClaimable?Z`<div class="chips">
          ${o?jt(e):Q}
          ${Dt(this.followingLeaveBy,this.timeZone)}
          ${this.followingClaimable?zt("May be eligible for Delay Repay. Open the claims panel."):Q}
        </div>`:Q}
      </div>
    `}_renderGap(){if(!this.following)return Q;const e=function(e,t,i=30,a=new Date){if(!e||!t)return null;const r=Te(e.scheduled_departure,a);let n=Te(t.scheduled_departure,a);if(!r||!n)return null;n.getTime()<r.getTime()&&(n=new Date(n.getTime()+864e5));const o=Math.round((n-r)/6e4);return o<i?null:{minutes:o,after:Ce(e.scheduled_departure),next:Ce(t.scheduled_departure)}}(this.train,this.following,this.config.long_gap_minutes,this.now);return e?Z`<div class="gap" role="note"><ha-icon icon="mdi:timer-sand"></ha-icon>
      <span>After ${e.after} there's a <strong>${e.minutes} min wait</strong> for the next one.</span></div>`:Q}_renderStats(){const e=this.stats;if(!e||!1===this.config.show_reliability_chips)return Q;const t=(t,i)=>Z`<span class="v">${Tt(e[t])}</span><span class="l">${i}</span>`;return Z`<div class="stats" role="group" aria-label="On-time reliability">
      ${[["today","on time today"],["d7","7 days"],["d30","30 days"]].map(([i,a])=>this.historyToggle?Z`<button class="stat" data-no-gesture data-action="toggle-history" aria-expanded="${this.historyOpen?"true":"false"}"
            aria-label="${a}: ${Tt(e[i])}. ${this.historyOpen?"Hide":"Show"} reliability history">${t(i,a)}</button>`:Z`<div class="stat">${t(i,a)}</div>`)}
    </div>`}render(){return this.train?Z`${this._renderPanel()}${this._renderFollowing()}${this._renderGap()}<div class="spacer"></div>${this._renderStats()}`:Q}}customElements.define("mrc-hero",It);class Ot extends ce{static properties={train:{type:Object},config:{type:Object},mode:{type:String},leaveBy:{type:Object},claimable:{type:Boolean},showDestination:{type:Boolean},timeZone:{type:String}};static styles=[pe,he,o`
    :host { display: block; }
    .row { cursor: pointer; }
    .row.compact { padding-top: 6px; padding-bottom: 6px; }
    .row.compact .time { font-size: calc(1.1rem * var(--mrc-scale)); }
    .bar { width: 4px; align-self: stretch; border-radius: 2px; background: var(--tone); margin-right: -4px; }
    .main { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
    .chips { display: inline-flex; flex-wrap: wrap; gap: 4px; align-items: center; }
    .dest { font-weight: 600; color: var(--mrc-text); }
  `];render(){const e=this.train;if(!e)return Q;const t=this.config,i="compact"===this.mode,a=Ke(e),r=!e.is_cancelled&&ke(e.expected_departure)&&Ce(e.expected_departure)!==Ce(e.scheduled_departure),n=!1===t.show_delay_reason||i?"":Ye(e),o=!1!==t.platform_change_highlight&&!0===e.platform_changed,s=!1!==t.show_non_catchable_indicator&&!1===e.catchable,l=[];this.showDestination&&e.destination&&l.push(Z`<span class="dest">to ${e.destination}</span>`),!1!==t.show_platform&&l.push(o?Z`<strong>${Et(e.platform,i?"Plat":"Platform")}</strong>`:Et(e.platform,i?"Plat":"Platform")),!1!==t.show_operator&&e.operator&&!i&&l.push(e.operator),t.show_journey_time&&e.journey_duration&&l.push(`${je(e.journey_duration,!0)}${e.journey_time_approx?"*":""}`);const c=`${Ce(e.scheduled_departure)}${e.destination?` to ${e.destination}`:""}, ${a.label}`;return Z`
      <div class="row k-${a.kind} ${i?"compact":""}" data-train-id="${e.train_id}" tabindex="0" role="button" aria-label="${c}. Tap for details.">
        <div class="time">${r?Z`<s>${Ce(e.scheduled_departure)}</s>${Ce(e.expected_departure)}`:Ce(e.scheduled_departure)}</div>
        <div class="main">
          <div class="sub">${l.map((e,t)=>Z`${t?Z`<span aria-hidden="true">·</span>`:Q}${e}`)}</div>
        </div>
        <div class="chips-status">
          ${St(a,{icons:!1!==t.status_icons})}
        </div>
        ${o||s||this.leaveBy||this.claimable?Z`<div class="extra"><span class="chips">
          ${o?jt(e):Q}
          ${s?Z`<span class="chip not-catchable" title="Won't make the next connection"><ha-icon icon="mdi:content-cut"></ha-icon>Won't make the connection</span>`:Q}
          ${Dt(this.leaveBy,this.timeZone)}
          ${this.claimable?zt("May be eligible for Delay Repay. Open the claims panel."):Q}
        </span></div>`:Q}
        ${n?Z`<div class="reason">${n}</div>`:Q}
        ${t.show_calling_points&&!i&&e.calling_points&&e.calling_points.length?Z`<div class="extra">Calling at: ${function(e,t=3){if(!e||!e.length)return"";const i=e.slice(0,t),a=e.length-t;return i.join(", ")+(a>0?` +${a} more`:"")}(e.calling_points,t.max_calling_points)}</div>`:Q}
      </div>`}}customElements.define("mrc-train-row",Ot);class Mt extends ce{static properties={model:{type:Object},config:{type:Object},mode:{type:String},skipFirst:{type:Boolean},timeZone:{type:String}};static styles=[pe,he,o`:host { display: block; } .legs-note { padding: 0 var(--mrc-pad); }`];_row(e,t=!1){const i=this.model;return Z`<mrc-train-row .train="${e}" .config="${this.config}" mode="${this.mode}"
      .leaveBy="${i.leaveBy.byTrainId[e.train_id]}" .claimable="${!0===this.config.show_delay_repay&&ot(e,i.dr)}"
      .showDestination="${t}" timeZone="${this.timeZone||""}"></mrc-train-row>`}_connection(e){const t=Ve(e.status),i=!1!==this.config.show_connection_details;return Z`<div class="connection t-${t.tone}" role="group" aria-label="Change at ${e.station_name||e.station}: ${e.status}">
      <ha-icon icon="${t.icon}"></ha-icon>
      <div>
        <div class="station">Change at ${e.station_name||e.station}${e.status?Z` · ${e.status}`:Q}</div>
        ${i?Z`<div class="detail">${e.arrival_time?`Arr ${Ce(e.arrival_time)}`:""}${e.connecting_departure?` → Dep ${Ce(e.connecting_departure)}`:""}${null!=e.buffer_minutes?` (${e.buffer_minutes}m buffer)`:""}</div>
          ${e.connecting_summary?Z`<div class="detail">${e.connecting_summary}</div>`:Q}`:Q}
      </div>
    </div>`}_groupHead(e,t,i){return Z`<div class="group-head"><span>${i}</span><span style="flex:1">${e}</span>
      <span class="dot sev-${function(e){const t=String(e||"").toLowerCase();return t.includes("critical")||t.includes("severe")||t.includes("missed")?"status-critical":t.includes("major")||t.includes("delayed")?"status-major":t.includes("minor")||t.includes("tight")?"status-minor":"status-normal"}(t).replace("status-","")}" role="img" aria-label="${t}" title="${t}"></span></div>`}render(){const e=this.model,t=this.config;if(e.isMultiLeg)return Z`${e.legs.map((t,i)=>Z`
        <div class="group">${this._groupHead(`${t.origin_name} → ${t.destination_name}`,t.overall_status||"Normal",`${i+1}.`)}
          ${t.services.map(e=>this._row(e))}</div>
        ${i<e.connections.length?this._connection(e.connections[i]):Q}`)}`;const i=this.skipFirst?e.trains.slice(1):e.trains;if(e.multiDestination&&!1!==t.group_by_destination){const t=function(e){const t=new Map;for(const i of e){const e=i.destination&&String(i.destination).trim()||"Unknown";t.has(e)||t.set(e,[]),t.get(e).push(i)}return t}(i);return Z`${[...t.entries()].map(([t,i])=>{const a=e.servicesByDestination&&e.servicesByDestination[t],r=a&&a.status?a.status:function(e){if(!e||!e.length)return"normal";if(e.some(e=>e.is_cancelled))return"critical";const t=Math.max(...e.map(e=>e.delay_minutes||0));return t>=15?"severe":t>=10?"major":t>0?"minor":"normal"}(i);return Z`<div class="group">${this._groupHead(t,r,"→")}${i.map(e=>this._row(e))}</div>`})}`}return Z`${i.map(t=>this._row(t,e.multiDestination))}`}}customElements.define("mrc-list",Mt);class Rt extends ce{static properties={model:{type:Object},config:{type:Object},selectedId:{type:String},now:{type:Object}};static styles=[pe,he,o`
    :host { display: block; padding: 0 var(--mrc-pad) var(--mrc-pad); }
    .tabs { display: flex; gap: 8px; overflow-x: auto; padding: 2px 0 12px; scrollbar-width: thin; }
    .tab { min-height: var(--mrc-touch); padding: 0 14px; border-radius: 999px; border: 1px solid var(--mrc-divider); background: var(--mrc-surface-2); font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; display: inline-flex; align-items: center; gap: 6px; }
    .tab[aria-pressed='true'] { background: color-mix(in srgb, var(--tone) var(--mrc-tint), var(--mrc-surface)); border-color: var(--tone); color: var(--tone-fg); }
    .head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
    .time { font-size: calc(3rem * var(--mrc-scale)); font-weight: 800; line-height: 1; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
    .time.cancelled { text-decoration: line-through; text-decoration-thickness: 3px; }
    .sum { color: var(--mrc-text-2); margin: 6px 0 14px; font-size: calc(1rem * var(--mrc-scale)); }
    .status { font-size: calc(1.05rem * var(--mrc-scale)); text-align: right; }
    .reason { margin: 0 0 12px; padding: 8px 12px; border-left: 4px solid var(--tone); background: color-mix(in srgb, var(--tone) var(--mrc-tint), var(--mrc-surface)); border-radius: 0 8px 8px 0; }
    ol { list-style: none; margin: 0; padding: 0; position: relative; }
    li { position: relative; height: ${56}px; display: flex; align-items: center; padding-left: 44px; font-size: calc(1.2rem * var(--mrc-scale)); }
    li.key { font-weight: 800; }
    li::before { content: ''; position: absolute; left: 13px; top: 0; bottom: 0; width: 8px; background: var(--tone); }
    li.first::before { top: 50%; } li.last::before { bottom: 50%; }
    li .node { position: absolute; left: 7px; width: 20px; height: 20px; border-radius: 50%; box-sizing: border-box; background: var(--mrc-surface); border: 5px solid var(--tone); }
    li.key .node, li.first .node, li.last .node { width: 26px; height: 26px; left: 4px; background: var(--tone); border: 0; }
    li .tag { margin-left: 10px; }
    .marker { position: absolute; left: 0; width: 34px; height: 34px; border-radius: 50%; background: var(--tone-fg); color: var(--mrc-surface); display: flex; align-items: center; justify-content: center; z-index: 2; box-shadow: 0 0 0 4px var(--mrc-surface); transform: translateY(-50%); transition: top 0.8s ease; }
    .marker ha-icon { --mdc-icon-size: 20px; }
    .est { position: absolute; left: 44px; z-index: 2; transform: translateY(-50%); }
    .est .chip { background: var(--mrc-surface); color: var(--mrc-text); }
    .note { margin-top: 10px; color: var(--mrc-text-2); font-size: calc(0.85rem * var(--mrc-scale)); display: flex; gap: 6px; align-items: flex-start; }
    .empty { color: var(--mrc-text-2); padding: 8px 0; }
  `];_train(){const e=this.model;return e.trains.find(e=>e.train_id===this.selectedId)||e.trains[0]}_stops(e){const t=this.model,i=function({origin:e,destination:t,connections:i=[],extra:a=[]}){const r=new Set,n=e=>{e&&r.add(String(e).trim().toLowerCase())};return n(e),n(t),i.forEach(e=>n(e.station_name||e.station)),a.forEach(n),r}({origin:t.origin,destination:t.destination,connections:t.connections,extra:this.config.line_highlight_stops||[]});if(t.isMultiLeg&&t.legs.length){const e=[];return t.legs.forEach((a,r)=>{const n=a.services[0]||{},o=qe({origin:a.origin_name,destination:a.destination_name,calling:n.calling_points||[],highlight:i});r>0&&e.length&&(e[e.length-1]={...e[e.length-1],role:"change",key:!0},o.shift()),r<t.legs.length-1&&(o[o.length-1]={...o[o.length-1],role:"change",key:!0}),e.push(...o)}),e}return qe({origin:t.origin,destination:t.destination||e.destination,calling:e.calling_points||[],highlight:i})}render(){const e=this.model,t=this._train();if(!t)return Q;const i=this.config,a=Ke(t),r=this._stops(t),n=wt(t,null,{},this.now),o=function(e,t=new Date){if(!e||e.is_cancelled)return null;const i=xt(e,t);let a=Te(e.estimated_arrival,t)||Te(e.scheduled_arrival,t);if(!i||!a)return null;a.getTime()<=i.getTime()&&(a=new Date(a.getTime()+864e5));const r=t.getTime();return r<i.getTime()||r>=a.getTime()?null:(r-i.getTime())/(a.getTime()-i.getTime())}(t,this.now),s=function(e,t){return null==e||t<2?null:Math.max(0,Math.min(1,e))*(t-1)}(o,r.length),l=!1!==i.show_delay_reason?Ye(t):"",c=t.journey_duration?je(t.journey_duration):"",d=[t.operator,t.destination||e.destination?`to ${t.destination||e.destination}`:"",c].filter(Boolean).join(" ");return Z`
      ${e.trains.length>1?Z`<div class="tabs" role="group" aria-label="Choose a train">
        ${e.trains.map(e=>{const i=Ke(e);return Z`<button class="tab k-${i.kind}" data-no-gesture data-action="select-train" data-id="${e.train_id}"
          aria-pressed="${e.train_id===t.train_id?"true":"false"}"><ha-icon icon="${i.icon}"></ha-icon>${Ce(e.scheduled_departure)}</button>`})}</div>`:Q}
      <div class="k-${a.kind}" data-train-id="${t.train_id}">
        <div class="head" tabindex="0" role="button" aria-label="${Ce(t.scheduled_departure)} ${a.label}. Tap for details.">
          <div class="time ${t.is_cancelled?"cancelled":""}">${Ce(t.scheduled_departure)}</div>
          <div class="status"><span class="status">${!1!==i.status_icons?Z`<ha-icon icon="${a.icon}"></ha-icon>`:Q}<span>${a.label}${!1!==i.show_platform?` · ${Et(t.platform,"Plat")}`:""}</span></span></div>
        </div>
        <div class="sum">${d}${"none"===n.mode||n.passed||t.is_cancelled?"":` · departs in ${n.minutes} min`}</div>
        ${l?Z`<div class="reason">${l}</div>`:Q}
        ${r.length>1?Z`<ol aria-label="Route">
          ${r.map((e,t)=>Z`<li class="${e.key?"key":""} ${0===t?"first":""} ${t===r.length-1?"last":""}">
            <span class="node" aria-hidden="true"></span>${e.name}
            ${"change"===e.role?Z`<span class="chip tag">Change</span>`:Q}</li>`)}
          ${null==s||t.is_cancelled?Q:Z`
            <span class="marker" style="top:${56*s+28}px; left:1px" role="img" aria-label="Estimated train position, from the timetable"><ha-icon icon="mdi:train"></ha-icon></span>
            <span class="est" style="top:${56*s+28}px"><span class="chip">Estimated from timetable</span></span>`}
        </ol>`:Z`<div class="empty">Route not available for this train.</div>`}
        ${null!=s?Z`<div class="note"><ha-icon icon="mdi:information-outline"></ha-icon><span>The train marker is an estimate from the timetable, not live tracking.</span></div>`:Q}
        ${t.calling_points&&t.calling_points.length?Q:Z`<div class="note"><ha-icon icon="mdi:information-outline"></ha-icon><span>Calling points aren't available for this train.</span></div>`}
      </div>`}}customElements.define("mrc-line",Rt);const Lt="MRC Dot Matrix";let Bt=!1;const Ut=o`
  .board {
    --b-bg: #060606; --b-amber: #ffb000; --b-dim: #c98a00; --b-line: rgba(255, 176, 0, 0.28);
    font-family: '${n(Lt)}', 'VT323', 'Courier New', ui-monospace, monospace;
    letter-spacing: 0.02em;
  }
  .overlay.board .dialog { background: var(--b-bg); color: var(--b-amber); border: 1px solid var(--b-line); border-radius: 6px; }
  .overlay.board .big { font-weight: 400; font-size: calc(3.6rem * var(--mrc-scale)); }
  .overlay.board .sub, .overlay.board .field .l, .overlay.board h4 { color: var(--b-dim); }
  .overlay.board .field { background: rgba(255, 176, 0, 0.08); border-radius: 2px; }
  .overlay.board .field .v { font-weight: 400; font-size: calc(1.35rem * var(--mrc-scale)); }
  .overlay.board .reason { background: rgba(255, 176, 0, 0.1); border-left-color: var(--b-amber); border-radius: 0; font-weight: 400; font-size: 1.2rem; }
  .overlay.board .status, .overlay.board .field .copied, .overlay.board .changed { color: var(--b-amber); }
  .overlay.board .btn { background: transparent; color: var(--b-amber); border: 1px solid var(--b-amber); border-radius: 2px; font-family: inherit; font-size: 1.15rem; }
  .overlay.board .foot { border-top-color: var(--b-line); }
  .overlay.board .field.is-copied { outline-color: var(--b-amber); }
`;class Ht extends ce{static properties={model:{type:Object},config:{type:Object},now:{type:Object},timeZone:{type:String}};static styles=[pe,he,Ut,o`
    :host { display: block; }
    .board { background: var(--b-bg); color: var(--b-amber); padding: 18px 16px 14px; display: flex; flex-direction: column; min-height: 100%; font-size: calc(1.35rem * var(--mrc-scale)); line-height: 1.15; }
    .station { text-align: center; font-size: calc(1.9rem * var(--mrc-scale)); text-transform: uppercase; letter-spacing: 0.04em; padding-bottom: 10px; border-bottom: 1px solid var(--b-line); margin-bottom: 8px; }
    .leg { margin: 10px 0 2px; color: var(--b-dim); font-size: 1.15rem; text-transform: uppercase; }
    .train { padding: 10px 0; min-height: var(--mrc-touch); cursor: pointer; border-bottom: 1px solid var(--b-line); }
    .train:focus-visible { outline: 2px solid var(--b-amber); outline-offset: 2px; border-radius: 0; }
    .line1 { display: grid; grid-template-columns: auto auto 1fr auto; gap: 0 12px; align-items: baseline; }
    .ord { color: var(--b-dim); } .dest { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .st { text-align: right; white-space: nowrap; }
    .st.bad { text-decoration: underline; text-underline-offset: 3px; }
    .meta { color: var(--b-dim); font-size: calc(1.15rem * var(--mrc-scale)); margin-top: 3px; display: flex; flex-wrap: wrap; gap: 2px 14px; }
    .meta .inv { background: var(--b-amber); color: var(--b-bg); padding: 0 6px; }
    .reason { color: var(--b-amber); font-size: calc(1.1rem * var(--mrc-scale)); margin-top: 3px; }
    .cross { overflow: hidden; white-space: nowrap; margin-top: 4px; color: var(--b-dim); font-size: calc(1.15rem * var(--mrc-scale)); }
    .cross .inner { display: inline-block; padding-left: 100%; animation: scroll var(--dur, 18s) linear infinite; }
    .cross .static { display: none; white-space: normal; }
    @keyframes scroll { to { transform: translateX(-100%); } }
    @media (prefers-reduced-motion: reduce) { .cross .inner { display: none; } .cross .static { display: block; } .cross { white-space: normal; } }
    :host([no-animations]) .cross .inner { display: none; } :host([no-animations]) .cross .static { display: block; } :host([no-animations]) .cross { white-space: normal; }
    .conn { color: var(--b-dim); border-top: 1px dashed var(--b-line); padding: 6px 0; font-size: 1.15rem; display: flex; gap: 8px; align-items: center; }
    .conn ha-icon { color: var(--b-amber); }
    .empty { padding: 24px 0; text-align: center; color: var(--b-dim); }
    .spacer { flex: 1; min-height: 16px; }
    .clock { text-align: center; font-size: calc(4.6rem * var(--mrc-scale)); line-height: 1; padding-top: 12px; }
    .clock .colon { animation: blink 2s steps(1) infinite; } @keyframes blink { 50% { opacity: 0.25; } }
    .banner-line { border: 1px solid var(--b-amber); padding: 6px 10px; margin-bottom: 8px; font-size: 1.15rem; text-transform: uppercase; }
    .banner-line b { background: var(--b-amber); color: var(--b-bg); padding: 0 6px; margin-right: 8px; font-weight: 400; }
  `];connectedCallback(){super.connectedCallback(),function(){if(!Bt&&"undefined"!=typeof FontFace&&document.fonts){Bt=!0;try{const e=new FontFace(Lt,"url(data:font/woff2;base64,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) format('woff2')",{weight:"400",style:"normal",display:"swap"});document.fonts.add(e),e.load().catch(()=>{})}catch(e){}}}()}_train(e,t,i,a){const r=this.config,n=function(e){if(!e)return"Unknown";if(e.is_cancelled)return"Cancelled";if(e.is_no_service)return"No service";if(e.expected_departure&&e.expected_departure!==e.scheduled_departure){if(ke(e.expected_departure))return`Exp ${Ce(e.expected_departure)}`;if(!Ze.test(String(e.expected_departure).trim()))return"Delayed"}return"On time"}(e),o=Ke(e).kind,s="cancelled"===o||"major-delay"===o,l=!1!==r.platform_change_highlight&&!0===e.platform_changed,c=e.destination||a||this.model.destination||"",d=!1!==r.show_delay_reason?Ye(e):"",p=this.model.leaveBy.byTrainId[e.train_id],h=(e.calling_points||[]).join(", "),u=r.show_journey_time&&e.journey_duration?` · ${je(e.journey_duration,!0)}${e.journey_time_approx?"*":""}`:"",m=Math.max(10,Math.round(h.length/5));return Z`<div class="train" data-train-id="${e.train_id}" tabindex="0" role="button"
      aria-label="${Pe(t+1)} train, ${Ce(e.scheduled_departure)} to ${c}, ${n}. Tap for details.">
      <div class="line1"><span class="ord">${Pe(t+1)}</span><span>${Ce(e.scheduled_departure)}</span>
        <span class="dest">${c}</span><span class="st ${s?"bad":""}">${n}${u}</span></div>
      <div class="meta">
        ${!1!==r.show_platform?Z`<span>${e.platform?/bus/i.test(e.platform)?e.platform:`Plat ${e.platform}`:"Plat TBC"}</span>`:Q}
        ${l?Z`<span class="inv">PLAT CHANGED${e.previous_platform?` - WAS ${e.previous_platform}`:""}</span>`:Q}
        ${!1!==r.show_operator&&e.operator?Z`<span>${e.operator}</span>`:Q}
        ${p?Z`<span>Leave by ${p.confirmed?"":"~"}${tt(p.at,this.timeZone)}</span>`:Q}
        ${!0===r.show_delay_repay&&ot(e,this.model.dr)?Z`<span class="inv">CLAIM</span>`:Q}
        ${!1!==r.show_non_catchable_indicator&&!1===e.catchable?Z`<span class="inv">NO CONNECTION</span>`:Q}
      </div>
      ${d?Z`<div class="reason">${d}</div>`:Q}
      ${i&&h?Z`<div class="cross" aria-label="Calling at ${h}">
        <span class="inner" style="--dur:${m}s" aria-hidden="true">Calling at: ${h}</span>
        <span class="static">Calling at: ${h}</span></div>`:Q}
    </div>`}_conn(e){const t=Ve(e.status);return Z`<div class="conn"><ha-icon icon="${t.icon}"></ha-icon>Change at ${e.station_name||e.station}${e.status?` - ${e.status}`:""}${!1!==this.config.show_connection_details&&e.connecting_summary?` - ${e.connecting_summary}`:""}</div>`}_bannerLines(){const e=this.model,t=[];return e.disruption&&t.push(Z`<div class="banner-line" role="alert"><b>${e.disruption.severity}</b>${e.disruption.message||"Disruption on this route"}</div>`),e.isMultiLeg&&!e.journeyFeasible&&t.push(Z`<div class="banner-line" role="alert"><b>!</b>This journey is not currently achievable</div>`),t}render(){const e=this.model,t=this.config,i=e.origin||"Departures",a=Ne(this.now,this.timeZone),[r,n]=a.split(":");return Z`<div class="board">
      <div class="station">${i}</div>
      ${this._bannerLines()}
      ${e.isMultiLeg?e.legs.map((i,a)=>Z`<div class="leg">Leg ${a+1}: ${i.origin_name} to ${i.destination_name}</div>
          ${i.services.length?i.services.map((e,a)=>this._train(e,a,0===a||t.show_calling_points,i.destination_name)):Z`<div class="empty">No trains</div>`}
          ${a<e.connections.length?this._conn(e.connections[a]):Q}`):e.trains.map((e,i)=>this._train(e,i,0===i||t.show_calling_points))}
      <div class="spacer"></div>
      <div class="clock" role="timer" aria-label="Current time ${a}">${r}<span class="colon">:</span>${n}</div>
    </div>`}}customElements.define("mrc-board",Ht);class Pt extends ce{static properties={breakdown:{type:Array},stats:{type:Object},bands:{type:Object},days:{type:Number}};static styles=[pe,he,o`
    :host { display: block; }
    .panel { padding: var(--mrc-pad); display: flex; flex-direction: column; gap: var(--mrc-gap); border-top: 1px solid var(--mrc-divider); }
    h3 { margin: 0; font-size: calc(1.2rem * var(--mrc-scale)); font-weight: 800; }
    .headline { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; }
    .big { font-size: calc(3.2rem * var(--mrc-scale)); font-weight: 800; line-height: 1; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
    .cap { color: var(--mrc-text-2); font-size: calc(1rem * var(--mrc-scale)); }
    .grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; }
    .cell {
      position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center;
      min-height: var(--mrc-touch); border-radius: 10px; font-weight: 600; font-variant-numeric: tabular-nums;
      color: #0b1f0e; font-size: calc(1rem * var(--mrc-scale)); line-height: 1.1;
    }
    .cell .p { display: none; font-size: 0.65em; font-weight: 500; opacity: 0.85; }
    .good { background: #8be39a; }
    .ok { background: #2d6a43; color: #fff; }
    .poor { background: #ffc857; color: #2a1c00; }
    .poor::after { content: '!'; position: absolute; top: 2px; right: 6px; font-weight: 900; font-size: 0.8em; }
    .none { background: transparent; color: var(--mrc-text-2); border: 2px dashed var(--mrc-divider); }
    :host([scheme='light']) .good { background: #5fcf75; }
    .legend { display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: calc(0.9rem * var(--mrc-scale)); }
    .legend span { display: inline-flex; align-items: center; gap: 6px; }
    .sw { width: 14px; height: 14px; border-radius: 4px; display: inline-block; }
    .legend .good-t { color: var(--mrc-ok-fg); } .legend .ok-t { color: var(--mrc-ok-fg); } .legend .poor-t { color: var(--mrc-warn-fg); } .legend .none-t { color: var(--mrc-text-2); }
    .bw { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .bw > div { background: var(--mrc-surface-2); border-radius: var(--mrc-radius-sm); padding: 12px 14px; font-size: calc(0.95rem * var(--mrc-scale)); }
    .bw strong { font-weight: 800; }
    .empty { display: flex; align-items: center; gap: 10px; color: var(--mrc-text-2); padding: 8px 0; }
    @container mrc (min-width: 480px) { .cell .p { display: block; } .grid { grid-template-columns: repeat(10, 1fr); } }
    @container mrc (min-width: 680px) { .grid { grid-template-columns: repeat(15, 1fr); } }
  `];render(){const e=function(e){const t=Number(e&&e.good),i=Number(e&&e.ok),a={good:Number.isFinite(t)?t:$t.good,ok:Number.isFinite(i)?i:$t.ok};return a.ok>a.good&&(a.ok=a.good),a}(this.bands),t=Ct(this.breakdown,this.days||30,e),i=((e=$t)=>({good:`${e.good}%+`,ok:`${e.ok}–${e.good}%`,poor:`under ${e.ok}%`,none:"no data"}))(e);if(!(t.hasData||this.stats&&null!=this.stats.d30))return Z`<div class="panel"><div class="empty" role="status"><ha-icon icon="mdi:chart-box-outline"></ha-icon>
        No reliability data yet. It builds up after a few updates.</div></div>`;const a=this.stats&&this.stats.d30,r=t.worst||null,n=t.best||null;return Z`<div class="panel">
      <h3>${function(e,t="en-GB"){const i=e.map(e=>Oe(e.date)).filter(Boolean);if(!i.length)return"Reliability";const a=i[0],r=i[i.length-1];return a.getMonth()===r.getMonth()&&a.getFullYear()===r.getFullYear()?`${a.toLocaleDateString(t,{month:"long"})} on your line`:`Last ${i.length} days on your line`}(t.cells)}</h3>
      <div class="headline"><span class="big">${Tt(a)}</span><span class="cap">on time, 30 days</span></div>
      ${t.cells.length?Z`<div class="grid" role="list" aria-label="Daily on-time percentage">
        ${t.cells.map(e=>Z`<div class="cell ${e.band}" role="listitem"
          title="${At(e.date)}: ${null==e.pct?"no data":`${Tt(e.pct)} on time (${i[e.band]})`}"
          aria-label="${At(e.date)}: ${null==e.pct?"no data":`${Tt(e.pct)} on time, ${i[e.band]}`}">
          <span>${e.day}</span><span class="p">${null==e.pct?"":Math.round(e.pct)}</span></div>`)}
      </div>`:Q}
      <div class="legend" aria-hidden="true">
        ${["good","ok","poor","none"].map(e=>Z`<span class="${e}-t"><i class="sw ${e}"></i>${i[e]}</span>`)}
      </div>
      ${n||r?Z`<div class="bw">
        ${r?Z`<div>Worst day: <strong>${At(r.date)}, ${Tt(r.pct)}</strong></div>`:Z`<div></div>`}
        ${n?Z`<div>Best day: <strong>${At(n.date)}, ${Tt(n.pct)}</strong></div>`:Q}
      </div>`:Q}
    </div>`}}customElements.define("mrc-history",Pt);const qt=e=>{const t=Oe(e);return t?t.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"}):""},Zt=e=>"string"==typeof e&&/^\d{2}:\d{2}$/.test(e);function Wt(e,t){if(!e&&!t)return"";const i=e?Ce(e):"";return Zt(t)&&t!==e?Z`<s>${i}</s> <strong>${Ce(t)}</strong>`:t&&!Zt(t)&&"on time"!==String(t).toLowerCase()?Z`${i} <em>${t}</em>`:i}class Ft extends ce{static properties={dr:{type:Object},state:{type:Object}};static styles=[pe,he,o`
    :host { display: block; }
    .panel { padding: var(--mrc-pad); border-top: 1px solid var(--mrc-divider); display: flex; flex-direction: column; gap: 10px; }
    .head { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 4px 12px; font-weight: 700; }
    .head .deadline { color: var(--mrc-text-2); font-weight: 500; font-size: 0.9em; }
    .bulk, .acts { display: flex; flex-wrap: wrap; gap: 8px; }
    .note { color: var(--mrc-text-2); font-size: calc(0.85rem * var(--mrc-scale)); }
    .error { color: var(--mrc-major-fg); font-weight: 600; font-size: calc(0.9rem * var(--mrc-scale)); }
    .empty { text-align: center; padding: 16px 0; color: var(--mrc-text-2); display: flex; flex-direction: column; align-items: center; gap: 6px; }
    .empty ha-icon { --mdc-icon-size: 32px; color: var(--mrc-ok-fg); }
    .group { display: flex; flex-direction: column; gap: 8px; }
    .group-head { background: none; padding: 6px 0 0; text-transform: none; letter-spacing: 0; flex-wrap: wrap; }
    .claim { background: var(--mrc-surface-2); border-radius: var(--mrc-radius-sm); padding: 4px 12px 12px; display: flex; flex-direction: column; gap: 6px; }
    .sum { display: flex; flex-direction: column; gap: 2px; min-height: var(--mrc-touch); justify-content: center; cursor: pointer; padding-top: 6px; }
    .l1 { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; font-weight: 600; }
    .l1 .chev { margin-left: auto; transition: transform 0.2s; } .chev.open { transform: rotate(180deg); }
    .when { font-variant-numeric: tabular-nums; }
    .delay { font-weight: 800; }
    .delay.minor { color: var(--mrc-warn-fg); } .delay.major { color: var(--mrc-major-fg); } .delay.cancelled { color: var(--mrc-cancel-fg); }
    .l2 { display: flex; gap: 10px; flex-wrap: wrap; color: var(--mrc-text-2); font-size: calc(0.85rem * var(--mrc-scale)); align-items: center; }
    .l2 a { color: var(--mrc-accent); font-weight: 600; display: inline-flex; align-items: center; min-height: var(--mrc-touch); }
    dl { display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; margin: 0; font-size: calc(0.9rem * var(--mrc-scale)); }
    dt { color: var(--mrc-text-2); } dd { margin: 0; }
    ol.stops { margin: 4px 0 0; padding: 0; list-style: none; font-size: calc(0.9rem * var(--mrc-scale)); }
    ol.stops li { display: flex; justify-content: space-between; gap: 8px; padding: 3px 0; border-bottom: 1px solid var(--mrc-divider); }
    li.cancelled { text-decoration: line-through; color: var(--mrc-text-2); }
  `];_details(e){const t=this.state.details[e.key]||{status:"loading",claim:e},i=t.claim||e,a=i.details||null,r=a&&Array.isArray(a.calling_points)?a.calling_points:[],n=!0===i.is_cancelled,o="confirmed"===i.confirmation,s=i.arrival&&"On time"!==i.arrival?Ce(i.arrival):null;return Z`<div role="region" aria-label="Service details">
      ${"loading"===t.status?Z`<div class="note" role="status">Loading service details…</div>`:Q}
      ${"error"===t.status?Z`<div class="error" role="alert">${t.error}</div>`:Q}
      <dl>
        <dt>Status</dt><dd>${o?n?"Confirmed cancellation":"Confirmed against the actual arrival":"Estimated from the live forecast - verify before claiming"}</dd>
        ${i.operator?Z`<dt>Operator</dt><dd>${i.operator}</dd>`:Q}
        ${i.service_id?Z`<dt>Service ID</dt><dd>${i.service_id}</dd>`:Q}
        ${a&&a.platform?Z`<dt>Platform</dt><dd>${a.platform}</dd>`:Q}
        <dt>Departs</dt><dd>${Wt(i.scheduled_departure,a&&a.expected_departure)} from ${i.origin}</dd>
        ${i.scheduled_arrival?Z`<dt>${o&&!n?"Arrived":"Arrives"}</dt>
          <dd>${n?`${Ce(i.scheduled_arrival)} at ${i.destination} (cancelled)`:Z`${Wt(i.scheduled_arrival,s)} at ${i.destination}`}</dd>`:Q}
        ${null==i.delay_minutes||n?Q:Z`<dt>Delay</dt><dd>${i.delay_minutes} min${i.tier?` (${i.tier}+ min band)`:""}</dd>`}
        ${i.delay_reason?Z`<dt>Reason</dt><dd>${i.delay_reason}</dd>`:Q}
        ${i.claim_deadline?Z`<dt>Claim by</dt><dd>${qt(i.claim_deadline)}</dd>`:Q}
      </dl>
      ${r.length?Z`<div class="note" style="margin-top:8px">Calling at</div><ol class="stops">
        ${r.map(e=>Z`<li class="${e.is_cancelled?"cancelled":""}"><span>${e.name}</span><span>${e.is_cancelled?"Cancelled":Wt(e.scheduled,e.expected)}</span></li>`)}</ol>`:"ready"===t.status?Z`<div class="note">Stop details were not recorded for this journey.</div>`:Q}
    </div>`}_row(e,t=!1){const i=this.state,a=i.busy.has(e.key),r=!0===e.is_cancelled,n=r?"Cancelled":null!=e.delay_minutes?`${e.delay_minutes} min late`:"Delayed",o=r?"cancelled":(e.tier||e.delay_minutes||0)>=30?"major":"minor",s=i.expanded.has(e.key),l=function(e){if(!e||"string"!=typeof e)return null;try{const t=new URL(e);return"https:"===t.protocol||"http:"===t.protocol?t.href:null}catch(e){return null}}(e.claim_url);return Z`<div class="claim">
      <div class="sum" role="button" tabindex="0" aria-expanded="${s?"true":"false"}" data-no-gesture
        data-action="dr-details" data-key="${e.key}"
        aria-label="Service details for the ${Ce(e.scheduled_departure)} ${e.origin} to ${e.destination}">
        <div class="l1"><span class="when">${qt(e.date)} ${Ce(e.scheduled_departure)}</span>
          <span>${e.origin} → ${e.destination}</span><span class="delay ${o}">${n}</span>
          <ha-icon class="chev ${s?"open":""}" icon="mdi:chevron-down"></ha-icon></div>
        <div class="l2">${e.operator?Z`<span>${e.operator}</span>`:Q}
          ${"estimated"===e.confirmation?Z`<span class="chip" title="Estimated - verify before claiming">estimated</span>`:Q}
          ${l&&!t?Z`<a href="${l}" target="_blank" rel="noopener noreferrer" data-no-gesture>Claim online</a>`:Q}</div>
      </div>
      ${s?this._details(e):Q}
      ${t?Q:Z`<div class="acts">
        <button class="btn primary" ?disabled="${a}" data-no-gesture data-action="dr-claim" data-key="${e.key}">Mark claimed</button>
        <button class="btn" ?disabled="${a}" data-no-gesture data-action="dr-dismiss" data-key="${e.key}">Dismiss</button></div>`}
    </div>`}_group(e){const t=this.state,i=e.claims,a=e.pending,r=i.length>1,n=i.length+a.length>1,o=i.some(e=>t.busy.has(e.key)),s=i.concat(a).some(e=>t.busy.has(e.key));return Z`<div class="group">
      ${r||n?Z`<div class="group-head"><span style="font-weight:700">${e.origin} → ${e.destination} · ${Ce(e.scheduled_departure)}</span>
        <span class="note">${i.length+a.length} outstanding against this service</span>
        <div class="acts">
          ${r?Z`<button class="btn primary" ?disabled="${o}" data-no-gesture data-action="dr-claim-group" data-group="${e.key}">Claim all (${i.length})</button>`:Q}
          ${n?Z`<button class="btn" ?disabled="${s}" data-no-gesture data-action="dr-dismiss-group" data-group="${e.key}">Dismiss all (${i.length+a.length})</button>`:Q}
        </div></div>`:Q}
      ${i.map(e=>this._row(e))}
      ${a.length?Z`<div class="note">In progress - claimable once the journey has finished:</div>${a.map(e=>this._row(e,!0))}`:Q}
    </div>`}render(){const e=this.dr,t=this.state;if(!e||!e.attrs)return Z`<div class="panel"><div class="empty">Delay Repay sensors not found. Enable "Track Delay Repay claims" in the My Rail Commute integration options.</div></div>`;const i=e.attrs,a=Array.isArray(i.claims)?i.claims:[],r=e.pending||[],n=a.concat(r).some(e=>"estimated"===e.confirmation),o=function(e){return{showClaimAll:e.count>1,showDismissAll:e.count+e.pendingTotal>1,dismissTotal:e.count+e.pendingTotal}}(e);return Z`<div class="panel" role="region" aria-label="Delay Repay claims">
      <div class="head"><span>${e.count} to claim${e.pendingTotal?` · ${e.pendingTotal} in progress`:""}</span>
        ${i.oldest_claim_deadline?Z`<span class="deadline">claim by ${qt(i.oldest_claim_deadline)}</span>`:Q}</div>
      ${o.showClaimAll||o.showDismissAll?Z`<div class="bulk">
        ${o.showClaimAll?Z`<button class="btn primary" ?disabled="${!!t.allBusy}" data-no-gesture data-action="dr-claim-all">Claim all (${e.count})</button>`:Q}
        ${o.showDismissAll?Z`<button class="btn" ?disabled="${!!t.allBusy}" data-no-gesture data-action="dr-dismiss-all">Dismiss all (${o.dismissTotal})</button>`:Q}</div>`:Q}
      ${i.claims_truncated?Z`<div class="note">Showing the latest ${a.length} of ${e.count} journeys.</div>`:Q}
      ${n?Z`<div class="note">Estimated times may differ from the official record - verify before claiming.</div>`:Q}
      ${t.error?Z`<div class="error" role="alert">${t.error}</div>`:Q}
      ${a.length||r.length?Q:Z`<div class="empty"><ha-icon icon="mdi:check-circle-outline"></ha-icon>Nothing to claim - you're all caught up</div>`}
      ${st(a,r).map(e=>this._group(e))}
    </div>`}}customElements.define("mrc-delay-repay",Ft);const Qt=new Set(["scheduled_departure","scheduled","departure","departure_time","std","aimed_departure_time","scheduled departure","expected_departure","expected","estimated","estimated_departure","etd","expected_arrival","expected departure","scheduled_arrival","sta","scheduled arrival","estimated_arrival","eta","estimated arrival","platform","operator","service_operator","is_cancelled","cancelled","is_no_service","no_service","delay_minutes","delay","minutes_late","delay minutes","delay_reason","reason","delay reason","cancel_reason","cancellation_reason","cancel reason","cancellation reason","calling_points","stops","calling_at","calling at","journey_duration","duration","journey_time_approx","service_type","type","train_number","train_id"]),Kt=new Set(["attribution","icon","friendly_name","device_class","unit_of_measurement","supported_features","entity_picture","assumed_state","state_class","editable","options"]);function Yt(e){return e.replace(/[_-]+/g," ").trim().replace(/\b\w/g,e=>e.toUpperCase())}function Gt(e){if(null==e||""===e)return"—";if(Array.isArray(e))return e.length?e.join(", "):"—";if("boolean"==typeof e)return e?"Yes":"No";if("object"==typeof e)try{return JSON.stringify(e)}catch(t){return String(e)}return String(e)}class Vt extends ce{static properties={train:{type:Object},context:{type:Object},variant:{type:String},now:{type:Object},timeZone:{type:String},_copied:{state:!0}};static styles=[pe,he,Ut,o`
    :host { position: fixed; inset: 0; z-index: 9; display: block; }
    .overlay { position: absolute; inset: 0; background: rgba(0, 0, 0, 0.6); display: flex; align-items: flex-end; justify-content: center; padding: 0; }
    @media (min-width: 600px) { .overlay { align-items: center; padding: 24px; } }
    .dialog {
      width: 100%; max-width: 560px; max-height: 92vh; display: flex; flex-direction: column;
      background: var(--mrc-surface); color: var(--mrc-text); border-radius: 20px 20px 0 0; overflow: hidden;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.45);
    }
    @media (min-width: 600px) { .dialog { border-radius: 20px; } }
    .top { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; padding: 18px 20px 6px; }
    .big { font-size: calc(2.6rem * var(--mrc-scale)); font-weight: 800; line-height: 1; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
    .big.cancelled { text-decoration: line-through; text-decoration-thickness: 3px; }
    .top .status { margin-top: 10px; font-size: calc(1.05rem * var(--mrc-scale)); }
    .sub { padding: 0 20px 4px; color: var(--mrc-text-2); font-size: calc(1rem * var(--mrc-scale)); }
    .body { overflow-y: auto; padding: 8px 20px 20px; display: flex; flex-direction: column; gap: 18px; }
    .reason { padding: 10px 14px; border-radius: var(--mrc-radius-sm); background: color-mix(in srgb, var(--tone) var(--mrc-tint), var(--mrc-surface)); border-left: 4px solid var(--tone); font-weight: 600; }
    h4 { margin: 0 0 8px; font-size: calc(0.8rem * var(--mrc-scale)); font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--mrc-text-2); }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; }
    .field { display: flex; flex-direction: column; gap: 2px; text-align: left; padding: 10px 12px; min-height: var(--mrc-touch); border-radius: var(--mrc-radius-sm); background: var(--mrc-surface-2); position: relative; width: 100%; }
    .field .l { font-size: calc(0.78rem * var(--mrc-scale)); color: var(--mrc-text-2); }
    .field .v { font-size: calc(1.05rem * var(--mrc-scale)); font-weight: 700; overflow-wrap: anywhere; }
    .field .copied { position: absolute; top: 8px; right: 10px; display: none; align-items: center; gap: 4px; font-size: 0.75rem; font-weight: 700; color: var(--mrc-ok-fg); }
    .field.is-copied { outline: 2px solid var(--mrc-ok-fg); outline-offset: -2px; }
    .field.is-copied .copied { display: inline-flex; }
    .field .copied ha-icon { --mdc-icon-size: 14px; }
    .field .hint { position: absolute; top: 9px; right: 10px; opacity: 0; transition: opacity 0.15s; color: var(--mrc-text-2); }
    .field:hover .hint, .field:focus-visible .hint { opacity: 1; }
    .field.is-copied .hint { display: none; }
    .field .hint ha-icon { --mdc-icon-size: 14px; }
    .wide { grid-column: 1 / -1; }
    .foot { padding: 8px 20px 16px; display: flex; justify-content: space-between; align-items: center; gap: 8px; border-top: 1px solid var(--mrc-divider); }
    .changed { color: var(--mrc-warn-fg); }
    .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  `];constructor(){super(),this._copied=null,this._copyTimer=null,this._onKey=e=>{if("Escape"===e.key)return e.stopPropagation(),void this._close();"Tab"===e.key&&this._trapFocus(e)}}connectedCallback(){super.connectedCallback(),this._returnFocus=document.activeElement,document.addEventListener("keydown",this._onKey,!0)}firstUpdated(){const e=this.renderRoot.querySelector(".close");e&&e.focus()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this._onKey,!0),this._copyTimer&&(clearTimeout(this._copyTimer),this._copyTimer=null);const e=this._returnFocus;e&&"function"==typeof e.focus&&e.isConnected&&e.focus()}_trapFocus(e){const t=[...this.renderRoot.querySelectorAll("button:not([disabled])")];if(!t.length)return;const i=this.renderRoot.activeElement,a=t[0],r=t[t.length-1];!e.shiftKey||i!==a&&i?e.shiftKey||i!==r||(e.preventDefault(),a.focus()):(e.preventDefault(),r.focus())}_close(){this.dispatchEvent(new CustomEvent("mrc-close",{bubbles:!0,composed:!0}))}_history(){this.dispatchEvent(new CustomEvent("mrc-history",{bubbles:!0,composed:!0}))}async _copy(e,t){const i=String(null==t?"":t).trim();if(!i||"—"===i)return;let a=!1;try{await navigator.clipboard.writeText(i),a=!0}catch(e){}if(!a){const e=document.createElement("textarea");e.value=i,e.style.cssText="position:fixed;opacity:0",document.body.appendChild(e),e.select();try{a=document.execCommand("copy")}catch(e){a=!1}e.remove()}a&&(this._copied=e,this._copyTimer&&clearTimeout(this._copyTimer),this._copyTimer=setTimeout(()=>{this._copied=null,this._copyTimer=null},1600))}_field(e,t,i,a=!1){const r=null==i||""===i?"—":i,n=this._copied===e;return Z`<button class="field ${a?"wide":""} ${n?"is-copied":""}" @click="${()=>this._copy(e,r)}"
      aria-label="${t}: ${r}. Tap to copy.">
      <span class="l">${t}</span><span class="v">${r}</span>
      <span class="hint" aria-hidden="true"><ha-icon icon="mdi:content-copy"></ha-icon></span>
      <span class="copied" aria-hidden="true"><ha-icon icon="mdi:check"></ha-icon>Copied</span></button>`}render(){const e=this.train;if(!e)return Q;const t=this.context||{},i=Ke(e),a=Ye(e),r=ke(e.expected_departure),n=r&&Ce(e.expected_departure)!==Ce(e.scheduled_departure),o=(s=t.rawAttrs||e)?Object.entries(s).filter(([e])=>{const t=e.toLowerCase();return!Qt.has(t)&&!Kt.has(t)}).map(([e,t])=>({key:e,label:Yt(e),value:Gt(t)})):[];var s;const l=t.leaveBy,c=l?it(l.at,this.now):null,d="board"===this.variant,p=e.platform||"",h=[e.operator,t.destLabel?`to ${t.destLabel}`:"",e.journey_duration?je(e.journey_duration):""].filter(Boolean).join(" · "),u=`${Ce(e.scheduled_departure)}${t.originLabel?` ${t.originLabel}`:""}${t.destLabel?` to ${t.destLabel}`:""}`;return Z`
      <div class="overlay ${d?"board":""}" @click="${this._close}">
        <div class="dialog k-${i.kind}" role="dialog" aria-modal="true" aria-label="Train details: ${u}" @click="${e=>e.stopPropagation()}">
          <div class="top">
            <div>
              <div class="big ${e.is_cancelled?"cancelled":""}">${Ce(e.scheduled_departure)}</div>
              <div class="status"><ha-icon icon="${i.icon}"></ha-icon><span>${i.label}${p?` · Plat ${p}`:""}</span></div>
            </div>
            <button class="btn icon close" @click="${this._close}" title="Close" aria-label="Close"><ha-icon icon="mdi:close"></ha-icon></button>
          </div>
          <div class="sub">${h}${t.originLabel?Z`<br>${t.originLabel}${t.destLabel?` → ${t.destLabel}`:""}`:Q}</div>
          <div class="body">
            ${a?Z`<div class="reason">${a}</div>`:Q}
            <div class="grid">
              ${this._field("sd","Scheduled departure",Ce(e.scheduled_departure))}
              ${this._field("ed","Expected departure",r?Ce(e.expected_departure):e.expected_departure||"—")}
              ${e.scheduled_arrival?this._field("sa","Scheduled arrival",Ce(e.scheduled_arrival)):Q}
              ${e.estimated_arrival?this._field("ea","Estimated arrival",Ce(e.estimated_arrival)):Q}
              ${this._field("pl","Platform",p||"—")}
              ${e.platform_changed&&e.previous_platform?this._field("pp","Previous platform",e.previous_platform):Q}
              ${this._field("op","Operator",e.operator||"—")}
              ${e.service_type?this._field("st","Service type",e.service_type):Q}
              ${e.journey_duration?this._field("jt","Journey time",`${je(e.journey_duration)}${e.journey_time_approx?" (approx)":""}`):Q}
              ${n?this._field("dl","Delay",`${e.delay_minutes||"—"} min`):Q}
            </div>
            ${e.calling_points&&e.calling_points.length?Z`<div><h4>Calling at</h4>
              <div class="grid">${this._field("cp",`${e.calling_points.length} stops`,e.calling_points.join(", "),!0)}</div></div>`:Q}
            ${l?Z`<div><h4>Leave by</h4><div class="grid">
              ${this._field("lb","Leave by",`${l.confirmed?"":"~"}${tt(l.at,this.timeZone)}${c>0?` (${at(c)})`:" (passed)"}`)}
              ${null!=l.travelMinutes?this._field("lt","Travel time",`${l.travelMinutes} min (${"live"===l.source?"live":"fixed"})`):Q}
              ${null!=l.bufferMinutes?this._field("lbf","Buffer",`${l.bufferMinutes} min`):Q}
              ${l.departureTime?this._field("lbd","Based on departure",`${l.departureTime}${l.confirmed?"":" (scheduled, no new time given)"}`):Q}
            </div></div>`:Q}
            ${o.length?Z`<div><h4>Additional information</h4><div class="grid">
              ${o.map(e=>this._field(`x-${e.key}`,e.label,e.value))}</div></div>`:Q}
          </div>
          ${t.hasHistory?Z`<div class="foot"><button class="btn" @click="${this._history}"><ha-icon icon="mdi:chart-line"></ha-icon>View sensor history</button></div>`:Q}
          <div class="sr" role="status" aria-live="polite">${this._copied?"Copied to clipboard":""}</div>
        </div>
      </div>`}}customElements.define("mrc-dialog",Vt);customElements.define("my-rail-commute-card-editor",class extends ce{static get properties(){return{hass:{type:Object},_config:{type:Object}}}static get styles(){return o`
      .card-config {
        padding: 16px;
      }

      .option {
        margin-bottom: 16px;
      }

      .option-label {
        font-weight: 500;
        margin-bottom: 4px;
      }

      .section-header {
        font-size: 1.1rem;
        font-weight: 600;
        margin: 24px 0 12px 0;
        padding-bottom: 8px;
        border-bottom: 1px solid var(--divider-color);
      }

      .section-header:first-child {
        margin-top: 0;
      }

      ha-textfield {
        width: 100%;
      }

      .native-select-label {
        display: block;
        font-size: 0.75rem;
        color: var(--secondary-text-color);
        margin-bottom: 4px;
      }

      .native-select-container {
        position: relative;
        width: 100%;
      }

      .native-select-container select {
        width: 100%;
        height: 56px;
        padding: 0 36px 0 16px;
        border: 1px solid var(--divider-color, rgba(0,0,0,0.38));
        border-radius: 4px;
        background: transparent;
        color: var(--primary-text-color);
        font-size: 1rem;
        font-family: inherit;
        cursor: pointer;
        -webkit-appearance: none;
        appearance: none;
        box-sizing: border-box;
      }

      .native-select-container select:hover {
        border-color: var(--primary-text-color);
      }

      .native-select-container select:focus {
        outline: none;
        border-color: var(--primary-color);
        border-width: 2px;
        padding: 0 35px 0 15px;
      }

      .native-select-container::after {
        content: '';
        position: absolute;
        right: 13px;
        top: 50%;
        transform: translateY(-50%);
        width: 0;
        height: 0;
        border-left: 5px solid transparent;
        border-right: 5px solid transparent;
        border-top: 6px solid var(--secondary-text-color, rgba(0,0,0,0.54));
        pointer-events: none;
      }

      .switches {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .switch-row {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 0;
      }

      .switch-label {
        flex: 1;
        cursor: pointer;
        color: var(--primary-text-color);
      }

      .info {
        font-size: 0.9rem;
        color: var(--secondary-text-color);
        margin-top: 4px;
      }
    `}_labelClicked(e){e.currentTarget.parentElement?.querySelector("ha-switch")?.click()}setConfig(e){this._config={...e},this.requestUpdate()}set hass(e){this._hass=e,this.requestUpdate()}get hass(){return this._hass}_filterSummaryEntities(e){const t=this._hass.states[e.entity_id];if("my_rail_commute"===t?.attributes?.integration)return!0;const i=e.entity_id.toLowerCase();return i.endsWith("_summary")||i.includes("commute")||i.includes("rail")||i.includes("train")}render(){return this._hass&&this._config?Z`
      <div class="card-config">
        <!-- Basic Configuration -->
        <div class="section-header">Basic Configuration</div>

        <div class="option">
          <ha-entity-picker
            label="Summary Entity (Required)"
            .hass=${this._hass}
            .value=${this._config.entity||""}
            .includeDomains=${["sensor"]}
            .entityFilter=${this._filterSummaryEntities.bind(this)}
            @value-changed=${this._entityChanged}
            allow-custom-entity
          ></ha-entity-picker>
          <div class="info">Select your My Rail Commute summary sensor (from my_rail_commute integration)</div>
        </div>

        <div class="option">
          <ha-textfield
            label="Title (Optional)"
            .value=${this._config.title||""}
            @input=${this._titleChanged}
          ></ha-textfield>
        </div>

        <!-- View & Display -->
        <div class="section-header">View & Display</div>

        <div class="option">
          <span class="native-select-label">View Mode</span>
          <div class="native-select-container">
            <select @change=${this._viewChanged}>
              <option value="full" ?selected=${"full"===(this._config.view||"full")}>Full View</option>
              <option value="compact" ?selected=${"compact"===(this._config.view||"full")}>Compact View</option>
              <option value="next-only" ?selected=${"next-only"===(this._config.view||"full")}>Next Train Only</option>
              <option value="board" ?selected=${"board"===(this._config.view||"full")}>Departure Board</option>
            </select>
          </div>
          <div class="info">Choose how to display train information</div>
        </div>

        <div class="option">
          <span class="native-select-label">Theme</span>
          <div class="native-select-container">
            <select @change=${this._themeChanged}>
              <option value="auto" ?selected=${"auto"===(this._config.theme||"auto")}>Auto (Follow HA Theme)</option>
              <option value="light" ?selected=${"light"===(this._config.theme||"auto")}>Light</option>
              <option value="dark" ?selected=${"dark"===(this._config.theme||"auto")}>Dark</option>
            </select>
          </div>
        </div>

        <div class="option">
          <span class="native-select-label">Font Size</span>
          <div class="native-select-container">
            <select @change=${this._fontSizeChanged}>
              <option value="small" ?selected=${"small"===(this._config.font_size||"medium")}>Small</option>
              <option value="medium" ?selected=${"medium"===(this._config.font_size||"medium")}>Medium</option>
              <option value="large" ?selected=${"large"===(this._config.font_size||"medium")}>Large</option>
            </select>
          </div>
        </div>

        <!-- Display Options -->
        <div class="section-header">Display Options</div>

        <div class="switches">
          <div class="switch-row">
            <ha-switch
              .checked=${!1!==this._config.show_header}
              @change=${this._toggleChanged("show_header")}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Card Header</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${!1!==this._config.show_route}
              @change=${this._toggleChanged("show_route")}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Route Information</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${!0===this._config.show_last_updated}
              @change=${this._toggleChanged("show_last_updated")}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Last Updated Time</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${!1!==this._config.show_platform}
              @change=${this._toggleChanged("show_platform")}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Platform Numbers</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${!1!==this._config.show_operator}
              @change=${this._toggleChanged("show_operator")}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Train Operator</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${!0===this._config.show_calling_points}
              @change=${this._toggleChanged("show_calling_points")}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Calling Points</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${!1!==this._config.show_delay_reason}
              @change=${this._toggleChanged("show_delay_reason")}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Delay Reasons</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${!0===this._config.show_journey_time}
              @change=${this._toggleChanged("show_journey_time")}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Journey Time</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${!1!==this._config.status_icons}
              @change=${this._toggleChanged("status_icons")}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Status Icons</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${!0===this._config.compact_height}
              @change=${this._toggleChanged("compact_height")}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Compact Height Mode</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${!1!==this._config.show_animations}
              @change=${this._toggleChanged("show_animations")}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Animations</span>
          </div>

          ${this._isMultiDestinationSensor()?Z`
            <div class="switch-row">
              <ha-switch
                .checked=${!1!==this._config.group_by_destination}
                @change=${this._toggleChanged("group_by_destination")}
              ></ha-switch>
              <span class="switch-label" @click=${this._labelClicked}>Group Trains by Destination</span>
            </div>
          `:""}

          ${this._isMultiLegSensor()?Z`
            <div class="switch-row">
              <ha-switch
                .checked=${!1!==this._config.show_connection_details}
                @change=${this._toggleChanged("show_connection_details")}
              ></ha-switch>
              <span class="switch-label" @click=${this._labelClicked}>Show Connection Details</span>
            </div>

            <div class="switch-row">
              <ha-switch
                .checked=${!1!==this._config.show_non_catchable_indicator}
                @change=${this._toggleChanged("show_non_catchable_indicator")}
              ></ha-switch>
              <span class="switch-label" @click=${this._labelClicked}>Show Non-Catchable Train Indicator</span>
            </div>
          `:""}

        </div>

        <!-- Filtering Options -->
        <div class="section-header">Filtering Options</div>

        <div class="switches">
          <div class="switch-row">
            <ha-switch
              .checked=${!0===this._config.hide_on_time_trains}
              @change=${this._toggleChanged("hide_on_time_trains")}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Hide On-Time Trains</span>
          </div>
        </div>

        <div class="option">
          <ha-textfield
            label="Minimum Delay to Show (minutes)"
            type="number"
            min="0"
            .value=${this._config.min_delay_to_show||0}
            @input=${this._minDelayChanged}
          ></ha-textfield>
          <div class="info">Only show trains delayed by at least this many minutes (0 = show all)</div>
        </div>

        <div class="option">
          <ha-textfield
            label="Max Calling Points to Display"
            type="number"
            min="1"
            max="20"
            .value=${this._config.max_calling_points||3}
            @input=${this._maxCallingPointsChanged}
          ></ha-textfield>
        </div>

        <!-- Historical Reliability -->
        <div class="section-header">Historical Reliability</div>

        <div class="switches">
          <div class="switch-row">
            <ha-switch
              .checked=${!0===this._config.show_history_panel}
              @change=${this._toggleChanged("show_history_panel")}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show History Panel</span>
          </div>
        </div>

        <div class="info">When enabled, a chart-line button appears in the footer. Tap it to expand a panel showing on-time % KPIs and a colour-coded day-by-day timeline.</div>

        ${this._config.show_history_panel?Z`
          <div class="option" style="margin-top: 12px;">
            <span class="native-select-label">History Window</span>
            <div class="native-select-container">
              <select @change=${this._historyDaysChanged}>
                <option value="7" ?selected=${7===(this._config.history_days||7)}>Last 7 days</option>
                <option value="14" ?selected=${14===(this._config.history_days||7)}>Last 14 days</option>
                <option value="30" ?selected=${30===(this._config.history_days||7)}>Last 30 days</option>
              </select>
            </div>
            <div class="info">Number of days shown in the day-by-day timeline.</div>
          </div>
        `:""}

        <!-- Delay Repay -->
        <div class="section-header">Delay Repay</div>

        <div class="switches">
          <div class="switch-row">
            <ha-switch
              .checked=${!0===this._config.show_delay_repay}
              @change=${this._toggleChanged("show_delay_repay")}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Delay Repay Claims</span>
          </div>
        </div>

        <div class="info">When enabled, a cash-refund button with a badge appears in the footer, and late or cancelled trains get a "Claim" chip. Tap the button to review unclaimed journeys and mark them claimed or dismissed. Requires "Track Delay Repay claims" to be turned on in the integration options.</div>

        <!-- Leave By -->
        <div class="section-header">Leave By</div>

        <div class="switches">
          <div class="switch-row">
            <ha-switch
              .checked=${!0===this._config.show_leave_by}
              @change=${this._toggleChanged("show_leave_by")}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Leave By times</span>
          </div>
        </div>

        <div class="info">When enabled, a banner shows when you need to leave for the next train you can catch, with a countdown, and each train gets a "Leave by" chip. Requires "Leave by" to be turned on in the integration options.</div>

        <!-- Advanced Options -->
        <div class="section-header">Advanced Options</div>

        <div class="option">
          <ha-entity-picker
            label="Status Sensor (Optional)"
            .hass=${this._hass}
            .value=${this._config.status_entity||""}
            .includeDomains=${["sensor"]}
            @value-changed=${this._statusEntityChanged}
            allow-custom-entity
          ></ha-entity-picker>
          <div class="info">Sensor whose state drives the disruption banner. Expected states: Normal, Minor Delays, Major Delays, Severe Disruption, Critical. Auto-discovered from the summary entity name if not set.</div>
        </div>

        <div class="switches">
          <div class="switch-row">
            <ha-switch
              .checked=${!0===this._config.only_show_disrupted}
              @change=${this._toggleChanged("only_show_disrupted")}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Only Show When Disrupted</span>
          </div>
        </div>

        <div class="option">
          <ha-textfield
            label="Auto Refresh Interval (seconds)"
            type="number"
            min="10"
            max="600"
            .value=${this._config.refresh_interval||60}
            @input=${this._refreshIntervalChanged}
          ></ha-textfield>
        </div>

        <!-- Tap Actions -->
        <div class="section-header">Interaction</div>

        <div class="option">
          <span class="native-select-label">Tap Action</span>
          <div class="native-select-container">
            <select @change=${this._tapActionChanged}>
              <option value="more-info" ?selected=${"more-info"===(this._config.tap_action?.action||"more-info")}>Show More Info</option>
              <option value="train-details" ?selected=${"train-details"===(this._config.tap_action?.action||"more-info")}>Train Details</option>
              <option value="url" ?selected=${"url"===(this._config.tap_action?.action||"more-info")}>Open URL</option>
              <option value="navigate" ?selected=${"navigate"===(this._config.tap_action?.action||"more-info")}>Navigate</option>
              <option value="none" ?selected=${"none"===(this._config.tap_action?.action||"more-info")}>None</option>
            </select>
          </div>
        </div>

        ${"url"===this._config.tap_action?.action?Z`
          <div class="option">
            <ha-textfield
              label="URL Path"
              .value=${this._config.tap_action?.url_path||""}
              @input=${this._urlPathChanged}
            ></ha-textfield>
          </div>
        `:""}

        ${"navigate"===this._config.tap_action?.action?Z`
          <div class="option">
            <ha-textfield
              label="Navigation Path"
              .value=${this._config.tap_action?.navigation_path||""}
              @input=${this._navigationPathChanged}
            ></ha-textfield>
          </div>
        `:""}

        <div class="option">
          <span class="native-select-label">Hold Action</span>
          <div class="native-select-container">
            <select @change=${this._holdActionChanged}>
              <option value="refresh" ?selected=${"refresh"===(this._config.hold_action?.action||"refresh")}>Refresh Data</option>
              <option value="more-info" ?selected=${"more-info"===(this._config.hold_action?.action||"refresh")}>Show More Info</option>
              <option value="none" ?selected=${"none"===(this._config.hold_action?.action||"refresh")}>None</option>
            </select>
          </div>
        </div>
      </div>
    `:Z``}_entityChanged(e){if(!this._config||!this._hass)return;const t=e.detail.value??"";t!==(this._config.entity??"")&&(this._config={...this._config,entity:t},this._fireConfigChanged())}_titleChanged(e){this._config&&this._hass&&(this._config={...this._config,title:e.target.value},this._fireConfigChanged())}_viewChanged(e){this._config&&this._hass&&(this._config={...this._config,view:e.target.value},this._fireConfigChanged())}_themeChanged(e){this._config&&this._hass&&(this._config={...this._config,theme:e.target.value},this._fireConfigChanged())}_fontSizeChanged(e){this._config&&this._hass&&(this._config={...this._config,font_size:e.target.value},this._fireConfigChanged())}_toggleChanged(e){return t=>{this._config&&this._hass&&(this._config={...this._config,[e]:t.target.checked},this._fireConfigChanged())}}_minDelayChanged(e){if(!this._config||!this._hass)return;const t=parseInt(e.target.value,10)||0;this._config={...this._config,min_delay_to_show:t},this._fireConfigChanged()}_maxCallingPointsChanged(e){if(!this._config||!this._hass)return;const t=parseInt(e.target.value,10)||3;this._config={...this._config,max_calling_points:t},this._fireConfigChanged()}_statusEntityChanged(e){this._config&&this._hass&&(this._config={...this._config,status_entity:e.detail.value},this._fireConfigChanged())}_refreshIntervalChanged(e){if(!this._config||!this._hass)return;const t=parseInt(e.target.value,10)||60;this._config={...this._config,refresh_interval:t},this._fireConfigChanged()}_tapActionChanged(e){this._config&&this._hass&&(this._config={...this._config,tap_action:{action:e.target.value}},this._fireConfigChanged())}_urlPathChanged(e){this._config&&this._hass&&(this._config={...this._config,tap_action:{...this._config.tap_action,url_path:e.target.value}},this._fireConfigChanged())}_navigationPathChanged(e){this._config&&this._hass&&(this._config={...this._config,tap_action:{...this._config.tap_action,navigation_path:e.target.value}},this._fireConfigChanged())}_holdActionChanged(e){this._config&&this._hass&&(this._config={...this._config,hold_action:{action:e.target.value}},this._fireConfigChanged())}_historyDaysChanged(e){this._config&&this._hass&&(this._config={...this._config,history_days:parseInt(e.target.value,10)},this._fireConfigChanged())}_isMultiDestinationSensor(){if(!this._hass||!this._config?.entity)return!1;const e=this._hass.states[this._config.entity];return!0===e?.attributes?.multi_destination}_isMultiLegSensor(){if(!this._hass||!this._config?.entity)return!1;const e=this._hass.states[this._config.entity];return!0===e?.attributes?.is_multi_leg}_fireConfigChanged(){const e=new CustomEvent("config-changed",{detail:{config:this._config},bubbles:!0,composed:!0});this.dispatchEvent(e)}});const Xt=o`
  :host {
    --status-on-time: var(--custom-on-time-color, #4caf50);
    --status-minor-delay: var(--custom-minor-delay-color, #ff9800);
    --status-major-delay: var(--custom-major-delay-color, #f44336);
    --status-cancelled: var(--custom-cancelled-color, #d32f2f);
    --status-no-service: var(--custom-no-service-color, #9e9e9e);
    --status-unknown: #9e9e9e;

    --card-padding: 16px;
    --row-padding: 12px;
    --border-radius: 8px;

    display: block;
  }

  ha-card {
    padding: 0;
    overflow: hidden;
    position: relative;
  }

  /* ==================== HEADER ==================== */

  .card-header {
    padding: var(--card-padding);
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
    background: var(--card-background-color, #fff);
  }

  .header-content {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 1.2rem;
    font-weight: 500;
  }

  .header-title {
    flex: 1;
  }

  .route {
    margin-top: 4px;
    font-size: 0.9rem;
    color: var(--secondary-text-color, #757575);
  }

  .return-toggle {
    background: none;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 50%;
    width: 32px;
    height: 32px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color, #757575);
    padding: 0;
    margin-left: auto;
    flex-shrink: 0;
    transition: background 0.2s, color 0.2s, border-color 0.2s;
  }

  .return-toggle:hover {
    background: var(--secondary-background-color, #f5f5f5);
  }

  .return-toggle.active {
    background: var(--primary-color, #03a9f4);
    color: #fff;
    border-color: var(--primary-color, #03a9f4);
  }

  /* ==================== DISRUPTION BANNER ==================== */

  .disruption-banner {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px var(--card-padding);
    background: var(--status-major-delay);
    color: #fff;
    font-size: 0.9rem;
    font-weight: 500;
    border-left: 4px solid rgba(0, 0, 0, 0.25);
    transition: filter 0.15s ease;
  }

  .disruption-banner.disruption-minor {
    background: var(--status-minor-delay);
    border-left-color: rgba(0, 0, 0, 0.2);
  }

  .disruption-banner.disruption-major {
    background: #e65100;
    border-left-color: rgba(0, 0, 0, 0.25);
  }

  .disruption-banner.disruption-severe {
    background: var(--status-major-delay);
    border-left-color: rgba(0, 0, 0, 0.25);
  }

  .disruption-banner.disruption-critical {
    background: #7f0000;
    border-left-color: rgba(0, 0, 0, 0.35);
  }

  .disruption-banner.disruption-clickable {
    cursor: pointer;
  }

  .disruption-banner.disruption-clickable:hover {
    filter: brightness(1.1);
  }

  .disruption-icon {
    --mdc-icon-size: 22px;
    color: #fff;
    flex-shrink: 0;
  }

  .disruption-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .disruption-label {
    font-weight: 600;
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 0.4px;
  }

  .disruption-message {
    font-size: 0.82rem;
    font-weight: 400;
    opacity: 0.9;
  }

  .disruption-chevron {
    --mdc-icon-size: 18px;
    color: rgba(255, 255, 255, 0.75);
    flex-shrink: 0;
  }

  ha-card.departure-board .disruption-banner {
    background: #b71c1c;
    color: #ffcc00;
    font-family: 'Courier New', Courier, monospace;
    letter-spacing: 1px;
    border-left-color: rgba(0, 0, 0, 0.4);
  }

  ha-card.departure-board .disruption-banner.disruption-minor {
    background: #e65100;
    color: #ffcc00;
  }

  ha-card.departure-board .disruption-banner.disruption-major {
    background: #bf360c;
    color: #ffcc00;
  }

  ha-card.departure-board .disruption-banner.disruption-severe {
    background: #b71c1c;
    color: #ffcc00;
  }

  ha-card.departure-board .disruption-banner.disruption-critical {
    background: #4a0000;
    color: #ffcc00;
  }

  ha-card.departure-board .disruption-icon {
    color: #ffcc00;
  }

  ha-card.departure-board .disruption-chevron {
    color: rgba(255, 204, 0, 0.7);
  }

  /* ==================== CONTENT ==================== */

  .card-content {
    padding: 0;
  }

  /* ==================== DESTINATION GROUPS (multi-destination mode) ==================== */

  .destination-group {
    border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }

  .destination-group:first-child {
    border-top: none;
  }

  .destination-group-header {
    display: flex;
    align-items: center;
    padding: 8px var(--card-padding) 4px;
    gap: 6px;
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--secondary-text-color, #757575);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
    border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.08));
  }

  .destination-group-header .dest-arrow {
    opacity: 0.5;
    font-size: 0.9rem;
  }

  .destination-group-header .dest-name {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .destination-group-header .dest-status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
    background: var(--status-on-time, #4caf50);
  }

  .destination-group-header .dest-status-dot.status-critical,
  .destination-group-header .dest-status-dot.status-severe {
    background: var(--status-cancelled, #d32f2f);
  }

  .destination-group-header .dest-status-dot.status-major {
    background: var(--status-major-delay, #f44336);
  }

  .destination-group-header .dest-status-dot.status-minor {
    background: var(--status-minor-delay, #ff9800);
  }

  .destination-group-header .dest-status-dot.status-normal {
    background: var(--status-on-time, #4caf50);
  }

  /* ==================== MULTI-LEG JOURNEYS ==================== */

  .leg-group-header .dest-arrow {
    font-weight: 700;
    opacity: 0.7;
  }

  .connection-row {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 10px var(--card-padding);
    font-size: 0.85rem;
    background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
    border-top: 1px dashed var(--divider-color, rgba(0, 0, 0, 0.15));
    border-bottom: 1px dashed var(--divider-color, rgba(0, 0, 0, 0.15));
  }

  .connection-icon {
    flex-shrink: 0;
    --mdc-icon-size: 20px;
  }

  .connection-content {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .connection-station {
    font-weight: 600;
    color: var(--primary-text-color, #212121);
  }

  .connection-detail,
  .connection-summary {
    font-size: 0.8rem;
    color: var(--secondary-text-color, #757575);
  }

  .connection-row.connection-normal .connection-icon,
  .connection-row.connection-normal .connection-station {
    color: var(--status-on-time, #4caf50);
  }

  .connection-row.connection-minor .connection-icon,
  .connection-row.connection-minor .connection-station {
    color: var(--status-minor-delay, #ff9800);
  }

  .connection-row.connection-major .connection-icon,
  .connection-row.connection-major .connection-station {
    color: var(--status-major-delay, #f44336);
  }

  .connection-row.connection-critical .connection-icon,
  .connection-row.connection-critical .connection-station {
    color: var(--status-cancelled, #d32f2f);
  }

  /* ==================== LEAVE BY ==================== */

  .leave-by-banner {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px 10px;
    padding: 10px var(--card-padding);
    background: var(--secondary-background-color, #f5f5f5);
    color: var(--primary-text-color, #212121);
    border-left: 4px solid var(--primary-color, #03a9f4);
  }

  .leave-by-banner ha-icon {
    --mdc-icon-size: 20px;
    color: var(--primary-color, #03a9f4);
  }

  .leave-by-banner strong {
    font-size: 1.1em;
  }

  .leave-by-countdown {
    margin-left: 6px;
    color: var(--secondary-text-color, #757575);
  }

  .leave-by-banner.soon {
    border-left-color: var(--status-minor-delay, #ff9800);
  }

  .leave-by-banner.soon ha-icon,
  .leave-by-banner.soon .leave-by-countdown {
    color: var(--status-minor-delay, #ff9800);
  }

  .leave-by-banner.now {
    border-left-color: var(--status-major-delay, #f44336);
  }

  .leave-by-banner.now ha-icon,
  .leave-by-banner.now .leave-by-countdown {
    color: var(--status-major-delay, #f44336);
    font-weight: 600;
  }

  .leave-by-chip {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    margin-left: 6px;
    padding: 1px 8px;
    border: 1px solid var(--primary-color, #03a9f4);
    border-radius: 10px;
    color: var(--primary-color, #03a9f4);
    font-size: 0.7rem;
    font-weight: 600;
    line-height: 1.4;
    white-space: nowrap;
    vertical-align: middle;
  }

  .leave-by-chip ha-icon {
    --mdc-icon-size: 12px;
  }

  .leave-by-chip.estimated {
    border-style: dashed;
  }

  .leave-by-chip.passed {
    opacity: 0.55;
    text-decoration: line-through;
  }

  .next-train-leave-by {
    margin-top: 6px;
  }

  .not-catchable-badge {
    margin-left: 4px;
    opacity: 0.7;
    font-size: 0.8em;
  }

  .journey-infeasible-banner {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px var(--card-padding);
    background: var(--status-cancelled, #d32f2f);
    color: #fff;
    font-size: 0.9rem;
    font-weight: 500;
  }

  .journey-infeasible-banner ha-icon {
    --mdc-icon-size: 22px;
    color: #fff;
    flex-shrink: 0;
  }

  .board-leg-label {
    padding: 6px var(--card-padding) 2px;
    font-size: 0.75rem;
    font-weight: 600;
    opacity: 0.7;
    text-transform: uppercase;
  }

  .board-row.board-connection-row {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px var(--card-padding);
    font-size: 0.8rem;
    background: rgba(255, 255, 255, 0.04);
    cursor: default;
  }

  .board-row.board-connection-row .connection-icon {
    --mdc-icon-size: 16px;
  }

  .board-row.board-connection-row.connection-normal .connection-icon {
    color: var(--status-on-time, #4caf50);
  }

  .board-row.board-connection-row.connection-minor .connection-icon {
    color: var(--status-minor-delay, #ff9800);
  }

  .board-row.board-connection-row.connection-major .connection-icon {
    color: var(--status-major-delay, #f44336);
  }

  .board-row.board-connection-row.connection-critical .connection-icon {
    color: var(--status-cancelled, #d32f2f);
  }

  /* ==================== FULL VIEW ==================== */

  .train-row {
    padding: var(--row-padding) var(--card-padding);
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
    cursor: pointer;
    transition: background-color 0.2s ease;
  }

  .train-row:hover {
    background-color: var(--secondary-background-color, #f5f5f5);
  }

  .train-row:last-child {
    border-bottom: none;
  }

  .train-main {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 4px;
  }

  .train-time {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 0 0 auto;
  }

  .train-time ha-icon {
    --mdc-icon-size: 20px;
    color: var(--secondary-text-color, #757575);
  }

  .time {
    font-size: 1.5rem;
    font-weight: 500;
    color: var(--primary-text-color, #212121);
  }

  .expected-time {
    font-size: 1rem;
    color: var(--status-minor-delay);
    margin-left: 4px;
    min-width: 3.5rem;
  }

  .train-destination {
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--primary-text-color, #212121);
    flex: 1 1 auto;
  }

  .train-platform {
    font-size: 0.9rem;
    color: var(--secondary-text-color, #757575);
    flex: 0 0 auto;
  }

  .train-status {
    font-size: 0.9rem;
    font-weight: 500;
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .train-details {
    margin-left: 32px;
    font-size: 0.85rem;
    color: var(--secondary-text-color, #757575);
  }

  .operator {
    font-weight: 500;
  }

  .delay-reason {
    margin-top: 4px;
    font-style: italic;
    color: var(--status-minor-delay);
  }

  .calling-points {
    margin-top: 4px;
  }

  .journey-time {
    margin-top: 4px;
    font-size: 0.8rem;
  }

  /* ==================== STATUS COLORS ==================== */

  .train-row.on-time .train-status {
    color: var(--status-on-time);
  }

  .train-row.minor-delay .train-status {
    color: var(--status-minor-delay);
  }

  .train-row.major-delay .train-status {
    color: var(--status-major-delay);
  }

  .train-row.cancelled {
    opacity: 0.6;
  }

  .train-row.cancelled .train-status {
    color: var(--status-cancelled);
  }

  .train-row.cancelled .time {
    text-decoration: line-through;
  }

  .train-row.no-service {
    opacity: 0.6;
  }

  .train-row.no-service .train-status {
    color: var(--status-no-service);
  }

  /* ==================== COMPACT VIEW ==================== */

  .card-content.compact {
    padding: 8px 0;
  }

  .train-row-compact {
    display: grid;
    grid-template-columns: 60px 1fr 70px;
    align-items: center;
    padding: 8px var(--card-padding);
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
    cursor: pointer;
    transition: background-color 0.2s ease;
  }

  .train-row-compact.with-destination {
    grid-template-columns: 60px 1fr 90px 70px;
  }

  .train-row-compact:hover {
    background-color: var(--secondary-background-color, #f5f5f5);
  }

  .train-row-compact:last-child {
    border-bottom: none;
  }

  .train-row-compact .time {
    font-size: 1.1rem;
    font-weight: 500;
  }

  .train-row-compact .dest {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--primary-text-color, #212121);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .train-row-compact .platform {
    font-size: 0.9rem;
    color: var(--secondary-text-color, #757575);
    text-align: center;
  }

  .train-row-compact .status {
    font-size: 0.9rem;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 4px;
  }

  .train-row-compact .status .status-icon {
    display: flex;
    align-items: center;
    line-height: 1;
  }

  .train-row-compact .status .delay-text {
    display: flex;
    align-items: center;
    line-height: 1;
  }

  .train-row-compact.on-time .status {
    color: var(--status-on-time);
  }

  .train-row-compact.minor-delay .status {
    color: var(--status-minor-delay);
  }

  .train-row-compact.major-delay .status {
    color: var(--status-major-delay);
  }

  .train-row-compact.cancelled .status {
    color: var(--status-cancelled);
  }

  .train-row-compact.cancelled .time {
    text-decoration: line-through;
    opacity: 0.6;
  }

  .train-row-compact.no-service .status {
    color: var(--status-no-service);
  }

  .train-row-compact.no-service .time {
    opacity: 0.6;
  }

  /* ==================== NEXT-ONLY VIEW ==================== */

  .card-content.next-only {
    padding: var(--card-padding);
    text-align: center;
    min-height: 200px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .next-train-time {
    font-size: 3rem;
    font-weight: 700;
    margin: 16px 0;
    color: var(--primary-text-color, #212121);
  }

  .next-train-destination {
    font-size: 1.3rem;
    font-weight: 600;
    color: var(--primary-text-color, #212121);
    margin-top: -4px;
  }

  .next-train-expected {
    font-size: 1rem;
    color: var(--status-minor-delay);
    margin-bottom: 16px;
  }

  .next-train-platform {
    font-size: 1.3rem;
    font-weight: 500;
    margin: 12px 0;
    color: var(--primary-text-color, #212121);
  }

  .next-train-status {
    font-size: 1.2rem;
    font-weight: 500;
    margin: 12px 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .next-train-status.on-time {
    color: var(--status-on-time);
  }

  .next-train-status.minor-delay {
    color: var(--status-minor-delay);
  }

  .next-train-status.major-delay {
    color: var(--status-major-delay);
  }

  .next-train-status.cancelled {
    color: var(--status-cancelled);
  }

  .next-train-status.no-service {
    color: var(--status-no-service);
  }

  .next-train-operator {
    font-size: 1rem;
    color: var(--secondary-text-color, #757575);
    margin: 12px 0;
  }

  .next-train-calling {
    margin-top: 16px;
    font-size: 0.9rem;
    text-align: left;
    padding: 12px;
    background: var(--secondary-background-color, #f5f5f5);
    border-radius: var(--border-radius);
    color: var(--primary-text-color, #212121);
  }

  .next-train-calling strong {
    display: block;
    margin-bottom: 8px;
  }

  .next-train-journey-time {
    font-size: 1rem;
    color: var(--secondary-text-color, #757575);
    margin: 8px 0;
  }

  /* ==================== DEPARTURE BOARD VIEW ==================== */

  ha-card.departure-board {
    background: #1a1a1a;
    color: #ffcc00;
    font-family: 'Courier New', Courier, monospace;
  }

  .board-header {
    padding: var(--card-padding);
    font-size: 1.2rem;
    font-weight: 700;
    text-align: center;
    border-bottom: 2px solid #333;
    letter-spacing: 2px;
  }

  .board-content {
    padding: 0;
  }

  .board-table {
    display: table;
    width: 100%;
    border-collapse: collapse;
  }

  .board-row {
    display: table-row;
  }

  .board-row > span {
    display: table-cell;
    padding: 8px 12px;
    border-bottom: 1px solid #333;
    vertical-align: middle;
  }

  .board-header-row {
    font-weight: 700;
    border-bottom: 2px solid #ffcc00;
  }

  .board-header-row > span {
    border-bottom: 2px solid #ffcc00;
  }

  .board-row:not(.board-header-row) {
    cursor: pointer;
    transition: background-color 0.2s ease;
  }

  .board-row:not(.board-header-row):hover {
    background-color: #252525;
  }

  .col-time {
    width: 20%;
  }

  .col-dest {
    width: 40%;
  }

  .col-plat {
    width: 15%;
    text-align: center;
  }

  .col-status {
    width: 25%;
  }

  .board-row.cancelled {
    opacity: 0.5;
    text-decoration: line-through;
  }

  .board-row.no-service {
    opacity: 0.5;
  }

  .board-row.major-delay .col-status {
    animation: flash 1s infinite;
  }

  @keyframes flash {
    0%, 50%, 100% { opacity: 1; }
    25%, 75% { opacity: 0.5; }
  }

  ha-card.departure-board .card-footer {
    background: #1a1a1a;
    border-color: #333;
    color: #999;
  }

  ha-card.departure-board .history-toggle,
  ha-card.departure-board .delay-repay-toggle {
    border-color: #555;
    color: #ffcc00;
  }

  ha-card.departure-board .history-toggle:hover,
  ha-card.departure-board .delay-repay-toggle:hover {
    background: #252525;
    color: #fff;
  }

  ha-card.departure-board .history-panel,
  ha-card.departure-board .delay-repay-panel {
    background: #111;
    border-color: #333;
    color: #ffcc00;
  }

  ha-card.departure-board .dr-details,
  ha-card.departure-board .dr-summary:hover,
  ha-card.departure-board .delay-repay-group-header {
    background: #1a1a1a;
  }

  /* ==================== FOOTER ==================== */

  .card-footer {
    padding: 8px var(--card-padding);
    border-top: 1px solid var(--divider-color, #e0e0e0);
    font-size: 0.8rem;
    color: var(--secondary-text-color, #757575);
    background: var(--card-background-color, #fff);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .last-updated {
    flex: 1;
    text-align: center;
  }

  .history-toggle {
    background: none;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 50%;
    width: 28px;
    height: 28px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color, #757575);
    padding: 0;
    flex-shrink: 0;
    transition: background 0.2s, color 0.2s, border-color 0.2s;
    --mdc-icon-size: 16px;
  }

  .history-toggle:hover {
    background: var(--secondary-background-color, #f5f5f5);
  }

  .history-toggle.active {
    background: var(--primary-color, #03a9f4);
    color: #fff;
    border-color: var(--primary-color, #03a9f4);
  }

  /* ==================== HISTORY PANEL ==================== */

  .history-panel {
    border-top: 1px solid var(--divider-color, #e0e0e0);
    padding: 12px var(--card-padding);
    background: var(--secondary-background-color, #f5f5f5);
  }

  .history-kpis {
    display: flex;
    gap: 8px;
    margin-bottom: 12px;
  }

  .kpi-pill {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 8px 4px;
    border-radius: 8px;
    background: var(--card-background-color, #fff);
    border: 1px solid var(--divider-color, #e0e0e0);
    min-width: 0;
  }

  .kpi-value {
    font-size: 1rem;
    font-weight: 600;
    white-space: nowrap;
  }

  .kpi-label {
    font-size: 0.68rem;
    color: var(--secondary-text-color, #757575);
    margin-top: 2px;
    text-align: center;
    white-space: nowrap;
  }

  .kpi-pill.kpi-good .kpi-value { color: var(--status-on-time); }
  .kpi-pill.kpi-moderate .kpi-value { color: var(--status-minor-delay); }
  .kpi-pill.kpi-poor .kpi-value { color: var(--status-major-delay); }
  .kpi-pill.kpi-neutral .kpi-value { color: var(--secondary-text-color, #757575); }

  .history-days {
    display: flex;
    gap: 3px;
    overflow-x: auto;
    padding-bottom: 4px;
    margin-bottom: 10px;
    scrollbar-width: none;
  }

  .history-days::-webkit-scrollbar {
    display: none;
  }

  .day-sq {
    flex: 1 1 0;
    min-width: 26px;
    border-radius: 4px;
    padding: 5px 2px;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    cursor: default;
  }

  .day-sq-label {
    font-size: 0.58rem;
    color: rgba(255,255,255,0.85);
    font-weight: 500;
    line-height: 1.1;
  }

  .day-sq-pct {
    font-size: 0.6rem;
    color: rgba(255,255,255,0.95);
    font-weight: 600;
    line-height: 1.1;
  }

  .day-sq.day-sq-good { background: var(--status-on-time, #4caf50); }
  .day-sq.day-sq-moderate { background: var(--status-minor-delay, #ff9800); }
  .day-sq.day-sq-poor { background: var(--status-major-delay, #f44336); }

  .day-sq.day-sq-nodata {
    background: var(--divider-color, #e0e0e0);
  }

  .day-sq.day-sq-nodata .day-sq-label {
    color: var(--secondary-text-color, #9e9e9e);
  }

  .day-sq.day-sq-nodata .day-sq-pct {
    color: var(--secondary-text-color, #9e9e9e);
  }

  .history-bestworst {
    display: flex;
    justify-content: space-between;
    font-size: 0.78rem;
    gap: 8px;
    flex-wrap: wrap;
  }

  .history-best {
    display: flex;
    align-items: center;
    gap: 3px;
    color: var(--status-on-time, #4caf50);
  }

  .history-worst {
    display: flex;
    align-items: center;
    gap: 3px;
    color: var(--status-major-delay, #f44336);
  }

  .history-best ha-icon,
  .history-worst ha-icon {
    --mdc-icon-size: 14px;
  }

  .history-empty {
    font-size: 0.85rem;
    color: var(--secondary-text-color, #757575);
    text-align: center;
    padding: 8px 0;
  }

  /* ==================== DELAY REPAY ==================== */

  .footer-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }

  .delay-repay-toggle {
    position: relative;
    background: none;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 50%;
    width: 28px;
    height: 28px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color, #757575);
    padding: 0;
    flex-shrink: 0;
    transition: background 0.2s, color 0.2s, border-color 0.2s;
    --mdc-icon-size: 16px;
  }

  .delay-repay-toggle:hover {
    background: var(--secondary-background-color, #f5f5f5);
  }

  .delay-repay-toggle.active {
    background: var(--primary-color, #03a9f4);
    color: #fff;
    border-color: var(--primary-color, #03a9f4);
  }

  .delay-repay-badge {
    position: absolute;
    top: -6px;
    right: -6px;
    min-width: 16px;
    height: 16px;
    padding: 0 4px;
    box-sizing: border-box;
    border-radius: 8px;
    background: var(--status-major-delay, #f44336);
    color: #fff;
    font-size: 0.65rem;
    font-weight: 600;
    line-height: 16px;
    text-align: center;
  }

  .claim-chip {
    margin-left: 6px;
    padding: 1px 8px;
    border: 1px solid var(--primary-color, #03a9f4);
    border-radius: 10px;
    background: none;
    color: var(--primary-color, #03a9f4);
    font: inherit;
    font-size: 0.7rem;
    font-weight: 600;
    line-height: 1.4;
    cursor: pointer;
    vertical-align: middle;
  }

  .claim-chip:hover {
    background: var(--primary-color, #03a9f4);
    color: #fff;
  }

  .delay-repay-panel {
    border-top: 1px solid var(--divider-color, #e0e0e0);
    padding: 12px var(--card-padding);
    background: var(--secondary-background-color, #f5f5f5);
    font-size: 0.85rem;
  }

  .delay-repay-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 4px 12px;
    margin-bottom: 8px;
  }

  .delay-repay-count {
    font-weight: 600;
  }

  .delay-repay-bulk-all {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 8px;
  }

  .delay-repay-deadline,
  .delay-repay-note {
    font-size: 0.78rem;
    color: var(--secondary-text-color, #757575);
  }

  .delay-repay-note {
    margin-bottom: 8px;
  }

  .delay-repay-error {
    margin-bottom: 8px;
    padding: 6px 8px;
    border-radius: 4px;
    font-size: 0.8rem;
    color: #fff;
    background: var(--status-cancelled, #d32f2f);
  }

  .delay-repay-empty {
    color: var(--secondary-text-color, #757575);
    text-align: center;
    padding: 8px 0;
  }

  .delay-repay-group {
    margin-top: 4px;
  }

  .delay-repay-group-header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 2px 10px;
    padding: 6px 8px;
    margin-top: 6px;
    border-radius: 4px;
    background: var(--card-background-color, #fff);
  }

  .dr-group-route {
    font-weight: 600;
    flex: 1 1 160px;
    min-width: 0;
  }

  .dr-group-count {
    font-size: 0.78rem;
    color: var(--secondary-text-color, #757575);
  }

  .delay-repay-group-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    width: 100%;
    margin-top: 2px;
  }

  .delay-repay-row {
    padding: 8px 0;
    border-top: 1px solid var(--divider-color, #e0e0e0);
  }

  .delay-repay-row-main,
  .delay-repay-row-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 2px 10px;
  }

  .dr-when {
    font-weight: 500;
  }

  .dr-route {
    flex: 1 1 120px;
    min-width: 0;
  }

  .dr-delay {
    font-weight: 600;
  }

  .dr-delay.dr-minor { color: var(--status-minor-delay, #ff9800); }
  .dr-delay.dr-major { color: var(--status-major-delay, #f44336); }
  .dr-delay.dr-cancelled { color: var(--status-cancelled, #d32f2f); }

  .delay-repay-row-meta {
    margin-top: 2px;
    font-size: 0.78rem;
    color: var(--secondary-text-color, #757575);
  }

  .dr-summary {
    cursor: pointer;
    border-radius: 4px;
  }

  .dr-summary:hover {
    background: var(--card-background-color, #fff);
  }

  .dr-summary:focus-visible {
    outline: 2px solid var(--primary-color, #03a9f4);
    outline-offset: 2px;
  }

  .dr-chevron {
    margin-left: auto;
    color: var(--secondary-text-color, #757575);
    transition: transform 0.15s ease;
  }

  .dr-chevron.open {
    transform: rotate(180deg);
  }

  .dr-details {
    margin: 6px 0 2px;
    padding: 8px 10px;
    border-radius: 6px;
    background: var(--card-background-color, #fff);
    font-size: 0.8rem;
  }

  .dr-details-grid {
    display: grid;
    grid-template-columns: max-content 1fr;
    gap: 2px 12px;
    margin: 0;
  }

  .dr-details-grid dt {
    color: var(--secondary-text-color, #757575);
  }

  .dr-details-grid dd {
    margin: 0;
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .dr-details-note {
    margin-bottom: 6px;
    color: var(--secondary-text-color, #757575);
  }

  .dr-details-error {
    color: var(--status-cancelled, #d32f2f);
  }

  .dr-stops-title {
    margin: 8px 0 2px;
    font-weight: 600;
  }

  .dr-stops {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .dr-stops li {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
    border-top: 1px dotted var(--divider-color, #e0e0e0);
  }

  .dr-stop-cancelled {
    color: var(--status-cancelled, #d32f2f);
    text-decoration: line-through;
  }

  .dr-stop-time {
    white-space: nowrap;
  }

  .dr-estimated {
    padding: 0 6px;
    border: 1px dashed var(--status-minor-delay, #ff9800);
    border-radius: 8px;
    color: var(--status-minor-delay, #ff9800);
  }

  .dr-link {
    color: var(--primary-color, #03a9f4);
  }

  .delay-repay-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 6px;
  }

  .dr-btn {
    padding: 4px 12px;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 4px;
    background: none;
    color: var(--primary-text-color, #212121);
    font: inherit;
    font-size: 0.78rem;
    cursor: pointer;
  }

  .dr-btn-primary {
    border-color: var(--primary-color, #03a9f4);
    color: var(--primary-color, #03a9f4);
  }

  .dr-btn:hover:not([disabled]) {
    background: var(--card-background-color, #fff);
  }

  .dr-btn[disabled] {
    opacity: 0.5;
    cursor: default;
  }

  /* ==================== EMPTY STATE ==================== */

  .card-content.empty {
    padding: 48px var(--card-padding);
    text-align: center;
  }

  .empty-icon {
    --mdc-icon-size: 64px;
    color: var(--disabled-text-color, #bdbdbd);
    margin-bottom: 16px;
  }

  .empty-message {
    font-size: 1.2rem;
    font-weight: 500;
    margin-bottom: 8px;
    color: var(--primary-text-color, #212121);
  }

  .empty-submessage {
    font-size: 0.9rem;
    color: var(--secondary-text-color, #757575);
  }

  /* ==================== LOADING STATE ==================== */

  .card-content.loading {
    padding: 48px var(--card-padding);
    text-align: center;
  }

  .loading-spinner {
    display: inline-block;
    width: 40px;
    height: 40px;
    border: 4px solid var(--divider-color, #e0e0e0);
    border-top-color: var(--primary-color, #03a9f4);
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .loading-message {
    margin-top: 16px;
    font-size: 0.9rem;
    color: var(--secondary-text-color, #757575);
  }

  /* ==================== REFRESH TOAST ==================== */

  .refresh-toast {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(0, 0, 0, 0.8);
    color: white;
    padding: 12px 24px;
    border-radius: 24px;
    font-size: 0.9rem;
    animation: fadeInOut 2s ease-in-out;
    pointer-events: none;
    z-index: 1000;
  }

  @keyframes fadeInOut {
    0% { opacity: 0; }
    20% { opacity: 1; }
    80% { opacity: 1; }
    100% { opacity: 0; }
  }

  /* ==================== ANIMATIONS ==================== */

  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateX(-16px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  .train-row,
  .train-row-compact {
    animation: slideIn 0.3s ease-out;
  }

  /* Disable animations if user prefers reduced motion */
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }

  /* ==================== RESPONSIVE ==================== */

  @media (max-width: 600px) {
    .train-main {
      flex-wrap: wrap;
    }

    .time {
      font-size: 1.3rem;
    }

    .next-train-time {
      font-size: 2.5rem;
    }

    .board-row > span {
      padding: 6px 8px;
      font-size: 0.85rem;
    }

    .col-dest {
      width: 35%;
    }

    .col-status {
      width: 30%;
    }
  }

  @media (max-width: 400px) {
    .train-platform {
      flex-basis: 100%;
      margin-left: 32px;
    }

    .card-padding {
      --card-padding: 12px;
    }
  }

  /* ==================== COMPACT HEIGHT MODE ==================== */

  ha-card.compact-height .train-row {
    padding: 8px var(--card-padding);
  }

  ha-card.compact-height .train-main {
    margin-bottom: 0;
  }

  ha-card.compact-height .train-details {
    display: none;
  }

  ha-card.compact-height .card-content.next-only {
    min-height: 150px;
    padding: 12px;
  }

  ha-card.compact-height .next-train-time {
    font-size: 2rem;
    margin: 8px 0;
  }

  /* ==================== MORE INFO DIALOG ==================== */

  .train-details-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
    padding: 16px;
    box-sizing: border-box;
  }

  .train-details-dialog {
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color, #212121);
    border-radius: var(--border-radius);
    max-width: 420px;
    width: 100%;
    max-height: 85vh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  }

  .train-details-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: var(--card-padding);
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
    flex-shrink: 0;
  }

  .train-details-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 1.1rem;
    font-weight: 600;
  }

  .train-details-close {
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
    display: flex;
    align-items: center;
    color: var(--secondary-text-color, #757575);
    border-radius: 50%;
  }

  .train-details-close:hover {
    background: var(--divider-color, #e0e0e0);
  }

  .train-details-content {
    padding: var(--card-padding);
    overflow-y: auto;
  }

  .train-details-status {
    font-weight: 600;
    font-size: 1rem;
    margin-bottom: 16px;
  }

  .train-details-status.on-time { color: var(--status-on-time); }
  .train-details-status.minor-delay { color: var(--status-minor-delay); }
  .train-details-status.major-delay { color: var(--status-major-delay); }
  .train-details-status.cancelled { color: var(--status-cancelled); }
  .train-details-status.no-service { color: var(--status-no-service); }

  .train-details-section {
    margin-top: 16px;
  }

  .train-details-section-title {
    font-size: 0.8rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    color: var(--secondary-text-color, #757575);
    margin-bottom: 8px;
  }

  .train-details-calling-points {
    font-size: 0.9rem;
    line-height: 1.4;
  }

  .train-details-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .train-details-field {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .train-details-field .field-label {
    font-size: 0.75rem;
    color: var(--secondary-text-color, #757575);
  }

  .train-details-field .field-value {
    font-size: 0.9rem;
    font-weight: 500;
    word-break: break-word;
  }

  .train-details-dialog .copyable {
    cursor: copy;
    position: relative;
  }

  .train-details-dialog .copyable.copied::after {
    content: 'Copied';
    margin-left: 8px;
    font-size: 0.7rem;
    font-weight: 600;
    color: var(--primary-color, #03a9f4);
  }

  .train-details-footer {
    padding: 12px var(--card-padding);
    border-top: 1px solid var(--divider-color, #e0e0e0);
    flex-shrink: 0;
  }

  .train-details-history-link {
    display: flex;
    align-items: center;
    gap: 6px;
    background: none;
    border: none;
    cursor: pointer;
    color: var(--primary-color, #03a9f4);
    font-size: 0.85rem;
    padding: 4px 0;
  }

  .train-details-history-link:hover {
    text-decoration: underline;
  }

  /* ==================== CUSTOM THEME OVERRIDES ==================== */

  :host([theme="light"]) ha-card {
    background: #ffffff;
    color: #212121;
  }

  :host([theme="dark"]) ha-card {
    background: #1e1e1e;
    color: #ffffff;
  }

  :host([theme="dark"]) .card-header,
  :host([theme="dark"]) .card-footer {
    background: #2c2c2c;
    border-color: #404040;
  }

  :host([theme="dark"]) .train-row:hover,
  :host([theme="dark"]) .train-row-compact:hover {
    background-color: #2c2c2c;
  }

  :host([theme="dark"]) .train-row,
  :host([theme="dark"]) .train-row-compact {
    border-color: #404040;
  }

  :host([theme="dark"]) .next-train-calling {
    background: #2c2c2c;
  }

  :host([theme="dark"]) .train-details-dialog {
    background: #1e1e1e;
    color: #ffffff;
  }

  :host([theme="dark"]) .train-details-header,
  :host([theme="dark"]) .train-details-footer {
    border-color: #404040;
  }

  :host([theme="dark"]) .train-details-close:hover {
    background: #2c2c2c;
  }

  /* ==================== FONT SIZE VARIANTS ==================== */

  :host([font-size="small"]) .time {
    font-size: 1.2rem;
  }

  :host([font-size="small"]) .next-train-time {
    font-size: 2.5rem;
  }

  :host([font-size="large"]) .time {
    font-size: 1.8rem;
  }

  :host([font-size="large"]) .next-train-time {
    font-size: 3.5rem;
  }

  :host([font-size="large"]) .train-details,
  :host([font-size="large"]) .operator {
    font-size: 1rem;
  }

  /* ==================== NO ANIMATIONS MODE ==================== */

  :host([no-animations]) .train-row,
  :host([no-animations]) .train-row-compact,
  :host([no-animations]) * {
    animation: none !important;
    transition: none !important;
  }


`;function Jt(e){if(!e||"unknown"===e||"Unknown"===e)return"—";const t=String(e).trim();if(!t)return"—";const i=t.match(/(\d{1,2}):(\d{2})(?::\d{2})?/);if(i)return`${i[1].padStart(2,"0")}:${i[2]}`;try{const e=new Date(t);return isNaN(e.getTime())?(console.warn("formatTime: unparseable value:",t),"—"):e.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",hour12:!1})}catch(e){return console.warn("formatTime: could not parse time value:",t,e),"—"}}function ei(e,t){if(!e||!t)return null;try{const i=new Date(e),a=new Date(t);if(!isNaN(i.getTime())&&!isNaN(a.getTime())){const e=Math.round((a-i)/6e4);return e>0?e:null}}catch(i){console.warn("calculateJourneyDuration: could not parse as dates:",e,t,i)}const i=String(e).match(/(\d{1,2}):(\d{2})/),a=String(t).match(/(\d{1,2}):(\d{2})/);if(i&&a){let e=60*parseInt(i[1],10)+parseInt(i[2],10),t=60*parseInt(a[1],10)+parseInt(a[2],10);t<e&&(t+=1440);const r=t-e;return r>0?r:null}return null}function ti(e){return!(!e||!e.expected_departure)&&(e.expected_departure!==e.scheduled_departure&&!/\d{1,2}:\d{2}/.test(e.expected_departure))}function ii(e){if(!e)return"";const t=e.cancel_reason||e.cancellation_reason||e["Cancel reason"]||e["Cancellation reason"]||"",i=e.delay_reason||e.reason||e["Delay reason"]||"";return e.is_cancelled&&t||i}function ai(e,t=3){if(!e||0===e.length)return"";const i=e.slice(0,t),a=e.length-t;let r=i.join(", ");return a>0&&(r+=` +${a} more`),r}function ri(e,t=!1){const i=Math.round(Number(e));if(!Number.isFinite(i))return"";if(i<60)return t?`${i}m`:`${i} mins`;const a=Math.floor(i/60),r=i%60;if(t)return r?`${a}h ${r}m`:`${a}h`;const n=1===a?"hr":"hrs";return r?`${a} ${n} ${r} mins`:`${a} ${n}`}const ni=new Set(["scheduled_departure","scheduled","departure","departure_time","std","aimed_departure_time","scheduled departure","expected_departure","expected","estimated","estimated_departure","etd","expected_arrival","expected departure","scheduled_arrival","sta","scheduled arrival","estimated_arrival","eta","estimated arrival","platform","operator","service_operator","is_cancelled","cancelled","is_no_service","no_service","delay_minutes","delay","minutes_late","delay minutes","delay_reason","reason","delay reason","cancel_reason","cancellation_reason","cancel reason","cancellation reason","calling_points","stops","calling_at","calling at","journey_duration","duration","journey_time_approx","service_type","type","train_number","train_id"]),oi=new Set(["attribution","icon","friendly_name","device_class","unit_of_measurement","supported_features","entity_picture","assumed_state","state_class","editable","options"]);function si(e){return e.replace(/[_-]+/g," ").trim().replace(/\b\w/g,e=>e.toUpperCase())}function li(e){if(null==e||""===e)return"—";if(Array.isArray(e))return e.length?e.join(", "):"—";if("boolean"==typeof e)return e?"Yes":"No";if("object"==typeof e)try{return JSON.stringify(e)}catch(t){return String(e)}return String(e)}function ci(e,t){const i={hour:"2-digit",minute:"2-digit",hour12:!1},a=t&&t.config&&t.config.time_zone;try{return e.toLocaleTimeString("en-GB",a?{...i,timeZone:a}:i)}catch(t){return e.toLocaleTimeString("en-GB",i)}}function di(e,t){if(!e)return"";const i=function(e,t=Date.now()){return Math.round((e.getTime()-t)/6e4)}(e.at),a=(e,t)=>Z`
    <div class="train-details-field">
      <span class="field-label">${e}</span>
      <span class="field-value copyable" title="Tap to copy">${t}</span>
    </div>
  `;return Z`
    <div class="train-details-section">
      <div class="train-details-section-title">Leave by</div>
      <div class="train-details-grid">
        ${a("Leave by",`${e.confirmed?"":"~"}${ci(e.at,t)}${i>0?` (${function(e){if(e<=0)return"now";if(e<60)return`in ${e} min`;const t=Math.floor(e/60),i=e%60;return i?`in ${t}h ${i}m`:`in ${t}h`}(i)})`:" (passed)"}`)}
        ${null!=e.travelMinutes?a("Travel time",`${e.travelMinutes} min (${"live"===e.source?"live":"fixed"})`):""}
        ${null!=e.bufferMinutes?a("Buffer",`${e.bufferMinutes} min`):""}
        ${e.departureTime?a("Based on departure",`${e.departureTime}${e.confirmed?"":" (scheduled, no new time given)"}`):""}
      </div>
    </div>
  `}const pi=e=>class extends e{disconnectedCallback(){super.disconnectedCallback(),this._trainDetailsEscHandler&&document.removeEventListener("keydown",this._trainDetailsEscHandler)}_showTrainHistory(e,t){const i=t?.entity_id||e?.train_id;if(!i)return;const a=new Event("hass-more-info",{bubbles:!0,composed:!0});a.detail={entityId:i},this.dispatchEvent(a)}_showTrainDetails(e){e&&(this._trainDetailsTrain=e,this._trainDetailsEscHandler||(this._trainDetailsEscHandler=e=>{"Escape"===e.key&&this._closeTrainDetails()}),document.addEventListener("keydown",this._trainDetailsEscHandler))}_onTrainDetailsClick(e){e.stopPropagation();const t=e.target.closest?e.target.closest(".copyable"):null;t&&this._copyToClipboard(t)}async _copyToClipboard(e){const t=(e.textContent||"").trim();if(!t||"—"===t)return;let i=!1;try{await navigator.clipboard.writeText(t),i=!0}catch(e){}if(!i){const e=document.createElement("textarea");e.value=t,e.style.position="fixed",e.style.opacity="0",document.body.appendChild(e),e.select();try{i=document.execCommand("copy")}catch(e){i=!1}e.remove()}i&&(e.classList.add("copied"),setTimeout(()=>e.classList.remove("copied"),1200))}_closeTrainDetails(){this._trainDetailsTrain=null,this._trainDetailsEscHandler&&document.removeEventListener("keydown",this._trainDetailsEscHandler)}_renderTrainDetailsDialog(){const e=this._trainDetailsTrain;if(!e)return"";const{entity:t,rawAttrs:i,originLabel:a,destLabel:r,statusText:n,statusClass:o,leaveBy:s}=this._getTrainDetailsContext(e),l=(c=i)?Object.entries(c).filter(([e])=>{const t=e.toLowerCase();return!ni.has(t)&&!oi.has(t)}).map(([e,t])=>({key:e,label:si(e),value:li(t)})):[];var c;const d=n||function(e){return e?e.is_cancelled?"Cancelled":e.is_no_service?"No service":e.delay_minutes>0?`Delayed ${e.delay_minutes} min${1!==e.delay_minutes?"s":""}`:ti(e)?"Delayed":"On time":"Unknown"}(e),p=o||function(e){return e?e.is_cancelled?"cancelled":e.is_no_service?"no-service":e.delay_minutes>=10?"major-delay":e.delay_minutes>0||ti(e)?"minor-delay":"on-time":"unknown"}(e),h=/\d{1,2}:\d{2}/.test(String(e.expected_departure||""));return Z`
      <div class="train-details-overlay" @click="${this._closeTrainDetails}">
        <div
          class="train-details-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Train details"
          @click="${this._onTrainDetailsClick}"
        >
          <div class="train-details-header">
            <div class="train-details-title">
              <ha-icon icon="mdi:train"></ha-icon>
              <span>${Jt(e.scheduled_departure)}${a?Z` ${a}`:""}${r?Z` → ${r}`:""}</span>
            </div>
            <button class="train-details-close" @click="${this._closeTrainDetails}" title="Close" aria-label="Close">
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </div>

          <div class="train-details-content">
            <div class="train-details-status ${p}">
              ${d}${ii(e)?Z` — ${ii(e)}`:""}
            </div>

            <div class="train-details-grid">
              <div class="train-details-field">
                <span class="field-label">Scheduled departure</span>
                <span class="field-value copyable" title="Tap to copy">${Jt(e.scheduled_departure)}</span>
              </div>
              <div class="train-details-field">
                <span class="field-label">Expected departure</span>
                <span class="field-value copyable" title="Tap to copy">${h?Jt(e.expected_departure):e.expected_departure||"—"}</span>
              </div>
              ${e.scheduled_arrival?Z`
                <div class="train-details-field">
                  <span class="field-label">Scheduled arrival</span>
                  <span class="field-value copyable" title="Tap to copy">${Jt(e.scheduled_arrival)}</span>
                </div>
              `:""}
              ${e.estimated_arrival?Z`
                <div class="train-details-field">
                  <span class="field-label">Estimated arrival</span>
                  <span class="field-value copyable" title="Tap to copy">${Jt(e.estimated_arrival)}</span>
                </div>
              `:""}
              <div class="train-details-field">
                <span class="field-label">Platform</span>
                <span class="field-value copyable" title="Tap to copy">${e.platform||"—"}</span>
              </div>
              <div class="train-details-field">
                <span class="field-label">Operator</span>
                <span class="field-value copyable" title="Tap to copy">${e.operator||"—"}</span>
              </div>
              ${e.service_type?Z`
                <div class="train-details-field">
                  <span class="field-label">Service type</span>
                  <span class="field-value copyable" title="Tap to copy">${e.service_type}</span>
                </div>
              `:""}
              ${e.journey_duration?Z`
                <div class="train-details-field">
                  <span class="field-label">Journey time</span>
                  <span class="field-value copyable" title="Tap to copy">${ri(e.journey_duration)}${e.journey_time_approx?" (approx)":""}</span>
                </div>
              `:""}
            </div>

            ${e.calling_points&&e.calling_points.length?Z`
              <div class="train-details-section">
                <div class="train-details-section-title">Calling at</div>
                <div class="train-details-calling-points copyable" title="Tap to copy">${ai(e.calling_points,e.calling_points.length)}</div>
              </div>
            `:""}

            ${di(s,this._hass||this.hass)}

            ${l.length?Z`
              <div class="train-details-section">
                <div class="train-details-section-title">Additional information</div>
                <div class="train-details-grid">
                  ${l.map(e=>Z`
                    <div class="train-details-field">
                      <span class="field-label">${e.label}</span>
                      <span class="field-value copyable" title="Tap to copy">${e.value}</span>
                    </div>
                  `)}
                </div>
              </div>
            `:""}
          </div>

          ${t?Z`
            <div class="train-details-footer">
              <button class="train-details-history-link" @click="${()=>this._showTrainHistory(e,t)}">
                <ha-icon icon="mdi:chart-line"></ha-icon>
                View sensor history
              </button>
            </div>
          `:""}
        </div>
      </div>
    `}};customElements.define("my-rail-commute-favourites-card-editor",class extends ce{static get properties(){return{hass:{type:Object},_config:{type:Object}}}static get styles(){return o`
      .card-config {
        padding: 16px;
      }
      .option {
        margin-bottom: 16px;
      }
      ha-textfield {
        width: 100%;
      }
      .native-select-label {
        display: block;
        font-size: 0.75rem;
        color: var(--secondary-text-color);
        margin-bottom: 4px;
      }
      .native-select-container {
        position: relative;
        width: 100%;
      }
      .native-select-container select {
        width: 100%;
        height: 56px;
        padding: 0 36px 0 16px;
        border: 1px solid var(--divider-color, rgba(0,0,0,0.38));
        border-radius: 4px;
        background: transparent;
        color: var(--primary-text-color);
        font-size: 1rem;
        font-family: inherit;
        cursor: pointer;
        -webkit-appearance: none;
        appearance: none;
        box-sizing: border-box;
      }
      .switch-row {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .switch-label {
        flex: 1;
        cursor: pointer;
        color: var(--primary-text-color);
      }
      .native-select-container::after {
        content: '';
        position: absolute;
        right: 13px;
        top: 50%;
        transform: translateY(-50%);
        border-left: 5px solid transparent;
        border-right: 5px solid transparent;
        border-top: 6px solid var(--secondary-text-color, rgba(0,0,0,0.54));
        pointer-events: none;
      }
    `}_labelClicked(e){e.currentTarget.parentElement?.querySelector("ha-switch")?.click()}setConfig(e){this._config=e}_filterSummaryEntities(e){const t=e.entity_id;if(!t.endsWith("_summary"))return!1;const i=this.hass?.states?.[t]?.attributes?.integration;return!i||"my_rail_commute"===i}_update(e,t){const i={...this._config,[e]:t};""!==t&&void 0!==t||delete i[e],this._config=i,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}_updateAction(e,t,i={}){const a=this._config[e]?.action===t?this._config[e]:{};this._update(e,{...a,...i,action:t})}render(){if(!this.hass||!this._config)return Z``;const e=this._config.tap_action?.action||"train-details";return Z`
      <div class="card-config">
        <div class="option">
          <ha-entity-picker
            .hass=${this.hass}
            .label=${"Summary sensor"}
            .includeDomains=${["sensor"]}
            .entityFilter=${this._filterSummaryEntities.bind(this)}
            .value=${this._config.entity||""}
            @value-changed=${e=>this._update("entity",e.detail.value)}
          ></ha-entity-picker>
        </div>
        <div class="option">
          <ha-textfield
            label="Title"
            .value=${this._config.title||""}
            @input=${e=>this._update("title",e.target.value)}
          ></ha-textfield>
        </div>
        <div class="option">
          <div class="switch-row">
            <ha-switch
              .checked=${!1!==this._config.show_header}
              @change=${e=>this._update("show_header",e.target.checked)}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show header</span>
          </div>
        </div>
        <div class="option">
          <div class="switch-row">
            <ha-switch
              .checked=${!1!==this._config.show_route}
              @change=${e=>this._update("show_route",e.target.checked)}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show route</span>
          </div>
        </div>
        <div class="option">
          <div class="switch-row">
            <ha-switch
              .checked=${!1!==this._config.show_platform}
              @change=${e=>this._update("show_platform",e.target.checked)}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show platform</span>
          </div>
        </div>
        <div class="option">
          <div class="switch-row">
            <ha-switch
              .checked=${!1!==this._config.show_operator}
              @change=${e=>this._update("show_operator",e.target.checked)}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show operator</span>
          </div>
        </div>
        <div class="option">
          <div class="switch-row">
            <ha-switch
              .checked=${!1!==this._config.show_delay_reason}
              @change=${e=>this._update("show_delay_reason",e.target.checked)}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show delay / cancellation reason</span>
          </div>
        </div>
        <div class="option">
          <div class="switch-row">
            <ha-switch
              .checked=${!0===this._config.show_calling_points}
              @change=${e=>this._update("show_calling_points",e.target.checked)}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show calling points</span>
          </div>
        </div>
        <div class="option">
          <div class="switch-row">
            <ha-switch
              .checked=${!0===this._config.show_journey_time}
              @change=${e=>this._update("show_journey_time",e.target.checked)}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show journey time</span>
          </div>
        </div>
        <div class="option">
          <div class="switch-row">
            <ha-switch
              .checked=${!0===this._config.show_leave_by}
              @change=${e=>this._update("show_leave_by",e.target.checked)}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Leave By times</span>
          </div>
        </div>
        <div class="option">
          <div class="switch-row">
            <ha-switch
              .checked=${!1!==this._config.status_icons}
              @change=${e=>this._update("status_icons",e.target.checked)}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Status icons</span>
          </div>
        </div>
        <div class="option">
          <ha-textfield
            label="Max calling points shown"
            type="number"
            min="1"
            max="20"
            .value=${this._config.max_calling_points||3}
            @input=${e=>this._update("max_calling_points",e.target.value?parseInt(e.target.value,10):void 0)}
          ></ha-textfield>
        </div>
        <div class="option">
          <span class="native-select-label">Tap Action</span>
          <div class="native-select-container">
            <select @change=${e=>this._updateAction("tap_action",e.target.value)}>
              ${[["train-details","Train Details"],["more-info","Show More Info"],["url","Open URL"],["navigate","Navigate"],["none","None"]].map(([t,i])=>Z`
                <option value=${t} ?selected=${e===t}>${i}</option>
              `)}
            </select>
          </div>
        </div>
        ${"url"===e?Z`
          <div class="option">
            <ha-textfield
              label="URL Path"
              .value=${this._config.tap_action?.url_path||""}
              @input=${e=>this._updateAction("tap_action","url",{url_path:e.target.value})}
            ></ha-textfield>
          </div>
        `:""}
        ${"navigate"===e?Z`
          <div class="option">
            <ha-textfield
              label="Navigation Path"
              .value=${this._config.tap_action?.navigation_path||""}
              @input=${e=>this._updateAction("tap_action","navigate",{navigation_path:e.target.value})}
            ></ha-textfield>
          </div>
        `:""}
        <div class="option">
          <span class="native-select-label">Hold Action</span>
          <div class="native-select-container">
            <select @change=${e=>this._updateAction("hold_action",e.target.value)}>
              ${[["refresh","Refresh Data"],["more-info","Show More Info"],["none","None"]].map(([e,t])=>Z`
                <option value=${e} ?selected=${(this._config.hold_action?.action||"refresh")===e}>${t}</option>
              `)}
            </select>
          </div>
        </div>
      </div>
    `}});const hi={upcoming:{icon:"mdi:train",cls:"on-time",label:"On time"},departed:{icon:"mdi:train-car",cls:"departed",label:"Departed"},cancelled:{icon:"mdi:alert-circle",cls:"cancelled",label:"Cancelled"},scheduled:{icon:"mdi:clock-outline",cls:"scheduled",label:"Later today"},not_running:{icon:"mdi:train-variant",cls:"not-running",label:"Not running"}};function ui(e){const t=hi[e.state]||hi.not_running,i=Number(e.delay_minutes)||0;let a=t.cls,r=t.label;return"upcoming"===e.state&&i>0?(r=`Delayed ${i} min`,a=i>10?"major-delay":"minor-delay"):"departed"===e.state&&i>0&&(r=`Departed (${i} min late)`),{icon:t.icon,cls:a,label:r}}class mi extends(pi(ce)){static get properties(){return{hass:{type:Object},config:{type:Object},_trainDetailsTrain:{type:Object}}}static get styles(){return[Xt,o`
        .train-row.departed,
        .train-row.scheduled,
        .train-row.not-running {
          opacity: 0.6;
        }
        .train-row.departed .train-status,
        .train-row.scheduled .train-status,
        .train-row.not-running .train-status {
          color: var(--status-no-service);
        }
        .fav-message {
          padding: var(--card-padding);
          color: var(--secondary-text-color, #757575);
        }
      `]}setConfig(e){if(!e)throw new Error("Invalid configuration");this.config={show_header:!0,show_platform:!0,show_operator:!0,show_delay_reason:!0,show_calling_points:!1,show_journey_time:!1,status_icons:!0,show_route:!0,show_leave_by:!1,...e}}getCardSize(){return 1+(this._getFavourites()?.length||1)}_getEntity(){return this.hass&&this.config?.entity&&this.hass.states[this.config.entity]||null}_getFavourites(){const e=this._getEntity()?.attributes?.favourite_trains;return Array.isArray(e)?e:null}willUpdate(e){if(this._trainDetailsTrain&&e.has("hass")){const e=(this._getFavourites()||[]).find(e=>e.scheduled_departure===this._trainDetailsTrain.scheduled_departure);this._trainDetailsTrain=e?this._prepareTrain(e):null,e||this._closeTrainDetails()}}_baseName(){return(this.config?.entity||"").replace("sensor.","").replace("_commute_summary","").replace("_summary","")}_favouriteEntityId(e){const t=`sensor.${this._baseName()}_favourite_${String(e.scheduled_departure).replace(":","_")}`;return this.hass?.states?.[t]?t:null}_prepareTrain(e){const[t]=function(e,t){return e?e.map((e,i)=>{const a=null!=e.train_number&&""!==e.train_number?String(e.train_number).toLowerCase().replace(/[^a-z0-9]/g,"_"):String(i+1),r=e.scheduled_departure,n=e.expected_departure,o=e.scheduled_arrival,s=e.estimated_arrival,l=/\d{1,2}:\d{2}/.test(String(n||"")),c=l?n:r,d=!l&&!!n&&n!==r&&!/^(on[\s-]?time|right\s*time)$/i.test(String(n||"").trim()),p=/\d{1,2}:\d{2}/.test(String(s||""))?s:o,h=`train_${a}`;return{...e,journey_duration:e.journey_duration||ei(c,p),journey_time_approx:e.journey_time_approx||d,train_id:`sensor.${t}_${h}`}}):[]}([{...e,is_cancelled:"cancelled"===e.state}],this._baseName());return t.train_id=this._favouriteEntityId(e)||void 0,t}_leaveByFor(e){return!0!==this.config.show_leave_by||"upcoming"!==e.state&&"scheduled"!==e.state?null:function(e){if(!e)return null;const t=e.state;if(!t||"unknown"===t||"unavailable"===t)return null;const i=new Date(t);if(isNaN(i.getTime()))return null;const a=e.attributes||{};return{at:i,confirmed:!1!==a.departure_confirmed,source:"live"===a.travel_time_source?"live":"fixed",travelMinutes:a.travel_minutes,bufferMinutes:a.buffer_minutes,departureTime:a.departure_time||"",delayMinutes:Number(a.delay_minutes)||0}}(this.hass?.states?.[function(e,t){return`sensor.${e}_favourite_${String(t).replace(":","_")}_leave_by`}(this._baseName(),e.scheduled_departure)])}_getTrainDetailsContext(e){const t=e.train_id?this.hass?.states?.[e.train_id]:null,i=this._getEntity()?.attributes||{},{cls:a,label:r}=ui(e),n="upcoming"===e.state||"cancelled"===e.state,o=["state","train_id","journey_duration","journey_time_approx","destination"],s=Object.fromEntries(Object.entries(t?t.attributes:e).filter(([e])=>!o.includes(e)));return{entity:t,rawAttrs:s,originLabel:i.origin_name||"",destLabel:i.destination_name||e.destination||"",statusText:r,statusClass:n?a:"no-service",leaveBy:this._leaveByFor(e)}}_handleTap(e){switch(this.config.tap_action?.action||"train-details"){case"more-info":{const t=new Event("hass-more-info",{bubbles:!0,composed:!0});t.detail={entityId:e.train_id||this.config.entity},this.dispatchEvent(t);break}case"train-details":this._showTrainDetails(e);break;case"url":{const e=this.config.tap_action?.url_path;e&&window.open(e,"_blank");break}case"navigate":{const e=this.config.tap_action?.navigation_path;e&&(window.history.pushState(null,"",e),this.dispatchEvent(new Event("location-changed",{bubbles:!0,composed:!0})));break}}}_handleTouchStart(e){const t=e.currentTarget;t._pressTimer=setTimeout(()=>{t._pressTimer=null,this._handleHold()},500)}_cancelPress(e){const t=e.currentTarget;t._pressTimer&&(clearTimeout(t._pressTimer),t._pressTimer=null)}_handleHold(){const e=this.config.hold_action?.action||"refresh";if("refresh"===e&&this.hass&&this.config.entity)this.hass.callService("homeassistant","update_entity",{entity_id:this.config.entity});else if("more-info"===e){const e=new Event("hass-more-info",{bubbles:!0,composed:!0});e.detail={entityId:this.config.entity},this.dispatchEvent(e)}}render(){if(!this.config)return Z``;if(!this.config.entity)return this._renderShell(Z`<div class="fav-message">Select a My Rail Commute summary sensor in the card configuration.</div>`);if(!this._getEntity())return this._renderShell(Z`<div class="fav-message">Cannot find entity: ${this.config.entity}</div>`);const e=this._getFavourites();return e&&0!==e.length?this._renderShell(e.map(e=>this._renderRow(e))):this._renderShell(Z`<div class="fav-message">
          No favourite trains yet. Add departure times under <strong>Configure</strong> on the
          My Rail Commute integration (needs a version with favourite trains).
        </div>`)}_renderShell(e){const t=this._getEntity()?.attributes||{},i=t.origin_name&&t.destination_name?`${t.origin_name} → ${t.destination_name}`:"";return Z`
      <ha-card>
        ${!1!==this.config.show_header?Z`
          <div class="card-header">
            <div class="header-content">
              <ha-icon icon="mdi:star"></ha-icon>
              <span class="header-title">${this.config.title||"Favourite trains"}</span>
            </div>
            ${i&&!1!==this.config.show_route?Z`<div class="route">${i}</div>`:""}
          </div>
        `:""}
        ${e}
      </ha-card>
      ${this._trainDetailsTrain?this._renderTrainDetailsDialog():""}
    `}_renderRow(e){const t=this._prepareTrain(e),{icon:i,cls:a,label:r}=ui(e),n="upcoming"===e.state||"cancelled"===e.state,o=e.expected_departure&&e.expected_departure!==e.scheduled_departure&&"upcoming"===e.state,s=n&&!1!==this.config.status_icons?function(e,t=!0){return t&&e?e.is_cancelled?"❌":e.is_no_service?"⊗":e.delay_minutes>=10?"🔴":e.delay_minutes>0||ti(e)?"⚠️":"✓":""}({is_cancelled:"cancelled"===e.state,delay_minutes:Number(e.delay_minutes)||0}):"",l=e.destination&&e.destination!==this._getEntity()?.attributes?.destination_name,c=!1!==this.config.show_platform&&(n||e.platform),d=!1!==this.config.show_operator&&e.operator,p=!1!==this.config.show_delay_reason?ii(t):"",h=!0===this.config.show_calling_points&&t.calling_points?.length,u=!0===this.config.show_journey_time&&t.journey_duration,m=this._leaveByFor(e);return Z`
      <div
        class="train-row ${a}"
        @click="${()=>this._handleTap(t)}"
        @touchstart="${this._handleTouchStart}"
        @touchend="${this._cancelPress}"
        @touchmove="${this._cancelPress}"
      >
        <div class="train-main">
          <div class="train-time">
            <ha-icon icon="${i}"></ha-icon>
            <span class="time">${Jt(e.scheduled_departure)}</span>
            <span class="expected-time">${o?Jt(e.expected_departure):""}</span>
          </div>
          ${l?Z`<div class="train-destination">→ ${e.destination}</div>`:""}
          ${c?Z`<div class="train-platform">${function(e,t="Platform"){return e?/bus/i.test(e)?e:`${t} ${e}`:`${t} —`}(e.platform)}</div>`:""}
          <div class="train-status">${s} ${r}${function(e,t){if(!e)return"";const i=e.at.getTime()<Date.now();return Z`<span
    class="leave-by-chip ${i?"passed":""} ${e.confirmed?"":"estimated"}"
    title="${function(e){const t=[];null!=e.travelMinutes&&t.push(`${e.travelMinutes} min ${"live"===e.source?"live travel time":"travel time"}`),null!=e.bufferMinutes&&t.push(`${e.bufferMinutes} min buffer`);let i=t.join(" + ");return e.departureTime&&(i+=`${i?" before the ":"Before the "}${e.departureTime} departure`,e.confirmed||(i+=" (no new time given, using the scheduled time)")),i}(e)}"
  ><ha-icon icon="${"live"===e.source?"mdi:car-clock":"mdi:walk"}"></ha-icon>Leave by ${e.confirmed?"":"~"}${ci(e.at,t)}</span>`}(m,this.hass)}</div>
        </div>
        <div class="train-details">
          ${d?Z`<span class="operator">${e.operator}</span>`:""}
          ${p?Z`<div class="delay-reason">→ ${p}</div>`:""}
          ${h?Z`
            <div class="calling-points">
              Calling at: ${ai(t.calling_points,this.config.max_calling_points)}
            </div>
          `:""}
          ${u?Z`
            <div class="journey-time">
              Journey time: ${ri(t.journey_duration)}${t.journey_time_approx?"*":""}
            </div>
          `:""}
        </div>
      </div>
    `}static getConfigElement(){return document.createElement("my-rail-commute-favourites-card-editor")}static getStubConfig(){return{entity:"",title:"Favourite trains"}}}customElements.define("my-rail-commute-favourites-card",mi),window.customCards=window.customCards||[],window.customCards.push({type:"my-rail-commute-favourites-card",name:"My Rail Commute Favourites Card",description:"Show your favourite daily trains from My Rail Commute, including after they have departed",preview:!1,documentationURL:"https://github.com/adamf83/lovelace-my-rail-commute-card"});console.info("%c MY-RAIL-COMMUTE-CARD \n%c Version 2.0.0 ","color: cyan; font-weight: bold; background: black","color: white; font-weight: bold; background: dimgray");const gi={on_time:"--custom-on-time-color",minor_delay:"--custom-minor-delay-color",major_delay:"--custom-major-delay-color",cancelled:"--custom-cancelled-color",no_service:"--custom-no-service-color"};class fi extends ce{static properties={config:{type:Object},_model:{state:!0},_now:{state:!0},_showReturn:{state:!0},_historyOpen:{state:!0},_selectedId:{state:!0},_dialogId:{state:!0},_toast:{state:!0},_scheme:{state:!0}};static styles=[pe,he,o`
    ha-card { height: 100%; display: flex; flex-direction: column; overflow: hidden; }
    .body { flex: 1; display: flex; flex-direction: column; min-height: 0; }
    .footer { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px var(--mrc-pad); border-top: 1px solid var(--mrc-divider); min-height: var(--mrc-touch); }
    .footer .upd { color: var(--mrc-text-2); font-size: calc(0.85rem * var(--mrc-scale)); }
    .footer .acts { display: flex; gap: 8px; margin-left: auto; }
    .badge-btn { position: relative; }
    .badge { position: absolute; top: -4px; right: -4px; min-width: 20px; height: 20px; padding: 0 5px; border-radius: 10px; background: var(--mrc-major); color: #fff; font-size: 0.72rem; font-weight: 800; display: flex; align-items: center; justify-content: center; }
    .btn[aria-pressed='true'] { border-color: var(--mrc-accent); color: var(--mrc-accent); }
    .toast { position: absolute; left: 50%; bottom: 12px; transform: translateX(-50%); background: var(--mrc-text); color: var(--mrc-surface); padding: 8px 16px; border-radius: 999px; font-weight: 600; z-index: 3; pointer-events: none; }
    ha-card.board { --mrc-surface: #060606; --mrc-surface-2: #1b1300; --mrc-text: #ffb000; --mrc-text-2: #c98a00; --mrc-divider: rgba(255, 176, 0, 0.28); --mrc-accent: #ffb000; --mrc-ok-fg: #ffb000; --mrc-warn-fg: #ffb000; --mrc-major-fg: #ffb000; --mrc-cancel-fg: #ffb000; border-color: rgba(255, 176, 0, 0.35); }
    .loading { display: flex; justify-content: center; padding: 40px; }
    .spinner { width: 32px; height: 32px; border: 3px solid var(--mrc-divider); border-top-color: var(--mrc-accent); border-radius: 50%; animation: spin 0.9s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
  `];constructor(){super(),this.config=null,this._store=new pt,this._model=null,this._now=ye(),this._showReturn=!1,this._historyOpen=!1,this._selectedId=null,this._dialogId=null,this._toast="",this._scheme="dark",this._hass=null,this._tickTimer=null,this._toastTimer=null,this._repay=new vt(this,()=>this._hass,()=>this._model&&this._model.dr),this._gestures=new ut({onTap:e=>this._runAction(this.config.tap_action||{action:"more-info"},e),onHold:e=>this._runAction(this.config.hold_action||{action:"refresh"},e),onDouble:e=>this._runAction(this.config.double_tap_action||{action:"none"},e),hasDouble:()=>!!this.config&&!!this.config.double_tap_action&&"none"!==this.config.double_tap_action.action}),this._onVisibility=()=>{document.hidden?this._clearTick():(this._now=ye(),this._scheduleTick())}}setConfig(e){this.config=function(e){if(!e||"object"!=typeof e)throw new Error("Invalid configuration");const t={...ge,...e};t.history_bands={...ge.history_bands,...e.history_bands||{}},t.view=ue.includes(t.view)?t.view:me,ve.includes(t.theme)||(t.theme="auto"),fe.includes(t.font_size)||(t.font_size="medium");const i=(e,t,i,a)=>{const r=Number(e);return Number.isFinite(r)?Math.min(a,Math.max(i,r)):t};return t.history_days=Math.round(i(t.history_days,7,1,30)),t.max_calling_points=Math.round(i(t.max_calling_points,3,0,50)),t.min_delay_to_show=i(t.min_delay_to_show,0,0,1440),t.long_gap_minutes=i(t.long_gap_minutes,30,1,1440),Array.isArray(t.line_highlight_stops)||(t.line_highlight_stops=t.line_highlight_stops?[String(t.line_highlight_stops)]:[]),t}(e);const t=this.config;for(const[e,i]of Object.entries(gi))t.colors&&t.colors[e]?this.style.setProperty(i,t.colors[e]):this.style.removeProperty(i);this.setAttribute("font-size",t.font_size),this.toggleAttribute("compact-height",!0===t.compact_height),this.toggleAttribute("no-animations",!1===t.show_animations),this._updateScheme(),this._hass&&this._recompute()}get hass(){return this._hass}set hass(e){const t=this._hass;this._hass=e,this.config&&(this._model&&!this._store.shouldUpdate(t,e)||this._recompute(),this._updateScheme())}_updateScheme(){const e=this.config&&this.config.theme;let t;t="light"===e||"dark"===e?e:this._hass&&this._hass.themes&&"boolean"==typeof this._hass.themes.darkMode?this._hass.themes.darkMode?"dark":"light":window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark",t!==this._scheme&&(this._scheme=t),this.setAttribute("scheme",t)}_recompute(){if(!this._hass||!this.config)return;this._showReturn&&!this._store.returnEntityId()&&(this._showReturn=!1);const e=this._store.derive(this._hass,this.config,{showReturn:this._showReturn});this._now=e.now,this._dialogId&&!this._findTrain(e,this._dialogId)&&(this._dialogId=null),this._model=e}_heroTrains(e=this._model){return e.isMultiLeg?e.legs[0]&&e.legs[0].services||[]:e.trains}_findTrain(e,t){if(!t)return null;const i=e.trains.find(e=>e.train_id===t);if(i)return i;for(const i of e.legs){const e=i.services.find(e=>e.train_id===t);if(e)return e}return null}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibility),this._now=ye(),this._scheduleTick()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._onVisibility),this._clearTick(),this._gestures.dispose(),this._toastTimer&&(clearTimeout(this._toastTimer),this._toastTimer=null)}_scheduleTick(){if(this._clearTick(),document.hidden)return;const e=ye(),t=6e4-(1e3*e.getSeconds()+e.getMilliseconds())+50;this._tickTimer=setTimeout(()=>{this._tickTimer=null,this._now=ye(),this._scheduleTick()},t)}_clearTick(){this._tickTimer&&(clearTimeout(this._tickTimer),this._tickTimer=null)}getCardSize(){const e=this.config?this.config.view:"hero",t=this._model?this._model.trains.length:2;switch(e){case"compact":return 1+Math.ceil(.5*t);case"next-only":return 4;case"board":return 3+t;case"line":return 8;case"full":return 5+t;default:return 6}}getGridOptions(){return{columns:12,rows:"auto",min_columns:6,min_rows:3}}getLayoutOptions(){return{grid_columns:4,grid_rows:"auto"}}static getConfigElement(){return document.createElement("my-rail-commute-card-editor")}static getStubConfig(e){const t=e&&e.states||{};return{entity:Object.keys(t).find(e=>e.startsWith("sensor.")&&e.endsWith("_summary")&&t[e].attributes&&(t[e].attributes.all_trains||t[e].attributes.origin_name))||""}}_runAction(e,t){const i=e&&e.action||"none",a=this._findTrain(this._model,t);switch(i){case"more-info":this._moreInfo(a&&a.train_id||this.config.entity);break;case"train-details":a&&(this._dialogId=a.train_id);break;case"refresh":this._refresh();break;case"url":this._openUrl(e);break;case"navigate":this._navigate(e)}}_moreInfo(e){const t=new Event("hass-more-info",{bubbles:!0,composed:!0});t.detail={entityId:e},this.dispatchEvent(t)}_openUrl(e){const t=this._model,i=e.url_path||`https://www.nationalrail.co.uk/journey-planner/?from=${encodeURIComponent(t.origin||"")}&to=${encodeURIComponent(t.destination||"")}`;window.open(i,"_blank","noopener")}_navigate(e){if(!e.navigation_path)return;window.history.pushState(null,"",e.navigation_path);const t=new Event("location-changed",{bubbles:!0,composed:!0});this.dispatchEvent(t)}_refresh(){this._hass&&(this._hass.callService("homeassistant","update_entity",{entity_id:this._model?this._model.activeEntityId:this.config.entity}),this._toast="Refreshing…",this._toastTimer&&clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{this._toast="",this._toastTimer=null},2e3))}_onClick(e){const t=(e.composedPath()||[]).find(e=>e&&e.getAttribute&&e.hasAttribute("data-action"));t&&this._dispatchAction(t.getAttribute("data-action"),t.dataset)}_onKeyDown(e){if(this._gestures.key(e),"Enter"!==e.key&&" "!==e.key)return;const t=(e.composedPath()||[]).find(e=>e&&e.getAttribute&&e.hasAttribute("data-action"));t&&"BUTTON"!==t.tagName&&"A"!==t.tagName&&(e.preventDefault(),this._dispatchAction(t.getAttribute("data-action"),t.dataset))}_dispatchAction(e,t){const i=this._model,a=this._repay;switch(e){case"swap":this._showReturn=!this._showReturn,this._selectedId=null,this._recompute();break;case"open-disruption":i.disruption&&this._moreInfo(i.disruption.entityId);break;case"open-delay-repay":a.open();break;case"toggle-delay-repay":a.toggle();break;case"toggle-history":this._historyOpen=!this._historyOpen;break;case"select-train":this._selectedId=t.id;break;case"dr-details":{const e=(r=t.key,[...(i.dr&&i.dr.attrs||{}).claims||[],...i.dr.pending||[]].find(e=>e.key===r));e&&a.toggleDetails(e);break}case"dr-claim":a.act("mark_delay_repay_claimed",[t.key]);break;case"dr-dismiss":a.act("dismiss_delay_repay",[t.key]);break;case"dr-claim-group":case"dr-dismiss-group":{const r=st((i.dr&&i.dr.attrs||{}).claims||[],i.dr.pending||[]).find(e=>e.key===t.group);if(!r)break;"dr-claim-group"===e?a.act("mark_delay_repay_claimed",r.claims.map(e=>e.key)):a.act("dismiss_delay_repay",r.claims.concat(r.pending).map(e=>e.key));break}case"dr-claim-all":a.actAll("mark_delay_repay_claimed");break;case"dr-dismiss-all":a.actAll("dismiss_delay_repay")}var r}_tz(){return this._hass&&this._hass.config&&this._hass.config.time_zone||""}_stateView(e,t,i){return Z`<div class="state" role="status"><ha-icon icon="${e}"></ha-icon><div class="title">${t}</div><div>${i}</div></div>`}_renderBody(e){const t=this.config;if("noentity"===e.phase)return this._stateView("mdi:train-variant","No entity selected","Select a rail commute summary sensor in the card configuration.");if("missing"===e.phase)return this._stateView("mdi:alert-circle-outline","Entity not found",`Cannot find entity: ${t.entity}`);if("unavailable"===e.phase)return this._stateView("mdi:lan-disconnect","Sensor unavailable","My Rail Commute is not reporting right now, so no departures are shown.");if("no-disruption"===e.phase)return this._stateView("mdi:check-circle-outline","No disruption detected","Trains will appear when there is disruption.");const i=this._heroTrains(e);if(!i.length)return e.hasTrainsBeforeFilter?this._stateView("mdi:filter-variant-remove","No trains match your filters","Adjust hide_on_time_trains or min_delay_to_show."):this._stateView("mdi:train-variant","No trains found","Check your time window or station codes.");const a=this._tz(),r={...e,trains:i},n=i[0],o=i[1],s=i=>t.show_leave_by?e.leaveBy.byTrainId[i&&i.train_id]:null,l=i=>!0===t.show_delay_repay&&i&&ot(i,e.dr),c=!0===t.show_history_panel,d=(i={})=>Z`<mrc-hero .train="${i.train||n}" .following="${i.single?null:o}" .config="${t}" .now="${this._now}"
      .leaveBy="${s(i.train||n)}" .followingLeaveBy="${s(o)}" .claimable="${l(i.train||n)}" .followingClaimable="${l(o)}"
      .stats="${i.single?null:e.stats}" .historyToggle="${c}" .historyOpen="${this._historyOpen}" timeZone="${a}"
      .showDestination="${e.multiDestination}"></mrc-hero>`;switch(t.view){case"line":return Z`<mrc-line .model="${r}" .config="${t}" .selectedId="${this._selectedId}" .now="${this._now}"></mrc-line>`;case"board":return Z`<mrc-board .model="${r}" .config="${t}" .now="${this._now}" timeZone="${a}"></mrc-board>`;case"compact":return Z`<mrc-list .model="${r}" .config="${t}" mode="compact" timeZone="${a}"></mrc-list>`;case"next-only":return e.isMultiLeg?Z`${e.legs.map((e,t)=>e.services[0]?Z`<div class="group-head"><span>${t+1}.</span><span>${e.origin_name} → ${e.destination_name}</span></div>${d({train:e.services[0],single:!0})}`:Q)}`:d({single:!0});case"full":return Z`${d()}<mrc-list .model="${r}" .config="${t}" mode="full" .skipFirst="${!0}" timeZone="${a}"
          style="${e.multiDestination||e.isMultiLeg?"":"margin-top:-4px"}"></mrc-list>`;default:return Z`${d()}${e.isMultiLeg?Z`<mrc-list .model="${r}" .config="${t}" mode="full" .skipFirst="${!0}" timeZone="${a}"></mrc-list>`:Q}`}}_renderFooter(e,t){const i=this.config,a=!0===i.show_last_updated,r=!0===i.show_delay_repay,n=!0===i.show_history_panel&&!t;if(!a&&!r&&!n)return Q;const o=this._repay.state.open;return Z`<div class="footer">
      ${a?Z`<span class="upd">Last updated: ${function(e,t=new Date){if(!e)return"Unknown";const i=new Date(e);if(Number.isNaN(i.getTime()))return"Unknown";const a=Math.floor((t-i)/1e3);if(a<60)return"Just now";if(a<3600){const e=Math.floor(a/60);return`${e} minute${1!==e?"s":""} ago`}if(a<86400){const e=Math.floor(a/3600);return`${e} hour${1!==e?"s":""} ago`}const r=Math.floor(a/86400);return`${r} day${1!==r?"s":""} ago`}(e.lastUpdated,this._now)}</span>`:Z`<span></span>`}
      <div class="acts">
        ${r?Z`<button class="btn icon badge-btn" data-no-gesture data-action="toggle-delay-repay" aria-pressed="${o?"true":"false"}"
          title="${o?"Hide Delay Repay claims":"Show Delay Repay claims"}" aria-label="${o?"Hide Delay Repay claims":"Show Delay Repay claims"}${e.dr.count?`, ${e.dr.count} to claim`:""}">
          <ha-icon icon="mdi:cash-refund"></ha-icon>${e.dr.count>0?Z`<span class="badge" aria-hidden="true">${e.dr.count>99?"99+":e.dr.count}</span>`:Q}</button>`:Q}
        ${n?Z`<button class="btn icon" data-no-gesture data-action="toggle-history" aria-pressed="${this._historyOpen?"true":"false"}"
          title="${this._historyOpen?"Hide reliability history":"Show reliability history"}" aria-label="${this._historyOpen?"Hide reliability history":"Show reliability history"}">
          <ha-icon icon="mdi:chart-line"></ha-icon></button>`:Q}
      </div></div>`}_renderDialog(e){const t=this._findTrain(e,this._dialogId);if(!t)return Q;const i=this._hass&&this._hass.states&&this._hass.states[t.train_id],a=this.config,r=e.legs.find(e=>e.services.some(e=>e.train_id===t.train_id));return Z`<mrc-dialog .train="${t}" .now="${this._now}" timeZone="${this._tz()}" variant="${"board"===a.view?"board":""}"
      .context="${{originLabel:t.origin||t.origin_name||r&&r.origin_name||e.origin,destLabel:e.multiDestination?t.destination||t.destination_name||"":r&&r.destination_name||e.destination,rawAttrs:i?i.attributes:t,leaveBy:!0===a.show_leave_by?e.leaveBy.byTrainId[t.train_id]:null,hasHistory:!!i}}"
      @mrc-close="${()=>{this._dialogId=null}}"
      @mrc-history="${()=>{const e=t.train_id;this._dialogId=null,this._moreInfo(e)}}"></mrc-dialog>`}render(){if(!this.config)return Q;const e=this._model,t=this.config;if(!e)return Z`<ha-card><div class="loading" role="status" aria-label="Loading"><div class="spinner"></div></div></ha-card>`;const i="ready"===e.phase,a="board"===t.view&&i,r=i?this._heroTrains(e):[],n=["hero","full","next-only"].includes(t.view),o=i&&n&&!!e.stats&&!1!==t.show_reliability_chips&&r.length>0&&"next-only"!==t.view,s=function({lastUpdated:e,nextUpdate:t,available:i=!0}={},a=new Date){if(!i)return{kind:"offline",label:"Offline"};const r=e?new Date(e):null,n=t?new Date(t):null,o=r&&!Number.isNaN(r.getTime());let s;if(n&&!Number.isNaN(n.getTime()))s=a.getTime()<=n.getTime()+12e4;else{if(!o)return{kind:"unknown",label:""};s=a.getTime()-r.getTime()<=12e5}if(s)return{kind:"live",label:"Live"};if(!o)return{kind:"stale",label:"Out of date"};const l=Math.max(1,Math.floor((a.getTime()-r.getTime())/6e4));return{kind:"stale",label:l<60?`Updated ${l} min ago`:`Updated ${Math.floor(l/60)}h ago`}}({lastUpdated:e.lastUpdated,nextUpdate:this._model&&this._hass&&this._hass.states[e.activeEntityId]&&this._hass.states[e.activeEntityId].attributes.next_update,available:i||"no-disruption"===e.phase},this._now);return Z`
      <ha-card class="${a?"board":""}" @pointerdown="${this._gestures.down}" @pointermove="${this._gestures.move}" @pointerup="${this._gestures.up}"
        @pointercancel="${this._gestures.cancel}" @pointerleave="${this._gestures.cancel}" @click="${this._onClick}" @keydown="${this._onKeyDown}">
        ${!1===t.show_header||a?Q:Z`<mrc-header title="${t.title||""}" origin="${e.origin}" destination="${e.destination}"
          .multiDestination="${e.multiDestination}" .showRoute="${!1!==t.show_route}" .canSwap="${!!e.returnEntityId}" .swapped="${e.showingReturn}" .live="${s}"></mrc-header>`}
        ${i?Z`<mrc-banners .disruption="${e.disruption}" .infeasible="${e.isMultiLeg&&!e.journeyFeasible}"
          .leaveBy="${t.show_leave_by?e.leaveBy.next:null}" .repayCount="${t.show_delay_repay?e.dr.count:0}" .now="${this._now}" timeZone="${this._tz()}"></mrc-banners>`:Q}
        <div class="body">${this._renderBody(e)}</div>
        ${i&&this._historyOpen&&t.show_history_panel?Z`<mrc-history .breakdown="${e.history}" .stats="${e.stats}" .bands="${t.history_bands}" .days="${t.history_days}"></mrc-history>`:Q}
        ${i&&t.show_delay_repay&&this._repay.state.open?Z`<mrc-delay-repay .dr="${e.dr}" .state="${this._repay.state}"></mrc-delay-repay>`:Q}
        ${i?this._renderFooter(e,o):Q}
        ${this._toast?Z`<div class="toast" role="status">${this._toast}</div>`:Q}
      </ha-card>
      ${i?this._renderDialog(e):Q}
    `}}customElements.define("my-rail-commute-card",fi),window.customCards=window.customCards||[],window.customCards.push({type:"my-rail-commute-card",name:"My Rail Commute Card",description:"Do I need to leave now? Live UK rail departures, a countdown, route map, departure board and reliability history.",preview:!0,documentationURL:"https://github.com/adamf83/lovelace-my-rail-commute-card"});export{fi as default};
