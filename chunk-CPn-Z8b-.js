import{n as ve,t as W}from"./chunk-C58H5Ztk.js";import{_ as zo,a as Et$1,c as It$1,d as Ro,f as Xt,g as dn,h as ct,i as Dt$1,l as Mi$1,m as _n,n as At,o as Gn$1,p as Zt,r as Dn$1,s as Gt,t as Ai$1,u as Ot$1}from"./chunk-KNvlVHlK.js";import{a as vt$1,i as ut$1,n as K$1,r as Mi$2,t as Di$1}from"./chunk-BLiTvYKG.js";import{_ as un,c as bt$1,d as ii$1,g as ri$1,h as oi$1,i as Nn$1,n as Mn$1,s as V,t as It$2,u as ht$1}from"./chunk-DjIfC-AC.js";import{t as Z}from"./chunk-CCbLnVoV.js";import{a as ae}from"./chunk-CDxUNsri.js";import{t as l}from"./chunk-ChvzpwA3.js";import{n as It$3}from"./chunk-DcyZWb9W.js";import{v as pe,x}from"./chunk-DAKil-UE.js";import{t as c}from"./chunk-Cu09ZEPD.js";import"./chunk-VDQggIlA.js";import"./chunk-DY8mLevy.js";import{N as f,n as p,t as g}from"./main-RBHOAOYB.js";import{n as Se,r as ce}from"./chunk-NDerh6so.js";import{c as c$1,i as G$1,l as m,t as A}from"./chunk-XJgNfAxC.js";import"./chunk-BWn5OGFq.js";import{n as p$1,r as x$1,t as i}from"./chunk-BYM1Y7ed.js";import{i as s,r as p$2}from"./chunk-BWBzLs_3.js";import{c as X}from"./chunk-6MX8qBh-.js";import"./chunk-Cn71X-uw.js";import"./chunk-QemGkqAc.js";import"./chunk-CWXIRDrV.js";import"./chunk-D2lW3fz0.js";import{S as ae$1,T as de,d as Gt$1,h as Pi$1,k as pt$1,x as Ve}from"./chunk-Bv7Xj_6t.js";import"./chunk-BeRdOQK6.js";import"./chunk-QnrC01Ok.js";import{s as k}from"./chunk-oe-0J3t8.js";import"./chunk-CVzGDXHy.js";import{$t as Zc,B as LD,Cr as vI,Dt as Th,Fn as hD,Ft as Up,G as MD,Gn as kD,H as Lf,K as Mh,Kn as kF,Kr as zo$1,Kt as Xp,Ln as hh,Lr as xw,Lt as Uv,Nn as ge,O as ID,On as eh,Ot as Tu,P as J,Pn as gw,Q as Nh,Rr as yD,Rt as VF,S as Fu,Sr as vD,Tr as vh,Un as jh,Wn as ju,Wr as zD,Zn as le,_n as bv,_r as tu,a as AF,ar as mw,at as Or,d as Ch,dn as _u,dt as Pi$2,fr as qe,gn as bi$1,gr as th,h as ED,hr as sh,ht as RF,jn as fh,jr as xD,k as II,kn as el,kt as Tw,ln as _o,lr as ow,mn as bI,n as A$1,nn as Zu,nr as lw,nt as OF,or as nh,r as AD,rn as _D,rr as mD,s as BF,st as PD,t as $F,tt as OD,ut as Ph,vt as Rw,w as Gm,wn as dh,wt as T,xn as ch,xr as uy,yn as ce$1,zn as ih,zr as yh}from"./chunk-MBifJ-hc.js";import{n as s$1,t as r}from"./chunk-DxqKAYlM.js";var Xn=new A$1(`mat-progress-spinner-default-options`,{providedIn:`root`,factory:()=>({diameter:Cn})});var Cn=100;var Zn=10;var kn=(()=>{class n{_elementRef=T(Or);_noopAnimations;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor=`primary`;_determinateCircle;constructor(){let e=T(Xn),a=It$2(),i=this._elementRef.nativeElement;this._noopAnimations=a===`di-disabled`&&!!e&&!e._forceAnimations,this.mode=i.nodeName.toLowerCase()===`mat-spinner`?`indeterminate`:`determinate`,!this._noopAnimations&&a===`reduced-motion`&&i.classList.add(`mat-progress-spinner-reduced-motion`),e&&(e.color&&(this.color=this._defaultColor=e.color),e.diameter&&(this.diameter=e.diameter),e.strokeWidth&&(this.strokeWidth=e.strokeWidth))}mode;get value(){return this.mode===`determinate`?this._value:0}set value(e){this._value=Math.max(0,Math.min(100,e||0))}_value=0;get diameter(){return this._diameter}set diameter(e){this._diameter=e||0}_diameter=Cn;get strokeWidth(){return this._strokeWidth??this.diameter/10}set strokeWidth(e){this._strokeWidth=e||0}_strokeWidth;_circleRadius(){return(this.diameter-Zn)/2}_viewBox(){let e=this._circleRadius()*2+this.strokeWidth;return`0 0 ${e} ${e}`}_strokeCircumference(){return 2*Math.PI*this._circleRadius()}_strokeDashOffset(){return this.mode===`determinate`?this._strokeCircumference()*(100-this._value)/100:null}_circleStrokeWidth(){return this.strokeWidth/this.diameter*100}static ɵfac=function(a){return new(a||n)};static ɵcmp=(function(){let e=[`determinateSpinner`];function a(i,l){if(i&1&&(Fu(),bi$1(0,`svg`,11),nh(1,`circle`,12),Zc()),i&2){let c=MD();eh(`viewBox`,c._viewBox()),Uv(),yh(`stroke-dasharray`,c._strokeCircumference(),`px`)(`stroke-dashoffset`,c._strokeCircumference()/2,`px`)(`stroke-width`,c._circleStrokeWidth(),`%`),eh(`r`,c._circleRadius())}}return vI({type:n,selectors:[[`mat-progress-spinner`],[`mat-spinner`]],viewQuery:function(l,c){if(l&1&&fh(e,5),l&2){let m;OD(m=kD())&&(c._determinateCircle=m.first)}},hostAttrs:[`role`,`progressbar`,`tabindex`,`-1`,1,`mat-mdc-progress-spinner`,`mdc-circular-progress`],hostVars:18,hostBindings:function(l,c){l&2&&(eh(`aria-valuemin`,0)(`aria-valuemax`,100)(`aria-valuenow`,c.mode===`determinate`?c.value:null)(`mode`,c.mode),zD(`mat-`+c.color),yh(`width`,c.diameter,`px`)(`height`,c.diameter,`px`)(`--%NS%mat-progress-spinner-size`,c.diameter+`px`)(`--%NS%mat-progress-spinner-active-indicator-width`,c.diameter+`px`),vh(`_mat-animation-noopable`,c._noopAnimations)(`mdc-circular-progress--indeterminate`,c.mode===`indeterminate`))},inputs:{color:`color`,mode:`mode`,value:[2,`value`,`value`,$F],diameter:[2,`diameter`,`diameter`,$F],strokeWidth:[2,`strokeWidth`,`strokeWidth`,$F]},exportAs:[`matProgressSpinner`],decls:14,vars:11,consts:[[`circle`,``],[`determinateSpinner`,``],[`aria-hidden`,`true`,1,`mdc-circular-progress__determinate-container`],[`xmlns`,`http://www.w3.org/2000/svg`,`focusable`,`false`,1,`mdc-circular-progress__determinate-circle-graphic`],[`cx`,`50%`,`cy`,`50%`,1,`mdc-circular-progress__determinate-circle`],[`aria-hidden`,`true`,1,`mdc-circular-progress__indeterminate-container`],[1,`mdc-circular-progress__spinner-layer`],[1,`mdc-circular-progress__circle-clipper`,`mdc-circular-progress__circle-left`],[3,`ngTemplateOutlet`],[1,`mdc-circular-progress__gap-patch`],[1,`mdc-circular-progress__circle-clipper`,`mdc-circular-progress__circle-right`],[`xmlns`,`http://www.w3.org/2000/svg`,`focusable`,`false`,1,`mdc-circular-progress__indeterminate-circle-graphic`],[`cx`,`50%`,`cy`,`50%`]],template:function(l,c){if(l&1&&(Up(0,a,2,8,`ng-template`,null,0,Tw),bi$1(2,`div`,2,1),Fu(),bi$1(4,`svg`,3),nh(5,`circle`,4),Zc()(),ju(),bi$1(6,`div`,5)(7,`div`,6)(8,`div`,7),ih(9,8),Zc(),bi$1(10,`div`,9),ih(11,8),Zc(),bi$1(12,`div`,10),ih(13,8),Zc()()()),l&2){let m=PD(1);Uv(4),eh(`viewBox`,c._viewBox()),Uv(),yh(`stroke-dasharray`,c._strokeCircumference(),`px`)(`stroke-dashoffset`,c._strokeDashOffset(),`px`)(`stroke-width`,c._circleStrokeWidth(),`%`),eh(`r`,c._circleRadius()),Uv(4),th(`ngTemplateOutlet`,m),Uv(2),th(`ngTemplateOutlet`,m),Uv(2),th(`ngTemplateOutlet`,m)}},dependencies:[k],styles:[`.mat-mdc-progress-spinner {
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
`],encapsulation:2})})()}return n})();var Jn=[`*`];var mt=class n{label=RF.required();count=RF.required();close=RF.required();closed=AF();static ɵfac=function(e){return new(e||n)};static ɵcmp=vI({type:n,selectors:[[`un-selection-bar`]],hostAttrs:[`role`,`region`],hostVars:1,hostBindings:function(e,a){e&2&&eh(`aria-label`,a.label())},inputs:{label:[1,`label`],count:[1,`count`],close:[1,`close`]},outputs:{closed:`closed`},ngContentSelectors:Jn,decls:6,vars:3,consts:[[`aria-live`,`polite`],[1,`actions`],[`matIconButton`,``,`type`,`button`,1,`close`,3,`click`],[`unIcon`,`close`]],template:function(e,a){e&1&&(xD(),bi$1(0,`p`,0),ow(1),Zc(),bi$1(2,`div`,1),AD(3),Zc(),bi$1(4,`button`,2),ch(`click`,function(){return a.closed.emit()}),nh(5,`mat-icon`,3),Zc()),e&2&&(Uv(),Th(``,a.label(),` `,a.count()),Uv(3),eh(`aria-label`,a.close()))},dependencies:[Zt,It$1],styles:[`[_nghost-%COMP%]{position:fixed;z-index:10;bottom:24px;left:50%;display:flex;box-sizing:border-box;width:max-content;max-width:calc(100% - 32px);min-height:56px;align-items:center;gap:8px;padding:4px 8px 4px 24px;border-radius:28px;background:var(--%NS%mat-sys-surface-container-lowest);box-shadow:var(--%NS%mat-sys-level3);color:var(--%NS%mat-sys-on-surface);translate:-50%}p[_ngcontent-%COMP%]{flex:1;margin:0;font:var(--%NS%mat-sys-body-medium);letter-spacing:var(--%NS%mat-sys-body-medium-tracking)}.actions[_ngcontent-%COMP%]{display:flex;gap:8px}.close[_ngcontent-%COMP%]{--%NS%mat-icon-button-state-layer-size: 40px;margin:4px}@media(max-width:599px){[_nghost-%COMP%]{width:calc(100% - 32px);flex-wrap:wrap;bottom:16px;gap:0;padding-left:16px}.close[_ngcontent-%COMP%]{order:1}.actions[_ngcontent-%COMP%]{order:2;width:100%;margin-left:-16px}}`]})};var Ne=class{_multiple;_emitChanges;compareWith;_selection=/* @__PURE__ */ new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new J;bulk={select:t=>this._select(t),deselect:t=>this._deselect(t),setSelection:t=>this._setSelection(t)};constructor(t=!1,e,a=!0,i){this._multiple=t,this._emitChanges=a,this.compareWith=i,e&&e.length&&(t?e.forEach(l=>this._markSelected(l)):this._markSelected(e[0]),this._selectedToEmit.length=0)}select(...t){return this._select(t)}deselect(...t){return this._deselect(t)}setSelection(...t){return this._setSelection(t)}toggle(t){return this.isSelected(t)?this.deselect(t):this.select(t)}clear(t=!0){this._unmarkAll();let e=this._hasQueuedChanges();return t&&this._emitChangeEvent(),e}isSelected(t){return this._selection.has(this._getConcreteValue(t))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(t){this._multiple&&this.selected&&this._selected.sort(t)}isMultipleSelection(){return this._multiple}_select(t){this._verifyValueAssignment(t),t.forEach(a=>this._markSelected(a));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_deselect(t){this._verifyValueAssignment(t),t.forEach(a=>this._unmarkSelected(a));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_setSelection(t){this._verifyValueAssignment(t);let e=this.selected,a=new Set(t.map(l=>this._getConcreteValue(l)));t.forEach(l=>this._markSelected(l)),e.filter(l=>!a.has(this._getConcreteValue(l,a))).forEach(l=>this._unmarkSelected(l));let i=this._hasQueuedChanges();return this._emitChangeEvent(),i}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(t){t=this._getConcreteValue(t),this.isSelected(t)||(this._multiple||this._unmarkAll(),this.isSelected(t)||this._selection.add(t),this._emitChanges&&this._selectedToEmit.push(t))}_unmarkSelected(t){t=this._getConcreteValue(t),this.isSelected(t)&&(this._selection.delete(t),this._emitChanges&&this._deselectedToEmit.push(t))}_unmarkAll(){this.isEmpty()||this._selection.forEach(t=>this._unmarkSelected(t))}_verifyValueAssignment(t){t.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(t,e){if(this.compareWith){e=e??this._selection;for(let a of e)if(this.compareWith(t,a))return a;return t}else return t}};var In=new A$1(`MAT_BUTTON_TOGGLE_DEFAULT_OPTIONS`,{providedIn:`root`,factory:()=>({hideSingleSelectionIndicator:!1,hideMultipleSelectionIndicator:!1,disabledInteractive:!1})});var Dn=new A$1(`MatButtonToggleGroup`);var ra={provide:pe,useExisting:_o(()=>It),multi:!0};var pt=class{source;value;constructor(t,e){this.source=t,this.value=e}};var It=(()=>{class n{_changeDetector=T(VF);_dir=T(pt$1,{optional:!0});_multiple=!1;_disabled=!1;_disabledInteractive=!1;_selectionModel;_rawValue;_controlValueAccessorChangeFn=()=>{};_onTouched=()=>{};_buttonToggles;appearance;get name(){return this._name}set name(e){this._name=e,this._markButtonsForCheck()}_name=T(Ve).getId(`mat-button-toggle-group-`);vertical=!1;get value(){let e=this._selectionModel?this._selectionModel.selected:[];return this.multiple?e.map(a=>a.value):e[0]?e[0].value:void 0}set value(e){this._setSelectionByValue(e),this.valueChange.emit(this.value)}valueChange=new qe;get selected(){let e=this._selectionModel?this._selectionModel.selected:[];return this.multiple?e:e[0]||null}get multiple(){return this._multiple}set multiple(e){this._multiple=e,this._markButtonsForCheck()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markButtonsForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markButtonsForCheck()}get dir(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}change=new qe;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._markButtonsForCheck()}_hideSingleSelectionIndicator;get hideMultipleSelectionIndicator(){return this._hideMultipleSelectionIndicator}set hideMultipleSelectionIndicator(e){this._hideMultipleSelectionIndicator=e,this._markButtonsForCheck()}_hideMultipleSelectionIndicator;constructor(){let e=T(In,{optional:!0});this.appearance=e&&e.appearance?e.appearance:`standard`,this._hideSingleSelectionIndicator=e?.hideSingleSelectionIndicator??!1,this._hideMultipleSelectionIndicator=e?.hideMultipleSelectionIndicator??!1}ngOnInit(){this._selectionModel=new Ne(this.multiple,void 0,!1)}ngAfterContentInit(){this._selectionModel.select(...this._buttonToggles.filter(e=>e.checked)),this.multiple||this._initializeTabIndex()}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}_keydown(e){if(this.multiple||this.disabled||Pi$1(e))return;let i=e.target.id,l=this._buttonToggles.toArray().findIndex(m=>m.buttonId===i),c=null;switch(e.keyCode){case 32:case 13:c=this._buttonToggles.get(l)||null;break;case 38:c=this._getNextButton(l,-1);break;case 37:c=this._getNextButton(l,this.dir===`ltr`?-1:1);break;case 40:c=this._getNextButton(l,1);break;case 39:c=this._getNextButton(l,this.dir===`ltr`?1:-1);break;default:return}c&&(e.preventDefault(),c._onButtonClick(),c.focus())}_emitChangeEvent(e){let a=new pt(e,this.value);this._rawValue=a.value,this._controlValueAccessorChangeFn(a.value),this.change.emit(a)}_syncButtonToggle(e,a,i=!1,l=!1){!this.multiple&&this.selected&&!e.checked&&(this.selected.checked=!1),this._selectionModel?a?this._selectionModel.select(e):this._selectionModel.deselect(e):l=!0,l?Promise.resolve().then(()=>this._updateModelValue(e,i)):this._updateModelValue(e,i)}_isSelected(e){return this._selectionModel&&this._selectionModel.isSelected(e)}_isPrechecked(e){return typeof this._rawValue>`u`?!1:this.multiple&&Array.isArray(this._rawValue)?this._rawValue.some(a=>e.value!=null&&a===e.value):e.value===this._rawValue}_initializeTabIndex(){if(this._buttonToggles.forEach(e=>{e.tabIndex=-1}),this.selected)this.selected.tabIndex=0;else for(let e=0;e<this._buttonToggles.length;e++){let a=this._buttonToggles.get(e);if(!a.disabled){a.tabIndex=0;break}}}_getNextButton(e,a){let i=this._buttonToggles;for(let l=1;l<=i.length;l++){let c=(e+a*l+i.length)%i.length,m=i.get(c);if(m&&!m.disabled)return m}return null}_setSelectionByValue(e){if(this._rawValue=e,!this._buttonToggles)return;let a=this._buttonToggles.toArray();if(this.multiple&&e?(this._clearSelection(),e.forEach(i=>this._selectValue(i,a))):(this._clearSelection(),this._selectValue(e,a)),!this.multiple&&a.every(i=>i.tabIndex===-1)){for(let i of a)if(!i.disabled){i.tabIndex=0;break}}}_clearSelection(){this._selectionModel.clear(),this._buttonToggles.forEach(e=>{e.checked=!1,this.multiple||(e.tabIndex=-1)})}_selectValue(e,a){for(let i of a)if(i.value===e){i.checked=!0,this._selectionModel.select(i),this.multiple||(i.tabIndex=0);break}}_updateModelValue(e,a){a&&this._emitChangeEvent(e),this.valueChange.emit(this.value)}_markButtonsForCheck(){this._buttonToggles?.forEach(e=>e._markForCheck())}static ɵfac=function(a){return new(a||n)};static ɵdir=bI({type:n,selectors:[[`mat-button-toggle-group`]],contentQueries:function(a,i,l){if(a&1&&dh(l,gt,5),a&2){let c;OD(c=kD())&&(i._buttonToggles=c)}},hostAttrs:[1,`mat-button-toggle-group`],hostVars:6,hostBindings:function(a,i){a&1&&ch(`keydown`,function(c){return i._keydown(c)}),a&2&&(eh(`role`,i.multiple?`group`:`radiogroup`)(`aria-disabled`,i.disabled),vh(`mat-button-toggle-vertical`,i.vertical)(`mat-button-toggle-group-appearance-standard`,i.appearance===`standard`))},inputs:{appearance:`appearance`,name:`name`,vertical:[2,`vertical`,`vertical`,BF],value:`value`,multiple:[2,`multiple`,`multiple`,BF],disabled:[2,`disabled`,`disabled`,BF],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,BF],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,BF],hideMultipleSelectionIndicator:[2,`hideMultipleSelectionIndicator`,`hideMultipleSelectionIndicator`,BF]},outputs:{valueChange:`valueChange`,change:`change`},exportAs:[`matButtonToggleGroup`],features:[gw([ra,{provide:Dn,useExisting:n}])]})}return n})();var gt=(()=>{class n{_changeDetectorRef=T(VF);_elementRef=T(Or);_focusMonitor=T(Gt$1);_idGenerator=T(Ve);_animationDisabled=V();_checked=!1;ariaLabel;ariaLabelledby=null;_buttonElement;buttonToggleGroup;get buttonId(){return`${this.id}-button`}id;name;value;get tabIndex(){return this._tabIndex()}set tabIndex(e){this._tabIndex.set(e)}_tabIndex;disableRipple=!1;get appearance(){return this.buttonToggleGroup?this.buttonToggleGroup.appearance:this._appearance}set appearance(e){this._appearance=e}_appearance;get checked(){return this.buttonToggleGroup?this.buttonToggleGroup._isSelected(this):this._checked}set checked(e){e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&this.buttonToggleGroup._syncButtonToggle(this,this._checked),this._changeDetectorRef.markForCheck())}get disabled(){return this._disabled||this.buttonToggleGroup&&this.buttonToggleGroup.disabled}set disabled(e){this._disabled=e}_disabled=!1;get disabledInteractive(){return this._disabledInteractive||this.buttonToggleGroup!==null&&this.buttonToggleGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new qe;constructor(){T(ae$1).load(Nn$1);let e=T(Dn,{optional:!0}),a=T(new jh(`tabindex`),{optional:!0})||``,i=T(In,{optional:!0});this._tabIndex=zo$1(parseInt(a)||0),this.buttonToggleGroup=e,this._appearance=i&&i.appearance?i.appearance:`standard`,this._disabledInteractive=i?.disabledInteractive??!1}ngOnInit(){let e=this.buttonToggleGroup;this.id=this.id||this._idGenerator.getId(`mat-button-toggle-`),e&&(e._isPrechecked(this)?this.checked=!0:e._isSelected(this)!==this._checked&&e._syncButtonToggle(this,this._checked))}ngAfterViewInit(){this._animationDisabled||this._elementRef.nativeElement.classList.add(`mat-button-toggle-animations-enabled`),this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){let e=this.buttonToggleGroup;this._focusMonitor.stopMonitoring(this._elementRef),e&&e._isSelected(this)&&e._syncButtonToggle(this,!1,!1,!0)}focus(e){this._buttonElement.nativeElement.focus(e)}_onButtonClick(){if(this.disabled)return;let e=this.isSingleSelector()?!0:!this._checked;if(e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&(this.buttonToggleGroup._syncButtonToggle(this,this._checked,!0),this.buttonToggleGroup._onTouched())),this.isSingleSelector()){let a=this.buttonToggleGroup._buttonToggles.find(i=>i.tabIndex===0);a&&(a.tabIndex=-1),this.tabIndex=0}this.change.emit(new pt(this,this.value))}_markForCheck(){this._changeDetectorRef.markForCheck()}_getButtonName(){return this.isSingleSelector()?this.buttonToggleGroup.name:this.name||null}isSingleSelector(){return this.buttonToggleGroup&&!this.buttonToggleGroup.multiple}static ɵfac=function(a){return new(a||n)};static ɵcmp=(function(){let e=[`button`],a=[`*`];function i(l,c){if(l&1&&(bi$1(0,`div`,2),nh(1,`mat-pseudo-checkbox`,6),Zc()),l&2){let m=MD();Uv(),th(`disabled`,m.disabled)}}return vI({type:n,selectors:[[`mat-button-toggle`]],viewQuery:function(c,m){if(c&1&&fh(e,5),c&2){let D;OD(D=kD())&&(m._buttonElement=D.first)}},hostAttrs:[`role`,`presentation`,1,`mat-button-toggle`],hostVars:14,hostBindings:function(c,m){c&1&&ch(`focus`,function(){return m.focus()}),c&2&&(eh(`aria-label`,null)(`aria-labelledby`,null)(`id`,m.id)(`name`,null),vh(`mat-button-toggle-standalone`,!m.buttonToggleGroup)(`mat-button-toggle-checked`,m.checked)(`mat-button-toggle-disabled`,m.disabled)(`mat-button-toggle-disabled-interactive`,m.disabledInteractive)(`mat-button-toggle-appearance-standard`,m.appearance===`standard`))},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],id:`id`,name:`name`,value:`value`,tabIndex:`tabIndex`,disableRipple:[2,`disableRipple`,`disableRipple`,BF],appearance:`appearance`,checked:[2,`checked`,`checked`,BF],disabled:[2,`disabled`,`disabled`,BF],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,BF]},outputs:{change:`change`},exportAs:[`matButtonToggle`],ngContentSelectors:a,decls:7,vars:13,consts:[[`button`,``],[`type`,`button`,1,`mat-button-toggle-button`,`mat-focus-indicator`,3,`click`,`id`,`disabled`],[1,`mat-button-toggle-checkbox-wrapper`],[1,`mat-button-toggle-label-content`],[1,`mat-button-toggle-focus-overlay`],[`matRipple`,``,1,`mat-button-toggle-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,3,`disabled`]],template:function(c,m){if(c&1&&(xD(),bi$1(0,`button`,1,0),ch(`click`,function(){return m._onButtonClick()}),hD(2,i,2,1,`div`,2),bi$1(3,`span`,3),AD(4),Zc()(),nh(5,`span`,4)(6,`span`,5)),c&2){let D=PD(1);th(`id`,m.buttonId)(`disabled`,m.disabled&&!m.disabledInteractive||null),eh(`role`,m.isSingleSelector()?`radio`:`button`)(`tabindex`,m.disabled&&!m.disabledInteractive?-1:m.tabIndex)(`aria-pressed`,m.isSingleSelector()?null:m.checked)(`aria-checked`,m.isSingleSelector()?m.checked:null)(`name`,m._getButtonName())(`aria-label`,m.ariaLabel)(`aria-labelledby`,m.ariaLabelledby)(`aria-disabled`,m.disabled&&m.disabledInteractive?`true`:null),Uv(2),mD(m.buttonToggleGroup&&(!m.buttonToggleGroup.multiple&&!m.buttonToggleGroup.hideSingleSelectionIndicator||m.buttonToggleGroup.multiple&&!m.buttonToggleGroup.hideMultipleSelectionIndicator)?2:-1),Uv(4),th(`matRippleTrigger`,D)(`matRippleDisabled`,m.disableRipple||m.disabled)}},dependencies:[un,_n],styles:[`.mat-button-toggle-standalone,
.mat-button-toggle-group {
  position: relative;
  display: inline-flex;
  flex-direction: row;
  white-space: nowrap;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  border-radius: var(--%NS%mat-button-toggle-legacy-shape);
  transform: translateZ(0);
}
.mat-button-toggle-standalone:not([class*=mat-elevation-z]),
.mat-button-toggle-group:not([class*=mat-elevation-z]) {
  box-shadow: 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12);
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone,
  .mat-button-toggle-group {
    outline: solid 1px;
  }
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
.mat-button-toggle-group-appearance-standard {
  border-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard .mat-pseudo-checkbox,
.mat-button-toggle-group-appearance-standard .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-button-toggle-selected-state-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard:not([class*=mat-elevation-z]),
.mat-button-toggle-group-appearance-standard:not([class*=mat-elevation-z]) {
  box-shadow: none;
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
  .mat-button-toggle-group-appearance-standard {
    outline: 0;
  }
}

.mat-button-toggle-vertical {
  flex-direction: column;
}
.mat-button-toggle-vertical .mat-button-toggle-label-content {
  display: block;
}

.mat-button-toggle {
  white-space: nowrap;
  position: relative;
  color: var(--%NS%mat-button-toggle-legacy-text-color);
  font-family: var(--%NS%mat-button-toggle-legacy-label-text-font);
  font-size: var(--%NS%mat-button-toggle-legacy-label-text-size);
  line-height: var(--%NS%mat-button-toggle-legacy-label-text-line-height);
  font-weight: var(--%NS%mat-button-toggle-legacy-label-text-weight);
  letter-spacing: var(--%NS%mat-button-toggle-legacy-label-text-tracking);
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-button-toggle-legacy-selected-state-text-color);
}
.mat-button-toggle.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-legacy-focus-state-layer-opacity);
}
.mat-button-toggle .mat-icon svg {
  vertical-align: top;
}

.mat-button-toggle-checkbox-wrapper {
  display: inline-block;
  justify-content: flex-start;
  align-items: center;
  width: 0;
  height: 18px;
  line-height: 18px;
  overflow: hidden;
  box-sizing: border-box;
  position: absolute;
  top: 50%;
  left: 16px;
  transform: translate3d(0, -50%, 0);
}
[dir=rtl] .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 16px;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: 12px;
}
[dir=rtl] .mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 12px;
}
.mat-button-toggle-checked .mat-button-toggle-checkbox-wrapper {
  width: 18px;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-checkbox-wrapper {
  transition: width 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-checkbox-wrapper {
  transition: none;
}

.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-legacy-selected-state-text-color);
  background-color: var(--%NS%mat-button-toggle-legacy-selected-state-background-color);
}

.mat-button-toggle-disabled {
  pointer-events: none;
  color: var(--%NS%mat-button-toggle-legacy-disabled-state-text-color);
  background-color: var(--%NS%mat-button-toggle-legacy-disabled-state-background-color);
  --%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--%NS%mat-button-toggle-legacy-disabled-state-text-color);
}
.mat-button-toggle-disabled.mat-button-toggle-checked {
  background-color: var(--%NS%mat-button-toggle-legacy-disabled-selected-state-background-color);
}

