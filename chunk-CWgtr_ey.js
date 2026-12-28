import{a as ie,n as Mt$1,o as ne,r as Xe,s as wn,t as $}from"./chunk-BI73OA5k.js";import{t as c}from"./chunk-DU8K8hp_.js";import{t as G}from"./chunk-kcdAZ-40.js";import{t as C}from"./chunk-DX0swi3t.js";import{t as pe}from"./chunk-DhEpd7mq.js";import"./chunk-BnOHV_Q1.js";import"./chunk-CFMXjiAD.js";import{t as O}from"./chunk-Dy31Beuw.js";import{n as L,t as d}from"./chunk-BtFeJnrH.js";import"./chunk-CpFLixEo.js";import{n as W}from"./chunk-CQVNZJHj.js";import{a as gt$1,i as W$1,n as Ei,r as Ri,s as vt$1,t as Ai}from"./chunk-zsOL9uoK.js";import"./chunk-NSv0x7iP.js";import"./chunk-DuPRSjg3.js";import"./chunk-RZTQlxra.js";import"./chunk-CFZ-t69Q.js";import{t as N}from"./chunk-DdJTYGs0.js";import"./chunk-B7Xl8bop.js";import"./chunk-BD_0KSXe.js";import"./chunk-DFCkJxq1.js";import"./chunk-DkmpzgWi.js";import"./chunk-Ci6dzORm.js";import{i as Vt$1,l as c$1,s as _t$1}from"./chunk-CdO1zaNQ.js";import{t as Kt$1}from"./chunk-DlG4Mug1.js";import"./chunk-34fpRJNC.js";import"./chunk-DsAAsaUN.js";import"./chunk-D6fXsp1r.js";import{t as A}from"./chunk-DQ1MBXmj.js";import{t as s}from"./chunk-DgWhpiRp.js";import"./chunk-DM1URCeP.js";import{S as va}from"./chunk-qV16eOBy.js";import{n as et}from"./chunk-BMSAjSRI.js";import"./chunk-_9db0xJP.js";import{r as s$1}from"./chunk-DZgxKRX5.js";import"./chunk-BLeS_m0f.js";import{E as d$1,l as F,n as g,t as f}from"./main-ZPZRCDQH.js";import"./chunk-B4oMSGPQ.js";import"./chunk-BWAGay6q.js";import{c as _,d as q}from"./chunk-DyW0-Frs.js";import{n as Bn,t as B}from"./chunk-BtGlyBdR.js";import{d as ee,p as ie$1}from"./chunk-D7qgIhex.js";import"./chunk-lhqNgqqC.js";import"./chunk-BeZxhWiP.js";import"./chunk-BTCvn8s8.js";import"./chunk-BN5ojl19.js";import"./chunk-DNmpHrB1.js";import"./chunk-C4Bw6ZGf.js";import"./chunk-BpnkBXPj.js";import{At as T,Et as Sh,Fn as iw,Gt as Ww,Hr as xu,J as Le,Jn as le$1,Kt as Xc,Ln as jD,N as HD,Nn as ih,Nr as vh,Ot as Su,Pr as wh,Q as Lv,Qr as zo,Rr as xD,Tr as tE,U as Kc,Ur as xw,Yr as zD,Z as Lr,Zn as m0,_ as Dh,a as AD,bn as fh,cn as ah,gt as Qe,ht as QD,i as A$1,it as ND,kt as Sw,mn as ce,nr as nl,nt as Mw,or as oh,pn as c0,pr as qa,r as $w,rn as _D,sr as p0,st as Nw,tr as mw,un as bi,wn as ge$1,wt as SD,xr as sh,y as Dy,yt as RD,z as Jc,zr as xI}from"./chunk-NQKlWVbY.js";import{n as s$2,t as r}from"./chunk-DxqKAYlM.js";var mt=new A$1(`MAT_PROGRESS_BAR_DEFAULT_OPTIONS`);var at=(()=>{class a{_elementRef=T(Lr);_ngZone=T(Le);_changeDetectorRef=T(p0);_renderer=T(qa);_cleanupTransitionEnd;constructor(){let e=s$1(),t=T(mt,{optional:!0});this._isNoopAnimation=e===`di-disabled`,e===`reduced-motion`&&this._elementRef.nativeElement.classList.add(`mat-progress-bar-reduced-motion`),t&&(t.color&&(this.color=this._defaultColor=t.color),this.mode=t.mode||this.mode)}_isNoopAnimation;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor=`primary`;get value(){return this._value}set value(e){this._value=nt(e||0),this._changeDetectorRef.markForCheck()}_value=0;get bufferValue(){return this._bufferValue||0}set bufferValue(e){this._bufferValue=nt(e||0),this._changeDetectorRef.markForCheck()}_bufferValue=0;animationEnd=new Qe;get mode(){return this._mode}set mode(e){this._mode=e,this._changeDetectorRef.markForCheck()}_mode=`determinate`;ngAfterViewInit(){this._ngZone.runOutsideAngular(()=>{this._cleanupTransitionEnd=this._renderer.listen(this._elementRef.nativeElement,`transitionend`,this._transitionendHandler)})}ngOnDestroy(){this._cleanupTransitionEnd?.()}_getPrimaryBarTransform(){return`scaleX(${this._isIndeterminate()?1:this.value/100})`}_getBufferBarFlexBasis(){return`${this.mode===`buffer`?this.bufferValue:100}%`}_isIndeterminate(){return this.mode===`indeterminate`||this.mode===`query`}_transitionendHandler=e=>{this.animationEnd.observers.length===0||!e.target||!e.target.classList.contains(`mdc-linear-progress__primary-bar`)||(this.mode===`determinate`||this.mode===`buffer`)&&this._ngZone.run(()=>this.animationEnd.next({value:this.value}))};static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){function e(t,o){t&1&&ah(0,`div`,2)}return xI({type:a,selectors:[[`mat-progress-bar`]],hostAttrs:[`role`,`progressbar`,`aria-valuemin`,`0`,`aria-valuemax`,`100`,`tabindex`,`-1`,1,`mat-mdc-progress-bar`,`mdc-linear-progress`],hostVars:10,hostBindings:function(o,i){o&2&&(oh(`aria-valuenow`,i._isIndeterminate()?null:i.value)(`mode`,i.mode),iw(`mat-`+i.color),wh(`_mat-animation-noopable`,i._isNoopAnimation)(`mdc-linear-progress--animation-ready`,!i._isNoopAnimation)(`mdc-linear-progress--indeterminate`,i._isIndeterminate()))},inputs:{color:`color`,value:[2,`value`,`value`,m0],bufferValue:[2,`bufferValue`,`bufferValue`,m0],mode:`mode`},outputs:{animationEnd:`animationEnd`},exportAs:[`matProgressBar`],decls:7,vars:5,consts:[[`aria-hidden`,`true`,1,`mdc-linear-progress__buffer`],[1,`mdc-linear-progress__buffer-bar`],[1,`mdc-linear-progress__buffer-dots`],[`aria-hidden`,`true`,1,`mdc-linear-progress__bar`,`mdc-linear-progress__primary-bar`],[1,`mdc-linear-progress__bar-inner`],[`aria-hidden`,`true`,1,`mdc-linear-progress__bar`,`mdc-linear-progress__secondary-bar`]],template:function(o,i){o&1&&(Jc(0,`div`,0),ah(1,`div`,1),_D(2,e,1,0,`div`,2),Xc(),Jc(3,`div`,3),ah(4,`span`,4),Xc(),Jc(5,`div`,5),ah(6,`span`,4),Xc()),o&2&&(tE(),Dh(`flex-basis`,i._getBufferBarFlexBasis()),tE(),ND(i.mode===`buffer`?2:-1),tE(),Dh(`transform`,i._getPrimaryBarTransform()))},styles:[`.mat-mdc-progress-bar {
  --%NS%mat-progress-bar-animation-multiplier: 1;
  display: block;
  text-align: start;
}
.mat-mdc-progress-bar[mode=query] {
  transform: scaleX(-1);
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-dots,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__secondary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__bar-inner.mdc-linear-progress__bar-inner {
  animation: none;
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-bar {
  transition: transform 1ms;
}

.mat-progress-bar-reduced-motion {
  --%NS%mat-progress-bar-animation-multiplier: 2;
}

.mdc-linear-progress {
  position: relative;
  width: 100%;
  transform: translateZ(0);
  outline: 1px solid transparent;
  overflow-x: hidden;
  transition: opacity 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: max(var(--%NS%mat-progress-bar-track-height, 4px), var(--%NS%mat-progress-bar-active-indicator-height, 4px));
}
@media (forced-colors: active) {
  .mdc-linear-progress {
    outline-color: CanvasText;
  }
}

.mdc-linear-progress__bar {
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  animation: none;
  transform-origin: top left;
  transition: transform 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: var(--%NS%mat-progress-bar-active-indicator-height, 4px);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__bar {
  transition: none;
}
[dir=rtl] .mdc-linear-progress__bar {
  right: 0;
  transform-origin: center right;
}

.mdc-linear-progress__bar-inner {
  display: inline-block;
  position: absolute;
  width: 100%;
  animation: none;
  border-top-style: solid;
  border-color: var(--%NS%mat-progress-bar-active-indicator-color, var(--%NS%mat-sys-primary));
  border-top-width: var(--%NS%mat-progress-bar-active-indicator-height, 4px);
}

.mdc-linear-progress__buffer {
  display: flex;
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  overflow: hidden;
  height: var(--%NS%mat-progress-bar-track-height, 4px);
  border-radius: var(--%NS%mat-progress-bar-track-shape, var(--%NS%mat-sys-corner-none));
}

.mdc-linear-progress__buffer-dots {
  background-image: radial-gradient(circle, var(--%NS%mat-progress-bar-track-color, var(--%NS%mat-sys-surface-variant)) calc(var(--%NS%mat-progress-bar-track-height, 4px) / 2), transparent 0);
  background-repeat: repeat-x;
  background-size: calc(calc(var(--%NS%mat-progress-bar-track-height, 4px) / 2) * 5);
  background-position: left;
  flex: auto;
  transform: rotate(180deg);
  animation: mdc-linear-progress-buffering calc(250ms * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
@media (forced-colors: active) {
  .mdc-linear-progress__buffer-dots {
    background-color: ButtonBorder;
  }
}
[dir=rtl] .mdc-linear-progress__buffer-dots {
  animation: mdc-linear-progress-buffering-reverse calc(250ms * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
  transform: rotate(0);
}

.mdc-linear-progress__buffer-bar {
  flex: 0 1 100%;
  transition: flex-basis 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  background-color: var(--%NS%mat-progress-bar-track-color, var(--%NS%mat-sys-surface-variant));
}

.mdc-linear-progress__primary-bar {
  transform: scaleX(0);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  left: -145.166611%;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation: mdc-linear-progress-primary-indeterminate-translate calc(2s * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-primary-indeterminate-scale calc(2s * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation-name: mdc-linear-progress-primary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  right: -145.166611%;
  left: auto;
}

.mdc-linear-progress__secondary-bar {
  display: none;
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  left: -54.888891%;
  display: block;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation: mdc-linear-progress-secondary-indeterminate-translate calc(2s * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-secondary-indeterminate-scale calc(2s * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation-name: mdc-linear-progress-secondary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  right: -54.888891%;
  left: auto;
}

@keyframes mdc-linear-progress-buffering {
  from {
    transform: rotate(180deg) translateX(calc(var(--%NS%mat-progress-bar-track-height, 4px) * -2.5));
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(83.67142%);
  }
  100% {
    transform: translateX(200.611057%);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-scale {
  0% {
    transform: scaleX(0.08);
  }
  36.65% {
    animation-timing-function: cubic-bezier(0.334731, 0.12482, 0.785844, 1);
    transform: scaleX(0.08);
  }
  69.15% {
    animation-timing-function: cubic-bezier(0.06, 0.11, 0.6, 1);
    transform: scaleX(0.661479);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(84.386165%);
  }
  100% {
    transform: translateX(160.277782%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-scale {
  0% {
    animation-timing-function: cubic-bezier(0.205028, 0.057051, 0.57661, 0.453971);
    transform: scaleX(0.08);
  }
  19.15% {
    animation-timing-function: cubic-bezier(0.152313, 0.196432, 0.648374, 1.004315);
    transform: scaleX(0.457104);
  }
  44.15% {
    animation-timing-function: cubic-bezier(0.257759, -0.003163, 0.211762, 1.38179);
    transform: scaleX(0.72796);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate-reverse {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(-83.67142%);
  }
  100% {
    transform: translateX(-200.611057%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate-reverse {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(-37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(-84.386165%);
  }
  100% {
    transform: translateX(-160.277782%);
  }
}
@keyframes mdc-linear-progress-buffering-reverse {
  from {
    transform: translateX(-10px);
  }
}
`],encapsulation:2})})()}return a})();function nt(a,n=0,e=100){return Math.max(n,Math.min(e,a))}var dt=[`email`,`Email`,`EMAIL`];function rt(a,n){let[e,...t]=c(a,n)?.filter(p=>p.length>1||p[0])??[];if(!e||t.some(p=>p.length!==e.length))return null;let o=dt.map(p=>e.lastIndexOf(p)).filter(p=>p>=0),i=new Set(t.map(p=>o.map(C=>p[C].trim()).find(Boolean)??``).filter(Boolean));return i.size?[...i]:null}var pt=[`upload`];var ut=[`end`];var gt=(a,n)=>({failedCount:a,total:n});var _t=a=>({successCount:a});var ft=(a,n)=>n.value;function yt(a,n){if(a&1&&(bi(0,`tr`)(1,`td`),mw(2),Kc(),bi(3,`td`),mw(4),Kc()()),a&2){let e=n.$implicit,t=HD(3);tE(2),Sh(e.line||``),tE(2),Sh(t.refusal(e))}}function bt(a,n){if(a&1&&(bi(0,`p`,10),sh(1,`mat-icon`,11),mw(2),Kc(),bi(3,`table`)(4,`thead`)(5,`tr`)(6,`th`,12),mw(7),Kc(),bi(8,`th`,12),mw(9),Kc()()(),bi(10,`tbody`),AD(11,yt,5,2,`tr`,null,SD),Kc()()),a&2){let e=HD(),t=HD();tE(2),Sh(t.text(`ORG_STRUCTURE.USERS_NOT_ADDED`,xw(3,gt,n,e.total))),tE(5),Sh(t.text(`ORG_STRUCTURE.LINE`)),tE(2),Sh(t.text(`ORG_STRUCTURE.ERROR`)),tE(2),RD(e.refused)}}function xt(a,n){if(a&1&&(bi(0,`p`,7),sh(1,`mat-icon`,13),mw(2),Kc()),a&2){let e=HD(),t=HD();tE(2),Sh(t.text(`ORG_STRUCTURE.USERS_ADDED`,Sw(1,_t,e.added)))}}function vt(a,n){if(a&1&&(bi(0,`div`,6),_D(1,bt,13,6)(2,xt,3,3,`p`,7),Kc(),bi(3,`div`,8)(4,`button`,9,0),mw(6),Kc()()),a&2){let e,t=HD();tE(),ND((e=n.refused.length)?1:2,e),tE(5),Sh(t.text(`ORG_STRUCTURE.BUTTON.CLOSE`))}}function Ct(a,n){if(a&1){let e=jD();bi(0,`mat-chip-option`,34,3),fh(`selectionChange`,function(o){let i=Su(e).$implicit,p=QD(1),C=HD(2);return xu(o.isUserInput&&(o.selected?C.delimiter.set(i.value):p.select()))}),mw(2),Kc()}if(a&2){let e=n.$implicit,t=HD(2);ih(`selected`,t.delimiter()===e.value),tE(2),Sh(t.text(e.label))}}function ht(a,n){a&1&&(bi(0,`span`,25),mw(1),Kc()),a&2&&(tE(),Sh(n.name))}function Et(a,n){if(a&1&&sh(0,`mat-progress-bar`,26),a&2){let e=HD(2);oh(`aria-label`,e.text(`ORG_STRUCTURE.ADD_EMPLOYEES.TITLE`))}}function Tt(a,n){if(a&1&&(bi(0,`li`),mw(1),Kc()),a&2){let e=n.$implicit,t=HD(3);tE(),Sh(t.text(e))}}function Ot(a,n){if(a&1&&(bi(0,`div`,28),sh(1,`mat-icon`,11),bi(2,`div`),mw(3),bi(4,`p`),mw(5),Kc(),bi(6,`ol`),AD(7,Tt,2,1,`li`,null,xD),Kc()()()),a&2){let e=HD(2);tE(3),Sh(e.text(`ORG_STRUCTURE.TOASTR.ERROR.INCORRECT_FORMAT`)),tE(2),Sh(e.text(`ORG_STRUCTURE.REASONS.TITLE`)),tE(2),RD(e.reasons)}}function Rt(a,n){if(a&1&&(bi(0,`span`,29),mw(1),Kc()),a&2){let e=HD(2);tE(),Sh(e.text(`REQUIRED`))}}function St(a,n){if(a&1&&(bi(0,`span`,30),mw(1),Kc()),a&2){let e=HD(2);tE(),Sh(e.text(`ORG_STRUCTURE.ADD_EMPLOYEES.ONLY_UTF_8`))}}function Mt(a,n){if(a&1){let e=jD();bi(0,`form`,14),fh(`submit`,function(o){Su(e);let i=HD();return o.preventDefault(),xu(i.save())}),bi(1,`div`,6)(2,`div`,15)(3,`p`),mw(4),Kc(),bi(5,`ol`)(6,`li`)(7,`span`,16),mw(8),Kc()(),bi(9,`li`),mw(10),Kc()()(),bi(11,`div`,17)(12,`span`,18),mw(13),Kc(),bi(14,`mat-chip-listbox`,19),AD(15,Ct,3,2,`mat-chip-option`,20,ft),Kc()(),bi(17,`div`)(18,`input`,21,1),fh(`change`,function(){Su(e);let o=QD(19),i=HD();return xu(i.choose(o))}),Kc(),bi(20,`button`,22,2),fh(`click`,function(){Su(e);let o=QD(19);return xu(o.click())}),sh(22,`mat-icon`,23),bi(23,`span`,24),mw(24),Kc(),_D(25,ht,2,1,`span`,25),Kc(),_D(26,Et,1,1,`mat-progress-bar`,26),Kc(),bi(27,`div`,27),_D(28,Ot,9,2,`div`,28)(29,Rt,2,1,`span`,29)(30,St,2,1,`span`,30),Kc()(),bi(31,`div`,31)(32,`button`,32),mw(33),Kc(),bi(34,`button`,33),mw(35),Kc()()()}if(a&2){let e,t=HD();tE(4),Sh(t.text(`ORG_STRUCTURE.ADD_EMPLOYEES.FOR_IMPORT`)),tE(4),Sh(t.text(`ORG_STRUCTURE.ADD_EMPLOYEES.DOWNLOAD`)),tE(2),Sh(t.text(`ORG_STRUCTURE.ADD_EMPLOYEES.FILL_IT_OUT`)),tE(3),Sh(t.text(`ORG_STRUCTURE.ADD_EMPLOYEES.SPECIFY`)),tE(),ih(`disabled`,t.sending()),tE(),RD(t.delimiters),tE(5),ih(`disabled`,t.sending()),tE(4),Sh(t.text(`ORG_STRUCTURE.BUTTON.UPLOAD_FILE`)),tE(),ND((e=t.file())?25:-1,e),tE(),ND(t.sending()?26:-1),tE(2),ND(t.wrong()?28:t.missing()?29:30),tE(4),ih(`disabled`,t.sending()||t.reading()),tE(),Sh(t.text(`ORG_STRUCTURE.BUTTON.ADD`)),tE(2),Sh(t.text(`ORG_STRUCTURE.BUTTON.CANCEL`))}}var ot=a=>({data:a,width:`704px`,maxWidth:`calc(100vw - 32px)`,maxHeight:`calc(100dvh - 32px)`,panelClass:`un-mat-window-panel`,autoFocus:`dialog`});var se=class a{formatter=T(f);injector=T(ce);life=T(ge$1);ref=T(c$1);question=T(_t$1);upload=c0(`upload`);end=c0(`end`,{read:et});delimiters=[{value:`;`,label:`ORG_STRUCTURE.BUTTON.SEMICOLON`},{value:`,`,label:`ORG_STRUCTURE.BUTTON.COMMA`}];reasons=[`ORG_STRUCTURE.REASONS.FORMAT`,`ORG_STRUCTURE.REASONS.SEPARATOR`,`ORG_STRUCTURE.REASONS.MAIL`];delimiter=zo(`;`);file=zo(null);emails=$w(()=>{let n=this.file()?.text;return n?rt(n,this.delimiter()):null});wrong=$w(()=>!!this.file()&&!this.emails());missing=zo(!1);sending=zo(!1);reading=zo(!1);result=zo(null);latest=null;text(n,e={}){return this.formatter.format(n,r({optionNumber:0},e)).replace(/<\/?b>/g,``).replaceAll(`&nbsp;`,`\xA0`)}refusal({email:n,messages:e}){return[n,e[0]].filter(Boolean).join(` — `)}async choose(n){let e=n.files?.[0];if(n.value=``,!e)return;this.latest=e,this.reading.set(!0);let o=e.type===`text/csv`||e.name.toLowerCase().endsWith(`.csv`)?await e.text().catch(()=>null):null;this.latest===e&&(this.reading.set(!1),this.missing.set(!1),this.file.set({name:e.name,text:o}))}async save(){let n=this.emails();if(this.sending()||this.reading())return;if(!n){this.missing.set(!this.file()),this.upload()?.nativeElement.focus();return}this.sending.set(!0);let e=await this.question.send(n);if(!this.life.destroyed){if(this.sending.set(!1),!e){this.ref.close();return}this.result.set(s$2(r({},e),{total:n.length})),Lv(()=>this.end()?.focus(),{injector:this.injector})}}static ɵfac=function(e){return new(e||a)};static ɵcmp=xI({type:a,selectors:[[`un-csv-window`]],viewQuery:function(e,t){e&1&&vh(t.upload,pt,5)(t.end,ut,5,et),e&2&&zD(2)},decls:3,vars:3,consts:[[`end`,``],[`picker`,``],[`upload`,``],[`chip`,``],[3,`heading`,`close`],[`novalidate`,``],[1,`parts`],[`role`,`status`,1,`notice`],[1,`un-mat-window-actions`,`single`],[`matButton`,`filled`,`type`,`button`,`mat-dialog-close`,``,1,`un-mat-m`,`un-mat-square`],[`role`,`alert`,1,`notice`,`wrong`],[`unIcon`,`cancel`],[`scope`,`col`],[`unIcon`,`check_filled`],[`novalidate`,``,3,`submit`],[1,`steps`],[`role`,`link`,`aria-disabled`,`true`,1,`template`],[1,`delimiter`],[`id`,`department-csv-delimiter`],[`aria-labelledby`,`department-csv-delimiter`,3,`disabled`],[3,`selected`],[`type`,`file`,`accept`,`.csv`,`hidden`,``,3,`change`],[`type`,`button`,`aria-describedby`,`department-csv-note`,1,`upload`,3,`click`,`disabled`],[`unIcon`,`upload`],[1,`choose`],[1,`name`],[`mode`,`indeterminate`],[`id`,`department-csv-note`,`aria-live`,`polite`],[1,`notice`,`wrong`],[1,`missing`],[1,`note`],[1,`un-mat-window-actions`],[`matButton`,`filled`,`type`,`submit`,1,`un-mat-m`,`un-mat-square`,`add`,3,`disabled`],[`matButton`,`outlined`,`type`,`button`,`mat-dialog-close`,``,1,`un-mat-m`,`un-mat-square`],[3,`selectionChange`,`selected`]],template:function(e,t){if(e&1&&(bi(0,`un-mat-window`,4),_D(1,vt,7,2)(2,Mt,36,13,`form`,5),Kc()),e&2){let o;ih(`heading`,t.text(`ORG_STRUCTURE.ADD_EMPLOYEES.TITLE`))(`close`,t.text(`ORG_STRUCTURE.PORT.CLOSE`)),tE(),ND((o=t.result())?1:2,o)}},dependencies:[et,gt$1,Ri,Ei,Vt$1,at,s,N],styles:[`un-mat-window[_ngcontent-%COMP%]{--%NS%gap: 16px}form[_ngcontent-%COMP%], .parts[_ngcontent-%COMP%]{display:grid;min-width:0;grid-template-columns:minmax(0,1fr)}.parts[_ngcontent-%COMP%]{gap:24px;color:var(--%NS%mat-sys-on-surface);font:var(--%NS%mat-sys-body-medium);letter-spacing:0;overflow-wrap:anywhere}.un-mat-window-actions[_ngcontent-%COMP%]{margin-top:40px}.un-mat-window-actions.single[_ngcontent-%COMP%]{grid-template-columns:1fr;margin-top:24px}p[_ngcontent-%COMP%], ol[_ngcontent-%COMP%]{margin:0}ol[_ngcontent-%COMP%]{padding:0;list-style-position:inside}.steps[_ngcontent-%COMP%], .steps[_ngcontent-%COMP%]   ol[_ngcontent-%COMP%]{display:grid;gap:8px}.steps[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], th[_ngcontent-%COMP%]{font-weight:600}.template[_ngcontent-%COMP%], .choose[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-primary)}.delimiter[_ngcontent-%COMP%]{display:grid;margin-bottom:-8px}mat-chip-option[_ngcontent-%COMP%]{--%NS%mat-chip-container-height: 40px}.upload[_ngcontent-%COMP%]{display:flex;width:100%;height:200px;box-sizing:border-box;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;border:1px dashed var(--%NS%mat-sys-outline);border-radius:var(--%NS%mat-sys-corner-medium);background:var(--%NS%mat-sys-surface);color:var(--%NS%mat-sys-on-surface);font:inherit;cursor:pointer}.upload[_ngcontent-%COMP%]:disabled{cursor:default}.upload[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:32px;height:32px;color:var(--%NS%mat-sys-primary)}.choose[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-label-large);letter-spacing:var(--%NS%mat-sys-label-large-tracking)}.name[_ngcontent-%COMP%]{display:-webkit-box;font:var(--%NS%mat-sys-body-small);line-height:18px;max-width:100%;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:3;line-clamp:3}.note[_ngcontent-%COMP%], .missing[_ngcontent-%COMP%]{display:block;color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);line-height:18px}.missing[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}.notice[_ngcontent-%COMP%]{--%NS%tone: var(--%NS%mat-sys-success-container);display:flex;gap:8px;padding:16px 12px 16px 20px;border-radius:var(--%NS%mat-sys-corner-small);background:linear-gradient(to right,var(--%NS%tone) 4px,var(--%NS%back, var(--%NS%mat-sys-surface-container-low)) 4px);letter-spacing:var(--%NS%mat-sys-body-medium-tracking)}.notice.wrong[_ngcontent-%COMP%]{--%NS%tone: var(--%NS%mat-sys-error);--%NS%back: var(--%NS%mat-sys-error-container)}.notice[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:24px;height:24px;flex:none;margin:-2px 0;color:var(--%NS%tone)}.notice[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:8px 0 4px}table[_ngcontent-%COMP%]{border-collapse:collapse}th[_ngcontent-%COMP%], td[_ngcontent-%COMP%]{padding:16px 0;border-bottom:1px solid var(--%NS%mat-sys-outline-variant);text-align:left;vertical-align:top}[_ngcontent-%COMP%]:is(th,td):first-child{width:108px;box-sizing:border-box;padding-right:12px}@media(max-width:767px){.un-mat-window-actions[_ngcontent-%COMP%], .un-mat-window-actions.single[_ngcontent-%COMP%]{margin-top:24px}[_ngcontent-%COMP%]:is(th,td):first-child{width:56px}}`]})};var I=class a extends ie{route=F(T(B).paramMap);asked=null;syncing=new AbortController;page=this.answer;department=Ww(()=>this.page().value?.department??null);system=zo(null);employees=Ww({source:()=>this.page().value,computation:n=>{let e={items:[],page:0,pages:n?1:0,total:0,failed:!1};return n?n.employees?ge(e,n.employees):s$2(r({},e),{failed:!0}):e}});chosen=Ww({source:()=>this.page().value,computation:()=>/* @__PURE__ */ new Set});async more(n=!1){let e=this.employees();if(this.asked===e||e.page>=e.pages||e.failed&&!n)return;this.asked=e;let t=await this.api.employees(this.address(),e.page+1,``,this.life.signal);this.employees()===e&&this.employees.set(t.ok?ge(e,t.value):s$2(r({},e),{failed:!0}))}async refresh(){let n=r({},this.employees()),e={items:[],page:0,pages:1,total:0,failed:!1};this.chosen.set(/* @__PURE__ */ new Set),this.employees.set(n),this.asked=n;let t=await this.api.employees(this.address(),1,``,this.life.signal);this.employees()===n&&this.employees.set(t.ok?ge(e,t.value):s$2(r({},e),{failed:!0}))}address(){return this.route()?.get(`departmentId`)??``}async load(n){this.system.set(null),this.syncing.abort(),this.syncing=new AbortController;let e=this.address(),t=this.syncing.signal,[o,i]=await Promise.all([this.api.department(e,n),this.api.employees(e,1,``,n)]);return o.ok&&o.value.synced&&!n.aborted&&this.api.syncSystem(AbortSignal.any([this.life.signal,t])).then(p=>{t.aborted||this.system.set(p.ok?p.value:null)}),o.ok?_({department:o.value,employees:i.ok?i.value:null}):o}static ɵfac=(()=>{let n;return function(t){return(n||(n=Dy(a)))(t||a)}})();static ɵprov=le$1({token:a,factory:a.ɵfac})};function ge(a,{items:n,totalPages:e,totalRecords:t}){let o=new Set(a.items.map(({id:i})=>i));return{items:[...a.items,...n.filter(({id:i})=>!o.has(i)&&o.add(i))],page:a.page+1,pages:e,total:t,failed:!1}}var wt=[`form`];var Nt=(a,n)=>n.id;function Pt(a,n){if(a&1){let e=jD();bi(0,`mat-chip`,9),fh(`removed`,function(){let o=Su(e).$index,i=HD(2);return xu(i.drop(o))}),bi(1,`span`,10),mw(2),Kc(),bi(3,`button`,11),sh(4,`mat-icon`,12),Kc()()}if(a&2){let e=n.$implicit,t=HD(2);ih(`disabled`,t.sending()),tE(2),Sh(e.fullName),tE(),ih(`tabIndex`,0),oh(`aria-label`,t.text(`ORG_STRUCTURE.PORT.CLEAR`)+`: `+e.fullName)}}function Dt(a,n){if(a&1&&(bi(0,`mat-chip-set`,4),AD(1,Pt,5,4,`mat-chip`,8,Nt),Kc()),a&2){let e=HD();oh(`aria-label`,e.text(`DEPARTMENT_INFORMATION.EMPLOYEES`)),tE(),RD(e.people())}}var st=a=>({data:a,width:`704px`,maxWidth:`calc(100vw - 32px)`,maxHeight:`calc(100dvh - 32px)`,panelClass:`un-mat-window-panel`,autoFocus:`dialog`});var le=class a{formatter=T(f);injector=T(ce);ref=T(c$1);form=c0.required(`form`);question=T(_t$1);people=zo([]);ids=$w(()=>new Set(this.people().map(({id:n})=>n)));sending=zo(!1);submitted=zo(!1);error=$w(()=>this.submitted()&&!this.people().length?this.text(`REQUIRED`):``);text(n){return this.formatter.format(n,{optionNumber:0})}pick(n){this.ids().has(n.id)||this.people.update(e=>[...e,n])}drop(n){this.people.update(e=>e.filter((t,o)=>o!==n)),Lv(()=>{let e=this.form().nativeElement.querySelectorAll(`.drop`);(e[Math.min(n,e.length-1)]??this.form().nativeElement.querySelector(`.add`))?.focus()},{injector:this.injector})}async save(){if(this.submitted.set(!0),this.sending()||!this.people().length)return;this.sending.set(!0);let n=await this.question.send([...this.ids()]);this.sending.set(!1),n&&this.ref.close()}static ɵfac=function(e){return new(e||a)};static ɵcmp=xI({type:a,selectors:[[`un-employees-window`]],viewQuery:function(e,t){e&1&&vh(t.form,wt,5),e&2&&zD()},decls:10,vars:10,consts:[[`form`,``],[3,`heading`,`close`],[`novalidate`,``,3,`submit`],[3,`picked`,`department`,`taken`,`disabled`,`error`],[`role`,`list`],[1,`un-mat-window-actions`],[`matButton`,`filled`,`type`,`submit`,1,`un-mat-m`,`un-mat-square`,`add`,3,`disabled`],[`matButton`,`outlined`,`type`,`button`,`mat-dialog-close`,``,1,`un-mat-m`,`un-mat-square`],[`role`,`listitem`,3,`disabled`],[`role`,`listitem`,3,`removed`,`disabled`],[1,`name`],[`matChipRemove`,``,`type`,`button`,1,`drop`,3,`tabIndex`],[`unIcon`,`close`]],template:function(e,t){if(e&1){let o=jD();bi(0,`un-mat-window`,1)(1,`form`,2,0),fh(`submit`,function(p){return Su(o),p.preventDefault(),xu(t.save())}),bi(3,`un-head-field`,3),fh(`picked`,function(p){return t.pick(p)}),Kc(),_D(4,Dt,3,1,`mat-chip-set`,4),bi(5,`div`,5)(6,`button`,6),mw(7),Kc(),bi(8,`button`,7),mw(9),Kc()()()()}e&2&&(ih(`heading`,t.text(`ORG_STRUCTURE.ADD_EMPLOYEE`))(`close`,t.text(`ORG_STRUCTURE.PORT.CLOSE`)),tE(3),ih(`department`,t.question.department)(`taken`,t.ids())(`disabled`,t.sending())(`error`,t.error()),tE(),ND(t.people().length?4:-1),tE(2),ih(`disabled`,t.sending()),tE(),Sh(t.text(`ORG_STRUCTURE.BUTTON.ADD`)),tE(2),Sh(t.text(`ORG_STRUCTURE.BUTTON.CANCEL`)))},dependencies:[pe,et,gt$1,W$1,vt$1,Ai,Vt$1,s,N],styles:[`un-mat-window[_ngcontent-%COMP%]{--%NS%gap: 16px}form[_ngcontent-%COMP%]{display:grid;min-width:0;grid-template-columns:minmax(0,1fr);gap:16px}mat-chip[_ngcontent-%COMP%]{min-width:0;max-width:100%}.un-mat-window-actions[_ngcontent-%COMP%]{margin-top:24px}`]})};var Y=class a extends W{access=T(L);writes=T($);state=T(I);formatter=T(f);busy=zo(!1);edit(n){if(!this.canWrite())return;let e=this.admission(),t=this.show(Xe,wn({department:n,system:this.state.system})),o=t.componentInstance;t.afterClosed().subscribe(i=>{e===this.admission()&&(o.sent?this.state.reload():i&&this.state.department.set(i))})}add({id:n}){if(!this.canWrite()||this.busy())return;let e=this.admission(),t=!1,o=!1,i=()=>{o&&t&&e===this.admission()&&this.state.refresh()},p=async(C,R)=>{let F=await this.writes.addEmployees(n,C,R);return t=!F.ok&&(t||!Mt$1(F.error)),i(),F};this.show(le,st({department:n,send:C=>this.change([n],null,R=>p(C,R))})).afterClosed().subscribe(()=>{o=!0,i()})}upload({id:n}){if(!this.canWrite()||this.busy())return;let e=this.admission(),t=!1;this.show(se,ot({send:async o=>{let i=null;return await this.change([n],null,async p=>{let C=await this.writes.addByEmail(n,o,p),R=t&&C.ok&&C.value.refused.length;return(R||!C.ok&&!Mt$1(C.error))&&e===this.admission()&&this.state.refresh(),R?{ok:!1,error:s$2(r({},q(`http`)),{message:this.text(`ORG_STRUCTURE.USERS_NOT_ADDED`,{failedCount:R,total:o.length}).replace(/<\/?b>/g,``)})}:C},p=>(i=p,p.added>0)),i}})).beforeClosed().subscribe(()=>{t=!0})}async remove({id:n},e){if(this.busy())return!1;let t={title:this.text(`ORG_STRUCTURE.DELETE_EMPLOYEES`,{count:e.length}),apply:this.text(`ORG_STRUCTURE.BUTTON.REMOVE`),cancel:this.text(`ORG_STRUCTURE.BUTTON.CANCEL`),close:this.text(`ORG_STRUCTURE.PORT.CLOSE`)};return this.change([n],t,async o=>{let i=await this.writes.removeEmployees(n,e,o);return i.ok||i.error.status!==403?i:{ok:!1,error:s$2(r({},i.error),{message:this.text(`ORG_STRUCTURE.TOASTR.ERROR.NOT_PERMISSION.USER_DELETED`)})}})}change(n,e,t,o=()=>!0){let i=async p=>{this.busy.set(!0);try{return await t(p)}finally{this.busy.set(!1)}};return this.run(n,e,i,p=>(this.state.refresh(),o(p)?this.text(`ORG_STRUCTURE.TOASTR.SUCCESS.UPDATED_EMPLOYEES`):null))}text(n,e={}){return this.formatter.format(n,e).replaceAll(`&nbsp;`,`\xA0`)}admission(){return this.state.admission()}canWrite(){return this.access.canWrite()}failureText(){return this.text(`ORG_STRUCTURE.TOASTR.ERROR.UPDATED_EMPLOYEES`)}static ɵfac=(()=>{let n;return function(t){return(n||(n=Dy(a)))(t||a)}})();static ɵprov=le$1({token:a,factory:a.ɵfac})};var It=[`title`];var At=a=>({name:a});var Ut=a=>({count:a});var kt=()=>({quantity:``});function Bt(a,n){if(a&1&&(bi(0,`div`)(1,`un-status-badge`,5),mw(2),Kc()()),a&2){let e=HD();tE(2),Sh(e.text(`DEPARTMENT_INFORMATION.SYNC`,Sw(1,At,n)))}}function Lt(a,n){if(a&1){let e=jD();bi(0,`button`,7),fh(`click`,function(){Su(e);let o=HD(),i=HD();return xu(i.actions.edit(o))}),mw(1),Kc()}if(a&2){let e=HD(2);ih(`disabled`,e.state.system()===`ad`),tE(),Sh(e.text(`ORG_STRUCTURE.BUTTON.EDIT`))}}function Ft(a,n){if(a&1&&_D(0,Lt,2,2,`button`,6),a&2){let e=HD();ND(e.writable()?0:-1)}}function Gt(a,n){if(a&1&&(bi(0,`div`),mw(1),bi(2,`span`,22),mw(3),Kc()()),a&2){let e=n;tE(),Sh(e.fullName),tE(2),Sh(e.position||e.email)}}function Vt(a,n){if(a&1&&(bi(0,`span`,12),mw(1),Kc()),a&2){let e=HD(2);tE(),Sh(e.text(`ORG_STRUCTURE.EMPTY_USER`))}}function Xt(a,n){if(a&1&&(bi(0,`span`,17),mw(1),Kc()),a&2){let e=HD(2);tE(),Sh(e.text(`DEPARTMENT_INFORMATION.PERSONS`,Sw(1,Ut,n)))}}function Wt(a,n){if(a&1){let e=jD();bi(0,`div`,18)(1,`button`,23),fh(`click`,function(){Su(e);let o=HD(),i=HD();return xu(i.actions.upload(o))}),mw(2),Kc(),bi(3,`button`,24),fh(`click`,function(){Su(e);let o=HD(),i=HD();return xu(i.actions.add(o))}),mw(4),Kc()()}if(a&2){let e=HD(),t=HD();tE(),ih(`disabled`,e.synced||t.actions.busy())(`disabledInteractive`,t.actions.busy()),tE(),Sh(t.text(`ORG_STRUCTURE.BUTTON.UPLOAD_CSV`)),tE(),ih(`disabled`,e.synced||t.actions.busy())(`disabledInteractive`,t.actions.busy()),tE(),Sh(t.text(`ORG_STRUCTURE.BUTTON.ADD`))}}function zt(a,n){if(a&1){let e=jD();bi(0,`un-people-table`,25),fh(`selectedChange`,function(o){Su(e);let i=HD(2);return xu(i.state.chosen.set(o))})(`nearEnd`,function(){Su(e);let o=HD(2);return xu(o.state.more())}),Kc()}if(a&2){let e=HD(),t=HD();ih(`rows`,t.rows())(`captions`,t.captions())(`baseUrl`,t.apiBaseUrl)(`selectable`,t.writable())(`selected`,e.synced?null:t.state.chosen())}}function Yt(a,n){if(a&1){let e=jD();bi(0,`un-selection-bar`,26),fh(`closed`,function(){Su(e);let o=HD(2);return xu(o.clear())}),bi(1,`button`,27),fh(`click`,function(){Su(e);let o=HD(),i=HD();return xu(i.remove(o))}),mw(2),Kc()()}if(a&2){let e=HD(2);ih(`label`,e.text(`DEPARTMENT_INFORMATION.SELECTED_EMPLOYEES`,Nw(5,kt)).trim())(`count`,e.chosen().length)(`close`,e.text(`ORG_STRUCTURE.PORT.CLEAR`)),tE(),ih(`disabled`,e.actions.busy()),tE(),Sh(e.text(`DEPARTMENT_INFORMATION.REMOVE_DEPARTMENT`))}}function jt(a,n){if(a&1){let e=jD();bi(0,`div`,3)(1,`p`,28),mw(2),Kc(),bi(3,`button`,29),fh(`click`,function(){Su(e);let o=HD(2);return xu(o.state.more(!0))}),mw(4),Kc()()}if(a&2){let e=HD(2);wh(`more`,e.rows().length),tE(2),Sh(e.text(`ORG_STRUCTURE.PORT.EMPLOYEES_ERROR`)),tE(2),Sh(e.text(`ORG_STRUCTURE.PORT.RETRY`))}}function qt(a,n){if(a&1&&(bi(0,`div`,3)(1,`span`,30),sh(2,`mat-icon`,31),Kc(),bi(3,`p`,32),mw(4),Kc()()),a&2){let e=HD(2);tE(4),Sh(e.text(`DEPARTMENT_INFORMATION.EMPTY`))}}function Qt(a,n){if(a&1&&(bi(0,`dl`)(1,`div`,8)(2,`dt`),mw(3),Kc(),bi(4,`dd`),mw(5),Kc()(),bi(6,`div`,9)(7,`dt`),mw(8),Kc(),bi(9,`dd`),mw(10),Kc()(),bi(11,`div`,10)(12,`dt`),mw(13),Kc(),bi(14,`dd`),sh(15,`un-avatar`,11),_D(16,Gt,4,2,`div`)(17,Vt,2,1,`span`,12),Kc()(),bi(18,`div`,13)(19,`dt`),mw(20),Kc(),bi(21,`dd`),sh(22,`un-markdown`,14),Kc()()(),bi(23,`div`,15)(24,`h2`,16,0),mw(26),Kc(),_D(27,Xt,2,3,`span`,17),_D(28,Wt,5,6,`div`,18),Kc(),_D(29,zt,1,5,`un-people-table`,19),_D(30,Yt,3,6,`un-selection-bar`,20),_D(31,jt,5,4,`div`,21)(32,qt,5,1,`div`,3)),a&2){let e,t,o=n,i=HD();tE(3),nl(``,i.text(`DEPARTMENT_INFORMATION.DEPARTMENT_NAME`),`:`),tE(2),Sh(o.name),tE(3),nl(``,i.text(`ORG_STRUCTURE.FORM.PARENT.LABEL`),`:`),tE(2),Sh(o.parent?.name??i.text(`DEPARTMENT_INFORMATION.NO_PARENT`)),tE(3),nl(``,i.text(`ORG_STRUCTURE.FORM.MANAGER.LABEL`),`:`),tE(2),ih(`name`,i.head())(`image`,i.head()?.avatar)(`baseUrl`,i.apiBaseUrl),tE(),ND((e=i.head())?16:17,e),tE(4),nl(``,i.text(`DEPARTMENT_INFORMATION.DESCRIPTION`),`:`),tE(2),ih(`markup`,o.description),tE(4),Sh(i.text(`DEPARTMENT_INFORMATION.EMPLOYEES`)),tE(),ND((t=i.state.employees().total)?27:-1,t),tE(),ND(i.writable()?28:-1),tE(),ND(i.rows().length?29:-1),tE(),ND(i.writable()&&i.chosen().length?30:-1),tE(),ND(i.state.employees().failed?31:i.rows().length?-1:32)}}function $t(a,n){if(a&1){let e=jD();bi(0,`button`,29),fh(`click`,function(){Su(e);let o=HD(2);return xu(o.state.reload())}),mw(1),Kc()}if(a&2){let e=HD(2);tE(),Sh(e.text(`ORG_STRUCTURE.PORT.RETRY`))}}function Ht(a,n){if(a&1&&(bi(0,`div`,3)(1,`p`,28),mw(2),Kc(),_D(3,$t,2,1,`button`,33),Kc()),a&2){let e=n,t=HD();tE(2),Sh(t.text(e.status===404?`ORG_STRUCTURE.TOASTR.ERROR.NOT_FOUND`:`ORG_STRUCTURE.PORT.LOAD_ERROR`)),tE(),ND(e.status!==404?3:-1)}}function Kt(a,n){if(a&1&&(bi(0,`div`,4),sh(1,`i`)(2,`i`),Kc()),a&2){let e=HD();oh(`aria-label`,e.text(`DEPARTMENT_INFORMATION.TITLE`))}}var Zt={ad:`Active Directory`,openLdap:`Open Ldap`,azure:`Azure AD`,google:`Google`,google_workspace:`Google Workspace`};var lt=class a{api=T(L);formatter=T(f);language=T(ie$1);time=T(va);actions=T(Y);state=T(I);apiBaseUrl=T(ee).apiBaseUrl;department=this.state.department;head=$w(()=>ne(this.department()?.headUser));failure=$w(()=>this.state.page().phase===`error`?this.state.page().error:null);system=$w(()=>{let n=this.state.system();return n&&this.department()?.synced?Zt[n]:null});writable=$w(()=>this.api.canWrite());pattern=zo(`DD MMM YYYY`);rows=$w(()=>this.state.employees().items.map(n=>this.row(n)));chosen=$w(()=>this.rows().map(({id:n})=>n).filter(n=>this.state.chosen().has(n)));title=c0(`title`);captions=$w(()=>({table:this.text(`DEPARTMENT_INFORMATION.EMPLOYEES`),person:this.text(`DEPARTMENT_INFORMATION.TABLE_TITLE.NAME_EMAIL`),department:this.text(`DEPARTMENT_INFORMATION.TABLE_TITLE.DEPARTMENT_POSITION`),role:this.text(`DEPARTMENT_INFORMATION.TABLE_TITLE.ROLE_GROUPS`),visited:this.text(`DEPARTMENT_INFORMATION.TABLE_TITLE.LAST_VISIT`),select:this.text(`ORG_STRUCTURE.PORT.SELECT`),selectAll:this.text(`ORG_STRUCTURE.PORT.SELECT_ALL`)}));constructor(){T(d$1).load().then(n=>{n.ok&&n.value.dateFormat===`american`&&this.pattern.set(`MMM DD YYYY`)})}clear(){this.state.chosen.set(/* @__PURE__ */ new Set),this.title()?.nativeElement.focus()}async remove(n){await this.actions.remove(n,this.chosen())&&this.title()?.nativeElement.focus()}text(n,e={}){return this.formatter.format(n,r({optionNumber:0},e)).replace(/<\/?b>/g,``)}row({id:n,fullName:e,avatar:t,email:o,department:i,orgDepartment:p,position:C,role:R,countGroups:F,lastActivityDate:me}){return{id:n,name:e,image:t,email:o,position:C,department:p?.name??i,visited:!me||Number.isNaN(Date.parse(me))?``:this.time.instantFormat(me,Intl.DateTimeFormat().resolvedOptions().timeZone,this.pattern(),this.language.current()),role:R&&`ORG_STRUCTURE.USER_ROLE.${R}`in O.ru?this.text(`ORG_STRUCTURE.USER_ROLE.${R}`):``,groups:`${this.text(`DEPARTMENT_INFORMATION.GROUPS`)}: ${F}`}}static ɵfac=function(e){return new(e||a)};static ɵcmp=xI({type:a,selectors:[[`un-department-page`]],viewQuery:function(e,t){e&1&&vh(t.title,It,5),e&2&&zD()},features:[Mw([Y,I,f,L,$,{provide:g,useValue:O}])],decls:11,vars:5,consts:[[`title`,``],[`routerLink`,`/administration/access/org-structure`,1,`back`],[`unIcon`,`arrow_back`],[1,`empty`],[`role`,`status`,1,`loading`],[`tone`,`success`,1,`system`],[`matButton`,`outlined`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`disabled`],[`matButton`,`outlined`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`click`,`disabled`],[1,`wide`],[1,`parent`],[1,`head`],[3,`name`,`image`,`baseUrl`],[1,`none`],[1,`wide`,`description`],[3,`markup`],[1,`employees`],[`tabindex`,`-1`],[1,`count`],[1,`buttons`],[3,`rows`,`captions`,`baseUrl`,`selectable`,`selected`],[3,`label`,`count`,`close`],[1,`empty`,3,`more`],[1,`line`],[`matButton`,`outlined`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`click`,`disabled`,`disabledInteractive`],[`matButton`,`filled`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`click`,`disabled`,`disabledInteractive`],[3,`selectedChange`,`nearEnd`,`rows`,`captions`,`baseUrl`,`selectable`,`selected`],[3,`closed`,`label`,`count`,`close`],[`matButton`,`text`,`type`,`button`,`disabledInteractive`,``,1,`un-mat-square`,`remove`,3,`click`,`disabled`],[`role`,`alert`],[`matButton`,`text`,`type`,`button`,1,`repeat`,3,`click`],[1,`picture`],[`unIcon`,`groups`],[`role`,`status`],[`matButton`,`text`,`type`,`button`,1,`repeat`]],template:function(e,t){if(e&1&&(bi(0,`a`,1),sh(1,`mat-icon`,2),mw(2),Kc(),_D(3,Bt,3,3,`div`),bi(4,`header`)(5,`h1`),mw(6),Kc(),_D(7,Ft,1,1),Kc(),_D(8,Qt,33,17)(9,Ht,4,2,`div`,3)(10,Kt,3,1,`div`,4)),e&2){let o,i,p;tE(2),Sh(t.text(`ORG_STRUCTURE.BACK_TO_LIST`)),tE(),ND((o=t.system())?3:-1,o),tE(3),Sh(t.text(`DEPARTMENT_INFORMATION.TITLE`)),tE(),ND((i=t.department())?7:-1,i),tE(),ND((p=t.department())?8:(p=t.failure())?9:10,p)}},dependencies:[A,Kt$1,et,s,G,Bn,C,d],styles:[`[_nghost-%COMP%]{display:block;padding:20px 0 32px;background:var(--%NS%mat-sys-surface-container-lowest);color:var(--%NS%mat-sys-on-surface);font:var(--%NS%mat-sys-body-medium);letter-spacing:var(--%NS%mat-sys-body-medium-tracking)}.back[_ngcontent-%COMP%]{display:inline-flex;min-height:24px;align-items:center;gap:8px;margin-bottom:12px;border-radius:var(--%NS%mat-sys-corner-extra-small);color:inherit;font:var(--%NS%mat-sys-title-medium);line-height:22px;letter-spacing:var(--%NS%mat-sys-title-medium-tracking);text-decoration:none}.back[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--%NS%mat-sys-primary)}.system[_ngcontent-%COMP%]{max-width:100%;height:auto;min-height:24px;margin-bottom:8px;padding:4px 12px;font:var(--%NS%mat-sys-label-medium);letter-spacing:var(--%NS%mat-sys-label-medium-tracking);white-space:normal}header[_ngcontent-%COMP%], .employees[_ngcontent-%COMP%]{display:flex;min-height:96px;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;padding:16px 0 24px}h1[_ngcontent-%COMP%], h2[_ngcontent-%COMP%]{margin:0;font:var(--%NS%un-mat-heading-small);letter-spacing:0}dl[_ngcontent-%COMP%]{display:grid;margin:0;padding:0 24px;grid-template-columns:1fr 1fr;border-radius:var(--%NS%mat-sys-corner-medium);background:var(--%NS%mat-sys-surface-container-low)}dl[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{display:flex;min-width:0;align-items:center;gap:16px;padding:16px 0;border-bottom:1px solid var(--%NS%mat-sys-outline-variant)}.wide[_ngcontent-%COMP%]{grid-column:1 / -1}dl[_ngcontent-%COMP%] > .head[_ngcontent-%COMP%]{padding-left:12px}dl[_ngcontent-%COMP%] > .description[_ngcontent-%COMP%]{align-items:flex-start;border:0}dt[_ngcontent-%COMP%]{flex:0 0 184px}dt[_ngcontent-%COMP%], .none[_ngcontent-%COMP%], .line[_ngcontent-%COMP%], .count[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant)}dd[_ngcontent-%COMP%]{flex:1;min-width:0;margin:0;overflow-wrap:anywhere}.head[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px}.line[_ngcontent-%COMP%]{display:block;font:var(--%NS%mat-sys-body-small);line-height:18px;letter-spacing:var(--%NS%mat-sys-body-small-tracking)}.employees[_ngcontent-%COMP%]{min-height:120px;justify-content:flex-start;padding-top:40px}.count[_ngcontent-%COMP%]{margin-left:-8px;padding-top:6px}.buttons[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:8px 16px;margin-left:auto}[_nghost-%COMP%]:has(un-selection-bar){padding-bottom:104px}un-selection-bar[_ngcontent-%COMP%]{box-shadow:var(--%NS%mat-sys-level2)}.remove[_ngcontent-%COMP%]{--%NS%mat-button-text-label-text-color: var(--%NS%mat-sys-error);--%NS%mat-button-text-state-layer-color: var(--%NS%mat-sys-error);--%NS%mat-button-text-ripple-color: color-mix(in srgb, var(--%NS%mat-sys-error) 12%, transparent)}.empty[_ngcontent-%COMP%]{display:flex;box-sizing:border-box;min-height:360px;flex-direction:column;align-items:center;justify-content:center;gap:8px}.more[_ngcontent-%COMP%]{min-height:0;padding:16px 0}.empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;font:var(--%NS%mat-sys-title-medium);letter-spacing:var(--%NS%mat-sys-title-medium-tracking);text-align:center}.picture[_ngcontent-%COMP%]{display:flex;width:80px;height:80px;align-items:center;justify-content:center;margin-bottom:8px;border-radius:var(--%NS%mat-sys-corner-full);background:var(--%NS%mat-sys-surface-container-low);color:var(--%NS%mat-sys-primary)}.picture[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:32px;height:32px}.loading[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{display:block;height:178px;margin-bottom:40px;border-radius:var(--%NS%mat-sys-corner-medium);background:var(--%NS%mat-sys-surface-container-low)}@media(max-width:899px){un-selection-bar[_ngcontent-%COMP%]{display:none}[_nghost-%COMP%]{padding-top:16px}dl[_ngcontent-%COMP%]{padding:0 16px;grid-template-columns:1fr}dl[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{flex-direction:column;align-items:stretch;gap:4px}dt[_ngcontent-%COMP%]{flex:none}dl[_ngcontent-%COMP%] > .head[_ngcontent-%COMP%]{padding-left:0}.buttons[_ngcontent-%COMP%]{margin-left:0}}`]})};export{lt as DepartmentPageComponent};