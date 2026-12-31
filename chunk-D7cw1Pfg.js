import{n as x,t as u}from"./chunk-edByTPkY.js";import{i as Se,n as He,t as Ge}from"./chunk-Chi6TSI5.js";import{_ as bt,b as ht,r as H,w as ve,y as he}from"./chunk-LoJDBHrC.js";import{En as bC,Hr as ud,I as Gn,It as Ql,Jr as wC,M as FI,On as bb,Pr as so,Q as Jl,Rr as te,Rt as Rj,Tt as Og,W as IC,Wt as Sg,Yt as T,_n as Ze,_t as Mw,bt as Ng,fn as YC,hr as lm,ht as Mg,i as A,it as Kg,pi as zl,qt as Sw,ri as yC,rr as it$1,un as Xi,ur as kj,v as Db,vn as Zl,w as EC,wn as aT,zr as tm}from"./chunk-B9egllKl.js";var nt=new A(`MAT_OPTION_PARENT_COMPONENT`);var it=new A(`MatOptgroup`);var wt=(()=>{class n{label;disabled=!1;_labelId=T(he).getId(`mat-optgroup-label-`);_inert;constructor(){let t=T(nt,{optional:!0});this._inert=t?.inertGroups??!1}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){let t=[`*`,[[`mat-option`],[`ng-container`]]];return Mw({type:n,selectors:[[`mat-optgroup`]],hostAttrs:[1,`mat-mdc-optgroup`],hostVars:3,hostBindings:function(r,o){r&2&&Mg(`role`,o._inert?null:`group`)(`aria-disabled`,o._inert?null:o.disabled.toString())(`aria-labelledby`,o._inert?null:o._labelId)},inputs:{label:`label`,disabled:[2,`disabled`,`disabled`,kj]},exportAs:[`matOptgroup`],features:[aT([{provide:it,useExisting:n}])],ngContentSelectors:[`*`,`mat-option, ng-container`],decls:5,vars:4,consts:[[`role`,`presentation`,1,`mat-mdc-optgroup-label`,3,`id`],[1,`mdc-list-item__primary-text`]],template:function(r,o){r&1&&(EC(t),Ql(0,`span`,0)(1,`span`,1),YC(2),IC(3),Zl()(),IC(4,1)),r&2&&(lm(`mdc-list-item--disabled`,o.disabled),Og(`id`,o._labelId),FI(2),Jl(``,o.label,` `))},styles:[`.mat-mdc-optgroup {
  color: var(--%NS%mat-optgroup-label-text-color, var(--%NS%mat-sys-on-surface-variant));
  font-family: var(--%NS%mat-optgroup-label-text-font, var(--%NS%mat-sys-title-small-font));
  line-height: var(--%NS%mat-optgroup-label-text-line-height, var(--%NS%mat-sys-title-small-line-height));
  font-size: var(--%NS%mat-optgroup-label-text-size, var(--%NS%mat-sys-title-small-size));
  letter-spacing: var(--%NS%mat-optgroup-label-text-tracking, var(--%NS%mat-sys-title-small-tracking));
  font-weight: var(--%NS%mat-optgroup-label-text-weight, var(--%NS%mat-sys-title-small-weight));
}

.mat-mdc-optgroup-label {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  outline: none;
}
.mat-mdc-optgroup-label.mdc-list-item--disabled {
  opacity: 0.38;
}
.mat-mdc-optgroup-label .mdc-list-item__primary-text {
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  white-space: normal;
  color: inherit;
}
`],encapsulation:2})})()}return n})();var E=class{source;isUserInput;constructor(c,t=!1){this.source=c,this.isUserInput=t}};var ot=(()=>{class n{_element=T(so);_changeDetectorRef=T(Rj);_parent=T(nt,{optional:!0});group=T(it,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue=``;get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=T(he).getId(`mat-option-`);get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(t){this._disabled.set(t)}_disabled=Ze(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new it$1;_text;_stateChanges=new te;constructor(){let t=T(H);t.load(He),t.load(ve),this._signalDisableRipple=!!this._parent&&Gn(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||``).trim()}select(t=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),t&&this._emitSelectionChangeEvent())}deselect(t=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),t&&this._emitSelectionChangeEvent())}focus(t,i){let m=this._getHostElement();typeof m.focus==`function`&&m.focus(i)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(t){(t.keyCode===13||t.keyCode===32)&&!bt(t)&&(this._selectViaInteraction(),t.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?`-1`:`0`}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let t=this.viewValue;t!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=t)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(t=!1){this.onSelectionChange.emit(new E(this,t))}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){let t=[`text`],i=[[[`mat-icon`]],`*`],m=[`mat-icon`,`*`];function r(a,l){if(a&1&&Sg(0,`mat-pseudo-checkbox`,1),a&2){let e=yC();Ng(`disabled`,e.disabled)(`state`,e.selected?`checked`:`unchecked`)}}function o(a,l){if(a&1&&Sg(0,`mat-pseudo-checkbox`,3),a&2){let e=yC();Ng(`disabled`,e.disabled)}}function at(a,l){if(a&1&&(Xi(0,`span`,4),YC(1),zl()),a&2){let e=yC();FI(),Jl(`(`,e.group.label,`)`)}}return Mw({type:n,selectors:[[`mat-option`]],viewQuery:function(l,e){if(l&1&&tm(t,7),l&2){let u;wC(u=bC())&&(e._text=u.first)}},hostAttrs:[`role`,`option`,1,`mat-mdc-option`,`mdc-list-item`],hostVars:11,hostBindings:function(l,e){l&1&&Kg(`click`,function(){return e._selectViaInteraction()})(`keydown`,function(lt){return e._handleKeydown(lt)}),l&2&&(Og(`id`,e.id),Mg(`aria-selected`,e.selected)(`aria-disabled`,e.disabled.toString()),lm(`mdc-list-item--selected`,e.selected)(`mat-mdc-option-multiple`,e.multiple)(`mat-mdc-option-active`,e.active)(`mdc-list-item--disabled`,e.disabled))},inputs:{value:`value`,id:`id`,disabled:[2,`disabled`,`disabled`,kj]},outputs:{onSelectionChange:`onSelectionChange`},exportAs:[`matOption`],ngContentSelectors:m,decls:8,vars:5,consts:[[`text`,``],[`aria-hidden`,`true`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`,`state`],[1,`mdc-list-item__primary-text`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`],[1,`cdk-visually-hidden`],[`aria-hidden`,`true`,`mat-ripple`,``,1,`mat-mdc-option-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`]],template:function(l,e){l&1&&(EC(i),Db(0,r,1,2,`mat-pseudo-checkbox`,1),IC(1),Xi(2,`span`,2,0),IC(4,1),zl(),Db(5,o,1,1,`mat-pseudo-checkbox`,3),Db(6,at,2,1,`span`,4),Sg(7,`div`,5)),l&2&&(bb(e.multiple?0:-1),FI(5),bb(!e.multiple&&e.selected&&!e.hideSingleSelectionIndicator?5:-1),FI(),bb(e.group&&e.group._inert?6:-1),FI(),Ng(`matRippleTrigger`,e._getHostElement())(`matRippleDisabled`,e.disabled||e.disableRipple))},dependencies:[u,Se],styles:[`.mat-mdc-option {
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
`],encapsulation:2})})()}return n})();function Mt(n,c,t){if(t.length){let i=c.toArray(),m=t.toArray(),r=0;for(let o=0;o<n+1;o++)i[o].group&&i[o].group===m[r]&&r++;return r}return 0}function Nt(n,c,t,i){return n<t?n:n+c>t+i?Math.max(0,n-i+c):t}var Dt=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵmod=Sw({type:n});static ɵinj=ud({imports:[Ge,x,ot,ht]})}return n})();export{it as a,wt as c,Nt as i,E as n,nt as o,Mt as r,ot as s,Dt as t};