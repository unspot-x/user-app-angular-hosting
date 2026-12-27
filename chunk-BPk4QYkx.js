import{a as ie,n as Mt$1,o as ne,r as Xe,s as wn,t as $}from"./chunk-CA6EKe1t.js";import{t as c}from"./chunk-DU8K8hp_.js";import{t as pe}from"./chunk-Bi3_YXun.js";import"./chunk-CfCRGnbA.js";import{t as G}from"./chunk-Bor4MXir.js";import{t as O}from"./chunk-Dy31Beuw.js";import"./chunk-Ch1leBNO.js";import{n as L,t as d}from"./chunk-DuyIwLWY.js";import{t as C}from"./chunk-CwImC8vK.js";import{n as W}from"./chunk-Dko6z6z4.js";import"./chunk-C-SKX7oo.js";import{a as gt$1,i as W$1,n as Ei,r as Ri,s as vt$1,t as Ai}from"./chunk-DQfu6KYg.js";import"./chunk-GOTTeLHN.js";import"./chunk-h19hFQ1x.js";import"./chunk-C0wGP2yx.js";import"./chunk-DHdl76bo.js";import{t as N}from"./chunk-YTTwcpfs.js";import"./chunk-zfik0ZO8.js";import"./chunk-D0-lBbvQ.js";import"./chunk-Dvm2UJfh.js";import"./chunk-CLPcG2Tj.js";import{i as Vt$1,l as c$1,s as _t$1}from"./chunk-CrsOnDzG.js";import{t as Kt$1}from"./chunk-RIyEpsiX.js";import"./chunk-34fpRJNC.js";import"./chunk-GEppYvv3.js";import"./chunk-DYow7FQJ.js";import{t as A}from"./chunk-D80u0hos.js";import{t as s}from"./chunk-DwzfZ19Z.js";import"./chunk-nj4-wZSd.js";import{S as va}from"./chunk-BYXHJQET.js";import{n as et}from"./chunk-BcDGnlbR.js";import"./chunk-D67dE2iW.js";import{r as s$1}from"./chunk-DwMJGoPs.js";import"./chunk-ZjMtBBlX.js";import{k as d$1,l as F,n as p,t as g}from"./main-IDVBZ26S.js";import"./chunk-Cnbnedcq.js";import"./chunk-y2xlJlPC.js";import{d as q,s as _}from"./chunk-C5JBLFD4.js";import{n as Bn,t as B}from"./chunk-CXJWZGMl.js";import{_ as se$1,c as X}from"./chunk-DcnaUTW2.js";import"./chunk-Bbr18fpr.js";import"./chunk-BR7Wa0oj.js";import"./chunk-CniXBlT_.js";import"./chunk-BFaafG_h.js";import"./chunk-C-1u8C9l.js";import"./chunk-D4ak5f5z.js";import"./chunk-Ouh43uGD.js";import{B as Kc,C as FD,Cr as rh,Dr as th,En as ch,Fn as eh,Ft as T,Gr as yw,Gt as VF,Hn as gD,Hr as yD,In as el,Jn as iw,Kn as hh,Lt as Th,Mr as vh,Nn as dy,Nr as vw,P as ID,Rt as Tu,S as Ew,Sn as bi,Tn as ce,Un as ge$1,Ur as yh,Vt as Ua,ar as le$1,b as ED,dr as mw,en as Wv,er as kF,fr as nh,g as DD,ht as PD,in as Yc,jr as vD,kt as SD,ln as Zc,m as Cv,mt as Ow,n as A$1,pt as Or,qr as zo,s as Aw,t as $F,tr as ke,tt as ND,vn as _u,x as EI,xr as qe,xt as QD}from"./chunk-BYzZIOLc.js";import{n as s$2,t as r}from"./chunk-DxqKAYlM.js";var mt=new A$1(`MAT_PROGRESS_BAR_DEFAULT_OPTIONS`);var at=(()=>{class a{_elementRef=T(Or);_ngZone=T(ke);_changeDetectorRef=T(VF);_renderer=T(Ua);_cleanupTransitionEnd;constructor(){let e=s$1(),t=T(mt,{optional:!0});this._isNoopAnimation=e===`di-disabled`,e===`reduced-motion`&&this._elementRef.nativeElement.classList.add(`mat-progress-bar-reduced-motion`),t&&(t.color&&(this.color=this._defaultColor=t.color),this.mode=t.mode||this.mode)}_isNoopAnimation;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor=`primary`;get value(){return this._value}set value(e){this._value=nt(e||0),this._changeDetectorRef.markForCheck()}_value=0;get bufferValue(){return this._bufferValue||0}set bufferValue(e){this._bufferValue=nt(e||0),this._changeDetectorRef.markForCheck()}_bufferValue=0;animationEnd=new qe;get mode(){return this._mode}set mode(e){this._mode=e,this._changeDetectorRef.markForCheck()}_mode=`determinate`;ngAfterViewInit(){this._ngZone.runOutsideAngular(()=>{this._cleanupTransitionEnd=this._renderer.listen(this._elementRef.nativeElement,`transitionend`,this._transitionendHandler)})}ngOnDestroy(){this._cleanupTransitionEnd?.()}_getPrimaryBarTransform(){return`scaleX(${this._isIndeterminate()?1:this.value/100})`}_getBufferBarFlexBasis(){return`${this.mode===`buffer`?this.bufferValue:100}%`}_isIndeterminate(){return this.mode===`indeterminate`||this.mode===`query`}_transitionendHandler=e=>{this.animationEnd.observers.length===0||!e.target||!e.target.classList.contains(`mdc-linear-progress__primary-bar`)||(this.mode===`determinate`||this.mode===`buffer`)&&this._ngZone.run(()=>this.animationEnd.next({value:this.value}))};static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){function e(t,o){t&1&&rh(0,`div`,2)}return EI({type:a,selectors:[[`mat-progress-bar`]],hostAttrs:[`role`,`progressbar`,`aria-valuemin`,`0`,`aria-valuemax`,`100`,`tabindex`,`-1`,1,`mat-mdc-progress-bar`,`mdc-linear-progress`],hostVars:10,hostBindings:function(o,i){o&2&&(eh(`aria-valuenow`,i._isIndeterminate()?null:i.value)(`mode`,i.mode),QD(`mat-`+i.color),vh(`_mat-animation-noopable`,i._isNoopAnimation)(`mdc-linear-progress--animation-ready`,!i._isNoopAnimation)(`mdc-linear-progress--indeterminate`,i._isIndeterminate()))},inputs:{color:`color`,value:[2,`value`,`value`,$F],bufferValue:[2,`bufferValue`,`bufferValue`,$F],mode:`mode`},outputs:{animationEnd:`animationEnd`},exportAs:[`matProgressBar`],decls:7,vars:5,consts:[[`aria-hidden`,`true`,1,`mdc-linear-progress__buffer`],[1,`mdc-linear-progress__buffer-bar`],[1,`mdc-linear-progress__buffer-dots`],[`aria-hidden`,`true`,1,`mdc-linear-progress__bar`,`mdc-linear-progress__primary-bar`],[1,`mdc-linear-progress__bar-inner`],[`aria-hidden`,`true`,1,`mdc-linear-progress__bar`,`mdc-linear-progress__secondary-bar`]],template:function(o,i){o&1&&(Yc(0,`div`,0),rh(1,`div`,1),gD(2,e,1,0,`div`,2),Kc(),Yc(3,`div`,3),rh(4,`span`,4),Kc(),Yc(5,`div`,5),rh(6,`span`,4),Kc()),o&2&&(Wv(),yh(`flex-basis`,i._getBufferBarFlexBasis()),Wv(),yD(i.mode===`buffer`?2:-1),Wv(),yh(`transform`,i._getPrimaryBarTransform()))},styles:[`.mat-mdc-progress-bar {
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
`],encapsulation:2})})()}return a})();function nt(a,n=0,e=100){return Math.max(n,Math.min(e,a))}var dt=[`email`,`Email`,`EMAIL`];function rt(a,n){let[e,...t]=c(a,n)?.filter(p=>p.length>1||p[0])??[];if(!e||t.some(p=>p.length!==e.length))return null;let o=dt.map(p=>e.lastIndexOf(p)).filter(p=>p>=0),i=new Set(t.map(p=>o.map(C=>p[C].trim()).find(Boolean)??``).filter(Boolean));return i.size?[...i]:null}var pt=[`upload`];var ut=[`end`];var gt=(a,n)=>({failedCount:a,total:n});var _t=a=>({successCount:a});var ft=(a,n)=>n.value;function yt(a,n){if(a&1&&(bi(0,`tr`)(1,`td`),iw(2),Zc(),bi(3,`td`),iw(4),Zc()()),a&2){let e=n.$implicit,t=SD(3);Wv(2),Th(e.line||``),Wv(2),Th(t.refusal(e))}}function bt(a,n){if(a&1&&(bi(0,`p`,10),nh(1,`mat-icon`,11),iw(2),Zc(),bi(3,`table`)(4,`thead`)(5,`tr`)(6,`th`,12),iw(7),Zc(),bi(8,`th`,12),iw(9),Zc()()(),bi(10,`tbody`),ID(11,yt,5,2,`tr`,null,vD),Zc()()),a&2){let e=SD(),t=SD();Wv(2),Th(t.text(`ORG_STRUCTURE.USERS_NOT_ADDED`,Ew(3,gt,n,e.total))),Wv(5),Th(t.text(`ORG_STRUCTURE.LINE`)),Wv(2),Th(t.text(`ORG_STRUCTURE.ERROR`)),Wv(2),DD(e.refused)}}function xt(a,n){if(a&1&&(bi(0,`p`,7),nh(1,`mat-icon`,13),iw(2),Zc()),a&2){let e=SD(),t=SD();Wv(2),Th(t.text(`ORG_STRUCTURE.USERS_ADDED`,vw(1,_t,e.added)))}}function vt(a,n){if(a&1&&(bi(0,`div`,6),gD(1,bt,13,6)(2,xt,3,3,`p`,7),Zc(),bi(3,`div`,8)(4,`button`,9,0),iw(6),Zc()()),a&2){let e,t=SD();Wv(),yD((e=n.refused.length)?1:2,e),Wv(5),Th(t.text(`ORG_STRUCTURE.BUTTON.CLOSE`))}}function Ct(a,n){if(a&1){let e=ND();bi(0,`mat-chip-option`,34,3),ch(`selectionChange`,function(o){let i=Tu(e).$implicit,p=FD(1),C=SD(2);return _u(o.isUserInput&&(o.selected?C.delimiter.set(i.value):p.select()))}),iw(2),Zc()}if(a&2){let e=n.$implicit,t=SD(2);th(`selected`,t.delimiter()===e.value),Wv(2),Th(t.text(e.label))}}function ht(a,n){a&1&&(bi(0,`span`,25),iw(1),Zc()),a&2&&(Wv(),Th(n.name))}function Et(a,n){if(a&1&&nh(0,`mat-progress-bar`,26),a&2){let e=SD(2);eh(`aria-label`,e.text(`ORG_STRUCTURE.ADD_EMPLOYEES.TITLE`))}}function Tt(a,n){if(a&1&&(bi(0,`li`),iw(1),Zc()),a&2){let e=n.$implicit,t=SD(3);Wv(),Th(t.text(e))}}function Ot(a,n){if(a&1&&(bi(0,`div`,28),nh(1,`mat-icon`,11),bi(2,`div`),iw(3),bi(4,`p`),iw(5),Zc(),bi(6,`ol`),ID(7,Tt,2,1,`li`,null,ED),Zc()()()),a&2){let e=SD(2);Wv(3),Th(e.text(`ORG_STRUCTURE.TOASTR.ERROR.INCORRECT_FORMAT`)),Wv(2),Th(e.text(`ORG_STRUCTURE.REASONS.TITLE`)),Wv(2),DD(e.reasons)}}function Rt(a,n){if(a&1&&(bi(0,`span`,29),iw(1),Zc()),a&2){let e=SD(2);Wv(),Th(e.text(`REQUIRED`))}}function St(a,n){if(a&1&&(bi(0,`span`,30),iw(1),Zc()),a&2){let e=SD(2);Wv(),Th(e.text(`ORG_STRUCTURE.ADD_EMPLOYEES.ONLY_UTF_8`))}}function Mt(a,n){if(a&1){let e=ND();bi(0,`form`,14),ch(`submit`,function(o){Tu(e);let i=SD();return o.preventDefault(),_u(i.save())}),bi(1,`div`,6)(2,`div`,15)(3,`p`),iw(4),Zc(),bi(5,`ol`)(6,`li`)(7,`span`,16),iw(8),Zc()(),bi(9,`li`),iw(10),Zc()()(),bi(11,`div`,17)(12,`span`,18),iw(13),Zc(),bi(14,`mat-chip-listbox`,19),ID(15,Ct,3,2,`mat-chip-option`,20,ft),Zc()(),bi(17,`div`)(18,`input`,21,1),ch(`change`,function(){Tu(e);let o=FD(19),i=SD();return _u(i.choose(o))}),Zc(),bi(20,`button`,22,2),ch(`click`,function(){Tu(e);let o=FD(19);return _u(o.click())}),nh(22,`mat-icon`,23),bi(23,`span`,24),iw(24),Zc(),gD(25,ht,2,1,`span`,25),Zc(),gD(26,Et,1,1,`mat-progress-bar`,26),Zc(),bi(27,`div`,27),gD(28,Ot,9,2,`div`,28)(29,Rt,2,1,`span`,29)(30,St,2,1,`span`,30),Zc()(),bi(31,`div`,31)(32,`button`,32),iw(33),Zc(),bi(34,`button`,33),iw(35),Zc()()()}if(a&2){let e,t=SD();Wv(4),Th(t.text(`ORG_STRUCTURE.ADD_EMPLOYEES.FOR_IMPORT`)),Wv(4),Th(t.text(`ORG_STRUCTURE.ADD_EMPLOYEES.DOWNLOAD`)),Wv(2),Th(t.text(`ORG_STRUCTURE.ADD_EMPLOYEES.FILL_IT_OUT`)),Wv(3),Th(t.text(`ORG_STRUCTURE.ADD_EMPLOYEES.SPECIFY`)),Wv(),th(`disabled`,t.sending()),Wv(),DD(t.delimiters),Wv(5),th(`disabled`,t.sending()),Wv(4),Th(t.text(`ORG_STRUCTURE.BUTTON.UPLOAD_FILE`)),Wv(),yD((e=t.file())?25:-1,e),Wv(),yD(t.sending()?26:-1),Wv(2),yD(t.wrong()?28:t.missing()?29:30),Wv(4),th(`disabled`,t.sending()||t.reading()),Wv(),Th(t.text(`ORG_STRUCTURE.BUTTON.ADD`)),Wv(2),Th(t.text(`ORG_STRUCTURE.BUTTON.CANCEL`))}}var ot=a=>({data:a,width:`704px`,maxWidth:`calc(100vw - 32px)`,maxHeight:`calc(100dvh - 32px)`,panelClass:`un-mat-window-panel`,autoFocus:`dialog`});var se=class a{formatter=T(p);injector=T(ce);life=T(ge$1);ref=T(c$1);question=T(_t$1);upload=kF(`upload`);end=kF(`end`,{read:et});delimiters=[{value:`;`,label:`ORG_STRUCTURE.BUTTON.SEMICOLON`},{value:`,`,label:`ORG_STRUCTURE.BUTTON.COMMA`}];reasons=[`ORG_STRUCTURE.REASONS.FORMAT`,`ORG_STRUCTURE.REASONS.SEPARATOR`,`ORG_STRUCTURE.REASONS.MAIL`];delimiter=zo(`;`);file=zo(null);emails=Aw(()=>{let n=this.file()?.text;return n?rt(n,this.delimiter()):null});wrong=Aw(()=>!!this.file()&&!this.emails());missing=zo(!1);sending=zo(!1);reading=zo(!1);result=zo(null);latest=null;text(n,e={}){return this.formatter.format(n,r({optionNumber:0},e)).replace(/<\/?b>/g,``).replaceAll(`&nbsp;`,`\xA0`)}refusal({email:n,messages:e}){return[n,e[0]].filter(Boolean).join(` — `)}async choose(n){let e=n.files?.[0];if(n.value=``,!e)return;this.latest=e,this.reading.set(!0);let o=e.type===`text/csv`||e.name.toLowerCase().endsWith(`.csv`)?await e.text().catch(()=>null):null;this.latest===e&&(this.reading.set(!1),this.missing.set(!1),this.file.set({name:e.name,text:o}))}async save(){let n=this.emails();if(this.sending()||this.reading())return;if(!n){this.missing.set(!this.file()),this.upload()?.nativeElement.focus();return}this.sending.set(!0);let e=await this.question.send(n);if(!this.life.destroyed){if(this.sending.set(!1),!e){this.ref.close();return}this.result.set(s$2(r({},e),{total:n.length})),Cv(()=>this.end()?.focus(),{injector:this.injector})}}static ɵfac=function(e){return new(e||a)};static ɵcmp=EI({type:a,selectors:[[`un-csv-window`]],viewQuery:function(e,t){e&1&&hh(t.upload,pt,5)(t.end,ut,5,et),e&2&&PD(2)},decls:3,vars:3,consts:[[`end`,``],[`picker`,``],[`upload`,``],[`chip`,``],[3,`heading`,`close`],[`novalidate`,``],[1,`parts`],[`role`,`status`,1,`notice`],[1,`un-mat-window-actions`,`single`],[`matButton`,`filled`,`type`,`button`,`mat-dialog-close`,``,1,`un-mat-m`,`un-mat-square`],[`role`,`alert`,1,`notice`,`wrong`],[`unIcon`,`cancel`],[`scope`,`col`],[`unIcon`,`check_filled`],[`novalidate`,``,3,`submit`],[1,`steps`],[`role`,`link`,`aria-disabled`,`true`,1,`template`],[1,`delimiter`],[`id`,`department-csv-delimiter`],[`aria-labelledby`,`department-csv-delimiter`,3,`disabled`],[3,`selected`],[`type`,`file`,`accept`,`.csv`,`hidden`,``,3,`change`],[`type`,`button`,`aria-describedby`,`department-csv-note`,1,`upload`,3,`click`,`disabled`],[`unIcon`,`upload`],[1,`choose`],[1,`name`],[`mode`,`indeterminate`],[`id`,`department-csv-note`,`aria-live`,`polite`],[1,`notice`,`wrong`],[1,`missing`],[1,`note`],[1,`un-mat-window-actions`],[`matButton`,`filled`,`type`,`submit`,1,`un-mat-m`,`un-mat-square`,`add`,3,`disabled`],[`matButton`,`outlined`,`type`,`button`,`mat-dialog-close`,``,1,`un-mat-m`,`un-mat-square`],[3,`selectionChange`,`selected`]],template:function(e,t){if(e&1&&(bi(0,`un-mat-window`,4),gD(1,vt,7,2)(2,Mt,36,13,`form`,5),Zc()),e&2){let o;th(`heading`,t.text(`ORG_STRUCTURE.ADD_EMPLOYEES.TITLE`))(`close`,t.text(`ORG_STRUCTURE.PORT.CLOSE`)),Wv(),yD((o=t.result())?1:2,o)}},dependencies:[et,gt$1,Ri,Ei,Vt$1,at,s,N],styles:[`un-mat-window[_ngcontent-%COMP%]{--%NS%gap: 16px}form[_ngcontent-%COMP%], .parts[_ngcontent-%COMP%]{display:grid;min-width:0;grid-template-columns:minmax(0,1fr)}.parts[_ngcontent-%COMP%]{gap:24px;color:var(--%NS%mat-sys-on-surface);font:var(--%NS%mat-sys-body-medium);letter-spacing:0;overflow-wrap:anywhere}.un-mat-window-actions[_ngcontent-%COMP%]{margin-top:40px}.un-mat-window-actions.single[_ngcontent-%COMP%]{grid-template-columns:1fr;margin-top:24px}p[_ngcontent-%COMP%], ol[_ngcontent-%COMP%]{margin:0}ol[_ngcontent-%COMP%]{padding:0;list-style-position:inside}.steps[_ngcontent-%COMP%], .steps[_ngcontent-%COMP%]   ol[_ngcontent-%COMP%]{display:grid;gap:8px}.steps[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], th[_ngcontent-%COMP%]{font-weight:600}.template[_ngcontent-%COMP%], .choose[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-primary)}.delimiter[_ngcontent-%COMP%]{display:grid;margin-bottom:-8px}mat-chip-option[_ngcontent-%COMP%]{--%NS%mat-chip-container-height: 40px}.upload[_ngcontent-%COMP%]{display:flex;width:100%;height:200px;box-sizing:border-box;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;border:1px dashed var(--%NS%mat-sys-outline);border-radius:var(--%NS%mat-sys-corner-medium);background:var(--%NS%mat-sys-surface);color:var(--%NS%mat-sys-on-surface);font:inherit;cursor:pointer}.upload[_ngcontent-%COMP%]:disabled{cursor:default}.upload[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:32px;height:32px;color:var(--%NS%mat-sys-primary)}.choose[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-label-large);letter-spacing:var(--%NS%mat-sys-label-large-tracking)}.name[_ngcontent-%COMP%]{display:-webkit-box;font:var(--%NS%mat-sys-body-small);line-height:18px;max-width:100%;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:3;line-clamp:3}.note[_ngcontent-%COMP%], .missing[_ngcontent-%COMP%]{display:block;color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);line-height:18px}.missing[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}.notice[_ngcontent-%COMP%]{--%NS%tone: var(--%NS%mat-sys-success-container);display:flex;gap:8px;padding:16px 12px 16px 20px;border-radius:var(--%NS%mat-sys-corner-small);background:linear-gradient(to right,var(--%NS%tone) 4px,var(--%NS%back, var(--%NS%mat-sys-surface-container-low)) 4px);letter-spacing:var(--%NS%mat-sys-body-medium-tracking)}.notice.wrong[_ngcontent-%COMP%]{--%NS%tone: var(--%NS%mat-sys-error);--%NS%back: var(--%NS%mat-sys-error-container)}.notice[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:24px;height:24px;flex:none;margin:-2px 0;color:var(--%NS%tone)}.notice[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:8px 0 4px}table[_ngcontent-%COMP%]{border-collapse:collapse}th[_ngcontent-%COMP%], td[_ngcontent-%COMP%]{padding:16px 0;border-bottom:1px solid var(--%NS%mat-sys-outline-variant);text-align:left;vertical-align:top}[_ngcontent-%COMP%]:is(th,td):first-child{width:108px;box-sizing:border-box;padding-right:12px}@media(max-width:767px){.un-mat-window-actions[_ngcontent-%COMP%], .un-mat-window-actions.single[_ngcontent-%COMP%]{margin-top:24px}[_ngcontent-%COMP%]:is(th,td):first-child{width:56px}}`]})};var I=class a extends ie{route=F(T(B).paramMap);asked=null;syncing=new AbortController;page=this.answer;department=Ow(()=>this.page().value?.department??null);system=zo(null);employees=Ow({source:()=>this.page().value,computation:n=>{let e={items:[],page:0,pages:n?1:0,total:0,failed:!1};return n?n.employees?ge(e,n.employees):s$2(r({},e),{failed:!0}):e}});chosen=Ow({source:()=>this.page().value,computation:()=>/* @__PURE__ */ new Set});async more(n=!1){let e=this.employees();if(this.asked===e||e.page>=e.pages||e.failed&&!n)return;this.asked=e;let t=await this.api.employees(this.address(),e.page+1,``,this.life.signal);this.employees()===e&&this.employees.set(t.ok?ge(e,t.value):s$2(r({},e),{failed:!0}))}async refresh(){let n=r({},this.employees()),e={items:[],page:0,pages:1,total:0,failed:!1};this.chosen.set(/* @__PURE__ */ new Set),this.employees.set(n),this.asked=n;let t=await this.api.employees(this.address(),1,``,this.life.signal);this.employees()===n&&this.employees.set(t.ok?ge(e,t.value):s$2(r({},e),{failed:!0}))}address(){return this.route()?.get(`departmentId`)??``}async load(n){this.system.set(null),this.syncing.abort(),this.syncing=new AbortController;let e=this.address(),t=this.syncing.signal,[o,i]=await Promise.all([this.api.department(e,n),this.api.employees(e,1,``,n)]);return o.ok&&o.value.synced&&!n.aborted&&this.api.syncSystem(AbortSignal.any([this.life.signal,t])).then(p=>{t.aborted||this.system.set(p.ok?p.value:null)}),o.ok?_({department:o.value,employees:i.ok?i.value:null}):o}static ɵfac=(()=>{let n;return function(t){return(n||(n=dy(a)))(t||a)}})();static ɵprov=le$1({token:a,factory:a.ɵfac})};function ge(a,{items:n,totalPages:e,totalRecords:t}){let o=new Set(a.items.map(({id:i})=>i));return{items:[...a.items,...n.filter(({id:i})=>!o.has(i)&&o.add(i))],page:a.page+1,pages:e,total:t,failed:!1}}var wt=[`form`];var Nt=(a,n)=>n.id;function Pt(a,n){if(a&1){let e=ND();bi(0,`mat-chip`,9),ch(`removed`,function(){let o=Tu(e).$index,i=SD(2);return _u(i.drop(o))}),bi(1,`span`,10),iw(2),Zc(),bi(3,`button`,11),nh(4,`mat-icon`,12),Zc()()}if(a&2){let e=n.$implicit,t=SD(2);th(`disabled`,t.sending()),Wv(2),Th(e.fullName),Wv(),th(`tabIndex`,0),eh(`aria-label`,t.text(`ORG_STRUCTURE.PORT.CLEAR`)+`: `+e.fullName)}}function Dt(a,n){if(a&1&&(bi(0,`mat-chip-set`,4),ID(1,Pt,5,4,`mat-chip`,8,Nt),Zc()),a&2){let e=SD();eh(`aria-label`,e.text(`DEPARTMENT_INFORMATION.EMPLOYEES`)),Wv(),DD(e.people())}}var st=a=>({data:a,width:`704px`,maxWidth:`calc(100vw - 32px)`,maxHeight:`calc(100dvh - 32px)`,panelClass:`un-mat-window-panel`,autoFocus:`dialog`});var le=class a{formatter=T(p);injector=T(ce);ref=T(c$1);form=kF.required(`form`);question=T(_t$1);people=zo([]);ids=Aw(()=>new Set(this.people().map(({id:n})=>n)));sending=zo(!1);submitted=zo(!1);error=Aw(()=>this.submitted()&&!this.people().length?this.text(`REQUIRED`):``);text(n){return this.formatter.format(n,{optionNumber:0})}pick(n){this.ids().has(n.id)||this.people.update(e=>[...e,n])}drop(n){this.people.update(e=>e.filter((t,o)=>o!==n)),Cv(()=>{let e=this.form().nativeElement.querySelectorAll(`.drop`);(e[Math.min(n,e.length-1)]??this.form().nativeElement.querySelector(`.add`))?.focus()},{injector:this.injector})}async save(){if(this.submitted.set(!0),this.sending()||!this.people().length)return;this.sending.set(!0);let n=await this.question.send([...this.ids()]);this.sending.set(!1),n&&this.ref.close()}static ɵfac=function(e){return new(e||a)};static ɵcmp=EI({type:a,selectors:[[`un-employees-window`]],viewQuery:function(e,t){e&1&&hh(t.form,wt,5),e&2&&PD()},decls:10,vars:10,consts:[[`form`,``],[3,`heading`,`close`],[`novalidate`,``,3,`submit`],[3,`picked`,`department`,`taken`,`disabled`,`error`],[`role`,`list`],[1,`un-mat-window-actions`],[`matButton`,`filled`,`type`,`submit`,1,`un-mat-m`,`un-mat-square`,`add`,3,`disabled`],[`matButton`,`outlined`,`type`,`button`,`mat-dialog-close`,``,1,`un-mat-m`,`un-mat-square`],[`role`,`listitem`,3,`disabled`],[`role`,`listitem`,3,`removed`,`disabled`],[1,`name`],[`matChipRemove`,``,`type`,`button`,1,`drop`,3,`tabIndex`],[`unIcon`,`close`]],template:function(e,t){if(e&1){let o=ND();bi(0,`un-mat-window`,1)(1,`form`,2,0),ch(`submit`,function(p){return Tu(o),p.preventDefault(),_u(t.save())}),bi(3,`un-head-field`,3),ch(`picked`,function(p){return t.pick(p)}),Zc(),gD(4,Dt,3,1,`mat-chip-set`,4),bi(5,`div`,5)(6,`button`,6),iw(7),Zc(),bi(8,`button`,7),iw(9),Zc()()()()}e&2&&(th(`heading`,t.text(`ORG_STRUCTURE.ADD_EMPLOYEE`))(`close`,t.text(`ORG_STRUCTURE.PORT.CLOSE`)),Wv(3),th(`department`,t.question.department)(`taken`,t.ids())(`disabled`,t.sending())(`error`,t.error()),Wv(),yD(t.people().length?4:-1),Wv(2),th(`disabled`,t.sending()),Wv(),Th(t.text(`ORG_STRUCTURE.BUTTON.ADD`)),Wv(2),Th(t.text(`ORG_STRUCTURE.BUTTON.CANCEL`)))},dependencies:[pe,et,gt$1,W$1,vt$1,Ai,Vt$1,s,N],styles:[`un-mat-window[_ngcontent-%COMP%]{--%NS%gap: 16px}form[_ngcontent-%COMP%]{display:grid;min-width:0;grid-template-columns:minmax(0,1fr);gap:16px}mat-chip[_ngcontent-%COMP%]{min-width:0;max-width:100%}.un-mat-window-actions[_ngcontent-%COMP%]{margin-top:24px}`]})};var Y=class a extends W{access=T(L);writes=T($);state=T(I);formatter=T(p);busy=zo(!1);edit(n){if(!this.canWrite())return;let e=this.admission(),t=this.show(Xe,wn({department:n,system:this.state.system})),o=t.componentInstance;t.afterClosed().subscribe(i=>{e===this.admission()&&(o.sent?this.state.reload():i&&this.state.department.set(i))})}add({id:n}){if(!this.canWrite()||this.busy())return;let e=this.admission(),t=!1,o=!1,i=()=>{o&&t&&e===this.admission()&&this.state.refresh()},p=async(C,R)=>{let F=await this.writes.addEmployees(n,C,R);return t=!F.ok&&(t||!Mt$1(F.error)),i(),F};this.show(le,st({department:n,send:C=>this.change([n],null,R=>p(C,R))})).afterClosed().subscribe(()=>{o=!0,i()})}upload({id:n}){if(!this.canWrite()||this.busy())return;let e=this.admission(),t=!1;this.show(se,ot({send:async o=>{let i=null;return await this.change([n],null,async p=>{let C=await this.writes.addByEmail(n,o,p),R=t&&C.ok&&C.value.refused.length;return(R||!C.ok&&!Mt$1(C.error))&&e===this.admission()&&this.state.refresh(),R?{ok:!1,error:s$2(r({},q(`http`)),{message:this.text(`ORG_STRUCTURE.USERS_NOT_ADDED`,{failedCount:R,total:o.length}).replace(/<\/?b>/g,``)})}:C},p=>(i=p,p.added>0)),i}})).beforeClosed().subscribe(()=>{t=!0})}async remove({id:n},e){if(this.busy())return!1;let t={title:this.text(`ORG_STRUCTURE.DELETE_EMPLOYEES`,{count:e.length}),apply:this.text(`ORG_STRUCTURE.BUTTON.REMOVE`),cancel:this.text(`ORG_STRUCTURE.BUTTON.CANCEL`),close:this.text(`ORG_STRUCTURE.PORT.CLOSE`)};return this.change([n],t,async o=>{let i=await this.writes.removeEmployees(n,e,o);return i.ok||i.error.status!==403?i:{ok:!1,error:s$2(r({},i.error),{message:this.text(`ORG_STRUCTURE.TOASTR.ERROR.NOT_PERMISSION.USER_DELETED`)})}})}change(n,e,t,o=()=>!0){let i=async p=>{this.busy.set(!0);try{return await t(p)}finally{this.busy.set(!1)}};return this.run(n,e,i,p=>(this.state.refresh(),o(p)?this.text(`ORG_STRUCTURE.TOASTR.SUCCESS.UPDATED_EMPLOYEES`):null))}text(n,e={}){return this.formatter.format(n,e).replaceAll(`&nbsp;`,`\xA0`)}admission(){return this.state.admission()}canWrite(){return this.access.canWrite()}failureText(){return this.text(`ORG_STRUCTURE.TOASTR.ERROR.UPDATED_EMPLOYEES`)}static ɵfac=(()=>{let n;return function(t){return(n||(n=dy(a)))(t||a)}})();static ɵprov=le$1({token:a,factory:a.ɵfac})};var It=[`title`];var At=a=>({name:a});var Ut=a=>({count:a});var kt=()=>({quantity:``});function Bt(a,n){if(a&1&&(bi(0,`div`)(1,`un-status-badge`,5),iw(2),Zc()()),a&2){let e=SD();Wv(2),Th(e.text(`DEPARTMENT_INFORMATION.SYNC`,vw(1,At,n)))}}function Lt(a,n){if(a&1){let e=ND();bi(0,`button`,7),ch(`click`,function(){Tu(e);let o=SD(),i=SD();return _u(i.actions.edit(o))}),iw(1),Zc()}if(a&2){let e=SD(2);th(`disabled`,e.state.system()===`ad`),Wv(),Th(e.text(`ORG_STRUCTURE.BUTTON.EDIT`))}}function Ft(a,n){if(a&1&&gD(0,Lt,2,2,`button`,6),a&2){let e=SD();yD(e.writable()?0:-1)}}function Gt(a,n){if(a&1&&(bi(0,`div`),iw(1),bi(2,`span`,22),iw(3),Zc()()),a&2){let e=n;Wv(),Th(e.fullName),Wv(2),Th(e.position||e.email)}}function Vt(a,n){if(a&1&&(bi(0,`span`,12),iw(1),Zc()),a&2){let e=SD(2);Wv(),Th(e.text(`ORG_STRUCTURE.EMPTY_USER`))}}function Xt(a,n){if(a&1&&(bi(0,`span`,17),iw(1),Zc()),a&2){let e=SD(2);Wv(),Th(e.text(`DEPARTMENT_INFORMATION.PERSONS`,vw(1,Ut,n)))}}function Wt(a,n){if(a&1){let e=ND();bi(0,`div`,18)(1,`button`,23),ch(`click`,function(){Tu(e);let o=SD(),i=SD();return _u(i.actions.upload(o))}),iw(2),Zc(),bi(3,`button`,24),ch(`click`,function(){Tu(e);let o=SD(),i=SD();return _u(i.actions.add(o))}),iw(4),Zc()()}if(a&2){let e=SD(),t=SD();Wv(),th(`disabled`,e.synced||t.actions.busy())(`disabledInteractive`,t.actions.busy()),Wv(),Th(t.text(`ORG_STRUCTURE.BUTTON.UPLOAD_CSV`)),Wv(),th(`disabled`,e.synced||t.actions.busy())(`disabledInteractive`,t.actions.busy()),Wv(),Th(t.text(`ORG_STRUCTURE.BUTTON.ADD`))}}function zt(a,n){if(a&1){let e=ND();bi(0,`un-people-table`,25),ch(`selectedChange`,function(o){Tu(e);let i=SD(2);return _u(i.state.chosen.set(o))})(`nearEnd`,function(){Tu(e);let o=SD(2);return _u(o.state.more())}),Zc()}if(a&2){let e=SD(),t=SD();th(`rows`,t.rows())(`captions`,t.captions())(`baseUrl`,t.apiBaseUrl)(`selectable`,t.writable())(`selected`,e.synced?null:t.state.chosen())}}function Yt(a,n){if(a&1){let e=ND();bi(0,`un-selection-bar`,26),ch(`closed`,function(){Tu(e);let o=SD(2);return _u(o.clear())}),bi(1,`button`,27),ch(`click`,function(){Tu(e);let o=SD(),i=SD();return _u(i.remove(o))}),iw(2),Zc()()}if(a&2){let e=SD(2);th(`label`,e.text(`DEPARTMENT_INFORMATION.SELECTED_EMPLOYEES`,yw(5,kt)).trim())(`count`,e.chosen().length)(`close`,e.text(`ORG_STRUCTURE.PORT.CLEAR`)),Wv(),th(`disabled`,e.actions.busy()),Wv(),Th(e.text(`DEPARTMENT_INFORMATION.REMOVE_DEPARTMENT`))}}function jt(a,n){if(a&1){let e=ND();bi(0,`div`,3)(1,`p`,28),iw(2),Zc(),bi(3,`button`,29),ch(`click`,function(){Tu(e);let o=SD(2);return _u(o.state.more(!0))}),iw(4),Zc()()}if(a&2){let e=SD(2);vh(`more`,e.rows().length),Wv(2),Th(e.text(`ORG_STRUCTURE.PORT.EMPLOYEES_ERROR`)),Wv(2),Th(e.text(`ORG_STRUCTURE.PORT.RETRY`))}}function qt(a,n){if(a&1&&(bi(0,`div`,3)(1,`span`,30),nh(2,`mat-icon`,31),Zc(),bi(3,`p`,32),iw(4),Zc()()),a&2){let e=SD(2);Wv(4),Th(e.text(`DEPARTMENT_INFORMATION.EMPTY`))}}function Qt(a,n){if(a&1&&(bi(0,`dl`)(1,`div`,8)(2,`dt`),iw(3),Zc(),bi(4,`dd`),iw(5),Zc()(),bi(6,`div`,9)(7,`dt`),iw(8),Zc(),bi(9,`dd`),iw(10),Zc()(),bi(11,`div`,10)(12,`dt`),iw(13),Zc(),bi(14,`dd`),nh(15,`un-avatar`,11),gD(16,Gt,4,2,`div`)(17,Vt,2,1,`span`,12),Zc()(),bi(18,`div`,13)(19,`dt`),iw(20),Zc(),bi(21,`dd`),nh(22,`un-markdown`,14),Zc()()(),bi(23,`div`,15)(24,`h2`,16,0),iw(26),Zc(),gD(27,Xt,2,3,`span`,17),gD(28,Wt,5,6,`div`,18),Zc(),gD(29,zt,1,5,`un-people-table`,19),gD(30,Yt,3,6,`un-selection-bar`,20),gD(31,jt,5,4,`div`,21)(32,qt,5,1,`div`,3)),a&2){let e,t,o=n,i=SD();Wv(3),el(``,i.text(`DEPARTMENT_INFORMATION.DEPARTMENT_NAME`),`:`),Wv(2),Th(o.name),Wv(3),el(``,i.text(`ORG_STRUCTURE.FORM.PARENT.LABEL`),`:`),Wv(2),Th(o.parent?.name??i.text(`DEPARTMENT_INFORMATION.NO_PARENT`)),Wv(3),el(``,i.text(`ORG_STRUCTURE.FORM.MANAGER.LABEL`),`:`),Wv(2),th(`name`,i.head())(`image`,i.head()?.avatar)(`baseUrl`,i.apiBaseUrl),Wv(),yD((e=i.head())?16:17,e),Wv(4),el(``,i.text(`DEPARTMENT_INFORMATION.DESCRIPTION`),`:`),Wv(2),th(`markup`,o.description),Wv(4),Th(i.text(`DEPARTMENT_INFORMATION.EMPLOYEES`)),Wv(),yD((t=i.state.employees().total)?27:-1,t),Wv(),yD(i.writable()?28:-1),Wv(),yD(i.rows().length?29:-1),Wv(),yD(i.writable()&&i.chosen().length?30:-1),Wv(),yD(i.state.employees().failed?31:i.rows().length?-1:32)}}function $t(a,n){if(a&1){let e=ND();bi(0,`button`,29),ch(`click`,function(){Tu(e);let o=SD(2);return _u(o.state.reload())}),iw(1),Zc()}if(a&2){let e=SD(2);Wv(),Th(e.text(`ORG_STRUCTURE.PORT.RETRY`))}}function Ht(a,n){if(a&1&&(bi(0,`div`,3)(1,`p`,28),iw(2),Zc(),gD(3,$t,2,1,`button`,33),Zc()),a&2){let e=n,t=SD();Wv(2),Th(t.text(e.status===404?`ORG_STRUCTURE.TOASTR.ERROR.NOT_FOUND`:`ORG_STRUCTURE.PORT.LOAD_ERROR`)),Wv(),yD(e.status!==404?3:-1)}}function Kt(a,n){if(a&1&&(bi(0,`div`,4),nh(1,`i`)(2,`i`),Zc()),a&2){let e=SD();eh(`aria-label`,e.text(`DEPARTMENT_INFORMATION.TITLE`))}}var Zt={ad:`Active Directory`,openLdap:`Open Ldap`,azure:`Azure AD`,google:`Google`,google_workspace:`Google Workspace`};var lt=class a{api=T(L);formatter=T(p);language=T(se$1);time=T(va);actions=T(Y);state=T(I);apiBaseUrl=T(X).apiBaseUrl;department=this.state.department;head=Aw(()=>ne(this.department()?.headUser));failure=Aw(()=>this.state.page().phase===`error`?this.state.page().error:null);system=Aw(()=>{let n=this.state.system();return n&&this.department()?.synced?Zt[n]:null});writable=Aw(()=>this.api.canWrite());pattern=zo(`DD MMM YYYY`);rows=Aw(()=>this.state.employees().items.map(n=>this.row(n)));chosen=Aw(()=>this.rows().map(({id:n})=>n).filter(n=>this.state.chosen().has(n)));title=kF(`title`);captions=Aw(()=>({table:this.text(`DEPARTMENT_INFORMATION.EMPLOYEES`),person:this.text(`DEPARTMENT_INFORMATION.TABLE_TITLE.NAME_EMAIL`),department:this.text(`DEPARTMENT_INFORMATION.TABLE_TITLE.DEPARTMENT_POSITION`),role:this.text(`DEPARTMENT_INFORMATION.TABLE_TITLE.ROLE_GROUPS`),visited:this.text(`DEPARTMENT_INFORMATION.TABLE_TITLE.LAST_VISIT`),select:this.text(`ORG_STRUCTURE.PORT.SELECT`),selectAll:this.text(`ORG_STRUCTURE.PORT.SELECT_ALL`)}));constructor(){T(d$1).load().then(n=>{n.ok&&n.value.dateFormat===`american`&&this.pattern.set(`MMM DD YYYY`)})}clear(){this.state.chosen.set(/* @__PURE__ */ new Set),this.title()?.nativeElement.focus()}async remove(n){await this.actions.remove(n,this.chosen())&&this.title()?.nativeElement.focus()}text(n,e={}){return this.formatter.format(n,r({optionNumber:0},e)).replace(/<\/?b>/g,``)}row({id:n,fullName:e,avatar:t,email:o,department:i,orgDepartment:p,position:C,role:R,countGroups:F,lastActivityDate:me}){return{id:n,name:e,image:t,email:o,position:C,department:p?.name??i,visited:!me||Number.isNaN(Date.parse(me))?``:this.time.instantFormat(me,Intl.DateTimeFormat().resolvedOptions().timeZone,this.pattern(),this.language.current()),role:R&&`ORG_STRUCTURE.USER_ROLE.${R}`in O.ru?this.text(`ORG_STRUCTURE.USER_ROLE.${R}`):``,groups:`${this.text(`DEPARTMENT_INFORMATION.GROUPS`)}: ${F}`}}static ɵfac=function(e){return new(e||a)};static ɵcmp=EI({type:a,selectors:[[`un-department-page`]],viewQuery:function(e,t){e&1&&hh(t.title,It,5),e&2&&PD()},features:[mw([Y,I,p,L,$,{provide:g,useValue:O}])],decls:11,vars:5,consts:[[`title`,``],[`routerLink`,`/administration/access/org-structure`,1,`back`],[`unIcon`,`arrow_back`],[1,`empty`],[`role`,`status`,1,`loading`],[`tone`,`success`,1,`system`],[`matButton`,`outlined`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`disabled`],[`matButton`,`outlined`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`click`,`disabled`],[1,`wide`],[1,`parent`],[1,`head`],[3,`name`,`image`,`baseUrl`],[1,`none`],[1,`wide`,`description`],[3,`markup`],[1,`employees`],[`tabindex`,`-1`],[1,`count`],[1,`buttons`],[3,`rows`,`captions`,`baseUrl`,`selectable`,`selected`],[3,`label`,`count`,`close`],[1,`empty`,3,`more`],[1,`line`],[`matButton`,`outlined`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`click`,`disabled`,`disabledInteractive`],[`matButton`,`filled`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`click`,`disabled`,`disabledInteractive`],[3,`selectedChange`,`nearEnd`,`rows`,`captions`,`baseUrl`,`selectable`,`selected`],[3,`closed`,`label`,`count`,`close`],[`matButton`,`text`,`type`,`button`,`disabledInteractive`,``,1,`un-mat-square`,`remove`,3,`click`,`disabled`],[`role`,`alert`],[`matButton`,`text`,`type`,`button`,1,`repeat`,3,`click`],[1,`picture`],[`unIcon`,`groups`],[`role`,`status`],[`matButton`,`text`,`type`,`button`,1,`repeat`]],template:function(e,t){if(e&1&&(bi(0,`a`,1),nh(1,`mat-icon`,2),iw(2),Zc(),gD(3,Bt,3,3,`div`),bi(4,`header`)(5,`h1`),iw(6),Zc(),gD(7,Ft,1,1),Zc(),gD(8,Qt,33,17)(9,Ht,4,2,`div`,3)(10,Kt,3,1,`div`,4)),e&2){let o,i,p;Wv(2),Th(t.text(`ORG_STRUCTURE.BACK_TO_LIST`)),Wv(),yD((o=t.system())?3:-1,o),Wv(3),Th(t.text(`DEPARTMENT_INFORMATION.TITLE`)),Wv(),yD((i=t.department())?7:-1,i),Wv(),yD((p=t.department())?8:(p=t.failure())?9:10,p)}},dependencies:[A,Kt$1,et,s,G,Bn,C,d],styles:[`[_nghost-%COMP%]{display:block;padding:20px 0 32px;background:var(--%NS%mat-sys-surface-container-lowest);color:var(--%NS%mat-sys-on-surface);font:var(--%NS%mat-sys-body-medium);letter-spacing:var(--%NS%mat-sys-body-medium-tracking)}.back[_ngcontent-%COMP%]{display:inline-flex;min-height:24px;align-items:center;gap:8px;margin-bottom:12px;border-radius:var(--%NS%mat-sys-corner-extra-small);color:inherit;font:var(--%NS%mat-sys-title-medium);line-height:22px;letter-spacing:var(--%NS%mat-sys-title-medium-tracking);text-decoration:none}.back[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--%NS%mat-sys-primary)}.system[_ngcontent-%COMP%]{max-width:100%;height:auto;min-height:24px;margin-bottom:8px;padding:4px 12px;font:var(--%NS%mat-sys-label-medium);letter-spacing:var(--%NS%mat-sys-label-medium-tracking);white-space:normal}header[_ngcontent-%COMP%], .employees[_ngcontent-%COMP%]{display:flex;min-height:96px;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;padding:16px 0 24px}h1[_ngcontent-%COMP%], h2[_ngcontent-%COMP%]{margin:0;font:var(--%NS%un-mat-heading-small);letter-spacing:0}dl[_ngcontent-%COMP%]{display:grid;margin:0;padding:0 24px;grid-template-columns:1fr 1fr;border-radius:var(--%NS%mat-sys-corner-medium);background:var(--%NS%mat-sys-surface-container-low)}dl[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{display:flex;min-width:0;align-items:center;gap:16px;padding:16px 0;border-bottom:1px solid var(--%NS%mat-sys-outline-variant)}.wide[_ngcontent-%COMP%]{grid-column:1 / -1}dl[_ngcontent-%COMP%] > .head[_ngcontent-%COMP%]{padding-left:12px}dl[_ngcontent-%COMP%] > .description[_ngcontent-%COMP%]{align-items:flex-start;border:0}dt[_ngcontent-%COMP%]{flex:0 0 184px}dt[_ngcontent-%COMP%], .none[_ngcontent-%COMP%], .line[_ngcontent-%COMP%], .count[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant)}dd[_ngcontent-%COMP%]{flex:1;min-width:0;margin:0;overflow-wrap:anywhere}.head[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px}.line[_ngcontent-%COMP%]{display:block;font:var(--%NS%mat-sys-body-small);line-height:18px;letter-spacing:var(--%NS%mat-sys-body-small-tracking)}.employees[_ngcontent-%COMP%]{min-height:120px;justify-content:flex-start;padding-top:40px}.count[_ngcontent-%COMP%]{margin-left:-8px;padding-top:6px}.buttons[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:8px 16px;margin-left:auto}[_nghost-%COMP%]:has(un-selection-bar){padding-bottom:104px}un-selection-bar[_ngcontent-%COMP%]{box-shadow:var(--%NS%mat-sys-level2)}.remove[_ngcontent-%COMP%]{--%NS%mat-button-text-label-text-color: var(--%NS%mat-sys-error);--%NS%mat-button-text-state-layer-color: var(--%NS%mat-sys-error);--%NS%mat-button-text-ripple-color: color-mix(in srgb, var(--%NS%mat-sys-error) 12%, transparent)}.empty[_ngcontent-%COMP%]{display:flex;box-sizing:border-box;min-height:360px;flex-direction:column;align-items:center;justify-content:center;gap:8px}.more[_ngcontent-%COMP%]{min-height:0;padding:16px 0}.empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;font:var(--%NS%mat-sys-title-medium);letter-spacing:var(--%NS%mat-sys-title-medium-tracking);text-align:center}.picture[_ngcontent-%COMP%]{display:flex;width:80px;height:80px;align-items:center;justify-content:center;margin-bottom:8px;border-radius:var(--%NS%mat-sys-corner-full);background:var(--%NS%mat-sys-surface-container-low);color:var(--%NS%mat-sys-primary)}.picture[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:32px;height:32px}.loading[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{display:block;height:178px;margin-bottom:40px;border-radius:var(--%NS%mat-sys-corner-medium);background:var(--%NS%mat-sys-surface-container-low)}@media(max-width:899px){un-selection-bar[_ngcontent-%COMP%]{display:none}[_nghost-%COMP%]{padding-top:16px}dl[_ngcontent-%COMP%]{padding:0 16px;grid-template-columns:1fr}dl[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{flex-direction:column;align-items:stretch;gap:4px}dt[_ngcontent-%COMP%]{flex:none}dl[_ngcontent-%COMP%] > .head[_ngcontent-%COMP%]{padding-left:0}.buttons[_ngcontent-%COMP%]{margin-left:0}}`]})};export{lt as DepartmentPageComponent};