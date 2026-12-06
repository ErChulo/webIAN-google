var H=new CSSStyleSheet;H.replaceSync(`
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
`);function A(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function m(e,a){for(;a<e.length&&/\s/.test(e[a]);)a++;if(e[a]!=="{")return null;let t=0,o=a+1;for(let s=a;s<e.length;s++)if(e[s]==="{")t++;else if(e[s]==="}"&&(t--,t===0))return{value:e.slice(o,s),nextPos:s+1};return{value:e.slice(o),nextPos:e.length}}function h(e,a){let t=a;for(;t<e.length&&/\s/.test(e[t]);)t++;if(e[t]!=="[")return null;let o=0,s=t+1;for(let x=t;x<e.length;x++)if(e[x]==="[")o++;else if(e[x]==="]"&&(o--,o===0))return{value:e.slice(s,x),nextPos:x+1};return null}function S(e,a){return e.startsWith("**",a)?{stars:"**",nextPos:a+2}:e[a]==="*"?{stars:"*",nextPos:a+1}:{stars:"",nextPos:a}}function k({prefix:e="",ul:a="",ll:t="",principal:o="",ur:s="",lr:x="",accent:g="",prefixAccent:w=""}){let u="";g==="due"?u='<span class="accent-mark">&uml;</span>':g==="bar"?u='<span class="accent-bar"></span>':g==="tilde"?u='<span class="accent-mark">&tilde;</span>':g==="ring"&&(u='<span class="accent-ring">&deg;</span>');let y=w==="bar"?`<span class="accent-wrap"><span class="accent-bar"></span>${c(e)}</span>`:c(e),n=`
    <span class="grid" part="grid">
      <span class="script ul" part="ul">${c(a)}</span>
      <span class="script ll" part="ll">${c(t)}</span>
      <span class="principal" part="principal">
        <span class="accent-wrap">${u}${o}</span>
      </span>
      <span class="script ur" part="ur">${c(s)}</span>
      <span class="script lr" part="lr">${c(x)}</span>
    </span>
  `;return e?`<span class="prefix-wrap"><span class="prefix-char">${y}</span>(${n})</span>`:n}function c(e){if(!e)return"";let a="",t=0;for(;t<e.length;){if(e[t]!=="\\"){e[t]!=="{"&&e[t]!=="}"&&(a+=A(e[t])),t++;continue}let o=e.slice(t+1).match(/^[a-zA-Z]+/);if(!o){a+=A(e[t]),t++;continue}let s=o[0];if(t+=1+s.length,s==="actsymb"){let n=h(e,t);n&&(t=n.nextPos);let r=n?h(e,t):null;r&&(t=r.nextPos);let i=r?h(e,t):null;i&&(t=i.nextPos);let l=m(e,t),p=l?c(l.value):"";l&&(t=l.nextPos);let d=m(e,t),b=d?d.value:"";d&&(t=d.nextPos);let f=h(e,t),P=f?f.value:"";f&&(t=f.nextPos),a+=k({ll:n?.value||"",ul:r?.value||"",prefix:i?.value||"",principal:p,lr:b,ur:P});continue}if(s==="twoletsymb"){let n=h(e,t);n&&(t=n.nextPos);let r=m(e,t);r&&(t=r.nextPos);let i=m(e,t);i&&(t=i.nextPos),a+=`<span class="twolet">(${c(r?.value||"")}<span class="twolet-second">${c(i?.value||"")}</span>)</span>`;continue}if(s==="angl"||s==="actuarialangle"){let n=m(e,t);n&&(t=n.nextPos),a+=`<span class="angl">${c(n?.value||"")}</span>`;continue}if(s==="angln"||s==="anglr"||s==="anglk"){a+=`<span class="angl">${s.slice(-1)}</span>`;continue}if(s==="overanglebracket"||s==="group"){let n=m(e,t);n&&(t=n.nextPos),a+=`<span class="roof">${c(n?.value||"")}</span>`;continue}if(s==="joint"||s==="overline"||s==="bar"){let n=m(e,t);n&&(t=n.nextPos),a+=`<span class="overline">${c(n?.value||"")}</span>`;continue}if(s==="nthtop"||s==="nthbottom"){let n=h(e,t);n&&(t=n.nextPos);let r=m(e,t);r&&(t=r.nextPos);let i=m(e,t);i&&(t=i.nextPos);let l=`<span class="preced-num">${c(r?.value||"")}</span>`,p=`<span>${c(i?.value||"")}</span>`;a+=s==="nthtop"?`<span class="preced-wrap">${l}${p}</span>`:`<span class="preced-wrap">${p}${l}</span>`;continue}let x={first:"1",second:"2",third:"3"},g=s.match(/^(first|second|third)(top|bottom)$/);if(g){let n=m(e,t);n&&(t=n.nextPos);let r=`<span class="preced-num">${x[g[1]]}</span>`,i=`<span>${c(n?.value||"")}</span>`;a+=g[2]==="top"?`<span class="preced-wrap">${r}${i}</span>`:`<span class="preced-wrap">${i}${r}</span>`;continue}if(s==="term"||s==="pureendow"||s==="endow"){let n=m(e,t);n&&(t=n.nextPos);let r=m(e,t);r&&(t=r.nextPos);let i=c(n?.value||""),l=c(r?.value||"");s==="term"&&(a+=`<span class="preced-wrap"><span class="preced-num">1</span><span>${i}</span></span>:<span class="angl">${l}</span>`),s==="pureendow"&&(a+=`${i}:<span class="preced-wrap"><span class="preced-num">1</span><span class="angl">${l}</span></span>`),s==="endow"&&(a+=`${i}:<span class="angl">${l}</span>`);continue}if(s==="termxn"){a+='<span class="preced-wrap"><span class="preced-num">1</span><span>x</span></span>:<span class="angl">n</span>';continue}if(s==="pureendowxn"){a+='x:<span class="preced-wrap"><span class="preced-num">1</span><span class="angl">n</span></span>';continue}if(s==="endowxn"){a+='x:<span class="angl">n</span>';continue}let w={lx:{sym:"l",type:"other"},Lx:{sym:"L",type:"other"},dx:{sym:"d",type:"other"},Dx:{sym:"D",type:"other"},px:{sym:"p",type:"other"},qx:{sym:"q",type:"other"},Ax:{sym:"A",type:"ins"},Ex:{sym:"E",type:"ins"},ax:{sym:"a",type:"ann"},sx:{sym:"s",type:"ann"},aringx:{sym:"a",accent:"ring",type:"other"},eringx:{sym:"e",accent:"ring",type:"other"},Px:{sym:"P",type:"other"},Vx:{sym:"V",type:"other"},Wx:{sym:"W",type:"other"}};if(w[s]){let n=w[s],{stars:r,nextPos:i}=S(e,t);t=i;let l=n.accent||"";n.type==="ins"&&r==="*"&&(l="bar"),n.type==="ann"&&(r==="*"&&(l="bar"),r==="**"&&(l="due"));let p=h(e,t);p&&(t=p.nextPos);let d=p?h(e,t):null;d&&(t=d.nextPos);let b=m(e,t);b&&(t=b.nextPos);let f=h(e,t);f&&(t=f.nextPos),a+=k({ll:p?.value||"",ul:d?.value||"",principal:n.sym,lr:b?.value||"",ur:f?.value||"",accent:l});continue}let u={IA:{first:"I",second:"A",type:"ins"},DA:{first:"D",second:"A",type:"ins"},Ia:{first:"I",second:"a",type:"ann"},Is:{first:"I",second:"s",type:"ann"},Da:{first:"D",second:"a",type:"ann"},Ds:{first:"D",second:"s",type:"ann"}};if(u[s]){let n=u[s],{stars:r,nextPos:i}=S(e,t);t=i;let l="";n.type==="ins"&&r==="*"&&(l="bar"),n.type==="ann"&&(r==="*"&&(l="bar"),r==="**"&&(l="due"));let p=h(e,t);p&&(t=p.nextPos);let d=p?h(e,t):null;d&&(t=d.nextPos);let b=m(e,t);b&&(t=b.nextPos);let f=h(e,t);f&&(t=f.nextPos);let P=n.second;l==="bar"&&(P=`<span class="accent-wrap"><span class="accent-bar"></span>${n.second}</span>`),l==="due"&&(P=`<span class="accent-wrap"><span class="accent-mark">&uml;</span>${n.second}</span>`);let E=`<span class="twolet">(${n.first}<span class="twolet-second">${P}</span>)</span>`;a+=k({ll:p?.value||"",ul:d?.value||"",principal:E,lr:b?.value||"",ur:f?.value||""});continue}let y={premium:"P",reserve:"V",paidup:"W"};if(y[s]){let n=y[s],{stars:r,nextPos:i}=S(e,t);t=i;let l=r==="*"?"bar":"",p=h(e,t);p&&(t=p.nextPos);let d=p?h(e,t):null;d&&(t=d.nextPos);let b=m(e,t);b&&(t=b.nextPos);let f=h(e,t);f&&(t=f.nextPos),a+=k({prefix:n,ll:p?.value||"",ul:d?.value||"",principal:c(b?.value||""),lr:"",ur:f?.value||"",accent:"",prefixAccent:l});continue}if(s==="infty"){a+="&infin;";continue}a+=A("\\"+s)}return a}var $=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}).adoptedStyleSheets=[H]}connectedCallback(){this.render()}attributeChangedCallback(){this.render()}},L=class extends ${render(){this.shadowRoot.innerHTML='<span class="angl"><slot></slot></span>'}},M=class extends ${render(){this.shadowRoot.innerHTML='<span class="roof"><slot></slot></span>'}},D=class extends ${static get observedAttributes(){return["pos","num"]}render(){let a=this.getAttribute("pos")||"top",o=`<span class="preced-num">${A(this.getAttribute("num")||"")}</span>`;this.shadowRoot.innerHTML=a==="bottom"?`<span class="preced-wrap"><slot></slot>${o}</span>`:`<span class="preced-wrap">${o}<slot></slot></span>`}},T=class extends ${static get observedAttributes(){return["first","second","accent"]}render(){let a=A(this.getAttribute("first")||"I"),t=A(this.getAttribute("second")||"A"),o=this.getAttribute("accent")||"",s=t;o==="bar"&&(s=`<span class="accent-wrap"><span class="accent-bar"></span>${t}</span>`),o==="due"&&(s=`<span class="accent-wrap"><span class="accent-mark">&uml;</span>${t}</span>`),this.shadowRoot.innerHTML=`<span class="twolet">(${a}<span class="twolet-second">${s}</span>)</span>`}},C=class extends ${static get observedAttributes(){return["principal","ul","ll","ur","lr","accent","prefix"]}getConfig(){return{principal:this.getAttribute("principal")||"",ul:this.getAttribute("ul")||"",ll:this.getAttribute("ll")||"",ur:this.getAttribute("ur")||"",lr:this.getAttribute("lr")||"",accent:this.getAttribute("accent")||"",prefix:this.getAttribute("prefix")||""}}render(){let{principal:a,ul:t,ll:o,ur:s,lr:x,accent:g,prefix:w}=this.getConfig(),u="";g==="due"?u='<span class="accent-mark">&uml;</span>':g==="bar"?u='<span class="accent-bar"></span>':g==="tilde"?u='<span class="accent-mark">&tilde;</span>':g==="ring"&&(u='<span class="accent-ring">&deg;</span>');let y=`
      <span class="grid" part="grid">
        <span class="script ul" part="ul">${c(t)}</span>
        <span class="script ll" part="ll">${c(o)}</span>
        <span class="principal" part="principal">
          <span class="accent-wrap">${u}${c(a)}</span>
        </span>
        <span class="script ur" part="ur">${c(s)}</span>
        <span class="script lr" part="lr">${c(x)}</span>
      </span>
    `;this.shadowRoot.innerHTML=w?`<span class="prefix-wrap"><span class="prefix-char">${c(w)}</span>(${y})</span>`:y}},I=class extends C{static get observedAttributes(){return["x","n","t","m","top","ur","due","continuous","paidup","ring","prefix"]}getConfig(){let a=this.constructor.principalChar||"",t=this.constructor.defaultAccent||"",o=this.getAttribute("x")||"",s=this.getAttribute("n")||"",x=this.getAttribute("t")||"",g=this.getAttribute("m")||"",w=this.getAttribute("top")||"",u=this.getAttribute("ur")||"",y=this.getAttribute("prefix")||"",n=t;this.hasAttribute("due")&&(n="due"),this.hasAttribute("continuous")&&(n="bar"),this.hasAttribute("paidup")&&(n="tilde"),this.hasAttribute("ring")&&(n="ring");let r=s?`${o?":":""}\\angl{${s}}`:"";return{principal:a,ul:w,ll:x||g,ur:u,lr:`${o}${r}`,accent:n,prefix:y}}};function v(e,a=""){return class extends I{static get principalChar(){return e}static get defaultAccent(){return a}}}var O=class extends ${connectedCallback(){this.render(),this._observer||(this._observer=new MutationObserver(()=>this.render()),this._observer.observe(this,{childList:!0,characterData:!0,subtree:!0}))}disconnectedCallback(){this._observer?.disconnect()}render(){this.shadowRoot.innerHTML=c(this.textContent.trim())}},z={"act-angl":L,"act-roof":M,"act-preced":D,"act-twolet":T,"act-symb":C,"act-ax":v("A"),"act-annuity":v("a"),"act-sx":v("s"),"act-ex":v("E"),"act-px":v("p"),"act-qx":v("q"),"act-lx":v("l"),"act-dx":v("d"),"act-vx":v("V"),"act-wx":v("W"),"act-math":O};for(let[e,a]of Object.entries(z))customElements.get(e)||customElements.define(e,a);export{L as ActAngl,O as ActMath,D as ActPreced,M as ActRoof,I as ActShorthand,C as ActSymb,T as ActTwoLet,c as renderTex};
