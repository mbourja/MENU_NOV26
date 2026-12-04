(function(){const m=document.createElement("link").relList;if(m&&m.supports&&m.supports("modulepreload"))return;for(const v of document.querySelectorAll('link[rel="modulepreload"]'))c(v);new MutationObserver(v=>{for(const R of v)if(R.type==="childList")for(const E of R.addedNodes)E.tagName==="LINK"&&E.rel==="modulepreload"&&c(E)}).observe(document,{childList:!0,subtree:!0});function s(v){const R={};return v.integrity&&(R.integrity=v.integrity),v.referrerPolicy&&(R.referrerPolicy=v.referrerPolicy),v.crossOrigin==="use-credentials"?R.credentials="include":v.crossOrigin==="anonymous"?R.credentials="omit":R.credentials="same-origin",R}function c(v){if(v.ep)return;v.ep=!0;const R=s(v);fetch(v.href,R)}})();function ld(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}var Fi={exports:{}},jr={},Ii={exports:{}},se={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Au;function id(){if(Au)return se;Au=1;var a=Symbol.for("react.element"),m=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),v=Symbol.for("react.profiler"),R=Symbol.for("react.provider"),E=Symbol.for("react.context"),L=Symbol.for("react.forward_ref"),_=Symbol.for("react.suspense"),N=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),x=Symbol.iterator;function C(f){return f===null||typeof f!="object"?null:(f=x&&f[x]||f["@@iterator"],typeof f=="function"?f:null)}var j={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Y=Object.assign,H={};function V(f,S,D){this.props=f,this.context=S,this.refs=H,this.updater=D||j}V.prototype.isReactComponent={},V.prototype.setState=function(f,S){if(typeof f!="object"&&typeof f!="function"&&f!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,f,S,"setState")},V.prototype.forceUpdate=function(f){this.updater.enqueueForceUpdate(this,f,"forceUpdate")};function Ee(){}Ee.prototype=V.prototype;function ve(f,S,D){this.props=f,this.context=S,this.refs=H,this.updater=D||j}var O=ve.prototype=new Ee;O.constructor=ve,Y(O,V.prototype),O.isPureReactComponent=!0;var te=Array.isArray,xe=Object.prototype.hasOwnProperty,ne={current:null},oe={key:!0,ref:!0,__self:!0,__source:!0};function K(f,S,D){var W,Z={},fe=null,ye=null;if(S!=null)for(W in S.ref!==void 0&&(ye=S.ref),S.key!==void 0&&(fe=""+S.key),S)xe.call(S,W)&&!oe.hasOwnProperty(W)&&(Z[W]=S[W]);var he=arguments.length-2;if(he===1)Z.children=D;else if(1<he){for(var we=Array(he),Ge=0;Ge<he;Ge++)we[Ge]=arguments[Ge+2];Z.children=we}if(f&&f.defaultProps)for(W in he=f.defaultProps,he)Z[W]===void 0&&(Z[W]=he[W]);return{$$typeof:a,type:f,key:fe,ref:ye,props:Z,_owner:ne.current}}function ie(f,S){return{$$typeof:a,type:f.type,key:S,ref:f.ref,props:f.props,_owner:f._owner}}function ge(f){return typeof f=="object"&&f!==null&&f.$$typeof===a}function Ce(f){var S={"=":"=0",":":"=2"};return"$"+f.replace(/[=:]/g,function(D){return S[D]})}var ae=/\/+/g;function re(f,S){return typeof f=="object"&&f!==null&&f.key!=null?Ce(""+f.key):S.toString(36)}function ue(f,S,D,W,Z){var fe=typeof f;(fe==="undefined"||fe==="boolean")&&(f=null);var ye=!1;if(f===null)ye=!0;else switch(fe){case"string":case"number":ye=!0;break;case"object":switch(f.$$typeof){case a:case m:ye=!0}}if(ye)return ye=f,Z=Z(ye),f=W===""?"."+re(ye,0):W,te(Z)?(D="",f!=null&&(D=f.replace(ae,"$&/")+"/"),ue(Z,S,D,"",function(Ge){return Ge})):Z!=null&&(ge(Z)&&(Z=ie(Z,D+(!Z.key||ye&&ye.key===Z.key?"":(""+Z.key).replace(ae,"$&/")+"/")+f)),S.push(Z)),1;if(ye=0,W=W===""?".":W+":",te(f))for(var he=0;he<f.length;he++){fe=f[he];var we=W+re(fe,he);ye+=ue(fe,S,D,we,Z)}else if(we=C(f),typeof we=="function")for(f=we.call(f),he=0;!(fe=f.next()).done;)fe=fe.value,we=W+re(fe,he++),ye+=ue(fe,S,D,we,Z);else if(fe==="object")throw S=String(f),Error("Objects are not valid as a React child (found: "+(S==="[object Object]"?"object with keys {"+Object.keys(f).join(", ")+"}":S)+"). If you meant to render a collection of children, use an array instead.");return ye}function de(f,S,D){if(f==null)return f;var W=[],Z=0;return ue(f,W,"","",function(fe){return S.call(D,fe,Z++)}),W}function ce(f){if(f._status===-1){var S=f._result;S=S(),S.then(function(D){(f._status===0||f._status===-1)&&(f._status=1,f._result=D)},function(D){(f._status===0||f._status===-1)&&(f._status=2,f._result=D)}),f._status===-1&&(f._status=0,f._result=S)}if(f._status===1)return f._result.default;throw f._result}var le={current:null},F={transition:null},U={ReactCurrentDispatcher:le,ReactCurrentBatchConfig:F,ReactCurrentOwner:ne};function M(){throw Error("act(...) is not supported in production builds of React.")}return se.Children={map:de,forEach:function(f,S,D){de(f,function(){S.apply(this,arguments)},D)},count:function(f){var S=0;return de(f,function(){S++}),S},toArray:function(f){return de(f,function(S){return S})||[]},only:function(f){if(!ge(f))throw Error("React.Children.only expected to receive a single React element child.");return f}},se.Component=V,se.Fragment=s,se.Profiler=v,se.PureComponent=ve,se.StrictMode=c,se.Suspense=_,se.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=U,se.act=M,se.cloneElement=function(f,S,D){if(f==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+f+".");var W=Y({},f.props),Z=f.key,fe=f.ref,ye=f._owner;if(S!=null){if(S.ref!==void 0&&(fe=S.ref,ye=ne.current),S.key!==void 0&&(Z=""+S.key),f.type&&f.type.defaultProps)var he=f.type.defaultProps;for(we in S)xe.call(S,we)&&!oe.hasOwnProperty(we)&&(W[we]=S[we]===void 0&&he!==void 0?he[we]:S[we])}var we=arguments.length-2;if(we===1)W.children=D;else if(1<we){he=Array(we);for(var Ge=0;Ge<we;Ge++)he[Ge]=arguments[Ge+2];W.children=he}return{$$typeof:a,type:f.type,key:Z,ref:fe,props:W,_owner:ye}},se.createContext=function(f){return f={$$typeof:E,_currentValue:f,_currentValue2:f,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},f.Provider={$$typeof:R,_context:f},f.Consumer=f},se.createElement=K,se.createFactory=function(f){var S=K.bind(null,f);return S.type=f,S},se.createRef=function(){return{current:null}},se.forwardRef=function(f){return{$$typeof:L,render:f}},se.isValidElement=ge,se.lazy=function(f){return{$$typeof:p,_payload:{_status:-1,_result:f},_init:ce}},se.memo=function(f,S){return{$$typeof:N,type:f,compare:S===void 0?null:S}},se.startTransition=function(f){var S=F.transition;F.transition={};try{f()}finally{F.transition=S}},se.unstable_act=M,se.useCallback=function(f,S){return le.current.useCallback(f,S)},se.useContext=function(f){return le.current.useContext(f)},se.useDebugValue=function(){},se.useDeferredValue=function(f){return le.current.useDeferredValue(f)},se.useEffect=function(f,S){return le.current.useEffect(f,S)},se.useId=function(){return le.current.useId()},se.useImperativeHandle=function(f,S,D){return le.current.useImperativeHandle(f,S,D)},se.useInsertionEffect=function(f,S){return le.current.useInsertionEffect(f,S)},se.useLayoutEffect=function(f,S){return le.current.useLayoutEffect(f,S)},se.useMemo=function(f,S){return le.current.useMemo(f,S)},se.useReducer=function(f,S,D){return le.current.useReducer(f,S,D)},se.useRef=function(f){return le.current.useRef(f)},se.useState=function(f){return le.current.useState(f)},se.useSyncExternalStore=function(f,S,D){return le.current.useSyncExternalStore(f,S,D)},se.useTransition=function(){return le.current.useTransition()},se.version="18.3.1",se}var Tu;function Hi(){return Tu||(Tu=1,Ii.exports=id()),Ii.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pu;function ad(){if(Pu)return jr;Pu=1;var a=Hi(),m=Symbol.for("react.element"),s=Symbol.for("react.fragment"),c=Object.prototype.hasOwnProperty,v=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,R={key:!0,ref:!0,__self:!0,__source:!0};function E(L,_,N){var p,x={},C=null,j=null;N!==void 0&&(C=""+N),_.key!==void 0&&(C=""+_.key),_.ref!==void 0&&(j=_.ref);for(p in _)c.call(_,p)&&!R.hasOwnProperty(p)&&(x[p]=_[p]);if(L&&L.defaultProps)for(p in _=L.defaultProps,_)x[p]===void 0&&(x[p]=_[p]);return{$$typeof:m,type:L,key:C,ref:j,props:x,_owner:v.current}}return jr.Fragment=s,jr.jsx=E,jr.jsxs=E,jr}var Mu;function sd(){return Mu||(Mu=1,Fi.exports=ad()),Fi.exports}var g=sd(),I=Hi();const ud=ld(I);var Go={},Oi={exports:{}},rt={},bi={exports:{}},Di={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ju;function cd(){return ju||(ju=1,(function(a){function m(F,U){var M=F.length;F.push(U);e:for(;0<M;){var f=M-1>>>1,S=F[f];if(0<v(S,U))F[f]=U,F[M]=S,M=f;else break e}}function s(F){return F.length===0?null:F[0]}function c(F){if(F.length===0)return null;var U=F[0],M=F.pop();if(M!==U){F[0]=M;e:for(var f=0,S=F.length,D=S>>>1;f<D;){var W=2*(f+1)-1,Z=F[W],fe=W+1,ye=F[fe];if(0>v(Z,M))fe<S&&0>v(ye,Z)?(F[f]=ye,F[fe]=M,f=fe):(F[f]=Z,F[W]=M,f=W);else if(fe<S&&0>v(ye,M))F[f]=ye,F[fe]=M,f=fe;else break e}}return U}function v(F,U){var M=F.sortIndex-U.sortIndex;return M!==0?M:F.id-U.id}if(typeof performance=="object"&&typeof performance.now=="function"){var R=performance;a.unstable_now=function(){return R.now()}}else{var E=Date,L=E.now();a.unstable_now=function(){return E.now()-L}}var _=[],N=[],p=1,x=null,C=3,j=!1,Y=!1,H=!1,V=typeof setTimeout=="function"?setTimeout:null,Ee=typeof clearTimeout=="function"?clearTimeout:null,ve=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function O(F){for(var U=s(N);U!==null;){if(U.callback===null)c(N);else if(U.startTime<=F)c(N),U.sortIndex=U.expirationTime,m(_,U);else break;U=s(N)}}function te(F){if(H=!1,O(F),!Y)if(s(_)!==null)Y=!0,ce(xe);else{var U=s(N);U!==null&&le(te,U.startTime-F)}}function xe(F,U){Y=!1,H&&(H=!1,Ee(K),K=-1),j=!0;var M=C;try{for(O(U),x=s(_);x!==null&&(!(x.expirationTime>U)||F&&!Ce());){var f=x.callback;if(typeof f=="function"){x.callback=null,C=x.priorityLevel;var S=f(x.expirationTime<=U);U=a.unstable_now(),typeof S=="function"?x.callback=S:x===s(_)&&c(_),O(U)}else c(_);x=s(_)}if(x!==null)var D=!0;else{var W=s(N);W!==null&&le(te,W.startTime-U),D=!1}return D}finally{x=null,C=M,j=!1}}var ne=!1,oe=null,K=-1,ie=5,ge=-1;function Ce(){return!(a.unstable_now()-ge<ie)}function ae(){if(oe!==null){var F=a.unstable_now();ge=F;var U=!0;try{U=oe(!0,F)}finally{U?re():(ne=!1,oe=null)}}else ne=!1}var re;if(typeof ve=="function")re=function(){ve(ae)};else if(typeof MessageChannel<"u"){var ue=new MessageChannel,de=ue.port2;ue.port1.onmessage=ae,re=function(){de.postMessage(null)}}else re=function(){V(ae,0)};function ce(F){oe=F,ne||(ne=!0,re())}function le(F,U){K=V(function(){F(a.unstable_now())},U)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(F){F.callback=null},a.unstable_continueExecution=function(){Y||j||(Y=!0,ce(xe))},a.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ie=0<F?Math.floor(1e3/F):5},a.unstable_getCurrentPriorityLevel=function(){return C},a.unstable_getFirstCallbackNode=function(){return s(_)},a.unstable_next=function(F){switch(C){case 1:case 2:case 3:var U=3;break;default:U=C}var M=C;C=U;try{return F()}finally{C=M}},a.unstable_pauseExecution=function(){},a.unstable_requestPaint=function(){},a.unstable_runWithPriority=function(F,U){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var M=C;C=F;try{return U()}finally{C=M}},a.unstable_scheduleCallback=function(F,U,M){var f=a.unstable_now();switch(typeof M=="object"&&M!==null?(M=M.delay,M=typeof M=="number"&&0<M?f+M:f):M=f,F){case 1:var S=-1;break;case 2:S=250;break;case 5:S=1073741823;break;case 4:S=1e4;break;default:S=5e3}return S=M+S,F={id:p++,callback:U,priorityLevel:F,startTime:M,expirationTime:S,sortIndex:-1},M>f?(F.sortIndex=M,m(N,F),s(_)===null&&F===s(N)&&(H?(Ee(K),K=-1):H=!0,le(te,M-f))):(F.sortIndex=S,m(_,F),Y||j||(Y=!0,ce(xe))),F},a.unstable_shouldYield=Ce,a.unstable_wrapCallback=function(F){var U=C;return function(){var M=C;C=U;try{return F.apply(this,arguments)}finally{C=M}}}})(Di)),Di}var zu;function fd(){return zu||(zu=1,bi.exports=cd()),bi.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fu;function dd(){if(Fu)return rt;Fu=1;var a=Hi(),m=fd();function s(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var c=new Set,v={};function R(e,t){E(e,t),E(e+"Capture",t)}function E(e,t){for(v[e]=t,e=0;e<t.length;e++)c.add(t[e])}var L=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),_=Object.prototype.hasOwnProperty,N=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},x={};function C(e){return _.call(x,e)?!0:_.call(p,e)?!1:N.test(e)?x[e]=!0:(p[e]=!0,!1)}function j(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Y(e,t,n,r){if(t===null||typeof t>"u"||j(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function H(e,t,n,r,o,l,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=i}var V={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){V[e]=new H(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];V[t]=new H(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){V[e]=new H(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){V[e]=new H(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){V[e]=new H(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){V[e]=new H(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){V[e]=new H(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){V[e]=new H(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){V[e]=new H(e,5,!1,e.toLowerCase(),null,!1,!1)});var Ee=/[\-:]([a-z])/g;function ve(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Ee,ve);V[t]=new H(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Ee,ve);V[t]=new H(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Ee,ve);V[t]=new H(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){V[e]=new H(e,1,!1,e.toLowerCase(),null,!1,!1)}),V.xlinkHref=new H("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){V[e]=new H(e,1,!1,e.toLowerCase(),null,!0,!0)});function O(e,t,n,r){var o=V.hasOwnProperty(t)?V[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Y(t,n,o,r)&&(n=null),r||o===null?C(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var te=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,xe=Symbol.for("react.element"),ne=Symbol.for("react.portal"),oe=Symbol.for("react.fragment"),K=Symbol.for("react.strict_mode"),ie=Symbol.for("react.profiler"),ge=Symbol.for("react.provider"),Ce=Symbol.for("react.context"),ae=Symbol.for("react.forward_ref"),re=Symbol.for("react.suspense"),ue=Symbol.for("react.suspense_list"),de=Symbol.for("react.memo"),ce=Symbol.for("react.lazy"),le=Symbol.for("react.offscreen"),F=Symbol.iterator;function U(e){return e===null||typeof e!="object"?null:(e=F&&e[F]||e["@@iterator"],typeof e=="function"?e:null)}var M=Object.assign,f;function S(e){if(f===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);f=t&&t[1]||""}return`
`+f+e}var D=!1;function W(e,t){if(!e||D)return"";D=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(k){var r=k}Reflect.construct(e,[],t)}else{try{t.call()}catch(k){r=k}e.call(t.prototype)}else{try{throw Error()}catch(k){r=k}e()}}catch(k){if(k&&r&&typeof k.stack=="string"){for(var o=k.stack.split(`
`),l=r.stack.split(`
`),i=o.length-1,u=l.length-1;1<=i&&0<=u&&o[i]!==l[u];)u--;for(;1<=i&&0<=u;i--,u--)if(o[i]!==l[u]){if(i!==1||u!==1)do if(i--,u--,0>u||o[i]!==l[u]){var d=`
`+o[i].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=i&&0<=u);break}}}finally{D=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?S(e):""}function Z(e){switch(e.tag){case 5:return S(e.type);case 16:return S("Lazy");case 13:return S("Suspense");case 19:return S("SuspenseList");case 0:case 2:case 15:return e=W(e.type,!1),e;case 11:return e=W(e.type.render,!1),e;case 1:return e=W(e.type,!0),e;default:return""}}function fe(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case oe:return"Fragment";case ne:return"Portal";case ie:return"Profiler";case K:return"StrictMode";case re:return"Suspense";case ue:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Ce:return(e.displayName||"Context")+".Consumer";case ge:return(e._context.displayName||"Context")+".Provider";case ae:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case de:return t=e.displayName||null,t!==null?t:fe(e.type)||"Memo";case ce:t=e._payload,e=e._init;try{return fe(e(t))}catch{}}return null}function ye(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return fe(t);case 8:return t===K?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function he(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function we(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ge(e){var t=we(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(i){r=""+i,l.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function mt(e){e._valueTracker||(e._valueTracker=Ge(e))}function Q(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=we(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function ke(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function $e(e,t){var n=t.checked;return M({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function ot(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=he(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function kn(e,t){t=t.checked,t!=null&&O(e,"checked",t,!1)}function Rt(e,t){kn(e,t);var n=he(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?an(e,t.type,n):t.hasOwnProperty("defaultValue")&&an(e,t.type,he(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Dt(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function an(e,t,n){(t!=="number"||ke(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var gt=Array.isArray;function Ct(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+he(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function Oe(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(s(91));return M({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ut(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(s(92));if(gt(n)){if(1<n.length)throw Error(s(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:he(n)}}function Kn(e,t){var n=he(t.value),r=he(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function En(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function sn(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Vo(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?sn(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Fr,Wi=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Fr=Fr||document.createElement("div"),Fr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Fr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Qn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Yn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},sc=["Webkit","ms","Moz","O"];Object.keys(Yn).forEach(function(e){sc.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Yn[t]=Yn[e]})});function Gi(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Yn.hasOwnProperty(e)&&Yn[e]?(""+t).trim():t+"px"}function $i(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=Gi(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var uc=M({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function qo(e,t){if(t){if(uc[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(s(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(s(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(s(61))}if(t.style!=null&&typeof t.style!="object")throw Error(s(62))}}function Ko(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Qo=null;function Yo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Xo=null,Rn=null,Cn=null;function Vi(e){if(e=yr(e)){if(typeof Xo!="function")throw Error(s(280));var t=e.stateNode;t&&(t=oo(t),Xo(e.stateNode,e.type,t))}}function qi(e){Rn?Cn?Cn.push(e):Cn=[e]:Rn=e}function Ki(){if(Rn){var e=Rn,t=Cn;if(Cn=Rn=null,Vi(e),t)for(e=0;e<t.length;e++)Vi(t[e])}}function Qi(e,t){return e(t)}function Yi(){}var Jo=!1;function Xi(e,t,n){if(Jo)return e(t,n);Jo=!0;try{return Qi(e,t,n)}finally{Jo=!1,(Rn!==null||Cn!==null)&&(Yi(),Ki())}}function Xn(e,t){var n=e.stateNode;if(n===null)return null;var r=oo(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(s(231,t,typeof n));return n}var Zo=!1;if(L)try{var Jn={};Object.defineProperty(Jn,"passive",{get:function(){Zo=!0}}),window.addEventListener("test",Jn,Jn),window.removeEventListener("test",Jn,Jn)}catch{Zo=!1}function cc(e,t,n,r,o,l,i,u,d){var k=Array.prototype.slice.call(arguments,3);try{t.apply(n,k)}catch(T){this.onError(T)}}var Zn=!1,Ir=null,Or=!1,el=null,fc={onError:function(e){Zn=!0,Ir=e}};function dc(e,t,n,r,o,l,i,u,d){Zn=!1,Ir=null,cc.apply(fc,arguments)}function pc(e,t,n,r,o,l,i,u,d){if(dc.apply(this,arguments),Zn){if(Zn){var k=Ir;Zn=!1,Ir=null}else throw Error(s(198));Or||(Or=!0,el=k)}}function un(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Ji(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Zi(e){if(un(e)!==e)throw Error(s(188))}function hc(e){var t=e.alternate;if(!t){if(t=un(e),t===null)throw Error(s(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var l=o.alternate;if(l===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===l.child){for(l=o.child;l;){if(l===n)return Zi(o),e;if(l===r)return Zi(o),t;l=l.sibling}throw Error(s(188))}if(n.return!==r.return)n=o,r=l;else{for(var i=!1,u=o.child;u;){if(u===n){i=!0,n=o,r=l;break}if(u===r){i=!0,r=o,n=l;break}u=u.sibling}if(!i){for(u=l.child;u;){if(u===n){i=!0,n=l,r=o;break}if(u===r){i=!0,r=l,n=o;break}u=u.sibling}if(!i)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function ea(e){return e=hc(e),e!==null?ta(e):null}function ta(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=ta(e);if(t!==null)return t;e=e.sibling}return null}var na=m.unstable_scheduleCallback,ra=m.unstable_cancelCallback,mc=m.unstable_shouldYield,gc=m.unstable_requestPaint,Me=m.unstable_now,vc=m.unstable_getCurrentPriorityLevel,tl=m.unstable_ImmediatePriority,oa=m.unstable_UserBlockingPriority,br=m.unstable_NormalPriority,yc=m.unstable_LowPriority,la=m.unstable_IdlePriority,Dr=null,Lt=null;function wc(e){if(Lt&&typeof Lt.onCommitFiberRoot=="function")try{Lt.onCommitFiberRoot(Dr,e,void 0,(e.current.flags&128)===128)}catch{}}var vt=Math.clz32?Math.clz32:kc,Sc=Math.log,xc=Math.LN2;function kc(e){return e>>>=0,e===0?32:31-(Sc(e)/xc|0)|0}var Ur=64,Br=4194304;function er(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Hr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,l=e.pingedLanes,i=n&268435455;if(i!==0){var u=i&~o;u!==0?r=er(u):(l&=i,l!==0&&(r=er(l)))}else i=n&~o,i!==0?r=er(i):l!==0&&(r=er(l));if(r===0)return 0;if(t!==0&&t!==r&&(t&o)===0&&(o=r&-r,l=t&-t,o>=l||o===16&&(l&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-vt(t),o=1<<n,r|=e[n],t&=~o;return r}function Ec(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Rc(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,l=e.pendingLanes;0<l;){var i=31-vt(l),u=1<<i,d=o[i];d===-1?((u&n)===0||(u&r)!==0)&&(o[i]=Ec(u,t)):d<=t&&(e.expiredLanes|=u),l&=~u}}function nl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function ia(){var e=Ur;return Ur<<=1,(Ur&4194240)===0&&(Ur=64),e}function rl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function tr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-vt(t),e[t]=n}function Cc(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-vt(n),l=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~l}}function ol(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-vt(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var Se=0;function aa(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var sa,ll,ua,ca,fa,il=!1,Wr=[],Bt=null,Ht=null,Wt=null,nr=new Map,rr=new Map,Gt=[],Lc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function da(e,t){switch(e){case"focusin":case"focusout":Bt=null;break;case"dragenter":case"dragleave":Ht=null;break;case"mouseover":case"mouseout":Wt=null;break;case"pointerover":case"pointerout":nr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":rr.delete(t.pointerId)}}function or(e,t,n,r,o,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:l,targetContainers:[o]},t!==null&&(t=yr(t),t!==null&&ll(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function Nc(e,t,n,r,o){switch(t){case"focusin":return Bt=or(Bt,e,t,n,r,o),!0;case"dragenter":return Ht=or(Ht,e,t,n,r,o),!0;case"mouseover":return Wt=or(Wt,e,t,n,r,o),!0;case"pointerover":var l=o.pointerId;return nr.set(l,or(nr.get(l)||null,e,t,n,r,o)),!0;case"gotpointercapture":return l=o.pointerId,rr.set(l,or(rr.get(l)||null,e,t,n,r,o)),!0}return!1}function pa(e){var t=cn(e.target);if(t!==null){var n=un(t);if(n!==null){if(t=n.tag,t===13){if(t=Ji(n),t!==null){e.blockedOn=t,fa(e.priority,function(){ua(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Gr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=sl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Qo=r,n.target.dispatchEvent(r),Qo=null}else return t=yr(n),t!==null&&ll(t),e.blockedOn=n,!1;t.shift()}return!0}function ha(e,t,n){Gr(e)&&n.delete(t)}function _c(){il=!1,Bt!==null&&Gr(Bt)&&(Bt=null),Ht!==null&&Gr(Ht)&&(Ht=null),Wt!==null&&Gr(Wt)&&(Wt=null),nr.forEach(ha),rr.forEach(ha)}function lr(e,t){e.blockedOn===t&&(e.blockedOn=null,il||(il=!0,m.unstable_scheduleCallback(m.unstable_NormalPriority,_c)))}function ir(e){function t(o){return lr(o,e)}if(0<Wr.length){lr(Wr[0],e);for(var n=1;n<Wr.length;n++){var r=Wr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Bt!==null&&lr(Bt,e),Ht!==null&&lr(Ht,e),Wt!==null&&lr(Wt,e),nr.forEach(t),rr.forEach(t),n=0;n<Gt.length;n++)r=Gt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Gt.length&&(n=Gt[0],n.blockedOn===null);)pa(n),n.blockedOn===null&&Gt.shift()}var Ln=te.ReactCurrentBatchConfig,$r=!0;function Ac(e,t,n,r){var o=Se,l=Ln.transition;Ln.transition=null;try{Se=1,al(e,t,n,r)}finally{Se=o,Ln.transition=l}}function Tc(e,t,n,r){var o=Se,l=Ln.transition;Ln.transition=null;try{Se=4,al(e,t,n,r)}finally{Se=o,Ln.transition=l}}function al(e,t,n,r){if($r){var o=sl(e,t,n,r);if(o===null)Cl(e,t,r,Vr,n),da(e,r);else if(Nc(o,e,t,n,r))r.stopPropagation();else if(da(e,r),t&4&&-1<Lc.indexOf(e)){for(;o!==null;){var l=yr(o);if(l!==null&&sa(l),l=sl(e,t,n,r),l===null&&Cl(e,t,r,Vr,n),l===o)break;o=l}o!==null&&r.stopPropagation()}else Cl(e,t,r,null,n)}}var Vr=null;function sl(e,t,n,r){if(Vr=null,e=Yo(r),e=cn(e),e!==null)if(t=un(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Ji(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Vr=e,null}function ma(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(vc()){case tl:return 1;case oa:return 4;case br:case yc:return 16;case la:return 536870912;default:return 16}default:return 16}}var $t=null,ul=null,qr=null;function ga(){if(qr)return qr;var e,t=ul,n=t.length,r,o="value"in $t?$t.value:$t.textContent,l=o.length;for(e=0;e<n&&t[e]===o[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===o[l-r];r++);return qr=o.slice(e,1<r?1-r:void 0)}function Kr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Qr(){return!0}function va(){return!1}function lt(e){function t(n,r,o,l,i){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=l,this.target=i,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(n=e[u],this[u]=n?n(l):l[u]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Qr:va,this.isPropagationStopped=va,this}return M(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Qr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Qr)},persist:function(){},isPersistent:Qr}),t}var Nn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},cl=lt(Nn),ar=M({},Nn,{view:0,detail:0}),Pc=lt(ar),fl,dl,sr,Yr=M({},ar,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==sr&&(sr&&e.type==="mousemove"?(fl=e.screenX-sr.screenX,dl=e.screenY-sr.screenY):dl=fl=0,sr=e),fl)},movementY:function(e){return"movementY"in e?e.movementY:dl}}),ya=lt(Yr),Mc=M({},Yr,{dataTransfer:0}),jc=lt(Mc),zc=M({},ar,{relatedTarget:0}),pl=lt(zc),Fc=M({},Nn,{animationName:0,elapsedTime:0,pseudoElement:0}),Ic=lt(Fc),Oc=M({},Nn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),bc=lt(Oc),Dc=M({},Nn,{data:0}),wa=lt(Dc),Uc={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Bc={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Hc={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Wc(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Hc[e])?!!t[e]:!1}function hl(){return Wc}var Gc=M({},ar,{key:function(e){if(e.key){var t=Uc[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Kr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Bc[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hl,charCode:function(e){return e.type==="keypress"?Kr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Kr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),$c=lt(Gc),Vc=M({},Yr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Sa=lt(Vc),qc=M({},ar,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hl}),Kc=lt(qc),Qc=M({},Nn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Yc=lt(Qc),Xc=M({},Yr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Jc=lt(Xc),Zc=[9,13,27,32],ml=L&&"CompositionEvent"in window,ur=null;L&&"documentMode"in document&&(ur=document.documentMode);var ef=L&&"TextEvent"in window&&!ur,xa=L&&(!ml||ur&&8<ur&&11>=ur),ka=" ",Ea=!1;function Ra(e,t){switch(e){case"keyup":return Zc.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ca(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var _n=!1;function tf(e,t){switch(e){case"compositionend":return Ca(t);case"keypress":return t.which!==32?null:(Ea=!0,ka);case"textInput":return e=t.data,e===ka&&Ea?null:e;default:return null}}function nf(e,t){if(_n)return e==="compositionend"||!ml&&Ra(e,t)?(e=ga(),qr=ul=$t=null,_n=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return xa&&t.locale!=="ko"?null:t.data;default:return null}}var rf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function La(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!rf[e.type]:t==="textarea"}function Na(e,t,n,r){qi(r),t=to(t,"onChange"),0<t.length&&(n=new cl("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var cr=null,fr=null;function of(e){$a(e,0)}function Xr(e){var t=jn(e);if(Q(t))return e}function lf(e,t){if(e==="change")return t}var _a=!1;if(L){var gl;if(L){var vl="oninput"in document;if(!vl){var Aa=document.createElement("div");Aa.setAttribute("oninput","return;"),vl=typeof Aa.oninput=="function"}gl=vl}else gl=!1;_a=gl&&(!document.documentMode||9<document.documentMode)}function Ta(){cr&&(cr.detachEvent("onpropertychange",Pa),fr=cr=null)}function Pa(e){if(e.propertyName==="value"&&Xr(fr)){var t=[];Na(t,fr,e,Yo(e)),Xi(of,t)}}function af(e,t,n){e==="focusin"?(Ta(),cr=t,fr=n,cr.attachEvent("onpropertychange",Pa)):e==="focusout"&&Ta()}function sf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Xr(fr)}function uf(e,t){if(e==="click")return Xr(t)}function cf(e,t){if(e==="input"||e==="change")return Xr(t)}function ff(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var yt=typeof Object.is=="function"?Object.is:ff;function dr(e,t){if(yt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!_.call(t,o)||!yt(e[o],t[o]))return!1}return!0}function Ma(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ja(e,t){var n=Ma(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ma(n)}}function za(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?za(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Fa(){for(var e=window,t=ke();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=ke(e.document)}return t}function yl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function df(e){var t=Fa(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&za(n.ownerDocument.documentElement,n)){if(r!==null&&yl(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,l=Math.min(r.start,o);r=r.end===void 0?l:Math.min(r.end,o),!e.extend&&l>r&&(o=r,r=l,l=o),o=ja(n,l);var i=ja(n,r);o&&i&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),l>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var pf=L&&"documentMode"in document&&11>=document.documentMode,An=null,wl=null,pr=null,Sl=!1;function Ia(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Sl||An==null||An!==ke(r)||(r=An,"selectionStart"in r&&yl(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),pr&&dr(pr,r)||(pr=r,r=to(wl,"onSelect"),0<r.length&&(t=new cl("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=An)))}function Jr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Tn={animationend:Jr("Animation","AnimationEnd"),animationiteration:Jr("Animation","AnimationIteration"),animationstart:Jr("Animation","AnimationStart"),transitionend:Jr("Transition","TransitionEnd")},xl={},Oa={};L&&(Oa=document.createElement("div").style,"AnimationEvent"in window||(delete Tn.animationend.animation,delete Tn.animationiteration.animation,delete Tn.animationstart.animation),"TransitionEvent"in window||delete Tn.transitionend.transition);function Zr(e){if(xl[e])return xl[e];if(!Tn[e])return e;var t=Tn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Oa)return xl[e]=t[n];return e}var ba=Zr("animationend"),Da=Zr("animationiteration"),Ua=Zr("animationstart"),Ba=Zr("transitionend"),Ha=new Map,Wa="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Vt(e,t){Ha.set(e,t),R(t,[e])}for(var kl=0;kl<Wa.length;kl++){var El=Wa[kl],hf=El.toLowerCase(),mf=El[0].toUpperCase()+El.slice(1);Vt(hf,"on"+mf)}Vt(ba,"onAnimationEnd"),Vt(Da,"onAnimationIteration"),Vt(Ua,"onAnimationStart"),Vt("dblclick","onDoubleClick"),Vt("focusin","onFocus"),Vt("focusout","onBlur"),Vt(Ba,"onTransitionEnd"),E("onMouseEnter",["mouseout","mouseover"]),E("onMouseLeave",["mouseout","mouseover"]),E("onPointerEnter",["pointerout","pointerover"]),E("onPointerLeave",["pointerout","pointerover"]),R("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),R("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),R("onBeforeInput",["compositionend","keypress","textInput","paste"]),R("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),R("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),R("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var hr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gf=new Set("cancel close invalid load scroll toggle".split(" ").concat(hr));function Ga(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,pc(r,t,void 0,e),e.currentTarget=null}function $a(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var l=void 0;if(t)for(var i=r.length-1;0<=i;i--){var u=r[i],d=u.instance,k=u.currentTarget;if(u=u.listener,d!==l&&o.isPropagationStopped())break e;Ga(o,u,k),l=d}else for(i=0;i<r.length;i++){if(u=r[i],d=u.instance,k=u.currentTarget,u=u.listener,d!==l&&o.isPropagationStopped())break e;Ga(o,u,k),l=d}}}if(Or)throw e=el,Or=!1,el=null,e}function Le(e,t){var n=t[Pl];n===void 0&&(n=t[Pl]=new Set);var r=e+"__bubble";n.has(r)||(Va(t,e,2,!1),n.add(r))}function Rl(e,t,n){var r=0;t&&(r|=4),Va(n,e,r,t)}var eo="_reactListening"+Math.random().toString(36).slice(2);function mr(e){if(!e[eo]){e[eo]=!0,c.forEach(function(n){n!=="selectionchange"&&(gf.has(n)||Rl(n,!1,e),Rl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[eo]||(t[eo]=!0,Rl("selectionchange",!1,t))}}function Va(e,t,n,r){switch(ma(t)){case 1:var o=Ac;break;case 4:o=Tc;break;default:o=al}n=o.bind(null,t,n,e),o=void 0,!Zo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function Cl(e,t,n,r,o){var l=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var u=r.stateNode.containerInfo;if(u===o||u.nodeType===8&&u.parentNode===o)break;if(i===4)for(i=r.return;i!==null;){var d=i.tag;if((d===3||d===4)&&(d=i.stateNode.containerInfo,d===o||d.nodeType===8&&d.parentNode===o))return;i=i.return}for(;u!==null;){if(i=cn(u),i===null)return;if(d=i.tag,d===5||d===6){r=l=i;continue e}u=u.parentNode}}r=r.return}Xi(function(){var k=l,T=Yo(n),P=[];e:{var A=Ha.get(e);if(A!==void 0){var b=cl,G=e;switch(e){case"keypress":if(Kr(n)===0)break e;case"keydown":case"keyup":b=$c;break;case"focusin":G="focus",b=pl;break;case"focusout":G="blur",b=pl;break;case"beforeblur":case"afterblur":b=pl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":b=ya;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":b=jc;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":b=Kc;break;case ba:case Da:case Ua:b=Ic;break;case Ba:b=Yc;break;case"scroll":b=Pc;break;case"wheel":b=Jc;break;case"copy":case"cut":case"paste":b=bc;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":b=Sa}var $=(t&4)!==0,je=!$&&e==="scroll",y=$?A!==null?A+"Capture":null:A;$=[];for(var h=k,w;h!==null;){w=h;var z=w.stateNode;if(w.tag===5&&z!==null&&(w=z,y!==null&&(z=Xn(h,y),z!=null&&$.push(gr(h,z,w)))),je)break;h=h.return}0<$.length&&(A=new b(A,G,null,n,T),P.push({event:A,listeners:$}))}}if((t&7)===0){e:{if(A=e==="mouseover"||e==="pointerover",b=e==="mouseout"||e==="pointerout",A&&n!==Qo&&(G=n.relatedTarget||n.fromElement)&&(cn(G)||G[Pt]))break e;if((b||A)&&(A=T.window===T?T:(A=T.ownerDocument)?A.defaultView||A.parentWindow:window,b?(G=n.relatedTarget||n.toElement,b=k,G=G?cn(G):null,G!==null&&(je=un(G),G!==je||G.tag!==5&&G.tag!==6)&&(G=null)):(b=null,G=k),b!==G)){if($=ya,z="onMouseLeave",y="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&($=Sa,z="onPointerLeave",y="onPointerEnter",h="pointer"),je=b==null?A:jn(b),w=G==null?A:jn(G),A=new $(z,h+"leave",b,n,T),A.target=je,A.relatedTarget=w,z=null,cn(T)===k&&($=new $(y,h+"enter",G,n,T),$.target=w,$.relatedTarget=je,z=$),je=z,b&&G)t:{for($=b,y=G,h=0,w=$;w;w=Pn(w))h++;for(w=0,z=y;z;z=Pn(z))w++;for(;0<h-w;)$=Pn($),h--;for(;0<w-h;)y=Pn(y),w--;for(;h--;){if($===y||y!==null&&$===y.alternate)break t;$=Pn($),y=Pn(y)}$=null}else $=null;b!==null&&qa(P,A,b,$,!1),G!==null&&je!==null&&qa(P,je,G,$,!0)}}e:{if(A=k?jn(k):window,b=A.nodeName&&A.nodeName.toLowerCase(),b==="select"||b==="input"&&A.type==="file")var q=lf;else if(La(A))if(_a)q=cf;else{q=sf;var X=af}else(b=A.nodeName)&&b.toLowerCase()==="input"&&(A.type==="checkbox"||A.type==="radio")&&(q=uf);if(q&&(q=q(e,k))){Na(P,q,n,T);break e}X&&X(e,A,k),e==="focusout"&&(X=A._wrapperState)&&X.controlled&&A.type==="number"&&an(A,"number",A.value)}switch(X=k?jn(k):window,e){case"focusin":(La(X)||X.contentEditable==="true")&&(An=X,wl=k,pr=null);break;case"focusout":pr=wl=An=null;break;case"mousedown":Sl=!0;break;case"contextmenu":case"mouseup":case"dragend":Sl=!1,Ia(P,n,T);break;case"selectionchange":if(pf)break;case"keydown":case"keyup":Ia(P,n,T)}var J;if(ml)e:{switch(e){case"compositionstart":var ee="onCompositionStart";break e;case"compositionend":ee="onCompositionEnd";break e;case"compositionupdate":ee="onCompositionUpdate";break e}ee=void 0}else _n?Ra(e,n)&&(ee="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(ee="onCompositionStart");ee&&(xa&&n.locale!=="ko"&&(_n||ee!=="onCompositionStart"?ee==="onCompositionEnd"&&_n&&(J=ga()):($t=T,ul="value"in $t?$t.value:$t.textContent,_n=!0)),X=to(k,ee),0<X.length&&(ee=new wa(ee,e,null,n,T),P.push({event:ee,listeners:X}),J?ee.data=J:(J=Ca(n),J!==null&&(ee.data=J)))),(J=ef?tf(e,n):nf(e,n))&&(k=to(k,"onBeforeInput"),0<k.length&&(T=new wa("onBeforeInput","beforeinput",null,n,T),P.push({event:T,listeners:k}),T.data=J))}$a(P,t)})}function gr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function to(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,l=o.stateNode;o.tag===5&&l!==null&&(o=l,l=Xn(e,n),l!=null&&r.unshift(gr(e,l,o)),l=Xn(e,t),l!=null&&r.push(gr(e,l,o))),e=e.return}return r}function Pn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function qa(e,t,n,r,o){for(var l=t._reactName,i=[];n!==null&&n!==r;){var u=n,d=u.alternate,k=u.stateNode;if(d!==null&&d===r)break;u.tag===5&&k!==null&&(u=k,o?(d=Xn(n,l),d!=null&&i.unshift(gr(n,d,u))):o||(d=Xn(n,l),d!=null&&i.push(gr(n,d,u)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var vf=/\r\n?/g,yf=/\u0000|\uFFFD/g;function Ka(e){return(typeof e=="string"?e:""+e).replace(vf,`
`).replace(yf,"")}function no(e,t,n){if(t=Ka(t),Ka(e)!==t&&n)throw Error(s(425))}function ro(){}var Ll=null,Nl=null;function _l(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Al=typeof setTimeout=="function"?setTimeout:void 0,wf=typeof clearTimeout=="function"?clearTimeout:void 0,Qa=typeof Promise=="function"?Promise:void 0,Sf=typeof queueMicrotask=="function"?queueMicrotask:typeof Qa<"u"?function(e){return Qa.resolve(null).then(e).catch(xf)}:Al;function xf(e){setTimeout(function(){throw e})}function Tl(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),ir(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);ir(t)}function qt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Ya(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Mn=Math.random().toString(36).slice(2),Nt="__reactFiber$"+Mn,vr="__reactProps$"+Mn,Pt="__reactContainer$"+Mn,Pl="__reactEvents$"+Mn,kf="__reactListeners$"+Mn,Ef="__reactHandles$"+Mn;function cn(e){var t=e[Nt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Pt]||n[Nt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Ya(e);e!==null;){if(n=e[Nt])return n;e=Ya(e)}return t}e=n,n=e.parentNode}return null}function yr(e){return e=e[Nt]||e[Pt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function jn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(s(33))}function oo(e){return e[vr]||null}var Ml=[],zn=-1;function Kt(e){return{current:e}}function Ne(e){0>zn||(e.current=Ml[zn],Ml[zn]=null,zn--)}function Re(e,t){zn++,Ml[zn]=e.current,e.current=t}var Qt={},Ve=Kt(Qt),Je=Kt(!1),fn=Qt;function Fn(e,t){var n=e.type.contextTypes;if(!n)return Qt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},l;for(l in n)o[l]=t[l];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function Ze(e){return e=e.childContextTypes,e!=null}function lo(){Ne(Je),Ne(Ve)}function Xa(e,t,n){if(Ve.current!==Qt)throw Error(s(168));Re(Ve,t),Re(Je,n)}function Ja(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(s(108,ye(e)||"Unknown",o));return M({},n,r)}function io(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Qt,fn=Ve.current,Re(Ve,e),Re(Je,Je.current),!0}function Za(e,t,n){var r=e.stateNode;if(!r)throw Error(s(169));n?(e=Ja(e,t,fn),r.__reactInternalMemoizedMergedChildContext=e,Ne(Je),Ne(Ve),Re(Ve,e)):Ne(Je),Re(Je,n)}var Mt=null,ao=!1,jl=!1;function es(e){Mt===null?Mt=[e]:Mt.push(e)}function Rf(e){ao=!0,es(e)}function Yt(){if(!jl&&Mt!==null){jl=!0;var e=0,t=Se;try{var n=Mt;for(Se=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Mt=null,ao=!1}catch(o){throw Mt!==null&&(Mt=Mt.slice(e+1)),na(tl,Yt),o}finally{Se=t,jl=!1}}return null}var In=[],On=0,so=null,uo=0,ut=[],ct=0,dn=null,jt=1,zt="";function pn(e,t){In[On++]=uo,In[On++]=so,so=e,uo=t}function ts(e,t,n){ut[ct++]=jt,ut[ct++]=zt,ut[ct++]=dn,dn=e;var r=jt;e=zt;var o=32-vt(r)-1;r&=~(1<<o),n+=1;var l=32-vt(t)+o;if(30<l){var i=o-o%5;l=(r&(1<<i)-1).toString(32),r>>=i,o-=i,jt=1<<32-vt(t)+o|n<<o|r,zt=l+e}else jt=1<<l|n<<o|r,zt=e}function zl(e){e.return!==null&&(pn(e,1),ts(e,1,0))}function Fl(e){for(;e===so;)so=In[--On],In[On]=null,uo=In[--On],In[On]=null;for(;e===dn;)dn=ut[--ct],ut[ct]=null,zt=ut[--ct],ut[ct]=null,jt=ut[--ct],ut[ct]=null}var it=null,at=null,_e=!1,wt=null;function ns(e,t){var n=ht(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function rs(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,it=e,at=qt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,it=e,at=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=dn!==null?{id:jt,overflow:zt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=ht(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,it=e,at=null,!0):!1;default:return!1}}function Il(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ol(e){if(_e){var t=at;if(t){var n=t;if(!rs(e,t)){if(Il(e))throw Error(s(418));t=qt(n.nextSibling);var r=it;t&&rs(e,t)?ns(r,n):(e.flags=e.flags&-4097|2,_e=!1,it=e)}}else{if(Il(e))throw Error(s(418));e.flags=e.flags&-4097|2,_e=!1,it=e}}}function os(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;it=e}function co(e){if(e!==it)return!1;if(!_e)return os(e),_e=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!_l(e.type,e.memoizedProps)),t&&(t=at)){if(Il(e))throw ls(),Error(s(418));for(;t;)ns(e,t),t=qt(t.nextSibling)}if(os(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){at=qt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}at=null}}else at=it?qt(e.stateNode.nextSibling):null;return!0}function ls(){for(var e=at;e;)e=qt(e.nextSibling)}function bn(){at=it=null,_e=!1}function bl(e){wt===null?wt=[e]:wt.push(e)}var Cf=te.ReactCurrentBatchConfig;function wr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(s(309));var r=n.stateNode}if(!r)throw Error(s(147,e));var o=r,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(i){var u=o.refs;i===null?delete u[l]:u[l]=i},t._stringRef=l,t)}if(typeof e!="string")throw Error(s(284));if(!n._owner)throw Error(s(290,e))}return e}function fo(e,t){throw e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function is(e){var t=e._init;return t(e._payload)}function as(e){function t(y,h){if(e){var w=y.deletions;w===null?(y.deletions=[h],y.flags|=16):w.push(h)}}function n(y,h){if(!e)return null;for(;h!==null;)t(y,h),h=h.sibling;return null}function r(y,h){for(y=new Map;h!==null;)h.key!==null?y.set(h.key,h):y.set(h.index,h),h=h.sibling;return y}function o(y,h){return y=on(y,h),y.index=0,y.sibling=null,y}function l(y,h,w){return y.index=w,e?(w=y.alternate,w!==null?(w=w.index,w<h?(y.flags|=2,h):w):(y.flags|=2,h)):(y.flags|=1048576,h)}function i(y){return e&&y.alternate===null&&(y.flags|=2),y}function u(y,h,w,z){return h===null||h.tag!==6?(h=Ai(w,y.mode,z),h.return=y,h):(h=o(h,w),h.return=y,h)}function d(y,h,w,z){var q=w.type;return q===oe?T(y,h,w.props.children,z,w.key):h!==null&&(h.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===ce&&is(q)===h.type)?(z=o(h,w.props),z.ref=wr(y,h,w),z.return=y,z):(z=Io(w.type,w.key,w.props,null,y.mode,z),z.ref=wr(y,h,w),z.return=y,z)}function k(y,h,w,z){return h===null||h.tag!==4||h.stateNode.containerInfo!==w.containerInfo||h.stateNode.implementation!==w.implementation?(h=Ti(w,y.mode,z),h.return=y,h):(h=o(h,w.children||[]),h.return=y,h)}function T(y,h,w,z,q){return h===null||h.tag!==7?(h=xn(w,y.mode,z,q),h.return=y,h):(h=o(h,w),h.return=y,h)}function P(y,h,w){if(typeof h=="string"&&h!==""||typeof h=="number")return h=Ai(""+h,y.mode,w),h.return=y,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case xe:return w=Io(h.type,h.key,h.props,null,y.mode,w),w.ref=wr(y,null,h),w.return=y,w;case ne:return h=Ti(h,y.mode,w),h.return=y,h;case ce:var z=h._init;return P(y,z(h._payload),w)}if(gt(h)||U(h))return h=xn(h,y.mode,w,null),h.return=y,h;fo(y,h)}return null}function A(y,h,w,z){var q=h!==null?h.key:null;if(typeof w=="string"&&w!==""||typeof w=="number")return q!==null?null:u(y,h,""+w,z);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case xe:return w.key===q?d(y,h,w,z):null;case ne:return w.key===q?k(y,h,w,z):null;case ce:return q=w._init,A(y,h,q(w._payload),z)}if(gt(w)||U(w))return q!==null?null:T(y,h,w,z,null);fo(y,w)}return null}function b(y,h,w,z,q){if(typeof z=="string"&&z!==""||typeof z=="number")return y=y.get(w)||null,u(h,y,""+z,q);if(typeof z=="object"&&z!==null){switch(z.$$typeof){case xe:return y=y.get(z.key===null?w:z.key)||null,d(h,y,z,q);case ne:return y=y.get(z.key===null?w:z.key)||null,k(h,y,z,q);case ce:var X=z._init;return b(y,h,w,X(z._payload),q)}if(gt(z)||U(z))return y=y.get(w)||null,T(h,y,z,q,null);fo(h,z)}return null}function G(y,h,w,z){for(var q=null,X=null,J=h,ee=h=0,Ue=null;J!==null&&ee<w.length;ee++){J.index>ee?(Ue=J,J=null):Ue=J.sibling;var me=A(y,J,w[ee],z);if(me===null){J===null&&(J=Ue);break}e&&J&&me.alternate===null&&t(y,J),h=l(me,h,ee),X===null?q=me:X.sibling=me,X=me,J=Ue}if(ee===w.length)return n(y,J),_e&&pn(y,ee),q;if(J===null){for(;ee<w.length;ee++)J=P(y,w[ee],z),J!==null&&(h=l(J,h,ee),X===null?q=J:X.sibling=J,X=J);return _e&&pn(y,ee),q}for(J=r(y,J);ee<w.length;ee++)Ue=b(J,y,ee,w[ee],z),Ue!==null&&(e&&Ue.alternate!==null&&J.delete(Ue.key===null?ee:Ue.key),h=l(Ue,h,ee),X===null?q=Ue:X.sibling=Ue,X=Ue);return e&&J.forEach(function(ln){return t(y,ln)}),_e&&pn(y,ee),q}function $(y,h,w,z){var q=U(w);if(typeof q!="function")throw Error(s(150));if(w=q.call(w),w==null)throw Error(s(151));for(var X=q=null,J=h,ee=h=0,Ue=null,me=w.next();J!==null&&!me.done;ee++,me=w.next()){J.index>ee?(Ue=J,J=null):Ue=J.sibling;var ln=A(y,J,me.value,z);if(ln===null){J===null&&(J=Ue);break}e&&J&&ln.alternate===null&&t(y,J),h=l(ln,h,ee),X===null?q=ln:X.sibling=ln,X=ln,J=Ue}if(me.done)return n(y,J),_e&&pn(y,ee),q;if(J===null){for(;!me.done;ee++,me=w.next())me=P(y,me.value,z),me!==null&&(h=l(me,h,ee),X===null?q=me:X.sibling=me,X=me);return _e&&pn(y,ee),q}for(J=r(y,J);!me.done;ee++,me=w.next())me=b(J,y,ee,me.value,z),me!==null&&(e&&me.alternate!==null&&J.delete(me.key===null?ee:me.key),h=l(me,h,ee),X===null?q=me:X.sibling=me,X=me);return e&&J.forEach(function(od){return t(y,od)}),_e&&pn(y,ee),q}function je(y,h,w,z){if(typeof w=="object"&&w!==null&&w.type===oe&&w.key===null&&(w=w.props.children),typeof w=="object"&&w!==null){switch(w.$$typeof){case xe:e:{for(var q=w.key,X=h;X!==null;){if(X.key===q){if(q=w.type,q===oe){if(X.tag===7){n(y,X.sibling),h=o(X,w.props.children),h.return=y,y=h;break e}}else if(X.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===ce&&is(q)===X.type){n(y,X.sibling),h=o(X,w.props),h.ref=wr(y,X,w),h.return=y,y=h;break e}n(y,X);break}else t(y,X);X=X.sibling}w.type===oe?(h=xn(w.props.children,y.mode,z,w.key),h.return=y,y=h):(z=Io(w.type,w.key,w.props,null,y.mode,z),z.ref=wr(y,h,w),z.return=y,y=z)}return i(y);case ne:e:{for(X=w.key;h!==null;){if(h.key===X)if(h.tag===4&&h.stateNode.containerInfo===w.containerInfo&&h.stateNode.implementation===w.implementation){n(y,h.sibling),h=o(h,w.children||[]),h.return=y,y=h;break e}else{n(y,h);break}else t(y,h);h=h.sibling}h=Ti(w,y.mode,z),h.return=y,y=h}return i(y);case ce:return X=w._init,je(y,h,X(w._payload),z)}if(gt(w))return G(y,h,w,z);if(U(w))return $(y,h,w,z);fo(y,w)}return typeof w=="string"&&w!==""||typeof w=="number"?(w=""+w,h!==null&&h.tag===6?(n(y,h.sibling),h=o(h,w),h.return=y,y=h):(n(y,h),h=Ai(w,y.mode,z),h.return=y,y=h),i(y)):n(y,h)}return je}var Dn=as(!0),ss=as(!1),po=Kt(null),ho=null,Un=null,Dl=null;function Ul(){Dl=Un=ho=null}function Bl(e){var t=po.current;Ne(po),e._currentValue=t}function Hl(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Bn(e,t){ho=e,Dl=Un=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(et=!0),e.firstContext=null)}function ft(e){var t=e._currentValue;if(Dl!==e)if(e={context:e,memoizedValue:t,next:null},Un===null){if(ho===null)throw Error(s(308));Un=e,ho.dependencies={lanes:0,firstContext:e}}else Un=Un.next=e;return t}var hn=null;function Wl(e){hn===null?hn=[e]:hn.push(e)}function us(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,Wl(t)):(n.next=o.next,o.next=n),t.interleaved=n,Ft(e,r)}function Ft(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Xt=!1;function Gl(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function cs(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function It(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Jt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(pe&2)!==0){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,Ft(e,n)}return o=r.interleaved,o===null?(t.next=t,Wl(r)):(t.next=o.next,o.next=t),r.interleaved=t,Ft(e,n)}function mo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ol(e,n)}}function fs(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};l===null?o=l=i:l=l.next=i,n=n.next}while(n!==null);l===null?o=l=t:l=l.next=t}else o=l=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:l,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function go(e,t,n,r){var o=e.updateQueue;Xt=!1;var l=o.firstBaseUpdate,i=o.lastBaseUpdate,u=o.shared.pending;if(u!==null){o.shared.pending=null;var d=u,k=d.next;d.next=null,i===null?l=k:i.next=k,i=d;var T=e.alternate;T!==null&&(T=T.updateQueue,u=T.lastBaseUpdate,u!==i&&(u===null?T.firstBaseUpdate=k:u.next=k,T.lastBaseUpdate=d))}if(l!==null){var P=o.baseState;i=0,T=k=d=null,u=l;do{var A=u.lane,b=u.eventTime;if((r&A)===A){T!==null&&(T=T.next={eventTime:b,lane:0,tag:u.tag,payload:u.payload,callback:u.callback,next:null});e:{var G=e,$=u;switch(A=t,b=n,$.tag){case 1:if(G=$.payload,typeof G=="function"){P=G.call(b,P,A);break e}P=G;break e;case 3:G.flags=G.flags&-65537|128;case 0:if(G=$.payload,A=typeof G=="function"?G.call(b,P,A):G,A==null)break e;P=M({},P,A);break e;case 2:Xt=!0}}u.callback!==null&&u.lane!==0&&(e.flags|=64,A=o.effects,A===null?o.effects=[u]:A.push(u))}else b={eventTime:b,lane:A,tag:u.tag,payload:u.payload,callback:u.callback,next:null},T===null?(k=T=b,d=P):T=T.next=b,i|=A;if(u=u.next,u===null){if(u=o.shared.pending,u===null)break;A=u,u=A.next,A.next=null,o.lastBaseUpdate=A,o.shared.pending=null}}while(!0);if(T===null&&(d=P),o.baseState=d,o.firstBaseUpdate=k,o.lastBaseUpdate=T,t=o.shared.interleaved,t!==null){o=t;do i|=o.lane,o=o.next;while(o!==t)}else l===null&&(o.shared.lanes=0);vn|=i,e.lanes=i,e.memoizedState=P}}function ds(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(s(191,o));o.call(r)}}}var Sr={},_t=Kt(Sr),xr=Kt(Sr),kr=Kt(Sr);function mn(e){if(e===Sr)throw Error(s(174));return e}function $l(e,t){switch(Re(kr,t),Re(xr,e),Re(_t,Sr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Vo(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Vo(t,e)}Ne(_t),Re(_t,t)}function Hn(){Ne(_t),Ne(xr),Ne(kr)}function ps(e){mn(kr.current);var t=mn(_t.current),n=Vo(t,e.type);t!==n&&(Re(xr,e),Re(_t,n))}function Vl(e){xr.current===e&&(Ne(_t),Ne(xr))}var Ae=Kt(0);function vo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ql=[];function Kl(){for(var e=0;e<ql.length;e++)ql[e]._workInProgressVersionPrimary=null;ql.length=0}var yo=te.ReactCurrentDispatcher,Ql=te.ReactCurrentBatchConfig,gn=0,Te=null,Fe=null,be=null,wo=!1,Er=!1,Rr=0,Lf=0;function qe(){throw Error(s(321))}function Yl(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!yt(e[n],t[n]))return!1;return!0}function Xl(e,t,n,r,o,l){if(gn=l,Te=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,yo.current=e===null||e.memoizedState===null?Tf:Pf,e=n(r,o),Er){l=0;do{if(Er=!1,Rr=0,25<=l)throw Error(s(301));l+=1,be=Fe=null,t.updateQueue=null,yo.current=Mf,e=n(r,o)}while(Er)}if(yo.current=ko,t=Fe!==null&&Fe.next!==null,gn=0,be=Fe=Te=null,wo=!1,t)throw Error(s(300));return e}function Jl(){var e=Rr!==0;return Rr=0,e}function At(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return be===null?Te.memoizedState=be=e:be=be.next=e,be}function dt(){if(Fe===null){var e=Te.alternate;e=e!==null?e.memoizedState:null}else e=Fe.next;var t=be===null?Te.memoizedState:be.next;if(t!==null)be=t,Fe=e;else{if(e===null)throw Error(s(310));Fe=e,e={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},be===null?Te.memoizedState=be=e:be=be.next=e}return be}function Cr(e,t){return typeof t=="function"?t(e):t}function Zl(e){var t=dt(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=Fe,o=r.baseQueue,l=n.pending;if(l!==null){if(o!==null){var i=o.next;o.next=l.next,l.next=i}r.baseQueue=o=l,n.pending=null}if(o!==null){l=o.next,r=r.baseState;var u=i=null,d=null,k=l;do{var T=k.lane;if((gn&T)===T)d!==null&&(d=d.next={lane:0,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null}),r=k.hasEagerState?k.eagerState:e(r,k.action);else{var P={lane:T,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null};d===null?(u=d=P,i=r):d=d.next=P,Te.lanes|=T,vn|=T}k=k.next}while(k!==null&&k!==l);d===null?i=r:d.next=u,yt(r,t.memoizedState)||(et=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=d,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do l=o.lane,Te.lanes|=l,vn|=l,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function ei(e){var t=dt(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,l=t.memoizedState;if(o!==null){n.pending=null;var i=o=o.next;do l=e(l,i.action),i=i.next;while(i!==o);yt(l,t.memoizedState)||(et=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,r]}function hs(){}function ms(e,t){var n=Te,r=dt(),o=t(),l=!yt(r.memoizedState,o);if(l&&(r.memoizedState=o,et=!0),r=r.queue,ti(ys.bind(null,n,r,e),[e]),r.getSnapshot!==t||l||be!==null&&be.memoizedState.tag&1){if(n.flags|=2048,Lr(9,vs.bind(null,n,r,o,t),void 0,null),De===null)throw Error(s(349));(gn&30)!==0||gs(n,t,o)}return o}function gs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Te.updateQueue,t===null?(t={lastEffect:null,stores:null},Te.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function vs(e,t,n,r){t.value=n,t.getSnapshot=r,ws(t)&&Ss(e)}function ys(e,t,n){return n(function(){ws(t)&&Ss(e)})}function ws(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!yt(e,n)}catch{return!0}}function Ss(e){var t=Ft(e,1);t!==null&&Et(t,e,1,-1)}function xs(e){var t=At();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Cr,lastRenderedState:e},t.queue=e,e=e.dispatch=Af.bind(null,Te,e),[t.memoizedState,e]}function Lr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Te.updateQueue,t===null?(t={lastEffect:null,stores:null},Te.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function ks(){return dt().memoizedState}function So(e,t,n,r){var o=At();Te.flags|=e,o.memoizedState=Lr(1|t,n,void 0,r===void 0?null:r)}function xo(e,t,n,r){var o=dt();r=r===void 0?null:r;var l=void 0;if(Fe!==null){var i=Fe.memoizedState;if(l=i.destroy,r!==null&&Yl(r,i.deps)){o.memoizedState=Lr(t,n,l,r);return}}Te.flags|=e,o.memoizedState=Lr(1|t,n,l,r)}function Es(e,t){return So(8390656,8,e,t)}function ti(e,t){return xo(2048,8,e,t)}function Rs(e,t){return xo(4,2,e,t)}function Cs(e,t){return xo(4,4,e,t)}function Ls(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ns(e,t,n){return n=n!=null?n.concat([e]):null,xo(4,4,Ls.bind(null,t,e),n)}function ni(){}function _s(e,t){var n=dt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Yl(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function As(e,t){var n=dt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Yl(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Ts(e,t,n){return(gn&21)===0?(e.baseState&&(e.baseState=!1,et=!0),e.memoizedState=n):(yt(n,t)||(n=ia(),Te.lanes|=n,vn|=n,e.baseState=!0),t)}function Nf(e,t){var n=Se;Se=n!==0&&4>n?n:4,e(!0);var r=Ql.transition;Ql.transition={};try{e(!1),t()}finally{Se=n,Ql.transition=r}}function Ps(){return dt().memoizedState}function _f(e,t,n){var r=nn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Ms(e))js(t,n);else if(n=us(e,t,n,r),n!==null){var o=Xe();Et(n,e,r,o),zs(n,t,r)}}function Af(e,t,n){var r=nn(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ms(e))js(t,o);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var i=t.lastRenderedState,u=l(i,n);if(o.hasEagerState=!0,o.eagerState=u,yt(u,i)){var d=t.interleaved;d===null?(o.next=o,Wl(t)):(o.next=d.next,d.next=o),t.interleaved=o;return}}catch{}finally{}n=us(e,t,o,r),n!==null&&(o=Xe(),Et(n,e,r,o),zs(n,t,r))}}function Ms(e){var t=e.alternate;return e===Te||t!==null&&t===Te}function js(e,t){Er=wo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function zs(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ol(e,n)}}var ko={readContext:ft,useCallback:qe,useContext:qe,useEffect:qe,useImperativeHandle:qe,useInsertionEffect:qe,useLayoutEffect:qe,useMemo:qe,useReducer:qe,useRef:qe,useState:qe,useDebugValue:qe,useDeferredValue:qe,useTransition:qe,useMutableSource:qe,useSyncExternalStore:qe,useId:qe,unstable_isNewReconciler:!1},Tf={readContext:ft,useCallback:function(e,t){return At().memoizedState=[e,t===void 0?null:t],e},useContext:ft,useEffect:Es,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,So(4194308,4,Ls.bind(null,t,e),n)},useLayoutEffect:function(e,t){return So(4194308,4,e,t)},useInsertionEffect:function(e,t){return So(4,2,e,t)},useMemo:function(e,t){var n=At();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=At();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=_f.bind(null,Te,e),[r.memoizedState,e]},useRef:function(e){var t=At();return e={current:e},t.memoizedState=e},useState:xs,useDebugValue:ni,useDeferredValue:function(e){return At().memoizedState=e},useTransition:function(){var e=xs(!1),t=e[0];return e=Nf.bind(null,e[1]),At().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Te,o=At();if(_e){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),De===null)throw Error(s(349));(gn&30)!==0||gs(r,t,n)}o.memoizedState=n;var l={value:n,getSnapshot:t};return o.queue=l,Es(ys.bind(null,r,l,e),[e]),r.flags|=2048,Lr(9,vs.bind(null,r,l,n,t),void 0,null),n},useId:function(){var e=At(),t=De.identifierPrefix;if(_e){var n=zt,r=jt;n=(r&~(1<<32-vt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Rr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Lf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Pf={readContext:ft,useCallback:_s,useContext:ft,useEffect:ti,useImperativeHandle:Ns,useInsertionEffect:Rs,useLayoutEffect:Cs,useMemo:As,useReducer:Zl,useRef:ks,useState:function(){return Zl(Cr)},useDebugValue:ni,useDeferredValue:function(e){var t=dt();return Ts(t,Fe.memoizedState,e)},useTransition:function(){var e=Zl(Cr)[0],t=dt().memoizedState;return[e,t]},useMutableSource:hs,useSyncExternalStore:ms,useId:Ps,unstable_isNewReconciler:!1},Mf={readContext:ft,useCallback:_s,useContext:ft,useEffect:ti,useImperativeHandle:Ns,useInsertionEffect:Rs,useLayoutEffect:Cs,useMemo:As,useReducer:ei,useRef:ks,useState:function(){return ei(Cr)},useDebugValue:ni,useDeferredValue:function(e){var t=dt();return Fe===null?t.memoizedState=e:Ts(t,Fe.memoizedState,e)},useTransition:function(){var e=ei(Cr)[0],t=dt().memoizedState;return[e,t]},useMutableSource:hs,useSyncExternalStore:ms,useId:Ps,unstable_isNewReconciler:!1};function St(e,t){if(e&&e.defaultProps){t=M({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function ri(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:M({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Eo={isMounted:function(e){return(e=e._reactInternals)?un(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Xe(),o=nn(e),l=It(r,o);l.payload=t,n!=null&&(l.callback=n),t=Jt(e,l,o),t!==null&&(Et(t,e,o,r),mo(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Xe(),o=nn(e),l=It(r,o);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=Jt(e,l,o),t!==null&&(Et(t,e,o,r),mo(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Xe(),r=nn(e),o=It(n,r);o.tag=2,t!=null&&(o.callback=t),t=Jt(e,o,r),t!==null&&(Et(t,e,r,n),mo(t,e,r))}};function Fs(e,t,n,r,o,l,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,l,i):t.prototype&&t.prototype.isPureReactComponent?!dr(n,r)||!dr(o,l):!0}function Is(e,t,n){var r=!1,o=Qt,l=t.contextType;return typeof l=="object"&&l!==null?l=ft(l):(o=Ze(t)?fn:Ve.current,r=t.contextTypes,l=(r=r!=null)?Fn(e,o):Qt),t=new t(n,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Eo,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=l),t}function Os(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Eo.enqueueReplaceState(t,t.state,null)}function oi(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},Gl(e);var l=t.contextType;typeof l=="object"&&l!==null?o.context=ft(l):(l=Ze(t)?fn:Ve.current,o.context=Fn(e,l)),o.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(ri(e,t,l,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&Eo.enqueueReplaceState(o,o.state,null),go(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Wn(e,t){try{var n="",r=t;do n+=Z(r),r=r.return;while(r);var o=n}catch(l){o=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:o,digest:null}}function li(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function ii(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var jf=typeof WeakMap=="function"?WeakMap:Map;function bs(e,t,n){n=It(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){To||(To=!0,xi=r),ii(e,t)},n}function Ds(e,t,n){n=It(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){ii(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(n.callback=function(){ii(e,t),typeof r!="function"&&(en===null?en=new Set([this]):en.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function Us(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new jf;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=qf.bind(null,e,t,n),t.then(e,e))}function Bs(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Hs(e,t,n,r,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=It(-1,1),t.tag=2,Jt(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var zf=te.ReactCurrentOwner,et=!1;function Ye(e,t,n,r){t.child=e===null?ss(t,null,n,r):Dn(t,e.child,n,r)}function Ws(e,t,n,r,o){n=n.render;var l=t.ref;return Bn(t,o),r=Xl(e,t,n,r,l,o),n=Jl(),e!==null&&!et?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Ot(e,t,o)):(_e&&n&&zl(t),t.flags|=1,Ye(e,t,r,o),t.child)}function Gs(e,t,n,r,o){if(e===null){var l=n.type;return typeof l=="function"&&!_i(l)&&l.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=l,$s(e,t,l,r,o)):(e=Io(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,(e.lanes&o)===0){var i=l.memoizedProps;if(n=n.compare,n=n!==null?n:dr,n(i,r)&&e.ref===t.ref)return Ot(e,t,o)}return t.flags|=1,e=on(l,r),e.ref=t.ref,e.return=t,t.child=e}function $s(e,t,n,r,o){if(e!==null){var l=e.memoizedProps;if(dr(l,r)&&e.ref===t.ref)if(et=!1,t.pendingProps=r=l,(e.lanes&o)!==0)(e.flags&131072)!==0&&(et=!0);else return t.lanes=e.lanes,Ot(e,t,o)}return ai(e,t,n,r,o)}function Vs(e,t,n){var r=t.pendingProps,o=r.children,l=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Re($n,st),st|=n;else{if((n&1073741824)===0)return e=l!==null?l.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Re($n,st),st|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=l!==null?l.baseLanes:n,Re($n,st),st|=r}else l!==null?(r=l.baseLanes|n,t.memoizedState=null):r=n,Re($n,st),st|=r;return Ye(e,t,o,n),t.child}function qs(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function ai(e,t,n,r,o){var l=Ze(n)?fn:Ve.current;return l=Fn(t,l),Bn(t,o),n=Xl(e,t,n,r,l,o),r=Jl(),e!==null&&!et?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Ot(e,t,o)):(_e&&r&&zl(t),t.flags|=1,Ye(e,t,n,o),t.child)}function Ks(e,t,n,r,o){if(Ze(n)){var l=!0;io(t)}else l=!1;if(Bn(t,o),t.stateNode===null)Co(e,t),Is(t,n,r),oi(t,n,r,o),r=!0;else if(e===null){var i=t.stateNode,u=t.memoizedProps;i.props=u;var d=i.context,k=n.contextType;typeof k=="object"&&k!==null?k=ft(k):(k=Ze(n)?fn:Ve.current,k=Fn(t,k));var T=n.getDerivedStateFromProps,P=typeof T=="function"||typeof i.getSnapshotBeforeUpdate=="function";P||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==r||d!==k)&&Os(t,i,r,k),Xt=!1;var A=t.memoizedState;i.state=A,go(t,r,i,o),d=t.memoizedState,u!==r||A!==d||Je.current||Xt?(typeof T=="function"&&(ri(t,n,T,r),d=t.memoizedState),(u=Xt||Fs(t,n,u,r,A,d,k))?(P||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=d),i.props=r,i.state=d,i.context=k,r=u):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,cs(e,t),u=t.memoizedProps,k=t.type===t.elementType?u:St(t.type,u),i.props=k,P=t.pendingProps,A=i.context,d=n.contextType,typeof d=="object"&&d!==null?d=ft(d):(d=Ze(n)?fn:Ve.current,d=Fn(t,d));var b=n.getDerivedStateFromProps;(T=typeof b=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==P||A!==d)&&Os(t,i,r,d),Xt=!1,A=t.memoizedState,i.state=A,go(t,r,i,o);var G=t.memoizedState;u!==P||A!==G||Je.current||Xt?(typeof b=="function"&&(ri(t,n,b,r),G=t.memoizedState),(k=Xt||Fs(t,n,k,r,A,G,d)||!1)?(T||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,G,d),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,G,d)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&A===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&A===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=G),i.props=r,i.state=G,i.context=d,r=k):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&A===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&A===e.memoizedState||(t.flags|=1024),r=!1)}return si(e,t,n,r,l,o)}function si(e,t,n,r,o,l){qs(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return o&&Za(t,n,!1),Ot(e,t,l);r=t.stateNode,zf.current=t;var u=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=Dn(t,e.child,null,l),t.child=Dn(t,null,u,l)):Ye(e,t,u,l),t.memoizedState=r.state,o&&Za(t,n,!0),t.child}function Qs(e){var t=e.stateNode;t.pendingContext?Xa(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Xa(e,t.context,!1),$l(e,t.containerInfo)}function Ys(e,t,n,r,o){return bn(),bl(o),t.flags|=256,Ye(e,t,n,r),t.child}var ui={dehydrated:null,treeContext:null,retryLane:0};function ci(e){return{baseLanes:e,cachePool:null,transitions:null}}function Xs(e,t,n){var r=t.pendingProps,o=Ae.current,l=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(o&2)!==0),u?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),Re(Ae,o&1),e===null)return Ol(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(i=r.children,e=r.fallback,l?(r=t.mode,l=t.child,i={mode:"hidden",children:i},(r&1)===0&&l!==null?(l.childLanes=0,l.pendingProps=i):l=Oo(i,r,0,null),e=xn(e,r,n,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=ci(n),t.memoizedState=ui,e):fi(t,i));if(o=e.memoizedState,o!==null&&(u=o.dehydrated,u!==null))return Ff(e,t,i,r,u,o,n);if(l){l=r.fallback,i=t.mode,o=e.child,u=o.sibling;var d={mode:"hidden",children:r.children};return(i&1)===0&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=d,t.deletions=null):(r=on(o,d),r.subtreeFlags=o.subtreeFlags&14680064),u!==null?l=on(u,l):(l=xn(l,i,n,null),l.flags|=2),l.return=t,r.return=t,r.sibling=l,t.child=r,r=l,l=t.child,i=e.child.memoizedState,i=i===null?ci(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},l.memoizedState=i,l.childLanes=e.childLanes&~n,t.memoizedState=ui,r}return l=e.child,e=l.sibling,r=on(l,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function fi(e,t){return t=Oo({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Ro(e,t,n,r){return r!==null&&bl(r),Dn(t,e.child,null,n),e=fi(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Ff(e,t,n,r,o,l,i){if(n)return t.flags&256?(t.flags&=-257,r=li(Error(s(422))),Ro(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=r.fallback,o=t.mode,r=Oo({mode:"visible",children:r.children},o,0,null),l=xn(l,o,i,null),l.flags|=2,r.return=t,l.return=t,r.sibling=l,t.child=r,(t.mode&1)!==0&&Dn(t,e.child,null,i),t.child.memoizedState=ci(i),t.memoizedState=ui,l);if((t.mode&1)===0)return Ro(e,t,i,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var u=r.dgst;return r=u,l=Error(s(419)),r=li(l,r,void 0),Ro(e,t,i,r)}if(u=(i&e.childLanes)!==0,et||u){if(r=De,r!==null){switch(i&-i){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|i))!==0?0:o,o!==0&&o!==l.retryLane&&(l.retryLane=o,Ft(e,o),Et(r,e,o,-1))}return Ni(),r=li(Error(s(421))),Ro(e,t,i,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=Kf.bind(null,e),o._reactRetry=t,null):(e=l.treeContext,at=qt(o.nextSibling),it=t,_e=!0,wt=null,e!==null&&(ut[ct++]=jt,ut[ct++]=zt,ut[ct++]=dn,jt=e.id,zt=e.overflow,dn=t),t=fi(t,r.children),t.flags|=4096,t)}function Js(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Hl(e.return,t,n)}function di(e,t,n,r,o){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=r,l.tail=n,l.tailMode=o)}function Zs(e,t,n){var r=t.pendingProps,o=r.revealOrder,l=r.tail;if(Ye(e,t,r.children,n),r=Ae.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Js(e,n,t);else if(e.tag===19)Js(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(Re(Ae,r),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&vo(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),di(t,!1,o,n,l);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&vo(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}di(t,!0,n,null,l);break;case"together":di(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Co(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Ot(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),vn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=on(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=on(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function If(e,t,n){switch(t.tag){case 3:Qs(t),bn();break;case 5:ps(t);break;case 1:Ze(t.type)&&io(t);break;case 4:$l(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;Re(po,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(Re(Ae,Ae.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?Xs(e,t,n):(Re(Ae,Ae.current&1),e=Ot(e,t,n),e!==null?e.sibling:null);Re(Ae,Ae.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return Zs(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),Re(Ae,Ae.current),r)break;return null;case 22:case 23:return t.lanes=0,Vs(e,t,n)}return Ot(e,t,n)}var eu,pi,tu,nu;eu=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},pi=function(){},tu=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,mn(_t.current);var l=null;switch(n){case"input":o=$e(e,o),r=$e(e,r),l=[];break;case"select":o=M({},o,{value:void 0}),r=M({},r,{value:void 0}),l=[];break;case"textarea":o=Oe(e,o),r=Oe(e,r),l=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ro)}qo(n,r);var i;n=null;for(k in o)if(!r.hasOwnProperty(k)&&o.hasOwnProperty(k)&&o[k]!=null)if(k==="style"){var u=o[k];for(i in u)u.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else k!=="dangerouslySetInnerHTML"&&k!=="children"&&k!=="suppressContentEditableWarning"&&k!=="suppressHydrationWarning"&&k!=="autoFocus"&&(v.hasOwnProperty(k)?l||(l=[]):(l=l||[]).push(k,null));for(k in r){var d=r[k];if(u=o?.[k],r.hasOwnProperty(k)&&d!==u&&(d!=null||u!=null))if(k==="style")if(u){for(i in u)!u.hasOwnProperty(i)||d&&d.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in d)d.hasOwnProperty(i)&&u[i]!==d[i]&&(n||(n={}),n[i]=d[i])}else n||(l||(l=[]),l.push(k,n)),n=d;else k==="dangerouslySetInnerHTML"?(d=d?d.__html:void 0,u=u?u.__html:void 0,d!=null&&u!==d&&(l=l||[]).push(k,d)):k==="children"?typeof d!="string"&&typeof d!="number"||(l=l||[]).push(k,""+d):k!=="suppressContentEditableWarning"&&k!=="suppressHydrationWarning"&&(v.hasOwnProperty(k)?(d!=null&&k==="onScroll"&&Le("scroll",e),l||u===d||(l=[])):(l=l||[]).push(k,d))}n&&(l=l||[]).push("style",n);var k=l;(t.updateQueue=k)&&(t.flags|=4)}},nu=function(e,t,n,r){n!==r&&(t.flags|=4)};function Nr(e,t){if(!_e)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ke(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Of(e,t,n){var r=t.pendingProps;switch(Fl(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(t),null;case 1:return Ze(t.type)&&lo(),Ke(t),null;case 3:return r=t.stateNode,Hn(),Ne(Je),Ne(Ve),Kl(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(co(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,wt!==null&&(Ri(wt),wt=null))),pi(e,t),Ke(t),null;case 5:Vl(t);var o=mn(kr.current);if(n=t.type,e!==null&&t.stateNode!=null)tu(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(s(166));return Ke(t),null}if(e=mn(_t.current),co(t)){r=t.stateNode,n=t.type;var l=t.memoizedProps;switch(r[Nt]=t,r[vr]=l,e=(t.mode&1)!==0,n){case"dialog":Le("cancel",r),Le("close",r);break;case"iframe":case"object":case"embed":Le("load",r);break;case"video":case"audio":for(o=0;o<hr.length;o++)Le(hr[o],r);break;case"source":Le("error",r);break;case"img":case"image":case"link":Le("error",r),Le("load",r);break;case"details":Le("toggle",r);break;case"input":ot(r,l),Le("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!l.multiple},Le("invalid",r);break;case"textarea":Ut(r,l),Le("invalid",r)}qo(n,l),o=null;for(var i in l)if(l.hasOwnProperty(i)){var u=l[i];i==="children"?typeof u=="string"?r.textContent!==u&&(l.suppressHydrationWarning!==!0&&no(r.textContent,u,e),o=["children",u]):typeof u=="number"&&r.textContent!==""+u&&(l.suppressHydrationWarning!==!0&&no(r.textContent,u,e),o=["children",""+u]):v.hasOwnProperty(i)&&u!=null&&i==="onScroll"&&Le("scroll",r)}switch(n){case"input":mt(r),Dt(r,l,!0);break;case"textarea":mt(r),En(r);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(r.onclick=ro)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=sn(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[Nt]=t,e[vr]=r,eu(e,t,!1,!1),t.stateNode=e;e:{switch(i=Ko(n,r),n){case"dialog":Le("cancel",e),Le("close",e),o=r;break;case"iframe":case"object":case"embed":Le("load",e),o=r;break;case"video":case"audio":for(o=0;o<hr.length;o++)Le(hr[o],e);o=r;break;case"source":Le("error",e),o=r;break;case"img":case"image":case"link":Le("error",e),Le("load",e),o=r;break;case"details":Le("toggle",e),o=r;break;case"input":ot(e,r),o=$e(e,r),Le("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=M({},r,{value:void 0}),Le("invalid",e);break;case"textarea":Ut(e,r),o=Oe(e,r),Le("invalid",e);break;default:o=r}qo(n,o),u=o;for(l in u)if(u.hasOwnProperty(l)){var d=u[l];l==="style"?$i(e,d):l==="dangerouslySetInnerHTML"?(d=d?d.__html:void 0,d!=null&&Wi(e,d)):l==="children"?typeof d=="string"?(n!=="textarea"||d!=="")&&Qn(e,d):typeof d=="number"&&Qn(e,""+d):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(v.hasOwnProperty(l)?d!=null&&l==="onScroll"&&Le("scroll",e):d!=null&&O(e,l,d,i))}switch(n){case"input":mt(e),Dt(e,r,!1);break;case"textarea":mt(e),En(e);break;case"option":r.value!=null&&e.setAttribute("value",""+he(r.value));break;case"select":e.multiple=!!r.multiple,l=r.value,l!=null?Ct(e,!!r.multiple,l,!1):r.defaultValue!=null&&Ct(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=ro)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ke(t),null;case 6:if(e&&t.stateNode!=null)nu(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(s(166));if(n=mn(kr.current),mn(_t.current),co(t)){if(r=t.stateNode,n=t.memoizedProps,r[Nt]=t,(l=r.nodeValue!==n)&&(e=it,e!==null))switch(e.tag){case 3:no(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&no(r.nodeValue,n,(e.mode&1)!==0)}l&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Nt]=t,t.stateNode=r}return Ke(t),null;case 13:if(Ne(Ae),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(_e&&at!==null&&(t.mode&1)!==0&&(t.flags&128)===0)ls(),bn(),t.flags|=98560,l=!1;else if(l=co(t),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(s(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Nt]=t}else bn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ke(t),l=!1}else wt!==null&&(Ri(wt),wt=null),l=!0;if(!l)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Ae.current&1)!==0?Ie===0&&(Ie=3):Ni())),t.updateQueue!==null&&(t.flags|=4),Ke(t),null);case 4:return Hn(),pi(e,t),e===null&&mr(t.stateNode.containerInfo),Ke(t),null;case 10:return Bl(t.type._context),Ke(t),null;case 17:return Ze(t.type)&&lo(),Ke(t),null;case 19:if(Ne(Ae),l=t.memoizedState,l===null)return Ke(t),null;if(r=(t.flags&128)!==0,i=l.rendering,i===null)if(r)Nr(l,!1);else{if(Ie!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=vo(e),i!==null){for(t.flags|=128,Nr(l,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)l=n,e=r,l.flags&=14680066,i=l.alternate,i===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=i.childLanes,l.lanes=i.lanes,l.child=i.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=i.memoizedProps,l.memoizedState=i.memoizedState,l.updateQueue=i.updateQueue,l.type=i.type,e=i.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return Re(Ae,Ae.current&1|2),t.child}e=e.sibling}l.tail!==null&&Me()>Vn&&(t.flags|=128,r=!0,Nr(l,!1),t.lanes=4194304)}else{if(!r)if(e=vo(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Nr(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!_e)return Ke(t),null}else 2*Me()-l.renderingStartTime>Vn&&n!==1073741824&&(t.flags|=128,r=!0,Nr(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(n=l.last,n!==null?n.sibling=i:t.child=i,l.last=i)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=Me(),t.sibling=null,n=Ae.current,Re(Ae,r?n&1|2:n&1),t):(Ke(t),null);case 22:case 23:return Li(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(st&1073741824)!==0&&(Ke(t),t.subtreeFlags&6&&(t.flags|=8192)):Ke(t),null;case 24:return null;case 25:return null}throw Error(s(156,t.tag))}function bf(e,t){switch(Fl(t),t.tag){case 1:return Ze(t.type)&&lo(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Hn(),Ne(Je),Ne(Ve),Kl(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Vl(t),null;case 13:if(Ne(Ae),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));bn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ne(Ae),null;case 4:return Hn(),null;case 10:return Bl(t.type._context),null;case 22:case 23:return Li(),null;case 24:return null;default:return null}}var Lo=!1,Qe=!1,Df=typeof WeakSet=="function"?WeakSet:Set,B=null;function Gn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Pe(e,t,r)}else n.current=null}function hi(e,t,n){try{n()}catch(r){Pe(e,t,r)}}var ru=!1;function Uf(e,t){if(Ll=$r,e=Fa(),yl(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{n.nodeType,l.nodeType}catch{n=null;break e}var i=0,u=-1,d=-1,k=0,T=0,P=e,A=null;t:for(;;){for(var b;P!==n||o!==0&&P.nodeType!==3||(u=i+o),P!==l||r!==0&&P.nodeType!==3||(d=i+r),P.nodeType===3&&(i+=P.nodeValue.length),(b=P.firstChild)!==null;)A=P,P=b;for(;;){if(P===e)break t;if(A===n&&++k===o&&(u=i),A===l&&++T===r&&(d=i),(b=P.nextSibling)!==null)break;P=A,A=P.parentNode}P=b}n=u===-1||d===-1?null:{start:u,end:d}}else n=null}n=n||{start:0,end:0}}else n=null;for(Nl={focusedElem:e,selectionRange:n},$r=!1,B=t;B!==null;)if(t=B,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,B=e;else for(;B!==null;){t=B;try{var G=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(G!==null){var $=G.memoizedProps,je=G.memoizedState,y=t.stateNode,h=y.getSnapshotBeforeUpdate(t.elementType===t.type?$:St(t.type,$),je);y.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var w=t.stateNode.containerInfo;w.nodeType===1?w.textContent="":w.nodeType===9&&w.documentElement&&w.removeChild(w.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(s(163))}}catch(z){Pe(t,t.return,z)}if(e=t.sibling,e!==null){e.return=t.return,B=e;break}B=t.return}return G=ru,ru=!1,G}function _r(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var l=o.destroy;o.destroy=void 0,l!==void 0&&hi(t,n,l)}o=o.next}while(o!==r)}}function No(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function mi(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function ou(e){var t=e.alternate;t!==null&&(e.alternate=null,ou(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Nt],delete t[vr],delete t[Pl],delete t[kf],delete t[Ef])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function lu(e){return e.tag===5||e.tag===3||e.tag===4}function iu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||lu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function gi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ro));else if(r!==4&&(e=e.child,e!==null))for(gi(e,t,n),e=e.sibling;e!==null;)gi(e,t,n),e=e.sibling}function vi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(vi(e,t,n),e=e.sibling;e!==null;)vi(e,t,n),e=e.sibling}var He=null,xt=!1;function Zt(e,t,n){for(n=n.child;n!==null;)au(e,t,n),n=n.sibling}function au(e,t,n){if(Lt&&typeof Lt.onCommitFiberUnmount=="function")try{Lt.onCommitFiberUnmount(Dr,n)}catch{}switch(n.tag){case 5:Qe||Gn(n,t);case 6:var r=He,o=xt;He=null,Zt(e,t,n),He=r,xt=o,He!==null&&(xt?(e=He,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):He.removeChild(n.stateNode));break;case 18:He!==null&&(xt?(e=He,n=n.stateNode,e.nodeType===8?Tl(e.parentNode,n):e.nodeType===1&&Tl(e,n),ir(e)):Tl(He,n.stateNode));break;case 4:r=He,o=xt,He=n.stateNode.containerInfo,xt=!0,Zt(e,t,n),He=r,xt=o;break;case 0:case 11:case 14:case 15:if(!Qe&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var l=o,i=l.destroy;l=l.tag,i!==void 0&&((l&2)!==0||(l&4)!==0)&&hi(n,t,i),o=o.next}while(o!==r)}Zt(e,t,n);break;case 1:if(!Qe&&(Gn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(u){Pe(n,t,u)}Zt(e,t,n);break;case 21:Zt(e,t,n);break;case 22:n.mode&1?(Qe=(r=Qe)||n.memoizedState!==null,Zt(e,t,n),Qe=r):Zt(e,t,n);break;default:Zt(e,t,n)}}function su(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Df),t.forEach(function(r){var o=Qf.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function kt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var l=e,i=t,u=i;e:for(;u!==null;){switch(u.tag){case 5:He=u.stateNode,xt=!1;break e;case 3:He=u.stateNode.containerInfo,xt=!0;break e;case 4:He=u.stateNode.containerInfo,xt=!0;break e}u=u.return}if(He===null)throw Error(s(160));au(l,i,o),He=null,xt=!1;var d=o.alternate;d!==null&&(d.return=null),o.return=null}catch(k){Pe(o,t,k)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)uu(t,e),t=t.sibling}function uu(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(kt(t,e),Tt(e),r&4){try{_r(3,e,e.return),No(3,e)}catch($){Pe(e,e.return,$)}try{_r(5,e,e.return)}catch($){Pe(e,e.return,$)}}break;case 1:kt(t,e),Tt(e),r&512&&n!==null&&Gn(n,n.return);break;case 5:if(kt(t,e),Tt(e),r&512&&n!==null&&Gn(n,n.return),e.flags&32){var o=e.stateNode;try{Qn(o,"")}catch($){Pe(e,e.return,$)}}if(r&4&&(o=e.stateNode,o!=null)){var l=e.memoizedProps,i=n!==null?n.memoizedProps:l,u=e.type,d=e.updateQueue;if(e.updateQueue=null,d!==null)try{u==="input"&&l.type==="radio"&&l.name!=null&&kn(o,l),Ko(u,i);var k=Ko(u,l);for(i=0;i<d.length;i+=2){var T=d[i],P=d[i+1];T==="style"?$i(o,P):T==="dangerouslySetInnerHTML"?Wi(o,P):T==="children"?Qn(o,P):O(o,T,P,k)}switch(u){case"input":Rt(o,l);break;case"textarea":Kn(o,l);break;case"select":var A=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!l.multiple;var b=l.value;b!=null?Ct(o,!!l.multiple,b,!1):A!==!!l.multiple&&(l.defaultValue!=null?Ct(o,!!l.multiple,l.defaultValue,!0):Ct(o,!!l.multiple,l.multiple?[]:"",!1))}o[vr]=l}catch($){Pe(e,e.return,$)}}break;case 6:if(kt(t,e),Tt(e),r&4){if(e.stateNode===null)throw Error(s(162));o=e.stateNode,l=e.memoizedProps;try{o.nodeValue=l}catch($){Pe(e,e.return,$)}}break;case 3:if(kt(t,e),Tt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{ir(t.containerInfo)}catch($){Pe(e,e.return,$)}break;case 4:kt(t,e),Tt(e);break;case 13:kt(t,e),Tt(e),o=e.child,o.flags&8192&&(l=o.memoizedState!==null,o.stateNode.isHidden=l,!l||o.alternate!==null&&o.alternate.memoizedState!==null||(Si=Me())),r&4&&su(e);break;case 22:if(T=n!==null&&n.memoizedState!==null,e.mode&1?(Qe=(k=Qe)||T,kt(t,e),Qe=k):kt(t,e),Tt(e),r&8192){if(k=e.memoizedState!==null,(e.stateNode.isHidden=k)&&!T&&(e.mode&1)!==0)for(B=e,T=e.child;T!==null;){for(P=B=T;B!==null;){switch(A=B,b=A.child,A.tag){case 0:case 11:case 14:case 15:_r(4,A,A.return);break;case 1:Gn(A,A.return);var G=A.stateNode;if(typeof G.componentWillUnmount=="function"){r=A,n=A.return;try{t=r,G.props=t.memoizedProps,G.state=t.memoizedState,G.componentWillUnmount()}catch($){Pe(r,n,$)}}break;case 5:Gn(A,A.return);break;case 22:if(A.memoizedState!==null){du(P);continue}}b!==null?(b.return=A,B=b):du(P)}T=T.sibling}e:for(T=null,P=e;;){if(P.tag===5){if(T===null){T=P;try{o=P.stateNode,k?(l=o.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(u=P.stateNode,d=P.memoizedProps.style,i=d!=null&&d.hasOwnProperty("display")?d.display:null,u.style.display=Gi("display",i))}catch($){Pe(e,e.return,$)}}}else if(P.tag===6){if(T===null)try{P.stateNode.nodeValue=k?"":P.memoizedProps}catch($){Pe(e,e.return,$)}}else if((P.tag!==22&&P.tag!==23||P.memoizedState===null||P===e)&&P.child!==null){P.child.return=P,P=P.child;continue}if(P===e)break e;for(;P.sibling===null;){if(P.return===null||P.return===e)break e;T===P&&(T=null),P=P.return}T===P&&(T=null),P.sibling.return=P.return,P=P.sibling}}break;case 19:kt(t,e),Tt(e),r&4&&su(e);break;case 21:break;default:kt(t,e),Tt(e)}}function Tt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(lu(n)){var r=n;break e}n=n.return}throw Error(s(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(Qn(o,""),r.flags&=-33);var l=iu(e);vi(e,l,o);break;case 3:case 4:var i=r.stateNode.containerInfo,u=iu(e);gi(e,u,i);break;default:throw Error(s(161))}}catch(d){Pe(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Bf(e,t,n){B=e,cu(e)}function cu(e,t,n){for(var r=(e.mode&1)!==0;B!==null;){var o=B,l=o.child;if(o.tag===22&&r){var i=o.memoizedState!==null||Lo;if(!i){var u=o.alternate,d=u!==null&&u.memoizedState!==null||Qe;u=Lo;var k=Qe;if(Lo=i,(Qe=d)&&!k)for(B=o;B!==null;)i=B,d=i.child,i.tag===22&&i.memoizedState!==null?pu(o):d!==null?(d.return=i,B=d):pu(o);for(;l!==null;)B=l,cu(l),l=l.sibling;B=o,Lo=u,Qe=k}fu(e)}else(o.subtreeFlags&8772)!==0&&l!==null?(l.return=o,B=l):fu(e)}}function fu(e){for(;B!==null;){var t=B;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Qe||No(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Qe)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:St(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&ds(t,l,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}ds(t,i,n)}break;case 5:var u=t.stateNode;if(n===null&&t.flags&4){n=u;var d=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":d.autoFocus&&n.focus();break;case"img":d.src&&(n.src=d.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var k=t.alternate;if(k!==null){var T=k.memoizedState;if(T!==null){var P=T.dehydrated;P!==null&&ir(P)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(s(163))}Qe||t.flags&512&&mi(t)}catch(A){Pe(t,t.return,A)}}if(t===e){B=null;break}if(n=t.sibling,n!==null){n.return=t.return,B=n;break}B=t.return}}function du(e){for(;B!==null;){var t=B;if(t===e){B=null;break}var n=t.sibling;if(n!==null){n.return=t.return,B=n;break}B=t.return}}function pu(e){for(;B!==null;){var t=B;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{No(4,t)}catch(d){Pe(t,n,d)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(d){Pe(t,o,d)}}var l=t.return;try{mi(t)}catch(d){Pe(t,l,d)}break;case 5:var i=t.return;try{mi(t)}catch(d){Pe(t,i,d)}}}catch(d){Pe(t,t.return,d)}if(t===e){B=null;break}var u=t.sibling;if(u!==null){u.return=t.return,B=u;break}B=t.return}}var Hf=Math.ceil,_o=te.ReactCurrentDispatcher,yi=te.ReactCurrentOwner,pt=te.ReactCurrentBatchConfig,pe=0,De=null,ze=null,We=0,st=0,$n=Kt(0),Ie=0,Ar=null,vn=0,Ao=0,wi=0,Tr=null,tt=null,Si=0,Vn=1/0,bt=null,To=!1,xi=null,en=null,Po=!1,tn=null,Mo=0,Pr=0,ki=null,jo=-1,zo=0;function Xe(){return(pe&6)!==0?Me():jo!==-1?jo:jo=Me()}function nn(e){return(e.mode&1)===0?1:(pe&2)!==0&&We!==0?We&-We:Cf.transition!==null?(zo===0&&(zo=ia()),zo):(e=Se,e!==0||(e=window.event,e=e===void 0?16:ma(e.type)),e)}function Et(e,t,n,r){if(50<Pr)throw Pr=0,ki=null,Error(s(185));tr(e,n,r),((pe&2)===0||e!==De)&&(e===De&&((pe&2)===0&&(Ao|=n),Ie===4&&rn(e,We)),nt(e,r),n===1&&pe===0&&(t.mode&1)===0&&(Vn=Me()+500,ao&&Yt()))}function nt(e,t){var n=e.callbackNode;Rc(e,t);var r=Hr(e,e===De?We:0);if(r===0)n!==null&&ra(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&ra(n),t===1)e.tag===0?Rf(mu.bind(null,e)):es(mu.bind(null,e)),Sf(function(){(pe&6)===0&&Yt()}),n=null;else{switch(aa(r)){case 1:n=tl;break;case 4:n=oa;break;case 16:n=br;break;case 536870912:n=la;break;default:n=br}n=Eu(n,hu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function hu(e,t){if(jo=-1,zo=0,(pe&6)!==0)throw Error(s(327));var n=e.callbackNode;if(qn()&&e.callbackNode!==n)return null;var r=Hr(e,e===De?We:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Fo(e,r);else{t=r;var o=pe;pe|=2;var l=vu();(De!==e||We!==t)&&(bt=null,Vn=Me()+500,wn(e,t));do try{$f();break}catch(u){gu(e,u)}while(!0);Ul(),_o.current=l,pe=o,ze!==null?t=0:(De=null,We=0,t=Ie)}if(t!==0){if(t===2&&(o=nl(e),o!==0&&(r=o,t=Ei(e,o))),t===1)throw n=Ar,wn(e,0),rn(e,r),nt(e,Me()),n;if(t===6)rn(e,r);else{if(o=e.current.alternate,(r&30)===0&&!Wf(o)&&(t=Fo(e,r),t===2&&(l=nl(e),l!==0&&(r=l,t=Ei(e,l))),t===1))throw n=Ar,wn(e,0),rn(e,r),nt(e,Me()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(s(345));case 2:Sn(e,tt,bt);break;case 3:if(rn(e,r),(r&130023424)===r&&(t=Si+500-Me(),10<t)){if(Hr(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){Xe(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Al(Sn.bind(null,e,tt,bt),t);break}Sn(e,tt,bt);break;case 4:if(rn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var i=31-vt(r);l=1<<i,i=t[i],i>o&&(o=i),r&=~l}if(r=o,r=Me()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Hf(r/1960))-r,10<r){e.timeoutHandle=Al(Sn.bind(null,e,tt,bt),r);break}Sn(e,tt,bt);break;case 5:Sn(e,tt,bt);break;default:throw Error(s(329))}}}return nt(e,Me()),e.callbackNode===n?hu.bind(null,e):null}function Ei(e,t){var n=Tr;return e.current.memoizedState.isDehydrated&&(wn(e,t).flags|=256),e=Fo(e,t),e!==2&&(t=tt,tt=n,t!==null&&Ri(t)),e}function Ri(e){tt===null?tt=e:tt.push.apply(tt,e)}function Wf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],l=o.getSnapshot;o=o.value;try{if(!yt(l(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function rn(e,t){for(t&=~wi,t&=~Ao,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-vt(t),r=1<<n;e[n]=-1,t&=~r}}function mu(e){if((pe&6)!==0)throw Error(s(327));qn();var t=Hr(e,0);if((t&1)===0)return nt(e,Me()),null;var n=Fo(e,t);if(e.tag!==0&&n===2){var r=nl(e);r!==0&&(t=r,n=Ei(e,r))}if(n===1)throw n=Ar,wn(e,0),rn(e,t),nt(e,Me()),n;if(n===6)throw Error(s(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Sn(e,tt,bt),nt(e,Me()),null}function Ci(e,t){var n=pe;pe|=1;try{return e(t)}finally{pe=n,pe===0&&(Vn=Me()+500,ao&&Yt())}}function yn(e){tn!==null&&tn.tag===0&&(pe&6)===0&&qn();var t=pe;pe|=1;var n=pt.transition,r=Se;try{if(pt.transition=null,Se=1,e)return e()}finally{Se=r,pt.transition=n,pe=t,(pe&6)===0&&Yt()}}function Li(){st=$n.current,Ne($n)}function wn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,wf(n)),ze!==null)for(n=ze.return;n!==null;){var r=n;switch(Fl(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&lo();break;case 3:Hn(),Ne(Je),Ne(Ve),Kl();break;case 5:Vl(r);break;case 4:Hn();break;case 13:Ne(Ae);break;case 19:Ne(Ae);break;case 10:Bl(r.type._context);break;case 22:case 23:Li()}n=n.return}if(De=e,ze=e=on(e.current,null),We=st=t,Ie=0,Ar=null,wi=Ao=vn=0,tt=Tr=null,hn!==null){for(t=0;t<hn.length;t++)if(n=hn[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,l=n.pending;if(l!==null){var i=l.next;l.next=o,r.next=i}n.pending=r}hn=null}return e}function gu(e,t){do{var n=ze;try{if(Ul(),yo.current=ko,wo){for(var r=Te.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}wo=!1}if(gn=0,be=Fe=Te=null,Er=!1,Rr=0,yi.current=null,n===null||n.return===null){Ie=1,Ar=t,ze=null;break}e:{var l=e,i=n.return,u=n,d=t;if(t=We,u.flags|=32768,d!==null&&typeof d=="object"&&typeof d.then=="function"){var k=d,T=u,P=T.tag;if((T.mode&1)===0&&(P===0||P===11||P===15)){var A=T.alternate;A?(T.updateQueue=A.updateQueue,T.memoizedState=A.memoizedState,T.lanes=A.lanes):(T.updateQueue=null,T.memoizedState=null)}var b=Bs(i);if(b!==null){b.flags&=-257,Hs(b,i,u,l,t),b.mode&1&&Us(l,k,t),t=b,d=k;var G=t.updateQueue;if(G===null){var $=new Set;$.add(d),t.updateQueue=$}else G.add(d);break e}else{if((t&1)===0){Us(l,k,t),Ni();break e}d=Error(s(426))}}else if(_e&&u.mode&1){var je=Bs(i);if(je!==null){(je.flags&65536)===0&&(je.flags|=256),Hs(je,i,u,l,t),bl(Wn(d,u));break e}}l=d=Wn(d,u),Ie!==4&&(Ie=2),Tr===null?Tr=[l]:Tr.push(l),l=i;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var y=bs(l,d,t);fs(l,y);break e;case 1:u=d;var h=l.type,w=l.stateNode;if((l.flags&128)===0&&(typeof h.getDerivedStateFromError=="function"||w!==null&&typeof w.componentDidCatch=="function"&&(en===null||!en.has(w)))){l.flags|=65536,t&=-t,l.lanes|=t;var z=Ds(l,u,t);fs(l,z);break e}}l=l.return}while(l!==null)}wu(n)}catch(q){t=q,ze===n&&n!==null&&(ze=n=n.return);continue}break}while(!0)}function vu(){var e=_o.current;return _o.current=ko,e===null?ko:e}function Ni(){(Ie===0||Ie===3||Ie===2)&&(Ie=4),De===null||(vn&268435455)===0&&(Ao&268435455)===0||rn(De,We)}function Fo(e,t){var n=pe;pe|=2;var r=vu();(De!==e||We!==t)&&(bt=null,wn(e,t));do try{Gf();break}catch(o){gu(e,o)}while(!0);if(Ul(),pe=n,_o.current=r,ze!==null)throw Error(s(261));return De=null,We=0,Ie}function Gf(){for(;ze!==null;)yu(ze)}function $f(){for(;ze!==null&&!mc();)yu(ze)}function yu(e){var t=ku(e.alternate,e,st);e.memoizedProps=e.pendingProps,t===null?wu(e):ze=t,yi.current=null}function wu(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=Of(n,t,st),n!==null){ze=n;return}}else{if(n=bf(n,t),n!==null){n.flags&=32767,ze=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ie=6,ze=null;return}}if(t=t.sibling,t!==null){ze=t;return}ze=t=e}while(t!==null);Ie===0&&(Ie=5)}function Sn(e,t,n){var r=Se,o=pt.transition;try{pt.transition=null,Se=1,Vf(e,t,n,r)}finally{pt.transition=o,Se=r}return null}function Vf(e,t,n,r){do qn();while(tn!==null);if((pe&6)!==0)throw Error(s(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(s(177));e.callbackNode=null,e.callbackPriority=0;var l=n.lanes|n.childLanes;if(Cc(e,l),e===De&&(ze=De=null,We=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Po||(Po=!0,Eu(br,function(){return qn(),null})),l=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||l){l=pt.transition,pt.transition=null;var i=Se;Se=1;var u=pe;pe|=4,yi.current=null,Uf(e,n),uu(n,e),df(Nl),$r=!!Ll,Nl=Ll=null,e.current=n,Bf(n),gc(),pe=u,Se=i,pt.transition=l}else e.current=n;if(Po&&(Po=!1,tn=e,Mo=o),l=e.pendingLanes,l===0&&(en=null),wc(n.stateNode),nt(e,Me()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(To)throw To=!1,e=xi,xi=null,e;return(Mo&1)!==0&&e.tag!==0&&qn(),l=e.pendingLanes,(l&1)!==0?e===ki?Pr++:(Pr=0,ki=e):Pr=0,Yt(),null}function qn(){if(tn!==null){var e=aa(Mo),t=pt.transition,n=Se;try{if(pt.transition=null,Se=16>e?16:e,tn===null)var r=!1;else{if(e=tn,tn=null,Mo=0,(pe&6)!==0)throw Error(s(331));var o=pe;for(pe|=4,B=e.current;B!==null;){var l=B,i=l.child;if((B.flags&16)!==0){var u=l.deletions;if(u!==null){for(var d=0;d<u.length;d++){var k=u[d];for(B=k;B!==null;){var T=B;switch(T.tag){case 0:case 11:case 15:_r(8,T,l)}var P=T.child;if(P!==null)P.return=T,B=P;else for(;B!==null;){T=B;var A=T.sibling,b=T.return;if(ou(T),T===k){B=null;break}if(A!==null){A.return=b,B=A;break}B=b}}}var G=l.alternate;if(G!==null){var $=G.child;if($!==null){G.child=null;do{var je=$.sibling;$.sibling=null,$=je}while($!==null)}}B=l}}if((l.subtreeFlags&2064)!==0&&i!==null)i.return=l,B=i;else e:for(;B!==null;){if(l=B,(l.flags&2048)!==0)switch(l.tag){case 0:case 11:case 15:_r(9,l,l.return)}var y=l.sibling;if(y!==null){y.return=l.return,B=y;break e}B=l.return}}var h=e.current;for(B=h;B!==null;){i=B;var w=i.child;if((i.subtreeFlags&2064)!==0&&w!==null)w.return=i,B=w;else e:for(i=h;B!==null;){if(u=B,(u.flags&2048)!==0)try{switch(u.tag){case 0:case 11:case 15:No(9,u)}}catch(q){Pe(u,u.return,q)}if(u===i){B=null;break e}var z=u.sibling;if(z!==null){z.return=u.return,B=z;break e}B=u.return}}if(pe=o,Yt(),Lt&&typeof Lt.onPostCommitFiberRoot=="function")try{Lt.onPostCommitFiberRoot(Dr,e)}catch{}r=!0}return r}finally{Se=n,pt.transition=t}}return!1}function Su(e,t,n){t=Wn(n,t),t=bs(e,t,1),e=Jt(e,t,1),t=Xe(),e!==null&&(tr(e,1,t),nt(e,t))}function Pe(e,t,n){if(e.tag===3)Su(e,e,n);else for(;t!==null;){if(t.tag===3){Su(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(en===null||!en.has(r))){e=Wn(n,e),e=Ds(t,e,1),t=Jt(t,e,1),e=Xe(),t!==null&&(tr(t,1,e),nt(t,e));break}}t=t.return}}function qf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Xe(),e.pingedLanes|=e.suspendedLanes&n,De===e&&(We&n)===n&&(Ie===4||Ie===3&&(We&130023424)===We&&500>Me()-Si?wn(e,0):wi|=n),nt(e,t)}function xu(e,t){t===0&&((e.mode&1)===0?t=1:(t=Br,Br<<=1,(Br&130023424)===0&&(Br=4194304)));var n=Xe();e=Ft(e,t),e!==null&&(tr(e,t,n),nt(e,n))}function Kf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),xu(e,n)}function Qf(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(s(314))}r!==null&&r.delete(t),xu(e,n)}var ku;ku=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Je.current)et=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return et=!1,If(e,t,n);et=(e.flags&131072)!==0}else et=!1,_e&&(t.flags&1048576)!==0&&ts(t,uo,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Co(e,t),e=t.pendingProps;var o=Fn(t,Ve.current);Bn(t,n),o=Xl(null,t,r,e,o,n);var l=Jl();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ze(r)?(l=!0,io(t)):l=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Gl(t),o.updater=Eo,t.stateNode=o,o._reactInternals=t,oi(t,r,e,n),t=si(null,t,r,!0,l,n)):(t.tag=0,_e&&l&&zl(t),Ye(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Co(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=Xf(r),e=St(r,e),o){case 0:t=ai(null,t,r,e,n);break e;case 1:t=Ks(null,t,r,e,n);break e;case 11:t=Ws(null,t,r,e,n);break e;case 14:t=Gs(null,t,r,St(r.type,e),n);break e}throw Error(s(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:St(r,o),ai(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:St(r,o),Ks(e,t,r,o,n);case 3:e:{if(Qs(t),e===null)throw Error(s(387));r=t.pendingProps,l=t.memoizedState,o=l.element,cs(e,t),go(t,r,null,n);var i=t.memoizedState;if(r=i.element,l.isDehydrated)if(l={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){o=Wn(Error(s(423)),t),t=Ys(e,t,r,n,o);break e}else if(r!==o){o=Wn(Error(s(424)),t),t=Ys(e,t,r,n,o);break e}else for(at=qt(t.stateNode.containerInfo.firstChild),it=t,_e=!0,wt=null,n=ss(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(bn(),r===o){t=Ot(e,t,n);break e}Ye(e,t,r,n)}t=t.child}return t;case 5:return ps(t),e===null&&Ol(t),r=t.type,o=t.pendingProps,l=e!==null?e.memoizedProps:null,i=o.children,_l(r,o)?i=null:l!==null&&_l(r,l)&&(t.flags|=32),qs(e,t),Ye(e,t,i,n),t.child;case 6:return e===null&&Ol(t),null;case 13:return Xs(e,t,n);case 4:return $l(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Dn(t,null,r,n):Ye(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:St(r,o),Ws(e,t,r,o,n);case 7:return Ye(e,t,t.pendingProps,n),t.child;case 8:return Ye(e,t,t.pendingProps.children,n),t.child;case 12:return Ye(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,l=t.memoizedProps,i=o.value,Re(po,r._currentValue),r._currentValue=i,l!==null)if(yt(l.value,i)){if(l.children===o.children&&!Je.current){t=Ot(e,t,n);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var u=l.dependencies;if(u!==null){i=l.child;for(var d=u.firstContext;d!==null;){if(d.context===r){if(l.tag===1){d=It(-1,n&-n),d.tag=2;var k=l.updateQueue;if(k!==null){k=k.shared;var T=k.pending;T===null?d.next=d:(d.next=T.next,T.next=d),k.pending=d}}l.lanes|=n,d=l.alternate,d!==null&&(d.lanes|=n),Hl(l.return,n,t),u.lanes|=n;break}d=d.next}}else if(l.tag===10)i=l.type===t.type?null:l.child;else if(l.tag===18){if(i=l.return,i===null)throw Error(s(341));i.lanes|=n,u=i.alternate,u!==null&&(u.lanes|=n),Hl(i,n,t),i=l.sibling}else i=l.child;if(i!==null)i.return=l;else for(i=l;i!==null;){if(i===t){i=null;break}if(l=i.sibling,l!==null){l.return=i.return,i=l;break}i=i.return}l=i}Ye(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,Bn(t,n),o=ft(o),r=r(o),t.flags|=1,Ye(e,t,r,n),t.child;case 14:return r=t.type,o=St(r,t.pendingProps),o=St(r.type,o),Gs(e,t,r,o,n);case 15:return $s(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:St(r,o),Co(e,t),t.tag=1,Ze(r)?(e=!0,io(t)):e=!1,Bn(t,n),Is(t,r,o),oi(t,r,o,n),si(null,t,r,!0,e,n);case 19:return Zs(e,t,n);case 22:return Vs(e,t,n)}throw Error(s(156,t.tag))};function Eu(e,t){return na(e,t)}function Yf(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ht(e,t,n,r){return new Yf(e,t,n,r)}function _i(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Xf(e){if(typeof e=="function")return _i(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ae)return 11;if(e===de)return 14}return 2}function on(e,t){var n=e.alternate;return n===null?(n=ht(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Io(e,t,n,r,o,l){var i=2;if(r=e,typeof e=="function")_i(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case oe:return xn(n.children,o,l,t);case K:i=8,o|=8;break;case ie:return e=ht(12,n,t,o|2),e.elementType=ie,e.lanes=l,e;case re:return e=ht(13,n,t,o),e.elementType=re,e.lanes=l,e;case ue:return e=ht(19,n,t,o),e.elementType=ue,e.lanes=l,e;case le:return Oo(n,o,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ge:i=10;break e;case Ce:i=9;break e;case ae:i=11;break e;case de:i=14;break e;case ce:i=16,r=null;break e}throw Error(s(130,e==null?e:typeof e,""))}return t=ht(i,n,t,o),t.elementType=e,t.type=r,t.lanes=l,t}function xn(e,t,n,r){return e=ht(7,e,r,t),e.lanes=n,e}function Oo(e,t,n,r){return e=ht(22,e,r,t),e.elementType=le,e.lanes=n,e.stateNode={isHidden:!1},e}function Ai(e,t,n){return e=ht(6,e,null,t),e.lanes=n,e}function Ti(e,t,n){return t=ht(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Jf(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=rl(0),this.expirationTimes=rl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rl(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Pi(e,t,n,r,o,l,i,u,d){return e=new Jf(e,t,n,u,d),t===1?(t=1,l===!0&&(t|=8)):t=0,l=ht(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Gl(l),e}function Zf(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ne,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Ru(e){if(!e)return Qt;e=e._reactInternals;e:{if(un(e)!==e||e.tag!==1)throw Error(s(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ze(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(s(171))}if(e.tag===1){var n=e.type;if(Ze(n))return Ja(e,n,t)}return t}function Cu(e,t,n,r,o,l,i,u,d){return e=Pi(n,r,!0,e,o,l,i,u,d),e.context=Ru(null),n=e.current,r=Xe(),o=nn(n),l=It(r,o),l.callback=t??null,Jt(n,l,o),e.current.lanes=o,tr(e,o,r),nt(e,r),e}function bo(e,t,n,r){var o=t.current,l=Xe(),i=nn(o);return n=Ru(n),t.context===null?t.context=n:t.pendingContext=n,t=It(l,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Jt(o,t,i),e!==null&&(Et(e,o,i,l),mo(e,o,i)),i}function Do(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Lu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Mi(e,t){Lu(e,t),(e=e.alternate)&&Lu(e,t)}function ed(){return null}var Nu=typeof reportError=="function"?reportError:function(e){console.error(e)};function ji(e){this._internalRoot=e}Uo.prototype.render=ji.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));bo(e,t,null,null)},Uo.prototype.unmount=ji.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;yn(function(){bo(null,e,null,null)}),t[Pt]=null}};function Uo(e){this._internalRoot=e}Uo.prototype.unstable_scheduleHydration=function(e){if(e){var t=ca();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Gt.length&&t!==0&&t<Gt[n].priority;n++);Gt.splice(n,0,e),n===0&&pa(e)}};function zi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Bo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function _u(){}function td(e,t,n,r,o){if(o){if(typeof r=="function"){var l=r;r=function(){var k=Do(i);l.call(k)}}var i=Cu(t,r,e,0,null,!1,!1,"",_u);return e._reactRootContainer=i,e[Pt]=i.current,mr(e.nodeType===8?e.parentNode:e),yn(),i}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var u=r;r=function(){var k=Do(d);u.call(k)}}var d=Pi(e,0,!1,null,null,!1,!1,"",_u);return e._reactRootContainer=d,e[Pt]=d.current,mr(e.nodeType===8?e.parentNode:e),yn(function(){bo(t,d,n,r)}),d}function Ho(e,t,n,r,o){var l=n._reactRootContainer;if(l){var i=l;if(typeof o=="function"){var u=o;o=function(){var d=Do(i);u.call(d)}}bo(t,i,e,o)}else i=td(n,t,e,o,r);return Do(i)}sa=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=er(t.pendingLanes);n!==0&&(ol(t,n|1),nt(t,Me()),(pe&6)===0&&(Vn=Me()+500,Yt()))}break;case 13:yn(function(){var r=Ft(e,1);if(r!==null){var o=Xe();Et(r,e,1,o)}}),Mi(e,1)}},ll=function(e){if(e.tag===13){var t=Ft(e,134217728);if(t!==null){var n=Xe();Et(t,e,134217728,n)}Mi(e,134217728)}},ua=function(e){if(e.tag===13){var t=nn(e),n=Ft(e,t);if(n!==null){var r=Xe();Et(n,e,t,r)}Mi(e,t)}},ca=function(){return Se},fa=function(e,t){var n=Se;try{return Se=e,t()}finally{Se=n}},Xo=function(e,t,n){switch(t){case"input":if(Rt(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=oo(r);if(!o)throw Error(s(90));Q(r),Rt(r,o)}}}break;case"textarea":Kn(e,n);break;case"select":t=n.value,t!=null&&Ct(e,!!n.multiple,t,!1)}},Qi=Ci,Yi=yn;var nd={usingClientEntryPoint:!1,Events:[yr,jn,oo,qi,Ki,Ci]},Mr={findFiberByHostInstance:cn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},rd={bundleType:Mr.bundleType,version:Mr.version,rendererPackageName:Mr.rendererPackageName,rendererConfig:Mr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:te.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=ea(e),e===null?null:e.stateNode},findFiberByHostInstance:Mr.findFiberByHostInstance||ed,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wo.isDisabled&&Wo.supportsFiber)try{Dr=Wo.inject(rd),Lt=Wo}catch{}}return rt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=nd,rt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!zi(t))throw Error(s(200));return Zf(e,t,null,n)},rt.createRoot=function(e,t){if(!zi(e))throw Error(s(299));var n=!1,r="",o=Nu;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Pi(e,1,!1,null,null,n,!1,r,o),e[Pt]=t.current,mr(e.nodeType===8?e.parentNode:e),new ji(t)},rt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=ea(t),e=e===null?null:e.stateNode,e},rt.flushSync=function(e){return yn(e)},rt.hydrate=function(e,t,n){if(!Bo(t))throw Error(s(200));return Ho(null,e,t,!0,n)},rt.hydrateRoot=function(e,t,n){if(!zi(e))throw Error(s(405));var r=n!=null&&n.hydratedSources||null,o=!1,l="",i=Nu;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=Cu(t,null,e,1,n??null,o,!1,l,i),e[Pt]=t.current,mr(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new Uo(t)},rt.render=function(e,t,n){if(!Bo(t))throw Error(s(200));return Ho(null,e,t,!1,n)},rt.unmountComponentAtNode=function(e){if(!Bo(e))throw Error(s(40));return e._reactRootContainer?(yn(function(){Ho(null,null,e,!1,function(){e._reactRootContainer=null,e[Pt]=null})}),!0):!1},rt.unstable_batchedUpdates=Ci,rt.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Bo(n))throw Error(s(200));if(e==null||e._reactInternals===void 0)throw Error(s(38));return Ho(e,t,n,!1,r)},rt.version="18.3.1-next-f1338f8080-20240426",rt}var Iu;function pd(){if(Iu)return Oi.exports;Iu=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(m){console.error(m)}}return a(),Oi.exports=dd(),Oi.exports}var Ou;function hd(){if(Ou)return Go;Ou=1;var a=pd();return Go.createRoot=a.createRoot,Go.hydrateRoot=a.hydrateRoot,Go}var md=hd();async function gd(){try{const a=await fetch("menu.json",{cache:"no-store"});if(!a.ok)throw new Error(`HTTP ${a.status}`);return $o(await a.json())}catch{}try{const a=await fetch("config.xml",{cache:"no-store"});if(!a.ok)throw new Error(`HTTP ${a.status}`);return $o(vd(await a.text()))}catch{}try{return $o(JSON.parse(`{
  "__help": "MENU MAKER: open de app en druk op M (of het potlood-icoon) om alles visueel te bewerken en op te slaan. HANDMATIG: bewerk dit bestand direct (prijzen, namen, secties) en ververs de pagina. Lege velden mag je laten weg. Kleur-stipjes: dot = g (groen) / o (oranje) / r (rood). Kolom: col = 1/2/3 (poster-layout).",
  "profiles": {
    "tv": {
      "id": "tv",
      "layout": "poster",
      "textScale": 1.3,
      "fontFamily": "Poppins",
      "rotationSeconds": 0,
      "background": "smoke",
      "bgSpeed": 3.4,
      "bgGain": 1,
      "showIllustration": true,
      "showMenuButton": false,
      "menuButtonLabel": "",
      "menuButtonColor": "neon",
      "menuButtonSize": 0.7,
      "qrScale": 1,
      "qrTitle": "REVIEW us",
      "footerTextScale": 1,
      "showProductInfo": false,
      "menuFx": true,
      "liquidGlass": false,
      "perfMode": "light",
      "fxGlow": 1,
      "smokeIntensity": 1,
      "calm": false,
      "clouds": "off",
      "cloudSpeed": 1,
      "cloudDensity": 1,
      "cloudTint": "#8fe07a",
      "theme": "dark",
      "xmasWeight": 1,
      "hueShift": 0,
      "saturation": 1
    },
    "ipad": {
      "id": "ipad",
      "layout": "auto",
      "textScale": 1.5,
      "fontFamily": "Poppins",
      "rotationSeconds": 0,
      "background": "smoke",
      "bgSpeed": 4.1,
      "bgGain": 1,
      "showIllustration": true,
      "showMenuButton": true,
      "menuButtonLabel": "",
      "menuButtonColor": "neon",
      "menuButtonSize": 0.7,
      "qrScale": 1,
      "qrTitle": "REVIEW us",
      "footerTextScale": 1,
      "showProductInfo": true,
      "menuFx": true,
      "liquidGlass": false,
      "perfMode": "light",
      "fxGlow": 1,
      "smokeIntensity": 1,
      "calm": false,
      "clouds": "off",
      "cloudSpeed": 1,
      "cloudDensity": 1,
      "cloudTint": "#8fe07a",
      "theme": "dark",
      "xmasWeight": 1,
      "hueShift": 0,
      "saturation": 1
    },
    "mobiel": {
      "id": "mobiel",
      "layout": "auto",
      "textScale": 0.95,
      "fontFamily": "Poppins",
      "rotationSeconds": 0,
      "background": "smoke",
      "bgSpeed": 1.2,
      "bgGain": 1,
      "showIllustration": false,
      "showMenuButton": true,
      "menuButtonLabel": "",
      "menuButtonColor": "neon",
      "menuButtonSize": 0.7,
      "qrScale": 1,
      "qrTitle": "REVIEW us",
      "footerTextScale": 1,
      "showProductInfo": true,
      "menuFx": true,
      "liquidGlass": false,
      "perfMode": "balanced",
      "fxGlow": 1,
      "smokeIntensity": 1,
      "calm": false,
      "clouds": "off",
      "cloudSpeed": 1,
      "cloudDensity": 1,
      "cloudTint": "#8fe07a",
      "theme": "dark",
      "xmasWeight": 1,
      "hueShift": 0,
      "saturation": 1
    }
  },
  "legend": {
    "strains": [
      {
        "name": "Sativa",
        "color": "grn",
        "text": "Uplifting, energizing, and cerebral effects."
      },
      {
        "name": "Indica",
        "color": "red",
        "text": "Relaxing, sedating, and body-centered effects."
      },
      {
        "name": "Hybrid",
        "color": "org",
        "text": "Combination of sativa and indica, offering varied effects based on the dominant strain."
      }
    ],
    "note": "Only pure joints are not mixed with tobacco*"
  },
  "illustrations": {
    "weed": "hand-joint.png",
    "drinks": "",
    "qr": "qr-review.jpg",
    "qrText": "SHARE YOUR EXPERIENCE"
  },
  "footer": {
    "socials": [
      {
        "icon": "instagram",
        "l1": "FOLLOW US",
        "l2": "@HAPPYDAYSAMSTERDAM"
      },
      {
        "icon": "mail",
        "l1": "MEMBERSHIP & QUESTIONS",
        "l2": "HAPPYDAYSMEMBERS@GMAIL.COM"
      }
    ]
  },
  "cards": [
    {
      "id": "menu",
      "label": "Menukaart",
      "type": "weed",
      "legend": true,
      "headerLayout": "default",
      "colWidths": [
        1,
        1,
        1
      ],
      "sections": [
        {
          "name": "WEED",
          "unit": "1.0 GR",
          "col": 1,
          "fontSize": 1,
          "weights": [
            1
          ],
          "items": [
            {
              "name": "ORACLE OCTANE",
              "price": "18.50",
              "dot": "r",
              "sub": "NEW!",
              "trophy": false,
              "flag": "us",
              "group": false
            },
            {
              "name": "SKYWALKER",
              "price": "16.00",
              "dot": "o",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "FRUITY PEBBLES",
              "price": "16.00",
              "dot": "o",
              "sub": "NEW!",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "GLITTER BOMB",
              "price": "15.00",
              "dot": "r",
              "sub": "NEW!",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "KILIMANJARO",
              "price": "13.00",
              "dot": "g",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "CALI KUSH",
              "price": "12.50",
              "dot": "r",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "AMNESIA",
              "price": "11.00",
              "dot": "g",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "ORGANIC GREEN",
              "price": "10.00",
              "dot": "g",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "ZENSATION",
              "price": "10.00",
              "dot": "r",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "ORANGE GLUE",
              "price": "9.50",
              "dot": "o",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "WHITE SHARK",
              "price": "8.50",
              "dot": "r",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "",
              "price": "",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "",
              "price": "",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            }
          ]
        },
        {
          "name": "HASH",
          "unit": "1.0 GR",
          "col": 2,
          "fontSize": 1,
          "weights": [
            1
          ],
          "items": [
            {
              "name": "LAVA CAKE",
              "price": "17.00",
              "dot": "g",
              "sub": "",
              "trophy": true,
              "flag": "",
              "group": false
            },
            {
              "name": "24K",
              "price": "16.00",
              "dot": "r",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "ROYAL",
              "price": "12.00",
              "dot": "r",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "MORROCAN DREAM",
              "price": "11.00",
              "dot": "o",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "CHOCO FUDGE",
              "price": "10.00",
              "dot": "o",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "SUPER POLM",
              "price": "8.50",
              "dot": "r",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "",
              "price": "",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "",
              "price": "",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            }
          ]
        },
        {
          "name": "EDIBLES",
          "unit": "1 PCS. (0,5GR)",
          "col": 2,
          "fontSize": 1,
          "weights": [],
          "items": [
            {
              "name": "GOLDEN MOON",
              "price": "10.00",
              "dot": "r",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "PASTRY COOKIES",
              "price": "9.00",
              "dot": "o",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "BROWNIE",
              "price": "9.00",
              "dot": "o",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "",
              "price": "",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "",
              "price": "",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            }
          ]
        },
        {
          "name": "PRE-ROLLED JOINTS",
          "unit": "1 PCS",
          "col": 3,
          "fontSize": 1,
          "weights": [],
          "items": [
            {
              "name": "PURE JOINT",
              "price": "11.00",
              "dot": "g",
              "sub": "",
              "trophy": true,
              "flag": "",
              "group": false
            },
            {
              "name": "PURE JOINT",
              "price": "9.00",
              "dot": "r",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "KUSH JOINT",
              "price": "5.50",
              "dot": "r",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "AMNESIA JOINT",
              "price": "5.50",
              "dot": "g",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "CHOCO FUDGE JOINT",
              "price": "5.50",
              "dot": "o",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "SUPER POLM JOINT",
              "price": "5.00",
              "dot": "r",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "ZENSATION JOINT",
              "price": "4.50",
              "dot": "r",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "",
              "price": "",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "",
              "price": "",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            }
          ]
        }
      ]
    },
    {
      "id": "drinks",
      "label": "Drankenkaart",
      "type": "drinks",
      "legend": false,
      "headerLayout": "centered",
      "colWidths": [
        1,
        1,
        1
      ],
      "footer": {
        "socials": [
          {
            "icon": "instagram",
            "l1": "FOLLOW US",
            "l2": "@HAPPYDAYSAMSTERDAM"
          },
          {
            "icon": "mail",
            "l1": "MEMBERSHIP & QUESTIONS",
            "l2": "HAPPYDAYSMEMBERS@GMAIL.COM"
          }
        ]
      },
      "sections": [
        {
          "name": "JUICES",
          "unit": "",
          "col": 3,
          "fontSize": 1,
          "weights": [],
          "items": [
            {
              "name": "TROPICAL",
              "price": "3.00",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "POMEGRANATE",
              "price": "3.00",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "MANGO",
              "price": "3.00",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "APPLE",
              "price": "3.00",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "APPLE-PEAR",
              "price": "3.00",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "APPLE-GINGER",
              "price": "3.00",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "STRAWBERRY",
              "price": "3.00",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "",
              "price": "",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "",
              "price": "",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            }
          ]
        },
        {
          "name": "SNACKS",
          "unit": "",
          "col": 3,
          "fontSize": 1,
          "weights": [],
          "items": [
            {
              "name": "PRINGLES CHIPS",
              "price": "2.50",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "DUTCH COOKIES",
              "price": "2.25",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "CANDY BARS",
              "price": "2.00",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "",
              "price": "",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "",
              "price": "",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            }
          ]
        },
        {
          "name": "COLD DRINKS",
          "unit": "",
          "col": 1,
          "fontSize": 1,
          "weights": [],
          "items": [
            {
              "name": "REDBULL",
              "price": "3.50",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "FRISTI",
              "price": "3.25",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "CHOCOMEL",
              "price": "3.25",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "AA SPORTS DRINK",
              "price": "3.00",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "COLA",
              "price": "3.00",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "COLA ZERO",
              "price": "3.00",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "LIPTON ICE TEA",
              "price": "3.00",
              "dot": "",
              "sub": "(LEMON/PEACH/GREEN)",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "ORANGINA",
              "price": "3.00",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "FANTA",
              "price": "3.00",
              "dot": "",
              "sub": "(ORANGE/CASSIS)",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "FERNANDES",
              "price": "3.00",
              "dot": "",
              "sub": "(RED/GREEN/YELLOW)",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "WATER",
              "price": "2.50",
              "dot": "",
              "sub": "(FLAT/CARBONATED)",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "",
              "price": "",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "",
              "price": "",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            }
          ]
        },
        {
          "name": "HOT DRINKS",
          "unit": "",
          "col": 2,
          "fontSize": 1,
          "weights": [],
          "items": [
            {
              "name": "COFFEE",
              "price": "",
              "dot": "",
              "sub": "WITH A COMPLIMENTARY BISCOFF ",
              "trophy": false,
              "flag": "",
              "group": true
            },
            {
              "name": "AMERICANO",
              "price": "3.00",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "CAPPUCCINO",
              "price": "3.00",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "LATTE",
              "price": "3.00",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "ESPRESSO",
              "price": "2.50",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "HOT CHOCO WITH CREAM TOPPING",
              "price": "4.00",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "HOT CHOCO",
              "price": "3.50",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "TEA",
              "price": "",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": true
            },
            {
              "name": "PICKWICK VARIATION",
              "price": "2.50",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "",
              "price": "",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "",
              "price": "",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            }
          ]
        },
        {
          "name": "THE HAPPY TOASTY",
          "unit": "",
          "col": 2,
          "fontSize": 1,
          "weights": [],
          "items": [
            {
              "name": "CHEESE AND CHICKEN",
              "price": "4.25",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "CHEESE",
              "price": "3.75",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "",
              "price": "",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            },
            {
              "name": "",
              "price": "",
              "dot": "",
              "sub": "",
              "trophy": false,
              "flag": "",
              "group": false
            }
          ]
        }
      ]
    }
  ]
}
`))}catch(a){throw console.error("[config] geen configuratie beschikbaar",a),a}}const Be=(a,m)=>{const s=parseFloat(a);return Number.isFinite(s)?s:m};function $o(a){const m=a&&typeof a=="object"?a:{},s={};m.__help&&(s.__help=String(m.__help)),s.profiles={};for(const[c,v]of Object.entries(m.profiles||{}))s.profiles[c]={id:c,layout:v.layout||"auto",textScale:Be(v.textScale,1),fontFamily:String(v.fontFamily||"Poppins"),rotationSeconds:Be(v.rotationSeconds??v.rotation,0),background:v.background||"smoke",bgSpeed:Be(v.bgSpeed,1),bgGain:Be(v.bgGain,1),showIllustration:v.showIllustration!==!1&&v.illustrations!=="no",showMenuButton:v.showMenuButton!==!1,menuButtonLabel:String(v.menuButtonLabel||""),menuButtonColor:String(v.menuButtonColor||"neon"),menuButtonSize:Be(v.menuButtonSize,1.5),qrScale:Be(v.qrScale,1),qrTitle:String(v.qrTitle||""),footerTextScale:Be(v.footerTextScale,1),showProductInfo:v.showProductInfo!==!1,menuFx:v.menuFx!==!1,liquidGlass:v.liquidGlass!==!1,perfMode:["full","balanced","light"].includes(v.perfMode)?v.perfMode:"balanced",fxGlow:Be(v.fxGlow,1),smokeIntensity:Be(v.smokeIntensity,1),calm:!!v.calm,clouds:["off","band","full"].includes(v.clouds)?v.clouds:"off",cloudSpeed:Be(v.cloudSpeed,1),cloudDensity:Be(v.cloudDensity,1),cloudTint:String(v.cloudTint||"#8fe07a"),theme:v.theme==="kerst"?"kerst":"dark",xmasWeight:Be(v.xmasWeight,1),hueShift:Be(v.hueShift,0),saturation:Be(v.saturation,1)};if(Object.keys(s.profiles).length||(s.profiles.ipad={id:"ipad",layout:"auto",textScale:1,rotationSeconds:20,background:"smoke",bgSpeed:1,bgGain:1,showIllustration:!0}),s.legend={strains:(m.legend&&m.legend.strains?m.legend.strains:[]).map(c=>({name:String(c.name||""),color:String(c.color||"grn"),text:String(c.text||"")})),note:String(m.legend&&m.legend.note||"")},s.illustrations={weed:String(m.illustrations&&m.illustrations.weed||""),drinks:String(m.illustrations&&m.illustrations.drinks||""),qr:String(m.illustrations&&m.illustrations.qr||""),qrText:String(m.illustrations&&m.illustrations.qrText||"")},s.cards=(Array.isArray(m.cards)?m.cards:[]).map((c,v)=>{const R={id:String(c.id||`kaart${v+1}`),label:String(c.label||"Kaart"),type:c.type==="drinks"?"drinks":"weed",legend:!!c.legend,headerLayout:c.headerLayout==="centered"?"centered":"default",colWidths:Array.isArray(c.colWidths)&&c.colWidths.length===3?c.colWidths.map(E=>Math.min(3,Math.max(.4,Be(E,1)))):[1,1,1],sections:(Array.isArray(c.sections)?c.sections:[]).map(E=>({name:String(E.name||""),unit:String(E.unit||""),col:Math.min(3,Math.max(1,Math.round(Be(E.col,1)))),fontSize:Be(E.fontSize,1),weights:(Array.isArray(E.weights)?E.weights:[]).map(L=>Be(L,0)).filter(L=>L>0).filter((L,_,N)=>N.indexOf(L)===_).sort((L,_)=>L-_),items:(Array.isArray(E.items)?E.items:[]).map(L=>({name:String(L.name||""),price:L.price!=null?String(L.price):"",dot:L.dot?String(L.dot):"",sub:L.sub?String(L.sub):"",trophy:!!L.trophy,flag:L.flag?String(L.flag):"",group:!!L.group}))}))};if(c&&typeof c=="object"&&"footer"in c){const E=c.footer&&typeof c.footer=="object"?c.footer.socials:null;R.footer={socials:(Array.isArray(E)?E:[]).map(L=>({icon:String(L.icon||"instagram"),l1:String(L.l1??L.line1??""),l2:String(L.l2??L.line2??"")}))}}return R}),!s.cards.length)throw new Error("geen kaarten gevonden in de configuratie");return s.footer={socials:(m.footer&&m.footer.socials?m.footer.socials:[]).map(c=>({icon:String(c.icon||"instagram"),l1:String(c.l1??c.line1??""),l2:String(c.l2??c.line2??"")}))},s}function vd(a){const m=new DOMParser().parseFromString(a,"application/xml");if(m.querySelector("parsererror"))throw new Error("config.xml: parsefout");const s=(x,C=m)=>Array.from(C.querySelectorAll(x)),c=(x,C,j="")=>x.getAttribute(C)??j,v={};for(const x of s("profiles > profile"))v[c(x,"id")]={id:c(x,"id"),layout:c(x,"layout","auto"),textScale:parseFloat(c(x,"textScale","1"))||1,rotationSeconds:parseFloat(c(x,"rotation","0"))||0,background:c(x,"background","smoke"),bgSpeed:parseFloat(c(x,"bgSpeed","1"))||1,bgGain:parseFloat(c(x,"bgGain","1"))||1,showIllustration:c(x,"illustrations","yes")!=="no"};const R=m.querySelector("legend"),E={strains:R?s("strain",R).map(x=>({name:c(x,"name"),color:c(x,"color"),text:x.textContent.trim()})):[],note:R?.querySelector("note")?.textContent.trim()||""},L=m.querySelector("illustrations"),_={weed:L?.getAttribute("weed")||"",drinks:L?.getAttribute("drinks")||""},N=s("cards > card").map(x=>({id:c(x,"id","card"),label:c(x,"label","Kaart"),type:c(x,"type","weed"),legend:c(x,"legend")==="yes",sections:s("section",x).map(C=>({name:c(C,"name"),unit:c(C,"unit"),col:parseInt(c(C,"col","1"),10)||1,weights:(c(C,"weights")||"").split(/[, ]+/).map(j=>parseFloat(j)).filter(j=>Number.isFinite(j)&&j>0),items:s("item",C).map(j=>({name:c(j,"name"),price:c(j,"price"),dot:c(j,"dot"),sub:c(j,"sub"),trophy:j.hasAttribute("trophy"),flag:c(j,"flag"),group:j.hasAttribute("group")}))}))})),p={socials:s("footer > social").map(x=>({icon:c(x,"icon","instagram"),l1:c(x,"line1"),l2:c(x,"line2")}))};if(!N.length||!Object.keys(v).length)throw new Error("config.xml: leeg of ongeldig");return $o({profiles:v,legend:E,illustrations:_,cards:N,footer:p})}const yd=["tv","ipad","mobiel"];function wd(){const a=window.innerWidth,m=window.innerHeight,s=a/Math.max(1,m),c=window.matchMedia("(pointer: coarse)").matches;return!xd()&&s>1.35&&a>=Sd?"tv":c&&Math.min(a,m)<=560?"mobiel":"ipad"}const Sd=1500,xd=()=>window.matchMedia("(pointer: fine)").matches||window.matchMedia("(hover: hover)").matches;function kd(){try{const a=new URLSearchParams(window.location.search).get("device");if(a&&yd.includes(a))return a}catch{}return wd()}function Ed(a,m){return a!=="auto"?a:m>1.05?"poster":"portrait"}function bu(a=new Date){const m=a.getMonth()+1;return m===12||m===1&&a.getDate()===1}const Du={full:{mode:"full",maxFps:0,bgDpr:1.5,bgMaxW:2200,smokeDpr:.85,glassResolution:1.6,glassEveryNth:1,heavyCss:!0},balanced:{mode:"balanced",maxFps:45,bgDpr:1.25,bgMaxW:1600,smokeDpr:.68,glassResolution:1.25,glassEveryNth:2,heavyCss:!0},light:{mode:"light",maxFps:28,bgDpr:1,bgMaxW:1280,smokeDpr:.5,glassResolution:1,glassEveryNth:3,heavyCss:!1}};function Uu(a){return Du[a]||Du.balanced}function zr(a){if(!a||a<=0)return()=>!0;const m=1e3/a-1.5;let s=-1e9;return c=>c-s<m?!1:(s=c,!0)}const Rd=`
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`,Cd=`
precision highp float;

uniform vec2  uRes;
uniform float uTime;
uniform float uMode;   // 0 = pure rook, 1 = rook + vonken
uniform float uSpeed;
uniform float uGain;   // rook-intensiteit

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < FBM_OCTAVES; i++) {
    v += a * vnoise(p);
    p *= 2.03;
    a *= 0.53;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float t = uTime * uSpeed;

  // diepe basisgradient (bijna zwart, met groene waas naar boven)
  vec3 base = mix(vec3(0.004, 0.007, 0.003), vec3(0.022, 0.040, 0.010),
                  uv.y * (1.0 - uv.x * 0.22));

  // dubbele rook met domain-warp: langzame organische werveling
  vec2 q = p * 1.25 + vec2(t * 0.032, -t * 0.018);
  float warp = fbm(q * 0.72 + vec2(t * 0.018, -t * 0.011));
  vec2 q2 = q + (warp - 0.5) * 0.72;

  float n1 = fbm(q2);
  float n2 = fbm(q2 * 1.85 - vec2(t * 0.025, t * 0.014));
  float smoke = smoothstep(0.40, 0.78, n1 * 0.72 + n2 * 0.28);

  // randen iets donkerder, maar het midden niet vermoorden (0.52)
  float edgeX = smoothstep(0.02, 0.34, min(uv.x, 1.0 - uv.x));
  float edgeY = smoothstep(0.03, 0.38, min(uv.y, 1.0 - uv.y));
  float edgeMask = 1.0 - min(edgeX, edgeY) * 0.52;

  // vaste rookwolken op de plekken van het originele menu:
  // krachtige wolk rond het logo met pluimen die er hevig afkomen,
  // plus rechts midden, links midden, het midden en rechtsonder
  float cloudLogo = smoothstep(0.55, 0.02, distance(uv, vec2(0.20, 0.17))) * 1.15;
  float cloudP1   = smoothstep(0.44, 0.02, distance(uv, vec2(0.36, 0.30))) * 0.68;
  float cloudP2   = smoothstep(0.40, 0.02, distance(uv, vec2(0.13, 0.44))) * 0.58;
  float cloudR    = smoothstep(0.55, 0.02, distance(uv, vec2(0.90, 0.38))) * 0.70;
  float cloudL    = smoothstep(0.48, 0.02, distance(uv, vec2(0.06, 0.56))) * 0.58;
  float cloudM    = smoothstep(0.50, 0.02, distance(uv, vec2(0.52, 0.52))) * 0.50;
  float cloudBR   = smoothstep(0.50, 0.02, distance(uv, vec2(0.80, 0.84))) * 0.50;
  float clouds = cloudLogo + cloudP1 + cloudP2 + cloudR + cloudL + cloudM + cloudBR;

  vec3 smokeDark = vec3(0.030, 0.110, 0.012);
  vec3 smokeMid  = vec3(0.130, 0.400, 0.030);
  vec3 smokeGlow = vec3(0.52, 0.95, 0.19);

  float density = clamp(smoke * 0.92 + clouds * 0.48, 0.0, 1.0);
  base += smokeDark * density * 0.72 * uGain * edgeMask;
  base += smokeMid  * pow(density, 1.65) * 0.42 * uGain * edgeMask;
  base += smokeGlow * pow(density, 4.2) * 0.13 * uGain * edgeMask;

  // fijne waas-aders
  float veins = smoothstep(0.63, 0.91,
    fbm(q2 * 3.25 + vec2(t * 0.040, -t * 0.025))) * smoke;
  base += vec3(0.25, 0.72, 0.07) * veins * 0.15 * uGain * edgeMask;

  // zachte halo achter het midden
  float halo = smoothstep(0.74, 0.05, length(uv - vec2(0.50, 0.46)));
  base += vec3(0.045, 0.13, 0.012) * halo * 0.24 * uGain;

  // zwevende vonken (particles-modus)
  vec2 gp = p * 3.8;
  gp.y += t * 0.50;
  vec2 id = floor(gp);
  vec2 f = fract(gp);
  vec2 rnd = vec2(hash(id), hash(id + 7.77));
  float cyc = fract(rnd.y + t * (0.045 + 0.045 * hash(id + 3.3)));
  vec2 pos = vec2(rnd.x + sin(t * 0.4 + rnd.x * 21.0) * 0.09, cyc);
  float d = length(f - pos);
  float tw = 0.5 + 0.5 * sin(uTime * 2.4 + rnd.x * 40.0);
  float glow = smoothstep(0.13, 0.0, d) * pow(tw, 2.2);
  vec3 ember = vec3(0.60, 1.0, 0.32) * glow * 0.9;

  vec3 col = mix(base, base + ember, uMode);

  // fijne filmkorrel
  col += (hash(gl_FragCoord.xy + uTime) - 0.5) * 0.018;

  // vignet zodat het menu leesbaar blijft
  float vig = smoothstep(1.22, 0.34, length(uv - vec2(0.5)) * 1.46);
  col *= mix(0.58, 1.0, vig);

  gl_FragColor = vec4(col, 1.0);
}
`;function Bu(a,m,s){const c=a.createShader(m);return c?(a.shaderSource(c,s),a.compileShader(c),a.getShaderParameter(c,a.COMPILE_STATUS)?{sh:c,log:""}:{sh:null,log:a.getShaderInfoLog(c)||`glError ${a.getError()}`}):{sh:null,log:"createShader gaf null (context weg?)"}}function Ld(a){const m=[["webgl",{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}],["webgl",{}],["experimental-webgl",{}]];for(const[s,c]of m){let v=null;try{v=a.getContext(s,c)}catch{}if(v&&!v.isContextLost())return v}return null}function Nd({mode:a=0,speed:m=1,gain:s=1,perf:c}){const[v,R]=I.useState(0),E=I.useRef(null),L=I.useRef(0),_=I.useRef({mode:a,speed:m,gain:s,perf:c});_.current={mode:a,speed:m,gain:s,perf:c};const N=(c||{}).mode||"balanced";return I.useEffect(()=>{const p=E.current;if(!p)return;const x=Ld(p);if(!x){L.current<4?(L.current+=1,console.warn(`[bg] WebGL-context onbruikbaar — retry ${L.current}/4`),R(S=>S+1)):console.warn("[bg] geen werkende WebGL — val terug op de stille CSS-achtergrond");return}L.current=0;const C=N==="light"?4:N==="balanced"?5:6,j=Cd.replace("FBM_OCTAVES",String(C)),Y=Bu(x,x.VERTEX_SHADER,Rd),H=Bu(x,x.FRAGMENT_SHADER,j);if(!Y.sh||!H.sh){console.error("[bg] shader-feil:",H.log||Y.log),p.style.display="none";return}const V=x.createProgram();if(x.attachShader(V,Y.sh),x.attachShader(V,H.sh),x.linkProgram(V),!x.getProgramParameter(V,x.LINK_STATUS)){console.error("[bg] link:",x.getProgramInfoLog(V)),p.style.display="none";return}x.useProgram(V);const Ee=x.createBuffer();x.bindBuffer(x.ARRAY_BUFFER,Ee),x.bufferData(x.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),x.STATIC_DRAW);const ve=x.getAttribLocation(V,"a_pos");x.enableVertexAttribArray(ve),x.vertexAttribPointer(ve,2,x.FLOAT,!1,0,0);const O=x.getUniformLocation(V,"uRes"),te=x.getUniformLocation(V,"uTime"),xe=x.getUniformLocation(V,"uMode"),ne=x.getUniformLocation(V,"uSpeed"),oe=x.getUniformLocation(V,"uGain");function K(){const S=_.current.perf||{},D=Math.min(window.devicePixelRatio||1,S.bgDpr??1.25),W=S.bgMaxW??1600;let Z=window.innerWidth*D,fe=window.innerHeight*D;Z>W&&(fe*=W/Z,Z=W),p.width=Math.round(Z),p.height=Math.round(fe),x.viewport(0,0,p.width,p.height)}K();const ie=window.matchMedia("(prefers-reduced-motion: reduce)").matches,ge=performance.now();let Ce=_.current.mode,ae=_.current.speed,re=_.current.gain,ue=0;const de=zr((_.current.perf||{}).maxFps??45);function ce(S){Ce+=(_.current.mode-Ce)*.05,ae+=(_.current.speed-ae)*.05,re+=(_.current.gain-re)*.05,x.uniform2f(O,p.width,p.height),x.uniform1f(te,(S-ge)/1e3),x.uniform1f(xe,Ce),x.uniform1f(ne,ae),x.uniform1f(oe,re),x.drawArrays(x.TRIANGLES,0,3)}const le=S=>{de(S)&&ce(S),ue=requestAnimationFrame(le)};ie?ce(ge):ue=requestAnimationFrame(le);const F=S=>{S.preventDefault(),cancelAnimationFrame(ue),ue=0,console.warn("[bg] WebGL-context verbroken — wacht op herstel")},U=()=>{console.info("[bg] WebGL-hersteld — verse canvas opbouwen"),R(S=>S+1)};p.addEventListener("webglcontextlost",F),p.addEventListener("webglcontextrestored",U);const M=()=>{K(),ie&&ce(performance.now())},f=()=>{document.hidden?(cancelAnimationFrame(ue),ue=0):!ie&&!ue&&(ue=requestAnimationFrame(le))};return window.addEventListener("resize",M),document.addEventListener("visibilitychange",f),()=>{cancelAnimationFrame(ue),window.removeEventListener("resize",M),document.removeEventListener("visibilitychange",f),p.removeEventListener("webglcontextlost",F),p.removeEventListener("webglcontextrestored",U),x.isContextLost()||(x.deleteBuffer(Ee),x.deleteShader(Y.sh),x.deleteShader(H.sh),x.deleteProgram(V),x.getExtension("WEBGL_lose_context")?.loseContext())}},[v,N]),g.jsx("canvas",{ref:E,className:"bg-canvas","aria-hidden":"true"},v)}const _d="attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }",Ad=`
precision highp float;

uniform vec2  uRes;
uniform float uTime;
uniform float uSpeed;
uniform float uDensity;
uniform float uBand;    // 1 = alleen onderstrook, 0 = volle achtergrond
uniform vec3  uTint;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p = p * 2.02 + vec2(1.7, 9.2);
    a *= 0.52;
  }
  return v;
}

// één wolklaag: bolvormige bellen met een zachte onderkant
float cloudLayer(vec2 uv, float scale, float speed, float seed) {
  vec2 q = uv * scale + vec2(uTime * speed + seed, seed * 0.37);
  float warp = fbm(q * 0.55 + vec2(0.0, uTime * 0.03));
  float n = fbm(q + (warp - 0.5) * 1.15);
  // boller maken: het bovenste deel van de ruis versterken
  float puffs = pow(smoothstep(0.38, 0.86, n), 1.5);
  return puffs;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y);

  // drie lagen, elk iets groter en sneller → dieptegevoel
  float c1 = cloudLayer(p * vec2(1.0, 1.55), 2.4, 0.026, 3.1);
  float c2 = cloudLayer(p * vec2(1.0, 1.55), 4.1, 0.045, 17.7);
  float c3 = cloudLayer(p * vec2(1.0, 1.55), 7.3, 0.072, 41.3);

  float clouds = c1 * 0.55 + c2 * 0.32 + c3 * 0.20;

  // onderaan dichter, bovenaan uitdunnen (of alles bij mode=full)
  float vert = mix(smoothstep(1.02, 0.18, uv.y), smoothstep(1.02, 0.30, uv.y), uBand);
  clouds *= vert;

  // band-stand: alleen de onderste ~45% zichtbaar, met zachte fade
  float bandMask = uBand > 0.5
    ? smoothstep(0.58, 0.06, uv.y) * smoothstep(0.0, 0.22, uv.y)
    : 1.0;
  clouds *= bandMask;

  float a = clamp(clouds * uDensity, 0.0, 1.0) * 0.9;

  // kleur: donkere voet, lichte toppen — getint met de gekozen kleur
  vec3 dark  = uTint * 0.20;
  vec3 light = uTint * 1.0 + vec3(0.10);
  vec3 col = mix(dark, light, pow(clamp(clouds, 0.0, 1.0), 1.35));

  // fijne korrel tegen banding
  col += (hash(gl_FragCoord.xy) - 0.5) * 0.012;

  gl_FragColor = vec4(col, a);
}
`;function Hu(a,m,s){const c=a.createShader(m);return c?(a.shaderSource(c,s),a.compileShader(c),a.getShaderParameter(c,a.COMPILE_STATUS)?c:(console.warn("[clouds] shader:",a.getShaderInfoLog(c)),null)):null}function Td(a){const m=[["webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!1,depth:!1,stencil:!1}],["webgl",{alpha:!0}],["experimental-webgl",{alpha:!0}]];for(const[s,c]of m){let v=null;try{v=a.getContext(s,c)}catch{}if(v&&!v.isContextLost())return v}return null}const Pd=a=>{const m=String(a||"#8fe07a").replace("#",""),s=m.length===3?m.split("").map(v=>v+v).join(""):m,c=parseInt(s.slice(0,6)||"8fe07a",16);return[(c>>16&255)/255,(c>>8&255)/255,(c&255)/255]};function Md({mode:a="band",speed:m=1,density:s=1,tint:c="#8fe07a",calm:v=!1,perf:R}){const E=I.useRef(null),[L,_]=I.useState(0),N=I.useRef(0),p=I.useRef({speed:m,density:s,tint:c,calm:v,mode:a,perf:R});return p.current={speed:m,density:s,tint:c,calm:v,mode:a,perf:R},I.useEffect(()=>{const x=E.current;if(!x)return;const C=Td(x);if(!C){N.current<3&&(N.current+=1,_(f=>f+1));return}N.current=0;const j=Hu(C,C.VERTEX_SHADER,_d),Y=Hu(C,C.FRAGMENT_SHADER,Ad);if(!j||!Y)return;const H=C.createProgram();if(C.attachShader(H,j),C.attachShader(H,Y),C.linkProgram(H),!C.getProgramParameter(H,C.LINK_STATUS)){console.warn("[clouds] link:",C.getProgramInfoLog(H));return}C.useProgram(H);const V=C.createBuffer();C.bindBuffer(C.ARRAY_BUFFER,V),C.bufferData(C.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),C.STATIC_DRAW);const Ee=C.getAttribLocation(H,"a_pos");C.enableVertexAttribArray(Ee),C.vertexAttribPointer(Ee,2,C.FLOAT,!1,0,0);const ve=C.getUniformLocation(H,"uRes"),O=C.getUniformLocation(H,"uTime"),te=C.getUniformLocation(H,"uSpeed"),xe=C.getUniformLocation(H,"uDensity"),ne=C.getUniformLocation(H,"uBand"),oe=C.getUniformLocation(H,"uTint"),K=()=>{const f=p.current.perf||{},S=Math.min(window.devicePixelRatio||1,1.5)*(f.smokeDpr??.68),D=f.bgMaxW??1600;let W=window.innerWidth*S,Z=window.innerHeight*S;W>D&&(Z*=D/W,W=D),x.width=Math.max(2,Math.round(W)),x.height=Math.max(2,Math.round(Z)),C.viewport(0,0,x.width,x.height)};K();const ie=window.matchMedia("(prefers-reduced-motion: reduce)").matches||v,ge=performance.now();let Ce=p.current.speed,ae=p.current.density,re=0;const ue=zr((p.current.perf||{}).maxFps??45),de=f=>{Ce+=(p.current.speed-Ce)*.05,ae+=(p.current.density-ae)*.05;const[S,D,W]=Pd(p.current.tint);C.uniform2f(ve,x.width,x.height),C.uniform1f(O,ie?30:(f-ge)/1e3),C.uniform1f(te,Math.max(0,Ce)),C.uniform1f(xe,Math.max(0,ae)),C.uniform1f(ne,p.current.mode==="band"?1:0),C.uniform3f(oe,S,D,W),C.drawArrays(C.TRIANGLES,0,3)},ce=f=>{ue(f)&&de(f),re=requestAnimationFrame(ce)};ie?de(ge):re=requestAnimationFrame(ce);const le=f=>{f.preventDefault(),cancelAnimationFrame(re),re=0},F=()=>_(f=>f+1);x.addEventListener("webglcontextlost",le),x.addEventListener("webglcontextrestored",F);const U=()=>{K(),ie&&de(performance.now())},M=()=>{document.hidden?(cancelAnimationFrame(re),re=0):!ie&&!re&&(re=requestAnimationFrame(ce))};return window.addEventListener("resize",U),document.addEventListener("visibilitychange",M),()=>{cancelAnimationFrame(re),window.removeEventListener("resize",U),document.removeEventListener("visibilitychange",M),x.removeEventListener("webglcontextlost",le),x.removeEventListener("webglcontextrestored",F),C.isContextLost()||(C.deleteBuffer(V),C.deleteShader(j),C.deleteShader(Y),C.deleteProgram(H))}},[L]),g.jsx("canvas",{ref:E,className:`clouds-canvas ${a==="band"?"band":"full"}`,"aria-hidden":"true"},L)}const jd="attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }",zd=`
precision highp float;

uniform vec2  uRes;
uniform float uTime;
uniform float uCount;
uniform vec4  uRects[12];   // x, y (linksonder, px), w, h
uniform float uCalm;
uniform float uWeight;      // 0.5 .. 2.5 — dikte van slinger + lampen

// maximaal aantal lampjes per kaart; de opbouw hieronder zorgt dat we
// er nooit overheen gaan (anders valt bij korte/brede secties zoals
// EDIBLES de helft van de rand weg)
const int MAXLAMP = 72;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.52;
  }
  return v;
}

// lampje: kleine kern + bescheiden halo (geen wash-out meer)
vec3 bulb(vec2 frag, vec2 pos, float r, vec3 col, float phase) {
  float d = length(frag - pos);
  float core = smoothstep(r, r * 0.45, d);
  float halo = smoothstep(r * 2.2, r * 0.6, d);
  float tw = 0.74 + 0.26 * sin(uTime * 1.5 + phase);
  if (uCalm > 0.5) tw = 1.0;
  // kleinere kern, rustigere gloed: minder druk op de kaart
  return col * (core * 0.92 + halo * 0.12) * tw;
}

// ---- sneeuwvlok: één cel per rooster, zacht heen en weer, eigen tempo ----
float snowLayer(vec2 uv, float aspect, float scale, float speed, float seed, float size) {
  vec2 g = vec2(uv.x * aspect, uv.y) * scale;
  g.y += uTime * speed;                       // vallende sneeuw (y vanaf onder)
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  float r  = hash(id + seed);
  float r2 = hash(id + seed + 17.31);
  vec2 off = vec2(r - 0.5, r2 - 0.5) * 0.72;
  off.x += sin(uTime * 0.7 + r * 21.0) * 0.10; // zijwaartse drift
  float d = length(f - off);
  float core = smoothstep(size, size * 0.15, d);
  float halo = smoothstep(size * 3.2, size * 0.4, d) * 0.25;
  float tw = 0.62 + 0.38 * sin(uTime * 2.2 + r * 37.0);
  if (uCalm > 0.5) tw = 1.0;
  return (core + halo) * tw * (0.45 + 0.55 * r2);
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec3 acc = vec3(0.0);

  vec3 cRed   = vec3(1.00, 0.18, 0.22);
  vec3 cGreen = vec3(0.28, 1.00, 0.38);
  vec3 cGold  = vec3(1.00, 0.82, 0.30);
  vec3 cWhite = vec3(0.94, 1.00, 0.96);

  float W = clamp(uWeight, 0.4, 3.0);

  for (int i = 0; i < 12; i++) {
    if (float(i) >= uCount) break;
    vec4 r = uRects[i];
    vec2 lo = r.xy;
    vec2 hi = r.xy + r.zw;
    if (r.z < 4.0 || r.w < 4.0) continue;

    // ---- BELANGRIJK: nooit over de kaart zelf tekenen ----
    if (frag.x > lo.x + 2.0 && frag.x < hi.x - 2.0 &&
        frag.y > lo.y + 2.0 && frag.y < hi.y - 2.0) continue;

    float seed = hash(lo * 0.013);

    // lampgrootte schaalt met de KORTE zijde, zodat een lage sectie
    // (EDIBLES) niet met reuzenlampen komt te zitten
    float R = clamp(min(r.z, r.w) * 0.016, 1.9, 5.5) * (0.8 + 0.3 * W);
    // dicht tegen de rand, zodat de lampjes bij de box horen en niet los
    // in de ruimte ernaast zweven
    float off = R * 0.9;

    // Alles wat we tekenen zit in een smalle band rond de kaart. Pixels
    // daarbuiten (en pixels in een ándere kaart) eerst weggooien: anders
    // loopt de lampenlus hier honderden keren per pixel, ook op plekken
    // waar nooit iets getekend wordt. Dat was de hoofdreden van de
    // traagheid op tablets/tv's in de kerstperiode.
    float outside = max(abs(frag.x - (lo.x + hi.x) * 0.5) - r.z * 0.5,
                        abs(frag.y - (lo.y + hi.y) * 0.5) - r.w * 0.5);
    if (outside > off + r.w * 0.22 + R * 3.0) continue;

    // sneeuw op de bovenrand van de kaart (buiten de inhoud, dus de tekst
    // blijft scherp en leesbaar)
    float capX = smoothstep(lo.x, lo.x + 6.0, frag.x) *
                 smoothstep(hi.x, hi.x - 6.0, frag.x);
    float cap = smoothstep(1.5, 0.0, abs(frag.y - hi.y - 0.5)) * capX;
    acc += vec3(0.90, 0.97, 1.0) * cap * 0.08;

    // ---- slinger: ligt OP de bovenrand van de box. Slechts een heel flauwe
    // buiging (max ~3 px), geen zwevende boog boven de kaart. ----
    float arcH = min(R * 0.8, r.w * 0.012);
    float gx = frag.x - lo.x;
    if (gx > -R && gx < r.z + R && frag.y > hi.y - 1.0 && frag.y < hi.y + arcH + R * 2.0) {
      float u = clamp(gx / r.z, 0.0, 1.0);
      float arc = hi.y + 1.0 + arcH * sin(u * 3.14159);
      float thick = R * (0.20 + 0.10 * W);
      float strand = smoothstep(thick, 0.0, abs(frag.y - arc));
      vec3 gCol = mix(vec3(0.08, 0.34, 0.12), vec3(0.26, 0.72, 0.24),
                      sin(u * 8.0 + uTime * 0.25) * 0.5 + 0.5);
      acc += gCol * strand * 0.85;

      // een paar ballen op gelijke afstand langs die ene boog (max 5)
      float balls = clamp(floor(r.z / 110.0), 2.0, 5.0);
      float cell = min(floor(u * balls), balls - 1.0);
      float cu = (cell + 0.5) / balls;
      vec2 orb = vec2(lo.x + cu * r.z, hi.y + 1.0 + arcH * sin(cu * 3.14159));
      float pick = fract(seed + cell * 0.61 + 0.2);
      vec3 oc = pick < 0.45 ? cRed : pick < 0.75 ? cGold : cWhite;
      acc += bulb(frag, orb, R * 0.85, oc, cell * 2.3);
    }

    // ---- lampjes langs de buitenrand: ruimer uit elkaar, dus minder lichtjes ----
    float perim = 2.0 * r.z + 2.0 * r.w;
    float sp = R * (9.0 + 2.0 * W);
    // nooit meer lampen dan MAXLAMP: spreid ze dan verder uit
    if (perim / sp > float(MAXLAMP)) sp = perim / float(MAXLAMP);
    if (sp < 4.0) sp = 4.0;

    float nx = max(1.0, floor(r.z / sp));
    float ny = max(1.0, floor(r.w / sp));
    float total = nx * 2.0 + ny * 2.0;

    for (int k = 0; k < MAXLAMP; k++) {
      float fk = float(k);
      if (fk >= total) break;
      vec2 pos;
      float idx;
      if (fk < nx) {                       // boven
        pos = vec2(lo.x + (fk + 0.5) * (r.z / nx), hi.y + off);
        idx = fk;
      } else if (fk < nx * 2.0) {          // onder
        pos = vec2(lo.x + (fk - nx + 0.5) * (r.z / nx), lo.y - off);
        idx = fk + 7.0;
      } else if (fk < nx * 2.0 + ny) {     // links
        pos = vec2(lo.x - off, lo.y + (fk - nx * 2.0 + 0.5) * (r.w / ny));
        idx = fk + 13.0;
      } else {                             // rechts
        pos = vec2(hi.x + off, lo.y + (fk - nx * 2.0 - ny + 0.5) * (r.w / ny));
        idx = fk + 23.0;
      }
      float pick = fract(seed + idx * 0.37);
      vec3 col = pick < 0.28 ? cRed : pick < 0.56 ? cGreen : pick < 0.82 ? cGold : cWhite;
      acc += bulb(frag, pos, R, col, idx * 1.7 + seed * 9.0);
    }
  }

  // ---------- sneeuw: drie lagen met diepte ----------
  vec2 uv = frag / uRes;
  float aspect = uRes.x / uRes.y;
  float s1 = snowLayer(uv, aspect, 9.0, 0.055, 3.7, 0.105);
  float s2 = snowLayer(uv, aspect, 15.0, 0.095, 11.2, 0.078);
  float s3 = snowLayer(uv, aspect, 25.0, 0.150, 27.9, 0.055);
  acc += vec3(0.90, 0.97, 1.0) * (s1 * 0.42 + s2 * 0.62 + s3 * 0.82) * 0.48;

  // ---------- ijs op de schermranden (alleen daar rekenen) ----------
  float edge = min(min(uv.x, 1.0 - uv.x) * aspect, min(uv.y, 1.0 - uv.y));
  if (edge < 0.20) {
    vec2 fp = vec2(uv.x * aspect, uv.y);
    float n = fbm(fp * 9.0 + vec2(uTime * 0.01, 0.0));
    float crystal = smoothstep(0.52, 0.88, fbm(fp * 26.0 + n * 2.0));
    float frost = smoothstep(0.18, 0.0, edge + (n - 0.5) * 0.06);
    // zachte ijskristallen — geen harde hash-blokjes, zodat het ijs niet
    // als vierkante pixels op de kaart heen leest
    acc += vec3(0.58, 0.82, 1.0) * frost * (0.10 + crystal * 0.16);
  }

  float a = clamp(max(acc.r, max(acc.g, acc.b)), 0.0, 1.0);
  vec3 col = acc / max(a, 1e-4);
  gl_FragColor = vec4(col, a * 0.95);
}
`;function Wu(a,m,s){const c=a.createShader(m);return c?(a.shaderSource(c,s),a.compileShader(c),a.getShaderParameter(c,a.COMPILE_STATUS)?c:(console.warn("[kerst] shader:",a.getShaderInfoLog(c)),null)):null}function Fd(a){const m=[["webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!1,depth:!1,stencil:!1}],["webgl",{alpha:!0}],["experimental-webgl",{alpha:!0}]];for(const[s,c]of m){let v=null;try{v=a.getContext(s,c)}catch{}if(v&&!v.isContextLost())return v}return null}const Gu=12;function Id({active:a=!1,calm:m=!1,weight:s=1,perf:c}){const v=I.useRef(null),[R,E]=I.useState(0),L=I.useRef(0),_=I.useRef({calm:m,weight:s,perf:c});return _.current={calm:m,weight:s,perf:c},I.useEffect(()=>{if(!a)return;const N=v.current;if(!N)return;const p=Fd(N);if(!p){L.current<3&&(L.current+=1,E(M=>M+1));return}L.current=0;const x=Wu(p,p.VERTEX_SHADER,jd),C=Wu(p,p.FRAGMENT_SHADER,zd);if(!x||!C)return;const j=p.createProgram();if(p.attachShader(j,x),p.attachShader(j,C),p.linkProgram(j),!p.getProgramParameter(j,p.LINK_STATUS)){console.warn("[kerst] link:",p.getProgramInfoLog(j));return}p.useProgram(j);const Y=p.createBuffer();p.bindBuffer(p.ARRAY_BUFFER,Y),p.bufferData(p.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),p.STATIC_DRAW);const H=p.getAttribLocation(j,"a_pos");p.enableVertexAttribArray(H),p.vertexAttribPointer(H,2,p.FLOAT,!1,0,0);const V=p.getUniformLocation(j,"uRes"),Ee=p.getUniformLocation(j,"uTime"),ve=p.getUniformLocation(j,"uCount"),O=p.getUniformLocation(j,"uRects[0]"),te=p.getUniformLocation(j,"uCalm"),xe=p.getUniformLocation(j,"uWeight"),ne=new Float32Array(Gu*4);let oe=0,K=1;const ie=()=>{const M=document.querySelectorAll(".board .sec");oe=Math.min(M.length,Gu);const f=window.innerHeight;for(let S=0;S<oe;S++){const D=M[S].getBoundingClientRect();ne[S*4+0]=D.left*K,ne[S*4+1]=(f-D.bottom)*K,ne[S*4+2]=Math.max(0,D.width*K),ne[S*4+3]=Math.max(0,D.height*K)}},ge=()=>{const M=_.current.perf||{};K=Math.min(window.devicePixelRatio||1,1.5)*(M.smokeDpr??.68),N.width=Math.max(1,Math.round(window.innerWidth*K)),N.height=Math.max(1,Math.round(window.innerHeight*K)),p.viewport(0,0,N.width,N.height),ie()};ge();const Ce=performance.now();let ae=0;const re=zr((_.current.perf||{}).maxFps??45),ue=M=>{p.uniform2f(V,N.width,N.height),p.uniform1f(Ee,(M-Ce)/1e3),p.uniform1f(ve,oe),p.uniform4fv(O,ne),p.uniform1f(te,_.current.calm?1:0),p.uniform1f(xe,_.current.weight??1),p.drawArrays(p.TRIANGLES,0,3)},de=M=>{re(M)&&ue(M),ae=requestAnimationFrame(de)};ae=requestAnimationFrame(de);const ce=setInterval(ie,350),le=M=>{M.preventDefault(),cancelAnimationFrame(ae),ae=0},F=()=>E(M=>M+1),U=()=>{document.hidden?(cancelAnimationFrame(ae),ae=0):ae||(ae=requestAnimationFrame(de))};return N.addEventListener("webglcontextlost",le),N.addEventListener("webglcontextrestored",F),window.addEventListener("resize",ge),document.addEventListener("scroll",ie,!0),document.addEventListener("visibilitychange",U),()=>{cancelAnimationFrame(ae),clearInterval(ce),window.removeEventListener("resize",ge),document.removeEventListener("scroll",ie,!0),document.removeEventListener("visibilitychange",U),N.removeEventListener("webglcontextlost",le),N.removeEventListener("webglcontextrestored",F),p.isContextLost()||(p.deleteBuffer(Y),p.deleteShader(x),p.deleteShader(C),p.deleteProgram(j))}},[R,a]),a?g.jsx("canvas",{ref:v,className:"xmas-canvas","aria-hidden":"true"},R):null}const Od=`
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`,bd=`
precision highp float;

uniform vec2  uRes;
uniform float uTime;
uniform float uGlow;    // kaartgloed (instellingen)
uniform float uCount;   // aantal actieve kaart-rects
uniform vec4  uRects[8]; // x, y (linksonder, px), breedte, hoogte

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p *= 2.03;
    a *= 0.52;
  }
  return v;
}

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 d = abs(p) - b + r;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec3 acc = vec3(0.0);   // premultiplied
  float accA = 0.0;

  for (int i = 0; i < 8; i++) {
    if (float(i) >= uCount) break;

    vec4 r = uRects[i];
    vec2 hb = r.zw * 0.5;
    vec2 p = frag - (r.xy + hb);
    float d = sdRoundBox(p, hb, 20.0);

    // region glas vs buitenwereld
    float inside = smoothstep(0.9, -0.9, d);

    // paneel-lokale coördinaten -1..1
    vec2 lp = p / max(hb, vec2(1.0));
    float vgrad = clamp(lp.y * 0.5 + 0.5, 0.0, 1.0);

    // sprankle (fbm) en ademhaling van het licht
    float shimmer = 0.55 + 0.45 * fbm(frag * 0.011 + vec2(uTime * 0.12, -uTime * 0.09));
    float breathe = 0.84 + 0.16 * sin(uTime * 0.9 + float(i) * 1.7);
    float lightK = shimmer * breathe * uGlow;

    // ===== getint glas (tint met alfasterkte, à la liquidGL) =====
    // donkergroene dye: boven koeler/lichter, onder dieper, met een
    // zachte fbm-textuur zodat de rook er achter zacht doorkristalt
    vec3 tint = mix(vec3(0.032, 0.078, 0.040), vec3(0.006, 0.019, 0.011), vgrad);
    tint *= 0.92 + 0.16 * (shimmer - 0.5);
    float tintA = inside * (0.30 + 0.14 * (1.0 - vgrad));

    // ===== bevel: gladde glasrand die naar binnen uitgleidt =====
    float bw = 0.17 * min(hb.x, hb.y) * 2.0;
    float edge = smoothstep(-bw, 0.0, d) * inside;

    // ===== specular: diagonale lichtband + toplicht + hoek-bloom =====
    float bandPos = 0.55 + 0.85 * sin(uTime * 0.14 + float(i) * 2.3);
    float band = 1.0 - smoothstep(0.0, 0.42, abs(dot(lp, vec2(0.844, 0.545)) - bandPos));
    float spec = band * band * (0.55 - 0.18 * vgrad);
    spec += smoothstep(0.45, 1.0, vgrad) * 0.14;
    vec2 cq = lp - vec2(-0.66, 0.62);
    spec += exp(-dot(cq, cq) * 5.0) * 0.28;

    // ===== neon rand + zachte halo rond de kaart =====
    // heel subtiele rand: eerder een fijne contour dan een dikke groene
    // neon-gloed rond elke kaart (dat gaf boxen een "dubbele" rand)
    float line = smoothstep(1.8, 0.0, abs(d + 0.6));
    float halo = smoothstep(22.0, 0.0, max(d, 0.0));
    float glow = (line * 0.16 + halo * halo * 0.05) * shimmer * breathe * uGlow;
    vec3 neon = vec3(0.62, 0.94, 0.50);

    // over-compositie: 1) glas-tint, 2) glans + bevel, 3) neon
    float aT = clamp(tintA, 0.0, 0.72);
    vec3 cB = vec3(0.97, 1.0, 0.94) * (spec * 0.9)
            + vec3(0.45, 0.95, 0.42) * (edge * 0.10);
    float aB = clamp(inside * (spec * 0.9 + edge * 0.10), 0.0, 0.6);

    float a1 = aB + aT * (1.0 - aB);
    vec3 c1 = (cB * aB + tint * aT * (1.0 - aB)) / max(a1, 1e-4);

    float aGlow = clamp(glow, 0.0, 1.0);
    float a = aGlow + a1 * (1.0 - aGlow);
    vec3 c = (neon * aGlow + c1 * a1 * (1.0 - aGlow)) / max(a, 1e-4);

    acc = c * a + acc * (1.0 - a);
    accA = a + accA * (1.0 - a);
  }

  gl_FragColor = vec4(acc / max(accA, 1e-4), accA);
}
`;function $u(a,m,s){const c=a.createShader(m);return c?(a.shaderSource(c,s),a.compileShader(c),a.getShaderParameter(c,a.COMPILE_STATUS)?{sh:c,log:""}:{sh:null,log:a.getShaderInfoLog(c)||`glError ${a.getError()}`}):{sh:null,log:"createShader gaf null"}}function Dd(a){const m=[["webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}],["webgl",{alpha:!0}],["experimental-webgl",{alpha:!0}]];for(const[s,c]of m){let v=null;try{v=a.getContext(s,c)}catch{}if(v&&!v.isContextLost())return v}return null}function Ud({glow:a=1,calm:m=!1,perf:s}){const[c,v]=I.useState(0),R=I.useRef(null),E=I.useRef(0),L=I.useRef({glow:a,calm:m,perf:s});L.current={glow:a,calm:m,perf:s},I.useEffect(()=>{const N=R.current;if(!N)return;const p=Dd(N);if(!p){E.current<4?(E.current+=1,v(S=>S+1)):console.warn("[fx] geen WebGL — kaartlaag overgeslagen");return}E.current=0;const x=$u(p,p.VERTEX_SHADER,Od),C=$u(p,p.FRAGMENT_SHADER,bd);if(!x.sh||!C.sh){console.error("[fx] shader-feil:",C.log||x.log),N.style.display="none";return}const j=p.createProgram();if(p.attachShader(j,x.sh),p.attachShader(j,C.sh),p.linkProgram(j),!p.getProgramParameter(j,p.LINK_STATUS)){console.error("[fx] link:",p.getProgramInfoLog(j)),N.style.display="none";return}p.useProgram(j);const Y=p.createBuffer();p.bindBuffer(p.ARRAY_BUFFER,Y),p.bufferData(p.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),p.STATIC_DRAW);const H=p.getAttribLocation(j,"a_pos");p.enableVertexAttribArray(H),p.vertexAttribPointer(H,2,p.FLOAT,!1,0,0);const V=p.getUniformLocation(j,"uRes"),Ee=p.getUniformLocation(j,"uTime"),ve=p.getUniformLocation(j,"uGlow"),O=p.getUniformLocation(j,"uCount"),te=p.getUniformLocation(j,"uRects[0]"),xe=8,ne=new Float32Array(xe*4);let oe=0,K=1;const ie=()=>{const S=L.current.perf||{};K=Math.min(window.devicePixelRatio||1,1.5)*(S.smokeDpr??.68),N.width=Math.max(1,Math.round(window.innerWidth*K)),N.height=Math.max(1,Math.round(window.innerHeight*K)),p.viewport(0,0,N.width,N.height),ge()};function ge(){const S=document.querySelectorAll(".board .sec");oe=Math.min(S.length,xe);const D=window.innerHeight;for(let W=0;W<oe;W++){const Z=S[W].getBoundingClientRect();ne[W*4+0]=Z.left*K,ne[W*4+1]=(D-Z.bottom)*K,ne[W*4+2]=Math.max(0,Z.width*K),ne[W*4+3]=Math.max(0,Z.height*K)}}const Ce=window.matchMedia("(prefers-reduced-motion: reduce)").matches||L.current.calm,ae=performance.now(),re=zr((L.current.perf||{}).maxFps??45);let ue=L.current.glow,de=0;const ce=S=>{ue+=(L.current.glow-ue)*.08,p.uniform2f(V,N.width,N.height),p.uniform1f(Ee,Ce?4:(S-ae)/1e3),p.uniform1f(ve,ue),p.uniform1f(O,oe),p.uniform4fv(te,ne),p.drawArrays(p.TRIANGLES,0,3)},le=S=>{re(S)&&ce(S),de=requestAnimationFrame(le)};ie();const F=setInterval(ge,300);window.matchMedia("(prefers-reduced-motion: reduce)").matches||L.current.calm?ce(ae):de=requestAnimationFrame(le);const M=S=>{S.preventDefault(),cancelAnimationFrame(de),de=0},f=()=>v(S=>S+1);return N.addEventListener("webglcontextlost",M),N.addEventListener("webglcontextrestored",f),window.addEventListener("resize",ie),document.addEventListener("scroll",ge,!0),()=>{cancelAnimationFrame(de),clearInterval(F),window.removeEventListener("resize",ie),document.removeEventListener("scroll",ge,!0),N.removeEventListener("webglcontextlost",M),N.removeEventListener("webglcontextrestored",f),p.isContextLost()||(p.deleteBuffer(Y),p.deleteShader(x.sh),p.deleteShader(C.sh),p.deleteProgram(j))}},[c]);const _=I.useRef(!0);return I.useEffect(()=>{if(_.current){_.current=!1;return}v(N=>N+1)},[m]),g.jsx("canvas",{ref:R,className:"fx-canvas","aria-hidden":"true"},c)}const Bd="modulepreload",Hd=function(a,m){return new URL(a,m).href},Vu={},Wd=function(m,s,c){let v=Promise.resolve();if(s&&s.length>0){let E=function(p){return Promise.all(p.map(x=>Promise.resolve(x).then(C=>({status:"fulfilled",value:C}),C=>({status:"rejected",reason:C}))))};const L=document.getElementsByTagName("link"),_=document.querySelector("meta[property=csp-nonce]"),N=_?.nonce||_?.getAttribute("nonce");v=E(s.map(p=>{if(p=Hd(p,c),p in Vu)return;Vu[p]=!0;const x=p.endsWith(".css"),C=x?'[rel="stylesheet"]':"";if(!!c)for(let H=L.length-1;H>=0;H--){const V=L[H];if(V.href===p&&(!x||V.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${p}"]${C}`))return;const Y=document.createElement("link");if(Y.rel=x?"stylesheet":Bd,x||(Y.as="script"),Y.crossOrigin="",Y.href=p,N&&Y.setAttribute("nonce",N),document.head.appendChild(Y),x)return new Promise((H,V)=>{Y.addEventListener("load",H),Y.addEventListener("error",()=>V(new Error(`Unable to preload CSS for ${p}`)))})}))}function R(E){const L=new Event("vite:preloadError",{cancelable:!0});if(L.payload=E,window.dispatchEvent(L),!L.defaultPrevented)throw E}return v.then(E=>{for(const L of E||[])L.status==="rejected"&&R(L.reason);return m().catch(R)})};function Gd({boardKey:a,perf:m}){const s=I.useRef(null),c=I.useRef(m);return c.current=m,I.useEffect(()=>{let v=!1;const R=c.current||{};return(async()=>{for(let L=0;L<50&&!document.querySelector(".board .sec");L++)await new Promise(_=>setTimeout(_,80));if(!(v||!document.querySelector(".board .sec")))try{const{default:L}=await Wd(async()=>{const{default:x}=await import("./liquidGL-41YbhMic.js");return{default:x}},[],import.meta.url);if(v)return;const _=L({target:".board .sec",content:!1,snapshot:"body",resolution:R.glassResolution??1.25,engine:"auto",zIndex:2,refraction:.02,aberration:.12,bevelDepth:.1,bevelWidth:.14,frost:1.2,shadow:!1,specular:!0,reveal:"fade",tilt:!1,interaction:"none",magnify:1,tint:"rgba(5, 20, 11, 0.42)"});if(v){(Array.isArray(_)?_:[_]).forEach(x=>x?.destroy?.());return}s.current=Array.isArray(_)?_:[_];const N=Math.max(1,Math.round(R.glassEveryNth??2)),p=window.__liquidGLRenderer__;if(N>1&&p&&!p.__throttled){const x=p.render.bind(p);let C=0;p.render=function(...Y){if(C=(C+1)%N,C===0)return x(...Y)},p.__throttled=!0,p.__restoreRender=()=>{p.render=x,p.__throttled=!1}}}catch(L){console.warn("[liquidGL] init:",L)}})(),()=>{v=!0;for(const _ of s.current||[])try{_?.destroy?.()}catch{}s.current=null;const L=window.__liquidGLRenderer__;L&&L.__restoreRender&&(L.__restoreRender(),L.__restoreRender=null)}},[a]),null}const $d=""+new URL("logo-Bv06IMF9.webp",import.meta.url).href;function qu({src:a=$d,title:m,xmas:s=!1}){const c=I.useRef(null);return I.useEffect(()=>{let v=!1;const R=new Image;return R.src=a,R.onload=()=>{if(v)return;const E=c.current;if(!E)return;E.width=R.naturalWidth,E.height=R.naturalHeight;const L=E.getContext("2d");L.clearRect(0,0,E.width,E.height),L.drawImage(R,0,0),L.globalCompositeOperation="source-in";const _=L.createLinearGradient(0,0,0,E.height);_.addColorStop(0,"#daffa2"),_.addColorStop(.55,"#c3ff55"),_.addColorStop(1,"#9df02e"),L.fillStyle=_,L.fillRect(0,0,E.width,E.height)},R.onerror=()=>{console.warn("[logo] kon",R.src,"niet laden")},()=>{v=!0}},[a]),g.jsxs("div",{className:`logo ${s?"logo-xmas":""}`,title:m||"Happy Days Coffeeshop",children:[g.jsx("canvas",{ref:c}),s&&g.jsxs(g.Fragment,{children:[g.jsxs("span",{className:"xmas-hat","aria-hidden":"true",children:[g.jsx("span",{className:"xmas-hat-cone"}),g.jsx("span",{className:"xmas-hat-brim"}),g.jsx("span",{className:"xmas-hat-pom"})]}),g.jsx("span",{className:"xmas-star s1","aria-hidden":"true",children:"✦"}),g.jsx("span",{className:"xmas-star s2","aria-hidden":"true",children:"✧"}),g.jsx("span",{className:"xmas-star s3","aria-hidden":"true",children:"✦"})]})]})}function ac(a,m){const s=parseFloat(String(a||"").replace(",","."));return!Number.isFinite(s)||!(m>0)?"":(s*m).toFixed(2)}const Ku={g:"var(--grn)",o:"var(--org)",r:"var(--red)"},Vd=a=>/^new!?$/i.test(String(a||"").trim());function qd(){return g.jsxs("svg",{className:"flag",viewBox:"0 0 30 20","aria-hidden":"true",children:[g.jsx("rect",{width:"30",height:"20",fill:"#f2f2f2"}),[0,2,4,6,8,10,12].map(a=>g.jsx("rect",{y:a*(20/13),width:"30",height:20/13,fill:"#d5202e"},a)),g.jsx("rect",{width:"13",height:140/13,fill:"#26356e"}),g.jsx("g",{fill:"#ffffff",children:[0,1,2,3].map(a=>[0,1,2].map(m=>g.jsx("circle",{cx:2.2+m*3.4,cy:2+a*3.3,r:"0.75"},`${a}-${m}`)))})]})}function Kd({item:a,weights:m,onOpen:s}){if(a.group)return g.jsx("div",{className:"grh",children:a.name});const c=m.length>1,v=!!(a.name&&a.price)&&typeof s=="function";return g.jsxs("div",{className:"row"+(c?" row-gw":"")+(v?" row-btn":""),...v?{role:"button",tabIndex:0,onClick:()=>s(a),onKeyDown:R=>{(R.key==="Enter"||R.key===" ")&&(R.preventDefault(),s(a))}}:{},children:[a.dot?g.jsx("span",{className:"dot",style:{background:Ku[a.dot]||a.dot,color:Ku[a.dot]||a.dot}}):null,g.jsxs("span",{className:"nm",children:[a.name,a.flag==="us"?g.jsx(qd,{}):null,a.sub?Vd(a.sub)?g.jsx("span",{className:"newbadge",children:"NEW!"}):g.jsx("span",{className:"sub",children:a.sub}):null,a.trophy?g.jsx("span",{className:"trophy",role:"img","aria-label":"topseller",children:"🏆"}):null]}),c?m.map((R,E)=>g.jsx("span",{className:"price gw-cell",children:E===0?a.price:ac(a.price,R)},R)):a.price?g.jsx("span",{className:"price",children:a.price}):null]})}function Ui({section:a,onOpen:m}){const s=Array.isArray(a.weights)?a.weights:[],c=s.length>1;return g.jsxs("section",{className:"sec"+(c?" sec-gw":""),style:{"--sec-fs":a.fontSize||1},children:[g.jsxs("div",{className:"sec-h",children:[g.jsx("span",{className:"pill",children:a.name}),a.unit?g.jsx("span",{className:"unit",children:a.unit}):null]}),c&&g.jsx("div",{className:"gw-h","aria-hidden":"true",children:s.map(v=>g.jsxs("span",{className:"gw-cell",children:[v,"G"]},v))}),g.jsx("div",{className:"list",children:a.items.map((v,R)=>g.jsx(Kd,{item:v,weights:s,onOpen:m?E=>m(E,a):void 0},R))})]})}function Qd({card:a,layout:m,onOpenProduct:s}){if(m==="poster"){const c=[];for(a.sections.forEach(R=>{var L;const E=Math.min(3,Math.max(1,R.col||1));(c[L=E-1]||(c[L]=[])).push(R)});c.length<3;)c.push([]);const v=a.colWidths&&a.colWidths.length===3?a.colWidths:[1,1,1];return g.jsx(g.Fragment,{children:c.map((R,E)=>g.jsx("div",{className:"bcol",style:{flexGrow:v[E]},children:R.map((L,_)=>g.jsx(Ui,{section:L,onOpen:s},_))},E))})}if(m==="board"){const c=[[],[]],v=[0,0];return a.sections.forEach(R=>{const E=Math.max(1,R.items.length),L=v[0]<=v[1]?0:1;c[L].push(R),v[L]+=E}),g.jsx(g.Fragment,{children:c.map((R,E)=>g.jsx("div",{className:"bcol",children:R.map((L,_)=>g.jsx(Ui,{section:L,onOpen:s},_))},E))})}return g.jsx(g.Fragment,{children:a.sections.map((c,v)=>g.jsx(Ui,{section:c,onOpen:s},v))})}function Yd({legend:a}){const m=a.note?a.note.split(/\b(Only|not)\b/):[];return g.jsxs("aside",{className:"legend",children:[g.jsx("div",{className:"lg-rows",children:a.strains.map(s=>g.jsxs("div",{className:"lg-row",children:[g.jsx("span",{className:`lp lp-${s.color}`,children:s.name}),g.jsx("span",{className:"lg-tx",children:s.text})]},s.name))}),g.jsx("div",{className:"pure",children:m.map((s,c)=>s==="Only"||s==="not"?g.jsx("b",{children:s},c):g.jsx("span",{children:s},c))})]})}const Xd={instagram:g.jsx("span",{className:"fico ig",children:g.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.9","aria-hidden":"true",children:[g.jsx("rect",{x:"3.2",y:"3.2",width:"17.6",height:"17.6",rx:"5"}),g.jsx("circle",{cx:"12",cy:"12",r:"4"}),g.jsx("circle",{cx:"17.1",cy:"6.9",r:"1.15",fill:"#fff",stroke:"none"})]})}),mail:g.jsx("span",{className:"fico ml",children:g.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.9","aria-hidden":"true",children:[g.jsx("rect",{x:"2.8",y:"5",width:"18.4",height:"14",rx:"2.6"}),g.jsx("path",{d:"M3.4 6.4 12 13l8.6-6.6"})]})})};function Qu({footer:a,stacked:m}){return!a||!Array.isArray(a.socials)||a.socials.length===0?null:g.jsx("footer",{className:`ftr ${m?"ftr-stacked":""}`,children:g.jsx("div",{className:"ftr-in",children:a.socials.map((s,c)=>g.jsxs("div",{className:"fseg",children:[Xd[s.icon]||null,g.jsxs("div",{className:"ftx",children:[g.jsx("div",{className:"l1",children:s.l1}),g.jsx("div",{className:"l2",children:s.l2})]})]},c))})})}const Jd=`
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`,Zd=`
precision highp float;

uniform vec2  uRes;
uniform float uTime;
uniform float uSeed;
uniform float uForm;
uniform float uReveal;
uniform vec3  uTint;
uniform vec3  uAccent;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = p * 2.03 + 17.1;
    a *= 0.5;
  }
  return v;
}

mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

float sdSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  return length(pa - ba * h);
}

