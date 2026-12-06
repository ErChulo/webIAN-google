var _=`
  :host {
    display: inline-flex;
    align-items: baseline;
    vertical-align: baseline;
    font-family: inherit;
    font-size: inherit;
    line-height: 1;
    white-space: nowrap;
    --act-script-scale: 0.68;
    --act-script-gap: 0.04em;
    --act-row-offset: 0.36em;
    --act-stroke: max(1px, 0.065em);
    --act-twolet-kern: -0.07em;
  }

  /* 4-corner script grid (actsymb) */
  .grid {
    display: inline-grid;
    grid-template-columns: auto auto auto;
    grid-template-rows: auto;
    align-items: baseline;
  }

  .principal {
    grid-column: 2;
    grid-row: 1;
    align-self: baseline;
    padding: 0 var(--act-script-gap);
  }

  .script {
    font-size: calc(var(--act-script-scale) * 1em);
    line-height: 1;
  }

  /* All cells share the principal's baseline; visual offsets do not move it. */
  .ul, .ll { grid-column: 1; grid-row: 1; text-align: right; }
  .ur, .lr { grid-column: 3; grid-row: 1; text-align: left; }
  .ul, .ur { transform: translateY(calc(-2.08 * var(--act-row-offset))); }
  .ll, .lr { transform: translateY(calc(0.667 * var(--act-row-offset))); }

  /* Extended actsymb prefix for premium, \reserve, paidup */
  .prefix-wrap {
    display: inline-flex;
    align-items: baseline;
  }
  .prefix-char {
    margin-right: 0.03em;
  }

  /* Two-letter symbols 	woletsymb e.g. (IA), (DA) */
  .twolet {
    display: inline-flex;
    align-items: baseline;
  }
  .twolet-second {
    margin-left: var(--act-twolet-kern);
  }

  /* Actuarial Angle (angl) */
  .angl {
    display: inline-block;
    border-top: var(--act-stroke) solid currentColor;
    border-right: var(--act-stroke) solid currentColor;
    padding: 0.08em 0.14em 0 0.05em;
    margin-left: 0.04em;
    line-height: 0.92;
  }

  /* Joint status roof (overanglebracket / group) */
  .roof {
    display: inline-block;
    border-top: var(--act-stroke) solid currentColor;
    border-left: var(--act-stroke) solid currentColor;
    border-right: var(--act-stroke) solid currentColor;
    padding: 0.08em 0.08em 0 0.08em;
    line-height: 0.92;
  }

  /* Joint overline (joint) */
  .overline {
    display: inline-block;
    border-top: var(--act-stroke) solid currentColor;
    padding-top: 0.06em;
    line-height: 0.94;
  }

  /* Precedence Stacking (
thtop / 
thbottom) */
  .preced-wrap {
    position: relative;
    display: inline-block;
    vertical-align: baseline;
    line-height: inherit;
  }
  .preced-num {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    font-size: 0.72em;
    line-height: 1;
  }
  .preced-num:first-child { bottom: calc(100% + 0.3em); }
  .preced-num:last-child { top: 100%; }

  /* Top accents (due \xA8, continuous \xAF, paid-up ~, ring \xB0) */
  .accent-wrap {
    position: relative;
    display: inline-block;
  }
  /* Draw the due dots inside the letter's own box, without a spacing glyph. */
  .accent-due {
    position: absolute;
    left: 50%;
    top: 0.06em;
    width: 0.36em;
    height: 0.1em;
    transform: translateX(-50%);
    pointer-events: none;
  }
  .accent-due::before, .accent-due::after {
    content: '';
    position: absolute;
    width: 0.1em;
    height: 0.1em;
    border-radius: 50%;
    background: currentColor;
  }
  .accent-due::before { left: 0; }
  .accent-due::after { right: 0; }
  .accent-mark {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    bottom: 0.72em;
    font-size: 0.85em;
    line-height: 1;
    pointer-events: none;
  }
  .accent-ring {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    bottom: 0.74em;
    font-size: 0.78em;
    line-height: 1;
    pointer-events: none;
  }
  .accent-bar {
    position: absolute;
    left: 0.02em;
    right: 0.02em;
    bottom: 0.78em;
    border-top: var(--act-stroke) solid currentColor;
    pointer-events: none;
  }
  /* Unsupported macro / nesting overflow \u2014 visible, not alarming. */
  .err {
    color: #c9504a;
    text-decoration: underline dotted;
    text-underline-offset: 2px;
  }
`,C=null;function j(){return C||(typeof CSSStyleSheet>"u"||typeof CSSStyleSheet.prototype.replaceSync!="function"?null:(C=new CSSStyleSheet,C.replaceSync(_),C))}function A(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}var q=100;function W(t,n){return`<span class="err" title="${A(n)}">${A(t)}</span>`}function m(t,n){for(;n<t.length&&/\s/.test(t[n]);)n++;if(t[n]!=="{")return null;let s=0,e=n+1;if(t.indexOf("}",e)===-1)return{value:t.slice(e),nextPos:t.length};for(let p=n;p<t.length;p++)if(t[p]==="{")s++;else if(t[p]==="}"&&(s--,s===0))return{value:t.slice(e,p),nextPos:p+1};return{value:t.slice(e),nextPos:t.length}}function h(t,n){let s=n;for(;s<t.length&&/\s/.test(t[s]);)s++;if(t[s]!=="[")return null;let e=0,p=s+1;if(t.indexOf("]",p)===-1)return null;for(let a=s;a<t.length;a++)if(t[a]==="[")e++;else if(t[a]==="]"&&(e--,e===0))return{value:t.slice(p,a),nextPos:a+1};return null}function H(t,n){return t.startsWith("**",n)?{stars:"**",nextPos:n+2}:t[n]==="*"?{stars:"*",nextPos:n+1}:{stars:"",nextPos:n}}function L({prefix:t="",ul:n="",ll:s="",principal:e="",ur:p="",lr:a="",accent:x="",prefixAccent:v=""},f=0){let b="";x==="due"?b='<span class="accent-due" aria-hidden="true"></span>':x==="bar"?b='<span class="accent-bar"></span>':x==="tilde"?b='<span class="accent-mark">&tilde;</span>':x==="ring"&&(b='<span class="accent-ring">&deg;</span>');let w=v==="bar"?`<span class="accent-wrap"><span class="accent-bar"></span>${o(t,f+1)}</span>`:o(t,f+1),P=`
    <span class="grid" part="grid">
      <span class="script ul" part="ul">${o(n,f+1)}</span>
      <span class="script ll" part="ll">${o(s,f+1)}</span>
      <span class="principal" part="principal">
        <span class="accent-wrap">${b}${e}</span>
      </span>
      <span class="script ur" part="ur">${o(p,f+1)}</span>
      <span class="script lr" part="lr">${o(a,f+1)}</span>
    </span>
  `;return t?`<span class="prefix-wrap"><span class="prefix-char">${w}</span>(${P})</span>`:P}function o(t,n=0){if(!t)return"";if(n>q)return W(t,"Nesting too deep");let s="",e=0;for(;e<t.length;){if(t[e]!=="\\"){t[e]!=="{"&&t[e]!=="}"&&(s+=A(t[e])),e++;continue}let p=t.slice(e+1).match(/^[a-zA-Z]+/);if(!p){s+=A(t[e]),e++;continue}let a=p[0];if(e+=1+a.length,a==="actsymb"){let r=h(t,e);r&&(e=r.nextPos);let i=r?h(t,e):null;i&&(e=i.nextPos);let c=i?h(t,e):null;c&&(e=c.nextPos);let l=m(t,e),u=l?o(l.value,n+1):"";l&&(e=l.nextPos);let d=m(t,e),y=d?d.value:"";d&&(e=d.nextPos);let g=h(t,e),S=g?g.value:"";g&&(e=g.nextPos),s+=L({ll:r?.value||"",ul:i?.value||"",prefix:c?.value||"",principal:u,lr:y,ur:S},n);continue}if(a==="twoletsymb"){let r=h(t,e);r&&(e=r.nextPos);let i=m(t,e);i&&(e=i.nextPos);let c=m(t,e);c&&(e=c.nextPos),s+=`<span class="twolet">(${o(i?.value||"",n+1)}<span class="twolet-second">${o(c?.value||"",n+1)}</span>)</span>`;continue}if(a==="angl"||a==="actuarialangle"){let r=m(t,e);r&&(e=r.nextPos),s+=`<span class="angl">${o(r?.value||"",n+1)}</span>`;continue}if(a==="angln"||a==="anglr"||a==="anglk"){s+=`<span class="angl">${a.slice(-1)}</span>`;continue}if(a==="overanglebracket"||a==="group"){let r=m(t,e);r&&(e=r.nextPos),s+=`<span class="roof">${o(r?.value||"",n+1)}</span>`;continue}if(a==="joint"||a==="overline"||a==="bar"){let r=m(t,e);r&&(e=r.nextPos),s+=`<span class="overline">${o(r?.value||"",n+1)}</span>`;continue}if(a==="nthtop"||a==="nthbottom"){e=H(t,e).nextPos;let r=h(t,e);r&&(e=r.nextPos);let i=m(t,e);i&&(e=i.nextPos);let c=m(t,e);c&&(e=c.nextPos);let l=`<span class="preced-num">${o(i?.value||"",n+1)}</span>`,u=`<span>${o(c?.value||"",n+1)}</span>`;s+=a==="nthtop"?`<span class="preced-wrap">${l}${u}</span>`:`<span class="preced-wrap">${u}${l}</span>`;continue}let x={first:"1",second:"2",third:"3"},v=a.match(/^(first|second|third)(top|bottom)$/);if(v){e=H(t,e).nextPos;let r=m(t,e);r&&(e=r.nextPos);let i=`<span class="preced-num">${x[v[1]]}</span>`,c=`<span>${o(r?.value||"",n+1)}</span>`;s+=v[2]==="top"?`<span class="preced-wrap">${i}${c}</span>`:`<span class="preced-wrap">${c}${i}</span>`;continue}if(a==="term"||a==="pureendow"||a==="endow"){let r=m(t,e);r&&(e=r.nextPos);let i=m(t,e);i&&(e=i.nextPos);let c=o(r?.value||"",n+1),l=o(i?.value||"",n+1);a==="term"&&(s+=`<span class="preced-wrap"><span class="preced-num">1</span><span>${c}</span></span>:<span class="angl">${l}</span>`),a==="pureendow"&&(s+=`${c}:<span class="preced-wrap"><span class="preced-num">1</span><span class="angl">${l}</span></span>`),a==="endow"&&(s+=`${c}:<span class="angl">${l}</span>`);continue}if(a==="termxn"){s+='<span class="preced-wrap"><span class="preced-num">1</span><span>x</span></span>:<span class="angl">n</span>';continue}if(a==="pureendowxn"){s+='x:<span class="preced-wrap"><span class="preced-num">1</span><span class="angl">n</span></span>';continue}if(a==="endowxn"){s+='x:<span class="angl">n</span>';continue}let f={lx:{sym:"l",type:"other"},Lx:{sym:"L",type:"other"},dx:{sym:"d",type:"other"},Dx:{sym:"D",type:"other"},px:{sym:"p",type:"other"},qx:{sym:"q",type:"other"},Ax:{sym:"A",type:"ins"},Ex:{sym:"E",type:"ins"},ax:{sym:"a",type:"ann"},sx:{sym:"s",type:"ann"},aringx:{sym:"a",accent:"ring",type:"other"},eringx:{sym:"e",accent:"ring",type:"other"},Px:{sym:"P",type:"other"},Vx:{sym:"V",type:"other"},Wx:{sym:"W",type:"other"}};if(f[a]){let r=f[a],{stars:i,nextPos:c}=H(t,e);e=c;let l=r.accent||"";r.type==="ins"&&i==="*"&&(l="bar"),r.type==="ann"&&(i==="*"&&(l="bar"),i==="**"&&(l="due"));let u=h(t,e);u&&(e=u.nextPos);let d=u?h(t,e):null;d&&(e=d.nextPos);let y=m(t,e);y&&(e=y.nextPos);let g=h(t,e);g&&(e=g.nextPos),s+=L({ll:u?.value||"",ul:d?.value||"",principal:r.sym,lr:y?.value||"",ur:g?.value||"",accent:l},n);continue}let b={IA:{first:"I",second:"A",type:"ins"},DA:{first:"D",second:"A",type:"ins"},Ia:{first:"I",second:"a",type:"ann"},Is:{first:"I",second:"s",type:"ann"},Da:{first:"D",second:"a",type:"ann"},Ds:{first:"D",second:"s",type:"ann"}};if(b[a]){let r=b[a],{stars:i,nextPos:c}=H(t,e);e=c;let l="";r.type==="ins"&&i==="*"&&(l="bar"),r.type==="ann"&&(i==="*"&&(l="bar"),i==="**"&&(l="due"));let u=h(t,e);u&&(e=u.nextPos);let d=u?h(t,e):null;d&&(e=d.nextPos);let y=m(t,e);y&&(e=y.nextPos);let g=h(t,e);g&&(e=g.nextPos);let S=r.second;l==="bar"&&(S=`<span class="accent-wrap"><span class="accent-bar"></span>${r.second}</span>`),l==="due"&&(S=`<span class="accent-wrap"><span class="accent-due" aria-hidden="true"></span>${r.second}</span>`);let X=`<span class="twolet">(${r.first}<span class="twolet-second">${S}</span>)</span>`;s+=L({ll:u?.value||"",ul:d?.value||"",principal:X,lr:y?.value||"",ur:g?.value||""},n);continue}let w={premium:"P",reserve:"V",paidup:"W"};if(w[a]){let r=w[a],{stars:i,nextPos:c}=H(t,e);e=c;let l=i==="*"?"bar":"",u=h(t,e);u&&(e=u.nextPos);let d=u?h(t,e):null;d&&(e=d.nextPos);let y=m(t,e);y&&(e=y.nextPos);let g=h(t,e);g&&(e=g.nextPos),s+=L({prefix:r,ll:u?.value||"",ul:d?.value||"",principal:o(y?.value||"",n+1),lr:"",ur:g?.value||"",accent:"",prefixAccent:l},n);continue}if(a==="infty"){s+="&infin;";continue}let P=m(t,e);P&&(e=P.nextPos),s+=W(`\\${a}`,`Unsupported macro \\${a}`),P&&(s+=o(P.value,n+1))}return s}var V=typeof HTMLElement>"u"?class{}:HTMLElement,k=class extends V{constructor(){if(super(),typeof this.attachShadow=="function"){let n=this.attachShadow({mode:"open"}),s=j();s&&(n.adoptedStyleSheets=[s])}}connectedCallback(){this.render()}attributeChangedCallback(){this.render()}};function E(t,n){for(let s of n)Object.defineProperty(t,s,{configurable:!0,enumerable:!0,get(){return this.getAttribute(s)??""},set(e){e===""||e==null?this.removeAttribute(s):this.setAttribute(s,String(e))}})}function B(t,n){for(let s of n)Object.defineProperty(t,s,{configurable:!0,enumerable:!0,get(){return this.hasAttribute(s)},set(e){e?this.setAttribute(s,""):this.removeAttribute(s)}})}var I=class extends k{render(){this.shadowRoot.innerHTML='<span class="angl"><slot></slot></span>'}},z=class extends k{render(){this.shadowRoot.innerHTML='<span class="roof"><slot></slot></span>'}},O=class extends k{static get observedAttributes(){return["pos","num"]}render(){let n=this.getAttribute("pos")||"top",e=`<span class="preced-num">${A(this.getAttribute("num")||"")}</span>`;this.shadowRoot.innerHTML=n==="bottom"?`<span class="preced-wrap"><slot></slot>${e}</span>`:`<span class="preced-wrap">${e}<slot></slot></span>`}},T=class extends k{static get observedAttributes(){return["first","second","accent"]}render(){let n=A(this.getAttribute("first")||"I"),s=A(this.getAttribute("second")||"A"),e=this.getAttribute("accent")||"",p=s;e==="bar"&&(p=`<span class="accent-wrap"><span class="accent-bar"></span>${s}</span>`),e==="due"&&(p=`<span class="accent-wrap"><span class="accent-due" aria-hidden="true"></span>${s}</span>`),this.shadowRoot.innerHTML=`<span class="twolet">(${n}<span class="twolet-second">${p}</span>)</span>`}},M=class extends k{static get observedAttributes(){return["principal","ul","ll","ur","lr","accent","prefix"]}getConfig(){return{principal:this.getAttribute("principal")||"",ul:this.getAttribute("ul")||"",ll:this.getAttribute("ll")||"",ur:this.getAttribute("ur")||"",lr:this.getAttribute("lr")||"",accent:this.getAttribute("accent")||"",prefix:this.getAttribute("prefix")||""}}render(){let{principal:n,ul:s,ll:e,ur:p,lr:a,accent:x,prefix:v}=this.getConfig(),f="";x==="due"?f='<span class="accent-due" aria-hidden="true"></span>':x==="bar"?f='<span class="accent-bar"></span>':x==="tilde"?f='<span class="accent-mark">&tilde;</span>':x==="ring"&&(f='<span class="accent-ring">&deg;</span>');let b=`
      <span class="grid" part="grid">
        <span class="script ul" part="ul">${o(s)}</span>
        <span class="script ll" part="ll">${o(e)}</span>
        <span class="principal" part="principal">
          <span class="accent-wrap">${f}${o(n)}</span>
        </span>
        <span class="script ur" part="ur">${o(p)}</span>
        <span class="script lr" part="lr">${o(a)}</span>
      </span>
    `;this.shadowRoot.innerHTML=v?`<span class="prefix-wrap"><span class="prefix-char">${o(v)}</span>(${b})</span>`:b}},D=class extends M{static get observedAttributes(){return["x","n","t","m","top","ur","due","continuous","paidup","ring","prefix"]}getConfig(){let n=this.constructor.principalChar||"",s=this.constructor.defaultAccent||"",e=this.getAttribute("x")||"",p=this.getAttribute("n")||"",a=this.getAttribute("t")||"",x=this.getAttribute("m")||"",v=this.getAttribute("top")||"",f=this.getAttribute("ur")||"",b=this.getAttribute("prefix")||"",w=s;this.hasAttribute("due")&&(w="due"),this.hasAttribute("continuous")&&(w="bar"),this.hasAttribute("paidup")&&(w="tilde"),this.hasAttribute("ring")&&(w="ring");let P=p?`${e?":":""}\\angl{${p}}`:"";return{principal:n,ul:v,ll:a||x,ur:f,lr:`${e}${P}`,accent:w,prefix:b}}};E(M.prototype,["principal","ul","ll","ur","lr","accent","prefix"]);E(O.prototype,["pos","num"]);E(T.prototype,["first","second","accent"]);E(D.prototype,["x","n","t","m","top"]);B(D.prototype,["due","continuous","paidup","ring"]);function $(t,n=""){return class extends D{static get principalChar(){return t}static get defaultAccent(){return n}}}var R=class extends k{connectedCallback(){this.render(),this._observer||(this._observer=new MutationObserver(()=>this.render()),this._observer.observe(this,{childList:!0,characterData:!0,subtree:!0}))}disconnectedCallback(){this._observer?.disconnect()}render(){this.shadowRoot.innerHTML=o(this.textContent.trim())}},J={"act-angl":I,"act-roof":z,"act-preced":O,"act-twolet":T,"act-symb":M,"act-ax":$("A"),"act-annuity":$("a"),"act-sx":$("s"),"act-ex":$("E"),"act-px":$("p"),"act-qx":$("q"),"act-lx":$("l"),"act-dx":$("d"),"act-vx":$("V"),"act-wx":$("W"),"act-math":R};if(typeof customElements<"u")for(let[t,n]of Object.entries(J))customElements.get(t)||customElements.define(t,n);export{I as ActAngl,R as ActMath,O as ActPreced,z as ActRoof,D as ActShorthand,M as ActSymb,T as ActTwoLet,o as renderTex};
