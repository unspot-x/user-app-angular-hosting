import{a as _,c as p,r as O,t as K}from"./chunk-CE3ay-ZP.js";import{t as It}from"./chunk-DmM4WfEW.js";import{s as j$1}from"./chunk-KhGsPO89.js";import{n as We$1,r as Xe,t as E}from"./chunk-DQPB6UhI.js";import{a as Ht,n as Bt$1,t as At}from"./chunk-BCu3_ztV.js";import{t as f}from"./chunk-_SZsUji_.js";import{_ as pe}from"./chunk-Cxzosqma.js";import{t as s}from"./chunk-DJkTnNnQ.js";import{c as ba,f as ie,i as U,o as Xa,r as Qa,u as ee,v as qa}from"./chunk-COVKtIV2.js";import{n as et,t as O$1}from"./chunk-CSIJdvNp.js";import{n as I,o as h,r as L$1,t as $e$1,u as ye$1}from"./chunk-cJLA0gpo.js";import{i as y}from"./chunk-BmlN9Ytu.js";import{n as p$1,t as g}from"./main-XXL4M4QB.js";import{f as te,i as Qt,s as et$1}from"./chunk-Da545Xms.js";import{t as K$1,u as x}from"./chunk-BhA1zc7V.js";import{S as rn$1,a as P,b as on,c as Tt,g as he,i as Mn$1,l as Wt,r as Me,u as _e,v as le,w as tt}from"./chunk-BygTAEzD.js";import{t as D}from"./chunk-BeRdOQK6.js";import{s as k}from"./chunk-oe-0J3t8.js";import{$t as Zc,B as LD,Cr as vI,Dr as wg,Dt as Th,Fn as hD,Ft as Up,G as MD,Gn as kD,Hn as jg,Hr as yw,Jt as Yc,K as Mh,Kn as kF,Kr as zo,L as Kc,Ln as hh,Lr as xw,Lt as Uv,Mt as Ua,O as ID,On as eh,Ot as Tu,P as J,Pn as gw,Q as Nh,Rt as VF,S as Fu,Tr as vh,Wn as ju,Wr as zD,Zn as le$1,_ as FE,_n as bv,_t as Rr,a as AF,at as Or,d as Ch,dn as _u,er as lh,fr as qe$1,gn as bi,gr as th,h as ED,hr as sh,ht as RF,jn as fh,jr as xD,jt as UF,kn as el,kt as Tw,l as Bp,ln as _o,lr as ow,lt as Pg,mn as bI,n as A,nn as Zu,nr as lw,or as nh,pr as rh,pt as Q,qn as ke,r as AD,rn as _D,rr as mD,rt as Oe$1,st as PD,tt as OD,ut as Ph,vt as Rw,w as Gm,wn as dh,wt as T,xn as ch,xr as uy,yn as ce,zn as ih,zr as yh}from"./chunk-MBifJ-hc.js";import{t as r}from"./chunk-DxqKAYlM.js";var Xi=Object.freeze({UNAVAILABLE:`#e4e3e3`,ASSIGNED:`#3a4867`,BOOKED:`#0050ff`,AVAILABLE:`#55aa68`,BUSY_BOOKED:`#0050ff`});var Zi=Object.freeze({UNAVAILABLE:`#a3a6b0`,ASSIGNED:`#e9f0fd`,BOOKED:`#92a6ff`,AVAILABLE:`#55aa68`,BUSY_BOOKED:`#92a6ff`});var Ji=Object.freeze({series:Xi,labels:{UNAVAILABLE:`#282a32`,ASSIGNED:`#ffffff`,BOOKED:`#ffffff`,AVAILABLE:`#003a16`,BUSY_BOOKED:`#ffffff`},border:`#f6f8ff`,grid:`#e4e3e3`,ticks:`#282a32`,tooltip:`#282a32`,tooltipText:`#ffffff`,roomBar:`#0050ff`});var tn=Object.freeze({series:Zi,labels:{UNAVAILABLE:`#282a32`,ASSIGNED:`#1a2a4d`,BOOKED:`#001453`,AVAILABLE:`#003a16`,BUSY_BOOKED:`#001453`},border:`#33363f`,grid:`#4a4d58`,ticks:`#a3a6b0`,tooltip:`#f0f0f0`,tooltipText:`#282a32`,roomBar:`#92a6ff`});var Mi=Object.freeze({family:`Graphik LCG, Helvetica, Arial, sans-serif`,size:12,weight:`normal`,lineHeight:4/3});var en=a=>a===`dark`?tn:Ji;var Ai=a=>a===`PACS`?[`BUSY_BOOKED`,`AVAILABLE`]:[`UNAVAILABLE`,`ASSIGNED`,`BOOKED`,`AVAILABLE`];var Gn=a=>a===`PACS`?[`AVAILABLE`,`BUSY_BOOKED`]:[`AVAILABLE`,`BOOKED`,`ASSIGNED`,`UNAVAILABLE`];function nn(a){let n=Ai(a.basis);return Number.isFinite(a.total)&&a.total>0&&[`BOOKINGS`,`PACS`].includes(a.basis)&&a.weekdays.length>0&&a.weekdays.length<=7&&new Set(a.weekdays.map(t=>t.id)).size===a.weekdays.length&&a.weekdays.every(t=>Number.isInteger(t.id)&&t.id>=0&&t.id<=6&&typeof t.label==`string`&&typeof t.tooltipTitle==`string`)&&a.series.length===n.length&&n.every(t=>a.series.filter(e=>e.key===t).length===1)&&a.series.every(t=>typeof t.legendLabel==`string`&&typeof t.tooltipLabel==`string`&&t.values.length===a.weekdays.length&&t.values.every(e=>e===null||typeof e==`number`&&Number.isFinite(e)&&e>=0))}function an(a){return a.basis===`PACS`?[`BUSY_BOOKED`,`ASSIGNED`]:[`AVAILABLE`,`BOOKED`,`ASSIGNED`,`UNAVAILABLE`]}var Ni=(a,n)=>a===`BOOKINGS`&&n===null?0:n;function Ii(a,n){return`${a} (${n>0?Math.round(a/n*100):0}%)`}function Un(a,n,t){return a.basis===`BOOKINGS`?Ii(n??0,a.total):n===null?t:`${n}`}function rn(a,n){let t=Ni(a.basis,n.raw);if(t===null||typeof t!=`number`||!Number.isFinite(t))return``;let e=n.dataset.label,i=a.series.find(r=>r.key===e);return i?`\u2022  ${i.tooltipLabel}: ${Ii(t,a.total)}`:``}var Si=(a,n)=>({afterFit:t=>{a===`x`?t.height=28:t.width=44},border:{display:a===`x`,color:n.grid},grid:{display:a===`y`,drawTicks:!1,color:n.grid},ticks:{font:r({},Mi),color:n.ticks,padding:8,maxRotation:0,autoSkipPadding:8}});function Wn(a,n=en(`light`)){if(!nn(a))throw new RangeError(`Invalid analytics column model`);let t=an(a),e=r({},Mi);return{type:`bar`,data:{labels:a.weekdays.map(i=>i.label),datasets:Ai(a.basis).map(i=>{return{label:i,data:a.series.find(l=>l.key===i).values.map(l=>Ni(a.basis,l)),backgroundColor:n.series[i],hoverBackgroundColor:n.series[i],borderWidth:{top:0,right:0,bottom:2,left:0},borderRadius:{topLeft:4,topRight:4,bottomLeft:6,bottomRight:6},barPercentage:1,borderColor:n.border,hoverBorderColor:n.border,borderSkipped:!1}})},options:{responsive:!0,maintainAspectRatio:!1,layout:{autoPadding:!1,padding:{top:8}},interaction:{mode:`index`,intersect:!1},plugins:{legend:{display:!1},tooltip:{backgroundColor:n.tooltip,titleColor:n.tooltipText,bodyColor:n.tooltipText,displayColors:!1,padding:{x:8,y:4},cornerRadius:4,caretSize:0,titleFont:e,titleMarginBottom:0,bodyFont:e,bodySpacing:0,callbacks:{title:i=>a.weekdays[i[0]?.dataIndex??-1]?.tooltipTitle??``,label:i=>rn(a,i)},itemSort:(i,r)=>t.indexOf(i.dataset.label)-t.indexOf(r.dataset.label)}},scales:{x:r({stacked:!0},Si(`x`,n)),y:r({stacked:!0,beginAtZero:!0,max:Math.max(a.total,...a.weekdays.map((i,r)=>a.series.reduce((l,g)=>l+(g.values[r]??0),0)))},Si(`y`,n))}}}}var kt=`Method not implemented`;var L=class{locale;_localeChanges=new J;localeChanges=this._localeChanges;setTime(n,t,e,i){throw new Error(kt)}getHours(n){throw new Error(kt)}getMinutes(n){throw new Error(kt)}getSeconds(n){throw new Error(kt)}parseTime(n,t){throw new Error(kt)}addSeconds(n,t){throw new Error(kt)}getValidDateOrNull(n){return this.isDateInstance(n)&&this.isValid(n)?n:null}deserialize(n){return n==null||this.isDateInstance(n)&&this.isValid(n)?n:this.invalid()}setLocale(n){this.locale=n,this._localeChanges.next()}compareDate(n,t){return this.getYear(n)-this.getYear(t)||this.getMonth(n)-this.getMonth(t)||this.getDate(n)-this.getDate(t)}compareTime(n,t){return this.getHours(n)-this.getHours(t)||this.getMinutes(n)-this.getMinutes(t)||this.getSeconds(n)-this.getSeconds(t)}sameDate(n,t){if(n&&t){let e=this.isValid(n),i=this.isValid(t);return e&&i?!this.compareDate(n,t):e==i}return n==t}sameTime(n,t){if(n&&t){let e=this.isValid(n),i=this.isValid(t);return e&&i?!this.compareTime(n,t):e==i}return n==t}clampDate(n,t,e){return t&&this.compareDate(n,t)<0?t:e&&this.compareDate(n,e)>0?e:n}};var rt=new A(`mat-date-formats`);var Ct=(()=>{class a{changes=new J;calendarLabel=`Calendar`;openCalendarLabel=`Open calendar`;closeCalendarLabel=`Close calendar`;prevMonthLabel=`Previous month`;nextMonthLabel=`Next month`;prevYearLabel=`Previous year`;nextYearLabel=`Next year`;prevMultiYearLabel=`Previous 24 years`;nextMultiYearLabel=`Next 24 years`;switchToMonthViewLabel=`Choose date`;switchToMultiYearViewLabel=`Choose month and year`;startDateLabel=`Start date`;endDateLabel=`End date`;comparisonDateLabel=`Comparison range`;formatYearRange(t,e){return`${t} \u2013 ${e}`}formatYearRangeLabel(t,e){return`${t} to ${e}`}static ɵfac=function(e){return new(e||a)};static ɵprov=Rr({token:a,factory:a.ɵfac})}return a})();var cn=0;var Bt=class{value;displayValue;ariaLabel;enabled;compareValue;rawValue;id=cn++;cssClasses;constructor(n,t,e,i,r,l=n,g){this.value=n,this.displayValue=t,this.ariaLabel=e,this.enabled=i,this.compareValue=l,this.rawValue=g,this.cssClasses=r instanceof Set?Array.from(r):r}};var mn={passive:!1,capture:!0};var ye={passive:!0,capture:!0};var Ei={passive:!0};var Dt=(()=>{class a{_elementRef=T(Or);_ngZone=T(ke);_platform=T(D);_intl=T(Ct);_eventCleanups;_skipNextFocus=!1;_focusActiveCellAfterViewChecked=!1;label;rows;todayValue;startValue;endValue;labelMinRequiredCells;numCols=7;activeCell=0;ngAfterViewChecked(){this._focusActiveCellAfterViewChecked&&(this._focusActiveCell(),this._focusActiveCellAfterViewChecked=!1)}isRange=!1;cellAspectRatio=1;comparisonStart=null;comparisonEnd=null;previewStart=null;previewEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;selectedValueChange=new qe$1;previewChange=new qe$1;activeDateChange=new qe$1;dragStarted=new qe$1;dragEnded=new qe$1;_firstRowOffset;_cellPadding;_cellWidth;_startDateLabelId;_endDateLabelId;_comparisonStartDateLabelId;_comparisonEndDateLabelId;_didDragSinceMouseDown=!1;_injector=T(ce);comparisonDateAccessibleName=this._intl.comparisonDateLabel;_trackRow=t=>t;constructor(){let t=T(Ua),e=T(Me);this._startDateLabelId=e.getId(`mat-calendar-body-start-`),this._endDateLabelId=e.getId(`mat-calendar-body-end-`),this._comparisonStartDateLabelId=e.getId(`mat-calendar-body-comparison-start-`),this._comparisonEndDateLabelId=e.getId(`mat-calendar-body-comparison-end-`),T(P).load($e$1),this._ngZone.runOutsideAngular(()=>{let i=this._elementRef.nativeElement,r=[t.listen(i,`touchmove`,this._touchmoveHandler,mn),t.listen(i,`mouseenter`,this._enterHandler,ye),t.listen(i,`focus`,this._enterHandler,ye),t.listen(i,`mouseleave`,this._leaveHandler,ye),t.listen(i,`blur`,this._leaveHandler,ye),t.listen(i,`mousedown`,this._mousedownHandler,Ei),t.listen(i,`touchstart`,this._mousedownHandler,Ei)];this._platform.isBrowser&&r.push(t.listen(`window`,`mouseup`,this._mouseupHandler),t.listen(`window`,`touchend`,this._touchendHandler)),this._eventCleanups=r})}_cellClicked(t,e){this._didDragSinceMouseDown||t.enabled&&this.selectedValueChange.emit({value:t.value,event:e})}_emitActiveDateChange(t,e){t.enabled&&this.activeDateChange.emit({value:t.value,event:e})}_isSelected(t){return this.startValue===t||this.endValue===t}ngOnChanges(t){let e=t.numCols,{rows:i,numCols:r}=this;(t.rows||e)&&(this._firstRowOffset=i&&i.length&&i[0].length?r-i[0].length:0),(t.cellAspectRatio||e||!this._cellPadding)&&(this._cellPadding=`${50*this.cellAspectRatio/r}%`),(e||!this._cellWidth)&&(this._cellWidth=`${100/r}%`)}ngOnDestroy(){this._eventCleanups.forEach(t=>t())}_isActiveCell(t,e){let i=t*this.numCols+e;return t&&(i-=this._firstRowOffset),i==this.activeCell}_focusActiveCell(t=!0){bv(()=>{setTimeout(()=>{let e=this._elementRef.nativeElement.querySelector(`.mat-calendar-body-active`);e&&(t||(this._skipNextFocus=!0),e.focus())})},{injector:this._injector})}_scheduleFocusActiveCellAfterViewChecked(){this._focusActiveCellAfterViewChecked=!0}_isRangeStart(t){return Te(t,this.startValue,this.endValue)}_isRangeEnd(t){return Oe(t,this.startValue,this.endValue)}_isInRange(t){return Le(t,this.startValue,this.endValue,this.isRange)}_isComparisonStart(t){return Te(t,this.comparisonStart,this.comparisonEnd)}_isComparisonBridgeStart(t,e,i){if(!this._isComparisonStart(t)||this._isRangeStart(t)||!this._isInRange(t))return!1;let r=this.rows[e][i-1];if(!r){let l=this.rows[e-1];r=l&&l[l.length-1]}return r&&!this._isRangeEnd(r.compareValue)}_isComparisonBridgeEnd(t,e,i){if(!this._isComparisonEnd(t)||this._isRangeEnd(t)||!this._isInRange(t))return!1;let r=this.rows[e][i+1];if(!r){let l=this.rows[e+1];r=l&&l[0]}return r&&!this._isRangeStart(r.compareValue)}_isComparisonEnd(t){return Oe(t,this.comparisonStart,this.comparisonEnd)}_isInComparisonRange(t){return Le(t,this.comparisonStart,this.comparisonEnd,this.isRange)}_isComparisonIdentical(t){return this.comparisonStart===this.comparisonEnd&&t===this.comparisonStart}_isPreviewStart(t){return Te(t,this.previewStart,this.previewEnd)}_isPreviewEnd(t){return Oe(t,this.previewStart,this.previewEnd)}_isInPreview(t){return Le(t,this.previewStart,this.previewEnd,this.isRange)}_getDescribedby(t){if(!this.isRange)return null;if(this.startValue===t&&this.endValue===t)return`${this._startDateLabelId} ${this._endDateLabelId}`;if(this.startValue===t)return this._startDateLabelId;if(this.endValue===t)return this._endDateLabelId;if(this.comparisonStart!==null&&this.comparisonEnd!==null){if(t===this.comparisonStart&&t===this.comparisonEnd)return`${this._comparisonStartDateLabelId} ${this._comparisonEndDateLabelId}`;if(t===this.comparisonStart)return this._comparisonStartDateLabelId;if(t===this.comparisonEnd)return this._comparisonEndDateLabelId}return null}_enterHandler=t=>{if(this._skipNextFocus&&t.type===`focus`){this._skipNextFocus=!1;return}if(t.target&&this.isRange){let e=this._getCellFromElement(t.target);e&&this._ngZone.run(()=>this.previewChange.emit({value:e.enabled?e:null,event:t}))}};_touchmoveHandler=t=>{if(!this.isRange)return;let e=Vi(t),i=e?this._getCellFromElement(e):null;e!==t.target&&(this._didDragSinceMouseDown=!0),Ve(t.target)&&t.preventDefault(),this._ngZone.run(()=>this.previewChange.emit({value:i?.enabled?i:null,event:t}))};_leaveHandler=t=>{this.previewEnd!==null&&this.isRange&&(t.type!==`blur`&&(this._didDragSinceMouseDown=!0),t.target&&this._getCellFromElement(t.target)&&!(t.relatedTarget&&this._getCellFromElement(t.relatedTarget))&&this._ngZone.run(()=>this.previewChange.emit({value:null,event:t})))};_mousedownHandler=t=>{if(!this.isRange)return;this._didDragSinceMouseDown=!1;let e=t.target&&this._getCellFromElement(t.target);!e||!this._isInRange(e.compareValue)||this._ngZone.run(()=>{this.dragStarted.emit({value:e.rawValue,event:t})})};_mouseupHandler=t=>{if(!this.isRange)return;let e=Ve(t.target);if(!e){this._ngZone.run(()=>{this.dragEnded.emit({value:null,event:t})});return}e.closest(`.mat-calendar-body`)===this._elementRef.nativeElement&&this._ngZone.run(()=>{let i=this._getCellFromElement(e);this.dragEnded.emit({value:i?.rawValue??null,event:t})})};_touchendHandler=t=>{let e=Vi(t);e&&this._mouseupHandler({target:e})};_getCellFromElement(t){let e=Ve(t);if(e){let i=e.getAttribute(`data-mat-row`),r=e.getAttribute(`data-mat-col`);if(i&&r)return this.rows[parseInt(i)]?.[parseInt(r)]||null}return null}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){function t(o,_){return this._trackRow(_)}let e=(o,_)=>_.id;function i(o,_){if(o&1&&(Yc(0,`tr`,0)(1,`td`,3),ow(2),Kc()()),o&2){let s=MD();Uv(),yh(`padding-top`,s._cellPadding)(`padding-bottom`,s._cellPadding),eh(`colspan`,s.numCols),Uv(),el(` `,s.label,` `)}}function r(o,_){if(o&1&&(Yc(0,`td`,3),ow(1),Kc()),o&2){let s=MD(2);yh(`padding-top`,s._cellPadding)(`padding-bottom`,s._cellPadding),eh(`colspan`,s._firstRowOffset),Uv(),el(` `,s._firstRowOffset>=s.labelMinRequiredCells?s.label:``,` `)}}function l(o,_){if(o&1){let s=_D();Yc(0,`td`,6)(1,`button`,7),lh(`click`,function(H){let D=Tu(s).$implicit,Mt=MD(2);return _u(Mt._cellClicked(D,H))})(`focus`,function(H){let D=Tu(s).$implicit,Mt=MD(2);return _u(Mt._emitActiveDateChange(D,H))}),Yc(2,`span`,8),ow(3),Kc(),rh(4,`span`,9),Kc()()}if(o&2){let s=_.$implicit,f=_.$index,H=MD().$index,D=MD();yh(`width`,D._cellWidth)(`padding-top`,D._cellPadding)(`padding-bottom`,D._cellPadding),eh(`data-mat-row`,H)(`data-mat-col`,f),Uv(),zD(s.cssClasses),vh(`mat-calendar-body-disabled`,!s.enabled)(`mat-calendar-body-active`,D._isActiveCell(H,f))(`mat-calendar-body-range-start`,D._isRangeStart(s.compareValue))(`mat-calendar-body-range-end`,D._isRangeEnd(s.compareValue))(`mat-calendar-body-in-range`,D._isInRange(s.compareValue))(`mat-calendar-body-comparison-bridge-start`,D._isComparisonBridgeStart(s.compareValue,H,f))(`mat-calendar-body-comparison-bridge-end`,D._isComparisonBridgeEnd(s.compareValue,H,f))(`mat-calendar-body-comparison-start`,D._isComparisonStart(s.compareValue))(`mat-calendar-body-comparison-end`,D._isComparisonEnd(s.compareValue))(`mat-calendar-body-in-comparison-range`,D._isInComparisonRange(s.compareValue))(`mat-calendar-body-preview-start`,D._isPreviewStart(s.compareValue))(`mat-calendar-body-preview-end`,D._isPreviewEnd(s.compareValue))(`mat-calendar-body-in-preview`,D._isInPreview(s.compareValue)),sh(`tabIndex`,D._isActiveCell(H,f)?0:-1),eh(`aria-label`,s.ariaLabel)(`aria-disabled`,!s.enabled||null)(`aria-pressed`,D._isSelected(s.compareValue))(`aria-current`,D.todayValue===s.compareValue?`date`:null)(`aria-describedby`,D._getDescribedby(s.compareValue)),Uv(),vh(`mat-calendar-body-selected`,D._isSelected(s.compareValue))(`mat-calendar-body-comparison-identical`,D._isComparisonIdentical(s.compareValue))(`mat-calendar-body-today`,D.todayValue===s.compareValue),Uv(),el(` `,s.displayValue,` `)}}function g(o,_){if(o&1&&(Yc(0,`tr`,1),hD(1,r,2,6,`td`,4),ED(2,l,5,49,`td`,5,e),Kc()),o&2){let s=_.$implicit,f=_.$index,H=MD();Uv(),mD(f===0&&H._firstRowOffset?1:-1),Uv(),ID(s)}}return vI({type:a,selectors:[[``,`mat-calendar-body`,``]],hostAttrs:[1,`mat-calendar-body`],inputs:{label:`label`,rows:`rows`,todayValue:`todayValue`,startValue:`startValue`,endValue:`endValue`,labelMinRequiredCells:`labelMinRequiredCells`,numCols:`numCols`,activeCell:`activeCell`,isRange:`isRange`,cellAspectRatio:`cellAspectRatio`,comparisonStart:`comparisonStart`,comparisonEnd:`comparisonEnd`,previewStart:`previewStart`,previewEnd:`previewEnd`,startDateAccessibleName:`startDateAccessibleName`,endDateAccessibleName:`endDateAccessibleName`},outputs:{selectedValueChange:`selectedValueChange`,previewChange:`previewChange`,activeDateChange:`activeDateChange`,dragStarted:`dragStarted`,dragEnded:`dragEnded`},exportAs:[`matCalendarBody`],features:[Gm],decls:11,vars:11,consts:[[`aria-hidden`,`true`],[`role`,`row`],[1,`mat-calendar-body-hidden-label`,3,`id`],[1,`mat-calendar-body-label`],[1,`mat-calendar-body-label`,3,`paddingTop`,`paddingBottom`],[`role`,`gridcell`,1,`mat-calendar-body-cell-container`,3,`width`,`paddingTop`,`paddingBottom`],[`role`,`gridcell`,1,`mat-calendar-body-cell-container`],[`type`,`button`,1,`mat-calendar-body-cell`,3,`click`,`focus`,`tabindex`],[1,`mat-calendar-body-cell-content`,`mat-focus-indicator`],[`aria-hidden`,`true`,1,`mat-calendar-body-cell-preview`]],template:function(_,s){_&1&&(hD(0,i,3,6,`tr`,0),ED(1,g,4,1,`tr`,1,t,!0),Yc(3,`span`,2),ow(4),Kc(),Yc(5,`span`,2),ow(6),Kc(),Yc(7,`span`,2),ow(8),Kc(),Yc(9,`span`,2),ow(10),Kc()),_&2&&(mD(s._firstRowOffset<s.labelMinRequiredCells?0:-1),Uv(),ID(s.rows),Uv(2),sh(`id`,s._startDateLabelId),Uv(),el(` `,s.startDateAccessibleName,`
`),Uv(),sh(`id`,s._endDateLabelId),Uv(),el(` `,s.endDateAccessibleName,`
`),Uv(),sh(`id`,s._comparisonStartDateLabelId),Uv(),Th(` `,s.comparisonDateAccessibleName,` `,s.startDateAccessibleName,`
`),Uv(),sh(`id`,s._comparisonEndDateLabelId),Uv(),Th(` `,s.comparisonDateAccessibleName,` `,s.endDateAccessibleName,`
`))},styles:[`.mat-calendar-body {
  min-width: 224px;
}

.mat-calendar-body-today:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  border-color: var(--%NS%mat-datepicker-calendar-date-today-outline-color, var(--%NS%mat-sys-primary));
}

.mat-calendar-body-label {
  height: 0;
  line-height: 0;
  text-align: start;
  padding-left: 4.7142857143%;
  padding-right: 4.7142857143%;
  font-size: var(--%NS%mat-datepicker-calendar-body-label-text-size, var(--%NS%mat-sys-title-small-size));
  font-weight: var(--%NS%mat-datepicker-calendar-body-label-text-weight, var(--%NS%mat-sys-title-small-weight));
  color: var(--%NS%mat-datepicker-calendar-body-label-text-color, var(--%NS%mat-sys-on-surface));
}

.mat-calendar-body-hidden-label {
  display: none;
}

.mat-calendar-body-cell-container {
  position: relative;
  height: 0;
  line-height: 0;
}

.mat-calendar-body-cell {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: none;
  text-align: center;
  outline: none;
  margin: 0;
  font-family: var(--%NS%mat-datepicker-calendar-text-font, var(--%NS%mat-sys-body-medium-font));
  font-size: var(--%NS%mat-datepicker-calendar-text-size, var(--%NS%mat-sys-body-medium-size));
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
  outline: none;
  border: none;
  -webkit-tap-highlight-color: transparent;
}
.mat-calendar-body-cell::-moz-focus-inner {
  border: 0;
}

.mat-calendar-body-cell::before,
.mat-calendar-body-cell::after,
.mat-calendar-body-cell-preview {
  content: "";
  position: absolute;
  top: 5%;
  left: 0;
  z-index: 0;
  box-sizing: border-box;
  display: block;
  height: 90%;
  width: 100%;
}

.mat-calendar-body-range-start:not(.mat-calendar-body-in-comparison-range)::before,
.mat-calendar-body-range-start::after,
.mat-calendar-body-comparison-start:not(.mat-calendar-body-comparison-bridge-start)::before,
.mat-calendar-body-comparison-start::after,
.mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  left: 5%;
  width: 95%;
  border-top-left-radius: 999px;
  border-bottom-left-radius: 999px;
}
[dir=rtl] .mat-calendar-body-range-start:not(.mat-calendar-body-in-comparison-range)::before,
[dir=rtl] .mat-calendar-body-range-start::after,
[dir=rtl] .mat-calendar-body-comparison-start:not(.mat-calendar-body-comparison-bridge-start)::before,
[dir=rtl] .mat-calendar-body-comparison-start::after,
[dir=rtl] .mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  left: 0;
  border-radius: 0;
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}

.mat-calendar-body-range-end:not(.mat-calendar-body-in-comparison-range)::before,
.mat-calendar-body-range-end::after,
.mat-calendar-body-comparison-end:not(.mat-calendar-body-comparison-bridge-end)::before,
.mat-calendar-body-comparison-end::after,
.mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  width: 95%;
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}
[dir=rtl] .mat-calendar-body-range-end:not(.mat-calendar-body-in-comparison-range)::before,
[dir=rtl] .mat-calendar-body-range-end::after,
[dir=rtl] .mat-calendar-body-comparison-end:not(.mat-calendar-body-comparison-bridge-end)::before,
[dir=rtl] .mat-calendar-body-comparison-end::after,
[dir=rtl] .mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  left: 5%;
  border-radius: 0;
  border-top-left-radius: 999px;
  border-bottom-left-radius: 999px;
}

[dir=rtl] .mat-calendar-body-comparison-bridge-start.mat-calendar-body-range-end::after,
[dir=rtl] .mat-calendar-body-comparison-bridge-end.mat-calendar-body-range-start::after {
  width: 95%;
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}

.mat-calendar-body-comparison-start.mat-calendar-body-range-end::after, [dir=rtl] .mat-calendar-body-comparison-start.mat-calendar-body-range-end::after,
.mat-calendar-body-comparison-end.mat-calendar-body-range-start::after,
[dir=rtl] .mat-calendar-body-comparison-end.mat-calendar-body-range-start::after {
  width: 90%;
}

.mat-calendar-body-in-preview {
  color: var(--%NS%mat-datepicker-calendar-date-preview-state-outline-color, var(--%NS%mat-sys-primary));
}
.mat-calendar-body-in-preview .mat-calendar-body-cell-preview {
  border-top: dashed 1px;
  border-bottom: dashed 1px;
}

.mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  border-left: dashed 1px;
}
[dir=rtl] .mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  border-left: 0;
  border-right: dashed 1px;
}

.mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  border-right: dashed 1px;
}
[dir=rtl] .mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  border-right: 0;
  border-left: dashed 1px;
}

.mat-calendar-body-disabled {
  cursor: default;
}
.mat-calendar-body-disabled > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  color: var(--%NS%mat-datepicker-calendar-date-disabled-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-calendar-body-disabled > .mat-calendar-body-today:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  border-color: var(--%NS%mat-datepicker-calendar-date-today-disabled-state-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mat-calendar-body-disabled {
    opacity: 0.5;
  }
}

.mat-calendar-body-cell-content {
  top: 5%;
  left: 5%;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 90%;
  height: 90%;
  line-height: 1;
  border-width: 1px;
  border-style: solid;
  border-radius: 999px;
  color: var(--%NS%mat-datepicker-calendar-date-text-color, var(--%NS%mat-sys-on-surface));
  border-color: var(--%NS%mat-datepicker-calendar-date-outline-color, transparent);
}
.mat-calendar-body-cell-content.mat-focus-indicator {
  position: absolute;
}
.mat-calendar-body-cell-content::before {
  border-radius: 50%;
}
@media (forced-colors: active) {
  .mat-calendar-body-cell-content {
    border: none;
  }
}

.cdk-keyboard-focused .mat-calendar-body-active > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical), .cdk-program-focused .mat-calendar-body-active > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  background-color: var(--%NS%mat-datepicker-calendar-date-focus-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
}

@media (hover: hover) {
  .mat-calendar-body-cell:not(.mat-calendar-body-disabled):hover > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
    background-color: var(--%NS%mat-datepicker-calendar-date-hover-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
  }
}
.mat-calendar-body-selected {
  background-color: var(--%NS%mat-datepicker-calendar-date-selected-state-background-color, var(--%NS%mat-sys-primary));
  color: var(--%NS%mat-datepicker-calendar-date-selected-state-text-color, var(--%NS%mat-sys-on-primary));
}
.mat-calendar-body-disabled > .mat-calendar-body-selected {
  background-color: var(--%NS%mat-datepicker-calendar-date-selected-disabled-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-calendar-body-selected.mat-calendar-body-today {
  box-shadow: inset 0 0 0 1px var(--%NS%mat-datepicker-calendar-date-today-selected-state-outline-color, var(--%NS%mat-sys-primary));
}

.mat-calendar-body-in-range::before {
  background: var(--%NS%mat-datepicker-calendar-date-in-range-state-background-color, var(--%NS%mat-sys-primary-container));
}

.mat-calendar-body-comparison-identical,
.mat-calendar-body-in-comparison-range::before {
  background: var(--%NS%mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--%NS%mat-sys-tertiary-container));
}

.mat-calendar-body-comparison-identical,
.mat-calendar-body-in-comparison-range::before {
  background: var(--%NS%mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--%NS%mat-sys-tertiary-container));
}

.mat-calendar-body-comparison-bridge-start::before,
[dir=rtl] .mat-calendar-body-comparison-bridge-end::before {
  background: linear-gradient(to right, var(--%NS%mat-datepicker-calendar-date-in-range-state-background-color, var(--%NS%mat-sys-primary-container)) 50%, var(--%NS%mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--%NS%mat-sys-tertiary-container)) 50%);
}

.mat-calendar-body-comparison-bridge-end::before,
[dir=rtl] .mat-calendar-body-comparison-bridge-start::before {
  background: linear-gradient(to left, var(--%NS%mat-datepicker-calendar-date-in-range-state-background-color, var(--%NS%mat-sys-primary-container)) 50%, var(--%NS%mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--%NS%mat-sys-tertiary-container)) 50%);
}

.mat-calendar-body-in-range > .mat-calendar-body-comparison-identical,
.mat-calendar-body-in-comparison-range.mat-calendar-body-in-range::after {
  background: var(--%NS%mat-datepicker-calendar-date-in-overlap-range-state-background-color, var(--%NS%mat-sys-secondary-container));
}

.mat-calendar-body-comparison-identical.mat-calendar-body-selected,
.mat-calendar-body-in-comparison-range > .mat-calendar-body-selected {
  background: var(--%NS%mat-datepicker-calendar-date-in-overlap-range-selected-state-background-color, var(--%NS%mat-sys-secondary));
}

@media (forced-colors: active) {
  .mat-datepicker-popup:not(:empty),
  .mat-calendar-body-cell:not(.mat-calendar-body-in-range) .mat-calendar-body-selected {
    outline: solid 1px;
  }
  .mat-calendar-body-today {
    outline: dotted 1px;
  }
  .mat-calendar-body-cell::before,
  .mat-calendar-body-cell::after,
  .mat-calendar-body-selected {
    background: none;
  }
  .mat-calendar-body-in-range::before,
  .mat-calendar-body-comparison-bridge-start::before,
  .mat-calendar-body-comparison-bridge-end::before {
    border-top: solid 1px;
    border-bottom: solid 1px;
  }
  .mat-calendar-body-range-start::before {
    border-left: solid 1px;
  }
  [dir=rtl] .mat-calendar-body-range-start::before {
    border-left: 0;
    border-right: solid 1px;
  }
  .mat-calendar-body-range-end::before {
    border-right: solid 1px;
  }
  [dir=rtl] .mat-calendar-body-range-end::before {
    border-right: 0;
    border-left: solid 1px;
  }
  .mat-calendar-body-in-comparison-range::before {
    border-top: dashed 1px;
    border-bottom: dashed 1px;
  }
  .mat-calendar-body-comparison-start::before {
    border-left: dashed 1px;
  }
  [dir=rtl] .mat-calendar-body-comparison-start::before {
    border-left: 0;
    border-right: dashed 1px;
  }
  .mat-calendar-body-comparison-end::before {
    border-right: dashed 1px;
  }
  [dir=rtl] .mat-calendar-body-comparison-end::before {
    border-right: 0;
    border-left: dashed 1px;
  }
}
`],encapsulation:2})})()}return a})();function Ee(a){return a?.nodeName===`TD`}function Ve(a){let n;return Ee(a)?n=a:Ee(a.parentNode)?n=a.parentNode:Ee(a.parentNode?.parentNode)&&(n=a.parentNode.parentNode),n?.getAttribute(`data-mat-row`)!=null?n:null}function Te(a,n,t){return t!==null&&n!==t&&a<t&&a===n}function Oe(a,n,t){return n!==null&&n!==t&&a>=n&&a===t}function Le(a,n,t,e){return e&&n!==null&&t!==null&&n!==t&&a>=n&&a<=t}function Vi(a){let n=a.changedTouches[0];return document.elementFromPoint(n.clientX,n.clientY)}var Y=class{start;end;_disableStructuralEquivalency;constructor(n,t){this.start=n,this.end=t}};var ze=(()=>{class a{selection;_adapter;_selectionChanged=new J;selectionChanged=this._selectionChanged;constructor(t,e){this.selection=t,this._adapter=e,this.selection=t}updateSelection(t,e){let i=this.selection;this.selection=t,this._selectionChanged.next({selection:t,source:e,oldValue:i})}ngOnDestroy(){this._selectionChanged.complete()}_isValidDateInstance(t){return this._adapter.isDateInstance(t)&&this._adapter.isValid(t)}static ɵfac=function(e){FE()};static ɵprov=le$1({token:a,factory:a.ɵfac})}return a})();var pn=(()=>{class a extends ze{constructor(t){super(null,t)}add(t){super.updateSelection(t,this)}isValid(){return this.selection!=null&&this._isValidDateInstance(this.selection)}isComplete(){return this.selection!=null}clone(){let t=new a(this._adapter);return t.updateSelection(this.selection,this),t}static ɵfac=function(e){return new(e||a)(Oe$1(L))};static ɵprov=le$1({token:a,factory:a.ɵfac})}return a})();var hn={provide:ze,useFactory:()=>T(ze,{optional:!0,skipSelf:!0})||new pn(T(L))};var $e=new A(`MAT_DATE_RANGE_SELECTION_STRATEGY`);var Re=7;var gn=0;var Ti=(()=>{class a{_changeDetectorRef=T(VF);_dateFormats=T(rt,{optional:!0});_dateAdapter=T(L,{optional:!0});_dir=T(tt,{optional:!0});_rangeStrategy=T($e,{optional:!0});_rerenderSubscription=Q.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(t){let e=this._activeDate,i=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(t))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(i,this.minDate,this.maxDate),this._hasSameMonthAndYear(e,this._activeDate)||this._init()}_activeDate;get selected(){return this._selected}set selected(t){t instanceof Y?this._selected=t:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(t)),this._setRanges(this._selected)}_selected=null;get minDate(){return this._minDate}set minDate(t){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(t))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(t){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(t))}_maxDate=null;dateFilter;dateClass;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;activeDrag=null;selectedChange=new qe$1;_userSelection=new qe$1;dragStarted=new qe$1;dragEnded=new qe$1;activeDateChange=new qe$1;_matCalendarBody;_monthLabel=zo(``);_weeks=zo([]);_firstWeekOffset=zo(0);_rangeStart=zo(null);_rangeEnd=zo(null);_comparisonRangeStart=zo(null);_comparisonRangeEnd=zo(null);_previewStart=zo(null);_previewEnd=zo(null);_isRange=zo(!1);_todayDate=zo(null);_weekdays=zo([]);constructor(){T(P).load(_e),this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(Pg(null)).subscribe(()=>this._init())}ngOnChanges(t){let e=t.comparisonStart||t.comparisonEnd;e&&!e.firstChange&&this._setRanges(this.selected),t.activeDrag&&!this.activeDrag&&this._clearPreview()}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_dateSelected(t){let e=t.value,i=this._getDateFromDayOfMonth(e),r,l;this._selected instanceof Y?(r=this._getDateInCurrentMonth(this._selected.start),l=this._getDateInCurrentMonth(this._selected.end)):r=l=this._getDateInCurrentMonth(this._selected),(r!==e||l!==e)&&this.selectedChange.emit(i),this._userSelection.emit({value:i,event:t.event}),this._clearPreview(),this._changeDetectorRef.markForCheck()}_updateActiveDate(t){let e=t.value,i=this._activeDate;this.activeDate=this._getDateFromDayOfMonth(e),this._dateAdapter.compareDate(i,this.activeDate)&&this.activeDateChange.emit(this._activeDate)}_handleCalendarBodyKeydown(t){let e=this._activeDate,i=this._isRtl();switch(t.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,i?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,i?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,-7);break;case 40:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,7);break;case 36:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,1-this._dateAdapter.getDate(this._activeDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,this._dateAdapter.getNumDaysInMonth(this._activeDate)-this._dateAdapter.getDate(this._activeDate));break;case 33:this.activeDate=t.altKey?this._dateAdapter.addCalendarYears(this._activeDate,-1):this._dateAdapter.addCalendarMonths(this._activeDate,-1);break;case 34:this.activeDate=t.altKey?this._dateAdapter.addCalendarYears(this._activeDate,1):this._dateAdapter.addCalendarMonths(this._activeDate,1);break;case 13:case 32:this._selectionKeyPressed=!0,this._canSelect(this._activeDate)&&t.preventDefault();return;case 27:this._previewEnd()!=null&&!Mn$1(t)&&(this._clearPreview(),this.activeDrag?this.dragEnded.emit({value:null,event:t}):(this.selectedChange.emit(null),this._userSelection.emit({value:null,event:t})),t.preventDefault(),t.stopPropagation());return;default:return}this._dateAdapter.compareDate(e,this.activeDate)&&(this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked()),t.preventDefault()}_handleCalendarBodyKeyup(t){(t.keyCode===32||t.keyCode===13)&&(this._selectionKeyPressed&&this._canSelect(this._activeDate)&&this._dateSelected({value:this._dateAdapter.getDate(this._activeDate),event:t}),this._selectionKeyPressed=!1)}_init(){this._setRanges(this.selected),this._todayDate.set(this._getCellCompareValue(this._dateAdapter.today())),this._monthLabel.set(this._dateFormats.display.monthLabel?this._dateAdapter.format(this.activeDate,this._dateFormats.display.monthLabel):this._dateAdapter.getMonthNames(`short`)[this._dateAdapter.getMonth(this.activeDate)].toLocaleUpperCase());let t=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),1);this._firstWeekOffset.set((Re+this._dateAdapter.getDayOfWeek(t)-this._dateAdapter.getFirstDayOfWeek())%Re),this._initWeekdays(),this._createWeekCells(),this._changeDetectorRef.markForCheck()}_focusActiveCell(t){this._matCalendarBody._focusActiveCell(t)}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_previewChanged({event:t,value:e}){if(this._rangeStrategy){let i=e?e.rawValue:null,r=this._rangeStrategy.createPreview(i,this.selected,t);if(this._previewStart.set(this._getCellCompareValue(r.start)),this._previewEnd.set(this._getCellCompareValue(r.end)),this.activeDrag&&i){let l=this._rangeStrategy.createDrag?.(this.activeDrag.value,this.selected,i,t);l&&(this._previewStart.set(this._getCellCompareValue(l.start)),this._previewEnd.set(this._getCellCompareValue(l.end)))}}}_dragEnded(t){if(this.activeDrag)if(t.value){let e=this._rangeStrategy?.createDrag?.(this.activeDrag.value,this.selected,t.value,t.event);this.dragEnded.emit({value:e??null,event:t.event})}else this.dragEnded.emit({value:null,event:t.event})}_getDateFromDayOfMonth(t){return this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),t)}_initWeekdays(){let t=this._dateAdapter.getFirstDayOfWeek(),e=this._dateAdapter.getDayOfWeekNames(`narrow`),r=this._dateAdapter.getDayOfWeekNames(`long`).map((l,g)=>({long:l,narrow:e[g],id:gn++}));this._weekdays.set(r.slice(t).concat(r.slice(0,t)))}_createWeekCells(){let t=this._dateAdapter.getNumDaysInMonth(this.activeDate),e=this._dateAdapter.getDateNames(),i=[[]];for(let r=0,l=this._firstWeekOffset();r<t;r++,l++){l==Re&&(i.push([]),l=0);let g=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),r+1),o=this._shouldEnableDate(g),_=this._dateAdapter.format(g,this._dateFormats.display.dateA11yLabel),s=this.dateClass?this.dateClass(g,`month`):void 0;i[i.length-1].push(new Bt(r+1,e[r],_,o,s,this._getCellCompareValue(g),g))}this._weeks.set(i)}_shouldEnableDate(t){return!!t&&(!this.minDate||this._dateAdapter.compareDate(t,this.minDate)>=0)&&(!this.maxDate||this._dateAdapter.compareDate(t,this.maxDate)<=0)&&(!this.dateFilter||this.dateFilter(t))}_getDateInCurrentMonth(t){return t&&this._hasSameMonthAndYear(t,this.activeDate)?this._dateAdapter.getDate(t):null}_hasSameMonthAndYear(t,e){return!!(t&&e&&this._dateAdapter.getMonth(t)==this._dateAdapter.getMonth(e)&&this._dateAdapter.getYear(t)==this._dateAdapter.getYear(e))}_getCellCompareValue(t){if(t){let e=this._dateAdapter.getYear(t),i=this._dateAdapter.getMonth(t),r=this._dateAdapter.getDate(t);return new Date(e,i,r).getTime()}return null}_isRtl(){return this._dir&&this._dir.value===`rtl`}_setRanges(t){t instanceof Y?(this._rangeStart.set(this._getCellCompareValue(t.start)),this._rangeEnd.set(this._getCellCompareValue(t.end)),this._isRange.set(!0)):(this._rangeStart.set(this._getCellCompareValue(t)),this._rangeEnd.set(this._rangeStart()),this._isRange.set(!1)),this._comparisonRangeStart.set(this._getCellCompareValue(this.comparisonStart)),this._comparisonRangeEnd.set(this._getCellCompareValue(this.comparisonEnd))}_canSelect(t){return!this.dateFilter||this.dateFilter(t)}_clearPreview(){this._previewStart.set(null),this._previewEnd.set(null)}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){let t=(i,r)=>r.id;function e(i,r){if(i&1&&(bi(0,`th`,2)(1,`span`,6),ow(2),Zc(),bi(3,`span`,3),ow(4),Zc()()),i&2){let l=r.$implicit;Uv(2),Ch(l.long),Uv(2),Ch(l.narrow)}}return vI({type:a,selectors:[[`mat-month-view`]],viewQuery:function(r,l){if(r&1&&fh(Dt,5),r&2){let g;OD(g=kD())&&(l._matCalendarBody=g.first)}},inputs:{activeDate:`activeDate`,selected:`selected`,minDate:`minDate`,maxDate:`maxDate`,dateFilter:`dateFilter`,dateClass:`dateClass`,comparisonStart:`comparisonStart`,comparisonEnd:`comparisonEnd`,startDateAccessibleName:`startDateAccessibleName`,endDateAccessibleName:`endDateAccessibleName`,activeDrag:`activeDrag`},outputs:{selectedChange:`selectedChange`,_userSelection:`_userSelection`,dragStarted:`dragStarted`,dragEnded:`dragEnded`,activeDateChange:`activeDateChange`},exportAs:[`matMonthView`],features:[Gm],decls:8,vars:14,consts:[[`role`,`grid`,1,`mat-calendar-table`],[1,`mat-calendar-table-header`],[`scope`,`col`],[`aria-hidden`,`true`],[`colspan`,`7`,1,`mat-calendar-table-header-divider`],[`mat-calendar-body`,``,3,`selectedValueChange`,`activeDateChange`,`previewChange`,`dragStarted`,`dragEnded`,`keyup`,`keydown`,`label`,`rows`,`todayValue`,`startValue`,`endValue`,`comparisonStart`,`comparisonEnd`,`previewStart`,`previewEnd`,`isRange`,`labelMinRequiredCells`,`activeCell`,`startDateAccessibleName`,`endDateAccessibleName`],[1,`cdk-visually-hidden`]],template:function(r,l){r&1&&(bi(0,`table`,0)(1,`thead`,1)(2,`tr`),ED(3,e,5,2,`th`,2,t),Zc(),bi(5,`tr`,3),nh(6,`th`,4),Zc()(),bi(7,`tbody`,5),ch(`selectedValueChange`,function(o){return l._dateSelected(o)})(`activeDateChange`,function(o){return l._updateActiveDate(o)})(`previewChange`,function(o){return l._previewChanged(o)})(`dragStarted`,function(o){return l.dragStarted.emit(o)})(`dragEnded`,function(o){return l._dragEnded(o)})(`keyup`,function(o){return l._handleCalendarBodyKeyup(o)})(`keydown`,function(o){return l._handleCalendarBodyKeydown(o)}),Zc()()),r&2&&(Uv(3),ID(l._weekdays()),Uv(4),th(`label`,l._monthLabel())(`rows`,l._weeks())(`todayValue`,l._todayDate())(`startValue`,l._rangeStart())(`endValue`,l._rangeEnd())(`comparisonStart`,l._comparisonRangeStart())(`comparisonEnd`,l._comparisonRangeEnd())(`previewStart`,l._previewStart())(`previewEnd`,l._previewEnd())(`isRange`,l._isRange())(`labelMinRequiredCells`,3)(`activeCell`,l._dateAdapter.getDate(l.activeDate)-1)(`startDateAccessibleName`,l.startDateAccessibleName)(`endDateAccessibleName`,l.endDateAccessibleName))},dependencies:[Dt],encapsulation:2})})()}return a})();var j=24;var Fe=4;var Oi=(()=>{class a{_changeDetectorRef=T(VF);_dateAdapter=T(L,{optional:!0});_dir=T(tt,{optional:!0});_rerenderSubscription=Q.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(t){let e=this._activeDate,i=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(t))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(i,this.minDate,this.maxDate),Ri(this._dateAdapter,e,this._activeDate,this.minDate,this.maxDate)||this._init()}_activeDate;get selected(){return this._selected}set selected(t){t instanceof Y?this._selected=t:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(t)),this._setSelectedYear(t)}_selected=null;get minDate(){return this._minDate}set minDate(t){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(t))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(t){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(t))}_maxDate=null;dateFilter;dateClass;selectedChange=new qe$1;yearSelected=new qe$1;activeDateChange=new qe$1;_matCalendarBody;_years=zo([]);_todayYear=zo(0);_selectedYear=zo(null);constructor(){this._dateAdapter,this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(Pg(null)).subscribe(()=>this._init())}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_init(){this._todayYear.set(this._dateAdapter.getYear(this._dateAdapter.today()));let e=this._dateAdapter.getYear(this._activeDate)-Pt(this._dateAdapter,this.activeDate,this.minDate,this.maxDate),i=[];for(let r=0,l=[];r<j;r++)l.push(e+r),l.length==Fe&&(i.push(l.map(g=>this._createCellForYear(g))),l=[]);this._years.set(i),this._changeDetectorRef.markForCheck()}_yearSelected(t){let e=t.value,i=this._dateAdapter.createDate(e,0,1),r=this._getDateFromYear(e);this.yearSelected.emit(i),this.selectedChange.emit(r)}_updateActiveDate(t){let e=t.value,i=this._activeDate;this.activeDate=this._getDateFromYear(e),this._dateAdapter.compareDate(i,this.activeDate)&&this.activeDateChange.emit(this.activeDate)}_handleCalendarBodyKeydown(t){let e=this._activeDate,i=this._isRtl();switch(t.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,i?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,i?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,-Fe);break;case 40:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,Fe);break;case 36:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,-Pt(this._dateAdapter,this.activeDate,this.minDate,this.maxDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,j-Pt(this._dateAdapter,this.activeDate,this.minDate,this.maxDate)-1);break;case 33:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,t.altKey?-j*10:-j);break;case 34:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,t.altKey?j*10:j);break;case 13:case 32:this._selectionKeyPressed=!0;break;default:return}this._dateAdapter.compareDate(e,this.activeDate)&&this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked(),t.preventDefault()}_handleCalendarBodyKeyup(t){(t.keyCode===32||t.keyCode===13)&&(this._selectionKeyPressed&&this._yearSelected({value:this._dateAdapter.getYear(this._activeDate),event:t}),this._selectionKeyPressed=!1)}_getActiveCell(){return Pt(this._dateAdapter,this.activeDate,this.minDate,this.maxDate)}_focusActiveCell(){this._matCalendarBody._focusActiveCell()}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_getDateFromYear(t){let e=this._dateAdapter.getMonth(this.activeDate),i=this._dateAdapter.getNumDaysInMonth(this._dateAdapter.createDate(t,e,1));return this._dateAdapter.createDate(t,e,Math.min(this._dateAdapter.getDate(this.activeDate),i))}_createCellForYear(t){let e=this._dateAdapter.createDate(t,0,1),i=this._dateAdapter.getYearName(e),r=this.dateClass?this.dateClass(e,`multi-year`):void 0;return new Bt(t,i,i,this._shouldEnableYear(t),r)}_shouldEnableYear(t){if(t==null||this.maxDate&&t>this._dateAdapter.getYear(this.maxDate)||this.minDate&&t<this._dateAdapter.getYear(this.minDate))return!1;if(!this.dateFilter)return!0;let e=this._dateAdapter.createDate(t,0,1);for(let i=e;this._dateAdapter.getYear(i)==t;i=this._dateAdapter.addCalendarDays(i,1))if(this.dateFilter(i))return!0;return!1}_isRtl(){return this._dir&&this._dir.value===`rtl`}_setSelectedYear(t){if(this._selectedYear.set(null),t instanceof Y){let e=t.start||t.end;e&&this._selectedYear.set(this._dateAdapter.getYear(e))}else t&&this._selectedYear.set(this._dateAdapter.getYear(t))}static ɵfac=function(e){return new(e||a)};static ɵcmp=vI({type:a,selectors:[[`mat-multi-year-view`]],viewQuery:function(e,i){if(e&1&&fh(Dt,5),e&2){let r;OD(r=kD())&&(i._matCalendarBody=r.first)}},inputs:{activeDate:`activeDate`,selected:`selected`,minDate:`minDate`,maxDate:`maxDate`,dateFilter:`dateFilter`,dateClass:`dateClass`},outputs:{selectedChange:`selectedChange`,yearSelected:`yearSelected`,activeDateChange:`activeDateChange`},exportAs:[`matMultiYearView`],decls:5,vars:7,consts:[[`role`,`grid`,1,`mat-calendar-table`],[`aria-hidden`,`true`,1,`mat-calendar-table-header`],[`colspan`,`4`,1,`mat-calendar-table-header-divider`],[`mat-calendar-body`,``,3,`selectedValueChange`,`activeDateChange`,`keyup`,`keydown`,`rows`,`todayValue`,`startValue`,`endValue`,`numCols`,`cellAspectRatio`,`activeCell`]],template:function(e,i){e&1&&(bi(0,`table`,0)(1,`thead`,1)(2,`tr`),nh(3,`th`,2),Zc()(),bi(4,`tbody`,3),ch(`selectedValueChange`,function(l){return i._yearSelected(l)})(`activeDateChange`,function(l){return i._updateActiveDate(l)})(`keyup`,function(l){return i._handleCalendarBodyKeyup(l)})(`keydown`,function(l){return i._handleCalendarBodyKeydown(l)}),Zc()()),e&2&&(Uv(4),th(`rows`,i._years())(`todayValue`,i._todayYear())(`startValue`,i._selectedYear())(`endValue`,i._selectedYear())(`numCols`,4)(`cellAspectRatio`,4/7)(`activeCell`,i._getActiveCell()))},dependencies:[Dt],encapsulation:2})}return a})();function Ri(a,n,t,e,i){let r=a.getYear(n),l=a.getYear(t),g=Fi(a,e,i);return Math.floor((r-g)/j)===Math.floor((l-g)/j)}function Pt(a,n,t,e){return un(a.getYear(n)-Fi(a,t,e),j)}function Fi(a,n,t){let e=0;return t?e=a.getYear(t)-j+1:n&&(e=a.getYear(n)),e}function un(a,n){return(a%n+n)%n}var Li=(()=>{class a{_changeDetectorRef=T(VF);_dateFormats=T(rt,{optional:!0});_dateAdapter=T(L,{optional:!0});_dir=T(tt,{optional:!0});_rerenderSubscription=Q.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(t){let e=this._activeDate,i=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(t))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(i,this.minDate,this.maxDate),this._dateAdapter.getYear(e)!==this._dateAdapter.getYear(this._activeDate)&&this._init()}_activeDate;get selected(){return this._selected}set selected(t){t instanceof Y?this._selected=t:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(t)),this._setSelectedMonth(t)}_selected=null;get minDate(){return this._minDate}set minDate(t){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(t))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(t){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(t))}_maxDate=null;dateFilter;dateClass;selectedChange=new qe$1;monthSelected=new qe$1;activeDateChange=new qe$1;_matCalendarBody;_months=zo([]);_yearLabel=zo(``);_todayMonth=zo(null);_selectedMonth=zo(null);constructor(){this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(Pg(null)).subscribe(()=>this._init())}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_monthSelected(t){let e=t.value,i=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,1);this.monthSelected.emit(i);let r=this._getDateFromMonth(e);this.selectedChange.emit(r)}_updateActiveDate(t){let e=t.value,i=this._activeDate;this.activeDate=this._getDateFromMonth(e),this._dateAdapter.compareDate(i,this.activeDate)&&this.activeDateChange.emit(this.activeDate)}_handleCalendarBodyKeydown(t){let e=this._activeDate,i=this._isRtl();switch(t.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,i?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,i?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,-4);break;case 40:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,4);break;case 36:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,-this._dateAdapter.getMonth(this._activeDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,11-this._dateAdapter.getMonth(this._activeDate));break;case 33:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,t.altKey?-10:-1);break;case 34:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,t.altKey?10:1);break;case 13:case 32:this._selectionKeyPressed=!0;break;default:return}this._dateAdapter.compareDate(e,this.activeDate)&&(this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked()),t.preventDefault()}_handleCalendarBodyKeyup(t){(t.keyCode===32||t.keyCode===13)&&(this._selectionKeyPressed&&this._monthSelected({value:this._dateAdapter.getMonth(this._activeDate),event:t}),this._selectionKeyPressed=!1)}_init(){this._setSelectedMonth(this.selected),this._todayMonth.set(this._getMonthInCurrentYear(this._dateAdapter.today())),this._yearLabel.set(this._dateAdapter.getYearName(this.activeDate));let t=this._dateAdapter.getMonthNames(`short`);this._months.set([[0,1,2,3],[4,5,6,7],[8,9,10,11]].map(e=>e.map(i=>this._createCellForMonth(i,t[i])))),this._changeDetectorRef.markForCheck()}_focusActiveCell(){this._matCalendarBody._focusActiveCell()}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_getMonthInCurrentYear(t){return t&&this._dateAdapter.getYear(t)==this._dateAdapter.getYear(this.activeDate)?this._dateAdapter.getMonth(t):null}_getDateFromMonth(t){let e=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),t,1),i=this._dateAdapter.getNumDaysInMonth(e);return this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),t,Math.min(this._dateAdapter.getDate(this.activeDate),i))}_createCellForMonth(t,e){let i=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),t,1),r=this._dateAdapter.format(i,this._dateFormats.display.monthYearA11yLabel),l=this.dateClass?this.dateClass(i,`year`):void 0;return new Bt(t,e.toLocaleUpperCase(),r,this._shouldEnableMonth(t),l)}_shouldEnableMonth(t){let e=this._dateAdapter.getYear(this.activeDate);if(t==null||this._isYearAndMonthAfterMaxDate(e,t)||this._isYearAndMonthBeforeMinDate(e,t))return!1;if(!this.dateFilter)return!0;let i=this._dateAdapter.createDate(e,t,1);for(let r=i;this._dateAdapter.getMonth(r)==t;r=this._dateAdapter.addCalendarDays(r,1))if(this.dateFilter(r))return!0;return!1}_isYearAndMonthAfterMaxDate(t,e){if(this.maxDate){let i=this._dateAdapter.getYear(this.maxDate),r=this._dateAdapter.getMonth(this.maxDate);return t>i||t===i&&e>r}return!1}_isYearAndMonthBeforeMinDate(t,e){if(this.minDate){let i=this._dateAdapter.getYear(this.minDate),r=this._dateAdapter.getMonth(this.minDate);return t<i||t===i&&e<r}return!1}_isRtl(){return this._dir&&this._dir.value===`rtl`}_setSelectedMonth(t){t instanceof Y?this._selectedMonth.set(this._getMonthInCurrentYear(t.start)||this._getMonthInCurrentYear(t.end)):this._selectedMonth.set(this._getMonthInCurrentYear(t))}static ɵfac=function(e){return new(e||a)};static ɵcmp=vI({type:a,selectors:[[`mat-year-view`]],viewQuery:function(e,i){if(e&1&&fh(Dt,5),e&2){let r;OD(r=kD())&&(i._matCalendarBody=r.first)}},inputs:{activeDate:`activeDate`,selected:`selected`,minDate:`minDate`,maxDate:`maxDate`,dateFilter:`dateFilter`,dateClass:`dateClass`},outputs:{selectedChange:`selectedChange`,monthSelected:`monthSelected`,activeDateChange:`activeDateChange`},exportAs:[`matYearView`],decls:5,vars:9,consts:[[`role`,`grid`,1,`mat-calendar-table`],[`aria-hidden`,`true`,1,`mat-calendar-table-header`],[`colspan`,`4`,1,`mat-calendar-table-header-divider`],[`mat-calendar-body`,``,3,`selectedValueChange`,`activeDateChange`,`keyup`,`keydown`,`label`,`rows`,`todayValue`,`startValue`,`endValue`,`labelMinRequiredCells`,`numCols`,`cellAspectRatio`,`activeCell`]],template:function(e,i){e&1&&(bi(0,`table`,0)(1,`thead`,1)(2,`tr`),nh(3,`th`,2),Zc()(),bi(4,`tbody`,3),ch(`selectedValueChange`,function(l){return i._monthSelected(l)})(`activeDateChange`,function(l){return i._updateActiveDate(l)})(`keyup`,function(l){return i._handleCalendarBodyKeyup(l)})(`keydown`,function(l){return i._handleCalendarBodyKeydown(l)}),Zc()()),e&2&&(Uv(4),th(`label`,i._yearLabel())(`rows`,i._months())(`todayValue`,i._todayMonth())(`startValue`,i._selectedMonth())(`endValue`,i._selectedMonth())(`labelMinRequiredCells`,2)(`numCols`,4)(`cellAspectRatio`,4/7)(`activeCell`,i._dateAdapter.getMonth(i.activeDate)))},dependencies:[Dt],encapsulation:2})}return a})();var _n=(()=>{class a{_intl=T(Ct);calendar=T(jt);_dateAdapter=T(L,{optional:!0});_dateFormats=T(rt,{optional:!0});_periodButtonText;_periodButtonDescription;_periodButtonLabel;_prevButtonLabel;_nextButtonLabel;constructor(){T(P).load(_e);let t=T(VF);this._updateLabels(),this.calendar.stateChanges.subscribe(()=>{this._updateLabels(),t.markForCheck()})}get periodButtonText(){return this._periodButtonText}get periodButtonDescription(){return this._periodButtonDescription}get periodButtonLabel(){return this._periodButtonLabel}get prevButtonLabel(){return this._prevButtonLabel}get nextButtonLabel(){return this._nextButtonLabel}currentPeriodClicked(){this.calendar.currentView=this.calendar.currentView==`month`?`multi-year`:`month`}previousClicked(){this.previousEnabled()&&(this.calendar.activeDate=this.calendar.currentView==`month`?this._dateAdapter.addCalendarMonths(this.calendar.activeDate,-1):this._dateAdapter.addCalendarYears(this.calendar.activeDate,this.calendar.currentView==`year`?-1:-j))}nextClicked(){this.nextEnabled()&&(this.calendar.activeDate=this.calendar.currentView==`month`?this._dateAdapter.addCalendarMonths(this.calendar.activeDate,1):this._dateAdapter.addCalendarYears(this.calendar.activeDate,this.calendar.currentView==`year`?1:j))}previousEnabled(){return this.calendar.minDate?!this.calendar.minDate||!this._isSameView(this.calendar.activeDate,this.calendar.minDate):!0}nextEnabled(){return!this.calendar.maxDate||!this._isSameView(this.calendar.activeDate,this.calendar.maxDate)}_updateLabels(){let t=this.calendar,e=this._intl,i=this._dateAdapter;t.currentView===`month`?(this._periodButtonText=i.format(t.activeDate,this._dateFormats.display.monthYearLabel).toLocaleUpperCase(),this._periodButtonDescription=i.format(t.activeDate,this._dateFormats.display.monthYearLabel).toLocaleUpperCase(),this._periodButtonLabel=e.switchToMultiYearViewLabel,this._prevButtonLabel=e.prevMonthLabel,this._nextButtonLabel=e.nextMonthLabel):t.currentView===`year`?(this._periodButtonText=i.getYearName(t.activeDate),this._periodButtonDescription=i.getYearName(t.activeDate),this._periodButtonLabel=e.switchToMonthViewLabel,this._prevButtonLabel=e.prevYearLabel,this._nextButtonLabel=e.nextYearLabel):(this._periodButtonText=e.formatYearRange(...this._formatMinAndMaxYearLabels()),this._periodButtonDescription=e.formatYearRangeLabel(...this._formatMinAndMaxYearLabels()),this._periodButtonLabel=e.switchToMonthViewLabel,this._prevButtonLabel=e.prevMultiYearLabel,this._nextButtonLabel=e.nextMultiYearLabel)}_isSameView(t,e){return this.calendar.currentView==`month`?this._dateAdapter.getYear(t)==this._dateAdapter.getYear(e)&&this._dateAdapter.getMonth(t)==this._dateAdapter.getMonth(e):this.calendar.currentView==`year`?this._dateAdapter.getYear(t)==this._dateAdapter.getYear(e):Ri(this._dateAdapter,t,e,this.calendar.minDate,this.calendar.maxDate)}_formatMinAndMaxYearLabels(){let e=this._dateAdapter.getYear(this.calendar.activeDate)-Pt(this._dateAdapter,this.calendar.activeDate,this.calendar.minDate,this.calendar.maxDate),i=e+j-1;return[this._dateAdapter.getYearName(this._dateAdapter.createDate(e,0,1)),this._dateAdapter.getYearName(this._dateAdapter.createDate(i,0,1))]}_periodButtonLabelId=T(Me).getId(`mat-calendar-period-label-`);static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){return vI({type:a,selectors:[[`mat-calendar-header`]],exportAs:[`matCalendarHeader`],ngContentSelectors:[`*`],decls:17,vars:13,consts:[[1,`mat-calendar-header`],[1,`mat-calendar-controls`],[`aria-live`,`polite`,1,`cdk-visually-hidden`,3,`id`],[`matButton`,``,`type`,`button`,1,`mat-calendar-period-button`,3,`click`],[`aria-hidden`,`true`],[`viewBox`,`0 0 10 5`,`focusable`,`false`,`aria-hidden`,`true`,1,`mat-calendar-arrow`],[`points`,`0,0 5,5 10,0`],[1,`mat-calendar-spacer`],[`matIconButton`,``,`type`,`button`,`disabledInteractive`,``,1,`mat-calendar-previous-button`,3,`click`,`disabled`,`matTooltip`],[`viewBox`,`0 0 24 24`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z`],[`matIconButton`,``,`type`,`button`,`disabledInteractive`,``,1,`mat-calendar-next-button`,3,`click`,`disabled`,`matTooltip`],[`d`,`M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z`]],template:function(i,r){i&1&&(xD(),bi(0,`div`,0)(1,`div`,1)(2,`span`,2),ow(3),Zc(),bi(4,`button`,3),ch(`click`,function(){return r.currentPeriodClicked()}),bi(5,`span`,4),ow(6),Zc(),Fu(),bi(7,`svg`,5),nh(8,`polygon`,6),Zc()(),ju(),nh(9,`div`,7),AD(10),bi(11,`button`,8),ch(`click`,function(){return r.previousClicked()}),Fu(),bi(12,`svg`,9),nh(13,`path`,10),Zc()(),ju(),bi(14,`button`,11),ch(`click`,function(){return r.nextClicked()}),Fu(),bi(15,`svg`,9),nh(16,`path`,12),Zc()()()()),i&2&&(Uv(2),th(`id`,r._periodButtonLabelId),Uv(),Ch(r.periodButtonDescription),Uv(),eh(`aria-label`,r.periodButtonLabel)(`aria-describedby`,r._periodButtonLabelId),Uv(2),Ch(r.periodButtonText),Uv(),vh(`mat-calendar-invert`,r.calendar.currentView!==`month`),Uv(4),th(`disabled`,!r.previousEnabled())(`matTooltip`,r.prevButtonLabel),eh(`aria-label`,r.prevButtonLabel),Uv(3),th(`disabled`,!r.nextEnabled())(`matTooltip`,r.nextButtonLabel),eh(`aria-label`,r.nextButtonLabel))},dependencies:[et,O$1,It],encapsulation:2})})()}return a})();var jt=(()=>{class a{_dateAdapter=T(L,{optional:!0});_dateFormats=T(rt,{optional:!0});_changeDetectorRef=T(VF);_elementRef=T(Or);headerComponent;_calendarHeaderPortal;_intlChanges;_moveFocusOnNextTick=!1;get startAt(){return this._startAt}set startAt(t){this._startAt=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(t))}_startAt=null;startView=`month`;get selected(){return this._selected}set selected(t){t instanceof Y?this._selected=t:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(t))}_selected=null;get minDate(){return this._minDate}set minDate(t){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(t))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(t){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(t))}_maxDate=null;dateFilter;dateClass;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;selectedChange=new qe$1;yearSelected=new qe$1;monthSelected=new qe$1;viewChanged=new qe$1(!0);_userSelection=new qe$1;_userDragDrop=new qe$1;monthView;yearView;multiYearView;get activeDate(){return this._clampedActiveDate}set activeDate(t){this._clampedActiveDate=this._dateAdapter.clampDate(t,this.minDate,this.maxDate),this.stateChanges.next(),this._changeDetectorRef.markForCheck()}_clampedActiveDate;get currentView(){return this._currentView}set currentView(t){let e=this._currentView!==t?t:null;this._currentView=t,this._moveFocusOnNextTick=!0,this._changeDetectorRef.markForCheck(),e&&(this.stateChanges.next(),this.viewChanged.emit(e))}_currentView;_activeDrag=null;stateChanges=new J;constructor(){this._intlChanges=T(Ct).changes.subscribe(()=>{this._changeDetectorRef.markForCheck(),this.stateChanges.next()})}ngAfterContentInit(){this._calendarHeaderPortal=new x(this.headerComponent||_n),this.activeDate=this.startAt||this._dateAdapter.today(),this._currentView=this.startView}ngAfterViewChecked(){this._moveFocusOnNextTick&&(this._moveFocusOnNextTick=!1,this.focusActiveCell())}ngOnDestroy(){this._intlChanges.unsubscribe(),this.stateChanges.complete()}ngOnChanges(t){let e=t.minDate&&!this._dateAdapter.sameDate(t.minDate.previousValue,t.minDate.currentValue)?t.minDate:void 0,i=t.maxDate&&!this._dateAdapter.sameDate(t.maxDate.previousValue,t.maxDate.currentValue)?t.maxDate:void 0,r=e||i||t.dateFilter;if(r&&!r.firstChange){let l=this._getCurrentViewComponent();l&&(this._elementRef.nativeElement.contains(le())&&(this._moveFocusOnNextTick=!0),this._changeDetectorRef.detectChanges(),l._init())}this.stateChanges.next()}focusActiveCell(){this._getCurrentViewComponent()?._focusActiveCell(!1)}updateTodaysDate(){this._getCurrentViewComponent()?._init()}_dateSelected(t){let e=t.value;(this.selected instanceof Y||e&&!this._dateAdapter.sameDate(e,this.selected))&&this.selectedChange.emit(e),this._userSelection.emit(t)}_yearSelectedInMultiYearView(t){this.yearSelected.emit(t)}_monthSelectedInYearView(t){this.monthSelected.emit(t)}_goToDateInView(t,e){this.activeDate=t,this.currentView=e}_dragStarted(t){this._activeDrag=t}_dragEnded(t){this._activeDrag&&(t.value&&this._userDragDrop.emit(t),this._activeDrag=null)}_getCurrentViewComponent(){return this.monthView||this.yearView||this.multiYearView}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){function t(l,g){}function e(l,g){if(l&1){let o=_D();bi(0,`mat-month-view`,4),Mh(`activeDateChange`,function(s){Tu(o);let f=MD();return lw(f.activeDate,s)||(f.activeDate=s),_u(s)}),ch(`_userSelection`,function(s){Tu(o);let f=MD();return _u(f._dateSelected(s))})(`dragStarted`,function(s){Tu(o);let f=MD();return _u(f._dragStarted(s))})(`dragEnded`,function(s){Tu(o);let f=MD();return _u(f._dragEnded(s))}),Zc()}if(l&2){let o=MD();Nh(`activeDate`,o.activeDate),th(`selected`,o.selected)(`dateFilter`,o.dateFilter)(`maxDate`,o.maxDate)(`minDate`,o.minDate)(`dateClass`,o.dateClass)(`comparisonStart`,o.comparisonStart)(`comparisonEnd`,o.comparisonEnd)(`startDateAccessibleName`,o.startDateAccessibleName)(`endDateAccessibleName`,o.endDateAccessibleName)(`activeDrag`,o._activeDrag)}}function i(l,g){if(l&1){let o=_D();bi(0,`mat-year-view`,5),Mh(`activeDateChange`,function(s){Tu(o);let f=MD();return lw(f.activeDate,s)||(f.activeDate=s),_u(s)}),ch(`monthSelected`,function(s){Tu(o);let f=MD();return _u(f._monthSelectedInYearView(s))})(`selectedChange`,function(s){Tu(o);let f=MD();return _u(f._goToDateInView(s,`month`))}),Zc()}if(l&2){let o=MD();Nh(`activeDate`,o.activeDate),th(`selected`,o.selected)(`dateFilter`,o.dateFilter)(`maxDate`,o.maxDate)(`minDate`,o.minDate)(`dateClass`,o.dateClass)}}function r(l,g){if(l&1){let o=_D();bi(0,`mat-multi-year-view`,6),Mh(`activeDateChange`,function(s){Tu(o);let f=MD();return lw(f.activeDate,s)||(f.activeDate=s),_u(s)}),ch(`yearSelected`,function(s){Tu(o);let f=MD();return _u(f._yearSelectedInMultiYearView(s))})(`selectedChange`,function(s){Tu(o);let f=MD();return _u(f._goToDateInView(s,`year`))}),Zc()}if(l&2){let o=MD();Nh(`activeDate`,o.activeDate),th(`selected`,o.selected)(`dateFilter`,o.dateFilter)(`maxDate`,o.maxDate)(`minDate`,o.minDate)(`dateClass`,o.dateClass)}}return vI({type:a,selectors:[[`mat-calendar`]],viewQuery:function(g,o){if(g&1&&fh(Ti,5)(Li,5)(Oi,5),g&2){let _;OD(_=kD())&&(o.monthView=_.first),OD(_=kD())&&(o.yearView=_.first),OD(_=kD())&&(o.multiYearView=_.first)}},hostAttrs:[1,`mat-calendar`],inputs:{headerComponent:`headerComponent`,startAt:`startAt`,startView:`startView`,selected:`selected`,minDate:`minDate`,maxDate:`maxDate`,dateFilter:`dateFilter`,dateClass:`dateClass`,comparisonStart:`comparisonStart`,comparisonEnd:`comparisonEnd`,startDateAccessibleName:`startDateAccessibleName`,endDateAccessibleName:`endDateAccessibleName`},outputs:{selectedChange:`selectedChange`,yearSelected:`yearSelected`,monthSelected:`monthSelected`,viewChanged:`viewChanged`,_userSelection:`_userSelection`,_userDragDrop:`_userDragDrop`},exportAs:[`matCalendar`],features:[gw([hn]),Gm],decls:5,vars:2,consts:[[3,`cdkPortalOutlet`],[`cdkMonitorSubtreeFocus`,``,`tabindex`,`-1`,1,`mat-calendar-content`],[3,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`,`comparisonStart`,`comparisonEnd`,`startDateAccessibleName`,`endDateAccessibleName`,`activeDrag`],[3,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`],[3,`activeDateChange`,`_userSelection`,`dragStarted`,`dragEnded`,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`,`comparisonStart`,`comparisonEnd`,`startDateAccessibleName`,`endDateAccessibleName`,`activeDrag`],[3,`activeDateChange`,`monthSelected`,`selectedChange`,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`],[3,`activeDateChange`,`yearSelected`,`selectedChange`,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`]],template:function(g,o){if(g&1&&(Up(0,t,0,0,`ng-template`,0),bi(1,`div`,1),hD(2,e,1,11,`mat-month-view`,2)(3,i,1,6,`mat-year-view`,3)(4,r,1,6,`mat-multi-year-view`,3),Zc()),g&2){let _;th(`cdkPortalOutlet`,o._calendarHeaderPortal),Uv(2),mD((_=o.currentView)===`month`?2:_===`year`?3:_===`multi-year`?4:-1)}},dependencies:[K$1,Tt,Ti,Li,Oi],styles:[`.mat-calendar {
  display: block;
  line-height: normal;
  font-family: var(--%NS%mat-datepicker-calendar-text-font, var(--%NS%mat-sys-body-medium-font));
  font-size: var(--%NS%mat-datepicker-calendar-text-size, var(--%NS%mat-sys-body-medium-size));
}

.mat-calendar-header {
  padding: 8px 8px 0 8px;
}

.mat-calendar-content {
  padding: 0 8px 8px 8px;
  outline: none;
}

.mat-calendar-controls {
  display: flex;
  align-items: center;
  margin: 5% calc(4.7142857143% - 16px);
}

.mat-calendar-spacer {
  flex: 1 1 auto;
}

button.mat-calendar-period-button {
  min-width: 0;
  margin: 0 8px;
  font-size: var(--%NS%mat-datepicker-calendar-period-button-text-size, var(--%NS%mat-sys-title-small-size));
  font-weight: var(--%NS%mat-datepicker-calendar-period-button-text-weight, var(--%NS%mat-sys-title-small-weight));
  --%NS%mat-button-text-label-text-color: var(--%NS%mat-datepicker-calendar-period-button-text-color, var(--%NS%mat-sys-on-surface-variant));
}

.mat-calendar-arrow {
  display: inline-block;
  width: 10px;
  height: 5px;
  margin: 0 0 0 5px;
  vertical-align: middle;
  fill: var(--%NS%mat-datepicker-calendar-period-button-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-calendar-arrow.mat-calendar-invert {
  transform: rotate(180deg);
}
[dir=rtl] .mat-calendar-arrow {
  margin: 0 5px 0 0;
}
@media (forced-colors: active) {
  .mat-calendar-arrow {
    fill: CanvasText;
  }
}

.mat-datepicker-content .mat-calendar-previous-button:not(.mat-mdc-button-disabled),
.mat-datepicker-content .mat-calendar-next-button:not(.mat-mdc-button-disabled) {
  color: var(--%NS%mat-datepicker-calendar-navigation-button-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
[dir=rtl] .mat-calendar-previous-button,
[dir=rtl] .mat-calendar-next-button {
  transform: rotate(180deg);
}

.mat-calendar-table {
  border-spacing: 0;
  border-collapse: collapse;
  width: 100%;
}

.mat-calendar-table-header th {
  text-align: center;
  padding: 0 0 8px 0;
  color: var(--%NS%mat-datepicker-calendar-header-text-color, var(--%NS%mat-sys-on-surface-variant));
  font-size: var(--%NS%mat-datepicker-calendar-header-text-size, var(--%NS%mat-sys-title-small-size));
  font-weight: var(--%NS%mat-datepicker-calendar-header-text-weight, var(--%NS%mat-sys-title-small-weight));
}

.mat-calendar-table-header-divider {
  position: relative;
  height: 1px;
}
.mat-calendar-table-header-divider::after {
  content: "";
  position: absolute;
  top: 0;
  left: -8px;
  right: -8px;
  height: 1px;
  background: var(--%NS%mat-datepicker-calendar-header-divider-color, transparent);
}

.mat-calendar-body-cell-content::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-calendar-body-cell:focus-visible .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return a})();var qe=(a,n=2)=>String(a).padStart(n,`0`);var zi=`2023-01-01`;var Pi={parse:{dateInput:null},display:{dateInput:`DD.MM.YYYY`,monthYearLabel:`MMMM YYYY`,dateA11yLabel:`D MMMM YYYY`,monthYearA11yLabel:`MMMM YYYY`}};var St=class a extends L{context=zo(null);getYear(n){return Number(n.slice(0,4))}getMonth(n){return Number(n.slice(5,7))-1}getDate(n){return Number(n.slice(8))}getDayOfWeek(n){return Xa(n)}getMonthNames(n){return Array.from({length:12},(t,e)=>this.format(this.createDate(2023,e,1),n===`long`?`MMMM`:`MMM`))}getDateNames(){return Array.from({length:31},(n,t)=>String(t+1))}getDayOfWeekNames(n){return Array.from({length:7},(t,e)=>this.format(U(zi,e,`day`),n===`long`?`dddd`:`dd`))}getYearName(n){return n.slice(0,4)}getFirstDayOfWeek(){return this.context()?.firstDayOfWeek===`sunday`?0:1}getNumDaysInMonth(n){return this.getDate(Qa(n,`month`))}clone(n){return n}createDate(n,t,e){return`${qe(n,4)}-${qe(t+1)}-${qe(e)}`}today(){let n=this.context();return n?ie(n.referenceInstant,n.timezone):zi}parse(n){return this.isDateInstance(n)?n:null}format(n,t){return ee(n,t,this.context()?.locale)}addCalendarYears(n,t){return U(n,t,`year`)}addCalendarMonths(n,t){return U(n,t,`month`)}addCalendarDays(n,t){return U(n,t,`day`)}toIso8601(n){return n}isDateInstance(n){return typeof n==`string`&&qa(n)}isValid(n){return qa(n)}invalid(){return``}static ɵfac=(()=>{let n;return function(e){return(n||(n=uy(a)))(e||a)}})();static ɵprov=le$1({token:a,factory:a.ɵfac})};var xn=[`field`];function kn(a,n){if(a&1){let t=_D();bi(0,`div`,8)(1,`mat-calendar`,9),ch(`selectedChange`,function(i){Tu(t);let r=MD();return _u(r.choose(i))}),Zc(),bi(2,`button`,10),ch(`click`,function(){Tu(t);let i=MD();return _u(i.apply())}),ow(3),Zc()()}if(a&2){let t=MD();th(`id`,t.controlId()+`-dialog`),eh(`aria-label`,t.text(`CALENDAR.SELECT_DATE`)),Uv(),th(`startAt`,t.selected().start)(`selected`,t.selected()),Uv(2),Ch(t.text(`CALENDAR.APPLY`))}}var xe=a=>new Y(a?.firstDate??null,a?.lastDate??null);var Bi=class a{controlId=RF.required();context=RF.required();mode=RF.required();value=RF.required();error=RF(``);valueChange=AF();formatter=T(p$1);adapter=T(St);field=kF.required(`field`);material=kF.required(We$1);calendar=kF(jt);opened=zo(!1);draft=Rw(()=>_(this.mode(),this.value(),this.context()).range);selected=xw(()=>xe(this.draft()));display=xw(()=>{let n=this.value()?.range,t=n?.firstDate,e=n?.lastDate??t,i=this.context().dateFormat===`american`?`MM.DD.YYYY`:`DD.MM.YYYY`;return t&&e?`${ee(t,i)} \u2013 ${ee(e,i)}`:``});constructor(){UF(()=>this.calendar()?.focusActiveCell()),Zu(()=>{let t=this.material();t.errorState=!!this.error(),t.stateChanges.next()});let n=T(Ct);Zu(()=>{this.adapter.context.set(this.context());let t=this.text(`K1_ACCESSIBILITY.PREVIOUS_YEAR`),e=this.text(`K1_ACCESSIBILITY.NEXT_YEAR`),i=this.text(`CALENDAR.SELECT_DATE`);Object.assign(n,{calendarLabel:this.text(`K1_ACCESSIBILITY.CALENDAR`),prevMonthLabel:this.text(`K1_ACCESSIBILITY.PREVIOUS_MONTH`),nextMonthLabel:this.text(`K1_ACCESSIBILITY.NEXT_MONTH`),prevYearLabel:t,nextYearLabel:e,prevMultiYearLabel:`${t} (\u221224)`,nextMultiYearLabel:`${e} (+24)`,switchToMonthViewLabel:i,switchToMultiYearViewLabel:i})})}text(n){return this.formatter.format(n,{},this.context().locale)}open(n){n?.preventDefault(),this.opened.set(!0)}close(n){this.opened()&&(this.opened.set(!1),n&&this.field().nativeElement.focus())}apply(){let n=this.draft();n&&!this.given(n)&&this.valueChange.emit({range:n}),this.close(!0)}choose(n){if(n===null){this.close(!0);return}let t=this.selected(),{start:e,end:i}=this.selectionFinished(n,t),r={firstDate:e,lastDate:i};e===t.start&&i===t.end&&this.given(r)||(this.draft.set(r),this.valueChange.emit({range:r}))}given({firstDate:n,lastDate:t}){let e=this.value()?.range;return!!e&&e.firstDate===n&&(e.lastDate??null)===t}selectionFinished(n,t){if(n===null)return t;let e={range:{firstDate:t.start,lastDate:t.end}},i=this.mode();return xe((i===`RANGE_MONTH`?O(i,e,n):p(i,e,n,this.context())).range)}createPreview(n,t){let e=this.mode();if(n===null)return xe();if(e===`RANGE`)return t.start&&!t.end?this.selectionFinished(n,t):xe();let i=e===`RANGE_WEEK`?`week`:`month`,r=this.context().firstDayOfWeek;return new Y(ba(n,i,r),Qa(n,i,r))}static ɵfac=function(t){return new(t||a)};static ɵcmp=vI({type:a,selectors:[[`un-date-range`]],viewQuery:function(t,e){t&1&&hh(e.field,xn,5)(e.material,We$1,5)(e.calendar,jt,5),t&2&&LD(3)},inputs:{controlId:[1,`controlId`],context:[1,`context`],mode:[1,`mode`],value:[1,`value`],error:[1,`error`]},outputs:{valueChange:`valueChange`},features:[gw([{provide:g,useValue:K},p$1,Ct,St,{provide:L,useExisting:St},{provide:rt,useValue:Pi},{provide:$e,useExisting:_o(()=>a)}])],decls:9,vars:12,consts:[[`origin`,`cdkOverlayOrigin`],[`field`,``],[`cdkOverlayOrigin`,``,`appearance`,`outline`,`subscriptSizing`,`dynamic`,3,`click`],[`matInput`,``,`type`,`text`,`role`,`combobox`,`readonly`,``,`aria-haspopup`,`dialog`,1,`value`,3,`keydown.enter`,`keydown.space`,`keydown.arrowdown`,`keydown.escape`,`id`,`value`,`placeholder`],[`matSuffix`,``,1,`suffix`],[`unIcon`,`arrow_drop_down`,1,`arrow`],[`role`,`alert`],[`cdkConnectedOverlay`,``,3,`overlayOutsideClick`,`overlayKeydown`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayOpen`,`cdkConnectedOverlayPush`,`cdkConnectedOverlayOffsetY`,`cdkConnectedOverlayDisableClose`],[`role`,`dialog`,`cdkTrapFocus`,``,1,`panel`,3,`id`],[3,`selectedChange`,`startAt`,`selected`],[`matButton`,`filled`,`type`,`button`,1,`un-mat-square`,`apply`,3,`click`]],template:function(t,e){if(t&1){let i=_D();bi(0,`mat-form-field`,2,0),ch(`click`,function(){return e.open()}),bi(2,`input`,3,1),ch(`keydown.enter`,function(l){return e.open(l)})(`keydown.space`,function(l){return e.open(l)})(`keydown.arrowdown`,function(l){return e.open(l)})(`keydown.escape`,function(){return e.close(!0)}),Zc(),bi(4,`span`,4),nh(5,`mat-icon`,5),Zc(),bi(6,`mat-error`,6),ow(7),Zc()(),Up(8,kn,4,5,`ng-template`,7),ch(`overlayOutsideClick`,function(l){Tu(i);let g=PD(1);return _u(g.elementRef.nativeElement.contains(l.target)||e.close(!1))})(`overlayKeydown`,function(l){return l.key===`Escape`&&e.close(!0)})}if(t&2){let i=PD(1);Uv(2),th(`id`,e.controlId())(`value`,e.display())(`placeholder`,e.text(`CALENDAR.SELECT_DATE`)),eh(`aria-label`,e.text(`CALENDAR.SELECT_DATE`))(`aria-expanded`,e.opened())(`aria-controls`,e.opened()?e.controlId()+`-dialog`:null),Uv(5),Ch(e.error()),Uv(),th(`cdkConnectedOverlayOrigin`,i)(`cdkConnectedOverlayOpen`,e.opened())(`cdkConnectedOverlayPush`,!0)(`cdkConnectedOverlayOffsetY`,4)(`cdkConnectedOverlayDisableClose`,!0)}},dependencies:[rn$1,on,et,jt,E,Ht,At,Bt$1,Xe,We$1,s,te,Qt,et$1],styles:[`[_nghost-%COMP%]{display:block;min-width:0;--%NS%mat-form-field-error-text-color: var(--%NS%mat-sys-on-error-container)}mat-form-field[_ngcontent-%COMP%]{display:flex;cursor:pointer}[data-theme="light"][_nghost-%COMP%], [data-theme="light"]   [_nghost-%COMP%]{--%NS%mat-form-field-outlined-input-text-placeholder-color: var(--%NS%mat-sys-on-surface)}.value[_ngcontent-%COMP%]{text-overflow:ellipsis;cursor:pointer}.suffix[_ngcontent-%COMP%]{display:flex;margin:0 12px}.panel[_ngcontent-%COMP%]{display:flex;box-sizing:border-box;width:296px;max-height:calc(100dvh - 16px);flex-direction:column;overflow-y:auto;padding-bottom:16px;border:1px solid var(--%NS%mat-sys-outline-variant);border-radius:var(--%NS%mat-sys-corner-small);background:var(--%NS%mat-sys-surface-container-lowest);box-shadow:var(--%NS%mat-sys-level2)}mat-calendar[_ngcontent-%COMP%]{flex:none;--%NS%mat-datepicker-calendar-header-text-color: var(--%NS%mat-sys-on-surface);--%NS%mat-datepicker-calendar-period-button-text-color: var(--%NS%mat-sys-on-surface);--%NS%mat-datepicker-calendar-period-button-icon-color: var(--%NS%mat-sys-on-surface);--%NS%mat-icon-button-icon-color: var(--%NS%mat-sys-on-surface)}.apply[_ngcontent-%COMP%]{flex:none;align-self:flex-end;margin-right:16px}`]})};var Hi=new A(`ListOption`);var Cn=(()=>{class a{_elementRef=T(Or);static ɵfac=function(e){return new(e||a)};static ɵdir=bI({type:a,selectors:[[``,`matListItemTitle`,``]],hostAttrs:[1,`mat-mdc-list-item-title`,`mdc-list-item__primary-text`]})}return a})();var Sn=(()=>{class a{_elementRef=T(Or);static ɵfac=function(e){return new(e||a)};static ɵdir=bI({type:a,selectors:[[``,`matListItemLine`,``]],hostAttrs:[1,`mat-mdc-list-item-line`,`mdc-list-item__secondary-text`]})}return a})();var ji=(()=>{class a{_listOption=T(Hi,{optional:!0});_isAlignedAtStart(){return!this._listOption||this._listOption?._getTogglePosition()===`after`}static ɵfac=function(e){return new(e||a)};static ɵdir=bI({type:a,hostVars:4,hostBindings:function(e,i){e&2&&vh(`mdc-list-item__start`,i._isAlignedAtStart())(`mdc-list-item__end`,!i._isAlignedAtStart())}})}return a})();var Mn=(()=>{class a extends ji{static ɵfac=(()=>{let t;return function(i){return(t||(t=uy(a)))(i||a)}})();static ɵdir=bI({type:a,selectors:[[``,`matListItemAvatar`,``]],hostAttrs:[1,`mat-mdc-list-item-avatar`],features:[Bp]})}return a})();var An=(()=>{class a extends ji{static ɵfac=(()=>{let t;return function(i){return(t||(t=uy(a)))(i||a)}})();static ɵdir=bI({type:a,selectors:[[``,`matListItemIcon`,``]],hostAttrs:[1,`mat-mdc-list-item-icon`],features:[Bp]})}return a})();var Nn=new A(`MAT_LIST_CONFIG`);var Ge=(()=>{class a{_isNonInteractive=!0;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=ye$1(t)}_disableRipple=!1;get disabled(){return this._disabled()}set disabled(t){this._disabled.set(ye$1(t))}_disabled=zo(!1);_defaultOptions=T(Nn,{optional:!0});static ɵfac=function(e){return new(e||a)};static ɵdir=bI({type:a,hostVars:1,hostBindings:function(e,i){e&2&&eh(`aria-disabled`,i.disabled)},inputs:{disableRipple:`disableRipple`,disabled:`disabled`}})}return a})();var Yi=(()=>{class a{_elementRef=T(Or);_ngZone=T(ke);_listBase=T(Ge,{optional:!0});_platform=T(D);_hostElement;_isButtonElement;_noopAnimations=I();_avatars;_icons;set lines(t){this._explicitLines=he(t,null),this._updateItemLines(!1)}_explicitLines=null;get disableRipple(){return this.disabled||this._disableRipple||this._noopAnimations||!!this._listBase?.disableRipple}set disableRipple(t){this._disableRipple=ye$1(t)}_disableRipple=!1;get disabled(){return this._disabled()||!!this._listBase?.disabled}set disabled(t){this._disabled.set(ye$1(t))}_disabled=zo(!1);_subscriptions=new Q;_rippleRenderer=null;_hasUnscopedTextContent=!1;rippleConfig;get rippleDisabled(){return this.disableRipple||!!this.rippleConfig.disabled}constructor(){T(P).load($e$1);let t=T(L$1,{optional:!0});this.rippleConfig=t||{},this._hostElement=this._elementRef.nativeElement,this._isButtonElement=this._hostElement.nodeName.toLowerCase()===`button`,this._listBase&&!this._listBase._isNonInteractive&&this._initInteractiveListItem(),this._isButtonElement&&!this._hostElement.hasAttribute(`type`)&&this._hostElement.setAttribute(`type`,`button`)}ngAfterViewInit(){this._monitorProjectedLinesAndTitle(),this._updateItemLines(!0)}ngOnDestroy(){this._subscriptions.unsubscribe(),this._rippleRenderer!==null&&this._rippleRenderer._removeTriggerEvents()}_hasIconOrAvatar(){return!!(this._avatars.length||this._icons.length)}_initInteractiveListItem(){this._hostElement.classList.add(`mat-mdc-list-item-interactive`),this._rippleRenderer=new h(this,this._ngZone,this._hostElement,this._platform,T(ce)),this._rippleRenderer.setupTriggerEvents(this._hostElement)}_monitorProjectedLinesAndTitle(){this._ngZone.runOutsideAngular(()=>{this._subscriptions.add(wg(this._lines.changes,this._titles.changes).subscribe(()=>this._updateItemLines(!1)))})}_updateItemLines(t){if(!this._lines||!this._titles||!this._unscopedContent)return;t&&this._checkDomForUnscopedTextContent();let e=this._explicitLines??this._inferLinesFromContent(),i=this._unscopedContent.nativeElement;if(this._hostElement.classList.toggle(`mat-mdc-list-item-single-line`,e<=1),this._hostElement.classList.toggle(`mdc-list-item--with-one-line`,e<=1),this._hostElement.classList.toggle(`mdc-list-item--with-two-lines`,e===2),this._hostElement.classList.toggle(`mdc-list-item--with-three-lines`,e===3),this._hasUnscopedTextContent){let r=this._titles.length===0&&e===1;i.classList.toggle(`mdc-list-item__primary-text`,r),i.classList.toggle(`mdc-list-item__secondary-text`,!r)}else i.classList.remove(`mdc-list-item__primary-text`),i.classList.remove(`mdc-list-item__secondary-text`)}_inferLinesFromContent(){let t=this._titles.length+this._lines.length;return this._hasUnscopedTextContent&&(t+=1),t}_checkDomForUnscopedTextContent(){this._hasUnscopedTextContent=Array.from(this._unscopedContent.nativeElement.childNodes).filter(t=>t.nodeType!==t.COMMENT_NODE).some(t=>!!(t.textContent&&t.textContent.trim()))}static ɵfac=function(e){return new(e||a)};static ɵdir=bI({type:a,contentQueries:function(e,i,r){if(e&1&&dh(r,Mn,4)(r,An,4),e&2){let l;OD(l=kD())&&(i._avatars=l),OD(l=kD())&&(i._icons=l)}},hostVars:4,hostBindings:function(e,i){e&2&&(eh(`aria-disabled`,i.disabled)(`disabled`,i._isButtonElement&&i.disabled||null),vh(`mdc-list-item--disabled`,i.disabled))},inputs:{lines:`lines`,disableRipple:`disableRipple`,disabled:`disabled`}})}return a})();var Ki=new A(`SelectionList`);var We=(()=>{class a extends Yi{_selectionList=T(Ki);_changeDetectorRef=T(VF);_lines;_titles;_unscopedContent;selectedChange=new qe$1;togglePosition=`after`;get color(){return this._color||this._selectionList.color}set color(t){this._color=t}_color;get value(){return this._value}set value(t){this.selected&&t!==this.value&&this._inputsInitialized&&(this.selected=!1),this._value=t}_value;get selected(){return this._selectionList.selectedOptions.isSelected(this)}set selected(t){let e=ye$1(t);e!==this._selected&&(this._setSelected(e),(e||this._selectionList.multiple)&&this._selectionList._reportValueChange())}_selected=!1;_inputsInitialized=!1;ngOnInit(){let t=this._selectionList;t._value&&t._value.some(i=>t.compareWith(this._value,i))&&this._setSelected(!0);let e=this._selected;Promise.resolve().then(()=>{(this._selected||e)&&(this.selected=!0,this._changeDetectorRef.markForCheck())}),this._inputsInitialized=!0}ngOnDestroy(){super.ngOnDestroy(),this.selected&&Promise.resolve().then(()=>{this.selected=!1})}toggle(){this.selected=!this.selected}focus(){this._hostElement.focus()}getLabel(){return(this._titles?.get(0)?._elementRef.nativeElement||this._unscopedContent?.nativeElement)?.textContent||``}_hasCheckboxAt(t){return this._selectionList.multiple&&this._getTogglePosition()===t}_hasRadioAt(t){return!this._selectionList.multiple&&this._getTogglePosition()===t&&!this._selectionList.hideSingleSelectionIndicator}_hasIconsOrAvatarsAt(t){return this._hasProjected(`icons`,t)||this._hasProjected(`avatars`,t)}_hasProjected(t,e){return this._getTogglePosition()!==e&&(t===`avatars`?this._avatars.length!==0:this._icons.length!==0)}_handleBlur(){this._selectionList._onTouched()}_getTogglePosition(){return this.togglePosition||`after`}_setSelected(t){return t===this._selected?!1:(this._selected=t,t?this._selectionList.selectedOptions.select(this):this._selectionList.selectedOptions.deselect(this),this.selectedChange.emit(t),this._changeDetectorRef.markForCheck(),!0)}_markForCheck(){this._changeDetectorRef.markForCheck()}_toggleOnInteraction(){this.disabled||(this._selectionList.multiple?(this.selected=!this.selected,this._selectionList._emitChangeEvent([this])):this.selected||(this.selected=!0,this._selectionList._emitChangeEvent([this])))}_setTabindex(t){this._hostElement.setAttribute(`tabindex`,t+``)}_hasBothLeadingAndTrailing(){let t=this._hasProjected(`avatars`,`before`)||this._hasProjected(`icons`,`before`)||this._hasCheckboxAt(`before`)||this._hasRadioAt(`before`),e=this._hasProjected(`icons`,`after`)||this._hasProjected(`avatars`,`after`)||this._hasCheckboxAt(`after`)||this._hasRadioAt(`after`);return t&&e}static ɵfac=(()=>{let t;return function(i){return(t||(t=uy(a)))(i||a)}})();static ɵcmp=(function(){let t=[`unscopedContent`],e=[[[``,`matListItemTitle`,``]],[[``,`matListItemLine`,``]],`*`,[[`mat-divider`]],[[``,`matListItemAvatar`,``],[``,`matListItemIcon`,``]]],i=[`[matListItemTitle]`,`[matListItemLine]`,`*`,`mat-divider`,`[matListItemAvatar],[matListItemIcon]`];function r(b,C){b&1&&AD(0,4)}function l(b,C){if(b&1&&(bi(0,`div`,11),nh(1,`input`,12),bi(2,`div`,13),Fu(),bi(3,`svg`,14),nh(4,`path`,15),Zc(),ju(),nh(5,`div`,16),Zc()()),b&2){let h=MD();vh(`mdc-checkbox--disabled`,h.disabled),Uv(),th(`checked`,h.selected)(`disabled`,h.disabled)}}function g(b,C){if(b&1&&(bi(0,`div`,17),nh(1,`input`,18),bi(2,`div`,19),nh(3,`div`,20)(4,`div`,21),Zc()()),b&2){let h=MD();vh(`mdc-radio--disabled`,h.disabled),Uv(),th(`checked`,h.selected)(`disabled`,h.disabled)}}function o(b,C){}function _(b,C){if(b&1&&(bi(0,`span`,4),Up(1,o,0,0,`ng-template`,6),Zc()),b&2){MD();let h=PD(3);Uv(),th(`ngTemplateOutlet`,h)}}function s(b,C){}function f(b,C){if(b&1&&(bi(0,`span`,5),Up(1,s,0,0,`ng-template`,6),Zc()),b&2){MD();let h=PD(5);Uv(),th(`ngTemplateOutlet`,h)}}function H(b,C){}function D(b,C){if(b&1&&Up(0,H,0,0,`ng-template`,6),b&2){MD();let h=PD(1);th(`ngTemplateOutlet`,h)}}function Mt(b,C){}function qi(b,C){if(b&1&&(bi(0,`span`,9),Up(1,Mt,0,0,`ng-template`,6),Zc()),b&2){MD();let h=PD(3);Uv(),th(`ngTemplateOutlet`,h)}}function Gi(b,C){}function Ui(b,C){if(b&1&&(bi(0,`span`,9),Up(1,Gi,0,0,`ng-template`,6),Zc()),b&2){MD();let h=PD(5);Uv(),th(`ngTemplateOutlet`,h)}}function Wi(b,C){}function Qi(b,C){if(b&1&&Up(0,Wi,0,0,`ng-template`,6),b&2){MD();let h=PD(1);th(`ngTemplateOutlet`,h)}}return vI({type:a,selectors:[[`mat-list-option`]],contentQueries:function(C,h,tt){if(C&1&&dh(tt,Sn,5)(tt,Cn,5),C&2){let $t;OD($t=kD())&&(h._lines=$t),OD($t=kD())&&(h._titles=$t)}},viewQuery:function(C,h){if(C&1&&fh(t,5),C&2){let tt;OD(tt=kD())&&(h._unscopedContent=tt.first)}},hostAttrs:[`role`,`option`,1,`mat-mdc-list-item`,`mat-mdc-list-option`,`mdc-list-item`],hostVars:27,hostBindings:function(C,h){C&1&&ch(`blur`,function(){return h._handleBlur()})(`click`,function(){return h._toggleOnInteraction()}),C&2&&(eh(`aria-selected`,h.selected),vh(`mdc-list-item--selected`,h.selected&&!h._selectionList.multiple&&h._selectionList.hideSingleSelectionIndicator)(`mdc-list-item--with-leading-avatar`,h._hasProjected(`avatars`,`before`))(`mdc-list-item--with-leading-icon`,h._hasProjected(`icons`,`before`))(`mdc-list-item--with-trailing-icon`,h._hasProjected(`icons`,`after`))(`mat-mdc-list-option-with-trailing-avatar`,h._hasProjected(`avatars`,`after`))(`mdc-list-item--with-leading-checkbox`,h._hasCheckboxAt(`before`))(`mdc-list-item--with-trailing-checkbox`,h._hasCheckboxAt(`after`))(`mdc-list-item--with-leading-radio`,h._hasRadioAt(`before`))(`mdc-list-item--with-trailing-radio`,h._hasRadioAt(`after`))(`mat-mdc-list-item-both-leading-and-trailing`,h._hasBothLeadingAndTrailing())(`mat-accent`,h.color!==`primary`&&h.color!==`warn`)(`mat-warn`,h.color===`warn`)(`_mat-animation-noopable`,h._noopAnimations))},inputs:{togglePosition:`togglePosition`,color:`color`,value:`value`,selected:`selected`},outputs:{selectedChange:`selectedChange`},exportAs:[`matListOption`],features:[gw([{provide:Yi,useExisting:a},{provide:Hi,useExisting:a}]),Bp],ngContentSelectors:i,decls:20,vars:4,consts:[[`icons`,``],[`checkbox`,``],[`radio`,``],[`unscopedContent`,``],[1,`mdc-list-item__start`,`mat-mdc-list-option-checkbox-before`],[1,`mdc-list-item__start`,`mat-mdc-list-option-radio-before`],[3,`ngTemplateOutlet`],[1,`mdc-list-item__content`],[1,`mat-mdc-list-item-unscoped-content`,3,`cdkObserveContent`],[1,`mdc-list-item__end`],[1,`mat-focus-indicator`],[1,`mdc-checkbox`],[`type`,`checkbox`,1,`mdc-checkbox__native-control`,3,`checked`,`disabled`],[1,`mdc-checkbox__background`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-checkbox__checkmark`],[`fill`,`none`,`d`,`M1.73,12.91 8.1,19.28 22.79,4.59`,1,`mdc-checkbox__checkmark-path`],[1,`mdc-checkbox__mixedmark`],[1,`mdc-radio`],[`type`,`radio`,1,`mdc-radio__native-control`,3,`checked`,`disabled`],[1,`mdc-radio__background`],[1,`mdc-radio__outer-circle`],[1,`mdc-radio__inner-circle`]],template:function(C,h){C&1&&(xD(e),Up(0,r,1,0,`ng-template`,null,0,Tw)(2,l,6,4,`ng-template`,null,1,Tw)(4,g,5,4,`ng-template`,null,2,Tw),hD(6,_,2,1,`span`,4)(7,f,2,1,`span`,5),hD(8,D,1,1,null,6),bi(9,`span`,7),AD(10),AD(11,1),bi(12,`span`,8,3),ch(`cdkObserveContent`,function(){return h._updateItemLines(!0)}),AD(14,2),Zc()(),hD(15,qi,2,1,`span`,9)(16,Ui,2,1,`span`,9),hD(17,Qi,1,1,null,6),AD(18,3),nh(19,`div`,10)),C&2&&(Uv(6),mD(h._hasCheckboxAt(`before`)?6:h._hasRadioAt(`before`)?7:-1),Uv(2),mD(h._hasIconsOrAvatarsAt(`before`)?8:-1),Uv(7),mD(h._hasCheckboxAt(`after`)?15:h._hasRadioAt(`after`)?16:-1),Uv(2),mD(h._hasIconsOrAvatarsAt(`after`)?17:-1))},dependencies:[k,Wt],styles:[`.mat-mdc-list-option-with-trailing-avatar.mdc-list-item, [dir=rtl] .mat-mdc-list-option-with-trailing-avatar.mdc-list-item {
  padding-left: 0;
  padding-right: 0;
}
.mat-mdc-list-option-with-trailing-avatar .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 16px;
  width: 40px;
  height: 40px;
}
.mat-mdc-list-option-with-trailing-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mat-mdc-list-option-with-trailing-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}
.mat-mdc-list-option-with-trailing-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}
.mat-mdc-list-option-with-trailing-avatar .mdc-list-item__end {
  border-radius: 50%;
}

.mat-mdc-list-option .mdc-checkbox {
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
.mat-mdc-list-option .mdc-checkbox .mdc-checkbox__native-control {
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
.mat-mdc-list-option .mdc-checkbox--disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-list-option .mdc-checkbox__background {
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
.mat-mdc-list-option .mdc-checkbox__native-control:enabled:checked ~ .mdc-checkbox__background,
.mat-mdc-list-option .mdc-checkbox__native-control:enabled:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-selected-icon-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-checkbox-selected-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-list-option .mdc-checkbox--disabled .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-list-option .mdc-checkbox--disabled .mdc-checkbox__background {
    border-color: GrayText;
  }
}
.mat-mdc-list-option .mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
.mat-mdc-list-option .mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--%NS%mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}
@media (forced-colors: active) {
  .mat-mdc-list-option .mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
  .mat-mdc-list-option .mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
    border-color: GrayText;
  }
}
.mat-mdc-list-option .mdc-checkbox:hover > .mdc-checkbox__native-control:not(:checked) ~ .mdc-checkbox__background,
.mat-mdc-list-option .mdc-checkbox:hover > .mdc-checkbox__native-control:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-unselected-hover-icon-color, var(--%NS%mat-sys-on-surface));
  background-color: transparent;
}
.mat-mdc-list-option .mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mat-mdc-list-option .mdc-checkbox:hover > .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-selected-hover-icon-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-checkbox-selected-hover-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-list-option .mdc-checkbox__native-control:focus:focus:not(:checked) ~ .mdc-checkbox__background,
.mat-mdc-list-option .mdc-checkbox__native-control:focus:focus:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-unselected-focus-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-list-option .mdc-checkbox__native-control:focus:focus:checked ~ .mdc-checkbox__background,
.mat-mdc-list-option .mdc-checkbox__native-control:focus:focus:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-selected-focus-icon-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-checkbox-selected-focus-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-list-option .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
.mat-mdc-list-option .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
.mat-mdc-list-option .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-list-option .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
  .mat-mdc-list-option .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
  .mat-mdc-list-option .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
    border-color: GrayText;
  }
}
.mat-mdc-list-option .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mat-mdc-list-option .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--%NS%mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}
.mat-mdc-list-option .mdc-checkbox__checkmark {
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
  .mat-mdc-list-option .mdc-checkbox__checkmark {
    color: CanvasText;
  }
}
.mat-mdc-list-option .mdc-checkbox--disabled .mdc-checkbox__checkmark, .mat-mdc-list-option .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
  color: var(--%NS%mat-checkbox-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}
@media (forced-colors: active) {
  .mat-mdc-list-option .mdc-checkbox--disabled .mdc-checkbox__checkmark, .mat-mdc-list-option .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
    color: GrayText;
  }
}
.mat-mdc-list-option .mdc-checkbox__checkmark-path {
  transition: stroke-dashoffset 180ms cubic-bezier(0.4, 0, 0.6, 1);
  stroke: currentColor;
  stroke-width: 3.12px;
  stroke-dashoffset: 29.7833385;
  stroke-dasharray: 29.7833385;
}
.mat-mdc-list-option .mdc-checkbox__mixedmark {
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
  .mat-mdc-list-option .mdc-checkbox__mixedmark {
    margin: 0 1px;
  }
}
.mat-mdc-list-option .mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mat-mdc-list-option .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
  border-color: var(--%NS%mat-checkbox-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}
