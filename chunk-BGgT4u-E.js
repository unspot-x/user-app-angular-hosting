import{t as a}from"./chunk-Dsb6pX1S.js";import{i as Jt,o as Vi,t as Be}from"./chunk-Bp-2_fmU.js";import{t as N$1}from"./chunk-H8QWCb3n.js";import{S as Oe}from"./chunk-B8S1nP0F.js";import{t as y}from"./chunk-BiqSlMmy.js";import{l as c}from"./chunk-BWm6vOYm.js";import{r as f}from"./chunk-DmyBggQ1.js";import{n as s}from"./chunk-CEb7zQ60.js";import{n as et}from"./chunk-BEA61YLD.js";import{i as Se,n as He,o as p,r as P,t as Ge}from"./chunk-Chi6TSI5.js";import{o as tt}from"./chunk-1zAtGksw.js";import{E as we,b as ht,r as H}from"./chunk-LoJDBHrC.js";import{t as D}from"./chunk-Dc8z3g-p.js";import{B as He$1,Cr as ni,Ct as Od,En as bC,Hr as ud,Jr as wC,Kn as fg,Kr as vm,M as FI,Mt as Pj,N as Fc,On as bb,Pn as cm,Pr as so,R as HC,Rr as te,Rt as Rj,St as Ob,Vn as em,Vt as Rw,W as IC,Wn as fE,Wt as Sg,Xn as gt,Xt as TC,Yt as T,_n as Ze,_t as Mw,bt as Ng,fn as YC,hr as lm,ht as Mg,i as A,it as Kg,lr as kd,m as Cb,mt as Mb,pi as zl,qt as Sw,ri as yC,rr as it,st as Lj,un as Xi,ur as kj,v as Db,w as EC,wn as aT,xn as _b,zr as tm}from"./chunk-B9egllKl.js";import{n as s$1,t as r}from"./chunk-DarCEgGK.js";var n=(function(a){return a[a.START=1]=`START`,a[a.END=2]=`END`,a})(n||{});var N=(function(a){return a[a.ACTIVE=0]=`ACTIVE`,a[a.INACTIVE=1]=`INACTIVE`,a})(N||{});var G=new A(`_MatSlider`);var Ut=new A(`_MatSliderThumb`);var Wt=new A(`_MatSliderRangeThumb`);var zt=new A(`_MatSliderVisualThumb`);var Xt=(()=>{class a{_cdr=T(Rj);_ngZone=T(He$1);_slider=T(G);_renderer=T(Fc);_listenerCleanups;discrete=!1;thumbPosition;valueIndicatorText;_ripple;_knob;_valueIndicatorContainer;_sliderInput;_sliderInputEl;_hoverRippleRef;_focusRippleRef;_activeRippleRef;_isHovered=!1;_isActive=!1;_isValueIndicatorVisible=!1;_hostElement=T(so).nativeElement;_platform=T(D);ngAfterViewInit(){let t=this._slider._getInput(this.thumbPosition);t&&(this._ripple.radius=24,this._sliderInput=t,this._sliderInputEl=this._sliderInput._hostElement,this._ngZone.runOutsideAngular(()=>{let e=this._sliderInputEl,i=this._renderer;this._listenerCleanups=[i.listen(e,`pointermove`,this._onPointerMove),i.listen(e,`pointerdown`,this._onDragStart),i.listen(e,`pointerup`,this._onDragEnd),i.listen(e,`pointerleave`,this._onMouseLeave),i.listen(e,`focus`,this._onFocus),i.listen(e,`blur`,this._onBlur)]}))}ngOnDestroy(){this._listenerCleanups?.forEach(t=>t())}_onPointerMove=t=>{if(this._sliderInput._isFocused)return;let e=this._hostElement.getBoundingClientRect(),i=this._slider._isCursorOnSliderThumb(t,e);this._isHovered=i,i?this._showHoverRipple():this._hideRipple(this._hoverRippleRef)};_onMouseLeave=()=>{this._isHovered=!1,this._hideRipple(this._hoverRippleRef)};_onFocus=()=>{this._hideRipple(this._hoverRippleRef),this._showFocusRipple(),this._hostElement.classList.add(`mdc-slider__thumb--focused`)};_onBlur=()=>{this._isActive||this._hideRipple(this._focusRippleRef),this._isHovered&&this._showHoverRipple(),this._hostElement.classList.remove(`mdc-slider__thumb--focused`)};_onDragStart=t=>{t.button===0&&(this._isActive=!0,this._showActiveRipple())};_onDragEnd=()=>{this._isActive=!1,this._hideRipple(this._activeRippleRef),this._sliderInput._isFocused||this._hideRipple(this._focusRippleRef),this._platform.SAFARI&&this._showHoverRipple()};_showHoverRipple(){this._isShowingRipple(this._hoverRippleRef)||(this._hoverRippleRef=this._showRipple({enterDuration:0,exitDuration:0}),this._hoverRippleRef?.element.classList.add(`mat-mdc-slider-hover-ripple`))}_showFocusRipple(){this._isShowingRipple(this._focusRippleRef)||(this._focusRippleRef=this._showRipple({enterDuration:0,exitDuration:0},!0),this._focusRippleRef?.element.classList.add(`mat-mdc-slider-focus-ripple`))}_showActiveRipple(){this._isShowingRipple(this._activeRippleRef)||(this._activeRippleRef=this._showRipple({enterDuration:225,exitDuration:400}),this._activeRippleRef?.element.classList.add(`mat-mdc-slider-active-ripple`))}_isShowingRipple(t){return t?.state===p.FADING_IN||t?.state===p.VISIBLE}_showRipple(t,e){if(!this._slider.disabled&&(this._showValueIndicator(),this._slider._isRange&&this._slider._getThumb(this.thumbPosition===n.START?n.END:n.START)._showValueIndicator(),!(this._slider._globalRippleOptions?.disabled&&!e)))return this._ripple.launch({animation:this._slider._noopAnimations?{enterDuration:0,exitDuration:0}:t,centered:!0,persistent:!0})}_hideRipple(t){if(t?.fadeOut(),this._isShowingAnyRipple())return;this._slider._isRange||this._hideValueIndicator();let e=this._getSibling();e._isShowingAnyRipple()||(this._hideValueIndicator(),e._hideValueIndicator())}_showValueIndicator(){this._hostElement.classList.add(`mdc-slider__thumb--with-indicator`)}_hideValueIndicator(){this._hostElement.classList.remove(`mdc-slider__thumb--with-indicator`)}_getSibling(){return this._slider._getThumb(this.thumbPosition===n.START?n.END:n.START)}_getValueIndicatorContainer(){return this._valueIndicatorContainer?.nativeElement}_getKnob(){return this._knob.nativeElement}_isShowingAnyRipple(){return this._isShowingRipple(this._hoverRippleRef)||this._isShowingRipple(this._focusRippleRef)||this._isShowingRipple(this._activeRippleRef)}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){let t=[`knob`],e=[`valueIndicatorContainer`];function i(r,l){if(r&1&&(Xi(0,`div`,2,1)(2,`div`,5)(3,`span`,6),YC(4),zl()()()),r&2){let p=yC();FI(4),vm(p.valueIndicatorText)}}return Mw({type:a,selectors:[[`mat-slider-visual-thumb`]],viewQuery:function(l,p){if(l&1&&tm(Se,5)(t,5)(e,5),l&2){let d;wC(d=bC())&&(p._ripple=d.first),wC(d=bC())&&(p._knob=d.first),wC(d=bC())&&(p._valueIndicatorContainer=d.first)}},hostAttrs:[1,`mdc-slider__thumb`,`mat-mdc-slider-visual-thumb`],inputs:{discrete:`discrete`,thumbPosition:`thumbPosition`,valueIndicatorText:`valueIndicatorText`},features:[aT([{provide:zt,useExisting:a}])],decls:4,vars:2,consts:[[`knob`,``],[`valueIndicatorContainer`,``],[1,`mdc-slider__value-indicator-container`],[1,`mdc-slider__thumb-knob`],[`matRipple`,``,1,`mat-focus-indicator`,3,`matRippleDisabled`],[1,`mdc-slider__value-indicator`],[1,`mdc-slider__value-indicator-text`]],template:function(l,p){l&1&&(Db(0,i,5,1,`div`,2),Sg(1,`div`,3,0)(3,`div`,4)),l&2&&(bb(p.discrete?0:-1),FI(3),Ng(`matRippleDisabled`,!0))},dependencies:[Se],styles:[`.mat-mdc-slider-visual-thumb .mat-ripple {
  height: 100%;
  width: 100%;
}

.mat-mdc-slider .mdc-slider__tick-marks {
  justify-content: start;
}
.mat-mdc-slider .mdc-slider__tick-marks .mdc-slider__tick-mark--active,
.mat-mdc-slider .mdc-slider__tick-marks .mdc-slider__tick-mark--inactive {
  position: absolute;
  left: 2px;
}
`],encapsulation:2})})()}return a})();var Bt=(()=>{class a{_ngZone=T(He$1);_cdr=T(Rj);_elementRef=T(so);_dir=T(we,{optional:!0});_globalRippleOptions=T(P,{optional:!0});_trackActive;_thumbs;_input;_inputs;get disabled(){return this._disabled}set disabled(t){this._disabled=t;let e=this._getInput(n.END),i=this._getInput(n.START);e&&(e.disabled=this._disabled),i&&(i.disabled=this._disabled)}_disabled=!1;get discrete(){return this._discrete}set discrete(t){this._discrete=t,this._updateValueIndicatorUIs()}_discrete=!1;get showTickMarks(){return this._showTickMarks}set showTickMarks(t){this._showTickMarks=t,this._hasViewInitialized&&(this._updateTickMarkUI(),this._updateTickMarkTrackUI())}_showTickMarks=!1;get min(){return this._min}set min(t){let e=t==null||isNaN(t)?this._min:t;this._min!==e&&this._updateMin(e)}_min=0;color;disableRipple=!1;_updateMin(t){let e=this._min;this._min=t,this._isRange?this._updateMinRange({old:e,new:t}):this._updateMinNonRange(t),this._onMinMaxOrStepChange()}_updateMinRange(t){let e=this._getInput(n.END),i=this._getInput(n.START),r=e.value,l=i.value;i.min=t.new,e.min=Math.max(t.new,i.value),i.max=Math.min(e.max,e.value),i._updateWidthInactive(),e._updateWidthInactive(),t.new<t.old?this._onTranslateXChangeBySideEffect(e,i):this._onTranslateXChangeBySideEffect(i,e),r!==e.value&&this._onValueChange(e),l!==i.value&&this._onValueChange(i)}_updateMinNonRange(t){let e=this._getInput(n.END);if(e){let i=e.value;e.min=t,e._updateThumbUIByValue(),this._updateTrackUI(e),i!==e.value&&this._onValueChange(e)}}get max(){return this._max}set max(t){let e=t==null||isNaN(t)?this._max:t;this._max!==e&&this._updateMax(e)}_max=100;_updateMax(t){let e=this._max;this._max=t,this._isRange?this._updateMaxRange({old:e,new:t}):this._updateMaxNonRange(t),this._onMinMaxOrStepChange()}_updateMaxRange(t){let e=this._getInput(n.END),i=this._getInput(n.START),r=e.value,l=i.value;e.max=t.new,i.max=Math.min(t.new,e.value),e.min=i.value,e._updateWidthInactive(),i._updateWidthInactive(),t.new>t.old?this._onTranslateXChangeBySideEffect(i,e):this._onTranslateXChangeBySideEffect(e,i),r!==e.value&&this._onValueChange(e),l!==i.value&&this._onValueChange(i)}_updateMaxNonRange(t){let e=this._getInput(n.END);if(e){let i=e.value;e.max=t,e._updateThumbUIByValue(),this._updateTrackUI(e),i!==e.value&&this._onValueChange(e)}}get step(){return this._step}set step(t){let e=isNaN(t)?this._step:t;this._step!==e&&this._updateStep(e)}_step=1;_updateStep(t){this._step=t,this._isRange?this._updateStepRange():this._updateStepNonRange(),this._onMinMaxOrStepChange()}_updateStepRange(){let t=this._getInput(n.END),e=this._getInput(n.START),i=t.value,r=e.value,l=e.value;t.min=this._min,e.max=this._max,t.step=this._step,e.step=this._step,this._platform.SAFARI&&(t.value=t.value,e.value=e.value),t.min=Math.max(this._min,e.value),e.max=Math.min(this._max,t.value),e._updateWidthInactive(),t._updateWidthInactive(),t.value<l?this._onTranslateXChangeBySideEffect(e,t):this._onTranslateXChangeBySideEffect(t,e),i!==t.value&&this._onValueChange(t),r!==e.value&&this._onValueChange(e)}_updateStepNonRange(){let t=this._getInput(n.END);if(t){let e=t.value;t.step=this._step,this._platform.SAFARI&&(t.value=t.value),t._updateThumbUIByValue(),e!==t.value&&this._onValueChange(t)}}displayWith=t=>`${t}`;_tickMarks;_noopAnimations=tt();_resizeObserver=null;_cachedWidth;_cachedLeft;_rippleRadius=24;startValueIndicatorText=``;endValueIndicatorText=``;_endThumbTransform;_startThumbTransform;_isRange=!1;_isRtl=gt(()=>this._dir?.valueSignal()===`rtl`);_hasViewInitialized=!1;_tickMarkTrackWidth=0;_hasAnimation=!1;_resizeTimer=null;_platform=T(D);constructor(){T(H).load(He);let t=this._isRtl();Pj(()=>{let e=this._isRtl();e!==t&&(t=e,this._isRange?this._onDirChangeRange():this._onDirChangeNonRange(),this._updateTickMarkUI())})}_knobRadius=8;_inputPadding;ngAfterViewInit(){this._platform.isBrowser&&this._updateDimensions();let t=this._getInput(n.END),e=this._getInput(n.START);this._isRange=!!t&&!!e,this._cdr.detectChanges();let i=this._getThumb(n.END);this._rippleRadius=i._ripple.radius,this._inputPadding=this._rippleRadius-this._knobRadius,this._isRange?this._initUIRange(t,e):this._initUINonRange(t),this._updateTrackUI(t),this._updateTickMarkUI(),this._updateTickMarkTrackUI(),this._observeHostResize(),this._cdr.detectChanges()}_initUINonRange(t){t.initProps(),t.initUI(),this._updateValueIndicatorUI(t),this._hasViewInitialized=!0,t._updateThumbUIByValue()}_initUIRange(t,e){t.initProps(),t.initUI(),e.initProps(),e.initUI(),t._updateMinMax(),e._updateMinMax(),t._updateStaticStyles(),e._updateStaticStyles(),this._updateValueIndicatorUIs(),this._hasViewInitialized=!0,t._updateThumbUIByValue(),e._updateThumbUIByValue()}ngOnDestroy(){this._resizeObserver?.disconnect(),this._resizeObserver=null}_onDirChangeRange(){let t=this._getInput(n.END),e=this._getInput(n.START);t._setIsLeftThumb(),e._setIsLeftThumb(),t.translateX=t._calcTranslateXByValue(),e.translateX=e._calcTranslateXByValue(),t._updateStaticStyles(),e._updateStaticStyles(),t._updateWidthInactive(),e._updateWidthInactive(),t._updateThumbUIByValue(),e._updateThumbUIByValue()}_onDirChangeNonRange(){this._getInput(n.END)._updateThumbUIByValue()}_observeHostResize(){typeof ResizeObserver>`u`||!ResizeObserver||this._ngZone.runOutsideAngular(()=>{this._resizeObserver=new ResizeObserver(()=>{this._isActive()||(this._resizeTimer&&clearTimeout(this._resizeTimer),this._onResize())}),this._resizeObserver.observe(this._elementRef.nativeElement)})}_isActive(){return this._getThumb(n.START)._isActive||this._getThumb(n.END)._isActive}_getValue(t=n.END){let e=this._getInput(t);return e?e.value:this.min}_skipUpdate(){return!!(this._getInput(n.START)?._skipUIUpdate||this._getInput(n.END)?._skipUIUpdate)}_updateDimensions(){this._cachedWidth=this._elementRef.nativeElement.offsetWidth,this._cachedLeft=this._elementRef.nativeElement.getBoundingClientRect().left}_setTrackActiveStyles(t){let e=this._trackActive.nativeElement.style;e.left=t.left,e.right=t.right,e.transformOrigin=t.transformOrigin,e.transform=t.transform}_calcTickMarkTransform(t){let e=t*(this._tickMarkTrackWidth/(this._tickMarks.length-1));return`translateX(${this._isRtl()?this._cachedWidth-6-e:e}px)`}_onTranslateXChange(t){this._hasViewInitialized&&(this._updateThumbUI(t),this._updateTrackUI(t),this._updateOverlappingThumbUI(t))}_onTranslateXChangeBySideEffect(t,e){this._hasViewInitialized&&(t._updateThumbUIByValue(),e._updateThumbUIByValue())}_onValueChange(t){this._hasViewInitialized&&(this._updateValueIndicatorUI(t),this._updateTickMarkUI(),this._cdr.detectChanges())}_onMinMaxOrStepChange(){this._hasViewInitialized&&(this._updateTickMarkUI(),this._updateTickMarkTrackUI(),this._cdr.markForCheck())}_onResize(){if(this._hasViewInitialized){if(this._updateDimensions(),this._isRange){let t=this._getInput(n.END),e=this._getInput(n.START);t._updateThumbUIByValue(),e._updateThumbUIByValue(),t._updateStaticStyles(),e._updateStaticStyles(),t._updateMinMax(),e._updateMinMax(),t._updateWidthInactive(),e._updateWidthInactive()}else{let t=this._getInput(n.END);t&&t._updateThumbUIByValue()}this._updateTickMarkUI(),this._updateTickMarkTrackUI(),this._cdr.detectChanges()}}_thumbsOverlap=!1;_areThumbsOverlapping(){let t=this._getInput(n.START),e=this._getInput(n.END);return!t||!e?!1:e.translateX-t.translateX<20}_updateOverlappingThumbClassNames(t){let e=t.getSibling(),i=this._getThumb(t.thumbPosition);this._getThumb(e.thumbPosition)._hostElement.classList.remove(`mdc-slider__thumb--top`),i._hostElement.classList.toggle(`mdc-slider__thumb--top`,this._thumbsOverlap)}_updateOverlappingThumbUI(t){!this._isRange||this._skipUpdate()||this._thumbsOverlap!==this._areThumbsOverlapping()&&(this._thumbsOverlap=!this._thumbsOverlap,this._updateOverlappingThumbClassNames(t))}_updateThumbUI(t){if(this._skipUpdate())return;let e=this._getThumb(t.thumbPosition===n.END?n.END:n.START);e._hostElement.style.transform=`translateX(${t.translateX}px)`}_updateValueIndicatorUI(t){if(this._skipUpdate())return;let e=this.displayWith(t.value);if(this._hasViewInitialized?t._valuetext.set(e):t._hostElement.setAttribute(`aria-valuetext`,e),this.discrete){t.thumbPosition===n.START?this.startValueIndicatorText=e:this.endValueIndicatorText=e;let i=this._getThumb(t.thumbPosition);e.length<3?i._hostElement.classList.add(`mdc-slider__thumb--short-value`):i._hostElement.classList.remove(`mdc-slider__thumb--short-value`)}}_updateValueIndicatorUIs(){let t=this._getInput(n.END),e=this._getInput(n.START);t&&this._updateValueIndicatorUI(t),e&&this._updateValueIndicatorUI(e)}_updateTickMarkTrackUI(){if(!this.showTickMarks||this._skipUpdate())return;let t=this._step&&this._step>0?this._step:1,i=(Math.floor(this.max/t)*t-this.min)/(this.max-this.min);this._tickMarkTrackWidth=(this._cachedWidth-6)*i}_updateTrackUI(t){this._skipUpdate()||(this._isRange?this._updateTrackUIRange(t):this._updateTrackUINonRange(t))}_updateTrackUIRange(t){let e=t.getSibling();if(!e||!this._cachedWidth)return;let i=Math.abs(e.translateX-t.translateX)/this._cachedWidth;t._isLeftThumb&&this._cachedWidth?this._setTrackActiveStyles({left:`auto`,right:`${this._cachedWidth-e.translateX}px`,transformOrigin:`right`,transform:`scaleX(${i})`}):this._setTrackActiveStyles({left:`${e.translateX}px`,right:`auto`,transformOrigin:`left`,transform:`scaleX(${i})`})}_updateTrackUINonRange(t){this._isRtl()?this._setTrackActiveStyles({left:`auto`,right:`0px`,transformOrigin:`right`,transform:`scaleX(${1-t.fillPercentage})`}):this._setTrackActiveStyles({left:`0px`,right:`auto`,transformOrigin:`left`,transform:`scaleX(${t.fillPercentage})`})}_updateTickMarkUI(){if(!this.showTickMarks||this.step===void 0||this.min===void 0||this.max===void 0)return;let t=this.step>0?this.step:1;this._isRange?this._updateTickMarkUIRange(t):this._updateTickMarkUINonRange(t)}_updateTickMarkUINonRange(t){let e=this._getValue(),i=Math.max(Math.round((e-this.min)/t),0)+1,r=Math.max(Math.round((this.max-e)/t),0)-1;this._isRtl()?i++:r++,this._tickMarks=Array(i).fill(N.ACTIVE).concat(Array(r).fill(N.INACTIVE))}_updateTickMarkUIRange(t){let e=this._getValue(),i=this._getValue(n.START),r=Math.max(Math.round((i-this.min)/t),0),l=Math.max(Math.round((e-i)/t)+1,0),p=Math.max(Math.round((this.max-e)/t),0);this._tickMarks=Array(r).fill(N.INACTIVE).concat(Array(l).fill(N.ACTIVE),Array(p).fill(N.INACTIVE))}_getInput(t){if(t===n.END&&this._input)return this._input;if(this._inputs?.length)return t===n.START?this._inputs.first:this._inputs.last}_getThumb(t){return t===n.END?this._thumbs?.last:this._thumbs?.first}_setTransition(t){this._hasAnimation=!this._platform.IOS&&t&&!this._noopAnimations,this._elementRef.nativeElement.classList.toggle(`mat-mdc-slider-with-animation`,this._hasAnimation)}_isCursorOnSliderThumb(t,e){let i=e.width/2,r=e.x+i,l=e.y+i,p=t.clientX-r,d=t.clientY-l;return Math.pow(p,2)+Math.pow(d,2)<Math.pow(i,2)}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){let t=[`trackActive`],e=[`*`];function i(d,u){if(d&1&&Sg(0,`div`),d&2){let o=u.$implicit,g=u.$index,E=yC(3);HC(o===0?`mdc-slider__tick-mark--active`:`mdc-slider__tick-mark--inactive`),cm(`transform`,E._calcTickMarkTransform(g))}}function r(d,u){if(d&1&&_b(0,i,1,4,`div`,8,Cb),d&2){let o=yC(2);Mb(o._tickMarks)}}function l(d,u){if(d&1&&(Xi(0,`div`,6,1),Db(2,r,2,0),zl()),d&2){let o=yC();FI(2),bb(o._cachedWidth?2:-1)}}function p(d,u){if(d&1&&Sg(0,`mat-slider-visual-thumb`,7),d&2){let o=yC();Ng(`discrete`,o.discrete)(`thumbPosition`,1)(`valueIndicatorText`,o.startValueIndicatorText)}}return Mw({type:a,selectors:[[`mat-slider`]],contentQueries:function(u,o,g){if(u&1&&em(g,Ut,5)(g,Wt,4),u&2){let E;wC(E=bC())&&(o._input=E.first),wC(E=bC())&&(o._inputs=E)}},viewQuery:function(u,o){if(u&1&&tm(t,5)(zt,5),u&2){let g;wC(g=bC())&&(o._trackActive=g.first),wC(g=bC())&&(o._thumbs=g)}},hostAttrs:[1,`mat-mdc-slider`,`mdc-slider`],hostVars:12,hostBindings:function(u,o){u&2&&(HC(`mat-`+(o.color||`primary`)),lm(`mdc-slider--range`,o._isRange)(`mdc-slider--disabled`,o.disabled)(`mdc-slider--discrete`,o.discrete)(`mdc-slider--tick-marks`,o.showTickMarks)(`_mat-animation-noopable`,o._noopAnimations))},inputs:{disabled:[2,`disabled`,`disabled`,kj],discrete:[2,`discrete`,`discrete`,kj],showTickMarks:[2,`showTickMarks`,`showTickMarks`,kj],min:[2,`min`,`min`,Lj],color:`color`,disableRipple:[2,`disableRipple`,`disableRipple`,kj],max:[2,`max`,`max`,Lj],step:[2,`step`,`step`,Lj],displayWith:`displayWith`},exportAs:[`matSlider`],features:[aT([{provide:G,useExisting:a}])],ngContentSelectors:e,decls:9,vars:5,consts:[[`trackActive`,``],[`tickMarkContainer`,``],[1,`mdc-slider__track`],[1,`mdc-slider__track--inactive`],[1,`mdc-slider__track--active`],[1,`mdc-slider__track--active_fill`],[1,`mdc-slider__tick-marks`],[3,`discrete`,`thumbPosition`,`valueIndicatorText`],[3,`class`,`transform`]],template:function(u,o){u&1&&(EC(),IC(0),Xi(1,`div`,2),Sg(2,`div`,3),Xi(3,`div`,4),Sg(4,`div`,5,0),zl(),Db(6,l,3,1,`div`,6),zl(),Db(7,p,1,3,`mat-slider-visual-thumb`,7),Sg(8,`mat-slider-visual-thumb`,7)),u&2&&(FI(6),bb(o.showTickMarks?6:-1),FI(),bb(o._isRange?7:-1),FI(),Ng(`discrete`,o.discrete)(`thumbPosition`,2)(`valueIndicatorText`,o.endValueIndicatorText))},dependencies:[Xt],styles:[`.mdc-slider__track {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 100%;
  pointer-events: none;
  height: var(--%NS%mat-slider-inactive-track-height, 4px);
}

.mdc-slider__track--active,
.mdc-slider__track--inactive {
  display: flex;
  height: 100%;
  position: absolute;
  width: 100%;
}

.mdc-slider__track--active {
  overflow: hidden;
  border-radius: var(--%NS%mat-slider-active-track-shape, var(--%NS%mat-sys-corner-full));
  height: var(--%NS%mat-slider-active-track-height, 4px);
  top: calc((var(--%NS%mat-slider-inactive-track-height, 4px) - var(--%NS%mat-slider-active-track-height, 4px)) / 2);
}

.mdc-slider__track--active_fill {
  border-top-style: solid;
  box-sizing: border-box;
  height: 100%;
  width: 100%;
  position: relative;
  transform-origin: left;
  transition: transform 80ms ease;
  border-color: var(--%NS%mat-slider-active-track-color, var(--%NS%mat-sys-primary));
  border-top-width: var(--%NS%mat-slider-active-track-height, 4px);
}
.mdc-slider--disabled .mdc-slider__track--active_fill {
  border-color: var(--%NS%mat-slider-disabled-active-track-color, var(--%NS%mat-sys-on-surface));
}
[dir=rtl] .mdc-slider__track--active_fill {
  -webkit-transform-origin: right;
  transform-origin: right;
}

.mdc-slider__track--inactive {
  left: 0;
  top: 0;
  opacity: 0.24;
  background-color: var(--%NS%mat-slider-inactive-track-color, var(--%NS%mat-sys-surface-variant));
  height: var(--%NS%mat-slider-inactive-track-height, 4px);
  border-radius: var(--%NS%mat-slider-inactive-track-shape, var(--%NS%mat-sys-corner-full));
}
.mdc-slider--disabled .mdc-slider__track--inactive {
  background-color: var(--%NS%mat-slider-disabled-inactive-track-color, var(--%NS%mat-sys-on-surface));
  opacity: 0.24;
}
.mdc-slider__track--%NS%inactive::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}
@media (forced-colors: active) {
  .mdc-slider__track--%NS%inactive::before {
    border-color: CanvasText;
  }
}

.mdc-slider__value-indicator-container {
  bottom: 44px;
  left: 50%;
  pointer-events: none;
  position: absolute;
  transform: var(--%NS%mat-slider-value-indicator-container-transform, translateX(-50%) rotate(-45deg));
}
.mdc-slider__thumb--with-indicator .mdc-slider__value-indicator-container {
  pointer-events: auto;
}

.mdc-slider__value-indicator {
  display: flex;
  align-items: center;
  transform: scale(0);
  transform-origin: var(--%NS%mat-slider-value-indicator-transform-origin, 0 28px);
  transition: transform 100ms cubic-bezier(0.4, 0, 1, 1);
  word-break: normal;
  background-color: var(--%NS%mat-slider-label-container-color, var(--%NS%mat-sys-primary));
  color: var(--%NS%mat-slider-label-label-text-color, var(--%NS%mat-sys-on-primary));
  width: var(--%NS%mat-slider-value-indicator-width, 28px);
  height: var(--%NS%mat-slider-value-indicator-height, 28px);
  padding: var(--%NS%mat-slider-value-indicator-padding, 0);
  opacity: var(--%NS%mat-slider-value-indicator-opacity, 1);
  border-radius: var(--%NS%mat-slider-value-indicator-border-radius, 50% 50% 50% 0);
}
.mdc-slider__thumb--with-indicator .mdc-slider__value-indicator {
  transition: transform 100ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale(1);
}
.mdc-slider__value-indicator::before {
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-top: 6px solid;
  bottom: -5px;
  content: "";
  height: 0;
  left: 50%;
  position: absolute;
  transform: translateX(-50%);
  width: 0;
  display: var(--%NS%mat-slider-value-indicator-caret-display, none);
  border-top-color: var(--%NS%mat-slider-label-container-color, var(--%NS%mat-sys-primary));
}
.mdc-slider__value-indicator::after {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}
@media (forced-colors: active) {
  .mdc-slider__value-indicator::after {
    border-color: CanvasText;
  }
}

.mdc-slider__value-indicator-text {
  text-align: center;
  width: var(--%NS%mat-slider-value-indicator-width, 28px);
  transform: var(--%NS%mat-slider-value-indicator-text-transform, rotate(45deg));
  font-family: var(--%NS%mat-slider-label-label-text-font, var(--%NS%mat-sys-label-medium-font));
  font-size: var(--%NS%mat-slider-label-label-text-size, var(--%NS%mat-sys-label-medium-size));
  font-weight: var(--%NS%mat-slider-label-label-text-weight, var(--%NS%mat-sys-label-medium-weight));
  line-height: var(--%NS%mat-slider-label-label-text-line-height, var(--%NS%mat-sys-label-medium-line-height));
  letter-spacing: var(--%NS%mat-slider-label-label-text-tracking, var(--%NS%mat-sys-label-medium-tracking));
}

.mdc-slider__thumb {
  -webkit-user-select: none;
  user-select: none;
  display: flex;
  left: -24px;
  outline: none;
  position: absolute;
  height: 48px;
  width: 48px;
  pointer-events: none;
}
.mdc-slider--discrete .mdc-slider__thumb {
  transition: transform 80ms ease;
}
.mdc-slider--disabled .mdc-slider__thumb {
  pointer-events: none;
}

.mdc-slider__thumb--top {
  z-index: 1;
}

.mdc-slider__thumb-knob {
  position: absolute;
  box-sizing: border-box;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-style: solid;
  width: var(--%NS%mat-slider-handle-width, 20px);
  height: var(--%NS%mat-slider-handle-height, 20px);
  border-width: calc(var(--%NS%mat-slider-handle-height, 20px) / 2) calc(var(--%NS%mat-slider-handle-width, 20px) / 2);
  box-shadow: var(--%NS%mat-slider-handle-elevation, var(--%NS%mat-sys-level1));
  background-color: var(--%NS%mat-slider-handle-color, var(--%NS%mat-sys-primary));
  border-color: var(--%NS%mat-slider-handle-color, var(--%NS%mat-sys-primary));
  border-radius: var(--%NS%mat-slider-handle-shape, var(--%NS%mat-sys-corner-full));
}
.mdc-slider__thumb:hover .mdc-slider__thumb-knob {
  background-color: var(--%NS%mat-slider-hover-handle-color, var(--%NS%mat-sys-primary));
  border-color: var(--%NS%mat-slider-hover-handle-color, var(--%NS%mat-sys-primary));
}
.mdc-slider__thumb--focused .mdc-slider__thumb-knob {
  background-color: var(--%NS%mat-slider-focus-handle-color, var(--%NS%mat-sys-primary));
  border-color: var(--%NS%mat-slider-focus-handle-color, var(--%NS%mat-sys-primary));
}
.mdc-slider--disabled .mdc-slider__thumb-knob {
  background-color: var(--%NS%mat-slider-disabled-handle-color, var(--%NS%mat-sys-on-surface));
  border-color: var(--%NS%mat-slider-disabled-handle-color, var(--%NS%mat-sys-on-surface));
}
.mdc-slider__thumb--top .mdc-slider__thumb-knob, .mdc-slider__thumb--top.mdc-slider__thumb:hover .mdc-slider__thumb-knob, .mdc-slider__thumb--top.mdc-slider__thumb--focused .mdc-slider__thumb-knob {
  border: solid 1px #fff;
  box-sizing: content-box;
  border-color: var(--%NS%mat-slider-with-overlap-handle-outline-color, var(--%NS%mat-sys-on-primary));
  border-width: var(--%NS%mat-slider-with-overlap-handle-outline-width, 1px);
}

.mdc-slider__tick-marks {
  align-items: center;
  box-sizing: border-box;
  display: flex;
  height: 100%;
  justify-content: space-between;
  padding: 0 1px;
  position: absolute;
  width: 100%;
}

.mdc-slider__tick-mark--active,
.mdc-slider__tick-mark--inactive {
  width: var(--%NS%mat-slider-with-tick-marks-container-size, 2px);
  height: var(--%NS%mat-slider-with-tick-marks-container-size, 2px);
  border-radius: var(--%NS%mat-slider-with-tick-marks-container-shape, var(--%NS%mat-sys-corner-full));
}

.mdc-slider__tick-mark--inactive {
  opacity: var(--%NS%mat-slider-with-tick-marks-inactive-container-opacity, 0.38);
  background-color: var(--%NS%mat-slider-with-tick-marks-inactive-container-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-slider--disabled .mdc-slider__tick-mark--inactive {
  opacity: var(--%NS%mat-slider-with-tick-marks-inactive-container-opacity, 0.38);
  background-color: var(--%NS%mat-slider-with-tick-marks-disabled-container-color, var(--%NS%mat-sys-on-surface));
}

.mdc-slider__tick-mark--active {
  opacity: var(--%NS%mat-slider-with-tick-marks-active-container-opacity, 0.38);
  background-color: var(--%NS%mat-slider-with-tick-marks-active-container-color, var(--%NS%mat-sys-on-primary));
}

.mdc-slider__input {
  cursor: pointer;
  left: 2px;
  margin: 0;
  height: 44px;
  opacity: 0;
  position: absolute;
  top: 2px;
  width: 44px;
  box-sizing: content-box;
}
.mdc-slider__input.mat-mdc-slider-input-no-pointer-events {
  pointer-events: none;
}
.mdc-slider__input.mat-slider__right-input {
  left: auto;
  right: 0;
}

.mat-mdc-slider {
  display: inline-block;
  box-sizing: border-box;
  outline: none;
  vertical-align: middle;
  cursor: pointer;
  height: 48px;
  margin: 0 8px;
  position: relative;
  touch-action: pan-y;
  width: auto;
  min-width: 112px;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-slider.mdc-slider--disabled {
  cursor: auto;
  opacity: 0.38;
}
.mat-mdc-slider.mdc-slider--disabled .mdc-slider__input {
  cursor: auto;
}
.mat-mdc-slider .mdc-slider__thumb,
.mat-mdc-slider .mdc-slider__track--active_fill {
  transition-duration: 0ms;
}
.mat-mdc-slider.mat-mdc-slider-with-animation .mdc-slider__thumb,
.mat-mdc-slider.mat-mdc-slider-with-animation .mdc-slider__track--active_fill {
  transition-duration: 80ms;
}
.mat-mdc-slider.mdc-slider--discrete .mdc-slider__thumb,
.mat-mdc-slider.mdc-slider--discrete .mdc-slider__track--active_fill {
  transition-duration: 0ms;
}
.mat-mdc-slider.mat-mdc-slider-with-animation .mdc-slider__thumb,
.mat-mdc-slider.mat-mdc-slider-with-animation .mdc-slider__track--active_fill {
  transition-duration: 80ms;
}
.mat-mdc-slider .mat-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-slider-ripple-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-slider .mat-ripple .mat-mdc-slider-hover-ripple {
  background-color: var(--%NS%mat-slider-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-primary) 5%, transparent));
}
.mat-mdc-slider .mat-ripple .mat-mdc-slider-focus-ripple,
.mat-mdc-slider .mat-ripple .mat-mdc-slider-active-ripple {
  background-color: var(--%NS%mat-slider-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-primary) 20%, transparent));
}
.mat-mdc-slider._mat-animation-noopable.mdc-slider--discrete .mdc-slider__thumb, .mat-mdc-slider._mat-animation-noopable.mdc-slider--discrete .mdc-slider__track--active_fill,
.mat-mdc-slider._mat-animation-noopable .mdc-slider__value-indicator {
  transition: none;
}
.mat-mdc-slider .mat-focus-indicator::before {
  border-radius: 50%;
}

.mdc-slider__thumb--focused .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return a})();var Ft={provide:Oe,useExisting:ni(()=>Y),multi:!0};var Y=(()=>{class a{_ngZone=T(He$1);_elementRef=T(so);_cdr=T(Rj);_slider=T(G);_platform=T(D);_listenerCleanups;get value(){return Lj(this._hostElement.value,0)}set value(t){t===null&&(t=this._getDefaultValue()),t=isNaN(t)?0:t;let e=t+``;if(!this._hasSetInitialValue){this._initialValue=e;return}this._isActive||this._setValue(e)}_setValue(t){this._hostElement.value=t,this._updateThumbUIByValue(),this._slider._onValueChange(this),this._cdr.detectChanges(),this._slider._cdr.markForCheck()}valueChange=new it;dragStart=new it;dragEnd=new it;get translateX(){return this._slider.min>=this._slider.max?(this._translateX=this._tickMarkOffset,this._translateX):(this._translateX===void 0&&(this._translateX=this._calcTranslateXByValue()),this._translateX)}set translateX(t){this._translateX=t}_translateX;thumbPosition=n.END;get min(){return Lj(this._hostElement.min,0)}set min(t){this._hostElement.min=t+``,this._cdr.detectChanges()}get max(){return Lj(this._hostElement.max,0)}set max(t){this._hostElement.max=t+``,this._cdr.detectChanges()}get step(){return Lj(this._hostElement.step,0)}set step(t){this._hostElement.step=t+``,this._cdr.detectChanges()}get disabled(){return kj(this._hostElement.disabled)}set disabled(t){this._hostElement.disabled=t,this._cdr.detectChanges(),this._slider.disabled!==this.disabled&&(this._slider.disabled=this.disabled)}get percentage(){return this._slider.min>=this._slider.max?this._slider._isRtl()?1:0:(this.value-this._slider.min)/(this._slider.max-this._slider.min)}get fillPercentage(){return this._slider._cachedWidth?this._translateX===0?0:this.translateX/this._slider._cachedWidth:this._slider._isRtl()?1:0}_hostElement=this._elementRef.nativeElement;_valuetext=Ze(``);_knobRadius=8;_tickMarkOffset=3;_isActive=!1;_isFocused=!1;_setIsFocused(t){this._isFocused=t}_hasSetInitialValue=!1;_initialValue;_formControl;_destroyed=new te;_skipUIUpdate=!1;_onChangeFn;_onTouchedFn=()=>{};_isControlInitialized=!1;constructor(){let t=T(Fc);this._ngZone.runOutsideAngular(()=>{this._listenerCleanups=[t.listen(this._hostElement,`pointerdown`,this._onPointerDown.bind(this)),t.listen(this._hostElement,`pointermove`,this._onPointerMove.bind(this)),t.listen(this._hostElement,`pointerup`,this._onPointerUp.bind(this))]})}ngOnDestroy(){this._listenerCleanups.forEach(t=>t()),this._destroyed.next(),this._destroyed.complete(),this.dragStart.complete(),this.dragEnd.complete()}initProps(){this._updateWidthInactive(),this.disabled!==this._slider.disabled&&(this._slider.disabled=!0),this.step=this._slider.step,this.min=this._slider.min,this.max=this._slider.max,this._initValue()}initUI(){this._updateThumbUIByValue()}_initValue(){this._hasSetInitialValue=!0,this._initialValue===void 0?this.value=this._getDefaultValue():(this._hostElement.value=this._initialValue,this._updateThumbUIByValue(),this._slider._onValueChange(this),this._cdr.detectChanges())}_getDefaultValue(){return this.min}_onBlur(){this._setIsFocused(!1),this._onTouchedFn()}_onFocus(){this._slider._setTransition(!1),this._slider._updateTrackUI(this),this._setIsFocused(!0)}_onChange(){this.valueChange.emit(this.value),this._isActive&&this._updateThumbUIByValue({withAnimation:!0})}_onInput(){this._onChangeFn?.(this.value),(this._slider.step||!this._isActive)&&this._updateThumbUIByValue({withAnimation:!this._isActive}),this._slider._onValueChange(this)}_onNgControlValueChange(){(!this._isActive||!this._isFocused)&&(this._slider._onValueChange(this),this._updateThumbUIByValue()),this._slider.disabled=this._formControl.disabled}_onPointerDown(t){if(!(this.disabled||t.button!==0)){if(this._platform.IOS){let e=this._slider._isCursorOnSliderThumb(t,this._slider._getThumb(this.thumbPosition)._hostElement.getBoundingClientRect());this._isActive=e,this._updateWidthActive(),this._slider._updateDimensions();return}this._isActive=!0,this._setIsFocused(!0),this._updateWidthActive(),this._slider._updateDimensions(),this._slider.step||this._updateThumbUIByPointerEvent(t,{withAnimation:!0}),this.disabled||(this._handleValueCorrection(t),this.dragStart.emit({source:this,parent:this._slider,value:this.value}))}}_handleValueCorrection(t){this._skipUIUpdate=!0,setTimeout(()=>{this._skipUIUpdate=!1,this._fixValue(t)},0)}_fixValue(t){let e=t.clientX-this._slider._cachedLeft,i=this._slider._cachedWidth,r=this._slider.step===0?1:this._slider.step,l=Math.floor((this._slider.max-this._slider.min)/r),p=this._slider._isRtl()?1-e/i:e/i,u=Math.round(p*l)/l*(this._slider.max-this._slider.min)+this._slider.min,o=Math.round(u/r)*r;if(o===this.value){this._slider._onValueChange(this),this._slider.step>0?this._updateThumbUIByValue():this._updateThumbUIByPointerEvent(t,{withAnimation:this._slider._hasAnimation});return}this.value=o,this.valueChange.emit(this.value),this._onChangeFn?.(this.value),this._slider._onValueChange(this),this._slider.step>0?this._updateThumbUIByValue():this._updateThumbUIByPointerEvent(t,{withAnimation:this._slider._hasAnimation})}_onPointerMove(t){!this._slider.step&&this._isActive&&this._updateThumbUIByPointerEvent(t)}_onPointerUp(){this._isActive&&(this._isActive=!1,this._platform.SAFARI&&this._setIsFocused(!1),this.dragEnd.emit({source:this,parent:this._slider,value:this.value}),setTimeout(()=>this._updateWidthInactive(),this._platform.IOS?10:0))}_clamp(t){let e=this._tickMarkOffset,i=this._slider._cachedWidth-this._tickMarkOffset;return Math.max(Math.min(t,i),e)}_calcTranslateXByValue(){return this._slider._isRtl()?(1-this.percentage)*(this._slider._cachedWidth-this._tickMarkOffset*2)+this._tickMarkOffset:this.percentage*(this._slider._cachedWidth-this._tickMarkOffset*2)+this._tickMarkOffset}_calcTranslateXByPointerEvent(t){return t.clientX-this._slider._cachedLeft}_updateWidthActive(){}_updateWidthInactive(){this._hostElement.style.padding=`0 ${this._slider._inputPadding}px`,this._hostElement.style.width=`calc(100% + ${this._slider._inputPadding-this._tickMarkOffset*2}px)`,this._hostElement.style.left=`-${this._slider._rippleRadius-this._tickMarkOffset}px`}_updateThumbUIByValue(t){this.translateX=this._clamp(this._calcTranslateXByValue()),this._updateThumbUI(t)}_updateThumbUIByPointerEvent(t,e){this.translateX=this._clamp(this._calcTranslateXByPointerEvent(t)),this._updateThumbUI(e)}_updateThumbUI(t){this._slider._setTransition(!!t?.withAnimation),this._slider._onTranslateXChange(this)}writeValue(t){(this._isControlInitialized||t!==null)&&(this.value=t)}registerOnChange(t){this._onChangeFn=t,this._isControlInitialized=!0}registerOnTouched(t){this._onTouchedFn=t}setDisabledState(t){this.disabled=t}focus(){this._hostElement.focus()}blur(){this._hostElement.blur()}static ɵfac=function(e){return new(e||a)};static ɵdir=Rw({type:a,selectors:[[`input`,`matSliderThumb`,``]],hostAttrs:[`type`,`range`,1,`mdc-slider__input`],hostVars:1,hostBindings:function(e,i){e&1&&Kg(`change`,function(){return i._onChange()})(`input`,function(){return i._onInput()})(`blur`,function(){return i._onBlur()})(`focus`,function(){return i._onFocus()}),e&2&&Mg(`aria-valuetext`,i._valuetext())},inputs:{value:[2,`value`,`value`,Lj]},outputs:{valueChange:`valueChange`,dragStart:`dragStart`,dragEnd:`dragEnd`},exportAs:[`matSliderThumb`],features:[aT([Ft,{provide:Ut,useExisting:a}])]})}return a})();var Pt=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵmod=Sw({type:a});static ɵinj=ud({imports:[Ge,ht]})}return a})();function $t(a,v){if(a&1){let t=Ob();Xi(0,`img`,24,1),Kg(`load`,function(){Od(t);let i=yC();return kd(i.imageLoaded())})(`error`,function(){Od(t);let i=yC();return kd(i.imageErrored())}),zl()}a&2&&Ng(`src`,v)}function jt(a,v){a&1&&Sg(0,`mat-icon`,7)}function Qt(a,v){if(a&1&&Sg(0,`un-loader`,8),a&2){let t=yC();Ng(`label`,t.data.labels.loading)(`isAreaBlocked`,!0)}}function Zt(a,v){a&1&&(Xi(0,`p`,19),YC(1),zl()),a&2&&(FI(),vm(v))}function qt(a,v){if(a&1&&(Xi(0,`p`,20),YC(1),zl()),a&2){let t=yC();FI(),vm(t.data.labels.loading)}}var Ee=a$1=>s$1(r({},a),{data:a$1,disableClose:!0,closePredicate:(v,t,e)=>v!==!1||!e?.saving()});var Ot=class a extends Be{get cropConfig(){return Vi}get validationPolicy(){return Jt}percent=v=>`${(v*100).toFixed(0)}%`;static ɵfac=(()=>{let v;return function(e){return(v||(v=fE(a)))(e||a)}})();static ɵcmp=Mw({type:a,selectors:[[`un-avatar-editor`]],features:[aT([{provide:f,useExisting:c}]),fg],decls:32,vars:30,consts:[[`replacement`,``],[`image`,``],[1,`un-avatar-editor`,3,`heading`,`close`],[1,`un-avatar-body`],[1,`un-avatar-area`],[`tabindex`,`0`,`role`,`group`,1,`un-avatar-crop`,3,`keydown`],[`alt`,``,3,`src`],[`unIcon`,`person`],[3,`label`,`isAreaBlocked`],[1,`sr-only`,3,`id`],[1,`un-avatar-zoom`],[`type`,`button`,1,`zoom-out`,3,`click`,`disabled`],[`aria-hidden`,`true`],[3,`min`,`max`,`step`,`displayWith`,`disabled`],[`matSliderThumb`,``,3,`input`,`value`],[`type`,`button`,1,`zoom-in`,3,`click`,`disabled`],[`type`,`file`,`accept`,`image/png,image/jpeg,.png,.jpg,.jpeg`,`hidden`,``,3,`change`,`disabled`],[`matButton`,`text`,`type`,`button`,1,`un-avatar-replace`,3,`click`,`disabled`],[`unIcon`,`upload`],[`role`,`alert`,1,`field-error`],[`role`,`status`],[1,`un-avatar-actions`],[`matButton`,`text`,`type`,`button`,`cdkFocusInitial`,``,1,`un-mat-square`,`refuse`,3,`click`,`disabled`],[`matButton`,`filled`,`type`,`button`,1,`un-mat-square`,`agree`,3,`click`,`disabled`],[`alt`,``,3,`load`,`error`,`src`]],template:function(t,e){if(t&1){let i=Ob();Xi(0,`un-mat-window`,2)(1,`div`,3)(2,`div`,4)(3,`div`,5),Kg(`keydown`,function(l){return e.pan(l)}),Db(4,$t,2,1,`img`,6)(5,jt,1,0,`mat-icon`,7),Db(6,Qt,1,2,`un-loader`,8),zl()(),Xi(7,`span`,9),YC(8),zl(),Xi(9,`div`,10)(10,`button`,11),Kg(`click`,function(){return e.zoom(-e.zoomStep)}),Xi(11,`span`,12),YC(12,`–`),zl()(),Xi(13,`mat-slider`,13)(14,`input`,14),Kg(`input`,function(l){return e.rangeChanged(l)}),zl()(),Xi(15,`button`,15),Kg(`click`,function(){return e.zoom(e.zoomStep)}),Xi(16,`span`,12),YC(17,`+`),zl()()(),Xi(18,`input`,16,0),Kg(`change`,function(){Od(i);let l=TC(19);return kd(e.replace(l))}),zl(),Xi(20,`button`,17),Kg(`click`,function(){Od(i);let l=TC(19);return kd(l.click())}),Sg(21,`mat-icon`,18),YC(22),zl(),Xi(23,`p`),YC(24),zl(),Db(25,Zt,2,1,`p`,19),Db(26,qt,2,1,`p`,20),zl(),Xi(27,`div`,21)(28,`button`,22),Kg(`click`,function(){return e.cancel()}),YC(29),zl(),Xi(30,`button`,23),Kg(`click`,function(){return e.save()}),YC(31),zl()()()}if(t&2){let i,r;Ng(`heading`,e.data.labels.title)(`close`,e.data.labels.cancel),FI(),Mg(`aria-busy`,e.loading()||e.saving()),FI(2),Mg(`aria-label`,e.data.labels.cropArea)(`aria-describedby`,e.helpId),FI(),bb((i=e.imageUrl())?4:5,i),FI(2),bb(e.loading()?6:-1),FI(),Ng(`id`,e.helpId),FI(),vm(e.data.labels.keyboardHelp),FI(2),Ng(`disabled`,!e.ready()||e.loading()||e.saving()||e.zoomRatio()<=e.minZoom()),Mg(`aria-label`,e.data.labels.zoomOut),FI(3),Ng(`min`,e.minZoom())(`max`,e.maxZoom())(`step`,e.zoomStep)(`displayWith`,e.percent)(`disabled`,!e.ready()||e.loading()||e.saving()||e.maxZoom()<=e.minZoom()),FI(),Ng(`value`,e.zoomRatio()),Mg(`aria-label`,e.data.labels.zoom),FI(),Ng(`disabled`,!e.ready()||e.loading()||e.saving()||e.zoomRatio()>=e.maxZoom()),Mg(`aria-label`,e.data.labels.zoomIn),FI(3),Ng(`disabled`,e.saving()),FI(2),Ng(`disabled`,e.saving()),FI(2),vm(e.data.labels.replace),FI(2),vm(e.data.labels.info),FI(),bb((r=e.error())?25:-1,r),FI(),bb(e.saving()?26:-1),FI(2),Ng(`disabled`,e.saving()),FI(),vm(e.data.labels.cancel),FI(),Ng(`disabled`,!e.ready()||e.loading()||e.saving()),FI(),vm(e.data.labels.apply)}},dependencies:[y,et,s,Pt,Bt,Y,N$1],styles:[`.un-avatar-window-panel .un-mat-window{gap:60px;padding:24px 24px 28px}.un-avatar-window-panel .un-mat-window-title{align-items:flex-start;gap:16px}.un-avatar-window-panel .un-mat-window-title h2.mat-mdc-dialog-title{font:var(--%NS%mat-sys-title-large);letter-spacing:var(--%NS%mat-sys-title-large-tracking)}.un-avatar-window-panel .un-mat-window-title button.un-mat-xs{--%NS%mat-icon-button-state-layer-size: 40px;--%NS%mat-icon-button-icon-size: 24px;margin:4px}html .un-avatar-window-panel .un-mat-window-title button.un-mat-xs>.mat-icon{width:24px;height:24px}:root:not([data-theme=dark]) .un-avatar-actions .un-mat-window-danger{--%NS%mat-button-filled-container-color: var(--%NS%mat-sys-on-error-container)}.un-avatar-actions{display:flex;justify-content:flex-end;gap:12px;--%NS%mat-button-text-horizontal-padding: 16px;--%NS%mat-button-filled-horizontal-padding: 16px}.un-avatar-window-panel .un-avatar-editor{gap:16px}.un-avatar-editor .un-avatar-actions{padding-top:28px}.un-avatar-body{display:grid;gap:16px;min-width:0;font:var(--%NS%mat-sys-body-medium);letter-spacing:var(--%NS%mat-sys-body-medium-tracking)}.un-avatar-body p{margin:0}.un-avatar-body .field-error{color:var(--%NS%mat-sys-on-error-container)}:root[data-theme=dark] .un-avatar-body .field-error{color:var(--%NS%mat-sys-error)}.un-avatar-area{display:grid;height:264px;place-items:center;border-radius:var(--%NS%mat-sys-corner-medium);background:var(--%NS%mat-sys-surface-container-low)}.un-avatar-crop{position:relative;display:grid;width:200px;height:200px;place-items:center;overflow:hidden;border-radius:50%;background:var(--%NS%mat-sys-secondary-container);color:var(--%NS%mat-sys-primary)}.un-avatar-crop:after{position:absolute;border:1px solid var(--%NS%mat-sys-primary);border-radius:50%;content:"";inset:0;pointer-events:none}.un-avatar-crop>.mat-icon{width:32px;height:32px}.un-avatar-crop>img{display:block;width:100%}.un-avatar-crop .cropper-view-box{outline:0}.un-avatar-crop:focus-visible{outline:3px solid var(--%NS%mat-sys-primary);outline-offset:3px}.un-avatar-zoom{display:flex;height:24px;align-items:center;gap:12px}.un-avatar-zoom button{position:relative;z-index:1;width:24px;height:24px;flex:none;margin:0 -7.5px;padding:0;border:0;background:transparent;color:var(--%NS%mat-sys-on-surface);font:var(--%NS%mat-sys-body-large);cursor:pointer}.un-avatar-zoom button:disabled{color:color-mix(in srgb,var(--%NS%mat-sys-on-surface) 38%,transparent);cursor:default}.un-avatar-zoom .mat-mdc-slider{min-width:0;flex:1;margin:0}.un-avatar-zoom .mdc-slider__track--inactive{background:var(--%NS%mat-sys-surface-container-highest);opacity:1}.un-avatar-replace{justify-self:start;margin-inline-start:-16px}@media(max-width:767px){.un-mat-window-panel.un-avatar-window-panel{--%NS%mat-dialog-container-shape: 16px 16px 0 0;min-inline-size:100%;align-self:flex-end}.un-avatar-window-panel .un-mat-window{gap:45px;padding:24px 16px 28px}.un-avatar-window-panel .un-avatar-editor{gap:16px}.un-avatar-window-panel .un-mat-window-title{align-items:center;gap:12px}.un-avatar-actions{flex-direction:column-reverse;gap:20px;--%NS%mat-button-text-label-text-color: var(--%NS%mat-sys-on-surface)}.un-avatar-actions .refuse{border:1px solid var(--%NS%mat-sys-outline-variant)}}
`],encapsulation:2})};export{Y as a,Pt as i,Ee as n,Ot as r,Bt as t};