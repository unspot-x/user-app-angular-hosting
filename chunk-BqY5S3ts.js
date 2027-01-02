import{a as V$2,c as h}from"./chunk-x5K6xLz3.js";import{$n as gg,An as ae$1,Bn as de$1,Cn as Ze,Cr as mE,Ct as Oy,Dn as _j,Dr as ni$1,En as _b,Et as Pj,Ft as Rg,G as IC,Gr as tc,Gt as T$1,H as He$2,In as bm,It as Rj,J as In$1,Jr as tu,K as IT,Kr as te$1,Kt as TC,L as Gn$1,Mn as ao,Mt as Ql,Nn as bC,Or as nm,P as Fv,Q as K$1,Rn as cm,Rt as Rw,Tn as _C,Ur as sm,V as Hc,Wr as so,Xr as ud,Y as Iy,Yr as uT,_r as kj,_t as Nj,a as A,an as V$3,br as li$1,bt as Og,cr as it$1,di as xj,er as gt$1,et as Kv,f as Bl,fi as xw,fr as jm,g as Cb,gi as yo,gn as Xa,hi as yg,hn as XC,jn as am,jr as oe$1,lt as MC,m as C,mn as Wy,mr as jw,mt as NC,ni as wC,nn as Un$1,nr as he$1,nt as Le$1,or as im,pn as Wu,rr as hm,s as Ag,st as Lw,ti as vs,u as BI,ui as xg,ur as jg,vi as zl,vn as Xi,vr as ku,wn as Zl,yt as Oe$2,z as Gu,zt as S$1}from"./chunk-Dtt4njy-.js";import{n as s,t as r}from"./chunk-DarCEgGK.js";import{m as tt,p as ot$1}from"./chunk-pKAFghPH.js";import{E as we$1,y as he$2}from"./chunk-BREcUntx.js";import{t as D$1}from"./chunk-DojNalD6.js";var fn=(()=>{class n{_renderer;_elementRef;onChange=t=>{};onTouched=()=>{};constructor(t,r){this._renderer=t,this._elementRef=r}setProperty(t,r){this._renderer.setProperty(this._elementRef.nativeElement,t,r)}registerOnTouched(t){this.onTouched=t}registerOnChange(t){this.onChange=t}setDisabledState(t){this.setProperty(`disabled`,t)}static ɵfac=function(r){return new(r||n)(vs(Hc),vs(ao))};static ɵdir=Lw({type:n})}return n})();var lr=(()=>{class n extends fn{static ɵfac=(()=>{let t;return function(i){return(t||(t=mE(n)))(i||n)}})();static ɵdir=Lw({type:n,features:[gg]})}return n})();var Oe$1=new A(``);var ur={provide:Oe$1,useExisting:ni$1(()=>pn),multi:!0};function dr(){let n=h()?h().getUserAgent():``;return/android (\d+)/.test(n.toLowerCase())}var cr=new A(``);var pn=(()=>{class n extends fn{_compositionMode;_composing=!1;constructor(t,r,i){super(t,r),this._compositionMode=i,this._compositionMode??=!dr()}writeValue(t){let r=t??``;this.setProperty(`value`,r)}_handleInput(t){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(t)}_compositionStart(){this._composing=!0}_compositionEnd(t){this._composing=!1,this._compositionMode&&this.onChange(t)}static ɵfac=function(r){return new(r||n)(vs(Hc),vs(ao),vs(cr,8))};static ɵdir=Lw({type:n,selectors:[[`input`,`formControlName`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`formControlName`,``,3,`ngNoCva`,``],[`input`,`formControl`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`formControl`,``,3,`ngNoCva`,``],[`input`,`ngModel`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`ngModel`,``,3,`ngNoCva`,``],[``,`ngDefaultControl`,``]],hostBindings:function(r,i){r&1&&nm(`input`,function(o){return i._handleInput(o.target.value)})(`blur`,function(){return i.onTouched()})(`compositionstart`,function(){return i._compositionStart()})(`compositionend`,function(o){return i._compositionEnd(o.target.value)})},standalone:!1,features:[uT([ur]),gg]})}return n})();function ot(n){return n==null||at$1(n)===0}function at$1(n){return n==null?null:Array.isArray(n)||typeof n==`string`?n.length:n instanceof Set?n.size:null}var Z=new A(``);var lt$1=new A(``);var hr=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;var K=class{static min(e){return fr(e)}static max(e){return pr(e)}static required(e){return gn(e)}static requiredTrue(e){return gr(e)}static email(e){return mr(e)}static minLength(e){return yr(e)}static maxLength(e){return vr(e)}static pattern(e){return Cr(e)}static nullValidator(e){return Ee()}static compose(e){return bn(e)}static composeAsync(e){return Mn(e)}};function fr(n){return e=>{if(e.value==null||n==null)return null;let t=parseFloat(e.value);return!isNaN(t)&&t<n?{min:{min:n,actual:e.value}}:null}}function pr(n){return e=>{if(e.value==null||n==null)return null;let t=parseFloat(e.value);return!isNaN(t)&&t>n?{max:{max:n,actual:e.value}}:null}}function gn(n){return ot(n.value)?{required:!0}:null}function gr(n){return n.value===!0?null:{required:!0}}function mr(n){return ot(n.value)||hr.test(n.value)?null:{email:!0}}function yr(n){return e=>{let t=e.value?.length??at$1(e.value);return t===null||t===0?null:t<n?{minlength:{requiredLength:n,actualLength:t}}:null}}function vr(n){return e=>{let t=e.value?.length??at$1(e.value);return t!==null&&t>n?{maxlength:{requiredLength:n,actualLength:t}}:null}}function Cr(n){if(!n)return Ee;let e,t;return typeof n==`string`?(t=``,n.charAt(0)!==`^`&&(t+=`^`),t+=n,n.charAt(n.length-1)!==`$`&&(t+=`$`),e=new RegExp(t)):(t=n.toString(),e=n),r=>{if(ot(r.value))return null;let i=r.value;return e.test(i)?null:{pattern:{requiredPattern:t,actualValue:i}}}}function Ee(n){return null}function mn(n){return n!=null}function yn(n){return Bl(n)?Le$1(n):n}function vn(n){let e={};return n.forEach(t=>{e=t!=null?r(r({},e),t):e}),Object.keys(e).length===0?null:e}function Cn(n,e){return e.map(t=>t(n))}function _r(n){return!n.validate}function _n(n){return n.map(e=>_r(e)?e:t=>e.validate(t))}function bn(n){if(!n)return null;let e=n.filter(mn);return e.length==0?null:function(t){return vn(Cn(t,e))}}function ut(n){return n!=null?bn(_n(n)):null}function Mn(n){if(!n)return null;let e=n.filter(mn);return e.length==0?null:function(t){let r=Cn(t,e).map(yn);return Oy(r).pipe(Oe$2(vn))}}function dt$1(n){return n!=null?Mn(_n(n)):null}function ln(n,e){return n===null?[e]:Array.isArray(n)?[...n,e]:[n,e]}function Dn(n){return n._rawValidators}function An(n){return n._rawAsyncValidators}function rt$1(n){return n?Array.isArray(n)?n:[n]:[]}function Ve$1(n,e){return Array.isArray(n)?n.includes(e):n===e}function un(n,e){let t=rt$1(e);return rt$1(n).forEach(i=>{Ve$1(t,i)||t.push(i)}),t}function dn(n,e){return rt$1(e).filter(t=>!Ve$1(n,t))}var Ne=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(e){this._rawValidators=e||[],this._composedValidatorFn=ut(this._rawValidators)}_setAsyncValidators(e){this._rawAsyncValidators=e||[],this._composedAsyncValidatorFn=dt$1(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(e){this._onDestroyCallbacks.push(e)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(e=>e()),this._onDestroyCallbacks=[]}reset(e=void 0){this.control?.reset(e)}hasError(e,t){return this.control?this.control.hasError(e,t):!1}getError(e,t){return this.control?this.control.getError(e,t):null}};var z=class extends Ne{name;get formDirective(){return null}get path(){return null}};var oe=`VALID`;var Ae$1=`INVALID`;var q=`PENDING`;var ae=`DISABLED`;var F=class{};var Se=class extends F{value;source;constructor(e,t){super(),this.value=e,this.source=t}};var ue=class extends F{pristine;source;constructor(e,t){super(),this.pristine=e,this.source=t}};var de=class extends F{touched;source;constructor(e,t){super(),this.touched=e,this.source=t}};var W=class extends F{status;source;constructor(e,t){super(),this.status=e,this.source=t}};var Ie$1=class extends F{source;constructor(e){super(),this.source=e}};var Y=class extends F{source;constructor(e){super(),this.source=e}};function En(n){return(Te(n)?n.validators:n)||null}function br(n){return Array.isArray(n)?ut(n):n||null}function Vn(n,e){return(Te(e)?e.asyncValidators:n)||null}function Mr(n){return Array.isArray(n)?dt$1(n):n||null}function Te(n){return n!=null&&!Array.isArray(n)&&typeof n==`object`}function Dr(n,e,t){let r=n.controls;if(!(e?Object.keys(r):r).length)throw new C(1e3,``);if(!Nn(r,t))throw new C(1001,``)}function Ar(n,e,t){n._forEachChild((r,i)=>{if(t[i]===void 0)throw new C(-1002,``)})}var X=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=Ze(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(e,t){this._assignValidators(e),this._assignAsyncValidators(t)}get validator(){return this._composedValidatorFn}set validator(e){this._rawValidators=this._composedValidatorFn=e,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(e){this._rawAsyncValidators=this._composedAsyncValidatorFn=e}get parent(){return this._parent}get status(){return de$1(this.statusReactive)}set status(e){de$1(()=>this.statusReactive.set(e))}_status=gt$1(()=>this.statusReactive());statusReactive=Ze(void 0);get valid(){return this.status===oe}get invalid(){return this.status===Ae$1}get pending(){return this.status===q}get disabled(){return this.status===ae}get enabled(){return this.status!==ae}errors;get pristine(){return de$1(this.pristineReactive)}set pristine(e){de$1(()=>this.pristineReactive.set(e))}_pristine=gt$1(()=>this.pristineReactive());pristineReactive=Ze(!0);get dirty(){return!this.pristine}get touched(){return de$1(this.touchedReactive)}set touched(e){de$1(()=>this.touchedReactive.set(e))}_touched=gt$1(()=>this.touchedReactive());touchedReactive=Ze(!1);get untouched(){return!this.touched}_events=new te$1;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:`change`}setValidators(e){this._assignValidators(e)}setAsyncValidators(e){this._assignAsyncValidators(e)}addValidators(e){this.setValidators(un(e,this._rawValidators))}addAsyncValidators(e){this.setAsyncValidators(un(e,this._rawAsyncValidators))}removeValidators(e){this.setValidators(dn(e,this._rawValidators))}removeAsyncValidators(e){this.setAsyncValidators(dn(e,this._rawAsyncValidators))}hasValidator(e){return Ve$1(this._rawValidators,e)}hasAsyncValidator(e){return Ve$1(this._rawAsyncValidators,e)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(e={}){let t=this.touched===!1;this.touched=!0;let r$1=e.sourceControl??this;e.onlySelf||this._parent?.markAsTouched(s(r({},e),{sourceControl:r$1})),t&&e.emitEvent!==!1&&this._events.next(new de(!0,r$1))}markAllAsDirty(e={}){this.markAsDirty({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:this}),this._forEachChild(t=>t.markAllAsDirty(e))}markAllAsTouched(e={}){this.markAsTouched({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:this}),this._forEachChild(t=>t.markAllAsTouched(e))}markAsUntouched(e={}){let t=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let r=e.sourceControl??this;this._forEachChild(i=>{i.markAsUntouched({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:r})}),e.onlySelf||this._parent?._updateTouched(e,r),t&&e.emitEvent!==!1&&this._events.next(new de(!1,r))}markAsDirty(e={}){let t=this.pristine===!0;this.pristine=!1;let r$2=e.sourceControl??this;e.onlySelf||this._parent?.markAsDirty(s(r({},e),{sourceControl:r$2})),t&&e.emitEvent!==!1&&this._events.next(new ue(!1,r$2))}markAsPristine(e={}){let t=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let r=e.sourceControl??this;this._forEachChild(i=>{i.markAsPristine({onlySelf:!0,emitEvent:e.emitEvent})}),e.onlySelf||this._parent?._updatePristine(e,r),t&&e.emitEvent!==!1&&this._events.next(new ue(!0,r))}markAsPending(e={}){this.status=q;let t=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new W(this.status,t)),this.statusChanges.emit(this.status)),e.onlySelf||this._parent?.markAsPending(s(r({},e),{sourceControl:t}))}disable(e={}){let t=this._parentMarkedDirty(e.onlySelf);this.status=ae,this.errors=null,this._forEachChild(i=>{i.disable(s(r({},e),{onlySelf:!0}))}),this._updateValue();let r$3=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new Se(this.value,r$3)),this._events.next(new W(this.status,r$3)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(s(r({},e),{skipPristineCheck:t}),this),this._onDisabledChange.forEach(i=>i(!0))}enable(e={}){let t=this._parentMarkedDirty(e.onlySelf);this.status=oe,this._forEachChild(r$4=>{r$4.enable(s(r({},e),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:e.emitEvent}),this._updateAncestors(s(r({},e),{skipPristineCheck:t}),this),this._onDisabledChange.forEach(r=>r(!1))}_updateAncestors(e,t){e.onlySelf||(this._parent?.updateValueAndValidity(e),e.skipPristineCheck||this._parent?._updatePristine({},t),this._parent?._updateTouched({},t))}setParent(e){this._parent=e}getRawValue(){return this.value}updateValueAndValidity(e={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let r=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===oe||this.status===q)&&this._runAsyncValidator(r,e.emitEvent)}let t=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new Se(this.value,t)),this._events.next(new W(this.status,t)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),e.onlySelf||this._parent?.updateValueAndValidity(s(r({},e),{sourceControl:t}))}_updateTreeValidity(e={emitEvent:!0}){this._forEachChild(t=>t._updateTreeValidity(e)),this.updateValueAndValidity({onlySelf:!0,emitEvent:e.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?ae:oe}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(e,t){if(this.asyncValidator){this.status=q,this._hasOwnPendingAsyncValidator={emitEvent:t!==!1,shouldHaveEmitted:e!==!1};let r=yn(this.asyncValidator(this));this._asyncValidationSubscription=r.subscribe(i=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(i,{emitEvent:t,shouldHaveEmitted:e})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let e=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,e}return!1}setErrors(e,t={}){this.errors=e,this._updateControlsErrors(t.emitEvent!==!1,this,t.shouldHaveEmitted)}get(e){let t=e;return t==null||(Array.isArray(t)||(t=t.split(`.`)),t.length===0)?null:t.reduce((r,i)=>r&&r._find(i),this)}getError(e,t){let r=t?this.get(t):this;return r?.errors?r.errors[e]:null}hasError(e,t){return!!this.getError(e,t)}get root(){let e=this;for(;e._parent;)e=e._parent;return e}_updateControlsErrors(e,t,r){this.status=this._calculateStatus(),e&&this.statusChanges.emit(this.status),(e||r)&&this._events.next(new W(this.status,t)),this._parent&&this._parent._updateControlsErrors(e,t,r)}_initObservables(){this.valueChanges=new it$1,this.statusChanges=new it$1}_calculateStatus(){return this._allControlsDisabled()?ae:this.errors?Ae$1:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(q)?q:this._anyControlsHaveStatus(Ae$1)?Ae$1:oe}_anyControlsHaveStatus(e){return this._anyControls(t=>t.status===e)}_anyControlsDirty(){return this._anyControls(e=>e.dirty)}_anyControlsTouched(){return this._anyControls(e=>e.touched)}_updatePristine(e,t){let r=!this._anyControlsDirty(),i=this.pristine!==r;this.pristine=r,e.onlySelf||this._parent?._updatePristine(e,t),i&&this._events.next(new ue(this.pristine,t))}_updateTouched(e={},t){this.touched=this._anyControlsTouched(),this._events.next(new de(this.touched,t)),e.onlySelf||this._parent?._updateTouched(e,t)}_onDisabledChange=[];_registerOnCollectionChange(e){this._onCollectionChange=e}_setUpdateStrategy(e){Te(e)&&e.updateOn!=null&&(this._updateOn=e.updateOn)}_parentMarkedDirty(e){return!e&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(e){return null}_assignValidators(e){this._rawValidators=Array.isArray(e)?e.slice():e,this._composedValidatorFn=br(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(e){this._rawAsyncValidators=Array.isArray(e)?e.slice():e,this._composedAsyncValidatorFn=Mr(this._rawAsyncValidators)}_updateHasRequiredValidator(){de$1(()=>this._hasRequired.set(this.hasValidator(K.required)))}};function Nn(n,e){return Object.hasOwn(n,e)}function ct$1(n){return n.tagName===`INPUT`||n.tagName===`SELECT`||n.tagName===`TEXTAREA`}function Sn(n){if(n.tagName!==`INPUT`)return!1;let e=n.type;return e===`number`||e===`range`||e===`date`||e===`month`}function In(n){return n.tagName===`INPUT`||n.tagName===`TEXTAREA`}function he(n,e,t,r){switch(t){case`name`:n.setAttribute(e,t,r);break;case`disabled`:case`readonly`:case`required`:r?n.setAttribute(e,t,``):n.removeAttribute(e,t);break;case`max`:case`min`:case`minLength`:case`maxLength`:r!==void 0?n.setAttribute(e,t,r.toString()):n.removeAttribute(e,t)}}var it=class{kind;context;control;message;constructor({kind:e,context:t,control:r}){this.kind=e,this.context=t,this.control=r}};var Er=(()=>{class n{_validator=Ee;_onChange;_enabled;ngOnChanges(t){if(this.inputName in t){let r=this.normalizeInput(t[this.inputName].currentValue);this._enabled=this.enabled(r),this._validator=this._enabled?this.createValidator(r):Ee,this._onChange?.()}}validate(t){return this._validator(t)}registerOnValidatorChange(t){this._onChange=t}enabled(t){return t!=null}static ɵfac=function(r){return new(r||n)};static ɵdir=Lw({type:n,features:[Kv]})}return n})();var Vr={provide:Z,useExisting:ni$1(()=>wn),multi:!0};var wn=(()=>{class n extends Er{required;inputName=`required`;normalizeInput=kj;createValidator=t=>gn;enabled(t){return t}static ɵfac=(()=>{let t;return function(i){return(t||(t=mE(n)))(i||n)}})();static ɵdir=Lw({type:n,selectors:[[``,`required`,``,`formControlName`,``,3,`type`,`checkbox`],[``,`required`,``,`formControl`,``,3,`type`,`checkbox`],[``,`required`,``,`ngModel`,``,3,`type`,`checkbox`]],hostVars:1,hostBindings:function(r,i){r&2&&xg(`required`,i._enabled?``:null)},inputs:{required:`required`},standalone:!1,features:[uT([Vr]),gg]})}return n})();var ht=new A(``);var Pe$1=new A(``,{factory:()=>ft});var ft=`always`;function Nr(n,e,t=ft){pt(n,e),e.valueAccessor.writeValue(n.value),(n.disabled||t===`always`)&&e.valueAccessor.setDisabledState?.(n.disabled),Ir(n,e),Fr(n,e),wr(n,e),Sr(n,e)}function we(n,e,t=!0){let r=()=>{};e?.valueAccessor?.registerOnChange(r),e?.valueAccessor?.registerOnTouched(r),Re(n,e),n&&(e._invokeOnDestroyCallbacks(),n._registerOnCollectionChange(()=>{}))}function Fe(n,e){n.forEach(t=>{t.registerOnValidatorChange&&t.registerOnValidatorChange(e)})}function Sr(n,e){if(e.valueAccessor.setDisabledState){let t=r=>{e.valueAccessor.setDisabledState(r)};n.registerOnDisabledChange(t),e._registerOnDestroy(()=>{n._unregisterOnDisabledChange(t)})}}function pt(n,e){let t=Dn(n);e.validator!==null?n.setValidators(ln(t,e.validator)):typeof t==`function`&&n.setValidators([t]);let r=An(n);e.asyncValidator!==null?n.setAsyncValidators(ln(r,e.asyncValidator)):typeof r==`function`&&n.setAsyncValidators([r]);let i=()=>n.updateValueAndValidity();Fe(e._rawValidators,i),Fe(e._rawAsyncValidators,i)}function Re(n,e){let t=!1;if(n!==null){if(e.validator!==null){let i=Dn(n);if(Array.isArray(i)&&i.length>0){let s=i.filter(o=>o!==e.validator);s.length!==i.length&&(t=!0,n.setValidators(s))}}if(e.asyncValidator!==null){let i=An(n);if(Array.isArray(i)&&i.length>0){let s=i.filter(o=>o!==e.asyncValidator);s.length!==i.length&&(t=!0,n.setAsyncValidators(s))}}}let r=()=>{};return Fe(e._rawValidators,r),Fe(e._rawAsyncValidators,r),t}function Ir(n,e){e.valueAccessor.registerOnChange(t=>{n._pendingValue=t,n._pendingChange=!0,n._pendingDirty=!0,n.updateOn===`change`&&Fn(n,e)})}function wr(n,e){e.valueAccessor.registerOnTouched(()=>{n._pendingTouched=!0,n.updateOn===`blur`&&n._pendingChange&&Fn(n,e),n.updateOn!==`submit`&&n.markAsTouched()})}function Fn(n,e){n._pendingDirty&&n.markAsDirty(),n.setValue(n._pendingValue,{emitModelToViewChange:!1}),e.viewToModelUpdate(n._pendingValue),n._pendingChange=!1}function Fr(n,e){let t=(r,i)=>{e.valueAccessor.writeValue(r),i&&e.viewToModelUpdate(r)};n.registerOnChange(t),e._registerOnDestroy(()=>{n._unregisterOnChange(t)})}function Rn(n,e){pt(n,e)}function Rr(n,e){return Re(n,e)}function Or(n,e){if(!Object.hasOwn(n,`model`))return!1;let t=n.model;return t.isFirstChange()?!0:!Object.is(e,t.currentValue)}function Tr(n){return Object.getPrototypeOf(n.constructor)===lr}function On(n,e){n._syncPendingControls(),e.forEach(t=>{let r=t.control;r.updateOn===`submit`&&r._pendingChange&&(t.viewToModelUpdate(r._pendingValue),r._pendingChange=!1)})}function gt(n,e){if(!e)return null;let t,r,i;return e.forEach(s=>{s.constructor===pn?t=s:Tr(s)?r=s:i=s}),i||r||t||null}function Pr(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}var kr={provide:ht,useFactory:()=>{let n=T$1(R,{self:!0});return{setParseErrors:e=>{n.setParseErrorSource(e)},set onReset(e){n.onReset=e}}}};var R=class extends Ne{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;userOnReset;resetSubscription;set onReset(e){this.userOnReset=e,this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.control&&(this.resetSubscription=this.control.events.subscribe(t=>{t instanceof Y&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this._selectedValueAccessor??=gt(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;pendingCustomValue=void 0;hasPendingCustomValue=!1;constructor(e,t,r){super(),this.injector=e,this.renderer=t,this.rawValueAccessors=r,this.injector?.get(he$1)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let e=this.control,t=this.injector?.get(Rj);if(!e||!t)return;let r=t.markForCheck.bind(t);if(this.subscription=new K$1,this.subscription.add(()=>this.discardPendingCustomValue(e)),typeof e.registerOnChange==`function`){let i=(s,o)=>{this.discardPendingCustomValue(e),o&&this.viewToModelUpdate(s),r()};e.registerOnChange(i),this.subscription.add(()=>e._unregisterOnChange(i))}this.subscription.add(e.valueChanges.subscribe(r)),this.subscription.add(e.statusChanges.subscribe(r)),this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.userOnReset&&(this.resetSubscription=e.events.subscribe(i=>{i instanceof Y&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription.add(this.resetSubscription)),this.parseErrorsValidator&&e.addValidators(this.parseErrorsValidator)}ngControlCreate(e){!e.nativeElement.hasAttribute?.(`ngNoCva`)&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!e.customControl||(this.isCustomControlBased=!0,e.listenToCustomControlModel(i=>{let s=this.control;s&&(s._pendingValue=i,s._pendingChange=!0,s._pendingDirty=!0,this.pendingCustomValue=i,this.hasPendingCustomValue=!0,s.updateOn===`change`&&this.updateControlFromCustom(s))}),e.listenToCustomControlOutput(`touch`,()=>{let i=this.control;i&&(i._pendingTouched=!0,i.updateOn===`blur`&&i._pendingChange&&this.updateControlFromCustom(i),i.updateOn!==`submit`&&i.markAsTouched())}),this.customControlBindings={},this.isNativeFormElement=ct$1(e.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(i=>i instanceof wn))}updateControlFromCustom(e){let t=e._pendingValue;e._pendingChange=!1,this.clearPendingCustomValue(),this.customControlBindings&&(this.customControlBindings.value=t),e._pendingDirty&&e.markAsDirty(),e.setValue(t,{emitModelToViewChange:!1}),this.viewToModelUpdate(e.value)}discardPendingCustomValue(e){this.hasPendingCustomValue&&(this.customControlBindings&&(this.customControlBindings.value=this.pendingCustomValue),this.clearPendingCustomValue(),e._pendingValue=e.value,e._pendingChange=!1,e._pendingDirty=!1)}clearPendingCustomValue(){this.pendingCustomValue=void 0,this.hasPendingCustomValue=!1}ngControlUpdate(e,t){if(!this.isCustomControlBased)return;let r=this.control,i=this.customControlBindings;if(!r||!i)return;this.hasPendingCustomValue&&!r._pendingChange&&(i.value=this.pendingCustomValue,this.clearPendingCustomValue()),Object.is(i.value,r.value)||(this.discardPendingCustomValue(r),i.value=r.value,e.setCustomControlModelInput(r.value)),this.bindControlProperty(e,i,`touched`,r.touched),this.bindControlProperty(e,i,`dirty`,r.dirty),this.bindControlProperty(e,i,`valid`,r.valid),this.bindControlProperty(e,i,`invalid`,r.invalid),this.bindControlProperty(e,i,`pending`,r.pending),this.bindControlProperty(e,i,`disabled`,r.disabled),this.shouldBindRequired&&this.bindControlProperty(e,i,`required`,this.isRequired);let s=r.errors;if(i.errors!==s){i.errors=s;let o=this._convertErrors(s);e.setInputOnDirectives(`errors`,o)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}get shouldBindRequired(){return!0}bindControlProperty(e,t,r,i){if(t[r]===i)return;t[r]=i;let s=e.setInputOnDirectives(r,i);this.isNativeFormElement&&!s&&(r===`disabled`||r===`required`)&&this.renderer&&he(this.renderer,e.nativeElement,r,i)}_convertErrors(e){if(e===null)return[];let t=this.control;return Object.entries(e).map(([r,i])=>new it({context:i,kind:r,control:t}))}setParseErrorSource(e){if(e===void 0)return;let t=null,r=gt$1(()=>{let i=e();return i.length===0?null:i.reduce((s,o)=>(s[o.kind]=o,s),{})});this.parseErrorsValidator=(()=>t).bind(this),tc(()=>{t=r(),this.control?.updateValueAndValidity({emitEvent:!1})},{injector:this.injector})}removeParseErrorsValidator(e){this.parseErrorsValidator&&(e?.removeValidators(this.parseErrorsValidator),e?.updateValueAndValidity({emitEvent:!1}))}};var st=class{_cd;constructor(e){this._cd=e}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var is=(()=>{class n extends st{constructor(t){super(t)}static ɵfac=function(r){return new(r||n)(vs(R,2))};static ɵdir=Lw({type:n,selectors:[[``,`formControlName`,``],[``,`ngModel`,``],[``,`formControl`,``]],hostVars:14,hostBindings:function(r,i){r&2&&hm(`ng-untouched`,i.isUntouched)(`ng-touched`,i.isTouched)(`ng-pristine`,i.isPristine)(`ng-dirty`,i.isDirty)(`ng-valid`,i.isValid)(`ng-invalid`,i.isInvalid)(`ng-pending`,i.isPending)},standalone:!1,features:[gg]})}return n})();var ce=class extends X{constructor(e,t,r){super(En(t),Vn(r,t)),this.controls=e,this._initObservables(),this._setUpdateStrategy(t),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(e,t){return this._find(e)||(this.controls[e]=t,t.setParent(this),t._registerOnCollectionChange(this._onCollectionChange),t)}addControl(e,t,r={}){this.registerControl(e,t),this.updateValueAndValidity({emitEvent:r.emitEvent}),this._onCollectionChange()}removeControl(e,t={}){let r=this._find(e);r&&r._registerOnCollectionChange(()=>{}),delete this.controls[e],this.updateValueAndValidity({emitEvent:t.emitEvent}),this._onCollectionChange()}setControl(e,t,r={}){let i=this._find(e);i&&i._registerOnCollectionChange(()=>{}),delete this.controls[e],t&&this.registerControl(e,t),this.updateValueAndValidity({emitEvent:r.emitEvent}),this._onCollectionChange()}contains(e){return this._find(e)?.enabled===!0}setValue(e,t={}){de$1(()=>{Ar(this,!0,e),Object.keys(e).forEach(r=>{Dr(this,!0,r),this.controls[r].setValue(e[r],{onlySelf:!0,emitEvent:t.emitEvent})}),this.updateValueAndValidity(t)})}patchValue(e,t={}){e!=null&&(Object.keys(e).forEach(r=>{let i=this._find(r);i&&i.patchValue(e[r],{onlySelf:!0,emitEvent:t.emitEvent})}),this.updateValueAndValidity(t))}reset(e={},t={}){this._forEachChild((r$5,i)=>{r$5.reset(e?e[i]:null,s(r({},t),{onlySelf:!0}))}),this._updatePristine(t,this),this._updateTouched(t,this),this.updateValueAndValidity(t),t?.emitEvent!==!1&&this._events.next(new Y(this))}getRawValue(){return this._reduceChildren({},(e,t,r)=>(e[r]=t.getRawValue(),e))}_syncPendingControls(){let e=this._reduceChildren(!1,(t,r)=>r._syncPendingControls()?!0:t);return e&&this.updateValueAndValidity({onlySelf:!0}),e}_forEachChild(e){Object.keys(this.controls).forEach(t=>{let r=this.controls[t];r&&e(r,t)})}_setUpControls(){this._forEachChild(e=>{e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(e){for(let[t,r]of Object.entries(this.controls))if(this.contains(t)&&e(r))return!0;return!1}_reduceValue(){return this._reduceChildren({},(t,r,i)=>((r.enabled||this.disabled)&&(t[i]=r.value),t))}_reduceChildren(e,t){let r=e;return this._forEachChild((i,s)=>{r=t(r,i,s)}),r}_allControlsDisabled(){for(let e of Object.keys(this.controls))if(this.controls[e].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(e){return Nn(this.controls,e)?this.controls[e]:null}};var xr={provide:z,useExisting:ni$1(()=>jr)};var le=Promise.resolve();var jr=(()=>{class n extends z{callSetDisabledState;get submitted(){return de$1(this.submittedReactive)}_submitted=gt$1(()=>this.submittedReactive());submittedReactive=Ze(!1);_directives=/* @__PURE__ */ new Set;form;ngSubmit=new it$1;options;constructor(t,r,i){super(),this.callSetDisabledState=i,this.form=new ce({},ut(t),dt$1(r))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(t){le.then(()=>{t.control=this._findContainer(t.path).registerControl(t.name,t.control),t._setupWithForm(this.callSetDisabledState),t.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(t)})}getControl(t){return this.form.get(t.path)}removeControl(t){le.then(()=>{this._findContainer(t.path)?.removeControl(t.name),this._directives.delete(t)})}addFormGroup(t){le.then(()=>{let r=this._findContainer(t.path),i=new ce({});Rn(i,t),r.registerControl(t.name,i),i.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(t){le.then(()=>{this._findContainer(t.path)?.removeControl?.(t.name)})}getFormGroup(t){return this.form.get(t.path)}updateModel(t,r){le.then(()=>{this.form.get(t.path).setValue(r)})}setValue(t){this.control.setValue(t)}onSubmit(t){return this.submittedReactive.set(!0),On(this.form,this._directives),this.ngSubmit.emit(t),this.form._events.next(new Ie$1(this.control)),t?.target?.method===`dialog`}onReset(){this.resetForm()}resetForm(t=void 0){this.form.reset(t),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(t){return t.pop(),t.length?this.form.get(t):this.form}static ɵfac=function(r){return new(r||n)(vs(Z,10),vs(lt$1,10),vs(Pe$1,8))};static ɵdir=Lw({type:n,selectors:[[`form`,3,`ngNoForm`,``,3,`formGroup`,``,3,`formArray`,``],[`ng-form`],[``,`ngForm`,``]],hostBindings:function(r,i){r&1&&nm(`submit`,function(o){return i.onSubmit(o)})(`reset`,function(){return i.onReset()})},inputs:{options:[0,`ngFormOptions`,`options`]},outputs:{ngSubmit:`ngSubmit`},exportAs:[`ngForm`],standalone:!1,features:[uT([xr]),gg]})}return n})();function cn(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}function hn(n){return typeof n==`object`&&n!==null&&Object.keys(n).length===2&&`value`in n&&`disabled`in n}var Lr=class extends X{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(e=null,t,r){super(En(t),Vn(r,t)),this._applyFormState(e),this._setUpdateStrategy(t),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),Te(t)&&(t.nonNullable||t.initialValueIsDefault)&&(hn(e)?this.defaultValue=e.value:this.defaultValue=e)}setValue(e,t={}){de$1(()=>{this.value=this._pendingValue=e,this._onChange.length&&t.emitModelToViewChange!==!1&&this._onChange.forEach(r=>r(this.value,t.emitViewToModelChange!==!1)),this.updateValueAndValidity(t)})}patchValue(e,t={}){this.setValue(e,t)}reset(e=this.defaultValue,t={}){this._applyFormState(e),this.markAsPristine(t),this.markAsUntouched(t),this.setValue(this.value,t),t.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,t?.emitEvent!==!1&&this._events.next(new Y(this))}_updateValue(){}_anyControls(e){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(e){this._onChange.push(e)}_unregisterOnChange(e){cn(this._onChange,e)}registerOnDisabledChange(e){this._onDisabledChange.push(e)}_unregisterOnDisabledChange(e){cn(this._onDisabledChange,e)}_forEachChild(e){}_syncPendingControls(){return this.updateOn===`submit`&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(e){hn(e)?(this.value=this._pendingValue=e.value,e.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=e}};var Gr=n=>n instanceof Lr;var Br=(()=>{class n extends z{callSetDisabledState;get submitted(){return de$1(this._submittedReactive)}set submitted(t){this._submittedReactive.set(t)}_submitted=gt$1(()=>this._submittedReactive());_submittedReactive=Ze(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(t,r,i){super(),this.callSetDisabledState=i,this._setValidators(t),this._setAsyncValidators(r)}ngOnChanges(t){this.onChanges(t)}ngOnDestroy(){this.onDestroy()}onChanges(t){if(!this.form)throw new C(1052,!1);Object.hasOwn(t,`form`)&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(Re(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(t){let r=this.form.get(t.path);if(!r)throw new C(-1055,!1);return t._setupWithForm(r,this.callSetDisabledState),r.updateValueAndValidity({emitEvent:!1}),this.directives.push(t),r}getControl(t){return this.form.get(t.path)}removeControl(t){we(t.control||null,t,!1),Pr(this.directives,t)}addFormGroup(t){this._setUpFormContainer(t)}removeFormGroup(t){this._cleanUpFormContainer(t)}getFormGroup(t){return this.form.get(t.path)}getFormArray(t){return this.form.get(t.path)}addFormArray(t){this._setUpFormContainer(t)}removeFormArray(t){this._cleanUpFormContainer(t)}updateModel(t,r){this.form.get(t.path).setValue(r)}onReset(){this.resetForm()}resetForm(t=void 0,r={}){this.form.reset(t,r),this._submittedReactive.set(!1)}onSubmit(t){return this.submitted=!0,On(this.form,this.directives),this.ngSubmit.emit(t),this.form._events.next(new Ie$1(this.control)),t?.target?.method===`dialog`}_updateDomValue(){this.directives.forEach(t=>{let r=t.control,i=this.form.get(t.path);r!==i&&(we(r||null,t),Gr(i)&&t._setupWithForm(i,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(t){let r=this.form.get(t.path);Rn(r,t),r.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(t){let r=this.form?.get(t.path);r&&Rr(r,t)&&r.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){pt(this.form,this),this._oldForm&&Re(this._oldForm,this)}static ɵfac=function(r){return new(r||n)(vs(Z,10),vs(lt$1,10),vs(Pe$1,8))};static ɵdir=Lw({type:n,features:[gg,Kv]})}return n})();var Ur={provide:z,useExisting:ni$1(()=>Hr)};var Hr=(()=>{class n extends Br{form=null;ngSubmit=new it$1;get control(){return this.form}static ɵfac=(()=>{let t;return function(i){return(t||(t=mE(n)))(i||n)}})();static ɵdir=Lw({type:n,selectors:[[``,`formGroup`,``]],hostBindings:function(r,i){r&1&&nm(`submit`,function(o){return i.onSubmit(o)})(`reset`,function(){return i.onReset()})},inputs:{form:[0,`formGroup`,`form`]},outputs:{ngSubmit:`ngSubmit`},exportAs:[`ngForm`],standalone:!1,features:[uT([Ur]),gg]})}return n})();var Tn=new A(``);var $r={provide:R,useExisting:ni$1(()=>qr)};var qr=(()=>{class n extends R{_ngModelWarningConfig;callSetDisabledState;viewModel;form;set isDisabled(t){}model;update=new it$1;static _ngModelWarningSentOnce=!1;_ngModelWarningSent=!1;constructor(t,r,i,s,o,u,d){super(d,u,i),this._ngModelWarningConfig=s,this.callSetDisabledState=o,this._setValidators(t),this._setAsyncValidators(r)}ngOnChanges(t){if(this._isControlChanged(t)){let r=t.form.previousValue;r&&(we(r,this,!1),this.removeParseErrorsValidator(r)),this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,Nr(this.form,this,this.callSetDisabledState)),this.form.updateValueAndValidity({emitEvent:!1})}Or(t,this.viewModel)&&(this.form.setValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.form&&we(this.form,this,!1)}get path(){return[]}get control(){return this.form}viewToModelUpdate(t){this.viewModel=t,this.update.emit(t)}_isControlChanged(t){return Object.hasOwn(t,`form`)}ɵngControlCreate(t){super.ngControlCreate(t)}ɵngControlUpdate(t){super.ngControlUpdate(t,!0)}static ɵfac=function(r){return new(r||n)(vs(Z,10),vs(lt$1,10),vs(Oe$1,10),vs(Tn,8),vs(Pe$1,8),vs(Hc,8),vs(oe$1,8))};static ɵdir=Lw({type:n,selectors:[[``,`formControl`,``]],inputs:{form:[0,`formControl`,`form`],isDisabled:[0,`disabled`,`isDisabled`],model:[0,`ngModel`,`model`]},outputs:{update:`ngModelChange`},exportAs:[`ngForm`],standalone:!1,features:[uT([$r,kr]),gg,Kv,jw(null)]})}return n})();var Wr=(()=>{class n{static ɵfac=function(r){return new(r||n)};static ɵmod=Rw({type:n});static ɵinj=ud({})}return n})();var os=(()=>{class n{static withConfig(t){return{ngModule:n,providers:[{provide:Tn,useValue:t.warnOnNgModelWithFormControl??`always`},{provide:Pe$1,useValue:t.callSetDisabledState??ft}]}}static ɵfac=function(r){return new(r||n)};static ɵmod=Rw({type:n});static ɵinj=ud({imports:[Wr]})}return n})();var Ft=Symbol(`FIELD_TREE`);var mt$1=0;function Kr(){return mt$1}function O(n,e){return(...t)=>{try{return mt$1=e,n(...t)}finally{mt$1=0}}}function zr(n){return!n}function Pn(n){return n}function E(n){return Array.isArray(n)}function xe(n){return(typeof n==`object`||typeof n==`function`)&&n!=null}var T=Symbol();var $e=Symbol();var pe=class{predicates;fns=[];constructor(e){this.predicates=e}push(e){this.fns.push(kn(this.predicates,e))}mergeIn(e){let t=this.predicates?e.fns.map(r=>kn(this.predicates,r)):e.fns;this.fns.push(...t)}hasRules(){return this.fns.length>0}};var je$1=class extends pe{get defaultValue(){return!1}compute(e){return this.fns.some(t=>{let r=t(e);return r&&r!==$e})}};var J=class n extends pe{ignore;static ignoreNull(e){return new n(e,t=>t===null)}constructor(e,t){super(e),this.ignore=t}get defaultValue(){return[]}compute(e){return this.fns.reduce((t,r)=>{let i=r(e);return i===void 0||i===$e?t:E(i)?[...t,...this.ignore?i.filter(s=>!this.ignore(s)):i]:this.ignore&&this.ignore(i)?t:[...t,i]},[])}};var yt=class extends J{constructor(e){super(e,void 0)}};var vt=class extends pe{key;get defaultValue(){return this.key.reducer.getInitial()}constructor(e,t){super(e),this.key=t}compute(e){if(this.fns.length===0)return this.key.reducer.getInitial();let t=this.key.reducer.getInitial();for(let r=0;r<this.fns.length;r++){let i=this.fns[r](e);i!==$e&&(t=this.key.reducer.reduce(t,i))}return t}};function kn(n,e){return n.length===0?e:t=>{for(let r of n){let i=t.stateOf(r.path),s=de$1(i.structure.pathKeys).length-r.depth;for(let o=0;o<s;o++)i=i.structure.parent;if(!r.fn(i.context))return $e}return e(t)}}var ee=class{predicates;hidden;disabledReasons;readonly;syncErrors;syncTreeErrors;asyncErrors;metadata=/* @__PURE__ */ new Map;constructor(e){this.predicates=e,this.hidden=new je$1(e),this.disabledReasons=new yt(e),this.readonly=new je$1(e),this.syncErrors=J.ignoreNull(e),this.syncTreeErrors=J.ignoreNull(e),this.asyncErrors=J.ignoreNull(e)}hasAnyLogic(){return this.hidden.hasRules()||this.disabledReasons.hasRules()||this.readonly.hasRules()||this.syncErrors.hasRules()||this.syncTreeErrors.hasRules()||this.asyncErrors.hasRules()||this.metadata.size>0}hasMetadata(e){return this.metadata.has(e)}hasMetadataKeys(){return this.metadata.size>0}getMetadataKeys(){return this.metadata.keys()}getMetadata(e){return this.metadata.has(e)||this.metadata.set(e,new vt(this.predicates,e)),this.metadata.get(e)}mergeIn(e){this.hidden.mergeIn(e.hidden),this.disabledReasons.mergeIn(e.disabledReasons),this.readonly.mergeIn(e.readonly),this.syncErrors.mergeIn(e.syncErrors),this.syncTreeErrors.mergeIn(e.syncTreeErrors),this.asyncErrors.mergeIn(e.asyncErrors);for(let t of e.getMetadataKeys()){let r=e.metadata.get(t);this.getMetadata(t).mergeIn(r)}}};var Le=class{depth;constructor(e){this.depth=e}build(){return new Ge$1(this,[],0)}};var te=class n extends Le{constructor(e){super(e)}current;all=[];addHiddenRule(e){this.getCurrent().addHiddenRule(e)}addDisabledReasonRule(e){this.getCurrent().addDisabledReasonRule(e)}addReadonlyRule(e){this.getCurrent().addReadonlyRule(e)}addSyncErrorRule(e){this.getCurrent().addSyncErrorRule(e)}addSyncTreeErrorRule(e){this.getCurrent().addSyncTreeErrorRule(e)}addAsyncErrorRule(e){this.getCurrent().addAsyncErrorRule(e)}addMetadataRule(e,t){this.getCurrent().addMetadataRule(e,t)}getChild(e){if(e===T){let t=this.getCurrent().children;t.size>(t.has(T)?1:0)&&(this.current=void 0)}return this.getCurrent().getChild(e)}hasLogic(e){return this===e?!0:this.all.some(({builder:t})=>t.hasLogic(e))}hasRules(){return this.all.length>0}anyChildHasLogic(){return this.all.some(({builder:e})=>e.anyChildHasLogic())}mergeIn(e,t){t?this.all.push({builder:e,predicate:{fn:O(t.fn,this.depth),path:t.path}}):this.all.push({builder:e}),this.current=void 0}getCurrent(){return this.current===void 0&&(this.current=new ge(this.depth),this.all.push({builder:this.current})),this.current}static newRoot(){return new n(0)}};var ge=class extends Le{logic=new ee([]);children=/* @__PURE__ */ new Map;constructor(e){super(e)}addHiddenRule(e){this.logic.hidden.push(O(e,this.depth))}addDisabledReasonRule(e){this.logic.disabledReasons.push(O(e,this.depth))}addReadonlyRule(e){this.logic.readonly.push(O(e,this.depth))}addSyncErrorRule(e){this.logic.syncErrors.push(O(e,this.depth))}addSyncTreeErrorRule(e){this.logic.syncTreeErrors.push(O(e,this.depth))}addAsyncErrorRule(e){this.logic.asyncErrors.push(O(e,this.depth))}addMetadataRule(e,t){this.logic.getMetadata(e).push(O(t,this.depth))}getChild(e){return this.children.has(e)||this.children.set(e,new te(this.depth+1)),this.children.get(e)}hasLogic(e){return this===e}hasRules(){return this.logic.hasAnyLogic()||this.children.size>0}anyChildHasLogic(){for(let e of this.children.values())if(e.hasRules())return!0;return!1}};var Ge$1=class n{builder;predicates;depth;logic;constructor(e,t,r){this.builder=e,this.predicates=t,this.depth=r,this.logic=e?Yr(e,t,r):new ee([])}getChild(e){let t=this.builder?Ln(this.builder,e):[];if(t.length===0)return new n(void 0,[],this.depth+1);if(t.length===1){let{builder:r,predicates:i}=t[0];return new n(r,[...this.predicates,...i.map(s=>_t(s,this.depth))],this.depth+1)}else return new Ct(t.map(({builder:i,predicates:s})=>new n(i,[...this.predicates,...s.map(o=>_t(o,this.depth))],this.depth+1)))}hasLogic(e){return this.builder?this.builder.hasLogic(e):!1}hasRules(){return this.builder?this.builder.hasRules():!1}anyChildHasLogic(){return this.builder?this.builder.anyChildHasLogic():!1}};var Ct=class n{all;logic;constructor(e){this.all=e,this.logic=new ee([]);for(let t of e)this.logic.mergeIn(t.logic)}getChild(e){return new n(this.all.flatMap(t=>t.getChild(e)))}hasLogic(e){return this.all.some(t=>t.hasLogic(e))}hasRules(){return this.all.some(e=>e.hasRules())}anyChildHasLogic(){return this.all.some(e=>e.anyChildHasLogic())}};function Ln(n,e){if(n instanceof te)return n.all.flatMap(({builder:t,predicate:r})=>{let i=Ln(t,e);return r?i.map(({builder:s,predicates:o})=>({builder:s,predicates:[...o,r]})):i});if(n instanceof ge)return[...e!==T&&n.children.has(T)?[{builder:n.getChild(T),predicates:[]}]:[],...n.children.has(e)?[{builder:n.getChild(e),predicates:[]}]:[]];throw new C(1909,!1)}function Yr(n,e,t){let r=new ee(e);if(n instanceof te){let i=n.all.map(({builder:s,predicate:o})=>new Ge$1(s,o?[...e,_t(o,t)]:e,t));for(let s of i)r.mergeIn(s.logic)}else if(n instanceof ge)r.mergeIn(n.logic);else throw new C(1909,!1);return r}function _t(n,e){return s(r({},n),{depth:e})}var Gn=Symbol(`PATH`);var v=class n{keys;parent;keyInParent;root;children=/* @__PURE__ */ new Map;fieldPathProxy=new Proxy(this,Xr);logicBuilder;constructor(e,t,r,i){this.keys=e,this.parent=r,this.keyInParent=i,this.root=t??this,r||(this.logicBuilder=te.newRoot())}get builder(){return this.logicBuilder?this.logicBuilder:this.parent.builder.getChild(this.keyInParent)}getChild(e){return this.children.has(e)||this.children.set(e,new n([...this.keys,e],this.root,this,e)),this.children.get(e)}mergeIn(e,t){let r=e.compile();this.builder.mergeIn(r.builder,t)}static unwrapFieldPath(e){return e[Gn]}static newRoot(){return new n([],void 0,void 0,void 0)}};var Xr={get(n,e){return e===Gn?n:n.getChild(e).fieldPathProxy}};var ke;var fe=/* @__PURE__ */ new Map;var me=class n{schemaFn;constructor(e){this.schemaFn=e}compile(){if(fe.has(this))return fe.get(this);let e=v.newRoot();fe.set(this,e);let t=ke;try{ke=e,this.schemaFn(e.fieldPathProxy)}finally{ke=t}return e}static create(e){return e instanceof n?e:new n(e)}static rootCompile(e){try{return fe.clear(),e===void 0?v.newRoot():e instanceof n?e.compile():new n(e).compile()}finally{fe.clear()}}};function Zr(n){return n instanceof me||typeof n==`function`}function S(n){if(ke!==v.unwrapFieldPath(n).root)throw new C(1908,!1)}function I(n,e,t){return S(n),v.unwrapFieldPath(n).builder.addMetadataRule(e,t),e}var ne={list(){return{reduce:(n,e)=>e===void 0?n:[...n,e],getInitial:()=>[]}},min(){return{reduce:(n,e)=>n===void 0||e===void 0?n??e:e<n?e:n,getInitial:()=>{}}},max(){return{reduce:(n,e)=>n===void 0||e===void 0?n??e:e>n?e:n,getInitial:()=>{}}},or(){return{reduce:(n,e)=>n||e,getInitial:()=>!1}},and(){return{reduce:(n,e)=>n&&e,getInitial:()=>!0}},override:Qr};function Qr(n){return{reduce:(e,t)=>t,getInitial:()=>n?.()}}var Rt=Symbol(`IS_ASYNC_VALIDATION_RESOURCE`);var Be$1=class{reducer;create;brand;[Rt];constructor(e,t){this.reducer=e,this.create=t}};function D(n){return new Be$1(n??ne.override())}function Ot(){return D()}var Tt=D(ne.or());var Bn=Ot();var Un=Ot();var Pt=D(ne.max());var kt=D(ne.min());var xt=D(ne.list());function M(n,e){if(n===e)return!0;if(!n||!e||n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(!Object.is(n[t],e[t]))return!1;return!0}function Jr(n){return n.errors().length>0?`invalid`:n.pending()?`unknown`:`valid`}var bt=class{node;constructor(e){this.node=e}rawSyncTreeErrors=gt$1(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.syncTreeErrors.compute(this.node.context),...this.node.structure.parent?.validationState.rawSyncTreeErrors()??[]],{equal:M});syncErrors=gt$1(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.syncErrors.compute(this.node.context),...this.syncTreeErrors(),...ei(this.node.submitState.submissionErrors())],{equal:M});syncValid=gt$1(()=>this.shouldSkipValidation()?!0:this.node.structure.reduceChildren(this.syncErrors().length===0,(e,t)=>t&&e.validationState.syncValid(),zr));syncTreeErrors=gt$1(()=>this.rawSyncTreeErrors().filter(e=>e.fieldTree===this.node.fieldTree),{equal:M});rawAsyncErrors=gt$1(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.asyncErrors.compute(this.node.context),...this.node.structure.parent?.validationState.rawAsyncErrors()??[]],{equal:M});asyncErrors=gt$1(()=>this.shouldSkipValidation()?[]:this.rawAsyncErrors().filter(e=>e===`pending`||e.fieldTree===this.node.fieldTree),{equal:M});parseErrors=gt$1(()=>this.node.formFieldBindings().flatMap(e=>e.parseErrors()),{equal:M});errors=gt$1(()=>[...this.parseErrors(),...this.syncErrors(),...this.asyncErrors().filter(e=>e!==`pending`)],{equal:M});errorSummary=gt$1(()=>{let e=this.node.structure.reduceChildren(this.errors(),(t,r)=>[...r,...t.errorSummary()]);return de$1(()=>e.sort(ti)),e},{equal:M});pending=gt$1(()=>this.node.structure.reduceChildren(this.asyncErrors().includes(`pending`),(e,t)=>t||e.validationState.pending()));status=gt$1(()=>{if(this.shouldSkipValidation())return`valid`;let e=Jr(this);return this.node.structure.reduceChildren(e,(t,r)=>r===`invalid`||t.validationState.status()===`invalid`?`invalid`:r===`unknown`||t.validationState.status()===`unknown`?`unknown`:`valid`,t=>t===`invalid`)});valid=gt$1(()=>this.status()===`valid`);invalid=gt$1(()=>this.status()===`invalid`);shouldSkipValidation=gt$1(()=>this.node.hidden()||this.node.disabled()||this.node.readonly()||this.node.structure.isOrphaned())};function ei(n){return n===void 0?[]:E(n)?n:[n]}function qe$1(n,e){if(E(n))for(let t of n)t.fieldTree??=e;else n&&(n.fieldTree??=e);return n}function xn(n){return n.formField?n.formField.element:n.fieldTree().formFieldBindings().reduce((e,t)=>!e||!t.element?e??t.element:e.compareDocumentPosition(t.element)&Node.DOCUMENT_POSITION_PRECEDING?t.element:e,void 0)}function ti(n,e){let t=xn(n),r=xn(e);return t===r?0:t===void 0||r===void 0?t===void 0?1:-1:t.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_PRECEDING?1:-1}var Mt=D();var Dt=class{node;cache=/* @__PURE__ */ new WeakMap;constructor(e){this.node=e,this.fieldTreeOf=this.fieldTreeOf.bind(this),this.stateOf=this.stateOf.bind(this)}resolve(e){if(!this.cache.has(e)){let t=gt$1(()=>{let r=v.unwrapFieldPath(e),i=this.node,s=Kr();for(;s>0||!i.structure.logic.hasLogic(r.root.builder);)if(s--,i=i.structure.parent,i===void 0)throw new C(1900,!1);for(let o of r.keys)if(i=i.structure.getChild(o),i===void 0)throw new C(1901,!1);return i.fieldTree});this.cache.set(e,t)}return this.cache.get(e)()}get fieldTree(){return this.node.fieldProxy}get state(){return this.node}get value(){return this.node.structure.value}get key(){return this.node.structure.keyInParent}get pathKeys(){return this.node.structure.pathKeys}index=gt$1(()=>{let e=this.key();if(!E(de$1(this.node.structure.parent.value)))throw new C(1906,!1);return Number(e)});fieldTreeOf(e){return this.resolve(e)}stateOf(e){return this.resolve(e)()}valueOf=e=>{let t=this.resolve(e)().value();if(t instanceof X)throw new C(1907,!1);return t}};var At$1=class{node;metadata=/* @__PURE__ */ new Map;constructor(e){this.node=e}runMetadataCreateLifecycle(){if(!this.node.logicNode.logic.hasMetadataKeys())return;let e=jm();e&&yo(!1);try{de$1(()=>{for(let t of this.node.logicNode.logic.getMetadataKeys())t.create&&li$1(this.node.structure.injector,()=>{let r=this.node.logicNode.logic.getMetadata(t),i=t.create(this.node,gt$1(()=>r.compute(this.node.context)));this.metadata.set(t,i)})})}finally{e&&yo(!0)}}get(e){if(this.has(e)&&!this.metadata.has(e)){if(e.create)throw new C(1912,!1);let t=this.node.logicNode.logic.getMetadata(e);this.metadata.set(e,gt$1(()=>t.compute(this.node.context)))}return this.metadata.get(e)}has(e){return this.node.logicNode.logic.hasMetadata(e)}};var ni={get(n,e,t){if(e===Ft)return!0;let r=n(),i=r.structure.getChild(e);if(i!==void 0)return i.fieldTree;let s=de$1(r.value);if(E(s)){if(e===`length`)return r.value().length;if(e===Symbol.iterator)return()=>(r.value(),Array.prototype[Symbol.iterator].apply(r.fieldTree))}if(xe(s)&&e===Symbol.iterator)return function*(){for(let o in t)yield[o,t[o]]}},getOwnPropertyDescriptor(n,e){let t=de$1(n().value),r=Reflect.getOwnPropertyDescriptor(t,e);return r&&!r.configurable&&(r.configurable=!0),r},ownKeys(n){let e=de$1(n().value);return typeof e==`object`&&e!==null?Reflect.ownKeys(e):[]}};function ri(n,e){let t=gt$1(()=>n()[e()]);return t[V$3]=n[V$3],t.set=r=>{Object.is(de$1(t),r)||n.update(i=>ii(i,r,e()))},t.update=r=>{t.set(r(de$1(t)))},t.asReadonly=()=>t,t}function ii(n,e,t){if(E(n)){let r=[...n];return r[t]=e,r}else return s(r({},n),{[t]:e})}var Q=Symbol(``);var Hn=gt$1(()=>!1);var Ue=class{logic;node;createChildNode;identitySymbol=Symbol();_injector=void 0;_anyChildHasLogic;get injector(){return this._injector??=oe$1.create({providers:[],parent:this.fieldManager.injector}),this._injector}constructor(e,t,r){this.logic=e,this.node=t,this.createChildNode=r}children(){this.ensureChildrenMap();let e=this.childrenMap();return e===void 0?[]:Array.from(e.byPropertyKey.values()).map(t=>de$1(t.reader))}materializedChildren(){let e=this.childrenMap();return e===void 0?[]:Array.from(e.byPropertyKey.values()).map(t=>t.node)}_areChildrenMaterialized(){return de$1(this.childrenMap)!==void 0}ensureChildrenMap(){this._areChildrenMaterialized()||de$1(()=>{this.childrenMap.update(e=>this.computeChildrenMap(this.value(),e,!0))})}getChild(e){this.ensureChildrenMap();let t=e.toString(),r=de$1(this.childrenMap)?.byPropertyKey.get(t)?.reader;return r||(r=this.createReader(t)),r()}reduceChildren(e,t,r){let i=this.childrenMap();if(!i)return e;let s=e;for(let o of i.byPropertyKey.values()){if(r?.(s))break;s=t(de$1(o.reader),s)}return s}destroy(){this._injector?.destroy()}createKeyOrOrphanSignals(e,t,r){if(e===`root`)return{keyInParent:$n,isOrphaned:Hn};let i=this.parent,s=r,o=gt$1(()=>{if(i.structure.isOrphaned())return Q;let f=i.structure.childrenMap();if(!f)return Q;let C=f.byPropertyKey.get(s);if(C&&C.node===this.node)return s;if(t===void 0)return Q;for(let[A,_e]of f.byPropertyKey)if(_e.node===this.node)return s=A;return Q}),u=gt$1(()=>o()===Q);return{keyInParent:gt$1(()=>{let f=o();if(f===Q)throw t===void 0?new C(-1902,!1):new C(1904,!1);return f}),isOrphaned:u}}createChildrenMap(){return tu({source:this.value,computation:(e,t)=>this.computeChildrenMap(e,t?.value,!1)})}computeChildrenMap(e,t,r$6){if(!xe(e)||!r$6&&t===void 0&&!(this._anyChildHasLogic??=this.logic.anyChildHasLogic()))return;t??={byPropertyKey:/* @__PURE__ */ new Map};let i,s=E(e);t!==void 0&&(s?i=oi(t,e,this.identitySymbol):i=ai(t,e));for(let o of Object.keys(e)){let u,d=e[o];if(d===void 0){t.byPropertyKey.has(o)&&(i??=r({},t),i.byPropertyKey.delete(o));continue}s&&xe(d)&&!E(d)&&(u=d[this.identitySymbol]??=Symbol(``));let f;u&&(t.byTrackingKey?.has(u)||(i??=r({},t),i.byTrackingKey??=/* @__PURE__ */ new Map,i.byTrackingKey.set(u,this.createChildNode(o,u,s))),f=(i??t).byTrackingKey.get(u));let C=t.byPropertyKey.get(o);C===void 0?(i??=r({},t),i.byPropertyKey.set(o,{reader:this.createReader(o),node:f??this.createChildNode(o,u,s)})):f&&f!==C.node&&(i??=r({},t),C.node=f)}return i??t}createReader(e){return gt$1(()=>this.childrenMap()?.byPropertyKey.get(e)?.node)}};var Et=class extends Ue{fieldManager;value;get parent(){}get root(){return this.node}get pathKeys(){return si}get keyInParent(){return $n}isOrphaned=Hn;childrenMap;constructor(e,t,r,i,s){super(t,e,s),this.fieldManager=r,this.value=i,this.childrenMap=this.createChildrenMap()}};var Vt=class extends Ue{logic;parent;root;pathKeys;keyInParent;value;childrenMap;isOrphaned;get fieldManager(){return this.root.structure.fieldManager}constructor(e,t,r,i,s,o){super(t,e,o),this.logic=t,this.parent=r,this.root=this.parent.structure.root;let u=this.createKeyOrOrphanSignals(`child`,i,s);this.isOrphaned=u.isOrphaned,this.keyInParent=u.keyInParent,this.pathKeys=gt$1(()=>[...r.structure.pathKeys(),this.keyInParent()]),this.value=ri(this.parent.structure.value,this.keyInParent),this.childrenMap=this.createChildrenMap(),this.fieldManager.structures.add(this)}};var si=gt$1(()=>[]);var $n=gt$1(()=>{throw new C(1905,!1)});function oi(n,e,t){let r$7,i=new Set(n.byPropertyKey.keys()),s=n.byTrackingKey&&new Set(n.byTrackingKey.keys());for(let o=0;o<e.length;o++){let u=e[o];i.delete(o.toString()),s&&xe(u)&&Object.hasOwn(u,t)&&s.delete(u[t])}if(i.size>0){r$7??=r({},n);for(let o of i)r$7.byPropertyKey.delete(o)}if(s&&s.size>0){r$7??=r({},n);for(let o of s)r$7.byTrackingKey.delete(o)}return r$7}function ai(n,e){let t;for(let r$8 of n.byPropertyKey.keys())Object.hasOwn(e,r$8)||(t??=r({},n),t.byPropertyKey.delete(r$8));return t}var Nt=class{node;selfSubmitting=Ze(!1);submissionErrors;constructor(e){this.node=e,this.submissionErrors=tu({source:this.node.structure.value,computation:()=>[]})}submitting=gt$1(()=>this.selfSubmitting()||(this.node.structure.parent?.submitting()??!1))};var ye=class{structure;validationState;metadataState;nodeState;submitState;fieldAdapter;controlValue;_context=void 0;get context(){return this._context??=new Dt(this)}fieldProxy=new Proxy(()=>this,ni);pathNode;constructor(e){this.pathNode=e.pathNode,this.fieldAdapter=e.fieldAdapter,this.structure=this.fieldAdapter.createStructure(this,e),this.validationState=this.fieldAdapter.createValidationState(this,e),this.nodeState=this.fieldAdapter.createNodeState(this,e),this.metadataState=new At$1(this),this.submitState=new Nt(this),this.controlValue=this.controlValueSignal(),this.metadataState.runMetadataCreateLifecycle()}focusBoundControl(e){this.getBindingForFocus()?.focus(e)}getBindingForFocus(){return this.formFieldBindings().filter(t=>t.focus!==void 0).reduce(jn,void 0)||this.structure.children().map(t=>t.getBindingForFocus()).reduce(jn,void 0)}pendingSync=tu({source:()=>this.value(),computation:(e,t)=>{t?.value?.abort()}});get fieldTree(){return this.fieldProxy}get logicNode(){return this.structure.logic}get value(){return this.structure.value}get keyInParent(){return this.structure.keyInParent}get errors(){return this.validationState.errors}get parseErrors(){return this.validationState.parseErrors}get errorSummary(){return this.validationState.errorSummary}get pending(){return this.validationState.pending}get valid(){return this.validationState.valid}get invalid(){return this.validationState.invalid}get dirty(){return this.nodeState.dirty}get touched(){return this.nodeState.touched}get disabled(){return this.nodeState.disabled}get disabledReasons(){return this.nodeState.disabledReasons}get hidden(){return this.nodeState.hidden}get readonly(){return this.nodeState.readonly}get formFieldBindings(){return this.nodeState.formFieldBindings}get submitting(){return this.submitState.submitting}get name(){return this.nodeState.name}get max(){let e=this.metadata(Un)?.();return e?this.metadata(e):void 0}get maxLength(){return this.metadata(kt)}get min(){let e=this.metadata(Bn)?.();return e?this.metadata(e):void 0}get minLength(){return this.metadata(Pt)}get pattern(){return this.metadata(xt)??li}get required(){return this.metadata(Tt)??ui}metadata(e){return this.metadataState.get(e)}getError(e){return this.errors().find(t=>t.kind===e)}hasMetadata(e){return this.metadataState.has(e)}markAsTouched(e){this.structure.isOrphaned()||de$1(()=>{this.markAsTouchedInternal(e),this.flushSync()})}markAsTouchedInternal(e){if(!this.structure.isOrphaned()&&!this.validationState.shouldSkipValidation()&&(this.nodeState.markAsTouched(),!e?.skipDescendants))for(let t of this.structure.children())t.markAsTouchedInternal()}markAsDirty(){this.nodeState.markAsDirty()}markAsPristine(){this.nodeState.markAsPristine()}markAsUntouched(){this.nodeState.markAsUntouched()}reset(e){de$1(()=>this._reset(e))}_reset(e){this.pendingSync()?.abort(),e!==void 0&&this.value.set(e),this.controlValue.rawSet(this.value()),this.nodeState.markAsUntouched(),this.nodeState.markAsPristine();for(let t of this.formFieldBindings())t.reset();for(let t of this.structure.materializedChildren())t._reset()}reloadValidation(){de$1(()=>this._reloadValidation())}_reloadValidation(){let e=this.logicNode.logic.getMetadataKeys();for(let t of e)t[Rt]&&this.metadata(t).reload?.();for(let t of this.structure.children())t._reloadValidation()}controlValueSignal(){let e=tu(this.value);e.rawSet=e.set,e.set=r=>{e.rawSet(r),this.markAsDirty(),this.debounceSync()};let t=e.update;return e.update=r=>{t(r),this.markAsDirty(),this.debounceSync()},e}sync(){this.value.set(this.controlValue())}flushSync(){let e=this.pendingSync();e&&!e.signal.aborted&&(e.abort(),this.sync())}async debounceSync(){let e=de$1(()=>(this.pendingSync()?.abort(),this.nodeState.debouncer()));if(e){let t=new AbortController,r=e(t.signal);if(r&&(this.pendingSync.set(t),await r,t.signal.aborted))return}this.structure.isOrphaned()||this.sync()}static newRoot(e,t,r,i){return i.newRoot(e,t,r,i)}createStructure(e){return e.kind===`root`?new Et(this,e.logic,e.fieldManager,e.value,this.newChild.bind(this)):new Vt(this,e.logic,e.parent,e.identityInParent,e.initialKeyInParent,this.newChild.bind(this))}newChild(e,t,r){let i,s;return r?(i=this.pathNode.getChild(T),s=this.structure.logic.getChild(T)):(i=this.pathNode.getChild(e),s=this.structure.logic.getChild(e)),this.fieldAdapter.newChild({kind:`child`,parent:this,pathNode:i,logic:s,initialKeyInParent:e,identityInParent:t,fieldAdapter:this.fieldAdapter})}};var li=gt$1(()=>[]);var ui=gt$1(()=>!1);function jn(n,e){return n?e&&n.element.compareDocumentPosition(e.element)&Node.DOCUMENT_POSITION_PRECEDING?e:n:e}var St=class{node;selfTouched=Ze(!1);selfDirty=Ze(!1);markAsTouched(){this.selfTouched.set(!0)}markAsDirty(){this.selfDirty.set(!0)}markAsPristine(){this.selfDirty.set(!1)}markAsUntouched(){this.selfTouched.set(!1)}formFieldBindings=Ze([]);constructor(e){this.node=e}dirty=gt$1(()=>{let e=this.selfDirty()&&!this.isNonInteractive();return this.node.structure.reduceChildren(e,(t,r)=>r||t.nodeState.dirty(),Pn)});touched=gt$1(()=>{let e=this.selfTouched()&&!this.isNonInteractive();return this.node.structure.reduceChildren(e,(t,r)=>r||t.nodeState.touched(),Pn)});disabledReasons=gt$1(()=>[...this.node.structure.parent?.nodeState.disabledReasons()??[],...this.node.logicNode.logic.disabledReasons.compute(this.node.context)],{equal:M});disabled=gt$1(()=>!!this.disabledReasons().length);readonly=gt$1(()=>(this.node.structure.parent?.nodeState.readonly()||this.node.logicNode.logic.readonly.compute(this.node.context))??!1);hidden=gt$1(()=>(this.node.structure.parent?.nodeState.hidden()||this.node.logicNode.logic.hidden.compute(this.node.context))??!1);name=gt$1(()=>{let e=this.node.structure.parent;return e?`${e.name()}.${this.node.structure.keyInParent()}`:this.node.structure.fieldManager.rootName});debouncer=gt$1(()=>{if(this.node.logicNode.logic.hasMetadata(Mt)){let t=this.node.logicNode.logic.getMetadata(Mt).compute(this.node.context);if(t)return r=>t(this.node.context,r)}return this.node.structure.parent?.nodeState.debouncer?.()});isNonInteractive=gt$1(()=>this.hidden()||this.disabled()||this.readonly())};var It=class{newRoot(e,t,r,i){return new ye({kind:`root`,fieldManager:e,value:t,pathNode:r,logic:r.builder.build(),fieldAdapter:i})}newChild(e){return new ye(e)}createNodeState(e){return new St(e)}createValidationState(e){return new bt(e)}createStructure(e,t){return e.createStructure(t)}};var wt=class{injector;rootName;submitOptions;constructor(e,t,r){this.injector=e,this.rootName=t??`${this.injector.get(Xa)}.form${di++}`,this.submitOptions=r}structures=/* @__PURE__ */ new Set;createFieldManagementEffect(e){tc(()=>{let t=/* @__PURE__ */ new Set;this.markStructuresLive(e,t);for(let r of this.structures)t.has(r)||(this.structures.delete(r),de$1(()=>r.destroy()))},{injector:this.injector})}markStructuresLive(e,t){t.add(e);for(let r of e.children())this.markStructuresLive(r.structure,t)}};var di=0;var qn=new A(``);function ci(n){let e,t,r;return n.length===3?[e,t,r]=n:n.length===2?Zr(n[1])?[e,t]=n:[e,r]=n:[e]=n,[e,t,r]}function hi(...n){let[e,t,r]=ci(n),i=r?.injector??T$1(oe$1),s=li$1(i,()=>me.rootCompile(t)),o=new wt(i,r?.name,r?.submission),u=r?.adapter??new It,d=ye.newRoot(o,e,s,u);o.createFieldManagementEffect(d.structure);let{experimentalWebMcpTool:f}=r??{};if(f){let C=li$1(i,()=>T$1(qn,{optional:!0}));C&&li$1(i,()=>C(d.fieldTree,{name:f.name,description:f.description,annotations:f.annotations}))}return d.fieldTree}function fi(n,e){S(n);let t=v.unwrapFieldPath(n).getChild(T).fieldPathProxy;Wn(t,e)}function Wn(n,e){S(n),v.unwrapFieldPath(n).mergeIn(me.create(e))}async function pi(n,e){let t=de$1(n);if(de$1(t.submitState.submitting))return!1;let r=e===void 0?t.structure.root.fieldProxy:n,i={root:t.structure.root.fieldProxy,submitted:n};e=typeof e==`function`?{action:e}:e??t.structure.fieldManager.submitOptions;let s=e?.action;if(!s)throw new C(1915,!1);t.markAsTouched();let o=e?.onInvalid,u=gi(t,e?.ignoreValidators);try{if(u){t.submitState.selfSubmitting.set(!0);let d=await de$1(()=>s?.(r,i));return d&&mi(t,d),!d||E(d)&&d.length===0}else de$1(()=>o?.(r,i));return!1}finally{t.submitState.selfSubmitting.set(!1)}}function gi(n,e){switch(e){case`all`:return!0;case`none`:return de$1(n.valid);default:return!de$1(n.invalid)}}function mi(n,e){E(e)||(e=[e]);let t=/* @__PURE__ */ new Map;for(let r of e){let i=qe$1(r,n.fieldTree),s=i.fieldTree(),o=t.get(s);o||(o=[],t.set(s,o)),o.push(i)}for(let[r,i]of t)r.submitState.submissionErrors.set(i)}var He$1=class{kind=`compat`;control;fieldTree;context;message;constructor({context:e,kind:t,control:r}){this.context=e,this.kind=t,this.control=r}};function Kn(n){if(n.length===0)return null;let e={};for(let t of n)e[t.kind]=t instanceof He$1?t.context:t;return e}function zn(n,e){return n===null?[]:Object.entries(n).map(([t,r])=>new He$1({context:r,kind:t,control:e}))}function xs(n){return typeof n==`function`&&n[Ft]===!0}var yi=new A(``);function js(n,e){S(n);let t=v.unwrapFieldPath(n),r;typeof e==`function`||typeof e==`string`?r=e:r=e?.when,t.builder.addDisabledReasonRule(i=>{let s=!0;return typeof r==`string`?s=r:r&&(s=r(i)),typeof s==`string`?{fieldTree:i.fieldTree,message:s}:s?{fieldTree:i.fieldTree}:void 0})}function Ls(n,e){S(n);let t=v.unwrapFieldPath(n),r=typeof e==`function`?e:e?.when??(()=>!0);t.builder.addHiddenRule(r)}function Gs(n,e){S(n);let t=v.unwrapFieldPath(n),r=typeof e==`function`?e:e?.when??(()=>!0);t.builder.addReadonlyRule(r)}function Jn(n){let e=n;return typeof e.length==`number`?e.length:e.size}function V$1(n,e){return n instanceof Function?n(e):n}function ve(n){return typeof n==`number`?isNaN(n):n===``||n===!1||n==null}function Yn(n){return n===void 0?[]:Array.isArray(n)?n:[n]}function Ce(n,e){S(n),v.unwrapFieldPath(n).builder.addSyncErrorRule(r=>qe$1(e(r),r.fieldTree))}function vi(n){return new jt(n)}function Ci(n,e){return new Lt(n,e)}function _i(n,e){return new Gt(n,e)}function bi(n,e){return new Bt$1(n,e)}function Mi(n){return new Ut(n)}var k=class{__brand=void 0;kind=``;fieldTree;message;constructor(e){e&&Object.assign(this,e)}};var jt=class extends k{kind=`required`};var Lt=class extends k{minLength;kind=`minLength`;constructor(e,t){super(t),this.minLength=e}};var Gt=class extends k{maxLength;kind=`maxLength`;constructor(e,t){super(t),this.maxLength=e}};var Bt$1=class extends k{pattern;kind=`pattern`;constructor(e,t){super(t),this.pattern=e}};var Ut=class extends k{kind=`email`};var We$1=class extends k{kind=`parse`};var Di=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;function Bs(n,e){Ce(n,t=>{if(!(e?.when&&!e.when(t))&&!ve(t.value())&&!Di.test(t.value()))return e?.error?V$1(e.error,t):Mi({message:V$1(e?.message,t)})})}function Us(n,e,t){let r=I(n,D(),i=>{if(!(t?.when&&!t.when(i)))return typeof e==`number`?e:e(i)});I(n,kt,({state:i})=>i.metadata(r)()),Ce(n,i=>{if(ve(i.value()))return;let s=i.state.metadata(r)();if(s!==void 0&&Jn(i.value())>s)return t?.error?V$1(t.error,i):_i(s,{message:V$1(t?.message,i)})})}function Hs(n,e,t){let r=I(n,D(),i=>{if(!(t?.when&&!t.when(i)))return typeof e==`number`?e:e(i)});I(n,Pt,({state:i})=>i.metadata(r)()),Ce(n,i=>{if(ve(i.value()))return;let s=i.state.metadata(r)();if(s!==void 0&&Jn(i.value())<s)return t?.error?V$1(t.error,i):Ci(s,{message:V$1(t?.message,i)})})}function $s(n,e,t){let r=I(n,D(),i=>{if(!(t?.when&&!t.when(i)))return e instanceof RegExp?e:e(i)});I(n,xt,({state:i})=>i.metadata(r)()),Ce(n,i=>{if(ve(i.value()))return;let s=i.state.metadata(r)();if(s!==void 0&&!s.test(i.value()))return t?.error?V$1(t.error,i):bi(s,{message:V$1(t?.message,i)})})}function qs(n,e){let t=I(n,D(),r=>e?.when?e.when(r):!0);I(n,Tt,({state:r})=>r.metadata(t)()),Ce(n,r=>{if(r.state.metadata(t)()&&ve(r.value()))return e?.error?V$1(e.error,r):vi({message:V$1(e?.message,r)})})}function Ws(n,e){S(n),v.unwrapFieldPath(n).builder.addSyncTreeErrorRule(r=>qe$1(e(r),r.fieldTree))}function Ai(n,e,t){let r=tu({source:n,computation:()=>[],equal:M}),i=o=>{let u=t(o);r.set(Yn(u.error)),u.value!==void 0&&e(u.value),r.set(Yn(u.error))},s=()=>{r.set([])};return{errors:r.asReadonly(),setRawValue:i,reset:s}}var Ht$1=class{field;constructor(e){this.field=e}control=this;get value(){return this.field().controlValue()}get valid(){return this.field().valid()}get invalid(){return this.field().invalid()}get pending(){return this.field().pending()}get disabled(){return this.field().disabled()}get enabled(){return!this.field().disabled()}get errors(){return Kn(this.field().errors())}get pristine(){return!this.field().dirty()}get dirty(){return this.field().dirty()}get touched(){return this.field().touched()}get untouched(){return!this.field().touched()}get status(){if(this.field().disabled())return`DISABLED`;if(this.field().valid())return`VALID`;if(this.field().invalid())return`INVALID`;if(this.field().pending())return`PENDING`;throw new C(1910,!1)}valueAccessor=null;hasValidator(e){return e===K.required?this.field().required():!1}updateValueAndValidity(){}};var $t={disabled:`disabled`,disabledReasons:`disabledReasons`,dirty:`dirty`,errors:`errors`,hidden:`hidden`,invalid:`invalid`,max:`max`,maxLength:`maxLength`,min:`min`,minLength:`minLength`,name:`name`,pattern:`pattern`,pending:`pending`,readonly:`readonly`,required:`required`,touched:`touched`};var Ei=(()=>{let n={};for(let e of Object.keys($t))n[$t[e]]=e;return n})();function qt$1(n,e){return n[Ei[e]]?.()}var Wt=Object.values($t);function Ke(){return{}}function P(n,e,t){return Object.is(n[e],t)?!1:(n[e]=t,!0)}function Vi(n,e,t){let r;if(er(n)&&t.isBadInput(n))return{error:new We$1};switch(n.type){case`checkbox`:return{value:n.checked};case`number`:case`range`:case`datetime-local`:if(r=de$1(e),typeof r==`number`||r===null)return{value:n.value===``?null:n.valueAsNumber};break;case`date`:case`month`:case`time`:case`week`:if(r=de$1(e),r===null||r instanceof Date)return{value:n.valueAsDate};if(typeof r==`number`)return{value:n.valueAsNumber}}if(n.tagName===`INPUT`&&n.type===`text`&&(r??=de$1(e),typeof r==`number`||r===null)){if(n.value===``)return{value:null};let i=Number(n.value);return Number.isNaN(i)?{error:new We$1}:{value:i}}return{value:n.value}}function Xn(n,e){switch(n.type){case`checkbox`:n.checked=e;return;case`radio`:n.checked=e===n.value;return;case`number`:case`range`:case`datetime-local`:if(typeof e==`number`){Zn(n,e);return}else if(e===null){n.value=``;return}break;case`date`:case`month`:case`time`:case`week`:if(e===null||e instanceof Date){n.valueAsDate=e;return}else if(typeof e==`number`){Zn(n,e);return}}if(n.tagName===`INPUT`&&n.type===`text`){if(typeof e==`number`){n.value=isNaN(e)?``:String(e);return}if(e===null){n.value=``;return}}n.value=e}function Zn(n,e){isNaN(e)?n.value=``:n.valueAsNumber=e}function er(n){return n.tagName===`INPUT`}function Ni(n){return n.type===`date`||n.type===`datetime-local`||n.type===`month`||n.type===`time`||n.type===`week`}function Si(n,e){let t=n.getUTCFullYear(),r=String(n.getUTCMonth()+1).padStart(2,`0`);if(e===`month`)return`${t}-${r}`;return`${t}-${r}-${String(n.getUTCDate()).padStart(2,`0`)}`}function tr(n,e,t){return e instanceof Date&&(n===`min`||n===`max`)&&(t===`date`||t===`month`)?Si(e,t):e}function Ii(n,e){n.listenToCustomControlModel(r=>e.state().controlValue.set(r)),n.listenToCustomControlOutput(`touch`,()=>e.state().markAsTouched()),e.registerAsBinding(n.customControl);let t=Ke();return()=>{let r=e.state(),i=r.controlValue();P(t,`controlValue`,i)&&n.setCustomControlModelInput(i);for(let s of Wt){let o;if(s===`errors`?o=e.errors():o=qt$1(r,s),P(t,s,o)&&(n.setInputOnDirectives(s,o),e.elementAcceptsNativeProperty(s)&&!n.customControlHasInput(s))){let u=tr(s,o,e.nativeFormElement.type);he(e.renderer,e.nativeFormElement,s,u)}}}}function wi(n){return typeof n==`object`&&n!==null}function Fi(n,e){let t=Ke();e.controlValueAccessor.registerOnChange(i=>{t.controlValue=i,e.state().controlValue.set(i)}),e.controlValueAccessor.registerOnTouched(()=>e.state().markAsTouched());let r=e.injector.get(Z,null,{optional:!0,self:!0});if(r){let i;for(let d of r)wi(d)&&d.registerOnValidatorChange&&(i??=Ze(0),d.registerOnValidatorChange(()=>{i.update(f=>f+1)}));let s=r.map(d=>typeof d==`function`?d:d.validate.bind(d)),o=K.compose(s),u=gt$1(()=>{i?.();return zn(o?o(e.interopNgControl.control):null,e.interopNgControl.control)});e.parseErrorsSource.set(u)}return e.registerAsBinding({reset:()=>{let i=e.state().value();t.controlValue=i,de$1(()=>e.controlValueAccessor.writeValue(i))}}),()=>{let i=e.state(),s=i.controlValue();P(t,`controlValue`,s)&&de$1(()=>e.controlValueAccessor.writeValue(s));for(let o of Wt){let u=qt$1(i,o);if(P(t,o,u)){let d=n.setInputOnDirectives(o,u,o===`name`?Ri:void 0);o===`disabled`&&e.controlValueAccessor.setDisabledState?de$1(()=>e.controlValueAccessor.setDisabledState(u)):!d&&e.elementAcceptsNativeProperty(o)&&he(e.renderer,e.nativeFormElement,o,u)}}}}function Ri(n){return n==null}function Oi(n,e,t){if(typeof MutationObserver!=`function`)return;let r=new MutationObserver(i=>{i.some(s=>Ti(s))&&e()});r.observe(n,{attributes:!0,attributeFilter:[`value`],characterData:!0,childList:!0,subtree:!0}),t.onDestroy(()=>r.disconnect())}function Ti(n){if(n.type===`childList`||n.type===`characterData`){if(n.target instanceof Comment)return!1;for(let e of n.addedNodes)if(!(e instanceof Comment))return!0;for(let e of n.removedNodes)if(!(e instanceof Comment))return!0;return!1}return n.type===`attributes`&&n.target instanceof HTMLOptionElement}function Pi(n,e,t,r){let i=!1,s=e.nativeFormElement,o=Ai(()=>e.state().value(),A=>e.state().controlValue.set(A),A=>Vi(s,e.state().value,r));t.set(o.errors),e.onReset=()=>{o.reset();let A=e.state().value();C.controlValue=A,Xn(s,A)};let u=n.nativeElement,d=()=>o.setRawValue(void 0);u.addEventListener(`input`,d);let f=()=>e.state().markAsTouched();u.addEventListener(`blur`,f),e.destroyRef.onDestroy(()=>{u.removeEventListener(`input`,d),u.removeEventListener(`blur`,f)}),er(s)&&Ni(s)&&r.watchValidity(e.destroyRef,s,()=>o.setRawValue(void 0)),e.registerAsBinding(),s.tagName===`SELECT`&&Oi(s,()=>{i&&(s.value=e.state().controlValue())},e.destroyRef);let C=Ke();return()=>{let A=e.state();for(let L of Wt){let ze=qt$1(A,L);if(P(C,L,ze)&&(n.setInputOnDirectives(L,ze),e.elementAcceptsNativeProperty(L))){let sr=tr(L,ze,s.type);he(e.renderer,s,L,sr)}}let _e=A.controlValue(),rr=P(C,`controlValue`,_e),ir=s.type===`radio`&&P(C,`radioValue`,s.value);(rr||ir)&&Xn(s,_e),i=!0}}var nr=(()=>{class n{static ɵfac=function(r){return new(r||n)};static ɵprov=ae$1({token:n,factory:t=>ki.ɵfac(t),providedIn:`root`})}return n})();var ki=(()=>{class n extends nr{document=T$1(Un$1);cspNonce=T$1(Fv,{optional:!0});injectedStyles=/* @__PURE__ */ new WeakMap;watchValidity(t,r,i){let s=r.getRootNode();this.injectedStyles.has(s)||this.injectedStyles.set(s,this.createAnimationStyle(s));let o=u=>{let d=u;(d.animationName===`ng-valid`||d.animationName===`ng-invalid`)&&i()};r.addEventListener(`animationstart`,o),t.onDestroy(()=>{r.removeEventListener(`animationstart`,o)})}isBadInput(t){return t.validity?.badInput??!1}createAnimationStyle(t){let r=this.document.createElement(`style`);return this.cspNonce&&(r.nonce=this.cspNonce),r.textContent=`
      @keyframes ng-valid {}
      @keyframes ng-invalid {}
      input:valid, textarea:valid {
        animation: ng-valid 0.001s;
      }
      input:invalid, textarea:invalid {
        animation: ng-invalid 0.001s;
      }
    `,t.nodeType===9?t.head?.appendChild(r):t.appendChild(r),r}ngOnDestroy(){this.injectedStyles.get(this.document)?.remove()}static ɵfac=(()=>{let t;return function(i){return(t||(t=mE(n)))(i||n)}})();static ɵprov=ae$1({token:n,factory:n.ɵfac})}return n})();var xi=Symbol();var Qn=new A(``);var Ks=(()=>{class n{field=_j.required({alias:`formField`});state=gt$1(()=>this.field()());renderer=T$1(Hc);destroyRef=T$1(he$1);injector=T$1(oe$1);element=T$1(ao).nativeElement;elementIsNativeFormElement=ct$1(this.element);elementAcceptsTextualValues=In(this.element);_elementAcceptsMinMax;nativeFormElement=this.elementIsNativeFormElement?this.element:void 0;focuser=t=>this.element.focus(t);controlValueAccessors=T$1(Oe$1,{optional:!0,self:!0});config=T$1(yi,{optional:!0});validityMonitor=T$1(nr);parseErrorsSource=Ze(void 0);_interopNgControl;get interopNgControl(){return this._interopNgControl??=new Ht$1(this.state)}parseErrors=gt$1(()=>this.parseErrorsSource()?.().map(t=>s(r({},t),{fieldTree:de$1(this.state).fieldTree,formField:this}))??[],{equal:M});errors=gt$1(()=>this.state().errors().filter(t=>!t.formField||t.formField===this),{equal:M});isFieldBinding=!1;resetter=()=>{};parseErrorsResetCallback;setParseErrors(t){this.parseErrorsSource.set(t)}set onReset(t){this.parseErrorsResetCallback=t}get onReset(){return this.parseErrorsResetCallback}get controlValueAccessor(){return!this.controlValueAccessors||this.controlValueAccessors.length===0?this.interopNgControl?.valueAccessor??void 0:gt(this.interopNgControl,this.controlValueAccessors)??void 0}installClassBindingEffect(){let t=Object.entries(this.config?.classes??{}).map(([i,s])=>[i,gt$1(()=>s(this))]);if(t.length===0)return;let r=Ke();Pj({write:()=>{if(!this.state().structure.isOrphaned())for(let[i,s]of t){let o=s();P(r,i,o)&&(o?this.renderer.addClass(this.element,i):this.renderer.removeClass(this.element,i))}}},{injector:this.injector})}focus(t){this.focuser(t)}reset(){this.resetter(),this.parseErrorsResetCallback?.(this.state().value())}registerAsBinding(t){if(this.isFieldBinding)throw new C(1913,!1);this.isFieldBinding=!0,this.installClassBindingEffect(),t?.focus&&(this.focuser=r=>t.focus(r)),t?.reset&&(this.resetter=()=>t.reset()),tc(r=>{let i=this.state();i.nodeState.formFieldBindings.update(s=>[...s,this]),r(()=>{let s=i.nodeState.formFieldBindings().filter(o=>o!==this);i.nodeState.formFieldBindings.set(s),s.length===0&&!i.structure.isOrphaned()&&i.flushSync()})},{injector:this.injector})}[xi];ɵngControlCreate(t){if(!t.hasPassThrough)if(this.controlValueAccessor)this.ɵngControlUpdate=Fi(t,this);else if(t.customControl)this.ɵngControlUpdate=Ii(t,this);else if(this.elementIsNativeFormElement)this.ɵngControlUpdate=Pi(t,this,this.parseErrorsSource,this.validityMonitor);else throw new C(1914,!1)}ɵngControlUpdate;elementAcceptsNativeProperty(t){if(!this.elementIsNativeFormElement)return!1;switch(t){case`min`:case`max`:return this._elementAcceptsMinMax??=Sn(this.element);case`minLength`:case`maxLength`:return this.elementAcceptsTextualValues;case`disabled`:case`required`:case`readonly`:case`name`:return!0;default:return!1}}static ɵfac=function(r){return new(r||n)};static ɵdir=Lw({type:n,selectors:[[``,`formField`,``]],inputs:{field:[1,`formField`,`field`]},exportAs:[`formField`],features:[uT([{provide:Qn,useExisting:n},{provide:R,useFactory:()=>T$1(n).interopNgControl},{provide:ht,useFactory:()=>T$1(Qn,{self:!0})}]),jw(`formField`)]})}return n})();var ie=class{_box;_destroyed=new te$1;_resizeSubject=new te$1;_resizeObserver;_elementObservables=/* @__PURE__ */ new Map;constructor(m){this._box=m,typeof ResizeObserver<`u`&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(m){return this._elementObservables.has(m)||this._elementObservables.set(m,new S$1(e=>{let t=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(m,{box:this._box}),()=>{this._resizeObserver?.unobserve(m),t.unsubscribe(),this._elementObservables.delete(m)}}).pipe(In$1(e=>e.some(t=>t.target===m)),Wu({bufferSize:1,refCount:!0}),Gu(this._destroyed))),this._elementObservables.get(m)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}};var Oe=(()=>{class i{_cleanupErrorListener;_observers=/* @__PURE__ */ new Map;_ngZone=T$1(He$2);constructor(){}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,t){let o=t?.box||`content-box`;return this._observers.has(o)||this._observers.set(o,new ie(o)),this._observers.get(o).observe(e)}static ɵfac=function(t){return new(t||i)};static ɵprov=so({token:i,factory:i.ɵfac})}return i})();var De=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵdir=Lw({type:i,selectors:[[`mat-label`]]})}return i})();var Qe=new A(`MatError`);var At=(()=>{class i{id=T$1(he$2).getId(`mat-mdc-error-`);static ɵfac=function(t){return new(t||i)};static ɵdir=Lw({type:i,selectors:[[`mat-error`],[``,`matError`,``]],hostAttrs:[1,`mat-mdc-form-field-error`,`mat-mdc-form-field-bottom-align`],hostVars:1,hostBindings:function(t,o){t&2&&jg(`id`,o.id)},inputs:{id:`id`},features:[uT([{provide:Qe,useExisting:i}])]})}return i})();var Pe=(()=>{class i{align=`start`;id=T$1(he$2).getId(`mat-mdc-hint-`);static ɵfac=function(t){return new(t||i)};static ɵdir=Lw({type:i,selectors:[[`mat-hint`]],hostAttrs:[1,`mat-mdc-form-field-hint`,`mat-mdc-form-field-bottom-align`],hostVars:4,hostBindings:function(t,o){t&2&&(jg(`id`,o.id),xg(`align`,null),hm(`mat-mdc-form-field-hint-end`,o.align===`end`))},inputs:{align:`align`,id:`id`}})}return i})();var je=new A(`MatPrefix`);var qt=(()=>{class i{set _isTextSelector(e){this._isText=!0}_isText=!1;static ɵfac=function(t){return new(t||i)};static ɵdir=Lw({type:i,selectors:[[``,`matPrefix`,``],[``,`matIconPrefix`,``],[``,`matTextPrefix`,``]],inputs:{_isTextSelector:[0,`matTextPrefix`,`_isTextSelector`]},features:[uT([{provide:je,useExisting:i}])]})}return i})();var We=new A(`MatSuffix`);var Bt=(()=>{class i{set _isTextSelector(e){this._isText=!0}_isText=!1;static ɵfac=function(t){return new(t||i)};static ɵdir=Lw({type:i,selectors:[[``,`matSuffix`,``],[``,`matIconSuffix`,``],[``,`matTextSuffix`,``]],inputs:{_isTextSelector:[0,`matTextSuffix`,`_isTextSelector`]},features:[uT([{provide:We,useExisting:i}])]})}return i})();var Ye=new A(`FloatingLabelParent`);var Ie=(()=>{class i{_elementRef=T$1(ao);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=T$1(Oe);_ngZone=T$1(He$2);_parent=T$1(Ye);_resizeSubscription=new K$1;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return lt(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:`border-box`}).subscribe(()=>this._handleResize())})}static ɵfac=function(t){return new(t||i)};static ɵdir=Lw({type:i,selectors:[[`label`,`matFormFieldFloatingLabel`,``]],hostAttrs:[1,`mdc-floating-label`,`mat-mdc-floating-label`],hostVars:2,hostBindings:function(t,o){t&2&&hm(`mdc-floating-label--float-above`,o.floating)},inputs:{floating:`floating`,monitorResize:`monitorResize`}})}return i})();function lt(i){let m=i;if(m.offsetParent!==null)return m.scrollWidth;let e=m.cloneNode(!0);e.style.setProperty(`position`,`absolute`),e.style.setProperty(`transform`,`translate(-9999px, -9999px)`),document.documentElement.appendChild(e);let t=e.scrollWidth;return e.remove(),t}var Ae=`mdc-line-ripple--active`;var V=`mdc-line-ripple--deactivating`;var qe=(()=>{class i{_elementRef=T$1(ao);_cleanupTransitionEnd;constructor(){let e=T$1(He$2),t=T$1(Hc);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=t.listen(this._elementRef.nativeElement,`transitionend`,this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(V),e.add(Ae)}deactivate(){this._elementRef.nativeElement.classList.add(V)}_handleTransitionEnd=e=>{let t=this._elementRef.nativeElement.classList,o=t.contains(V);e.propertyName===`opacity`&&o&&t.remove(Ae,V)};ngOnDestroy(){this._cleanupTransitionEnd()}static ɵfac=function(t){return new(t||i)};static ɵdir=Lw({type:i,selectors:[[`div`,`matFormFieldLineRipple`,``]],hostAttrs:[1,`mdc-line-ripple`]})}return i})();var Be=(()=>{class i{_elementRef=T$1(ao);_ngZone=T$1(He$2);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,t=e.querySelector(`.mdc-floating-label`);t?(e.classList.add(`mdc-notched-outline--upgraded`),typeof requestAnimationFrame==`function`&&(t.style.transitionDuration=`0s`,this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>t.style.transitionDuration=``)}))):e.classList.add(`mdc-notched-outline--no-label`)}_setNotchWidth(e){let t=this._notch.nativeElement;!this.open||!e?t.style.width=``:t.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty(`--mat-form-field-notch-max-width`,`calc(100% - ${e}px)`)}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`notch`];return xw({type:i,selectors:[[`div`,`matFormFieldNotchedOutline`,``]],viewQuery:function(d,f){if(d&1&&sm(e,5),d&2){let _;TC(_=_C())&&(f._notch=_.first)}},hostAttrs:[1,`mdc-notched-outline`],hostVars:2,hostBindings:function(d,f){d&2&&hm(`mdc-notched-outline--notched`,f.open)},inputs:{open:[0,`matFormFieldNotchedOutlineOpen`,`open`]},ngContentSelectors:[`*`],decls:5,vars:0,consts:[[`notch`,``],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__leading`],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__notch`],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__trailing`]],template:function(d,f){d&1&&(wC(),Og(0,`div`,1),Ql(1,`div`,2,0),bC(3),Zl(),Og(4,`div`,3))},encapsulation:2})})()}return i})();var at=(()=>{class i{id;ngField=null;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;stateChanges=null;value;static ɵfac=function(t){return new(t||i)};static ɵdir=Lw({type:i})}return i})();var rt=new A(`MatFormField`);var dt=new A(`MAT_FORM_FIELD_DEFAULT_OPTIONS`);var He=`fill`;var mt=`auto`;var Ve=`fixed`;var ct=`translateY(-50%)`;var Ht=(()=>{class i{_elementRef=T$1(ao);_changeDetectorRef=T$1(Rj);_platform=T$1(D$1);_idGenerator=T$1(he$2);_ngZone=T$1(He$2);_defaults=T$1(dt,{optional:!0});_currentDirection;_unwrapMaybeSignal(e){return Gn$1(e)?e():e}_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=Nj(`iconPrefixContainer`);_textPrefixContainerSignal=Nj(`textPrefixContainer`);_iconSuffixContainerSignal=Nj(`iconSuffixContainer`);_textSuffixContainerSignal=Nj(`textSuffixContainer`);_prefixSuffixContainers=gt$1(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=xj(De);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=ot$1(e)}_hideRequiredMarker=!1;color=`primary`;get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||mt}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let t=e||this._defaults?.appearance||He;this._appearanceSignal.set(t)}_appearanceSignal=Ze(He);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||Ve}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||Ve}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel=``;_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId(`mat-mdc-form-field-label-`);_hintLabelId=this._idGenerator.getId(`mat-mdc-hint-`);_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new te$1;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=tt();constructor(){let e=this._defaults,t=T$1(we$1);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),tc(()=>this._currentDirection=t.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-form-field-animations-enabled`)},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=xs(this._control.ngField)?null:this._control.ngControl.control.validator),this._previousControl=this._control,this._changeDetectorRef.markForCheck()),this._control.ngControl&&this._control.ngControl.control&&!xs(this._control.ngField)&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=gt$1(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel=`always`)}_initializeControl(e){let t=this._control,o=`mat-mdc-form-field-type-`;e&&this._elementRef.nativeElement.classList.remove(o+e.controlType),t.controlType&&this._elementRef.nativeElement.classList.add(o+t.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=t.stateChanges?.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=t.stateChanges?.pipe(ku([void 0,void 0]),Oe$2(()=>[this._unwrapMaybeSignal(t.errorState),t.userAriaDescribedBy]),Wy(),In$1(([[d,f],[_,M]])=>d!==_||f!==M)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),t.ngControl&&t.ngControl.valueChanges&&!xs(t.ngField)&&(this._valueChanges=t.ngControl.valueChanges.pipe(Gu(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),Iy(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._unwrapMaybeSignal(this._control.focused);e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle(`mat-focused`,e),this._textField?.nativeElement.classList.toggle(`mdc-text-field--focused`,e)}_syncOutlineLabelOffset(){Pj({earlyRead:()=>{if(this._appearanceSignal()!==`outline`)return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:`border-box`})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel===`always`}_hasOutline(){return this.appearance===`outline`}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=gt$1(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._shouldAlwaysFloat()||this._unwrapMaybeSignal(this._control.shouldLabelFloat):!1}_shouldForward(e){let t=this._control?.ngField||this._control?.ngControl;if(!t)return!1;if(xs(t)){let o=t();return e===`valid`?o.valid():e===`dirty`?o.dirty():e===`touched`?o.touched():e===`pending`?o.pending():e===`untouched`?!o.touched():e===`pristine`?!o.dirty():e===`invalid`?!o.valid():!1}else{let o=t;return e===`valid`?o.valid:e===`dirty`?o.dirty:e===`touched`?o.touched:e===`pending`?o.pending:e===`untouched`?o.untouched:e===`pristine`?o.pristine:e===`invalid`?o.invalid:!1}}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._unwrapMaybeSignal(this._control.errorState)?`error`:`hint`}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy==`string`&&e.push(...this._control.userAriaDescribedBy.split(` `)),this._getSubscriptMessageType()===`hint`){let d=this._hintChildren?this._hintChildren.find(_=>_.align===`start`):null,f=this._hintChildren?this._hintChildren.find(_=>_.align===`end`):null;d?e.push(d.id):this._hintLabel&&e.push(this._hintLabelId),f&&e.push(f.id)}else this._errorChildren&&e.push(...this._errorChildren.map(d=>d.id));let t=this._control.describedByIds,o;if(t){let d=this._describedByIds||e;o=e.concat(t.filter(f=>f&&!d.includes(f)))}else o=e;this._control.setDescribedByIds(o),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return[``,null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,t=this._textPrefixContainer?.nativeElement,o=this._iconSuffixContainer?.nativeElement,d=this._textSuffixContainer?.nativeElement,f=e?.getBoundingClientRect().width??0,_=t?.getBoundingClientRect().width??0,M=o?.getBoundingClientRect().width??0,Q=d?.getBoundingClientRect().width??0;return[`var(--mat-mdc-form-field-label-transform, ${ct} translateX(${`calc(${this._currentDirection===`rtl`?`-1`:`1`} * (${`${f+_}px`} + var(--mat-mdc-form-field-label-offset-x, 0px)))`}))`,f+_+M+Q]}_writeOutlinedLabelStyles(e){if(e!==null){let[t,o]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=t),o!==null&&this._notchedOutline?._setMaxWidth(o)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let t=e.getRootNode();return t&&t!==e}return document.documentElement.contains(e)}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`iconPrefixContainer`],t=[`textPrefixContainer`],o=[`iconSuffixContainer`],d=[`textSuffixContainer`],f=[`textField`],_=[`*`,[[`mat-label`]],[[``,`matPrefix`,``],[``,`matIconPrefix`,``]],[[``,`matTextPrefix`,``]],[[``,`matTextSuffix`,``]],[[``,`matSuffix`,``],[``,`matIconSuffix`,``]],[[`mat-error`],[``,`matError`,``]],[[`mat-hint`,3,`align`,`end`]],[[`mat-hint`,`align`,`end`]]],M=[`*`,`mat-label`,`[matPrefix], [matIconPrefix]`,`[matTextPrefix]`,`[matTextSuffix]`,`[matSuffix], [matIconSuffix]`,`mat-error, [matError]`,`mat-hint:not([align='end'])`,`mat-hint[align='end']`];function Q(l,a){l&1&&Rg(0,`span`,21)}function j(l,a){if(l&1&&(Xi(0,`label`,20),bC(1,1),Cb(2,Q,1,0,`span`,21),zl()),l&2){let n=IC(2);Ag(`floating`,n._shouldLabelFloat())(`monitorResize`,n._hasOutline())(`id`,n._labelId),xg(`for`,n._control.disableAutomaticLabeling?null:n._control.id),BI(2),_b(!n.hideRequiredMarker&&n._unwrapMaybeSignal(n._control.required)?2:-1)}}function W(l,a){if(l&1&&Cb(0,j,3,5,`label`,20),l&2){let n=IC();_b(n._hasFloatingLabel()?0:-1)}}function oe(l,a){l&1&&Rg(0,`div`,7)}function Y(l,a){}function G(l,a){if(l&1&&yg(0,Y,0,0,`ng-template`,13),l&2){IC(2);let n=NC(1);Ag(`ngTemplateOutlet`,n)}}function $(l,a){if(l&1&&(Xi(0,`div`,9),Cb(1,G,1,1,null,13),zl()),l&2){let n=IC();Ag(`matFormFieldNotchedOutlineOpen`,n._shouldLabelFloat()),BI(),_b(n._forceDisplayInfixLabel()?-1:1)}}function $e(l,a){l&1&&(Xi(0,`div`,10,2),bC(2,2),zl())}function Ue(l,a){l&1&&(Xi(0,`div`,11,3),bC(2,3),zl())}function Ze(l,a){}function Xe(l,a){if(l&1&&yg(0,Ze,0,0,`ng-template`,13),l&2){IC();let n=NC(1);Ag(`ngTemplateOutlet`,n)}}function Ke(l,a){l&1&&(Xi(0,`div`,14,4),bC(2,4),zl())}function Je(l,a){l&1&&(Xi(0,`div`,15,5),bC(2,5),zl())}function et(l,a){l&1&&Rg(0,`div`,16)}function tt(l,a){l&1&&(Xi(0,`div`,18),bC(1,6),zl())}function nt(l,a){if(l&1&&(Xi(0,`mat-hint`,22),XC(1),zl()),l&2){let n=IC(2);Ag(`id`,n._hintLabelId),BI(),bm(n.hintLabel)}}function it(l,a){if(l&1&&(Xi(0,`div`,19),Cb(1,nt,2,2,`mat-hint`,22),bC(2,7),Rg(3,`div`,23),bC(4,8),zl()),l&2){let n=IC();BI(),_b(n.hintLabel?1:-1)}}return xw({type:i,selectors:[[`mat-form-field`]],contentQueries:function(a,n,r){if(a&1&&(am(r,n._labelChild,De,5),im(r,at,5)(r,je,5)(r,We,5)(r,Qe,5)(r,Pe,5)),a&2){MC();let p;TC(p=_C())&&(n._formFieldControl=p.first),TC(p=_C())&&(n._prefixChildren=p),TC(p=_C())&&(n._suffixChildren=p),TC(p=_C())&&(n._errorChildren=p),TC(p=_C())&&(n._hintChildren=p)}},viewQuery:function(a,n){if(a&1&&(cm(n._iconPrefixContainerSignal,e,5)(n._textPrefixContainerSignal,t,5)(n._iconSuffixContainerSignal,o,5)(n._textSuffixContainerSignal,d,5),sm(f,5)(e,5)(t,5)(o,5)(d,5)(Ie,5)(Be,5)(qe,5)),a&2){MC(4);let r;TC(r=_C())&&(n._textField=r.first),TC(r=_C())&&(n._iconPrefixContainer=r.first),TC(r=_C())&&(n._textPrefixContainer=r.first),TC(r=_C())&&(n._iconSuffixContainer=r.first),TC(r=_C())&&(n._textSuffixContainer=r.first),TC(r=_C())&&(n._floatingLabel=r.first),TC(r=_C())&&(n._notchedOutline=r.first),TC(r=_C())&&(n._lineRipple=r.first)}},hostAttrs:[1,`mat-mdc-form-field`],hostVars:38,hostBindings:function(a,n){a&2&&hm(`mat-mdc-form-field-label-always-float`,n._shouldAlwaysFloat())(`mat-mdc-form-field-has-icon-prefix`,n._hasIconPrefix)(`mat-mdc-form-field-has-icon-suffix`,n._hasIconSuffix)(`mat-form-field-invalid`,n._unwrapMaybeSignal(n._control.errorState))(`mat-form-field-disabled`,n._unwrapMaybeSignal(n._control.disabled))(`mat-form-field-autofilled`,n._unwrapMaybeSignal(n._control.autofilled))(`mat-form-field-appearance-fill`,n.appearance==`fill`)(`mat-form-field-appearance-outline`,n.appearance==`outline`)(`mat-form-field-hide-placeholder`,n._hasFloatingLabel()&&!n._shouldLabelFloat())(`mat-primary`,n.color!==`accent`&&n.color!==`warn`)(`mat-accent`,n.color===`accent`)(`mat-warn`,n.color===`warn`)(`ng-untouched`,n._shouldForward(`untouched`))(`ng-touched`,n._shouldForward(`touched`))(`ng-pristine`,n._shouldForward(`pristine`))(`ng-dirty`,n._shouldForward(`dirty`))(`ng-valid`,n._shouldForward(`valid`))(`ng-invalid`,n._shouldForward(`invalid`))(`ng-pending`,n._shouldForward(`pending`))},inputs:{hideRequiredMarker:`hideRequiredMarker`,color:`color`,floatLabel:`floatLabel`,appearance:`appearance`,subscriptSizing:`subscriptSizing`,hintLabel:`hintLabel`},exportAs:[`matFormField`],features:[uT([{provide:rt,useExisting:i},{provide:Ye,useExisting:i}])],ngContentSelectors:M,decls:18,vars:21,consts:[[`labelTemplate`,``],[`textField`,``],[`iconPrefixContainer`,``],[`textPrefixContainer`,``],[`textSuffixContainer`,``],[`iconSuffixContainer`,``],[1,`mat-mdc-text-field-wrapper`,`mdc-text-field`,3,`click`],[1,`mat-mdc-form-field-focus-overlay`],[1,`mat-mdc-form-field-flex`],[`matFormFieldNotchedOutline`,``,3,`matFormFieldNotchedOutlineOpen`],[1,`mat-mdc-form-field-icon-prefix`],[1,`mat-mdc-form-field-text-prefix`],[1,`mat-mdc-form-field-infix`],[3,`ngTemplateOutlet`],[1,`mat-mdc-form-field-text-suffix`],[1,`mat-mdc-form-field-icon-suffix`],[`matFormFieldLineRipple`,``],[`aria-atomic`,`true`,`aria-live`,`polite`,1,`mat-mdc-form-field-subscript-wrapper`,`mat-mdc-form-field-bottom-align`],[1,`mat-mdc-form-field-error-wrapper`],[1,`mat-mdc-form-field-hint-wrapper`],[`matFormFieldFloatingLabel`,``,3,`floating`,`monitorResize`,`id`],[`aria-hidden`,`true`,1,`mat-mdc-form-field-required-marker`,`mdc-floating-label--required`],[3,`id`],[1,`mat-mdc-form-field-hint-spacer`]],template:function(a,n){if(a&1&&(wC(_),yg(0,W,1,1,`ng-template`,null,0,IT),Xi(2,`div`,6,1),nm(`click`,function(p){return n._control.onContainerClick(p)}),Cb(4,oe,1,0,`div`,7),Xi(5,`div`,8),Cb(6,$,2,2,`div`,9),Cb(7,$e,3,0,`div`,10),Cb(8,Ue,3,0,`div`,11),Xi(9,`div`,12),Cb(10,Xe,1,1,null,13),bC(11),zl(),Cb(12,Ke,3,0,`div`,14),Cb(13,Je,3,0,`div`,15),zl(),Cb(14,et,1,0,`div`,16),zl(),Xi(15,`div`,17),Cb(16,tt,2,0,`div`,18)(17,it,5,1,`div`,19),zl()),a&2){let r,p=n._unwrapMaybeSignal(n._control.disabled);BI(2),hm(`mdc-text-field--filled`,!n._hasOutline())(`mdc-text-field--outlined`,n._hasOutline())(`mdc-text-field--no-label`,!n._hasFloatingLabel())(`mdc-text-field--disabled`,p)(`mdc-text-field--invalid`,n._unwrapMaybeSignal(n._control.errorState)),BI(2),_b(!n._hasOutline()&&!p?4:-1),BI(2),_b(n._hasOutline()?6:-1),BI(),_b(n._hasIconPrefix?7:-1),BI(),_b(n._hasTextPrefix?8:-1),BI(2),_b(!n._hasOutline()||n._forceDisplayInfixLabel()?10:-1),BI(2),_b(n._hasTextSuffix?12:-1),BI(),_b(n._hasIconSuffix?13:-1),BI(),_b(n._hasOutline()?-1:14),BI(),hm(`mat-mdc-form-field-subscript-dynamic-size`,n.subscriptSizing===`dynamic`);let ot=n._getSubscriptMessageType();BI(),_b((r=ot)===`error`?16:r===`hint`?17:-1)}},dependencies:[Ie,Be,V$2,qe,Pe],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-filled-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-outlined-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-filled-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-outlined-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-top-right-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) {
  background-color: var(--%NS%mat-form-field-filled-container-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--%NS%mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-hover-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-filled-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-filled-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-filled-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-filled-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-outlined-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-outlined-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-outlined-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-outlined-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-outline-color, var(--%NS%mat-sys-outline));
  border-width: var(--%NS%mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-hover-outline-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-focus-outline-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-hover-outline-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-focus-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--%NS%mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--%NS%mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--%NS%mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-active-indicator-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-hover-active-indicator-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-active-indicator-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-hover-active-indicator-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--%NS%mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-focus-active-indicator-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-focus-active-indicator-color, var(--%NS%mat-sys-error));
}

.mdc-line-ripple--%NS%active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--%NS%deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--%NS%no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --%NS%mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--%NS%mat-form-field-container-height, 56px);
  padding-top: var(--%NS%mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--%NS%mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--%NS%mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--%NS%mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--%NS%mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--%NS%mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --%NS%mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--%NS%mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--%NS%mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--%NS%mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--%NS%mat-form-field-error-text-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-subscript-text-font, var(--%NS%mat-sys-body-small-font));
  line-height: var(--%NS%mat-form-field-subscript-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  font-size: var(--%NS%mat-form-field-subscript-text-size, var(--%NS%mat-sys-body-small-size));
  letter-spacing: var(--%NS%mat-form-field-subscript-text-tracking, var(--%NS%mat-sys-body-small-tracking));
  font-weight: var(--%NS%mat-form-field-subscript-text-weight, var(--%NS%mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-form-field-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--%NS%mat-form-field-select-option-text-color, var(--%NS%mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--%NS%mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--%NS%mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--%NS%mat-form-field-enabled-select-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-focus-select-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --%NS%mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-container-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-form-field-container-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-form-field-container-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-form-field-container-text-tracking, var(--%NS%mat-sys-body-large-tracking));
  font-weight: var(--%NS%mat-form-field-container-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--%NS%mat-form-field-outlined-label-text-populated-size) * var(--%NS%mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--%NS%mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-trailing-icon-color, var(--%NS%mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-hover-trailing-icon-color, var(--%NS%mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-focus-trailing-icon-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--%NS%filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2})})()}return i})();var Qt=(()=>{class i{isErrorState(e,t){return!!(e&&e.invalid&&(e.touched||t&&t.submitted))}isSignalErrorState(e){if(!e)return!1;let t=e().invalid(),o=e().touched();return t&&o}static ɵfac=function(t){return new(t||i)};static ɵprov=so({token:i,factory:i.ɵfac})}return i})();var Ge=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(m,e,t,o,d){this._defaultMatcher=m,this._parentFormGroup=t,this._parentForm=o,this._stateChanges=d,e?Gn$1(e.field)&&!e.updateValueAndValidity?(this.formField=e,this.ngControl=null):(this.formField=null,this.ngControl=e):this.ngControl=this.formField=null}updateErrorState(){let m=this.errorState,e=this._getCurrentErrorState(this.matcher||this._defaultMatcher);e!==m&&(this.errorState=e,this._stateChanges.next())}_getCurrentErrorState(m){if(this.formField&&m?.isSignalErrorState)return m.isSignalErrorState(this.formField.field())??!1;let e=this._parentFormGroup||this._parentForm,t=this.ngControl?this.ngControl.control:null;return m?.isErrorState(t,e)??!1}};export{Z as A,Ls as C,Tt as D,R as E,js as F,os as I,pi as L,hi as M,is as N,Us as O,jr as P,qr as R,Lr as S,Qn as T,Hr as _,Ht as a,K as b,Qt as c,qt as d,rt as f,Gs as g,Ce as h,Ge as i,fi as j,Ws as k,at as l,Bs as m,Bt as n,Oe as o,$s as p,De as r,Pe as s,At as t,dt as u,Hs as v,Oe$1 as w,Ks as x,I as y,qs as z};