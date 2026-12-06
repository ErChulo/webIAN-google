var O=new CSSStyleSheet;O.replaceSync(`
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
`);function A(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function m(e,s){for(;s<e.length&&/\s/.test(e[s]);)s++;if(e[s]!=="{")return null;let t=0,i=s+1;for(let n=s;n<e.length;n++)if(e[n]==="{")t++;else if(e[n]==="}"&&(t--,t===0))return{value:e.slice(i,n),nextPos:n+1};return{value:e.slice(i),nextPos:e.length}}function h(e,s){let t=s;for(;t<e.length&&/\s/.test(e[t]);)t++;if(e[t]!=="[")return null;let i=0,n=t+1;for(let x=t;x<e.length;x++)if(e[x]==="[")i++;else if(e[x]==="]"&&(i--,i===0))return{value:e.slice(n,x),nextPos:x+1};return null}function k(e,s){return e.startsWith("**",s)?{stars:"**",nextPos:s+2}:e[s]==="*"?{stars:"*",nextPos:s+1}:{stars:"",nextPos:s}}function S({prefix:e="",ul:s="",ll:t="",principal:i="",ur:n="",lr:x="",accent:g="",prefixAccent:v=""}){let u="";g==="due"?u='<span class="accent-mark">&uml;</span>':g==="bar"?u='<span class="accent-bar"></span>':g==="tilde"?u='<span class="accent-mark">&tilde;</span>':g==="ring"&&(u='<span class="accent-ring">&deg;</span>');let w=v==="bar"?`<span class="accent-wrap"><span class="accent-bar"></span>${c(e)}</span>`:c(e),a=`
    <span class="grid" part="grid">
      <span class="script ul" part="ul">${c(s)}</span>
      <span class="script ll" part="ll">${c(t)}</span>
      <span class="principal" part="principal">
        <span class="accent-wrap">${u}${i}</span>
      </span>
      <span class="script ur" part="ur">${c(n)}</span>
      <span class="script lr" part="lr">${c(x)}</span>
    </span>
  `;return e?`<span class="prefix-wrap"><span class="prefix-char">${w}</span>(${a})</span>`:a}function c(e){if(!e)return"";let s="",t=0;for(;t<e.length;){if(e[t]!=="\\"){e[t]!=="{"&&e[t]!=="}"&&(s+=A(e[t])),t++;continue}let i=e.slice(t+1).match(/^[a-zA-Z]+/);if(!i){s+=A(e[t]),t++;continue}let n=i[0];if(t+=1+n.length,n==="actsymb"){let a=h(e,t);a&&(t=a.nextPos);let r=a?h(e,t):null;r&&(t=r.nextPos);let o=r?h(e,t):null;o&&(t=o.nextPos);let l=m(e,t),p=l?c(l.value):"";l&&(t=l.nextPos);let d=m(e,t),b=d?d.value:"";d&&(t=d.nextPos);let f=h(e,t),P=f?f.value:"";f&&(t=f.nextPos),s+=S({ll:a?.value||"",ul:r?.value||"",prefix:o?.value||"",principal:p,lr:b,ur:P});continue}if(n==="twoletsymb"){let a=h(e,t);a&&(t=a.nextPos);let r=m(e,t);r&&(t=r.nextPos);let o=m(e,t);o&&(t=o.nextPos),s+=`<span class="twolet">(${c(r?.value||"")}<span class="twolet-second">${c(o?.value||"")}</span>)</span>`;continue}if(n==="angl"||n==="actuarialangle"){let a=m(e,t);a&&(t=a.nextPos),s+=`<span class="angl">${c(a?.value||"")}</span>`;continue}if(n==="angln"||n==="anglr"||n==="anglk"){s+=`<span class="angl">${n.slice(-1)}</span>`;continue}if(n==="overanglebracket"||n==="group"){let a=m(e,t);a&&(t=a.nextPos),s+=`<span class="roof">${c(a?.value||"")}</span>`;continue}if(n==="joint"||n==="overline"||n==="bar"){let a=m(e,t);a&&(t=a.nextPos),s+=`<span class="overline">${c(a?.value||"")}</span>`;continue}if(n==="nthtop"||n==="nthbottom"){t=k(e,t).nextPos;let a=h(e,t);a&&(t=a.nextPos);let r=m(e,t);r&&(t=r.nextPos);let o=m(e,t);o&&(t=o.nextPos);let l=`<span class="preced-num">${c(r?.value||"")}</span>`,p=`<span>${c(o?.value||"")}</span>`;s+=n==="nthtop"?`<span class="preced-wrap">${l}${p}</span>`:`<span class="preced-wrap">${p}${l}</span>`;continue}let x={first:"1",second:"2",third:"3"},g=n.match(/^(first|second|third)(top|bottom)$/);if(g){t=k(e,t).nextPos;let a=m(e,t);a&&(t=a.nextPos);let r=`<span class="preced-num">${x[g[1]]}</span>`,o=`<span>${c(a?.value||"")}</span>`;s+=g[2]==="top"?`<span class="preced-wrap">${r}${o}</span>`:`<span class="preced-wrap">${o}${r}</span>`;continue}if(n==="term"||n==="pureendow"||n==="endow"){let a=m(e,t);a&&(t=a.nextPos);let r=m(e,t);r&&(t=r.nextPos);let o=c(a?.value||""),l=c(r?.value||"");n==="term"&&(s+=`<span class="preced-wrap"><span class="preced-num">1</span><span>${o}</span></span>:<span class="angl">${l}</span>`),n==="pureendow"&&(s+=`${o}:<span class="preced-wrap"><span class="preced-num">1</span><span class="angl">${l}</span></span>`),n==="endow"&&(s+=`${o}:<span class="angl">${l}</span>`);continue}if(n==="termxn"){s+='<span class="preced-wrap"><span class="preced-num">1</span><span>x</span></span>:<span class="angl">n</span>';continue}if(n==="pureendowxn"){s+='x:<span class="preced-wrap"><span class="preced-num">1</span><span class="angl">n</span></span>';continue}if(n==="endowxn"){s+='x:<span class="angl">n</span>';continue}let v={lx:{sym:"l",type:"other"},Lx:{sym:"L",type:"other"},dx:{sym:"d",type:"other"},Dx:{sym:"D",type:"other"},px:{sym:"p",type:"other"},qx:{sym:"q",type:"other"},Ax:{sym:"A",type:"ins"},Ex:{sym:"E",type:"ins"},ax:{sym:"a",type:"ann"},sx:{sym:"s",type:"ann"},aringx:{sym:"a",accent:"ring",type:"other"},eringx:{sym:"e",accent:"ring",type:"other"},Px:{sym:"P",type:"other"},Vx:{sym:"V",type:"other"},Wx:{sym:"W",type:"other"}};if(v[n]){let a=v[n],{stars:r,nextPos:o}=k(e,t);t=o;let l=a.accent||"";a.type==="ins"&&r==="*"&&(l="bar"),a.type==="ann"&&(r==="*"&&(l="bar"),r==="**"&&(l="due"));let p=h(e,t);p&&(t=p.nextPos);let d=p?h(e,t):null;d&&(t=d.nextPos);let b=m(e,t);b&&(t=b.nextPos);let f=h(e,t);f&&(t=f.nextPos),s+=S({ll:p?.value||"",ul:d?.value||"",principal:a.sym,lr:b?.value||"",ur:f?.value||"",accent:l});continue}let u={IA:{first:"I",second:"A",type:"ins"},DA:{first:"D",second:"A",type:"ins"},Ia:{first:"I",second:"a",type:"ann"},Is:{first:"I",second:"s",type:"ann"},Da:{first:"D",second:"a",type:"ann"},Ds:{first:"D",second:"s",type:"ann"}};if(u[n]){let a=u[n],{stars:r,nextPos:o}=k(e,t);t=o;let l="";a.type==="ins"&&r==="*"&&(l="bar"),a.type==="ann"&&(r==="*"&&(l="bar"),r==="**"&&(l="due"));let p=h(e,t);p&&(t=p.nextPos);let d=p?h(e,t):null;d&&(t=d.nextPos);let b=m(e,t);b&&(t=b.nextPos);let f=h(e,t);f&&(t=f.nextPos);let P=a.second;l==="bar"&&(P=`<span class="accent-wrap"><span class="accent-bar"></span>${a.second}</span>`),l==="due"&&(P=`<span class="accent-wrap"><span class="accent-mark">&uml;</span>${a.second}</span>`);let z=`<span class="twolet">(${a.first}<span class="twolet-second">${P}</span>)</span>`;s+=S({ll:p?.value||"",ul:d?.value||"",principal:z,lr:b?.value||"",ur:f?.value||""});continue}let w={premium:"P",reserve:"V",paidup:"W"};if(w[n]){let a=w[n],{stars:r,nextPos:o}=k(e,t);t=o;let l=r==="*"?"bar":"",p=h(e,t);p&&(t=p.nextPos);let d=p?h(e,t):null;d&&(t=d.nextPos);let b=m(e,t);b&&(t=b.nextPos);let f=h(e,t);f&&(t=f.nextPos),s+=S({prefix:a,ll:p?.value||"",ul:d?.value||"",principal:c(b?.value||""),lr:"",ur:f?.value||"",accent:"",prefixAccent:l});continue}if(n==="infty"){s+="&infin;";continue}s+=A("\\"+n)}return s}var $=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}).adoptedStyleSheets=[O]}connectedCallback(){this.render()}attributeChangedCallback(){this.render()}};function D(e,s){for(let t of s)Object.defineProperty(e,t,{configurable:!0,enumerable:!0,get(){return this.getAttribute(t)??""},set(i){i===""||i==null?this.removeAttribute(t):this.setAttribute(t,String(i))}})}function R(e,s){for(let t of s)Object.defineProperty(e,t,{configurable:!0,enumerable:!0,get(){return this.hasAttribute(t)},set(i){i?this.setAttribute(t,""):this.removeAttribute(t)}})}var T=class extends ${render(){this.shadowRoot.innerHTML='<span class="angl"><slot></slot></span>'}},I=class extends ${render(){this.shadowRoot.innerHTML='<span class="roof"><slot></slot></span>'}},L=class extends ${static get observedAttributes(){return["pos","num"]}render(){let s=this.getAttribute("pos")||"top",i=`<span class="preced-num">${A(this.getAttribute("num")||"")}</span>`;this.shadowRoot.innerHTML=s==="bottom"?`<span class="preced-wrap"><slot></slot>${i}</span>`:`<span class="preced-wrap">${i}<slot></slot></span>`}},M=class extends ${static get observedAttributes(){return["first","second","accent"]}render(){let s=A(this.getAttribute("first")||"I"),t=A(this.getAttribute("second")||"A"),i=this.getAttribute("accent")||"",n=t;i==="bar"&&(n=`<span class="accent-wrap"><span class="accent-bar"></span>${t}</span>`),i==="due"&&(n=`<span class="accent-wrap"><span class="accent-mark">&uml;</span>${t}</span>`),this.shadowRoot.innerHTML=`<span class="twolet">(${s}<span class="twolet-second">${n}</span>)</span>`}},C=class extends ${static get observedAttributes(){return["principal","ul","ll","ur","lr","accent","prefix"]}getConfig(){return{principal:this.getAttribute("principal")||"",ul:this.getAttribute("ul")||"",ll:this.getAttribute("ll")||"",ur:this.getAttribute("ur")||"",lr:this.getAttribute("lr")||"",accent:this.getAttribute("accent")||"",prefix:this.getAttribute("prefix")||""}}render(){let{principal:s,ul:t,ll:i,ur:n,lr:x,accent:g,prefix:v}=this.getConfig(),u="";g==="due"?u='<span class="accent-mark">&uml;</span>':g==="bar"?u='<span class="accent-bar"></span>':g==="tilde"?u='<span class="accent-mark">&tilde;</span>':g==="ring"&&(u='<span class="accent-ring">&deg;</span>');let w=`
      <span class="grid" part="grid">
        <span class="script ul" part="ul">${c(t)}</span>
        <span class="script ll" part="ll">${c(i)}</span>
        <span class="principal" part="principal">
          <span class="accent-wrap">${u}${c(s)}</span>
        </span>
        <span class="script ur" part="ur">${c(n)}</span>
        <span class="script lr" part="lr">${c(x)}</span>
      </span>
    `;this.shadowRoot.innerHTML=v?`<span class="prefix-wrap"><span class="prefix-char">${c(v)}</span>(${w})</span>`:w}},H=class extends C{static get observedAttributes(){return["x","n","t","m","top","ur","due","continuous","paidup","ring","prefix"]}getConfig(){let s=this.constructor.principalChar||"",t=this.constructor.defaultAccent||"",i=this.getAttribute("x")||"",n=this.getAttribute("n")||"",x=this.getAttribute("t")||"",g=this.getAttribute("m")||"",v=this.getAttribute("top")||"",u=this.getAttribute("ur")||"",w=this.getAttribute("prefix")||"",a=t;this.hasAttribute("due")&&(a="due"),this.hasAttribute("continuous")&&(a="bar"),this.hasAttribute("paidup")&&(a="tilde"),this.hasAttribute("ring")&&(a="ring");let r=n?`${i?":":""}\\angl{${n}}`:"";return{principal:s,ul:v,ll:x||g,ur:u,lr:`${i}${r}`,accent:a,prefix:w}}};D(C.prototype,["principal","ul","ll","ur","lr","accent","prefix"]);D(L.prototype,["pos","num"]);D(M.prototype,["first","second","accent"]);D(H.prototype,["x","n","t","m","top"]);R(H.prototype,["due","continuous","paidup","ring"]);function y(e,s=""){return class extends H{static get principalChar(){return e}static get defaultAccent(){return s}}}var E=class extends ${connectedCallback(){this.render(),this._observer||(this._observer=new MutationObserver(()=>this.render()),this._observer.observe(this,{childList:!0,characterData:!0,subtree:!0}))}disconnectedCallback(){this._observer?.disconnect()}render(){this.shadowRoot.innerHTML=c(this.textContent.trim())}},j={"act-angl":T,"act-roof":I,"act-preced":L,"act-twolet":M,"act-symb":C,"act-ax":y("A"),"act-annuity":y("a"),"act-sx":y("s"),"act-ex":y("E"),"act-px":y("p"),"act-qx":y("q"),"act-lx":y("l"),"act-dx":y("d"),"act-vx":y("V"),"act-wx":y("W"),"act-math":E};for(let[e,s]of Object.entries(j))customElements.get(e)||customElements.define(e,s);export{T as ActAngl,E as ActMath,L as ActPreced,I as ActRoof,H as ActShorthand,C as ActSymb,M as ActTwoLet,c as renderTex};