float sdBox(vec2 p, vec2 b, float r) {
  vec2 d = abs(p) - b + r;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r;
}

/* ---------- vormen, in een -1..1 vlak met y omhoog ---------- */

float bud(vec2 p) {
  float d = length(p) - 0.44;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float a = fi * 1.047 + uSeed * 2.3;
    float rr = 0.19 + 0.13 * hash(vec2(fi + 1.0, uSeed * 3.0));
    vec2 c = vec2(cos(a), sin(a)) * rr;
    float r0 = 0.29 + 0.10 * hash(vec2(fi + 7.0, uSeed));
    d = min(d, length(p - c) - r0);
  }
  d += 0.055 * fbm(p * 7.0 + uSeed * 5.0) - 0.025;
  return d;
}

float plate(vec2 q) {
  vec2 p = rot(-0.16 + uSeed * 0.12) * q;
  float d = sdBox(p, vec2(0.54, 0.30), 0.16);
  d += 0.035 * fbm(p * 6.0 + uSeed * 4.0) - 0.017;
  return d;
}

float cookie(vec2 q) {
  float d = length(q) - 0.50 + 0.065 * fbm(q * 4.5 + uSeed * 6.0);
  return d;
}

float joint(vec2 q) {
  vec2 p = rot(0.40) * q;
  p.x += 0.05;
  float t = clamp((p.x + 0.60) / 1.20, 0.0, 1.0);
  float w = mix(0.05, 0.19, t);
  float d = abs(p.y) - w;
  d = max(d, abs(p.x) - 0.60);
  return d;
}

