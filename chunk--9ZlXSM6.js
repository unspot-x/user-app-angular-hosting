import{t as It$1}from"./chunk-DOg7ykvV.js";import{n as et,t as O}from"./chunk-DRsjw4IE.js";import{i as Ne}from"./chunk-kRwLsoJh.js";import{a as U,d as ee,i as Qa,p as ie,s as Xa,y as qa}from"./chunk-honSw1uV.js";import{t as E,u as re}from"./chunk-BvQxNcJC.js";import{E as we$1,_ as bt$1,p as Ut,r as H$1,w as ve,x as me,y as he$1}from"./chunk-BbW4W-58.js";import{t as D}from"./chunk-Bfai_xl4.js";import{Ar as ro,Bn as ie$1,Br as um,Cn as em,Ct as Tb,Dn as fI,E as Eb,Er as rC,Ft as Vv,Gr as vb,Ht as Y,Kn as jD,M as Gl,Mr as se,Nt as Ve,O as Ew,On as fj,Pr as sy,R as Ig,Rn as iC,Rt as Wg,St as T,Un as it,Vt as Xg,W as Ji,Xn as kC,Xr as wg,Y as Kl,Zt as _g,_r as oo,a as A,bn as eC,bt as SI,c as BC,di as zl,dt as Qe,fr as nC,ft as Qg,hr as oE,ii as xd,jr as sC,kn as gb,l as Bd,mn as cm,n as $d,ni as xC,o as Ad,on as bg,pt as Ql,qn as je,rn as am,st as Pc,tn as ag,v as Dg,w as EC,wr as qg,xn as ee$1,yn as dm,yr as pb}from"./chunk-97akzMjy.js";var Ft={ru:{"CALENDAR.APPLY":()=>`Применить`,"CALENDAR.MULTIPLE_DAYS_FOR_TOOLTIP":()=>`Выбрать несколько дней`,"CALENDAR.SELECT_DATE":()=>`Выбрать дату`,"K1_ACCESSIBILITY.CALENDAR":()=>`Календарь`,"K1_ACCESSIBILITY.NEXT_MONTH":()=>`Следующий месяц`,"K1_ACCESSIBILITY.NEXT_YEAR":()=>`Следующий год`,"K1_ACCESSIBILITY.PREVIOUS_MONTH":()=>`Предыдущий месяц`,"K1_ACCESSIBILITY.PREVIOUS_YEAR":()=>`Предыдущий год`,"RECURRENCE.AFTER_YEAR":()=>`Можно бронировать только на 365 дней вперед`,"RECURRENCE.PAST":()=>`Дата окончания должна быть позже даты начала`,"RECURRENCE.PAST_DAY":()=>`Нельзя выбрать прошедший день`},en:{"CALENDAR.APPLY":()=>`Apply`,"CALENDAR.MULTIPLE_DAYS_FOR_TOOLTIP":()=>`Select multiple days`,"CALENDAR.SELECT_DATE":()=>`Select date`,"K1_ACCESSIBILITY.CALENDAR":()=>`Calendar`,"K1_ACCESSIBILITY.NEXT_MONTH":()=>`Next month`,"K1_ACCESSIBILITY.NEXT_YEAR":()=>`Next year`,"K1_ACCESSIBILITY.PREVIOUS_MONTH":()=>`Previous month`,"K1_ACCESSIBILITY.PREVIOUS_YEAR":()=>`Previous year`,"RECURRENCE.AFTER_YEAR":()=>`Available for booking up to 365 days in advance`,"RECURRENCE.PAST":()=>`You can't pick a day that has passed`,"RECURRENCE.PAST_DAY":()=>`You can't pick a day that has passed`},de:{"CALENDAR.APPLY":()=>`Anwenden`,"CALENDAR.MULTIPLE_DAYS_FOR_TOOLTIP":()=>`Mehrere Tage auswählen`,"CALENDAR.SELECT_DATE":()=>`Datum auswählen`,"K1_ACCESSIBILITY.CALENDAR":()=>`Kalender`,"K1_ACCESSIBILITY.NEXT_MONTH":()=>`Nächster Monat`,"K1_ACCESSIBILITY.NEXT_YEAR":()=>`Nächstes Jahr`,"K1_ACCESSIBILITY.PREVIOUS_MONTH":()=>`Vorheriger Monat`,"K1_ACCESSIBILITY.PREVIOUS_YEAR":()=>`Vorheriges Jahr`,"RECURRENCE.AFTER_YEAR":()=>`Buchbar bis zu 365 Tage im Voraus`,"RECURRENCE.PAST":()=>`Sie können keinen Tag auswählen, der bereits vergangen ist`,"RECURRENCE.PAST_DAY":()=>`Sie können keinen Tag auswählen, der bereits vergangen ist`}};var B=`Method not implemented`;var C=class{locale;_localeChanges=new ee$1;localeChanges=this._localeChanges;setTime(n,e,t,a){throw new Error(B)}getHours(n){throw new Error(B)}getMinutes(n){throw new Error(B)}getSeconds(n){throw new Error(B)}parseTime(n,e){throw new Error(B)}addSeconds(n,e){throw new Error(B)}getValidDateOrNull(n){return this.isDateInstance(n)&&this.isValid(n)?n:null}deserialize(n){return n==null||this.isDateInstance(n)&&this.isValid(n)?n:this.invalid()}setLocale(n){this.locale=n,this._localeChanges.next()}compareDate(n,e){return this.getYear(n)-this.getYear(e)||this.getMonth(n)-this.getMonth(e)||this.getDate(n)-this.getDate(e)}compareTime(n,e){return this.getHours(n)-this.getHours(e)||this.getMinutes(n)-this.getMinutes(e)||this.getSeconds(n)-this.getSeconds(e)}sameDate(n,e){if(n&&e){let t=this.isValid(n),a=this.isValid(e);return t&&a?!this.compareDate(n,e):t==a}return n==e}sameTime(n,e){if(n&&e){let t=this.isValid(n),a=this.isValid(e);return t&&a?!this.compareTime(n,e):t==a}return n==e}clampDate(n,e,t){return e&&this.compareDate(n,e)<0?e:t&&this.compareDate(n,t)>0?t:n}};var H=new A(`mat-date-formats`);var Pe=(()=>{class o{changes=new ee$1;calendarLabel=`Calendar`;openCalendarLabel=`Open calendar`;closeCalendarLabel=`Close calendar`;prevMonthLabel=`Previous month`;nextMonthLabel=`Next month`;prevYearLabel=`Previous year`;nextYearLabel=`Next year`;prevMultiYearLabel=`Previous 24 years`;nextMultiYearLabel=`Next 24 years`;switchToMonthViewLabel=`Choose date`;switchToMultiYearViewLabel=`Choose month and year`;startDateLabel=`Start date`;endDateLabel=`End date`;comparisonDateLabel=`Comparison range`;formatYearRange(e,t){return`${e} \u2013 ${t}`}formatYearRangeLabel(e,t){return`${e} to ${t}`}static ɵfac=function(t){return new(t||o)};static ɵprov=ro({token:o,factory:o.ɵfac})}return o})();var Mt=0;var X=class{value;displayValue;ariaLabel;enabled;compareValue;rawValue;id=Mt++;cssClasses;constructor(n,e,t,a,r,i=n,p){this.value=n,this.displayValue=e,this.ariaLabel=t,this.enabled=a,this.compareValue=i,this.rawValue=p,this.cssClasses=r instanceof Set?Array.from(r):r}};var St={passive:!1,capture:!0};var he={passive:!0,capture:!0};var _t={passive:!0};var $=(()=>{class o{_elementRef=T(oo);_ngZone=T(Ve);_platform=T(D);_intl=T(Pe);_eventCleanups;_skipNextFocus=!1;_focusActiveCellAfterViewChecked=!1;label;rows;todayValue;startValue;endValue;labelMinRequiredCells;numCols=7;activeCell=0;ngAfterViewChecked(){this._focusActiveCellAfterViewChecked&&(this._focusActiveCell(),this._focusActiveCellAfterViewChecked=!1)}isRange=!1;cellAspectRatio=1;comparisonStart=null;comparisonEnd=null;previewStart=null;previewEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;selectedValueChange=new it;previewChange=new it;activeDateChange=new it;dragStarted=new it;dragEnded=new it;_firstRowOffset;_cellPadding;_cellWidth;_startDateLabelId;_endDateLabelId;_comparisonStartDateLabelId;_comparisonEndDateLabelId;_didDragSinceMouseDown=!1;_injector=T(ie$1);comparisonDateAccessibleName=this._intl.comparisonDateLabel;_trackRow=e=>e;constructor(){let e=T(Pc),t=T(he$1);this._startDateLabelId=t.getId(`mat-calendar-body-start-`),this._endDateLabelId=t.getId(`mat-calendar-body-end-`),this._comparisonStartDateLabelId=t.getId(`mat-calendar-body-comparison-start-`),this._comparisonEndDateLabelId=t.getId(`mat-calendar-body-comparison-end-`),T(H$1).load(Ne),this._ngZone.runOutsideAngular(()=>{let a=this._elementRef.nativeElement,r=[e.listen(a,`touchmove`,this._touchmoveHandler,St),e.listen(a,`mouseenter`,this._enterHandler,he),e.listen(a,`focus`,this._enterHandler,he),e.listen(a,`mouseleave`,this._leaveHandler,he),e.listen(a,`blur`,this._leaveHandler,he),e.listen(a,`mousedown`,this._mousedownHandler,_t),e.listen(a,`touchstart`,this._mousedownHandler,_t)];this._platform.isBrowser&&r.push(e.listen(`window`,`mouseup`,this._mouseupHandler),e.listen(`window`,`touchend`,this._touchendHandler)),this._eventCleanups=r})}_cellClicked(e,t){this._didDragSinceMouseDown||e.enabled&&this.selectedValueChange.emit({value:e.value,event:t})}_emitActiveDateChange(e,t){e.enabled&&this.activeDateChange.emit({value:e.value,event:t})}_isSelected(e){return this.startValue===e||this.endValue===e}ngOnChanges(e){let t=e.numCols,{rows:a,numCols:r}=this;(e.rows||t)&&(this._firstRowOffset=a&&a.length&&a[0].length?r-a[0].length:0),(e.cellAspectRatio||t||!this._cellPadding)&&(this._cellPadding=`${50*this.cellAspectRatio/r}%`),(t||!this._cellWidth)&&(this._cellWidth=`${100/r}%`)}ngOnDestroy(){this._eventCleanups.forEach(e=>e())}_isActiveCell(e,t){let a=e*this.numCols+t;return e&&(a-=this._firstRowOffset),a==this.activeCell}_focusActiveCell(e=!0){fI(()=>{setTimeout(()=>{let t=this._elementRef.nativeElement.querySelector(`.mat-calendar-body-active`);t&&(e||(this._skipNextFocus=!0),t.focus())})},{injector:this._injector})}_scheduleFocusActiveCellAfterViewChecked(){this._focusActiveCellAfterViewChecked=!0}_isRangeStart(e){return Ae(e,this.startValue,this.endValue)}_isRangeEnd(e){return Me(e,this.startValue,this.endValue)}_isInRange(e){return Se(e,this.startValue,this.endValue,this.isRange)}_isComparisonStart(e){return Ae(e,this.comparisonStart,this.comparisonEnd)}_isComparisonBridgeStart(e,t,a){if(!this._isComparisonStart(e)||this._isRangeStart(e)||!this._isInRange(e))return!1;let r=this.rows[t][a-1];if(!r){let i=this.rows[t-1];r=i&&i[i.length-1]}return r&&!this._isRangeEnd(r.compareValue)}_isComparisonBridgeEnd(e,t,a){if(!this._isComparisonEnd(e)||this._isRangeEnd(e)||!this._isInRange(e))return!1;let r=this.rows[t][a+1];if(!r){let i=this.rows[t+1];r=i&&i[0]}return r&&!this._isRangeStart(r.compareValue)}_isComparisonEnd(e){return Me(e,this.comparisonStart,this.comparisonEnd)}_isInComparisonRange(e){return Se(e,this.comparisonStart,this.comparisonEnd,this.isRange)}_isComparisonIdentical(e){return this.comparisonStart===this.comparisonEnd&&e===this.comparisonStart}_isPreviewStart(e){return Ae(e,this.previewStart,this.previewEnd)}_isPreviewEnd(e){return Me(e,this.previewStart,this.previewEnd)}_isInPreview(e){return Se(e,this.previewStart,this.previewEnd,this.isRange)}_getDescribedby(e){if(!this.isRange)return null;if(this.startValue===e&&this.endValue===e)return`${this._startDateLabelId} ${this._endDateLabelId}`;if(this.startValue===e)return this._startDateLabelId;if(this.endValue===e)return this._endDateLabelId;if(this.comparisonStart!==null&&this.comparisonEnd!==null){if(e===this.comparisonStart&&e===this.comparisonEnd)return`${this._comparisonStartDateLabelId} ${this._comparisonEndDateLabelId}`;if(e===this.comparisonStart)return this._comparisonStartDateLabelId;if(e===this.comparisonEnd)return this._comparisonEndDateLabelId}return null}_enterHandler=e=>{if(this._skipNextFocus&&e.type===`focus`){this._skipNextFocus=!1;return}if(e.target&&this.isRange){let t=this._getCellFromElement(e.target);t&&this._ngZone.run(()=>this.previewChange.emit({value:t.enabled?t:null,event:e}))}};_touchmoveHandler=e=>{if(!this.isRange)return;let t=gt(e),a=t?this._getCellFromElement(t):null;t!==e.target&&(this._didDragSinceMouseDown=!0),ke(e.target)&&e.preventDefault(),this._ngZone.run(()=>this.previewChange.emit({value:a?.enabled?a:null,event:e}))};_leaveHandler=e=>{this.previewEnd!==null&&this.isRange&&(e.type!==`blur`&&(this._didDragSinceMouseDown=!0),e.target&&this._getCellFromElement(e.target)&&!(e.relatedTarget&&this._getCellFromElement(e.relatedTarget))&&this._ngZone.run(()=>this.previewChange.emit({value:null,event:e})))};_mousedownHandler=e=>{if(!this.isRange)return;this._didDragSinceMouseDown=!1;let t=e.target&&this._getCellFromElement(e.target);!t||!this._isInRange(t.compareValue)||this._ngZone.run(()=>{this.dragStarted.emit({value:t.rawValue,event:e})})};_mouseupHandler=e=>{if(!this.isRange)return;let t=ke(e.target);if(!t){this._ngZone.run(()=>{this.dragEnded.emit({value:null,event:e})});return}t.closest(`.mat-calendar-body`)===this._elementRef.nativeElement&&this._ngZone.run(()=>{let a=this._getCellFromElement(t);this.dragEnded.emit({value:a?.rawValue??null,event:e})})};_touchendHandler=e=>{let t=gt(e);t&&this._mouseupHandler({target:t})};_getCellFromElement(e){let t=ke(e);if(t){let a=t.getAttribute(`data-mat-row`),r=t.getAttribute(`data-mat-col`);if(a&&r)return this.rows[parseInt(a)]?.[parseInt(r)]||null}return null}static ɵfac=function(t){return new(t||o)};static ɵcmp=(function(){function e(d,l){return this._trackRow(l)}let t=(d,l)=>l.id;function a(d,l){if(d&1&&(zl(0,`tr`,0)(1,`td`,3),xC(2),Ql()()),d&2){let s=eC();SI(),Xg(`padding-top`,s._cellPadding)(`padding-bottom`,s._cellPadding),Ig(`colspan`,s.numCols),SI(),Kl(` `,s.label,` `)}}function r(d,l){if(d&1&&(zl(0,`td`,3),xC(1),Ql()),d&2){let s=eC(2);Xg(`padding-top`,s._cellPadding)(`padding-bottom`,s._cellPadding),Ig(`colspan`,s._firstRowOffset),SI(),Kl(` `,s._firstRowOffset>=s.labelMinRequiredCells?s.label:``,` `)}}function i(d,l){if(d&1){let s=Tb();zl(0,`td`,6)(1,`button`,7),qg(`click`,function(A){let h=xd(s).$implicit,_e=eC(2);return Ad(_e._cellClicked(h,A))})(`focus`,function(A){let h=xd(s).$implicit,_e=eC(2);return Ad(_e._emitActiveDateChange(h,A))}),zl(2,`span`,8),xC(3),Ql(),bg(4,`span`,9),Ql()()}if(d&2){let s=l.$implicit,u=l.$index,A=eC().$index,h=eC();Xg(`width`,h._cellWidth)(`padding-top`,h._cellPadding)(`padding-bottom`,h._cellPadding),Ig(`data-mat-row`,A)(`data-mat-col`,u),SI(),EC(s.cssClasses),em(`mat-calendar-body-disabled`,!s.enabled)(`mat-calendar-body-active`,h._isActiveCell(A,u))(`mat-calendar-body-range-start`,h._isRangeStart(s.compareValue))(`mat-calendar-body-range-end`,h._isRangeEnd(s.compareValue))(`mat-calendar-body-in-range`,h._isInRange(s.compareValue))(`mat-calendar-body-comparison-bridge-start`,h._isComparisonBridgeStart(s.compareValue,A,u))(`mat-calendar-body-comparison-bridge-end`,h._isComparisonBridgeEnd(s.compareValue,A,u))(`mat-calendar-body-comparison-start`,h._isComparisonStart(s.compareValue))(`mat-calendar-body-comparison-end`,h._isComparisonEnd(s.compareValue))(`mat-calendar-body-in-comparison-range`,h._isInComparisonRange(s.compareValue))(`mat-calendar-body-preview-start`,h._isPreviewStart(s.compareValue))(`mat-calendar-body-preview-end`,h._isPreviewEnd(s.compareValue))(`mat-calendar-body-in-preview`,h._isInPreview(s.compareValue)),_g(`tabIndex`,h._isActiveCell(A,u)?0:-1),Ig(`aria-label`,s.ariaLabel)(`aria-disabled`,!s.enabled||null)(`aria-pressed`,h._isSelected(s.compareValue))(`aria-current`,h.todayValue===s.compareValue?`date`:null)(`aria-describedby`,h._getDescribedby(s.compareValue)),SI(),em(`mat-calendar-body-selected`,h._isSelected(s.compareValue))(`mat-calendar-body-comparison-identical`,h._isComparisonIdentical(s.compareValue))(`mat-calendar-body-today`,h.todayValue===s.compareValue),SI(),Kl(` `,s.displayValue,` `)}}function p(d,l){if(d&1&&(zl(0,`tr`,1),pb(1,r,2,6,`td`,4),vb(2,i,5,49,`td`,5,t),Ql()),d&2){let s=l.$implicit,u=l.$index,A=eC();SI(),gb(u===0&&A._firstRowOffset?1:-1),SI(),Eb(s)}}return Ew({type:o,selectors:[[``,`mat-calendar-body`,``]],hostAttrs:[1,`mat-calendar-body`],inputs:{label:`label`,rows:`rows`,todayValue:`todayValue`,startValue:`startValue`,endValue:`endValue`,labelMinRequiredCells:`labelMinRequiredCells`,numCols:`numCols`,activeCell:`activeCell`,isRange:`isRange`,cellAspectRatio:`cellAspectRatio`,comparisonStart:`comparisonStart`,comparisonEnd:`comparisonEnd`,previewStart:`previewStart`,previewEnd:`previewEnd`,startDateAccessibleName:`startDateAccessibleName`,endDateAccessibleName:`endDateAccessibleName`},outputs:{selectedValueChange:`selectedValueChange`,previewChange:`previewChange`,activeDateChange:`activeDateChange`,dragStarted:`dragStarted`,dragEnded:`dragEnded`},exportAs:[`matCalendarBody`],features:[Vv],decls:11,vars:11,consts:[[`aria-hidden`,`true`],[`role`,`row`],[1,`mat-calendar-body-hidden-label`,3,`id`],[1,`mat-calendar-body-label`],[1,`mat-calendar-body-label`,3,`paddingTop`,`paddingBottom`],[`role`,`gridcell`,1,`mat-calendar-body-cell-container`,3,`width`,`paddingTop`,`paddingBottom`],[`role`,`gridcell`,1,`mat-calendar-body-cell-container`],[`type`,`button`,1,`mat-calendar-body-cell`,3,`click`,`focus`,`tabindex`],[1,`mat-calendar-body-cell-content`,`mat-focus-indicator`],[`aria-hidden`,`true`,1,`mat-calendar-body-cell-preview`]],template:function(l,s){l&1&&(pb(0,a,3,6,`tr`,0),vb(1,p,4,1,`tr`,1,e,!0),zl(3,`span`,2),xC(4),Ql(),zl(5,`span`,2),xC(6),Ql(),zl(7,`span`,2),xC(8),Ql(),zl(9,`span`,2),xC(10),Ql()),l&2&&(gb(s._firstRowOffset<s.labelMinRequiredCells?0:-1),SI(),Eb(s.rows),SI(2),_g(`id`,s._startDateLabelId),SI(),Kl(` `,s.startDateAccessibleName,`
`),SI(),_g(`id`,s._endDateLabelId),SI(),Kl(` `,s.endDateAccessibleName,`
`),SI(),_g(`id`,s._comparisonStartDateLabelId),SI(),cm(` `,s.comparisonDateAccessibleName,` `,s.startDateAccessibleName,`
`),SI(),_g(`id`,s._comparisonEndDateLabelId),SI(),cm(` `,s.comparisonDateAccessibleName,` `,s.endDateAccessibleName,`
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
`],encapsulation:2})})()}return o})();function we(o){return o?.nodeName===`TD`}function ke(o){let n;return we(o)?n=o:we(o.parentNode)?n=o.parentNode:we(o.parentNode?.parentNode)&&(n=o.parentNode.parentNode),n?.getAttribute(`data-mat-row`)!=null?n:null}function Ae(o,n,e){return e!==null&&n!==e&&o<e&&o===n}function Me(o,n,e){return n!==null&&n!==e&&o>=n&&o===e}function Se(o,n,e,t){return t&&n!==null&&e!==null&&n!==e&&o>=n&&o<=e}function gt(o){let n=o.changedTouches[0];return document.elementFromPoint(n.clientX,n.clientY)}var S=class{start;end;_disableStructuralEquivalency;constructor(n,e){this.start=n,this.end=e}};var Ee=(()=>{class o{selection;_adapter;_selectionChanged=new ee$1;selectionChanged=this._selectionChanged;constructor(e,t){this.selection=e,this._adapter=t,this.selection=e}updateSelection(e,t){let a=this.selection;this.selection=e,this._selectionChanged.next({selection:e,source:t,oldValue:a})}ngOnDestroy(){this._selectionChanged.complete()}_isValidDateInstance(e){return this._adapter.isDateInstance(e)&&this._adapter.isValid(e)}static ɵfac=function(t){jD()};static ɵprov=se({token:o,factory:o.ɵfac})}return o})();var It=(()=>{class o extends Ee{constructor(e){super(null,e)}add(e){super.updateSelection(e,this)}isValid(){return this.selection!=null&&this._isValidDateInstance(this.selection)}isComplete(){return this.selection!=null}clone(){let e=new o(this._adapter);return e.updateSelection(this.selection,this),e}static ɵfac=function(t){return new(t||o)(je(C))};static ɵprov=se({token:o,factory:o.ɵfac})}return o})();var xt={provide:Ee,useFactory:()=>T(Ee,{optional:!0,skipSelf:!0})||new It(T(C))};var Et=new A(`MAT_DATE_RANGE_SELECTION_STRATEGY`);var Ie=7;var Vt=0;var bt=(()=>{class o{_changeDetectorRef=T(fj);_dateFormats=T(H,{optional:!0});_dateAdapter=T(C,{optional:!0});_dir=T(we$1,{optional:!0});_rangeStrategy=T(Et,{optional:!0});_rerenderSubscription=Y.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let t=this._activeDate,a=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(a,this.minDate,this.maxDate),this._hasSameMonthAndYear(t,this._activeDate)||this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof S?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setRanges(this._selected)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;activeDrag=null;selectedChange=new it;_userSelection=new it;dragStarted=new it;dragEnded=new it;activeDateChange=new it;_matCalendarBody;_monthLabel=Qe(``);_weeks=Qe([]);_firstWeekOffset=Qe(0);_rangeStart=Qe(null);_rangeEnd=Qe(null);_comparisonRangeStart=Qe(null);_comparisonRangeEnd=Qe(null);_previewStart=Qe(null);_previewEnd=Qe(null);_isRange=Qe(!1);_todayDate=Qe(null);_weekdays=Qe([]);constructor(){T(H$1).load(ve),this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(sy(null)).subscribe(()=>this._init())}ngOnChanges(e){let t=e.comparisonStart||e.comparisonEnd;t&&!t.firstChange&&this._setRanges(this.selected),e.activeDrag&&!this.activeDrag&&this._clearPreview()}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_dateSelected(e){let t=e.value,a=this._getDateFromDayOfMonth(t),r,i;this._selected instanceof S?(r=this._getDateInCurrentMonth(this._selected.start),i=this._getDateInCurrentMonth(this._selected.end)):r=i=this._getDateInCurrentMonth(this._selected),(r!==t||i!==t)&&this.selectedChange.emit(a),this._userSelection.emit({value:a,event:e.event}),this._clearPreview(),this._changeDetectorRef.markForCheck()}_updateActiveDate(e){let t=e.value,a=this._activeDate;this.activeDate=this._getDateFromDayOfMonth(t),this._dateAdapter.compareDate(a,this.activeDate)&&this.activeDateChange.emit(this._activeDate)}_handleCalendarBodyKeydown(e){let t=this._activeDate,a=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,a?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,a?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,-7);break;case 40:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,7);break;case 36:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,1-this._dateAdapter.getDate(this._activeDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,this._dateAdapter.getNumDaysInMonth(this._activeDate)-this._dateAdapter.getDate(this._activeDate));break;case 33:this.activeDate=e.altKey?this._dateAdapter.addCalendarYears(this._activeDate,-1):this._dateAdapter.addCalendarMonths(this._activeDate,-1);break;case 34:this.activeDate=e.altKey?this._dateAdapter.addCalendarYears(this._activeDate,1):this._dateAdapter.addCalendarMonths(this._activeDate,1);break;case 13:case 32:this._selectionKeyPressed=!0,this._canSelect(this._activeDate)&&e.preventDefault();return;case 27:this._previewEnd()!=null&&!bt$1(e)&&(this._clearPreview(),this.activeDrag?this.dragEnded.emit({value:null,event:e}):(this.selectedChange.emit(null),this._userSelection.emit({value:null,event:e})),e.preventDefault(),e.stopPropagation());return;default:return}this._dateAdapter.compareDate(t,this.activeDate)&&(this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked()),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._canSelect(this._activeDate)&&this._dateSelected({value:this._dateAdapter.getDate(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_init(){this._setRanges(this.selected),this._todayDate.set(this._getCellCompareValue(this._dateAdapter.today())),this._monthLabel.set(this._dateFormats.display.monthLabel?this._dateAdapter.format(this.activeDate,this._dateFormats.display.monthLabel):this._dateAdapter.getMonthNames(`short`)[this._dateAdapter.getMonth(this.activeDate)].toLocaleUpperCase());let e=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),1);this._firstWeekOffset.set((Ie+this._dateAdapter.getDayOfWeek(e)-this._dateAdapter.getFirstDayOfWeek())%Ie),this._initWeekdays(),this._createWeekCells(),this._changeDetectorRef.markForCheck()}_focusActiveCell(e){this._matCalendarBody._focusActiveCell(e)}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_previewChanged({event:e,value:t}){if(this._rangeStrategy){let a=t?t.rawValue:null,r=this._rangeStrategy.createPreview(a,this.selected,e);if(this._previewStart.set(this._getCellCompareValue(r.start)),this._previewEnd.set(this._getCellCompareValue(r.end)),this.activeDrag&&a){let i=this._rangeStrategy.createDrag?.(this.activeDrag.value,this.selected,a,e);i&&(this._previewStart.set(this._getCellCompareValue(i.start)),this._previewEnd.set(this._getCellCompareValue(i.end)))}}}_dragEnded(e){if(this.activeDrag)if(e.value){let t=this._rangeStrategy?.createDrag?.(this.activeDrag.value,this.selected,e.value,e.event);this.dragEnded.emit({value:t??null,event:e.event})}else this.dragEnded.emit({value:null,event:e.event})}_getDateFromDayOfMonth(e){return this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),e)}_initWeekdays(){let e=this._dateAdapter.getFirstDayOfWeek(),t=this._dateAdapter.getDayOfWeekNames(`narrow`),r=this._dateAdapter.getDayOfWeekNames(`long`).map((i,p)=>({long:i,narrow:t[p],id:Vt++}));this._weekdays.set(r.slice(e).concat(r.slice(0,e)))}_createWeekCells(){let e=this._dateAdapter.getNumDaysInMonth(this.activeDate),t=this._dateAdapter.getDateNames(),a=[[]];for(let r=0,i=this._firstWeekOffset();r<e;r++,i++){i==Ie&&(a.push([]),i=0);let p=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),r+1),d=this._shouldEnableDate(p),l=this._dateAdapter.format(p,this._dateFormats.display.dateA11yLabel),s=this.dateClass?this.dateClass(p,`month`):void 0;a[a.length-1].push(new X(r+1,t[r],l,d,s,this._getCellCompareValue(p),p))}this._weeks.set(a)}_shouldEnableDate(e){return!!e&&(!this.minDate||this._dateAdapter.compareDate(e,this.minDate)>=0)&&(!this.maxDate||this._dateAdapter.compareDate(e,this.maxDate)<=0)&&(!this.dateFilter||this.dateFilter(e))}_getDateInCurrentMonth(e){return e&&this._hasSameMonthAndYear(e,this.activeDate)?this._dateAdapter.getDate(e):null}_hasSameMonthAndYear(e,t){return!!(e&&t&&this._dateAdapter.getMonth(e)==this._dateAdapter.getMonth(t)&&this._dateAdapter.getYear(e)==this._dateAdapter.getYear(t))}_getCellCompareValue(e){if(e){let t=this._dateAdapter.getYear(e),a=this._dateAdapter.getMonth(e),r=this._dateAdapter.getDate(e);return new Date(t,a,r).getTime()}return null}_isRtl(){return this._dir&&this._dir.value===`rtl`}_setRanges(e){e instanceof S?(this._rangeStart.set(this._getCellCompareValue(e.start)),this._rangeEnd.set(this._getCellCompareValue(e.end)),this._isRange.set(!0)):(this._rangeStart.set(this._getCellCompareValue(e)),this._rangeEnd.set(this._rangeStart()),this._isRange.set(!1)),this._comparisonRangeStart.set(this._getCellCompareValue(this.comparisonStart)),this._comparisonRangeEnd.set(this._getCellCompareValue(this.comparisonEnd))}_canSelect(e){return!this.dateFilter||this.dateFilter(e)}_clearPreview(){this._previewStart.set(null),this._previewEnd.set(null)}static ɵfac=function(t){return new(t||o)};static ɵcmp=(function(){let e=(a,r)=>r.id;function t(a,r){if(a&1&&(Ji(0,`th`,2)(1,`span`,6),xC(2),Gl(),Ji(3,`span`,3),xC(4),Gl()()),a&2){let i=r.$implicit;SI(2),am(i.long),SI(2),am(i.narrow)}}return Ew({type:o,selectors:[[`mat-month-view`]],viewQuery:function(r,i){if(r&1&&Qg($,5),r&2){let p;iC(p=sC())&&(i._matCalendarBody=p.first)}},inputs:{activeDate:`activeDate`,selected:`selected`,minDate:`minDate`,maxDate:`maxDate`,dateFilter:`dateFilter`,dateClass:`dateClass`,comparisonStart:`comparisonStart`,comparisonEnd:`comparisonEnd`,startDateAccessibleName:`startDateAccessibleName`,endDateAccessibleName:`endDateAccessibleName`,activeDrag:`activeDrag`},outputs:{selectedChange:`selectedChange`,_userSelection:`_userSelection`,dragStarted:`dragStarted`,dragEnded:`dragEnded`,activeDateChange:`activeDateChange`},exportAs:[`matMonthView`],features:[Vv],decls:8,vars:14,consts:[[`role`,`grid`,1,`mat-calendar-table`],[1,`mat-calendar-table-header`],[`scope`,`col`],[`aria-hidden`,`true`],[`colspan`,`7`,1,`mat-calendar-table-header-divider`],[`mat-calendar-body`,``,3,`selectedValueChange`,`activeDateChange`,`previewChange`,`dragStarted`,`dragEnded`,`keyup`,`keydown`,`label`,`rows`,`todayValue`,`startValue`,`endValue`,`comparisonStart`,`comparisonEnd`,`previewStart`,`previewEnd`,`isRange`,`labelMinRequiredCells`,`activeCell`,`startDateAccessibleName`,`endDateAccessibleName`],[1,`cdk-visually-hidden`]],template:function(r,i){r&1&&(Ji(0,`table`,0)(1,`thead`,1)(2,`tr`),vb(3,t,5,2,`th`,2,e),Gl(),Ji(5,`tr`,3),wg(6,`th`,4),Gl()(),Ji(7,`tbody`,5),Wg(`selectedValueChange`,function(d){return i._dateSelected(d)})(`activeDateChange`,function(d){return i._updateActiveDate(d)})(`previewChange`,function(d){return i._previewChanged(d)})(`dragStarted`,function(d){return i.dragStarted.emit(d)})(`dragEnded`,function(d){return i._dragEnded(d)})(`keyup`,function(d){return i._handleCalendarBodyKeyup(d)})(`keydown`,function(d){return i._handleCalendarBodyKeydown(d)}),Gl()()),r&2&&(SI(3),Eb(i._weekdays()),SI(4),Dg(`label`,i._monthLabel())(`rows`,i._weeks())(`todayValue`,i._todayDate())(`startValue`,i._rangeStart())(`endValue`,i._rangeEnd())(`comparisonStart`,i._comparisonRangeStart())(`comparisonEnd`,i._comparisonRangeEnd())(`previewStart`,i._previewStart())(`previewEnd`,i._previewEnd())(`isRange`,i._isRange())(`labelMinRequiredCells`,3)(`activeCell`,i._dateAdapter.getDate(i.activeDate)-1)(`startDateAccessibleName`,i.startDateAccessibleName)(`endDateAccessibleName`,i.endDateAccessibleName))},dependencies:[$],encapsulation:2})})()}return o})();var w=24;var xe=4;var ft=(()=>{class o{_changeDetectorRef=T(fj);_dateAdapter=T(C,{optional:!0});_dir=T(we$1,{optional:!0});_rerenderSubscription=Y.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let t=this._activeDate,a=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(a,this.minDate,this.maxDate),Dt(this._dateAdapter,t,this._activeDate,this.minDate,this.maxDate)||this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof S?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setSelectedYear(e)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;selectedChange=new it;yearSelected=new it;activeDateChange=new it;_matCalendarBody;_years=Qe([]);_todayYear=Qe(0);_selectedYear=Qe(null);constructor(){this._dateAdapter,this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(sy(null)).subscribe(()=>this._init())}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_init(){this._todayYear.set(this._dateAdapter.getYear(this._dateAdapter.today()));let t=this._dateAdapter.getYear(this._activeDate)-Q(this._dateAdapter,this.activeDate,this.minDate,this.maxDate),a=[];for(let r=0,i=[];r<w;r++)i.push(t+r),i.length==xe&&(a.push(i.map(p=>this._createCellForYear(p))),i=[]);this._years.set(a),this._changeDetectorRef.markForCheck()}_yearSelected(e){let t=e.value,a=this._dateAdapter.createDate(t,0,1),r=this._getDateFromYear(t);this.yearSelected.emit(a),this.selectedChange.emit(r)}_updateActiveDate(e){let t=e.value,a=this._activeDate;this.activeDate=this._getDateFromYear(t),this._dateAdapter.compareDate(a,this.activeDate)&&this.activeDateChange.emit(this.activeDate)}_handleCalendarBodyKeydown(e){let t=this._activeDate,a=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,a?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,a?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,-xe);break;case 40:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,xe);break;case 36:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,-Q(this._dateAdapter,this.activeDate,this.minDate,this.maxDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,w-Q(this._dateAdapter,this.activeDate,this.minDate,this.maxDate)-1);break;case 33:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?-w*10:-w);break;case 34:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?w*10:w);break;case 13:case 32:this._selectionKeyPressed=!0;break;default:return}this._dateAdapter.compareDate(t,this.activeDate)&&this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked(),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._yearSelected({value:this._dateAdapter.getYear(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_getActiveCell(){return Q(this._dateAdapter,this.activeDate,this.minDate,this.maxDate)}_focusActiveCell(){this._matCalendarBody._focusActiveCell()}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_getDateFromYear(e){let t=this._dateAdapter.getMonth(this.activeDate),a=this._dateAdapter.getNumDaysInMonth(this._dateAdapter.createDate(e,t,1));return this._dateAdapter.createDate(e,t,Math.min(this._dateAdapter.getDate(this.activeDate),a))}_createCellForYear(e){let t=this._dateAdapter.createDate(e,0,1),a=this._dateAdapter.getYearName(t),r=this.dateClass?this.dateClass(t,`multi-year`):void 0;return new X(e,a,a,this._shouldEnableYear(e),r)}_shouldEnableYear(e){if(e==null||this.maxDate&&e>this._dateAdapter.getYear(this.maxDate)||this.minDate&&e<this._dateAdapter.getYear(this.minDate))return!1;if(!this.dateFilter)return!0;let t=this._dateAdapter.createDate(e,0,1);for(let a=t;this._dateAdapter.getYear(a)==e;a=this._dateAdapter.addCalendarDays(a,1))if(this.dateFilter(a))return!0;return!1}_isRtl(){return this._dir&&this._dir.value===`rtl`}_setSelectedYear(e){if(this._selectedYear.set(null),e instanceof S){let t=e.start||e.end;t&&this._selectedYear.set(this._dateAdapter.getYear(t))}else e&&this._selectedYear.set(this._dateAdapter.getYear(e))}static ɵfac=function(t){return new(t||o)};static ɵcmp=Ew({type:o,selectors:[[`mat-multi-year-view`]],viewQuery:function(t,a){if(t&1&&Qg($,5),t&2){let r;iC(r=sC())&&(a._matCalendarBody=r.first)}},inputs:{activeDate:`activeDate`,selected:`selected`,minDate:`minDate`,maxDate:`maxDate`,dateFilter:`dateFilter`,dateClass:`dateClass`},outputs:{selectedChange:`selectedChange`,yearSelected:`yearSelected`,activeDateChange:`activeDateChange`},exportAs:[`matMultiYearView`],decls:5,vars:7,consts:[[`role`,`grid`,1,`mat-calendar-table`],[`aria-hidden`,`true`,1,`mat-calendar-table-header`],[`colspan`,`4`,1,`mat-calendar-table-header-divider`],[`mat-calendar-body`,``,3,`selectedValueChange`,`activeDateChange`,`keyup`,`keydown`,`rows`,`todayValue`,`startValue`,`endValue`,`numCols`,`cellAspectRatio`,`activeCell`]],template:function(t,a){t&1&&(Ji(0,`table`,0)(1,`thead`,1)(2,`tr`),wg(3,`th`,2),Gl()(),Ji(4,`tbody`,3),Wg(`selectedValueChange`,function(i){return a._yearSelected(i)})(`activeDateChange`,function(i){return a._updateActiveDate(i)})(`keyup`,function(i){return a._handleCalendarBodyKeyup(i)})(`keydown`,function(i){return a._handleCalendarBodyKeydown(i)}),Gl()()),t&2&&(SI(4),Dg(`rows`,a._years())(`todayValue`,a._todayYear())(`startValue`,a._selectedYear())(`endValue`,a._selectedYear())(`numCols`,4)(`cellAspectRatio`,4/7)(`activeCell`,a._getActiveCell()))},dependencies:[$],encapsulation:2})}return o})();function Dt(o,n,e,t,a){let r=o.getYear(n),i=o.getYear(e),p=vt(o,t,a);return Math.floor((r-p)/w)===Math.floor((i-p)/w)}function Q(o,n,e,t){return Tt(o.getYear(n)-vt(o,e,t),w)}function vt(o,n,e){let t=0;return e?t=o.getYear(e)-w+1:n&&(t=o.getYear(n)),t}function Tt(o,n){return(o%n+n)%n}var yt=(()=>{class o{_changeDetectorRef=T(fj);_dateFormats=T(H,{optional:!0});_dateAdapter=T(C,{optional:!0});_dir=T(we$1,{optional:!0});_rerenderSubscription=Y.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let t=this._activeDate,a=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(a,this.minDate,this.maxDate),this._dateAdapter.getYear(t)!==this._dateAdapter.getYear(this._activeDate)&&this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof S?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setSelectedMonth(e)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;selectedChange=new it;monthSelected=new it;activeDateChange=new it;_matCalendarBody;_months=Qe([]);_yearLabel=Qe(``);_todayMonth=Qe(null);_selectedMonth=Qe(null);constructor(){this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(sy(null)).subscribe(()=>this._init())}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_monthSelected(e){let t=e.value,a=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),t,1);this.monthSelected.emit(a);let r=this._getDateFromMonth(t);this.selectedChange.emit(r)}_updateActiveDate(e){let t=e.value,a=this._activeDate;this.activeDate=this._getDateFromMonth(t),this._dateAdapter.compareDate(a,this.activeDate)&&this.activeDateChange.emit(this.activeDate)}_handleCalendarBodyKeydown(e){let t=this._activeDate,a=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,a?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,a?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,-4);break;case 40:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,4);break;case 36:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,-this._dateAdapter.getMonth(this._activeDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,11-this._dateAdapter.getMonth(this._activeDate));break;case 33:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?-10:-1);break;case 34:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?10:1);break;case 13:case 32:this._selectionKeyPressed=!0;break;default:return}this._dateAdapter.compareDate(t,this.activeDate)&&(this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked()),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._monthSelected({value:this._dateAdapter.getMonth(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_init(){this._setSelectedMonth(this.selected),this._todayMonth.set(this._getMonthInCurrentYear(this._dateAdapter.today())),this._yearLabel.set(this._dateAdapter.getYearName(this.activeDate));let e=this._dateAdapter.getMonthNames(`short`);this._months.set([[0,1,2,3],[4,5,6,7],[8,9,10,11]].map(t=>t.map(a=>this._createCellForMonth(a,e[a])))),this._changeDetectorRef.markForCheck()}_focusActiveCell(){this._matCalendarBody._focusActiveCell()}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_getMonthInCurrentYear(e){return e&&this._dateAdapter.getYear(e)==this._dateAdapter.getYear(this.activeDate)?this._dateAdapter.getMonth(e):null}_getDateFromMonth(e){let t=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,1),a=this._dateAdapter.getNumDaysInMonth(t);return this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,Math.min(this._dateAdapter.getDate(this.activeDate),a))}_createCellForMonth(e,t){let a=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,1),r=this._dateAdapter.format(a,this._dateFormats.display.monthYearA11yLabel),i=this.dateClass?this.dateClass(a,`year`):void 0;return new X(e,t.toLocaleUpperCase(),r,this._shouldEnableMonth(e),i)}_shouldEnableMonth(e){let t=this._dateAdapter.getYear(this.activeDate);if(e==null||this._isYearAndMonthAfterMaxDate(t,e)||this._isYearAndMonthBeforeMinDate(t,e))return!1;if(!this.dateFilter)return!0;let a=this._dateAdapter.createDate(t,e,1);for(let r=a;this._dateAdapter.getMonth(r)==e;r=this._dateAdapter.addCalendarDays(r,1))if(this.dateFilter(r))return!0;return!1}_isYearAndMonthAfterMaxDate(e,t){if(this.maxDate){let a=this._dateAdapter.getYear(this.maxDate),r=this._dateAdapter.getMonth(this.maxDate);return e>a||e===a&&t>r}return!1}_isYearAndMonthBeforeMinDate(e,t){if(this.minDate){let a=this._dateAdapter.getYear(this.minDate),r=this._dateAdapter.getMonth(this.minDate);return e<a||e===a&&t<r}return!1}_isRtl(){return this._dir&&this._dir.value===`rtl`}_setSelectedMonth(e){e instanceof S?this._selectedMonth.set(this._getMonthInCurrentYear(e.start)||this._getMonthInCurrentYear(e.end)):this._selectedMonth.set(this._getMonthInCurrentYear(e))}static ɵfac=function(t){return new(t||o)};static ɵcmp=Ew({type:o,selectors:[[`mat-year-view`]],viewQuery:function(t,a){if(t&1&&Qg($,5),t&2){let r;iC(r=sC())&&(a._matCalendarBody=r.first)}},inputs:{activeDate:`activeDate`,selected:`selected`,minDate:`minDate`,maxDate:`maxDate`,dateFilter:`dateFilter`,dateClass:`dateClass`},outputs:{selectedChange:`selectedChange`,monthSelected:`monthSelected`,activeDateChange:`activeDateChange`},exportAs:[`matYearView`],decls:5,vars:9,consts:[[`role`,`grid`,1,`mat-calendar-table`],[`aria-hidden`,`true`,1,`mat-calendar-table-header`],[`colspan`,`4`,1,`mat-calendar-table-header-divider`],[`mat-calendar-body`,``,3,`selectedValueChange`,`activeDateChange`,`keyup`,`keydown`,`label`,`rows`,`todayValue`,`startValue`,`endValue`,`labelMinRequiredCells`,`numCols`,`cellAspectRatio`,`activeCell`]],template:function(t,a){t&1&&(Ji(0,`table`,0)(1,`thead`,1)(2,`tr`),wg(3,`th`,2),Gl()(),Ji(4,`tbody`,3),Wg(`selectedValueChange`,function(i){return a._monthSelected(i)})(`activeDateChange`,function(i){return a._updateActiveDate(i)})(`keyup`,function(i){return a._handleCalendarBodyKeyup(i)})(`keydown`,function(i){return a._handleCalendarBodyKeydown(i)}),Gl()()),t&2&&(SI(4),Dg(`label`,a._yearLabel())(`rows`,a._months())(`todayValue`,a._todayMonth())(`startValue`,a._selectedMonth())(`endValue`,a._selectedMonth())(`labelMinRequiredCells`,2)(`numCols`,4)(`cellAspectRatio`,4/7)(`activeCell`,a._dateAdapter.getMonth(a.activeDate)))},dependencies:[$],encapsulation:2})}return o})();var Nt=(()=>{class o{_intl=T(Pe);calendar=T(Rt);_dateAdapter=T(C,{optional:!0});_dateFormats=T(H,{optional:!0});_periodButtonText;_periodButtonDescription;_periodButtonLabel;_prevButtonLabel;_nextButtonLabel;constructor(){T(H$1).load(ve);let e=T(fj);this._updateLabels(),this.calendar.stateChanges.subscribe(()=>{this._updateLabels(),e.markForCheck()})}get periodButtonText(){return this._periodButtonText}get periodButtonDescription(){return this._periodButtonDescription}get periodButtonLabel(){return this._periodButtonLabel}get prevButtonLabel(){return this._prevButtonLabel}get nextButtonLabel(){return this._nextButtonLabel}currentPeriodClicked(){this.calendar.currentView=this.calendar.currentView==`month`?`multi-year`:`month`}previousClicked(){this.previousEnabled()&&(this.calendar.activeDate=this.calendar.currentView==`month`?this._dateAdapter.addCalendarMonths(this.calendar.activeDate,-1):this._dateAdapter.addCalendarYears(this.calendar.activeDate,this.calendar.currentView==`year`?-1:-w))}nextClicked(){this.nextEnabled()&&(this.calendar.activeDate=this.calendar.currentView==`month`?this._dateAdapter.addCalendarMonths(this.calendar.activeDate,1):this._dateAdapter.addCalendarYears(this.calendar.activeDate,this.calendar.currentView==`year`?1:w))}previousEnabled(){return this.calendar.minDate?!this.calendar.minDate||!this._isSameView(this.calendar.activeDate,this.calendar.minDate):!0}nextEnabled(){return!this.calendar.maxDate||!this._isSameView(this.calendar.activeDate,this.calendar.maxDate)}_updateLabels(){let e=this.calendar,t=this._intl,a=this._dateAdapter;e.currentView===`month`?(this._periodButtonText=a.format(e.activeDate,this._dateFormats.display.monthYearLabel).toLocaleUpperCase(),this._periodButtonDescription=a.format(e.activeDate,this._dateFormats.display.monthYearLabel).toLocaleUpperCase(),this._periodButtonLabel=t.switchToMultiYearViewLabel,this._prevButtonLabel=t.prevMonthLabel,this._nextButtonLabel=t.nextMonthLabel):e.currentView===`year`?(this._periodButtonText=a.getYearName(e.activeDate),this._periodButtonDescription=a.getYearName(e.activeDate),this._periodButtonLabel=t.switchToMonthViewLabel,this._prevButtonLabel=t.prevYearLabel,this._nextButtonLabel=t.nextYearLabel):(this._periodButtonText=t.formatYearRange(...this._formatMinAndMaxYearLabels()),this._periodButtonDescription=t.formatYearRangeLabel(...this._formatMinAndMaxYearLabels()),this._periodButtonLabel=t.switchToMonthViewLabel,this._prevButtonLabel=t.prevMultiYearLabel,this._nextButtonLabel=t.nextMultiYearLabel)}_isSameView(e,t){return this.calendar.currentView==`month`?this._dateAdapter.getYear(e)==this._dateAdapter.getYear(t)&&this._dateAdapter.getMonth(e)==this._dateAdapter.getMonth(t):this.calendar.currentView==`year`?this._dateAdapter.getYear(e)==this._dateAdapter.getYear(t):Dt(this._dateAdapter,e,t,this.calendar.minDate,this.calendar.maxDate)}_formatMinAndMaxYearLabels(){let t=this._dateAdapter.getYear(this.calendar.activeDate)-Q(this._dateAdapter,this.calendar.activeDate,this.calendar.minDate,this.calendar.maxDate),a=t+w-1;return[this._dateAdapter.getYearName(this._dateAdapter.createDate(t,0,1)),this._dateAdapter.getYearName(this._dateAdapter.createDate(a,0,1))]}_periodButtonLabelId=T(he$1).getId(`mat-calendar-period-label-`);static ɵfac=function(t){return new(t||o)};static ɵcmp=(function(){return Ew({type:o,selectors:[[`mat-calendar-header`]],exportAs:[`matCalendarHeader`],ngContentSelectors:[`*`],decls:17,vars:13,consts:[[1,`mat-calendar-header`],[1,`mat-calendar-controls`],[`aria-live`,`polite`,1,`cdk-visually-hidden`,3,`id`],[`matButton`,``,`type`,`button`,1,`mat-calendar-period-button`,3,`click`],[`aria-hidden`,`true`],[`viewBox`,`0 0 10 5`,`focusable`,`false`,`aria-hidden`,`true`,1,`mat-calendar-arrow`],[`points`,`0,0 5,5 10,0`],[1,`mat-calendar-spacer`],[`matIconButton`,``,`type`,`button`,`disabledInteractive`,``,1,`mat-calendar-previous-button`,3,`click`,`disabled`,`matTooltip`],[`viewBox`,`0 0 24 24`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z`],[`matIconButton`,``,`type`,`button`,`disabledInteractive`,``,1,`mat-calendar-next-button`,3,`click`,`disabled`,`matTooltip`],[`d`,`M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z`]],template:function(a,r){a&1&&(nC(),Ji(0,`div`,0)(1,`div`,1)(2,`span`,2),xC(3),Gl(),Ji(4,`button`,3),Wg(`click`,function(){return r.currentPeriodClicked()}),Ji(5,`span`,4),xC(6),Gl(),Bd(),Ji(7,`svg`,5),wg(8,`polygon`,6),Gl()(),$d(),wg(9,`div`,7),rC(10),Ji(11,`button`,8),Wg(`click`,function(){return r.previousClicked()}),Bd(),Ji(12,`svg`,9),wg(13,`path`,10),Gl()(),$d(),Ji(14,`button`,11),Wg(`click`,function(){return r.nextClicked()}),Bd(),Ji(15,`svg`,9),wg(16,`path`,12),Gl()()()()),a&2&&(SI(2),Dg(`id`,r._periodButtonLabelId),SI(),am(r.periodButtonDescription),SI(),Ig(`aria-label`,r.periodButtonLabel)(`aria-describedby`,r._periodButtonLabelId),SI(2),am(r.periodButtonText),SI(),em(`mat-calendar-invert`,r.calendar.currentView!==`month`),SI(4),Dg(`disabled`,!r.previousEnabled())(`matTooltip`,r.prevButtonLabel),Ig(`aria-label`,r.prevButtonLabel),SI(3),Dg(`disabled`,!r.nextEnabled())(`matTooltip`,r.nextButtonLabel),Ig(`aria-label`,r.nextButtonLabel))},dependencies:[et,O,It$1],encapsulation:2})})()}return o})();var Rt=(()=>{class o{_dateAdapter=T(C,{optional:!0});_dateFormats=T(H,{optional:!0});_changeDetectorRef=T(fj);_elementRef=T(oo);headerComponent;_calendarHeaderPortal;_intlChanges;_moveFocusOnNextTick=!1;get startAt(){return this._startAt}set startAt(e){this._startAt=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_startAt=null;startView=`month`;get selected(){return this._selected}set selected(e){e instanceof S?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;selectedChange=new it;yearSelected=new it;monthSelected=new it;viewChanged=new it(!0);_userSelection=new it;_userDragDrop=new it;monthView;yearView;multiYearView;get activeDate(){return this._clampedActiveDate}set activeDate(e){this._clampedActiveDate=this._dateAdapter.clampDate(e,this.minDate,this.maxDate),this.stateChanges.next(),this._changeDetectorRef.markForCheck()}_clampedActiveDate;get currentView(){return this._currentView}set currentView(e){let t=this._currentView!==e?e:null;this._currentView=e,this._moveFocusOnNextTick=!0,this._changeDetectorRef.markForCheck(),t&&(this.stateChanges.next(),this.viewChanged.emit(t))}_currentView;_activeDrag=null;stateChanges=new ee$1;constructor(){this._intlChanges=T(Pe).changes.subscribe(()=>{this._changeDetectorRef.markForCheck(),this.stateChanges.next()})}ngAfterContentInit(){this._calendarHeaderPortal=new E(this.headerComponent||Nt),this.activeDate=this.startAt||this._dateAdapter.today(),this._currentView=this.startView}ngAfterViewChecked(){this._moveFocusOnNextTick&&(this._moveFocusOnNextTick=!1,this.focusActiveCell())}ngOnDestroy(){this._intlChanges.unsubscribe(),this.stateChanges.complete()}ngOnChanges(e){let t=e.minDate&&!this._dateAdapter.sameDate(e.minDate.previousValue,e.minDate.currentValue)?e.minDate:void 0,a=e.maxDate&&!this._dateAdapter.sameDate(e.maxDate.previousValue,e.maxDate.currentValue)?e.maxDate:void 0,r=t||a||e.dateFilter;if(r&&!r.firstChange){let i=this._getCurrentViewComponent();i&&(this._elementRef.nativeElement.contains(me())&&(this._moveFocusOnNextTick=!0),this._changeDetectorRef.detectChanges(),i._init())}this.stateChanges.next()}focusActiveCell(){this._getCurrentViewComponent()?._focusActiveCell(!1)}updateTodaysDate(){this._getCurrentViewComponent()?._init()}_dateSelected(e){let t=e.value;(this.selected instanceof S||t&&!this._dateAdapter.sameDate(t,this.selected))&&this.selectedChange.emit(t),this._userSelection.emit(e)}_yearSelectedInMultiYearView(e){this.yearSelected.emit(e)}_monthSelectedInYearView(e){this.monthSelected.emit(e)}_goToDateInView(e,t){this.activeDate=e,this.currentView=t}_dragStarted(e){this._activeDrag=e}_dragEnded(e){this._activeDrag&&(e.value&&this._userDragDrop.emit(e),this._activeDrag=null)}_getCurrentViewComponent(){return this.monthView||this.yearView||this.multiYearView}static ɵfac=function(t){return new(t||o)};static ɵcmp=(function(){function e(i,p){}function t(i,p){if(i&1){let d=Tb();Ji(0,`mat-month-view`,4),dm(`activeDateChange`,function(s){xd(d);let u=eC();return kC(u.activeDate,s)||(u.activeDate=s),Ad(s)}),Wg(`_userSelection`,function(s){xd(d);let u=eC();return Ad(u._dateSelected(s))})(`dragStarted`,function(s){xd(d);let u=eC();return Ad(u._dragStarted(s))})(`dragEnded`,function(s){xd(d);let u=eC();return Ad(u._dragEnded(s))}),Gl()}if(i&2){let d=eC();um(`activeDate`,d.activeDate),Dg(`selected`,d.selected)(`dateFilter`,d.dateFilter)(`maxDate`,d.maxDate)(`minDate`,d.minDate)(`dateClass`,d.dateClass)(`comparisonStart`,d.comparisonStart)(`comparisonEnd`,d.comparisonEnd)(`startDateAccessibleName`,d.startDateAccessibleName)(`endDateAccessibleName`,d.endDateAccessibleName)(`activeDrag`,d._activeDrag)}}function a(i,p){if(i&1){let d=Tb();Ji(0,`mat-year-view`,5),dm(`activeDateChange`,function(s){xd(d);let u=eC();return kC(u.activeDate,s)||(u.activeDate=s),Ad(s)}),Wg(`monthSelected`,function(s){xd(d);let u=eC();return Ad(u._monthSelectedInYearView(s))})(`selectedChange`,function(s){xd(d);let u=eC();return Ad(u._goToDateInView(s,`month`))}),Gl()}if(i&2){let d=eC();um(`activeDate`,d.activeDate),Dg(`selected`,d.selected)(`dateFilter`,d.dateFilter)(`maxDate`,d.maxDate)(`minDate`,d.minDate)(`dateClass`,d.dateClass)}}function r(i,p){if(i&1){let d=Tb();Ji(0,`mat-multi-year-view`,6),dm(`activeDateChange`,function(s){xd(d);let u=eC();return kC(u.activeDate,s)||(u.activeDate=s),Ad(s)}),Wg(`yearSelected`,function(s){xd(d);let u=eC();return Ad(u._yearSelectedInMultiYearView(s))})(`selectedChange`,function(s){xd(d);let u=eC();return Ad(u._goToDateInView(s,`year`))}),Gl()}if(i&2){let d=eC();um(`activeDate`,d.activeDate),Dg(`selected`,d.selected)(`dateFilter`,d.dateFilter)(`maxDate`,d.maxDate)(`minDate`,d.minDate)(`dateClass`,d.dateClass)}}return Ew({type:o,selectors:[[`mat-calendar`]],viewQuery:function(p,d){if(p&1&&Qg(bt,5)(yt,5)(ft,5),p&2){let l;iC(l=sC())&&(d.monthView=l.first),iC(l=sC())&&(d.yearView=l.first),iC(l=sC())&&(d.multiYearView=l.first)}},hostAttrs:[1,`mat-calendar`],inputs:{headerComponent:`headerComponent`,startAt:`startAt`,startView:`startView`,selected:`selected`,minDate:`minDate`,maxDate:`maxDate`,dateFilter:`dateFilter`,dateClass:`dateClass`,comparisonStart:`comparisonStart`,comparisonEnd:`comparisonEnd`,startDateAccessibleName:`startDateAccessibleName`,endDateAccessibleName:`endDateAccessibleName`},outputs:{selectedChange:`selectedChange`,yearSelected:`yearSelected`,monthSelected:`monthSelected`,viewChanged:`viewChanged`,_userSelection:`_userSelection`,_userDragDrop:`_userDragDrop`},exportAs:[`matCalendar`],features:[BC([xt]),Vv],decls:5,vars:2,consts:[[3,`cdkPortalOutlet`],[`cdkMonitorSubtreeFocus`,``,`tabindex`,`-1`,1,`mat-calendar-content`],[3,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`,`comparisonStart`,`comparisonEnd`,`startDateAccessibleName`,`endDateAccessibleName`,`activeDrag`],[3,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`],[3,`activeDateChange`,`_userSelection`,`dragStarted`,`dragEnded`,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`,`comparisonStart`,`comparisonEnd`,`startDateAccessibleName`,`endDateAccessibleName`,`activeDrag`],[3,`activeDateChange`,`monthSelected`,`selectedChange`,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`],[3,`activeDateChange`,`yearSelected`,`selectedChange`,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`]],template:function(p,d){if(p&1&&(ag(0,e,0,0,`ng-template`,0),Ji(1,`div`,1),pb(2,t,1,11,`mat-month-view`,2)(3,a,1,6,`mat-year-view`,3)(4,r,1,6,`mat-multi-year-view`,3),Gl()),p&2){let l;Dg(`cdkPortalOutlet`,d._calendarHeaderPortal),SI(2),gb((l=d.currentView)===`month`?2:l===`year`?3:l===`multi-year`?4:-1)}},dependencies:[re,Ut,bt,yt,ft],styles:[`.mat-calendar {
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
`],encapsulation:2})})()}return o})();var Be=(o,n=2)=>String(o).padStart(n,`0`);var Ct=`2023-01-01`;var Ua={parse:{dateInput:null},display:{dateInput:`DD.MM.YYYY`,monthYearLabel:`MMMM YYYY`,dateA11yLabel:`D MMMM YYYY`,monthYearA11yLabel:`MMMM YYYY`}};var wt=class o extends C{context=Qe(null);getYear(n){return Number(n.slice(0,4))}getMonth(n){return Number(n.slice(5,7))-1}getDate(n){return Number(n.slice(8))}getDayOfWeek(n){return Xa(n)}getMonthNames(n){return Array.from({length:12},(e,t)=>this.format(this.createDate(2023,t,1),n===`long`?`MMMM`:`MMM`))}getDateNames(){return Array.from({length:31},(n,e)=>String(e+1))}getDayOfWeekNames(n){return Array.from({length:7},(e,t)=>this.format(U(Ct,t,`day`),n===`long`?`dddd`:`dd`))}getYearName(n){return n.slice(0,4)}getFirstDayOfWeek(){return this.context()?.firstDayOfWeek===`sunday`?0:1}getNumDaysInMonth(n){return this.getDate(Qa(n,`month`))}clone(n){return n}createDate(n,e,t){return`${Be(n,4)}-${Be(e+1)}-${Be(t)}`}today(){let n=this.context();return n?ie(n.referenceInstant,n.timezone):Ct}parse(n){return this.isDateInstance(n)?n:null}format(n,e){return ee(n,e,this.context()?.locale)}addCalendarYears(n,e){return U(n,e,`year`)}addCalendarMonths(n,e){return U(n,e,`month`)}addCalendarDays(n,e){return U(n,e,`day`)}toIso8601(n){return n}isDateInstance(n){return typeof n==`string`&&qa(n)}isValid(n){return qa(n)}invalid(){return``}static ɵfac=(()=>{let n;return function(t){return(n||(n=oE(o)))(t||o)}})();static ɵprov=se({token:o,factory:o.ɵfac})};export{Pe as a,Ua as c,H as i,wt as l,Et as n,Rt as o,Ft as r,S as s,C as t};