import{t as c}from"./chunk-DU8K8hp_.js";import{t as G}from"./chunk-BG3o2HZf.js";import{a as ie,n as Mt$1,o as ne,r as Xe,s as wn,t as $}from"./chunk-B67XG1tU.js";import{t as pe$1}from"./chunk-6dO9fx2M.js";import"./chunk-BEKFr5JY.js";import{t as O}from"./chunk-Dy31Beuw.js";import"./chunk-Bkvr-4xW.js";import{n as L,t as d}from"./chunk-BcPV_Wk1.js";import{t as C}from"./chunk-CupyY9ls.js";import{t as B}from"./chunk-4Qazyu2X.js";import"./chunk-qyUfp_Xf.js";import"./chunk-CzYGmwaX.js";import"./chunk-DOg7ykvV.js";import"./chunk-nM1seWn6.js";import"./chunk-Cg_k4CFp.js";import"./chunk-afUWHHqL.js";import{a as gt,i as W,n as Ei,r as Ri,s as vt$1,t as Ai}from"./chunk-BZ2t-zQA.js";import{t as N}from"./chunk-CB3VF7ul.js";import{i as Vt$1,l as c$1,s as _t$1}from"./chunk-C-tuBNJL.js";import"./chunk-C97g3T8w.js";import"./chunk-ConZAqNi.js";import"./chunk-1YaLLq2v.js";import"./chunk-ADxah_QT.js";import"./chunk-zjmgeRgE.js";import{t as Kt$1}from"./chunk-CfG40jXg.js";import"./chunk-34fpRJNC.js";import"./chunk-CstVvMYY.js";import"./chunk-DzcbZEFx.js";import{t as A}from"./chunk-K-1eGmDA.js";import{t as c$2}from"./chunk-BHg8kznt.js";import{n as et}from"./chunk-DRsjw4IE.js";import"./chunk-kRwLsoJh.js";import{r as s}from"./chunk-2ojlgmb5.js";import"./chunk-CooaOUMg.js";import{C as va}from"./chunk-honSw1uV.js";import"./chunk-OBKvYQHn.js";import"./chunk-Ck3SpSmH.js";import"./chunk-BvQxNcJC.js";import"./chunk-BbW4W-58.js";import"./chunk-Bfai_xl4.js";import{M as u,b as f,h as d$1,k as F,x as g}from"./main-RJTKV4SC.js";import{n as Bn,t as B$1}from"./chunk-BYckz-hr.js";import{I as x,P as u$1,g as Q$1,w as b,y as S}from"./chunk-BTSZqYxC.js";import{s as je}from"./chunk-Bw2wishO.js";import"./chunk-yqpDRrpv.js";import{$t as aC,An as gj,Ar as ro,At as Uu,Bn as ie$1,Cn as em,Ct as Tb,Dn as fI,E as Eb,Et as UC,Gr as vb,Ir as tu,It as WC,M as Gl,Mr as se,Nn as gt$1,Nt as Ve,O as Ew,On as fj,Ot as Un,R as Ig,Rt as Wg,St as T,Un as it,Vt as Xg,W as Ji,Wt as Yg,Xr as wg,Y as Kl,_r as oo,_t as Rs,a as A$1,bn as eC,br as pe$2,bt as SI,c as BC,d as Bm,di as zl,dt as Qe,hr as oE,ii as xd,kn as gb,ni as xC,nn as aj,o as Ad,on as bg,pt as Ql,rn as am,si as yb,sr as mb,st as Pc,t as $C,un as cC,v as Dg,w as EC,yr as pb}from"./chunk-97akzMjy.js";import{n as s$1,t as r}from"./chunk-DxqKAYlM.js";var X=class r{http=T(je);url=`${T(x).apiBaseUrl}/api/org-structure/download-add-users-template`;access=T(L);async load(n){if(n.aborted||!this.access.canWrite())return{ok:!1,error:u$1(`scope`)};try{let e=await Bm(this.http.get(this.url,{responseType:`text`}).pipe(Uu(Rs(n,`abort`))));return b(e)?S(e):{ok:!1,error:u$1(`invalid-response`)}}catch(e){return{ok:!1,error:e instanceof u?e.failure:u$1(`aborted`)}}}static ɵfac=function(e){return new(e||r)};static ɵprov=ro({token:r,factory:r.ɵfac,autoProvided:!1})};var bt=new A$1(`MAT_PROGRESS_BAR_DEFAULT_OPTIONS`);var pt=(()=>{class r{_elementRef=T(oo);_ngZone=T(Ve);_changeDetectorRef=T(fj);_renderer=T(Pc);_cleanupTransitionEnd;constructor(){let e=s(),t=T(bt,{optional:!0});this._isNoopAnimation=e===`di-disabled`,e===`reduced-motion`&&this._elementRef.nativeElement.classList.add(`mat-progress-bar-reduced-motion`),t&&(t.color&&(this.color=this._defaultColor=t.color),this.mode=t.mode||this.mode)}_isNoopAnimation;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor=`primary`;get value(){return this._value}set value(e){this._value=ct(e||0),this._changeDetectorRef.markForCheck()}_value=0;get bufferValue(){return this._bufferValue||0}set bufferValue(e){this._bufferValue=ct(e||0),this._changeDetectorRef.markForCheck()}_bufferValue=0;animationEnd=new it;get mode(){return this._mode}set mode(e){this._mode=e,this._changeDetectorRef.markForCheck()}_mode=`determinate`;ngAfterViewInit(){this._ngZone.runOutsideAngular(()=>{this._cleanupTransitionEnd=this._renderer.listen(this._elementRef.nativeElement,`transitionend`,this._transitionendHandler)})}ngOnDestroy(){this._cleanupTransitionEnd?.()}_getPrimaryBarTransform(){return`scaleX(${this._isIndeterminate()?1:this.value/100})`}_getBufferBarFlexBasis(){return`${this.mode===`buffer`?this.bufferValue:100}%`}_isIndeterminate(){return this.mode===`indeterminate`||this.mode===`query`}_transitionendHandler=e=>{this.animationEnd.observers.length===0||!e.target||!e.target.classList.contains(`mdc-linear-progress__primary-bar`)||(this.mode===`determinate`||this.mode===`buffer`)&&this._ngZone.run(()=>this.animationEnd.next({value:this.value}))};static ɵfac=function(t){return new(t||r)};static ɵcmp=(function(){function e(t,i){t&1&&bg(0,`div`,2)}return Ew({type:r,selectors:[[`mat-progress-bar`]],hostAttrs:[`role`,`progressbar`,`aria-valuemin`,`0`,`aria-valuemax`,`100`,`tabindex`,`-1`,1,`mat-mdc-progress-bar`,`mdc-linear-progress`],hostVars:10,hostBindings:function(i,o){i&2&&(Ig(`aria-valuenow`,o._isIndeterminate()?null:o.value)(`mode`,o.mode),EC(`mat-`+o.color),em(`_mat-animation-noopable`,o._isNoopAnimation)(`mdc-linear-progress--animation-ready`,!o._isNoopAnimation)(`mdc-linear-progress--indeterminate`,o._isIndeterminate()))},inputs:{color:`color`,value:[2,`value`,`value`,gj],bufferValue:[2,`bufferValue`,`bufferValue`,gj],mode:`mode`},outputs:{animationEnd:`animationEnd`},exportAs:[`matProgressBar`],decls:7,vars:5,consts:[[`aria-hidden`,`true`,1,`mdc-linear-progress__buffer`],[1,`mdc-linear-progress__buffer-bar`],[1,`mdc-linear-progress__buffer-dots`],[`aria-hidden`,`true`,1,`mdc-linear-progress__bar`,`mdc-linear-progress__primary-bar`],[1,`mdc-linear-progress__bar-inner`],[`aria-hidden`,`true`,1,`mdc-linear-progress__bar`,`mdc-linear-progress__secondary-bar`]],template:function(i,o){i&1&&(zl(0,`div`,0),bg(1,`div`,1),pb(2,e,1,0,`div`,2),Ql(),zl(3,`div`,3),bg(4,`span`,4),Ql(),zl(5,`div`,5),bg(6,`span`,4),Ql()),i&2&&(SI(),Xg(`flex-basis`,o._getBufferBarFlexBasis()),SI(),gb(o.mode===`buffer`?2:-1),SI(),Xg(`transform`,o._getPrimaryBarTransform()))},styles:[`.mat-mdc-progress-bar {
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
`],encapsulation:2})})()}return r})();function ct(r,n=0,e=100){return Math.max(n,Math.min(e,r))}var vt=[`email`,`Email`,`EMAIL`];function ut(r,n){let[e,...t]=c(r,n)?.filter(u=>u.length>1||u[0])??[];if(!e||t.some(u=>u.length!==e.length))return null;let i=vt.map(u=>e.lastIndexOf(u)).filter(u=>u>=0),o=new Set(t.map(u=>i.map(C=>u[C].trim()).find(Boolean)??``).filter(Boolean));return o.size?[...o]:null}var Ct=[`upload`];var ht=[`end`];var Et=(r,n)=>({failedCount:r,total:n});var Tt=r=>({successCount:r});var Ot=(r,n)=>n.value;function Rt(r,n){if(r&1&&(Ji(0,`tr`)(1,`td`),xC(2),Gl(),Ji(3,`td`),xC(4),Gl()()),r&2){let e=n.$implicit,t=eC(3);SI(2),am(e.line||``),SI(2),am(t.refusal(e))}}function St(r,n){if(r&1&&(Ji(0,`p`,10),wg(1,`mat-icon`,11),xC(2),Gl(),Ji(3,`table`)(4,`thead`)(5,`tr`)(6,`th`,12),xC(7),Gl(),Ji(8,`th`,12),xC(9),Gl()()(),Ji(10,`tbody`),vb(11,Rt,5,2,`tr`,null,mb),Gl()()),r&2){let e=eC(),t=eC();SI(2),am(t.text(`ORG_STRUCTURE.USERS_NOT_ADDED`,WC(3,Et,n,e.total))),SI(5),am(t.text(`ORG_STRUCTURE.LINE`)),SI(2),am(t.text(`ORG_STRUCTURE.ERROR`)),SI(2),Eb(e.refused)}}function Mt(r,n){if(r&1&&(Ji(0,`p`,7),wg(1,`mat-icon`,13),xC(2),Gl()),r&2){let e=eC(),t=eC();SI(2),am(t.text(`ORG_STRUCTURE.USERS_ADDED`,UC(1,Tt,e.added)))}}function wt(r,n){if(r&1&&(Ji(0,`div`,6),pb(1,St,13,6)(2,Mt,3,3,`p`,7),Gl(),Ji(3,`div`,8)(4,`button`,9,0),xC(6),Gl()()),r&2){let e,t=eC();SI(),gb((e=n.refused.length)?1:2,e),SI(5),am(t.text(`ORG_STRUCTURE.BUTTON.CLOSE`))}}function Nt(r,n){if(r&1){let e=Tb();Ji(0,`mat-chip-option`,34,3),Wg(`selectionChange`,function(i){let o=xd(e).$implicit,u=cC(1),C=eC(2);return Ad(i.isUserInput&&(i.selected?C.delimiter.set(o.value):u.select()))}),xC(2),Gl()}if(r&2){let e=n.$implicit,t=eC(2);Dg(`selected`,t.delimiter()===e.value),SI(2),am(t.text(e.label))}}function Pt(r,n){r&1&&(Ji(0,`span`,25),xC(1),Gl()),r&2&&(SI(),am(n.name))}function Dt(r,n){if(r&1&&wg(0,`mat-progress-bar`,26),r&2){let e=eC(2);Ig(`aria-label`,e.text(`ORG_STRUCTURE.ADD_EMPLOYEES.TITLE`))}}function At(r,n){if(r&1&&(Ji(0,`li`),xC(1),Gl()),r&2){let e=n.$implicit,t=eC(3);SI(),am(t.text(e))}}function It(r,n){if(r&1&&(Ji(0,`div`,28),wg(1,`mat-icon`,11),Ji(2,`div`),xC(3),Ji(4,`p`),xC(5),Gl(),Ji(6,`ol`),vb(7,At,2,1,`li`,null,yb),Gl()()()),r&2){let e=eC(2);SI(3),am(e.text(`ORG_STRUCTURE.TOASTR.ERROR.INCORRECT_FORMAT`)),SI(2),am(e.text(`ORG_STRUCTURE.REASONS.TITLE`)),SI(2),Eb(e.reasons)}}function Ut(r,n){if(r&1&&(Ji(0,`span`,29),xC(1),Gl()),r&2){let e=eC(2);SI(),am(e.text(`REQUIRED`))}}function kt(r,n){if(r&1&&(Ji(0,`span`,30),xC(1),Gl()),r&2){let e=eC(2);SI(),am(e.text(`ORG_STRUCTURE.ADD_EMPLOYEES.ONLY_UTF_8`))}}function Lt(r,n){if(r&1){let e=Tb();Ji(0,`form`,14),Wg(`submit`,function(i){xd(e);let o=eC();return i.preventDefault(),Ad(o.save())}),Ji(1,`div`,6)(2,`div`,15)(3,`p`),xC(4),Gl(),Ji(5,`ol`)(6,`li`)(7,`button`,16),Wg(`click`,function(){xd(e);let i=eC();return Ad(i.saveTemplate())}),xC(8),Gl()(),Ji(9,`li`),xC(10),Gl()()(),Ji(11,`div`,17)(12,`span`,18),xC(13),Gl(),Ji(14,`mat-chip-listbox`,19),vb(15,Nt,3,2,`mat-chip-option`,20,Ot),Gl()(),Ji(17,`div`)(18,`input`,21,1),Wg(`change`,function(){xd(e);let i=cC(19),o=eC();return Ad(o.choose(i))}),Gl(),Ji(20,`button`,22,2),Wg(`click`,function(){xd(e);let i=cC(19);return Ad(i.click())}),wg(22,`mat-icon`,23),Ji(23,`span`,24),xC(24),Gl(),pb(25,Pt,2,1,`span`,25),Gl(),pb(26,Dt,1,1,`mat-progress-bar`,26),Gl(),Ji(27,`div`,27),pb(28,It,9,2,`div`,28)(29,Ut,2,1,`span`,29)(30,kt,2,1,`span`,30),Gl()(),Ji(31,`div`,31)(32,`button`,32),xC(33),Gl(),Ji(34,`button`,33),xC(35),Gl()()()}if(r&2){let e,t=eC();SI(4),am(t.text(`ORG_STRUCTURE.ADD_EMPLOYEES.FOR_IMPORT`)),SI(3),Ig(`aria-disabled`,t.loading()||null),SI(),am(t.text(`ORG_STRUCTURE.ADD_EMPLOYEES.DOWNLOAD`)),SI(2),am(t.text(`ORG_STRUCTURE.ADD_EMPLOYEES.FILL_IT_OUT`)),SI(3),am(t.text(`ORG_STRUCTURE.ADD_EMPLOYEES.SPECIFY`)),SI(),Dg(`disabled`,t.sending()),SI(),Eb(t.delimiters),SI(5),Dg(`disabled`,t.sending()),SI(4),am(t.text(`ORG_STRUCTURE.BUTTON.UPLOAD_FILE`)),SI(),gb((e=t.file())?25:-1,e),SI(),gb(t.sending()?26:-1),SI(2),gb(t.wrong()?28:t.missing()?29:30),SI(4),Dg(`disabled`,t.sending()||t.reading()),SI(),am(t.text(`ORG_STRUCTURE.BUTTON.ADD`)),SI(2),am(t.text(`ORG_STRUCTURE.BUTTON.CANCEL`))}}var _t=r=>({data:r,width:`704px`,maxWidth:`calc(100vw - 32px)`,maxHeight:`calc(100dvh - 32px)`,panelClass:`un-mat-window-panel`,autoFocus:`dialog`});var ce=class r$1{formatter=T(f);injector=T(ie$1);life=T(pe$2);ref=T(c$1);question=T(_t$1);upload=aj(`upload`);end=aj(`end`,{read:et});delimiters=[{value:`;`,label:`ORG_STRUCTURE.BUTTON.SEMICOLON`},{value:`,`,label:`ORG_STRUCTURE.BUTTON.COMMA`}];reasons=[`ORG_STRUCTURE.REASONS.FORMAT`,`ORG_STRUCTURE.REASONS.SEPARATOR`,`ORG_STRUCTURE.REASONS.MAIL`];delimiter=Qe(`;`);file=Qe(null);emails=gt$1(()=>{let n=this.file()?.text;return n?ut(n,this.delimiter()):null});wrong=gt$1(()=>!!this.file()&&!this.emails());missing=Qe(!1);sending=Qe(!1);loading=Qe(!1);reading=Qe(!1);result=Qe(null);latest=null;text(n,e={}){return this.formatter.format(n,r({optionNumber:0},e)).replace(/<\/?b>/g,``).replaceAll(`&nbsp;`,`\xA0`)}refusal({email:n,messages:e}){return[n,e[0]].filter(Boolean).join(` — `)}async choose(n){let e=n.files?.[0];if(n.value=``,!e)return;this.latest=e,this.reading.set(!0);let i=e.type===`text/csv`||e.name.toLowerCase().endsWith(`.csv`)?await e.text().catch(()=>null):null;this.latest===e&&(this.reading.set(!1),this.missing.set(!1),this.file.set({name:e.name,text:i}))}async saveTemplate(){if(!this.loading()){this.loading.set(!0);try{await this.question.template()}finally{this.loading.set(!1)}}}async save(){let n=this.emails();if(this.sending()||this.reading())return;if(!n){this.missing.set(!this.file()),this.upload()?.nativeElement.focus();return}this.sending.set(!0);let e=await this.question.send(n);if(!this.life.destroyed){if(this.sending.set(!1),!e){this.ref.close();return}this.result.set(s$1(r({},e),{total:n.length})),fI(()=>this.end()?.focus(),{injector:this.injector})}}static ɵfac=function(e){return new(e||r$1)};static ɵcmp=Ew({type:r$1,selectors:[[`un-csv-window`]],viewQuery:function(e,t){e&1&&Yg(t.upload,Ct,5)(t.end,ht,5,et),e&2&&aC(2)},decls:3,vars:3,consts:[[`end`,``],[`picker`,``],[`upload`,``],[`chip`,``],[3,`heading`,`close`],[`novalidate`,``],[1,`parts`],[`role`,`status`,1,`notice`],[1,`un-mat-window-actions`,`single`],[`matButton`,`filled`,`type`,`button`,`mat-dialog-close`,``,1,`un-mat-m`,`un-mat-square`],[`role`,`alert`,1,`notice`,`wrong`],[`unIcon`,`cancel`],[`scope`,`col`],[`unIcon`,`check_filled`],[`novalidate`,``,3,`submit`],[1,`steps`],[`type`,`button`,1,`template`,3,`click`],[1,`delimiter`],[`id`,`department-csv-delimiter`],[`aria-labelledby`,`department-csv-delimiter`,3,`disabled`],[3,`selected`],[`type`,`file`,`accept`,`.csv`,`hidden`,``,3,`change`],[`type`,`button`,`aria-describedby`,`department-csv-note`,1,`upload`,3,`click`,`disabled`],[`unIcon`,`upload`],[1,`choose`],[1,`name`],[`mode`,`indeterminate`],[`id`,`department-csv-note`,`aria-live`,`polite`],[1,`notice`,`wrong`],[1,`missing`],[1,`note`],[1,`un-mat-window-actions`],[`matButton`,`filled`,`type`,`submit`,1,`un-mat-m`,`un-mat-square`,`add`,3,`disabled`],[`matButton`,`outlined`,`type`,`button`,`mat-dialog-close`,``,1,`un-mat-m`,`un-mat-square`],[3,`selectionChange`,`selected`]],template:function(e,t){if(e&1&&(Ji(0,`un-mat-window`,4),pb(1,wt,7,2)(2,Lt,36,14,`form`,5),Gl()),e&2){let i;Dg(`heading`,t.text(`ORG_STRUCTURE.ADD_EMPLOYEES.TITLE`))(`close`,t.text(`ORG_STRUCTURE.PORT.CLOSE`)),SI(),gb((i=t.result())?1:2,i)}},dependencies:[et,gt,Ri,Ei,Vt$1,pt,c$2,N],styles:[`un-mat-window[_ngcontent-%COMP%]{--%NS%gap: 16px}form[_ngcontent-%COMP%], .parts[_ngcontent-%COMP%]{display:grid;min-width:0;grid-template-columns:minmax(0,1fr)}.parts[_ngcontent-%COMP%]{gap:24px;color:var(--%NS%mat-sys-on-surface);font:var(--%NS%mat-sys-body-medium);letter-spacing:0;overflow-wrap:anywhere}.un-mat-window-actions[_ngcontent-%COMP%]{margin-top:40px}.un-mat-window-actions.single[_ngcontent-%COMP%]{grid-template-columns:1fr;margin-top:24px}p[_ngcontent-%COMP%], ol[_ngcontent-%COMP%]{margin:0}ol[_ngcontent-%COMP%]{padding:0;list-style-position:inside}.steps[_ngcontent-%COMP%], .steps[_ngcontent-%COMP%]   ol[_ngcontent-%COMP%]{display:grid;gap:8px}.steps[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], th[_ngcontent-%COMP%]{font-weight:600}.template[_ngcontent-%COMP%], .choose[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-primary)}.template[_ngcontent-%COMP%]{max-width:calc(100% - 18px);padding:0;border:0;border-radius:var(--%NS%mat-sys-corner-extra-small);background:none;font:inherit;letter-spacing:inherit;text-align:start;vertical-align:top;cursor:pointer}.template[_ngcontent-%COMP%]:hover{text-decoration:underline}.template[aria-disabled][_ngcontent-%COMP%]{cursor:default;text-decoration:none}.template[_ngcontent-%COMP%]:focus-visible{outline:2px solid currentColor;outline-offset:2px}.delimiter[_ngcontent-%COMP%]{display:grid;margin-bottom:-8px}mat-chip-option[_ngcontent-%COMP%]{--%NS%mat-chip-container-height: 40px}.upload[_ngcontent-%COMP%]{display:flex;width:100%;height:200px;box-sizing:border-box;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;border:1px dashed var(--%NS%mat-sys-outline);border-radius:var(--%NS%mat-sys-corner-medium);background:var(--%NS%mat-sys-surface);color:var(--%NS%mat-sys-on-surface);font:inherit;cursor:pointer}.upload[_ngcontent-%COMP%]:disabled{cursor:default}.upload[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:32px;height:32px;color:var(--%NS%mat-sys-primary)}.choose[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-label-large);letter-spacing:var(--%NS%mat-sys-label-large-tracking)}.name[_ngcontent-%COMP%]{display:-webkit-box;font:var(--%NS%mat-sys-body-small);line-height:18px;max-width:100%;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:3;line-clamp:3}.note[_ngcontent-%COMP%], .missing[_ngcontent-%COMP%]{display:block;color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);line-height:18px}.missing[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}.notice[_ngcontent-%COMP%]{--%NS%tone: var(--%NS%mat-sys-success-container);display:flex;gap:8px;padding:16px 12px 16px 20px;border-radius:var(--%NS%mat-sys-corner-small);background:linear-gradient(to right,var(--%NS%tone) 4px,var(--%NS%back, var(--%NS%mat-sys-surface-container-low)) 4px);letter-spacing:var(--%NS%mat-sys-body-medium-tracking)}.notice.wrong[_ngcontent-%COMP%]{--%NS%tone: var(--%NS%mat-sys-error);--%NS%back: var(--%NS%mat-sys-error-container)}.notice[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:24px;height:24px;flex:none;margin:-2px 0;color:var(--%NS%tone)}.notice[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:8px 0 4px}table[_ngcontent-%COMP%]{border-collapse:collapse}th[_ngcontent-%COMP%], td[_ngcontent-%COMP%]{padding:16px 0;border-bottom:1px solid var(--%NS%mat-sys-outline-variant);text-align:left;vertical-align:top}[_ngcontent-%COMP%]:is(th,td):first-child{width:108px;box-sizing:border-box;padding-right:12px}@media(max-width:767px){.un-mat-window-actions[_ngcontent-%COMP%], .un-mat-window-actions.single[_ngcontent-%COMP%]{margin-top:24px}[_ngcontent-%COMP%]:is(th,td):first-child{width:56px}}`]})};var I=class r$2 extends ie{route=F(T(B$1).paramMap);asked=null;syncing=new AbortController;page=this.answer;department=tu(()=>this.page().value?.department??null);system=Qe(null);employees=tu({source:()=>this.page().value,computation:n=>{let e={items:[],page:0,pages:n?1:0,total:0,failed:!1};return n?n.employees?ve(e,n.employees):s$1(r({},e),{failed:!0}):e}});chosen=tu({source:()=>this.page().value,computation:()=>/* @__PURE__ */ new Set});async more(n=!1){let e=this.employees();if(this.asked===e||e.page>=e.pages||e.failed&&!n)return;this.asked=e;let t=await this.api.employees(this.address(),e.page+1,``,this.life.signal);this.employees()===e&&this.employees.set(t.ok?ve(e,t.value):s$1(r({},e),{failed:!0}))}async refresh(){let n=r({},this.employees()),e={items:[],page:0,pages:1,total:0,failed:!1};this.chosen.set(/* @__PURE__ */ new Set),this.employees.set(n),this.asked=n;let t=await this.api.employees(this.address(),1,``,this.life.signal);this.employees()===n&&this.employees.set(t.ok?ve(e,t.value):s$1(r({},e),{failed:!0}))}address(){return this.route()?.get(`departmentId`)??``}async load(n){this.system.set(null),this.syncing.abort(),this.syncing=new AbortController;let e=this.address(),t=this.syncing.signal,[i,o]=await Promise.all([this.api.department(e,n),this.api.employees(e,1,``,n)]);return i.ok&&i.value.synced&&!n.aborted&&this.api.syncSystem(AbortSignal.any([this.life.signal,t])).then(u=>{t.aborted||this.system.set(u.ok?u.value:null)}),i.ok?S({department:i.value,employees:o.ok?o.value:null}):i}static ɵfac=(()=>{let n;return function(t){return(n||(n=oE(r$2)))(t||r$2)}})();static ɵprov=se({token:r$2,factory:r$2.ɵfac})};function ve(r,{items:n,totalPages:e,totalRecords:t}){let i=new Set(r.items.map(({id:o})=>o));return{items:[...r.items,...n.filter(({id:o})=>!i.has(o)&&i.add(o))],page:r.page+1,pages:e,total:t,failed:!1}}var Bt=[`form`];var Ft=(r,n)=>n.id;function Gt(r,n){if(r&1){let e=Tb();Ji(0,`mat-chip`,9),Wg(`removed`,function(){let i=xd(e).$index,o=eC(2);return Ad(o.drop(i))}),Ji(1,`span`,10),xC(2),Gl(),Ji(3,`button`,11),wg(4,`mat-icon`,12),Gl()()}if(r&2){let e=n.$implicit,t=eC(2);Dg(`disabled`,t.sending()),SI(2),am(e.fullName),SI(),Dg(`tabIndex`,0),Ig(`aria-label`,t.text(`ORG_STRUCTURE.PORT.CLEAR`)+`: `+e.fullName)}}function Vt(r,n){if(r&1&&(Ji(0,`mat-chip-set`,4),vb(1,Gt,5,4,`mat-chip`,8,Ft),Gl()),r&2){let e=eC();Ig(`aria-label`,e.text(`DEPARTMENT_INFORMATION.EMPLOYEES`)),SI(),Eb(e.people())}}var ft=r=>({data:r,width:`704px`,maxWidth:`calc(100vw - 32px)`,maxHeight:`calc(100dvh - 32px)`,panelClass:`un-mat-window-panel`,autoFocus:`dialog`});var pe=class r{formatter=T(f);injector=T(ie$1);ref=T(c$1);form=aj.required(`form`);question=T(_t$1);people=Qe([]);ids=gt$1(()=>new Set(this.people().map(({id:n})=>n)));sending=Qe(!1);submitted=Qe(!1);error=gt$1(()=>this.submitted()&&!this.people().length?this.text(`REQUIRED`):``);text(n){return this.formatter.format(n,{optionNumber:0})}pick(n){this.ids().has(n.id)||this.people.update(e=>[...e,n])}drop(n){this.people.update(e=>e.filter((t,i)=>i!==n)),fI(()=>{let e=this.form().nativeElement.querySelectorAll(`.drop`);(e[Math.min(n,e.length-1)]??this.form().nativeElement.querySelector(`.add`))?.focus()},{injector:this.injector})}async save(){if(this.submitted.set(!0),this.sending()||!this.people().length)return;this.sending.set(!0);let n=await this.question.send([...this.ids()]);this.sending.set(!1),n&&this.ref.close()}static ɵfac=function(e){return new(e||r)};static ɵcmp=Ew({type:r,selectors:[[`un-employees-window`]],viewQuery:function(e,t){e&1&&Yg(t.form,Bt,5),e&2&&aC()},decls:10,vars:10,consts:[[`form`,``],[3,`heading`,`close`],[`novalidate`,``,3,`submit`],[3,`picked`,`department`,`taken`,`disabled`,`error`],[`role`,`list`],[1,`un-mat-window-actions`],[`matButton`,`filled`,`type`,`submit`,1,`un-mat-m`,`un-mat-square`,`add`,3,`disabled`],[`matButton`,`outlined`,`type`,`button`,`mat-dialog-close`,``,1,`un-mat-m`,`un-mat-square`],[`role`,`listitem`,3,`disabled`],[`role`,`listitem`,3,`removed`,`disabled`],[1,`name`],[`matChipRemove`,``,`type`,`button`,1,`drop`,3,`tabIndex`],[`unIcon`,`close`]],template:function(e,t){if(e&1){let i=Tb();Ji(0,`un-mat-window`,1)(1,`form`,2,0),Wg(`submit`,function(u){return xd(i),u.preventDefault(),Ad(t.save())}),Ji(3,`un-head-field`,3),Wg(`picked`,function(u){return t.pick(u)}),Gl(),pb(4,Vt,3,1,`mat-chip-set`,4),Ji(5,`div`,5)(6,`button`,6),xC(7),Gl(),Ji(8,`button`,7),xC(9),Gl()()()()}e&2&&(Dg(`heading`,t.text(`ORG_STRUCTURE.ADD_EMPLOYEE`))(`close`,t.text(`ORG_STRUCTURE.PORT.CLOSE`)),SI(3),Dg(`department`,t.question.department)(`taken`,t.ids())(`disabled`,t.sending())(`error`,t.error()),SI(),gb(t.people().length?4:-1),SI(2),Dg(`disabled`,t.sending()),SI(),am(t.text(`ORG_STRUCTURE.BUTTON.ADD`)),SI(2),am(t.text(`ORG_STRUCTURE.BUTTON.CANCEL`)))},dependencies:[pe$1,et,gt,W,vt$1,Ai,Vt$1,c$2,N],styles:[`un-mat-window[_ngcontent-%COMP%]{--%NS%gap: 16px}form[_ngcontent-%COMP%]{display:grid;min-width:0;grid-template-columns:minmax(0,1fr);gap:16px}mat-chip[_ngcontent-%COMP%]{min-width:0;max-width:100%}.un-mat-window-actions[_ngcontent-%COMP%]{margin-top:24px}`]})};var Q=class r$3 extends B{access=T(L);writes=T($);templates=T(X);document=T(Un);state=T(I);formatter=T(f);busy=Qe(!1);edit(n){if(!this.canWrite())return;let e=this.admission(),t=this.show(Xe,wn({department:n,system:this.state.system})),i=t.componentInstance;t.afterClosed().subscribe(o=>{e===this.admission()&&(i.sent?this.state.reload():o&&this.state.department.set(o))})}add({id:n}){if(!this.canWrite()||this.busy())return;let e=this.admission(),t=!1,i=!1,o=()=>{i&&t&&e===this.admission()&&this.state.refresh()},u=async(C,R)=>{let z=await this.writes.addEmployees(n,C,R);return t=!z.ok&&(t||!Mt$1(z.error)),o(),z};this.show(pe,ft({department:n,send:C=>this.change([n],null,R=>u(C,R))})).afterClosed().subscribe(()=>{i=!0,o()})}upload({id:n}){if(!this.canWrite()||this.busy())return;let e=this.admission(),t=new AbortController;this.show(ce,_t({template:()=>this.saveTemplate(t.signal),send:async i=>{let o=null;return await this.change([n],null,async u=>{let C=await this.writes.addByEmail(n,i,u),R=t.signal.aborted&&C.ok&&C.value.refused.length;return(R||!C.ok&&!Mt$1(C.error))&&e===this.admission()&&this.state.refresh(),R?{ok:!1,error:s$1(r({},u$1(`http`)),{message:this.text(`ORG_STRUCTURE.USERS_NOT_ADDED`,{failedCount:R,total:i.length}).replace(/<\/?b>/g,``)})}:C},u=>(o=u,u.added>0)),o}})).beforeClosed().subscribe(()=>t.abort())}saveTemplate(n){return this.run([`template`],null,async()=>{let e=await this.templates.load(n);return n.aborted?S(null):e.ok?e:{ok:!1,error:s$1(r({},e.error),{message:this.text(`ORG_STRUCTURE.TOASTR.ERROR.DOWNLOAD`)})}},e=>{if(e===null)return null;let t=URL.createObjectURL(new Blob([e],{type:`text/csv;charset=utf-8`})),i=this.document.createElement(`a`);return i.href=t,i.download=`${this.text(`ORG_STRUCTURE.ADD_EMPLOYEES.TEMPLATE`)}.csv`,i.click(),URL.revokeObjectURL(t),null})}async remove({id:n},e){if(this.busy())return!1;let t={title:this.text(`ORG_STRUCTURE.DELETE_EMPLOYEES`,{count:e.length}),apply:this.text(`ORG_STRUCTURE.BUTTON.REMOVE`),cancel:this.text(`ORG_STRUCTURE.BUTTON.CANCEL`),close:this.text(`ORG_STRUCTURE.PORT.CLOSE`)};return this.change([n],t,async i=>{let o=await this.writes.removeEmployees(n,e,i);return o.ok||o.error.status!==403?o:{ok:!1,error:s$1(r({},o.error),{message:this.text(`ORG_STRUCTURE.TOASTR.ERROR.NOT_PERMISSION.USER_DELETED`)})}})}change(n,e,t,i=()=>!0){let o=async u=>{this.busy.set(!0);try{return await t(u)}finally{this.busy.set(!1)}};return this.run(n,e,o,u=>(this.state.refresh(),i(u)?this.text(`ORG_STRUCTURE.TOASTR.SUCCESS.UPDATED_EMPLOYEES`):null))}text(n,e={}){return this.formatter.format(n,e).replaceAll(`&nbsp;`,`\xA0`)}admission(){return this.state.admission()}canWrite(){return this.access.canWrite()}failureText(){return this.text(`ORG_STRUCTURE.TOASTR.ERROR.UPDATED_EMPLOYEES`)}static ɵfac=(()=>{let n;return function(t){return(n||(n=oE(r$3)))(t||r$3)}})();static ɵprov=se({token:r$3,factory:r$3.ɵfac})};var Xt=[`title`];var Wt=r=>({name:r});var zt=r=>({count:r});var jt=()=>({quantity:``});function Yt(r,n){if(r&1&&(Ji(0,`div`)(1,`un-status-badge`,5),xC(2),Gl()()),r&2){let e=eC();SI(2),am(e.text(`DEPARTMENT_INFORMATION.SYNC`,UC(1,Wt,n)))}}function qt(r,n){if(r&1){let e=Tb();Ji(0,`button`,7),Wg(`click`,function(){xd(e);let i=eC(),o=eC();return Ad(o.actions.edit(i))}),xC(1),Gl()}if(r&2){let e=eC(2);Dg(`disabled`,e.state.system()===`ad`),SI(),am(e.text(`ORG_STRUCTURE.BUTTON.EDIT`))}}function Qt(r,n){if(r&1&&pb(0,qt,2,2,`button`,6),r&2){let e=eC();gb(e.writable()?0:-1)}}function $t(r,n){if(r&1&&(Ji(0,`div`),xC(1),Ji(2,`span`,22),xC(3),Gl()()),r&2){let e=n;SI(),am(e.fullName),SI(2),am(e.position||e.email)}}function Ht(r,n){if(r&1&&(Ji(0,`span`,12),xC(1),Gl()),r&2){let e=eC(2);SI(),am(e.text(`ORG_STRUCTURE.EMPTY_USER`))}}function Kt(r,n){if(r&1&&(Ji(0,`span`,17),xC(1),Gl()),r&2){let e=eC(2);SI(),am(e.text(`DEPARTMENT_INFORMATION.PERSONS`,UC(1,zt,n)))}}function Zt(r,n){if(r&1){let e=Tb();Ji(0,`div`,18)(1,`button`,23),Wg(`click`,function(){xd(e);let i=eC(),o=eC();return Ad(o.actions.upload(i))}),xC(2),Gl(),Ji(3,`button`,24),Wg(`click`,function(){xd(e);let i=eC(),o=eC();return Ad(o.actions.add(i))}),xC(4),Gl()()}if(r&2){let e=eC(),t=eC();SI(),Dg(`disabled`,e.synced||t.actions.busy())(`disabledInteractive`,t.actions.busy()),SI(),am(t.text(`ORG_STRUCTURE.BUTTON.UPLOAD_CSV`)),SI(),Dg(`disabled`,e.synced||t.actions.busy())(`disabledInteractive`,t.actions.busy()),SI(),am(t.text(`ORG_STRUCTURE.BUTTON.ADD`))}}function Jt(r,n){if(r&1){let e=Tb();Ji(0,`un-people-table`,25),Wg(`selectedChange`,function(i){xd(e);let o=eC(2);return Ad(o.state.chosen.set(i))})(`nearEnd`,function(){xd(e);let i=eC(2);return Ad(i.state.more())}),Gl()}if(r&2){let e=eC(),t=eC();Dg(`rows`,t.rows())(`captions`,t.captions())(`baseUrl`,t.apiBaseUrl)(`selectable`,t.writable())(`selected`,e.synced?null:t.state.chosen())}}function en(r,n){if(r&1){let e=Tb();Ji(0,`un-selection-bar`,26),Wg(`closed`,function(){xd(e);let i=eC(2);return Ad(i.clear())}),Ji(1,`button`,27),Wg(`click`,function(){xd(e);let i=eC(),o=eC();return Ad(o.remove(i))}),xC(2),Gl()()}if(r&2){let e=eC(2);Dg(`label`,e.text(`DEPARTMENT_INFORMATION.SELECTED_EMPLOYEES`,$C(5,jt)).trim())(`count`,e.chosen().length)(`close`,e.text(`ORG_STRUCTURE.PORT.CLEAR`)),SI(),Dg(`disabled`,e.actions.busy()),SI(),am(e.text(`DEPARTMENT_INFORMATION.REMOVE_DEPARTMENT`))}}function tn(r,n){if(r&1){let e=Tb();Ji(0,`div`,3)(1,`p`,28),xC(2),Gl(),Ji(3,`button`,29),Wg(`click`,function(){xd(e);let i=eC(2);return Ad(i.state.more(!0))}),xC(4),Gl()()}if(r&2){let e=eC(2);em(`more`,e.rows().length),SI(2),am(e.text(`ORG_STRUCTURE.PORT.EMPLOYEES_ERROR`)),SI(2),am(e.text(`ORG_STRUCTURE.PORT.RETRY`))}}function nn(r,n){if(r&1&&(Ji(0,`div`,3)(1,`span`,30),wg(2,`mat-icon`,31),Gl(),Ji(3,`p`,32),xC(4),Gl()()),r&2){let e=eC(2);SI(4),am(e.text(`DEPARTMENT_INFORMATION.EMPTY`))}}function rn(r,n){if(r&1&&(Ji(0,`dl`)(1,`div`,8)(2,`dt`),xC(3),Gl(),Ji(4,`dd`),xC(5),Gl()(),Ji(6,`div`,9)(7,`dt`),xC(8),Gl(),Ji(9,`dd`),xC(10),Gl()(),Ji(11,`div`,10)(12,`dt`),xC(13),Gl(),Ji(14,`dd`),wg(15,`un-avatar`,11),pb(16,$t,4,2,`div`)(17,Ht,2,1,`span`,12),Gl()(),Ji(18,`div`,13)(19,`dt`),xC(20),Gl(),Ji(21,`dd`),wg(22,`un-markdown`,14),Gl()()(),Ji(23,`div`,15)(24,`h2`,16,0),xC(26),Gl(),pb(27,Kt,2,3,`span`,17),pb(28,Zt,5,6,`div`,18),Gl(),pb(29,Jt,1,5,`un-people-table`,19),pb(30,en,3,6,`un-selection-bar`,20),pb(31,tn,5,4,`div`,21)(32,nn,5,1,`div`,3)),r&2){let e,t,i=n,o=eC();SI(3),Kl(``,o.text(`DEPARTMENT_INFORMATION.DEPARTMENT_NAME`),`:`),SI(2),am(i.name),SI(3),Kl(``,o.text(`ORG_STRUCTURE.FORM.PARENT.LABEL`),`:`),SI(2),am(i.parent?.name??o.text(`DEPARTMENT_INFORMATION.NO_PARENT`)),SI(3),Kl(``,o.text(`ORG_STRUCTURE.FORM.MANAGER.LABEL`),`:`),SI(2),Dg(`name`,o.head())(`image`,o.head()?.avatar)(`baseUrl`,o.apiBaseUrl),SI(),gb((e=o.head())?16:17,e),SI(4),Kl(``,o.text(`DEPARTMENT_INFORMATION.DESCRIPTION`),`:`),SI(2),Dg(`markup`,i.description),SI(4),am(o.text(`DEPARTMENT_INFORMATION.EMPLOYEES`)),SI(),gb((t=o.state.employees().total)?27:-1,t),SI(),gb(o.writable()?28:-1),SI(),gb(o.rows().length?29:-1),SI(),gb(o.writable()&&o.chosen().length?30:-1),SI(),gb(o.state.employees().failed?31:o.rows().length?-1:32)}}function an(r,n){if(r&1){let e=Tb();Ji(0,`button`,29),Wg(`click`,function(){xd(e);let i=eC(2);return Ad(i.state.reload())}),xC(1),Gl()}if(r&2){let e=eC(2);SI(),am(e.text(`ORG_STRUCTURE.PORT.RETRY`))}}function on(r,n){if(r&1&&(Ji(0,`div`,3)(1,`p`,28),xC(2),Gl(),pb(3,an,2,1,`button`,33),Gl()),r&2){let e=n,t=eC();SI(2),am(t.text(e.status===404?`ORG_STRUCTURE.TOASTR.ERROR.NOT_FOUND`:`ORG_STRUCTURE.PORT.LOAD_ERROR`)),SI(),gb(e.status!==404?3:-1)}}function sn(r,n){if(r&1&&(Ji(0,`div`,4),wg(1,`i`)(2,`i`),Gl()),r&2){let e=eC();Ig(`aria-label`,e.text(`DEPARTMENT_INFORMATION.TITLE`))}}var ln={ad:`Active Directory`,openLdap:`Open Ldap`,azure:`Azure AD`,google:`Google`,google_workspace:`Google Workspace`};var yt=class r$4{api=T(L);formatter=T(f);language=T(Q$1);time=T(va);actions=T(Q);state=T(I);apiBaseUrl=T(x).apiBaseUrl;department=this.state.department;head=gt$1(()=>ne(this.department()?.headUser));failure=gt$1(()=>this.state.page().phase===`error`?this.state.page().error:null);system=gt$1(()=>{let n=this.state.system();return n&&this.department()?.synced?ln[n]:null});writable=gt$1(()=>this.api.canWrite());pattern=Qe(`DD MMM YYYY`);rows=gt$1(()=>this.state.employees().items.map(n=>this.row(n)));chosen=gt$1(()=>this.rows().map(({id:n})=>n).filter(n=>this.state.chosen().has(n)));title=aj(`title`);captions=gt$1(()=>({table:this.text(`DEPARTMENT_INFORMATION.EMPLOYEES`),person:this.text(`DEPARTMENT_INFORMATION.TABLE_TITLE.NAME_EMAIL`),department:this.text(`DEPARTMENT_INFORMATION.TABLE_TITLE.DEPARTMENT_POSITION`),role:this.text(`DEPARTMENT_INFORMATION.TABLE_TITLE.ROLE_GROUPS`),visited:this.text(`DEPARTMENT_INFORMATION.TABLE_TITLE.LAST_VISIT`),select:this.text(`ORG_STRUCTURE.PORT.SELECT`),selectAll:this.text(`ORG_STRUCTURE.PORT.SELECT_ALL`)}));constructor(){T(d$1).load().then(n=>{n.ok&&n.value.dateFormat===`american`&&this.pattern.set(`MMM DD YYYY`)})}clear(){this.state.chosen.set(/* @__PURE__ */ new Set),this.title()?.nativeElement.focus()}async remove(n){await this.actions.remove(n,this.chosen())&&this.title()?.nativeElement.focus()}text(n,e={}){return this.formatter.format(n,r({optionNumber:0},e)).replace(/<\/?b>/g,``)}row({id:n,fullName:e,avatar:t,email:i,department:o,orgDepartment:u,position:C,role:R,countGroups:z,lastActivityDate:ue}){return{id:n,name:e,image:t,email:i,position:C,department:u?.name??o,visited:!ue||Number.isNaN(Date.parse(ue))?``:this.time.instantFormat(ue,Intl.DateTimeFormat().resolvedOptions().timeZone,this.pattern(),this.language.current()),role:R&&`ORG_STRUCTURE.USER_ROLE.${R}`in O.ru?this.text(`ORG_STRUCTURE.USER_ROLE.${R}`):``,groups:`${this.text(`DEPARTMENT_INFORMATION.GROUPS`)}: ${z}`}}static ɵfac=function(e){return new(e||r$4)};static ɵcmp=Ew({type:r$4,selectors:[[`un-department-page`]],viewQuery:function(e,t){e&1&&Yg(t.title,Xt,5),e&2&&aC()},features:[BC([X,Q,I,f,L,$,{provide:g,useValue:O}])],decls:11,vars:5,consts:[[`title`,``],[`routerLink`,`/administration/access/org-structure`,1,`back`],[`unIcon`,`arrow_back`],[1,`empty`],[`role`,`status`,1,`loading`],[`tone`,`success`,1,`system`],[`matButton`,`outlined`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`disabled`],[`matButton`,`outlined`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`click`,`disabled`],[1,`wide`],[1,`parent`],[1,`head`],[3,`name`,`image`,`baseUrl`],[1,`none`],[1,`wide`,`description`],[3,`markup`],[1,`employees`],[`tabindex`,`-1`],[1,`count`],[1,`buttons`],[3,`rows`,`captions`,`baseUrl`,`selectable`,`selected`],[3,`label`,`count`,`close`],[1,`empty`,3,`more`],[1,`line`],[`matButton`,`outlined`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`click`,`disabled`,`disabledInteractive`],[`matButton`,`filled`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`click`,`disabled`,`disabledInteractive`],[3,`selectedChange`,`nearEnd`,`rows`,`captions`,`baseUrl`,`selectable`,`selected`],[3,`closed`,`label`,`count`,`close`],[`matButton`,`text`,`type`,`button`,`disabledInteractive`,``,1,`un-mat-square`,`remove`,3,`click`,`disabled`],[`role`,`alert`],[`matButton`,`text`,`type`,`button`,1,`repeat`,3,`click`],[1,`picture`],[`unIcon`,`groups`],[`role`,`status`],[`matButton`,`text`,`type`,`button`,1,`repeat`]],template:function(e,t){if(e&1&&(Ji(0,`a`,1),wg(1,`mat-icon`,2),xC(2),Gl(),pb(3,Yt,3,3,`div`),Ji(4,`header`)(5,`h1`),xC(6),Gl(),pb(7,Qt,1,1),Gl(),pb(8,rn,33,17)(9,on,4,2,`div`,3)(10,sn,3,1,`div`,4)),e&2){let i,o,u;SI(2),am(t.text(`ORG_STRUCTURE.BACK_TO_LIST`)),SI(),gb((i=t.system())?3:-1,i),SI(3),am(t.text(`DEPARTMENT_INFORMATION.TITLE`)),SI(),gb((o=t.department())?7:-1,o),SI(),gb((u=t.department())?8:(u=t.failure())?9:10,u)}},dependencies:[A,Kt$1,et,c$2,G,Bn,C,d],styles:[`[_nghost-%COMP%]{display:block;padding:20px 0 32px;background:var(--%NS%mat-sys-surface-container-lowest);color:var(--%NS%mat-sys-on-surface);font:var(--%NS%mat-sys-body-medium);letter-spacing:var(--%NS%mat-sys-body-medium-tracking)}.back[_ngcontent-%COMP%]{display:inline-flex;min-height:24px;align-items:center;gap:8px;margin-bottom:12px;border-radius:var(--%NS%mat-sys-corner-extra-small);color:inherit;font:var(--%NS%mat-sys-title-medium);line-height:22px;letter-spacing:var(--%NS%mat-sys-title-medium-tracking);text-decoration:none}.back[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--%NS%mat-sys-primary)}.system[_ngcontent-%COMP%]{max-width:100%;height:auto;min-height:24px;margin-bottom:8px;padding:4px 12px;font:var(--%NS%mat-sys-label-medium);letter-spacing:var(--%NS%mat-sys-label-medium-tracking);white-space:normal}header[_ngcontent-%COMP%], .employees[_ngcontent-%COMP%]{display:flex;min-height:96px;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;padding:16px 0 24px}h1[_ngcontent-%COMP%], h2[_ngcontent-%COMP%]{margin:0;font:var(--%NS%un-mat-heading-small);letter-spacing:0}dl[_ngcontent-%COMP%]{display:grid;margin:0;padding:0 24px;grid-template-columns:1fr 1fr;border-radius:var(--%NS%mat-sys-corner-medium);background:var(--%NS%mat-sys-surface-container-low)}dl[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{display:flex;min-width:0;align-items:center;gap:16px;padding:16px 0;border-bottom:1px solid var(--%NS%mat-sys-outline-variant)}.wide[_ngcontent-%COMP%]{grid-column:1 / -1}dl[_ngcontent-%COMP%] > .head[_ngcontent-%COMP%]{padding-left:12px}dl[_ngcontent-%COMP%] > .description[_ngcontent-%COMP%]{align-items:flex-start;border:0}dt[_ngcontent-%COMP%]{flex:0 0 184px}dt[_ngcontent-%COMP%], .none[_ngcontent-%COMP%], .line[_ngcontent-%COMP%], .count[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant)}dd[_ngcontent-%COMP%]{flex:1;min-width:0;margin:0;overflow-wrap:anywhere}.head[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px}.line[_ngcontent-%COMP%]{display:block;font:var(--%NS%mat-sys-body-small);line-height:18px;letter-spacing:var(--%NS%mat-sys-body-small-tracking)}.employees[_ngcontent-%COMP%]{min-height:120px;justify-content:flex-start;padding-top:40px}.count[_ngcontent-%COMP%]{margin-left:-8px;padding-top:6px}.buttons[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:8px 16px;margin-left:auto}[_nghost-%COMP%]:has(un-selection-bar){padding-bottom:104px}un-selection-bar[_ngcontent-%COMP%]{box-shadow:var(--%NS%mat-sys-level2)}.remove[_ngcontent-%COMP%]{--%NS%mat-button-text-label-text-color: var(--%NS%mat-sys-error);--%NS%mat-button-text-state-layer-color: var(--%NS%mat-sys-error);--%NS%mat-button-text-ripple-color: color-mix(in srgb, var(--%NS%mat-sys-error) 12%, transparent)}.empty[_ngcontent-%COMP%]{display:flex;box-sizing:border-box;min-height:360px;flex-direction:column;align-items:center;justify-content:center;gap:8px}.more[_ngcontent-%COMP%]{min-height:0;padding:16px 0}.empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;font:var(--%NS%mat-sys-title-medium);letter-spacing:var(--%NS%mat-sys-title-medium-tracking);text-align:center}.picture[_ngcontent-%COMP%]{display:flex;width:80px;height:80px;align-items:center;justify-content:center;margin-bottom:8px;border-radius:var(--%NS%mat-sys-corner-full);background:var(--%NS%mat-sys-surface-container-low);color:var(--%NS%mat-sys-primary)}.picture[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:32px;height:32px}.loading[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{display:block;height:178px;margin-bottom:40px;border-radius:var(--%NS%mat-sys-corner-medium);background:var(--%NS%mat-sys-surface-container-low)}@media(max-width:899px){un-selection-bar[_ngcontent-%COMP%]{display:none}[_nghost-%COMP%]{padding-top:16px}dl[_ngcontent-%COMP%]{padding:0 16px;grid-template-columns:1fr}dl[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{flex-direction:column;align-items:stretch;gap:4px}dt[_ngcontent-%COMP%]{flex:none}dl[_ngcontent-%COMP%] > .head[_ngcontent-%COMP%]{padding-left:0}.buttons[_ngcontent-%COMP%]{margin-left:0}}`]})};export{yt as DepartmentPageComponent};