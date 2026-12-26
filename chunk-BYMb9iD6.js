import{t as s}from"./chunk-DJkTnNnQ.js";import{n as et,t as O}from"./chunk-BZ9jAjYR.js";import{n as I$1}from"./chunk-DfpWZuDB.js";import{N as f}from"./main-2RM6JYFP.js";import{n as Se}from"./chunk-CtQ6vl51.js";import{a as u,n as f$1,r as ie,t as Ie}from"./chunk-Bj8q0XvK.js";import{o as Zt,r as Lt}from"./chunk-CFFFUU9g.js";import{t as K}from"./chunk-CgL85Xi-.js";import{_ as he,a as Me,i as Cn}from"./chunk-CuOtqgZr.js";import{$t as Zc,A as Ig,Cr as vI,Dr as wg,Ft as Up,Kt as Xp,Lt as Uv,Nn as ge,On as eh,P as J,T as Gn,Tr as vh,Xt as Yh,Zn as le,_t as Rr,at as Or,d as Ch,f as Ct,fr as qe,gn as bi,gr as th,hr as sh,ht as RF,jr as xD,l as Bp,lr as ow,lt as Pg,mn as bI,n as A$1,nn as Zu,or as nh,r as AD,tr as ln,ut as Ph,w as Gm,wt as T$1,xn as ch,xr as uy,yn as ce}from"./chunk-MBifJ-hc.js";import{n as s$1,t as r}from"./chunk-DxqKAYlM.js";var N=class{viewContainerRef;injector;id;role=`dialog`;panelClass=``;hasBackdrop=!0;backdropClass=``;disableClose=!1;closePredicate;width=``;height=``;minWidth;minHeight;maxWidth;maxHeight;position;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus=`first-tabbable`;restoreFocus=!0;delayFocusTrap=!0;scrollStrategy;closeOnNavigation=!0;enterAnimationDuration;exitAnimationDuration;bindings};var W=`mdc-dialog--open`;var At=`mdc-dialog--opening`;var Nt=`mdc-dialog--closing`;var Pt=150;var Ft=75;var zt=(()=>{class n extends ie{_animationStateChanged=new qe;_animationsEnabled=!I$1();_actionSectionCount=0;_hostElement=this._elementRef.nativeElement;_enterAnimationDuration=this._animationsEnabled?Mt(this._config.enterAnimationDuration)??Pt:0;_exitAnimationDuration=this._animationsEnabled?Mt(this._config.exitAnimationDuration)??Ft:0;_animationTimer=null;_contentAttached(){super._contentAttached(),this._startOpenAnimation()}_startOpenAnimation(){this._animationStateChanged.emit({state:`opening`,totalTime:this._enterAnimationDuration}),this._animationsEnabled?(this._hostElement.style.setProperty(Tt,`${this._enterAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(At,W)),this._waitForAnimationToComplete(this._enterAnimationDuration,this._finishDialogOpen)):(this._hostElement.classList.add(W),Promise.resolve().then(()=>this._finishDialogOpen()))}_startExitAnimation(){this._animationStateChanged.emit({state:`closing`,totalTime:this._exitAnimationDuration}),this._hostElement.classList.remove(W),this._animationsEnabled?(this._hostElement.style.setProperty(Tt,`${this._exitAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(Nt)),this._waitForAnimationToComplete(this._exitAnimationDuration,this._finishDialogClose)):Promise.resolve().then(()=>this._finishDialogClose())}_updateActionSectionCount(t){this._actionSectionCount+=t,this._changeDetectorRef.markForCheck()}_finishDialogOpen=()=>{this._clearAnimationClasses(),this._openAnimationDone(this._enterAnimationDuration)};_finishDialogClose=()=>{this._clearAnimationClasses(),this._animationStateChanged.emit({state:`closed`,totalTime:this._exitAnimationDuration})};_clearAnimationClasses(){this._hostElement.classList.remove(At,Nt)}_waitForAnimationToComplete(t,e){this._animationTimer!==null&&clearTimeout(this._animationTimer),this._animationTimer=setTimeout(e,t)}_requestAnimationFrame(t){this._ngZone.runOutsideAngular(()=>{typeof requestAnimationFrame==`function`?requestAnimationFrame(t):t()})}_captureInitialFocus(){this._config.delayFocusTrap||this._trapFocus()}_openAnimationDone(t){this._config.delayFocusTrap&&this._trapFocus(),this._animationStateChanged.next({state:`opened`,totalTime:t})}ngOnDestroy(){super.ngOnDestroy(),this._animationTimer!==null&&clearTimeout(this._animationTimer)}attachComponentPortal(t){let e=super.attachComponentPortal(t);return e.location.nativeElement.classList.add(`mat-mdc-dialog-component-host`),e}static ɵfac=(()=>{let t;return function(a){return(t||(t=uy(n)))(a||n)}})();static ɵcmp=(function(){function t(e,a){}return vI({type:n,selectors:[[`mat-dialog-container`]],hostAttrs:[`tabindex`,`-1`,1,`mat-mdc-dialog-container`,`mdc-dialog`],hostVars:10,hostBindings:function(a,r){a&2&&(sh(`id`,r._config.id),eh(`aria-modal`,r._config.ariaModal)(`role`,r._config.role)(`aria-labelledby`,r._config.ariaLabel?null:r._ariaLabelledByQueue[0])(`aria-label`,r._config.ariaLabel)(`aria-describedby`,r._config.ariaDescribedBy||null),vh(`_mat-animation-noopable`,!r._animationsEnabled)(`mat-mdc-dialog-container-with-actions`,r._actionSectionCount>0))},features:[Bp],decls:3,vars:0,consts:[[1,`mat-mdc-dialog-inner-container`,`mdc-dialog__container`],[1,`mat-mdc-dialog-surface`,`mdc-dialog__surface`],[`cdkPortalOutlet`,``]],template:function(a,r){a&1&&(bi(0,`div`,0)(1,`div`,1),Up(2,t,0,0,`ng-template`,2),Zc()())},dependencies:[K],styles:[`.mat-mdc-dialog-container {
  width: 100%;
  height: 100%;
  display: block;
  box-sizing: border-box;
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  outline: 0;
}

.cdk-overlay-pane.mat-mdc-dialog-panel {
  max-width: var(--%NS%mat-dialog-container-max-width, 560px);
  min-width: var(--%NS%mat-dialog-container-min-width, 280px);
}
@media (max-width: 599px) {
  .cdk-overlay-pane.mat-mdc-dialog-panel {
    max-width: var(--%NS%mat-dialog-container-small-max-width, calc(100vw - 32px));
  }
}

.mat-mdc-dialog-inner-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  box-sizing: border-box;
  height: 100%;
  opacity: 0;
  transition: opacity linear var(--%NS%mat-dialog-transition-duration, 0ms);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
}
.mdc-dialog--closing .mat-mdc-dialog-inner-container {
  transition: opacity 75ms linear;
  transform: none;
}
.mdc-dialog--open .mat-mdc-dialog-inner-container {
  opacity: 1;
}
._mat-animation-noopable .mat-mdc-dialog-inner-container {
  transition: none;
}

.mat-mdc-dialog-surface {
  display: flex;
  flex-direction: column;
  flex-grow: 0;
  flex-shrink: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  position: relative;
  overflow-y: auto;
  outline: 0;
  transform: scale(0.8);
  transition: transform var(--%NS%mat-dialog-transition-duration, 0ms) cubic-bezier(0, 0, 0.2, 1);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  box-shadow: var(--%NS%mat-dialog-container-elevation-shadow, none);
  border-radius: var(--%NS%mat-dialog-container-shape, var(--%NS%mat-sys-corner-extra-large, 4px));
  background-color: var(--%NS%mat-dialog-container-color, var(--%NS%mat-sys-surface, white));
}
[dir=rtl] .mat-mdc-dialog-surface {
  text-align: right;
}
.mdc-dialog--open .mat-mdc-dialog-surface, .mdc-dialog--closing .mat-mdc-dialog-surface {
  transform: none;
}
._mat-animation-noopable .mat-mdc-dialog-surface {
  transition: none;
}
.mat-mdc-dialog-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 2px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}

.mat-mdc-dialog-title {
  display: block;
  position: relative;
  flex-shrink: 0;
  box-sizing: border-box;
  margin: 0 0 1px;
  padding: var(--%NS%mat-dialog-headline-padding, 6px 24px 13px);
}
.mat-mdc-dialog-title::before {
  display: inline-block;
  width: 0;
  height: 40px;
  content: "";
  vertical-align: 0;
}
[dir=rtl] .mat-mdc-dialog-title {
  text-align: right;
}
.mat-mdc-dialog-container .mat-mdc-dialog-title {
  color: var(--%NS%mat-dialog-subhead-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--%NS%mat-dialog-subhead-font, var(--%NS%mat-sys-headline-small-font, inherit));
  line-height: var(--%NS%mat-dialog-subhead-line-height, var(--%NS%mat-sys-headline-small-line-height, 1.5rem));
  font-size: var(--%NS%mat-dialog-subhead-size, var(--%NS%mat-sys-headline-small-size, 1rem));
  font-weight: var(--%NS%mat-dialog-subhead-weight, var(--%NS%mat-sys-headline-small-weight, 400));
  letter-spacing: var(--%NS%mat-dialog-subhead-tracking, var(--%NS%mat-sys-headline-small-tracking, 0.03125em));
}

.mat-mdc-dialog-content {
  display: block;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  overflow: auto;
  max-height: 65vh;
}
.mat-mdc-dialog-content > :first-child {
  margin-top: 0;
}
.mat-mdc-dialog-content > :last-child {
  margin-bottom: 0;
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  color: var(--%NS%mat-dialog-supporting-text-color, var(--%NS%mat-sys-on-surface-variant, rgba(0, 0, 0, 0.6)));
  font-family: var(--%NS%mat-dialog-supporting-text-font, var(--%NS%mat-sys-body-medium-font, inherit));
  line-height: var(--%NS%mat-dialog-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height, 1.5rem));
  font-size: var(--%NS%mat-dialog-supporting-text-size, var(--%NS%mat-sys-body-medium-size, 1rem));
  font-weight: var(--%NS%mat-dialog-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight, 400));
  letter-spacing: var(--%NS%mat-dialog-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking, 0.03125em));
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  padding: var(--%NS%mat-dialog-content-padding, 20px 24px);
}
.mat-mdc-dialog-container-with-actions .mat-mdc-dialog-content {
  padding: var(--%NS%mat-dialog-with-actions-content-padding, 20px 24px 0);
}
.mat-mdc-dialog-container .mat-mdc-dialog-title + .mat-mdc-dialog-content {
  padding-top: 0;
}

.mat-mdc-dialog-actions {
  display: flex;
  position: relative;
  flex-shrink: 0;
  flex-wrap: wrap;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  margin: 0;
  border-top: 1px solid transparent;
  padding: var(--%NS%mat-dialog-actions-padding, 16px 24px);
  justify-content: var(--%NS%mat-dialog-actions-alignment, flex-end);
}
@media (forced-colors: active) {
  .mat-mdc-dialog-actions {
    border-top-color: CanvasText;
  }
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-start, .mat-mdc-dialog-actions[align=start] {
  justify-content: start;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-center, .mat-mdc-dialog-actions[align=center] {
  justify-content: center;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-end, .mat-mdc-dialog-actions[align=end] {
  justify-content: flex-end;
}
.mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
.mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
[dir=rtl] .mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}

.mat-mdc-dialog-component-host {
  display: contents;
}
`],encapsulation:2,changeDetection:1})})()}return n})();var Tt=`--mat-dialog-transition-duration`;function Mt(n){return n==null?null:typeof n==`number`?n:n.endsWith(`ms`)?he(n.substring(0,n.length-2)):n.endsWith(`s`)?he(n.substring(0,n.length-1))*1e3:n===`0`?0:null}var A=(function(n){return n[n.OPEN=0]=`OPEN`,n[n.CLOSING=1]=`CLOSING`,n[n.CLOSED=2]=`CLOSED`,n})(A||{});var v=class{_ref;_config;_containerInstance;componentInstance;componentRef=null;disableClose;id;_afterOpened=new Gn(1);_beforeClosed=new Gn(1);_result;_closeFallbackTimeout;_state=A.OPEN;_closeInteractionType;constructor(i,t,e){this._ref=i,this._config=t,this._containerInstance=e,this.disableClose=t.disableClose,this.id=i.id,i.addPanelClass(`mat-mdc-dialog-panel`),e._animationStateChanged.pipe(ln(a=>a.state===`opened`),Ct(1)).subscribe(()=>{this._afterOpened.next(),this._afterOpened.complete()}),e._animationStateChanged.pipe(ln(a=>a.state===`closed`),Ct(1)).subscribe(()=>{clearTimeout(this._closeFallbackTimeout),this._finishDialogClose()}),i.overlayRef.detachments().subscribe(()=>{this._beforeClosed.next(this._result),this._beforeClosed.complete(),this._finishDialogClose()}),wg(this.backdropClick(),this.keydownEvents().pipe(ln(a=>a.keyCode===27&&!this.disableClose&&!Cn(a)))).subscribe(a=>{this.disableClose||(a.preventDefault(),kt(this,a.type===`keydown`?`keyboard`:`mouse`))})}close(i){let t=this._config.closePredicate;t&&!t(i,this._config,this.componentInstance)||(this._result=i,this._containerInstance._animationStateChanged.pipe(ln(e=>e.state===`closing`),Ct(1)).subscribe(e=>{this._beforeClosed.next(i),this._beforeClosed.complete(),this._ref.overlayRef.detachBackdrop(),this._closeFallbackTimeout=setTimeout(()=>this._finishDialogClose(),e.totalTime+100)}),this._state=A.CLOSING,this._containerInstance._startExitAnimation())}afterOpened(){return this._afterOpened}afterClosed(){return this._ref.closed}beforeClosed(){return this._beforeClosed}backdropClick(){return this._ref.backdropClick}keydownEvents(){return this._ref.keydownEvents}updatePosition(i){let t=this._ref.config.positionStrategy;return i&&(i.left||i.right)?i.left?t.left(i.left):t.right(i.right):t.centerHorizontally(),i&&(i.top||i.bottom)?i.top?t.top(i.top):t.bottom(i.bottom):t.centerVertically(),this._ref.updatePosition(),this}updateSize(i=``,t=``){return this._ref.updateSize(i,t),this}addPanelClass(i){return this._ref.addPanelClass(i),this}removePanelClass(i){return this._ref.removePanelClass(i),this}getState(){return this._state}_finishDialogClose(){this._state=A.CLOSED,this._ref.close(this._result,{focusOrigin:this._closeInteractionType}),this.componentInstance=null}};function kt(n,i,t){return n._closeInteractionType=i,n.close(t)}var Q=new A$1(`MatMdcDialogData`);var Bt=new A$1(`mat-mdc-dialog-default-options`);var jt=new A$1(`mat-mdc-dialog-scroll-strategy`,{providedIn:`root`,factory:()=>{let n=T$1(ce);return()=>Lt(n)}});var T=(()=>{class n{_defaultOptions=T$1(Bt,{optional:!0});_scrollStrategy=T$1(jt);_parentDialog=T$1(n,{optional:!0,skipSelf:!0});_idGenerator=T$1(Me);_injector=T$1(ce);_dialog=T$1(Ie);_animationsDisabled=I$1();_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new J;_afterOpenedAtThisLevel=new J;dialogConfigClass=N;_dialogRefConstructor;_dialogContainerType;_dialogDataToken;get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}_getAfterAllClosed(){let t=this._parentDialog;return t?t._getAfterAllClosed():this._afterAllClosedAtThisLevel}afterAllClosed=Ig(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(Pg(void 0)));constructor(){this._dialogRefConstructor=v,this._dialogContainerType=zt,this._dialogDataToken=Q}open(t,e){let a;e=r(r({},this._defaultOptions||new N),e),e.id=e.id||this._idGenerator.getId(`mat-mdc-dialog-`),e.scrollStrategy=e.scrollStrategy||this._scrollStrategy();let r$1=this._dialog.open(t,s$1(r({},e),{positionStrategy:Zt(this._injector).centerHorizontally().centerVertically(),disableClose:!0,closePredicate:void 0,closeOnDestroy:!1,closeOnOverlayDetachments:!1,disableAnimations:this._animationsDisabled||e.enterAnimationDuration?.toLocaleString()===`0`||e.exitAnimationDuration?.toString()===`0`,container:{type:this._dialogContainerType,providers:()=>[{provide:this.dialogConfigClass,useValue:e},{provide:u,useValue:e}]},templateContext:()=>({dialogRef:a}),providers:(s,x,u)=>(a=new this._dialogRefConstructor(s,e,u),a.updatePosition(e?.position),[{provide:this._dialogContainerType,useValue:u},{provide:this._dialogDataToken,useValue:x.data},{provide:this._dialogRefConstructor,useValue:a},{provide:f$1,useValue:null}])}));return a.componentRef=r$1.componentRef,a.componentInstance=r$1.componentInstance,this.openDialogs.push(a),this.afterOpened.next(a),a.afterClosed().subscribe(()=>{let s=this.openDialogs.indexOf(a);s>-1&&(this.openDialogs.splice(s,1),this.openDialogs.length||this._getAfterAllClosed().next())}),a}closeAll(){this._closeDialogs(this.openDialogs)}getDialogById(t){return this.openDialogs.find(e=>e.id===t)}ngOnDestroy(){this._closeDialogs(this._openDialogsAtThisLevel),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete()}_closeDialogs(t){let e=t.length;for(;e--;)t[e].close()}static ɵfac=function(e){return new(e||n)};static ɵprov=Rr({token:n,factory:n.ɵfac})}return n})();var M=(()=>{class n{dialogRef=T$1(v,{optional:!0});_elementRef=T$1(Or);_dialog=T$1(T);ariaLabel;type=`button`;dialogResult;_matDialogClose;ngOnInit(){this.dialogRef||(this.dialogRef=Ot(this._elementRef,this._dialog.openDialogs))}ngOnChanges(t){let e=t._matDialogClose;e&&(this.dialogResult=e.currentValue)}_onButtonClick(t){this._elementRef.nativeElement.getAttribute(`aria-disabled`)!==`true`&&kt(this.dialogRef,t.screenX===0&&t.screenY===0?`keyboard`:`mouse`,this.dialogResult)}static ɵfac=function(e){return new(e||n)};static ɵdir=bI({type:n,selectors:[[``,`mat-dialog-close`,``],[``,`matDialogClose`,``]],hostVars:2,hostBindings:function(e,a){e&1&&ch(`click`,function(s){return a._onButtonClick(s)}),e&2&&eh(`aria-label`,a.ariaLabel||null)(`type`,a.type)},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],type:`type`,dialogResult:[0,`mat-dialog-close`,`dialogResult`],_matDialogClose:[0,`matDialogClose`,`_matDialogClose`]},exportAs:[`matDialogClose`],features:[Gm]})}return n})();var Vt=(()=>{class n{_dialogRef=T$1(v,{optional:!0});_elementRef=T$1(Or);_dialog=T$1(T);ngOnInit(){this._dialogRef||(this._dialogRef=Ot(this._elementRef,this._dialog.openDialogs)),this._dialogRef&&Promise.resolve().then(()=>{this._onAdd()})}ngOnDestroy(){this._dialogRef?._containerInstance&&Promise.resolve().then(()=>{this._onRemove()})}static ɵfac=function(e){return new(e||n)};static ɵdir=bI({type:n})}return n})();var It=(()=>{class n extends Vt{id=T$1(Me).getId(`mat-mdc-dialog-title-`);_onAdd(){this._dialogRef._containerInstance?._addAriaLabelledBy?.(this.id)}_onRemove(){this._dialogRef?._containerInstance?._removeAriaLabelledBy?.(this.id)}static ɵfac=(()=>{let t;return function(a){return(t||(t=uy(n)))(a||n)}})();static ɵdir=bI({type:n,selectors:[[``,`mat-dialog-title`,``],[``,`matDialogTitle`,``]],hostAttrs:[1,`mat-mdc-dialog-title`,`mdc-dialog__title`],hostVars:1,hostBindings:function(e,a){e&2&&sh(`id`,a.id)},inputs:{id:`id`},exportAs:[`matDialogTitle`],features:[Bp]})}return n})();function Ot(n,i){let t=n.nativeElement.parentElement;for(;t&&!t.classList.contains(`mat-mdc-dialog-container`);)t=t.parentElement;return t?i.find(e=>e.id===t.id):null}var Gt=[`*`];var k=class n{heading=RF.required();close=RF.required();static ɵfac=function(t){return new(t||n)};static ɵcmp=vI({type:n,selectors:[[`un-mat-window`]],hostAttrs:[1,`un-mat-window`],inputs:{heading:[1,`heading`],close:[1,`close`]},ngContentSelectors:Gt,decls:6,vars:3,consts:[[1,`un-mat-window-title`],[`mat-dialog-title`,``],[`matIconButton`,``,`type`,`button`,1,`un-mat-xs`,3,`mat-dialog-close`,`aria-label`],[`unIcon`,`close`]],template:function(t,e){t&1&&(xD(),bi(0,`div`,0)(1,`h2`,1),ow(2),Zc(),bi(3,`button`,2),nh(4,`mat-icon`,3),Zc()(),AD(5)),t&2&&(Uv(2),Ch(e.heading()),Uv(),th(`mat-dialog-close`,!1),Xp(`aria-label`,e.close()))},dependencies:[O,M,It,s],styles:[`.un-mat-window-panel{--%NS%mat-dialog-container-color: var(--%NS%mat-sys-surface-container-lowest);--%NS%mat-dialog-container-shape: 12px;--%NS%mat-dialog-container-elevation-shadow: var(--%NS%mat-sys-level3)}.un-mat-window{display:grid;gap:var(--%NS%gap, 40px);padding:40px}.un-mat-window-title{display:flex;align-items:center}.un-mat-window-title h2.mat-mdc-dialog-title{flex:1;min-width:0;padding:0;font-size:34px;font-weight:600;line-height:48px;letter-spacing:0;overflow-wrap:anywhere}.un-mat-window-title button{margin:0 8px}.un-mat-window-title h2.mat-mdc-dialog-title:before{display:none}.un-mat-window-actions{display:grid;grid-template-columns:1fr 1fr;gap:24px}.un-mat-window-danger{--%NS%mat-button-filled-container-color: var(--%NS%mat-sys-error);--%NS%mat-button-filled-label-text-color: var(--%NS%mat-sys-on-error);--%NS%mat-button-filled-state-layer-color: var(--%NS%mat-sys-on-error);--%NS%mat-button-filled-ripple-color: color-mix(in srgb, var(--%NS%mat-sys-on-error) 12%, transparent)}@media(max-width:767px){.un-mat-window{gap:min(var(--%NS%gap, 24px),24px);padding:24px}.un-mat-window-title{align-items:flex-start}.un-mat-window-title button{margin:0}.un-mat-window-title h2.mat-mdc-dialog-title{font-size:24px;line-height:34px}.un-mat-window-actions{grid-template-columns:1fr;gap:16px}}
`],encapsulation:2})};var Rt=n=>({data:n,role:`alertdialog`,width:`704px`,maxWidth:`calc(100vw - 32px)`,panelClass:`un-mat-window-panel`});var I=class n{question=T$1(Q);static ɵfac=function(t){return new(t||n)};static ɵcmp=vI({type:n,selectors:[[`un-mat-confirm`]],decls:6,vars:8,consts:[[3,`heading`,`close`],[1,`un-mat-window-actions`],[`matButton`,`filled`,`type`,`button`,1,`un-mat-m`,`un-mat-square`,3,`mat-dialog-close`],[`matButton`,`outlined`,`type`,`button`,`cdkFocusInitial`,``,1,`un-mat-m`,`un-mat-square`,3,`mat-dialog-close`]],template:function(t,e){t&1&&(bi(0,`un-mat-window`,0)(1,`div`,1)(2,`button`,2),ow(3),Zc(),bi(4,`button`,3),ow(5),Zc()()()),t&2&&(th(`heading`,e.question.title)(`close`,e.question.close),Uv(2),vh(`un-mat-window-danger`,e.question.danger),th(`mat-dialog-close`,!0),Uv(),Ch(e.question.apply),Uv(),th(`mat-dialog-close`,!1),Uv(),Ch(e.question.cancel))},dependencies:[k,et,M],encapsulation:2})};var Et=class n{dialog=T$1(T);session=T$1(Se);toasts=T$1(f);injector=T$1(ce);running=/* @__PURE__ */ new Set;windows=/* @__PURE__ */ new Set;asking=!1;life=new AbortController;constructor(){Zu(()=>{this.admission(),Ph(()=>this.stop())}),T$1(ge).onDestroy(()=>this.stop())}async run(i,t,e,a){let r=this.session.state(),s=this.admission();if(r.status!==`authenticated`||!this.canWrite()||this.asking||i.some(c=>this.running.has(c)))return!1;let x=this.toasts.forSession(r.context),{signal:u}=this.life,U=()=>u.aborted||s!==this.admission();if(t){this.asking=!0;let c=await Yh(this.show(I,Rt(t)).afterClosed(),{defaultValue:!1});if(this.asking=!1,!c||U())return!1}for(let c of i)this.running.add(c);let O=await e(u);for(let c of i)this.running.delete(c);if(U())return!1;if(!O.ok)return x?.error({message:O.error.message||this.failureText()}),!1;let Y=a(O.value);return Y!==null&&x?.success({message:Y}),!0}show(i,t){let e=this.dialog.open(i,r({injector:this.injector},t));return this.windows.add(e),e.afterClosed().subscribe(()=>this.windows.delete(e)),e}stop(){this.life.abort(),this.life=new AbortController;for(let i of this.windows)i.close()}static ɵfac=function(t){return new(t||n)};static ɵprov=le({token:n,factory:n.ɵfac})};export{k as a,T as i,M as n,v as o,Q as r,Et as t};