float shape(vec2 p) {
  if (uForm < 0.5) return bud(p);
  if (uForm < 1.5) return plate(p);
  if (uForm < 2.5) return cookie(p);
  return joint(p);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);
  float t = uTime;

  /* ---------- achtergrond: diep groen met rook ---------- */
  float vig = smoothstep(1.25, 0.10, length(uv));
  vec3 col = mix(vec3(0.006, 0.012, 0.007), vec3(0.026, 0.050, 0.028), vig);
  col += uTint * fbm(uv * 2.1 + vec2(t * 0.05, -t * 0.036)) * 0.10;
  col += uTint * 0.11 * smoothstep(0.95, 0.0, length(uv - vec2(0.0, -0.42)));

  vec2 p = uv * 1.02;
  p.y += 0.05;

  float d = shape(p);
  float inside = smoothstep(0.010, -0.010, d);

  /* ---------- relief ---------- */
  float e = 0.007;
  float dx = shape(p + vec2(e, 0.0)) - shape(p - vec2(e, 0.0));
  float dy = shape(p + vec2(0.0, e)) - shape(p - vec2(0.0, e));
  vec3 n = normalize(vec3(dx, dy, 0.42));

  vec3 L = normalize(vec3(-0.52, 0.74, 0.52));
  float diff = clamp(dot(n, L), 0.0, 1.0);
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float spec = pow(clamp(dot(n, H), 0.0, 1.0), 22.0);
  float rim = pow(1.0 - clamp(n.z, 0.0, 1.0), 2.2);

  /* ---------- basiskleur per vorm ---------- */
  vec3 base = mix(vec3(0.085, 0.200, 0.075), uTint, 0.34);
  if (uForm > 0.5 && uForm < 1.5)      base = mix(vec3(0.230, 0.135, 0.055), uAccent, 0.26);
  else if (uForm > 1.5 && uForm < 2.5) base = mix(vec3(0.255, 0.170, 0.090), uAccent, 0.20);
  else if (uForm > 2.5)                base = mix(vec3(0.300, 0.275, 0.215), uAccent, 0.12);

  /* ---------- textuur per vorm ---------- */
  float grain = fbm(p * 11.0 + uSeed * 8.0);
  float fine  = vnoise(p * 90.0);
  float sparkle = 0.0;
  float detail  = 0.0;

  if (uForm < 0.5) {
    // flower: groene vlekken, oranje pistils, glinsterende trichomen
    detail = 0.55 + 0.45 * grain;
    float pist = 1e5;
    for (int i = 0; i < 9; i++) {
      float fi = float(i);
      float a = fi * 0.70 + uSeed * 3.1 + 0.10 * sin(t * 0.5 + fi);
      vec2 dir = vec2(cos(a), sin(a));
      vec2 a0 = dir * 0.16;
      vec2 a1 = dir * (0.40 + 0.14 * hash(vec2(fi + 2.0, uSeed)));
      pist = min(pist, sdSeg(p, a0, a1));
    }
    float pistMask = smoothstep(0.012, 0.0, pist) * inside;
    sparkle = (pow(vnoise(p * 46.0 + uSeed * 20.0), 12.0) * 0.8
             + pow(vnoise(p * 27.0 - uSeed * 9.0 + t * 0.04), 10.0) * 0.5) * inside;
    base = mix(base * detail, uAccent, pistMask * 0.85);
    sparkle += pistMask * 0.35;
  } else if (uForm < 1.5) {
    // hash: matte plaat, olieglans en veel kristallen
    detail = 0.70 + 0.30 * grain;
    sparkle = pow(vnoise(p * 34.0 + uSeed * 12.0), 8.0) * 1.6 * inside;
    base *= detail;
  } else if (uForm < 2.5) {
    // edible: kruimeldeeg met stukjes chocolade
    detail = 0.72 + 0.28 * grain;
    float crumbs = step(0.72, vnoise(p * 40.0 + uSeed * 15.0));
    float chips = smoothstep(0.045, 0.075, length(fract(p * 6.0 + uSeed * 4.0) - 0.5));
    base = mix(base * detail, vec3(0.16, 0.10, 0.06), (1.0 - chips) * 0.55);
    base = mix(base, vec3(0.05, 0.035, 0.02), crumbs * 0.25);
  } else {
    // joint: papiernerf, en een gloeiende tip met rook
    detail = 0.86 + 0.14 * sin(p.x * 120.0 + p.y * 30.0);
    vec2 tipQ = rot(-0.40) * (p - vec2(0.58, -0.245));
    float ember = smoothstep(0.14, 0.0, length(tipQ * vec2(1.0, 1.9)));
    base = mix(base * detail, uAccent, ember * 0.9);
    sparkle = ember * 1.4;
    float smoke = 0.0;
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      vec2 sp = tipQ + vec2(0.02 * sin(t * 0.7 + fi), 0.10 + fi * 0.11);
      smoke += smoothstep(0.20, 0.0, length(sp * vec2(1.6, 1.0))) * (0.35 - fi * 0.08);
    }
    base += vec3(0.5, 0.55, 0.5) * smoke * 0.35 * inside;
  }

  /* ---------- samenstellen ---------- */
  vec3 surf = base * (0.42 + 0.80 * diff);
  surf += vec3(1.0, 1.0, 0.94) * spec * 0.55;
  surf += uAccent * rim * 0.55;
  surf += vec3(1.0, 1.0, 0.9) * sparkle * 0.55;

  // lichte veeg over het oppervlak (houdt het levend zonder te knipperen)
  float sweepPos = mix(-1.35, 1.35, fract(t * 0.16));
  float band = exp(-pow((uv.x - uv.y * 0.35 - sweepPos) * 5.0, 2.0));
  surf += uAccent * band * 0.10 * inside;

  // zachte schaduw onder het onderwerp
  float shadow = smoothstep(0.40, -0.05, length((uv - vec2(0.0, -0.68)) * vec2(1.0, 1.9)));
  col *= 1.0 - 0.45 * shadow * (1.0 - inside);

  // halo rond het onderwerp
  col += uTint * 0.26 * smoothstep(0.42, 0.0, abs(d)) * (1.0 - inside);

  col = mix(col, surf, inside);

  // reveal: van onderen oplichtend
  float rev = smoothstep(uReveal - 0.25, uReveal, (uv.y * 0.5 + 0.5));
  col *= mix(0.15, 1.0, rev);
  col += uAccent * 0.10 * (1.0 - rev);

  gl_FragColor = vec4(col, 1.0);
}
`;function Yu(a,m,s){const c=a.createShader(m);return c?(a.shaderSource(c,s),a.compileShader(c),a.getShaderParameter(c,a.COMPILE_STATUS)?c:(console.error("[lightbox] shader:",a.getShaderInfoLog(c)),null)):null}const Bi=a=>{const m=String(a||"#b6ff5c").replace("#",""),s=m.length===3?m.split("").map(v=>v+v).join(""):m,c=parseInt(s,16);return[(c>>16&255)/255,(c>>8&255)/255,(c&255)/255]},Xu=a=>Bi(a).map(m=>Math.round(m*255)).join(", ");function ep({form:a,tint:m,accent:s,seed:c}){const v=I.useRef(null);return I.useEffect(()=>{const R=v.current;if(!R)return;const E=R.getContext("webgl",{antialias:!1,alpha:!1,depth:!1,stencil:!1})||R.getContext("experimental-webgl",{alpha:!1});if(!E){R.style.display="none";return}const L=Yu(E,E.VERTEX_SHADER,Jd),_=Yu(E,E.FRAGMENT_SHADER,Zd);if(!L||!_)return;const N=E.createProgram();if(E.attachShader(N,L),E.attachShader(N,_),E.linkProgram(N),!E.getProgramParameter(N,E.LINK_STATUS)){console.error("[lightbox] link:",E.getProgramInfoLog(N));return}E.useProgram(N);const p=E.createBuffer();E.bindBuffer(E.ARRAY_BUFFER,p),E.bufferData(E.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),E.STATIC_DRAW);const x=E.getAttribLocation(N,"a_pos");E.enableVertexAttribArray(x),E.vertexAttribPointer(x,2,E.FLOAT,!1,0,0);const C={res:E.getUniformLocation(N,"uRes"),time:E.getUniformLocation(N,"uTime"),seed:E.getUniformLocation(N,"uSeed"),form:E.getUniformLocation(N,"uForm"),reveal:E.getUniformLocation(N,"uReveal"),tint:E.getUniformLocation(N,"uTint"),accent:E.getUniformLocation(N,"uAccent")},j=Bi(m),Y=Bi(s),H=()=>{const ne=Math.min(window.devicePixelRatio||1,2),oe=Math.max(1,Math.round(R.clientWidth*ne)),K=Math.max(1,Math.round(R.clientHeight*ne));(R.width!==oe||R.height!==K)&&(R.width=oe,R.height=K,E.viewport(0,0,oe,K))},V=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Ee=performance.now();let ve=0;const O=ne=>{const oe=(ne-Ee)/1e3,K=Math.min(1,oe/.5)*1.35;E.uniform2f(C.res,R.width,R.height),E.uniform1f(C.time,V?4:oe),E.uniform1f(C.seed,c),E.uniform1f(C.form,a),E.uniform1f(C.reveal,K),E.uniform3f(C.tint,j[0],j[1],j[2]),E.uniform3f(C.accent,Y[0],Y[1],Y[2]),E.drawArrays(E.TRIANGLES,0,3)},te=ne=>{O(ne),ve=requestAnimationFrame(te)};H(),V?O(Ee):ve=requestAnimationFrame(te);const xe=new ResizeObserver(H);return xe.observe(R),()=>{cancelAnimationFrame(ve),xe.disconnect(),E.isContextLost()||(E.deleteBuffer(p),E.deleteShader(L),E.deleteShader(_),E.deleteProgram(N))}},[a,m,s,c]),g.jsx("canvas",{ref:v,className:"lb-fx","aria-hidden":"true"})}function tp(a,m){const s=String(a.price||"").trim();return s?!Array.isArray(m)||m.length<2?[]:m.map((c,v)=>({label:`${c} G`,value:v===0?s:ac(s,c)})):[]}function np({data:a,onClose:m}){const s=I.useRef(null),[c,v]=I.useState(!1);if(I.useEffect(()=>{if(!a)return;const C=j=>{j.key==="Escape"&&(j.stopPropagation(),m())};return window.addEventListener("keydown",C,!0),()=>window.removeEventListener("keydown",C,!0)},[a,m]),I.useEffect(()=>{if(!a)return;const C=requestAnimationFrame(()=>v(!0)),j=document.body.style.overflow;return document.body.style.overflow="hidden",s.current?.focus?.(),()=>{cancelAnimationFrame(C),v(!1),document.body.style.overflow=j}},[a]),!a)return null;const{info:R,item:E,sectionName:L,unit:_,weights:N}=a,p=tp(E,N),x=String(E.price||"").trim();return g.jsx("div",{className:`lb-ov${c?" on":""}`,onPointerDown:C=>{C.target===C.currentTarget&&m()},children:g.jsxs("div",{className:"lb",role:"dialog","aria-modal":"true","aria-label":E.name,style:{"--lb-tint":R.tint,"--lb-accent":R.accent,"--lb-tint-rgb":Xu(R.tint),"--lb-accent-rgb":Xu(R.accent)},children:[g.jsx("button",{ref:s,type:"button",className:"lb-x",onClick:m,"aria-label":"Sluiten",children:"✕"}),g.jsxs("div",{className:"lb-hero",children:[g.jsx(ep,{form:R.form,tint:R.tint,accent:R.accent,seed:R.seed}),g.jsx("span",{className:"lb-tag",children:R.classLabel})]}),g.jsxs("div",{className:"lb-body",children:[g.jsxs("div",{className:"lb-kicker",children:[L,_?g.jsx("span",{className:"lb-kicker-unit",children:_}):null]}),g.jsxs("h2",{className:"lb-name",children:[E.name,E.flag==="us"?g.jsx("span",{className:"lb-flag","aria-hidden":"true"}):null]}),x?g.jsxs("div",{className:"lb-price",children:[g.jsx("span",{className:"lb-price-main",children:x}),_?g.jsxs("span",{className:"lb-price-unit",children:["per ",_]}):null]}):null,p.length?g.jsx("div",{className:"lb-weights",children:p.map(C=>g.jsxs("span",{className:"lb-weight",children:[g.jsx("b",{children:C.label}),C.value]},C.label))}):null,g.jsx("p",{className:"lb-blurb",children:R.blurb}),g.jsxs("dl",{className:"lb-meta",children:[g.jsxs("div",{children:[g.jsx("dt",{children:"Genetics"}),g.jsx("dd",{children:R.lineage})]}),g.jsxs("div",{children:[g.jsx("dt",{children:"THC"}),g.jsx("dd",{children:R.thc})]}),R.flavour?g.jsxs("div",{children:[g.jsx("dt",{children:"Flavour"}),g.jsx("dd",{children:R.flavour})]}):null]}),R.effects.length?g.jsx("div",{className:"lb-effects",children:R.effects.map(C=>g.jsx("span",{className:"lb-effect",children:C},C))}):null,g.jsx("p",{className:"lb-note",children:R.note})]})]})})}const Ju=a=>String(a||"").toUpperCase().replace(/\s+/g," ").trim(),Zu={sativa:{label:"Sativa",tint:"#b6ff5c",accent:"#ffb347"},indica:{label:"Indica",tint:"#ff6b7f",accent:"#ff9a4d"},hybrid:{label:"Hybrid",tint:"#ffb02e",accent:"#ffd166"},hash:{label:"Hash",tint:"#e0a758",accent:"#ffcf8a"},edible:{label:"Edible",tint:"#c98a4b",accent:"#ffd8a3"},joint:{label:"Joint",tint:"#a8e04a",accent:"#ff9a3c"}},rp={g:"sativa",o:"hybrid",r:"indica"},ec={"ORACLE OCTANE":{type:"indica",thc:"22–28%",lineage:"Blackberry Octane × Black Oracle",effects:["Deep body stone","Euphoric","Munchies"],flavour:"dark berry, diesel, cream",blurb:"A sweet berry cloud that slowly turns into a heavy blanket over the whole body. Built for the end of the evening, not the middle of it."},SKYWALKER:{type:"hybrid",thc:"20–25%",lineage:"Skywalker × OG Kush (Skywalker OG)",effects:["Euphoric lift","Heavy body","Sleepy"],flavour:"earthy, pine, citrus, clove",blurb:"Starts with a short head-rush, then settles into the neck and shoulders. Myrcene-dominant, so it fades into a sofa-lock rather than a buzz."},"FRUITY PEBBLES":{type:"hybrid",thc:"18–26%",lineage:"Green Ribbon × Granddaddy Purple × Tahoe Alien",effects:["Uplifting","Giggly","Relaxed"],flavour:"berry, sweet cereal, tropical",blurb:"The cereal-shop classic: bright and chatty up top while the body quietly lets go. The most balanced daytime-leaning hybrid on this card."},GLITTERBOMB:{type:"indica",thc:"21–26%",lineage:"Grape Gas × OG Kush Breath",effects:["Giggly","Deep relaxation","Appetite"],flavour:"grape, fuel, blueberry",blurb:"Resin-coated and loud. The first ten minutes are social and giggly, after that it is a slow, syrupy body high. Heavy hitter for experienced smokers."},KILIMANJARO:{type:"sativa",thc:"15–20%",lineage:"Pure African landrace — Kenyan slopes of Mt. Kilimanjaro",effects:["Clear-headed","Energetic","Creative"],flavour:"citrus, sweet herb, pepper",blurb:"Untouched landrace sativa, known locally as “elephant killer”. Fast, bright and functional — the one to take before a walk through town."},"CALI KUSH":{type:"indica",thc:"18–24%",lineage:"OG Kush × Afghani indica lineage",effects:["Calm","Clear-headed","Munchies"],flavour:"earthy, pine, citrus fuel",blurb:"The classic Kush backbone: a warm pressure behind the eyes, no racing thoughts, and a serious appetite. Solid all-rounder for the evening."},AMNESIA:{type:"sativa",thc:"19–24%",lineage:"Dutch Haze × Asian & Jamaican lines (Amnesia core cut)",effects:["Cerebral","Talkative","Energetic"],flavour:"lemon, citrus peel, earthy",blurb:"The Amsterdam benchmark. A soaring, head-first high that keeps you moving and talking — and famously makes you forget where you put your lighter."},"ORGANIC GREEN":{type:"sativa",thc:"Ask the counter",lineage:"House selection — organically grown green",effects:["Mild uplift","Clear","Easy on the throat"],flavour:"fresh green, grass, sweet herb",blurb:"Our organic house green: grown without mineral feed, gently dried. Softer in potency than the hazes, which makes it a good first joint of the day."},ZENSATION:{type:"indica",thc:"20–24%",lineage:"Selected premium indica × stable white strain",effects:["Dreamy","Calm","Body-centred"],flavour:"sweet fruit, herbal, earthy",blurb:"Quietly strong. Almost no raciness — a warm, dreamy weight that makes films better and conversations slower."},"ORANGE GLUE":{type:"hybrid",thc:"20–25%",lineage:"Citrus (Orange Bud) × GG4 lineage",effects:["Euphoric","Heavy","Sticky"],flavour:"orange peel, pine, sweet gas",blurb:"Orange soda on the nose, glue on the fingers. Balanced on paper, but the GG4 side drags the body down after an hour."},"WHITE SHARK":{type:"indica",thc:"15–22%",lineage:"Great White Shark — Super Skunk × Brazilian × South Indian",effects:["Strong body effect","Calming","Pain relief"],flavour:"earthy, skunky, sweet",blurb:"A 1997 Cannabis Cup winner: dense, pale buds with a heavy, medicinal body effect. Less heady than its White-family cousins."},"LAVA CAKE":{thc:"Ask the counter",lineage:"Pressed from the Lava Cake cultivar (Thin Mint GSC × Grape Pie)",effects:["Warm body high","Cocoa-sweet","Relaxing"],flavour:"cacao, grape, roasted nut",blurb:"Soft, oily plate that melts under a flame. Sweet chocolate on the inhale, a slow warming body high after. Our trophy holder for a reason."},"24K":{thc:"Ask the counter",lineage:"Golden blonde sieve, finely pressed",effects:["Clear","Uplifting","Cerebral"],flavour:"citrus, liquorice, spice",blurb:"The gold-coloured grade: fine trichome heads with almost no plant material, so the high stays light and clear instead of heavy."},ROYAL:{thc:"Ask the counter",lineage:"Royal grade — first sieve of the harvest",effects:["Full","Warm","Balanced"],flavour:"spice, leather, dark honey",blurb:"The first pass over the harvest, before anything else is touched. Richer and darker than the blonde grades, with a full, rounded smoke."},"MORROCAN DREAM":{thc:"Ask the counter",lineage:"Moroccan import, traditionally sieved",effects:["Soft","Even","Social"],flavour:"sweet earth, mint, tobacco leaf",blurb:"Classic Moroccan: pliable, sandy-brown and easy to crumble. The taste of every coffeeshop in this city for the last forty years."},"CHOCO FUDGE":{thc:"Ask the counter",lineage:"Dark, soft pressed plate",effects:["Deep","Slow","Heavy"],flavour:"cocoa, coffee, dark earth",blurb:"Dark and sticky, almost fudge-like to the touch. Burns slow and heavy — a little goes a long way in a joint."},"SUPER POLM":{thc:"Ask the counter",lineage:"Classic Dutch polm — hand-rubbed Moroccan",effects:["Smooth","Mellow","Everyday"],flavour:"earthy, herbal, hay",blurb:"The workhorse of the card: hand-rubbed, soft and forgiving. Easy to roll with, easy to smoke, and steady from start to finish."},"GOLDEN MOON":{thc:"Ask the counter",lineage:"Baked in-house, 0.5 g of cannabis per piece",effects:["Body high","Long lasting","Sleepy"],flavour:"Pandan, Coconut Milk, White Chocolate",blurb:"Our strongest baked item. It creeps in after 45–90 minutes and stays for hours — far longer than a joint, and much harder to judge."},"PASTRY COOKIES":{thc:"Ask the counter",lineage:"Baked in-house, 0.5 g of cannabis per piece",effects:["Gentle","Warm","Relaxing"],flavour:"butter, vanilla, light cannabis",blurb:"A soft butter cookie with a mild, friendly dose. The easiest way in if you have never eaten cannabis before."},BROWNIE:{thc:"Ask the counter",lineage:"Baked in-house, 0.5 g of cannabis per piece",effects:["Heavy","Relaxing","Long lasting"],flavour:"dark chocolate, cocoa, earthy",blurb:"Dense, fudgy and the classic for a reason. The cocoa hides the taste of the cannabis almost completely — which is exactly why you should not take a second one too soon."},"PURE JOINT":{thc:"Ask the counter",lineage:"Pure flower, rolled in-house — no tobacco",effects:["Full flavour","Clean high","No nicotine"],flavour:"as the strain",blurb:"Rolled with flower only. Nothing is blended in, so what you taste is exactly what is in the jar behind the counter."},"CHOCO FUDGE JOINT":{thc:"Ask the counter",lineage:"Choco Fudge hash, rolled in-house",effects:["Smooth","Warm","Mellow"],flavour:"cocoa, coffee, dark earth",blurb:"A pre-rolled with our Choco Fudge plate instead of flower. Slower to light, softer in the throat, deeper in the body."},"KUSH JOINT":{thc:"Ask the counter",lineage:"Kush flower, rolled in-house",effects:["Calm","Body-centred","Munchies"],flavour:"earthy, pine, citrus",blurb:"The Kush profile in a ready-made: warm, round and reliable. No surprises, nothing sharp."},"AMNESIA JOINT":{thc:"Ask the counter",lineage:"Amnesia sativa, rolled in-house",effects:["Cerebral","Social","Energetic"],flavour:"lemon, citrus, earthy",blurb:"The Amsterdam sativa, rolled for you. Bright and talkative — the one to share at the start of the night rather than the end."},"SUPER POLM JOINT":{thc:"Ask the counter",lineage:"Super Polm hash, rolled in-house",effects:["Mellow","Even","Everyday"],flavour:"earthy, herbal, classic polm",blurb:"Our cheapest way to smoke hash properly: the classic polm roll-up, ready to go."},"ZENSATION JOINT":{thc:"Ask the counter",lineage:"Zensation indica, rolled in-house",effects:["Dreamy","Calm","Sleepy"],flavour:"sweet fruit, herbal",blurb:"Zensation pre-rolled: soft, sweet and quietly heavy. The last joint of the night, not the first."}},tc={flower:{thc:"Ask the counter",lineage:"House selection",blurb:"Ask the counter for the genetics and the current strength of this batch."},hash:{thc:"Ask the counter",lineage:"Sieved and pressed resin",blurb:"Quality, texture and strength differ per block — ask the counter what is in today."},edible:{thc:"Ask the counter",lineage:"Baked, cannabis-infused",blurb:"Give it 60–90 minutes before deciding you need more."},joint:{thc:"Ask the counter",lineage:"Rolled in-house",blurb:"Ask the counter what went into this one."}},op={flower:"Cultivar data is indicative — potency differs per harvest and per batch. Ask the counter for the current percentage.",hash:"Hash is graded on sieve and texture, not on a fixed percentage. Ask the counter to show you the block before you buy.",edible:"Start with one piece and wait at least 60–90 minutes. Edibles last far longer than a joint.",joint:"Rolled in-house. Pure joints contain no tobacco."},lp=a=>/HASH/.test(a)?"hash":/(EDIBLE|SNACK|SWEET|CAKE)/.test(a)?"edible":/(JOINT|PRE-ROLL|PREROLL)/.test(a)?"joint":"flower",ip={flower:0,hash:1,edible:2,joint:3},ap=a=>String(a).split("").reduce((m,s)=>m+s.charCodeAt(0),0)%97/23;function sp(a,m){const s=Ju(m&&m.name);if(!s)return null;const c=lp(Ju(a)),v=s.replace(/\s+(JOINT|PRE-ROLL)(\s|$)/,"").trim(),R=ec[s]||ec[v]||null,E=rp[String(m&&m.dot||"").toLowerCase()]||null,L=R&&R.type||E||"hybrid",_=c==="hash"||c==="edible"?c:L,N=Zu[_]||Zu.hybrid,p=tc[c]||tc.flower;return{kind:c,form:ip[c]??0,classKey:_,classLabel:N.label,tint:N.tint,accent:N.accent,seed:ap(s),thc:R&&R.thc||p.thc,lineage:R&&R.lineage||p.lineage,effects:R&&R.effects||[],flavour:R&&R.flavour||"",blurb:R&&R.blurb||p.blurb,note:op[c]}}const up="attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }",cp=`
precision highp float;

