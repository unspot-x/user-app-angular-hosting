import{_ as se,a as Ce$1,b as ye$1,c as Li,f as Tn,g as qt,h as j,i as Bi,l as Mi,m as ga$1,n as $t$1,o as Ie,p as be,r as An,s as Ke,t as $i,u as Oi,v as va$1,x as zi}from"./chunk-BQP9cv7p.js";import{t as l}from"./chunk-ChvzpwA3.js";import{n as It$1}from"./chunk-DcyZWb9W.js";import{a as Gt,c as Ut,h as m,v as pe,x,y as ue$1}from"./chunk-DAKil-UE.js";import{t as c}from"./chunk-nNf50h98.js";import{n as l$1}from"./chunk-DRCivBZy.js";import{N as f,n as p,t as g}from"./main-LZPQLDU6.js";import{n as Se,r as ce}from"./chunk-CEFCgEul.js";import{c as c$1,i as G,l as m$1,t as A}from"./chunk-B-fxY8OF.js";import"./chunk-Cf_Iqgip.js";import{n as p$1,r as x$1,t as i$1}from"./chunk-BYM1Y7ed.js";import{i as s,r as p$2}from"./chunk-BWBzLs_3.js";import{c as X}from"./chunk-DLLShMDn.js";import{c as it,d as te$1,l as nt,t as D,u as rt$1}from"./chunk-jBfvp2ch.js";import{E as ne$1,M as y,O as pt,S as ae,T as de,_ as R,d as Gt$1,h as Pi,j as xe$1,m as Oi$1,o as De,s as Ee,t as Ae,x as Ve}from"./chunk-CbeI7-7x.js";import{i as p$3,r as X$1,t as D$1}from"./chunk-BeRdOQK6.js";import"./chunk-QnrC01Ok.js";import{s as k}from"./chunk-oe-0J3t8.js";import{$ as Nr,$t as Zc,A as Ig,Cr as vI,D as Hg,Dr as wg,Fn as hD,Ft as Up,G as MD,Gn as kD,In as he$1,Jt as Yc,K as Mh,Kr as zo,Kt as Xp,L as Kc,Lr as xw,Lt as Uv,Mt as Ua,Nn as ge,O as ID,On as eh,Ot as Tu,P as J,Pn as gw,Q as Nh,Rt as VF,S as Fu,Sr as vD,Tr as vh,Un as jh,Wn as ju,Wr as zD,Wt as Wp,X as Ne$1,Zn as le,Zt as Yo,_n as bv,_r as tu,_t as Rr,a as AF,an as _g,at as Or,bn as cg,d as Ch,dn as _u,dt as Pi$1,f as Ct,fr as qe,gn as bi,gr as th,h as ED,hr as sh,ht as RF,jn as fh,jr as xD,k as II,kn as el,kr as wt,kt as Tw,l as Bp,ln as _o$1,lr as ow,lt as Pg,mn as bI,n as A$1,nn as Zu,nr as lw,nt as OF,or as nh,pr as rh,pt as Q,qn as ke$1,r as AD,rn as _D,rr as mD,s as BF,st as PD,t as $F,tn as Zo,tr as ln,tt as OD,un as _r,ut as Ph,vt as Rw,w as Gm,wn as dh,wt as T,xn as ch,y as Fg,yn as ce$1,yt as S,zn as ih,zr as yh}from"./chunk-MBifJ-hc.js";import{n as s$1,t as r$1}from"./chunk-DxqKAYlM.js";var e;var r=[`color`,`button`,`checkbox`,`date`,`datetime-local`,`email`,`file`,`hidden`,`image`,`month`,`number`,`password`,`radio`,`range`,`reset`,`search`,`submit`,`tel`,`text`,`time`,`url`,`week`];function d(){if(e)return e;if(typeof document!=`object`||!document)return e=new Set(r),e;let t=document.createElement(`input`);return e=new Set(r.filter(o=>(t.setAttribute(`type`,o),t.type===o))),e}var i={XSmall:`(max-width: 599.98px)`,Small:`(min-width: 600px) and (max-width: 959.98px)`,Medium:`(min-width: 960px) and (max-width: 1279.98px)`,Large:`(min-width: 1280px) and (max-width: 1919.98px)`,XLarge:`(min-width: 1920px)`,Handset:`(max-width: 599.98px) and (orientation: portrait), (max-width: 959.98px) and (orientation: landscape)`,Tablet:`(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait), (min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)`,Web:`(min-width: 840px) and (orientation: portrait), (min-width: 1280px) and (orientation: landscape)`,HandsetPortrait:`(max-width: 599.98px) and (orientation: portrait)`,TabletPortrait:`(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait)`,WebPortrait:`(min-width: 840px) and (orientation: portrait)`,HandsetLandscape:`(max-width: 959.98px) and (orientation: landscape)`,TabletLandscape:`(min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)`,WebLandscape:`(min-width: 1280px) and (orientation: landscape)`};var Sa=new A$1(`MAT_BUTTON_CONFIG`);function Un(e){return e==null?void 0:$F(e)}var ue=(()=>{class e{_elementRef=T(Or);_ngZone=T(ke$1);_animationsDisabled=j();_config=T(Sa,{optional:!0});_focusMonitor=T(Gt$1);_cleanupClick;_renderer=T(Ua);_rippleLoader=T(zi);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=t,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(t){this.tabIndex=t}showProgress=RF(!1,{transform:BF});constructor(){T(ae).load(qt);let t=this._elementRef.nativeElement;this._isAnchor=t.tagName===`A`,this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(t,{className:`mat-mdc-button-ripple`})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(t=`program`,n){t?this._focusMonitor.focusVia(this._elementRef.nativeElement,t,n):this._elementRef.nativeElement.focus(n)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,`click`,t=>{this.disabled&&(t.preventDefault(),t.stopImmediatePropagation())}))}static ɵfac=function(n){return new(n||e)};static ɵdir=bI({type:e,hostAttrs:[1,`mat-mdc-button-base`],hostVars:15,hostBindings:function(n,a){n&2&&(eh(`disabled`,a._getDisabledAttribute())(`aria-disabled`,a._getAriaDisabled())(`tabindex`,a._getTabIndex()),zD(a.color?`mat-`+a.color:``),vh(`mat-mdc-button-progress-indicator-shown`,a.showProgress())(`mat-mdc-button-disabled`,a.disabled)(`mat-mdc-button-disabled-interactive`,a.disabledInteractive)(`mat-unthemed`,!a.color)(`_mat-animation-noopable`,a._animationsDisabled))},inputs:{color:`color`,disableRipple:[2,`disableRipple`,`disableRipple`,BF],disabled:[2,`disabled`,`disabled`,BF],ariaDisabled:[2,`aria-disabled`,`ariaDisabled`,BF],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,BF],tabIndex:[2,`tabIndex`,`tabIndex`,Un],_tabindex:[2,`tabindex`,`_tabindex`,Un],showProgress:[1,`showProgress`]}})}return e})();var he=(()=>{class e extends ue{constructor(){super(),this._rippleLoader.configureRipple(this._elementRef.nativeElement,{centered:!0})}static ɵfac=function(n){return new(n||e)};static ɵcmp=(function(){let t=[`*`,[[``,`progressIndicator`,``]]],n=[`*`,`[progressIndicator]`];function a(r,i){r&1&&(Yc(0,`div`,1),AD(1,1),Kc())}return vI({type:e,selectors:[[`button`,`mat-icon-button`,``],[`a`,`mat-icon-button`,``],[`button`,`matIconButton`,``],[`a`,`matIconButton`,``]],hostAttrs:[1,`mdc-icon-button`,`mat-mdc-icon-button`],exportAs:[`matButton`,`matAnchor`],features:[Bp],ngContentSelectors:n,decls:5,vars:1,consts:[[1,`mat-mdc-button-persistent-ripple`,`mdc-icon-button__ripple`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(i,d){i&1&&(xD(t),rh(0,`span`,0),AD(1),hD(2,a,2,0,`div`,1),rh(3,`span`,2)(4,`span`,3)),i&2&&(Uv(2),mD(d.showProgress()?2:-1))},styles:[`.mat-mdc-icon-button {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  border: none;
  outline: none;
  background-color: transparent;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  z-index: 0;
  overflow: visible;
  border-radius: var(--%NS%mat-icon-button-container-shape, var(--%NS%mat-sys-corner-full, 50%));
  flex-shrink: 0;
  text-align: center;
  width: var(--%NS%mat-icon-button-state-layer-size, 40px);
  height: var(--%NS%mat-icon-button-state-layer-size, 40px);
  padding: calc(calc(var(--%NS%mat-icon-button-state-layer-size, 40px) - var(--%NS%mat-icon-button-icon-size, 24px)) / 2);
  font-size: var(--%NS%mat-icon-button-icon-size, 24px);
  color: var(--%NS%mat-icon-button-icon-color, var(--%NS%mat-sys-on-surface-variant));
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-icon-button .mat-mdc-button-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-icon-button .mdc-button__label,
.mat-mdc-icon-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-icon-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-icon-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-ripple-element {
  background-color: var(--%NS%mat-icon-button-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface-variant) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-icon-button-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-icon-button-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-icon-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-icon-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-icon-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-icon-button-touch-target-size, 48px);
  display: var(--%NS%mat-icon-button-touch-target-display, block);
  left: 50%;
  width: var(--%NS%mat-icon-button-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-icon-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-icon-button[disabled], .mat-mdc-icon-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-icon-button-disabled-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-icon-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-icon-button img,
.mat-mdc-icon-button svg {
  width: var(--%NS%mat-icon-button-icon-size, 24px);
  height: var(--%NS%mat-icon-button-icon-size, 24px);
  vertical-align: baseline;
}
.mat-mdc-icon-button .mat-mdc-button-progress-indicator-container .mdc-circular-progress__determinate-circle-graphic {
  width: inherit;
  height: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-progress-indicator-container .mdc-circular-progress__indeterminate-circle-graphic {
  height: 100%;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple {
  border-radius: var(--%NS%mat-icon-button-container-shape, var(--%NS%mat-sys-corner-full, 50%));
}
.mat-mdc-icon-button[hidden] {
  display: none;
}
.mat-mdc-icon-button.mat-unthemed:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-primary:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-accent:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-warn:not(.mdc-ripple-upgraded):focus::before {
  background: transparent;
  opacity: 1;
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return e})();var Gn=/* @__PURE__ */ new Map([[`text`,[`mat-mdc-button`]],[`filled`,[`mdc-button--unelevated`,`mat-mdc-unelevated-button`]],[`elevated`,[`mdc-button--raised`,`mat-mdc-raised-button`]],[`outlined`,[`mdc-button--outlined`,`mat-mdc-outlined-button`]],[`tonal`,[`mat-tonal-button`]]]);var $t=(()=>{class e extends ue{get appearance(){return this._appearance}set appearance(t){this.setAppearance(t||this._config?.defaultAppearance||`text`)}_appearance=null;constructor(){super();let t=Ca(this._elementRef.nativeElement);t&&this.setAppearance(t)}setAppearance(t){if(t===this._appearance)return;let n=this._elementRef.nativeElement.classList,a=this._appearance?Gn.get(this._appearance):null,r=Gn.get(t);a&&n.remove(...a),n.add(...r),this._appearance=t}static ɵfac=function(n){return new(n||e)};static ɵcmp=(function(){let t=[[[``,8,`material-icons`,3,`iconPositionEnd`,``],[`mat-icon`,3,`iconPositionEnd`,``],[``,`matButtonIcon`,``,3,`iconPositionEnd`,``],[``,8,`material-symbols-outlined`,3,`iconPositionEnd`,``],[``,8,`material-symbols-rounded`,3,`iconPositionEnd`,``],[``,8,`material-symbols-sharp`,3,`iconPositionEnd`,``]],`*`,[[``,`iconPositionEnd`,``,8,`material-icons`],[`mat-icon`,`iconPositionEnd`,``],[``,`matButtonIcon`,``,`iconPositionEnd`,``],[``,`iconPositionEnd`,``,8,`material-symbols-outlined`],[``,`iconPositionEnd`,``,8,`material-symbols-rounded`],[``,`iconPositionEnd`,``,8,`material-symbols-sharp`]],[[``,`progressIndicator`,``]]],n=[`.material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])`,`*`,`.material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]`,`[progressIndicator]`];function a(r,i){r&1&&(Yc(0,`div`,2),AD(1,3),Kc())}return vI({type:e,selectors:[[`button`,`matButton`,``],[`a`,`matButton`,``],[`button`,`mat-button`,``],[`button`,`mat-raised-button`,``],[`button`,`mat-flat-button`,``],[`button`,`mat-stroked-button`,``],[`a`,`mat-button`,``],[`a`,`mat-raised-button`,``],[`a`,`mat-flat-button`,``],[`a`,`mat-stroked-button`,``]],hostAttrs:[1,`mdc-button`],inputs:{appearance:[0,`matButton`,`appearance`]},exportAs:[`matButton`,`matAnchor`],features:[Bp],ngContentSelectors:n,decls:8,vars:5,consts:[[1,`mat-mdc-button-persistent-ripple`],[1,`mdc-button__label`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(i,d){i&1&&(xD(t),rh(0,`span`,0),AD(1),Yc(2,`span`,1),AD(3,1),Kc(),AD(4,2),hD(5,a,2,0,`div`,2),rh(6,`span`,3)(7,`span`,4)),i&2&&(vh(`mdc-button__ripple`,!d._isFab)(`mdc-fab__ripple`,d._isFab),Uv(5),mD(d.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--%NS%mat-button-text-horizontal-padding, 12px);
  height: var(--%NS%mat-button-text-container-height, 40px);
  font-family: var(--%NS%mat-button-text-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-text-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-text-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-text-label-text-transform);
  font-weight: var(--%NS%mat-button-text-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-text-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--%NS%mat-button-text-label-text-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded,
.material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding: 0 var(--%NS%mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-text-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-text-touch-target-size, 48px);
  display: var(--%NS%mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-filled-container-height, 40px);
  font-family: var(--%NS%mat-button-filled-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-filled-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-filled-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-filled-label-text-transform);
  font-weight: var(--%NS%mat-button-filled-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-filled-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-state-layer-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-filled-touch-target-size, 48px);
  display: var(--%NS%mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--%NS%mat-button-filled-label-text-color, var(--%NS%mat-sys-on-primary));
  background-color: var(--%NS%mat-button-filled-container-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-filled-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-unelevated-button .mat-mdc-button-progress-indicator-container {
  --%NS%mat-progress-spinner-active-indicator-color: var(--%NS%mat-button-filled-progress-active-indicator-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--%NS%mat-button-protected-container-elevation-shadow, var(--%NS%mat-sys-level1));
  height: var(--%NS%mat-button-protected-container-height, 40px);
  font-family: var(--%NS%mat-button-protected-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-protected-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-protected-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-protected-label-text-transform);
  font-weight: var(--%NS%mat-button-protected-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-protected-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-protected-touch-target-size, 48px);
  display: var(--%NS%mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--%NS%mat-button-protected-label-text-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-button-protected-container-color, var(--%NS%mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-protected-container-shape, var(--%NS%mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--%NS%mat-button-protected-hover-container-elevation-shadow, var(--%NS%mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--%NS%mat-button-protected-focus-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--%NS%mat-button-protected-pressed-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-protected-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--%NS%mat-button-protected-disabled-container-elevation-shadow, var(--%NS%mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-outlined-container-height, 40px);
  font-family: var(--%NS%mat-button-outlined-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-outlined-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-outlined-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-outlined-label-text-transform);
  font-weight: var(--%NS%mat-button-outlined-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  border-radius: var(--%NS%mat-button-outlined-container-shape, var(--%NS%mat-sys-corner-full));
  border-width: var(--%NS%mat-button-outlined-outline-width, 1px);
  padding: 0 var(--%NS%mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-outlined-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-outlined-touch-target-size, 48px);
  display: var(--%NS%mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--%NS%mat-button-outlined-label-text-color, var(--%NS%mat-sys-primary));
  border-color: var(--%NS%mat-button-outlined-outline-color, var(--%NS%mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: var(--%NS%mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-tonal-container-height, 40px);
  font-family: var(--%NS%mat-button-tonal-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-tonal-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-tonal-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-tonal-label-text-transform);
  font-weight: var(--%NS%mat-button-tonal-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--%NS%mat-button-tonal-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-tonal-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-tonal-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-tonal-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-secondary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-tonal-touch-target-size, 48px);
  display: var(--%NS%mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon,
.mat-mdc-button-progress-indicator-shown [matButtonIcon],
.mat-mdc-button-progress-indicator-shown .mdc-button__label {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return e})();function Ca(e){return e.hasAttribute(`mat-raised-button`)?`elevated`:e.hasAttribute(`mat-stroked-button`)?`outlined`:e.hasAttribute(`mat-flat-button`)?`filled`:e.hasAttribute(`mat-button`)?`text`:null}var wa=new A$1(`mat-progress-spinner-default-options`,{providedIn:`root`,factory:()=>({diameter:qn})});var qn=100;var Na=10;var Kn=(()=>{class e{_elementRef=T(Or);_noopAnimations;get color(){return this._color||this._defaultColor}set color(t){this._color=t}_color;_defaultColor=`primary`;_determinateCircle;constructor(){let t=T(wa),n=se(),a=this._elementRef.nativeElement;this._noopAnimations=n===`di-disabled`&&!!t&&!t._forceAnimations,this.mode=a.nodeName.toLowerCase()===`mat-spinner`?`indeterminate`:`determinate`,!this._noopAnimations&&n===`reduced-motion`&&a.classList.add(`mat-progress-spinner-reduced-motion`),t&&(t.color&&(this.color=this._defaultColor=t.color),t.diameter&&(this.diameter=t.diameter),t.strokeWidth&&(this.strokeWidth=t.strokeWidth))}mode;get value(){return this.mode===`determinate`?this._value:0}set value(t){this._value=Math.max(0,Math.min(100,t||0))}_value=0;get diameter(){return this._diameter}set diameter(t){this._diameter=t||0}_diameter=qn;get strokeWidth(){return this._strokeWidth??this.diameter/10}set strokeWidth(t){this._strokeWidth=t||0}_strokeWidth;_circleRadius(){return(this.diameter-Na)/2}_viewBox(){let t=this._circleRadius()*2+this.strokeWidth;return`0 0 ${t} ${t}`}_strokeCircumference(){return 2*Math.PI*this._circleRadius()}_strokeDashOffset(){return this.mode===`determinate`?this._strokeCircumference()*(100-this._value)/100:null}_circleStrokeWidth(){return this.strokeWidth/this.diameter*100}static ɵfac=function(n){return new(n||e)};static ɵcmp=(function(){let t=[`determinateSpinner`];function n(a,r){if(a&1&&(Fu(),bi(0,`svg`,11),nh(1,`circle`,12),Zc()),a&2){let i=MD();eh(`viewBox`,i._viewBox()),Uv(),yh(`stroke-dasharray`,i._strokeCircumference(),`px`)(`stroke-dashoffset`,i._strokeCircumference()/2,`px`)(`stroke-width`,i._circleStrokeWidth(),`%`),eh(`r`,i._circleRadius())}}return vI({type:e,selectors:[[`mat-progress-spinner`],[`mat-spinner`]],viewQuery:function(r,i){if(r&1&&fh(t,5),r&2){let d;OD(d=kD())&&(i._determinateCircle=d.first)}},hostAttrs:[`role`,`progressbar`,`tabindex`,`-1`,1,`mat-mdc-progress-spinner`,`mdc-circular-progress`],hostVars:18,hostBindings:function(r,i){r&2&&(eh(`aria-valuemin`,0)(`aria-valuemax`,100)(`aria-valuenow`,i.mode===`determinate`?i.value:null)(`mode`,i.mode),zD(`mat-`+i.color),yh(`width`,i.diameter,`px`)(`height`,i.diameter,`px`)(`--%NS%mat-progress-spinner-size`,i.diameter+`px`)(`--%NS%mat-progress-spinner-active-indicator-width`,i.diameter+`px`),vh(`_mat-animation-noopable`,i._noopAnimations)(`mdc-circular-progress--indeterminate`,i.mode===`indeterminate`))},inputs:{color:`color`,mode:`mode`,value:[2,`value`,`value`,$F],diameter:[2,`diameter`,`diameter`,$F],strokeWidth:[2,`strokeWidth`,`strokeWidth`,$F]},exportAs:[`matProgressSpinner`],decls:14,vars:11,consts:[[`circle`,``],[`determinateSpinner`,``],[`aria-hidden`,`true`,1,`mdc-circular-progress__determinate-container`],[`xmlns`,`http://www.w3.org/2000/svg`,`focusable`,`false`,1,`mdc-circular-progress__determinate-circle-graphic`],[`cx`,`50%`,`cy`,`50%`,1,`mdc-circular-progress__determinate-circle`],[`aria-hidden`,`true`,1,`mdc-circular-progress__indeterminate-container`],[1,`mdc-circular-progress__spinner-layer`],[1,`mdc-circular-progress__circle-clipper`,`mdc-circular-progress__circle-left`],[3,`ngTemplateOutlet`],[1,`mdc-circular-progress__gap-patch`],[1,`mdc-circular-progress__circle-clipper`,`mdc-circular-progress__circle-right`],[`xmlns`,`http://www.w3.org/2000/svg`,`focusable`,`false`,1,`mdc-circular-progress__indeterminate-circle-graphic`],[`cx`,`50%`,`cy`,`50%`]],template:function(r,i){if(r&1&&(Up(0,n,2,8,`ng-template`,null,0,Tw),bi(2,`div`,2,1),Fu(),bi(4,`svg`,3),nh(5,`circle`,4),Zc()(),ju(),bi(6,`div`,5)(7,`div`,6)(8,`div`,7),ih(9,8),Zc(),bi(10,`div`,9),ih(11,8),Zc(),bi(12,`div`,10),ih(13,8),Zc()()()),r&2){let d=PD(1);Uv(4),eh(`viewBox`,i._viewBox()),Uv(),yh(`stroke-dasharray`,i._strokeCircumference(),`px`)(`stroke-dashoffset`,i._strokeDashOffset(),`px`)(`stroke-width`,i._circleStrokeWidth(),`%`),eh(`r`,i._circleRadius()),Uv(4),th(`ngTemplateOutlet`,d),Uv(2),th(`ngTemplateOutlet`,d),Uv(2),th(`ngTemplateOutlet`,d)}},dependencies:[k],styles:[`.mat-mdc-progress-spinner {
  --%NS%mat-progress-spinner-animation-multiplier: 1;
  display: block;
  overflow: hidden;
  line-height: 0;
  position: relative;
  direction: ltr;
  transition: opacity 250ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-progress-spinner circle {
  stroke-width: var(--%NS%mat-progress-spinner-active-indicator-width, 4px);
}
.mat-mdc-progress-spinner._mat-animation-noopable, .mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__determinate-circle {
  transition: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-circle-graphic,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__spinner-layer,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container {
  animation: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container circle {
  stroke-dasharray: 0 !important;
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic,
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle {
    stroke: currentColor;
    stroke: CanvasText;
  }
}

.mat-progress-spinner-reduced-motion {
  --%NS%mat-progress-spinner-animation-multiplier: 1.25;
}

.mdc-circular-progress__determinate-container,
.mdc-circular-progress__indeterminate-circle-graphic,
.mdc-circular-progress__indeterminate-container,
.mdc-circular-progress__spinner-layer {
  position: absolute;
  width: 100%;
  height: 100%;
}

.mdc-circular-progress__determinate-container {
  transform: rotate(-90deg);
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__determinate-container {
  opacity: 0;
}

.mdc-circular-progress__indeterminate-container {
  font-size: 0;
  letter-spacing: 0;
  white-space: nowrap;
  opacity: 0;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__indeterminate-container {
  opacity: 1;
  animation: mdc-circular-progress-container-rotate calc(1568.2352941176ms * var(--%NS%mat-progress-spinner-animation-multiplier)) linear infinite;
}

.mdc-circular-progress__determinate-circle-graphic,
.mdc-circular-progress__indeterminate-circle-graphic {
  fill: transparent;
}

.mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
.mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
  stroke: var(--%NS%mat-progress-spinner-active-indicator-color, var(--%NS%mat-sys-primary));
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
    stroke: CanvasText;
  }
}

.mdc-circular-progress__determinate-circle {
  transition: stroke-dashoffset 500ms cubic-bezier(0, 0, 0.2, 1);
}

.mdc-circular-progress__gap-patch {
  position: absolute;
  top: 0;
  left: 47.5%;
  box-sizing: border-box;
  width: 5%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress__gap-patch .mdc-circular-progress__indeterminate-circle-graphic {
  left: -900%;
  width: 2000%;
  transform: rotate(180deg);
}
.mdc-circular-progress__circle-clipper .mdc-circular-progress__indeterminate-circle-graphic {
  width: 200%;
}
.mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  left: -100%;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-left .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-left-spin calc(1333ms * var(--%NS%mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-right-spin calc(1333ms * var(--%NS%mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

.mdc-circular-progress__circle-clipper {
  display: inline-flex;
  position: relative;
  width: 50%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress--indeterminate .mdc-circular-progress__spinner-layer {
  animation: mdc-circular-progress-spinner-layer-rotate calc(5332ms * var(--%NS%mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

@keyframes mdc-circular-progress-container-rotate {
  to {
    transform: rotate(360deg);
  }
}
@keyframes mdc-circular-progress-spinner-layer-rotate {
  12.5% {
    transform: rotate(135deg);
  }
  25% {
    transform: rotate(270deg);
  }
  37.5% {
    transform: rotate(405deg);
  }
  50% {
    transform: rotate(540deg);
  }
  62.5% {
    transform: rotate(675deg);
  }
  75% {
    transform: rotate(810deg);
  }
  87.5% {
    transform: rotate(945deg);
  }
  100% {
    transform: rotate(1080deg);
  }
}
@keyframes mdc-circular-progress-left-spin {
  from {
    transform: rotate(265deg);
  }
  50% {
    transform: rotate(130deg);
  }
  to {
    transform: rotate(265deg);
  }
}
@keyframes mdc-circular-progress-right-spin {
  from {
    transform: rotate(-265deg);
  }
  50% {
    transform: rotate(-130deg);
  }
  to {
    transform: rotate(-265deg);
  }
}
`],encapsulation:2})})()}return e})();var te=e=>typeof e==`string`?e:``;var Jt=e=>A(e)?e:null;var rt=e=>e===!0||e===1||e===`1`||e===`true`;function Ia(e){return m$1(e)&&A(e.id)?{id:e.id,name:te(e.name),parentName:Jt(e.parentName),isSharedRoom:rt(e.isSharedRoom)}:null}function Ea(e){return m$1(e)&&A(e.id)?{id:e.id,name:te(e.name),isAllUsers:rt(e.isAllUsers)}:null}function Aa(e){return!m$1(e)||!A(e.id)?[]:[{id:e.id,name:te(e.name),isNavigation:rt(e.isNavigation),status:e.status===`online`?`online`:`offline`,room:Ia(e.room),group:Ea(e.group),abilityToBook:rt(e.abilityToBook),abilityToStop:rt(e.abilityToStop),abilityToCheckIn:rt(e.abilityToCheckIn),abilityToCheckInByQR:rt(e.abilityToCheckInByQR),backgroundImage:Jt(e.backgroundImage),navigationNodeId:Jt(e.navigationNodeId),navigationSpaceId:Jt(e.navigationSpaceId)}]}function Wn(e){return G(e,o=>m$1(o)&&Array.isArray(o.displays)?o.displays.flatMap(Aa):null)}function fe(e,o){return Array.isArray(e)?e.flatMap(t=>Ma(t,o)):[]}function Ma(e,o){if(!m$1(e)||!A(e.id))return[];let t={id:e.id,name:te(e.name),parentName:o};if(e.type===`MEETING_ROOM`)return[s$1(r$1({},t),{kind:`room`,isSharedRoom:rt(e.isSharedRoom),children:[]})];if(e.type!==`CONTAINER`)return[];let n=[...fe(e.offices,t.name),...fe(e.rooms,t.name)];return n.length?[s$1(r$1({},t),{kind:`container`,isSharedRoom:!1,children:n})]:[]}function Zn(e){return G(e,o=>m$1(o)&&Array.isArray(o.items)?fe(o.items,null):null)}var Pa=[`ROLE_ADMIN`,`ROLE_INTEGRATIONS_ADMIN`,`ROLE_OFFICES_ADMIN`,`ROLE_USERS_ADMIN`,`ROLE_MANAGER`];var Oa=[`ROLE_ADMIN`,`ROLE_INTEGRATIONS_ADMIN`];var gt=class e{session=T(Se);access=T(ce);canRead(){return this.hasRole(Pa)}canWrite(){return this.hasRole(Oa)}async displays(o){return this.canRead()?this.session.request(`GET`,`/api/devices`,Wn,void 0,{signal:o,query:{orderBy:`name`,orderDirection:`ASC`},current:()=>this.canRead()}):{ok:!1,error:c$1(`scope`)}}async spaces(o){return this.canRead()?this.session.request(`GET`,`/api/spaces/space-structure/v2`,Zn,void 0,{signal:o,current:()=>this.canRead()}):{ok:!1,error:c$1(`scope`)}}hasRole(o){let t=this.session.state();return t.status===`authenticated`&&this.session.isUserContextCurrent(t.context)&&this.access.hasExactRole(o,t.user)}static ɵfac=function(t){return new(t||e)};static ɵprov=le({token:e,factory:e.ɵfac})};var Xn={space:null,book:!1,stop:!1,checkIn:!1,qr:!1};var $n=e=>[e.id,...e.children.flatMap($n)];var Qn=e=>(e.room?.name??``).toLowerCase();function Jn(e,o){let t=o.space&&new Set($n(o.space));return e.filter(n=>(!t||n.room!==null&&t.has(n.room.id))&&(!o.book||n.abilityToBook)&&(!o.stop||n.abilityToStop)&&(!o.checkIn||n.abilityToCheckIn)&&(!o.qr||n.abilityToCheckInByQR)).sort((n,a)=>Qn(n).localeCompare(Qn(a))||n.id.localeCompare(a.id))}function ta(e){return e.filter(o=>o.status===`online`).length}var ea=(()=>{class e{_animationsDisabled=j();state=`unchecked`;disabled=!1;appearance=`full`;static ɵfac=function(n){return new(n||e)};static ɵcmp=vI({type:e,selectors:[[`mat-pseudo-checkbox`]],hostAttrs:[1,`mat-pseudo-checkbox`],hostVars:12,hostBindings:function(n,a){n&2&&vh(`mat-pseudo-checkbox-indeterminate`,a.state===`indeterminate`)(`mat-pseudo-checkbox-checked`,a.state===`checked`)(`mat-pseudo-checkbox-disabled`,a.disabled)(`mat-pseudo-checkbox-minimal`,a.appearance===`minimal`)(`mat-pseudo-checkbox-full`,a.appearance===`full`)(`_mat-animation-noopable`,a._animationsDisabled)},inputs:{state:`state`,disabled:`disabled`,appearance:`appearance`},decls:0,vars:0,template:function(n,a){},styles:[`.mat-pseudo-checkbox {
  border-radius: 2px;
  cursor: pointer;
  display: inline-block;
  vertical-align: middle;
  box-sizing: border-box;
  position: relative;
  flex-shrink: 0;
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 0.1), background-color 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox::after {
  position: absolute;
  opacity: 0;
  content: "";
  border-bottom: 2px solid currentColor;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-pseudo-checkbox._mat-animation-noopable::after {
  transition: none;
}

.mat-pseudo-checkbox-disabled {
  cursor: default;
}

.mat-pseudo-checkbox-indeterminate::after {
  left: 1px;
  opacity: 1;
  border-radius: 2px;
}

.mat-pseudo-checkbox-checked::after {
  left: 1px;
  border-left: 2px solid currentColor;
  transform: rotate(-45deg);
  opacity: 1;
  box-sizing: content-box;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color, var(--%NS%mat-sys-primary));
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-pseudo-checkbox-full {
  border-color: var(--%NS%mat-pseudo-checkbox-full-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
  border-width: 2px;
  border-style: solid;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-disabled {
  border-color: var(--%NS%mat-pseudo-checkbox-full-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate {
  background-color: var(--%NS%mat-pseudo-checkbox-full-selected-icon-color, var(--%NS%mat-sys-primary));
  border-color: transparent;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-full-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled {
  background-color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}

.mat-pseudo-checkbox {
  width: 18px;
  height: 18px;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after {
  width: 14px;
  height: 6px;
  transform-origin: center;
  top: -4.2426406871px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  top: 8px;
  width: 16px;
}

.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after {
  width: 10px;
  height: 4px;
  transform-origin: center;
  top: -2.8284271247px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  top: 6px;
  width: 12px;
}
`],encapsulation:2})}return e})();var ve=new A$1(`MAT_OPTION_PARENT_COMPONENT`);var ye=new A$1(`MatOptgroup`);var Ot=class{source;isUserInput;constructor(o,t=!1){this.source=o,this.isUserInput=t}};var It=(()=>{class e{_element=T(Or);_changeDetectorRef=T(VF);_parent=T(ve,{optional:!0});group=T(ye,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue=``;get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=T(Ve).getId(`mat-option-`);get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(t){this._disabled.set(t)}_disabled=zo(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new qe;_text;_stateChanges=new J;constructor(){let t=T(ae);t.load(qt),t.load(De),this._signalDisableRipple=!!this._parent&&Zo(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||``).trim()}select(t=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),t&&this._emitSelectionChangeEvent())}deselect(t=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),t&&this._emitSelectionChangeEvent())}focus(t,n){let a=this._getHostElement();typeof a.focus==`function`&&a.focus(n)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(t){(t.keyCode===13||t.keyCode===32)&&!Pi(t)&&(this._selectViaInteraction(),t.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?`-1`:`0`}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let t=this.viewValue;t!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=t)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(t=!1){this.onSelectionChange.emit(new Ot(this,t))}static ɵfac=function(n){return new(n||e)};static ɵcmp=(function(){let t=[`text`],n=[[[`mat-icon`]],`*`],a=[`mat-icon`,`*`];function r(b,w){if(b&1&&nh(0,`mat-pseudo-checkbox`,1),b&2){let f=MD();th(`disabled`,f.disabled)(`state`,f.selected?`checked`:`unchecked`)}}function i(b,w){if(b&1&&nh(0,`mat-pseudo-checkbox`,3),b&2){let f=MD();th(`disabled`,f.disabled)}}function d(b,w){if(b&1&&(bi(0,`span`,4),ow(1),Zc()),b&2){let f=MD();Uv(),el(`(`,f.group.label,`)`)}}return vI({type:e,selectors:[[`mat-option`]],viewQuery:function(w,f){if(w&1&&fh(t,7),w&2){let Lt;OD(Lt=kD())&&(f._text=Lt.first)}},hostAttrs:[`role`,`option`,1,`mat-mdc-option`,`mdc-list-item`],hostVars:11,hostBindings:function(w,f){w&1&&ch(`click`,function(){return f._selectViaInteraction()})(`keydown`,function(ka){return f._handleKeydown(ka)}),w&2&&(sh(`id`,f.id),eh(`aria-selected`,f.selected)(`aria-disabled`,f.disabled.toString()),vh(`mdc-list-item--selected`,f.selected)(`mat-mdc-option-multiple`,f.multiple)(`mat-mdc-option-active`,f.active)(`mdc-list-item--disabled`,f.disabled))},inputs:{value:`value`,id:`id`,disabled:[2,`disabled`,`disabled`,BF]},outputs:{onSelectionChange:`onSelectionChange`},exportAs:[`matOption`],ngContentSelectors:a,decls:8,vars:5,consts:[[`text`,``],[`aria-hidden`,`true`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`,`state`],[1,`mdc-list-item__primary-text`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`],[1,`cdk-visually-hidden`],[`aria-hidden`,`true`,`mat-ripple`,``,1,`mat-mdc-option-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`]],template:function(w,f){w&1&&(xD(n),hD(0,r,1,2,`mat-pseudo-checkbox`,1),AD(1),bi(2,`span`,2,0),AD(4,1),Zc(),hD(5,i,1,1,`mat-pseudo-checkbox`,3),hD(6,d,2,1,`span`,4),nh(7,`div`,5)),w&2&&(mD(f.multiple?0:-1),Uv(5),mD(!f.multiple&&f.selected&&!f.hideSingleSelectionIndicator?5:-1),Uv(),mD(f.group&&f.group._inert?6:-1),Uv(),th(`matRippleTrigger`,f._getHostElement())(`matRippleDisabled`,f.disabled||f.disableRipple))},dependencies:[ea,Ke],styles:[`.mat-mdc-option {
  -webkit-user-select: none;
  user-select: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  color: var(--%NS%mat-option-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-option-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-option-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-option-label-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-option-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-option-label-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-option:hover:not(.mdc-list-item--disabled) {
  background-color: var(--%NS%mat-option-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-option:focus.mdc-list-item, .mat-mdc-option.mat-mdc-option-active.mdc-list-item {
  background-color: var(--%NS%mat-option-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
  outline: 0;
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) {
  background-color: var(--%NS%mat-option-selected-state-layer-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) .mdc-list-item__primary-text {
  color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option.mdc-list-item {
  align-items: center;
  background: transparent;
}
.mat-mdc-option.mdc-list-item--disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-option.mdc-list-item--disabled .mat-mdc-option-pseudo-checkbox, .mat-mdc-option.mdc-list-item--disabled .mdc-list-item__primary-text, .mat-mdc-option.mdc-list-item--disabled > mat-icon {
  opacity: 0.38;
}
.mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 32px;
}
[dir=rtl] .mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 16px;
  padding-right: 32px;
}
.mat-mdc-option .mat-icon,
.mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-icon,
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 0;
  margin-left: 16px;
}
.mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-left: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-right: 16px;
  margin-left: 0;
}
.mat-mdc-option .mat-mdc-option-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-option .mdc-list-item__primary-text {
  white-space: normal;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  margin-right: auto;
}
[dir=rtl] .mat-mdc-option .mdc-list-item__primary-text {
  margin-right: 0;
  margin-left: auto;
}
@media (forced-colors: active) {
  .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  [dir=rtl] .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-option-multiple {
  --%NS%mat-list-list-item-selected-container-color: var(--%NS%mat-list-list-item-container-color, transparent);
}

.mat-mdc-option-active .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return e})();function na(e,o,t){if(t.length){let n=o.toArray(),a=t.toArray(),r=0;for(let i=0;i<e+1;i++)n[i].group&&n[i].group===a[r]&&r++;return r}return 0}function aa(e,o,t,n){return e<t?e:e+o>t+n?Math.max(0,e-n+o):t}var oa=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵmod=II({type:e});static ɵinj=tu({imports:[de]})}return e})();var _e=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵmod=II({type:e});static ɵinj=tu({imports:[$i,oa,It,de]})}return e})();var xe=class{source;option;constructor(o,t){this.source=o,this.option=t}};var ca=new A$1(`mat-autocomplete-default-options`,{providedIn:`root`,factory:()=>({autoActiveFirstOption:!1,autoSelectActiveOption:!1,hideSingleSelectionIndicator:!1,requireSelection:!1,hasBackdrop:!1})});var sa=(()=>{class e{_changeDetectorRef=T(VF);_elementRef=T(Or);_defaults=T(ca);_animationsDisabled=j();_activeOptionChanges=Q.EMPTY;_keyManager;showPanel=!1;get isOpen(){return this._isOpen&&this.showPanel}_isOpen=!1;_latestOpeningTrigger;_setColor(t){this._color=t,this._changeDetectorRef.markForCheck()}_color;template;panel;options;optionGroups;ariaLabel;ariaLabelledby;displayWith=null;autoActiveFirstOption;autoSelectActiveOption;requireSelection;panelWidth;disableRipple=!1;optionSelected=new qe;opened=new qe;closed=new qe;optionActivated=new qe;set classList(t){this._classList=t,this._elementRef.nativeElement.className=``}_classList;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(t){this._hideSingleSelectionIndicator=t,this._syncParentProperties()}_hideSingleSelectionIndicator;_syncParentProperties(){if(this.options)for(let t of this.options)t._changeDetectorRef.markForCheck()}id=T(Ve).getId(`mat-autocomplete-`);inertGroups;constructor(){let t=T(D$1);this.inertGroups=t?.SAFARI||!1,this.autoActiveFirstOption=!!this._defaults.autoActiveFirstOption,this.autoSelectActiveOption=!!this._defaults.autoSelectActiveOption,this.requireSelection=!!this._defaults.requireSelection,this._hideSingleSelectionIndicator=this._defaults.hideSingleSelectionIndicator??!1}ngAfterContentInit(){this._keyManager=new l$1(this.options).withWrap().skipPredicate(this._skipPredicate),this._activeOptionChanges=this._keyManager.change.subscribe(t=>{this.isOpen&&this.optionActivated.emit({source:this,option:this.options.toArray()[t]||null})}),this._setVisibility()}ngOnDestroy(){this._keyManager?.destroy(),this._activeOptionChanges.unsubscribe()}_setScrollTop(t){this.panel&&(this.panel.nativeElement.scrollTop=t)}_getScrollTop(){return this.panel?this.panel.nativeElement.scrollTop:0}_setVisibility(){this.showPanel=!!this.options?.length,this._changeDetectorRef.markForCheck()}_emitSelectEvent(t){let n=new xe(this,t);this.optionSelected.emit(n)}_getPanelAriaLabelledby(t){if(this.ariaLabel)return null;let n=t?t+` `:``;return this.ariaLabelledby?n+this.ariaLabelledby:t}_skipPredicate(){return!1}static ɵfac=function(n){return new(n||e)};static ɵcmp=(function(){let t=[`panel`],n=[`*`];function a(r,i){if(r&1&&(Yc(0,`div`,1,0),AD(2),Kc()),r&2){let d=i.id,b=MD();zD(b._classList),vh(`mat-mdc-autocomplete-visible`,b.showPanel)(`mat-mdc-autocomplete-hidden`,!b.showPanel)(`mat-autocomplete-panel-animations-enabled`,!b._animationsDisabled)(`mat-primary`,b._color===`primary`)(`mat-accent`,b._color===`accent`)(`mat-warn`,b._color===`warn`),sh(`id`,b.id),eh(`aria-label`,b.ariaLabel||null)(`aria-labelledby`,b._getPanelAriaLabelledby(d))}}return vI({type:e,selectors:[[`mat-autocomplete`]],contentQueries:function(i,d,b){if(i&1&&dh(b,It,5)(b,ye,5),i&2){let w;OD(w=kD())&&(d.options=w),OD(w=kD())&&(d.optionGroups=w)}},viewQuery:function(i,d){if(i&1&&fh(_r,7)(t,5),i&2){let b;OD(b=kD())&&(d.template=b.first),OD(b=kD())&&(d.panel=b.first)}},hostAttrs:[1,`mat-mdc-autocomplete`],inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],displayWith:`displayWith`,autoActiveFirstOption:[2,`autoActiveFirstOption`,`autoActiveFirstOption`,BF],autoSelectActiveOption:[2,`autoSelectActiveOption`,`autoSelectActiveOption`,BF],requireSelection:[2,`requireSelection`,`requireSelection`,BF],panelWidth:`panelWidth`,disableRipple:[2,`disableRipple`,`disableRipple`,BF],classList:[0,`class`,`classList`],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,BF]},outputs:{optionSelected:`optionSelected`,opened:`opened`,closed:`closed`,optionActivated:`optionActivated`},exportAs:[`matAutocomplete`],features:[gw([{provide:ve,useExisting:e}])],ngContentSelectors:n,decls:1,vars:0,consts:[[`panel`,``],[`role`,`listbox`,1,`mat-mdc-autocomplete-panel`,`mdc-menu-surface`,`mdc-menu-surface--open`,3,`id`]],template:function(i,d){i&1&&(xD(),Wp(0,a,3,17,`ng-template`))},styles:[`div.mat-mdc-autocomplete-panel {
  width: 100%;
  max-height: 256px;
  visibility: hidden;
  transform-origin: center top;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  position: relative;
  border-radius: var(--%NS%mat-autocomplete-container-shape, var(--%NS%mat-sys-corner-extra-small));
  box-shadow: var(--%NS%mat-autocomplete-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
  background-color: var(--%NS%mat-autocomplete-background-color, var(--%NS%mat-sys-surface-container));
}
@media (forced-colors: active) {
  div.mat-mdc-autocomplete-panel {
    outline: solid 1px;
  }
}
.cdk-overlay-pane:not(.mat-mdc-autocomplete-panel-above) div.mat-mdc-autocomplete-panel {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
.mat-mdc-autocomplete-panel-above div.mat-mdc-autocomplete-panel {
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
  transform-origin: center bottom;
}
div.mat-mdc-autocomplete-panel.mat-mdc-autocomplete-visible {
  visibility: visible;
}

div.mat-mdc-autocomplete-panel.mat-mdc-autocomplete-hidden,
.cdk-overlay-pane:has(> .mat-mdc-autocomplete-hidden) {
  visibility: hidden;
  pointer-events: none;
}

@keyframes _mat-autocomplete-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
.mat-autocomplete-panel-animations-enabled {
  animation: _mat-autocomplete-enter 120ms cubic-bezier(0, 0, 0.2, 1);
}

mat-autocomplete {
  display: none;
}
`],encapsulation:2})})()}return e})();var Ra={provide:pe,useExisting:_o$1(()=>ke),multi:!0};var Fa=new A$1(`mat-autocomplete-scroll-strategy`,{providedIn:`root`,factory:()=>{let e=T(ce$1);return()=>it(e)}});var ke=(()=>{class e{_environmentInjector=T(he$1);_element=T(Or);_injector=T(ce$1);_viewContainerRef=T(Pi$1);_zone=T(ke$1);_changeDetectorRef=T(VF);_dir=T(pt,{optional:!0});_formField=T(ye$1,{optional:!0,host:!0});_viewportRuler=T(Oi$1);_scrollStrategy=T(Fa);_renderer=T(Ua);_animationsDisabled=j();_defaults=T(ca,{optional:!0});_overlayRef=null;_portal;_componentDestroyed=!1;_initialized=new J;_keydownSubscription;_outsideClickSubscription;_cleanupWindowBlur;_previousValue=null;_valueOnAttach=null;_valueOnLastKeydown=null;_positionStrategy;_manuallyFloatingLabel=!1;_closingActionsSubscription;_viewportSubscription=Q.EMPTY;_breakpointObserver=T(X$1);_handsetLandscapeSubscription=Q.EMPTY;_canOpenOnNextFocus=!0;_valueBeforeAutoSelection;_pendingAutoselectedOption=null;_closeKeyEventStream=new J;_overlayPanelClass=p$3(this._defaults?.overlayPanelClass||[]);_windowBlurHandler=()=>{this._canOpenOnNextFocus=this.panelOpen||!this._hasFocus()};_onChange=()=>{};_onTouched=()=>{};autocomplete;position=`auto`;connectedTo;autocompleteAttribute=`off`;autocompleteDisabled=!1;_aboveClass=`mat-mdc-autocomplete-panel-above`;ngAfterViewInit(){this._initialized.next(),this._initialized.complete(),this._cleanupWindowBlur=this._renderer.listen(`window`,`blur`,this._windowBlurHandler)}ngOnChanges(t){t.position&&this._positionStrategy&&(this._setStrategyPositions(this._positionStrategy),this.panelOpen&&this._overlayRef.updatePosition())}ngOnDestroy(){this._cleanupWindowBlur?.(),this._handsetLandscapeSubscription.unsubscribe(),this._viewportSubscription.unsubscribe(),this._componentDestroyed=!0,this._destroyPanel(),this._closeKeyEventStream.complete()}get panelOpen(){return this._overlayAttached&&this.autocomplete.showPanel}_overlayAttached=!1;openPanel(){this._openPanelInternal()}closePanel(){this._resetLabel(),this._overlayAttached&&(this.panelOpen&&this._zone.run(()=>{this.autocomplete.closed.emit()}),this.autocomplete._latestOpeningTrigger===this&&(this.autocomplete._isOpen=!1,this.autocomplete._latestOpeningTrigger=null),this._overlayAttached=!1,this._pendingAutoselectedOption=null,this._overlayRef&&this._overlayRef.hasAttached()&&(this._overlayRef.detach(),this._closingActionsSubscription.unsubscribe()),this._updatePanelState(),this._componentDestroyed||this._changeDetectorRef.detectChanges())}updatePosition(){this._overlayAttached&&this._overlayRef.updatePosition()}get panelClosingActions(){return wg(this.optionSelections,this.autocomplete._keyManager.tabOut.pipe(ln(()=>this._overlayAttached)),this._closeKeyEventStream,this._getOutsideClickStream(),this._overlayRef?this._overlayRef.detachments().pipe(ln(()=>this._overlayAttached)):cg()).pipe(Ne$1(t=>t instanceof Ot?t:null))}optionSelections=Ig(()=>{let t=this.autocomplete?this.autocomplete.options:null;return t?t.changes.pipe(Pg(t),Fg(()=>wg(...t.map(n=>n.onSelectionChange)))):this._initialized.pipe(Fg(()=>this.optionSelections))});get activeOption(){return this.autocomplete&&this.autocomplete._keyManager?this.autocomplete._keyManager.activeItem:null}_getOutsideClickStream(){return new S(t=>{let n=r=>{let i=R(r),d=this._formField?this._formField.getConnectedOverlayOrigin().nativeElement:null,b=this.connectedTo?this.connectedTo.elementRef.nativeElement:null;this._overlayAttached&&i!==this._element.nativeElement&&!this._hasFocus()&&(!d||!d.contains(i))&&(!b||!b.contains(i))&&this._overlayRef&&!this._overlayRef.overlayElement.contains(i)&&t.next(r)},a=[this._renderer.listen(`document`,`click`,n),this._renderer.listen(`document`,`auxclick`,n),this._renderer.listen(`document`,`touchend`,n)];return()=>{a.forEach(r=>r())}})}writeValue(t){Promise.resolve(null).then(()=>this._assignOptionValue(t))}registerOnChange(t){this._onChange=t}registerOnTouched(t){this._onTouched=t}setDisabledState(t){this._element.nativeElement.disabled=t}_handleKeydown(t){let n=t,a=n.keyCode,r=Pi(n);if(a===27&&!r&&n.preventDefault(),this._valueOnLastKeydown=this._element.nativeElement.value,this.activeOption&&a===13&&this.panelOpen&&!r)this.activeOption._selectViaInteraction(),this._resetActiveItem(),n.preventDefault();else if(this.autocomplete){let i=this.autocomplete._keyManager.activeItem,d=a===38||a===40;a===9||d&&!r&&this.panelOpen?this.autocomplete._keyManager.onKeydown(n):d&&this._canOpen()&&this._openPanelInternal(this._valueOnLastKeydown),(d||this.autocomplete._keyManager.activeItem!==i)&&(this._scrollToOption(this.autocomplete._keyManager.activeItemIndex||0),this.autocomplete.autoSelectActiveOption&&this.activeOption&&(this._pendingAutoselectedOption||(this._valueBeforeAutoSelection=this._valueOnLastKeydown),this._pendingAutoselectedOption=this.activeOption,this._assignOptionValue(this.activeOption.value)))}}_handleInput(t){let n=t.target,a=n.value;if(n.type===`number`&&(a=a==``?null:parseFloat(a)),this._previousValue!==a){if(this._previousValue=a,this._pendingAutoselectedOption=null,(!this.autocomplete||!this.autocomplete.requireSelection)&&this._onChange(a),!a)this._clearPreviousSelectedOption(null,!1);else if(this.panelOpen&&!this.autocomplete.requireSelection){let r=this.autocomplete.options?.find(i=>i.selected);if(r){let i=this._getDisplayValue(r.value);a!==i&&r.deselect(!1)}}if(this._canOpen()&&this._hasFocus()){let r=this._valueOnLastKeydown??this._element.nativeElement.value;this._valueOnLastKeydown=null,this._openPanelInternal(r)}}}_handleFocus(){this._canOpenOnNextFocus?this._canOpen()&&(this._previousValue=this._element.nativeElement.value,this._attachOverlay(this._previousValue),this._floatLabel(!0)):this._canOpenOnNextFocus=!0}_handleClick(){this._canOpen()&&!this.panelOpen&&this._openPanelInternal()}_hasFocus(){return Ee()===this._element.nativeElement}_floatLabel(t=!1){this._formField&&this._formField.floatLabel===`auto`&&(t?this._formField._animateAndLockLabel():this._formField.floatLabel=`always`,this._manuallyFloatingLabel=!0)}_resetLabel(){this._manuallyFloatingLabel&&(this._formField&&(this._formField.floatLabel=`auto`),this._manuallyFloatingLabel=!1)}_subscribeToClosingActions(){let t=new S(a=>{bv(()=>{a.next()},{injector:this._environmentInjector})}),n=this.autocomplete.options?.changes.pipe(Hg(()=>this._positionStrategy.reapplyLastPosition()),_g(0))??cg();return wg(t,n).pipe(Fg(()=>this._zone.run(()=>{let a=this.panelOpen;return this._resetActiveItem(),this._updatePanelState(),this._changeDetectorRef.detectChanges(),this.panelOpen&&this._overlayRef.updatePosition(),a!==this.panelOpen&&(this.panelOpen?this._emitOpened():this.autocomplete.closed.emit()),this.panelClosingActions})),Ct(1)).subscribe(a=>this._setValueAndClose(a))}_emitOpened(){this.autocomplete.opened.emit()}_destroyPanel(){this._overlayRef&&(this.closePanel(),this._overlayRef.dispose(),this._overlayRef=null)}_getDisplayValue(t){let n=this.autocomplete;return n&&n.displayWith?n.displayWith(t):t}_assignOptionValue(t){let n=this._getDisplayValue(t);t??this._clearPreviousSelectedOption(null,!1),this._updateNativeInputValue(n??``)}_updateNativeInputValue(t){let n=this._formField?._control;n?Yo(n.value)?n.value.set(t):n.value=t:this._element.nativeElement.value=t,this._previousValue=t}_setValueAndClose(t){let n=this.autocomplete,a=t?t.source:this._pendingAutoselectedOption;a?(this._clearPreviousSelectedOption(a),this._assignOptionValue(a.value),this._onChange(a.value),n._emitSelectEvent(a),this._element.nativeElement.focus()):n.requireSelection&&this._element.nativeElement.value!==this._valueOnAttach&&(this._clearPreviousSelectedOption(null),this._assignOptionValue(null),this._onChange(null)),this.closePanel()}_clearPreviousSelectedOption(t,n){this.autocomplete?.options?.forEach(a=>{a!==t&&a.selected&&a.deselect(n)})}_openPanelInternal(t=this._element.nativeElement.value){this._attachOverlay(t),this._floatLabel()}_attachOverlay(t){if(!this.autocomplete)return;let n=this._overlayRef;n?(this._positionStrategy.setOrigin(this._getConnectedElement()),n.updateSize({width:this._getPanelWidth()})):(this._portal=new ne$1(this.autocomplete.template,this._viewContainerRef,{id:this._formField?.getLabelId()}),n=rt$1(this._injector,this._getOverlayConfig()),this._overlayRef=n,this._viewportSubscription=this._viewportRuler.change().subscribe(()=>{this.panelOpen&&n&&n.updateSize({width:this._getPanelWidth()})}),this._handsetLandscapeSubscription=this._breakpointObserver.observe(i.HandsetLandscape).subscribe(r=>{r.matches?this._positionStrategy.withFlexibleDimensions(!0).withGrowAfterOpen(!0).withViewportMargin(8):this._positionStrategy.withFlexibleDimensions(!1).withGrowAfterOpen(!1).withViewportMargin(0)})),n&&!n.hasAttached()&&(n.attach(this._portal),this._valueOnAttach=t,this._valueOnLastKeydown=null,this._closingActionsSubscription=this._subscribeToClosingActions());let a=this.panelOpen;this.autocomplete._isOpen=this._overlayAttached=!0,this.autocomplete._latestOpeningTrigger=this,this.autocomplete._setColor(this._formField?.color),this._updatePanelState(),this.panelOpen&&a!==this.panelOpen&&this._emitOpened()}_handlePanelKeydown=t=>{(t.keyCode===27&&!Pi(t)||t.keyCode===38&&Pi(t,`altKey`))&&(this._pendingAutoselectedOption&&(this._updateNativeInputValue(this._valueBeforeAutoSelection??``),this._pendingAutoselectedOption=null),this._closeKeyEventStream.next(),this._resetActiveItem(),t.stopPropagation(),t.preventDefault())};_updatePanelState(){if(this.autocomplete._setVisibility(),this.panelOpen){let t=this._overlayRef;this._keydownSubscription||(this._keydownSubscription=t.keydownEvents().subscribe(this._handlePanelKeydown)),this._outsideClickSubscription||(this._outsideClickSubscription=t.outsidePointerEvents().subscribe())}else this._keydownSubscription?.unsubscribe(),this._outsideClickSubscription?.unsubscribe(),this._keydownSubscription=this._outsideClickSubscription=void 0}_getOverlayConfig(){return new D({positionStrategy:this._getOverlayPosition(),scrollStrategy:this._scrollStrategy(),width:this._getPanelWidth(),direction:this._dir??void 0,hasBackdrop:this._defaults?.hasBackdrop,backdropClass:this._defaults?.backdropClass||`cdk-overlay-transparent-backdrop`,panelClass:this._overlayPanelClass,disableAnimations:this._animationsDisabled})}_getOverlayPosition(){let t=nt(this._injector,this._getConnectedElement()).withFlexibleDimensions(!1).withPush(!1).withPopoverLocation(`inline`);return this._setStrategyPositions(t),this._positionStrategy=t,t}_setStrategyPositions(t){let n=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`}],a=this._aboveClass,r=[{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`,panelClass:a},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`,panelClass:a}],i;this.position===`above`?i=r:this.position===`below`?i=n:i=[...n,...r],t.withPositions(i)}_getConnectedElement(){return this.connectedTo?this.connectedTo.elementRef:this._formField?this._formField.getConnectedOverlayOrigin():this._element}_getPanelWidth(){return this.autocomplete.panelWidth||this._getHostWidth()}_getHostWidth(){return this._getConnectedElement().nativeElement.getBoundingClientRect().width}_resetActiveItem(){let t=this.autocomplete;if(t.autoActiveFirstOption){let n=-1;for(let a=0;a<t.options.length;a++)if(!t.options.get(a).disabled){n=a;break}t._keyManager.setActiveItem(n)}else t._keyManager.setActiveItem(-1)}_canOpen(){let t=this._element.nativeElement;return!t.readOnly&&!t.disabled&&!this.autocompleteDisabled}_scrollToOption(t){let n=this.autocomplete,a=na(t,n.options,n.optionGroups);if(t===0&&a===1)n._setScrollTop(0);else if(n.panel){let r=n.options.toArray()[t];if(r){let i=r._getHostElement(),d=aa(i.offsetTop,i.offsetHeight,n._getScrollTop(),n.panel.nativeElement.offsetHeight);n._setScrollTop(d)}}}static ɵfac=function(n){return new(n||e)};static ɵdir=bI({type:e,selectors:[[`input`,`matAutocomplete`,``],[`textarea`,`matAutocomplete`,``]],hostAttrs:[1,`mat-mdc-autocomplete-trigger`],hostVars:7,hostBindings:function(n,a){n&1&&ch(`focusin`,function(){return a._handleFocus()})(`blur`,function(){return a._onTouched()})(`input`,function(i){return a._handleInput(i)})(`keydown`,function(i){return a._handleKeydown(i)})(`click`,function(){return a._handleClick()}),n&2&&eh(`autocomplete`,a.autocompleteAttribute)(`role`,a.autocompleteDisabled?null:`combobox`)(`aria-autocomplete`,a.autocompleteDisabled?null:`list`)(`aria-activedescendant`,a.panelOpen&&a.activeOption?a.activeOption.id:null)(`aria-expanded`,a.autocompleteDisabled?null:a.panelOpen.toString())(`aria-controls`,a.autocompleteDisabled||!a.panelOpen?null:a.autocomplete?.id)(`aria-haspopup`,a.autocompleteDisabled?null:`listbox`)},inputs:{autocomplete:[0,`matAutocomplete`,`autocomplete`],position:[0,`matAutocompletePosition`,`position`],connectedTo:[0,`matAutocompleteConnectedTo`,`connectedTo`],autocompleteAttribute:[0,`autocomplete`,`autocompleteAttribute`],autocompleteDisabled:[2,`matAutocompleteDisabled`,`autocompleteDisabled`,BF]},exportAs:[`matAutocompleteTrigger`],features:[gw([Ra]),Gm]})}return e})();var la=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵmod=II({type:e});static ɵinj=tu({imports:[te$1,_e,xe$1,_e,de]})}return e})();var Dt=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵmod=II({type:e});static ɵinj=tu({imports:[Ae,An,de]})}return e})();var Va=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵcmp=vI({type:e,selectors:[[`ng-component`]],hostAttrs:[`cdk-text-field-style-loader`,``],decls:0,vars:0,template:function(n,a){},styles:[`textarea.cdk-textarea-autosize {
  resize: none;
}

textarea.cdk-textarea-autosize-measuring {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: auto !important;
  overflow: hidden !important;
}

textarea.cdk-textarea-autosize-measuring-firefox {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: 0 !important;
}

@keyframes cdk-text-field-autofill-start { /*!*/ }
@keyframes cdk-text-field-autofill-end { /*!*/ }
.cdk-text-field-autofill-monitored:-webkit-autofill {
  animation: cdk-text-field-autofill-start 0s 1ms;
}

.cdk-text-field-autofill-monitored:not(:-webkit-autofill) {
  animation: cdk-text-field-autofill-end 0s 1ms;
}
`],encapsulation:2})}return e})();var Ya={passive:!0};var ma=(()=>{class e{_platform=T(D$1);_ngZone=T(ke$1);_renderer=T(Nr).createRenderer(null,null);_styleLoader=T(ae);_monitoredElements=/* @__PURE__ */ new Map;monitor(t){if(!this._platform.isBrowser)return wt;this._styleLoader.load(Va);let n=y(t),a=this._monitoredElements.get(n);if(a)return a.subject;let r=new J,i=`cdk-text-field-autofilled`,d=w=>{w.animationName===`cdk-text-field-autofill-start`&&!n.classList.contains(i)?(n.classList.add(i),this._ngZone.run(()=>r.next({target:w.target,isAutofilled:!0}))):w.animationName===`cdk-text-field-autofill-end`&&n.classList.contains(i)&&(n.classList.remove(i),this._ngZone.run(()=>r.next({target:w.target,isAutofilled:!1})))},b=this._ngZone.runOutsideAngular(()=>(n.classList.add(`cdk-text-field-autofill-monitored`),this._renderer.listen(n,`animationstart`,d,Ya)));return this._monitoredElements.set(n,{subject:r,unlisten:b}),r}stopMonitoring(t){let n=y(t),a=this._monitoredElements.get(n);a&&(a.unlisten(),a.subject.complete(),n.classList.remove(`cdk-text-field-autofill-monitored`),n.classList.remove(`cdk-text-field-autofilled`),this._monitoredElements.delete(n))}ngOnDestroy(){this._monitoredElements.forEach((t,n)=>this.stopMonitoring(n))}static ɵfac=function(n){return new(n||e)};static ɵprov=Rr({token:e,factory:e.ɵfac})}return e})();var da=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵmod=II({type:e});static ɵinj=tu({})}return e})();var pa=new A$1(`MAT_INPUT_VALUE_ACCESSOR`);var Ha=[`button`,`checkbox`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`];var ja=new A$1(`MAT_INPUT_CONFIG`);var ba=(()=>{class e{_elementRef=T(Or);_platform=T(D$1);ngControl=T(m,{optional:!0,self:!0});_autofillMonitor=T(ma);_ngZone=T(ke$1);_formField=T(ye$1,{optional:!0});_renderer=T(Ua);_uid=T(Ve).getId(`mat-input-`);_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=T(ja,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new J;controlType=`mat-input`;autofilled=!1;get disabled(){return this._disabled}set disabled(t){this._disabled=Mi(t),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(t){this._id=t||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(ue$1.required)??!1}set required(t){this._required=Mi(t)}_required;get type(){return this._type}set type(t){this._type=t||`text`,this._validateType(),!this._isTextarea&&d().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type=`text`;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(t){this._errorStateTracker.matcher=t}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(t){t!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(t):this._inputValueAccessor.value=t,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(t){this._readonly=Mi(t)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(t){this._errorStateTracker.errorState=t}_neverEmptyInputTypes=[`date`,`datetime`,`datetime-local`,`month`,`time`,`week`].filter(t=>d().has(t));constructor(){let t=T(Gt,{optional:!0}),n=T(Ut,{optional:!0}),a=T(Oi),r=T(pa,{optional:!0,self:!0}),i=T(It$1,{optional:!0,self:!0}),d=this._elementRef.nativeElement,b=d.nodeName.toLowerCase();r?Zo(r.value)?this._signalBasedValueAccessor=r:this._inputValueAccessor=r:this._inputValueAccessor=d,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(d,`keyup`,this._iOSKeyupListener)}),this._errorStateTracker=new Li(a,i||this.ngControl,n,t,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=b===`select`,this._isTextarea=b===`textarea`,this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=d.multiple?`mat-native-select-multiple`:`mat-native-select`),this._signalBasedValueAccessor&&Zu(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(t=>{this.autofilled=t.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(t){this._elementRef.nativeElement.focus(t)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(t){if(t!==this.focused){if(!this._isNativeSelect&&t&&this.disabled&&this.disabledInteractive){let n=this._elementRef.nativeElement;n.type===`number`?(n.type=`text`,n.setSelectionRange(0,0),n.type=`number`):n.setSelectionRange(0,0)}this.focused=t,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let t=this._elementRef.nativeElement.value;this._previousNativeValue!==t&&(this._previousNativeValue=t,this.stateChanges.next())}_dirtyCheckPlaceholder(){let t=this._getPlaceholder();if(t!==this._previousPlaceholder){let n=this._elementRef.nativeElement;this._previousPlaceholder=t,t?n.setAttribute(`placeholder`,t):n.removeAttribute(`placeholder`)}}_getPlaceholder(){return this.placeholder||null}_validateType(){Ha.indexOf(this._type)}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let t=this._elementRef.nativeElement.validity;return t&&t.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let t=this._elementRef.nativeElement,n=t.options[0];return this.focused||t.multiple||!this.empty||!!(t.selectedIndex>-1&&n&&n.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(t){let n=this._elementRef.nativeElement;t.length?n.setAttribute(`aria-describedby`,t.join(` `)):n.removeAttribute(`aria-describedby`)}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let t=this._elementRef.nativeElement;return this._isNativeSelect&&(t.multiple||t.size>1)}_iOSKeyupListener=t=>{let n=t.target;!n.value&&n.selectionStart===0&&n.selectionEnd===0&&(n.setSelectionRange(1,1),n.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?`true`:null}static ɵfac=function(n){return new(n||e)};static ɵdir=bI({type:e,selectors:[[`input`,`matInput`,``],[`textarea`,`matInput`,``],[`select`,`matNativeControl`,``],[`input`,`matNativeControl`,``],[`textarea`,`matNativeControl`,``]],hostAttrs:[1,`mat-mdc-input-element`],hostVars:21,hostBindings:function(n,a){n&1&&ch(`focus`,function(){return a._focusChanged(!0)})(`blur`,function(){return a._focusChanged(!1)})(`input`,function(){return a._onInput()}),n&2&&(sh(`id`,a.id)(`disabled`,a.disabled&&!a.disabledInteractive)(`required`,a.required),eh(`name`,a.name||null)(`readonly`,a._getReadonlyAttribute())(`aria-disabled`,a.disabled&&a.disabledInteractive?`true`:null)(`aria-invalid`,a.empty&&a.required?null:a.errorState)(`aria-required`,a.required)(`id`,a.id),vh(`mat-input-server`,a._isServer)(`mat-mdc-form-field-textarea-control`,a._isInFormField&&a._isTextarea)(`mat-mdc-form-field-input-control`,a._isInFormField)(`mat-mdc-input-disabled-interactive`,a.disabledInteractive)(`mdc-text-field__input`,a._isInFormField)(`mat-mdc-native-select-inline`,a._isInlineSelect()))},inputs:{disabled:`disabled`,id:`id`,placeholder:`placeholder`,name:`name`,required:`required`,type:`type`,errorStateMatcher:`errorStateMatcher`,userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],value:`value`,readonly:`readonly`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,BF]},exportAs:[`matInput`],features:[gw([{provide:be,useExisting:e}]),Gm]})}return e})();var ua=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵmod=II({type:e});static ɵinj=tu({imports:[Dt,Dt,da,de]})}return e})();var ha={add:`M11 13H5V11H11V5H13V11H19V13H13V19H11V13Z`,arrow_drop_down:`M12 15L7 10H17L12 15Z`,check:`M9.55001 18L3.85001 12.3L5.27501 10.875L9.55001 15.15L18.725 5.97501L20.15 7.40001L9.55001 18Z`,check_small:`M10 16.4L6 12.4L7.4 11L10 13.6L16.6 7L18 8.4L10 16.4Z`,close:`M6.4 19L5 17.6L10.6 12L5 6.4L6.4 5L12 10.6L17.6 5L19 6.4L13.4 12L19 17.6L17.6 19L12 13.4L6.4 19Z`,error:`M12 17C12.2833 17 12.5208 16.9042 12.7125 16.7125C12.9042 16.5208 13 16.2833 13 16C13 15.7167 12.9042 15.4792 12.7125 15.2875C12.5208 15.0958 12.2833 15 12 15C11.7167 15 11.4792 15.0958 11.2875 15.2875C11.0958 15.4792 11 15.7167 11 16C11 16.2833 11.0958 16.5208 11.2875 16.7125C11.4792 16.9042 11.7167 17 12 17ZM11 13H13V7H11V13ZM12 22C10.6167 22 9.31667 21.7375 8.1 21.2125C6.88333 20.6875 5.825 19.975 4.925 19.075C4.025 18.175 3.3125 17.1167 2.7875 15.9C2.2625 14.6833 2 13.3833 2 12C2 10.6167 2.2625 9.31667 2.7875 8.1C3.3125 6.88333 4.025 5.825 4.925 4.925C5.825 4.025 6.88333 3.3125 8.1 2.7875C9.31667 2.2625 10.6167 2 12 2C13.3833 2 14.6833 2.2625 15.9 2.7875C17.1167 3.3125 18.175 4.025 19.075 4.925C19.975 5.825 20.6875 6.88333 21.2125 8.1C21.7375 9.31667 22 10.6167 22 12C22 13.3833 21.7375 14.6833 21.2125 15.9C20.6875 17.1167 19.975 18.175 19.075 19.075C18.175 19.975 17.1167 20.6875 15.9 21.2125C14.6833 21.7375 13.3833 22 12 22Z`,image:`M5 21C4.45 21 3.97917 20.8042 3.5875 20.4125C3.19583 20.0208 3 19.55 3 19V5C3 4.45 3.19583 3.97917 3.5875 3.5875C3.97917 3.19583 4.45 3 5 3H19C19.55 3 20.0208 3.19583 20.4125 3.5875C20.8042 3.97917 21 4.45 21 5V19C21 19.55 20.8042 20.0208 20.4125 20.4125C20.0208 20.8042 19.55 21 19 21H5ZM6 17H18L14.25 12L11.25 16L9 13L6 17Z`,keyboard_arrow_down:`M12 15.4L6 9.4L7.4 8L12 12.6L16.6 8L18 9.4L12 15.4Z`,location_on:`M12 12C12.55 12 13.0208 11.8042 13.4125 11.4125C13.8042 11.0208 14 10.55 14 10C14 9.45 13.8042 8.97917 13.4125 8.5875C13.0208 8.19583 12.55 8 12 8C11.45 8 10.9792 8.19583 10.5875 8.5875C10.1958 8.97917 10 9.45 10 10C10 10.55 10.1958 11.0208 10.5875 11.4125C10.9792 11.8042 11.45 12 12 12ZM12 19.35C14.0333 17.4833 15.5417 15.7875 16.525 14.2625C17.5083 12.7375 18 11.3833 18 10.2C18 8.38333 17.4208 6.89583 16.2625 5.7375C15.1042 4.57917 13.6833 4 12 4C10.3167 4 8.89583 4.57917 7.7375 5.7375C6.57917 6.89583 6 8.38333 6 10.2C6 11.3833 6.49167 12.7375 7.475 14.2625C8.45833 15.7875 9.96667 17.4833 12 19.35ZM12 22C9.31667 19.7167 7.3125 17.5958 5.9875 15.6375C4.6625 13.6792 4 11.8667 4 10.2C4 7.7 4.80417 5.70833 6.4125 4.225C8.02083 2.74167 9.88333 2 12 2C14.1167 2 15.9792 2.74167 17.5875 4.225C19.1958 5.70833 20 7.7 20 10.2C20 11.8667 19.3375 13.6792 18.0125 15.6375C16.6875 17.5958 14.6833 19.7167 12 22Z`,more_vert:`M12 20C11.45 20 10.9792 19.8042 10.5875 19.4125C10.1958 19.0208 10 18.55 10 18C10 17.45 10.1958 16.9792 10.5875 16.5875C10.9792 16.1958 11.45 16 12 16C12.55 16 13.0208 16.1958 13.4125 16.5875C13.8042 16.9792 14 17.45 14 18C14 18.55 13.8042 19.0208 13.4125 19.4125C13.0208 19.8042 12.55 20 12 20ZM12 14C11.45 14 10.9792 13.8042 10.5875 13.4125C10.1958 13.0208 10 12.55 10 12C10 11.45 10.1958 10.9792 10.5875 10.5875C10.9792 10.1958 11.45 10 12 10C12.55 10 13.0208 10.1958 13.4125 10.5875C13.8042 10.9792 14 11.45 14 12C14 12.55 13.8042 13.0208 13.4125 13.4125C13.0208 13.8042 12.55 14 12 14ZM12 8C11.45 8 10.9792 7.80417 10.5875 7.4125C10.1958 7.02083 10 6.55 10 6C10 5.45 10.1958 4.97917 10.5875 4.5875C10.9792 4.19583 11.45 4 12 4C12.55 4 13.0208 4.19583 13.4125 4.5875C13.8042 4.97917 14 5.45 14 6C14 6.55 13.8042 7.02083 13.4125 7.4125C13.0208 7.80417 12.55 8 12 8Z`,notifications:`M4 19V17H6V10C6 8.61667 6.41667 7.39167 7.25 6.325C8.08333 5.24167 9.16667 4.53333 10.5 4.2V3.5C10.5 3.08333 10.6417 2.73333 10.925 2.45C11.225 2.15 11.5833 2 12 2C12.4167 2 12.7667 2.15 13.05 2.45C13.35 2.73333 13.5 3.08333 13.5 3.5V4.2C14.8333 4.53333 15.9167 5.24167 16.75 6.325C17.5833 7.39167 18 8.61667 18 10V17H20V19H4ZM12 22C11.45 22 10.975 21.8083 10.575 21.425C10.1917 21.025 10 20.55 10 20H14C14 20.55 13.8 21.025 13.4 21.425C13.0167 21.8083 12.55 22 12 22ZM8 17H16V10C16 8.9 15.6083 7.95833 14.825 7.175C14.0417 6.39167 13.1 6 12 6C10.9 6 9.95833 6.39167 9.175 7.175C8.39167 7.95833 8 8.9 8 10V17Z`,search:`M19.6 21L13.3 14.7C12.8 15.1 12.225 15.4167 11.575 15.65C10.925 15.8833 10.2333 16 9.5 16C7.68333 16 6.14583 15.3708 4.8875 14.1125C3.62917 12.8542 3 11.3167 3 9.5C3 7.68333 3.62917 6.14583 4.8875 4.8875C6.14583 3.62917 7.68333 3 9.5 3C11.3167 3 12.8542 3.62917 14.1125 4.8875C15.3708 6.14583 16 7.68333 16 9.5C16 10.2333 15.8833 10.925 15.65 11.575C15.4167 12.225 15.1 12.8 14.7 13.3L21 19.6L19.6 21ZM9.5 14C10.75 14 11.8125 13.5625 12.6875 12.6875C13.5625 11.8125 14 10.75 14 9.5C14 8.25 13.5625 7.1875 12.6875 6.3125C11.8125 5.4375 10.75 5 9.5 5C8.25 5 7.1875 5.4375 6.3125 6.3125C5.4375 7.1875 5 8.25 5 9.5C5 10.75 5.4375 11.8125 6.3125 12.6875C7.1875 13.5625 8.25 14 9.5 14Z`,upload:`M11 16V7.85L8.4 10.45L7 9L12 4L17 9L15.6 10.45L13 7.85V16H11ZM6 20C5.45 20 4.97917 19.8042 4.5875 19.4125C4.19583 19.0208 4 18.55 4 18V15H6V18H18V15H20V18C20 18.55 19.8042 19.0208 19.4125 19.4125C19.0208 19.8042 18.55 20 18 20H6Z`};var Et=class e{unIcon=RF.required();path=xw(()=>ha[this.unIcon()]);static ɵfac=function(t){return new(t||e)};static ɵcmp=vI({type:e,selectors:[[`mat-icon`,`unIcon`,``]],hostAttrs:[`aria-hidden`,`true`,1,`mat-icon`],inputs:{unIcon:[1,`unIcon`]},decls:2,vars:1,consts:[[`viewBox`,`0 0 24 24`,`width`,`100%`,`height`,`100%`,`focusable`,`false`]],template:function(t,n){t&1&&(Fu(),Yc(0,`svg`,0),rh(1,`path`),Kc()),t&2&&(Uv(),eh(`d`,n.path()))},styles:[`[_nghost-%COMP%]{display:inline-block;flex-shrink:0;width:24px;height:24px;overflow:hidden;fill:currentColor}svg[_ngcontent-%COMP%]{display:block}`]})};var qa=(e,o)=>o.space.id;var Ka=(e,o)=>o.label;function Wa(e,o){if(e&1&&(bi(0,`mat-option`,8),ow(1),Zc()),e&2){let t=o.$implicit;yh(`padding-inline-start`,16+t.depth*16,`px`),th(`value`,t.space),Uv(),Ch(t.space.name)}}function Za(e,o){if(e&1){let t=_D();bi(0,`mat-chip-option`,14),ch(`selectionChange`,function(a){let r=Tu(t).$implicit,i=MD();return _u(i.toggle(r.key,a.selected))}),bi(1,`span`,15),ow(2),Zc()()}if(e&2){let t=o.$implicit,n=MD();th(`disabled`,!t.key)(`selected`,!!t.key&&n.filter()[t.key]),Uv(2),Ch(t.key?n.text(t.label):t.label)}}var Qa=e=>e?[e.parentName,e.name].filter(Boolean).join(` · `):``;var fa=(e,o,t=0)=>e.flatMap(n=>{let a=fa(n.children,o,t+1);return a.length||n.name.toLowerCase().includes(o)?[{space:n,depth:t},...a]:[]});var ee=class e{spaces=RF.required();filter=OF.required();formatter=T(p);abilities=[{key:`book`,label:`DISPLAYS.ABILITY.BOOK`},{key:`stop`,label:`DISPLAYS.ABILITY.STOP`},{key:`checkIn`,label:`DISPLAYS.ABILITY.CHECKIN`},{key:`qr`,label:`DISPLAYS.ABILITY.CHECKIN_QR`},{key:null,label:`URL`},{key:null,label:`Private`}];query=zo(null);fieldText=xw(()=>this.query()??Qa(this.filter().space));options=xw(()=>fa(this.spaces(),(this.query()??``).trim().toLowerCase()));text(o){return this.formatter.format(o)}search(o){this.query.set(o)}endSearch(){this.query.set(null)}choose(o){this.query.set(null),this.filter.update(t=>s$1(r$1({},t),{space:o}))}toggle(o,t){o&&this.filter.update(n=>s$1(r$1({},n),{[o]:t}))}static ɵfac=function(t){return new(t||e)};static ɵcmp=vI({type:e,selectors:[[`un-displays-filters`]],inputs:{spaces:[1,`spaces`],filter:[1,`filter`]},outputs:{filter:`filterChange`},decls:21,vars:8,consts:[[`field`,``,`trigger`,`matAutocompleteTrigger`],[`panel`,`matAutocomplete`],[`appearance`,`outline`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,1,`space`],[`matInput`,``,`type`,`text`,`autocomplete`,`off`,3,`input`,`matAutocomplete`,`placeholder`,`value`],[`matSuffix`,``,1,`open`],[`matIconButton`,``,`type`,`button`,`tabindex`,`-1`,3,`click`],[`unIcon`,`arrow_drop_down`],[3,`optionSelected`,`closed`],[3,`value`],[3,`value`,`padding-inline-start`],[1,`abilities`],[`id`,`displays-abilities`,1,`caption`],[`multiple`,``,`aria-labelledby`,`displays-abilities`],[3,`disabled`,`selected`],[3,`selectionChange`,`disabled`,`selected`],[1,`label`]],template:function(t,n){if(t&1){let a=_D();bi(0,`mat-form-field`,2)(1,`mat-label`),ow(2),Zc(),bi(3,`input`,3,0),ch(`input`,function(){Tu(a);let i=PD(4);return _u(n.search(i.value))}),Zc(),bi(6,`span`,4)(7,`button`,5),ch(`click`,function(i){Tu(a);let d=PD(4),b=PD(5);return i.stopPropagation(),d.focus(),_u(b.openPanel())}),nh(8,`mat-icon`,6),Zc()(),bi(9,`mat-autocomplete`,7,1),ch(`optionSelected`,function(i){return n.choose(i.option.value)})(`closed`,function(){Tu(a);let i=PD(4);return n.endSearch(),_u(i.value=n.fieldText())}),bi(11,`mat-option`,8),ow(12),Zc(),ED(13,Wa,2,4,`mat-option`,9,qa),Zc()(),bi(15,`div`,10)(16,`span`,11),ow(17),Zc(),bi(18,`mat-chip-listbox`,12),ED(19,Za,3,3,`mat-chip-option`,13,Ka),Zc()()}if(t&2){let a=PD(10);Uv(2),Ch(n.text(`DISPLAYS.FILTER_SPACE`)),Uv(),th(`matAutocomplete`,a)(`placeholder`,n.text(`DISPLAYS.FILTER_SPACE_PLACEHOLDER`))(`value`,n.fieldText()),Uv(4),eh(`aria-label`,n.text(`DISPLAYS.PORT.OPEN_SPACES`)),Uv(4),th(`value`,null),Uv(),Ch(n.text(`DISPLAYS.FILTER_SPACE_PLACEHOLDER`)),Uv(),ID(n.options()),Uv(4),Ch(n.text(`DISPLAYS.FILTER_ABILITIES`)),Uv(2),ID(n.abilities)}},dependencies:[la,sa,It,ke,ga$1,Ie,Ce$1,Dt,An,Bi,Tn,he,ua,ba,Et],styles:[`[_nghost-%COMP%]{display:flex;flex-wrap:wrap;align-items:flex-end;gap:16px 24px}.space[_ngcontent-%COMP%]{width:416px;max-width:100%}.open[_ngcontent-%COMP%]{margin:0 4px}.abilities[_ngcontent-%COMP%]{display:flex;min-width:0;flex-direction:column;gap:6px}.caption[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);letter-spacing:var(--%NS%mat-sys-body-small-tracking)}.abilities[_ngcontent-%COMP%]   mat-chip-listbox[_ngcontent-%COMP%]{margin-left:8px}.abilities[_ngcontent-%COMP%]   mat-chip-option[_ngcontent-%COMP%]{--%NS%mat-chip-container-height: 56px;margin:0 6px 0 0}.label[_ngcontent-%COMP%]{padding:0 8px}@media(max-width:1199px){.abilities[_ngcontent-%COMP%]   mat-chip-option[_ngcontent-%COMP%]{--%NS%mat-chip-container-height: 40px;margin-bottom:6px}.label[_ngcontent-%COMP%]{padding:0}}`]})};var ga={phase:`idle`,value:null,error:null};var Tt=class e{api=T(gt);session=T(Se);owner=zo(null);displayList=this.resource(o=>this.api.displays(o));spaceTree=this.resource(o=>this.api.spaces(o));owned=xw(()=>this.owner()!==null&&this.owner()===this.admission());displays=xw(()=>this.owned()?this.displayList.state():ga);spaces=xw(()=>this.owned()?this.spaceTree.state():ga);constructor(){let o=this.session.registerCleanup(()=>this.close());Zu(()=>{this.owned()||Ph(()=>this.close())}),T(ge).onDestroy(()=>{o(),this.owner.set(null),this.displayList.destroy(),this.spaceTree.destroy()})}open(){this.reload(),this.spaceTree.reload(void 0)}reload(){let o=this.admission();return o!==this.owner()&&this.close(),this.owner.set(o),this.displayList.reload(void 0)}close(){this.owner.set(null),this.displayList.invalidate(),this.spaceTree.invalidate()}resource(o){return new c({scope:()=>this.scope(),queryKey:()=>``,overlap:`replace`,load:(t,n)=>o(n)})}admission(){let o=this.session.state();if(o.status!==`authenticated`||!this.api.canRead())return null;let{apiOrigin:t,tenant:n,companyId:a,userId:r,epoch:i}=o.context;return JSON.stringify([t,n,a,r,i,o.user.role])}scope(){let o=this.session.state();return o.status===`authenticated`&&this.owner()===this.admission()?o.context:null}static ɵfac=function(t){return new(t||e)};static ɵprov=le({token:e,factory:e.ɵfac})};var va=(()=>{class e{labelPosition=`after`;static ɵfac=function(n){return new(n||e)};static ɵcmp=(function(){return vI({type:e,selectors:[[``,`mat-internal-form-field`,``]],hostAttrs:[1,`mdc-form-field`,`mat-internal-form-field`],hostVars:2,hostBindings:function(a,r){a&2&&vh(`mdc-form-field--align-end`,r.labelPosition===`before`)},inputs:{labelPosition:`labelPosition`},ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,r){a&1&&(xD(),AD(0))},styles:[`.mat-internal-form-field {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}
.mat-internal-form-field > label, .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
  order: 0;
}
[dir=rtl] .mat-internal-form-field > label, [dir=rtl] .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
}

.mdc-form-field--align-end > label, .mdc-form-field--align-end > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
  order: -1;
}
[dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end label, [dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
}
`],encapsulation:2})})()}return e})();var Ce={color:`accent`,clickAction:`check-indeterminate`,disabledInteractive:!1};var Xa=new A$1(`mat-checkbox-default-options`,{providedIn:`root`,factory:()=>Ce});var P=(function(e){return e[e.Init=0]=`Init`,e[e.Checked=1]=`Checked`,e[e.Unchecked=2]=`Unchecked`,e[e.Indeterminate=3]=`Indeterminate`,e})(P||{});var we=class{source;checked};var ya=(()=>{class e{_elementRef=T(Or);_changeDetectorRef=T(VF);_ngZone=T(ke$1);_animationsDisabled=j();_options=T(Xa,{optional:!0});_injector=T(ce$1);_signalFormField=null;focus(){this._inputElement.nativeElement.focus()}_createChangeEvent(t){let n=new we;return n.source=this,n.checked=t,n}_getAnimationTargetElement(){return this._inputElement?.nativeElement}_animationClasses={uncheckedToChecked:`mdc-checkbox--anim-unchecked-checked`,uncheckedToIndeterminate:`mdc-checkbox--anim-unchecked-indeterminate`,checkedToUnchecked:`mdc-checkbox--anim-checked-unchecked`,checkedToIndeterminate:`mdc-checkbox--anim-checked-indeterminate`,indeterminateToChecked:`mdc-checkbox--anim-indeterminate-checked`,indeterminateToUnchecked:`mdc-checkbox--anim-indeterminate-unchecked`};ariaLabel=``;ariaLabelledby=null;ariaDescribedby;ariaExpanded;ariaControls;ariaOwns;_uniqueId;id;get inputId(){return`${this.id||this._uniqueId}-input`}required=!1;labelPosition=`after`;name=null;change=new qe;indeterminateChange=new qe;value;disableRipple=!1;_inputElement;tabIndex;color;disabledInteractive;_onTouched=()=>{};_currentAnimationClass=``;_currentCheckState=P.Init;_controlValueAccessorChangeFn=()=>{};_validatorChangeFn=()=>{};constructor(){T(ae).load(qt);let t=T(new jh(`tabindex`),{optional:!0});this._options=this._options||Ce,this.color=this._options.color||Ce.color,this.tabIndex=t==null?0:parseInt(t)||0,this.id=this._uniqueId=T(Ve).getId(`mat-mdc-checkbox-`),this.disabledInteractive=this._options?.disabledInteractive??!1}ngOnChanges(t){t.required&&this._validatorChangeFn()}ngOnInit(){this._signalFormField=this._injector.get(It$1,void 0,{optional:!0,self:!0})}ngAfterViewInit(){this._syncIndeterminate(this.indeterminate)}get checked(){return this._checked}set checked(t){t!=this.checked&&(this._checked=t,this._changeDetectorRef.markForCheck())}_checked=!1;get disabled(){return this._disabled}set disabled(t){t!==this.disabled&&(this._disabled=t,this._changeDetectorRef.markForCheck())}_disabled=!1;get indeterminate(){return this._indeterminate()}set indeterminate(t){let n=t!=this._indeterminate();this._indeterminate.set(t),n&&(t?this._transitionCheckState(P.Indeterminate):this._transitionCheckState(this.checked?P.Checked:P.Unchecked),this.indeterminateChange.emit(t)),this._syncIndeterminate(t)}_indeterminate=zo(!1);_isRippleDisabled(){return this.disableRipple||this.disabled}_onLabelTextChange(){this._changeDetectorRef.detectChanges()}writeValue(t){this.checked=!!t}registerOnChange(t){this._controlValueAccessorChangeFn=t}registerOnTouched(t){this._onTouched=t}setDisabledState(t){this.disabled=t}validate(t){return this.required&&t.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(t){this._validatorChangeFn=t}_transitionCheckState(t){let n=this._currentCheckState,a=this._getAnimationTargetElement();if(!(n===t||!a)&&(this._currentAnimationClass&&a.classList.remove(this._currentAnimationClass),this._currentAnimationClass=this._getAnimationClassForCheckStateTransition(n,t),this._currentCheckState=t,this._currentAnimationClass.length>0)){a.classList.add(this._currentAnimationClass);let r=this._currentAnimationClass;this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{a.classList.remove(r)},1e3)})}}_emitChangeEvent(){this._controlValueAccessorChangeFn(this.checked),this.change.emit(this._createChangeEvent(this.checked)),this._inputElement&&(this._inputElement.nativeElement.checked=this.checked)}toggle(){this.checked=!this.checked,this._controlValueAccessorChangeFn(this.checked)}_handleInputClick(){let t=this._options?.clickAction;!this.disabled&&t!==`noop`?(this.indeterminate&&t!==`check`&&Promise.resolve().then(()=>{this._indeterminate.set(!1),this.indeterminateChange.emit(!1)}),this._checked=!this._checked,this._transitionCheckState(this._checked?P.Checked:P.Unchecked),this._emitChangeEvent()):(this.disabled&&this.disabledInteractive||!this.disabled&&t===`noop`)&&(this._inputElement.nativeElement.checked=this.checked,this._inputElement.nativeElement.indeterminate=this.indeterminate)}_onInteractionEvent(t){t.stopPropagation()}_onBlur(){Promise.resolve().then(()=>{this._onTouched(),this._changeDetectorRef.markForCheck()})}_getAnimationClassForCheckStateTransition(t,n){if(this._animationsDisabled)return``;switch(t){case P.Init:if(n===P.Checked)return this._animationClasses.uncheckedToChecked;if(n==P.Indeterminate)return this._checked?this._animationClasses.checkedToIndeterminate:this._animationClasses.uncheckedToIndeterminate;break;case P.Unchecked:return n===P.Checked?this._animationClasses.uncheckedToChecked:this._animationClasses.uncheckedToIndeterminate;case P.Checked:return n===P.Unchecked?this._animationClasses.checkedToUnchecked:this._animationClasses.checkedToIndeterminate;case P.Indeterminate:return n===P.Checked?this._animationClasses.indeterminateToChecked:this._animationClasses.indeterminateToUnchecked}return``}_syncIndeterminate(t){let n=this._inputElement;n&&(n.nativeElement.indeterminate=t)}_onInputClick(){this._handleInputClick()}_preventBubblingFromLabel(t){t.target&&this._inputElement&&t.target!==this._inputElement.nativeElement&&t.stopPropagation()}static ɵfac=function(n){return new(n||e)};static ɵcmp=(function(){let t=[`input`];return vI({type:e,selectors:[[`mat-checkbox`]],viewQuery:function(r,i){if(r&1&&fh(t,5),r&2){let d;OD(d=kD())&&(i._inputElement=d.first)}},hostAttrs:[1,`mat-mdc-checkbox`],hostVars:16,hostBindings:function(r,i){r&2&&(sh(`id`,i.id),eh(`tabindex`,null)(`aria-label`,null)(`aria-labelledby`,null),zD(i.color?`mat-`+i.color:`mat-accent`),vh(`_mat-animation-noopable`,i._animationsDisabled)(`mdc-checkbox--disabled`,i.disabled)(`mat-mdc-checkbox-disabled`,i.disabled)(`mat-mdc-checkbox-checked`,i.checked)(`mat-mdc-checkbox-disabled-interactive`,i.disabledInteractive))},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],ariaExpanded:[2,`aria-expanded`,`ariaExpanded`,BF],ariaControls:[0,`aria-controls`,`ariaControls`],ariaOwns:[0,`aria-owns`,`ariaOwns`],id:`id`,required:[2,`required`,`required`,BF],labelPosition:`labelPosition`,name:`name`,value:`value`,disableRipple:[2,`disableRipple`,`disableRipple`,BF],tabIndex:[2,`tabIndex`,`tabIndex`,a=>a==null?void 0:$F(a)],color:`color`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,BF],checked:[2,`checked`,`checked`,BF],disabled:[2,`disabled`,`disabled`,BF],indeterminate:[2,`indeterminate`,`indeterminate`,BF]},outputs:{change:`change`,indeterminateChange:`indeterminateChange`},exportAs:[`matCheckbox`],features:[gw([{provide:pe,useExisting:_o$1(()=>e),multi:!0},{provide:x,useExisting:e,multi:!0}]),Gm],ngContentSelectors:[`*`],decls:15,vars:23,consts:[[`checkbox`,``],[`input`,``],[`label`,``],[`mat-internal-form-field`,``,3,`click`,`labelPosition`,`for`],[1,`mdc-checkbox`],[`aria-hidden`,`true`,1,`mat-mdc-checkbox-touch-target`],[`type`,`checkbox`,1,`mdc-checkbox__native-control`,3,`blur`,`click`,`change`,`checked`,`indeterminate`,`disabled`,`id`,`required`,`tabIndex`],[`aria-hidden`,`true`,1,`mdc-checkbox__ripple`],[`aria-hidden`,`true`,1,`mdc-checkbox__background`],[`focusable`,`false`,`viewBox`,`0 0 24 24`,1,`mdc-checkbox__checkmark`],[`fill`,`none`,`d`,`M1.73,12.91 8.1,19.28 22.79,4.59`,1,`mdc-checkbox__checkmark-path`],[1,`mdc-checkbox__mixedmark`],[`mat-ripple`,``,`aria-hidden`,`true`,1,`mat-mdc-checkbox-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mat-internal-form-field-label`,`mdc-label`]],template:function(r,i){if(r&1&&(xD(),bi(0,`label`,3),ch(`click`,function(b){return i._preventBubblingFromLabel(b)}),bi(1,`span`,4,0),nh(3,`span`,5),bi(4,`input`,6,1),ch(`blur`,function(){return i._onBlur()})(`click`,function(){return i._onInputClick()})(`change`,function(b){return i._onInteractionEvent(b)}),Zc(),nh(6,`span`,7),bi(7,`span`,8),Fu(),bi(8,`svg`,9),nh(9,`path`,10),Zc(),ju(),nh(10,`span`,11),Zc(),nh(11,`span`,12),Zc(),bi(12,`span`,13,2),AD(14),Zc()()),r&2){let d=PD(2);th(`labelPosition`,i.labelPosition)(`for`,i.inputId),Uv(4),vh(`mdc-checkbox--selected`,i.checked),th(`checked`,i.checked)(`indeterminate`,i.indeterminate)(`disabled`,i.disabled&&!i.disabledInteractive)(`id`,i.inputId)(`required`,i.required)(`tabIndex`,i.disabled&&!i.disabledInteractive?-1:i.tabIndex),eh(`aria-label`,i.ariaLabel||null)(`aria-labelledby`,i.ariaLabelledby)(`aria-describedby`,i.ariaDescribedby)(`aria-checked`,i.indeterminate?`mixed`:null)(`aria-controls`,i.ariaControls)(`aria-disabled`,i.disabled&&i.disabledInteractive?!0:null)(`aria-expanded`,i.ariaExpanded)(`aria-owns`,i.ariaOwns)(`name`,i.name)(`value`,i.value),Uv(7),th(`matRippleTrigger`,d)(`matRippleDisabled`,i.disableRipple||i.disabled)(`matRippleCentered`,!0)}},dependencies:[Ke,va],styles:[`.mdc-checkbox {
  display: inline-block;
  position: relative;
  flex: 0 0 18px;
  box-sizing: content-box;
  width: 18px;
  height: 18px;
  line-height: 0;
  white-space: nowrap;
  cursor: pointer;
  vertical-align: bottom;
  padding: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - 18px) / 2);
  margin: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);
}
.mdc-checkbox:hover > .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-unselected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox:hover > .mat-mdc-checkbox-ripple > .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control:focus + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-unselected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control:focus ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox:active > .mdc-checkbox__native-control + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-unselected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-unselected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox:active > .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-unselected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox:hover > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox .mdc-checkbox__native-control:focus:checked + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox .mdc-checkbox__native-control:focus:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox:active > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-selected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-selected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox:active > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-selected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control + .mdc-checkbox__ripple {
  background-color: var(--%NS%mat-checkbox-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--%NS%mat-checkbox-state-layer-size, 40px);
  height: var(--%NS%mat-checkbox-state-layer-size, 40px);
  top: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);
  right: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);
  left: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);
}

.mdc-checkbox--disabled {
  cursor: default;
  pointer-events: none;
}

.mdc-checkbox__background {
  display: inline-flex;
  position: absolute;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 18px;
  height: 18px;
  border: 2px solid currentColor;
  border-radius: 2px;
  background-color: transparent;
  pointer-events: none;
  will-change: background-color, border-color;
  transition: background-color 90ms cubic-bezier(0.4, 0, 0.6, 1), border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
  -webkit-print-color-adjust: exact;
  color-adjust: exact;
  border-color: var(--%NS%mat-checkbox-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
  top: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - 18px) / 2);
  left: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - 18px) / 2);
}

.mdc-checkbox__native-control:enabled:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:enabled:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-selected-icon-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-checkbox-selected-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-checkbox--disabled .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__background {
    border-color: GrayText;
  }
}

.mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--%NS%mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}
@media (forced-colors: active) {
  .mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
  .mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
    border-color: GrayText;
  }
}

.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:checked) ~ .mdc-checkbox__background,
.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-unselected-hover-icon-color, var(--%NS%mat-sys-on-surface));
  background-color: transparent;
}

.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox:hover > .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-selected-hover-icon-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-checkbox-selected-hover-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-checkbox__native-control:focus:focus:not(:checked) ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:focus:focus:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-unselected-focus-icon-color, var(--%NS%mat-sys-on-surface));
}

.mdc-checkbox__native-control:focus:focus:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:focus:focus:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-selected-focus-icon-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-checkbox-selected-focus-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
    border-color: GrayText;
  }
}
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--%NS%mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}

.mdc-checkbox__checkmark {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  opacity: 0;
  transition: opacity 180ms cubic-bezier(0.4, 0, 0.6, 1);
  color: var(--%NS%mat-checkbox-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
@media (forced-colors: active) {
  .mdc-checkbox__checkmark {
    color: CanvasText;
  }
}

.mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
  color: var(--%NS%mat-checkbox-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
    color: GrayText;
  }
}

.mdc-checkbox__checkmark-path {
  transition: stroke-dashoffset 180ms cubic-bezier(0.4, 0, 0.6, 1);
  stroke: currentColor;
  stroke-width: 3.12px;
  stroke-dashoffset: 29.7833385;
  stroke-dasharray: 29.7833385;
}

.mdc-checkbox__mixedmark {
  width: 100%;
  height: 0;
  transform: scaleX(0) rotate(0deg);
  border-width: 1px;
  border-style: solid;
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  border-color: var(--%NS%mat-checkbox-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
@media (forced-colors: active) {
  .mdc-checkbox__mixedmark {
    margin: 0 1px;
  }
}

.mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
  border-color: var(--%NS%mat-checkbox-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
    border-color: GrayText;
  }
}

.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__background,
.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__background,
.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__background,
.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__background {
  animation-duration: 180ms;
  animation-timing-function: linear;
}

.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-unchecked-checked-checkmark-path 180ms linear;
  transition: none;
}

.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-unchecked-indeterminate-mixedmark 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-checked-unchecked-checkmark-path 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__checkmark {
  animation: mdc-checkbox-checked-indeterminate-checkmark 90ms linear;
  transition: none;
}
.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-checked-indeterminate-mixedmark 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__checkmark {
  animation: mdc-checkbox-indeterminate-checked-checkmark 500ms linear;
  transition: none;
}
.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-checked-mixedmark 500ms linear;
  transition: none;
}

.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-unchecked-mixedmark 300ms linear;
  transition: none;
}

.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path {
  stroke-dashoffset: 0;
}

.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transition: opacity 180ms cubic-bezier(0, 0, 0.2, 1), transform 180ms cubic-bezier(0, 0, 0.2, 1);
  opacity: 1;
}
.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(-45deg);
}

.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transform: rotate(45deg);
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(0deg);
  opacity: 1;
}

@keyframes mdc-checkbox-unchecked-checked-checkmark-path {
  0%, 50% {
    stroke-dashoffset: 29.7833385;
  }
  50% {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  100% {
    stroke-dashoffset: 0;
  }
}
@keyframes mdc-checkbox-unchecked-indeterminate-mixedmark {
  0%, 68.2% {
    transform: scaleX(0);
  }
  68.2% {
    animation-timing-function: cubic-bezier(0, 0, 0, 1);
  }
  100% {
    transform: scaleX(1);
  }
}
@keyframes mdc-checkbox-checked-unchecked-checkmark-path {
  from {
    animation-timing-function: cubic-bezier(0.4, 0, 1, 1);
    opacity: 1;
    stroke-dashoffset: 0;
  }
  to {
    opacity: 0;
    stroke-dashoffset: -29.7833385;
  }
}
@keyframes mdc-checkbox-checked-indeterminate-checkmark {
  from {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    transform: rotate(0deg);
    opacity: 1;
  }
  to {
    transform: rotate(45deg);
    opacity: 0;
  }
}
@keyframes mdc-checkbox-indeterminate-checked-checkmark {
  from {
    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);
    transform: rotate(45deg);
    opacity: 0;
  }
  to {
    transform: rotate(360deg);
    opacity: 1;
  }
}
@keyframes mdc-checkbox-checked-indeterminate-mixedmark {
  from {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    transform: rotate(-45deg);
    opacity: 0;
  }
  to {
    transform: rotate(0deg);
    opacity: 1;
  }
}
@keyframes mdc-checkbox-indeterminate-checked-mixedmark {
  from {
    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);
    transform: rotate(0deg);
    opacity: 1;
  }
  to {
    transform: rotate(315deg);
    opacity: 0;
  }
}
@keyframes mdc-checkbox-indeterminate-unchecked-mixedmark {
  0% {
    animation-timing-function: linear;
    transform: scaleX(1);
    opacity: 1;
  }
  32.8%, 100% {
    transform: scaleX(0);
    opacity: 0;
  }
}
.mat-mdc-checkbox {
  display: inline-block;
  position: relative;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-touch-target,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__native-control,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__ripple,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-ripple::before,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-checkbox label {
  cursor: pointer;
}
.mat-mdc-checkbox .mat-internal-form-field {
  color: var(--%NS%mat-checkbox-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-checkbox-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-checkbox-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-checkbox-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-checkbox-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-checkbox-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive input {
  cursor: default;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled label {
  cursor: default;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled .mat-internal-form-field-label {
  color: var(--%NS%mat-checkbox-disabled-label-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-checkbox.mat-mdc-checkbox-disabled .mat-internal-form-field-label {
    color: GrayText;
  }
}
.mat-mdc-checkbox .mat-internal-form-field-label:empty {
  display: none;
}
.mat-mdc-checkbox .mdc-checkbox__ripple {
  opacity: 0;
}

.mat-mdc-checkbox .mat-mdc-checkbox-ripple,
.mdc-checkbox__ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-checkbox .mat-mdc-checkbox-ripple:not(:empty),
.mdc-checkbox__ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-mdc-checkbox-ripple .mat-ripple-element {
  opacity: 0.1;
}

.mat-mdc-checkbox-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-checkbox-touch-target-size, 48px);
  width: var(--%NS%mat-checkbox-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-checkbox-touch-target-display, block);
}

.mat-mdc-checkbox .mat-mdc-checkbox-ripple::before {
  border-radius: 50%;
}

.mdc-checkbox__native-control:focus-visible ~ .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return e})();var $a=(e,o)=>o.id;var Ja=(e,o)=>o.label;function to(e,o){if(e&1){let t=_D();bi(0,`span`,2)(1,`mat-checkbox`,9),ch(`change`,function(){Tu(t);let a=MD();return _u(a.toggleAll())}),Zc()()}if(e&2){let t=MD();Uv(),th(`checked`,t.allSelected())(`indeterminate`,!!t.selected().size&&!t.allSelected()),Xp(`aria-label`,t.text(`DISPLAYS.PORT.SELECT_ALL`))}}function eo(e,o){if(e&1){let t=_D();bi(0,`div`,11)(1,`mat-checkbox`,25),ch(`change`,function(){Tu(t);let a=MD().$implicit,r=MD();return _u(r.toggle(a))}),Zc()()}if(e&2){let t=MD().$implicit,n=MD();Uv(),th(`checked`,n.selected().has(t.id)),Xp(`aria-label`,n.selectionLabel(t))}}function no(e,o){if(e&1){let t=_D();bi(0,`img`,26),ch(`error`,function(){let a=Tu(t),r=MD(2);return _u(r.dropImage(a))}),Zc()}e&2&&th(`src`,o)}function ao(e,o){e&1&&nh(0,`mat-icon`,16)}function oo(e,o){if(e&1&&(bi(0,`span`,27),ow(1),Zc()),e&2){let t=MD();Uv(),Ch(t.parentName)}}function io(e,o){if(e&1&&(hD(0,oo,2,1,`span`,27),bi(1,`span`,18),ow(2),Zc()),e&2){let t=o;mD(t.parentName?0:-1),Uv(2),Ch(t.name)}}function ro(e,o){if(e&1&&(bi(0,`span`,18),ow(1),Zc()),e&2){let t=MD(2);Uv(),Ch(t.text(`DISPLAYS.ROOM_DISABLED`))}}function co(e,o){if(e&1&&(bi(0,`span`,27),ow(1),Zc(),bi(2,`span`,18),ow(3),Zc()),e&2){let t=MD(3);Uv(),Ch(t.text(`DISPLAYS.WEEK_GROUP_PREFIX`)),Uv(2),Ch(o.name)}}function so(e,o){if(e&1&&(bi(0,`span`,28),ow(1),Zc()),e&2){let t=MD(3);Uv(),Ch(t.text(`DISPLAYS.GROUP_DISABLED`))}}function lo(e,o){if(e&1&&(bi(0,`span`,13),ow(1),Zc(),hD(2,co,4,2)(3,so,2,1,`span`,28)),e&2){let t,n=MD().$implicit,a=MD();Uv(),Ch(a.text(`DISPLAYS.TABLE.WEEK`)),Uv(),mD((t=n.group)?2:3,t)}}function mo(e,o){if(e&1&&(bi(0,`mat-chip`,21)(1,`span`,29),nh(2,`mat-icon`,30),Zc(),ow(3),Zc()),e&2){let t=MD().$implicit,n=MD();th(`disabled`,t.status===`offline`),Uv(3),Ch(n.text(`DISPLAYS.PORT.TYPE_NAVIGATION`))}}function po(e,o){if(e&1&&(bi(0,`mat-chip`,31),ow(1),Zc()),e&2){let t=o.$implicit,n=MD(2).$implicit,a=MD();th(`highlighted`,t.on)(`disabled`,n.status===`offline`),Uv(),Ch(a.text(t.label))}}function bo(e,o){if(e&1&&ED(0,po,2,3,`mat-chip`,31,Ja),e&2){let t=MD().$implicit,n=MD();ID(n.abilities(t))}}function uo(e,o){if(e&1&&(bi(0,`span`,23),ow(1),nh(2,`mat-icon`,32),Zc()),e&2){let t=MD(2);Uv(),Ch(t.text(`DISPLAYS.LOST_DISPLAY`))}}function ho(e,o){if(e&1&&(bi(0,`button`,33),ow(1),Zc()),e&2){let t=o.$implicit,n=MD(3);Uv(),Ch(n.text(t))}}function fo(e,o){if(e&1&&(bi(0,`span`,24),ED(1,ho,2,1,`button`,33,vD),Zc()),e&2){let t=MD(2);Uv(),ID(t.actions)}}function go(e,o){if(e&1&&(bi(0,`div`,10),hD(1,eo,2,2,`div`,11),bi(2,`div`,12)(3,`span`,13),ow(4),Zc(),bi(5,`span`,14),hD(6,no,1,1,`img`,15)(7,ao,1,0,`mat-icon`,16),Zc()(),bi(8,`div`,17)(9,`span`,13),ow(10),Zc(),hD(11,io,3,2)(12,ro,2,1,`span`,18),Zc(),bi(13,`div`,19),hD(14,lo,4,2),Zc(),bi(15,`div`,20)(16,`span`,13),ow(17),Zc(),hD(18,mo,4,2,`mat-chip`,21)(19,bo,2,0),Zc(),bi(20,`div`,22),hD(21,uo,3,1,`span`,23),hD(22,fo,3,0,`span`,24),Zc()()),e&2){let t,n,a=o.$implicit,r=MD();vh(`offline`,a.status===`offline`),Uv(),mD(r.writable()?1:-1),Uv(3),Ch(r.text(`DISPLAYS.TABLE.BACKGROUND`)),Uv(2),mD((t=r.image(a))?6:7,t),Uv(4),Ch(r.text(`DISPLAYS.TABLE.TODAY`)),Uv(),mD((n=a.room)?11:12,n),Uv(2),vh(`empty`,a.isNavigation),Uv(),mD(a.isNavigation?-1:14),Uv(3),Ch(r.text(`DISPLAYS.TABLE.ABILITIES`)),Uv(),mD(a.isNavigation?18:19),Uv(3),mD(a.status===`offline`?21:-1),Uv(),mD(r.writable()?22:-1)}}var ne=class e{displays=RF.required();selected=RF.required();writable=RF.required();selectedChange=AF();formatter=T(p);apiBaseUrl=T(X).apiBaseUrl;brokenImages=zo(/* @__PURE__ */ new Set);allSelected=xw(()=>this.displays().length>0&&this.selected().size===this.displays().length);actions=[`DISPLAYS.RECONNECT_ROW`,`DISPLAYS.EDIT`,`DISPLAYS.DELETE`];text(o){return this.formatter.format(o)}image(o){let t=l(o.backgroundImage,this.apiBaseUrl);return t&&!this.brokenImages().has(t)?t:null}dropImage(o){this.brokenImages.update(t=>new Set(t).add(o))}abilities(o){return[{label:`DISPLAYS.ABILITY.BOOK`,on:o.abilityToBook},{label:`DISPLAYS.ABILITY.STOP`,on:o.abilityToStop},{label:`DISPLAYS.ABILITY.CHECKIN`,on:o.abilityToCheckIn},{label:`DISPLAYS.ABILITY.CHECKIN_QR`,on:o.abilityToCheckInByQR}]}selectionLabel(o){return`${this.text(`DISPLAYS.PORT.SELECT`)} ${o.room?.name||o.name}`}toggleAll(){this.selectedChange.emit(new Set(this.allSelected()?[]:this.displays().map(o=>o.id)))}toggle(o){let t=new Set(this.selected());t.delete(o.id)||t.add(o.id),this.selectedChange.emit(t)}static ɵfac=function(t){return new(t||e)};static ɵcmp=vI({type:e,selectors:[[`un-displays-table`]],inputs:{displays:[1,`displays`],selected:[1,`selected`],writable:[1,`writable`]},outputs:{selectedChange:`selectedChange`},decls:15,vars:7,consts:[[`role`,`table`],[`role`,`row`,1,`head`],[`role`,`columnheader`,1,`cell`,`select`],[`role`,`columnheader`,1,`cell`,`background`],[`role`,`columnheader`,1,`cell`,`space`],[`role`,`columnheader`,1,`cell`,`week`],[`role`,`columnheader`,1,`cell`,`abilities`],[`role`,`columnheader`,1,`cell`,`actions`],[`role`,`row`,1,`row`,3,`offline`],[3,`change`,`checked`,`indeterminate`,`aria-label`],[`role`,`row`,1,`row`],[`role`,`cell`,1,`cell`,`select`],[`role`,`cell`,1,`cell`,`background`],[1,`column`],[1,`thumbnail`],[`alt`,``,`referrerpolicy`,`no-referrer`,`loading`,`lazy`,3,`src`],[`unIcon`,`image`],[`role`,`cell`,1,`cell`,`space`],[1,`value`],[`role`,`cell`,1,`cell`,`week`],[`role`,`cell`,1,`cell`,`abilities`],[1,`un-mat-assistive`,`navigation`,3,`disabled`],[`role`,`cell`,1,`cell`,`actions`],[1,`lost`],[1,`buttons`],[3,`change`,`checked`,`aria-label`],[`alt`,``,`referrerpolicy`,`no-referrer`,`loading`,`lazy`,3,`error`,`src`],[1,`caption`],[1,`value`,`disabled`],[`matChipAvatar`,``,`role`,`presentation`],[`unIcon`,`location_on`],[3,`highlighted`,`disabled`],[`unIcon`,`error`],[`matButton`,`text`,`type`,`button`,`disabled`,``,1,`un-mat-xs`,`un-mat-square`]],template:function(t,n){t&1&&(bi(0,`div`,0)(1,`div`,1),hD(2,to,2,3,`span`,2),bi(3,`span`,3),ow(4),Zc(),bi(5,`span`,4),ow(6),Zc(),bi(7,`span`,5),ow(8),Zc(),bi(9,`span`,6),ow(10),Zc(),bi(11,`span`,7),ow(12),Zc()(),ED(13,go,23,14,`div`,8,$a),Zc()),t&2&&(eh(`aria-label`,n.text(`DISPLAYS.PAGE_TITLE`)),Uv(2),mD(n.writable()?2:-1),Uv(2),Ch(n.text(`DISPLAYS.TABLE.BACKGROUND`)),Uv(2),Ch(n.text(`DISPLAYS.TABLE.TODAY`)),Uv(2),Ch(n.text(`DISPLAYS.TABLE.WEEK`)),Uv(2),Ch(n.text(`DISPLAYS.TABLE.ABILITIES`)),Uv(2),Ch(n.text(`DISPLAYS.TABLE.ROW_ACTIONS`)),Uv(),ID(n.displays()))},dependencies:[$t,ya,ga$1,$t$1,va$1,Et],styles:[`.head[_ngcontent-%COMP%], .row[_ngcontent-%COMP%]{display:flex;box-sizing:border-box;min-height:73px;align-items:center;gap:12px;border-bottom:1px solid var(--%NS%mat-sys-outline-variant)}.row[_ngcontent-%COMP%]{background:var(--%NS%mat-sys-surface-container-lowest)}.row[_ngcontent-%COMP%]:hover, .row[_ngcontent-%COMP%]:focus-within{background:var(--%NS%mat-sys-surface-container-low)}.cell[_ngcontent-%COMP%]{display:flex;align-items:center;color:var(--%NS%mat-sys-on-surface)}.head[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-small);letter-spacing:var(--%NS%mat-sys-title-small-tracking)}.select[_ngcontent-%COMP%]{flex:0 0 48px}.select[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%]{margin-left:-11px}.background[_ngcontent-%COMP%]{flex:0 0 64px}.space[_ngcontent-%COMP%]{flex:0 1 200px;min-width:0}.week[_ngcontent-%COMP%]{flex:1 0 200px;min-width:0}.abilities[_ngcontent-%COMP%]{flex:0 1 408px}.actions[_ngcontent-%COMP%]{flex:0 1 320px}.row[_ngcontent-%COMP%]   .space[_ngcontent-%COMP%], .row[_ngcontent-%COMP%]   .week[_ngcontent-%COMP%]{flex-direction:column;align-items:flex-start;justify-content:center;gap:2px}.column[_ngcontent-%COMP%]{display:none}.caption[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);letter-spacing:var(--%NS%mat-sys-body-small-tracking)}.value[_ngcontent-%COMP%]{max-width:100%;overflow-wrap:anywhere;font:var(--%NS%mat-sys-body-medium);letter-spacing:var(--%NS%mat-sys-body-medium-tracking)}.thumbnail[_ngcontent-%COMP%]{display:flex;width:56px;height:40px;align-items:center;justify-content:center;overflow:hidden;border-radius:var(--%NS%mat-sys-corner-extra-small);background:var(--%NS%mat-sys-surface-container-low);color:var(--%NS%mat-sys-primary-container)}.thumbnail[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%;height:100%;object-fit:cover}.row[_ngcontent-%COMP%]   .abilities[_ngcontent-%COMP%]{flex-wrap:wrap;gap:8px 6px}.abilities[_ngcontent-%COMP%]   mat-chip[_ngcontent-%COMP%]{--%NS%mat-chip-container-height: 26px}.abilities[_ngcontent-%COMP%]   .navigation[_ngcontent-%COMP%]{--%NS%mat-chip-container-height: 20px;--%NS%mat-chip-with-avatar-avatar-size: 18px}mat-chip.mat-mdc-chip-highlighted[_ngcontent-%COMP%]:not(.mat-mdc-chip-disabled), mat-chip.navigation[_ngcontent-%COMP%]{--%NS%side: 12px}mat-chip.navigation.navigation.navigation[_ngcontent-%COMP%]     .mdc-evolution-chip__graphic{padding:0 4px 0 0}mat-chip[_ngcontent-%COMP%]     .mdc-evolution-chip__action.mdc-evolution-chip__action.mdc-evolution-chip__action.mdc-evolution-chip__action.mdc-evolution-chip__action{padding-inline:var(--%NS%side, 16px)}.lost[_ngcontent-%COMP%]{display:flex;width:100%;align-items:center;justify-content:space-between;color:var(--%NS%mat-sys-error);font:var(--%NS%mat-sys-body-small);letter-spacing:var(--%NS%mat-sys-body-small-tracking)}.lost[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:16px;height:16px}.row[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%]{position:relative;flex-direction:column;align-items:flex-start;justify-content:center}.buttons[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap}.offline[_ngcontent-%COMP%]   .thumbnail[_ngcontent-%COMP%]{opacity:.5}.offline[_ngcontent-%COMP%]   :is(.space[_ngcontent-%COMP%], .week[_ngcontent-%COMP%])   :is(.caption[_ngcontent-%COMP%], .value[_ngcontent-%COMP%]){opacity:.38}.week[_ngcontent-%COMP%]   .disabled[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant)}@media(min-width:1200px)and (hover:hover){.row[_ngcontent-%COMP%]:not(:hover,:focus-within)   .buttons[_ngcontent-%COMP%]{position:absolute;opacity:0}.row[_ngcontent-%COMP%]:is(:hover,:focus-within)   .lost[_ngcontent-%COMP%]:has(+.buttons){display:none}}@media(max-width:1199px){.head[_ngcontent-%COMP%]{min-height:48px;border:0}.head[_ngcontent-%COMP%]   .cell[_ngcontent-%COMP%]:not(.select){display:none}.row[_ngcontent-%COMP%]{flex-direction:column;align-items:stretch;margin-bottom:16px;padding:16px;border:1px solid var(--%NS%mat-sys-outline-variant);border-radius:var(--%NS%mat-sys-corner-medium)}.select[_ngcontent-%COMP%], .background[_ngcontent-%COMP%], .space[_ngcontent-%COMP%], .week[_ngcontent-%COMP%], .abilities[_ngcontent-%COMP%], .actions[_ngcontent-%COMP%]{flex:none}.column[_ngcontent-%COMP%]{display:block;width:100%;font:var(--%NS%mat-sys-title-small);letter-spacing:var(--%NS%mat-sys-title-small-tracking)}.row[_ngcontent-%COMP%]   .background[_ngcontent-%COMP%]{flex-direction:column;align-items:flex-start;gap:8px}.row[_ngcontent-%COMP%]   .empty[_ngcontent-%COMP%]{display:none}}`]})};var vo={"DISPLAYS.ABILITY.BOOK":{ru:()=>`Book`,en:()=>`Book`,de:()=>`Book`},"DISPLAYS.ABILITY.CHECKIN":{ru:()=>`Check-in`,en:()=>`Check-in`,de:()=>`Check-in`},"DISPLAYS.ABILITY.CHECKIN_QR":{ru:()=>`QR`,en:()=>`QR`,de:()=>`QR`},"DISPLAYS.ABILITY.STOP":{ru:()=>`Stop`,en:()=>`Stop`,de:()=>`Stop`},"DISPLAYS.CANCEL":{ru:()=>`Отмена`,en:()=>`Cancel`,de:()=>`Abbrechen`},"DISPLAYS.CONNECT_DEVICE":{ru:()=>`Подключить устройство`,en:()=>`Connect device`,de:()=>`Gerät verbinden`},"DISPLAYS.COUNTER_OF":{ru:()=>`из`,en:()=>`of`,de:()=>`von`},"DISPLAYS.COUNTER_PREFIX":{ru:()=>`Действующих дисплеев`,en:()=>`Active displays`,de:()=>`Aktive Displays`},"DISPLAYS.DELETE":{ru:()=>`Удалить`,en:()=>`Delete`,de:()=>`Löschen`},"DISPLAYS.DELETE_CONFIRM":{ru:()=>`Вы уверены, что хотите удалить устройство?`,en:()=>`Are you sure that you want to remove the device?`,de:()=>`Möchten Sie das Gerät wirklich entfernen?`},"DISPLAYS.DELETE_CONFIRM_BULK":{ru:()=>`Вы уверены, что хотите удалить выбранные устройства?`,en:()=>`Are you sure you want to delete the selected devices?`,de:()=>`Möchten Sie die ausgewählten Geräte wirklich löschen?`},"DISPLAYS.EDIT":{ru:()=>`Изменить`,en:()=>`Edit`,de:()=>`Bearbeiten`},"DISPLAYS.ERROR":{ru:()=>`Что-то пошло не так`,en:()=>`Something went wrong`,de:()=>`Etwas ist schiefgelaufen`},"DISPLAYS.FILTER_ABILITIES":{ru:()=>`Доступные действия`,en:()=>`Available actions`,de:()=>`Verfügbare Aktionen`},"DISPLAYS.FILTER_SPACE":{ru:()=>`Из пространства`,en:()=>`From space`,de:()=>`Aus Büro`},"DISPLAYS.FILTER_SPACE_PLACEHOLDER":{ru:()=>`Все пространства`,en:()=>`All spaces`,de:()=>`Alle Büros`},"DISPLAYS.FORM.BACKGROUND":{ru:()=>`Фоновое изображение`,en:()=>`Background image`,de:()=>`Hintergrundbild`},"DISPLAYS.FORM.BACKGROUND_LIMIT":{ru:()=>`не более 5 мб`,en:()=>`max 5 MB`,de:()=>`max. 5 MB`},"DISPLAYS.FORM.BACKGROUND_UPLOAD":{ru:()=>`Загрузить изображение`,en:()=>`Upload image`,de:()=>`Bild hochladen`},"DISPLAYS.FORM.BACKGROUND_UPLOAD_ONE_FOR_ALL":{ru:()=>`Загрузить один фон для всех дисплеев`,en:()=>`Upload one background for all displays`,de:()=>`Ein Hintergrundbild für alle Displays hochladen`},"DISPLAYS.FORM.GROUP":{ru:()=>`Расписание на неделю для переговорных`,en:()=>`Weekly schedule for meeting rooms`,de:()=>`Wochenplan für Besprechungsräume`},"DISPLAYS.FORM.GROUP_PLACEHOLDER":{ru:()=>`Выберите группу`,en:()=>`Select group`,de:()=>`Gruppe auswählen`},"DISPLAYS.FORM.ROOM":{ru:()=>`Расписание переговорной на сегодня`,en:()=>`Meeting room schedule for today`,de:()=>`Zeitplan für heute (Besprechungsraum)`},"DISPLAYS.FORM.ROOM_PLACEHOLDER":{ru:()=>`Выберите переговорную`,en:()=>`Select meeting room`,de:()=>`Besprechungsraum auswählen`},"DISPLAYS.FORM.SET_FOR_ALL":{ru:()=>`Задать для всех`,en:()=>`Set for all`,de:()=>`Für alle setzen`},"DISPLAYS.FORM.SET_THE_SAME_SCHEDULE":{ru:()=>`Задать одинаковое расписание`,en:()=>`Set the same schedule`,de:()=>`Gleichen Zeitplan festlegen`},"DISPLAYS.FORM.TITLE_DISPLAYS_SELECTED":{ru:e=>(p$2([`count`,`count`,`count`],e),s(e.count,0,x$1,{one:`Выбран`,few:`Выбрано`,other:`Выбрано`})+` `+e.count+` `+s(e.count,0,x$1,{one:`дисплей`,few:`дисплея`,other:`дисплеев`})),en:e=>(p$2([`count`,`count`],e),e.count+` `+s(e.count,0,i$1,{one:`display`,other:`displays`})+` selected`),de:e=>(p$2([`count`,`count`],e),e.count+` `+s(e.count,0,p$1,{one:`Display`,other:`Displays`})+` ausgewählt`)},"DISPLAYS.FORM.TITLE_EDIT":{ru:()=>`Изменить устройство`,en:()=>`Change device`,de:()=>`Gerät ändern`},"DISPLAYS.FORM.TITLE_NEW":{ru:()=>`Подключить устройство`,en:()=>`Connect device`,de:()=>`Gerät verbinden`},"DISPLAYS.FORM.WEEK_DISABLED":{ru:()=>`Отключено`,en:()=>`Disabled`,de:()=>`Deaktiviert`},"DISPLAYS.FORM.WEEK_GROUP":{ru:()=>`Из выбранной группы`,en:()=>`From selected group`,de:()=>`Aus ausgewählter Gruppe`},"DISPLAYS.GROUP_DISABLED":{ru:()=>`Отключено`,en:()=>`Disconnected`,de:()=>`Deaktiviert`},"DISPLAYS.ISLAND_SELECTED":{ru:()=>`Выбрано дисплеев:`,en:()=>`Selected displays:`,de:()=>`Ausgewählte Displays:`},"DISPLAYS.LINKS_TO_APP":{ru:()=>`Ссылки на приложение`,en:()=>`App links`,de:()=>`App-Links`},"DISPLAYS.LOST_DISPLAY":{ru:()=>`Потеряна связь с дисплеем`,en:()=>`Connection to display lost`,de:()=>`Verbindung zum Display verloren`},"DISPLAYS.NO_DISPLAYS":{ru:()=>`Не найдено устройств`,en:()=>`No displays found`,de:()=>`Keine Displays gefunden`},"DISPLAYS.PAGE_TITLE":{ru:()=>`Дисплеи переговорных`,en:()=>`Meeting room displays`,de:()=>`Displays für Besprechungsräume`},"DISPLAYS.POLICY.BOOK_TEXT":{ru:()=>`Бронирования с дисплея будут анонимные`,en:()=>`Bookings made from the display will be anonymous`,de:()=>`Über das Display erstellte Buchungen sind anonym`},"DISPLAYS.POLICY.BOOK_TITLE":{ru:()=>`Создавать бронирования`,en:()=>`Create bookings`,de:()=>`Buchungen erstellen`},"DISPLAYS.POLICY.CHECKIN_TEXT":{ru:()=>`Показывать кнопку подтверждения бронирования, если оно требуется`,en:()=>`Show booking confirmation button if required`,de:()=>`Schaltfläche zur Bestätigung anzeigen, falls erforderlich`},"DISPLAYS.POLICY.CHECKIN_TITLE":{ru:()=>`Подтверждать бронирования`,en:()=>`Confirm bookings`,de:()=>`Buchungen bestätigen`},"DISPLAYS.POLICY.QR_TEXT":{ru:()=>`Сканирование QR кода будет подтверждать бронирование, если оно требуется`,en:()=>`Scanning the QR code will confirm the booking if required`,de:()=>`Durch Scannen des QR-Codes wird die Buchung bestätigt, falls erforderlich`},"DISPLAYS.POLICY.QR_TITLE":{ru:()=>`Показывать QR код`,en:()=>`Show QR code`,de:()=>`QR-Code anzeigen`},"DISPLAYS.POLICY.STOP_TEXT":{ru:()=>`Начавшуюся встречу можно будет закончить раньше нажатием кнопки и освободить время для других встреч`,en:()=>`An ongoing meeting can be ended early by pressing a button to free up time for other meetings`,de:()=>`Eine laufende Besprechung kann vorzeitig per Knopfdruck beendet werden, um Zeit für andere freizugeben`},"DISPLAYS.POLICY.STOP_TITLE":{ru:()=>`Останавливать бронирования`,en:()=>`Stop bookings`,de:()=>`Buchungen beenden`},"DISPLAYS.POLICY.TITLE":{ru:()=>`Настройки действий, доступных с дисплея`,en:()=>`Display action settings`,de:()=>`Einstellungen der verfügbaren Display-Aktionen`},"DISPLAYS.PORT.BULK_ALL_OFF":{ru:()=>`Сейчас выключено у всех`,en:()=>`Currently off for all`,de:()=>`Derzeit bei allen inaktiv`},"DISPLAYS.PORT.BULK_ALL_ON":{ru:()=>`Сейчас включено у всех`,en:()=>`Currently on for all`,de:()=>`Derzeit bei allen aktiv`},"DISPLAYS.PORT.BULK_KEEP":{ru:()=>`Не менять`,en:()=>`Keep`,de:()=>`Beibehalten`},"DISPLAYS.PORT.BULK_OFF":{ru:()=>`Выкл`,en:()=>`Off`,de:()=>`Aus`},"DISPLAYS.PORT.BULK_ON":{ru:()=>`Вкл`,en:()=>`On`,de:()=>`Ein`},"DISPLAYS.PORT.BULK_SOME_ON":{ru:e=>(p$2([`count`,`total`],e),`Сейчас включено у `+e.count+` из `+e.total),en:e=>(p$2([`count`,`total`],e),`Currently on for `+e.count+` of `+e.total),de:e=>(p$2([`count`,`total`],e),`Derzeit bei `+e.count+` von `+e.total+` aktiv`)},"DISPLAYS.PORT.BUSY_ONLY":{ru:()=>`Показывать только занятость`,en:()=>`Show availability only`,de:()=>`Nur Belegung anzeigen`},"DISPLAYS.PORT.BUSY_ONLY_TEXT":{ru:()=>`Без названия встречи, организатора и участников`,en:()=>`Without meeting title, organizer and attendees`,de:()=>`Ohne Besprechungstitel, Organisator und Teilnehmer`},"DISPLAYS.PORT.COLORS":{ru:()=>`Цвета статусов`,en:()=>`Status colors`,de:()=>`Statusfarben`},"DISPLAYS.PORT.COLOR_BUSY":{ru:()=>`Занята`,en:()=>`Occupied`,de:()=>`Belegt`},"DISPLAYS.PORT.COLOR_FREE":{ru:()=>`Свободна`,en:()=>`Available`,de:()=>`Frei`},"DISPLAYS.PORT.CONNECTION_HINT":{ru:()=>`Установите приложение UnSpot Display на устройство и введите в нём эти данные`,en:()=>`Install the UnSpot Display app on the device and enter these details there`,de:()=>`Installieren Sie die App UnSpot Display auf dem Gerät und geben Sie dort diese Daten ein`},"DISPLAYS.PORT.COPY":{ru:()=>`Скопировать`,en:()=>`Copy`,de:()=>`Kopieren`},"DISPLAYS.PORT.OPEN_SPACES":{ru:()=>`Показать пространства`,en:()=>`Show spaces`,de:()=>`Räume anzeigen`},"DISPLAYS.PORT.PRIVACY":{ru:()=>`Приватность`,en:()=>`Privacy`,de:()=>`Datenschutz`},"DISPLAYS.PORT.PUBLIC_URL":{ru:()=>`Публичный URL`,en:()=>`Public URL`,de:()=>`Öffentliche URL`},"DISPLAYS.PORT.PUBLIC_URL_TEXT":{ru:()=>`Расписанием переговорной можно будет поделиться при помощи ссылки`,en:()=>`Share the meeting room schedule with a link`,de:()=>`Den Raumplan per Link teilen`},"DISPLAYS.PORT.RETRY":{ru:()=>`Повторить`,en:()=>`Retry`,de:()=>`Erneut versuchen`},"DISPLAYS.PORT.SELECT":{ru:()=>`Выбрать дисплей`,en:()=>`Select display`,de:()=>`Display auswählen`},"DISPLAYS.PORT.SELECT_ALL":{ru:()=>`Выбрать все дисплеи`,en:()=>`Select all displays`,de:()=>`Alle Displays auswählen`},"DISPLAYS.PORT.TYPE_NAVIGATION":{ru:()=>`Навигация`,en:()=>`Navigation`,de:()=>`Navigation`},"DISPLAYS.PORT.TYPE_ROOM":{ru:()=>`Переговорная`,en:()=>`Meeting room`,de:()=>`Besprechungsraum`},"DISPLAYS.PORT.TYPE_TITLE":{ru:()=>`Тип дисплея`,en:()=>`Display type`,de:()=>`Display-Typ`},"DISPLAYS.PORT.WEEK_ALL":{ru:()=>`Все переговорные`,en:()=>`All meeting rooms`,de:()=>`Alle Besprechungsräume`},"DISPLAYS.QR.APP_STORE":{ru:()=>`Перейти в Apple Store`,en:()=>`Go to Apple Store`,de:()=>`Zum App Store`},"DISPLAYS.QR.GOOGLE_PLAY":{ru:()=>`Перейти в Google Play`,en:()=>`Go to Google Play`,de:()=>`Zum Google Play`},"DISPLAYS.QR.TITLE":{ru:()=>`Ссылки на приложение`,en:()=>`App links`,de:()=>`App-Links`},"DISPLAYS.RECONNECT.ACTIVATION_CODE":{ru:()=>`Код активации для ввода на\xA0устройстве`,en:()=>`Activation code for device login`,de:()=>`Aktivierungscode zur Anmeldung am Gerät`},"DISPLAYS.RECONNECT.CLOSE":{ru:()=>`Закрыть`,en:()=>`Close`,de:()=>`Schließen`},"DISPLAYS.RECONNECT.COMPANY_DOMAIN":{ru:()=>`Доменное имя вашей компании`,en:()=>`Your company domain in UnSpot`,de:()=>`UnSpot-Domain Ihrer Organisation`},"DISPLAYS.RECONNECT.CONFIRM":{ru:()=>`Вы уверены, что хотите переподключить устройство?`,en:()=>`Are you sure that you want to reconnect the device?`,de:()=>`Möchten Sie das Gerät wirklich erneut verbinden?`},"DISPLAYS.RECONNECT.CONFIRM_ACTION":{ru:()=>`Переподключить`,en:()=>`Reconnect`,de:()=>`Erneut verbinden`},"DISPLAYS.RECONNECT.TITLE":{ru:()=>`Данные для подключения дисплея`,en:()=>`Display connection details`,de:()=>`Verbindungsdaten für das Display`},"DISPLAYS.RECONNECT_ROW":{ru:()=>`Переподключить`,en:()=>`Reconnect`,de:()=>`Erneut verbinden`},"DISPLAYS.ROOM_DISABLED":{ru:()=>`Отключено`,en:()=>`Disconnected`,de:()=>`Deaktiviert`},"DISPLAYS.SAVE_EDIT":{ru:()=>`Сохранить`,en:()=>`Save`,de:()=>`Speichern`},"DISPLAYS.SAVE_NEW":{ru:()=>`Подключить`,en:()=>`Connect`,de:()=>`Verbinden`},"DISPLAYS.TABLE.ABILITIES":{ru:()=>`Доступные действия`,en:()=>`Available actions`,de:()=>`Verfügbare Aktionen`},"DISPLAYS.TABLE.BACKGROUND":{ru:()=>`Фон`,en:()=>`BG`,de:()=>`BG-Image`},"DISPLAYS.TABLE.ROW_ACTIONS":{ru:()=>`Действия`,en:()=>`Actions`,de:()=>`Aktionen`},"DISPLAYS.TABLE.TODAY":{ru:()=>`Расписание на сегодня`,en:()=>`Schedule for today`,de:()=>`Zeitplan für heute`},"DISPLAYS.TABLE.WEEK":{ru:()=>`Расписание на неделю`,en:()=>`Schedule for the week`,de:()=>`Wochenplan`},"DISPLAYS.WEEK_GROUP_PREFIX":{ru:()=>`Переговорные из группы:`,en:()=>`Meeting rooms from group:`,de:()=>`Besprechungsräume aus der Gruppe:`},"TREE_SELECT.CANCEL":{ru:()=>`Отмена`,en:()=>`Cancel`,de:()=>`Abbrechen`},"TREE_SELECT.COLLAPSE_ALL":{ru:()=>`Свернуть все`,en:()=>`Collapse all`,de:()=>`Alles zuklappen`},"TREE_SELECT.EXPAND_ALL":{ru:()=>`Развернуть все`,en:()=>`Expand all`,de:()=>`Alles erweitern`},"TREE_SELECT.SEARCH.EMPTY_DESCRIPTION":{ru:()=>`Попробуйте изменить запрос`,en:()=>`Try changing your query`,de:()=>`Versuchen Sie, die Anfrage zu ändern`},"TREE_SELECT.SEARCH.EMPTY_TITLE":{ru:()=>`Ничего не найдено`,en:()=>`Nothing found`,de:()=>`Nichts gefunden`},"TREE_SELECT.SEARCH.PLACEHOLDER_OFFICE":{ru:()=>`Введите название офиса`,en:()=>`Search offices`,de:()=>`Büronamen eingeben`},"TREE_SELECT.SEARCH.PLACEHOLDER_ROOM":{ru:()=>`Введите название переговорной`,en:()=>`Enter meeting room name`,de:()=>`Besprechungsraumnamen eingeben`},"TREE_SELECT.SELECT":{ru:()=>`Выбрать`,en:()=>`Select`,de:()=>`Auswählen`},"UPLOAD_FILE.CANCEL":{ru:()=>`Отмена`,en:()=>`Cancel`,de:()=>`Abbrechen`},"UPLOAD_FILE.CROP":{ru:()=>`Обрезать`,en:()=>`Crop`,de:()=>`Zuschneiden`},"UPLOAD_FILE.DELETE":{ru:()=>`Удалить`,en:()=>`Delete`,de:()=>`Löschen`},"UPLOAD_FILE.MAX_IMAGE_SIZE":{ru:()=>`Максимальный размер изображения 5 МБ`,en:()=>`Max image size is 5 MB`,de:()=>`Die maximale Bildgröße beträgt 5 MB`},"UPLOAD_FILE.REPLACE":{ru:()=>`Заменить`,en:()=>`Replace`,de:()=>`Ersetzen`},"UPLOAD_FILE.YOUR_IMAGE":{ru:()=>`Ваше изображение`,en:()=>`Your image`,de:()=>`Ihr bild`}};var Ne=e=>Object.fromEntries(Object.entries(vo).map(([o,t])=>[o,t[e]]));var _a={ru:Ne(`ru`),en:Ne(`en`),de:Ne(`de`)};function yo(e,o){if(e&1&&nh(0,`mat-progress-spinner`,0),e&2){let t=MD();eh(`aria-label`,t.text(`DISPLAYS.PAGE_TITLE`))}}function _o(e,o){if(e&1&&(bi(0,`div`,2)(1,`button`,5),ow(2),Zc(),bi(3,`button`,6),ow(4),Zc()()),e&2){let t=MD(2);Uv(2),Ch(t.text(`DISPLAYS.LINKS_TO_APP`)),Uv(2),Ch(t.text(`DISPLAYS.CONNECT_DEVICE`))}}function xo(e,o){if(e&1){let t=_D();bi(0,`un-displays-table`,7),ch(`selectedChange`,function(a){Tu(t);let r=MD(2);return _u(r.selected.set(a))}),Zc()}if(e&2){let t=MD(2);th(`displays`,t.rows())(`writable`,t.writable())(`selected`,t.selected())}}function ko(e,o){if(e&1){let t=_D();bi(0,`button`,10),ch(`click`,function(){Tu(t);let a=MD(3);return _u(a.repeat())}),ow(1),Zc()}if(e&2){let t=MD(3);Uv(),Ch(t.text(`DISPLAYS.PORT.RETRY`))}}function So(e,o){if(e&1&&(bi(0,`p`,8),ow(1),Zc(),hD(2,ko,2,1,`button`,9)),e&2){let t=MD(2);Uv(),Ch(t.text(`DISPLAYS.NO_DISPLAYS`)),Uv(),mD(t.repeatable()?2:-1)}}function Co(e,o){if(e&1){let t=_D();bi(0,`header`)(1,`h1`),ow(2),Zc(),bi(3,`p`,1),ow(4),Zc(),hD(5,_o,5,2,`div`,2),Zc(),bi(6,`un-displays-filters`,3),Mh(`filterChange`,function(a){Tu(t);let r=MD();return lw(r.filter,a)||(r.filter=a),_u(a)}),Zc(),hD(7,xo,1,3,`un-displays-table`,4)(8,So,3,2)}if(e&2){let t=MD();Uv(2),Ch(t.text(`DISPLAYS.PAGE_TITLE`)),Uv(2),Ch(t.counter()),Uv(),mD(t.writable()?5:-1),Uv(),th(`spaces`,t.spaces()),Nh(`filter`,t.filter),Uv(),mD(t.rows().length?7:8)}}var wo=[];var No=[];var xa=class e{api=T(gt);state=T(Tt);formatter=T(p);session=T(Se);toasts=T(f);filter=zo(Xn);spaces=xw(()=>this.state.spaces().value??No);waiting=xw(()=>this.state.displays().phase===`loading`&&!this.state.displays().value);repeatable=xw(()=>{let{error:o}=this.state.displays();return o!==null&&o.status!==403});list=xw(()=>this.state.displays().value??wo);rows=xw(()=>Jn(this.list(),this.filter()));counter=xw(()=>{let o=this.rows();return`${this.text(`DISPLAYS.COUNTER_PREFIX`)} ${ta(o)} ${this.text(`DISPLAYS.COUNTER_OF`)} ${o.length}`});writable=xw(()=>this.api.canWrite());selected=Rw({source:this.rows,computation:()=>/* @__PURE__ */ new Set});constructor(){Zu(()=>{this.state.displays().phase===`idle`&&this.api.canRead()&&Ph(()=>this.state.open())}),Zu(()=>{let{error:o}=this.state.displays();o&&Ph(()=>this.reportFailure(o.message))})}text(o){return this.formatter.format(o)}repeat(){this.state.reload()}reportFailure(o){let t=this.session.state();t.status===`authenticated`&&this.toasts.forSession(t.context)?.error({message:o||this.text(`DISPLAYS.ERROR`)})}static ɵfac=function(t){return new(t||e)};static ɵcmp=vI({type:e,selectors:[[`un-displays-page`]],features:[gw([gt,Tt,p,{provide:g,useValue:_a}])],decls:2,vars:1,consts:[[`mode`,`indeterminate`,`diameter`,`48`,1,`loader`],[`aria-live`,`polite`,1,`count`],[1,`buttons`],[3,`filterChange`,`spaces`,`filter`],[3,`displays`,`writable`,`selected`],[`matButton`,`outlined`,`type`,`button`,`disabled`,``,1,`un-mat-m`,`un-mat-square`],[`matButton`,`filled`,`type`,`button`,`disabled`,``,1,`un-mat-m`,`un-mat-square`],[3,`selectedChange`,`displays`,`writable`,`selected`],[1,`empty`],[`matButton`,`text`,`type`,`button`,1,`repeat`],[`matButton`,`text`,`type`,`button`,1,`repeat`,3,`click`]],template:function(t,n){t&1&&hD(0,yo,1,1,`mat-progress-spinner`,0)(1,Co,9,6),t&2&&mD(n.waiting()?0:1)},dependencies:[ee,ne,$t,Kn],styles:[`[_nghost-%COMP%]{display:block;padding-bottom:32px;background:var(--%NS%mat-sys-surface);color:var(--%NS%mat-sys-on-surface)}.loader[_ngcontent-%COMP%]{margin:64px auto}header[_ngcontent-%COMP%]{display:flex;box-sizing:border-box;min-height:156px;align-items:center;gap:8px;padding:32px 0 24px}h1[_ngcontent-%COMP%]{margin:0;font-size:24px;font-weight:600;line-height:34px}.count[_ngcontent-%COMP%]{margin:6px 0 0;color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-medium);letter-spacing:0}.buttons[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:16px;margin-left:auto}.empty[_ngcontent-%COMP%]{margin:32px 0 16px;text-align:center;font:var(--%NS%mat-sys-body-large)}.repeat[_ngcontent-%COMP%]{display:block;margin:0 auto}@media(max-width:1199px){header[_ngcontent-%COMP%]{min-height:0;flex-wrap:wrap;padding:16px 0 24px}.count[_ngcontent-%COMP%]{margin:0}.buttons[_ngcontent-%COMP%]{width:100%;margin:8px 0 0;gap:8px}un-displays-table[_ngcontent-%COMP%]{display:block;margin-top:16px}}`]})};export{xa as DisplaysPageComponent};