.mat-button-toggle-disabled-interactive {
  pointer-events: auto;
}

.mat-button-toggle-appearance-standard {
  color: var(--%NS%mat-button-toggle-text-color, var(--%NS%mat-sys-on-surface));
  background-color: var(--%NS%mat-button-toggle-background-color, transparent);
  font-family: var(--%NS%mat-button-toggle-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-toggle-label-text-size, var(--%NS%mat-sys-label-large-size));
  line-height: var(--%NS%mat-button-toggle-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-weight: var(--%NS%mat-button-toggle-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-button-toggle-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
.mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
[dir=rtl] .mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: none;
  border-top: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-selected-state-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-toggle-selected-state-background-color, var(--%NS%mat-sys-secondary-container));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled {
  color: var(--%NS%mat-button-toggle-disabled-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-toggle-disabled-state-background-color, transparent);
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--%NS%mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-toggle-disabled-selected-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
  background-color: var(--%NS%mat-button-toggle-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-button-toggle-appearance-standard.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
@media (hover: none) {
  .mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
    display: none;
  }
}

.mat-button-toggle-label-content {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  padding: 0 16px;
  line-height: var(--%NS%mat-button-toggle-legacy-height);
  position: relative;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-label-content {
  padding: 0 12px;
  line-height: var(--%NS%mat-button-toggle-height, 40px);
}

.mat-button-toggle-label-content > * {
  vertical-align: middle;
}

.mat-button-toggle-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  background-color: var(--%NS%mat-button-toggle-legacy-state-layer-color);
}

@media (forced-colors: active) {
  .mat-button-toggle-checked .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
    opacity: 0.5;
    height: 0;
  }
  .mat-button-toggle-checked:hover .mat-button-toggle-focus-overlay {
    opacity: 0.6;
  }
  .mat-button-toggle-checked.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
  }
}
.mat-button-toggle .mat-button-toggle-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}

