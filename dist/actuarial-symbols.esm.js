var q=`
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
    grid-template-rows: var(--act-row-offset) auto var(--act-row-offset);
    align-items: baseline;
  }

  .principal {
    grid-column: 2;
    grid-row: 1 / 4;
    align-self: baseline;
    padding: 0 var(--act-script-gap);
  }

  .script {
    font-size: var(--act-script-scale);
    line-height: 1;
  }

  .ul { grid-column: 1; grid-row: 1; text-align: right; align-self: end; }
  .ll { grid-column: 1; grid-row: 3; text-align: right; align-self: start; }
  .ur { grid-column: 3; grid-row: 1; text-align: left;  align-self: end; }
  .lr { grid-column: 3; grid-row: 3; text-align: left;  align-self: start; }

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
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    vertical-align: baseline;
    line-height: 0.85;
  }
  .preced-num {
    font-size: 0.72em;
    line-height: 0.9;
  }

  /* Top accents (due \xA8, continuous \xAF, paid-up ~, ring \xB0) */
  .accent-wrap {
    position: relative;
    display: inline-block;
  }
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
`,C=null;function j(){return C||(typeof CSSStyleSheet>"u"||typeof CSSStyleSheet.prototype.replaceSync!="function"?null:(C=new CSSStyleSheet,C.replaceSync(q),C))}function A(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}var V=100;function W(e,n){return`<span class="err" title="${A(n)}">${A(e)}</span>`}function m(e,n){for(;n<e.length&&/\s/.test(e[n]);)n++;if(e[n]!=="{")return null;let s=0,t=n+1;if(e.indexOf("}",t)===-1)return{value:e.slice(t),nextPos:e.length};for(let p=n;p<e.length;p++)if(e[p]==="{")s++;else if(e[p]==="}"&&(s--,s===0))return{value:e.slice(t,p),nextPos:p+1};return{value:e.slice(t),nextPos:e.length}}function x(e,n){let s=n;for(;s<e.length&&/\s/.test(e[s]);)s++;if(e[s]!=="[")return null;let t=0,p=s+1;if(e.indexOf("]",p)===-1)return null;for(let a=s;a<e.length;a++)if(e[a]==="[")t++;else if(e[a]==="]"&&(t--,t===0))return{value:e.slice(p,a),nextPos:a+1};return null}function H(e,n){return e.startsWith("**",n)?{stars:"**",nextPos:n+2}:e[n]==="*"?{stars:"*",nextPos:n+1}:{stars:"",nextPos:n}}function O({prefix:e="",ul:n="",ll:s="",principal:t="",ur:p="",lr:a="",accent:h="",prefixAccent:v=""},f=0){let b="";h==="due"?b='<span class="accent-mark">&uml;</span>':h==="bar"?b='<span class="accent-bar"></span>':h==="tilde"?b='<span class="accent-mark">&tilde;</span>':h==="ring"&&(b='<span class="accent-ring">&deg;</span>');let w=v==="bar"?`<span class="accent-wrap"><span class="accent-bar"></span>${c(e,f+1)}</span>`:c(e,f+1),P=`
    <span class="grid" part="grid">
      <span class="script ul" part="ul">${c(n,f+1)}</span>
      <span class="script ll" part="ll">${c(s,f+1)}</span>
      <span class="principal" part="principal">
        <span class="accent-wrap">${b}${t}</span>
      </span>
      <span class="script ur" part="ur">${c(p,f+1)}</span>
      <span class="script lr" part="lr">${c(a,f+1)}</span>
    </span>
  `;return e?`<span class="prefix-wrap"><span class="prefix-char">${w}</span>(${P})</span>`:P}function c(e,n=0){if(!e)return"";if(n>V)return W(e,"Nesting too deep");let s="",t=0;for(;t<e.length;){if(e[t]!=="\\"){e[t]!=="{"&&e[t]!=="}"&&(s+=A(e[t])),t++;continue}let p=e.slice(t+1).match(/^[a-zA-Z]+/);if(!p){s+=A(e[t]),t++;continue}let a=p[0];if(t+=1+a.length,a==="actsymb"){let r=x(e,t);r&&(t=r.nextPos);let i=r?x(e,t):null;i&&(t=i.nextPos);let o=i?x(e,t):null;o&&(t=o.nextPos);let l=m(e,t),u=l?c(l.value,n+1):"";l&&(t=l.nextPos);let d=m(e,t),y=d?d.value:"";d&&(t=d.nextPos);let g=x(e,t),S=g?g.value:"";g&&(t=g.nextPos),s+=O({ll:r?.value||"",ul:i?.value||"",prefix:o?.value||"",principal:u,lr:y,ur:S},n);continue}if(a==="twoletsymb"){let r=x(e,t);r&&(t=r.nextPos);let i=m(e,t);i&&(t=i.nextPos);let o=m(e,t);o&&(t=o.nextPos),s+=`<span class="twolet">(${c(i?.value||"",n+1)}<span class="twolet-second">${c(o?.value||"",n+1)}</span>)</span>`;continue}if(a==="angl"||a==="actuarialangle"){let r=m(e,t);r&&(t=r.nextPos),s+=`<span class="angl">${c(r?.value||"",n+1)}</span>`;continue}if(a==="angln"||a==="anglr"||a==="anglk"){s+=`<span class="angl">${a.slice(-1)}</span>`;continue}if(a==="overanglebracket"||a==="group"){let r=m(e,t);r&&(t=r.nextPos),s+=`<span class="roof">${c(r?.value||"",n+1)}</span>`;continue}if(a==="joint"||a==="overline"||a==="bar"){let r=m(e,t);r&&(t=r.nextPos),s+=`<span class="overline">${c(r?.value||"",n+1)}</span>`;continue}if(a==="nthtop"||a==="nthbottom"){t=H(e,t).nextPos;let r=x(e,t);r&&(t=r.nextPos);let i=m(e,t);i&&(t=i.nextPos);let o=m(e,t);o&&(t=o.nextPos);let l=`<span class="preced-num">${c(i?.value||"",n+1)}</span>`,u=`<span>${c(o?.value||"",n+1)}</span>`;s+=a==="nthtop"?`<span class="preced-wrap">${l}${u}</span>`:`<span class="preced-wrap">${u}${l}</span>`;continue}let h={first:"1",second:"2",third:"3"},v=a.match(/^(first|second|third)(top|bottom)$/);if(v){t=H(e,t).nextPos;let r=m(e,t);r&&(t=r.nextPos);let i=`<span class="preced-num">${h[v[1]]}</span>`,o=`<span>${c(r?.value||"",n+1)}</span>`;s+=v[2]==="top"?`<span class="preced-wrap">${i}${o}</span>`:`<span class="preced-wrap">${o}${i}</span>`;continue}if(a==="term"||a==="pureendow"||a==="endow"){let r=m(e,t);r&&(t=r.nextPos);let i=m(e,t);i&&(t=i.nextPos);let o=c(r?.value||"",n+1),l=c(i?.value||"",n+1);a==="term"&&(s+=`<span class="preced-wrap"><span class="preced-num">1</span><span>${o}</span></span>:<span class="angl">${l}</span>`),a==="pureendow"&&(s+=`${o}:<span class="preced-wrap"><span class="preced-num">1</span><span class="angl">${l}</span></span>`),a==="endow"&&(s+=`${o}:<span class="angl">${l}</span>`);continue}if(a==="termxn"){s+='<span class="preced-wrap"><span class="preced-num">1</span><span>x</span></span>:<span class="angl">n</span>';continue}if(a==="pureendowxn"){s+='x:<span class="preced-wrap"><span class="preced-num">1</span><span class="angl">n</span></span>';continue}if(a==="endowxn"){s+='x:<span class="angl">n</span>';continue}let f={lx:{sym:"l",type:"other"},Lx:{sym:"L",type:"other"},dx:{sym:"d",type:"other"},Dx:{sym:"D",type:"other"},px:{sym:"p",type:"other"},qx:{sym:"q",type:"other"},Ax:{sym:"A",type:"ins"},Ex:{sym:"E",type:"ins"},ax:{sym:"a",type:"ann"},sx:{sym:"s",type:"ann"},aringx:{sym:"a",accent:"ring",type:"other"},eringx:{sym:"e",accent:"ring",type:"other"},Px:{sym:"P",type:"other"},Vx:{sym:"V",type:"other"},Wx:{sym:"W",type:"other"}};if(f[a]){let r=f[a],{stars:i,nextPos:o}=H(e,t);t=o;let l=r.accent||"";r.type==="ins"&&i==="*"&&(l="bar"),r.type==="ann"&&(i==="*"&&(l="bar"),i==="**"&&(l="due"));let u=x(e,t);u&&(t=u.nextPos);let d=u?x(e,t):null;d&&(t=d.nextPos);let y=m(e,t);y&&(t=y.nextPos);let g=x(e,t);g&&(t=g.nextPos),s+=O({ll:u?.value||"",ul:d?.value||"",principal:r.sym,lr:y?.value||"",ur:g?.value||"",accent:l},n);continue}let b={IA:{first:"I",second:"A",type:"ins"},DA:{first:"D",second:"A",type:"ins"},Ia:{first:"I",second:"a",type:"ann"},Is:{first:"I",second:"s",type:"ann"},Da:{first:"D",second:"a",type:"ann"},Ds:{first:"D",second:"s",type:"ann"}};if(b[a]){let r=b[a],{stars:i,nextPos:o}=H(e,t);t=o;let l="";r.type==="ins"&&i==="*"&&(l="bar"),r.type==="ann"&&(i==="*"&&(l="bar"),i==="**"&&(l="due"));let u=x(e,t);u&&(t=u.nextPos);let d=u?x(e,t):null;d&&(t=d.nextPos);let y=m(e,t);y&&(t=y.nextPos);let g=x(e,t);g&&(t=g.nextPos);let S=r.second;l==="bar"&&(S=`<span class="accent-wrap"><span class="accent-bar"></span>${r.second}</span>`),l==="due"&&(S=`<span class="accent-wrap"><span class="accent-mark">&uml;</span>${r.second}</span>`);let _=`<span class="twolet">(${r.first}<span class="twolet-second">${S}</span>)</span>`;s+=O({ll:u?.value||"",ul:d?.value||"",principal:_,lr:y?.value||"",ur:g?.value||""},n);continue}let w={premium:"P",reserve:"V",paidup:"W"};if(w[a]){let r=w[a],{stars:i,nextPos:o}=H(e,t);t=o;let l=i==="*"?"bar":"",u=x(e,t);u&&(t=u.nextPos);let d=u?x(e,t):null;d&&(t=d.nextPos);let y=m(e,t);y&&(t=y.nextPos);let g=x(e,t);g&&(t=g.nextPos),s+=O({prefix:r,ll:u?.value||"",ul:d?.value||"",principal:c(y?.value||"",n+1),lr:"",ur:g?.value||"",accent:"",prefixAccent:l},n);continue}if(a==="infty"){s+="&infin;";continue}let P=m(e,t);P&&(t=P.nextPos),s+=W(`\\${a}`,`Unsupported macro \\${a}`),P&&(s+=c(P.value,n+1))}return s}var B=typeof HTMLElement>"u"?class{}:HTMLElement,k=class extends B{constructor(){if(super(),typeof this.attachShadow=="function"){let n=this.attachShadow({mode:"open"}),s=j();s&&(n.adoptedStyleSheets=[s])}}connectedCallback(){this.render()}attributeChangedCallback(){this.render()}};function E(e,n){for(let s of n)Object.defineProperty(e,s,{configurable:!0,enumerable:!0,get(){return this.getAttribute(s)??""},set(t){t===""||t==null?this.removeAttribute(s):this.setAttribute(s,String(t))}})}function X(e,n){for(let s of n)Object.defineProperty(e,s,{configurable:!0,enumerable:!0,get(){return this.hasAttribute(s)},set(t){t?this.setAttribute(s,""):this.removeAttribute(s)}})}var I=class extends k{render(){this.shadowRoot.innerHTML='<span class="angl"><slot></slot></span>'}},z=class extends k{render(){this.shadowRoot.innerHTML='<span class="roof"><slot></slot></span>'}},T=class extends k{static get observedAttributes(){return["pos","num"]}render(){let n=this.getAttribute("pos")||"top",t=`<span class="preced-num">${A(this.getAttribute("num")||"")}</span>`;this.shadowRoot.innerHTML=n==="bottom"?`<span class="preced-wrap"><slot></slot>${t}</span>`:`<span class="preced-wrap">${t}<slot></slot></span>`}},D=class extends k{static get observedAttributes(){return["first","second","accent"]}render(){let n=A(this.getAttribute("first")||"I"),s=A(this.getAttribute("second")||"A"),t=this.getAttribute("accent")||"",p=s;t==="bar"&&(p=`<span class="accent-wrap"><span class="accent-bar"></span>${s}</span>`),t==="due"&&(p=`<span class="accent-wrap"><span class="accent-mark">&uml;</span>${s}</span>`),this.shadowRoot.innerHTML=`<span class="twolet">(${n}<span class="twolet-second">${p}</span>)</span>`}},M=class extends k{static get observedAttributes(){return["principal","ul","ll","ur","lr","accent","prefix"]}getConfig(){return{principal:this.getAttribute("principal")||"",ul:this.getAttribute("ul")||"",ll:this.getAttribute("ll")||"",ur:this.getAttribute("ur")||"",lr:this.getAttribute("lr")||"",accent:this.getAttribute("accent")||"",prefix:this.getAttribute("prefix")||""}}render(){let{principal:n,ul:s,ll:t,ur:p,lr:a,accent:h,prefix:v}=this.getConfig(),f="";h==="due"?f='<span class="accent-mark">&uml;</span>':h==="bar"?f='<span class="accent-bar"></span>':h==="tilde"?f='<span class="accent-mark">&tilde;</span>':h==="ring"&&(f='<span class="accent-ring">&deg;</span>');let b=`
      <span class="grid" part="grid">
        <span class="script ul" part="ul">${c(s)}</span>
        <span class="script ll" part="ll">${c(t)}</span>
        <span class="principal" part="principal">
          <span class="accent-wrap">${f}${c(n)}</span>
        </span>
        <span class="script ur" part="ur">${c(p)}</span>
        <span class="script lr" part="lr">${c(a)}</span>
      </span>
    `;this.shadowRoot.innerHTML=v?`<span class="prefix-wrap"><span class="prefix-char">${c(v)}</span>(${b})</span>`:b}},L=class extends M{static get observedAttributes(){return["x","n","t","m","top","ur","due","continuous","paidup","ring","prefix"]}getConfig(){let n=this.constructor.principalChar||"",s=this.constructor.defaultAccent||"",t=this.getAttribute("x")||"",p=this.getAttribute("n")||"",a=this.getAttribute("t")||"",h=this.getAttribute("m")||"",v=this.getAttribute("top")||"",f=this.getAttribute("ur")||"",b=this.getAttribute("prefix")||"",w=s;this.hasAttribute("due")&&(w="due"),this.hasAttribute("continuous")&&(w="bar"),this.hasAttribute("paidup")&&(w="tilde"),this.hasAttribute("ring")&&(w="ring");let P=p?`${t?":":""}\\angl{${p}}`:"";return{principal:n,ul:v,ll:a||h,ur:f,lr:`${t}${P}`,accent:w,prefix:b}}};E(M.prototype,["principal","ul","ll","ur","lr","accent","prefix"]);E(T.prototype,["pos","num"]);E(D.prototype,["first","second","accent"]);E(L.prototype,["x","n","t","m","top"]);X(L.prototype,["due","continuous","paidup","ring"]);function $(e,n=""){return class extends L{static get principalChar(){return e}static get defaultAccent(){return n}}}var R=class extends k{connectedCallback(){this.render(),this._observer||(this._observer=new MutationObserver(()=>this.render()),this._observer.observe(this,{childList:!0,characterData:!0,subtree:!0}))}disconnectedCallback(){this._observer?.disconnect()}render(){this.shadowRoot.innerHTML=c(this.textContent.trim())}},J={"act-angl":I,"act-roof":z,"act-preced":T,"act-twolet":D,"act-symb":M,"act-ax":$("A"),"act-annuity":$("a"),"act-sx":$("s"),"act-ex":$("E"),"act-px":$("p"),"act-qx":$("q"),"act-lx":$("l"),"act-dx":$("d"),"act-vx":$("V"),"act-wx":$("W"),"act-math":R};if(typeof customElements<"u")for(let[e,n]of Object.entries(J))customElements.get(e)||customElements.define(e,n);export{I as ActAngl,R as ActMath,T as ActPreced,z as ActRoof,L as ActShorthand,M as ActSymb,D as ActTwoLet,c as renderTex};
