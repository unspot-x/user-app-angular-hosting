import{a as gt,n as Ei,r as Ri}from"./chunk-DH12r8PM.js";import{o as Oe}from"./chunk-ir-hWwcp.js";import{i as Se,n as He,r as P}from"./chunk-Chi6TSI5.js";import{n as I,o as tt}from"./chunk-1zAtGksw.js";import{a as it}from"./chunk-CxgyHEor.js";import{E as we,S as sn,_ as bt,b as ht,f as Ue,r as H,y as he$1}from"./chunk-LoJDBHrC.js";import{t as D}from"./chunk-Dc8z3g-p.js";import{d as l,x as f}from"./main-LTLIMDIO.js";import{a as Se$1,c as cr,n as Bn,t as B}from"./chunk-Byv-33uM.js";import{I as we$1,w as bt$1}from"./chunk-Dq6AXkor.js";import"./chunk-CxXJ8zpf.js";import"./chunk-Dvn8_afP.js";import{$n as he$2,Ar as rm,At as Oy,B as He$1,En as bC,G as II,Hr as ud,Jr as wC,Kn as fg,Kr as vm,L as Gu,M as FI,N as Fc,Nr as se$1,On as bb,Or as qu,Pn as cm,Pr as so,Qt as Tb,Rn as dr,Rr as te,Rt as Rj,Tr as nu,Ut as S,Vn as em,Vt as Rw,W as IC,Wt as Sg,Xn as gt$1,Xt as TC,Yt as T,Zn as gy,_n as Ze,_t as Mw,br as my,bt as Ng,ct as Lm,f as CC,fn as YC,gr as lr,gt as Mj,hr as lm,ht as Mg,i as A,it as Kg,mt as Mb,pi as zl,q as In,qt as Sw,ri as yC,rr as it$1,st as Lj,u as By,ui as yy,un as Xi,ur as kj,ut as Lt,v as Db,w as EC,xn as _b,zr as tm}from"./chunk-B9egllKl.js";var J=`mdc-tab-indicator--active`;var Xt=`mdc-tab-indicator--no-transition`;var et=class{_items;_currentItem;constructor(i){this._items=i}hide(){this._items.forEach(i=>i.deactivateInkBar()),this._currentItem=void 0}alignToElement(i){let t=this._items.find(a=>a.elementRef.nativeElement===i),e=this._currentItem;if(t!==e&&(e?.deactivateInkBar(),t)){let a=e?.elementRef.nativeElement.getBoundingClientRect?.();t.activateInkBar(a),this._currentItem=t}}};var oe=(()=>{class n{_elementRef=T(so);_inkBarElement=null;_inkBarContentElement=null;_fitToContent=!1;get fitInkBarToContent(){return this._fitToContent}set fitInkBarToContent(t){this._fitToContent!==t&&(this._fitToContent=t,this._inkBarElement&&this._appendInkBarElement())}activateInkBar(t){let e=this._elementRef.nativeElement;if(!t||!e.getBoundingClientRect||!this._inkBarContentElement){e.classList.add(J);return}let a=e.getBoundingClientRect(),o=t.width/a.width,m=t.left-a.left;e.classList.add(Xt),this._inkBarContentElement.style.setProperty(`transform`,`translateX(${m}px) scaleX(${o})`),e.getBoundingClientRect(),e.classList.remove(Xt),e.classList.add(J),this._inkBarContentElement.style.setProperty(`transform`,``)}deactivateInkBar(){this._elementRef.nativeElement.classList.remove(J)}ngOnInit(){this._createInkBarElement()}ngOnDestroy(){this._inkBarElement?.remove(),this._inkBarElement=this._inkBarContentElement=null}_createInkBarElement(){let t=this._elementRef.nativeElement.ownerDocument||document,e=this._inkBarElement=t.createElement(`span`),a=this._inkBarContentElement=t.createElement(`span`);e.className=`mdc-tab-indicator`,a.className=`mdc-tab-indicator__content mdc-tab-indicator__content--underline`,e.appendChild(this._inkBarContentElement),this._appendInkBarElement()}_appendInkBarElement(){this._inkBarElement;(this._fitToContent?this._elementRef.nativeElement.querySelector(`.mdc-tab__content`):this._elementRef.nativeElement).appendChild(this._inkBarElement)}static ɵfac=function(e){return new(e||n)};static ɵdir=Rw({type:n,inputs:{fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,kj]}})}return n})();var Jt={passive:!0};var re=650;var se=100;function de(n){let i=n+``;return/^[0-9]+(?:\.[0-9]+)?$/.test(i)?`${n}ms`:/^[0-9]+(?:\.[0-9]+)?(?:ms|s)$/.test(i)?i:``}var le=(()=>{class n{_elementRef=T(so);_changeDetectorRef=T(Rj);_viewportRuler=T(it);_dir=T(we,{optional:!0});_ngZone=T(He$1);_platform=T(D);_sharedResizeObserver=T(Oe);_injector=T(se$1);_renderer=T(Fc);_animationsDisabled=tt();_eventCleanups;_scrollDistance=0;_selectedIndexChanged=!1;_destroyed=new te;_showPaginationControls=!1;_disableScrollAfter=!0;_disableScrollBefore=!0;_tabLabelCount;_scrollDistanceChanged=!1;_keyManager;_currentTextContent;_stopScrolling=new te;disablePagination=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){let e=isNaN(t)?0:t;this._selectedIndex!=e&&(this._selectedIndexChanged=!0,this._selectedIndex=e,this._keyManager&&this._keyManager.updateActiveItem(e))}_selectedIndex=0;selectFocusedIndex=new it$1;indexFocused=new it$1;constructor(){this._eventCleanups=this._ngZone.runOutsideAngular(()=>[this._renderer.listen(this._elementRef.nativeElement,`mouseleave`,()=>this._stopInterval())])}ngAfterViewInit(){this._eventCleanups.push(this._renderer.listen(this._previousPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`before`),Jt),this._renderer.listen(this._nextPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`after`),Jt))}ngAfterContentInit(){let t=this._dir?this._dir.change:yy(`ltr`),e=this._sharedResizeObserver.observe(this._elementRef.nativeElement).pipe(Oy(32),Gu(this._destroyed)),a=this._viewportRuler.change(150).pipe(Gu(this._destroyed)),o=()=>{this.updatePagination(),this._alignInkBarToSelectedTab()};this._keyManager=new I(this._items).withHorizontalOrientation(this._getLayoutDirection()).withHomeAndEnd().withWrap().skipPredicate(()=>!1),this._keyManager.updateActiveItem(Math.max(this._selectedIndex,0)),II(o,{injector:this._injector}),gy(t,a,e,this._items.changes,this._itemsResized()).pipe(Gu(this._destroyed)).subscribe(()=>{this._ngZone.run(()=>{Promise.resolve().then(()=>{this._scrollDistance=Math.max(0,Math.min(this._getMaxScrollDistance(),this._scrollDistance)),o()})}),this._keyManager?.withHorizontalOrientation(this._getLayoutDirection())}),this._keyManager.change.subscribe(m=>{this.indexFocused.emit(m),this._setTabFocus(m)})}_itemsResized(){return typeof ResizeObserver!=`function`?Lt:this._items.changes.pipe(my(this._items),qu(t=>new S(e=>this._ngZone.runOutsideAngular(()=>{let a=new ResizeObserver(o=>e.next(o));return t.forEach(o=>a.observe(o.elementRef.nativeElement)),()=>{a.disconnect()}}))),By(1),In(t=>t.some(e=>e.contentRect.width>0&&e.contentRect.height>0)))}ngAfterContentChecked(){this._tabLabelCount!=this._items.length&&(this.updatePagination(),this._tabLabelCount=this._items.length,this._changeDetectorRef.markForCheck()),this._selectedIndexChanged&&(this._scrollToLabel(this._selectedIndex),this._checkScrollingControls(),this._alignInkBarToSelectedTab(),this._selectedIndexChanged=!1,this._changeDetectorRef.markForCheck()),this._scrollDistanceChanged&&(this._updateTabScrollPosition(),this._scrollDistanceChanged=!1,this._changeDetectorRef.markForCheck())}ngOnDestroy(){this._eventCleanups.forEach(t=>t()),this._keyManager?.destroy(),this._destroyed.next(),this._destroyed.complete(),this._stopScrolling.complete()}_handleKeydown(t){if(!bt(t))switch(t.keyCode){case 13:case 32:if(this.focusIndex!==this.selectedIndex){let e=this._items.get(this.focusIndex);e&&!e.disabled&&(this.selectFocusedIndex.emit(this.focusIndex),this._itemSelected(t))}break;default:this._keyManager?.onKeydown(t)}}_onContentChanges(){let t=this._elementRef.nativeElement.textContent;t!==this._currentTextContent&&(this._currentTextContent=t||``,this._ngZone.run(()=>{this.updatePagination(),this._alignInkBarToSelectedTab(),this._changeDetectorRef.markForCheck()}))}updatePagination(){this._checkPaginationEnabled(),this._checkScrollingControls(),this._updateTabScrollPosition()}get focusIndex(){return this._keyManager?this._keyManager.activeItemIndex:0}set focusIndex(t){!this._isValidIndex(t)||this.focusIndex===t||!this._keyManager||this._keyManager.setActiveItem(t)}_isValidIndex(t){return this._items?!!this._items.toArray()[t]:!0}_setTabFocus(t){if(this._showPaginationControls&&this._scrollToLabel(t),this._items&&this._items.length){this._items.toArray()[t].focus();let e=this._tabListContainer.nativeElement;this._getLayoutDirection()==`ltr`?e.scrollLeft=0:e.scrollLeft=e.scrollWidth-e.offsetWidth}}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_updateTabScrollPosition(){if(this.disablePagination)return;let t=this.scrollDistance,e=this._getLayoutDirection()===`ltr`?-t:t;this._tabList.nativeElement.style.transform=`translateX(${Math.round(e)}px)`,(this._platform.TRIDENT||this._platform.EDGE)&&(this._tabListContainer.nativeElement.scrollLeft=0)}get scrollDistance(){return this._scrollDistance}set scrollDistance(t){this._scrollTo(t)}_scrollHeader(t){let e=this._tabListContainer.nativeElement.offsetWidth,a=(t==`before`?-1:1)*e/3;return this._scrollTo(this._scrollDistance+a)}_handlePaginatorClick(t){this._stopInterval(),this._scrollHeader(t)}_scrollToLabel(t){if(this.disablePagination)return;let e=this._items?this._items.toArray()[t]:null;if(!e)return;let a=this._tabListContainer.nativeElement.offsetWidth,{offsetLeft:o,offsetWidth:m}=e.elementRef.nativeElement,p,u;this._getLayoutDirection()==`ltr`?(p=o,u=p+m):(u=this._tabListInner.nativeElement.offsetWidth-o,p=u-m);let l=this.scrollDistance,r=this.scrollDistance+a;p<l?this.scrollDistance-=l-p:u>r&&(this.scrollDistance+=Math.min(u-r,p-l))}_checkPaginationEnabled(){if(this.disablePagination)this._showPaginationControls=!1;else{let a=this._tabListInner.nativeElement.scrollWidth-this._elementRef.nativeElement.offsetWidth>=5;a||(this.scrollDistance=0),a!==this._showPaginationControls&&(this._showPaginationControls=a,this._changeDetectorRef.markForCheck())}}_checkScrollingControls(){this.disablePagination?this._disableScrollAfter=this._disableScrollBefore=!0:(this._disableScrollBefore=this.scrollDistance==0,this._disableScrollAfter=this.scrollDistance==this._getMaxScrollDistance(),this._changeDetectorRef.markForCheck())}_getMaxScrollDistance(){return this._tabListInner.nativeElement.scrollWidth-this._tabListContainer.nativeElement.offsetWidth||0}_alignInkBarToSelectedTab(){let t=this._items&&this._items.length?this._items.toArray()[this.selectedIndex]:null,e=t?t.elementRef.nativeElement:null;e?this._inkBar.alignToElement(e):this._inkBar.hide()}_stopInterval(){this._stopScrolling.next()}_handlePaginatorPress(t,e){e&&e.button!=null&&e.button!==0||(this._stopInterval(),dr(re,se).pipe(Gu(gy(this._stopScrolling,this._destroyed))).subscribe(()=>{let{maxScrollDistance:a,distance:o}=this._scrollHeader(t);(o===0||o>=a)&&this._stopInterval()}))}_scrollTo(t){if(this.disablePagination)return{maxScrollDistance:0,distance:0};let e=this._getMaxScrollDistance();return this._scrollDistance=Math.max(0,Math.min(e,t)),this._scrollDistanceChanged=!0,this._checkScrollingControls(),{maxScrollDistance:e,distance:this._scrollDistance}}static ɵfac=function(e){return new(e||n)};static ɵdir=Rw({type:n,inputs:{disablePagination:[2,`disablePagination`,`disablePagination`,kj],selectedIndex:[2,`selectedIndex`,`selectedIndex`,Lj]},outputs:{selectFocusedIndex:`selectFocusedIndex`,indexFocused:`indexFocused`}})}return n})();var ce=new A(`MAT_TABS_CONFIG`);var M=(()=>{class n extends le{_focusedItem=Ze(null);get fitInkBarToContent(){return this._fitInkBarToContent.value}set fitInkBarToContent(t){this._fitInkBarToContent.next(t),this._changeDetectorRef.markForCheck()}_fitInkBarToContent=new lr(!1);stretchTabs=!0;animationDuration=``;_items;get backgroundColor(){return this._backgroundColor}set backgroundColor(t){let e=this._elementRef.nativeElement.classList;e.remove(`mat-tabs-with-background`,`mat-background-${this.backgroundColor}`),t&&e.add(`mat-tabs-with-background`,`mat-background-${t}`),this._backgroundColor=t}_backgroundColor;get disableRipple(){return this._disableRipple()}set disableRipple(t){this._disableRipple.set(t)}_disableRipple=Ze(!1);color=`primary`;tabPanel;_tabListContainer;_tabList;_tabListInner;_nextPaginator;_previousPaginator;_inkBar;constructor(){let t=T(ce,{optional:!0});super(),this.disablePagination=t&&t.disablePagination!=null?t.disablePagination:!1,this.fitInkBarToContent=t&&t.fitInkBarToContent!=null?t.fitInkBarToContent:!1,this.stretchTabs=t&&t.stretchTabs!=null?t.stretchTabs:!0}_itemSelected(){}ngAfterContentInit(){this._inkBar=new et(this._items),this._items.changes.pipe(my(null),Gu(this._destroyed)).subscribe(()=>this.updateActiveLink()),super.ngAfterContentInit(),this._keyManager.change.pipe(my(null),Gu(this._destroyed)).subscribe(()=>this._focusedItem.set(this._keyManager?.activeItem||null))}ngAfterViewInit(){this.tabPanel,super.ngAfterViewInit()}updateActiveLink(){if(!this._items)return;let t=this._items.toArray();for(let e=0;e<t.length;e++)if(t[e].active){this.selectedIndex=e,this.tabPanel&&(this.tabPanel._activeTabId=t[e].id),this._focusedItem.set(t[e]),this._changeDetectorRef.markForCheck();return}this.selectedIndex=-1}_getRole(){return this.tabPanel?`tablist`:this._elementRef.nativeElement.getAttribute(`role`)}_hasFocus(t){return this._keyManager?.activeItem===t}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`tabListContainer`],e=[`tabList`],a=[`tabListInner`],o=[`nextPaginator`],m=[`previousPaginator`];return Mw({type:n,selectors:[[``,`mat-tab-nav-bar`,``]],contentQueries:function(l,r,d){if(l&1&&em(d,at,5),l&2){let f;wC(f=bC())&&(r._items=f)}},viewQuery:function(l,r){if(l&1&&tm(t,7)(e,7)(a,7)(o,5)(m,5),l&2){let d;wC(d=bC())&&(r._tabListContainer=d.first),wC(d=bC())&&(r._tabList=d.first),wC(d=bC())&&(r._tabListInner=d.first),wC(d=bC())&&(r._nextPaginator=d.first),wC(d=bC())&&(r._previousPaginator=d.first)}},hostAttrs:[1,`mat-mdc-tab-nav-bar`,`mat-mdc-tab-header`],hostVars:17,hostBindings:function(l,r){l&2&&(Mg(`role`,r._getRole()),cm(`--%NS%mat-tab-header-animation-duration`,r.animationDuration),lm(`mat-mdc-tab-header-pagination-controls-enabled`,r._showPaginationControls)(`mat-mdc-tab-header-rtl`,r._getLayoutDirection()==`rtl`)(`mat-mdc-tab-nav-bar-stretch-tabs`,r.stretchTabs)(`mat-primary`,r.color!==`warn`&&r.color!==`accent`)(`mat-accent`,r.color===`accent`)(`mat-warn`,r.color===`warn`)(`_mat-animation-noopable`,r._animationsDisabled))},inputs:{fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,kj],stretchTabs:[2,`mat-stretch-tabs`,`stretchTabs`,kj],animationDuration:[2,`animationDuration`,`animationDuration`,de],backgroundColor:`backgroundColor`,disableRipple:[2,`disableRipple`,`disableRipple`,kj],color:`color`,tabPanel:`tabPanel`},exportAs:[`matTabNavBar`,`matTabNav`],features:[fg],ngContentSelectors:[`*`],decls:13,vars:6,consts:[[`previousPaginator`,``],[`tabListContainer`,``],[`tabList`,``],[`tabListInner`,``],[`nextPaginator`,``],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-before`,3,`click`,`mousedown`,`touchend`,`matRippleDisabled`],[1,`mat-mdc-tab-header-pagination-chevron`],[1,`mat-mdc-tab-link-container`,3,`keydown`],[1,`mat-mdc-tab-list`,3,`cdkObserveContent`],[1,`mat-mdc-tab-links`],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-after`,3,`mousedown`,`click`,`touchend`,`matRippleDisabled`]],template:function(l,r){l&1&&(EC(),Xi(0,`div`,5,0),Kg(`click`,function(){return r._handlePaginatorClick(`before`)})(`mousedown`,function(f){return r._handlePaginatorPress(`before`,f)})(`touchend`,function(){return r._stopInterval()}),Sg(2,`div`,6),zl(),Xi(3,`div`,7,1),Kg(`keydown`,function(f){return r._handleKeydown(f)}),Xi(5,`div`,8,2),Kg(`cdkObserveContent`,function(){return r._onContentChanges()}),Xi(7,`div`,9,3),IC(9),zl()()(),Xi(10,`div`,10,4),Kg(`mousedown`,function(f){return r._handlePaginatorPress(`after`,f)})(`click`,function(){return r._handlePaginatorClick(`after`)})(`touchend`,function(){return r._stopInterval()}),Sg(12,`div`,6),zl()),l&2&&(lm(`mat-mdc-tab-header-pagination-disabled`,r._disableScrollBefore),Ng(`matRippleDisabled`,r._disableScrollBefore||r.disableRipple),FI(10),lm(`mat-mdc-tab-header-pagination-disabled`,r._disableScrollAfter),Ng(`matRippleDisabled`,r._disableScrollAfter||r.disableRipple))},dependencies:[Se,sn],styles:[`.mdc-tab {
  min-width: 90px;
  padding: 0 24px;
  display: flex;
  flex: 1 0 auto;
  justify-content: center;
  box-sizing: border-box;
  border: none;
  outline: none;
  text-align: center;
  white-space: nowrap;
  cursor: pointer;
  z-index: 1;
  touch-action: manipulation;
}

.mdc-tab__content {
  display: flex;
  align-items: center;
  justify-content: center;
  height: inherit;
  pointer-events: none;
}

.mdc-tab__text-label {
  transition: 150ms color linear;
  display: inline-block;
  line-height: 1;
  z-index: 2;
}

.mdc-tab--active .mdc-tab__text-label {
  transition-delay: 100ms;
}

._mat-animation-noopable .mdc-tab__text-label {
  transition: none;
}

.mdc-tab-indicator {
  display: flex;
  position: absolute;
  top: 0;
  left: 0;
  justify-content: center;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.mdc-tab-indicator__content {
  transition: var(--%NS%mat-tab-header-animation-duration, 250ms) transform cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: left;
  opacity: 0;
}

.mdc-tab-indicator__content--underline {
  align-self: flex-end;
  box-sizing: border-box;
  width: 100%;
  border-top-style: solid;
}

.mdc-tab-indicator--active .mdc-tab-indicator__content {
  opacity: 1;
}

._mat-animation-noopable .mdc-tab-indicator__content, .mdc-tab-indicator--no-transition .mdc-tab-indicator__content {
  transition: none;
}

.mat-mdc-tab-ripple.mat-mdc-tab-ripple {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  pointer-events: none;
}

.mat-mdc-tab-header {
  display: flex;
  overflow: hidden;
  position: relative;
  flex-shrink: 0;
}

.mdc-tab-indicator .mdc-tab-indicator__content {
  transition-duration: var(--%NS%mat-tab-header-animation-duration, 250ms);
}

.mat-mdc-tab-header-pagination {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: none;
  justify-content: center;
  align-items: center;
  min-width: 32px;
  cursor: pointer;
  z-index: 2;
  -webkit-tap-highlight-color: transparent;
  touch-action: none;
  box-sizing: content-box;
  outline: 0;
}
.mat-mdc-tab-header-pagination::-moz-focus-inner {
  border: 0;
}
.mat-mdc-tab-header-pagination .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-header-pagination-controls-enabled .mat-mdc-tab-header-pagination {
  display: flex;
}

.mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after {
  padding-left: 4px;
}
.mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(-135deg);
}

.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-pagination-after {
  padding-right: 4px;
}
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(45deg);
}

.mat-mdc-tab-header-pagination-chevron {
  border-style: solid;
  border-width: 2px 2px 0 0;
  height: 8px;
  width: 8px;
  border-color: var(--%NS%mat-tab-pagination-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-tab-header-pagination-disabled {
  box-shadow: none;
  cursor: default;
  pointer-events: none;
}
.mat-mdc-tab-header-pagination-disabled .mat-mdc-tab-header-pagination-chevron {
  opacity: 0.4;
}

.mat-mdc-tab-list {
  flex-grow: 1;
  position: relative;
  transition: transform 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
._mat-animation-noopable .mat-mdc-tab-list {
  transition: none;
}

.mat-mdc-tab-links {
  display: flex;
  flex: 1 0 auto;
}
[mat-align-tabs=center] > .mat-mdc-tab-link-container .mat-mdc-tab-links {
  justify-content: center;
}
[mat-align-tabs=end] > .mat-mdc-tab-link-container .mat-mdc-tab-links {
  justify-content: flex-end;
}
.cdk-drop-list .mat-mdc-tab-links, .mat-mdc-tab-links.cdk-drop-list {
  min-height: var(--%NS%mat-tab-container-height, 48px);
}

.mat-mdc-tab-link-container {
  display: flex;
  flex-grow: 1;
  overflow: hidden;
  z-index: 1;
  border-bottom-style: solid;
  border-bottom-width: var(--%NS%mat-tab-divider-height, 1px);
  border-bottom-color: var(--%NS%mat-tab-divider-color, var(--%NS%mat-sys-surface-variant));
}

.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination {
  background-color: var(--%NS%mat-tab-background-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background.mat-primary > .mat-mdc-tab-link-container .mat-mdc-tab-link .mdc-tab__text-label {
  color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background.mat-primary > .mat-mdc-tab-link-container .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-link-container .mat-mdc-tab-link:not(.mdc-tab--active) .mdc-tab__text-label {
  color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-link-container .mat-mdc-tab-link:not(.mdc-tab--active) .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mat-focus-indicator::before, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-focus-indicator::before {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mat-ripple-element, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mdc-tab__ripple::before, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-ripple-element, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mdc-tab__ripple::before {
  background-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mat-mdc-tab-header-pagination-chevron, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron {
  color: var(--%NS%mat-tab-foreground-color);
}
`],encapsulation:2,changeDetection:1})})()}return n})();var at=(()=>{class n extends oe{_tabNavBar=T(M);elementRef=T(so);_focusMonitor=T(Ue);_destroyed=new te;_isActive=!1;_tabIndex=gt$1(()=>this._tabNavBar._focusedItem()===this?this.tabIndex:-1);get active(){return this._isActive}set active(t){t!==this._isActive&&(this._isActive=t,this._tabNavBar.updateActiveLink())}disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(t){this._disableRipple.set(t)}_disableRipple=Ze(!1);tabIndex=0;rippleConfig;get rippleDisabled(){return this.disabled||this.disableRipple||this._tabNavBar.disableRipple||!!this.rippleConfig.disabled}id=T(he$1).getId(`mat-tab-link-`);constructor(){super(),T(H).load(He);let t=T(P,{optional:!0}),e=T(new Lm(`tabindex`),{optional:!0});this.rippleConfig=t||{},this.tabIndex=e==null?0:parseInt(e)||0,tt()&&(this.rippleConfig.animation={enterDuration:0,exitDuration:0}),this._tabNavBar._fitInkBarToContent.pipe(Gu(this._destroyed)).subscribe(a=>{this.fitInkBarToContent=a})}focus(){this.elementRef.nativeElement.focus()}ngAfterViewInit(){this._focusMonitor.monitor(this.elementRef)}ngOnDestroy(){this._destroyed.next(),this._destroyed.complete(),super.ngOnDestroy(),this._focusMonitor.stopMonitoring(this.elementRef)}_handleFocus(){this._tabNavBar.focusIndex=this._tabNavBar._items.toArray().indexOf(this)}_handleKeydown(t){(t.keyCode===32||t.keyCode===13)&&(this.disabled?t.preventDefault():this._tabNavBar.tabPanel&&(t.keyCode===32&&t.preventDefault(),this.elementRef.nativeElement.click()))}_getAriaControls(){return this._tabNavBar.tabPanel?this._tabNavBar.tabPanel?.id:this.elementRef.nativeElement.getAttribute(`aria-controls`)}_getAriaSelected(){return this._tabNavBar.tabPanel?this.active?`true`:`false`:this.elementRef.nativeElement.getAttribute(`aria-selected`)}_getAriaCurrent(){return this.active&&!this._tabNavBar.tabPanel?`page`:null}_getRole(){return this._tabNavBar.tabPanel?`tab`:this.elementRef.nativeElement.getAttribute(`role`)}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){return Mw({type:n,selectors:[[``,`mat-tab-link`,``],[``,`matTabLink`,``]],hostAttrs:[1,`mdc-tab`,`mat-mdc-tab-link`,`mat-focus-indicator`],hostVars:11,hostBindings:function(a,o){a&1&&Kg(`focus`,function(){return o._handleFocus()})(`keydown`,function(p){return o._handleKeydown(p)}),a&2&&(Mg(`aria-controls`,o._getAriaControls())(`aria-current`,o._getAriaCurrent())(`aria-disabled`,o.disabled)(`aria-selected`,o._getAriaSelected())(`id`,o.id)(`tabIndex`,o._tabIndex())(`role`,o._getRole()),lm(`mat-mdc-tab-disabled`,o.disabled)(`mdc-tab--active`,o.active))},inputs:{active:[2,`active`,`active`,kj],disabled:[2,`disabled`,`disabled`,kj],disableRipple:[2,`disableRipple`,`disableRipple`,kj],tabIndex:[2,`tabIndex`,`tabIndex`,e=>e==null?0:Lj(e)],id:`id`},exportAs:[`matTabLink`],features:[fg],ngContentSelectors:[`*`],decls:5,vars:2,consts:[[1,`mdc-tab__ripple`],[`mat-ripple`,``,1,`mat-mdc-tab-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[1,`mdc-tab__content`],[1,`mdc-tab__text-label`]],template:function(a,o){a&1&&(EC(),Sg(0,`span`,0)(1,`div`,1),Xi(2,`span`,2)(3,`span`,3),IC(4),zl()()),a&2&&(FI(),Ng(`matRippleTrigger`,o.elementRef.nativeElement)(`matRippleDisabled`,o.rippleDisabled))},dependencies:[Se],styles:[`.mat-mdc-tab-link {
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-decoration: none;
  background: none;
  height: var(--%NS%mat-tab-container-height, 48px);
  font-family: var(--%NS%mat-tab-label-text-font, var(--%NS%mat-sys-title-small-font));
  font-size: var(--%NS%mat-tab-label-text-size, var(--%NS%mat-sys-title-small-size));
  letter-spacing: var(--%NS%mat-tab-label-text-tracking, var(--%NS%mat-sys-title-small-tracking));
  line-height: var(--%NS%mat-tab-label-text-line-height, var(--%NS%mat-sys-title-small-line-height));
  font-weight: var(--%NS%mat-tab-label-text-weight, var(--%NS%mat-sys-title-small-weight));
}
.mat-mdc-tab-link.mdc-tab {
  flex-grow: 0;
}
.mat-mdc-tab-link .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-indicator-color, var(--%NS%mat-sys-primary));
  border-top-width: var(--%NS%mat-tab-active-indicator-height, 2px);
  border-radius: var(--%NS%mat-tab-active-indicator-shape, 0);
}
.mat-mdc-tab-link:hover .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-link:focus .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-link.mdc-tab--active .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-link.mdc-tab--active .mdc-tab__ripple::before,
.mat-mdc-tab-link.mdc-tab--active .mat-ripple-element {
  background-color: var(--%NS%mat-tab-active-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-link.mdc-tab--%NS%active:hover .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-link.mdc-tab--%NS%active:hover .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-hover-indicator-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-tab-link.mdc-tab--%NS%active:focus .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-link.mdc-tab--%NS%active:focus .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-focus-indicator-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-tab-link.mat-mdc-tab-disabled {
  opacity: 0.4;
  pointer-events: none;
}
.mat-mdc-tab-link.mat-mdc-tab-disabled .mdc-tab__content {
  pointer-events: none;
}
.mat-mdc-tab-link.mat-mdc-tab-disabled .mdc-tab__ripple::before,
.mat-mdc-tab-link.mat-mdc-tab-disabled .mat-ripple-element {
  background-color: var(--%NS%mat-tab-disabled-ripple-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-tab-link .mdc-tab__ripple::before {
  content: "";
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-link .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-label-text-color, var(--%NS%mat-sys-on-surface));
  display: inline-flex;
  align-items: center;
}
.mat-mdc-tab-link .mdc-tab__content {
  position: relative;
  pointer-events: auto;
}
.mat-mdc-tab-link:hover .mdc-tab__ripple::before {
  opacity: 0.04;
}
.mat-mdc-tab-link.cdk-program-focused .mdc-tab__ripple::before, .mat-mdc-tab-link.cdk-keyboard-focused .mdc-tab__ripple::before {
  opacity: 0.12;
}
.mat-mdc-tab-link .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-header.mat-mdc-tab-nav-bar-stretch-tabs .mat-mdc-tab-link {
  flex-grow: 1;
}
.mat-mdc-tab-link::before {
  margin: 5px;
}

@media (max-width: 599px) {
  .mat-mdc-tab-link {
    min-width: 72px;
  }
}
`],encapsulation:2})})()}return n})();var ee=(()=>{class n{id=T(he$1).getId(`mat-tab-nav-panel-`);_activeTabId;static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){return Mw({type:n,selectors:[[`mat-tab-nav-panel`]],hostAttrs:[`role`,`tabpanel`,1,`mat-mdc-tab-nav-panel`],hostVars:2,hostBindings:function(a,o){a&2&&Mg(`aria-labelledby`,o._activeTabId)(`id`,o.id)},inputs:{id:`id`},exportAs:[`matTabNavPanel`],ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,o){a&1&&(EC(),IC(0))},encapsulation:2})})()}return n})();var ae=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵmod=Sw({type:n});static ɵinj=ud({imports:[ht]})}return n})();var be=(n,i)=>i.title;function pe(n,i){if(n&1&&(Xi(0,`mat-chip-option`,2),YC(1),zl()),n&2){let t=i.$implicit,e=yC();Ng(`value`,t.title)(`selected`,t.title===e.current)(`disabled`,t.title!==e.current&&!t.address),FI(),vm(e.t(t.title))}}function he(n,i){if(n&1&&(Xi(0,`a`,4),YC(1),zl()),n&2){let t=yC().$implicit,e=yC();Ng(`active`,t===e.active)(`routerLink`,i),FI(),vm(e.t(t))}}function ue(n,i){if(n&1&&(Xi(0,`a`,5),YC(1),zl()),n&2){let t=yC().$implicit,e=yC();FI(),vm(e.t(t))}}function _e(n,i){if(n&1&&Db(0,he,2,3,`a`,4)(1,ue,2,1,`a`,5),n&2){let t,e=i.$implicit,a=yC();bb((t=a.ported[e])?0:1,t)}}var z={company:{title:`SETTINGS_GENERAL.SETTINGS_TITLE`,tabs:[`SETTINGS_MENU.GENERAL`,`SETTINGS_MENU.SCHEDULE_STATUSES`,`SETTINGS_MENU.PUBLIC_HOLIDAY_CALENDAR`,`SETTINGS_MENU.CHECK_IN`,`SETTINGS_MENU.BOOKING_POLICIES`],ported:{"SETTINGS_MENU.GENERAL":`/administration/settings/main`,"SETTINGS_MENU.SCHEDULE_STATUSES":`/administration/settings/extra-statuses`,"SETTINGS_MENU.PUBLIC_HOLIDAY_CALENDAR":`/administration/settings/holiday-calendar`,"SETTINGS_MENU.CHECK_IN":`/administration/settings/checkin`,"SETTINGS_MENU.BOOKING_POLICIES":`/administration/settings/booking-policies`},address:`/administration/settings/main`,roles:[`ROLE_ADMIN`,`ROLE_OFFICES_ADMIN`]},integrations:{title:`INTEGRATIONS.INTEGRATIONS_TITLE`,tabs:[`INTEGRATIONS.SYNCHRONIZATIONS_TITLE`,`INTEGRATION_TABS.ACCESS_POLICY`,`INTEGRATIONS.INCOMING_SUBSCRIPTION.NAME`,`INTEGRATIONS.WEBHOOK.SUBTITLE`,`INTEGRATION_TABS.DISPLAYS`,`INTEGRATIONS.EXTERNAL_API_TITLE`],ported:{"INTEGRATION_TABS.DISPLAYS":`/administration/settings/displays`},address:`/administration/settings/displays`,roles:[`ROLE_ADMIN`,`ROLE_INTEGRATIONS_ADMIN`]},people:{title:`ADMIN_USERS.ACCESS_TITLE`,tabs:[`ADMIN_USERS.ALL_USERS`,`ADMIN_GROUP.GROUPS`,`ADMIN_GROUP.ORGANISATIONAL_STRUCTURE`],ported:{"ADMIN_USERS.ALL_USERS":`/administration/access/users`,"ADMIN_GROUP.GROUPS":`/administration/access/groups`,"ADMIN_GROUP.ORGANISATIONAL_STRUCTURE":`/administration/access/org-structure`},address:`/administration/access/users`,roles:[`ROLE_ADMIN`,`ROLE_USERS_ADMIN`]}};var ne=class n{destroyed=T(he$2);host=T(so);section=z[T(B).snapshot.data.administrationSection??`integrations`];tabBar=Mj.required(M);format=T(f);t=i=>this.format.format(i);router=T(Se$1);session=T(we$1);access=T(bt$1);renewed=T(l);sections=gt$1(()=>{let i=this.session.state(),t=i.status===`authenticated`?i.user:null,[e,...a]=[z.company,z.people,z.integrations].map(({title:o,address:m,roles:p})=>({title:o,address:this.access.hasExactRole(p,t)?m:null}));return[e,{title:`ADMIN_SPACE.OFFICES_TITLE`,address:null},...a]});current=this.section.title;schedule=nu({source:()=>this.renewed.latest()?.value.scheduleEnabled,computation:(i,t)=>i??t?.value??!1});tabs=gt$1(()=>this.section.tabs.filter(i=>i!==`SETTINGS_MENU.SCHEDULE_STATUSES`||this.schedule()));ported=this.section.ported;active=Object.keys(this.ported).find(i=>`${this.router.url.split(/[?#]/)[0]}/`.startsWith(`${this.ported[i]}/`))??Object.keys(this.ported).at(-1);choose({source:i,value:t}){i.value=this.current;let e=t===this.current?null:this.sections().find(a=>a.title===t)?.address;e&&this.router.navigateByUrl(e)}ngAfterViewInit(){if(typeof ResizeObserver!=`function`)return;let i=this.host.nativeElement,t=new ResizeObserver(()=>{if(!i.offsetWidth)return;t.disconnect();let e=i.querySelector(`.mat-mdc-chip-selected`),a=e.closest(`.sections`);a.scrollLeft=e.getBoundingClientRect().right-a.getBoundingClientRect().right+16,this.tabBar().scrollDistance=i.querySelector(`[mat-tab-link][aria-selected=true]`).offsetLeft});t.observe(i),this.destroyed.onDestroy(()=>t.disconnect())}static ɵfac=function(t){return new(t||n)};static ɵcmp=Mw({type:n,selectors:[[`un-integrations-shell`]],viewQuery:function(t,e){t&1&&rm(e.tabBar,M,5),t&2&&CC()},decls:9,vars:7,consts:[[`panel`,``],[1,`sections`,3,`change`,`value`],[3,`value`,`selected`,`disabled`],[`mat-tab-nav-bar`,``,1,`tabs`,3,`mat-stretch-tabs`,`tabPanel`],[`mat-tab-link`,``,3,`active`,`routerLink`],[`mat-tab-link`,``,`disabled`,``]],template:function(t,e){if(t&1&&(Xi(0,`mat-chip-listbox`,1),Kg(`change`,function(o){return e.choose(o)}),_b(1,pe,2,4,`mat-chip-option`,2,be),zl(),Xi(3,`nav`,3),_b(4,_e,2,1,null,null,Tb),zl(),Xi(6,`mat-tab-nav-panel`,null,0),Sg(8,`router-outlet`),zl()),t&2){let a=TC(7);Ng(`value`,e.current),Mg(`aria-label`,e.t(`APP.HEADER_TITLE_ADMINISTRATION`)),FI(),Mb(e.sections()),FI(2),lm(`company`,e.current===`SETTINGS_GENERAL.SETTINGS_TITLE`),Ng(`mat-stretch-tabs`,!1)(`tabPanel`,a),Mg(`aria-label`,e.t(e.current)),FI(),Mb(e.tabs())}},dependencies:[gt,Ri,Ei,ae,M,ee,at,Bn,cr],styles:[`[_nghost-%COMP%]{display:block;margin:0 64px}.sections[_ngcontent-%COMP%]{--%NS%mat-chip-container-height: 48px;display:block;padding:16px;overflow-x:auto;border-radius:var(--%NS%mat-sys-corner-medium);background:var(--%NS%mat-sys-surface-container-low)}.sections[_ngcontent-%COMP%]     .mdc-evolution-chip-set__chips{flex-wrap:nowrap;gap:16px;width:max-content;margin:0}.sections[_ngcontent-%COMP%]     .mdc-evolution-chip.mat-mdc-standard-chip{flex:none;margin:0}.sections[_ngcontent-%COMP%]     .mdc-evolution-chip .mdc-evolution-chip__action--primary.mdc-evolution-chip__action--primary{padding:0 25px}.sections[_ngcontent-%COMP%]     .mdc-evolution-chip .mdc-evolution-chip__graphic.mdc-evolution-chip__graphic{padding:0}.sections[_ngcontent-%COMP%]     .mdc-evolution-chip--selected .mdc-evolution-chip__graphic.mdc-evolution-chip__graphic{width:18px;margin-right:6px}.tabs[_ngcontent-%COMP%]{margin:0 -16px;padding-bottom:32px;background:var(--%NS%mat-sys-surface-container-lowest)}.tabs[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] + a[_ngcontent-%COMP%]{margin-left:40px}.company[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:not([aria-disabled=true]){--%NS%mat-tab-inactive-label-text-color: var(--%NS%mat-sys-on-surface)}[data-theme="dark"][_nghost-%COMP%]   .company[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:not([aria-disabled=true]), [data-theme="dark"]   [_nghost-%COMP%]   .company[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:not([aria-disabled=true]){--%NS%mat-tab-inactive-label-text-color: var(--%NS%mat-sys-on-surface-variant)}@media(max-width:992px){[_nghost-%COMP%]{margin:16px 20px 100px}.tabs[_ngcontent-%COMP%]{margin:0}}`]})};export{ne as IntegrationsShellComponent};