.mat-button-toggle-button {
  border: 0;
  background: none;
  color: inherit;
  padding: 0;
  margin: 0;
  font: inherit;
  outline: none;
  width: 100%;
  cursor: pointer;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-button {
  transition: padding 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-button {
  transition: none;
}
.mat-button-toggle-disabled .mat-button-toggle-button {
  cursor: default;
}
.mat-button-toggle-button::-moz-focus-inner {
  border: 0;
}
.mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 30px;
}
[dir=rtl] .mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 0;
  padding-right: 30px;
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard {
  --%NS%mat-focus-indicator-border-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-bottom-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-top-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
`],encapsulation:2})})()}return n})();var Pn=(()=>{class n{static ɵfac=function(a){return new(a||n)};static ɵmod=II({type:n});static ɵinj=tu({imports:[Mn$1,gt,de]})}return n})();var la=new A$1(`mat-slide-toggle-default-options`,{providedIn:`root`,factory:()=>({disableToggleValue:!1,hideIcon:!1,disabledInteractive:!1})});var ut=class{source;checked;constructor(t,e){this.source=t,this.checked=e}};var En=(()=>{class n{_elementRef=T(Or);_focusMonitor=T(Gt$1);_changeDetectorRef=T(VF);defaults=T(la);_injector=T(ce$1);_signalFormField=null;_onChange=e=>{};_onTouched=()=>{};_validatorOnChange=()=>{};_uniqueId;_checked=!1;_createChangeEvent(e){return new ut(this,e)}_labelId;get buttonId(){return`${this.id||this._uniqueId}-button`}_switchElement;focus(){this._switchElement.nativeElement.focus()}_noopAnimations=V();_focused=!1;name=null;id;labelPosition=`after`;ariaLabel=null;ariaLabelledby=null;ariaDescribedby;required=!1;color;disabled=!1;fullWidth=!1;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked=e,this._changeDetectorRef.markForCheck()}hideIcon;disabledInteractive;change=new qe;toggleChange=new qe;get inputId(){return`${this.id||this._uniqueId}-input`}constructor(){T(ae$1).load(Nn$1);let e=T(new jh(`tabindex`),{optional:!0}),a=this.defaults;this.tabIndex=e==null?0:parseInt(e)||0,this.color=a.color||`accent`,this.id=this._uniqueId=T(Ve).getId(`mat-mdc-slide-toggle-`),this.hideIcon=a.hideIcon??!1,this.disabledInteractive=a.disabledInteractive??!1,this._labelId=this._uniqueId+`-label`}ngOnInit(){this._signalFormField=this._injector.get(It$3,void 0,{optional:!0,self:!0})}ngAfterContentInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{e===`keyboard`||e===`program`?(this._focused=!0,this._changeDetectorRef.markForCheck()):e||Promise.resolve().then(()=>{this._focused=!1,this._onTouched(),this._changeDetectorRef.markForCheck()})})}ngOnChanges(e){e.required&&this._validatorOnChange()}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef)}writeValue(e){this.checked=!!e}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}validate(e){return this.required&&e.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(e){this._validatorOnChange=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck()}toggle(){this.checked=!this.checked,this._onChange(this.checked)}_emitChangeEvent(){this._onChange(this.checked),this.change.emit(this._createChangeEvent(this.checked))}_handleClick(){this.disabled||(this.toggleChange.emit(),this.defaults.disableToggleValue||(this.checked=!this.checked,this._onChange(this.checked),this.change.emit(new ut(this,this.checked))))}_getAriaLabelledBy(){return this.ariaLabelledby?this.ariaLabelledby:this.ariaLabel?null:this._labelId}static ɵfac=function(a){return new(a||n)};static ɵcmp=(function(){let e=[`switch`],a=[`*`];function i(l,c){l&1&&(bi$1(0,`span`,11),Fu(),bi$1(1,`svg`,13),nh(2,`path`,14),Zc(),bi$1(3,`svg`,15),nh(4,`path`,16),Zc()())}return vI({type:n,selectors:[[`mat-slide-toggle`]],viewQuery:function(c,m){if(c&1&&fh(e,5),c&2){let D;OD(D=kD())&&(m._switchElement=D.first)}},hostAttrs:[1,`mat-mdc-slide-toggle`],hostVars:15,hostBindings:function(c,m){c&2&&(sh(`id`,m.id),eh(`tabindex`,null)(`aria-label`,null)(`name`,null)(`aria-labelledby`,null),zD(m.color?`mat-`+m.color:``),vh(`mat-mdc-slide-toggle-focused`,m._focused)(`mat-mdc-slide-toggle-checked`,m.checked)(`mat-slide-toggle-full-width`,m.fullWidth)(`_mat-animation-noopable`,m._noopAnimations))},inputs:{name:`name`,id:`id`,labelPosition:`labelPosition`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],required:[2,`required`,`required`,BF],color:`color`,disabled:[2,`disabled`,`disabled`,BF],fullWidth:[2,`fullWidth`,`fullWidth`,BF],disableRipple:[2,`disableRipple`,`disableRipple`,BF],tabIndex:[2,`tabIndex`,`tabIndex`,l=>l==null?0:$F(l)],checked:[2,`checked`,`checked`,BF],hideIcon:[2,`hideIcon`,`hideIcon`,BF],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,BF]},outputs:{change:`change`,toggleChange:`toggleChange`},exportAs:[`matSlideToggle`],features:[gw([{provide:pe,useExisting:_o(()=>n),multi:!0},{provide:x,useExisting:n,multi:!0}]),Gm],ngContentSelectors:a,decls:14,vars:27,consts:[[`switch`,``],[`mat-internal-form-field`,``,3,`labelPosition`],[`role`,`switch`,`type`,`button`,1,`mdc-switch`,3,`click`,`tabIndex`,`disabled`],[1,`mat-mdc-slide-toggle-touch-target`],[1,`mdc-switch__track`],[1,`mdc-switch__handle-track`],[1,`mdc-switch__handle`],[1,`mdc-switch__shadow`],[1,`mdc-elevation-overlay`],[1,`mdc-switch__ripple`],[`mat-ripple`,``,1,`mat-mdc-slide-toggle-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mdc-switch__icons`],[1,`mdc-label`,3,`click`,`for`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--on`],[`d`,`M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--off`],[`d`,`M20 13H4v-2h16v2z`]],template:function(c,m){if(c&1&&(xD(),bi$1(0,`div`,1)(1,`button`,2,0),ch(`click`,function(){return m._handleClick()}),nh(3,`div`,3)(4,`span`,4),bi$1(5,`span`,5)(6,`span`,6)(7,`span`,7),nh(8,`span`,8),Zc(),bi$1(9,`span`,9),nh(10,`span`,10),Zc(),hD(11,i,5,0,`span`,11),Zc()()(),bi$1(12,`label`,12),ch(`click`,function(Be){return Be.stopPropagation()}),AD(13),Zc()()),c&2){let D=PD(2);th(`labelPosition`,m.labelPosition),Uv(),vh(`mdc-switch--selected`,m.checked)(`mdc-switch--unselected`,!m.checked)(`mdc-switch--checked`,m.checked)(`mdc-switch--disabled`,m.disabled)(`mat-mdc-slide-toggle-disabled-interactive`,m.disabledInteractive),th(`tabIndex`,m.disabled&&!m.disabledInteractive?-1:m.tabIndex)(`disabled`,m.disabled&&!m.disabledInteractive),eh(`id`,m.buttonId)(`name`,m.name)(`aria-label`,m.ariaLabel)(`aria-labelledby`,m._getAriaLabelledBy())(`aria-describedby`,m.ariaDescribedby)(`aria-required`,m.required||null)(`aria-checked`,m.checked)(`aria-disabled`,m.disabled&&m.disabledInteractive?`true`:null),Uv(9),th(`matRippleTrigger`,D)(`matRippleDisabled`,m.disableRipple||m.disabled)(`matRippleCentered`,!0),Uv(),mD(m.hideIcon?-1:11),Uv(),th(`for`,m.buttonId),eh(`id`,m._labelId)}},dependencies:[un,W],styles:[`.mdc-switch {
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  display: inline-flex;
  flex-shrink: 0;
  margin: 0;
  outline: none;
  overflow: visible;
  padding: 0;
  position: relative;
  width: var(--%NS%mat-slide-toggle-track-width, 52px);
}
.mdc-switch.mdc-switch--disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-switch.mat-mdc-slide-toggle-disabled-interactive {
  pointer-events: auto;
}

.mdc-switch__track {
  overflow: hidden;
  position: relative;
  width: 100%;
  height: var(--%NS%mat-slide-toggle-track-height, 32px);
  border-radius: var(--%NS%mat-slide-toggle-track-shape, var(--%NS%mat-sys-corner-full));
}
.mdc-switch--disabled.mdc-switch .mdc-switch__track {
  opacity: var(--%NS%mat-slide-toggle-disabled-track-opacity, 0.12);
}
.mdc-switch__track::before, .mdc-switch__track::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  width: 100%;
  border-width: var(--%NS%mat-slide-toggle-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-track-outline-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--selected .mdc-switch__track::before, .mdc-switch--selected .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-selected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-selected-track-outline-color, transparent);
}
.mdc-switch--disabled .mdc-switch__track::before, .mdc-switch--disabled .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-color, var(--%NS%mat-sys-on-surface));
}
@media (forced-colors: active) {
  .mdc-switch__track {
    border-color: currentColor;
  }
}
.mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: translateX(0);
  background: var(--%NS%mat-slide-toggle-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch--selected .mdc-switch__track::before {
  transform: translateX(-100%);
}
.mdc-switch--selected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-hover-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-focus-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:active .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-track-color, var(--%NS%mat-sys-surface-variant));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::before, .mdc-switch.mdc-switch--disabled .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch__track::after {
  transform: translateX(-100%);
  background: var(--%NS%mat-slide-toggle-selected-track-color, var(--%NS%mat-sys-primary));
}
[dir=rtl] .mdc-switch__track::after {
  transform: translateX(100%);
}
.mdc-switch--selected .mdc-switch__track::after {
  transform: translateX(0);
}
.mdc-switch--selected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:active .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-track-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::after, .mdc-switch.mdc-switch--disabled .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-track-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch__handle-track {
  height: 100%;
  pointer-events: none;
  position: absolute;
  top: 0;
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  left: 0;
  right: auto;
  transform: translateX(0);
  width: calc(100% - var(--%NS%mat-slide-toggle-handle-width));
}
[dir=rtl] .mdc-switch__handle-track {
  left: auto;
  right: 0;
}
.mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(-100%);
}

.mdc-switch__handle {
  display: flex;
  pointer-events: auto;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 0;
  right: auto;
  transition: width 75ms cubic-bezier(0.4, 0, 0.2, 1), height 75ms cubic-bezier(0.4, 0, 0.2, 1), margin 75ms cubic-bezier(0.4, 0, 0.2, 1);
  width: var(--%NS%mat-slide-toggle-handle-width);
  height: var(--%NS%mat-slide-toggle-handle-height);
  border-radius: var(--%NS%mat-slide-toggle-handle-shape, var(--%NS%mat-sys-corner-full));
}
[dir=rtl] .mdc-switch__handle {
  left: auto;
  right: 0;
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  margin: var(--%NS%mat-slide-toggle-unselected-handle-horizontal-margin, 0 8px);
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-unselected-with-icon-handle-horizontal-margin, 0 4px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  margin: var(--%NS%mat-slide-toggle-selected-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-selected-with-icon-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch__handle:has(.mdc-switch__icons) {
  width: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
}
.mat-mdc-slide-toggle .mdc-switch:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
  height: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%selected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-selected-pressed-handle-horizontal-margin, 0 22px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%unselected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-unselected-pressed-handle-horizontal-margin, 0 2px);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-handle-opacity, 1);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-handle-opacity, 0.38);
}
.mdc-switch__handle::before, .mdc-switch__handle::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  width: 100%;
  height: 100%;
  left: 0;
  position: absolute;
  top: 0;
  transition: background-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1), border-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  z-index: -1;
}
@media (forced-colors: active) {
  .mdc-switch__handle::before, .mdc-switch__handle::after {
    border-color: currentColor;
  }
}
.mdc-switch--%NS%selected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-handle-color, var(--%NS%mat-sys-on-primary));
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-handle-color, var(--%NS%mat-sys-primary-container));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:hover:not(:focus):not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:focus:not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:active .mdc-switch__handle::after, .mdc-switch--selected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-handle-color, var(--%NS%mat-sys-surface));
}
.mdc-switch--%NS%unselected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-handle-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--%NS%unselected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-handle-color, var(--%NS%mat-sys-on-surface));
}
.mdc-switch__handle::before {
  background: var(--%NS%mat-slide-toggle-handle-surface-color);
}

.mdc-switch__shadow {
  border-radius: inherit;
  bottom: 0;
  left: 0;
  position: absolute;
  right: 0;
  top: 0;
}
.mdc-switch:enabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-handle-elevation-shadow);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__shadow, .mdc-switch.mdc-switch--disabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-disabled-handle-elevation-shadow);
}

.mdc-switch__ripple {
  left: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: -1;
  width: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
  height: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
}
.mdc-switch__ripple::after {
  content: "";
  opacity: 0;
}
.mdc-switch--disabled .mdc-switch__ripple::after {
  display: none;
}
.mat-mdc-slide-toggle-disabled-interactive .mdc-switch__ripple::after {
  display: block;
}
.mdc-switch:hover .mdc-switch__ripple::after {
  transition: 75ms opacity cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:focus .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:active .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:hover:not(:focus) .mdc-switch__ripple::after, .mdc-switch--%NS%unselected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}

.mdc-switch__icons {
  position: relative;
  height: 100%;
  width: 100%;
  z-index: 1;
  transform: translateZ(0);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-icon-opacity, 0.38);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-icon-opacity, 0.38);
}

.mdc-switch__icon {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  opacity: 0;
  transition: opacity 30ms 0ms cubic-bezier(0.4, 0, 1, 1);
}
.mdc-switch--unselected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-selected-icon-color, var(--%NS%mat-sys-on-primary-container));
}
.mdc-switch--selected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch--selected .mdc-switch__icon--on,
.mdc-switch--unselected .mdc-switch__icon--off {
  opacity: 1;
  transition: opacity 45ms 30ms cubic-bezier(0, 0, 0.2, 1);
}

.mat-mdc-slide-toggle {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  -webkit-tap-highlight-color: transparent;
  outline: 0;
}
.mat-mdc-slide-toggle .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple,
.mat-mdc-slide-toggle .mdc-switch__ripple::after {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple:not(:empty),
.mat-mdc-slide-toggle .mdc-switch__ripple::after:not(:empty) {
  transform: translateZ(0);
}
.mat-mdc-slide-toggle.mat-mdc-slide-toggle-focused .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-slide-toggle .mat-internal-form-field {
  color: var(--%NS%mat-slide-toggle-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-slide-toggle-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-slide-toggle-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-slide-toggle-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-slide-toggle-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-slide-toggle-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}
.mat-mdc-slide-toggle .mat-ripple-element {
  opacity: 0.12;
}
.mat-mdc-slide-toggle .mat-focus-indicator::before {
  border-radius: 50%;
}
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle-track,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__icon,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::after,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::after {
  transition: none;
}
.mat-mdc-slide-toggle .mdc-switch:enabled + .mdc-label {
  cursor: pointer;
}
.mat-mdc-slide-toggle .mdc-switch--disabled + label {
  color: var(--%NS%mat-slide-toggle-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-slide-toggle label:empty {
  display: none;
}

.mat-slide-toggle-full-width {
  width: 100%;
}
.mat-slide-toggle-full-width .mat-internal-form-field {
  width: 100%;
  justify-content: space-between;
}
.mat-slide-toggle-full-width .mat-internal-form-field label {
  margin: 0;
  flex-grow: 1;
  text-align: end;
}
.mat-slide-toggle-full-width .mdc-form-field--align-end label {
  text-align: start;
}

.mat-mdc-slide-toggle-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-slide-toggle-touch-target-size, 48px);
  width: 100%;
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-slide-toggle-touch-target-display, block);
}
[dir=rtl] .mat-mdc-slide-toggle-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})})()}return n})();var ca=`data:image/jpeg;base64,`;function ht(n,t){return n?.startsWith(ca)?n:l(n,t)}function Tn(n){return new Promise((t,e)=>{let a=new FileReader;a.onload=()=>t(String(a.result)),a.onerror=()=>e(/* @__PURE__ */ new Error(`Picture could not be read`)),a.readAsDataURL(n)})}var On={abilityToBook:!1,abilityToStop:!1,abilityToCheckIn:!1,abilityToCheckInByQR:!1};var ke=class{constructor(t){this.display=t;if(!t)return;let{abilityToBook:e,abilityToStop:a,abilityToCheckIn:i,abilityToCheckInByQR:l}=t;this.navigation.set(t.isNavigation),this.abilities.set({abilityToBook:e,abilityToStop:a,abilityToCheckIn:i,abilityToCheckInByQR:l}),this.group.set(t.group),this.week.set(t.group?`group`:`disabled`),t.room&&this.chooseRoom(t.room)}display;navigation=zo$1(!1);room=zo$1(null);locked=zo$1(!1);week=zo$1(`disabled`);group=zo$1(null);abilities=zo$1(On);background=zo$1(void 0);picture=zo$1(null);chooseRoom(t){this.room.set(t),this.locked.set(t?.isSharedRoom??!1),this.locked()&&(this.group.set(null),this.week.set(`disabled`),this.abilities.set(On))}clearRoom(){this.room.set(null)}setAbility(t,e){this.locked()||this.abilities.update(a=>s$1(r({},a),{[t]:e}))}setWeek(t){this.locked()||this.week.set(t)}chooseBackground(t,e){this.picture.set(e),this.background.set(t)}dropBackground(){this.background.set(null)}backgroundImage(){let t=this.background();return t===void 0?this.display?.backgroundImage??null:t&&this.picture()}settings(){return r({isNavigation:this.navigation(),roomId:this.room()?.id??null,groupId:this.chosenGroup()?.id??null},this.abilities())}saved(t){return s$1(r(s$1(r({name:``,status:`online`,navigationNodeId:null,navigationSpaceId:null},this.display),{id:t,isNavigation:this.navigation(),room:this.room(),group:this.chosenGroup()}),this.abilities()),{backgroundImage:this.backgroundImage()})}chosenGroup(){return this.week()===`group`?this.group():null}};var bt=class extends ke{constructor(e){super(null);this.displays=e;this.week.set(null),this.locked.set(e.some(a=>a.room?.isSharedRoom))}displays;schedule=zo$1(!1);choices=zo$1({});ids(){return this.displays.map(({id:e})=>e)}count(e){return this.displays.filter(a=>a[e]).length}choose(e,a){this.locked()||this.choices.update(i=>s$1(r({},i),{[e]:a}))}dropBackground(){this.background.set(void 0)}changes(){return s$1(r({},this.choices()),{groupId:this.scheduled()?this.chosenGroup()?.id??null:void 0})}untouched(){return!this.background()&&Object.values(this.changes()).every(e=>e===void 0)}savedAll(){let e=Object.fromEntries(Object.entries(this.choices()).filter(([,a])=>a!==void 0));return this.displays.map(a=>r(r(r(r({},a),e),this.scheduled()?{group:this.chosenGroup()}:{}),this.background()?{backgroundImage:this.backgroundImage()}:{}))}scheduled(){return this.schedule()&&this.week()!==null}};var da=(n,t)=>t.space.id;function ma(n,t){if(n&1){let e=_D();bi$1(0,`div`,6)(1,`button`,13),ch(`click`,function(){Tu(e);let i=MD();return _u(i.toggleAll(!0))}),ow(2),Zc(),bi$1(3,`button`,13),ch(`click`,function(){Tu(e);let i=MD();return _u(i.toggleAll(!1))}),ow(4),Zc()()}if(n&2){let e=MD();Uv(2),Ch(e.text(`TREE_SELECT.EXPAND_ALL`)),Uv(2),Ch(e.text(`TREE_SELECT.COLLAPSE_ALL`))}}function pa(n,t){if(n&1&&(bi$1(0,`p`,14),ow(1),Zc(),bi$1(2,`p`),ow(3),Zc()),n&2){let e=MD();Uv(),Ch(e.text(`TREE_SELECT.SEARCH.EMPTY_TITLE`)),Uv(2),Ch(e.text(`TREE_SELECT.SEARCH.EMPTY_DESCRIPTION`))}}function ga(n,t){if(n&1){let e=_D();bi$1(0,`button`,18),ch(`click`,function(i){Tu(e);let l=MD().$implicit,c=MD();return i.stopPropagation(),_u(c.toggle(l.space))}),nh(1,`mat-icon`,19),Zc()}if(n&2){let e=MD().$implicit;eh(`aria-label`,e.space.name),Uv(),vh(`open`,e.open)}}function ua(n,t){if(n&1){let e=_D();bi$1(0,`div`,15),ch(`click`,function(){let i=Tu(e).$implicit,l=MD();return _u(l.choose(i.space))})(`keydown`,function(i){let l=Tu(e).$index,c=MD();return _u(c.move(i,l))}),hD(1,ga,2,3,`button`,16),bi$1(2,`span`,17),ow(3),Zc()()}if(n&2){let e=t.$implicit,a=MD();yh(`padding-inline-start`,8+24*e.level,`px`),vh(`top`,e.level===0)(`room`,e.space.kind===`room`)(`chosen`,e.space.id===a.chosen()),th(`tabindex`,e.space.id===a.stop()?0:-1),eh(`aria-label`,e.space.name)(`aria-level`,e.level+1)(`aria-posinset`,e.place)(`aria-setsize`,e.size)(`aria-expanded`,e.open)(`aria-selected`,e.space.kind===`room`?e.space.id===a.chosen():null),Uv(),mD(e.open!==null?1:-1),Uv(2),Ch(e.space.name)}}var Dt=n=>n.flatMap(t=>[t,...Dt(t.children)]);var Mn=(n,t)=>n.flatMap(e=>{let a=Mn(e.children,t);return a.length||e.name.toLowerCase().includes(t)?[s$1(r({},e),{children:a})]:[]});var _t=class n{formatter=T(p);data=T(Gt);spaces=Dt(this.data.spaces);initial=this.spaces.find(t=>t.id===this.data.room)?.id??null;chosen=zo$1(this.initial);changed=xw(()=>this.chosen()!==this.initial);answer=xw(()=>{let t=this.spaces.find(({id:e})=>e===this.chosen());return{room:t?{id:t.id,name:t.name,parentName:t.parentName,isSharedRoom:t.isSharedRoom}:null}});found=zo$1(this.data.spaces);opened=zo$1(new Set(this.data.spaces.flatMap(t=>[t.id,...t.children.map(({id:e})=>e)])));rows=xw(()=>this.visible(this.found(),0));focused=zo$1(null);stop=xw(()=>(this.rows().find(({space:t})=>t.id===this.focused())??this.rows()[0])?.space.id);text(t){return this.formatter.format(t)}search(t){let e=t.length>1?Mn(this.data.spaces,t.toLowerCase()):null;this.found.set(e??this.data.spaces),e&&this.opened.update(a=>/* @__PURE__ */ new Set([...a,...Dt(e).filter(({children:i})=>i.length).map(({id:i})=>i)]))}toggleAll(t){this.opened.set(new Set(t?this.spaces.map(({id:e})=>e):[]))}toggle({id:t}){this.opened.update(e=>{let a=new Set(e);return a.delete(t)||a.add(t),a})}choose({id:t,kind:e}){this.focused.set(t),e===`room`&&this.chosen.update(a=>a===t?null:t)}move(t,e){let a=this.rows(),{space:i,level:l,open:c}=a[e],m=t.currentTarget,D=e;if(t.key===`ArrowDown`)D++;else if(t.key===`ArrowUp`)D--;else if(t.key===`Home`)D=0;else if(t.key===`End`)D=a.length-1;else if(t.key===`ArrowRight`)c?D++:c===!1&&this.toggle(i);else if(t.key===`ArrowLeft`)if(c)this.toggle(i);else for(;D>=0&&a[D].level>=l;)D--;else if(t.key===`Enter`||t.key===` `)this.choose(i);else return;t.preventDefault();let Be=a[D];!Be||D===e||(this.focused.set(Be.space.id),m.parentElement.children[D].focus())}visible(t,e){return t.flatMap((a,i)=>{let l=a.children.length?this.opened().has(a.id):null;return[{space:a,level:e,place:i+1,size:t.length,open:l},...l?this.visible(a.children,e+1):[]]})}static ɵfac=function(e){return new(e||n)};static ɵcmp=vI({type:n,selectors:[[`un-display-room`]],decls:19,vars:12,consts:[[`field`,``],[3,`heading`,`close`],[1,`content`],[`appearance`,`outline`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`],[`matPrefix`,``,`unIcon`,`search`],[`matInput`,``,`type`,`text`,`autocomplete`,`off`,`cdkFocusInitial`,``,3,`input`,`placeholder`],[1,`all`],[`role`,`status`,1,`empty`],[`role`,`tree`,1,`tree`,3,`hidden`],[`role`,`treeitem`,1,`node`,3,`top`,`room`,`chosen`,`padding-inline-start`,`tabindex`],[1,`un-mat-window-actions`],[`matButton`,`filled`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`disabled`,`mat-dialog-close`],[`matButton`,`outlined`,`type`,`button`,`mat-dialog-close`,``,1,`un-mat-m`,`un-mat-square`],[`matButton`,`text`,`type`,`button`,1,`un-mat-square`,3,`click`],[1,`title`],[`role`,`treeitem`,1,`node`,3,`click`,`keydown`,`tabindex`],[`matIconButton`,``,`type`,`button`,`tabindex`,`-1`,1,`un-mat-xs`],[1,`name`],[`matIconButton`,``,`type`,`button`,`tabindex`,`-1`,1,`un-mat-xs`,3,`click`],[`unIcon`,`keyboard_arrow_down`]],template:function(e,a){if(e&1){let i=_D();bi$1(0,`un-mat-window`,1)(1,`div`,2)(2,`mat-form-field`,3)(3,`mat-label`),ow(4),Zc(),nh(5,`mat-icon`,4),bi$1(6,`input`,5,0),ch(`input`,function(){Tu(i);let c=PD(7);return _u(a.search(c.value))}),Zc()(),hD(8,ma,5,2,`div`,6),bi$1(9,`div`,7),hD(10,pa,4,2),Zc(),bi$1(11,`div`,8),ED(12,ua,4,17,`div`,9,da),Zc()(),bi$1(14,`div`,10)(15,`button`,11),ow(16),Zc(),bi$1(17,`button`,12),ow(18),Zc()()()}e&2&&(th(`heading`,a.text(`DISPLAYS.FORM.ROOM_PLACEHOLDER`))(`close`,a.text(`DISPLAYS.RECONNECT.CLOSE`)),Uv(4),Ch(a.text(`TREE_SELECT.SEARCH.PLACEHOLDER_ROOM`)),Uv(2),th(`placeholder`,a.text(`TREE_SELECT.SEARCH.PLACEHOLDER_ROOM`)),Uv(2),mD(a.rows().length?8:-1),Uv(2),mD(a.rows().length?-1:10),Uv(),th(`hidden`,!a.rows().length),eh(`aria-label`,a.text(`DISPLAYS.FORM.ROOM_PLACEHOLDER`)),Uv(),ID(a.rows()),Uv(3),th(`disabled`,!a.changed())(`mat-dialog-close`,a.answer()),Uv(),Ch(a.text(`TREE_SELECT.SELECT`)),Uv(2),Ch(a.text(`TREE_SELECT.CANCEL`)))},dependencies:[Ot$1,dn,Et$1,Xt,ri$1,ht$1,ii$1,Zt,Mi$1,It$1],styles:[`un-mat-window[_ngcontent-%COMP%]{--%NS%gap: 16px;box-sizing:border-box;max-height:100dvh;grid-template-rows:auto minmax(0,1fr) auto}.content[_ngcontent-%COMP%]{display:flex;min-width:0;min-height:0;flex-direction:column;padding-bottom:24px}.content[_ngcontent-%COMP%] > *[_ngcontent-%COMP%]{flex:none}.content[_ngcontent-%COMP%]   mat-icon[matPrefix][_ngcontent-%COMP%]{padding:0 8px}.all[_ngcontent-%COMP%]{display:flex;gap:16px;padding:16px 0;--%NS%mat-button-text-horizontal-padding: 12px}.content[_ngcontent-%COMP%] > .tree[_ngcontent-%COMP%]{flex:0 1 auto;overflow:auto;min-height:min(336px,max(96px,100dvh - 480px))}.content[_ngcontent-%COMP%] > .tree[hidden][_ngcontent-%COMP%]{display:none}.node[_ngcontent-%COMP%]{display:flex;min-height:48px;box-sizing:border-box;align-items:center;gap:6px;color:var(--%NS%mat-sys-on-surface);font:var(--%NS%mat-sys-body-medium);letter-spacing:0}.node.top[_ngcontent-%COMP%]{font-weight:600}.node.room[_ngcontent-%COMP%]{cursor:pointer}@media(hover:hover){.node.room[_ngcontent-%COMP%]:not(.chosen):hover{background:var(--%NS%mat-sys-surface-container-low)}}.node.chosen[_ngcontent-%COMP%]{background:var(--%NS%mat-sys-primary-container)}.node[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--%NS%mat-sys-primary);outline-offset:-2px}.node[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:none;margin:0 -6px}.node[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   mat-icon.open[_ngcontent-%COMP%]{rotate:180deg}.name[_ngcontent-%COMP%]{min-width:0;padding:4px 8px 4px 0;overflow-wrap:anywhere}.name[_ngcontent-%COMP%]:first-child{margin-inline-start:26px}.empty[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-medium);text-align:center}.empty[_ngcontent-%COMP%]:not(:empty)   p[_ngcontent-%COMP%]{margin:0}.empty[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%]{padding-top:40px;color:var(--%NS%mat-sys-on-surface);font:var(--%NS%mat-sys-title-medium)}@media(max-width:703px){  .un-display-room-panel.un-mat-window-panel{--%NS%mat-dialog-container-shape: 0}un-mat-window[_ngcontent-%COMP%]{height:100dvh;padding:16px}.content[_ngcontent-%COMP%]{padding-bottom:0}.all[_ngcontent-%COMP%]{flex-wrap:wrap;gap:0 8px;padding:8px 0}.content[_ngcontent-%COMP%] > .tree[_ngcontent-%COMP%]{flex:1;min-height:0}}`]})};var An=n=>({data:n,width:`704px`,maxWidth:`100vw`,maxHeight:`100dvh`,panelClass:[`un-mat-window-panel`,`un-display-room-panel`]});var ft=n=>typeof n==`string`?n:``;var yt=n=>A(n)?n:null;var te=n=>n===!0||n===1||n===`1`||n===`true`;function ha(n){return m(n)&&A(n.id)?{id:n.id,name:ft(n.name),parentName:yt(n.parentName),isSharedRoom:te(n.isSharedRoom)}:null}function Nn(n){return m(n)&&A(n.id)?{id:n.id,name:ft(n.name),isAllUsers:te(n.isAllUsers)}:null}function Ln(n){return G$1(n,t=>m(t)&&Array.isArray(t.items)?t.items.flatMap(e=>Nn(e)??[]):null)}function ba(n){return!m(n)||!A(n.id)?[]:[{id:n.id,name:ft(n.name),isNavigation:te(n.isNavigation),status:n.status===`online`?`online`:`offline`,room:ha(n.room),group:Nn(n.group),abilityToBook:te(n.abilityToBook),abilityToStop:te(n.abilityToStop),abilityToCheckIn:te(n.abilityToCheckIn),abilityToCheckInByQR:te(n.abilityToCheckInByQR),backgroundImage:yt(n.backgroundImage),navigationNodeId:yt(n.navigationNodeId),navigationSpaceId:yt(n.navigationSpaceId)}]}function Rn(n){return G$1(n,t=>m(t)&&Array.isArray(t.displays)?t.displays.flatMap(ba):null)}function Et(n,t){return Array.isArray(n)?n.flatMap(e=>_a(e,t)):[]}function _a(n,t){if(!m(n)||!A(n.id))return[];let e={id:n.id,name:ft(n.name),parentName:t};if(n.type===`MEETING_ROOM`)return[s$1(r({},e),{kind:`room`,isSharedRoom:te(n.isSharedRoom),children:[]})];if(n.type!==`CONTAINER`)return[];let a=[...Et(n.offices,e.name),...Et(n.rooms,e.name)];return a.length?[s$1(r({},e),{kind:`container`,isSharedRoom:!1,children:a})]:[]}function Fn(n){return G$1(n,t=>m(t)&&Array.isArray(t.items)?Et(t.items,null):null)}var ya=[`ROLE_ADMIN`,`ROLE_INTEGRATIONS_ADMIN`,`ROLE_OFFICES_ADMIN`,`ROLE_USERS_ADMIN`,`ROLE_MANAGER`];var fa=[`ROLE_ADMIN`,`ROLE_INTEGRATIONS_ADMIN`];var F=class n{session=T(Se);access=T(ce);canRead(){return this.hasRole(ya)}canWrite(){return this.hasRole(fa)}async displays(t){return this.canRead()?this.session.request(`GET`,`/api/devices`,Rn,void 0,{signal:t,query:{orderBy:`name`,orderDirection:`ASC`},current:()=>this.canRead()}):{ok:!1,error:c$1(`scope`)}}async spaces(t){return this.canRead()?this.session.request(`GET`,`/api/spaces/space-structure/v2`,Fn,void 0,{signal:t,current:()=>this.canRead()}):{ok:!1,error:c$1(`scope`)}}async groups(t){return this.canWrite()?this.session.request(`GET`,`/api/groups`,Ln,void 0,{signal:t,current:()=>this.canWrite()}):{ok:!1,error:c$1(`scope`)}}hasRole(t){let e=this.session.state();return e.status===`authenticated`&&this.session.isUserContextCurrent(e.context)&&this.access.hasExactRole(t,e.user)}static ɵfac=function(e){return new(e||n)};static ɵprov=le({token:n,factory:n.ɵfac})};var Yn={space:null,book:!1,stop:!1,checkIn:!1,qr:!1};var Vn=n=>[n.id,...n.children.flatMap(Vn)];var Bn=n=>(n.room?.name??``).toLowerCase();function zn(n,t){let e=t.space&&new Set(Vn(t.space));return n.filter(a=>(!e||a.room!==null&&e.has(a.room.id))&&(!t.book||a.abilityToBook)&&(!t.stop||a.abilityToStop)&&(!t.checkIn||a.abilityToCheckIn)&&(!t.qr||a.abilityToCheckInByQR)).sort((a,i)=>Bn(a).localeCompare(Bn(i))||a.id.localeCompare(i.id))}function Tt(n){return n.flatMap(t=>{let e=Tt(t.children);return t.kind===`room`?t.isSharedRoom?[]:[t]:e.length?[s$1(r({},t),{children:e})]:[]})}function Gn(n){return n.filter(t=>t.status===`online`).length}var Un={phase:`idle`,value:null,error:null};var G=class n{api=T(F);session=T(Se);owner=zo$1(null);displayList=this.resource(t=>this.api.displays(t));spaceTree=this.resource(t=>this.api.spaces(t));read=xw(()=>this.displayList.state().value);rows=Rw(()=>this.read());dropped=zo$1(/* @__PURE__ */ new Set);admission=xw(()=>this.currentAdmission());owned=xw(()=>this.owner()!==null&&this.owner()===this.admission());kept=xw(()=>{let t=this.dropped();return this.rows()?.filter(({id:e})=>!t.has(e))??null});displays=xw(()=>this.owned()?s$1(r({},this.displayList.state()),{value:this.kept()}):Un);spaces=xw(()=>this.owned()?this.spaceTree.state():Un);constructor(){let t=this.session.registerCleanup(()=>this.close());Zu(()=>{this.owned()||Ph(()=>this.close())}),T(ge).onDestroy(()=>{t(),this.owner.set(null),this.displayList.destroy(),this.spaceTree.destroy()})}open(){this.reload(),this.spaceTree.reload(void 0)}reload(){let t=this.admission();return t!==this.owner()&&this.close(),this.owner.set(t),this.displayList.reload(void 0)}reloadSpaces(){this.owned()&&this.spaceTree.reload(void 0)}put(t){this.owned()&&this.rows.update(e=>[...(e??[]).filter(a=>a.id!==t.id),t])}drop(t){this.dropped.update(e=>new Set(e).add(t))}close(){this.owner.set(null),this.dropped.set(/* @__PURE__ */ new Set),this.displayList.invalidate(),this.spaceTree.invalidate()}resource(t){return new c({scope:()=>this.scope(),queryKey:()=>``,overlap:`replace`,load:(e,a)=>t(a)})}currentAdmission(){let t=this.session.state();if(t.status!==`authenticated`||!this.api.canRead())return null;let{apiOrigin:e,tenant:a,companyId:i,userId:l,epoch:c}=t.context;return JSON.stringify([e,a,i,l,c,t.user.role])}scope(){let t=this.session.state();return t.status===`authenticated`&&this.owner()===this.admission()?t.context:null}static ɵfac=function(e){return new(e||n)};static ɵprov=le({token:n,factory:n.ɵfac})};var va=`/api/devices`;var Wn={groupId:`group`,abilityToBook:`abilityToBook`,abilityToCheckIn:`abilityToCheckIn`,abilityToCheckInByQR:`abilityToCheckInByQR`,abilityToStop:`abilityToStop`};var jn=r({isNavigation:`isNavigation`,roomId:`space`},Wn);var Sa=n=>/^[a-zA-Z0-9_-]+$/.test(n)&&n.toLowerCase()!==`bulk`;function Ot(n,t,e){let a=new FormData;for(let[i,l]of Object.entries(n)){let c=t[i];c!==void 0&&a.append(l,String(c??``))}return e!==void 0&&a.append(`backgroundImage`,e??``),a}var Le=n=>m(n)&&typeof n.message==`string`?n.message:null;var xa=n=>{let t=Le(n);return G$1(n,e=>t!==null&&m(e)&&A(e.id)?{id:e.id,message:t}:null)};var wa=n=>G$1(n,t=>{let e=m(t)?t.pin:null;return typeof e==`number`&&Number.isSafeInteger(e)&&e>=0?String(e):A(e)?e.trim():null});var K=class n{session=T(Se);access=T(F);create(t,e,a){return this.write(`POST`,[],``,xa,a,Ot(jn,t,e))}update(t,e,a,i){return this.write(`POST`,[t],`/${t}`,Le,i,this.patch(Ot(jn,e,a)))}async updateMany(t,e,a,i){let l=Ot(Wn,e,a);if(!t.length||l.keys().next().done)return{ok:!1,error:c$1(`scope`)};for(let c of t)l.append(`deviceIds[]`,c);return this.write(`POST`,t,`/bulk`,Le,i,this.patch(l))}remove(t,e){return this.write(`DELETE`,[t],`/${t}`,Le,e)}async removeMany(t,e){return t.length?this.write(`DELETE`,t,`/bulk`,Le,e,{deviceIds:t}):{ok:!1,error:c$1(`scope`)}}reconnect(t,e){return this.write(`POST`,[t],`/${t}/reconnect`,wa,e)}patch(t){return t.append(`_method`,`PATCH`),t}async write(t,e,a,i,l,c){return!this.access.canWrite()||!e.every(Sa)?{ok:!1,error:c$1(`scope`)}:this.session.request(t,va+a,i,c,{signal:l,current:()=>this.access.canWrite()})}static ɵfac=function(e){return new(e||n)};static ɵprov=le({token:n,factory:n.ɵfac})};var Da=()=>[!1,!0];var Pa=(n,t)=>t.key;var Ea=(n,t)=>t.title;var Ta=(n,t)=>t.value;var Oa=(n,t)=>t.id;var qn=(n,t)=>t.label;function Ma(n,t){if(n&1){let e=_D();bi$1(0,`mat-chip-option`,29,1),ch(`selectionChange`,function(i){let l=Tu(e).$implicit,c=PD(1),m=MD(2);return _u(i.isUserInput&&(i.selected?m.state.navigation.set(l):c.select()))}),ow(2),Zc()}if(n&2){let e=t.$implicit,a=MD(2);th(`selected`,a.state.navigation()===e),Uv(2),Ch(a.text(e?`DISPLAYS.PORT.TYPE_NAVIGATION`:`DISPLAYS.PORT.TYPE_ROOM`))}}function Aa(n,t){if(n&1&&(bi$1(0,`section`,9)(1,`h3`,26),ow(2),Zc(),bi$1(3,`mat-chip-listbox`,27),ED(4,Ma,3,2,`mat-chip-option`,28,vD),Zc()()),n&2){let e=MD();Uv(2),Ch(e.text(`DISPLAYS.PORT.TYPE_TITLE`)),Uv(2),ID(mw(1,Da))}}function Na(n,t){if(n&1&&(bi$1(0,`button`,11),ow(1),Zc()),n&2){let e=MD();Uv(),Ch(e.text(`DISPLAYS.FORM.SET_FOR_ALL`))}}function La(n,t){if(n&1&&(bi$1(0,`div`,30)(1,`mat-form-field`,31)(2,`mat-label`),ow(3),Zc(),nh(4,`input`,32),Zc(),nh(5,`span`,33),Zc()),n&2){let e=t.$implicit,a=MD(2);Uv(3),Ch(a.text(e.label)),Uv(),th(`value`,e.value),Uv(),yh(`background`,e.value)}}function Ra(n,t){if(n&1&&(bi$1(0,`div`,12),ED(1,La,6,4,`div`,30,Ta),Zc()),n&2){let e=MD();Uv(),ID(e.colors)}}function Fa(n,t){if(n&1){let e=_D();bi$1(0,`button`,39),ch(`click`,function(){Tu(e);let i=MD(2);return _u(i.state.clearRoom())}),nh(1,`mat-icon`,6),Zc()}if(n&2){let e=MD(2);eh(`aria-label`,e.text(`UPLOAD_FILE.DELETE`)+`: `+t.name)}}function Ba(n,t){n&1&&(bi$1(0,`mat-hint`),ow(1),Zc()),n&2&&(Uv(),Ch(t))}function Ya(n,t){if(n&1){let e=_D();bi$1(0,`section`,13)(1,`h3`),ow(2),Zc(),bi$1(3,`mat-form-field`,31)(4,`mat-label`),ow(5),Zc(),bi$1(6,`input`,34),ch(`click`,function(){Tu(e);let i=MD();return _u(i.chooseRoom())}),Zc(),bi$1(7,`span`,35),hD(8,Fa,2,1,`button`,36),bi$1(9,`button`,37),ch(`click`,function(){Tu(e);let i=MD();return _u(i.chooseRoom())}),nh(10,`mat-icon`,38),Zc()(),hD(11,Ba,2,1,`mat-hint`),Zc()()}if(n&2){let e,a,i=MD();Uv(2),Ch(i.text(`DISPLAYS.FORM.ROOM`)),Uv(),vh(`placed`,i.state.room()?.parentName),Uv(2),Ch(i.text(`DISPLAYS.PORT.TYPE_ROOM`)),Uv(),th(`placeholder`,i.text(`DISPLAYS.FORM.ROOM_PLACEHOLDER`))(`value`,i.state.room()?.name??``),Uv(2),mD((e=i.state.room())?8:-1,e),Uv(),th(`disabled`,!i.spaces().value),eh(`aria-label`,i.text(`DISPLAYS.FORM.ROOM_PLACEHOLDER`)),Uv(2),mD((a=i.state.room()?.parentName)?11:-1,a)}}function Va(n,t){if(n&1){let e=_D();bi$1(0,`mat-checkbox`,40),ch(`change`,function(i){Tu(e);let l=MD();return _u(l.bulk.schedule.set(i.checked))}),bi$1(1,`span`,41),ow(2),Zc()()}if(n&2){let e=MD();th(`disabled`,e.bulk.locked())(`checked`,e.bulk.schedule()),Uv(2),Ch(e.text(`DISPLAYS.FORM.SET_THE_SAME_SCHEDULE`))}}function za(n,t){if(n&1){let e=_D();bi$1(0,`mat-chip-option`,46,1),ch(`selectionChange`,function(i){let l=Tu(e).$implicit,c=PD(1),m=MD(2);return _u(i.isUserInput&&(i.selected?m.state.setWeek(l):c.select()))}),ow(2),Zc()}if(n&2){let e=t.$implicit,a=MD(2);th(`disabled`,a.state.locked())(`selected`,a.state.week()===e),Uv(2),Ch(a.text(e===`group`?`DISPLAYS.FORM.WEEK_GROUP`:`DISPLAYS.FORM.WEEK_DISABLED`))}}function Ga(n,t){if(n&1){let e=_D();bi$1(0,`button`,39),ch(`click`,function(i){Tu(e);let l=MD(3);return i.stopPropagation(),_u(l.chooseGroup(null))}),nh(1,`mat-icon`,6),Zc()}if(n&2){let e=MD(3);eh(`aria-label`,e.text(`UPLOAD_FILE.DELETE`)+`: `+t.name)}}function Ua(n,t){if(n&1&&(bi$1(0,`mat-option`,50),ow(1),Zc()),n&2){let e=t.$implicit;th(`value`,e),Uv(),Ch(e.name)}}function ja(n,t){if(n&1){let e=_D();bi$1(0,`mat-form-field`,45)(1,`mat-label`),ow(2),Zc(),bi$1(3,`input`,47,2),ch(`input`,function(){Tu(e);let i=PD(4),l=MD(2);return _u(l.search(i.value))})(`keydown.enter`,function(i){Tu(e);let l=PD(5);return _u(!l.panelOpen||i.preventDefault())}),Zc(),bi$1(6,`span`,35),hD(7,Ga,2,1,`button`,36),bi$1(8,`button`,48),ch(`click`,function(i){Tu(e);let l=PD(4),c=PD(5);return i.stopPropagation(),l.focus(),_u(c.openPanel())}),nh(9,`mat-icon`,38),Zc()(),bi$1(10,`mat-autocomplete`,49,3),ch(`optionSelected`,function(i){Tu(e);let l=MD(2);return _u(l.chooseGroup(i.option.value))})(`closed`,function(){Tu(e);let i=PD(4),l=MD(2);return l.endSearch(),_u(i.value=l.groupText())}),ED(12,Ua,2,2,`mat-option`,50,Oa),Zc()()}if(n&2){let e,a=PD(11),i=MD(2);Uv(2),Ch(i.text(`DISPLAYS.FORM.GROUP_PLACEHOLDER`)),Uv(),th(`matAutocomplete`,a)(`value`,i.groupText()),Uv(4),mD((e=i.state.group())?7:-1,e),Uv(),eh(`aria-label`,i.text(`DISPLAYS.FORM.GROUP_PLACEHOLDER`)),Uv(4),ID(i.foundGroups())}}function Wa(n,t){if(n&1&&(bi$1(0,`mat-chip-listbox`,42),ED(1,za,3,3,`mat-chip-option`,43,vD),bi$1(3,`mat-chip-option`,44),ow(4),Zc()(),hD(5,ja,14,5,`mat-form-field`,45)),n&2){let e=MD();Uv(),ID(e.weeks),Uv(3),Ch(e.text(`DISPLAYS.PORT.WEEK_ALL`)),Uv(),mD(e.state.week()===`group`?5:-1)}}function Ka(n,t){if(n&1&&(bi$1(0,`span`,53),ow(1),Zc()),n&2){let e=MD().$implicit,a=MD();th(`id`,e.key+`-now`),Uv(),Ch(a.now(a.bulk.count(e.key)))}}function qa(n,t){if(n&1&&(bi$1(0,`mat-button-toggle`,50),ow(1),Zc()),n&2){let e=t.$implicit,a=MD(3);th(`value`,e.value),Uv(),Ch(a.text(e.label))}}function Ha(n,t){if(n&1){let e=_D();bi$1(0,`mat-button-toggle-group`,56),ch(`change`,function(i){Tu(e);let l=MD().$implicit,c=MD();return _u(c.bulk.choose(l.key,i.value??void 0))}),ED(1,qa,2,2,`mat-button-toggle`,50,qn),Zc()}if(n&2){let e=MD().$implicit,a=MD();Xp(`aria-labelledby`,e.key),th(`disabled`,a.bulk.locked())(`value`,a.bulk.choices()[e.key]??null),eh(`aria-describedby`,e.key+`-text `+e.key+`-now`),Uv(),ID(a.choices)}}function Qa(n,t){if(n&1){let e=_D();bi$1(0,`mat-slide-toggle`,57),ch(`change`,function(i){Tu(e);let l=MD().$implicit,c=MD();return _u(c.state.setAbility(l.key,i.checked))}),Zc()}if(n&2){let e=MD().$implicit,a=MD();Xp(`aria-labelledby`,e.key)(`aria-describedby`,e.key+`-text`),th(`disabled`,a.state.locked())(`checked`,a.state.abilities()[e.key])}}function $a(n,t){if(n&1&&(bi$1(0,`div`,18)(1,`div`)(2,`span`,51),ow(3),Zc(),bi$1(4,`span`,52),ow(5),Zc(),hD(6,Ka,2,2,`span`,53),Zc(),hD(7,Ha,3,4,`mat-button-toggle-group`,54)(8,Qa,1,4,`mat-slide-toggle`,55),Zc()),n&2){let e=t.$implicit,a=MD();Uv(2),th(`id`,e.key),Uv(),Ch(a.text(e.title)),Uv(),th(`id`,e.key+`-text`),Uv(),Ch(a.text(e.text)),Uv(),mD(a.bulk?6:-1),Uv(),mD(a.bulk?7:8)}}function Xa(n,t){if(n&1&&(bi$1(0,`span`,58),ow(1),Zc()),n&2){let e=MD(2);Uv(),Ch(e.now(0))}}function Za(n,t){if(n&1&&(bi$1(0,`mat-button-toggle`,50),ow(1),Zc()),n&2){let e=t.$implicit,a=MD(3);th(`value`,e.value),Uv(),Ch(a.text(e.label))}}function Ja(n,t){if(n&1&&(bi$1(0,`mat-button-toggle-group`,59),ED(1,Za,2,2,`mat-button-toggle`,50,qn),Zc()),n&2){let e=MD().$implicit,a=MD();Xp(`aria-labelledby`,e.title),th(`value`,null),Uv(),ID(a.choices)}}function ei(n,t){if(n&1&&nh(0,`mat-slide-toggle`,60),n&2){let e=MD().$implicit;Xp(`aria-labelledby`,e.title)(`aria-describedby`,e.text)}}function ti(n,t){if(n&1&&(bi$1(0,`div`,18)(1,`div`)(2,`span`,51),ow(3),Zc(),bi$1(4,`span`,52),ow(5),Zc(),hD(6,Xa,2,1,`span`,58),Zc(),hD(7,Ja,3,2,`mat-button-toggle-group`,59)(8,ei,1,2,`mat-slide-toggle`,60),Zc()),n&2){let e=t.$implicit,a=MD();Uv(2),th(`id`,e.title),Uv(),Ch(a.text(e.title)),Uv(),th(`id`,e.text),Uv(),Ch(a.text(e.text)),Uv(),mD(a.bulk?6:-1),Uv(),mD(a.bulk?7:8)}}function ni(n,t){n&1&&nh(0,`img`,62),n&2&&th(`src`,t)}function ai(n,t){n&1&&nh(0,`mat-icon`,63)}function ii(n,t){if(n&1){let e=_D();bi$1(0,`div`,22)(1,`span`,61),hD(2,ni,1,1,`img`,62)(3,ai,1,0,`mat-icon`,63),Zc(),bi$1(4,`button`,64),ch(`click`,function(){Tu(e),MD();let i=PD(33);return _u(i.click())}),ow(5),Zc(),bi$1(6,`button`,65),ch(`click`,function(){Tu(e);let i=MD();return _u(i.state.dropBackground())}),ow(7),Zc()()}if(n&2){let e,a=MD();Uv(2),mD((e=a.image())?2:3,e),Uv(3),Ch(a.text(`UPLOAD_FILE.REPLACE`)),Uv(2),Ch(a.text(`UPLOAD_FILE.DELETE`))}}function oi(n,t){if(n&1){let e=_D();bi$1(0,`button`,66),ch(`click`,function(){Tu(e),MD();let i=PD(33);return _u(i.click())}),nh(1,`mat-icon`,67),ow(2),bi$1(3,`span`,68),ow(4),Zc()()}if(n&2){let e=MD();Uv(2),Ch(e.text(e.bulk?`DISPLAYS.FORM.BACKGROUND_UPLOAD_ONE_FOR_ALL`:`DISPLAYS.FORM.BACKGROUND_UPLOAD`)),Uv(2),el(`(`,e.text(`DISPLAYS.FORM.BACKGROUND_LIMIT`),`)`)}}var vt=class n{displays=T(Gt);display=this.displays[0]??null;bulk=this.displays.length>1?new bt(this.displays):null;dialog=T(ct);api=T(F);writes=T(K);formatter=T(p);session=T(Se);toasts=T(f);cropper=T(Z);apiBaseUrl=T(X).apiBaseUrl;injector=T(ce$1);lifetime=new AbortController;read=T(G);spaces=this.read.spaces;windows=T(At);view=T(Pi$2);picker=null;state=this.bulk??new ke(this.display);saving=zo$1(!1);options=[{key:`abilityToBook`,title:`DISPLAYS.POLICY.BOOK_TITLE`,text:`DISPLAYS.POLICY.BOOK_TEXT`},{key:`abilityToStop`,title:`DISPLAYS.POLICY.STOP_TITLE`,text:`DISPLAYS.POLICY.STOP_TEXT`},{key:`abilityToCheckIn`,title:`DISPLAYS.POLICY.CHECKIN_TITLE`,text:`DISPLAYS.POLICY.CHECKIN_TEXT`},{key:`abilityToCheckInByQR`,title:`DISPLAYS.POLICY.QR_TITLE`,text:`DISPLAYS.POLICY.QR_TEXT`}];choices=[{value:null,label:`DISPLAYS.PORT.BULK_KEEP`},{value:!0,label:`DISPLAYS.PORT.BULK_ON`},{value:!1,label:`DISPLAYS.PORT.BULK_OFF`}];weeks=[`disabled`,`group`];colors=[{label:`DISPLAYS.PORT.COLOR_FREE`,value:`#00A3A3`},{label:`DISPLAYS.PORT.COLOR_BUSY`,value:`#F2711C`}];privacy=[{title:`DISPLAYS.PORT.BUSY_ONLY`,text:`DISPLAYS.PORT.BUSY_ONLY_TEXT`},{title:`DISPLAYS.PORT.PUBLIC_URL`,text:`DISPLAYS.PORT.PUBLIC_URL_TEXT`}];groups=new c({scope:()=>{let t=this.session.state();return t.status===`authenticated`&&this.api.canWrite()?t.context:null},queryKey:()=>``,overlap:`replace`,load:(t,e)=>this.api.groups(e)});query=zo$1(null);groupText=xw(()=>this.query()??this.state.group()?.name??``);foundGroups=xw(()=>{let t=(this.query()??``).trim().toLowerCase();return(this.groups.state().value??[]).filter(e=>e.name.toLowerCase().includes(t))});image=xw(()=>ht(this.state.backgroundImage(),this.apiBaseUrl));constructor(){T(ge).onDestroy(()=>{this.lifetime.abort(),this.picker?.close(),this.groups.destroy()}),this.dialog.beforeClosed().subscribe(()=>{this.lifetime.abort(),this.picker?.close()}),this.read.reloadSpaces();let t=this.publisher();this.groups.reload(void 0).then(e=>{!e.ok&&!this.lifetime.signal.aborted&&t?.error({message:e.error.message||this.text(`DISPLAYS.ERROR`)})})}text(t,e={}){return this.formatter.format(t,e)}title(){return this.bulk?this.text(`DISPLAYS.FORM.TITLE_DISPLAYS_SELECTED`,{count:this.displays.length}):this.text(this.display?`DISPLAYS.FORM.TITLE_EDIT`:`DISPLAYS.FORM.TITLE_NEW`)}now(t){return this.text(t?t===this.displays.length?`DISPLAYS.PORT.BULK_ALL_ON`:`DISPLAYS.PORT.BULK_SOME_ON`:`DISPLAYS.PORT.BULK_ALL_OFF`,{count:t,total:this.displays.length})}close(){this.dialog.close()}search(t){this.query.set(t)}endSearch(){this.query.set(null)}chooseGroup(t){this.query.set(null),this.state.group.set(t)}chooseRoom(){let t=this.spaces().value;!t||this.picker||this.saving()||(this.picker=this.windows.open(_t,s$1(r({},An({spaces:this.state.chosenGroup()?Tt(t):t,room:this.state.room()?.id??null})),{viewContainerRef:this.view})),this.picker.afterClosed().subscribe(e=>{this.picker=null,e&&this.state.chooseRoom(e.room)}))}async chooseBackground(t){let e=t.files?.[0],a=this.publisher(),{signal:i}=this.lifetime;if(t.value=``,!!e){if(e.size>5e6){a?.error({message:this.text(`UPLOAD_FILE.MAX_IMAGE_SIZE`)});return}try{let l=await this.cropper.crop(e,this.cropLabels(),ae,i),c=l&&await Tn(l);if(!l||!c||i.aborted)return;this.state.chooseBackground(l,c),bv(()=>t.parentElement?.querySelector(`.image button`)?.focus(),{injector:this.injector})}catch{i.aborted||a?.error({message:this.text(`DISPLAYS.ERROR`)})}}}async save(){if(this.saving())return;if(this.bulk?.untouched()){this.close();return}this.saving.set(!0);let{signal:t}=this.lifetime,e=this.bulk?.savedAll()??[this.state.saved(this.display?.id??``)],a=this.publisher(),i=this.bulk?await this.writes.updateMany(this.bulk.ids(),this.bulk.changes(),this.bulk.background()??void 0,t):this.display?await this.writes.update(this.display.id,this.state.settings(),this.state.background(),t):await this.writes.create(this.state.settings(),this.state.background()??null,t);if(t.aborted)return;if(this.saving.set(!1),!i.ok){a?.error({message:i.error.message||this.text(`DISPLAYS.ERROR`)});return}let{value:l}=i,c=typeof l==`string`?null:l;a?.success({message:c?.message??l}),this.dialog.close(c?e.map(m=>s$1(r({},m),{id:c.id})):e)}cropLabels(){return{title:this.text(`UPLOAD_FILE.YOUR_IMAGE`),replace:this.text(`UPLOAD_FILE.REPLACE`),apply:this.text(`UPLOAD_FILE.CROP`),cancel:this.text(`UPLOAD_FILE.CANCEL`),oversized:this.text(`UPLOAD_FILE.MAX_IMAGE_SIZE`),failed:this.text(`DISPLAYS.ERROR`),info:this.text(`DISPLAYS.PORT.CROP_INFO`),loading:this.text(`DISPLAYS.PORT.CROP_LOADING`),invalidImage:this.text(`DISPLAYS.PORT.CROP_INVALID`),zoom:this.text(`DISPLAYS.PORT.CROP_ZOOM`),zoomIn:this.text(`DISPLAYS.PORT.CROP_ZOOM_IN`),zoomOut:this.text(`DISPLAYS.PORT.CROP_ZOOM_OUT`),cropArea:this.text(`DISPLAYS.PORT.CROP_AREA`),keyboardHelp:this.text(`DISPLAYS.PORT.CROP_HELP`)}}publisher(){let t=this.session.state();return t.status===`authenticated`?this.toasts.forSession(t.context):null}static ɵfac=function(e){return new(e||n)};static ɵcmp=vI({type:n,selectors:[[`un-display-form`]],decls:41,vars:18,consts:[[`picture`,``],[`chip`,``],[`field`,``,`trigger`,`matAutocompleteTrigger`],[`panel`,`matAutocomplete`],[`id`,`display-form-title`],[`matIconButton`,``,`type`,`button`,1,`close`,3,`click`],[`unIcon`,`close`],[3,`submit`],[1,`content`],[1,`group`,`type`],[1,`group`,`colors`],[`matButton`,`text`,`type`,`button`,`disabled`,``,1,`un-mat-square`],[1,`fields`],[1,`group`,`room`],[1,`group`,`week`],[`id`,`display-form-week`],[3,`disabled`,`checked`],[1,`actions`],[1,`option`],[1,`group`,`privacy`],[1,`background`],[`type`,`file`,`accept`,`image/*`,`hidden`,``,3,`change`],[1,`image`],[`type`,`button`,1,`upload`],[`matButton`,`filled`,`type`,`submit`,1,`un-mat-m`,`un-mat-square`,3,`disabled`],[`matButton`,`outlined`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`click`],[`id`,`display-form-type`],[`aria-labelledby`,`display-form-type`],[3,`selected`],[3,`selectionChange`,`selected`],[1,`color`],[`appearance`,`outline`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`],[`matInput`,``,`type`,`text`,`disabled`,``,3,`value`],[1,`swatch`],[`matInput`,``,`type`,`text`,`readonly`,``,3,`click`,`placeholder`,`value`],[`matSuffix`,``,1,`suffix`],[`matIconButton`,``,`type`,`button`,1,`clear`],[`matIconButton`,``,`type`,`button`,3,`click`,`disabled`],[`unIcon`,`arrow_drop_down`],[`matIconButton`,``,`type`,`button`,1,`clear`,3,`click`],[3,`change`,`disabled`,`checked`],[1,`same`],[`aria-labelledby`,`display-form-week`],[3,`disabled`,`selected`],[`disabled`,``],[`appearance`,`outline`,`subscriptSizing`,`dynamic`],[3,`selectionChange`,`disabled`,`selected`],[`matInput`,``,`type`,`text`,`autocomplete`,`off`,3,`input`,`keydown.enter`,`matAutocomplete`,`value`],[`matIconButton`,``,`type`,`button`,`tabindex`,`-1`,3,`click`],[3,`optionSelected`,`closed`],[3,`value`],[1,`title`,3,`id`],[1,`description`,3,`id`],[1,`now`,3,`id`],[1,`un-mat-dense`,3,`aria-labelledby`,`disabled`,`value`],[`hideIcon`,``,3,`aria-labelledby`,`aria-describedby`,`disabled`,`checked`],[1,`un-mat-dense`,3,`change`,`aria-labelledby`,`disabled`,`value`],[`hideIcon`,``,3,`change`,`aria-labelledby`,`aria-describedby`,`disabled`,`checked`],[1,`now`],[`disabled`,``,1,`un-mat-dense`,3,`aria-labelledby`,`value`],[`hideIcon`,``,`disabled`,``,3,`aria-labelledby`,`aria-describedby`],[1,`preview`],[`alt`,``,`referrerpolicy`,`no-referrer`,3,`src`],[`unIcon`,`image`],[`matButton`,`text`,`type`,`button`,1,`un-mat-square`,3,`click`],[`matButton`,`text`,`type`,`button`,1,`un-mat-square`,`remove`,3,`click`],[`type`,`button`,1,`upload`,3,`click`],[`unIcon`,`upload`],[1,`limit`]],template:function(e,a){if(e&1){let i=_D();bi$1(0,`header`)(1,`h2`,4),ow(2),Zc(),bi$1(3,`button`,5),ch(`click`,function(){return a.close()}),nh(4,`mat-icon`,6),Zc()(),bi$1(5,`form`,7),ch(`submit`,function(c){return Tu(i),c.preventDefault(),_u(a.save())}),bi$1(6,`div`,8),hD(7,Aa,6,2,`section`,9),bi$1(8,`section`,10)(9,`h3`),ow(10),Zc(),hD(11,Na,2,1,`button`,11)(12,Ra,3,0,`div`,12),Zc(),hD(13,Ya,12,10,`section`,13),bi$1(14,`section`,14)(15,`h3`,15),ow(16),Zc(),hD(17,Va,3,3,`mat-checkbox`,16),hD(18,Wa,6,2),Zc(),bi$1(19,`section`,17)(20,`h3`),ow(21),Zc(),ED(22,$a,9,6,`div`,18,Pa),Zc(),bi$1(24,`section`,19)(25,`h3`),ow(26),Zc(),ED(27,ti,9,6,`div`,18,Ea),Zc(),bi$1(29,`section`,20)(30,`h3`),ow(31),Zc(),bi$1(32,`input`,21,0),ch(`change`,function(){Tu(i);let c=PD(33);return _u(a.chooseBackground(c))}),Zc(),hD(34,ii,8,3,`div`,22)(35,oi,5,2,`button`,23),Zc()(),bi$1(36,`footer`)(37,`button`,24),ow(38),Zc(),bi$1(39,`button`,25),ch(`click`,function(){return a.close()}),ow(40),Zc()()()}e&2&&(Uv(2),Ch(a.title()),Uv(),eh(`aria-label`,a.text(`DISPLAYS.RECONNECT.CLOSE`)),Uv(4),mD(a.bulk?-1:7),Uv(),vh(`closed`,a.bulk),Uv(2),Ch(a.text(`DISPLAYS.PORT.COLORS`)),Uv(),mD(a.bulk?11:12),Uv(2),mD(a.bulk?-1:13),Uv(3),Ch(a.text(`DISPLAYS.FORM.GROUP`)),Uv(),mD(a.bulk?17:-1),Uv(),mD(!a.bulk||a.bulk.schedule()?18:-1),Uv(3),Ch(a.text(`DISPLAYS.POLICY.TITLE`)),Uv(),ID(a.options),Uv(4),Ch(a.text(`DISPLAYS.PORT.PRIVACY`)),Uv(),ID(a.bulk?a.privacy.slice(0,1):a.privacy),Uv(4),Ch(a.text(`DISPLAYS.FORM.BACKGROUND`)),Uv(3),mD(a.state.backgroundImage()?34:35),Uv(3),th(`disabled`,a.saving()),Uv(),Ch(a.text(a.display?`DISPLAYS.SAVE_EDIT`:`DISPLAYS.SAVE_NEW`)),Uv(2),Ch(a.text(`DISPLAYS.CANCEL`)))},dependencies:[zo,Ro,Dt$1,Gn$1,dn,Pn,It,gt,ve,vt$1,Di$1,Mi$2,Xt,ri$1,ht$1,bt$1,oi$1,Zt,Ai$1,Mi$1,En,It$1],styles:[`[_nghost-%COMP%]{display:flex;min-height:0;max-height:calc(100dvh - 48px);flex-direction:column;background:var(--%NS%mat-sys-surface-container-lowest);color:var(--%NS%mat-sys-on-surface)}header[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;padding:40px 40px 16px}h2[_ngcontent-%COMP%]{margin:0;font-size:34px;font-weight:600;line-height:48px}.close[_ngcontent-%COMP%]{--%NS%mat-icon-button-state-layer-size: 48px;--%NS%mat-icon-button-icon-size: 20px;flex:none}.close[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:20px;height:20px}form[_ngcontent-%COMP%]{display:flex;min-height:0;flex-direction:column}.content[_ngcontent-%COMP%]{display:flex;min-height:0;flex-direction:column;gap:24px;overflow-y:auto;padding:0 40px 16px}section[_ngcontent-%COMP%]{flex:none}.group[_ngcontent-%COMP%]{padding:24px;border-radius:var(--%NS%mat-sys-corner-small);background:var(--%NS%mat-sys-surface-container-low)}h3[_ngcontent-%COMP%]{margin:0 0 16px;font-size:16px;font-weight:600;line-height:22px}section[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]{display:flex;width:100%}.suffix[_ngcontent-%COMP%]{display:flex;margin:0 4px}mat-chip-listbox[_ngcontent-%COMP%]{margin-left:8px}.group[_ngcontent-%COMP%]   mat-chip-option[_ngcontent-%COMP%]{--%NS%mat-chip-container-height: 40px;margin:0 6px 0 0}.week[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]{margin-top:16px}.fields[_ngcontent-%COMP%]{display:flex;gap:16px}.color[_ngcontent-%COMP%]{display:flex;min-width:0;flex:1;gap:6px}.color[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]{min-width:0;flex:1}.swatch[_ngcontent-%COMP%]{width:49px;height:56px;flex:none;border-radius:var(--%NS%mat-sys-corner-extra-small)}.room[_ngcontent-%COMP%]   .placed[_ngcontent-%COMP%]{margin-bottom:-20px}.actions[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px;overflow:hidden;border-radius:var(--%NS%mat-sys-corner-small)}.actions[_ngcontent-%COMP%] > *[_ngcontent-%COMP%]{margin:0;padding:16px;background:var(--%NS%mat-sys-surface-container-low)}.option[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:24px}.privacy[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%] + .option[_ngcontent-%COMP%]{margin-top:16px}.title[_ngcontent-%COMP%]{display:block;font:var(--%NS%mat-sys-title-small);letter-spacing:0}.description[_ngcontent-%COMP%]{display:block;margin-top:2px;color:var(--%NS%mat-sys-on-surface-variant);font-size:12px;line-height:18px}.now[_ngcontent-%COMP%]{display:block;margin-top:2px;color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);letter-spacing:0}.option[_ngcontent-%COMP%]   mat-button-toggle-group[_ngcontent-%COMP%]{flex:none}.closed[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between}.closed[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0}.closed[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{margin:4px 0}.week[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%]{--%NS%mat-checkbox-state-layer-size: 48px}.same[_ngcontent-%COMP%]{margin-left:4px}.week[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%] + mat-chip-listbox[_ngcontent-%COMP%]{margin-top:16px}.background[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin-bottom:6px;font:var(--%NS%mat-sys-body-medium);letter-spacing:0}.image[_ngcontent-%COMP%]{display:flex;align-items:center;gap:16px}.preview[_ngcontent-%COMP%]{display:flex;width:128px;height:72px;flex:none;align-items:center;justify-content:center;overflow:hidden;border-radius:var(--%NS%mat-sys-corner-medium);background:var(--%NS%mat-sys-surface-container-low);color:var(--%NS%mat-sys-primary-container)}.preview[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%;height:100%;object-fit:cover}.image[_ngcontent-%COMP%]   .remove[_ngcontent-%COMP%]{--%NS%mat-button-text-label-text-color: var(--%NS%mat-sys-error);--%NS%mat-button-text-state-layer-color: var(--%NS%mat-sys-error)}.upload[_ngcontent-%COMP%]{display:flex;width:100%;min-height:72px;box-sizing:border-box;flex-wrap:wrap;align-items:center;justify-content:center;gap:0 16px;padding:8px 16px;border:1px dashed var(--%NS%mat-sys-outline);border-radius:var(--%NS%mat-sys-corner-medium);background:var(--%NS%mat-sys-surface-container-low);color:var(--%NS%mat-sys-on-surface);font:var(--%NS%mat-sys-body-medium);cursor:pointer}.upload[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:24px;height:24px;color:var(--%NS%mat-sys-primary)}.limit[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant)}footer[_ngcontent-%COMP%]{display:flex;gap:24px;padding:24px 40px 40px}footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:1}  .un-display-form{--%NS%mat-dialog-container-elevation-shadow: var(--%NS%mat-sys-level3)}@media(max-width:703px){[_nghost-%COMP%]{height:100dvh;max-height:none}  .un-display-form{--%NS%mat-dialog-container-shape: 0}form[_ngcontent-%COMP%]{flex:1}header[_ngcontent-%COMP%]{padding:16px}h2[_ngcontent-%COMP%]{font-size:24px;line-height:34px}.content[_ngcontent-%COMP%]{flex:1;padding:0 16px 16px;gap:16px}.group[_ngcontent-%COMP%]{padding:16px}.room[_ngcontent-%COMP%]   .placed[_ngcontent-%COMP%]{margin-bottom:-8px}.fields[_ngcontent-%COMP%]{flex-direction:column}.group[_ngcontent-%COMP%]   mat-chip-option[_ngcontent-%COMP%]{margin-bottom:6px}.option[_ngcontent-%COMP%]:has(mat-button-toggle-group){flex-direction:column;align-items:start;gap:12px}footer[_ngcontent-%COMP%]{flex-direction:column;gap:8px;padding:16px}footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:none}}`]})};function ri(n,t){if(n&1&&(bi$1(0,`span`,9),ow(1),Zc()),n&2){let e=t.$implicit;Uv(),Ch(e)}}var St=class n{formatter=T(p);session=T(Se);toasts=T(f);data=T(Gt);digits=[...this.data.code.replace(/\s/g,``)];text(t){return this.formatter.format(t)}async copyCode(){let t=this.session.state();if(t.status!==`authenticated`)return;let e=this.toasts.forSession(t.context);try{if(!navigator.clipboard?.writeText)throw new Error(`Clipboard unavailable`);await navigator.clipboard.writeText(this.digits.join(``)),e?.success({message:this.text(`DISPLAYS.PORT.COPIED`)})}catch{e?.error({message:this.text(`DISPLAYS.ERROR`)})}}static ɵfac=function(e){return new(e||n)};static ɵcmp=vI({type:n,selectors:[[`un-display-connection`]],decls:19,vars:8,consts:[[3,`heading`,`close`],[1,`content`],[1,`hint`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`],[`matInput`,``,`readonly`,``,3,`value`],[`role`,`group`,`aria-labelledby`,`display-connection-code`],[`id`,`display-connection-code`,1,`caption`],[1,`code`],[1,`digits`],[1,`digit`],[`matButton`,`text`,`type`,`button`,1,`un-mat-square`,`copy`,3,`click`],[`matButton`,`filled`,`type`,`button`,`mat-dialog-close`,``,`cdkFocusInitial`,``,1,`un-mat-m`,`un-mat-square`,`done`]],template:function(e,a){e&1&&(bi$1(0,`un-mat-window`,0)(1,`div`,1)(2,`p`,2),ow(3),Zc(),bi$1(4,`mat-form-field`,3)(5,`mat-label`),ow(6),Zc(),nh(7,`input`,4),Zc(),bi$1(8,`div`,5)(9,`p`,6),ow(10),Zc(),bi$1(11,`div`,7)(12,`div`,8),ED(13,ri,2,1,`span`,9,yD),Zc(),bi$1(15,`button`,10),ch(`click`,function(){return a.copyCode()}),ow(16),Zc()()()(),bi$1(17,`button`,11),ow(18),Zc()()),e&2&&(th(`heading`,a.text(`DISPLAYS.RECONNECT.TITLE`))(`close`,a.text(`DISPLAYS.RECONNECT.CLOSE`)),Uv(3),Ch(a.text(`DISPLAYS.PORT.CONNECTION_HINT`)),Uv(3),Ch(a.text(`DISPLAYS.RECONNECT.COMPANY_DOMAIN`)),Uv(),th(`value`,a.data.domain),Uv(3),Ch(a.text(`DISPLAYS.RECONNECT.ACTIVATION_CODE`)),Uv(3),ID(a.digits),Uv(3),Ch(a.text(`DISPLAYS.PORT.COPY`)),Uv(2),Ch(a.text(`DISPLAYS.RECONNECT.CLOSE`)))},dependencies:[Ot$1,dn,Et$1,Xt,ri$1,ht$1,Mi$1],styles:[`un-mat-window[_ngcontent-%COMP%]{--%NS%gap: 16px}.content[_ngcontent-%COMP%]{display:flex;min-width:0;flex-direction:column;gap:24px;padding-bottom:24px}.hint[_ngcontent-%COMP%]{margin:0;padding:16px;border-radius:var(--%NS%mat-sys-corner-small);background:var(--%NS%mat-sys-surface-container-low)}.hint[_ngcontent-%COMP%], .caption[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface);font:var(--%NS%mat-sys-body-medium);letter-spacing:0}.caption[_ngcontent-%COMP%]{margin:0 0 6px}.code[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:16px}.digits[_ngcontent-%COMP%]{display:flex;min-width:0;gap:8px}.digit[_ngcontent-%COMP%]{display:flex;box-sizing:border-box;min-width:0;height:56px;flex:0 1 48px;width:48px;align-items:center;justify-content:center;border:1px solid var(--%NS%mat-sys-outline);border-radius:var(--%NS%mat-sys-corner-extra-small);color:var(--%NS%mat-sys-on-surface);font:var(--%NS%mat-sys-title-large)}.done[_ngcontent-%COMP%]{width:100%}@media(max-width:703px){  .un-display-connection-panel.un-mat-window-panel{--%NS%mat-dialog-container-shape: 0}un-mat-window[_ngcontent-%COMP%]{box-sizing:border-box;min-height:100dvh;grid-template-rows:auto 1fr auto;padding:16px}}`]})};var si=(n,t)=>t.href;function li(n,t){if(n&1&&(bi$1(0,`div`,1)(1,`a`,2),ow(2),Zc(),nh(3,`img`,3),Zc()),n&2){let e=t.$implicit,a=MD();Uv(),th(`href`,e.href,Lf),Uv(),Ch(a.text(e.title)),Uv(),th(`src`,e.code)}}var xt=class n{formatter=T(p);links=[{title:`DISPLAYS.QR.APP_STORE`,href:`https://apps.apple.com/us/app/unspot-space/id1490587373`,code:`assets/displays/app-store-qr.svg`},{title:`DISPLAYS.QR.GOOGLE_PLAY`,href:`https://play.google.com/store/apps/details?id=com.umbrellait.unspot.display`,code:`assets/displays/google-play-qr.svg`}];text(t){return this.formatter.format(t)}static ɵfac=function(e){return new(e||n)};static ɵcmp=vI({type:n,selectors:[[`un-display-links`]],decls:3,vars:2,consts:[[3,`heading`,`close`],[1,`link`],[`matButton`,`outlined`,`target`,`_blank`,`rel`,`noopener noreferrer`,1,`un-mat-m`,`un-mat-square`,3,`href`],[`alt`,``,`width`,`136`,`height`,`136`,3,`src`]],template:function(e,a){e&1&&(bi$1(0,`un-mat-window`,0),ED(1,li,4,3,`div`,1,si),Zc()),e&2&&(th(`heading`,a.text(`DISPLAYS.QR.TITLE`))(`close`,a.text(`DISPLAYS.RECONNECT.CLOSE`)),Uv(),ID(a.links))},dependencies:[Ot$1,dn],styles:[`un-mat-window[_ngcontent-%COMP%]{--%NS%gap: 16px}.link[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;gap:16px}.link[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{max-width:100%}img[_ngcontent-%COMP%]{border-radius:var(--%NS%mat-sys-corner-small)}`]})};var Ie=class n extends Dn$1{access=T(F);state=T(G);formatter=T(p);admission(){return this.state.admission()}canWrite(){return this.access.canWrite()}failureText(){return this.text(`DISPLAYS.ERROR`)}text(t){return this.formatter.format(t)}static ɵfac=(()=>{let t;return function(a){return(t||(t=uy(n)))(a||n)}})();static ɵprov=le({token:n,factory:n.ɵfac})};var Re=class n extends Ie{writes=T(K);domain=new URL(T(X).apiBaseUrl).hostname.split(`.`).find(t=>t.toLowerCase()!==`www`)??``;reconnect({id:t}){return this.send(t,{title:this.text(`DISPLAYS.RECONNECT.CONFIRM`),apply:this.text(`DISPLAYS.RECONNECT.CONFIRM_ACTION`),cancel:this.text(`DISPLAYS.CANCEL`),close:this.text(`DISPLAYS.RECONNECT.CLOSE`)})}connect({id:t}){return this.send(t,null)}showLinks(){this.show(xt,{width:`704px`,maxWidth:`calc(100vw - 32px)`,panelClass:`un-mat-window-panel`})}send(t,e){return this.run([t],e,a=>this.writes.reconnect(t,a),a=>(this.showCode(a),null))}showCode(t){let e={domain:this.domain,code:t};this.show(St,{data:e,width:`704px`,maxWidth:`100vw`,maxHeight:`100dvh`,panelClass:[`un-mat-window-panel`,`un-display-connection-panel`]})}static ɵfac=(()=>{let t;return function(a){return(t||(t=uy(n)))(a||n)}})();static ɵprov=le({token:n,factory:n.ɵfac})};var ci=(n,t)=>t.space.id;var di=(n,t)=>t.label;function mi(n,t){if(n&1&&(bi$1(0,`mat-option`,8),ow(1),Zc()),n&2){let e=t.$implicit;yh(`padding-inline-start`,16+e.depth*16,`px`),th(`value`,e.space),Uv(),Ch(e.space.name)}}function pi(n,t){if(n&1){let e=_D();bi$1(0,`mat-chip-option`,14),ch(`selectionChange`,function(i){let l=Tu(e).$implicit,c=MD();return _u(c.toggle(l.key,i.selected))}),bi$1(1,`span`,15),ow(2),Zc()()}if(n&2){let e=t.$implicit,a=MD();th(`disabled`,!e.key)(`selected`,!!e.key&&a.filter()[e.key]),Uv(2),Ch(e.key?a.text(e.label):e.label)}}var gi=n=>n?[n.parentName,n.name].filter(Boolean).join(` · `):``;var Hn=(n,t,e=0)=>n.flatMap(a=>{let i=Hn(a.children,t,e+1);return i.length||a.name.toLowerCase().includes(t)?[{space:a,depth:e},...i]:[]});var wt=class n{spaces=RF.required();filter=OF.required();formatter=T(p);abilities=[{key:`book`,label:`DISPLAYS.ABILITY.BOOK`},{key:`stop`,label:`DISPLAYS.ABILITY.STOP`},{key:`checkIn`,label:`DISPLAYS.ABILITY.CHECKIN`},{key:`qr`,label:`DISPLAYS.ABILITY.CHECKIN_QR`},{key:null,label:`URL`},{key:null,label:`Private`}];query=zo$1(null);fieldText=xw(()=>this.query()??gi(this.filter().space));options=xw(()=>Hn(this.spaces(),(this.query()??``).trim().toLowerCase()));text(t){return this.formatter.format(t)}search(t){this.query.set(t)}endSearch(){this.query.set(null)}choose(t){this.query.set(null),this.filter.update(e=>s$1(r({},e),{space:t}))}toggle(t,e){t&&this.filter.update(a=>s$1(r({},a),{[t]:e}))}static ɵfac=function(e){return new(e||n)};static ɵcmp=vI({type:n,selectors:[[`un-displays-filters`]],inputs:{spaces:[1,`spaces`],filter:[1,`filter`]},outputs:{filter:`filterChange`},decls:21,vars:8,consts:[[`field`,``,`trigger`,`matAutocompleteTrigger`],[`panel`,`matAutocomplete`],[`appearance`,`outline`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,1,`space`],[`matInput`,``,`type`,`text`,`autocomplete`,`off`,3,`input`,`matAutocomplete`,`placeholder`,`value`],[`matSuffix`,``,1,`open`],[`matIconButton`,``,`type`,`button`,`tabindex`,`-1`,3,`click`],[`unIcon`,`arrow_drop_down`],[3,`optionSelected`,`closed`],[3,`value`],[3,`value`,`padding-inline-start`],[1,`abilities`],[`id`,`displays-abilities`,1,`caption`],[`multiple`,``,`aria-labelledby`,`displays-abilities`],[3,`disabled`,`selected`],[3,`selectionChange`,`disabled`,`selected`],[1,`label`]],template:function(e,a){if(e&1){let i=_D();bi$1(0,`mat-form-field`,2)(1,`mat-label`),ow(2),Zc(),bi$1(3,`input`,3,0),ch(`input`,function(){Tu(i);let c=PD(4);return _u(a.search(c.value))}),Zc(),bi$1(6,`span`,4)(7,`button`,5),ch(`click`,function(c){Tu(i);let m=PD(4),D=PD(5);return c.stopPropagation(),m.focus(),_u(D.openPanel())}),nh(8,`mat-icon`,6),Zc()(),bi$1(9,`mat-autocomplete`,7,1),ch(`optionSelected`,function(c){return a.choose(c.option.value)})(`closed`,function(){Tu(i);let c=PD(4);return a.endSearch(),_u(c.value=a.fieldText())}),bi$1(11,`mat-option`,8),ow(12),Zc(),ED(13,mi,2,4,`mat-option`,9,ci),Zc()(),bi$1(15,`div`,10)(16,`span`,11),ow(17),Zc(),bi$1(18,`mat-chip-listbox`,12),ED(19,pi,3,3,`mat-chip-option`,13,di),Zc()()}if(e&2){let i=PD(10);Uv(2),Ch(a.text(`DISPLAYS.FILTER_SPACE`)),Uv(),th(`matAutocomplete`,i)(`placeholder`,a.text(`DISPLAYS.FILTER_SPACE_PLACEHOLDER`))(`value`,a.fieldText()),Uv(4),eh(`aria-label`,a.text(`DISPLAYS.PORT.OPEN_SPACES`)),Uv(4),th(`value`,null),Uv(),Ch(a.text(`DISPLAYS.FILTER_SPACE_PLACEHOLDER`)),Uv(),ID(a.options()),Uv(4),Ch(a.text(`DISPLAYS.FILTER_ABILITIES`)),Uv(2),ID(a.abilities)}},dependencies:[zo,Ro,Dt$1,Gn$1,vt$1,Di$1,Mi$2,Xt,ri$1,ht$1,oi$1,Zt,Ai$1,Mi$1,It$1],styles:[`[_nghost-%COMP%]{display:flex;flex-wrap:wrap;align-items:flex-end;gap:16px 24px}.space[_ngcontent-%COMP%]{width:416px;max-width:100%}.open[_ngcontent-%COMP%]{margin:0 4px}.abilities[_ngcontent-%COMP%]{display:flex;min-width:0;flex-direction:column;gap:6px}.caption[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);letter-spacing:var(--%NS%mat-sys-body-small-tracking)}.abilities[_ngcontent-%COMP%]   mat-chip-listbox[_ngcontent-%COMP%]{margin-left:8px}.abilities[_ngcontent-%COMP%]   mat-chip-option[_ngcontent-%COMP%]{--%NS%mat-chip-container-height: 56px;margin:0 6px 0 0}.label[_ngcontent-%COMP%]{padding:0 8px}@media(max-width:1199px){.abilities[_ngcontent-%COMP%]   mat-chip-option[_ngcontent-%COMP%]{--%NS%mat-chip-container-height: 40px;margin-bottom:6px}.label[_ngcontent-%COMP%]{padding:0}}`]})};var Fe=class n extends Ie{writes=T(K);rows=T(G);remove(t){let e=t.map(({id:i})=>i),[a]=e;return a?this.run(e,{title:this.text(e.length>1?`DISPLAYS.DELETE_CONFIRM_BULK`:`DISPLAYS.DELETE_CONFIRM`),apply:this.text(`DISPLAYS.DELETE`),cancel:this.text(`DISPLAYS.CANCEL`),close:this.text(`DISPLAYS.RECONNECT.CLOSE`),danger:!0},i=>e.length>1?this.writes.removeMany(e,i):this.writes.remove(a,i),i=>(e.forEach(l=>this.rows.drop(l)),i)):Promise.resolve(!1)}static ɵfac=(()=>{let t;return function(a){return(t||(t=uy(n)))(a||n)}})();static ɵprov=le({token:n,factory:n.ɵfac})};var ui=(n,t)=>t.id;var hi=(n,t)=>t.label;function bi(n,t){if(n&1){let e=_D();bi$1(0,`span`,2)(1,`mat-checkbox`,9),ch(`change`,function(){Tu(e);let i=MD();return _u(i.toggleAll())}),Zc()()}if(n&2){let e=MD();Uv(),th(`checked`,e.allSelected())(`indeterminate`,!!e.selected().size&&!e.allSelected()),Xp(`aria-label`,e.text(`DISPLAYS.PORT.SELECT_ALL`))}}function _i(n,t){if(n&1){let e=_D();bi$1(0,`div`,11)(1,`mat-checkbox`,25),ch(`change`,function(){Tu(e);let i=MD().$implicit,l=MD();return _u(l.toggle(i))}),Zc()()}if(n&2){let e=MD().$implicit,a=MD();Uv(),th(`checked`,a.selected().has(e.id)),Xp(`aria-label`,a.selectionLabel(e))}}function yi(n,t){if(n&1){let e=_D();bi$1(0,`img`,26),ch(`error`,function(){let i=Tu(e),l=MD(2);return _u(l.dropImage(i))}),Zc()}n&2&&th(`src`,t)}function fi(n,t){n&1&&nh(0,`mat-icon`,16)}function vi(n,t){if(n&1&&(bi$1(0,`span`,27),ow(1),Zc()),n&2){let e=MD();Uv(),Ch(e.parentName)}}function Si(n,t){if(n&1&&(hD(0,vi,2,1,`span`,27),bi$1(1,`span`,18),ow(2),Zc()),n&2){let e=t;mD(e.parentName?0:-1),Uv(2),Ch(e.name)}}function xi(n,t){if(n&1&&(bi$1(0,`span`,18),ow(1),Zc()),n&2){let e=MD(2);Uv(),Ch(e.text(`DISPLAYS.ROOM_DISABLED`))}}function wi(n,t){if(n&1&&(bi$1(0,`span`,27),ow(1),Zc(),bi$1(2,`span`,18),ow(3),Zc()),n&2){let e=MD(3);Uv(),Ch(e.text(`DISPLAYS.WEEK_GROUP_PREFIX`)),Uv(2),Ch(t.name)}}function Ci(n,t){if(n&1&&(bi$1(0,`span`,28),ow(1),Zc()),n&2){let e=MD(3);Uv(),Ch(e.text(`DISPLAYS.GROUP_DISABLED`))}}function ki(n,t){if(n&1&&(bi$1(0,`span`,13),ow(1),Zc(),hD(2,wi,4,2)(3,Ci,2,1,`span`,28)),n&2){let e,a=MD().$implicit,i=MD();Uv(),Ch(i.text(`DISPLAYS.TABLE.WEEK`)),Uv(),mD((e=a.group)?2:3,e)}}function Ii(n,t){if(n&1&&(bi$1(0,`mat-chip`,21)(1,`span`,29),nh(2,`mat-icon`,30),Zc(),ow(3),Zc()),n&2){let e=MD().$implicit,a=MD();th(`disabled`,e.status===`offline`),Uv(3),Ch(a.text(`DISPLAYS.PORT.TYPE_NAVIGATION`))}}function Di(n,t){if(n&1&&(bi$1(0,`mat-chip`,31),ow(1),Zc()),n&2){let e=t.$implicit,a=MD(2).$implicit,i=MD();th(`highlighted`,e.on)(`disabled`,a.status===`offline`),Uv(),Ch(i.text(e.label))}}function Pi(n,t){if(n&1&&ED(0,Di,2,3,`mat-chip`,31,hi),n&2){let e=MD().$implicit,a=MD();ID(a.abilities(e))}}function Ei(n,t){if(n&1&&(bi$1(0,`span`,23),ow(1),nh(2,`mat-icon`,32),Zc()),n&2){let e=MD(2);Uv(),Ch(e.text(`DISPLAYS.LOST_DISPLAY`))}}function Ti(n,t){if(n&1){let e=_D();bi$1(0,`button`,34),ch(`click`,function(){let i=Tu(e).$implicit,l=MD(2).$implicit,c=MD();return _u(c.act(i,l))}),ow(1),Zc()}if(n&2){let e=t.$implicit,a=MD(3);vh(`remove`,e===`DISPLAYS.DELETE`),Uv(),Ch(a.text(e))}}function Oi(n,t){if(n&1&&(bi$1(0,`span`,24),ED(1,Ti,2,3,`button`,33,vD),Zc()),n&2){let e=MD(2);Uv(),ID(e.actions)}}function Mi(n,t){if(n&1&&(bi$1(0,`div`,10),hD(1,_i,2,2,`div`,11),bi$1(2,`div`,12)(3,`span`,13),ow(4),Zc(),bi$1(5,`span`,14),hD(6,yi,1,1,`img`,15)(7,fi,1,0,`mat-icon`,16),Zc()(),bi$1(8,`div`,17)(9,`span`,13),ow(10),Zc(),hD(11,Si,3,2)(12,xi,2,1,`span`,18),Zc(),bi$1(13,`div`,19),hD(14,ki,4,2),Zc(),bi$1(15,`div`,20)(16,`span`,13),ow(17),Zc(),hD(18,Ii,4,2,`mat-chip`,21)(19,Pi,2,0),Zc(),bi$1(20,`div`,22),hD(21,Ei,3,1,`span`,23),hD(22,Oi,3,0,`span`,24),Zc()()),n&2){let e,a,i=t.$implicit,l=MD();vh(`offline`,i.status===`offline`),Uv(),mD(l.writable()?1:-1),Uv(3),Ch(l.text(`DISPLAYS.TABLE.BACKGROUND`)),Uv(2),mD((e=l.image(i))?6:7,e),Uv(4),Ch(l.text(`DISPLAYS.TABLE.TODAY`)),Uv(),mD((a=i.room)?11:12,a),Uv(2),vh(`empty`,i.isNavigation),Uv(),mD(i.isNavigation?-1:14),Uv(3),Ch(l.text(`DISPLAYS.TABLE.ABILITIES`)),Uv(),mD(i.isNavigation?18:19),Uv(3),mD(i.status===`offline`?21:-1),Uv(),mD(l.writable()?22:-1)}}var Ct=class n{displays=RF.required();selected=RF.required();writable=RF.required();selectedChange=AF();reconnect=AF();edit=AF();removed=AF();formatter=T(p);apiBaseUrl=T(X).apiBaseUrl;brokenImages=zo$1(/* @__PURE__ */ new Set);allSelected=xw(()=>this.displays().length>0&&this.selected().size===this.displays().length);actions=[`DISPLAYS.RECONNECT_ROW`,`DISPLAYS.EDIT`,`DISPLAYS.DELETE`];text(t){return this.formatter.format(t)}image(t){let e=ht(t.backgroundImage,this.apiBaseUrl);return e&&!this.brokenImages().has(e)?e:null}dropImage(t){this.brokenImages.update(e=>new Set(e).add(t))}abilities(t){return[{label:`DISPLAYS.ABILITY.BOOK`,on:t.abilityToBook},{label:`DISPLAYS.ABILITY.STOP`,on:t.abilityToStop},{label:`DISPLAYS.ABILITY.CHECKIN`,on:t.abilityToCheckIn},{label:`DISPLAYS.ABILITY.CHECKIN_QR`,on:t.abilityToCheckInByQR}]}selectionLabel(t){return`${this.text(`DISPLAYS.PORT.SELECT`)} ${t.room?.name||t.name}`}act(t,e){({"DISPLAYS.RECONNECT_ROW":this.reconnect,"DISPLAYS.EDIT":this.edit,"DISPLAYS.DELETE":this.removed})[t].emit(e)}toggleAll(){this.selectedChange.emit(new Set(this.allSelected()?[]:this.displays().map(t=>t.id)))}toggle(t){let e=new Set(this.selected());e.delete(t.id)||e.add(t.id),this.selectedChange.emit(e)}static ɵfac=function(e){return new(e||n)};static ɵcmp=vI({type:n,selectors:[[`un-displays-table`]],inputs:{displays:[1,`displays`],selected:[1,`selected`],writable:[1,`writable`]},outputs:{selectedChange:`selectedChange`,reconnect:`reconnect`,edit:`edit`,removed:`removed`},decls:15,vars:7,consts:[[`role`,`table`],[`role`,`row`,1,`head`],[`role`,`columnheader`,1,`cell`,`select`],[`role`,`columnheader`,1,`cell`,`background`],[`role`,`columnheader`,1,`cell`,`space`],[`role`,`columnheader`,1,`cell`,`week`],[`role`,`columnheader`,1,`cell`,`abilities`],[`role`,`columnheader`,1,`cell`,`actions`],[`role`,`row`,1,`row`,3,`offline`],[3,`change`,`checked`,`indeterminate`,`aria-label`],[`role`,`row`,1,`row`],[`role`,`cell`,1,`cell`,`select`],[`role`,`cell`,1,`cell`,`background`],[1,`column`],[1,`thumbnail`],[`alt`,``,`referrerpolicy`,`no-referrer`,`loading`,`lazy`,3,`src`],[`unIcon`,`image`],[`role`,`cell`,1,`cell`,`space`],[1,`value`],[`role`,`cell`,1,`cell`,`week`],[`role`,`cell`,1,`cell`,`abilities`],[1,`un-mat-assistive`,`navigation`,3,`disabled`],[`role`,`cell`,1,`cell`,`actions`],[1,`lost`],[1,`buttons`],[3,`change`,`checked`,`aria-label`],[`alt`,``,`referrerpolicy`,`no-referrer`,`loading`,`lazy`,3,`error`,`src`],[1,`caption`],[1,`value`,`disabled`],[`matChipAvatar`,``,`role`,`presentation`],[`unIcon`,`location_on`],[3,`highlighted`,`disabled`],[`unIcon`,`error`],[`matButton`,`text`,`type`,`button`,1,`un-mat-xs`,`un-mat-square`,3,`remove`],[`matButton`,`text`,`type`,`button`,1,`un-mat-xs`,`un-mat-square`,3,`click`]],template:function(e,a){e&1&&(bi$1(0,`div`,0)(1,`div`,1),hD(2,bi,2,3,`span`,2),bi$1(3,`span`,3),ow(4),Zc(),bi$1(5,`span`,4),ow(6),Zc(),bi$1(7,`span`,5),ow(8),Zc(),bi$1(9,`span`,6),ow(10),Zc(),bi$1(11,`span`,7),ow(12),Zc()(),ED(13,Mi,23,14,`div`,8,ui),Zc()),e&2&&(eh(`aria-label`,a.text(`DISPLAYS.PAGE_TITLE`)),Uv(2),mD(a.writable()?2:-1),Uv(2),Ch(a.text(`DISPLAYS.TABLE.BACKGROUND`)),Uv(2),Ch(a.text(`DISPLAYS.TABLE.TODAY`)),Uv(2),Ch(a.text(`DISPLAYS.TABLE.WEEK`)),Uv(2),Ch(a.text(`DISPLAYS.TABLE.ABILITIES`)),Uv(2),Ch(a.text(`DISPLAYS.TABLE.ROW_ACTIONS`)),Uv(),ID(a.displays()))},dependencies:[dn,ve,vt$1,K$1,ut$1,It$1],styles:[`.head[_ngcontent-%COMP%], .row[_ngcontent-%COMP%]{display:flex;box-sizing:border-box;min-height:73px;align-items:center;gap:12px;border-bottom:1px solid var(--%NS%mat-sys-outline-variant)}.row[_ngcontent-%COMP%]{background:var(--%NS%mat-sys-surface-container-lowest)}.row[_ngcontent-%COMP%]:hover, .row[_ngcontent-%COMP%]:focus-within{background:var(--%NS%mat-sys-surface-container-low)}.cell[_ngcontent-%COMP%]{display:flex;align-items:center;color:var(--%NS%mat-sys-on-surface)}.head[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-small);letter-spacing:var(--%NS%mat-sys-title-small-tracking)}.select[_ngcontent-%COMP%]{flex:0 0 48px}.select[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%]{margin-left:-11px}.background[_ngcontent-%COMP%]{flex:0 0 64px}.space[_ngcontent-%COMP%]{flex:0 1 200px;min-width:0}.week[_ngcontent-%COMP%]{flex:1 0 200px;min-width:0}.abilities[_ngcontent-%COMP%]{flex:0 1 408px}.actions[_ngcontent-%COMP%]{flex:0 1 320px}.row[_ngcontent-%COMP%]   .space[_ngcontent-%COMP%], .row[_ngcontent-%COMP%]   .week[_ngcontent-%COMP%]{flex-direction:column;align-items:flex-start;justify-content:center;gap:2px}.row[_ngcontent-%COMP%]   .space[_ngcontent-%COMP%]{padding:16px 0}.row[_ngcontent-%COMP%]   .week[_ngcontent-%COMP%]{padding:8px 0}.column[_ngcontent-%COMP%]{display:none}.caption[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);letter-spacing:var(--%NS%mat-sys-body-small-tracking)}.value[_ngcontent-%COMP%]{max-width:100%;overflow-wrap:anywhere;font:var(--%NS%mat-sys-body-medium);letter-spacing:var(--%NS%mat-sys-body-medium-tracking)}.thumbnail[_ngcontent-%COMP%]{display:flex;width:56px;height:40px;align-items:center;justify-content:center;overflow:hidden;border-radius:var(--%NS%mat-sys-corner-extra-small);background:var(--%NS%mat-sys-surface-container-low);color:var(--%NS%mat-sys-primary-container)}.thumbnail[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%;height:100%;object-fit:cover}.row[_ngcontent-%COMP%]   .abilities[_ngcontent-%COMP%]{flex-wrap:wrap;gap:8px 6px}.abilities[_ngcontent-%COMP%]   mat-chip[_ngcontent-%COMP%]{--%NS%mat-chip-container-height: 26px}.abilities[_ngcontent-%COMP%]   .navigation[_ngcontent-%COMP%]{--%NS%mat-chip-container-height: 20px;--%NS%mat-chip-with-avatar-avatar-size: 18px}mat-chip.mat-mdc-chip-highlighted[_ngcontent-%COMP%]:not(.mat-mdc-chip-disabled), mat-chip.navigation[_ngcontent-%COMP%]{--%NS%side: 12px}mat-chip.navigation.navigation.navigation[_ngcontent-%COMP%]     .mdc-evolution-chip__graphic{padding:0 4px 0 0}mat-chip[_ngcontent-%COMP%]     .mdc-evolution-chip__action.mdc-evolution-chip__action.mdc-evolution-chip__action.mdc-evolution-chip__action.mdc-evolution-chip__action{padding-inline:var(--%NS%side, 16px)}.lost[_ngcontent-%COMP%]{display:flex;width:100%;align-items:center;justify-content:space-between;color:var(--%NS%mat-sys-error);font:var(--%NS%mat-sys-body-small);letter-spacing:var(--%NS%mat-sys-body-small-tracking)}.lost[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:16px;height:16px}.row[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%]{position:relative;flex-direction:column;align-items:flex-start;justify-content:center}.buttons[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap}.buttons[_ngcontent-%COMP%]   .remove[_ngcontent-%COMP%]{--%NS%mat-button-text-label-text-color: var(--%NS%mat-sys-error);--%NS%mat-button-text-state-layer-color: var(--%NS%mat-sys-error);--%NS%mat-button-text-ripple-color: color-mix(in srgb, var(--%NS%mat-sys-error) 12%, transparent)}.offline[_ngcontent-%COMP%]   .thumbnail[_ngcontent-%COMP%]{opacity:.5}.offline[_ngcontent-%COMP%]   :is(.space[_ngcontent-%COMP%], .week[_ngcontent-%COMP%])   :is(.caption[_ngcontent-%COMP%], .value[_ngcontent-%COMP%]){opacity:.38}.week[_ngcontent-%COMP%]   .disabled[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant)}@media(min-width:1200px)and (hover:hover){.row[_ngcontent-%COMP%]:not(:hover,:focus-within)   .buttons[_ngcontent-%COMP%]{position:absolute;opacity:0}.row[_ngcontent-%COMP%]:is(:hover,:focus-within)   .lost[_ngcontent-%COMP%]:has(+.buttons){display:none}}@media(max-width:1199px){.head[_ngcontent-%COMP%]{min-height:48px;border:0}.head[_ngcontent-%COMP%]   .cell[_ngcontent-%COMP%]:not(.select){display:none}.row[_ngcontent-%COMP%]{flex-direction:column;align-items:stretch;margin-bottom:16px;padding:16px;border:1px solid var(--%NS%mat-sys-outline-variant);border-radius:var(--%NS%mat-sys-corner-medium)}.select[_ngcontent-%COMP%], .background[_ngcontent-%COMP%], .space[_ngcontent-%COMP%], .week[_ngcontent-%COMP%], .abilities[_ngcontent-%COMP%], .actions[_ngcontent-%COMP%]{flex:none}.column[_ngcontent-%COMP%]{display:block;width:100%;font:var(--%NS%mat-sys-title-small);letter-spacing:var(--%NS%mat-sys-title-small-tracking)}.row[_ngcontent-%COMP%]   .background[_ngcontent-%COMP%]{flex-direction:column;align-items:flex-start;gap:8px}.row[_ngcontent-%COMP%]   .space[_ngcontent-%COMP%], .row[_ngcontent-%COMP%]   .week[_ngcontent-%COMP%]{padding:0}.row[_ngcontent-%COMP%]   .empty[_ngcontent-%COMP%]{display:none}}`]})};var Ai={"DISPLAYS.ABILITY.BOOK":{ru:()=>`Book`,en:()=>`Book`,de:()=>`Book`},"DISPLAYS.ABILITY.CHECKIN":{ru:()=>`Check-in`,en:()=>`Check-in`,de:()=>`Check-in`},"DISPLAYS.ABILITY.CHECKIN_QR":{ru:()=>`QR`,en:()=>`QR`,de:()=>`QR`},"DISPLAYS.ABILITY.STOP":{ru:()=>`Stop`,en:()=>`Stop`,de:()=>`Stop`},"DISPLAYS.CANCEL":{ru:()=>`Отмена`,en:()=>`Cancel`,de:()=>`Abbrechen`},"DISPLAYS.CONNECT_DEVICE":{ru:()=>`Подключить устройство`,en:()=>`Connect device`,de:()=>`Gerät verbinden`},"DISPLAYS.COUNTER_OF":{ru:()=>`из`,en:()=>`of`,de:()=>`von`},"DISPLAYS.COUNTER_PREFIX":{ru:()=>`Действующих дисплеев`,en:()=>`Active displays`,de:()=>`Aktive Displays`},"DISPLAYS.DELETE":{ru:()=>`Удалить`,en:()=>`Delete`,de:()=>`Löschen`},"DISPLAYS.DELETE_CONFIRM":{ru:()=>`Вы уверены, что хотите удалить устройство?`,en:()=>`Are you sure that you want to remove the device?`,de:()=>`Möchten Sie das Gerät wirklich entfernen?`},"DISPLAYS.DELETE_CONFIRM_BULK":{ru:()=>`Вы уверены, что хотите удалить выбранные устройства?`,en:()=>`Are you sure you want to delete the selected devices?`,de:()=>`Möchten Sie die ausgewählten Geräte wirklich löschen?`},"DISPLAYS.EDIT":{ru:()=>`Изменить`,en:()=>`Edit`,de:()=>`Bearbeiten`},"DISPLAYS.ERROR":{ru:()=>`Что-то пошло не так`,en:()=>`Something went wrong`,de:()=>`Etwas ist schiefgelaufen`},"DISPLAYS.FILTER_ABILITIES":{ru:()=>`Доступные действия`,en:()=>`Available actions`,de:()=>`Verfügbare Aktionen`},"DISPLAYS.FILTER_SPACE":{ru:()=>`Из пространства`,en:()=>`From space`,de:()=>`Aus Büro`},"DISPLAYS.FILTER_SPACE_PLACEHOLDER":{ru:()=>`Все пространства`,en:()=>`All spaces`,de:()=>`Alle Büros`},"DISPLAYS.FORM.BACKGROUND":{ru:()=>`Фоновое изображение`,en:()=>`Background image`,de:()=>`Hintergrundbild`},"DISPLAYS.FORM.BACKGROUND_LIMIT":{ru:()=>`не более 5 мб`,en:()=>`max 5 MB`,de:()=>`max. 5 MB`},"DISPLAYS.FORM.BACKGROUND_UPLOAD":{ru:()=>`Загрузить изображение`,en:()=>`Upload image`,de:()=>`Bild hochladen`},"DISPLAYS.FORM.BACKGROUND_UPLOAD_ONE_FOR_ALL":{ru:()=>`Загрузить один фон для всех дисплеев`,en:()=>`Upload one background for all displays`,de:()=>`Ein Hintergrundbild für alle Displays hochladen`},"DISPLAYS.FORM.GROUP":{ru:()=>`Расписание на неделю для переговорных`,en:()=>`Weekly schedule for meeting rooms`,de:()=>`Wochenplan für Besprechungsräume`},"DISPLAYS.FORM.GROUP_PLACEHOLDER":{ru:()=>`Выберите группу`,en:()=>`Select group`,de:()=>`Gruppe auswählen`},"DISPLAYS.FORM.ROOM":{ru:()=>`Расписание переговорной на сегодня`,en:()=>`Meeting room schedule for today`,de:()=>`Zeitplan für heute (Besprechungsraum)`},"DISPLAYS.FORM.ROOM_PLACEHOLDER":{ru:()=>`Выберите переговорную`,en:()=>`Select meeting room`,de:()=>`Besprechungsraum auswählen`},"DISPLAYS.FORM.SET_FOR_ALL":{ru:()=>`Задать для всех`,en:()=>`Set for all`,de:()=>`Für alle setzen`},"DISPLAYS.FORM.SET_THE_SAME_SCHEDULE":{ru:()=>`Задать одинаковое расписание`,en:()=>`Set the same schedule`,de:()=>`Gleichen Zeitplan festlegen`},"DISPLAYS.FORM.TITLE_DISPLAYS_SELECTED":{ru:n=>(p$2([`count`,`count`,`count`],n),s(n.count,0,x$1,{one:`Выбран`,few:`Выбрано`,other:`Выбрано`})+` `+n.count+` `+s(n.count,0,x$1,{one:`дисплей`,few:`дисплея`,other:`дисплеев`})),en:n=>(p$2([`count`,`count`],n),n.count+` `+s(n.count,0,i,{one:`display`,other:`displays`})+` selected`),de:n=>(p$2([`count`,`count`],n),n.count+` `+s(n.count,0,p$1,{one:`Display`,other:`Displays`})+` ausgewählt`)},"DISPLAYS.FORM.TITLE_EDIT":{ru:()=>`Изменить устройство`,en:()=>`Change device`,de:()=>`Gerät ändern`},"DISPLAYS.FORM.TITLE_NEW":{ru:()=>`Подключить устройство`,en:()=>`Connect device`,de:()=>`Gerät verbinden`},"DISPLAYS.FORM.WEEK_DISABLED":{ru:()=>`Отключено`,en:()=>`Disabled`,de:()=>`Deaktiviert`},"DISPLAYS.FORM.WEEK_GROUP":{ru:()=>`Из выбранной группы`,en:()=>`From selected group`,de:()=>`Aus ausgewählter Gruppe`},"DISPLAYS.GROUP_DISABLED":{ru:()=>`Отключено`,en:()=>`Disconnected`,de:()=>`Deaktiviert`},"DISPLAYS.ISLAND_SELECTED":{ru:()=>`Выбрано дисплеев:`,en:()=>`Selected displays:`,de:()=>`Ausgewählte Displays:`},"DISPLAYS.LINKS_TO_APP":{ru:()=>`Ссылки на приложение`,en:()=>`App links`,de:()=>`App-Links`},"DISPLAYS.LOST_DISPLAY":{ru:()=>`Потеряна связь с дисплеем`,en:()=>`Connection to display lost`,de:()=>`Verbindung zum Display verloren`},"DISPLAYS.NO_DISPLAYS":{ru:()=>`Не найдено устройств`,en:()=>`No displays found`,de:()=>`Keine Displays gefunden`},"DISPLAYS.PAGE_TITLE":{ru:()=>`Дисплеи переговорных`,en:()=>`Meeting room displays`,de:()=>`Displays für Besprechungsräume`},"DISPLAYS.POLICY.BOOK_TEXT":{ru:()=>`Бронирования с дисплея будут анонимные`,en:()=>`Bookings made from the display will be anonymous`,de:()=>`Über das Display erstellte Buchungen sind anonym`},"DISPLAYS.POLICY.BOOK_TITLE":{ru:()=>`Создавать бронирования`,en:()=>`Create bookings`,de:()=>`Buchungen erstellen`},"DISPLAYS.POLICY.CHECKIN_TEXT":{ru:()=>`Показывать кнопку подтверждения бронирования, если оно требуется`,en:()=>`Show booking confirmation button if required`,de:()=>`Schaltfläche zur Bestätigung anzeigen, falls erforderlich`},"DISPLAYS.POLICY.CHECKIN_TITLE":{ru:()=>`Подтверждать бронирования`,en:()=>`Confirm bookings`,de:()=>`Buchungen bestätigen`},"DISPLAYS.POLICY.QR_TEXT":{ru:()=>`Сканирование QR кода будет подтверждать бронирование, если оно требуется`,en:()=>`Scanning the QR code will confirm the booking if required`,de:()=>`Durch Scannen des QR-Codes wird die Buchung bestätigt, falls erforderlich`},"DISPLAYS.POLICY.QR_TITLE":{ru:()=>`Показывать QR код`,en:()=>`Show QR code`,de:()=>`QR-Code anzeigen`},"DISPLAYS.POLICY.STOP_TEXT":{ru:()=>`Начавшуюся встречу можно будет закончить раньше нажатием кнопки и освободить время для других встреч`,en:()=>`An ongoing meeting can be ended early by pressing a button to free up time for other meetings`,de:()=>`Eine laufende Besprechung kann vorzeitig per Knopfdruck beendet werden, um Zeit für andere freizugeben`},"DISPLAYS.POLICY.STOP_TITLE":{ru:()=>`Останавливать бронирования`,en:()=>`Stop bookings`,de:()=>`Buchungen beenden`},"DISPLAYS.POLICY.TITLE":{ru:()=>`Настройки действий, доступных с дисплея`,en:()=>`Display action settings`,de:()=>`Einstellungen der verfügbaren Display-Aktionen`},"DISPLAYS.PORT.BULK_ALL_OFF":{ru:()=>`Сейчас выключено у всех`,en:()=>`Currently off for all`,de:()=>`Derzeit bei allen inaktiv`},"DISPLAYS.PORT.BULK_ALL_ON":{ru:()=>`Сейчас включено у всех`,en:()=>`Currently on for all`,de:()=>`Derzeit bei allen aktiv`},"DISPLAYS.PORT.BULK_KEEP":{ru:()=>`Не менять`,en:()=>`Keep`,de:()=>`Beibehalten`},"DISPLAYS.PORT.BULK_OFF":{ru:()=>`Выкл`,en:()=>`Off`,de:()=>`Aus`},"DISPLAYS.PORT.BULK_ON":{ru:()=>`Вкл`,en:()=>`On`,de:()=>`Ein`},"DISPLAYS.PORT.BULK_SOME_ON":{ru:n=>(p$2([`count`,`total`],n),`Сейчас включено у `+n.count+` из `+n.total),en:n=>(p$2([`count`,`total`],n),`Currently on for `+n.count+` of `+n.total),de:n=>(p$2([`count`,`total`],n),`Derzeit bei `+n.count+` von `+n.total+` aktiv`)},"DISPLAYS.PORT.BUSY_ONLY":{ru:()=>`Показывать только занятость`,en:()=>`Show availability only`,de:()=>`Nur Belegung anzeigen`},"DISPLAYS.PORT.BUSY_ONLY_TEXT":{ru:()=>`Без названия встречи, организатора и участников`,en:()=>`Without meeting title, organizer and attendees`,de:()=>`Ohne Besprechungstitel, Organisator und Teilnehmer`},"DISPLAYS.PORT.COLORS":{ru:()=>`Цвета статусов`,en:()=>`Status colors`,de:()=>`Statusfarben`},"DISPLAYS.PORT.COLOR_BUSY":{ru:()=>`Занята`,en:()=>`Occupied`,de:()=>`Belegt`},"DISPLAYS.PORT.COLOR_FREE":{ru:()=>`Свободна`,en:()=>`Available`,de:()=>`Frei`},"DISPLAYS.PORT.CONNECTION_HINT":{ru:()=>`Установите приложение UnSpot Display на устройство и введите в нём эти данные`,en:()=>`Install the UnSpot Display app on the device and enter these details there`,de:()=>`Installieren Sie die App UnSpot Display auf dem Gerät und geben Sie dort diese Daten ein`},"DISPLAYS.PORT.COPIED":{ru:()=>`Код скопирован`,en:()=>`Code copied`,de:()=>`Code kopiert`},"DISPLAYS.PORT.COPY":{ru:()=>`Скопировать`,en:()=>`Copy`,de:()=>`Kopieren`},"DISPLAYS.PORT.CROP_AREA":{ru:()=>`Область кадрирования фото`,en:()=>`Photo crop area`,de:()=>`Bildausschnitt des Fotos`},"DISPLAYS.PORT.CROP_HELP":{ru:()=>`Для перемещения фото используйте клавиши со стрелками. С Shift перемещение точнее.`,en:()=>`Use the arrow keys to move the photo. Hold Shift for finer movement.`,de:()=>`Verwenden Sie die Pfeiltasten, um das Foto zu verschieben. Halten Sie die Umschalttaste für eine feinere Bewegung gedrückt.`},"DISPLAYS.PORT.CROP_INFO":{ru:()=>`Вы можете загрузить фото в png, jpg формате. Размер файла не должен превышать 5 МБ.`,en:()=>`You can upload photos in png, jpg format. The file size should not exceed 5 MB.`,de:()=>`Sie können Fotos im PNG- und JPG-Format hochladen. Die Dateigröße darf 5 MB nicht überschreiten.`},"DISPLAYS.PORT.CROP_INVALID":{ru:()=>`Пожалуйста, загрузите изображение (png, jpg, jpeg)`,en:()=>`Please upload image (png, jpg, jpeg)`,de:()=>`Bitte laden Sie ein Bild hoch (png, jpg, jpeg)`},"DISPLAYS.PORT.CROP_LOADING":{ru:()=>`Загрузка...`,en:()=>`Loading...`,de:()=>`Wird geladen...`},"DISPLAYS.PORT.CROP_ZOOM":{ru:()=>`Масштаб`,en:()=>`Zoom`,de:()=>`Zoom`},"DISPLAYS.PORT.CROP_ZOOM_IN":{ru:()=>`Увеличить`,en:()=>`Zoom in`,de:()=>`Vergrößern`},"DISPLAYS.PORT.CROP_ZOOM_OUT":{ru:()=>`Уменьшить`,en:()=>`Zoom out`,de:()=>`Verkleinern`},"DISPLAYS.PORT.OPEN_SPACES":{ru:()=>`Показать пространства`,en:()=>`Show spaces`,de:()=>`Räume anzeigen`},"DISPLAYS.PORT.PRIVACY":{ru:()=>`Приватность`,en:()=>`Privacy`,de:()=>`Datenschutz`},"DISPLAYS.PORT.PUBLIC_URL":{ru:()=>`Публичный URL`,en:()=>`Public URL`,de:()=>`Öffentliche URL`},"DISPLAYS.PORT.PUBLIC_URL_TEXT":{ru:()=>`Расписанием переговорной можно будет поделиться при помощи ссылки`,en:()=>`Share the meeting room schedule with a link`,de:()=>`Den Raumplan per Link teilen`},"DISPLAYS.PORT.RETRY":{ru:()=>`Повторить`,en:()=>`Retry`,de:()=>`Erneut versuchen`},"DISPLAYS.PORT.SELECT":{ru:()=>`Выбрать дисплей`,en:()=>`Select display`,de:()=>`Display auswählen`},"DISPLAYS.PORT.SELECT_ALL":{ru:()=>`Выбрать все дисплеи`,en:()=>`Select all displays`,de:()=>`Alle Displays auswählen`},"DISPLAYS.PORT.TYPE_NAVIGATION":{ru:()=>`Навигация`,en:()=>`Navigation`,de:()=>`Navigation`},"DISPLAYS.PORT.TYPE_ROOM":{ru:()=>`Переговорная`,en:()=>`Meeting room`,de:()=>`Besprechungsraum`},"DISPLAYS.PORT.TYPE_TITLE":{ru:()=>`Тип дисплея`,en:()=>`Display type`,de:()=>`Display-Typ`},"DISPLAYS.PORT.WEEK_ALL":{ru:()=>`Все переговорные`,en:()=>`All meeting rooms`,de:()=>`Alle Besprechungsräume`},"DISPLAYS.QR.APP_STORE":{ru:()=>`Перейти в Apple Store`,en:()=>`Go to Apple Store`,de:()=>`Zum App Store`},"DISPLAYS.QR.GOOGLE_PLAY":{ru:()=>`Перейти в Google Play`,en:()=>`Go to Google Play`,de:()=>`Zum Google Play`},"DISPLAYS.QR.TITLE":{ru:()=>`Ссылки на приложение`,en:()=>`App links`,de:()=>`App-Links`},"DISPLAYS.RECONNECT.ACTIVATION_CODE":{ru:()=>`Код активации для ввода на\xA0устройстве`,en:()=>`Activation code for device login`,de:()=>`Aktivierungscode zur Anmeldung am Gerät`},"DISPLAYS.RECONNECT.CLOSE":{ru:()=>`Закрыть`,en:()=>`Close`,de:()=>`Schließen`},"DISPLAYS.RECONNECT.COMPANY_DOMAIN":{ru:()=>`Доменное имя вашей компании`,en:()=>`Your company domain in UnSpot`,de:()=>`UnSpot-Domain Ihrer Organisation`},"DISPLAYS.RECONNECT.CONFIRM":{ru:()=>`Вы уверены, что хотите переподключить устройство?`,en:()=>`Are you sure that you want to reconnect the device?`,de:()=>`Möchten Sie das Gerät wirklich erneut verbinden?`},"DISPLAYS.RECONNECT.CONFIRM_ACTION":{ru:()=>`Переподключить`,en:()=>`Reconnect`,de:()=>`Erneut verbinden`},"DISPLAYS.RECONNECT.TITLE":{ru:()=>`Данные для подключения дисплея`,en:()=>`Display connection details`,de:()=>`Verbindungsdaten für das Display`},"DISPLAYS.RECONNECT_ROW":{ru:()=>`Переподключить`,en:()=>`Reconnect`,de:()=>`Erneut verbinden`},"DISPLAYS.ROOM_DISABLED":{ru:()=>`Отключено`,en:()=>`Disconnected`,de:()=>`Deaktiviert`},"DISPLAYS.SAVE_EDIT":{ru:()=>`Сохранить`,en:()=>`Save`,de:()=>`Speichern`},"DISPLAYS.SAVE_NEW":{ru:()=>`Подключить`,en:()=>`Connect`,de:()=>`Verbinden`},"DISPLAYS.TABLE.ABILITIES":{ru:()=>`Доступные действия`,en:()=>`Available actions`,de:()=>`Verfügbare Aktionen`},"DISPLAYS.TABLE.BACKGROUND":{ru:()=>`Фон`,en:()=>`BG`,de:()=>`BG-Image`},"DISPLAYS.TABLE.ROW_ACTIONS":{ru:()=>`Действия`,en:()=>`Actions`,de:()=>`Aktionen`},"DISPLAYS.TABLE.TODAY":{ru:()=>`Расписание на сегодня`,en:()=>`Schedule for today`,de:()=>`Zeitplan für heute`},"DISPLAYS.TABLE.WEEK":{ru:()=>`Расписание на неделю`,en:()=>`Schedule for the week`,de:()=>`Wochenplan`},"DISPLAYS.WEEK_GROUP_PREFIX":{ru:()=>`Переговорные из группы:`,en:()=>`Meeting rooms from group:`,de:()=>`Besprechungsräume aus der Gruppe:`},"TREE_SELECT.CANCEL":{ru:()=>`Отмена`,en:()=>`Cancel`,de:()=>`Abbrechen`},"TREE_SELECT.COLLAPSE_ALL":{ru:()=>`Свернуть все`,en:()=>`Collapse all`,de:()=>`Alles zuklappen`},"TREE_SELECT.EXPAND_ALL":{ru:()=>`Развернуть все`,en:()=>`Expand all`,de:()=>`Alles erweitern`},"TREE_SELECT.SEARCH.EMPTY_DESCRIPTION":{ru:()=>`Попробуйте изменить запрос`,en:()=>`Try changing your query`,de:()=>`Versuchen Sie, die Anfrage zu ändern`},"TREE_SELECT.SEARCH.EMPTY_TITLE":{ru:()=>`Ничего не найдено`,en:()=>`Nothing found`,de:()=>`Nichts gefunden`},"TREE_SELECT.SEARCH.PLACEHOLDER_OFFICE":{ru:()=>`Введите название офиса`,en:()=>`Search offices`,de:()=>`Büronamen eingeben`},"TREE_SELECT.SEARCH.PLACEHOLDER_ROOM":{ru:()=>`Введите название переговорной`,en:()=>`Enter meeting room name`,de:()=>`Besprechungsraumnamen eingeben`},"TREE_SELECT.SELECT":{ru:()=>`Выбрать`,en:()=>`Select`,de:()=>`Auswählen`},"UPLOAD_FILE.CANCEL":{ru:()=>`Отмена`,en:()=>`Cancel`,de:()=>`Abbrechen`},"UPLOAD_FILE.CROP":{ru:()=>`Обрезать`,en:()=>`Crop`,de:()=>`Zuschneiden`},"UPLOAD_FILE.DELETE":{ru:()=>`Удалить`,en:()=>`Delete`,de:()=>`Löschen`},"UPLOAD_FILE.MAX_IMAGE_SIZE":{ru:()=>`Максимальный размер изображения 5 МБ`,en:()=>`Max image size is 5 MB`,de:()=>`Die maximale Bildgröße beträgt 5 MB`},"UPLOAD_FILE.REPLACE":{ru:()=>`Заменить`,en:()=>`Replace`,de:()=>`Ersetzen`},"UPLOAD_FILE.YOUR_IMAGE":{ru:()=>`Ваше изображение`,en:()=>`Your image`,de:()=>`Ihr bild`}};var Mt=n=>Object.fromEntries(Object.entries(Ai).map(([t,e])=>[t,e[n]]));var Qn={ru:Mt(`ru`),en:Mt(`en`),de:Mt(`de`)};var Ni=[`heading`];function Li(n,t){if(n&1&&nh(0,`mat-progress-spinner`,1),n&2){let e=MD();eh(`aria-label`,e.text(`DISPLAYS.PAGE_TITLE`))}}function Ri(n,t){if(n&1){let e=_D();bi$1(0,`div`,4)(1,`button`,6),ch(`click`,function(){Tu(e);let i=MD(2);return _u(i.connection.showLinks())}),ow(2),Zc(),bi$1(3,`button`,7),ch(`click`,function(){Tu(e);let i=MD(2);return _u(i.openForm([]))}),ow(4),Zc()()}if(n&2){let e=MD(2);Uv(2),Ch(e.text(`DISPLAYS.LINKS_TO_APP`)),Uv(2),Ch(e.text(`DISPLAYS.CONNECT_DEVICE`))}}function Fi(n,t){if(n&1){let e=_D();bi$1(0,`un-selection-bar`,10),ch(`closed`,function(){Tu(e);let i=MD(3);return _u(i.clearChoice())}),bi$1(1,`button`,11),ch(`click`,function(){Tu(e);let i=MD(3);return _u(i.openForm(i.chosen()))}),ow(2),Zc(),bi$1(3,`button`,12),ch(`click`,function(){Tu(e);let i=MD(3);return _u(i.remove(i.chosen()))}),ow(4),Zc()()}if(n&2){let e=MD(3);th(`label`,e.text(`DISPLAYS.ISLAND_SELECTED`))(`count`,e.chosen().length)(`close`,e.text(`DISPLAYS.RECONNECT.CLOSE`)),Uv(2),Ch(e.text(`DISPLAYS.EDIT`)),Uv(2),Ch(e.text(`DISPLAYS.DELETE`))}}function Bi(n,t){if(n&1){let e=_D();bi$1(0,`un-displays-table`,8),ch(`selectedChange`,function(i){Tu(e);let l=MD(2);return _u(l.selected.set(i))})(`reconnect`,function(i){Tu(e);let l=MD(2);return _u(l.connection.reconnect(i))})(`edit`,function(i){Tu(e);let l=MD(2);return _u(l.openForm([i]))})(`removed`,function(i){Tu(e);let l=MD(2);return _u(l.remove([i]))}),Zc(),hD(1,Fi,5,5,`un-selection-bar`,9)}if(n&2){let e=MD(2);th(`displays`,e.rows())(`writable`,e.writable())(`selected`,e.selected()),Uv(),mD(e.writable()&&e.chosen().length?1:-1)}}function Yi(n,t){if(n&1){let e=_D();bi$1(0,`button`,15),ch(`click`,function(){Tu(e);let i=MD(3);return _u(i.repeat())}),ow(1),Zc()}if(n&2){let e=MD(3);Uv(),Ch(e.text(`DISPLAYS.PORT.RETRY`))}}function Vi(n,t){if(n&1&&(bi$1(0,`p`,13),ow(1),Zc(),hD(2,Yi,2,1,`button`,14)),n&2){let e=MD(2);Uv(),Ch(e.text(`DISPLAYS.NO_DISPLAYS`)),Uv(),mD(e.repeatable()?2:-1)}}function zi(n,t){if(n&1){let e=_D();bi$1(0,`header`)(1,`h1`,2,0),ow(3),Zc(),bi$1(4,`p`,3),ow(5),Zc(),hD(6,Ri,5,2,`div`,4),Zc(),bi$1(7,`un-displays-filters`,5),Mh(`filterChange`,function(i){Tu(e);let l=MD();return lw(l.filter,i)||(l.filter=i),_u(i)}),Zc(),hD(8,Bi,2,4)(9,Vi,3,2)}if(n&2){let e=MD();Uv(3),Ch(e.text(`DISPLAYS.PAGE_TITLE`)),Uv(2),Ch(e.counter()),Uv(),mD(e.writable()?6:-1),Uv(),th(`spaces`,e.spaces()),Nh(`filter`,e.filter),Uv(),mD(e.rows().length?8:9)}}var Gi=[];var Ui=[];var $n=class n{api=T(F);state=T(G);removal=T(Fe);connection=T(Re);injector=T(ce$1);heading=kF(`heading`);formatter=T(p);session=T(Se);toasts=T(f);dialog=T(At);view=T(Pi$2);form=null;filter=zo$1(Yn);spaces=xw(()=>this.state.spaces().value??Ui);waiting=xw(()=>this.state.displays().phase===`loading`&&!this.state.displays().value);repeatable=xw(()=>{let{error:t}=this.state.displays();return t!==null&&t.status!==403});list=xw(()=>this.state.displays().value??Gi);rows=xw(()=>zn(this.list(),this.filter()));counter=xw(()=>{let t=this.rows();return`${this.text(`DISPLAYS.COUNTER_PREFIX`)} ${Gn(t)} ${this.text(`DISPLAYS.COUNTER_OF`)} ${t.length}`});writable=xw(()=>this.api.canWrite());selected=Rw({source:this.rows,computation:()=>/* @__PURE__ */ new Set});chosen=xw(()=>this.rows().filter(({id:t})=>this.selected().has(t)));constructor(){Zu(()=>{if(this.state.displays().phase!==`idle`)return;let e=this.api.canRead();Ph(()=>{this.form?.close(),e&&this.state.open()})}),T(ge).onDestroy(()=>this.form?.close());let t=xw(()=>this.state.displays().error);Zu(()=>{let e=t();e&&Ph(()=>this.reportFailure(e.message))})}text(t){return this.formatter.format(t)}repeat(){this.state.reload()}openForm(t){if(this.form||!this.writable())return;let e=this.dialog.open(vt,{data:t,viewContainerRef:this.view,ariaLabelledBy:`display-form-title`,panelClass:`un-display-form`,width:`704px`,maxWidth:`100vw`,maxHeight:`100dvh`});this.form=e,e.afterClosed().subscribe(a=>{this.form=null,a&&(a.forEach(i=>this.state.put(i)),bv(()=>this.keepFocus(),{injector:this.injector}),a[0]&&!t.length&&this.connection.connect(a[0]))})}async remove(t){await this.removal.remove(t)&&bv(()=>this.keepFocus(),{injector:this.injector})}clearChoice(){this.selected.set(/* @__PURE__ */ new Set),bv(()=>this.keepFocus(),{injector:this.injector})}keepFocus(){document.activeElement===document.body&&this.heading()?.nativeElement.focus()}reportFailure(t){let e=this.session.state();e.status===`authenticated`&&this.toasts.forSession(e.context)?.error({message:t||this.text(`DISPLAYS.ERROR`)})}static ɵfac=function(e){return new(e||n)};static ɵcmp=vI({type:n,selectors:[[`un-displays-page`]],viewQuery:function(e,a){e&1&&hh(a.heading,Ni,5),e&2&&LD()},features:[gw([F,Re,G,Fe,K,p,{provide:g,useValue:Qn}])],decls:2,vars:1,consts:[[`heading`,``],[`mode`,`indeterminate`,`diameter`,`48`,1,`loader`],[`tabindex`,`-1`],[`aria-live`,`polite`,1,`count`],[1,`buttons`],[3,`filterChange`,`spaces`,`filter`],[`matButton`,`outlined`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`click`],[`matButton`,`filled`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`click`],[3,`selectedChange`,`reconnect`,`edit`,`removed`,`displays`,`writable`,`selected`],[3,`label`,`count`,`close`],[3,`closed`,`label`,`count`,`close`],[`matButton`,`text`,`type`,`button`,1,`un-mat-square`,3,`click`],[`matButton`,`text`,`type`,`button`,1,`un-mat-square`,`remove`,3,`click`],[1,`empty`],[`matButton`,`text`,`type`,`button`,1,`repeat`],[`matButton`,`text`,`type`,`button`,1,`repeat`,3,`click`]],template:function(e,a){e&1&&hD(0,Li,1,1,`mat-progress-spinner`,1)(1,zi,10,6),e&2&&mD(a.waiting()?0:1)},dependencies:[wt,Ct,dn,kn,mt],styles:[`[_nghost-%COMP%]{display:block;padding-bottom:32px;background:var(--%NS%mat-sys-surface-container-lowest);color:var(--%NS%mat-sys-on-surface)}.loader[_ngcontent-%COMP%]{margin:64px auto}header[_ngcontent-%COMP%]{display:flex;box-sizing:border-box;min-height:156px;align-items:center;gap:8px;padding:32px 0 24px}h1[_ngcontent-%COMP%]{margin:0;font-size:24px;font-weight:600;line-height:34px;outline:none}.count[_ngcontent-%COMP%]{margin:6px 0 0;color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-medium);letter-spacing:0}.buttons[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:16px;margin-left:auto}.empty[_ngcontent-%COMP%]{margin:32px 0 16px;text-align:center;font:var(--%NS%mat-sys-body-large)}[_nghost-%COMP%]:has(un-selection-bar){padding-bottom:104px}un-selection-bar[_ngcontent-%COMP%]   .remove[_ngcontent-%COMP%]{--%NS%mat-button-text-label-text-color: var(--%NS%mat-sys-error);--%NS%mat-button-text-state-layer-color: var(--%NS%mat-sys-error)}.repeat[_ngcontent-%COMP%]{display:block;margin:0 auto}@media(max-width:1199px){header[_ngcontent-%COMP%]{min-height:0;flex-wrap:wrap;padding:16px 0 24px}.count[_ngcontent-%COMP%]{margin:0}.buttons[_ngcontent-%COMP%]{width:100%;margin:8px 0 0;gap:8px}un-displays-table[_ngcontent-%COMP%]{display:block;margin-top:16px}}`]})};export{$n as DisplaysPageComponent};