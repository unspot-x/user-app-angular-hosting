import{a as Ve,c as co,f as ma,l as ct$1,m as ut$1,n as En,o as We,p as qi,r as H,t as Be}from"./chunk-7LDjC0x6.js";import{t as C}from"./chunk-Cu75rnNd.js";import{a as k,n as M,o as v,r as Q,t as Et$1}from"./chunk-BYMb9iD6.js";import{a as gt$1,i as W,n as Ei,r as Ri,s as vt$1,t as Ai}from"./chunk-BrPhj9dD.js";import{n as ve$1}from"./chunk-CZgZjtt4.js";import"./chunk-DWTAmVDm.js";import"./chunk-D5fP93Yi.js";import"./chunk-B_S-Ke6T.js";import{t as Kt$1}from"./chunk-BgxklMJH.js";import"./chunk-34fpRJNC.js";import"./chunk-DcyZWb9W.js";import"./chunk-DAKil-UE.js";import{t as A}from"./chunk-CQtlgvO8.js";import{t as s}from"./chunk-DJkTnNnQ.js";import"./chunk-Cu09ZEPD.js";import{x as va}from"./chunk-COVKtIV2.js";import{n as et}from"./chunk-BZ9jAjYR.js";import{o as pe}from"./chunk-DfpWZuDB.js";import"./chunk-TMluHTV9.js";import{A as d,n as p,t as g,u as F}from"./main-2RM6JYFP.js";import"./chunk-CtQ6vl51.js";import{c,o as P}from"./chunk-XJgNfAxC.js";import"./chunk-BWn5OGFq.js";import{n as Bn,t as B$1}from"./chunk-isAthCIi.js";import{_ as se,c as X}from"./chunk-6MX8qBh-.js";import"./chunk-Bj8q0XvK.js";import"./chunk-CFFFUU9g.js";import"./chunk-CgL85Xi-.js";import"./chunk-CuOtqgZr.js";import"./chunk-BeRdOQK6.js";import"./chunk-QnrC01Ok.js";import"./chunk-oe-0J3t8.js";import{$t as Zc,B as LD,Cr as vI,Er as vw,Fn as hD,G as MD,Hr as yw,Jt as Yc,Kn as kF,Kr as zo,Kt as Xp,L as Kc,Ln as hh,Lr as xw,Lt as Uv,Mt as Ua,Nn as ge,O as ID,On as eh,Ot as Tu,Pn as gw,Rr as yD,Rt as VF,Sr as vD,Tr as vh,Wr as zD,Zn as le,_n as bv,a as AF,ar as mw,at as Or,d as Ch,dn as _u,fr as qe,gn as bi,gr as th,h as ED,ht as RF,jt as UF,kn as el,lr as ow,n as A$1,or as nh,pr as rh,qn as ke,rn as _D,rr as mD,st as PD,t as $F,vt as Rw,wt as T,xn as ch,xr as uy,yn as ce$1,zr as yh}from"./chunk-MBifJ-hc.js";import{n as s$1,t as r}from"./chunk-DxqKAYlM.js";var ut=[`end`];var gt=a=>({fullName:a});var _t=(a,n)=>n.id;function yt(a,n){if(a&1){let e=_D();bi(0,`span`,3)(1,`mat-checkbox`,9),ch(`change`,function(r){Tu(e);let s=MD();return _u(s.choose(s.rows(),r.checked))}),Zc()()}if(a&2){let e=MD();Uv(),th(`disabled`,!e.selected())(`checked`,!!e.chosen()&&e.chosen()===e.rows().length)(`indeterminate`,!!e.chosen()&&e.chosen()<e.rows().length),Xp(`aria-label`,e.captions().selectAll)}}function ft(a,n){if(a&1){let e=_D();bi(0,`div`,10)(1,`mat-checkbox`,19),ch(`change`,function(r){Tu(e);let s=MD().$implicit,p=MD();return _u(p.choose([s],r.checked))}),Zc()()}if(a&2){let e=MD().$implicit,t=MD();Uv(),th(`disabled`,!t.selected())(`checked`,!!t.selected()?.has(e.id)),Xp(`aria-label`,t.captions().select+`: `+e.name)}}function bt(a,n){if(a&1&&(bi(0,`div`,8),hD(1,ft,2,3,`div`,10),bi(2,`div`,11),nh(3,`un-avatar`,12),bi(4,`div`)(5,`span`,13),ow(6),Zc(),bi(7,`span`,14),ow(8),Zc()()(),bi(9,`div`,15)(10,`span`,16),ow(11),Zc(),bi(12,`div`)(13,`span`),ow(14),Zc(),bi(15,`span`,14),ow(16),Zc()()(),bi(17,`div`,17)(18,`span`,16),ow(19),Zc(),bi(20,`div`)(21,`span`),ow(22),Zc(),bi(23,`span`,14),ow(24),Zc()()(),bi(25,`div`,18)(26,`span`,16),ow(27),Zc(),bi(28,`div`),ow(29),Zc()()()),a&2){let e=n.$implicit,t=MD();Uv(),mD(t.selectable()?1:-1),Uv(2),th(`name`,yw(14,gt,e.name))(`image`,e.image)(`baseUrl`,t.baseUrl()),Uv(3),Ch(e.name),Uv(2),Ch(e.email),Uv(3),Ch(t.captions().department),Uv(3),Ch(e.department),Uv(2),Ch(e.position),Uv(3),Ch(t.captions().role),Uv(3),Ch(e.role),Uv(2),Ch(e.groups),Uv(3),Ch(t.captions().visited),Uv(2),Ch(e.visited)}}var me=class a{rows=RF.required();captions=RF.required();baseUrl=RF(``);selectable=RF(!1);selected=RF(null);selectedChange=AF();nearEnd=AF();chosen=xw(()=>this.rows().filter(({id:n})=>this.selected()?.has(n)).length);end=kF.required(`end`);constructor(){UF(n=>{if(this.rows(),typeof IntersectionObserver!=`function`)return;let e=new IntersectionObserver(t=>{t.some(r=>r.isIntersecting)&&this.nearEnd.emit()},{rootMargin:`0px 0px 300px`});e.observe(this.end().nativeElement),n(()=>e.disconnect())})}choose(n,e){let t=new Set(this.selected());for(let{id:r}of n)e?t.add(r):t.delete(r);this.selectedChange.emit(t)}static ɵfac=function(e){return new(e||a)};static ɵcmp=vI({type:a,selectors:[[`un-people-table`]],viewQuery:function(e,t){e&1&&hh(t.end,ut,5),e&2&&LD()},inputs:{rows:[1,`rows`],captions:[1,`captions`],baseUrl:[1,`baseUrl`],selectable:[1,`selectable`],selected:[1,`selected`]},outputs:{selectedChange:`selectedChange`,nearEnd:`nearEnd`},decls:15,vars:6,consts:[[`end`,``],[`role`,`table`],[`role`,`row`,1,`head`],[`role`,`columnheader`,1,`select`],[`role`,`columnheader`,1,`person`],[`role`,`columnheader`,1,`department`],[`role`,`columnheader`,1,`role`],[`role`,`columnheader`,1,`visited`],[`role`,`row`,1,`row`],[3,`change`,`disabled`,`checked`,`indeterminate`,`aria-label`],[`role`,`cell`,1,`select`],[`role`,`cell`,1,`person`],[3,`name`,`image`,`baseUrl`],[`role`,`link`,`aria-disabled`,`true`,1,`name`],[1,`line`],[`role`,`cell`,1,`department`],[1,`caption`],[`role`,`cell`,1,`role`],[`role`,`cell`,1,`visited`],[3,`change`,`disabled`,`checked`,`aria-label`]],template:function(e,t){e&1&&(bi(0,`div`,1)(1,`div`,2),hD(2,yt,2,4,`span`,3),bi(3,`span`,4),ow(4),Zc(),bi(5,`span`,5),ow(6),Zc(),bi(7,`span`,6),ow(8),Zc(),bi(9,`span`,7),ow(10),Zc()(),ED(11,bt,30,16,`div`,8,_t),Zc(),nh(13,`div`,null,0)),e&2&&(eh(`aria-label`,t.captions().table),Uv(2),mD(t.selectable()?2:-1),Uv(2),Ch(t.captions().person),Uv(2),Ch(t.captions().department),Uv(2),Ch(t.captions().role),Uv(2),Ch(t.captions().visited),Uv(),ID(t.rows()))},dependencies:[A,ve$1],styles:[`[_nghost-%COMP%]{display:block;color:var(--%NS%mat-sys-on-surface);font:var(--%NS%mat-sys-body-medium);letter-spacing:var(--%NS%mat-sys-body-medium-tracking)}.head[_ngcontent-%COMP%], .row[_ngcontent-%COMP%]{display:flex;box-sizing:border-box;min-height:73px;align-items:center;gap:12px;padding:16px 0;border-bottom:1px solid var(--%NS%mat-sys-outline-variant)}.head[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-small);letter-spacing:var(--%NS%mat-sys-title-small-tracking)}.select[_ngcontent-%COMP%]{flex:0 0 24px}.select[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%]{display:block;margin:-11px}.person[_ngcontent-%COMP%]{display:flex;flex:1;min-width:0;align-items:center;gap:12px}.department[_ngcontent-%COMP%]{flex:0 1 280px}.role[_ngcontent-%COMP%]{flex:0 1 164px}.visited[_ngcontent-%COMP%]{flex:0 1 156px}.row[_ngcontent-%COMP%] > div[_ngcontent-%COMP%], .row[_ngcontent-%COMP%] > div[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{min-width:0;overflow-wrap:anywhere}.name[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-primary)}.row[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{display:block}.row[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] > .line[_ngcontent-%COMP%], .row[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] > .caption[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);line-height:18px;letter-spacing:var(--%NS%mat-sys-body-small-tracking)}.row[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] > .caption[_ngcontent-%COMP%]{display:none}@media(max-width:899px){.head[_ngcontent-%COMP%], .select[_ngcontent-%COMP%]{display:none}.row[_ngcontent-%COMP%]{flex-direction:column;align-items:stretch;margin-bottom:12px;padding:16px;border:0;border-radius:var(--%NS%mat-sys-corner-medium);background:var(--%NS%mat-sys-surface-container-low)}.department[_ngcontent-%COMP%], .role[_ngcontent-%COMP%], .visited[_ngcontent-%COMP%]{display:flex;flex:none}.row[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] > .caption[_ngcontent-%COMP%]{display:block;flex:0 0 140px}}`]})};var xt=new A$1(`MAT_PROGRESS_BAR_DEFAULT_OPTIONS`);var lt=(()=>{class a{_elementRef=T(Or);_ngZone=T(ke);_changeDetectorRef=T(VF);_renderer=T(Ua);_cleanupTransitionEnd;constructor(){let e=pe(),t=T(xt,{optional:!0});this._isNoopAnimation=e===`di-disabled`,e===`reduced-motion`&&this._elementRef.nativeElement.classList.add(`mat-progress-bar-reduced-motion`),t&&(t.color&&(this.color=this._defaultColor=t.color),this.mode=t.mode||this.mode)}_isNoopAnimation;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor=`primary`;get value(){return this._value}set value(e){this._value=st(e||0),this._changeDetectorRef.markForCheck()}_value=0;get bufferValue(){return this._bufferValue||0}set bufferValue(e){this._bufferValue=st(e||0),this._changeDetectorRef.markForCheck()}_bufferValue=0;animationEnd=new qe;get mode(){return this._mode}set mode(e){this._mode=e,this._changeDetectorRef.markForCheck()}_mode=`determinate`;ngAfterViewInit(){this._ngZone.runOutsideAngular(()=>{this._cleanupTransitionEnd=this._renderer.listen(this._elementRef.nativeElement,`transitionend`,this._transitionendHandler)})}ngOnDestroy(){this._cleanupTransitionEnd?.()}_getPrimaryBarTransform(){return`scaleX(${this._isIndeterminate()?1:this.value/100})`}_getBufferBarFlexBasis(){return`${this.mode===`buffer`?this.bufferValue:100}%`}_isIndeterminate(){return this.mode===`indeterminate`||this.mode===`query`}_transitionendHandler=e=>{this.animationEnd.observers.length===0||!e.target||!e.target.classList.contains(`mdc-linear-progress__primary-bar`)||(this.mode===`determinate`||this.mode===`buffer`)&&this._ngZone.run(()=>this.animationEnd.next({value:this.value}))};static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){function e(t,r){t&1&&rh(0,`div`,2)}return vI({type:a,selectors:[[`mat-progress-bar`]],hostAttrs:[`role`,`progressbar`,`aria-valuemin`,`0`,`aria-valuemax`,`100`,`tabindex`,`-1`,1,`mat-mdc-progress-bar`,`mdc-linear-progress`],hostVars:10,hostBindings:function(r,s){r&2&&(eh(`aria-valuenow`,s._isIndeterminate()?null:s.value)(`mode`,s.mode),zD(`mat-`+s.color),vh(`_mat-animation-noopable`,s._isNoopAnimation)(`mdc-linear-progress--animation-ready`,!s._isNoopAnimation)(`mdc-linear-progress--indeterminate`,s._isIndeterminate()))},inputs:{color:`color`,value:[2,`value`,`value`,$F],bufferValue:[2,`bufferValue`,`bufferValue`,$F],mode:`mode`},outputs:{animationEnd:`animationEnd`},exportAs:[`matProgressBar`],decls:7,vars:5,consts:[[`aria-hidden`,`true`,1,`mdc-linear-progress__buffer`],[1,`mdc-linear-progress__buffer-bar`],[1,`mdc-linear-progress__buffer-dots`],[`aria-hidden`,`true`,1,`mdc-linear-progress__bar`,`mdc-linear-progress__primary-bar`],[1,`mdc-linear-progress__bar-inner`],[`aria-hidden`,`true`,1,`mdc-linear-progress__bar`,`mdc-linear-progress__secondary-bar`]],template:function(r,s){r&1&&(Yc(0,`div`,0),rh(1,`div`,1),hD(2,e,1,0,`div`,2),Kc(),Yc(3,`div`,3),rh(4,`span`,4),Kc(),Yc(5,`div`,5),rh(6,`span`,4),Kc()),r&2&&(Uv(),yh(`flex-basis`,s._getBufferBarFlexBasis()),Uv(),mD(s.mode===`buffer`?2:-1),Uv(),yh(`transform`,s._getPrimaryBarTransform()))},styles:[`.mat-mdc-progress-bar {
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
`],encapsulation:2})})()}return a})();function st(a,n=0,e=100){return Math.max(n,Math.min(e,a))}var vt=[`email`,`Email`,`EMAIL`];function Ct(a,n){let e=new RegExp(`(?:"([^"]*(?:""[^"]*)*)"|([^"${n}\\r\\n]*))(${n}|\\r\\n|\\n|\\r|$)`,`y`),t=[],r=[];do{let s=e.exec(a);if(!s)return null;let[,p,v=``,T]=s;r.push(p===void 0?v:p.replaceAll(`""`,`"`)),T!==n&&((r.length>1||r[0])&&t.push(r),r=[])}while(e.lastIndex<a.length||r.length);return t}function mt(a,n){let[e,...t]=Ct(a,n)??[];if(!e||t.some(p=>p.length!==e.length))return null;let r=vt.map(p=>e.lastIndexOf(p)).filter(p=>p>=0),s=new Set(t.map(p=>r.map(v=>p[v].trim()).find(Boolean)??``).filter(Boolean));return s.size?[...s]:null}var Et=[`upload`];var Ot=[`end`];var Tt=(a,n)=>({failedCount:a,total:n});var St=a=>({successCount:a});var Rt=(a,n)=>n.value;function Mt(a,n){if(a&1&&(bi(0,`tr`)(1,`td`),ow(2),Zc(),bi(3,`td`),ow(4),Zc()()),a&2){let e=n.$implicit,t=MD(3);Uv(2),Ch(e.line||``),Uv(2),Ch(t.refusal(e))}}function wt(a,n){if(a&1&&(bi(0,`p`,10),nh(1,`mat-icon`,11),ow(2),Zc(),bi(3,`table`)(4,`thead`)(5,`tr`)(6,`th`,12),ow(7),Zc(),bi(8,`th`,12),ow(9),Zc()()(),bi(10,`tbody`),ED(11,Mt,5,2,`tr`,null,yD),Zc()()),a&2){let e=MD(),t=MD();Uv(2),Ch(t.text(`ORG_STRUCTURE.USERS_NOT_ADDED`,vw(3,Tt,n,e.total))),Uv(5),Ch(t.text(`ORG_STRUCTURE.LINE`)),Uv(2),Ch(t.text(`ORG_STRUCTURE.ERROR`)),Uv(2),ID(e.refused)}}function Pt(a,n){if(a&1&&(bi(0,`p`,7),nh(1,`mat-icon`,13),ow(2),Zc()),a&2){let e=MD(),t=MD();Uv(2),Ch(t.text(`ORG_STRUCTURE.USERS_ADDED`,yw(1,St,e.added)))}}function Nt(a,n){if(a&1&&(bi(0,`div`,6),hD(1,wt,13,6)(2,Pt,3,3,`p`,7),Zc(),bi(3,`div`,8)(4,`button`,9,0),ow(6),Zc()()),a&2){let e,t=MD();Uv(),mD((e=n.refused.length)?1:2,e),Uv(5),Ch(t.text(`ORG_STRUCTURE.BUTTON.CLOSE`))}}function Dt(a,n){if(a&1){let e=_D();bi(0,`mat-chip-option`,34,3),ch(`selectionChange`,function(r){let s=Tu(e).$implicit,p=PD(1),v=MD(2);return _u(r.isUserInput&&(r.selected?v.delimiter.set(s.value):p.select()))}),ow(2),Zc()}if(a&2){let e=n.$implicit,t=MD(2);th(`selected`,t.delimiter()===e.value),Uv(2),Ch(t.text(e.label))}}function It(a,n){a&1&&(bi(0,`span`,25),ow(1),Zc()),a&2&&(Uv(),Ch(n.name))}function At(a,n){if(a&1&&nh(0,`mat-progress-bar`,26),a&2){let e=MD(2);eh(`aria-label`,e.text(`ORG_STRUCTURE.ADD_EMPLOYEES.TITLE`))}}function kt(a,n){if(a&1&&(bi(0,`li`),ow(1),Zc()),a&2){let e=n.$implicit,t=MD(3);Uv(),Ch(t.text(e))}}function Ut(a,n){if(a&1&&(bi(0,`div`,28),nh(1,`mat-icon`,11),bi(2,`div`),ow(3),bi(4,`p`),ow(5),Zc(),bi(6,`ol`),ED(7,kt,2,1,`li`,null,vD),Zc()()()),a&2){let e=MD(2);Uv(3),Ch(e.text(`ORG_STRUCTURE.TOASTR.ERROR.INCORRECT_FORMAT`)),Uv(2),Ch(e.text(`ORG_STRUCTURE.REASONS.TITLE`)),Uv(2),ID(e.reasons)}}function Lt(a,n){if(a&1&&(bi(0,`span`,29),ow(1),Zc()),a&2){let e=MD(2);Uv(),Ch(e.text(`REQUIRED`))}}function Bt(a,n){if(a&1&&(bi(0,`span`,30),ow(1),Zc()),a&2){let e=MD(2);Uv(),Ch(e.text(`ORG_STRUCTURE.ADD_EMPLOYEES.ONLY_UTF_8`))}}function Ft(a,n){if(a&1){let e=_D();bi(0,`form`,14),ch(`submit`,function(r){Tu(e);let s=MD();return r.preventDefault(),_u(s.save())}),bi(1,`div`,6)(2,`div`,15)(3,`p`),ow(4),Zc(),bi(5,`ol`)(6,`li`)(7,`span`,16),ow(8),Zc()(),bi(9,`li`),ow(10),Zc()()(),bi(11,`div`,17)(12,`span`,18),ow(13),Zc(),bi(14,`mat-chip-listbox`,19),ED(15,Dt,3,2,`mat-chip-option`,20,Rt),Zc()(),bi(17,`div`)(18,`input`,21,1),ch(`change`,function(){Tu(e);let r=PD(19),s=MD();return _u(s.choose(r))}),Zc(),bi(20,`button`,22,2),ch(`click`,function(){Tu(e);let r=PD(19);return _u(r.click())}),nh(22,`mat-icon`,23),bi(23,`span`,24),ow(24),Zc(),hD(25,It,2,1,`span`,25),Zc(),hD(26,At,1,1,`mat-progress-bar`,26),Zc(),bi(27,`div`,27),hD(28,Ut,9,2,`div`,28)(29,Lt,2,1,`span`,29)(30,Bt,2,1,`span`,30),Zc()(),bi(31,`div`,31)(32,`button`,32),ow(33),Zc(),bi(34,`button`,33),ow(35),Zc()()()}if(a&2){let e,t=MD();Uv(4),Ch(t.text(`ORG_STRUCTURE.ADD_EMPLOYEES.FOR_IMPORT`)),Uv(4),Ch(t.text(`ORG_STRUCTURE.ADD_EMPLOYEES.DOWNLOAD`)),Uv(2),Ch(t.text(`ORG_STRUCTURE.ADD_EMPLOYEES.FILL_IT_OUT`)),Uv(3),Ch(t.text(`ORG_STRUCTURE.ADD_EMPLOYEES.SPECIFY`)),Uv(),th(`disabled`,t.sending()),Uv(),ID(t.delimiters),Uv(5),th(`disabled`,t.sending()),Uv(4),Ch(t.text(`ORG_STRUCTURE.BUTTON.UPLOAD_FILE`)),Uv(),mD((e=t.file())?25:-1,e),Uv(),mD(t.sending()?26:-1),Uv(2),mD(t.wrong()?28:t.missing()?29:30),Uv(4),th(`disabled`,t.sending()||t.reading()),Uv(),Ch(t.text(`ORG_STRUCTURE.BUTTON.ADD`)),Uv(2),Ch(t.text(`ORG_STRUCTURE.BUTTON.CANCEL`))}}var dt=a=>({data:a,width:`704px`,maxWidth:`calc(100vw - 32px)`,maxHeight:`calc(100dvh - 32px)`,panelClass:`un-mat-window-panel`,autoFocus:`dialog`});var de=class a{formatter=T(p);injector=T(ce$1);life=T(ge);ref=T(v);question=T(Q);upload=kF(`upload`);end=kF(`end`,{read:et});delimiters=[{value:`;`,label:`ORG_STRUCTURE.BUTTON.SEMICOLON`},{value:`,`,label:`ORG_STRUCTURE.BUTTON.COMMA`}];reasons=[`ORG_STRUCTURE.REASONS.FORMAT`,`ORG_STRUCTURE.REASONS.SEPARATOR`,`ORG_STRUCTURE.REASONS.MAIL`];delimiter=zo(`;`);file=zo(null);emails=xw(()=>{let n=this.file()?.text;return n?mt(n,this.delimiter()):null});wrong=xw(()=>!!this.file()&&!this.emails());missing=zo(!1);sending=zo(!1);reading=zo(!1);result=zo(null);latest=null;text(n,e={}){return this.formatter.format(n,r({optionNumber:0},e)).replace(/<\/?b>/g,``).replaceAll(`&nbsp;`,`\xA0`)}refusal({email:n,messages:e}){return[n,e[0]].filter(Boolean).join(` — `)}async choose(n){let e=n.files?.[0];if(n.value=``,!e)return;this.latest=e,this.reading.set(!0);let r=e.type===`text/csv`||e.name.toLowerCase().endsWith(`.csv`)?await e.text().catch(()=>null):null;this.latest===e&&(this.reading.set(!1),this.missing.set(!1),this.file.set({name:e.name,text:r}))}async save(){let n=this.emails();if(this.sending()||this.reading())return;if(!n){this.missing.set(!this.file()),this.upload()?.nativeElement.focus();return}this.sending.set(!0);let e=await this.question.send(n);if(!this.life.destroyed){if(this.sending.set(!1),!e){this.ref.close();return}this.result.set(s$1(r({},e),{total:n.length})),bv(()=>this.end()?.focus(),{injector:this.injector})}}static ɵfac=function(e){return new(e||a)};static ɵcmp=vI({type:a,selectors:[[`un-csv-window`]],viewQuery:function(e,t){e&1&&hh(t.upload,Et,5)(t.end,Ot,5,et),e&2&&LD(2)},decls:3,vars:3,consts:[[`end`,``],[`picker`,``],[`upload`,``],[`chip`,``],[3,`heading`,`close`],[`novalidate`,``],[1,`parts`],[`role`,`status`,1,`notice`],[1,`un-mat-window-actions`,`single`],[`matButton`,`filled`,`type`,`button`,`mat-dialog-close`,``,1,`un-mat-m`,`un-mat-square`],[`role`,`alert`,1,`notice`,`wrong`],[`unIcon`,`cancel`],[`scope`,`col`],[`unIcon`,`check_filled`],[`novalidate`,``,3,`submit`],[1,`steps`],[`role`,`link`,`aria-disabled`,`true`,1,`template`],[1,`delimiter`],[`id`,`department-csv-delimiter`],[`aria-labelledby`,`department-csv-delimiter`,3,`disabled`],[3,`selected`],[`type`,`file`,`accept`,`.csv`,`hidden`,``,3,`change`],[`type`,`button`,`aria-describedby`,`department-csv-note`,1,`upload`,3,`click`,`disabled`],[`unIcon`,`upload`],[1,`choose`],[1,`name`],[`mode`,`indeterminate`],[`id`,`department-csv-note`,`aria-live`,`polite`],[1,`notice`,`wrong`],[1,`missing`],[1,`note`],[1,`un-mat-window-actions`],[`matButton`,`filled`,`type`,`submit`,1,`un-mat-m`,`un-mat-square`,`add`,3,`disabled`],[`matButton`,`outlined`,`type`,`button`,`mat-dialog-close`,``,1,`un-mat-m`,`un-mat-square`],[3,`selectionChange`,`selected`]],template:function(e,t){if(e&1&&(bi(0,`un-mat-window`,4),hD(1,Nt,7,2)(2,Ft,36,13,`form`,5),Zc()),e&2){let r;th(`heading`,t.text(`ORG_STRUCTURE.ADD_EMPLOYEES.TITLE`))(`close`,t.text(`ORG_STRUCTURE.PORT.CLOSE`)),Uv(),mD((r=t.result())?1:2,r)}},dependencies:[et,gt$1,Ri,Ei,M,lt,s,k],styles:[`un-mat-window[_ngcontent-%COMP%]{--%NS%gap: 16px}form[_ngcontent-%COMP%], .parts[_ngcontent-%COMP%]{display:grid;min-width:0;grid-template-columns:minmax(0,1fr)}.parts[_ngcontent-%COMP%]{gap:24px;color:var(--%NS%mat-sys-on-surface);font:var(--%NS%mat-sys-body-medium);letter-spacing:0;overflow-wrap:anywhere}.un-mat-window-actions[_ngcontent-%COMP%]{margin-top:40px}.un-mat-window-actions.single[_ngcontent-%COMP%]{grid-template-columns:1fr;margin-top:24px}p[_ngcontent-%COMP%], ol[_ngcontent-%COMP%]{margin:0}ol[_ngcontent-%COMP%]{padding:0;list-style-position:inside}.steps[_ngcontent-%COMP%], .steps[_ngcontent-%COMP%]   ol[_ngcontent-%COMP%]{display:grid;gap:8px}.steps[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], th[_ngcontent-%COMP%]{font-weight:600}.template[_ngcontent-%COMP%], .choose[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-primary)}.delimiter[_ngcontent-%COMP%]{display:grid;margin-bottom:-8px}mat-chip-option[_ngcontent-%COMP%]{--%NS%mat-chip-container-height: 40px}.upload[_ngcontent-%COMP%]{display:flex;width:100%;height:200px;box-sizing:border-box;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;border:1px dashed var(--%NS%mat-sys-outline);border-radius:var(--%NS%mat-sys-corner-medium);background:var(--%NS%mat-sys-surface);color:var(--%NS%mat-sys-on-surface);font:inherit;cursor:pointer}.upload[_ngcontent-%COMP%]:disabled{cursor:default}.upload[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:32px;height:32px;color:var(--%NS%mat-sys-primary)}.choose[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-label-large);letter-spacing:var(--%NS%mat-sys-label-large-tracking)}.name[_ngcontent-%COMP%]{display:-webkit-box;font:var(--%NS%mat-sys-body-small);line-height:18px;max-width:100%;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:3;line-clamp:3}.note[_ngcontent-%COMP%], .missing[_ngcontent-%COMP%]{display:block;color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);line-height:18px}.missing[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}.notice[_ngcontent-%COMP%]{--%NS%tone: var(--%NS%mat-sys-success-container);display:flex;gap:8px;padding:16px 12px 16px 20px;border-radius:var(--%NS%mat-sys-corner-small);background:linear-gradient(to right,var(--%NS%tone) 4px,var(--%NS%back, var(--%NS%mat-sys-surface-container-low)) 4px);letter-spacing:var(--%NS%mat-sys-body-medium-tracking)}.notice.wrong[_ngcontent-%COMP%]{--%NS%tone: var(--%NS%mat-sys-error);--%NS%back: var(--%NS%mat-sys-error-container)}.notice[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:24px;height:24px;flex:none;margin:-2px 0;color:var(--%NS%tone)}.notice[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:8px 0 4px}table[_ngcontent-%COMP%]{border-collapse:collapse}th[_ngcontent-%COMP%], td[_ngcontent-%COMP%]{padding:16px 0;border-bottom:1px solid var(--%NS%mat-sys-outline-variant);text-align:left;vertical-align:top}[_ngcontent-%COMP%]:is(th,td):first-child{width:108px;box-sizing:border-box;padding-right:12px}@media(max-width:767px){.un-mat-window-actions[_ngcontent-%COMP%], .un-mat-window-actions.single[_ngcontent-%COMP%]{margin-top:24px}[_ngcontent-%COMP%]:is(th,td):first-child{width:56px}}`]})};var B=class a extends ut$1{route=F(T(B$1).paramMap);asked=null;syncing=new AbortController;page=this.answer;department=Rw(()=>this.page().value?.department??null);system=zo(null);employees=Rw({source:()=>this.page().value,computation:n=>{let e={items:[],page:0,pages:n?1:0,total:0,failed:!1};return n?n.employees?ve(e,n.employees):s$1(r({},e),{failed:!0}):e}});chosen=Rw({source:()=>this.page().value,computation:()=>/* @__PURE__ */ new Set});async more(n=!1){let e=this.employees();if(this.asked===e||e.page>=e.pages||e.failed&&!n)return;this.asked=e;let t=await this.api.employees(this.address(),e.page+1,``,this.life.signal);this.employees()===e&&this.employees.set(t.ok?ve(e,t.value):s$1(r({},e),{failed:!0}))}async refresh(){let n=r({},this.employees()),e={items:[],page:0,pages:1,total:0,failed:!1};this.chosen.set(/* @__PURE__ */ new Set),this.employees.set(n),this.asked=n;let t=await this.api.employees(this.address(),1,``,this.life.signal);this.employees()===n&&this.employees.set(t.ok?ve(e,t.value):s$1(r({},e),{failed:!0}))}address(){return this.route()?.get(`departmentId`)??``}async load(n){this.system.set(null),this.syncing.abort(),this.syncing=new AbortController;let e=this.address(),t=this.syncing.signal,[r,s]=await Promise.all([this.api.department(e,n),this.api.employees(e,1,``,n)]);return r.ok&&r.value.synced&&!n.aborted&&this.api.syncSystem(AbortSignal.any([this.life.signal,t])).then(p=>{t.aborted||this.system.set(p.ok?p.value:null)}),r.ok?P({department:r.value,employees:s.ok?s.value:null}):r}static ɵfac=(()=>{let n;return function(t){return(n||(n=uy(a)))(t||a)}})();static ɵprov=le({token:a,factory:a.ɵfac})};function ve(a,{items:n,totalPages:e,totalRecords:t}){let r=new Set(a.items.map(({id:s})=>s));return{items:[...a.items,...n.filter(({id:s})=>!r.has(s)&&r.add(s))],page:a.page+1,pages:e,total:t,failed:!1}}var Vt=[`form`];var Gt=(a,n)=>n.id;function Xt(a,n){if(a&1){let e=_D();bi(0,`mat-chip`,9),ch(`removed`,function(){let r=Tu(e).$index,s=MD(2);return _u(s.drop(r))}),bi(1,`span`,10),ow(2),Zc(),bi(3,`button`,11),nh(4,`mat-icon`,12),Zc()()}if(a&2){let e=n.$implicit,t=MD(2);th(`disabled`,t.sending()),Uv(2),Ch(e.fullName),Uv(),th(`tabIndex`,0),eh(`aria-label`,t.text(`ORG_STRUCTURE.PORT.CLEAR`)+`: `+e.fullName)}}function Wt(a,n){if(a&1&&(bi(0,`mat-chip-set`,4),ED(1,Xt,5,4,`mat-chip`,8,Gt),Zc()),a&2){let e=MD();eh(`aria-label`,e.text(`DEPARTMENT_INFORMATION.EMPLOYEES`)),Uv(),ID(e.people())}}var ct=a=>({data:a,width:`704px`,maxWidth:`calc(100vw - 32px)`,maxHeight:`calc(100dvh - 32px)`,panelClass:`un-mat-window-panel`,autoFocus:`dialog`});var ce=class a{formatter=T(p);injector=T(ce$1);ref=T(v);form=kF.required(`form`);question=T(Q);people=zo([]);ids=xw(()=>new Set(this.people().map(({id:n})=>n)));sending=zo(!1);submitted=zo(!1);error=xw(()=>this.submitted()&&!this.people().length?this.text(`REQUIRED`):``);text(n){return this.formatter.format(n,{optionNumber:0})}pick(n){this.ids().has(n.id)||this.people.update(e=>[...e,n])}drop(n){this.people.update(e=>e.filter((t,r)=>r!==n)),bv(()=>{let e=this.form().nativeElement.querySelectorAll(`.drop`);(e[Math.min(n,e.length-1)]??this.form().nativeElement.querySelector(`.add`))?.focus()},{injector:this.injector})}async save(){if(this.submitted.set(!0),this.sending()||!this.people().length)return;this.sending.set(!0);let n=await this.question.send([...this.ids()]);this.sending.set(!1),n&&this.ref.close()}static ɵfac=function(e){return new(e||a)};static ɵcmp=vI({type:a,selectors:[[`un-employees-window`]],viewQuery:function(e,t){e&1&&hh(t.form,Vt,5),e&2&&LD()},decls:10,vars:10,consts:[[`form`,``],[3,`heading`,`close`],[`novalidate`,``,3,`submit`],[3,`picked`,`department`,`taken`,`disabled`,`error`],[`role`,`list`],[1,`un-mat-window-actions`],[`matButton`,`filled`,`type`,`submit`,1,`un-mat-m`,`un-mat-square`,`add`,3,`disabled`],[`matButton`,`outlined`,`type`,`button`,`mat-dialog-close`,``,1,`un-mat-m`,`un-mat-square`],[`role`,`listitem`,3,`disabled`],[`role`,`listitem`,3,`removed`,`disabled`],[1,`name`],[`matChipRemove`,``,`type`,`button`,1,`drop`,3,`tabIndex`],[`unIcon`,`close`]],template:function(e,t){if(e&1){let r=_D();bi(0,`un-mat-window`,1)(1,`form`,2,0),ch(`submit`,function(p){return Tu(r),p.preventDefault(),_u(t.save())}),bi(3,`un-head-field`,3),ch(`picked`,function(p){return t.pick(p)}),Zc(),hD(4,Wt,3,1,`mat-chip-set`,4),bi(5,`div`,5)(6,`button`,6),ow(7),Zc(),bi(8,`button`,7),ow(9),Zc()()()()}e&2&&(th(`heading`,t.text(`ORG_STRUCTURE.ADD_EMPLOYEE`))(`close`,t.text(`ORG_STRUCTURE.PORT.CLOSE`)),Uv(3),th(`department`,t.question.department)(`taken`,t.ids())(`disabled`,t.sending())(`error`,t.error()),Uv(),mD(t.people().length?4:-1),Uv(2),th(`disabled`,t.sending()),Uv(),Ch(t.text(`ORG_STRUCTURE.BUTTON.ADD`)),Uv(2),Ch(t.text(`ORG_STRUCTURE.BUTTON.CANCEL`)))},dependencies:[We,et,gt$1,W,vt$1,Ai,M,s,k],styles:[`un-mat-window[_ngcontent-%COMP%]{--%NS%gap: 16px}form[_ngcontent-%COMP%]{display:grid;min-width:0;grid-template-columns:minmax(0,1fr);gap:16px}mat-chip[_ngcontent-%COMP%]{min-width:0;max-width:100%}.un-mat-window-actions[_ngcontent-%COMP%]{margin-top:24px}`]})};var j=class a extends Et$1{access=T(H);writes=T(Be);state=T(B);formatter=T(p);busy=zo(!1);edit(n){if(!this.canWrite())return;let e=this.admission(),t=this.show(En,ma({department:n,system:this.state.system})),r=t.componentInstance;t.afterClosed().subscribe(s=>{e===this.admission()&&(r.sent?this.state.reload():s&&this.state.department.set(s))})}add({id:n}){if(!this.canWrite()||this.busy())return;let e=this.admission(),t=!1,r=!1,s=()=>{r&&t&&e===this.admission()&&this.state.refresh()},p=async(v,T)=>{let X=await this.writes.addEmployees(n,v,T);return t=!X.ok&&(t||!qi(X.error)),s(),X};this.show(ce,ct({department:n,send:v=>this.change([n],null,T=>p(v,T))})).afterClosed().subscribe(()=>{r=!0,s()})}upload({id:n}){if(!this.canWrite()||this.busy())return;let e=this.admission(),t=!1;this.show(de,dt({send:async r$1=>{let s=null;return await this.change([n],null,async p=>{let v=await this.writes.addByEmail(n,r$1,p),T=t&&v.ok&&v.value.refused.length;return(T||!v.ok&&!qi(v.error))&&e===this.admission()&&this.state.refresh(),T?{ok:!1,error:s$1(r({},c(`http`)),{message:this.text(`ORG_STRUCTURE.USERS_NOT_ADDED`,{failedCount:T,total:r$1.length}).replace(/<\/?b>/g,``)})}:v},p=>(s=p,p.added>0)),s}})).beforeClosed().subscribe(()=>{t=!0})}async remove({id:n},e){if(this.busy())return!1;let t={title:this.text(`ORG_STRUCTURE.DELETE_EMPLOYEES`,{count:e.length}),apply:this.text(`ORG_STRUCTURE.BUTTON.REMOVE`),cancel:this.text(`ORG_STRUCTURE.BUTTON.CANCEL`),close:this.text(`ORG_STRUCTURE.PORT.CLOSE`)};return this.change([n],t,async r$2=>{let s=await this.writes.removeEmployees(n,e,r$2);return s.ok||s.error.status!==403?s:{ok:!1,error:s$1(r({},s.error),{message:this.text(`ORG_STRUCTURE.TOASTR.ERROR.NOT_PERMISSION.USER_DELETED`)})}})}change(n,e,t,r=()=>!0){let s=async p=>{this.busy.set(!0);try{return await t(p)}finally{this.busy.set(!1)}};return this.run(n,e,s,p=>(this.state.refresh(),r(p)?this.text(`ORG_STRUCTURE.TOASTR.SUCCESS.UPDATED_EMPLOYEES`):null))}text(n,e={}){return this.formatter.format(n,e).replaceAll(`&nbsp;`,`\xA0`)}admission(){return this.state.admission()}canWrite(){return this.access.canWrite()}failureText(){return this.text(`ORG_STRUCTURE.TOASTR.ERROR.UPDATED_EMPLOYEES`)}static ɵfac=(()=>{let n;return function(t){return(n||(n=uy(a)))(t||a)}})();static ɵprov=le({token:a,factory:a.ɵfac})};var zt=[`title`];var Yt=a=>({name:a});var jt=a=>({count:a});var qt=()=>({quantity:``});function Qt(a,n){if(a&1&&(bi(0,`div`)(1,`un-status-badge`,5),ow(2),Zc()()),a&2){let e=MD();Uv(2),Ch(e.text(`DEPARTMENT_INFORMATION.SYNC`,yw(1,Yt,n)))}}function $t(a,n){if(a&1){let e=_D();bi(0,`button`,7),ch(`click`,function(){Tu(e);let r=MD(),s=MD();return _u(s.actions.edit(r))}),ow(1),Zc()}if(a&2){let e=MD(2);th(`disabled`,e.state.system()===`ad`),Uv(),Ch(e.text(`ORG_STRUCTURE.BUTTON.EDIT`))}}function Ht(a,n){if(a&1&&hD(0,$t,2,2,`button`,6),a&2){let e=MD();mD(e.writable()?0:-1)}}function Kt(a,n){if(a&1&&(bi(0,`div`),ow(1),bi(2,`span`,22),ow(3),Zc()()),a&2){let e=n;Uv(),Ch(e.fullName),Uv(2),Ch(e.position||e.email)}}function Zt(a,n){if(a&1&&(bi(0,`span`,12),ow(1),Zc()),a&2){let e=MD(2);Uv(),Ch(e.text(`ORG_STRUCTURE.EMPTY_USER`))}}function Jt(a,n){if(a&1&&(bi(0,`span`,17),ow(1),Zc()),a&2){let e=MD(2);Uv(),Ch(e.text(`DEPARTMENT_INFORMATION.PERSONS`,yw(1,jt,n)))}}function en(a,n){if(a&1){let e=_D();bi(0,`div`,18)(1,`button`,23),ch(`click`,function(){Tu(e);let r=MD(),s=MD();return _u(s.actions.upload(r))}),ow(2),Zc(),bi(3,`button`,24),ch(`click`,function(){Tu(e);let r=MD(),s=MD();return _u(s.actions.add(r))}),ow(4),Zc()()}if(a&2){let e=MD(),t=MD();Uv(),th(`disabled`,e.synced||t.actions.busy())(`disabledInteractive`,t.actions.busy()),Uv(),Ch(t.text(`ORG_STRUCTURE.BUTTON.UPLOAD_CSV`)),Uv(),th(`disabled`,e.synced||t.actions.busy())(`disabledInteractive`,t.actions.busy()),Uv(),Ch(t.text(`ORG_STRUCTURE.BUTTON.ADD`))}}function tn(a,n){if(a&1){let e=_D();bi(0,`un-people-table`,25),ch(`selectedChange`,function(r){Tu(e);let s=MD(2);return _u(s.state.chosen.set(r))})(`nearEnd`,function(){Tu(e);let r=MD(2);return _u(r.state.more())}),Zc()}if(a&2){let e=MD(),t=MD();th(`rows`,t.rows())(`captions`,t.captions())(`baseUrl`,t.apiBaseUrl)(`selectable`,t.writable())(`selected`,e.synced?null:t.state.chosen())}}function nn(a,n){if(a&1){let e=_D();bi(0,`un-selection-bar`,26),ch(`closed`,function(){Tu(e);let r=MD(2);return _u(r.clear())}),bi(1,`button`,27),ch(`click`,function(){Tu(e);let r=MD(),s=MD();return _u(s.remove(r))}),ow(2),Zc()()}if(a&2){let e=MD(2);th(`label`,e.text(`DEPARTMENT_INFORMATION.SELECTED_EMPLOYEES`,mw(5,qt)).trim())(`count`,e.chosen().length)(`close`,e.text(`ORG_STRUCTURE.PORT.CLEAR`)),Uv(),th(`disabled`,e.actions.busy()),Uv(),Ch(e.text(`DEPARTMENT_INFORMATION.REMOVE_DEPARTMENT`))}}function an(a,n){if(a&1){let e=_D();bi(0,`div`,3)(1,`p`,28),ow(2),Zc(),bi(3,`button`,29),ch(`click`,function(){Tu(e);let r=MD(2);return _u(r.state.more(!0))}),ow(4),Zc()()}if(a&2){let e=MD(2);vh(`more`,e.rows().length),Uv(2),Ch(e.text(`ORG_STRUCTURE.PORT.EMPLOYEES_ERROR`)),Uv(2),Ch(e.text(`ORG_STRUCTURE.PORT.RETRY`))}}function rn(a,n){if(a&1&&(bi(0,`div`,3)(1,`span`,30),nh(2,`mat-icon`,31),Zc(),bi(3,`p`,32),ow(4),Zc()()),a&2){let e=MD(2);Uv(4),Ch(e.text(`DEPARTMENT_INFORMATION.EMPTY`))}}function on(a,n){if(a&1&&(bi(0,`dl`)(1,`div`,8)(2,`dt`),ow(3),Zc(),bi(4,`dd`),ow(5),Zc()(),bi(6,`div`,9)(7,`dt`),ow(8),Zc(),bi(9,`dd`),ow(10),Zc()(),bi(11,`div`,10)(12,`dt`),ow(13),Zc(),bi(14,`dd`),nh(15,`un-avatar`,11),hD(16,Kt,4,2,`div`)(17,Zt,2,1,`span`,12),Zc()(),bi(18,`div`,13)(19,`dt`),ow(20),Zc(),bi(21,`dd`),nh(22,`un-markdown`,14),Zc()()(),bi(23,`div`,15)(24,`h2`,16,0),ow(26),Zc(),hD(27,Jt,2,3,`span`,17),hD(28,en,5,6,`div`,18),Zc(),hD(29,tn,1,5,`un-people-table`,19),hD(30,nn,3,6,`un-selection-bar`,20),hD(31,an,5,4,`div`,21)(32,rn,5,1,`div`,3)),a&2){let e,t,r=n,s=MD();Uv(3),el(``,s.text(`DEPARTMENT_INFORMATION.DEPARTMENT_NAME`),`:`),Uv(2),Ch(r.name),Uv(3),el(``,s.text(`ORG_STRUCTURE.FORM.PARENT.LABEL`),`:`),Uv(2),Ch(r.parent?.name??s.text(`DEPARTMENT_INFORMATION.NO_PARENT`)),Uv(3),el(``,s.text(`ORG_STRUCTURE.FORM.MANAGER.LABEL`),`:`),Uv(2),th(`name`,s.head())(`image`,s.head()?.avatar)(`baseUrl`,s.apiBaseUrl),Uv(),mD((e=s.head())?16:17,e),Uv(4),el(``,s.text(`DEPARTMENT_INFORMATION.DESCRIPTION`),`:`),Uv(2),th(`markup`,r.description),Uv(4),Ch(s.text(`DEPARTMENT_INFORMATION.EMPLOYEES`)),Uv(),mD((t=s.state.employees().total)?27:-1,t),Uv(),mD(s.writable()?28:-1),Uv(),mD(s.rows().length?29:-1),Uv(),mD(s.writable()&&s.chosen().length?30:-1),Uv(),mD(s.state.employees().failed?31:s.rows().length?-1:32)}}function sn(a,n){if(a&1){let e=_D();bi(0,`button`,29),ch(`click`,function(){Tu(e);let r=MD(2);return _u(r.state.reload())}),ow(1),Zc()}if(a&2){let e=MD(2);Uv(),Ch(e.text(`ORG_STRUCTURE.PORT.RETRY`))}}function ln(a,n){if(a&1&&(bi(0,`div`,3)(1,`p`,28),ow(2),Zc(),hD(3,sn,2,1,`button`,33),Zc()),a&2){let e=n,t=MD();Uv(2),Ch(t.text(e.status===404?`ORG_STRUCTURE.TOASTR.ERROR.NOT_FOUND`:`ORG_STRUCTURE.PORT.LOAD_ERROR`)),Uv(),mD(e.status!==404?3:-1)}}function mn(a,n){if(a&1&&(bi(0,`div`,4),nh(1,`i`)(2,`i`),Zc()),a&2){let e=MD();eh(`aria-label`,e.text(`DEPARTMENT_INFORMATION.TITLE`))}}var dn={ad:`Active Directory`,openLdap:`Open Ldap`,azure:`Azure AD`,google:`Google`,google_workspace:`Google Workspace`};var pt=class a{api=T(H);formatter=T(p);language=T(se);time=T(va);actions=T(j);state=T(B);apiBaseUrl=T(X).apiBaseUrl;department=this.state.department;head=xw(()=>ct$1(this.department()?.headUser));failure=xw(()=>this.state.page().phase===`error`?this.state.page().error:null);system=xw(()=>{let n=this.state.system();return n&&this.department()?.synced?dn[n]:null});writable=xw(()=>this.api.canWrite());pattern=zo(`DD MMM YYYY`);rows=xw(()=>this.state.employees().items.map(n=>this.row(n)));chosen=xw(()=>this.rows().map(({id:n})=>n).filter(n=>this.state.chosen().has(n)));title=kF(`title`);captions=xw(()=>({table:this.text(`DEPARTMENT_INFORMATION.EMPLOYEES`),person:this.text(`DEPARTMENT_INFORMATION.TABLE_TITLE.NAME_EMAIL`),department:this.text(`DEPARTMENT_INFORMATION.TABLE_TITLE.DEPARTMENT_POSITION`),role:this.text(`DEPARTMENT_INFORMATION.TABLE_TITLE.ROLE_GROUPS`),visited:this.text(`DEPARTMENT_INFORMATION.TABLE_TITLE.LAST_VISIT`),select:this.text(`ORG_STRUCTURE.PORT.SELECT`),selectAll:this.text(`ORG_STRUCTURE.PORT.SELECT_ALL`)}));constructor(){T(d).load().then(n=>{n.ok&&n.value.dateFormat===`american`&&this.pattern.set(`MMM DD YYYY`)})}clear(){this.state.chosen.set(/* @__PURE__ */ new Set),this.title()?.nativeElement.focus()}async remove(n){await this.actions.remove(n,this.chosen())&&this.title()?.nativeElement.focus()}text(n,e={}){return this.formatter.format(n,r({optionNumber:0},e)).replace(/<\/?b>/g,``)}row({id:n,fullName:e,avatar:t,email:r,department:s,orgDepartment:p,position:v,role:T,countGroups:X,lastActivityDate:pe}){return{id:n,name:e,image:t,email:r,position:v,department:p?.name??s,visited:!pe||Number.isNaN(Date.parse(pe))?``:this.time.instantFormat(pe,Intl.DateTimeFormat().resolvedOptions().timeZone,this.pattern(),this.language.current()),role:T&&`ORG_STRUCTURE.USER_ROLE.${T}`in co.ru?this.text(`ORG_STRUCTURE.USER_ROLE.${T}`):``,groups:`${this.text(`DEPARTMENT_INFORMATION.GROUPS`)}: ${X}`}}static ɵfac=function(e){return new(e||a)};static ɵcmp=vI({type:a,selectors:[[`un-department-page`]],viewQuery:function(e,t){e&1&&hh(t.title,zt,5),e&2&&LD()},features:[gw([j,B,p,H,Be,{provide:g,useValue:co}])],decls:11,vars:5,consts:[[`title`,``],[`routerLink`,`/administration/access/org-structure`,1,`back`],[`unIcon`,`arrow_back`],[1,`empty`],[`role`,`status`,1,`loading`],[`tone`,`success`,1,`system`],[`matButton`,`outlined`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`disabled`],[`matButton`,`outlined`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`click`,`disabled`],[1,`wide`],[1,`parent`],[1,`head`],[3,`name`,`image`,`baseUrl`],[1,`none`],[1,`wide`,`description`],[3,`markup`],[1,`employees`],[`tabindex`,`-1`],[1,`count`],[1,`buttons`],[3,`rows`,`captions`,`baseUrl`,`selectable`,`selected`],[3,`label`,`count`,`close`],[1,`empty`,3,`more`],[1,`line`],[`matButton`,`outlined`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`click`,`disabled`,`disabledInteractive`],[`matButton`,`filled`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`click`,`disabled`,`disabledInteractive`],[3,`selectedChange`,`nearEnd`,`rows`,`captions`,`baseUrl`,`selectable`,`selected`],[3,`closed`,`label`,`count`,`close`],[`matButton`,`text`,`type`,`button`,`disabledInteractive`,``,1,`un-mat-square`,`remove`,3,`click`,`disabled`],[`role`,`alert`],[`matButton`,`text`,`type`,`button`,1,`repeat`,3,`click`],[1,`picture`],[`unIcon`,`groups`],[`role`,`status`],[`matButton`,`text`,`type`,`button`,1,`repeat`]],template:function(e,t){if(e&1&&(bi(0,`a`,1),nh(1,`mat-icon`,2),ow(2),Zc(),hD(3,Qt,3,3,`div`),bi(4,`header`)(5,`h1`),ow(6),Zc(),hD(7,Ht,1,1),Zc(),hD(8,on,33,17)(9,ln,4,2,`div`,3)(10,mn,3,1,`div`,4)),e&2){let r,s,p;Uv(2),Ch(t.text(`ORG_STRUCTURE.BACK_TO_LIST`)),Uv(),mD((r=t.system())?3:-1,r),Uv(3),Ch(t.text(`DEPARTMENT_INFORMATION.TITLE`)),Uv(),mD((s=t.department())?7:-1,s),Uv(),mD((p=t.department())?8:(p=t.failure())?9:10,p)}},dependencies:[A,Kt$1,et,s,me,Bn,C,Ve],styles:[`[_nghost-%COMP%]{display:block;padding:20px 0 32px;background:var(--%NS%mat-sys-surface-container-lowest);color:var(--%NS%mat-sys-on-surface);font:var(--%NS%mat-sys-body-medium);letter-spacing:var(--%NS%mat-sys-body-medium-tracking)}.back[_ngcontent-%COMP%]{display:inline-flex;min-height:24px;align-items:center;gap:8px;margin-bottom:12px;border-radius:var(--%NS%mat-sys-corner-extra-small);color:inherit;font:var(--%NS%mat-sys-title-medium);line-height:22px;letter-spacing:var(--%NS%mat-sys-title-medium-tracking);text-decoration:none}.back[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--%NS%mat-sys-primary)}.system[_ngcontent-%COMP%]{max-width:100%;height:auto;min-height:24px;margin-bottom:8px;padding:4px 12px;font:var(--%NS%mat-sys-label-medium);letter-spacing:var(--%NS%mat-sys-label-medium-tracking);white-space:normal}header[_ngcontent-%COMP%], .employees[_ngcontent-%COMP%]{display:flex;min-height:96px;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;padding:16px 0 24px}h1[_ngcontent-%COMP%], h2[_ngcontent-%COMP%]{margin:0;font-size:24px;font-weight:600;line-height:34px;letter-spacing:0}dl[_ngcontent-%COMP%]{display:grid;margin:0;padding:0 24px;grid-template-columns:1fr 1fr;border-radius:var(--%NS%mat-sys-corner-medium);background:var(--%NS%mat-sys-surface-container-low)}dl[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{display:flex;min-width:0;align-items:center;gap:16px;padding:16px 0;border-bottom:1px solid var(--%NS%mat-sys-outline-variant)}.wide[_ngcontent-%COMP%]{grid-column:1 / -1}dl[_ngcontent-%COMP%] > .head[_ngcontent-%COMP%]{padding-left:12px}dl[_ngcontent-%COMP%] > .description[_ngcontent-%COMP%]{align-items:flex-start;border:0}dt[_ngcontent-%COMP%]{flex:0 0 184px}dt[_ngcontent-%COMP%], .none[_ngcontent-%COMP%], .line[_ngcontent-%COMP%], .count[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant)}dd[_ngcontent-%COMP%]{flex:1;min-width:0;margin:0;overflow-wrap:anywhere}.head[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px}.line[_ngcontent-%COMP%]{display:block;font:var(--%NS%mat-sys-body-small);line-height:18px;letter-spacing:var(--%NS%mat-sys-body-small-tracking)}.employees[_ngcontent-%COMP%]{min-height:120px;justify-content:flex-start;padding-top:40px}.count[_ngcontent-%COMP%]{margin-left:-8px;padding-top:6px}.buttons[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:8px 16px;margin-left:auto}[_nghost-%COMP%]:has(un-selection-bar){padding-bottom:104px}un-selection-bar[_ngcontent-%COMP%]{box-shadow:var(--%NS%mat-sys-level2)}.remove[_ngcontent-%COMP%]{--%NS%mat-button-text-label-text-color: var(--%NS%mat-sys-error);--%NS%mat-button-text-state-layer-color: var(--%NS%mat-sys-error);--%NS%mat-button-text-ripple-color: color-mix(in srgb, var(--%NS%mat-sys-error) 12%, transparent)}.empty[_ngcontent-%COMP%]{display:flex;box-sizing:border-box;min-height:360px;flex-direction:column;align-items:center;justify-content:center;gap:8px}.more[_ngcontent-%COMP%]{min-height:0;padding:16px 0}.empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;font:var(--%NS%mat-sys-title-medium);letter-spacing:var(--%NS%mat-sys-title-medium-tracking);text-align:center}.picture[_ngcontent-%COMP%]{display:flex;width:80px;height:80px;align-items:center;justify-content:center;margin-bottom:8px;border-radius:var(--%NS%mat-sys-corner-full);background:var(--%NS%mat-sys-surface-container-low);color:var(--%NS%mat-sys-primary)}.picture[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:32px;height:32px}.loading[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{display:block;height:178px;margin-bottom:40px;border-radius:var(--%NS%mat-sys-corner-medium);background:var(--%NS%mat-sys-surface-container-low)}@media(max-width:899px){un-selection-bar[_ngcontent-%COMP%]{display:none}[_nghost-%COMP%]{padding-top:16px}dl[_ngcontent-%COMP%]{padding:0 16px;grid-template-columns:1fr}dl[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{flex-direction:column;align-items:stretch;gap:4px}dt[_ngcontent-%COMP%]{flex:none}dl[_ngcontent-%COMP%] > .head[_ngcontent-%COMP%]{padding-left:0}.buttons[_ngcontent-%COMP%]{margin-left:0}}`]})};export{pt as DepartmentPageComponent};