uniform vec2  uRes;
uniform vec2  uOrigin;   // brandtip in genormaliseerde coördinaten (0..1, y vanaf onder)
uniform float uTime;
uniform float uInt;      // intensiteit uit de instellingen

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = p * 2.07 + vec2(1.3, 7.1);
    a *= 0.52;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;

  float h  = uv.y - uOrigin.y;              // hoogte boven de tip
  float dx = (uv.x - uOrigin.x) * aspect;   // horizontaal, in schermhoogte-eenheden

  // buiten de pluim niets tekenen
  if (h < -0.01 || h > 0.62) {
    gl_FragColor = vec4(0.0);
    return;
  }

  // de pluim stijgt ~40% van de schermhoogte en krult naar LINKS (de kaart in),
  // zodat hij over de PRE-ROLLED-regels drijft in plaats van de schermrand in
  float rise = clamp(h / 0.40, 0.0, 1.0);
  float sway = sin(rise * 5.5 + uTime * 0.55) * 0.030 * rise;
  float cx   = -0.22 * rise * rise + sway;
  float w    = 0.011 + 0.082 * rise;

  float core = exp(-pow((dx - cx) / w, 2.0) * 2.1);

  // turbulentie schuift mee omhoog met de rook
  vec2 nq = vec2((dx - cx) * 24.0, h * 13.0 - uTime * 0.85);
  float turb = fbm(nq + vec2(0.0, fbm(nq * 0.5 + uTime * 0.30) * 1.35));

  float smoke = core * smoothstep(0.28, 0.70, turb);
  smoke *= smoothstep(0.60, 0.10, h);      // lost bovenaan op
  smoke *= smoothstep(-0.005, 0.05, h);    // niets onder de tip
  smoke *= 0.60 + 0.40 * smoothstep(0.0, 0.22, h);

  // dunne nevenpluim voor een natuurlijker silhouet
  float wisp = exp(-pow((dx - cx * 0.45) / (w * 0.45), 2.0))
             * smoothstep(0.52, 0.92, turb) * 0.30;
  smoke += wisp * smoothstep(0.5, 0.06, h);

  float a = clamp(smoke * 1.30 * uInt, 0.0, 1.0) * 0.82;

  // onderaan iets koeler/groener, bovenaan bijna wit — rook die oplicht
  vec3 col = mix(vec3(0.70, 0.92, 0.72), vec3(1.0), smoothstep(0.0, 0.30, h));

  gl_FragColor = vec4(col, a);
}
`;function nc(a,m,s){const c=a.createShader(m);return c?(a.shaderSource(c,s),a.compileShader(c),a.getShaderParameter(c,a.COMPILE_STATUS)?c:(console.warn("[rook] shader:",a.getShaderInfoLog(c)),null)):null}function fp(a){const m=[["webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!1,depth:!1,stencil:!1}],["webgl",{alpha:!0}],["experimental-webgl",{alpha:!0}]];for(const[s,c]of m){let v=null;try{v=a.getContext(s,c)}catch{}if(v&&!v.isContextLost())return v}return null}const rc=.63,oc=.475;function dp({active:a=!0,intensity:m=1,calm:s=!1,perf:c}){const v=I.useRef(null),[R,E]=I.useState(0),L=I.useRef(0),_=I.useRef({intensity:m,calm:s,perf:c});return _.current={intensity:m,calm:s,perf:c},I.useEffect(()=>{if(!a)return;const N=v.current;if(!N)return;const p=fp(N);if(!p){L.current<3&&(L.current+=1,E(f=>f+1));return}L.current=0;const x=nc(p,p.VERTEX_SHADER,up),C=nc(p,p.FRAGMENT_SHADER,cp);if(!x||!C)return;const j=p.createProgram();if(p.attachShader(j,x),p.attachShader(j,C),p.linkProgram(j),!p.getProgramParameter(j,p.LINK_STATUS)){console.warn("[rook] link:",p.getProgramInfoLog(j));return}p.useProgram(j);const Y=p.createBuffer();p.bindBuffer(p.ARRAY_BUFFER,Y),p.bufferData(p.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),p.STATIC_DRAW);const H=p.getAttribLocation(j,"a_pos");p.enableVertexAttribArray(H),p.vertexAttribPointer(H,2,p.FLOAT,!1,0,0);const V=p.getUniformLocation(j,"uRes"),Ee=p.getUniformLocation(j,"uOrigin"),ve=p.getUniformLocation(j,"uTime"),O=p.getUniformLocation(j,"uInt"),te=()=>{const f=_.current.perf||{},S=Math.min(window.devicePixelRatio||1,1.5)*(f.smokeDpr??.68),D=Math.max(2,Math.round(window.innerWidth*S)),W=Math.max(2,Math.round(window.innerHeight*S));(N.width!==D||N.height!==W)&&(N.width=D,N.height=W,p.viewport(0,0,D,W))};te();let xe=rc,ne=oc,oe=!1,K=1;const ie=()=>{const f=document.querySelector(".illus img");if(oe=!1,f){const D=f.getBoundingClientRect();if(D.width>1&&D.height>1){const W=D.left+rc*D.width,Z=D.bottom-oc*D.height;xe=W/window.innerWidth,ne=1-Z/window.innerHeight,oe=!0}}const S=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--joint-smoke")||"1");K=Number.isFinite(S)?S:1};ie();const ge=window.matchMedia("(prefers-reduced-motion: reduce)").matches||s,Ce=performance.now(),ae=zr((_.current.perf||{}).maxFps??45);let re=0;const ue=f=>{te(),oe&&p.uniform2f(Ee,xe,ne),p.uniform2f(V,N.width,N.height),p.uniform1f(ve,ge?8:(f-Ce)/1e3),p.uniform1f(O,Math.max(0,(oe?1:0)*K*_.current.intensity)),p.drawArrays(p.TRIANGLES,0,3)},de=f=>{ae(f)&&ue(f),re=requestAnimationFrame(de)};ge?ue(Ce):re=requestAnimationFrame(de);const ce=f=>{f.preventDefault(),cancelAnimationFrame(re),re=0},le=()=>E(f=>f+1);N.addEventListener("webglcontextlost",ce),N.addEventListener("webglcontextrestored",le);const F=()=>{document.hidden?(cancelAnimationFrame(re),re=0):(ie(),!ge&&!re&&(re=requestAnimationFrame(de)))},U=()=>{te(),ie(),ge&&ue(performance.now())},M=setInterval(ie,300);return document.addEventListener("visibilitychange",F),window.addEventListener("resize",U),document.addEventListener("scroll",ie,!0),()=>{cancelAnimationFrame(re),clearInterval(M),document.removeEventListener("visibilitychange",F),window.removeEventListener("resize",U),document.removeEventListener("scroll",ie,!0),N.removeEventListener("webglcontextlost",ce),N.removeEventListener("webglcontextrestored",le),p.isContextLost()||(p.deleteBuffer(Y),p.deleteShader(x),p.deleteShader(C),p.deleteProgram(j))}},[R,a]),a?g.jsx("canvas",{ref:v,className:"jsm-canvas","aria-hidden":"true"},R):null}function pp({src:a}){const[m,s]=I.useState(a?"loading":"off"),c=I.useRef(null),v=I.useRef(null);return I.useEffect(()=>{s(a?"loading":"off");const R=c.current;R&&R.complete&&R.naturalWidth>0&&s("ok")},[a]),I.useLayoutEffect(()=>{const R=v.current;if(!R)return;const E=R.closest(".board")||R.parentElement;if(!E)return;const L=()=>{const p=E.getBoundingClientRect(),x=R.closest(".app"),C=x?x.getBoundingClientRect().bottom:window.innerHeight,j=Math.max(0,Math.ceil(C-p.bottom-2));R.style.setProperty("--illus-drop",`${j}px`)};L();const _=new ResizeObserver(L);try{_.observe(E),_.observe(document.documentElement)}catch{}window.addEventListener("resize",L);const N=setTimeout(L,120);return()=>{clearTimeout(N),_.disconnect(),window.removeEventListener("resize",L)}},[a,m]),!a||m==="error"?null:g.jsx("div",{ref:v,className:`illus ${m==="ok"?"on":""}`,"aria-hidden":"true",children:g.jsxs("div",{className:"iwrap",children:[g.jsx("img",{ref:c,src:a,alt:"",onLoad:()=>s("ok"),onError:()=>s("error")}),g.jsx("span",{className:"jtip"})]})})}const hp=[[200,120],[165,165],[235,165],[140,225],[200,225],[260,225],[112,290],[165,290],[235,290],[288,290],[92,355],[150,355],[210,355],[270,355],[320,355],[135,405],[200,405],[265,405]],mp=Array.from({length:26},(a,m)=>({i:m,dur:4.6+m%7*.55,begin:-(m*.37),kind:m%4}));function gp({x:a,y:m,s=1}){return g.jsx("g",{transform:`translate(${a} ${m}) scale(${s})`,children:g.jsx("path",{className:"xmas-tree-star",d:"M0,-13 L3.8,-4 L13,-4 L5.5,2 L8.4,11 L0,6 L-8.4,11 L-5.5,2 L-13,-4 L-3.8,-4 Z"})})}function vp({calm:a}){return g.jsxs("svg",{className:`xmas-tree-svg ${a?"calm":""}`,viewBox:"0 0 400 520",role:"img","aria-label":"Geanimeerde kerstboom",children:[g.jsxs("defs",{children:[g.jsxs("linearGradient",{id:"xmasTreeGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[g.jsx("stop",{offset:"0",stopColor:"#4aaa5a"}),g.jsx("stop",{offset:"0.55",stopColor:"#1d7038"}),g.jsx("stop",{offset:"1",stopColor:"#0a3d20"})]}),g.jsxs("radialGradient",{id:"xmasTreeSpark",children:[g.jsx("stop",{offset:"0",stopColor:"#ffffff",stopOpacity:"1"}),g.jsx("stop",{offset:"0.25",stopColor:"#bfe9ff",stopOpacity:"0.65"}),g.jsx("stop",{offset:"1",stopColor:"#7fd0ff",stopOpacity:"0"})]}),g.jsx("path",{id:"xmasTreePath",d:"M200,52 L120,215 L152,215 L82,330 L118,330 L52,430 L348,430 L282,330 L318,330 L248,215 L280,215 Z"})]}),g.jsx("ellipse",{className:"xmas-tree-ground",cx:"200",cy:"482",rx:"150",ry:"14"}),g.jsx("path",{className:"xmas-tree-trunk",d:"M176,426 L224,426 L232,478 L168,478 Z"}),g.jsx("path",{className:"tree-tier t1",pathLength:"1",d:"M200,55 L120,215 L280,215 Z"}),g.jsx("path",{className:"tree-tier t2",pathLength:"1",d:"M200,150 L82,330 L318,330 Z"}),g.jsx("path",{className:"tree-tier t3",pathLength:"1",d:"M200,248 L52,430 L348,430 Z"}),g.jsx("path",{className:"tree-edge e1",pathLength:"1",d:"M200,55 L120,215 L280,215 Z"}),g.jsx("path",{className:"tree-edge e2",pathLength:"1",d:"M200,150 L82,330 L318,330 Z"}),g.jsx("path",{className:"tree-edge e3",pathLength:"1",d:"M200,248 L52,430 L348,430 Z"}),hp.map(([m,s],c)=>g.jsx("circle",{className:`xmas-tree-orn o${c%4}`,cx:m,cy:s,r:c%3===0?5:3.8,style:{animationDelay:`${1.4+c*.07}s`}},c)),g.jsx("circle",{className:"xmas-tree-star-glow",cx:"200",cy:"48",r:"26",fill:"url(#xmasTreeSpark)"}),g.jsx(gp,{x:200,y:48,s:1.7}),g.jsx("g",{className:"xmas-tree-particles",children:mp.map(({i:m,dur:s,begin:c,kind:v})=>v===0?g.jsxs("circle",{className:"xmas-tree-particle",r:m%3===0?3:2,children:[!a&&g.jsx("animateMotion",{dur:`${s}s`,begin:`${c}s`,repeatCount:"indefinite",rotate:"auto",children:g.jsx("mpath",{href:"#xmasTreePath"})}),a&&g.jsx("animate",{attributeName:"opacity",values:"0.35;0.9;0.35",dur:"3s",repeatCount:"indefinite"})]},m):g.jsxs("path",{className:`xmas-tree-particle p${v}`,d:"M0,-2.6 L0.8,-0.8 L2.6,0 L0.8,0.8 L0,2.6 L-0.8,0.8 L-2.6,0 L-0.8,-0.8 Z",children:[!a&&g.jsx("animateMotion",{dur:`${s}s`,begin:`${c}s`,repeatCount:"indefinite",rotate:"auto",children:g.jsx("mpath",{href:"#xmasTreePath"})}),a&&g.jsx("animate",{attributeName:"opacity",values:"0.35;0.9;0.35",dur:"3s",repeatCount:"indefinite"})]},m))}),g.jsx("circle",{className:"xmas-tree-halo",cx:"200",cy:"250",r:"120",fill:"url(#xmasTreeSpark)"})]})}function yp({calm:a=!1}){const m=I.useRef(null);return I.useLayoutEffect(()=>{const s=m.current;if(!s)return;const c=s.closest(".board")||s.parentElement;if(!c)return;const v=()=>{const L=c.getBoundingClientRect(),_=s.closest(".app"),N=_?_.getBoundingClientRect().bottom:window.innerHeight;s.style.setProperty("--illus-drop",`${Math.max(0,Math.ceil(N-L.bottom-2))}px`)};v();const R=new ResizeObserver(v);try{R.observe(c),R.observe(document.documentElement)}catch{}window.addEventListener("resize",v);const E=setTimeout(v,120);return()=>{clearTimeout(E),R.disconnect(),window.removeEventListener("resize",v)}},[]),g.jsx("div",{ref:m,className:"illus xmas-tree on","aria-hidden":"true",children:g.jsx("div",{className:"iwrap",children:g.jsx(vp,{calm:a})})})}const wp=""+new URL("hand-joint-B_vVDopG.png",import.meta.url).href,Sp=""+new URL("qr-review-DxH8VmVQ.jpg",import.meta.url).href,lc={"hand-joint.png":wp,"qr-review.jpg":Sp},ic={neon:{c1:"rgba(206, 255, 100, 0.98)",c2:"rgba(158, 224, 44, 0.96)",glow:"rgba(140, 235, 30, 0.5)",txt:"#0a0f05"},wit:{c1:"rgba(247, 252, 239, 0.98)",c2:"rgba(214, 226, 203, 0.96)",glow:"rgba(255, 255, 255, 0.4)",txt:"#0a0f05"},rood:{c1:"rgba(255, 122, 122, 0.98)",c2:"rgba(230, 69, 57, 0.96)",glow:"rgba(255, 90, 80, 0.55)",txt:"#fff2ef"},oranje:{c1:"rgba(255, 196, 107, 0.98)",c2:"rgba(246, 131, 44, 0.96)",glow:"rgba(255, 170, 60, 0.55)",txt:"#2b1503"},blauw:{c1:"rgba(126, 200, 255, 0.98)",c2:"rgba(47, 155, 255, 0.96)",glow:"rgba(80, 180, 255, 0.55)",txt:"#04203a"},paars:{c1:"rgba(211, 178, 255, 0.98)",c2:"rgba(154, 91, 255, 0.96)",glow:"rgba(170, 110, 255, 0.55)",txt:"#180338"}};function xp(){const[a,m]=I.useState(null),[s]=I.useState(kd),[c,v]=I.useState(()=>{try{return parseInt(localStorage.getItem("hd.card")||"0",10)===1?1:0}catch{return 0}}),[R,E]=I.useState(null),[L,_]=I.useState(bu),[N,p]=I.useState(0),[x,C]=I.useState(()=>window.innerWidth/Math.max(1,window.innerHeight)),j=I.useRef(null),[Y,H]=I.useState(1),[V,Ee]=I.useState(0),ve=I.useMemo(()=>{const Q=parseFloat(new URLSearchParams(window.location.search).get("rot"));return Number.isFinite(Q)&&Q>=0?Q:null},[]);I.useEffect(()=>{let Q=!0;return gd().then(ke=>{Q&&m(ke)}).catch(ke=>console.error("[app] config laden mislukt",ke)),()=>{Q=!1}},[]),I.useEffect(()=>{const Q=()=>C(window.innerWidth/Math.max(1,window.innerHeight));return window.addEventListener("resize",Q),window.addEventListener("orientationchange",Q),()=>{window.removeEventListener("resize",Q),window.removeEventListener("orientationchange",Q)}},[]);const O=I.useMemo(()=>a?{...a.profiles[s]||a.profiles.ipad||Object.values(a.profiles)[0],...ve!==null?{rotationSeconds:ve}:{}}:null,[a,s,ve]),te=I.useMemo(()=>O?Ed(O.layout||"auto",x):"poster",[O,x]);I.useEffect(()=>{const Q=j.current;if(!Q)return;let ke=0;const $e=()=>{const Rt=Array.from(Q.children).filter(Oe=>getComputedStyle(Oe).position!=="absolute");let Dt=Q.scrollHeight;Rt.length&&(Dt=te==="portrait"?Rt.reduce((Oe,Ut)=>Oe+Ut.scrollHeight,0)+(parseFloat(getComputedStyle(Q).rowGap)||0)*(Rt.length-1):Math.max(...Rt.map(Oe=>Oe.scrollHeight)));let an=Q.clientHeight;const gt=Q.closest(".app");if(gt&&gt!==Q){const Oe=getComputedStyle(gt);let Ut=gt.clientHeight-(parseFloat(Oe.paddingTop)||0)-(parseFloat(Oe.paddingBottom)||0);for(const En of gt.children){if(En===Q)continue;const sn=getComputedStyle(En);sn.position==="fixed"||sn.position==="absolute"||(Ut-=En.getBoundingClientRect().height+(parseFloat(sn.marginTop)||0)+(parseFloat(sn.marginBottom)||0))}const Kn=getComputedStyle(Q);Ut-=(parseFloat(Kn.marginTop)||0)+(parseFloat(Kn.marginBottom)||0),an=Math.max(0,Math.min(Ut,Q.clientHeight))}if(!an||!Dt)return;let Ct=Math.min(1,Math.max(.28,an/Dt));te==="portrait"&&x<=1.05&&(Ct=1),H(Oe=>Math.abs(Oe-Ct)<.005?Oe:Ct),Ee(Oe=>Math.abs(Oe-Dt)<1?Oe:Dt)},ot=()=>{cancelAnimationFrame(ke),ke=requestAnimationFrame($e)};ot();const kn=new ResizeObserver(ot);return kn.observe(Q),Array.from(Q.children).forEach(Rt=>kn.observe(Rt)),document.fonts?.ready&&document.fonts.ready.then(ot).catch(()=>{}),window.addEventListener("resize",ot),()=>{kn.disconnect(),cancelAnimationFrame(ke),window.removeEventListener("resize",ot)}},[a,c,te,x]),I.useEffect(()=>{if(O){const Q=document.documentElement;Q.style.setProperty("--ts",String(O.textScale??1)),Q.style.setProperty("--font",O.fontFamily||"Poppins"),Q.style.setProperty("--ftr-ts",String(O.footerTextScale??1));const ke=O.hueShift??0,$e=O.saturation??1;Q.style.setProperty("--hue",`${ke}deg`),Q.style.setProperty("--sat",String($e));const ot=ke!==0||$e!==1;Q.dataset.hue=ot?"on":"off"}},[O]),I.useEffect(()=>{const Q=O?Uu(O.perfMode).heavyCss===!1:!1;document.documentElement.classList.toggle("perf-light",Q)},[O]),I.useEffect(()=>{if(!a||!O)return;const Q=O.rotationSeconds||0;if(Q<=0)return;const ke=setInterval(()=>{v($e=>{const ot=$e===0?1:0;try{localStorage.setItem("hd.card",String(ot))}catch{}return ot})},Q*1e3);return()=>clearInterval(ke)},[a,O,N]),I.useEffect(()=>{},[]),I.useEffect(()=>{const Q=setInterval(()=>_(bu()),6e4);return()=>clearInterval(Q)},[]),I.useEffect(()=>{let Q=null;const ke=async()=>{try{!Q&&navigator.wakeLock&&(Q=await navigator.wakeLock.request("screen"))}catch{}};ke();const $e=()=>{!document.hidden&&!Q&&ke()};return document.addEventListener("visibilitychange",$e),()=>{document.removeEventListener("visibilitychange",$e);try{Q?.release()}catch{}}},[]);const xe=I.useCallback(Q=>{v(Q);try{localStorage.setItem("hd.card",String(Q))}catch{}p(ke=>ke+1)},[]),ne=I.useCallback((Q,ke)=>{const $e=sp(ke.name,Q);$e&&E({info:$e,item:Q,sectionName:ke.name,unit:ke.unit||"",weights:Array.isArray(ke.weights)?ke.weights:[]})},[]),oe=I.useCallback(()=>E(null),[]);if(I.useEffect(()=>{O&&O.showProductInfo===!1&&E(null)},[O]),I.useEffect(()=>{a&&(document.title=`Happy Days Coffeeshop — ${a.cards[c]?.label||"Menu"}`)},[a,c]),!a||!O)return g.jsx("div",{className:"splash",children:g.jsx(qu,{})});const K=a.cards[c]||a.cards[0],ie=K.type==="drinks",ge=O.background==="particles"?1:0,Ce=O.showIllustration!==!1&&te==="poster",ae=(ie?a.illustrations?.drinks:a.illustrations?.weed)||"",re=ae?lc[ae]||new URL(ae,document.baseURI).href:"",ue=a.illustrations?.qr||"",de=ue?lc[ue]||new URL(ue,document.baseURI).href:"",ce=!!O.calm,le=O.showMenuButton!==!1,F=O.showProductInfo!==!1,U=O.liquidGlass!==!1,M=(O.menuButtonLabel||"").trim(),f=typeof O.menuButtonSize=="number"&&O.menuButtonSize>0?O.menuButtonSize:1,S=ic[O.menuButtonColor]||ic.neon,D=O.menuFx!==!1,W=typeof O.qrScale=="number"&&O.qrScale>0?O.qrScale:1,Z=String(O.qrTitle||"").trim(),fe=O.fxGlow??1,ye=O.smokeIntensity??1,he=O.clouds||"off",we=L||O.theme==="kerst",Ge=we&&!ie&&(ae==="hand-joint.png"||!ae),mt=Uu(O.perfMode);return g.jsxs(g.Fragment,{children:[g.jsx(Nd,{mode:ge,speed:O.bgSpeed??1,gain:O.bgGain??1,perf:mt}),he!=="off"&&g.jsx(Md,{mode:he,speed:O.cloudSpeed??1,density:O.cloudDensity??1,tint:O.cloudTint||"#8fe07a",calm:ce,perf:mt}),g.jsx("div",{className:"fx-vignette","aria-hidden":"true"}),g.jsx("div",{className:"fx-noise","aria-hidden":"true"}),g.jsx(dp,{active:Ce&&!Ge,intensity:ye,calm:ce,perf:mt}),g.jsxs("div",{className:`app fx-${te} ${x>1.05?"orient-land":"orient-port"} ${we?"theme-xmas":""} ${U?"liquid-glass":""}`,children:[D&&(!U||te==="portrait")&&g.jsx(Ud,{glow:fe,calm:ce,perf:mt}),U&&te!=="portrait"&&g.jsx(Gd,{boardKey:`${K.id}-${te}`,perf:mt}),g.jsx(Id,{active:we,calm:ce,weight:O.xmasWeight??1,perf:mt}),g.jsxs("header",{className:`hdr ${K.headerLayout==="centered"?"hdr-centered":""}`,children:[g.jsx(qu,{xmas:we}),K.headerLayout==="centered"&&g.jsx(Qu,{footer:K.footer!==void 0?K.footer:a.footer,stacked:!0}),g.jsxs("div",{className:"qr-wrap",style:{"--qr-scale":String(W)},children:[Z?g.jsx("span",{className:"qr-title",children:Z}):null,g.jsx("div",{className:"qr-slot",title:"QR-code voor review (bestandsnaam in menu.json → illustrations.qr)",children:de?g.jsx("img",{className:"qr-img",src:de,alt:Z||"Review QR-code"}):g.jsx("span",{className:"qr-ph",children:"QR"})}),g.jsx("span",{className:"qr-label",children:a.illustrations?.qrText||"SHARE YOUR EXPERIENCE"})]}),K.headerLayout!=="centered"&&K.legend&&a.legend&&g.jsx(Yd,{legend:a.legend})]}),g.jsxs("main",{className:`board card-fade ${ie?"board-drinks":""}`,ref:j,"data-fit":Y<.999?Y.toFixed(3):"1",style:Y<.999?te==="portrait"?{transform:`scale(${Y})`,transformOrigin:"top center",height:V?`${Math.round(V*Y)}px`:void 0}:{transform:`scale(${Y})`,transformOrigin:"top left",width:`${100/Y}%`}:void 0,children:[g.jsx(Qd,{card:K,layout:te,onOpenProduct:ie||!F?void 0:ne}),Ce&&(Ge?g.jsx(yp,{calm:ce}):g.jsx(pp,{src:re,intensity:ye,calm:ce}))]},`${K.id}-${te}`),K.headerLayout!=="centered"&&g.jsx(Qu,{footer:K.footer!==void 0?K.footer:a.footer}),le&&g.jsx("button",{type:"button",className:"show-menu-btn",style:{"--smb1":S.c1,"--smb2":S.c2,"--smb-glow":S.glow,"--smb-txt":S.txt,"--smb-size":String(f)},onClick:()=>xe((c+1)%Math.max(1,a.cards.length)),children:a.cards.length>1?g.jsxs(g.Fragment,{children:[g.jsx("span",{className:"smb-arrow","aria-hidden":"true",children:"›"}),M||(ie?"Show weed menu":"Show drinks menu")]}):M||K.label}),g.jsx(np,{data:R,onClose:oe})]}),g.jsx("div",{className:"grain","aria-hidden":"true"})]})}md.createRoot(document.getElementById("root")).render(g.jsx(ud.StrictMode,{children:g.jsx(xp,{})}));
