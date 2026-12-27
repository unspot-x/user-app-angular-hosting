import{a as _,c as p,r as O,t as K}from"./chunk-BnmpDt89.js";import{t as It}from"./chunk-h19hFQ1x.js";import{n as We$1,r as Xe,t as E}from"./chunk-Dvm2UJfh.js";import{a as Ht,n as Bt,t as At}from"./chunk-CLPcG2Tj.js";import{t as s}from"./chunk-DwzfZ19Z.js";import{a as U,d as ee,i as Qa,l as ba$1,p as ie,s as Xa,y as qa}from"./chunk-BYXHJQET.js";import{n as et,t as O$1}from"./chunk-BcDGnlbR.js";import{i as Ne}from"./chunk-D67dE2iW.js";import{n as p$1,t as g}from"./main-IDVBZ26S.js";import{f as te,i as Qt$1,s as et$1}from"./chunk-BR7Wa0oj.js";import{t as E$1,u as re$1}from"./chunk-CniXBlT_.js";import{D as yn,E as we,T as vn,_ as bt,p as Ut,r as H,w as ve,x as me,y as he}from"./chunk-BFaafG_h.js";import{t as D}from"./chunk-C-1u8C9l.js";import{$n as kD,B as Kc,Bt as UF,C as FD,Cr as rh,Ct as RD,Dr as th,Dt as Rr,En as ch,Fn as eh,Ft as T,Gt as VF,Hn as gD,Hr as yD,In as el,Jn as iw,Kn as hh,Lt as Th,Mr as vh,Nn as dy,Nt as Sh,On as dg,P as ID,Q as Mh,Qn as ju,R as J,Rt as Tu,Sn as bi,Sr as qm,Tn as ce,Tr as sh,Tt as RF,Ur as yh,Ut as Up,Vt as Ua,W as LD,Xn as jE,ar as le,bt as Q$1,cr as lh,dn as Zu,dr as mw,dt as Oe,en as Wv,er as kF,fr as nh,g as DD,gn as _o,ht as PD,i as AF,in as Yc,k as Fu,kt as SD,ln as Zc,lr as lw,m as Cv,mn as _h,mt as Ow,n as A$1,pt as Or,qr as zo,r as AD,s as Aw,tr as ke,tt as ND,vn as _u,x as EI,xr as qe$1,xt as QD,zn as fh}from"./chunk-BYzZIOLc.js";import{t as r}from"./chunk-DxqKAYlM.js";var ua=Object.freeze({UNAVAILABLE:`#e4e3e3`,ASSIGNED:`#3a4867`,BOOKED:`#0050ff`,AVAILABLE:`#55aa68`,BUSY_BOOKED:`#0050ff`});var ma=Object.freeze({UNAVAILABLE:`#a3a6b0`,ASSIGNED:`#e9f0fd`,BOOKED:`#92a6ff`,AVAILABLE:`#55aa68`,BUSY_BOOKED:`#92a6ff`});var ha=Object.freeze({series:ua,labels:{UNAVAILABLE:`#282a32`,ASSIGNED:`#ffffff`,BOOKED:`#ffffff`,AVAILABLE:`#003a16`,BUSY_BOOKED:`#ffffff`},border:`#f6f8ff`,grid:`#e4e3e3`,ticks:`#282a32`,tooltip:`#282a32`,tooltipText:`#ffffff`,roomBar:`#0050ff`});var _a=Object.freeze({series:ma,labels:{UNAVAILABLE:`#282a32`,ASSIGNED:`#1a2a4d`,BOOKED:`#001453`,AVAILABLE:`#003a16`,BUSY_BOOKED:`#001453`},border:`#33363f`,grid:`#4a4d58`,ticks:`#a3a6b0`,tooltip:`#f0f0f0`,tooltipText:`#282a32`,roomBar:`#92a6ff`});var Zt=Object.freeze({family:`Graphik LCG, Helvetica, Arial, sans-serif`,size:12,weight:`normal`,lineHeight:4/3});var ga=r=>r===`dark`?_a:ha;var Xt=r=>r===`PACS`?[`BUSY_BOOKED`,`AVAILABLE`]:[`UNAVAILABLE`,`ASSIGNED`,`BOOKED`,`AVAILABLE`];var Ea=r=>r===`PACS`?[`AVAILABLE`,`BUSY_BOOKED`]:[`AVAILABLE`,`BOOKED`,`ASSIGNED`,`UNAVAILABLE`];function ba(r){let n=Xt(r.basis);return Number.isFinite(r.total)&&r.total>0&&[`BOOKINGS`,`PACS`].includes(r.basis)&&r.weekdays.length>0&&r.weekdays.length<=7&&new Set(r.weekdays.map(e=>e.id)).size===r.weekdays.length&&r.weekdays.every(e=>Number.isInteger(e.id)&&e.id>=0&&e.id<=6&&typeof e.label==`string`&&typeof e.tooltipTitle==`string`)&&r.series.length===n.length&&n.every(e=>r.series.filter(t=>t.key===e).length===1)&&r.series.every(e=>typeof e.legendLabel==`string`&&typeof e.tooltipLabel==`string`&&e.values.length===r.weekdays.length&&e.values.every(t=>t===null||typeof t==`number`&&Number.isFinite(t)&&t>=0))}function fa(r){return r.basis===`PACS`?[`BUSY_BOOKED`,`ASSIGNED`]:[`AVAILABLE`,`BOOKED`,`ASSIGNED`,`UNAVAILABLE`]}var Jt=(r,n)=>r===`BOOKINGS`&&n===null?0:n;function ea(r,n){return`${r} (${n>0?Math.round(r/n*100):0}%)`}function Va(r,n,e){return r.basis===`BOOKINGS`?ea(n??0,r.total):n===null?e:`${n}`}function ya(r,n){let e=Jt(r.basis,n.raw);if(e===null||typeof e!=`number`||!Number.isFinite(e))return``;let t=n.dataset.label,a=r.series.find(i=>i.key===t);return a?`\u2022  ${a.tooltipLabel}: ${ea(e,r.total)}`:``}var Qt=(r$1,n)=>({afterFit:e=>{r$1===`x`?e.height=28:e.width=44},border:{display:r$1===`x`,color:n.grid},grid:{display:r$1===`y`,drawTicks:!1,color:n.grid},ticks:{font:r({},Zt),color:n.ticks,padding:8,maxRotation:0,autoSkipPadding:8}});function Na(r$2,n=ga(`light`)){if(!ba(r$2))throw new RangeError(`Invalid analytics column model`);let e=fa(r$2),t=r({},Zt);return{type:`bar`,data:{labels:r$2.weekdays.map(a=>a.label),datasets:Xt(r$2.basis).map(a=>{return{label:a,data:r$2.series.find(o=>o.key===a).values.map(o=>Jt(r$2.basis,o)),backgroundColor:n.series[a],hoverBackgroundColor:n.series[a],borderWidth:{top:0,right:0,bottom:2,left:0},borderRadius:{topLeft:4,topRight:4,bottomLeft:6,bottomRight:6},barPercentage:1,borderColor:n.border,hoverBorderColor:n.border,borderSkipped:!1}})},options:{responsive:!0,maintainAspectRatio:!1,layout:{autoPadding:!1,padding:{top:8}},interaction:{mode:`index`,intersect:!1},plugins:{legend:{display:!1},tooltip:{backgroundColor:n.tooltip,titleColor:n.tooltipText,bodyColor:n.tooltipText,displayColors:!1,padding:{x:8,y:4},cornerRadius:4,caretSize:0,titleFont:t,titleMarginBottom:0,bodyFont:t,bodySpacing:0,callbacks:{title:a=>r$2.weekdays[a[0]?.dataIndex??-1]?.tooltipTitle??``,label:a=>ya(r$2,a)},itemSort:(a,i)=>e.indexOf(a.dataset.label)-e.indexOf(i.dataset.label)}},scales:{x:r({stacked:!0},Qt(`x`,n)),y:r({stacked:!0,beginAtZero:!0,max:Math.max(r$2.total,...r$2.weekdays.map((a,i)=>r$2.series.reduce((o,c)=>o+(c.values[i]??0),0)))},Qt(`y`,n))}}}}var j=`Method not implemented`;var A=class{locale;_localeChanges=new J;localeChanges=this._localeChanges;setTime(n,e,t,a){throw new Error(j)}getHours(n){throw new Error(j)}getMinutes(n){throw new Error(j)}getSeconds(n){throw new Error(j)}parseTime(n,e){throw new Error(j)}addSeconds(n,e){throw new Error(j)}getValidDateOrNull(n){return this.isDateInstance(n)&&this.isValid(n)?n:null}deserialize(n){return n==null||this.isDateInstance(n)&&this.isValid(n)?n:this.invalid()}setLocale(n){this.locale=n,this._localeChanges.next()}compareDate(n,e){return this.getYear(n)-this.getYear(e)||this.getMonth(n)-this.getMonth(e)||this.getDate(n)-this.getDate(e)}compareTime(n,e){return this.getHours(n)-this.getHours(e)||this.getMinutes(n)-this.getMinutes(e)||this.getSeconds(n)-this.getSeconds(e)}sameDate(n,e){if(n&&e){let t=this.isValid(n),a=this.isValid(e);return t&&a?!this.compareDate(n,e):t==a}return n==e}sameTime(n,e){if(n&&e){let t=this.isValid(n),a=this.isValid(e);return t&&a?!this.compareTime(n,e):t==a}return n==e}clampDate(n,e,t){return e&&this.compareDate(n,e)<0?e:t&&this.compareDate(n,t)>0?t:n}};var F=new A$1(`mat-date-formats`);var q=(()=>{class r{changes=new J;calendarLabel=`Calendar`;openCalendarLabel=`Open calendar`;closeCalendarLabel=`Close calendar`;prevMonthLabel=`Previous month`;nextMonthLabel=`Next month`;prevYearLabel=`Previous year`;nextYearLabel=`Next year`;prevMultiYearLabel=`Previous 24 years`;nextMultiYearLabel=`Next 24 years`;switchToMonthViewLabel=`Choose date`;switchToMultiYearViewLabel=`Choose month and year`;startDateLabel=`Start date`;endDateLabel=`End date`;comparisonDateLabel=`Comparison range`;formatYearRange(e,t){return`${e} \u2013 ${t}`}formatYearRangeLabel(e,t){return`${e} to ${t}`}static ɵfac=function(t){return new(t||r)};static ɵprov=Rr({token:r,factory:r.ɵfac})}return r})();var Da=0;var ne=class{value;displayValue;ariaLabel;enabled;compareValue;rawValue;id=Da++;cssClasses;constructor(n,e,t,a,i,o=n,c){this.value=n,this.displayValue=e,this.ariaLabel=t,this.enabled=a,this.compareValue=o,this.rawValue=c,this.cssClasses=i instanceof Set?Array.from(i):i}};var Ca={passive:!1,capture:!0};var Me={passive:!0,capture:!0};var ta={passive:!0};var G=(()=>{class r{_elementRef=T(Or);_ngZone=T(ke);_platform=T(D);_intl=T(q);_eventCleanups;_skipNextFocus=!1;_focusActiveCellAfterViewChecked=!1;label;rows;todayValue;startValue;endValue;labelMinRequiredCells;numCols=7;activeCell=0;ngAfterViewChecked(){this._focusActiveCellAfterViewChecked&&(this._focusActiveCell(),this._focusActiveCellAfterViewChecked=!1)}isRange=!1;cellAspectRatio=1;comparisonStart=null;comparisonEnd=null;previewStart=null;previewEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;selectedValueChange=new qe$1;previewChange=new qe$1;activeDateChange=new qe$1;dragStarted=new qe$1;dragEnded=new qe$1;_firstRowOffset;_cellPadding;_cellWidth;_startDateLabelId;_endDateLabelId;_comparisonStartDateLabelId;_comparisonEndDateLabelId;_didDragSinceMouseDown=!1;_injector=T(ce);comparisonDateAccessibleName=this._intl.comparisonDateLabel;_trackRow=e=>e;constructor(){let e=T(Ua),t=T(he);this._startDateLabelId=t.getId(`mat-calendar-body-start-`),this._endDateLabelId=t.getId(`mat-calendar-body-end-`),this._comparisonStartDateLabelId=t.getId(`mat-calendar-body-comparison-start-`),this._comparisonEndDateLabelId=t.getId(`mat-calendar-body-comparison-end-`),T(H).load(Ne),this._ngZone.runOutsideAngular(()=>{let a=this._elementRef.nativeElement,i=[e.listen(a,`touchmove`,this._touchmoveHandler,Ca),e.listen(a,`mouseenter`,this._enterHandler,Me),e.listen(a,`focus`,this._enterHandler,Me),e.listen(a,`mouseleave`,this._leaveHandler,Me),e.listen(a,`blur`,this._leaveHandler,Me),e.listen(a,`mousedown`,this._mousedownHandler,ta),e.listen(a,`touchstart`,this._mousedownHandler,ta)];this._platform.isBrowser&&i.push(e.listen(`window`,`mouseup`,this._mouseupHandler),e.listen(`window`,`touchend`,this._touchendHandler)),this._eventCleanups=i})}_cellClicked(e,t){this._didDragSinceMouseDown||e.enabled&&this.selectedValueChange.emit({value:e.value,event:t})}_emitActiveDateChange(e,t){e.enabled&&this.activeDateChange.emit({value:e.value,event:t})}_isSelected(e){return this.startValue===e||this.endValue===e}ngOnChanges(e){let t=e.numCols,{rows:a,numCols:i}=this;(e.rows||t)&&(this._firstRowOffset=a&&a.length&&a[0].length?i-a[0].length:0),(e.cellAspectRatio||t||!this._cellPadding)&&(this._cellPadding=`${50*this.cellAspectRatio/i}%`),(t||!this._cellWidth)&&(this._cellWidth=`${100/i}%`)}ngOnDestroy(){this._eventCleanups.forEach(e=>e())}_isActiveCell(e,t){let a=e*this.numCols+t;return e&&(a-=this._firstRowOffset),a==this.activeCell}_focusActiveCell(e=!0){Cv(()=>{setTimeout(()=>{let t=this._elementRef.nativeElement.querySelector(`.mat-calendar-body-active`);t&&(e||(this._skipNextFocus=!0),t.focus())})},{injector:this._injector})}_scheduleFocusActiveCellAfterViewChecked(){this._focusActiveCellAfterViewChecked=!0}_isRangeStart(e){return je(e,this.startValue,this.endValue)}_isRangeEnd(e){return Ue(e,this.startValue,this.endValue)}_isInRange(e){return We(e,this.startValue,this.endValue,this.isRange)}_isComparisonStart(e){return je(e,this.comparisonStart,this.comparisonEnd)}_isComparisonBridgeStart(e,t,a){if(!this._isComparisonStart(e)||this._isRangeStart(e)||!this._isInRange(e))return!1;let i=this.rows[t][a-1];if(!i){let o=this.rows[t-1];i=o&&o[o.length-1]}return i&&!this._isRangeEnd(i.compareValue)}_isComparisonBridgeEnd(e,t,a){if(!this._isComparisonEnd(e)||this._isRangeEnd(e)||!this._isInRange(e))return!1;let i=this.rows[t][a+1];if(!i){let o=this.rows[t+1];i=o&&o[0]}return i&&!this._isRangeStart(i.compareValue)}_isComparisonEnd(e){return Ue(e,this.comparisonStart,this.comparisonEnd)}_isInComparisonRange(e){return We(e,this.comparisonStart,this.comparisonEnd,this.isRange)}_isComparisonIdentical(e){return this.comparisonStart===this.comparisonEnd&&e===this.comparisonStart}_isPreviewStart(e){return je(e,this.previewStart,this.previewEnd)}_isPreviewEnd(e){return Ue(e,this.previewStart,this.previewEnd)}_isInPreview(e){return We(e,this.previewStart,this.previewEnd,this.isRange)}_getDescribedby(e){if(!this.isRange)return null;if(this.startValue===e&&this.endValue===e)return`${this._startDateLabelId} ${this._endDateLabelId}`;if(this.startValue===e)return this._startDateLabelId;if(this.endValue===e)return this._endDateLabelId;if(this.comparisonStart!==null&&this.comparisonEnd!==null){if(e===this.comparisonStart&&e===this.comparisonEnd)return`${this._comparisonStartDateLabelId} ${this._comparisonEndDateLabelId}`;if(e===this.comparisonStart)return this._comparisonStartDateLabelId;if(e===this.comparisonEnd)return this._comparisonEndDateLabelId}return null}_enterHandler=e=>{if(this._skipNextFocus&&e.type===`focus`){this._skipNextFocus=!1;return}if(e.target&&this.isRange){let t=this._getCellFromElement(e.target);t&&this._ngZone.run(()=>this.previewChange.emit({value:t.enabled?t:null,event:e}))}};_touchmoveHandler=e=>{if(!this.isRange)return;let t=aa(e),a=t?this._getCellFromElement(t):null;t!==e.target&&(this._didDragSinceMouseDown=!0),$e(e.target)&&e.preventDefault(),this._ngZone.run(()=>this.previewChange.emit({value:a?.enabled?a:null,event:e}))};_leaveHandler=e=>{this.previewEnd!==null&&this.isRange&&(e.type!==`blur`&&(this._didDragSinceMouseDown=!0),e.target&&this._getCellFromElement(e.target)&&!(e.relatedTarget&&this._getCellFromElement(e.relatedTarget))&&this._ngZone.run(()=>this.previewChange.emit({value:null,event:e})))};_mousedownHandler=e=>{if(!this.isRange)return;this._didDragSinceMouseDown=!1;let t=e.target&&this._getCellFromElement(e.target);!t||!this._isInRange(t.compareValue)||this._ngZone.run(()=>{this.dragStarted.emit({value:t.rawValue,event:e})})};_mouseupHandler=e=>{if(!this.isRange)return;let t=$e(e.target);if(!t){this._ngZone.run(()=>{this.dragEnded.emit({value:null,event:e})});return}t.closest(`.mat-calendar-body`)===this._elementRef.nativeElement&&this._ngZone.run(()=>{let a=this._getCellFromElement(t);this.dragEnded.emit({value:a?.rawValue??null,event:e})})};_touchendHandler=e=>{let t=aa(e);t&&this._mouseupHandler({target:t})};_getCellFromElement(e){let t=$e(e);if(t){let a=t.getAttribute(`data-mat-row`),i=t.getAttribute(`data-mat-col`);if(a&&i)return this.rows[parseInt(a)]?.[parseInt(i)]||null}return null}static ɵfac=function(t){return new(t||r)};static ɵcmp=(function(){function e(d,u){return this._trackRow(u)}let t=(d,u)=>u.id;function a(d,u){if(d&1&&(Yc(0,`tr`,0)(1,`td`,3),iw(2),Kc()()),d&2){let s=SD();Wv(),yh(`padding-top`,s._cellPadding)(`padding-bottom`,s._cellPadding),eh(`colspan`,s.numCols),Wv(),el(` `,s.label,` `)}}function i(d,u){if(d&1&&(Yc(0,`td`,3),iw(1),Kc()),d&2){let s=SD(2);yh(`padding-top`,s._cellPadding)(`padding-bottom`,s._cellPadding),eh(`colspan`,s._firstRowOffset),Wv(),el(` `,s._firstRowOffset>=s.labelMinRequiredCells?s.label:``,` `)}}function o(d,u){if(d&1){let s=ND();Yc(0,`td`,6)(1,`button`,7),lh(`click`,function(x){let _=Tu(s).$implicit,xe=SD(2);return _u(xe._cellClicked(_,x))})(`focus`,function(x){let _=Tu(s).$implicit,xe=SD(2);return _u(xe._emitActiveDateChange(_,x))}),Yc(2,`span`,8),iw(3),Kc(),rh(4,`span`,9),Kc()()}if(d&2){let s=u.$implicit,m=u.$index,x=SD().$index,_=SD();yh(`width`,_._cellWidth)(`padding-top`,_._cellPadding)(`padding-bottom`,_._cellPadding),eh(`data-mat-row`,x)(`data-mat-col`,m),Wv(),QD(s.cssClasses),vh(`mat-calendar-body-disabled`,!s.enabled)(`mat-calendar-body-active`,_._isActiveCell(x,m))(`mat-calendar-body-range-start`,_._isRangeStart(s.compareValue))(`mat-calendar-body-range-end`,_._isRangeEnd(s.compareValue))(`mat-calendar-body-in-range`,_._isInRange(s.compareValue))(`mat-calendar-body-comparison-bridge-start`,_._isComparisonBridgeStart(s.compareValue,x,m))(`mat-calendar-body-comparison-bridge-end`,_._isComparisonBridgeEnd(s.compareValue,x,m))(`mat-calendar-body-comparison-start`,_._isComparisonStart(s.compareValue))(`mat-calendar-body-comparison-end`,_._isComparisonEnd(s.compareValue))(`mat-calendar-body-in-comparison-range`,_._isInComparisonRange(s.compareValue))(`mat-calendar-body-preview-start`,_._isPreviewStart(s.compareValue))(`mat-calendar-body-preview-end`,_._isPreviewEnd(s.compareValue))(`mat-calendar-body-in-preview`,_._isInPreview(s.compareValue)),sh(`tabIndex`,_._isActiveCell(x,m)?0:-1),eh(`aria-label`,s.ariaLabel)(`aria-disabled`,!s.enabled||null)(`aria-pressed`,_._isSelected(s.compareValue))(`aria-current`,_.todayValue===s.compareValue?`date`:null)(`aria-describedby`,_._getDescribedby(s.compareValue)),Wv(),vh(`mat-calendar-body-selected`,_._isSelected(s.compareValue))(`mat-calendar-body-comparison-identical`,_._isComparisonIdentical(s.compareValue))(`mat-calendar-body-today`,_.todayValue===s.compareValue),Wv(),el(` `,s.displayValue,` `)}}function c(d,u){if(d&1&&(Yc(0,`tr`,1),gD(1,i,2,6,`td`,4),ID(2,o,5,49,`td`,5,t),Kc()),d&2){let s=u.$implicit,m=u.$index,x=SD();Wv(),yD(m===0&&x._firstRowOffset?1:-1),Wv(),DD(s)}}return EI({type:r,selectors:[[``,`mat-calendar-body`,``]],hostAttrs:[1,`mat-calendar-body`],inputs:{label:`label`,rows:`rows`,todayValue:`todayValue`,startValue:`startValue`,endValue:`endValue`,labelMinRequiredCells:`labelMinRequiredCells`,numCols:`numCols`,activeCell:`activeCell`,isRange:`isRange`,cellAspectRatio:`cellAspectRatio`,comparisonStart:`comparisonStart`,comparisonEnd:`comparisonEnd`,previewStart:`previewStart`,previewEnd:`previewEnd`,startDateAccessibleName:`startDateAccessibleName`,endDateAccessibleName:`endDateAccessibleName`},outputs:{selectedValueChange:`selectedValueChange`,previewChange:`previewChange`,activeDateChange:`activeDateChange`,dragStarted:`dragStarted`,dragEnded:`dragEnded`},exportAs:[`matCalendarBody`],features:[qm],decls:11,vars:11,consts:[[`aria-hidden`,`true`],[`role`,`row`],[1,`mat-calendar-body-hidden-label`,3,`id`],[1,`mat-calendar-body-label`],[1,`mat-calendar-body-label`,3,`paddingTop`,`paddingBottom`],[`role`,`gridcell`,1,`mat-calendar-body-cell-container`,3,`width`,`paddingTop`,`paddingBottom`],[`role`,`gridcell`,1,`mat-calendar-body-cell-container`],[`type`,`button`,1,`mat-calendar-body-cell`,3,`click`,`focus`,`tabindex`],[1,`mat-calendar-body-cell-content`,`mat-focus-indicator`],[`aria-hidden`,`true`,1,`mat-calendar-body-cell-preview`]],template:function(u,s){u&1&&(gD(0,a,3,6,`tr`,0),ID(1,c,4,1,`tr`,1,e,!0),Yc(3,`span`,2),iw(4),Kc(),Yc(5,`span`,2),iw(6),Kc(),Yc(7,`span`,2),iw(8),Kc(),Yc(9,`span`,2),iw(10),Kc()),u&2&&(yD(s._firstRowOffset<s.labelMinRequiredCells?0:-1),Wv(),DD(s.rows),Wv(2),sh(`id`,s._startDateLabelId),Wv(),el(` `,s.startDateAccessibleName,`
`),Wv(),sh(`id`,s._endDateLabelId),Wv(),el(` `,s.endDateAccessibleName,`
`),Wv(),sh(`id`,s._comparisonStartDateLabelId),Wv(),_h(` `,s.comparisonDateAccessibleName,` `,s.startDateAccessibleName,`
`),Wv(),sh(`id`,s._comparisonEndDateLabelId),Wv(),_h(` `,s.comparisonDateAccessibleName,` `,s.endDateAccessibleName,`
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
`],encapsulation:2})})()}return r})();function Ke(r){return r?.nodeName===`TD`}function $e(r){let n;return Ke(r)?n=r:Ke(r.parentNode)?n=r.parentNode:Ke(r.parentNode?.parentNode)&&(n=r.parentNode.parentNode),n?.getAttribute(`data-mat-row`)!=null?n:null}function je(r,n,e){return e!==null&&n!==e&&r<e&&r===n}function Ue(r,n,e){return n!==null&&n!==e&&r>=n&&r===e}function We(r,n,e,t){return t&&n!==null&&e!==null&&n!==e&&r>=n&&r<=e}function aa(r){let n=r.changedTouches[0];return document.elementFromPoint(n.clientX,n.clientY)}var M=class{start;end;_disableStructuralEquivalency;constructor(n,e){this.start=n,this.end=e}};var Qe=(()=>{class r{selection;_adapter;_selectionChanged=new J;selectionChanged=this._selectionChanged;constructor(e,t){this.selection=e,this._adapter=t,this.selection=e}updateSelection(e,t){let a=this.selection;this.selection=e,this._selectionChanged.next({selection:e,source:t,oldValue:a})}ngOnDestroy(){this._selectionChanged.complete()}_isValidDateInstance(e){return this._adapter.isDateInstance(e)&&this._adapter.isValid(e)}static ɵfac=function(t){jE()};static ɵprov=le({token:r,factory:r.ɵfac})}return r})();var wa=(()=>{class r extends Qe{constructor(e){super(null,e)}add(e){super.updateSelection(e,this)}isValid(){return this.selection!=null&&this._isValidDateInstance(this.selection)}isComplete(){return this.selection!=null}clone(){let e=new r(this._adapter);return e.updateSelection(this.selection,this),e}static ɵfac=function(t){return new(t||r)(Oe(A))};static ɵprov=le({token:r,factory:r.ɵfac})}return r})();var ka={provide:Qe,useFactory:()=>T(Qe,{optional:!0,skipSelf:!0})||new wa(T(A))};var it=new A$1(`MAT_DATE_RANGE_SELECTION_STRATEGY`);var Ge=7;var Aa=0;var na=(()=>{class r{_changeDetectorRef=T(VF);_dateFormats=T(F,{optional:!0});_dateAdapter=T(A,{optional:!0});_dir=T(we,{optional:!0});_rangeStrategy=T(it,{optional:!0});_rerenderSubscription=Q$1.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let t=this._activeDate,a=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(a,this.minDate,this.maxDate),this._hasSameMonthAndYear(t,this._activeDate)||this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof M?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setRanges(this._selected)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;activeDrag=null;selectedChange=new qe$1;_userSelection=new qe$1;dragStarted=new qe$1;dragEnded=new qe$1;activeDateChange=new qe$1;_matCalendarBody;_monthLabel=zo(``);_weeks=zo([]);_firstWeekOffset=zo(0);_rangeStart=zo(null);_rangeEnd=zo(null);_comparisonRangeStart=zo(null);_comparisonRangeEnd=zo(null);_previewStart=zo(null);_previewEnd=zo(null);_isRange=zo(!1);_todayDate=zo(null);_weekdays=zo([]);constructor(){T(H).load(ve),this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(dg(null)).subscribe(()=>this._init())}ngOnChanges(e){let t=e.comparisonStart||e.comparisonEnd;t&&!t.firstChange&&this._setRanges(this.selected),e.activeDrag&&!this.activeDrag&&this._clearPreview()}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_dateSelected(e){let t=e.value,a=this._getDateFromDayOfMonth(t),i,o;this._selected instanceof M?(i=this._getDateInCurrentMonth(this._selected.start),o=this._getDateInCurrentMonth(this._selected.end)):i=o=this._getDateInCurrentMonth(this._selected),(i!==t||o!==t)&&this.selectedChange.emit(a),this._userSelection.emit({value:a,event:e.event}),this._clearPreview(),this._changeDetectorRef.markForCheck()}_updateActiveDate(e){let t=e.value,a=this._activeDate;this.activeDate=this._getDateFromDayOfMonth(t),this._dateAdapter.compareDate(a,this.activeDate)&&this.activeDateChange.emit(this._activeDate)}_handleCalendarBodyKeydown(e){let t=this._activeDate,a=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,a?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,a?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,-7);break;case 40:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,7);break;case 36:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,1-this._dateAdapter.getDate(this._activeDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,this._dateAdapter.getNumDaysInMonth(this._activeDate)-this._dateAdapter.getDate(this._activeDate));break;case 33:this.activeDate=e.altKey?this._dateAdapter.addCalendarYears(this._activeDate,-1):this._dateAdapter.addCalendarMonths(this._activeDate,-1);break;case 34:this.activeDate=e.altKey?this._dateAdapter.addCalendarYears(this._activeDate,1):this._dateAdapter.addCalendarMonths(this._activeDate,1);break;case 13:case 32:this._selectionKeyPressed=!0,this._canSelect(this._activeDate)&&e.preventDefault();return;case 27:this._previewEnd()!=null&&!bt(e)&&(this._clearPreview(),this.activeDrag?this.dragEnded.emit({value:null,event:e}):(this.selectedChange.emit(null),this._userSelection.emit({value:null,event:e})),e.preventDefault(),e.stopPropagation());return;default:return}this._dateAdapter.compareDate(t,this.activeDate)&&(this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked()),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._canSelect(this._activeDate)&&this._dateSelected({value:this._dateAdapter.getDate(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_init(){this._setRanges(this.selected),this._todayDate.set(this._getCellCompareValue(this._dateAdapter.today())),this._monthLabel.set(this._dateFormats.display.monthLabel?this._dateAdapter.format(this.activeDate,this._dateFormats.display.monthLabel):this._dateAdapter.getMonthNames(`short`)[this._dateAdapter.getMonth(this.activeDate)].toLocaleUpperCase());let e=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),1);this._firstWeekOffset.set((Ge+this._dateAdapter.getDayOfWeek(e)-this._dateAdapter.getFirstDayOfWeek())%Ge),this._initWeekdays(),this._createWeekCells(),this._changeDetectorRef.markForCheck()}_focusActiveCell(e){this._matCalendarBody._focusActiveCell(e)}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_previewChanged({event:e,value:t}){if(this._rangeStrategy){let a=t?t.rawValue:null,i=this._rangeStrategy.createPreview(a,this.selected,e);if(this._previewStart.set(this._getCellCompareValue(i.start)),this._previewEnd.set(this._getCellCompareValue(i.end)),this.activeDrag&&a){let o=this._rangeStrategy.createDrag?.(this.activeDrag.value,this.selected,a,e);o&&(this._previewStart.set(this._getCellCompareValue(o.start)),this._previewEnd.set(this._getCellCompareValue(o.end)))}}}_dragEnded(e){if(this.activeDrag)if(e.value){let t=this._rangeStrategy?.createDrag?.(this.activeDrag.value,this.selected,e.value,e.event);this.dragEnded.emit({value:t??null,event:e.event})}else this.dragEnded.emit({value:null,event:e.event})}_getDateFromDayOfMonth(e){return this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),e)}_initWeekdays(){let e=this._dateAdapter.getFirstDayOfWeek(),t=this._dateAdapter.getDayOfWeekNames(`narrow`),i=this._dateAdapter.getDayOfWeekNames(`long`).map((o,c)=>({long:o,narrow:t[c],id:Aa++}));this._weekdays.set(i.slice(e).concat(i.slice(0,e)))}_createWeekCells(){let e=this._dateAdapter.getNumDaysInMonth(this.activeDate),t=this._dateAdapter.getDateNames(),a=[[]];for(let i=0,o=this._firstWeekOffset();i<e;i++,o++){o==Ge&&(a.push([]),o=0);let c=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),i+1),d=this._shouldEnableDate(c),u=this._dateAdapter.format(c,this._dateFormats.display.dateA11yLabel),s=this.dateClass?this.dateClass(c,`month`):void 0;a[a.length-1].push(new ne(i+1,t[i],u,d,s,this._getCellCompareValue(c),c))}this._weeks.set(a)}_shouldEnableDate(e){return!!e&&(!this.minDate||this._dateAdapter.compareDate(e,this.minDate)>=0)&&(!this.maxDate||this._dateAdapter.compareDate(e,this.maxDate)<=0)&&(!this.dateFilter||this.dateFilter(e))}_getDateInCurrentMonth(e){return e&&this._hasSameMonthAndYear(e,this.activeDate)?this._dateAdapter.getDate(e):null}_hasSameMonthAndYear(e,t){return!!(e&&t&&this._dateAdapter.getMonth(e)==this._dateAdapter.getMonth(t)&&this._dateAdapter.getYear(e)==this._dateAdapter.getYear(t))}_getCellCompareValue(e){if(e){let t=this._dateAdapter.getYear(e),a=this._dateAdapter.getMonth(e),i=this._dateAdapter.getDate(e);return new Date(t,a,i).getTime()}return null}_isRtl(){return this._dir&&this._dir.value===`rtl`}_setRanges(e){e instanceof M?(this._rangeStart.set(this._getCellCompareValue(e.start)),this._rangeEnd.set(this._getCellCompareValue(e.end)),this._isRange.set(!0)):(this._rangeStart.set(this._getCellCompareValue(e)),this._rangeEnd.set(this._rangeStart()),this._isRange.set(!1)),this._comparisonRangeStart.set(this._getCellCompareValue(this.comparisonStart)),this._comparisonRangeEnd.set(this._getCellCompareValue(this.comparisonEnd))}_canSelect(e){return!this.dateFilter||this.dateFilter(e)}_clearPreview(){this._previewStart.set(null),this._previewEnd.set(null)}static ɵfac=function(t){return new(t||r)};static ɵcmp=(function(){let e=(a,i)=>i.id;function t(a,i){if(a&1&&(bi(0,`th`,2)(1,`span`,6),iw(2),Zc(),bi(3,`span`,3),iw(4),Zc()()),a&2){let o=i.$implicit;Wv(2),Th(o.long),Wv(2),Th(o.narrow)}}return EI({type:r,selectors:[[`mat-month-view`]],viewQuery:function(i,o){if(i&1&&fh(G,5),i&2){let c;kD(c=LD())&&(o._matCalendarBody=c.first)}},inputs:{activeDate:`activeDate`,selected:`selected`,minDate:`minDate`,maxDate:`maxDate`,dateFilter:`dateFilter`,dateClass:`dateClass`,comparisonStart:`comparisonStart`,comparisonEnd:`comparisonEnd`,startDateAccessibleName:`startDateAccessibleName`,endDateAccessibleName:`endDateAccessibleName`,activeDrag:`activeDrag`},outputs:{selectedChange:`selectedChange`,_userSelection:`_userSelection`,dragStarted:`dragStarted`,dragEnded:`dragEnded`,activeDateChange:`activeDateChange`},exportAs:[`matMonthView`],features:[qm],decls:8,vars:14,consts:[[`role`,`grid`,1,`mat-calendar-table`],[1,`mat-calendar-table-header`],[`scope`,`col`],[`aria-hidden`,`true`],[`colspan`,`7`,1,`mat-calendar-table-header-divider`],[`mat-calendar-body`,``,3,`selectedValueChange`,`activeDateChange`,`previewChange`,`dragStarted`,`dragEnded`,`keyup`,`keydown`,`label`,`rows`,`todayValue`,`startValue`,`endValue`,`comparisonStart`,`comparisonEnd`,`previewStart`,`previewEnd`,`isRange`,`labelMinRequiredCells`,`activeCell`,`startDateAccessibleName`,`endDateAccessibleName`],[1,`cdk-visually-hidden`]],template:function(i,o){i&1&&(bi(0,`table`,0)(1,`thead`,1)(2,`tr`),ID(3,t,5,2,`th`,2,e),Zc(),bi(5,`tr`,3),nh(6,`th`,4),Zc()(),bi(7,`tbody`,5),ch(`selectedValueChange`,function(d){return o._dateSelected(d)})(`activeDateChange`,function(d){return o._updateActiveDate(d)})(`previewChange`,function(d){return o._previewChanged(d)})(`dragStarted`,function(d){return o.dragStarted.emit(d)})(`dragEnded`,function(d){return o._dragEnded(d)})(`keyup`,function(d){return o._handleCalendarBodyKeyup(d)})(`keydown`,function(d){return o._handleCalendarBodyKeydown(d)}),Zc()()),i&2&&(Wv(3),DD(o._weekdays()),Wv(4),th(`label`,o._monthLabel())(`rows`,o._weeks())(`todayValue`,o._todayDate())(`startValue`,o._rangeStart())(`endValue`,o._rangeEnd())(`comparisonStart`,o._comparisonRangeStart())(`comparisonEnd`,o._comparisonRangeEnd())(`previewStart`,o._previewStart())(`previewEnd`,o._previewEnd())(`isRange`,o._isRange())(`labelMinRequiredCells`,3)(`activeCell`,o._dateAdapter.getDate(o.activeDate)-1)(`startDateAccessibleName`,o.startDateAccessibleName)(`endDateAccessibleName`,o.endDateAccessibleName))},dependencies:[G],encapsulation:2})})()}return r})();var S=24;var qe=4;var ra=(()=>{class r{_changeDetectorRef=T(VF);_dateAdapter=T(A,{optional:!0});_dir=T(we,{optional:!0});_rerenderSubscription=Q$1.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let t=this._activeDate,a=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(a,this.minDate,this.maxDate),sa(this._dateAdapter,t,this._activeDate,this.minDate,this.maxDate)||this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof M?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setSelectedYear(e)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;selectedChange=new qe$1;yearSelected=new qe$1;activeDateChange=new qe$1;_matCalendarBody;_years=zo([]);_todayYear=zo(0);_selectedYear=zo(null);constructor(){this._dateAdapter,this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(dg(null)).subscribe(()=>this._init())}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_init(){this._todayYear.set(this._dateAdapter.getYear(this._dateAdapter.today()));let t=this._dateAdapter.getYear(this._activeDate)-ae(this._dateAdapter,this.activeDate,this.minDate,this.maxDate),a=[];for(let i=0,o=[];i<S;i++)o.push(t+i),o.length==qe&&(a.push(o.map(c=>this._createCellForYear(c))),o=[]);this._years.set(a),this._changeDetectorRef.markForCheck()}_yearSelected(e){let t=e.value,a=this._dateAdapter.createDate(t,0,1),i=this._getDateFromYear(t);this.yearSelected.emit(a),this.selectedChange.emit(i)}_updateActiveDate(e){let t=e.value,a=this._activeDate;this.activeDate=this._getDateFromYear(t),this._dateAdapter.compareDate(a,this.activeDate)&&this.activeDateChange.emit(this.activeDate)}_handleCalendarBodyKeydown(e){let t=this._activeDate,a=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,a?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,a?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,-qe);break;case 40:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,qe);break;case 36:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,-ae(this._dateAdapter,this.activeDate,this.minDate,this.maxDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,S-ae(this._dateAdapter,this.activeDate,this.minDate,this.maxDate)-1);break;case 33:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?-S*10:-S);break;case 34:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?S*10:S);break;case 13:case 32:this._selectionKeyPressed=!0;break;default:return}this._dateAdapter.compareDate(t,this.activeDate)&&this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked(),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._yearSelected({value:this._dateAdapter.getYear(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_getActiveCell(){return ae(this._dateAdapter,this.activeDate,this.minDate,this.maxDate)}_focusActiveCell(){this._matCalendarBody._focusActiveCell()}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_getDateFromYear(e){let t=this._dateAdapter.getMonth(this.activeDate),a=this._dateAdapter.getNumDaysInMonth(this._dateAdapter.createDate(e,t,1));return this._dateAdapter.createDate(e,t,Math.min(this._dateAdapter.getDate(this.activeDate),a))}_createCellForYear(e){let t=this._dateAdapter.createDate(e,0,1),a=this._dateAdapter.getYearName(t),i=this.dateClass?this.dateClass(t,`multi-year`):void 0;return new ne(e,a,a,this._shouldEnableYear(e),i)}_shouldEnableYear(e){if(e==null||this.maxDate&&e>this._dateAdapter.getYear(this.maxDate)||this.minDate&&e<this._dateAdapter.getYear(this.minDate))return!1;if(!this.dateFilter)return!0;let t=this._dateAdapter.createDate(e,0,1);for(let a=t;this._dateAdapter.getYear(a)==e;a=this._dateAdapter.addCalendarDays(a,1))if(this.dateFilter(a))return!0;return!1}_isRtl(){return this._dir&&this._dir.value===`rtl`}_setSelectedYear(e){if(this._selectedYear.set(null),e instanceof M){let t=e.start||e.end;t&&this._selectedYear.set(this._dateAdapter.getYear(t))}else e&&this._selectedYear.set(this._dateAdapter.getYear(e))}static ɵfac=function(t){return new(t||r)};static ɵcmp=EI({type:r,selectors:[[`mat-multi-year-view`]],viewQuery:function(t,a){if(t&1&&fh(G,5),t&2){let i;kD(i=LD())&&(a._matCalendarBody=i.first)}},inputs:{activeDate:`activeDate`,selected:`selected`,minDate:`minDate`,maxDate:`maxDate`,dateFilter:`dateFilter`,dateClass:`dateClass`},outputs:{selectedChange:`selectedChange`,yearSelected:`yearSelected`,activeDateChange:`activeDateChange`},exportAs:[`matMultiYearView`],decls:5,vars:7,consts:[[`role`,`grid`,1,`mat-calendar-table`],[`aria-hidden`,`true`,1,`mat-calendar-table-header`],[`colspan`,`4`,1,`mat-calendar-table-header-divider`],[`mat-calendar-body`,``,3,`selectedValueChange`,`activeDateChange`,`keyup`,`keydown`,`rows`,`todayValue`,`startValue`,`endValue`,`numCols`,`cellAspectRatio`,`activeCell`]],template:function(t,a){t&1&&(bi(0,`table`,0)(1,`thead`,1)(2,`tr`),nh(3,`th`,2),Zc()(),bi(4,`tbody`,3),ch(`selectedValueChange`,function(o){return a._yearSelected(o)})(`activeDateChange`,function(o){return a._updateActiveDate(o)})(`keyup`,function(o){return a._handleCalendarBodyKeyup(o)})(`keydown`,function(o){return a._handleCalendarBodyKeydown(o)}),Zc()()),t&2&&(Wv(4),th(`rows`,a._years())(`todayValue`,a._todayYear())(`startValue`,a._selectedYear())(`endValue`,a._selectedYear())(`numCols`,4)(`cellAspectRatio`,4/7)(`activeCell`,a._getActiveCell()))},dependencies:[G],encapsulation:2})}return r})();function sa(r,n,e,t,a){let i=r.getYear(n),o=r.getYear(e),c=da(r,t,a);return Math.floor((i-c)/S)===Math.floor((o-c)/S)}function ae(r,n,e,t){return Ma(r.getYear(n)-da(r,e,t),S)}function da(r,n,e){let t=0;return e?t=r.getYear(e)-S+1:n&&(t=r.getYear(n)),t}function Ma(r,n){return(r%n+n)%n}var ia=(()=>{class r{_changeDetectorRef=T(VF);_dateFormats=T(F,{optional:!0});_dateAdapter=T(A,{optional:!0});_dir=T(we,{optional:!0});_rerenderSubscription=Q$1.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let t=this._activeDate,a=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(a,this.minDate,this.maxDate),this._dateAdapter.getYear(t)!==this._dateAdapter.getYear(this._activeDate)&&this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof M?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setSelectedMonth(e)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;selectedChange=new qe$1;monthSelected=new qe$1;activeDateChange=new qe$1;_matCalendarBody;_months=zo([]);_yearLabel=zo(``);_todayMonth=zo(null);_selectedMonth=zo(null);constructor(){this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(dg(null)).subscribe(()=>this._init())}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_monthSelected(e){let t=e.value,a=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),t,1);this.monthSelected.emit(a);let i=this._getDateFromMonth(t);this.selectedChange.emit(i)}_updateActiveDate(e){let t=e.value,a=this._activeDate;this.activeDate=this._getDateFromMonth(t),this._dateAdapter.compareDate(a,this.activeDate)&&this.activeDateChange.emit(this.activeDate)}_handleCalendarBodyKeydown(e){let t=this._activeDate,a=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,a?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,a?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,-4);break;case 40:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,4);break;case 36:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,-this._dateAdapter.getMonth(this._activeDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,11-this._dateAdapter.getMonth(this._activeDate));break;case 33:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?-10:-1);break;case 34:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?10:1);break;case 13:case 32:this._selectionKeyPressed=!0;break;default:return}this._dateAdapter.compareDate(t,this.activeDate)&&(this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked()),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._monthSelected({value:this._dateAdapter.getMonth(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_init(){this._setSelectedMonth(this.selected),this._todayMonth.set(this._getMonthInCurrentYear(this._dateAdapter.today())),this._yearLabel.set(this._dateAdapter.getYearName(this.activeDate));let e=this._dateAdapter.getMonthNames(`short`);this._months.set([[0,1,2,3],[4,5,6,7],[8,9,10,11]].map(t=>t.map(a=>this._createCellForMonth(a,e[a])))),this._changeDetectorRef.markForCheck()}_focusActiveCell(){this._matCalendarBody._focusActiveCell()}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_getMonthInCurrentYear(e){return e&&this._dateAdapter.getYear(e)==this._dateAdapter.getYear(this.activeDate)?this._dateAdapter.getMonth(e):null}_getDateFromMonth(e){let t=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,1),a=this._dateAdapter.getNumDaysInMonth(t);return this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,Math.min(this._dateAdapter.getDate(this.activeDate),a))}_createCellForMonth(e,t){let a=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,1),i=this._dateAdapter.format(a,this._dateFormats.display.monthYearA11yLabel),o=this.dateClass?this.dateClass(a,`year`):void 0;return new ne(e,t.toLocaleUpperCase(),i,this._shouldEnableMonth(e),o)}_shouldEnableMonth(e){let t=this._dateAdapter.getYear(this.activeDate);if(e==null||this._isYearAndMonthAfterMaxDate(t,e)||this._isYearAndMonthBeforeMinDate(t,e))return!1;if(!this.dateFilter)return!0;let a=this._dateAdapter.createDate(t,e,1);for(let i=a;this._dateAdapter.getMonth(i)==e;i=this._dateAdapter.addCalendarDays(i,1))if(this.dateFilter(i))return!0;return!1}_isYearAndMonthAfterMaxDate(e,t){if(this.maxDate){let a=this._dateAdapter.getYear(this.maxDate),i=this._dateAdapter.getMonth(this.maxDate);return e>a||e===a&&t>i}return!1}_isYearAndMonthBeforeMinDate(e,t){if(this.minDate){let a=this._dateAdapter.getYear(this.minDate),i=this._dateAdapter.getMonth(this.minDate);return e<a||e===a&&t<i}return!1}_isRtl(){return this._dir&&this._dir.value===`rtl`}_setSelectedMonth(e){e instanceof M?this._selectedMonth.set(this._getMonthInCurrentYear(e.start)||this._getMonthInCurrentYear(e.end)):this._selectedMonth.set(this._getMonthInCurrentYear(e))}static ɵfac=function(t){return new(t||r)};static ɵcmp=EI({type:r,selectors:[[`mat-year-view`]],viewQuery:function(t,a){if(t&1&&fh(G,5),t&2){let i;kD(i=LD())&&(a._matCalendarBody=i.first)}},inputs:{activeDate:`activeDate`,selected:`selected`,minDate:`minDate`,maxDate:`maxDate`,dateFilter:`dateFilter`,dateClass:`dateClass`},outputs:{selectedChange:`selectedChange`,monthSelected:`monthSelected`,activeDateChange:`activeDateChange`},exportAs:[`matYearView`],decls:5,vars:9,consts:[[`role`,`grid`,1,`mat-calendar-table`],[`aria-hidden`,`true`,1,`mat-calendar-table-header`],[`colspan`,`4`,1,`mat-calendar-table-header-divider`],[`mat-calendar-body`,``,3,`selectedValueChange`,`activeDateChange`,`keyup`,`keydown`,`label`,`rows`,`todayValue`,`startValue`,`endValue`,`labelMinRequiredCells`,`numCols`,`cellAspectRatio`,`activeCell`]],template:function(t,a){t&1&&(bi(0,`table`,0)(1,`thead`,1)(2,`tr`),nh(3,`th`,2),Zc()(),bi(4,`tbody`,3),ch(`selectedValueChange`,function(o){return a._monthSelected(o)})(`activeDateChange`,function(o){return a._updateActiveDate(o)})(`keyup`,function(o){return a._handleCalendarBodyKeyup(o)})(`keydown`,function(o){return a._handleCalendarBodyKeydown(o)}),Zc()()),t&2&&(Wv(4),th(`label`,a._yearLabel())(`rows`,a._months())(`todayValue`,a._todayMonth())(`startValue`,a._selectedMonth())(`endValue`,a._selectedMonth())(`labelMinRequiredCells`,2)(`numCols`,4)(`cellAspectRatio`,4/7)(`activeCell`,a._dateAdapter.getMonth(a.activeDate)))},dependencies:[G],encapsulation:2})}return r})();var Sa=(()=>{class r{_intl=T(q);calendar=T(re);_dateAdapter=T(A,{optional:!0});_dateFormats=T(F,{optional:!0});_periodButtonText;_periodButtonDescription;_periodButtonLabel;_prevButtonLabel;_nextButtonLabel;constructor(){T(H).load(ve);let e=T(VF);this._updateLabels(),this.calendar.stateChanges.subscribe(()=>{this._updateLabels(),e.markForCheck()})}get periodButtonText(){return this._periodButtonText}get periodButtonDescription(){return this._periodButtonDescription}get periodButtonLabel(){return this._periodButtonLabel}get prevButtonLabel(){return this._prevButtonLabel}get nextButtonLabel(){return this._nextButtonLabel}currentPeriodClicked(){this.calendar.currentView=this.calendar.currentView==`month`?`multi-year`:`month`}previousClicked(){this.previousEnabled()&&(this.calendar.activeDate=this.calendar.currentView==`month`?this._dateAdapter.addCalendarMonths(this.calendar.activeDate,-1):this._dateAdapter.addCalendarYears(this.calendar.activeDate,this.calendar.currentView==`year`?-1:-S))}nextClicked(){this.nextEnabled()&&(this.calendar.activeDate=this.calendar.currentView==`month`?this._dateAdapter.addCalendarMonths(this.calendar.activeDate,1):this._dateAdapter.addCalendarYears(this.calendar.activeDate,this.calendar.currentView==`year`?1:S))}previousEnabled(){return this.calendar.minDate?!this.calendar.minDate||!this._isSameView(this.calendar.activeDate,this.calendar.minDate):!0}nextEnabled(){return!this.calendar.maxDate||!this._isSameView(this.calendar.activeDate,this.calendar.maxDate)}_updateLabels(){let e=this.calendar,t=this._intl,a=this._dateAdapter;e.currentView===`month`?(this._periodButtonText=a.format(e.activeDate,this._dateFormats.display.monthYearLabel).toLocaleUpperCase(),this._periodButtonDescription=a.format(e.activeDate,this._dateFormats.display.monthYearLabel).toLocaleUpperCase(),this._periodButtonLabel=t.switchToMultiYearViewLabel,this._prevButtonLabel=t.prevMonthLabel,this._nextButtonLabel=t.nextMonthLabel):e.currentView===`year`?(this._periodButtonText=a.getYearName(e.activeDate),this._periodButtonDescription=a.getYearName(e.activeDate),this._periodButtonLabel=t.switchToMonthViewLabel,this._prevButtonLabel=t.prevYearLabel,this._nextButtonLabel=t.nextYearLabel):(this._periodButtonText=t.formatYearRange(...this._formatMinAndMaxYearLabels()),this._periodButtonDescription=t.formatYearRangeLabel(...this._formatMinAndMaxYearLabels()),this._periodButtonLabel=t.switchToMonthViewLabel,this._prevButtonLabel=t.prevMultiYearLabel,this._nextButtonLabel=t.nextMultiYearLabel)}_isSameView(e,t){return this.calendar.currentView==`month`?this._dateAdapter.getYear(e)==this._dateAdapter.getYear(t)&&this._dateAdapter.getMonth(e)==this._dateAdapter.getMonth(t):this.calendar.currentView==`year`?this._dateAdapter.getYear(e)==this._dateAdapter.getYear(t):sa(this._dateAdapter,e,t,this.calendar.minDate,this.calendar.maxDate)}_formatMinAndMaxYearLabels(){let t=this._dateAdapter.getYear(this.calendar.activeDate)-ae(this._dateAdapter,this.calendar.activeDate,this.calendar.minDate,this.calendar.maxDate),a=t+S-1;return[this._dateAdapter.getYearName(this._dateAdapter.createDate(t,0,1)),this._dateAdapter.getYearName(this._dateAdapter.createDate(a,0,1))]}_periodButtonLabelId=T(he).getId(`mat-calendar-period-label-`);static ɵfac=function(t){return new(t||r)};static ɵcmp=(function(){return EI({type:r,selectors:[[`mat-calendar-header`]],exportAs:[`matCalendarHeader`],ngContentSelectors:[`*`],decls:17,vars:13,consts:[[1,`mat-calendar-header`],[1,`mat-calendar-controls`],[`aria-live`,`polite`,1,`cdk-visually-hidden`,3,`id`],[`matButton`,``,`type`,`button`,1,`mat-calendar-period-button`,3,`click`],[`aria-hidden`,`true`],[`viewBox`,`0 0 10 5`,`focusable`,`false`,`aria-hidden`,`true`,1,`mat-calendar-arrow`],[`points`,`0,0 5,5 10,0`],[1,`mat-calendar-spacer`],[`matIconButton`,``,`type`,`button`,`disabledInteractive`,``,1,`mat-calendar-previous-button`,3,`click`,`disabled`,`matTooltip`],[`viewBox`,`0 0 24 24`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z`],[`matIconButton`,``,`type`,`button`,`disabledInteractive`,``,1,`mat-calendar-next-button`,3,`click`,`disabled`,`matTooltip`],[`d`,`M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z`]],template:function(a,i){a&1&&(AD(),bi(0,`div`,0)(1,`div`,1)(2,`span`,2),iw(3),Zc(),bi(4,`button`,3),ch(`click`,function(){return i.currentPeriodClicked()}),bi(5,`span`,4),iw(6),Zc(),Fu(),bi(7,`svg`,5),nh(8,`polygon`,6),Zc()(),ju(),nh(9,`div`,7),RD(10),bi(11,`button`,8),ch(`click`,function(){return i.previousClicked()}),Fu(),bi(12,`svg`,9),nh(13,`path`,10),Zc()(),ju(),bi(14,`button`,11),ch(`click`,function(){return i.nextClicked()}),Fu(),bi(15,`svg`,9),nh(16,`path`,12),Zc()()()()),a&2&&(Wv(2),th(`id`,i._periodButtonLabelId),Wv(),Th(i.periodButtonDescription),Wv(),eh(`aria-label`,i.periodButtonLabel)(`aria-describedby`,i._periodButtonLabelId),Wv(2),Th(i.periodButtonText),Wv(),vh(`mat-calendar-invert`,i.calendar.currentView!==`month`),Wv(4),th(`disabled`,!i.previousEnabled())(`matTooltip`,i.prevButtonLabel),eh(`aria-label`,i.prevButtonLabel),Wv(3),th(`disabled`,!i.nextEnabled())(`matTooltip`,i.nextButtonLabel),eh(`aria-label`,i.nextButtonLabel))},dependencies:[et,O$1,It],encapsulation:2})})()}return r})();var re=(()=>{class r{_dateAdapter=T(A,{optional:!0});_dateFormats=T(F,{optional:!0});_changeDetectorRef=T(VF);_elementRef=T(Or);headerComponent;_calendarHeaderPortal;_intlChanges;_moveFocusOnNextTick=!1;get startAt(){return this._startAt}set startAt(e){this._startAt=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_startAt=null;startView=`month`;get selected(){return this._selected}set selected(e){e instanceof M?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;selectedChange=new qe$1;yearSelected=new qe$1;monthSelected=new qe$1;viewChanged=new qe$1(!0);_userSelection=new qe$1;_userDragDrop=new qe$1;monthView;yearView;multiYearView;get activeDate(){return this._clampedActiveDate}set activeDate(e){this._clampedActiveDate=this._dateAdapter.clampDate(e,this.minDate,this.maxDate),this.stateChanges.next(),this._changeDetectorRef.markForCheck()}_clampedActiveDate;get currentView(){return this._currentView}set currentView(e){let t=this._currentView!==e?e:null;this._currentView=e,this._moveFocusOnNextTick=!0,this._changeDetectorRef.markForCheck(),t&&(this.stateChanges.next(),this.viewChanged.emit(t))}_currentView;_activeDrag=null;stateChanges=new J;constructor(){this._intlChanges=T(q).changes.subscribe(()=>{this._changeDetectorRef.markForCheck(),this.stateChanges.next()})}ngAfterContentInit(){this._calendarHeaderPortal=new E$1(this.headerComponent||Sa),this.activeDate=this.startAt||this._dateAdapter.today(),this._currentView=this.startView}ngAfterViewChecked(){this._moveFocusOnNextTick&&(this._moveFocusOnNextTick=!1,this.focusActiveCell())}ngOnDestroy(){this._intlChanges.unsubscribe(),this.stateChanges.complete()}ngOnChanges(e){let t=e.minDate&&!this._dateAdapter.sameDate(e.minDate.previousValue,e.minDate.currentValue)?e.minDate:void 0,a=e.maxDate&&!this._dateAdapter.sameDate(e.maxDate.previousValue,e.maxDate.currentValue)?e.maxDate:void 0,i=t||a||e.dateFilter;if(i&&!i.firstChange){let o=this._getCurrentViewComponent();o&&(this._elementRef.nativeElement.contains(me())&&(this._moveFocusOnNextTick=!0),this._changeDetectorRef.detectChanges(),o._init())}this.stateChanges.next()}focusActiveCell(){this._getCurrentViewComponent()?._focusActiveCell(!1)}updateTodaysDate(){this._getCurrentViewComponent()?._init()}_dateSelected(e){let t=e.value;(this.selected instanceof M||t&&!this._dateAdapter.sameDate(t,this.selected))&&this.selectedChange.emit(t),this._userSelection.emit(e)}_yearSelectedInMultiYearView(e){this.yearSelected.emit(e)}_monthSelectedInYearView(e){this.monthSelected.emit(e)}_goToDateInView(e,t){this.activeDate=e,this.currentView=t}_dragStarted(e){this._activeDrag=e}_dragEnded(e){this._activeDrag&&(e.value&&this._userDragDrop.emit(e),this._activeDrag=null)}_getCurrentViewComponent(){return this.monthView||this.yearView||this.multiYearView}static ɵfac=function(t){return new(t||r)};static ɵcmp=(function(){function e(o,c){}function t(o,c){if(o&1){let d=ND();bi(0,`mat-month-view`,4),Sh(`activeDateChange`,function(s){Tu(d);let m=SD();return lw(m.activeDate,s)||(m.activeDate=s),_u(s)}),ch(`_userSelection`,function(s){Tu(d);let m=SD();return _u(m._dateSelected(s))})(`dragStarted`,function(s){Tu(d);let m=SD();return _u(m._dragStarted(s))})(`dragEnded`,function(s){Tu(d);let m=SD();return _u(m._dragEnded(s))}),Zc()}if(o&2){let d=SD();Mh(`activeDate`,d.activeDate),th(`selected`,d.selected)(`dateFilter`,d.dateFilter)(`maxDate`,d.maxDate)(`minDate`,d.minDate)(`dateClass`,d.dateClass)(`comparisonStart`,d.comparisonStart)(`comparisonEnd`,d.comparisonEnd)(`startDateAccessibleName`,d.startDateAccessibleName)(`endDateAccessibleName`,d.endDateAccessibleName)(`activeDrag`,d._activeDrag)}}function a(o,c){if(o&1){let d=ND();bi(0,`mat-year-view`,5),Sh(`activeDateChange`,function(s){Tu(d);let m=SD();return lw(m.activeDate,s)||(m.activeDate=s),_u(s)}),ch(`monthSelected`,function(s){Tu(d);let m=SD();return _u(m._monthSelectedInYearView(s))})(`selectedChange`,function(s){Tu(d);let m=SD();return _u(m._goToDateInView(s,`month`))}),Zc()}if(o&2){let d=SD();Mh(`activeDate`,d.activeDate),th(`selected`,d.selected)(`dateFilter`,d.dateFilter)(`maxDate`,d.maxDate)(`minDate`,d.minDate)(`dateClass`,d.dateClass)}}function i(o,c){if(o&1){let d=ND();bi(0,`mat-multi-year-view`,6),Sh(`activeDateChange`,function(s){Tu(d);let m=SD();return lw(m.activeDate,s)||(m.activeDate=s),_u(s)}),ch(`yearSelected`,function(s){Tu(d);let m=SD();return _u(m._yearSelectedInMultiYearView(s))})(`selectedChange`,function(s){Tu(d);let m=SD();return _u(m._goToDateInView(s,`year`))}),Zc()}if(o&2){let d=SD();Mh(`activeDate`,d.activeDate),th(`selected`,d.selected)(`dateFilter`,d.dateFilter)(`maxDate`,d.maxDate)(`minDate`,d.minDate)(`dateClass`,d.dateClass)}}return EI({type:r,selectors:[[`mat-calendar`]],viewQuery:function(c,d){if(c&1&&fh(na,5)(ia,5)(ra,5),c&2){let u;kD(u=LD())&&(d.monthView=u.first),kD(u=LD())&&(d.yearView=u.first),kD(u=LD())&&(d.multiYearView=u.first)}},hostAttrs:[1,`mat-calendar`],inputs:{headerComponent:`headerComponent`,startAt:`startAt`,startView:`startView`,selected:`selected`,minDate:`minDate`,maxDate:`maxDate`,dateFilter:`dateFilter`,dateClass:`dateClass`,comparisonStart:`comparisonStart`,comparisonEnd:`comparisonEnd`,startDateAccessibleName:`startDateAccessibleName`,endDateAccessibleName:`endDateAccessibleName`},outputs:{selectedChange:`selectedChange`,yearSelected:`yearSelected`,monthSelected:`monthSelected`,viewChanged:`viewChanged`,_userSelection:`_userSelection`,_userDragDrop:`_userDragDrop`},exportAs:[`matCalendar`],features:[mw([ka]),qm],decls:5,vars:2,consts:[[3,`cdkPortalOutlet`],[`cdkMonitorSubtreeFocus`,``,`tabindex`,`-1`,1,`mat-calendar-content`],[3,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`,`comparisonStart`,`comparisonEnd`,`startDateAccessibleName`,`endDateAccessibleName`,`activeDrag`],[3,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`],[3,`activeDateChange`,`_userSelection`,`dragStarted`,`dragEnded`,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`,`comparisonStart`,`comparisonEnd`,`startDateAccessibleName`,`endDateAccessibleName`,`activeDrag`],[3,`activeDateChange`,`monthSelected`,`selectedChange`,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`],[3,`activeDateChange`,`yearSelected`,`selectedChange`,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`]],template:function(c,d){if(c&1&&(Up(0,e,0,0,`ng-template`,0),bi(1,`div`,1),gD(2,t,1,11,`mat-month-view`,2)(3,a,1,6,`mat-year-view`,3)(4,i,1,6,`mat-multi-year-view`,3),Zc()),c&2){let u;th(`cdkPortalOutlet`,d._calendarHeaderPortal),Wv(2),yD((u=d.currentView)===`month`?2:u===`year`?3:u===`multi-year`?4:-1)}},dependencies:[re$1,Ut,na,ia,ra],styles:[`.mat-calendar {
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
`],encapsulation:2})})()}return r})();var ot=(r,n=2)=>String(r).padStart(n,`0`);var la=`2023-01-01`;var ca={parse:{dateInput:null},display:{dateInput:`DD.MM.YYYY`,monthYearLabel:`MMMM YYYY`,dateA11yLabel:`D MMMM YYYY`,monthYearA11yLabel:`MMMM YYYY`}};var Q=class r extends A{context=zo(null);getYear(n){return Number(n.slice(0,4))}getMonth(n){return Number(n.slice(5,7))-1}getDate(n){return Number(n.slice(8))}getDayOfWeek(n){return Xa(n)}getMonthNames(n){return Array.from({length:12},(e,t)=>this.format(this.createDate(2023,t,1),n===`long`?`MMMM`:`MMM`))}getDateNames(){return Array.from({length:31},(n,e)=>String(e+1))}getDayOfWeekNames(n){return Array.from({length:7},(e,t)=>this.format(U(la,t,`day`),n===`long`?`dddd`:`dd`))}getYearName(n){return n.slice(0,4)}getFirstDayOfWeek(){return this.context()?.firstDayOfWeek===`sunday`?0:1}getNumDaysInMonth(n){return this.getDate(Qa(n,`month`))}clone(n){return n}createDate(n,e,t){return`${ot(n,4)}-${ot(e+1)}-${ot(t)}`}today(){let n=this.context();return n?ie(n.referenceInstant,n.timezone):la}parse(n){return this.isDateInstance(n)?n:null}format(n,e){return ee(n,e,this.context()?.locale)}addCalendarYears(n,e){return U(n,e,`year`)}addCalendarMonths(n,e){return U(n,e,`month`)}addCalendarDays(n,e){return U(n,e,`day`)}toIso8601(n){return n}isDateInstance(n){return typeof n==`string`&&qa(n)}isValid(n){return qa(n)}invalid(){return``}static ɵfac=(()=>{let n;return function(t){return(n||(n=dy(r)))(t||r)}})();static ɵprov=le({token:r,factory:r.ɵfac})};var xa=[`field`];function Ia(r,n){if(r&1){let e=ND();bi(0,`div`,8)(1,`mat-calendar`,9),ch(`selectedChange`,function(a){Tu(e);let i=SD();return _u(i.choose(a))}),Zc(),bi(2,`button`,10),ch(`click`,function(){Tu(e);let a=SD();return _u(a.apply())}),iw(3),Zc()()}if(r&2){let e=SD();th(`id`,e.controlId()+`-dialog`),eh(`aria-label`,e.text(`CALENDAR.SELECT_DATE`)),Wv(),th(`startAt`,e.selected().start)(`selected`,e.selected()),Wv(2),Th(e.text(`CALENDAR.APPLY`))}}var Se=r=>new M(r?.firstDate??null,r?.lastDate??null);var pa=class r{controlId=RF.required();context=RF.required();mode=RF.required();value=RF.required();error=RF(``);valueChange=AF();formatter=T(p$1);adapter=T(Q);field=kF.required(`field`);material=kF.required(We$1);calendar=kF(re);opened=zo(!1);draft=Ow(()=>_(this.mode(),this.value(),this.context()).range);selected=Aw(()=>Se(this.draft()));display=Aw(()=>{let n=this.value()?.range,e=n?.firstDate,t=n?.lastDate??e,a=this.context().dateFormat===`american`?`MM.DD.YYYY`:`DD.MM.YYYY`;return e&&t?`${ee(e,a)} \u2013 ${ee(t,a)}`:``});constructor(){UF(()=>this.calendar()?.focusActiveCell()),Zu(()=>{let e=this.material();e.errorState=!!this.error(),e.stateChanges.next()});let n=T(q);Zu(()=>{this.adapter.context.set(this.context());let e=this.text(`K1_ACCESSIBILITY.PREVIOUS_YEAR`),t=this.text(`K1_ACCESSIBILITY.NEXT_YEAR`),a=this.text(`CALENDAR.SELECT_DATE`);Object.assign(n,{calendarLabel:this.text(`K1_ACCESSIBILITY.CALENDAR`),prevMonthLabel:this.text(`K1_ACCESSIBILITY.PREVIOUS_MONTH`),nextMonthLabel:this.text(`K1_ACCESSIBILITY.NEXT_MONTH`),prevYearLabel:e,nextYearLabel:t,prevMultiYearLabel:`${e} (\u221224)`,nextMultiYearLabel:`${t} (+24)`,switchToMonthViewLabel:a,switchToMultiYearViewLabel:a})})}text(n){return this.formatter.format(n,{},this.context().locale)}open(n){n?.preventDefault(),this.opened.set(!0)}close(n){this.opened()&&(this.opened.set(!1),n&&this.field().nativeElement.focus())}apply(){let n=this.draft();n&&!this.given(n)&&this.valueChange.emit({range:n}),this.close(!0)}choose(n){if(n===null){this.close(!0);return}let e=this.selected(),{start:t,end:a}=this.selectionFinished(n,e),i={firstDate:t,lastDate:a};t===e.start&&a===e.end&&this.given(i)||(this.draft.set(i),this.valueChange.emit({range:i}))}given({firstDate:n,lastDate:e}){let t=this.value()?.range;return!!t&&t.firstDate===n&&(t.lastDate??null)===e}selectionFinished(n,e){if(n===null)return e;let t={range:{firstDate:e.start,lastDate:e.end}},a=this.mode();return Se((a===`RANGE_MONTH`?O(a,t,n):p(a,t,n,this.context())).range)}createPreview(n,e){let t=this.mode();if(n===null)return Se();if(t===`RANGE`)return e.start&&!e.end?this.selectionFinished(n,e):Se();let a=t===`RANGE_WEEK`?`week`:`month`,i=this.context().firstDayOfWeek;return new M(ba$1(n,a,i),Qa(n,a,i))}static ɵfac=function(e){return new(e||r)};static ɵcmp=EI({type:r,selectors:[[`un-date-range`]],viewQuery:function(e,t){e&1&&hh(t.field,xa,5)(t.material,We$1,5)(t.calendar,re,5),e&2&&PD(3)},inputs:{controlId:[1,`controlId`],context:[1,`context`],mode:[1,`mode`],value:[1,`value`],error:[1,`error`]},outputs:{valueChange:`valueChange`},features:[mw([{provide:g,useValue:K},p$1,q,Q,{provide:A,useExisting:Q},{provide:F,useValue:ca},{provide:it,useExisting:_o(()=>r)}])],decls:9,vars:12,consts:[[`origin`,`cdkOverlayOrigin`],[`field`,``],[`cdkOverlayOrigin`,``,`appearance`,`outline`,`subscriptSizing`,`dynamic`,3,`click`],[`matInput`,``,`type`,`text`,`role`,`combobox`,`readonly`,``,`aria-haspopup`,`dialog`,1,`value`,3,`keydown.enter`,`keydown.space`,`keydown.arrowdown`,`keydown.escape`,`id`,`value`,`placeholder`],[`matSuffix`,``,1,`suffix`],[`unIcon`,`arrow_drop_down`,1,`arrow`],[`role`,`alert`],[`cdkConnectedOverlay`,``,3,`overlayOutsideClick`,`overlayKeydown`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayOpen`,`cdkConnectedOverlayPush`,`cdkConnectedOverlayOffsetY`,`cdkConnectedOverlayDisableClose`],[`role`,`dialog`,`cdkTrapFocus`,``,1,`panel`,3,`id`],[3,`selectedChange`,`startAt`,`selected`],[`matButton`,`filled`,`type`,`button`,1,`un-mat-square`,`apply`,3,`click`]],template:function(e,t){if(e&1){let a=ND();bi(0,`mat-form-field`,2,0),ch(`click`,function(){return t.open()}),bi(2,`input`,3,1),ch(`keydown.enter`,function(o){return t.open(o)})(`keydown.space`,function(o){return t.open(o)})(`keydown.arrowdown`,function(o){return t.open(o)})(`keydown.escape`,function(){return t.close(!0)}),Zc(),bi(4,`span`,4),nh(5,`mat-icon`,5),Zc(),bi(6,`mat-error`,6),iw(7),Zc()(),Up(8,Ia,4,5,`ng-template`,7),ch(`overlayOutsideClick`,function(o){Tu(a);let c=FD(1);return _u(c.elementRef.nativeElement.contains(o.target)||t.close(!1))})(`overlayKeydown`,function(o){return o.key===`Escape`&&t.close(!0)})}if(e&2){let a=FD(1);Wv(2),th(`id`,t.controlId())(`value`,t.display())(`placeholder`,t.text(`CALENDAR.SELECT_DATE`)),eh(`aria-label`,t.text(`CALENDAR.SELECT_DATE`))(`aria-expanded`,t.opened())(`aria-controls`,t.opened()?t.controlId()+`-dialog`:null),Wv(5),Th(t.error()),Wv(),th(`cdkConnectedOverlayOrigin`,a)(`cdkConnectedOverlayOpen`,t.opened())(`cdkConnectedOverlayPush`,!0)(`cdkConnectedOverlayOffsetY`,4)(`cdkConnectedOverlayDisableClose`,!0)}},dependencies:[yn,vn,et,re,E,Ht,At,Bt,Xe,We$1,s,te,Qt$1,et$1],styles:[`[_nghost-%COMP%]{display:block;min-width:0;--%NS%mat-form-field-error-text-color: var(--%NS%mat-sys-on-error-container)}mat-form-field[_ngcontent-%COMP%]{display:flex;cursor:pointer}[data-theme="light"][_nghost-%COMP%], [data-theme="light"]   [_nghost-%COMP%]{--%NS%mat-form-field-outlined-input-text-placeholder-color: var(--%NS%mat-sys-on-surface)}.value[_ngcontent-%COMP%]{text-overflow:ellipsis;cursor:pointer}.suffix[_ngcontent-%COMP%]{display:flex;margin:0 12px}.panel[_ngcontent-%COMP%]{display:flex;box-sizing:border-box;width:296px;max-height:calc(100dvh - 16px);flex-direction:column;overflow-y:auto;padding-bottom:16px;border:1px solid var(--%NS%mat-sys-outline-variant);border-radius:var(--%NS%mat-sys-corner-small);background:var(--%NS%mat-sys-surface-container-lowest);box-shadow:var(--%NS%mat-sys-level2)}mat-calendar[_ngcontent-%COMP%]{flex:none;--%NS%mat-datepicker-calendar-header-text-color: var(--%NS%mat-sys-on-surface);--%NS%mat-datepicker-calendar-period-button-text-color: var(--%NS%mat-sys-on-surface);--%NS%mat-datepicker-calendar-period-button-icon-color: var(--%NS%mat-sys-on-surface);--%NS%mat-icon-button-icon-color: var(--%NS%mat-sys-on-surface)}.apply[_ngcontent-%COMP%]{flex:none;align-self:flex-end;margin-right:16px}`]})};export{Xt as a,ga as c,Va as i,pa as l,Na as n,Zt as o,Qt as r,ba as s,Ea as t,ua as u};