@media (forced-colors: active) {
  .mat-mdc-list-option .mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mat-mdc-list-option .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
    border-color: GrayText;
  }
}
.mat-mdc-list-option .mdc-checkbox--anim-unchecked-checked .mdc-checkbox__background,
.mat-mdc-list-option .mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__background,
.mat-mdc-list-option .mdc-checkbox--anim-checked-unchecked .mdc-checkbox__background,
.mat-mdc-list-option .mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__background {
  animation-duration: 180ms;
  animation-timing-function: linear;
}
.mat-mdc-list-option .mdc-checkbox--anim-unchecked-checked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-unchecked-checked-checkmark-path 180ms linear;
  transition: none;
}
.mat-mdc-list-option .mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-unchecked-indeterminate-mixedmark 90ms linear;
  transition: none;
}
.mat-mdc-list-option .mdc-checkbox--anim-checked-unchecked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-checked-unchecked-checkmark-path 90ms linear;
  transition: none;
}
.mat-mdc-list-option .mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__checkmark {
  animation: mdc-checkbox-checked-indeterminate-checkmark 90ms linear;
  transition: none;
}
.mat-mdc-list-option .mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-checked-indeterminate-mixedmark 90ms linear;
  transition: none;
}
.mat-mdc-list-option .mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__checkmark {
  animation: mdc-checkbox-indeterminate-checked-checkmark 500ms linear;
  transition: none;
}
.mat-mdc-list-option .mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-checked-mixedmark 500ms linear;
  transition: none;
}
.mat-mdc-list-option .mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-unchecked-mixedmark 300ms linear;
  transition: none;
}
.mat-mdc-list-option .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mat-mdc-list-option .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-list-option .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mat-mdc-list-option .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path {
  stroke-dashoffset: 0;
}
.mat-mdc-list-option .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transition: opacity 180ms cubic-bezier(0, 0, 0.2, 1), transform 180ms cubic-bezier(0, 0, 0.2, 1);
  opacity: 1;
}
.mat-mdc-list-option .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(-45deg);
}
.mat-mdc-list-option .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transform: rotate(45deg);
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-list-option .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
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
.mat-mdc-list-option .mdc-radio {
  display: inline-block;
  position: relative;
  flex: 0 0 auto;
  box-sizing: content-box;
  width: 20px;
  height: 20px;
  will-change: opacity, transform, border-color, color;
  padding: calc((var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
}
.mat-mdc-list-option .mdc-radio__background {
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  width: 20px;
  height: 20px;
}
.mat-mdc-list-option .mdc-radio__background::before {
  position: absolute;
  transform: scale(0, 0);
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
  content: "";
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  width: var(--%NS%mat-radio-state-layer-size, 40px);
  height: var(--%NS%mat-radio-state-layer-size, 40px);
  top: calc(-1 * (var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
  left: calc(-1 * (var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
}
.mat-mdc-list-option .mdc-radio__outer-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border-width: 2px;
  border-style: solid;
  border-radius: 50%;
  transition: border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-list-option .mdc-radio__inner-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  transform: scale(0);
  border-radius: 50%;
  transition: transform 90ms cubic-bezier(0.4, 0, 0.6, 1), background-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
@media (forced-colors: active) {
  .mat-mdc-list-option .mdc-radio__inner-circle {
    background-color: CanvasText !important;
  }
}
.mat-mdc-list-option .mdc-radio__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  top: 0;
  right: 0;
  left: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--%NS%mat-radio-state-layer-size, 40px);
  height: var(--%NS%mat-radio-state-layer-size, 40px);
}
.mat-mdc-list-option .mdc-radio__native-control:checked + .mdc-radio__background, .mat-mdc-list-option .mdc-radio__native-control:disabled + .mdc-radio__background {
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-list-option .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle, .mat-mdc-list-option .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-list-option .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle, .mat-mdc-list-option .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-list-option .mdc-radio__native-control:disabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-unselected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-list-option .mdc-radio__native-control:disabled + .mdc-radio__background {
  cursor: default;
}
.mat-mdc-list-option .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-list-option .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface, currentColor));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-list-option .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-list-option .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-list-option .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-list-option .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  transform: scale(0.5);
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-list-option._mat-animation-noopable .mdc-radio__background::before,
.mat-mdc-list-option._mat-animation-noopable .mdc-radio__outer-circle,
.mat-mdc-list-option._mat-animation-noopable .mdc-radio__inner-circle {
  transition: none !important;
}
.mat-mdc-list-option._mat-animation-noopable > .mdc-list-item__start > .mdc-checkbox > .mat-mdc-checkbox-touch-target,
.mat-mdc-list-option._mat-animation-noopable > .mdc-list-item__start > .mdc-checkbox > .mdc-checkbox__native-control,
.mat-mdc-list-option._mat-animation-noopable > .mdc-list-item__start > .mdc-checkbox > .mdc-checkbox__ripple,
.mat-mdc-list-option._mat-animation-noopable > .mdc-list-item__start > .mdc-checkbox > .mat-mdc-checkbox-ripple::before,
.mat-mdc-list-option._mat-animation-noopable > .mdc-list-item__start > .mdc-checkbox > .mdc-checkbox__background,
.mat-mdc-list-option._mat-animation-noopable > .mdc-list-item__start > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark,
.mat-mdc-list-option._mat-animation-noopable > .mdc-list-item__start > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mat-mdc-list-option._mat-animation-noopable > .mdc-list-item__start > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__mixedmark, .mat-mdc-list-option._mat-animation-noopable > .mdc-list-item__end > .mdc-checkbox > .mat-mdc-checkbox-touch-target,
.mat-mdc-list-option._mat-animation-noopable > .mdc-list-item__end > .mdc-checkbox > .mdc-checkbox__native-control,
.mat-mdc-list-option._mat-animation-noopable > .mdc-list-item__end > .mdc-checkbox > .mdc-checkbox__ripple,
.mat-mdc-list-option._mat-animation-noopable > .mdc-list-item__end > .mdc-checkbox > .mat-mdc-checkbox-ripple::before,
.mat-mdc-list-option._mat-animation-noopable > .mdc-list-item__end > .mdc-checkbox > .mdc-checkbox__background,
.mat-mdc-list-option._mat-animation-noopable > .mdc-list-item__end > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark,
.mat-mdc-list-option._mat-animation-noopable > .mdc-list-item__end > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mat-mdc-list-option._mat-animation-noopable > .mdc-list-item__end > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-list-option .mdc-checkbox__native-control, .mat-mdc-list-option .mdc-radio__native-control {
  display: none;
}

@media (forced-colors: active) {
  .mat-mdc-list-option.mdc-list-item--%NS%selected::after {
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
  .mat-mdc-list-option.mdc-list-item--selected [dir=rtl]::after {
    right: auto;
    left: 16px;
  }
}
`],encapsulation:2})})()}return a})();var In={provide:pe,useExisting:_o(()=>Kt),multi:!0};var Ue=class{source;options;constructor(n,t){this.source=n,this.options=t}};var Kt=(()=>{class a extends Ge{_element=T(Or);_ngZone=T(ke);_renderer=T(Ua);_initialized=!1;_keyManager;_listenerCleanups;_destroyed=new J;_isDestroyed=!1;_onChange=t=>{};_items;selectionChange=new qe$1;color=`accent`;compareWith=(t,e)=>t===e;get multiple(){return this._multiple}set multiple(t){let e=ye$1(t);e!==this._multiple&&(this._multiple=e,this.selectedOptions=new j$1(this._multiple,this.selectedOptions.selected))}_multiple=!0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(t){this._hideSingleSelectionIndicator=ye$1(t)}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;selectedOptions=new j$1(this._multiple);_value=null;_onTouched=()=>{};_changeDetectorRef=T(VF);constructor(){super(),this._isNonInteractive=!1}ngAfterViewInit(){this._initialized=!0,this._setupRovingTabindex(),this._ngZone.runOutsideAngular(()=>{this._listenerCleanups=[this._renderer.listen(this._element.nativeElement,`focusin`,this._handleFocusin),this._renderer.listen(this._element.nativeElement,`focusout`,this._handleFocusout)]}),this._value&&this._setOptionsFromValues(this._value),this._watchForSelectionChange()}ngOnChanges(t){let e=t.disabled,i=t.disableRipple,r=t.hideSingleSelectionIndicator;(i&&!i.firstChange||e&&!e.firstChange||r&&!r.firstChange)&&this._markOptionsForCheck()}ngOnDestroy(){this._keyManager?.destroy(),this._listenerCleanups?.forEach(t=>t()),this._destroyed.next(),this._destroyed.complete(),this._isDestroyed=!0}focus(t){this._element.nativeElement.focus(t)}selectAll(){return this._setAllOptionsSelected(!0)}deselectAll(){return this._setAllOptionsSelected(!1)}_reportValueChange(){if(this.options&&!this._isDestroyed){let t=this._getSelectedOptionValues();this._onChange(t),this._value=t}}_emitChangeEvent(t){this.selectionChange.emit(new Ue(this,t))}writeValue(t){this._value=t,this.options&&this._setOptionsFromValues(t||[])}setDisabledState(t){this.disabled=t,this._changeDetectorRef.markForCheck(),this._markOptionsForCheck()}get disabled(){return this._selectionListDisabled()}set disabled(t){this._selectionListDisabled.set(ye$1(t)),this._selectionListDisabled()&&this._keyManager?.setActiveItem(-1)}_selectionListDisabled=zo(!1);registerOnChange(t){this._onChange=t}registerOnTouched(t){this._onTouched=t}_watchForSelectionChange(){this.selectedOptions.changed.pipe(jg(this._destroyed)).subscribe(t=>{for(let e of t.added)e.selected=!0;for(let e of t.removed)e.selected=!1;this._containsFocus()||this._resetActiveOption()})}_setOptionsFromValues(t){this.options.forEach(e=>e._setSelected(!1)),t.forEach(e=>{let i=this.options.find(r=>r.selected?!1:this.compareWith(r.value,e));i&&i._setSelected(!0)})}_getSelectedOptionValues(){return this.options.filter(t=>t.selected).map(t=>t.value)}_markOptionsForCheck(){this.options&&this.options.forEach(t=>t._markForCheck())}_setAllOptionsSelected(t,e){let i=[];return this.options.forEach(r=>{(!e||!r.disabled)&&r._setSelected(t)&&i.push(r)}),i.length&&this._reportValueChange(),i}get options(){return this._items}_handleKeydown(t){let e=this._keyManager.activeItem;if(e&&(t.keyCode===40||t.keyCode===38)){let i=le();if(!this._items.toArray().some(l=>l._elementRef.nativeElement===i)){t.preventDefault(),e.focus();return}}if((t.keyCode===13||t.keyCode===32)&&!this._keyManager.isTyping()&&e&&!e.disabled)t.preventDefault(),e._toggleOnInteraction();else if(t.keyCode===65&&this.multiple&&!this._keyManager.isTyping()&&Mn$1(t,`ctrlKey`,`metaKey`)){let i=this.options.some(r=>!r.disabled&&!r.selected);t.preventDefault(),this._emitChangeEvent(this._setAllOptionsSelected(i,!0))}else this._keyManager.onKeydown(t)}_handleFocusout=()=>{setTimeout(()=>{this._containsFocus()||this._resetActiveOption()})};_handleFocusin=t=>{let e=this._items.toArray().findIndex(i=>i._elementRef.nativeElement.contains(t.target));e>-1?this._setActiveOption(e):this._resetActiveOption()};_setupRovingTabindex(){this._keyManager=new y(this._items).withHomeAndEnd().withTypeAhead().withWrap().skipPredicate(()=>!1),this._resetActiveOption(),this._keyManager.change.subscribe(t=>this._setActiveOption(t)),this._items.changes.pipe(jg(this._destroyed)).subscribe(()=>{let t=this._keyManager.activeItem;(!t||this._items.toArray().indexOf(t)===-1)&&this._resetActiveOption()})}_setActiveOption(t){this._items.forEach((e,i)=>{let r=-1;!this.disabled&&i===t&&(r=0),e._setTabindex(r)}),this._keyManager.updateActiveItem(t)}_resetActiveOption(){if(this.disabled){let e=this._items.find(r=>r.selected)||this._items.first,i=e?this._items.toArray().indexOf(e):-1;this._setActiveOption(i);return}let t=this._items.find(e=>e.selected&&!e.disabled)||this._items.first;this._setActiveOption(t?this._items.toArray().indexOf(t):-1)}_containsFocus(){let t=le();return t&&this._element.nativeElement.contains(t)}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){return vI({type:a,selectors:[[`mat-selection-list`]],contentQueries:function(i,r,l){if(i&1&&dh(l,We,5),i&2){let g;OD(g=kD())&&(r._items=g)}},hostAttrs:[`role`,`listbox`,1,`mat-mdc-selection-list`,`mat-mdc-list-base`,`mdc-list`],hostVars:1,hostBindings:function(i,r){i&1&&ch(`keydown`,function(g){return r._handleKeydown(g)}),i&2&&eh(`aria-multiselectable`,r.multiple)},inputs:{color:`color`,compareWith:`compareWith`,multiple:`multiple`,hideSingleSelectionIndicator:`hideSingleSelectionIndicator`,disabled:`disabled`},outputs:{selectionChange:`selectionChange`},exportAs:[`matSelectionList`],features:[gw([In,{provide:Ge,useExisting:a},{provide:Ki,useExisting:a}]),Bp,Gm],ngContentSelectors:[`*`],decls:1,vars:0,template:function(i,r){i&1&&(xD(),AD(0))},styles:[`.mdc-list {
  margin: 0;
  padding: 8px 0;
  list-style-type: none;
}
.mdc-list:focus {
  outline: none;
}

.mdc-list-item {
  display: flex;
  position: relative;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  align-items: stretch;
  cursor: pointer;
  padding-left: 16px;
  padding-right: 16px;
  background-color: var(--%NS%mat-list-list-item-container-color, transparent);
  border-radius: var(--%NS%mat-list-list-item-container-shape, var(--%NS%mat-sys-corner-none));
}
.mdc-list-item.mdc-list-item--selected {
  background-color: var(--%NS%mat-list-list-item-selected-container-color);
}
.mdc-list-item:focus {
  outline: 0;
}
.mdc-list-item.mdc-list-item--disabled {
  cursor: auto;
}
.mdc-list-item.mdc-list-item--with-one-line {
  height: var(--%NS%mat-list-list-item-one-line-container-height, 48px);
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__start {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-two-lines {
  height: var(--%NS%mat-list-list-item-two-line-container-height, 64px);
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-three-lines {
  height: var(--%NS%mat-list-list-item-three-line-container-height, 88px);
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--%NS%selected::before, .mdc-list-item.mdc-list-item--%NS%selected:focus::before, .mdc-list-item:not(.mdc-list-item--selected):focus::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  content: "";
  pointer-events: none;
}

a.mdc-list-item {
  color: inherit;
  text-decoration: none;
}

.mdc-list-item__start {
  fill: currentColor;
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
  width: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
  height: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
  margin-left: 16px;
  margin-right: 32px;
}
[dir=rtl] .mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-left: 32px;
  margin-right: 16px;
}
.mdc-list-item--%NS%with-leading-icon:hover .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-hover-leading-icon-color);
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start {
  width: var(--%NS%mat-list-list-item-leading-avatar-size, 40px);
  height: var(--%NS%mat-list-list-item-leading-avatar-size, 40px);
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start, [dir=rtl] .mdc-list-item--with-leading-avatar .mdc-list-item__start {
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}

.mdc-list-item__end {
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  font-family: var(--%NS%mat-list-list-item-trailing-supporting-text-font, var(--%NS%mat-sys-label-small-font));
  line-height: var(--%NS%mat-list-list-item-trailing-supporting-text-line-height, var(--%NS%mat-sys-label-small-line-height));
  font-size: var(--%NS%mat-list-list-item-trailing-supporting-text-size, var(--%NS%mat-sys-label-small-size));
  font-weight: var(--%NS%mat-list-list-item-trailing-supporting-text-weight, var(--%NS%mat-sys-label-small-weight));
  letter-spacing: var(--%NS%mat-list-list-item-trailing-supporting-text-tracking, var(--%NS%mat-sys-label-small-tracking));
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
  width: var(--%NS%mat-list-list-item-trailing-icon-size, 24px);
  height: var(--%NS%mat-list-list-item-trailing-icon-size, 24px);
}
.mdc-list-item--%NS%with-trailing-icon:hover .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-hover-trailing-icon-color);
}
.mdc-list-item.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-trailing-supporting-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-list-item--selected.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-selected-trailing-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-list-item__content {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  align-self: center;
  flex: 1;
  pointer-events: none;
}
.mdc-list-item--with-two-lines .mdc-list-item__content, .mdc-list-item--with-three-lines .mdc-list-item__content {
  align-self: stretch;
}

.mdc-list-item__primary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  color: var(--%NS%mat-list-list-item-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-list-list-item-label-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-list-list-item-label-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-list-list-item-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-list-list-item-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-list-list-item-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-list-item:hover .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-list-item:focus .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text, .mdc-list-item--with-three-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}

.mdc-list-item__secondary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  display: block;
  margin-top: 0;
  color: var(--%NS%mat-list-list-item-supporting-text-color, var(--%NS%mat-sys-on-surface-variant));
  font-family: var(--%NS%mat-list-list-item-supporting-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-list-list-item-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-list-list-item-supporting-text-size, var(--%NS%mat-sys-body-medium-size));
  font-weight: var(--%NS%mat-list-list-item-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  letter-spacing: var(--%NS%mat-list-list-item-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}
.mdc-list-item__secondary-text::before {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-three-lines .mdc-list-item__secondary-text {
  white-space: normal;
  line-height: 20px;
}
.mdc-list-item--with-overline .mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: auto;
}

.mdc-list-item--with-leading-radio.mdc-list-item,
.mdc-list-item--with-leading-checkbox.mdc-list-item,
.mdc-list-item--with-leading-icon.mdc-list-item,
.mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
[dir=rtl] .mdc-list-item--with-leading-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-checkbox.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-icon.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  display: block;
  margin-top: 0;
  line-height: normal;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-trailing-icon.mdc-list-item, [dir=rtl] .mdc-list-item--with-trailing-icon.mdc-list-item {
  padding-left: 0;
  padding-right: 0;
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 16px;
}

.mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  -webkit-user-select: none;
  user-select: none;
  margin-left: 28px;
  margin-right: 16px;
}
[dir=rtl] .mdc-list-item--with-trailing-meta .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 28px;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end {
  display: block;
  line-height: normal;
  align-self: flex-start;
  margin-top: 0;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end::before, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-leading-radio .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 8px;
  margin-right: 24px;
}
[dir=rtl] .mdc-list-item--with-leading-radio .mdc-list-item__start,
[dir=rtl] .mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 24px;
  margin-right: 8px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-item--with-trailing-radio.mdc-list-item,
.mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-left: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, [dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-right: 0;
}
.mdc-list-item--with-trailing-radio .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 24px;
  margin-right: 8px;
}
[dir=rtl] .mdc-list-item--with-trailing-radio .mdc-list-item__end,
[dir=rtl] .mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 8px;
  margin-right: 24px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-three-lines .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-group__subheader {
  margin: 0.75rem 16px;
}

.mdc-list-item--disabled .mdc-list-item__start,
.mdc-list-item--disabled .mdc-list-item__content,
.mdc-list-item--disabled .mdc-list-item__end {
  opacity: 1;
}
.mdc-list-item--disabled .mdc-list-item__primary-text,
.mdc-list-item--disabled .mdc-list-item__secondary-text {
  opacity: var(--%NS%mat-list-list-item-disabled-label-text-opacity, 0.3);
}
.mdc-list-item--disabled.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-disabled-leading-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-leading-icon-opacity, 0.38);
}
.mdc-list-item--disabled.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-trailing-icon-opacity, 0.38);
}

.mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing, [dir=rtl] .mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing {
  padding-left: 0;
  padding-right: 0;
}

.mdc-list-item.mdc-list-item--disabled .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}

.mdc-list-item:hover::before {
  background-color: var(--%NS%mat-list-list-item-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}

.mdc-list-item.mdc-list-item--%NS%disabled::before {
  background-color: var(--%NS%mat-list-list-item-disabled-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-list-item:focus::before {
  background-color: var(--%NS%mat-list-list-item-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-list-item--disabled .mdc-radio,
.mdc-list-item--disabled .mdc-checkbox {
  opacity: var(--%NS%mat-list-list-item-disabled-label-text-opacity, 0.3);
}

.mdc-list-item--with-leading-avatar .mat-mdc-list-item-avatar {
  border-radius: var(--%NS%mat-list-list-item-leading-avatar-shape, var(--%NS%mat-sys-corner-full));
  background-color: var(--%NS%mat-list-list-item-leading-avatar-color, var(--%NS%mat-sys-primary-container));
}

.mat-mdc-list-item-icon {
  font-size: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
}

@media (forced-colors: active) {
  a.mdc-list-item--%NS%activated::after {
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
  a.mdc-list-item--activated [dir=rtl]::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-list-base {
  display: block;
}
.mat-mdc-list-base .mdc-list-item__start,
.mat-mdc-list-base .mdc-list-item__end,
.mat-mdc-list-base .mdc-list-item__content {
  pointer-events: auto;
}

.mat-mdc-list-item,
.mat-mdc-list-option {
  width: 100%;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-list-item:not(.mat-mdc-list-item-interactive),
.mat-mdc-list-option:not(.mat-mdc-list-item-interactive) {
  cursor: default;
}
.mat-mdc-list-item .mat-divider-inset,
.mat-mdc-list-option .mat-divider-inset {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}
.mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
.mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-left: 72px;
}
[dir=rtl] .mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
[dir=rtl] .mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-right: 72px;
}

.mat-mdc-list-item-interactive::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  content: "";
  opacity: 0;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-list-item > .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-list-item:focus-visible > .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-line.mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: normal;
}
.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-unscoped-content.mdc-list-item__secondary-text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

mat-action-list button {
  background: none;
  color: inherit;
  border: none;
  font: inherit;
  outline: inherit;
  -webkit-tap-highlight-color: transparent;
  text-align: start;
}
mat-action-list button::-moz-focus-inner {
  border: 0;
}

.mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-inline-start: var(--%NS%mat-list-list-item-leading-icon-start-space, 16px);
  margin-inline-end: var(--%NS%mat-list-list-item-leading-icon-end-space, 16px);
}

.mat-mdc-nav-list .mat-mdc-list-item {
  border-radius: var(--%NS%mat-list-active-indicator-shape, var(--%NS%mat-sys-corner-full));
  --%NS%mat-focus-indicator-border-radius: var(--%NS%mat-list-active-indicator-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-nav-list .mat-mdc-list-item.mdc-list-item--activated {
  background-color: var(--%NS%mat-list-active-indicator-color, var(--%NS%mat-sys-secondary-container));
}
`],encapsulation:2})})()}return a})();var En=[`field`];var Vn=[`scroller`];var Tn=a=>({$implicit:a});var On=(a,n)=>n.value;function Ln(a,n){if(a&1){let t=_D();bi(0,`button`,10),ch(`click`,function(){Tu(t);let i=MD();return _u(i.clear())}),nh(1,`mat-icon`,11),Zc()}if(a&2){let t=MD();th(`disabled`,t.blocked()),eh(`aria-label`,t.copy().clear)}}function Rn(a,n){if(a&1){let t=_D();bi(0,`button`,18),ch(`click`,function(){Tu(t);let i=MD(3);return _u(i.selectAll())}),ow(1),Zc()}if(a&2){let t=MD(3);Uv(),Ch(t.copy().selectAll)}}function Fn(a,n){if(a&1){let t=_D();bi(0,`button`,18),ch(`click`,function(){Tu(t);let i=MD(3);return _u(i.clear())}),ow(1),Zc()}if(a&2){let t=MD(3);Uv(),Ch(t.copy().clearAll)}}function zn(a,n){if(a&1&&(bi(0,`div`,13),hD(1,Rn,2,1,`button`,17),hD(2,Fn,2,1,`button`,17),Zc()),a&2){let t=MD(2);Uv(),mD(t.canSelectAll()?1:-1),Uv(),mD(t.values().length?2:-1)}}function Pn(a,n){if(a&1&&ih(0,22),a&2){let t=MD().$implicit;th(`ngTemplateOutlet`,n)(`ngTemplateOutletContext`,yw(2,Tn,t))}}function Bn(a,n){if(a&1&&ow(0),a&2){let t=MD().$implicit;el(` `,t.label,` `)}}function Yn(a,n){if(a&1){let t=_D();bi(0,`mat-list-option`,21),ch(`click`,function(){let i=Tu(t).$implicit,r=MD(3);return _u(r.single()&&!i.disabled&&r.close(!0))}),hD(1,Pn,1,4,`ng-container`,22)(2,Bn,1,1),Zc()}if(a&2){let t,e=n.$implicit,i=MD(3);th(`value`,e.value)(`disabled`,!!e.disabled)(`selected`,i.values().includes(e.value)),Uv(),mD((t=i.optionTemplate())?1:2,t)}}function Hn(a,n){if(a&1){let t=_D();bi(0,`mat-selection-list`,19),ch(`selectionChange`,function(i){Tu(t);let r=MD(2);return _u(r.toggle(i.options))})(`keydown.enter`,function(){Tu(t);let i=MD(2);return _u(i.single()&&i.close(!0))}),ED(1,Yn,3,4,`mat-list-option`,20,On),Zc()}if(a&2){let t=MD(2);th(`multiple`,!t.single()),eh(`aria-label`,t.label()),Uv(),ID(t.shown())}}function jn(a,n){if(a&1&&(bi(0,`p`,16),ow(1),Zc()),a&2){let t=MD(2);Uv(),Ch(t.copy().empty)}}function Kn(a,n){if(a&1&&(bi(0,`p`,16),ow(1),Zc()),a&2){let t=MD(2);Uv(),Ch(t.copy().loading)}}function $n(a,n){if(a&1){let t=_D();bi(0,`div`,12),hD(1,zn,3,2,`div`,13),bi(2,`div`,14,2),ch(`scroll`,function(){Tu(t);let i=PD(3),r=MD();return _u(r.scrolled(i))}),hD(4,Hn,3,2,`mat-selection-list`,15)(5,jn,2,1,`p`,16),hD(6,Kn,2,1,`p`,16),Zc()()}if(a&2){let t=MD();th(`id`,t.controlId()+`-panel`),eh(`aria-label`,t.label()),Uv(),mD(t.single()?-1:1),Uv(3),mD(t.shown().length?4:t.loading()?-1:5),Uv(2),mD(t.loading()?6:-1)}}var qn=96;var $i=class a{controlId=RF.required();label=RF.required();placeholder=RF(``);copy=RF.required();options=RF.required();selectedOptions=RF([]);values=RF.required();remote=RF(!1);single=RF(!1);disabled=RF(!1);loading=RF(!1);hasMore=RF(!1);error=RF(``);optionTemplate=RF(null);valuesChange=AF();searchChange=AF();loadMore=AF();openedChange=AF();field=kF.required(`field`);material=kF.required(We$1);list=kF(Kt);opened=zo(!1);query=zo(``);current=Rw(()=>this.values());asked=null;askedLength=-1;scroller=kF(`scroller`);blocked=xw(()=>this.disabled()||this.loading()&&!this.remote());shown=xw(()=>this.remote()?this.options():this.options().filter(({label:n})=>f(this.query(),n)));canSelectAll=xw(()=>this.options().some(({value:n,disabled:t})=>!t&&!this.values().includes(n)));names=xw(()=>this.values().map(n=>[...this.options(),...this.selectedOptions()].find(({value:t})=>t===n)?.label??n));summary=xw(()=>this.names().length>1?`${this.copy().selected} ${this.names().length}`:this.names()[0]??``);chosen=xw(()=>this.names().join(`, `));constructor(){Zu(()=>{let n=this.material();n.errorState=!!this.error(),n.stateChanges.next()}),Zu(()=>{this.blocked()&&this.close()}),UF(()=>{let n=this.scroller()?.nativeElement,{length:t}=this.options();this.loading()||!this.hasMore()||!n?.clientHeight||t===this.askedLength||Ph(()=>this.scrolled(n))})}press(n){n.target.closest(`button, mat-error`)||this.open()}open(){this.opened()||this.blocked()||(this.opened.set(!0),this.show(``),this.forget(),this.openedChange.emit(!0))}close(n=!1){this.opened()&&(this.opened.set(!1),this.query()&&(this.query.set(``),this.remote()&&this.searchChange.emit(``)),this.show(this.summary()),n&&this.field().nativeElement.focus(),this.openedChange.emit(!1))}search(n){this.open(),this.query.set(n),this.show(n),this.forget(),this.remote()&&this.searchChange.emit(n)}show(n){let t=this.field().nativeElement;t.value!==n&&(t.value=n)}enter(n){n.preventDefault(),this.open(),this.list()?.options.find(t=>!t.disabled)?.focus()}toggle(n){if(this.single()){this.give(n.filter(i=>i.selected).map(i=>i.value));return}let t=n.map(i=>i.value),e=n.filter(i=>i.selected).map(i=>i.value);this.give([...this.current().filter(i=>!t.includes(i)),...e])}selectAll(){this.give([.../* @__PURE__ */ new Set([...this.current(),...this.options().filter(n=>!n.disabled).map(n=>n.value)])])}clear(){this.give([])}give(n){this.current.set(n),this.valuesChange.emit(n)}scrolled(n){!this.remote()||!this.hasMore()||this.loading()||this.asked===this.options()||n.scrollHeight-n.scrollTop-n.clientHeight>qn||(this.asked=this.options(),this.askedLength=this.options().length,this.loadMore.emit())}forget(){this.asked=null,this.askedLength=-1}static ɵfac=function(t){return new(t||a)};static ɵcmp=vI({type:a,selectors:[[`un-multi-select`]],viewQuery:function(t,e){t&1&&hh(e.field,En,5)(e.material,We$1,5)(e.list,Kt,5)(e.scroller,Vn,5),t&2&&LD(4)},inputs:{controlId:[1,`controlId`],label:[1,`label`],placeholder:[1,`placeholder`],copy:[1,`copy`],options:[1,`options`],selectedOptions:[1,`selectedOptions`],values:[1,`values`],remote:[1,`remote`],single:[1,`single`],disabled:[1,`disabled`],loading:[1,`loading`],hasMore:[1,`hasMore`],error:[1,`error`],optionTemplate:[1,`optionTemplate`]},outputs:{valuesChange:`valuesChange`,searchChange:`searchChange`,loadMore:`loadMore`,openedChange:`openedChange`},decls:10,vars:17,consts:[[`origin`,`cdkOverlayOrigin`],[`field`,``],[`scroller`,``],[`cdkOverlayOrigin`,``,`appearance`,`outline`,`subscriptSizing`,`dynamic`,3,`click`],[`matInput`,``,`type`,`text`,`role`,`combobox`,`autocomplete`,`off`,`aria-autocomplete`,`list`,`aria-haspopup`,`dialog`,3,`input`,`keydown`,`paste`,`keydown.tab`,`keydown.escape`,`keydown.arrowdown`,`keydown.enter`,`id`,`placeholder`,`value`,`disabled`],[`matSuffix`,``,1,`suffix`],[`matIconButton`,``,`type`,`button`,3,`disabled`],[`unIcon`,`arrow_drop_down`,1,`arrow`],[`role`,`alert`],[`cdkConnectedOverlay`,``,3,`overlayOutsideClick`,`overlayKeydown`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayOpen`,`cdkConnectedOverlayMatchWidth`,`cdkConnectedOverlayPush`,`cdkConnectedOverlayOffsetY`,`cdkConnectedOverlayDisableClose`],[`matIconButton`,``,`type`,`button`,3,`click`,`disabled`],[`unIcon`,`close`],[`role`,`dialog`,`cdkTrapFocus`,``,1,`panel`,3,`id`],[1,`actions`],[1,`options`,3,`scroll`],[3,`multiple`],[`role`,`status`,1,`note`],[`matButton`,`text`,`type`,`button`,1,`un-mat-xs`,`un-mat-square`],[`matButton`,`text`,`type`,`button`,1,`un-mat-xs`,`un-mat-square`,3,`click`],[3,`selectionChange`,`keydown.enter`,`multiple`],[`togglePosition`,`before`,3,`value`,`disabled`,`selected`],[`togglePosition`,`before`,3,`click`,`value`,`disabled`,`selected`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(t,e){if(t&1){let i=_D();bi(0,`mat-form-field`,3,0),ch(`click`,function(l){return e.press(l)}),bi(2,`input`,4,1),ch(`input`,function(){Tu(i);let l=PD(3);return _u(e.search(l.value))})(`keydown`,function(){Tu(i);let l=PD(3);return _u(e.opened()||l.select())})(`paste`,function(){Tu(i);let l=PD(3);return _u(e.opened()||l.select())})(`keydown.tab`,function(){return e.close()})(`keydown.escape`,function(){return e.close(!0)})(`keydown.arrowdown`,function(l){return e.enter(l)})(`keydown.enter`,function(l){return Tu(i),l.preventDefault(),_u(e.open())}),Zc(),bi(4,`span`,5),hD(5,Ln,2,2,`button`,6),nh(6,`mat-icon`,7),Zc(),bi(7,`mat-error`,8),ow(8),Zc()(),Up(9,$n,7,5,`ng-template`,9),ch(`overlayOutsideClick`,function(l){Tu(i);let g=PD(1);return _u(g.elementRef.nativeElement.contains(l.target)||e.close())})(`overlayKeydown`,function(l){return l.key===`Escape`&&e.close(!0)})}if(t&2){let i=PD(1);Uv(2),th(`id`,e.controlId())(`placeholder`,e.opened()&&e.summary()||e.placeholder())(`value`,e.opened()?e.query():e.summary())(`disabled`,e.blocked()),eh(`aria-label`,e.label())(`aria-description`,e.chosen()||null)(`aria-expanded`,e.opened())(`aria-controls`,e.opened()?e.controlId()+`-panel`:null)(`aria-busy`,e.loading()),Uv(3),mD(e.values().length?5:-1),Uv(3),Ch(e.error()),Uv(),th(`cdkConnectedOverlayOrigin`,i)(`cdkConnectedOverlayOpen`,e.opened())(`cdkConnectedOverlayMatchWidth`,!0)(`cdkConnectedOverlayPush`,!0)(`cdkConnectedOverlayOffsetY`,4)(`cdkConnectedOverlayDisableClose`,!0)}},dependencies:[rn$1,on,et,E,Ht,At,Bt$1,O$1,Xe,We$1,We,Kt,s,k,te,Qt,et$1],styles:[`[_nghost-%COMP%]{display:block;min-width:0;--%NS%mat-form-field-error-text-color: var(--%NS%mat-sys-on-error-container)}mat-form-field[_ngcontent-%COMP%]{display:flex}[data-theme="light"][_nghost-%COMP%], [data-theme="light"]   [_nghost-%COMP%]{--%NS%mat-form-field-outlined-input-text-placeholder-color: var(--%NS%mat-sys-on-surface)}input[_ngcontent-%COMP%]{text-overflow:ellipsis}.suffix[_ngcontent-%COMP%]{display:flex;align-items:center}.arrow[_ngcontent-%COMP%]{margin:0 12px 0 8px;pointer-events:none}.panel[_ngcontent-%COMP%]{display:flex;box-sizing:border-box;width:100%;max-height:min(360px,calc(100dvh - 16px));flex-direction:column;overflow:hidden;border:1px solid var(--%NS%mat-sys-outline-variant);border-radius:var(--%NS%mat-sys-corner-small);background:var(--%NS%mat-sys-surface-container-lowest)}.actions[_ngcontent-%COMP%]{display:flex;flex:none;flex-wrap:wrap;gap:4px;padding:8px 8px 0}.options[_ngcontent-%COMP%]{min-height:0;overflow-y:auto}mat-selection-list[_ngcontent-%COMP%]{--%NS%mat-list-list-item-label-text-size: 14px;--%NS%mat-list-list-item-label-text-line-height: 20px}mat-list-option[_ngcontent-%COMP%]{height:auto;min-height:48px}.note[_ngcontent-%COMP%]{margin:0;padding:12px 16px;color:var(--%NS%mat-sys-on-surface);font:var(--%NS%mat-sys-body-medium);letter-spacing:var(--%NS%mat-sys-body-medium-tracking)}`]})};export{Mi as a,Wn as c,nn as d,Gn as i,Xi as l,Ai as n,Si as o,Bi as r,Un as s,$i as t,en as u};