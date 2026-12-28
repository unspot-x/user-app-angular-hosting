import{a as gt,n as Ei,r as Ri}from"./chunk-zsOL9uoK.js";import{o as Oe}from"./chunk-Ci6dzORm.js";import"./chunk-DsAAsaUN.js";import"./chunk-D6fXsp1r.js";import{i as Ne,n as L,t as Ee}from"./chunk-_9db0xJP.js";import{n as m}from"./chunk-DZgxKRX5.js";import{n as g}from"./chunk-BLeS_m0f.js";import{i as le,n as Se}from"./chunk-B4oMSGPQ.js";import"./chunk-BWAGay6q.js";import"./chunk-DyW0-Frs.js";import{a as Se$1,c as cr,n as Bn,t as B}from"./chunk-BtGlyBdR.js";import{t as f}from"./main-ZPZRCDQH.js";import"./chunk-D7qgIhex.js";import{a as it}from"./chunk-BTCvn8s8.js";import{E as we,S as sn,_ as bt,b as ht,f as Ue,r as H,y as he$1}from"./chunk-BN5ojl19.js";import{t as D}from"./chunk-DNmpHrB1.js";import"./chunk-C4Bw6ZGf.js";import"./chunk-BpnkBXPj.js";import{$n as mh,An as hg,At as T,Cn as g0,En as gh,Et as Sh,Ir as wt,J as Le,N as HD,Nn as ih,Nr as vh,O as GD,Pn as iu,Pr as wh,Pt as Uh,Q as Lv,Qn as mg,Qr as zo,R as J,Rr as xD,Rt as Vg,Tn as gg,Tr as tE,U as Kc,Yr as zD,Z as Lr,Zn as m0,Zr as zn,_ as Dh,_t as Qg,a as AD,bn as fh,bt as RI,d as Bl,en as Zg,et as M$1,fr as qD,gr as qp,gt as Qe,hn as cn,ht as QD,i as A,it as ND,jt as UD,mn as ce$1,or as oh,pn as c0,pr as qa,q as LI,r as $w,rn as _D,sr as p0,t as $D,tn as Zn,tr as mw,un as bi,wn as ge,xr as sh,yt as RD,zr as xI}from"./chunk-NQKlWVbY.js";var X=`mdc-tab-indicator--active`;var Kt=`mdc-tab-indicator--no-transition`;var tt=class{_items;_currentItem;constructor(r){this._items=r}hide(){this._items.forEach(r=>r.deactivateInkBar()),this._currentItem=void 0}alignToElement(r){let t=this._items.find(a=>a.elementRef.nativeElement===r),e=this._currentItem;if(t!==e&&(e?.deactivateInkBar(),t)){let a=e?.elementRef.nativeElement.getBoundingClientRect?.();t.activateInkBar(a),this._currentItem=t}}};var ne=(()=>{class n{_elementRef=T(Lr);_inkBarElement=null;_inkBarContentElement=null;_fitToContent=!1;get fitInkBarToContent(){return this._fitToContent}set fitInkBarToContent(t){this._fitToContent!==t&&(this._fitToContent=t,this._inkBarElement&&this._appendInkBarElement())}activateInkBar(t){let e=this._elementRef.nativeElement;if(!t||!e.getBoundingClientRect||!this._inkBarContentElement){e.classList.add(X);return}let a=e.getBoundingClientRect(),i=t.width/a.width,m=t.left-a.left;e.classList.add(Kt),this._inkBarContentElement.style.setProperty(`transform`,`translateX(${m}px) scaleX(${i})`),e.getBoundingClientRect(),e.classList.remove(Kt),e.classList.add(X),this._inkBarContentElement.style.setProperty(`transform`,``)}deactivateInkBar(){this._elementRef.nativeElement.classList.remove(X)}ngOnInit(){this._createInkBarElement()}ngOnDestroy(){this._inkBarElement?.remove(),this._inkBarElement=this._inkBarContentElement=null}_createInkBarElement(){let t=this._elementRef.nativeElement.ownerDocument||document,e=this._inkBarElement=t.createElement(`span`),a=this._inkBarContentElement=t.createElement(`span`);e.className=`mdc-tab-indicator`,a.className=`mdc-tab-indicator__content mdc-tab-indicator__content--underline`,e.appendChild(this._inkBarContentElement),this._appendInkBarElement()}_appendInkBarElement(){this._inkBarElement;(this._fitToContent?this._elementRef.nativeElement.querySelector(`.mdc-tab__content`):this._elementRef.nativeElement).appendChild(this._inkBarElement)}static ɵfac=function(e){return new(e||n)};static ɵdir=LI({type:n,inputs:{fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,g0]}})}return n})();var Yt={passive:!0};var ie=650;var oe=100;function re(n){let r=n+``;return/^[0-9]+(?:\.[0-9]+)?$/.test(r)?`${n}ms`:/^[0-9]+(?:\.[0-9]+)?(?:ms|s)$/.test(r)?r:``}var se=(()=>{class n{_elementRef=T(Lr);_changeDetectorRef=T(p0);_viewportRuler=T(it);_dir=T(we,{optional:!0});_ngZone=T(Le);_platform=T(D);_sharedResizeObserver=T(Oe);_injector=T(ce$1);_renderer=T(qa);_animationsDisabled=m();_eventCleanups;_scrollDistance=0;_selectedIndexChanged=!1;_destroyed=new J;_showPaginationControls=!1;_disableScrollAfter=!0;_disableScrollBefore=!0;_tabLabelCount;_scrollDistanceChanged=!1;_keyManager;_currentTextContent;_stopScrolling=new J;disablePagination=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){let e=isNaN(t)?0:t;this._selectedIndex!=e&&(this._selectedIndexChanged=!0,this._selectedIndex=e,this._keyManager&&this._keyManager.updateActiveItem(e))}_selectedIndex=0;selectFocusedIndex=new Qe;indexFocused=new Qe;constructor(){this._eventCleanups=this._ngZone.runOutsideAngular(()=>[this._renderer.listen(this._elementRef.nativeElement,`mouseleave`,()=>this._stopInterval())])}ngAfterViewInit(){this._eventCleanups.push(this._renderer.listen(this._previousPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`before`),Yt),this._renderer.listen(this._nextPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`after`),Yt))}ngAfterContentInit(){let t=this._dir?this._dir.change:mg(`ltr`),e=this._sharedResizeObserver.observe(this._elementRef.nativeElement).pipe(Vg(32),Bl(this._destroyed)),a=this._viewportRuler.change(150).pipe(Bl(this._destroyed)),i=()=>{this.updatePagination(),this._alignInkBarToSelectedTab()};this._keyManager=new g(this._items).withHorizontalOrientation(this._getLayoutDirection()).withHomeAndEnd().withWrap().skipPredicate(()=>!1),this._keyManager.updateActiveItem(Math.max(this._selectedIndex,0)),Lv(i,{injector:this._injector}),hg(t,a,e,this._items.changes,this._itemsResized()).pipe(Bl(this._destroyed)).subscribe(()=>{this._ngZone.run(()=>{Promise.resolve().then(()=>{this._scrollDistance=Math.max(0,Math.min(this._getMaxScrollDistance(),this._scrollDistance)),i()})}),this._keyManager?.withHorizontalOrientation(this._getLayoutDirection())}),this._keyManager.change.subscribe(m=>{this.indexFocused.emit(m),this._setTabFocus(m)})}_itemsResized(){return typeof ResizeObserver!=`function`?wt:this._items.changes.pipe(gg(this._items),Zg(t=>new M$1(e=>this._ngZone.runOutsideAngular(()=>{let a=new ResizeObserver(i=>e.next(i));return t.forEach(i=>a.observe(i.elementRef.nativeElement)),()=>{a.disconnect()}}))),Qg(1),cn(t=>t.some(e=>e.contentRect.width>0&&e.contentRect.height>0)))}ngAfterContentChecked(){this._tabLabelCount!=this._items.length&&(this.updatePagination(),this._tabLabelCount=this._items.length,this._changeDetectorRef.markForCheck()),this._selectedIndexChanged&&(this._scrollToLabel(this._selectedIndex),this._checkScrollingControls(),this._alignInkBarToSelectedTab(),this._selectedIndexChanged=!1,this._changeDetectorRef.markForCheck()),this._scrollDistanceChanged&&(this._updateTabScrollPosition(),this._scrollDistanceChanged=!1,this._changeDetectorRef.markForCheck())}ngOnDestroy(){this._eventCleanups.forEach(t=>t()),this._keyManager?.destroy(),this._destroyed.next(),this._destroyed.complete(),this._stopScrolling.complete()}_handleKeydown(t){if(!bt(t))switch(t.keyCode){case 13:case 32:if(this.focusIndex!==this.selectedIndex){let e=this._items.get(this.focusIndex);e&&!e.disabled&&(this.selectFocusedIndex.emit(this.focusIndex),this._itemSelected(t))}break;default:this._keyManager?.onKeydown(t)}}_onContentChanges(){let t=this._elementRef.nativeElement.textContent;t!==this._currentTextContent&&(this._currentTextContent=t||``,this._ngZone.run(()=>{this.updatePagination(),this._alignInkBarToSelectedTab(),this._changeDetectorRef.markForCheck()}))}updatePagination(){this._checkPaginationEnabled(),this._checkScrollingControls(),this._updateTabScrollPosition()}get focusIndex(){return this._keyManager?this._keyManager.activeItemIndex:0}set focusIndex(t){!this._isValidIndex(t)||this.focusIndex===t||!this._keyManager||this._keyManager.setActiveItem(t)}_isValidIndex(t){return this._items?!!this._items.toArray()[t]:!0}_setTabFocus(t){if(this._showPaginationControls&&this._scrollToLabel(t),this._items&&this._items.length){this._items.toArray()[t].focus();let e=this._tabListContainer.nativeElement;this._getLayoutDirection()==`ltr`?e.scrollLeft=0:e.scrollLeft=e.scrollWidth-e.offsetWidth}}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_updateTabScrollPosition(){if(this.disablePagination)return;let t=this.scrollDistance,e=this._getLayoutDirection()===`ltr`?-t:t;this._tabList.nativeElement.style.transform=`translateX(${Math.round(e)}px)`,(this._platform.TRIDENT||this._platform.EDGE)&&(this._tabListContainer.nativeElement.scrollLeft=0)}get scrollDistance(){return this._scrollDistance}set scrollDistance(t){this._scrollTo(t)}_scrollHeader(t){let e=this._tabListContainer.nativeElement.offsetWidth,a=(t==`before`?-1:1)*e/3;return this._scrollTo(this._scrollDistance+a)}_handlePaginatorClick(t){this._stopInterval(),this._scrollHeader(t)}_scrollToLabel(t){if(this.disablePagination)return;let e=this._items?this._items.toArray()[t]:null;if(!e)return;let a=this._tabListContainer.nativeElement.offsetWidth,{offsetLeft:i,offsetWidth:m}=e.elementRef.nativeElement,h,u;this._getLayoutDirection()==`ltr`?(h=i,u=h+m):(u=this._tabListInner.nativeElement.offsetWidth-i,h=u-m);let l=this.scrollDistance,o=this.scrollDistance+a;h<l?this.scrollDistance-=l-h:u>o&&(this.scrollDistance+=Math.min(u-o,h-l))}_checkPaginationEnabled(){if(this.disablePagination)this._showPaginationControls=!1;else{let a=this._tabListInner.nativeElement.scrollWidth-this._elementRef.nativeElement.offsetWidth>=5;a||(this.scrollDistance=0),a!==this._showPaginationControls&&(this._showPaginationControls=a,this._changeDetectorRef.markForCheck())}}_checkScrollingControls(){this.disablePagination?this._disableScrollAfter=this._disableScrollBefore=!0:(this._disableScrollBefore=this.scrollDistance==0,this._disableScrollAfter=this.scrollDistance==this._getMaxScrollDistance(),this._changeDetectorRef.markForCheck())}_getMaxScrollDistance(){return this._tabListInner.nativeElement.scrollWidth-this._tabListContainer.nativeElement.offsetWidth||0}_alignInkBarToSelectedTab(){let t=this._items&&this._items.length?this._items.toArray()[this.selectedIndex]:null,e=t?t.elementRef.nativeElement:null;e?this._inkBar.alignToElement(e):this._inkBar.hide()}_stopInterval(){this._stopScrolling.next()}_handlePaginatorPress(t,e){e&&e.button!=null&&e.button!==0||(this._stopInterval(),Zn(ie,oe).pipe(Bl(hg(this._stopScrolling,this._destroyed))).subscribe(()=>{let{maxScrollDistance:a,distance:i}=this._scrollHeader(t);(i===0||i>=a)&&this._stopInterval()}))}_scrollTo(t){if(this.disablePagination)return{maxScrollDistance:0,distance:0};let e=this._getMaxScrollDistance();return this._scrollDistance=Math.max(0,Math.min(e,t)),this._scrollDistanceChanged=!0,this._checkScrollingControls(),{maxScrollDistance:e,distance:this._scrollDistance}}static ɵfac=function(e){return new(e||n)};static ɵdir=LI({type:n,inputs:{disablePagination:[2,`disablePagination`,`disablePagination`,g0],selectedIndex:[2,`selectedIndex`,`selectedIndex`,m0]},outputs:{selectFocusedIndex:`selectFocusedIndex`,indexFocused:`indexFocused`}})}return n})();var de=new A(`MAT_TABS_CONFIG`);var M=(()=>{class n extends se{_focusedItem=zo(null);get fitInkBarToContent(){return this._fitInkBarToContent.value}set fitInkBarToContent(t){this._fitInkBarToContent.next(t),this._changeDetectorRef.markForCheck()}_fitInkBarToContent=new zn(!1);stretchTabs=!0;animationDuration=``;_items;get backgroundColor(){return this._backgroundColor}set backgroundColor(t){let e=this._elementRef.nativeElement.classList;e.remove(`mat-tabs-with-background`,`mat-background-${this.backgroundColor}`),t&&e.add(`mat-tabs-with-background`,`mat-background-${t}`),this._backgroundColor=t}_backgroundColor;get disableRipple(){return this._disableRipple()}set disableRipple(t){this._disableRipple.set(t)}_disableRipple=zo(!1);color=`primary`;tabPanel;_tabListContainer;_tabList;_tabListInner;_nextPaginator;_previousPaginator;_inkBar;constructor(){let t=T(de,{optional:!0});super(),this.disablePagination=t&&t.disablePagination!=null?t.disablePagination:!1,this.fitInkBarToContent=t&&t.fitInkBarToContent!=null?t.fitInkBarToContent:!1,this.stretchTabs=t&&t.stretchTabs!=null?t.stretchTabs:!0}_itemSelected(){}ngAfterContentInit(){this._inkBar=new tt(this._items),this._items.changes.pipe(gg(null),Bl(this._destroyed)).subscribe(()=>this.updateActiveLink()),super.ngAfterContentInit(),this._keyManager.change.pipe(gg(null),Bl(this._destroyed)).subscribe(()=>this._focusedItem.set(this._keyManager?.activeItem||null))}ngAfterViewInit(){this.tabPanel,super.ngAfterViewInit()}updateActiveLink(){if(!this._items)return;let t=this._items.toArray();for(let e=0;e<t.length;e++)if(t[e].active){this.selectedIndex=e,this.tabPanel&&(this.tabPanel._activeTabId=t[e].id),this._focusedItem.set(t[e]),this._changeDetectorRef.markForCheck();return}this.selectedIndex=-1}_getRole(){return this.tabPanel?`tablist`:this._elementRef.nativeElement.getAttribute(`role`)}_hasFocus(t){return this._keyManager?.activeItem===t}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`tabListContainer`],e=[`tabList`],a=[`tabListInner`],i=[`nextPaginator`],m=[`previousPaginator`];return xI({type:n,selectors:[[``,`mat-tab-nav-bar`,``]],contentQueries:function(l,o,d){if(l&1&&gh(d,et,5),l&2){let f;qD(f=GD())&&(o._items=f)}},viewQuery:function(l,o){if(l&1&&mh(t,7)(e,7)(a,7)(i,5)(m,5),l&2){let d;qD(d=GD())&&(o._tabListContainer=d.first),qD(d=GD())&&(o._tabList=d.first),qD(d=GD())&&(o._tabListInner=d.first),qD(d=GD())&&(o._nextPaginator=d.first),qD(d=GD())&&(o._previousPaginator=d.first)}},hostAttrs:[1,`mat-mdc-tab-nav-bar`,`mat-mdc-tab-header`],hostVars:17,hostBindings:function(l,o){l&2&&(oh(`role`,o._getRole()),Dh(`--%NS%mat-tab-header-animation-duration`,o.animationDuration),wh(`mat-mdc-tab-header-pagination-controls-enabled`,o._showPaginationControls)(`mat-mdc-tab-header-rtl`,o._getLayoutDirection()==`rtl`)(`mat-mdc-tab-nav-bar-stretch-tabs`,o.stretchTabs)(`mat-primary`,o.color!==`warn`&&o.color!==`accent`)(`mat-accent`,o.color===`accent`)(`mat-warn`,o.color===`warn`)(`_mat-animation-noopable`,o._animationsDisabled))},inputs:{fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,g0],stretchTabs:[2,`mat-stretch-tabs`,`stretchTabs`,g0],animationDuration:[2,`animationDuration`,`animationDuration`,re],backgroundColor:`backgroundColor`,disableRipple:[2,`disableRipple`,`disableRipple`,g0],color:`color`,tabPanel:`tabPanel`},exportAs:[`matTabNavBar`,`matTabNav`],features:[qp],ngContentSelectors:[`*`],decls:13,vars:6,consts:[[`previousPaginator`,``],[`tabListContainer`,``],[`tabList`,``],[`tabListInner`,``],[`nextPaginator`,``],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-before`,3,`click`,`mousedown`,`touchend`,`matRippleDisabled`],[1,`mat-mdc-tab-header-pagination-chevron`],[1,`mat-mdc-tab-link-container`,3,`keydown`],[1,`mat-mdc-tab-list`,3,`cdkObserveContent`],[1,`mat-mdc-tab-links`],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-after`,3,`mousedown`,`click`,`touchend`,`matRippleDisabled`]],template:function(l,o){l&1&&($D(),bi(0,`div`,5,0),fh(`click`,function(){return o._handlePaginatorClick(`before`)})(`mousedown`,function(f){return o._handlePaginatorPress(`before`,f)})(`touchend`,function(){return o._stopInterval()}),sh(2,`div`,6),Kc(),bi(3,`div`,7,1),fh(`keydown`,function(f){return o._handleKeydown(f)}),bi(5,`div`,8,2),fh(`cdkObserveContent`,function(){return o._onContentChanges()}),bi(7,`div`,9,3),UD(9),Kc()()(),bi(10,`div`,10,4),fh(`mousedown`,function(f){return o._handlePaginatorPress(`after`,f)})(`click`,function(){return o._handlePaginatorClick(`after`)})(`touchend`,function(){return o._stopInterval()}),sh(12,`div`,6),Kc()),l&2&&(wh(`mat-mdc-tab-header-pagination-disabled`,o._disableScrollBefore),ih(`matRippleDisabled`,o._disableScrollBefore||o.disableRipple),tE(10),wh(`mat-mdc-tab-header-pagination-disabled`,o._disableScrollAfter),ih(`matRippleDisabled`,o._disableScrollAfter||o.disableRipple))},dependencies:[Ee,sn],styles:[`.mdc-tab {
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
`],encapsulation:2,changeDetection:1})})()}return n})();var et=(()=>{class n extends ne{_tabNavBar=T(M);elementRef=T(Lr);_focusMonitor=T(Ue);_destroyed=new J;_isActive=!1;_tabIndex=$w(()=>this._tabNavBar._focusedItem()===this?this.tabIndex:-1);get active(){return this._isActive}set active(t){t!==this._isActive&&(this._isActive=t,this._tabNavBar.updateActiveLink())}disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(t){this._disableRipple.set(t)}_disableRipple=zo(!1);tabIndex=0;rippleConfig;get rippleDisabled(){return this.disabled||this.disableRipple||this._tabNavBar.disableRipple||!!this.rippleConfig.disabled}id=T(he$1).getId(`mat-tab-link-`);constructor(){super(),T(H).load(Ne);let t=T(L,{optional:!0}),e=T(new Uh(`tabindex`),{optional:!0});this.rippleConfig=t||{},this.tabIndex=e==null?0:parseInt(e)||0,m()&&(this.rippleConfig.animation={enterDuration:0,exitDuration:0}),this._tabNavBar._fitInkBarToContent.pipe(Bl(this._destroyed)).subscribe(a=>{this.fitInkBarToContent=a})}focus(){this.elementRef.nativeElement.focus()}ngAfterViewInit(){this._focusMonitor.monitor(this.elementRef)}ngOnDestroy(){this._destroyed.next(),this._destroyed.complete(),super.ngOnDestroy(),this._focusMonitor.stopMonitoring(this.elementRef)}_handleFocus(){this._tabNavBar.focusIndex=this._tabNavBar._items.toArray().indexOf(this)}_handleKeydown(t){(t.keyCode===32||t.keyCode===13)&&(this.disabled?t.preventDefault():this._tabNavBar.tabPanel&&(t.keyCode===32&&t.preventDefault(),this.elementRef.nativeElement.click()))}_getAriaControls(){return this._tabNavBar.tabPanel?this._tabNavBar.tabPanel?.id:this.elementRef.nativeElement.getAttribute(`aria-controls`)}_getAriaSelected(){return this._tabNavBar.tabPanel?this.active?`true`:`false`:this.elementRef.nativeElement.getAttribute(`aria-selected`)}_getAriaCurrent(){return this.active&&!this._tabNavBar.tabPanel?`page`:null}_getRole(){return this._tabNavBar.tabPanel?`tab`:this.elementRef.nativeElement.getAttribute(`role`)}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){return xI({type:n,selectors:[[``,`mat-tab-link`,``],[``,`matTabLink`,``]],hostAttrs:[1,`mdc-tab`,`mat-mdc-tab-link`,`mat-focus-indicator`],hostVars:11,hostBindings:function(a,i){a&1&&fh(`focus`,function(){return i._handleFocus()})(`keydown`,function(h){return i._handleKeydown(h)}),a&2&&(oh(`aria-controls`,i._getAriaControls())(`aria-current`,i._getAriaCurrent())(`aria-disabled`,i.disabled)(`aria-selected`,i._getAriaSelected())(`id`,i.id)(`tabIndex`,i._tabIndex())(`role`,i._getRole()),wh(`mat-mdc-tab-disabled`,i.disabled)(`mdc-tab--active`,i.active))},inputs:{active:[2,`active`,`active`,g0],disabled:[2,`disabled`,`disabled`,g0],disableRipple:[2,`disableRipple`,`disableRipple`,g0],tabIndex:[2,`tabIndex`,`tabIndex`,e=>e==null?0:m0(e)],id:`id`},exportAs:[`matTabLink`],features:[qp],ngContentSelectors:[`*`],decls:5,vars:2,consts:[[1,`mdc-tab__ripple`],[`mat-ripple`,``,1,`mat-mdc-tab-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[1,`mdc-tab__content`],[1,`mdc-tab__text-label`]],template:function(a,i){a&1&&($D(),sh(0,`span`,0)(1,`div`,1),bi(2,`span`,2)(3,`span`,3),UD(4),Kc()()),a&2&&(tE(),ih(`matRippleTrigger`,i.elementRef.nativeElement)(`matRippleDisabled`,i.rippleDisabled))},dependencies:[Ee],styles:[`.mat-mdc-tab-link {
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
`],encapsulation:2})})()}return n})();var Jt=(()=>{class n{id=T(he$1).getId(`mat-tab-nav-panel-`);_activeTabId;static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){return xI({type:n,selectors:[[`mat-tab-nav-panel`]],hostAttrs:[`role`,`tabpanel`,1,`mat-mdc-tab-nav-panel`],hostVars:2,hostBindings:function(a,i){a&2&&oh(`aria-labelledby`,i._activeTabId)(`id`,i.id)},inputs:{id:`id`},exportAs:[`matTabNavPanel`],ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,i){a&1&&($D(),UD(0))},encapsulation:2})})()}return n})();var te=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵmod=RI({type:n});static ɵinj=iu({imports:[ht]})}return n})();var ce=(n,r)=>r.title;function me(n,r){if(n&1&&(bi(0,`mat-chip-option`,2),mw(1),Kc()),n&2){let t=r.$implicit,e=HD();ih(`value`,t.title)(`selected`,t.title===e.current)(`disabled`,t.title!==e.current&&!t.address),tE(),Sh(e.t(t.title))}}function be(n,r){if(n&1&&(bi(0,`a`,4),mw(1),Kc()),n&2){let t=HD().$implicit,e=HD();ih(`active`,t===e.active)(`routerLink`,r),tE(),Sh(e.t(t))}}function pe(n,r){if(n&1&&(bi(0,`a`,5),mw(1),Kc()),n&2){let t=HD().$implicit,e=HD();tE(),Sh(e.t(t))}}function he(n,r){if(n&1&&_D(0,be,2,3,`a`,4)(1,pe,2,1,`a`,5),n&2){let t,e=r.$implicit,a=HD();ND((t=a.ported[e])?0:1,t)}}var at={integrations:{title:`INTEGRATIONS.INTEGRATIONS_TITLE`,tabs:[`INTEGRATIONS.SYNCHRONIZATIONS_TITLE`,`INTEGRATION_TABS.ACCESS_POLICY`,`INTEGRATIONS.INCOMING_SUBSCRIPTION.NAME`,`INTEGRATIONS.WEBHOOK.SUBTITLE`,`INTEGRATION_TABS.DISPLAYS`,`INTEGRATIONS.EXTERNAL_API_TITLE`],ported:{"INTEGRATION_TABS.DISPLAYS":`/administration/settings/displays`},address:`/administration/settings/displays`,roles:[`ROLE_ADMIN`,`ROLE_INTEGRATIONS_ADMIN`]},people:{title:`ADMIN_USERS.ACCESS_TITLE`,tabs:[`ADMIN_USERS.ALL_USERS`,`ADMIN_GROUP.GROUPS`,`ADMIN_GROUP.ORGANISATIONAL_STRUCTURE`],ported:{"ADMIN_USERS.ALL_USERS":`/administration/access/users`,"ADMIN_GROUP.GROUPS":`/administration/access/groups`,"ADMIN_GROUP.ORGANISATIONAL_STRUCTURE":`/administration/access/org-structure`},address:`/administration/access/users`,roles:[`ROLE_ADMIN`,`ROLE_USERS_ADMIN`]}};var ee=class n{destroyed=T(ge);host=T(Lr);section=at[T(B).snapshot.data.administrationSection===`people`?`people`:`integrations`];tabBar=c0.required(M);format=T(f);t=r=>this.format.format(r);router=T(Se$1);session=T(Se);access=T(le);sections=$w(()=>{let r=this.session.state(),t=r.status===`authenticated`?r.user:null;return[...[`SETTINGS_GENERAL.SETTINGS_TITLE`,`ADMIN_SPACE.OFFICES_TITLE`].map(a=>({title:a,address:null})),...[at.people,at.integrations].map(({title:a,address:i,roles:m})=>({title:a,address:this.access.hasExactRole(m,t)?i:null}))]});current=this.section.title;tabs=this.section.tabs;ported=this.section.ported;active=Object.keys(this.ported).find(r=>`${this.router.url.split(/[?#]/)[0]}/`.startsWith(`${this.ported[r]}/`))??Object.keys(this.ported).at(-1);choose({source:r,value:t}){r.value=this.current;let e=t===this.current?null:this.sections().find(a=>a.title===t)?.address;e&&this.router.navigateByUrl(e)}ngAfterViewInit(){if(typeof ResizeObserver!=`function`)return;let r=this.host.nativeElement,t=new ResizeObserver(()=>{if(!r.offsetWidth)return;t.disconnect();let e=r.querySelector(`.mat-mdc-chip-selected`),a=e.closest(`.sections`);a.scrollLeft=e.getBoundingClientRect().right-a.getBoundingClientRect().right+16,this.tabBar().scrollDistance=r.querySelector(`[mat-tab-link][aria-selected=true]`).offsetLeft});t.observe(r),this.destroyed.onDestroy(()=>t.disconnect())}static ɵfac=function(t){return new(t||n)};static ɵcmp=xI({type:n,selectors:[[`un-integrations-shell`]],viewQuery:function(t,e){t&1&&vh(e.tabBar,M,5),t&2&&zD()},decls:9,vars:5,consts:[[`panel`,``],[1,`sections`,3,`change`,`value`],[3,`value`,`selected`,`disabled`],[`mat-tab-nav-bar`,``,1,`tabs`,3,`mat-stretch-tabs`,`tabPanel`],[`mat-tab-link`,``,3,`active`,`routerLink`],[`mat-tab-link`,``,`disabled`,``]],template:function(t,e){if(t&1&&(bi(0,`mat-chip-listbox`,1),fh(`change`,function(i){return e.choose(i)}),AD(1,me,2,4,`mat-chip-option`,2,ce),Kc(),bi(3,`nav`,3),AD(4,he,2,1,null,null,xD),Kc(),bi(6,`mat-tab-nav-panel`,null,0),sh(8,`router-outlet`),Kc()),t&2){let a=QD(7);ih(`value`,e.current),oh(`aria-label`,e.t(`APP.HEADER_TITLE_ADMINISTRATION`)),tE(),RD(e.sections()),tE(2),ih(`mat-stretch-tabs`,!1)(`tabPanel`,a),oh(`aria-label`,e.t(e.current)),tE(),RD(e.tabs)}},dependencies:[gt,Ri,Ei,te,M,Jt,et,Bn,cr],styles:[`[_nghost-%COMP%]{display:block;margin:0 64px}.sections[_ngcontent-%COMP%]{--%NS%mat-chip-container-height: 48px;display:block;padding:16px;overflow-x:auto;border-radius:var(--%NS%mat-sys-corner-medium);background:var(--%NS%mat-sys-surface-container-low)}.sections[_ngcontent-%COMP%]     .mdc-evolution-chip-set__chips{flex-wrap:nowrap;gap:16px;width:max-content;margin:0}.sections[_ngcontent-%COMP%]     .mdc-evolution-chip.mat-mdc-standard-chip{flex:none;margin:0}.sections[_ngcontent-%COMP%]     .mdc-evolution-chip .mdc-evolution-chip__action--primary.mdc-evolution-chip__action--primary{padding:0 25px}.sections[_ngcontent-%COMP%]     .mdc-evolution-chip .mdc-evolution-chip__graphic.mdc-evolution-chip__graphic{padding:0}.sections[_ngcontent-%COMP%]     .mdc-evolution-chip--selected .mdc-evolution-chip__graphic.mdc-evolution-chip__graphic{width:18px;margin-right:6px}.tabs[_ngcontent-%COMP%]{margin:0 -16px;padding-bottom:32px;background:var(--%NS%mat-sys-surface-container-lowest)}.tabs[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] + a[_ngcontent-%COMP%]{margin-left:40px}@media(max-width:992px){[_nghost-%COMP%]{margin:16px 20px 100px}.tabs[_ngcontent-%COMP%]{margin:0}}`]})};export{ee as IntegrationsShellComponent};