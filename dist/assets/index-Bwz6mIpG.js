(function(){const m=document.createElement("link").relList;if(m&&m.supports&&m.supports("modulepreload"))return;for(const x of document.querySelectorAll('link[rel="modulepreload"]'))d(x);new MutationObserver(x=>{for(const N of x)if(N.type==="childList")for(const S of N.addedNodes)S.tagName==="LINK"&&S.rel==="modulepreload"&&d(S)}).observe(document,{childList:!0,subtree:!0});function u(x){const N={};return x.integrity&&(N.integrity=x.integrity),x.referrerPolicy&&(N.referrerPolicy=x.referrerPolicy),x.crossOrigin==="use-credentials"?N.credentials="include":x.crossOrigin==="anonymous"?N.credentials="omit":N.credentials="same-origin",N}function d(x){if(x.ep)return;x.ep=!0;const N=u(x);fetch(x.href,N)}})();function ff(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Ga={exports:{}},Vr={},$a={exports:{}},pe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _u;function pf(){if(_u)return pe;_u=1;var i=Symbol.for("react.element"),m=Symbol.for("react.portal"),u=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),N=Symbol.for("react.provider"),S=Symbol.for("react.context"),R=Symbol.for("react.forward_ref"),b=Symbol.for("react.suspense"),L=Symbol.for("react.memo"),f=Symbol.for("react.lazy"),T=Symbol.iterator;function E(h){return h===null||typeof h!="object"?null:(h=T&&h[T]||h["@@iterator"],typeof h=="function"?h:null)}var _={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},le=Object.assign,G={};function V(h,c,v){this.props=h,this.context=c,this.refs=G,this.updater=v||_}V.prototype.isReactComponent={},V.prototype.setState=function(h,c){if(typeof h!="object"&&typeof h!="function"&&h!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,h,c,"setState")},V.prototype.forceUpdate=function(h){this.updater.enqueueForceUpdate(this,h,"forceUpdate")};function ve(){}ve.prototype=V.prototype;function A(h,c,v){this.props=h,this.context=c,this.refs=G,this.updater=v||_}var we=A.prototype=new ve;we.constructor=A,le(we,V.prototype),we.isPureReactComponent=!0;var de=Array.isArray,$=Object.prototype.hasOwnProperty,oe={current:null},ue={key:!0,ref:!0,__self:!0,__source:!0};function Z(h,c,v){var j,I={},H=null,re=null;if(c!=null)for(j in c.ref!==void 0&&(re=c.ref),c.key!==void 0&&(H=""+c.key),c)$.call(c,j)&&!ue.hasOwnProperty(j)&&(I[j]=c[j]);var ce=arguments.length-2;if(ce===1)I.children=v;else if(1<ce){for(var Ce=Array(ce),Ve=0;Ve<ce;Ve++)Ce[Ve]=arguments[Ve+2];I.children=Ce}if(h&&h.defaultProps)for(j in ce=h.defaultProps,ce)I[j]===void 0&&(I[j]=ce[j]);return{$$typeof:i,type:h,key:H,ref:re,props:I,_owner:oe.current}}function he(h,c){return{$$typeof:i,type:h.type,key:c,ref:h.ref,props:h.props,_owner:h._owner}}function ye(h){return typeof h=="object"&&h!==null&&h.$$typeof===i}function J(h){var c={"=":"=0",":":"=2"};return"$"+h.replace(/[=:]/g,function(v){return c[v]})}var fe=/\/+/g;function ne(h,c){return typeof h=="object"&&h!==null&&h.key!=null?J(""+h.key):c.toString(36)}function me(h,c,v,j,I){var H=typeof h;(H==="undefined"||H==="boolean")&&(h=null);var re=!1;if(h===null)re=!0;else switch(H){case"string":case"number":re=!0;break;case"object":switch(h.$$typeof){case i:case m:re=!0}}if(re)return re=h,I=I(re),h=j===""?"."+ne(re,0):j,de(I)?(v="",h!=null&&(v=h.replace(fe,"$&/")+"/"),me(I,c,v,"",function(Ve){return Ve})):I!=null&&(ye(I)&&(I=he(I,v+(!I.key||re&&re.key===I.key?"":(""+I.key).replace(fe,"$&/")+"/")+h)),c.push(I)),1;if(re=0,j=j===""?".":j+":",de(h))for(var ce=0;ce<h.length;ce++){H=h[ce];var Ce=j+ne(H,ce);re+=me(H,c,v,Ce,I)}else if(Ce=E(h),typeof Ce=="function")for(h=Ce.call(h),ce=0;!(H=h.next()).done;)H=H.value,Ce=j+ne(H,ce++),re+=me(H,c,v,Ce,I);else if(H==="object")throw c=String(h),Error("Objects are not valid as a React child (found: "+(c==="[object Object]"?"object with keys {"+Object.keys(h).join(", ")+"}":c)+"). If you meant to render a collection of children, use an array instead.");return re}function ge(h,c,v){if(h==null)return h;var j=[],I=0;return me(h,j,"","",function(H){return c.call(v,H,I++)}),j}function xe(h){if(h._status===-1){var c=h._result;c=c(),c.then(function(v){(h._status===0||h._status===-1)&&(h._status=1,h._result=v)},function(v){(h._status===0||h._status===-1)&&(h._status=2,h._result=v)}),h._status===-1&&(h._status=0,h._result=c)}if(h._status===1)return h._result.default;throw h._result}var se={current:null},B={transition:null},P={ReactCurrentDispatcher:se,ReactCurrentBatchConfig:B,ReactCurrentOwner:oe};function M(){throw Error("act(...) is not supported in production builds of React.")}return pe.Children={map:ge,forEach:function(h,c,v){ge(h,function(){c.apply(this,arguments)},v)},count:function(h){var c=0;return ge(h,function(){c++}),c},toArray:function(h){return ge(h,function(c){return c})||[]},only:function(h){if(!ye(h))throw Error("React.Children.only expected to receive a single React element child.");return h}},pe.Component=V,pe.Fragment=u,pe.Profiler=x,pe.PureComponent=A,pe.StrictMode=d,pe.Suspense=b,pe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=P,pe.act=M,pe.cloneElement=function(h,c,v){if(h==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+h+".");var j=le({},h.props),I=h.key,H=h.ref,re=h._owner;if(c!=null){if(c.ref!==void 0&&(H=c.ref,re=oe.current),c.key!==void 0&&(I=""+c.key),h.type&&h.type.defaultProps)var ce=h.type.defaultProps;for(Ce in c)$.call(c,Ce)&&!ue.hasOwnProperty(Ce)&&(j[Ce]=c[Ce]===void 0&&ce!==void 0?ce[Ce]:c[Ce])}var Ce=arguments.length-2;if(Ce===1)j.children=v;else if(1<Ce){ce=Array(Ce);for(var Ve=0;Ve<Ce;Ve++)ce[Ve]=arguments[Ve+2];j.children=ce}return{$$typeof:i,type:h.type,key:I,ref:H,props:j,_owner:re}},pe.createContext=function(h){return h={$$typeof:S,_currentValue:h,_currentValue2:h,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},h.Provider={$$typeof:N,_context:h},h.Consumer=h},pe.createElement=Z,pe.createFactory=function(h){var c=Z.bind(null,h);return c.type=h,c},pe.createRef=function(){return{current:null}},pe.forwardRef=function(h){return{$$typeof:R,render:h}},pe.isValidElement=ye,pe.lazy=function(h){return{$$typeof:f,_payload:{_status:-1,_result:h},_init:xe}},pe.memo=function(h,c){return{$$typeof:L,type:h,compare:c===void 0?null:c}},pe.startTransition=function(h){var c=B.transition;B.transition={};try{h()}finally{B.transition=c}},pe.unstable_act=M,pe.useCallback=function(h,c){return se.current.useCallback(h,c)},pe.useContext=function(h){return se.current.useContext(h)},pe.useDebugValue=function(){},pe.useDeferredValue=function(h){return se.current.useDeferredValue(h)},pe.useEffect=function(h,c){return se.current.useEffect(h,c)},pe.useId=function(){return se.current.useId()},pe.useImperativeHandle=function(h,c,v){return se.current.useImperativeHandle(h,c,v)},pe.useInsertionEffect=function(h,c){return se.current.useInsertionEffect(h,c)},pe.useLayoutEffect=function(h,c){return se.current.useLayoutEffect(h,c)},pe.useMemo=function(h,c){return se.current.useMemo(h,c)},pe.useReducer=function(h,c,v){return se.current.useReducer(h,c,v)},pe.useRef=function(h){return se.current.useRef(h)},pe.useState=function(h){return se.current.useState(h)},pe.useSyncExternalStore=function(h,c,v){return se.current.useSyncExternalStore(h,c,v)},pe.useTransition=function(){return se.current.useTransition()},pe.version="18.3.1",pe}var Mu;function Xa(){return Mu||(Mu=1,$a.exports=pf()),$a.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Iu;function hf(){if(Iu)return Vr;Iu=1;var i=Xa(),m=Symbol.for("react.element"),u=Symbol.for("react.fragment"),d=Object.prototype.hasOwnProperty,x=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,N={key:!0,ref:!0,__self:!0,__source:!0};function S(R,b,L){var f,T={},E=null,_=null;L!==void 0&&(E=""+L),b.key!==void 0&&(E=""+b.key),b.ref!==void 0&&(_=b.ref);for(f in b)d.call(b,f)&&!N.hasOwnProperty(f)&&(T[f]=b[f]);if(R&&R.defaultProps)for(f in b=R.defaultProps,b)T[f]===void 0&&(T[f]=b[f]);return{$$typeof:m,type:R,key:E,ref:_,props:T,_owner:x.current}}return Vr.Fragment=u,Vr.jsx=S,Vr.jsxs=S,Vr}var Fu;function mf(){return Fu||(Fu=1,Ga.exports=hf()),Ga.exports}var a=mf(),O=Xa();const gf=ff(O);var oo={},Va={exports:{}},lt={},qa={exports:{}},Ka={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ou;function vf(){return Ou||(Ou=1,(function(i){function m(B,P){var M=B.length;B.push(P);e:for(;0<M;){var h=M-1>>>1,c=B[h];if(0<x(c,P))B[h]=P,B[M]=c,M=h;else break e}}function u(B){return B.length===0?null:B[0]}function d(B){if(B.length===0)return null;var P=B[0],M=B.pop();if(M!==P){B[0]=M;e:for(var h=0,c=B.length,v=c>>>1;h<v;){var j=2*(h+1)-1,I=B[j],H=j+1,re=B[H];if(0>x(I,M))H<c&&0>x(re,I)?(B[h]=re,B[H]=M,h=H):(B[h]=I,B[j]=M,h=j);else if(H<c&&0>x(re,M))B[h]=re,B[H]=M,h=H;else break e}}return P}function x(B,P){var M=B.sortIndex-P.sortIndex;return M!==0?M:B.id-P.id}if(typeof performance=="object"&&typeof performance.now=="function"){var N=performance;i.unstable_now=function(){return N.now()}}else{var S=Date,R=S.now();i.unstable_now=function(){return S.now()-R}}var b=[],L=[],f=1,T=null,E=3,_=!1,le=!1,G=!1,V=typeof setTimeout=="function"?setTimeout:null,ve=typeof clearTimeout=="function"?clearTimeout:null,A=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function we(B){for(var P=u(L);P!==null;){if(P.callback===null)d(L);else if(P.startTime<=B)d(L),P.sortIndex=P.expirationTime,m(b,P);else break;P=u(L)}}function de(B){if(G=!1,we(B),!le)if(u(b)!==null)le=!0,xe($);else{var P=u(L);P!==null&&se(de,P.startTime-B)}}function $(B,P){le=!1,G&&(G=!1,ve(Z),Z=-1),_=!0;var M=E;try{for(we(P),T=u(b);T!==null&&(!(T.expirationTime>P)||B&&!J());){var h=T.callback;if(typeof h=="function"){T.callback=null,E=T.priorityLevel;var c=h(T.expirationTime<=P);P=i.unstable_now(),typeof c=="function"?T.callback=c:T===u(b)&&d(b),we(P)}else d(b);T=u(b)}if(T!==null)var v=!0;else{var j=u(L);j!==null&&se(de,j.startTime-P),v=!1}return v}finally{T=null,E=M,_=!1}}var oe=!1,ue=null,Z=-1,he=5,ye=-1;function J(){return!(i.unstable_now()-ye<he)}function fe(){if(ue!==null){var B=i.unstable_now();ye=B;var P=!0;try{P=ue(!0,B)}finally{P?ne():(oe=!1,ue=null)}}else oe=!1}var ne;if(typeof A=="function")ne=function(){A(fe)};else if(typeof MessageChannel<"u"){var me=new MessageChannel,ge=me.port2;me.port1.onmessage=fe,ne=function(){ge.postMessage(null)}}else ne=function(){V(fe,0)};function xe(B){ue=B,oe||(oe=!0,ne())}function se(B,P){Z=V(function(){B(i.unstable_now())},P)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(B){B.callback=null},i.unstable_continueExecution=function(){le||_||(le=!0,xe($))},i.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):he=0<B?Math.floor(1e3/B):5},i.unstable_getCurrentPriorityLevel=function(){return E},i.unstable_getFirstCallbackNode=function(){return u(b)},i.unstable_next=function(B){switch(E){case 1:case 2:case 3:var P=3;break;default:P=E}var M=E;E=P;try{return B()}finally{E=M}},i.unstable_pauseExecution=function(){},i.unstable_requestPaint=function(){},i.unstable_runWithPriority=function(B,P){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var M=E;E=B;try{return P()}finally{E=M}},i.unstable_scheduleCallback=function(B,P,M){var h=i.unstable_now();switch(typeof M=="object"&&M!==null?(M=M.delay,M=typeof M=="number"&&0<M?h+M:h):M=h,B){case 1:var c=-1;break;case 2:c=250;break;case 5:c=1073741823;break;case 4:c=1e4;break;default:c=5e3}return c=M+c,B={id:f++,callback:P,priorityLevel:B,startTime:M,expirationTime:c,sortIndex:-1},M>h?(B.sortIndex=M,m(L,B),u(b)===null&&B===u(L)&&(G?(ve(Z),Z=-1):G=!0,se(de,M-h))):(B.sortIndex=c,m(b,B),le||_||(le=!0,xe($))),B},i.unstable_shouldYield=J,i.unstable_wrapCallback=function(B){var P=E;return function(){var M=E;E=P;try{return B.apply(this,arguments)}finally{E=M}}}})(Ka)),Ka}var zu;function yf(){return zu||(zu=1,qa.exports=vf()),qa.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Du;function xf(){if(Du)return lt;Du=1;var i=Xa(),m=yf();function u(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var d=new Set,x={};function N(e,t){S(e,t),S(e+"Capture",t)}function S(e,t){for(x[e]=t,e=0;e<t.length;e++)d.add(t[e])}var R=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),b=Object.prototype.hasOwnProperty,L=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,f={},T={};function E(e){return b.call(T,e)?!0:b.call(f,e)?!1:L.test(e)?T[e]=!0:(f[e]=!0,!1)}function _(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function le(e,t,n,r){if(t===null||typeof t>"u"||_(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function G(e,t,n,r,l,o,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=s}var V={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){V[e]=new G(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];V[t]=new G(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){V[e]=new G(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){V[e]=new G(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){V[e]=new G(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){V[e]=new G(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){V[e]=new G(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){V[e]=new G(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){V[e]=new G(e,5,!1,e.toLowerCase(),null,!1,!1)});var ve=/[\-:]([a-z])/g;function A(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ve,A);V[t]=new G(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ve,A);V[t]=new G(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ve,A);V[t]=new G(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){V[e]=new G(e,1,!1,e.toLowerCase(),null,!1,!1)}),V.xlinkHref=new G("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){V[e]=new G(e,1,!1,e.toLowerCase(),null,!0,!0)});function we(e,t,n,r){var l=V.hasOwnProperty(t)?V[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(le(t,n,l,r)&&(n=null),r||l===null?E(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var de=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,$=Symbol.for("react.element"),oe=Symbol.for("react.portal"),ue=Symbol.for("react.fragment"),Z=Symbol.for("react.strict_mode"),he=Symbol.for("react.profiler"),ye=Symbol.for("react.provider"),J=Symbol.for("react.context"),fe=Symbol.for("react.forward_ref"),ne=Symbol.for("react.suspense"),me=Symbol.for("react.suspense_list"),ge=Symbol.for("react.memo"),xe=Symbol.for("react.lazy"),se=Symbol.for("react.offscreen"),B=Symbol.iterator;function P(e){return e===null||typeof e!="object"?null:(e=B&&e[B]||e["@@iterator"],typeof e=="function"?e:null)}var M=Object.assign,h;function c(e){if(h===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);h=t&&t[1]||""}return`
`+h+e}var v=!1;function j(e,t){if(!e||v)return"";v=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(C){var r=C}Reflect.construct(e,[],t)}else{try{t.call()}catch(C){r=C}e.call(t.prototype)}else{try{throw Error()}catch(C){r=C}e()}}catch(C){if(C&&r&&typeof C.stack=="string"){for(var l=C.stack.split(`
`),o=r.stack.split(`
`),s=l.length-1,p=o.length-1;1<=s&&0<=p&&l[s]!==o[p];)p--;for(;1<=s&&0<=p;s--,p--)if(l[s]!==o[p]){if(s!==1||p!==1)do if(s--,p--,0>p||l[s]!==o[p]){var g=`
`+l[s].replace(" at new "," at ");return e.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",e.displayName)),g}while(1<=s&&0<=p);break}}}finally{v=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?c(e):""}function I(e){switch(e.tag){case 5:return c(e.type);case 16:return c("Lazy");case 13:return c("Suspense");case 19:return c("SuspenseList");case 0:case 2:case 15:return e=j(e.type,!1),e;case 11:return e=j(e.type.render,!1),e;case 1:return e=j(e.type,!0),e;default:return""}}function H(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ue:return"Fragment";case oe:return"Portal";case he:return"Profiler";case Z:return"StrictMode";case ne:return"Suspense";case me:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case J:return(e.displayName||"Context")+".Consumer";case ye:return(e._context.displayName||"Context")+".Provider";case fe:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ge:return t=e.displayName||null,t!==null?t:H(e.type)||"Memo";case xe:t=e._payload,e=e._init;try{return H(e(t))}catch{}}return null}function re(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return H(t);case 8:return t===Z?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ce(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ce(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ve(e){var t=Ce(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(s){r=""+s,o.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(s){r=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Nt(e){e._valueTracker||(e._valueTracker=Ve(e))}function Kr(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Ce(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Gt(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Rn(e,t){var n=t.checked;return M({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Pt(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=ce(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Qr(e,t){t=t.checked,t!=null&&we(e,"checked",t,!1)}function or(e,t){Qr(e,t);var n=ce(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?An(e,t.type,n):t.hasOwnProperty("defaultValue")&&An(e,t.type,ce(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Tn(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function An(e,t,n){(t!=="number"||Gt(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var fn=Array.isArray;function yt(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+ce(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function ar(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(u(91));return M({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Yr(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(u(92));if(fn(n)){if(1<n.length)throw Error(u(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:ce(n)}}function Pn(e,t){var n=ce(t.value),r=ce(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Xr(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function sr(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function _n(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?sr(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var _t,ir=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(_t=_t||document.createElement("div"),_t.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=_t.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function ct(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var W={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ae=["Webkit","ms","Moz","O"];Object.keys(W).forEach(function(e){ae.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),W[t]=W[e]})});function ke(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||W.hasOwnProperty(e)&&W[e]?(""+t).trim():t+"px"}function Ne(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=ke(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var $t=M({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ot(e,t){if(t){if($t[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(u(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(u(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(u(61))}if(t.style!=null&&typeof t.style!="object")throw Error(u(62))}}function Mt(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var pn=null;function It(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var hn=null,Me=null,dt=null;function ur(e){if(e=Ar(e)){if(typeof hn!="function")throw Error(u(280));var t=e.stateNode;t&&(t=wl(t),hn(e.stateNode,e.type,t))}}function Mn(e){Me?dt?dt.push(e):dt=[e]:Me=e}function mn(){if(Me){var e=Me,t=dt;if(dt=Me=null,ur(e),t)for(e=0;e<t.length;e++)ur(t[e])}}function Za(e,t){return e(t)}function es(){}var ao=!1;function ts(e,t,n){if(ao)return e(t,n);ao=!0;try{return Za(e,t,n)}finally{ao=!1,(Me!==null||dt!==null)&&(es(),mn())}}function cr(e,t){var n=e.stateNode;if(n===null)return null;var r=wl(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(u(231,t,typeof n));return n}var so=!1;if(R)try{var dr={};Object.defineProperty(dr,"passive",{get:function(){so=!0}}),window.addEventListener("test",dr,dr),window.removeEventListener("test",dr,dr)}catch{so=!1}function vc(e,t,n,r,l,o,s,p,g){var C=Array.prototype.slice.call(arguments,3);try{t.apply(n,C)}catch(z){this.onError(z)}}var fr=!1,Jr=null,Zr=!1,io=null,yc={onError:function(e){fr=!0,Jr=e}};function xc(e,t,n,r,l,o,s,p,g){fr=!1,Jr=null,vc.apply(yc,arguments)}function wc(e,t,n,r,l,o,s,p,g){if(xc.apply(this,arguments),fr){if(fr){var C=Jr;fr=!1,Jr=null}else throw Error(u(198));Zr||(Zr=!0,io=C)}}function gn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function ns(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function rs(e){if(gn(e)!==e)throw Error(u(188))}function kc(e){var t=e.alternate;if(!t){if(t=gn(e),t===null)throw Error(u(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var o=l.alternate;if(o===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===o.child){for(o=l.child;o;){if(o===n)return rs(l),e;if(o===r)return rs(l),t;o=o.sibling}throw Error(u(188))}if(n.return!==r.return)n=l,r=o;else{for(var s=!1,p=l.child;p;){if(p===n){s=!0,n=l,r=o;break}if(p===r){s=!0,r=l,n=o;break}p=p.sibling}if(!s){for(p=o.child;p;){if(p===n){s=!0,n=o,r=l;break}if(p===r){s=!0,r=o,n=l;break}p=p.sibling}if(!s)throw Error(u(189))}}if(n.alternate!==r)throw Error(u(190))}if(n.tag!==3)throw Error(u(188));return n.stateNode.current===n?e:t}function ls(e){return e=kc(e),e!==null?os(e):null}function os(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=os(e);if(t!==null)return t;e=e.sibling}return null}var as=m.unstable_scheduleCallback,ss=m.unstable_cancelCallback,Sc=m.unstable_shouldYield,jc=m.unstable_requestPaint,Ie=m.unstable_now,Ec=m.unstable_getCurrentPriorityLevel,uo=m.unstable_ImmediatePriority,is=m.unstable_UserBlockingPriority,el=m.unstable_NormalPriority,Cc=m.unstable_LowPriority,us=m.unstable_IdlePriority,tl=null,bt=null;function Nc(e){if(bt&&typeof bt.onCommitFiberRoot=="function")try{bt.onCommitFiberRoot(tl,e,void 0,(e.current.flags&128)===128)}catch{}}var xt=Math.clz32?Math.clz32:Rc,bc=Math.log,Lc=Math.LN2;function Rc(e){return e>>>=0,e===0?32:31-(bc(e)/Lc|0)|0}var nl=64,rl=4194304;function pr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function ll(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,o=e.pingedLanes,s=n&268435455;if(s!==0){var p=s&~l;p!==0?r=pr(p):(o&=s,o!==0&&(r=pr(o)))}else s=n&~l,s!==0?r=pr(s):o!==0&&(r=pr(o));if(r===0)return 0;if(t!==0&&t!==r&&(t&l)===0&&(l=r&-r,o=t&-t,l>=o||l===16&&(o&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-xt(t),l=1<<n,r|=e[n],t&=~l;return r}function Tc(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ac(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,o=e.pendingLanes;0<o;){var s=31-xt(o),p=1<<s,g=l[s];g===-1?((p&n)===0||(p&r)!==0)&&(l[s]=Tc(p,t)):g<=t&&(e.expiredLanes|=p),o&=~p}}function co(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function cs(){var e=nl;return nl<<=1,(nl&4194240)===0&&(nl=64),e}function fo(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function hr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-xt(t),e[t]=n}function Pc(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-xt(n),o=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~o}}function po(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-xt(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var Ee=0;function ds(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var fs,ho,ps,hs,ms,mo=!1,ol=[],Vt=null,qt=null,Kt=null,mr=new Map,gr=new Map,Qt=[],_c="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function gs(e,t){switch(e){case"focusin":case"focusout":Vt=null;break;case"dragenter":case"dragleave":qt=null;break;case"mouseover":case"mouseout":Kt=null;break;case"pointerover":case"pointerout":mr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":gr.delete(t.pointerId)}}function vr(e,t,n,r,l,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[l]},t!==null&&(t=Ar(t),t!==null&&ho(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Mc(e,t,n,r,l){switch(t){case"focusin":return Vt=vr(Vt,e,t,n,r,l),!0;case"dragenter":return qt=vr(qt,e,t,n,r,l),!0;case"mouseover":return Kt=vr(Kt,e,t,n,r,l),!0;case"pointerover":var o=l.pointerId;return mr.set(o,vr(mr.get(o)||null,e,t,n,r,l)),!0;case"gotpointercapture":return o=l.pointerId,gr.set(o,vr(gr.get(o)||null,e,t,n,r,l)),!0}return!1}function vs(e){var t=vn(e.target);if(t!==null){var n=gn(t);if(n!==null){if(t=n.tag,t===13){if(t=ns(n),t!==null){e.blockedOn=t,ms(e.priority,function(){ps(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function al(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=vo(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);pn=r,n.target.dispatchEvent(r),pn=null}else return t=Ar(n),t!==null&&ho(t),e.blockedOn=n,!1;t.shift()}return!0}function ys(e,t,n){al(e)&&n.delete(t)}function Ic(){mo=!1,Vt!==null&&al(Vt)&&(Vt=null),qt!==null&&al(qt)&&(qt=null),Kt!==null&&al(Kt)&&(Kt=null),mr.forEach(ys),gr.forEach(ys)}function yr(e,t){e.blockedOn===t&&(e.blockedOn=null,mo||(mo=!0,m.unstable_scheduleCallback(m.unstable_NormalPriority,Ic)))}function xr(e){function t(l){return yr(l,e)}if(0<ol.length){yr(ol[0],e);for(var n=1;n<ol.length;n++){var r=ol[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Vt!==null&&yr(Vt,e),qt!==null&&yr(qt,e),Kt!==null&&yr(Kt,e),mr.forEach(t),gr.forEach(t),n=0;n<Qt.length;n++)r=Qt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Qt.length&&(n=Qt[0],n.blockedOn===null);)vs(n),n.blockedOn===null&&Qt.shift()}var In=de.ReactCurrentBatchConfig,sl=!0;function Fc(e,t,n,r){var l=Ee,o=In.transition;In.transition=null;try{Ee=1,go(e,t,n,r)}finally{Ee=l,In.transition=o}}function Oc(e,t,n,r){var l=Ee,o=In.transition;In.transition=null;try{Ee=4,go(e,t,n,r)}finally{Ee=l,In.transition=o}}function go(e,t,n,r){if(sl){var l=vo(e,t,n,r);if(l===null)Mo(e,t,r,il,n),gs(e,r);else if(Mc(l,e,t,n,r))r.stopPropagation();else if(gs(e,r),t&4&&-1<_c.indexOf(e)){for(;l!==null;){var o=Ar(l);if(o!==null&&fs(o),o=vo(e,t,n,r),o===null&&Mo(e,t,r,il,n),o===l)break;l=o}l!==null&&r.stopPropagation()}else Mo(e,t,r,null,n)}}var il=null;function vo(e,t,n,r){if(il=null,e=It(r),e=vn(e),e!==null)if(t=gn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=ns(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return il=e,null}function xs(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ec()){case uo:return 1;case is:return 4;case el:case Cc:return 16;case us:return 536870912;default:return 16}default:return 16}}var Yt=null,yo=null,ul=null;function ws(){if(ul)return ul;var e,t=yo,n=t.length,r,l="value"in Yt?Yt.value:Yt.textContent,o=l.length;for(e=0;e<n&&t[e]===l[e];e++);var s=n-e;for(r=1;r<=s&&t[n-r]===l[o-r];r++);return ul=l.slice(e,1<r?1-r:void 0)}function cl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function dl(){return!0}function ks(){return!1}function at(e){function t(n,r,l,o,s){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=o,this.target=s,this.currentTarget=null;for(var p in e)e.hasOwnProperty(p)&&(n=e[p],this[p]=n?n(o):o[p]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?dl:ks,this.isPropagationStopped=ks,this}return M(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=dl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=dl)},persist:function(){},isPersistent:dl}),t}var Fn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xo=at(Fn),wr=M({},Fn,{view:0,detail:0}),zc=at(wr),wo,ko,kr,fl=M({},wr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:jo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==kr&&(kr&&e.type==="mousemove"?(wo=e.screenX-kr.screenX,ko=e.screenY-kr.screenY):ko=wo=0,kr=e),wo)},movementY:function(e){return"movementY"in e?e.movementY:ko}}),Ss=at(fl),Dc=M({},fl,{dataTransfer:0}),Bc=at(Dc),Uc=M({},wr,{relatedTarget:0}),So=at(Uc),Wc=M({},Fn,{animationName:0,elapsedTime:0,pseudoElement:0}),Hc=at(Wc),Gc=M({},Fn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),$c=at(Gc),Vc=M({},Fn,{data:0}),js=at(Vc),qc={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Kc={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Qc={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Yc(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Qc[e])?!!t[e]:!1}function jo(){return Yc}var Xc=M({},wr,{key:function(e){if(e.key){var t=qc[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=cl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Kc[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:jo,charCode:function(e){return e.type==="keypress"?cl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?cl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Jc=at(Xc),Zc=M({},fl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Es=at(Zc),ed=M({},wr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:jo}),td=at(ed),nd=M({},Fn,{propertyName:0,elapsedTime:0,pseudoElement:0}),rd=at(nd),ld=M({},fl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),od=at(ld),ad=[9,13,27,32],Eo=R&&"CompositionEvent"in window,Sr=null;R&&"documentMode"in document&&(Sr=document.documentMode);var sd=R&&"TextEvent"in window&&!Sr,Cs=R&&(!Eo||Sr&&8<Sr&&11>=Sr),Ns=" ",bs=!1;function Ls(e,t){switch(e){case"keyup":return ad.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Rs(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var On=!1;function id(e,t){switch(e){case"compositionend":return Rs(t);case"keypress":return t.which!==32?null:(bs=!0,Ns);case"textInput":return e=t.data,e===Ns&&bs?null:e;default:return null}}function ud(e,t){if(On)return e==="compositionend"||!Eo&&Ls(e,t)?(e=ws(),ul=yo=Yt=null,On=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Cs&&t.locale!=="ko"?null:t.data;default:return null}}var cd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ts(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!cd[e.type]:t==="textarea"}function As(e,t,n,r){Mn(r),t=vl(t,"onChange"),0<t.length&&(n=new xo("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var jr=null,Er=null;function dd(e){Qs(e,0)}function pl(e){var t=Wn(e);if(Kr(t))return e}function fd(e,t){if(e==="change")return t}var Ps=!1;if(R){var Co;if(R){var No="oninput"in document;if(!No){var _s=document.createElement("div");_s.setAttribute("oninput","return;"),No=typeof _s.oninput=="function"}Co=No}else Co=!1;Ps=Co&&(!document.documentMode||9<document.documentMode)}function Ms(){jr&&(jr.detachEvent("onpropertychange",Is),Er=jr=null)}function Is(e){if(e.propertyName==="value"&&pl(Er)){var t=[];As(t,Er,e,It(e)),ts(dd,t)}}function pd(e,t,n){e==="focusin"?(Ms(),jr=t,Er=n,jr.attachEvent("onpropertychange",Is)):e==="focusout"&&Ms()}function hd(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return pl(Er)}function md(e,t){if(e==="click")return pl(t)}function gd(e,t){if(e==="input"||e==="change")return pl(t)}function vd(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var wt=typeof Object.is=="function"?Object.is:vd;function Cr(e,t){if(wt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!b.call(t,l)||!wt(e[l],t[l]))return!1}return!0}function Fs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Os(e,t){var n=Fs(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Fs(n)}}function zs(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?zs(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ds(){for(var e=window,t=Gt();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Gt(e.document)}return t}function bo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function yd(e){var t=Ds(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&zs(n.ownerDocument.documentElement,n)){if(r!==null&&bo(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,o=Math.min(r.start,l);r=r.end===void 0?o:Math.min(r.end,l),!e.extend&&o>r&&(l=r,r=o,o=l),l=Os(n,o);var s=Os(n,r);l&&s&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var xd=R&&"documentMode"in document&&11>=document.documentMode,zn=null,Lo=null,Nr=null,Ro=!1;function Bs(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ro||zn==null||zn!==Gt(r)||(r=zn,"selectionStart"in r&&bo(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Nr&&Cr(Nr,r)||(Nr=r,r=vl(Lo,"onSelect"),0<r.length&&(t=new xo("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=zn)))}function hl(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Dn={animationend:hl("Animation","AnimationEnd"),animationiteration:hl("Animation","AnimationIteration"),animationstart:hl("Animation","AnimationStart"),transitionend:hl("Transition","TransitionEnd")},To={},Us={};R&&(Us=document.createElement("div").style,"AnimationEvent"in window||(delete Dn.animationend.animation,delete Dn.animationiteration.animation,delete Dn.animationstart.animation),"TransitionEvent"in window||delete Dn.transitionend.transition);function ml(e){if(To[e])return To[e];if(!Dn[e])return e;var t=Dn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Us)return To[e]=t[n];return e}var Ws=ml("animationend"),Hs=ml("animationiteration"),Gs=ml("animationstart"),$s=ml("transitionend"),Vs=new Map,qs="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Xt(e,t){Vs.set(e,t),N(t,[e])}for(var Ao=0;Ao<qs.length;Ao++){var Po=qs[Ao],wd=Po.toLowerCase(),kd=Po[0].toUpperCase()+Po.slice(1);Xt(wd,"on"+kd)}Xt(Ws,"onAnimationEnd"),Xt(Hs,"onAnimationIteration"),Xt(Gs,"onAnimationStart"),Xt("dblclick","onDoubleClick"),Xt("focusin","onFocus"),Xt("focusout","onBlur"),Xt($s,"onTransitionEnd"),S("onMouseEnter",["mouseout","mouseover"]),S("onMouseLeave",["mouseout","mouseover"]),S("onPointerEnter",["pointerout","pointerover"]),S("onPointerLeave",["pointerout","pointerover"]),N("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),N("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),N("onBeforeInput",["compositionend","keypress","textInput","paste"]),N("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),N("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),N("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var br="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Sd=new Set("cancel close invalid load scroll toggle".split(" ").concat(br));function Ks(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,wc(r,t,void 0,e),e.currentTarget=null}function Qs(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var s=r.length-1;0<=s;s--){var p=r[s],g=p.instance,C=p.currentTarget;if(p=p.listener,g!==o&&l.isPropagationStopped())break e;Ks(l,p,C),o=g}else for(s=0;s<r.length;s++){if(p=r[s],g=p.instance,C=p.currentTarget,p=p.listener,g!==o&&l.isPropagationStopped())break e;Ks(l,p,C),o=g}}}if(Zr)throw e=io,Zr=!1,io=null,e}function Le(e,t){var n=t[Bo];n===void 0&&(n=t[Bo]=new Set);var r=e+"__bubble";n.has(r)||(Ys(t,e,2,!1),n.add(r))}function _o(e,t,n){var r=0;t&&(r|=4),Ys(n,e,r,t)}var gl="_reactListening"+Math.random().toString(36).slice(2);function Lr(e){if(!e[gl]){e[gl]=!0,d.forEach(function(n){n!=="selectionchange"&&(Sd.has(n)||_o(n,!1,e),_o(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[gl]||(t[gl]=!0,_o("selectionchange",!1,t))}}function Ys(e,t,n,r){switch(xs(t)){case 1:var l=Fc;break;case 4:l=Oc;break;default:l=go}n=l.bind(null,t,n,e),l=void 0,!so||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function Mo(e,t,n,r,l){var o=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var p=r.stateNode.containerInfo;if(p===l||p.nodeType===8&&p.parentNode===l)break;if(s===4)for(s=r.return;s!==null;){var g=s.tag;if((g===3||g===4)&&(g=s.stateNode.containerInfo,g===l||g.nodeType===8&&g.parentNode===l))return;s=s.return}for(;p!==null;){if(s=vn(p),s===null)return;if(g=s.tag,g===5||g===6){r=o=s;continue e}p=p.parentNode}}r=r.return}ts(function(){var C=o,z=It(n),D=[];e:{var F=Vs.get(e);if(F!==void 0){var q=xo,Q=e;switch(e){case"keypress":if(cl(n)===0)break e;case"keydown":case"keyup":q=Jc;break;case"focusin":Q="focus",q=So;break;case"focusout":Q="blur",q=So;break;case"beforeblur":case"afterblur":q=So;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":q=Ss;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":q=Bc;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":q=td;break;case Ws:case Hs:case Gs:q=Hc;break;case $s:q=rd;break;case"scroll":q=zc;break;case"wheel":q=od;break;case"copy":case"cut":case"paste":q=$c;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":q=Es}var Y=(t&4)!==0,Fe=!Y&&e==="scroll",w=Y?F!==null?F+"Capture":null:F;Y=[];for(var y=C,k;y!==null;){k=y;var U=k.stateNode;if(k.tag===5&&U!==null&&(k=U,w!==null&&(U=cr(y,w),U!=null&&Y.push(Rr(y,U,k)))),Fe)break;y=y.return}0<Y.length&&(F=new q(F,Q,null,n,z),D.push({event:F,listeners:Y}))}}if((t&7)===0){e:{if(F=e==="mouseover"||e==="pointerover",q=e==="mouseout"||e==="pointerout",F&&n!==pn&&(Q=n.relatedTarget||n.fromElement)&&(vn(Q)||Q[Ft]))break e;if((q||F)&&(F=z.window===z?z:(F=z.ownerDocument)?F.defaultView||F.parentWindow:window,q?(Q=n.relatedTarget||n.toElement,q=C,Q=Q?vn(Q):null,Q!==null&&(Fe=gn(Q),Q!==Fe||Q.tag!==5&&Q.tag!==6)&&(Q=null)):(q=null,Q=C),q!==Q)){if(Y=Ss,U="onMouseLeave",w="onMouseEnter",y="mouse",(e==="pointerout"||e==="pointerover")&&(Y=Es,U="onPointerLeave",w="onPointerEnter",y="pointer"),Fe=q==null?F:Wn(q),k=Q==null?F:Wn(Q),F=new Y(U,y+"leave",q,n,z),F.target=Fe,F.relatedTarget=k,U=null,vn(z)===C&&(Y=new Y(w,y+"enter",Q,n,z),Y.target=k,Y.relatedTarget=Fe,U=Y),Fe=U,q&&Q)t:{for(Y=q,w=Q,y=0,k=Y;k;k=Bn(k))y++;for(k=0,U=w;U;U=Bn(U))k++;for(;0<y-k;)Y=Bn(Y),y--;for(;0<k-y;)w=Bn(w),k--;for(;y--;){if(Y===w||w!==null&&Y===w.alternate)break t;Y=Bn(Y),w=Bn(w)}Y=null}else Y=null;q!==null&&Xs(D,F,q,Y,!1),Q!==null&&Fe!==null&&Xs(D,Fe,Q,Y,!0)}}e:{if(F=C?Wn(C):window,q=F.nodeName&&F.nodeName.toLowerCase(),q==="select"||q==="input"&&F.type==="file")var X=fd;else if(Ts(F))if(Ps)X=gd;else{X=hd;var ee=pd}else(q=F.nodeName)&&q.toLowerCase()==="input"&&(F.type==="checkbox"||F.type==="radio")&&(X=md);if(X&&(X=X(e,C))){As(D,X,n,z);break e}ee&&ee(e,F,C),e==="focusout"&&(ee=F._wrapperState)&&ee.controlled&&F.type==="number"&&An(F,"number",F.value)}switch(ee=C?Wn(C):window,e){case"focusin":(Ts(ee)||ee.contentEditable==="true")&&(zn=ee,Lo=C,Nr=null);break;case"focusout":Nr=Lo=zn=null;break;case"mousedown":Ro=!0;break;case"contextmenu":case"mouseup":case"dragend":Ro=!1,Bs(D,n,z);break;case"selectionchange":if(xd)break;case"keydown":case"keyup":Bs(D,n,z)}var te;if(Eo)e:{switch(e){case"compositionstart":var ie="onCompositionStart";break e;case"compositionend":ie="onCompositionEnd";break e;case"compositionupdate":ie="onCompositionUpdate";break e}ie=void 0}else On?Ls(e,n)&&(ie="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(ie="onCompositionStart");ie&&(Cs&&n.locale!=="ko"&&(On||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&On&&(te=ws()):(Yt=z,yo="value"in Yt?Yt.value:Yt.textContent,On=!0)),ee=vl(C,ie),0<ee.length&&(ie=new js(ie,e,null,n,z),D.push({event:ie,listeners:ee}),te?ie.data=te:(te=Rs(n),te!==null&&(ie.data=te)))),(te=sd?id(e,n):ud(e,n))&&(C=vl(C,"onBeforeInput"),0<C.length&&(z=new js("onBeforeInput","beforeinput",null,n,z),D.push({event:z,listeners:C}),z.data=te))}Qs(D,t)})}function Rr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function vl(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,o=l.stateNode;l.tag===5&&o!==null&&(l=o,o=cr(e,n),o!=null&&r.unshift(Rr(e,o,l)),o=cr(e,t),o!=null&&r.push(Rr(e,o,l))),e=e.return}return r}function Bn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Xs(e,t,n,r,l){for(var o=t._reactName,s=[];n!==null&&n!==r;){var p=n,g=p.alternate,C=p.stateNode;if(g!==null&&g===r)break;p.tag===5&&C!==null&&(p=C,l?(g=cr(n,o),g!=null&&s.unshift(Rr(n,g,p))):l||(g=cr(n,o),g!=null&&s.push(Rr(n,g,p)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var jd=/\r\n?/g,Ed=/\u0000|\uFFFD/g;function Js(e){return(typeof e=="string"?e:""+e).replace(jd,`
`).replace(Ed,"")}function yl(e,t,n){if(t=Js(t),Js(e)!==t&&n)throw Error(u(425))}function xl(){}var Io=null,Fo=null;function Oo(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var zo=typeof setTimeout=="function"?setTimeout:void 0,Cd=typeof clearTimeout=="function"?clearTimeout:void 0,Zs=typeof Promise=="function"?Promise:void 0,Nd=typeof queueMicrotask=="function"?queueMicrotask:typeof Zs<"u"?function(e){return Zs.resolve(null).then(e).catch(bd)}:zo;function bd(e){setTimeout(function(){throw e})}function Do(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),xr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);xr(t)}function Jt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function ei(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Un=Math.random().toString(36).slice(2),Lt="__reactFiber$"+Un,Tr="__reactProps$"+Un,Ft="__reactContainer$"+Un,Bo="__reactEvents$"+Un,Ld="__reactListeners$"+Un,Rd="__reactHandles$"+Un;function vn(e){var t=e[Lt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ft]||n[Lt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ei(e);e!==null;){if(n=e[Lt])return n;e=ei(e)}return t}e=n,n=e.parentNode}return null}function Ar(e){return e=e[Lt]||e[Ft],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Wn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(u(33))}function wl(e){return e[Tr]||null}var Uo=[],Hn=-1;function Zt(e){return{current:e}}function Re(e){0>Hn||(e.current=Uo[Hn],Uo[Hn]=null,Hn--)}function be(e,t){Hn++,Uo[Hn]=e.current,e.current=t}var en={},qe=Zt(en),Ze=Zt(!1),yn=en;function Gn(e,t){var n=e.type.contextTypes;if(!n)return en;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},o;for(o in n)l[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function et(e){return e=e.childContextTypes,e!=null}function kl(){Re(Ze),Re(qe)}function ti(e,t,n){if(qe.current!==en)throw Error(u(168));be(qe,t),be(Ze,n)}function ni(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(u(108,re(e)||"Unknown",l));return M({},n,r)}function Sl(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||en,yn=qe.current,be(qe,e),be(Ze,Ze.current),!0}function ri(e,t,n){var r=e.stateNode;if(!r)throw Error(u(169));n?(e=ni(e,t,yn),r.__reactInternalMemoizedMergedChildContext=e,Re(Ze),Re(qe),be(qe,e)):Re(Ze),be(Ze,n)}var Ot=null,jl=!1,Wo=!1;function li(e){Ot===null?Ot=[e]:Ot.push(e)}function Td(e){jl=!0,li(e)}function tn(){if(!Wo&&Ot!==null){Wo=!0;var e=0,t=Ee;try{var n=Ot;for(Ee=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Ot=null,jl=!1}catch(l){throw Ot!==null&&(Ot=Ot.slice(e+1)),as(uo,tn),l}finally{Ee=t,Wo=!1}}return null}var $n=[],Vn=0,El=null,Cl=0,ft=[],pt=0,xn=null,zt=1,Dt="";function wn(e,t){$n[Vn++]=Cl,$n[Vn++]=El,El=e,Cl=t}function oi(e,t,n){ft[pt++]=zt,ft[pt++]=Dt,ft[pt++]=xn,xn=e;var r=zt;e=Dt;var l=32-xt(r)-1;r&=~(1<<l),n+=1;var o=32-xt(t)+l;if(30<o){var s=l-l%5;o=(r&(1<<s)-1).toString(32),r>>=s,l-=s,zt=1<<32-xt(t)+l|n<<l|r,Dt=o+e}else zt=1<<o|n<<l|r,Dt=e}function Ho(e){e.return!==null&&(wn(e,1),oi(e,1,0))}function Go(e){for(;e===El;)El=$n[--Vn],$n[Vn]=null,Cl=$n[--Vn],$n[Vn]=null;for(;e===xn;)xn=ft[--pt],ft[pt]=null,Dt=ft[--pt],ft[pt]=null,zt=ft[--pt],ft[pt]=null}var st=null,it=null,Te=!1,kt=null;function ai(e,t){var n=vt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function si(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,st=e,it=Jt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,st=e,it=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=xn!==null?{id:zt,overflow:Dt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=vt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,st=e,it=null,!0):!1;default:return!1}}function $o(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Vo(e){if(Te){var t=it;if(t){var n=t;if(!si(e,t)){if($o(e))throw Error(u(418));t=Jt(n.nextSibling);var r=st;t&&si(e,t)?ai(r,n):(e.flags=e.flags&-4097|2,Te=!1,st=e)}}else{if($o(e))throw Error(u(418));e.flags=e.flags&-4097|2,Te=!1,st=e}}}function ii(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;st=e}function Nl(e){if(e!==st)return!1;if(!Te)return ii(e),Te=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Oo(e.type,e.memoizedProps)),t&&(t=it)){if($o(e))throw ui(),Error(u(418));for(;t;)ai(e,t),t=Jt(t.nextSibling)}if(ii(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){it=Jt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}it=null}}else it=st?Jt(e.stateNode.nextSibling):null;return!0}function ui(){for(var e=it;e;)e=Jt(e.nextSibling)}function qn(){it=st=null,Te=!1}function qo(e){kt===null?kt=[e]:kt.push(e)}var Ad=de.ReactCurrentBatchConfig;function Pr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(u(309));var r=n.stateNode}if(!r)throw Error(u(147,e));var l=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(s){var p=l.refs;s===null?delete p[o]:p[o]=s},t._stringRef=o,t)}if(typeof e!="string")throw Error(u(284));if(!n._owner)throw Error(u(290,e))}return e}function bl(e,t){throw e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function ci(e){var t=e._init;return t(e._payload)}function di(e){function t(w,y){if(e){var k=w.deletions;k===null?(w.deletions=[y],w.flags|=16):k.push(y)}}function n(w,y){if(!e)return null;for(;y!==null;)t(w,y),y=y.sibling;return null}function r(w,y){for(w=new Map;y!==null;)y.key!==null?w.set(y.key,y):w.set(y.index,y),y=y.sibling;return w}function l(w,y){return w=cn(w,y),w.index=0,w.sibling=null,w}function o(w,y,k){return w.index=k,e?(k=w.alternate,k!==null?(k=k.index,k<y?(w.flags|=2,y):k):(w.flags|=2,y)):(w.flags|=1048576,y)}function s(w){return e&&w.alternate===null&&(w.flags|=2),w}function p(w,y,k,U){return y===null||y.tag!==6?(y=za(k,w.mode,U),y.return=w,y):(y=l(y,k),y.return=w,y)}function g(w,y,k,U){var X=k.type;return X===ue?z(w,y,k.props.children,U,k.key):y!==null&&(y.elementType===X||typeof X=="object"&&X!==null&&X.$$typeof===xe&&ci(X)===y.type)?(U=l(y,k.props),U.ref=Pr(w,y,k),U.return=w,U):(U=Xl(k.type,k.key,k.props,null,w.mode,U),U.ref=Pr(w,y,k),U.return=w,U)}function C(w,y,k,U){return y===null||y.tag!==4||y.stateNode.containerInfo!==k.containerInfo||y.stateNode.implementation!==k.implementation?(y=Da(k,w.mode,U),y.return=w,y):(y=l(y,k.children||[]),y.return=w,y)}function z(w,y,k,U,X){return y===null||y.tag!==7?(y=Ln(k,w.mode,U,X),y.return=w,y):(y=l(y,k),y.return=w,y)}function D(w,y,k){if(typeof y=="string"&&y!==""||typeof y=="number")return y=za(""+y,w.mode,k),y.return=w,y;if(typeof y=="object"&&y!==null){switch(y.$$typeof){case $:return k=Xl(y.type,y.key,y.props,null,w.mode,k),k.ref=Pr(w,null,y),k.return=w,k;case oe:return y=Da(y,w.mode,k),y.return=w,y;case xe:var U=y._init;return D(w,U(y._payload),k)}if(fn(y)||P(y))return y=Ln(y,w.mode,k,null),y.return=w,y;bl(w,y)}return null}function F(w,y,k,U){var X=y!==null?y.key:null;if(typeof k=="string"&&k!==""||typeof k=="number")return X!==null?null:p(w,y,""+k,U);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case $:return k.key===X?g(w,y,k,U):null;case oe:return k.key===X?C(w,y,k,U):null;case xe:return X=k._init,F(w,y,X(k._payload),U)}if(fn(k)||P(k))return X!==null?null:z(w,y,k,U,null);bl(w,k)}return null}function q(w,y,k,U,X){if(typeof U=="string"&&U!==""||typeof U=="number")return w=w.get(k)||null,p(y,w,""+U,X);if(typeof U=="object"&&U!==null){switch(U.$$typeof){case $:return w=w.get(U.key===null?k:U.key)||null,g(y,w,U,X);case oe:return w=w.get(U.key===null?k:U.key)||null,C(y,w,U,X);case xe:var ee=U._init;return q(w,y,k,ee(U._payload),X)}if(fn(U)||P(U))return w=w.get(k)||null,z(y,w,U,X,null);bl(y,U)}return null}function Q(w,y,k,U){for(var X=null,ee=null,te=y,ie=y=0,We=null;te!==null&&ie<k.length;ie++){te.index>ie?(We=te,te=null):We=te.sibling;var je=F(w,te,k[ie],U);if(je===null){te===null&&(te=We);break}e&&te&&je.alternate===null&&t(w,te),y=o(je,y,ie),ee===null?X=je:ee.sibling=je,ee=je,te=We}if(ie===k.length)return n(w,te),Te&&wn(w,ie),X;if(te===null){for(;ie<k.length;ie++)te=D(w,k[ie],U),te!==null&&(y=o(te,y,ie),ee===null?X=te:ee.sibling=te,ee=te);return Te&&wn(w,ie),X}for(te=r(w,te);ie<k.length;ie++)We=q(te,w,ie,k[ie],U),We!==null&&(e&&We.alternate!==null&&te.delete(We.key===null?ie:We.key),y=o(We,y,ie),ee===null?X=We:ee.sibling=We,ee=We);return e&&te.forEach(function(dn){return t(w,dn)}),Te&&wn(w,ie),X}function Y(w,y,k,U){var X=P(k);if(typeof X!="function")throw Error(u(150));if(k=X.call(k),k==null)throw Error(u(151));for(var ee=X=null,te=y,ie=y=0,We=null,je=k.next();te!==null&&!je.done;ie++,je=k.next()){te.index>ie?(We=te,te=null):We=te.sibling;var dn=F(w,te,je.value,U);if(dn===null){te===null&&(te=We);break}e&&te&&dn.alternate===null&&t(w,te),y=o(dn,y,ie),ee===null?X=dn:ee.sibling=dn,ee=dn,te=We}if(je.done)return n(w,te),Te&&wn(w,ie),X;if(te===null){for(;!je.done;ie++,je=k.next())je=D(w,je.value,U),je!==null&&(y=o(je,y,ie),ee===null?X=je:ee.sibling=je,ee=je);return Te&&wn(w,ie),X}for(te=r(w,te);!je.done;ie++,je=k.next())je=q(te,w,ie,je.value,U),je!==null&&(e&&je.alternate!==null&&te.delete(je.key===null?ie:je.key),y=o(je,y,ie),ee===null?X=je:ee.sibling=je,ee=je);return e&&te.forEach(function(df){return t(w,df)}),Te&&wn(w,ie),X}function Fe(w,y,k,U){if(typeof k=="object"&&k!==null&&k.type===ue&&k.key===null&&(k=k.props.children),typeof k=="object"&&k!==null){switch(k.$$typeof){case $:e:{for(var X=k.key,ee=y;ee!==null;){if(ee.key===X){if(X=k.type,X===ue){if(ee.tag===7){n(w,ee.sibling),y=l(ee,k.props.children),y.return=w,w=y;break e}}else if(ee.elementType===X||typeof X=="object"&&X!==null&&X.$$typeof===xe&&ci(X)===ee.type){n(w,ee.sibling),y=l(ee,k.props),y.ref=Pr(w,ee,k),y.return=w,w=y;break e}n(w,ee);break}else t(w,ee);ee=ee.sibling}k.type===ue?(y=Ln(k.props.children,w.mode,U,k.key),y.return=w,w=y):(U=Xl(k.type,k.key,k.props,null,w.mode,U),U.ref=Pr(w,y,k),U.return=w,w=U)}return s(w);case oe:e:{for(ee=k.key;y!==null;){if(y.key===ee)if(y.tag===4&&y.stateNode.containerInfo===k.containerInfo&&y.stateNode.implementation===k.implementation){n(w,y.sibling),y=l(y,k.children||[]),y.return=w,w=y;break e}else{n(w,y);break}else t(w,y);y=y.sibling}y=Da(k,w.mode,U),y.return=w,w=y}return s(w);case xe:return ee=k._init,Fe(w,y,ee(k._payload),U)}if(fn(k))return Q(w,y,k,U);if(P(k))return Y(w,y,k,U);bl(w,k)}return typeof k=="string"&&k!==""||typeof k=="number"?(k=""+k,y!==null&&y.tag===6?(n(w,y.sibling),y=l(y,k),y.return=w,w=y):(n(w,y),y=za(k,w.mode,U),y.return=w,w=y),s(w)):n(w,y)}return Fe}var Kn=di(!0),fi=di(!1),Ll=Zt(null),Rl=null,Qn=null,Ko=null;function Qo(){Ko=Qn=Rl=null}function Yo(e){var t=Ll.current;Re(Ll),e._currentValue=t}function Xo(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Yn(e,t){Rl=e,Ko=Qn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(tt=!0),e.firstContext=null)}function ht(e){var t=e._currentValue;if(Ko!==e)if(e={context:e,memoizedValue:t,next:null},Qn===null){if(Rl===null)throw Error(u(308));Qn=e,Rl.dependencies={lanes:0,firstContext:e}}else Qn=Qn.next=e;return t}var kn=null;function Jo(e){kn===null?kn=[e]:kn.push(e)}function pi(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,Jo(t)):(n.next=l.next,l.next=n),t.interleaved=n,Bt(e,r)}function Bt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var nn=!1;function Zo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function hi(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ut(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function rn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Se&2)!==0){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,Bt(e,n)}return l=r.interleaved,l===null?(t.next=t,Jo(r)):(t.next=l.next,l.next=t),r.interleaved=t,Bt(e,n)}function Tl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,po(e,n)}}function mi(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?l=o=s:o=o.next=s,n=n.next}while(n!==null);o===null?l=o=t:o=o.next=t}else l=o=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Al(e,t,n,r){var l=e.updateQueue;nn=!1;var o=l.firstBaseUpdate,s=l.lastBaseUpdate,p=l.shared.pending;if(p!==null){l.shared.pending=null;var g=p,C=g.next;g.next=null,s===null?o=C:s.next=C,s=g;var z=e.alternate;z!==null&&(z=z.updateQueue,p=z.lastBaseUpdate,p!==s&&(p===null?z.firstBaseUpdate=C:p.next=C,z.lastBaseUpdate=g))}if(o!==null){var D=l.baseState;s=0,z=C=g=null,p=o;do{var F=p.lane,q=p.eventTime;if((r&F)===F){z!==null&&(z=z.next={eventTime:q,lane:0,tag:p.tag,payload:p.payload,callback:p.callback,next:null});e:{var Q=e,Y=p;switch(F=t,q=n,Y.tag){case 1:if(Q=Y.payload,typeof Q=="function"){D=Q.call(q,D,F);break e}D=Q;break e;case 3:Q.flags=Q.flags&-65537|128;case 0:if(Q=Y.payload,F=typeof Q=="function"?Q.call(q,D,F):Q,F==null)break e;D=M({},D,F);break e;case 2:nn=!0}}p.callback!==null&&p.lane!==0&&(e.flags|=64,F=l.effects,F===null?l.effects=[p]:F.push(p))}else q={eventTime:q,lane:F,tag:p.tag,payload:p.payload,callback:p.callback,next:null},z===null?(C=z=q,g=D):z=z.next=q,s|=F;if(p=p.next,p===null){if(p=l.shared.pending,p===null)break;F=p,p=F.next,F.next=null,l.lastBaseUpdate=F,l.shared.pending=null}}while(!0);if(z===null&&(g=D),l.baseState=g,l.firstBaseUpdate=C,l.lastBaseUpdate=z,t=l.shared.interleaved,t!==null){l=t;do s|=l.lane,l=l.next;while(l!==t)}else o===null&&(l.shared.lanes=0);En|=s,e.lanes=s,e.memoizedState=D}}function gi(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(u(191,l));l.call(r)}}}var _r={},Rt=Zt(_r),Mr=Zt(_r),Ir=Zt(_r);function Sn(e){if(e===_r)throw Error(u(174));return e}function ea(e,t){switch(be(Ir,t),be(Mr,e),be(Rt,_r),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:_n(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=_n(t,e)}Re(Rt),be(Rt,t)}function Xn(){Re(Rt),Re(Mr),Re(Ir)}function vi(e){Sn(Ir.current);var t=Sn(Rt.current),n=_n(t,e.type);t!==n&&(be(Mr,e),be(Rt,n))}function ta(e){Mr.current===e&&(Re(Rt),Re(Mr))}var Ae=Zt(0);function Pl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var na=[];function ra(){for(var e=0;e<na.length;e++)na[e]._workInProgressVersionPrimary=null;na.length=0}var _l=de.ReactCurrentDispatcher,la=de.ReactCurrentBatchConfig,jn=0,Pe=null,ze=null,Be=null,Ml=!1,Fr=!1,Or=0,Pd=0;function Ke(){throw Error(u(321))}function oa(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!wt(e[n],t[n]))return!1;return!0}function aa(e,t,n,r,l,o){if(jn=o,Pe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,_l.current=e===null||e.memoizedState===null?Fd:Od,e=n(r,l),Fr){o=0;do{if(Fr=!1,Or=0,25<=o)throw Error(u(301));o+=1,Be=ze=null,t.updateQueue=null,_l.current=zd,e=n(r,l)}while(Fr)}if(_l.current=Ol,t=ze!==null&&ze.next!==null,jn=0,Be=ze=Pe=null,Ml=!1,t)throw Error(u(300));return e}function sa(){var e=Or!==0;return Or=0,e}function Tt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Be===null?Pe.memoizedState=Be=e:Be=Be.next=e,Be}function mt(){if(ze===null){var e=Pe.alternate;e=e!==null?e.memoizedState:null}else e=ze.next;var t=Be===null?Pe.memoizedState:Be.next;if(t!==null)Be=t,ze=e;else{if(e===null)throw Error(u(310));ze=e,e={memoizedState:ze.memoizedState,baseState:ze.baseState,baseQueue:ze.baseQueue,queue:ze.queue,next:null},Be===null?Pe.memoizedState=Be=e:Be=Be.next=e}return Be}function zr(e,t){return typeof t=="function"?t(e):t}function ia(e){var t=mt(),n=t.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=e;var r=ze,l=r.baseQueue,o=n.pending;if(o!==null){if(l!==null){var s=l.next;l.next=o.next,o.next=s}r.baseQueue=l=o,n.pending=null}if(l!==null){o=l.next,r=r.baseState;var p=s=null,g=null,C=o;do{var z=C.lane;if((jn&z)===z)g!==null&&(g=g.next={lane:0,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null}),r=C.hasEagerState?C.eagerState:e(r,C.action);else{var D={lane:z,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null};g===null?(p=g=D,s=r):g=g.next=D,Pe.lanes|=z,En|=z}C=C.next}while(C!==null&&C!==o);g===null?s=r:g.next=p,wt(r,t.memoizedState)||(tt=!0),t.memoizedState=r,t.baseState=s,t.baseQueue=g,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do o=l.lane,Pe.lanes|=o,En|=o,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function ua(e){var t=mt(),n=t.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,o=t.memoizedState;if(l!==null){n.pending=null;var s=l=l.next;do o=e(o,s.action),s=s.next;while(s!==l);wt(o,t.memoizedState)||(tt=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function yi(){}function xi(e,t){var n=Pe,r=mt(),l=t(),o=!wt(r.memoizedState,l);if(o&&(r.memoizedState=l,tt=!0),r=r.queue,ca(Si.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||Be!==null&&Be.memoizedState.tag&1){if(n.flags|=2048,Dr(9,ki.bind(null,n,r,l,t),void 0,null),Ue===null)throw Error(u(349));(jn&30)!==0||wi(n,t,l)}return l}function wi(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Pe.updateQueue,t===null?(t={lastEffect:null,stores:null},Pe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ki(e,t,n,r){t.value=n,t.getSnapshot=r,ji(t)&&Ei(e)}function Si(e,t,n){return n(function(){ji(t)&&Ei(e)})}function ji(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!wt(e,n)}catch{return!0}}function Ei(e){var t=Bt(e,1);t!==null&&Ct(t,e,1,-1)}function Ci(e){var t=Tt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:zr,lastRenderedState:e},t.queue=e,e=e.dispatch=Id.bind(null,Pe,e),[t.memoizedState,e]}function Dr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Pe.updateQueue,t===null?(t={lastEffect:null,stores:null},Pe.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Ni(){return mt().memoizedState}function Il(e,t,n,r){var l=Tt();Pe.flags|=e,l.memoizedState=Dr(1|t,n,void 0,r===void 0?null:r)}function Fl(e,t,n,r){var l=mt();r=r===void 0?null:r;var o=void 0;if(ze!==null){var s=ze.memoizedState;if(o=s.destroy,r!==null&&oa(r,s.deps)){l.memoizedState=Dr(t,n,o,r);return}}Pe.flags|=e,l.memoizedState=Dr(1|t,n,o,r)}function bi(e,t){return Il(8390656,8,e,t)}function ca(e,t){return Fl(2048,8,e,t)}function Li(e,t){return Fl(4,2,e,t)}function Ri(e,t){return Fl(4,4,e,t)}function Ti(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ai(e,t,n){return n=n!=null?n.concat([e]):null,Fl(4,4,Ti.bind(null,t,e),n)}function da(){}function Pi(e,t){var n=mt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&oa(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function _i(e,t){var n=mt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&oa(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Mi(e,t,n){return(jn&21)===0?(e.baseState&&(e.baseState=!1,tt=!0),e.memoizedState=n):(wt(n,t)||(n=cs(),Pe.lanes|=n,En|=n,e.baseState=!0),t)}function _d(e,t){var n=Ee;Ee=n!==0&&4>n?n:4,e(!0);var r=la.transition;la.transition={};try{e(!1),t()}finally{Ee=n,la.transition=r}}function Ii(){return mt().memoizedState}function Md(e,t,n){var r=sn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Fi(e))Oi(t,n);else if(n=pi(e,t,n,r),n!==null){var l=Je();Ct(n,e,r,l),zi(n,t,r)}}function Id(e,t,n){var r=sn(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Fi(e))Oi(t,l);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var s=t.lastRenderedState,p=o(s,n);if(l.hasEagerState=!0,l.eagerState=p,wt(p,s)){var g=t.interleaved;g===null?(l.next=l,Jo(t)):(l.next=g.next,g.next=l),t.interleaved=l;return}}catch{}finally{}n=pi(e,t,l,r),n!==null&&(l=Je(),Ct(n,e,r,l),zi(n,t,r))}}function Fi(e){var t=e.alternate;return e===Pe||t!==null&&t===Pe}function Oi(e,t){Fr=Ml=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function zi(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,po(e,n)}}var Ol={readContext:ht,useCallback:Ke,useContext:Ke,useEffect:Ke,useImperativeHandle:Ke,useInsertionEffect:Ke,useLayoutEffect:Ke,useMemo:Ke,useReducer:Ke,useRef:Ke,useState:Ke,useDebugValue:Ke,useDeferredValue:Ke,useTransition:Ke,useMutableSource:Ke,useSyncExternalStore:Ke,useId:Ke,unstable_isNewReconciler:!1},Fd={readContext:ht,useCallback:function(e,t){return Tt().memoizedState=[e,t===void 0?null:t],e},useContext:ht,useEffect:bi,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Il(4194308,4,Ti.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Il(4194308,4,e,t)},useInsertionEffect:function(e,t){return Il(4,2,e,t)},useMemo:function(e,t){var n=Tt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Tt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Md.bind(null,Pe,e),[r.memoizedState,e]},useRef:function(e){var t=Tt();return e={current:e},t.memoizedState=e},useState:Ci,useDebugValue:da,useDeferredValue:function(e){return Tt().memoizedState=e},useTransition:function(){var e=Ci(!1),t=e[0];return e=_d.bind(null,e[1]),Tt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Pe,l=Tt();if(Te){if(n===void 0)throw Error(u(407));n=n()}else{if(n=t(),Ue===null)throw Error(u(349));(jn&30)!==0||wi(r,t,n)}l.memoizedState=n;var o={value:n,getSnapshot:t};return l.queue=o,bi(Si.bind(null,r,o,e),[e]),r.flags|=2048,Dr(9,ki.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=Tt(),t=Ue.identifierPrefix;if(Te){var n=Dt,r=zt;n=(r&~(1<<32-xt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Or++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Pd++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Od={readContext:ht,useCallback:Pi,useContext:ht,useEffect:ca,useImperativeHandle:Ai,useInsertionEffect:Li,useLayoutEffect:Ri,useMemo:_i,useReducer:ia,useRef:Ni,useState:function(){return ia(zr)},useDebugValue:da,useDeferredValue:function(e){var t=mt();return Mi(t,ze.memoizedState,e)},useTransition:function(){var e=ia(zr)[0],t=mt().memoizedState;return[e,t]},useMutableSource:yi,useSyncExternalStore:xi,useId:Ii,unstable_isNewReconciler:!1},zd={readContext:ht,useCallback:Pi,useContext:ht,useEffect:ca,useImperativeHandle:Ai,useInsertionEffect:Li,useLayoutEffect:Ri,useMemo:_i,useReducer:ua,useRef:Ni,useState:function(){return ua(zr)},useDebugValue:da,useDeferredValue:function(e){var t=mt();return ze===null?t.memoizedState=e:Mi(t,ze.memoizedState,e)},useTransition:function(){var e=ua(zr)[0],t=mt().memoizedState;return[e,t]},useMutableSource:yi,useSyncExternalStore:xi,useId:Ii,unstable_isNewReconciler:!1};function St(e,t){if(e&&e.defaultProps){t=M({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function fa(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:M({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var zl={isMounted:function(e){return(e=e._reactInternals)?gn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Je(),l=sn(e),o=Ut(r,l);o.payload=t,n!=null&&(o.callback=n),t=rn(e,o,l),t!==null&&(Ct(t,e,l,r),Tl(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Je(),l=sn(e),o=Ut(r,l);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=rn(e,o,l),t!==null&&(Ct(t,e,l,r),Tl(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Je(),r=sn(e),l=Ut(n,r);l.tag=2,t!=null&&(l.callback=t),t=rn(e,l,r),t!==null&&(Ct(t,e,r,n),Tl(t,e,r))}};function Di(e,t,n,r,l,o,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,s):t.prototype&&t.prototype.isPureReactComponent?!Cr(n,r)||!Cr(l,o):!0}function Bi(e,t,n){var r=!1,l=en,o=t.contextType;return typeof o=="object"&&o!==null?o=ht(o):(l=et(t)?yn:qe.current,r=t.contextTypes,o=(r=r!=null)?Gn(e,l):en),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=zl,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=o),t}function Ui(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&zl.enqueueReplaceState(t,t.state,null)}function pa(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},Zo(e);var o=t.contextType;typeof o=="object"&&o!==null?l.context=ht(o):(o=et(t)?yn:qe.current,l.context=Gn(e,o)),l.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(fa(e,t,o,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&zl.enqueueReplaceState(l,l.state,null),Al(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function Jn(e,t){try{var n="",r=t;do n+=I(r),r=r.return;while(r);var l=n}catch(o){l=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:l,digest:null}}function ha(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function ma(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Dd=typeof WeakMap=="function"?WeakMap:Map;function Wi(e,t,n){n=Ut(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){$l||($l=!0,Ta=r),ma(e,t)},n}function Hi(e,t,n){n=Ut(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){ma(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){ma(e,t),typeof r!="function"&&(on===null?on=new Set([this]):on.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),n}function Gi(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Dd;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=Zd.bind(null,e,t,n),t.then(e,e))}function $i(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Vi(e,t,n,r,l){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Ut(-1,1),t.tag=2,rn(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var Bd=de.ReactCurrentOwner,tt=!1;function Xe(e,t,n,r){t.child=e===null?fi(t,null,n,r):Kn(t,e.child,n,r)}function qi(e,t,n,r,l){n=n.render;var o=t.ref;return Yn(t,l),r=aa(e,t,n,r,o,l),n=sa(),e!==null&&!tt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Wt(e,t,l)):(Te&&n&&Ho(t),t.flags|=1,Xe(e,t,r,l),t.child)}function Ki(e,t,n,r,l){if(e===null){var o=n.type;return typeof o=="function"&&!Oa(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,Qi(e,t,o,r,l)):(e=Xl(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,(e.lanes&l)===0){var s=o.memoizedProps;if(n=n.compare,n=n!==null?n:Cr,n(s,r)&&e.ref===t.ref)return Wt(e,t,l)}return t.flags|=1,e=cn(o,r),e.ref=t.ref,e.return=t,t.child=e}function Qi(e,t,n,r,l){if(e!==null){var o=e.memoizedProps;if(Cr(o,r)&&e.ref===t.ref)if(tt=!1,t.pendingProps=r=o,(e.lanes&l)!==0)(e.flags&131072)!==0&&(tt=!0);else return t.lanes=e.lanes,Wt(e,t,l)}return ga(e,t,n,r,l)}function Yi(e,t,n){var r=t.pendingProps,l=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},be(er,ut),ut|=n;else{if((n&1073741824)===0)return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,be(er,ut),ut|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,be(er,ut),ut|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,be(er,ut),ut|=r;return Xe(e,t,l,n),t.child}function Xi(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function ga(e,t,n,r,l){var o=et(n)?yn:qe.current;return o=Gn(t,o),Yn(t,l),n=aa(e,t,n,r,o,l),r=sa(),e!==null&&!tt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Wt(e,t,l)):(Te&&r&&Ho(t),t.flags|=1,Xe(e,t,n,l),t.child)}function Ji(e,t,n,r,l){if(et(n)){var o=!0;Sl(t)}else o=!1;if(Yn(t,l),t.stateNode===null)Bl(e,t),Bi(t,n,r),pa(t,n,r,l),r=!0;else if(e===null){var s=t.stateNode,p=t.memoizedProps;s.props=p;var g=s.context,C=n.contextType;typeof C=="object"&&C!==null?C=ht(C):(C=et(n)?yn:qe.current,C=Gn(t,C));var z=n.getDerivedStateFromProps,D=typeof z=="function"||typeof s.getSnapshotBeforeUpdate=="function";D||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(p!==r||g!==C)&&Ui(t,s,r,C),nn=!1;var F=t.memoizedState;s.state=F,Al(t,r,s,l),g=t.memoizedState,p!==r||F!==g||Ze.current||nn?(typeof z=="function"&&(fa(t,n,z,r),g=t.memoizedState),(p=nn||Di(t,n,p,r,F,g,C))?(D||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=g),s.props=r,s.state=g,s.context=C,r=p):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{s=t.stateNode,hi(e,t),p=t.memoizedProps,C=t.type===t.elementType?p:St(t.type,p),s.props=C,D=t.pendingProps,F=s.context,g=n.contextType,typeof g=="object"&&g!==null?g=ht(g):(g=et(n)?yn:qe.current,g=Gn(t,g));var q=n.getDerivedStateFromProps;(z=typeof q=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(p!==D||F!==g)&&Ui(t,s,r,g),nn=!1,F=t.memoizedState,s.state=F,Al(t,r,s,l);var Q=t.memoizedState;p!==D||F!==Q||Ze.current||nn?(typeof q=="function"&&(fa(t,n,q,r),Q=t.memoizedState),(C=nn||Di(t,n,C,r,F,Q,g)||!1)?(z||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(r,Q,g),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(r,Q,g)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||p===e.memoizedProps&&F===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&F===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=Q),s.props=r,s.state=Q,s.context=g,r=C):(typeof s.componentDidUpdate!="function"||p===e.memoizedProps&&F===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&F===e.memoizedState||(t.flags|=1024),r=!1)}return va(e,t,n,r,o,l)}function va(e,t,n,r,l,o){Xi(e,t);var s=(t.flags&128)!==0;if(!r&&!s)return l&&ri(t,n,!1),Wt(e,t,o);r=t.stateNode,Bd.current=t;var p=s&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&s?(t.child=Kn(t,e.child,null,o),t.child=Kn(t,null,p,o)):Xe(e,t,p,o),t.memoizedState=r.state,l&&ri(t,n,!0),t.child}function Zi(e){var t=e.stateNode;t.pendingContext?ti(e,t.pendingContext,t.pendingContext!==t.context):t.context&&ti(e,t.context,!1),ea(e,t.containerInfo)}function eu(e,t,n,r,l){return qn(),qo(l),t.flags|=256,Xe(e,t,n,r),t.child}var ya={dehydrated:null,treeContext:null,retryLane:0};function xa(e){return{baseLanes:e,cachePool:null,transitions:null}}function tu(e,t,n){var r=t.pendingProps,l=Ae.current,o=!1,s=(t.flags&128)!==0,p;if((p=s)||(p=e!==null&&e.memoizedState===null?!1:(l&2)!==0),p?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),be(Ae,l&1),e===null)return Vo(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(s=r.children,e=r.fallback,o?(r=t.mode,o=t.child,s={mode:"hidden",children:s},(r&1)===0&&o!==null?(o.childLanes=0,o.pendingProps=s):o=Jl(s,r,0,null),e=Ln(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=xa(n),t.memoizedState=ya,e):wa(t,s));if(l=e.memoizedState,l!==null&&(p=l.dehydrated,p!==null))return Ud(e,t,s,r,p,l,n);if(o){o=r.fallback,s=t.mode,l=e.child,p=l.sibling;var g={mode:"hidden",children:r.children};return(s&1)===0&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=g,t.deletions=null):(r=cn(l,g),r.subtreeFlags=l.subtreeFlags&14680064),p!==null?o=cn(p,o):(o=Ln(o,s,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,s=e.child.memoizedState,s=s===null?xa(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},o.memoizedState=s,o.childLanes=e.childLanes&~n,t.memoizedState=ya,r}return o=e.child,e=o.sibling,r=cn(o,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function wa(e,t){return t=Jl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Dl(e,t,n,r){return r!==null&&qo(r),Kn(t,e.child,null,n),e=wa(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Ud(e,t,n,r,l,o,s){if(n)return t.flags&256?(t.flags&=-257,r=ha(Error(u(422))),Dl(e,t,s,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,l=t.mode,r=Jl({mode:"visible",children:r.children},l,0,null),o=Ln(o,l,s,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,(t.mode&1)!==0&&Kn(t,e.child,null,s),t.child.memoizedState=xa(s),t.memoizedState=ya,o);if((t.mode&1)===0)return Dl(e,t,s,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var p=r.dgst;return r=p,o=Error(u(419)),r=ha(o,r,void 0),Dl(e,t,s,r)}if(p=(s&e.childLanes)!==0,tt||p){if(r=Ue,r!==null){switch(s&-s){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(r.suspendedLanes|s))!==0?0:l,l!==0&&l!==o.retryLane&&(o.retryLane=l,Bt(e,l),Ct(r,e,l,-1))}return Fa(),r=ha(Error(u(421))),Dl(e,t,s,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=ef.bind(null,e),l._reactRetry=t,null):(e=o.treeContext,it=Jt(l.nextSibling),st=t,Te=!0,kt=null,e!==null&&(ft[pt++]=zt,ft[pt++]=Dt,ft[pt++]=xn,zt=e.id,Dt=e.overflow,xn=t),t=wa(t,r.children),t.flags|=4096,t)}function nu(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Xo(e.return,t,n)}function ka(e,t,n,r,l){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=l)}function ru(e,t,n){var r=t.pendingProps,l=r.revealOrder,o=r.tail;if(Xe(e,t,r.children,n),r=Ae.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&nu(e,n,t);else if(e.tag===19)nu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(be(Ae,r),(t.mode&1)===0)t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&Pl(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),ka(t,!1,l,n,o);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Pl(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}ka(t,!0,n,null,o);break;case"together":ka(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Bl(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Wt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),En|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,n=cn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=cn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Wd(e,t,n){switch(t.tag){case 3:Zi(t),qn();break;case 5:vi(t);break;case 1:et(t.type)&&Sl(t);break;case 4:ea(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;be(Ll,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(be(Ae,Ae.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?tu(e,t,n):(be(Ae,Ae.current&1),e=Wt(e,t,n),e!==null?e.sibling:null);be(Ae,Ae.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return ru(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),be(Ae,Ae.current),r)break;return null;case 22:case 23:return t.lanes=0,Yi(e,t,n)}return Wt(e,t,n)}var lu,Sa,ou,au;lu=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},Sa=function(){},ou=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,Sn(Rt.current);var o=null;switch(n){case"input":l=Rn(e,l),r=Rn(e,r),o=[];break;case"select":l=M({},l,{value:void 0}),r=M({},r,{value:void 0}),o=[];break;case"textarea":l=ar(e,l),r=ar(e,r),o=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=xl)}ot(n,r);var s;n=null;for(C in l)if(!r.hasOwnProperty(C)&&l.hasOwnProperty(C)&&l[C]!=null)if(C==="style"){var p=l[C];for(s in p)p.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else C!=="dangerouslySetInnerHTML"&&C!=="children"&&C!=="suppressContentEditableWarning"&&C!=="suppressHydrationWarning"&&C!=="autoFocus"&&(x.hasOwnProperty(C)?o||(o=[]):(o=o||[]).push(C,null));for(C in r){var g=r[C];if(p=l?.[C],r.hasOwnProperty(C)&&g!==p&&(g!=null||p!=null))if(C==="style")if(p){for(s in p)!p.hasOwnProperty(s)||g&&g.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in g)g.hasOwnProperty(s)&&p[s]!==g[s]&&(n||(n={}),n[s]=g[s])}else n||(o||(o=[]),o.push(C,n)),n=g;else C==="dangerouslySetInnerHTML"?(g=g?g.__html:void 0,p=p?p.__html:void 0,g!=null&&p!==g&&(o=o||[]).push(C,g)):C==="children"?typeof g!="string"&&typeof g!="number"||(o=o||[]).push(C,""+g):C!=="suppressContentEditableWarning"&&C!=="suppressHydrationWarning"&&(x.hasOwnProperty(C)?(g!=null&&C==="onScroll"&&Le("scroll",e),o||p===g||(o=[])):(o=o||[]).push(C,g))}n&&(o=o||[]).push("style",n);var C=o;(t.updateQueue=C)&&(t.flags|=4)}},au=function(e,t,n,r){n!==r&&(t.flags|=4)};function Br(e,t){if(!Te)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Qe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Hd(e,t,n){var r=t.pendingProps;switch(Go(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(t),null;case 1:return et(t.type)&&kl(),Qe(t),null;case 3:return r=t.stateNode,Xn(),Re(Ze),Re(qe),ra(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Nl(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,kt!==null&&(_a(kt),kt=null))),Sa(e,t),Qe(t),null;case 5:ta(t);var l=Sn(Ir.current);if(n=t.type,e!==null&&t.stateNode!=null)ou(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(u(166));return Qe(t),null}if(e=Sn(Rt.current),Nl(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[Lt]=t,r[Tr]=o,e=(t.mode&1)!==0,n){case"dialog":Le("cancel",r),Le("close",r);break;case"iframe":case"object":case"embed":Le("load",r);break;case"video":case"audio":for(l=0;l<br.length;l++)Le(br[l],r);break;case"source":Le("error",r);break;case"img":case"image":case"link":Le("error",r),Le("load",r);break;case"details":Le("toggle",r);break;case"input":Pt(r,o),Le("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},Le("invalid",r);break;case"textarea":Yr(r,o),Le("invalid",r)}ot(n,o),l=null;for(var s in o)if(o.hasOwnProperty(s)){var p=o[s];s==="children"?typeof p=="string"?r.textContent!==p&&(o.suppressHydrationWarning!==!0&&yl(r.textContent,p,e),l=["children",p]):typeof p=="number"&&r.textContent!==""+p&&(o.suppressHydrationWarning!==!0&&yl(r.textContent,p,e),l=["children",""+p]):x.hasOwnProperty(s)&&p!=null&&s==="onScroll"&&Le("scroll",r)}switch(n){case"input":Nt(r),Tn(r,o,!0);break;case"textarea":Nt(r),Xr(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=xl)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{s=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=sr(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=s.createElement(n,{is:r.is}):(e=s.createElement(n),n==="select"&&(s=e,r.multiple?s.multiple=!0:r.size&&(s.size=r.size))):e=s.createElementNS(e,n),e[Lt]=t,e[Tr]=r,lu(e,t,!1,!1),t.stateNode=e;e:{switch(s=Mt(n,r),n){case"dialog":Le("cancel",e),Le("close",e),l=r;break;case"iframe":case"object":case"embed":Le("load",e),l=r;break;case"video":case"audio":for(l=0;l<br.length;l++)Le(br[l],e);l=r;break;case"source":Le("error",e),l=r;break;case"img":case"image":case"link":Le("error",e),Le("load",e),l=r;break;case"details":Le("toggle",e),l=r;break;case"input":Pt(e,r),l=Rn(e,r),Le("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=M({},r,{value:void 0}),Le("invalid",e);break;case"textarea":Yr(e,r),l=ar(e,r),Le("invalid",e);break;default:l=r}ot(n,l),p=l;for(o in p)if(p.hasOwnProperty(o)){var g=p[o];o==="style"?Ne(e,g):o==="dangerouslySetInnerHTML"?(g=g?g.__html:void 0,g!=null&&ir(e,g)):o==="children"?typeof g=="string"?(n!=="textarea"||g!=="")&&ct(e,g):typeof g=="number"&&ct(e,""+g):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(x.hasOwnProperty(o)?g!=null&&o==="onScroll"&&Le("scroll",e):g!=null&&we(e,o,g,s))}switch(n){case"input":Nt(e),Tn(e,r,!1);break;case"textarea":Nt(e),Xr(e);break;case"option":r.value!=null&&e.setAttribute("value",""+ce(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?yt(e,!!r.multiple,o,!1):r.defaultValue!=null&&yt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=xl)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Qe(t),null;case 6:if(e&&t.stateNode!=null)au(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(u(166));if(n=Sn(Ir.current),Sn(Rt.current),Nl(t)){if(r=t.stateNode,n=t.memoizedProps,r[Lt]=t,(o=r.nodeValue!==n)&&(e=st,e!==null))switch(e.tag){case 3:yl(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&yl(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Lt]=t,t.stateNode=r}return Qe(t),null;case 13:if(Re(Ae),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Te&&it!==null&&(t.mode&1)!==0&&(t.flags&128)===0)ui(),qn(),t.flags|=98560,o=!1;else if(o=Nl(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(u(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(u(317));o[Lt]=t}else qn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Qe(t),o=!1}else kt!==null&&(_a(kt),kt=null),o=!0;if(!o)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Ae.current&1)!==0?De===0&&(De=3):Fa())),t.updateQueue!==null&&(t.flags|=4),Qe(t),null);case 4:return Xn(),Sa(e,t),e===null&&Lr(t.stateNode.containerInfo),Qe(t),null;case 10:return Yo(t.type._context),Qe(t),null;case 17:return et(t.type)&&kl(),Qe(t),null;case 19:if(Re(Ae),o=t.memoizedState,o===null)return Qe(t),null;if(r=(t.flags&128)!==0,s=o.rendering,s===null)if(r)Br(o,!1);else{if(De!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(s=Pl(e),s!==null){for(t.flags|=128,Br(o,!1),r=s.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,s=o.alternate,s===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=s.childLanes,o.lanes=s.lanes,o.child=s.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=s.memoizedProps,o.memoizedState=s.memoizedState,o.updateQueue=s.updateQueue,o.type=s.type,e=s.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return be(Ae,Ae.current&1|2),t.child}e=e.sibling}o.tail!==null&&Ie()>tr&&(t.flags|=128,r=!0,Br(o,!1),t.lanes=4194304)}else{if(!r)if(e=Pl(s),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Br(o,!0),o.tail===null&&o.tailMode==="hidden"&&!s.alternate&&!Te)return Qe(t),null}else 2*Ie()-o.renderingStartTime>tr&&n!==1073741824&&(t.flags|=128,r=!0,Br(o,!1),t.lanes=4194304);o.isBackwards?(s.sibling=t.child,t.child=s):(n=o.last,n!==null?n.sibling=s:t.child=s,o.last=s)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=Ie(),t.sibling=null,n=Ae.current,be(Ae,r?n&1|2:n&1),t):(Qe(t),null);case 22:case 23:return Ia(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(ut&1073741824)!==0&&(Qe(t),t.subtreeFlags&6&&(t.flags|=8192)):Qe(t),null;case 24:return null;case 25:return null}throw Error(u(156,t.tag))}function Gd(e,t){switch(Go(t),t.tag){case 1:return et(t.type)&&kl(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Xn(),Re(Ze),Re(qe),ra(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return ta(t),null;case 13:if(Re(Ae),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));qn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Re(Ae),null;case 4:return Xn(),null;case 10:return Yo(t.type._context),null;case 22:case 23:return Ia(),null;case 24:return null;default:return null}}var Ul=!1,Ye=!1,$d=typeof WeakSet=="function"?WeakSet:Set,K=null;function Zn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){_e(e,t,r)}else n.current=null}function ja(e,t,n){try{n()}catch(r){_e(e,t,r)}}var su=!1;function Vd(e,t){if(Io=sl,e=Ds(),bo(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var s=0,p=-1,g=-1,C=0,z=0,D=e,F=null;t:for(;;){for(var q;D!==n||l!==0&&D.nodeType!==3||(p=s+l),D!==o||r!==0&&D.nodeType!==3||(g=s+r),D.nodeType===3&&(s+=D.nodeValue.length),(q=D.firstChild)!==null;)F=D,D=q;for(;;){if(D===e)break t;if(F===n&&++C===l&&(p=s),F===o&&++z===r&&(g=s),(q=D.nextSibling)!==null)break;D=F,F=D.parentNode}D=q}n=p===-1||g===-1?null:{start:p,end:g}}else n=null}n=n||{start:0,end:0}}else n=null;for(Fo={focusedElem:e,selectionRange:n},sl=!1,K=t;K!==null;)if(t=K,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,K=e;else for(;K!==null;){t=K;try{var Q=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(Q!==null){var Y=Q.memoizedProps,Fe=Q.memoizedState,w=t.stateNode,y=w.getSnapshotBeforeUpdate(t.elementType===t.type?Y:St(t.type,Y),Fe);w.__reactInternalSnapshotBeforeUpdate=y}break;case 3:var k=t.stateNode.containerInfo;k.nodeType===1?k.textContent="":k.nodeType===9&&k.documentElement&&k.removeChild(k.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(u(163))}}catch(U){_e(t,t.return,U)}if(e=t.sibling,e!==null){e.return=t.return,K=e;break}K=t.return}return Q=su,su=!1,Q}function Ur(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var o=l.destroy;l.destroy=void 0,o!==void 0&&ja(t,n,o)}l=l.next}while(l!==r)}}function Wl(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Ea(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function iu(e){var t=e.alternate;t!==null&&(e.alternate=null,iu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Lt],delete t[Tr],delete t[Bo],delete t[Ld],delete t[Rd])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function uu(e){return e.tag===5||e.tag===3||e.tag===4}function cu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||uu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ca(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=xl));else if(r!==4&&(e=e.child,e!==null))for(Ca(e,t,n),e=e.sibling;e!==null;)Ca(e,t,n),e=e.sibling}function Na(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Na(e,t,n),e=e.sibling;e!==null;)Na(e,t,n),e=e.sibling}var Ge=null,jt=!1;function ln(e,t,n){for(n=n.child;n!==null;)du(e,t,n),n=n.sibling}function du(e,t,n){if(bt&&typeof bt.onCommitFiberUnmount=="function")try{bt.onCommitFiberUnmount(tl,n)}catch{}switch(n.tag){case 5:Ye||Zn(n,t);case 6:var r=Ge,l=jt;Ge=null,ln(e,t,n),Ge=r,jt=l,Ge!==null&&(jt?(e=Ge,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Ge.removeChild(n.stateNode));break;case 18:Ge!==null&&(jt?(e=Ge,n=n.stateNode,e.nodeType===8?Do(e.parentNode,n):e.nodeType===1&&Do(e,n),xr(e)):Do(Ge,n.stateNode));break;case 4:r=Ge,l=jt,Ge=n.stateNode.containerInfo,jt=!0,ln(e,t,n),Ge=r,jt=l;break;case 0:case 11:case 14:case 15:if(!Ye&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var o=l,s=o.destroy;o=o.tag,s!==void 0&&((o&2)!==0||(o&4)!==0)&&ja(n,t,s),l=l.next}while(l!==r)}ln(e,t,n);break;case 1:if(!Ye&&(Zn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(p){_e(n,t,p)}ln(e,t,n);break;case 21:ln(e,t,n);break;case 22:n.mode&1?(Ye=(r=Ye)||n.memoizedState!==null,ln(e,t,n),Ye=r):ln(e,t,n);break;default:ln(e,t,n)}}function fu(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new $d),t.forEach(function(r){var l=tf.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function Et(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var o=e,s=t,p=s;e:for(;p!==null;){switch(p.tag){case 5:Ge=p.stateNode,jt=!1;break e;case 3:Ge=p.stateNode.containerInfo,jt=!0;break e;case 4:Ge=p.stateNode.containerInfo,jt=!0;break e}p=p.return}if(Ge===null)throw Error(u(160));du(o,s,l),Ge=null,jt=!1;var g=l.alternate;g!==null&&(g.return=null),l.return=null}catch(C){_e(l,t,C)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)pu(t,e),t=t.sibling}function pu(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Et(t,e),At(e),r&4){try{Ur(3,e,e.return),Wl(3,e)}catch(Y){_e(e,e.return,Y)}try{Ur(5,e,e.return)}catch(Y){_e(e,e.return,Y)}}break;case 1:Et(t,e),At(e),r&512&&n!==null&&Zn(n,n.return);break;case 5:if(Et(t,e),At(e),r&512&&n!==null&&Zn(n,n.return),e.flags&32){var l=e.stateNode;try{ct(l,"")}catch(Y){_e(e,e.return,Y)}}if(r&4&&(l=e.stateNode,l!=null)){var o=e.memoizedProps,s=n!==null?n.memoizedProps:o,p=e.type,g=e.updateQueue;if(e.updateQueue=null,g!==null)try{p==="input"&&o.type==="radio"&&o.name!=null&&Qr(l,o),Mt(p,s);var C=Mt(p,o);for(s=0;s<g.length;s+=2){var z=g[s],D=g[s+1];z==="style"?Ne(l,D):z==="dangerouslySetInnerHTML"?ir(l,D):z==="children"?ct(l,D):we(l,z,D,C)}switch(p){case"input":or(l,o);break;case"textarea":Pn(l,o);break;case"select":var F=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!o.multiple;var q=o.value;q!=null?yt(l,!!o.multiple,q,!1):F!==!!o.multiple&&(o.defaultValue!=null?yt(l,!!o.multiple,o.defaultValue,!0):yt(l,!!o.multiple,o.multiple?[]:"",!1))}l[Tr]=o}catch(Y){_e(e,e.return,Y)}}break;case 6:if(Et(t,e),At(e),r&4){if(e.stateNode===null)throw Error(u(162));l=e.stateNode,o=e.memoizedProps;try{l.nodeValue=o}catch(Y){_e(e,e.return,Y)}}break;case 3:if(Et(t,e),At(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{xr(t.containerInfo)}catch(Y){_e(e,e.return,Y)}break;case 4:Et(t,e),At(e);break;case 13:Et(t,e),At(e),l=e.child,l.flags&8192&&(o=l.memoizedState!==null,l.stateNode.isHidden=o,!o||l.alternate!==null&&l.alternate.memoizedState!==null||(Ra=Ie())),r&4&&fu(e);break;case 22:if(z=n!==null&&n.memoizedState!==null,e.mode&1?(Ye=(C=Ye)||z,Et(t,e),Ye=C):Et(t,e),At(e),r&8192){if(C=e.memoizedState!==null,(e.stateNode.isHidden=C)&&!z&&(e.mode&1)!==0)for(K=e,z=e.child;z!==null;){for(D=K=z;K!==null;){switch(F=K,q=F.child,F.tag){case 0:case 11:case 14:case 15:Ur(4,F,F.return);break;case 1:Zn(F,F.return);var Q=F.stateNode;if(typeof Q.componentWillUnmount=="function"){r=F,n=F.return;try{t=r,Q.props=t.memoizedProps,Q.state=t.memoizedState,Q.componentWillUnmount()}catch(Y){_e(r,n,Y)}}break;case 5:Zn(F,F.return);break;case 22:if(F.memoizedState!==null){gu(D);continue}}q!==null?(q.return=F,K=q):gu(D)}z=z.sibling}e:for(z=null,D=e;;){if(D.tag===5){if(z===null){z=D;try{l=D.stateNode,C?(o=l.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(p=D.stateNode,g=D.memoizedProps.style,s=g!=null&&g.hasOwnProperty("display")?g.display:null,p.style.display=ke("display",s))}catch(Y){_e(e,e.return,Y)}}}else if(D.tag===6){if(z===null)try{D.stateNode.nodeValue=C?"":D.memoizedProps}catch(Y){_e(e,e.return,Y)}}else if((D.tag!==22&&D.tag!==23||D.memoizedState===null||D===e)&&D.child!==null){D.child.return=D,D=D.child;continue}if(D===e)break e;for(;D.sibling===null;){if(D.return===null||D.return===e)break e;z===D&&(z=null),D=D.return}z===D&&(z=null),D.sibling.return=D.return,D=D.sibling}}break;case 19:Et(t,e),At(e),r&4&&fu(e);break;case 21:break;default:Et(t,e),At(e)}}function At(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(uu(n)){var r=n;break e}n=n.return}throw Error(u(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(ct(l,""),r.flags&=-33);var o=cu(e);Na(e,o,l);break;case 3:case 4:var s=r.stateNode.containerInfo,p=cu(e);Ca(e,p,s);break;default:throw Error(u(161))}}catch(g){_e(e,e.return,g)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function qd(e,t,n){K=e,hu(e)}function hu(e,t,n){for(var r=(e.mode&1)!==0;K!==null;){var l=K,o=l.child;if(l.tag===22&&r){var s=l.memoizedState!==null||Ul;if(!s){var p=l.alternate,g=p!==null&&p.memoizedState!==null||Ye;p=Ul;var C=Ye;if(Ul=s,(Ye=g)&&!C)for(K=l;K!==null;)s=K,g=s.child,s.tag===22&&s.memoizedState!==null?vu(l):g!==null?(g.return=s,K=g):vu(l);for(;o!==null;)K=o,hu(o),o=o.sibling;K=l,Ul=p,Ye=C}mu(e)}else(l.subtreeFlags&8772)!==0&&o!==null?(o.return=l,K=o):mu(e)}}function mu(e){for(;K!==null;){var t=K;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Ye||Wl(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Ye)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:St(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&gi(t,o,r);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}gi(t,s,n)}break;case 5:var p=t.stateNode;if(n===null&&t.flags&4){n=p;var g=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":g.autoFocus&&n.focus();break;case"img":g.src&&(n.src=g.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var C=t.alternate;if(C!==null){var z=C.memoizedState;if(z!==null){var D=z.dehydrated;D!==null&&xr(D)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(u(163))}Ye||t.flags&512&&Ea(t)}catch(F){_e(t,t.return,F)}}if(t===e){K=null;break}if(n=t.sibling,n!==null){n.return=t.return,K=n;break}K=t.return}}function gu(e){for(;K!==null;){var t=K;if(t===e){K=null;break}var n=t.sibling;if(n!==null){n.return=t.return,K=n;break}K=t.return}}function vu(e){for(;K!==null;){var t=K;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Wl(4,t)}catch(g){_e(t,n,g)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(g){_e(t,l,g)}}var o=t.return;try{Ea(t)}catch(g){_e(t,o,g)}break;case 5:var s=t.return;try{Ea(t)}catch(g){_e(t,s,g)}}}catch(g){_e(t,t.return,g)}if(t===e){K=null;break}var p=t.sibling;if(p!==null){p.return=t.return,K=p;break}K=t.return}}var Kd=Math.ceil,Hl=de.ReactCurrentDispatcher,ba=de.ReactCurrentOwner,gt=de.ReactCurrentBatchConfig,Se=0,Ue=null,Oe=null,$e=0,ut=0,er=Zt(0),De=0,Wr=null,En=0,Gl=0,La=0,Hr=null,nt=null,Ra=0,tr=1/0,Ht=null,$l=!1,Ta=null,on=null,Vl=!1,an=null,ql=0,Gr=0,Aa=null,Kl=-1,Ql=0;function Je(){return(Se&6)!==0?Ie():Kl!==-1?Kl:Kl=Ie()}function sn(e){return(e.mode&1)===0?1:(Se&2)!==0&&$e!==0?$e&-$e:Ad.transition!==null?(Ql===0&&(Ql=cs()),Ql):(e=Ee,e!==0||(e=window.event,e=e===void 0?16:xs(e.type)),e)}function Ct(e,t,n,r){if(50<Gr)throw Gr=0,Aa=null,Error(u(185));hr(e,n,r),((Se&2)===0||e!==Ue)&&(e===Ue&&((Se&2)===0&&(Gl|=n),De===4&&un(e,$e)),rt(e,r),n===1&&Se===0&&(t.mode&1)===0&&(tr=Ie()+500,jl&&tn()))}function rt(e,t){var n=e.callbackNode;Ac(e,t);var r=ll(e,e===Ue?$e:0);if(r===0)n!==null&&ss(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&ss(n),t===1)e.tag===0?Td(xu.bind(null,e)):li(xu.bind(null,e)),Nd(function(){(Se&6)===0&&tn()}),n=null;else{switch(ds(r)){case 1:n=uo;break;case 4:n=is;break;case 16:n=el;break;case 536870912:n=us;break;default:n=el}n=bu(n,yu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function yu(e,t){if(Kl=-1,Ql=0,(Se&6)!==0)throw Error(u(327));var n=e.callbackNode;if(nr()&&e.callbackNode!==n)return null;var r=ll(e,e===Ue?$e:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Yl(e,r);else{t=r;var l=Se;Se|=2;var o=ku();(Ue!==e||$e!==t)&&(Ht=null,tr=Ie()+500,Nn(e,t));do try{Xd();break}catch(p){wu(e,p)}while(!0);Qo(),Hl.current=o,Se=l,Oe!==null?t=0:(Ue=null,$e=0,t=De)}if(t!==0){if(t===2&&(l=co(e),l!==0&&(r=l,t=Pa(e,l))),t===1)throw n=Wr,Nn(e,0),un(e,r),rt(e,Ie()),n;if(t===6)un(e,r);else{if(l=e.current.alternate,(r&30)===0&&!Qd(l)&&(t=Yl(e,r),t===2&&(o=co(e),o!==0&&(r=o,t=Pa(e,o))),t===1))throw n=Wr,Nn(e,0),un(e,r),rt(e,Ie()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(u(345));case 2:bn(e,nt,Ht);break;case 3:if(un(e,r),(r&130023424)===r&&(t=Ra+500-Ie(),10<t)){if(ll(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){Je(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=zo(bn.bind(null,e,nt,Ht),t);break}bn(e,nt,Ht);break;case 4:if(un(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var s=31-xt(r);o=1<<s,s=t[s],s>l&&(l=s),r&=~o}if(r=l,r=Ie()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Kd(r/1960))-r,10<r){e.timeoutHandle=zo(bn.bind(null,e,nt,Ht),r);break}bn(e,nt,Ht);break;case 5:bn(e,nt,Ht);break;default:throw Error(u(329))}}}return rt(e,Ie()),e.callbackNode===n?yu.bind(null,e):null}function Pa(e,t){var n=Hr;return e.current.memoizedState.isDehydrated&&(Nn(e,t).flags|=256),e=Yl(e,t),e!==2&&(t=nt,nt=n,t!==null&&_a(t)),e}function _a(e){nt===null?nt=e:nt.push.apply(nt,e)}function Qd(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],o=l.getSnapshot;l=l.value;try{if(!wt(o(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function un(e,t){for(t&=~La,t&=~Gl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-xt(t),r=1<<n;e[n]=-1,t&=~r}}function xu(e){if((Se&6)!==0)throw Error(u(327));nr();var t=ll(e,0);if((t&1)===0)return rt(e,Ie()),null;var n=Yl(e,t);if(e.tag!==0&&n===2){var r=co(e);r!==0&&(t=r,n=Pa(e,r))}if(n===1)throw n=Wr,Nn(e,0),un(e,t),rt(e,Ie()),n;if(n===6)throw Error(u(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,bn(e,nt,Ht),rt(e,Ie()),null}function Ma(e,t){var n=Se;Se|=1;try{return e(t)}finally{Se=n,Se===0&&(tr=Ie()+500,jl&&tn())}}function Cn(e){an!==null&&an.tag===0&&(Se&6)===0&&nr();var t=Se;Se|=1;var n=gt.transition,r=Ee;try{if(gt.transition=null,Ee=1,e)return e()}finally{Ee=r,gt.transition=n,Se=t,(Se&6)===0&&tn()}}function Ia(){ut=er.current,Re(er)}function Nn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Cd(n)),Oe!==null)for(n=Oe.return;n!==null;){var r=n;switch(Go(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&kl();break;case 3:Xn(),Re(Ze),Re(qe),ra();break;case 5:ta(r);break;case 4:Xn();break;case 13:Re(Ae);break;case 19:Re(Ae);break;case 10:Yo(r.type._context);break;case 22:case 23:Ia()}n=n.return}if(Ue=e,Oe=e=cn(e.current,null),$e=ut=t,De=0,Wr=null,La=Gl=En=0,nt=Hr=null,kn!==null){for(t=0;t<kn.length;t++)if(n=kn[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,o=n.pending;if(o!==null){var s=o.next;o.next=l,r.next=s}n.pending=r}kn=null}return e}function wu(e,t){do{var n=Oe;try{if(Qo(),_l.current=Ol,Ml){for(var r=Pe.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}Ml=!1}if(jn=0,Be=ze=Pe=null,Fr=!1,Or=0,ba.current=null,n===null||n.return===null){De=1,Wr=t,Oe=null;break}e:{var o=e,s=n.return,p=n,g=t;if(t=$e,p.flags|=32768,g!==null&&typeof g=="object"&&typeof g.then=="function"){var C=g,z=p,D=z.tag;if((z.mode&1)===0&&(D===0||D===11||D===15)){var F=z.alternate;F?(z.updateQueue=F.updateQueue,z.memoizedState=F.memoizedState,z.lanes=F.lanes):(z.updateQueue=null,z.memoizedState=null)}var q=$i(s);if(q!==null){q.flags&=-257,Vi(q,s,p,o,t),q.mode&1&&Gi(o,C,t),t=q,g=C;var Q=t.updateQueue;if(Q===null){var Y=new Set;Y.add(g),t.updateQueue=Y}else Q.add(g);break e}else{if((t&1)===0){Gi(o,C,t),Fa();break e}g=Error(u(426))}}else if(Te&&p.mode&1){var Fe=$i(s);if(Fe!==null){(Fe.flags&65536)===0&&(Fe.flags|=256),Vi(Fe,s,p,o,t),qo(Jn(g,p));break e}}o=g=Jn(g,p),De!==4&&(De=2),Hr===null?Hr=[o]:Hr.push(o),o=s;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var w=Wi(o,g,t);mi(o,w);break e;case 1:p=g;var y=o.type,k=o.stateNode;if((o.flags&128)===0&&(typeof y.getDerivedStateFromError=="function"||k!==null&&typeof k.componentDidCatch=="function"&&(on===null||!on.has(k)))){o.flags|=65536,t&=-t,o.lanes|=t;var U=Hi(o,p,t);mi(o,U);break e}}o=o.return}while(o!==null)}ju(n)}catch(X){t=X,Oe===n&&n!==null&&(Oe=n=n.return);continue}break}while(!0)}function ku(){var e=Hl.current;return Hl.current=Ol,e===null?Ol:e}function Fa(){(De===0||De===3||De===2)&&(De=4),Ue===null||(En&268435455)===0&&(Gl&268435455)===0||un(Ue,$e)}function Yl(e,t){var n=Se;Se|=2;var r=ku();(Ue!==e||$e!==t)&&(Ht=null,Nn(e,t));do try{Yd();break}catch(l){wu(e,l)}while(!0);if(Qo(),Se=n,Hl.current=r,Oe!==null)throw Error(u(261));return Ue=null,$e=0,De}function Yd(){for(;Oe!==null;)Su(Oe)}function Xd(){for(;Oe!==null&&!Sc();)Su(Oe)}function Su(e){var t=Nu(e.alternate,e,ut);e.memoizedProps=e.pendingProps,t===null?ju(e):Oe=t,ba.current=null}function ju(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=Hd(n,t,ut),n!==null){Oe=n;return}}else{if(n=Gd(n,t),n!==null){n.flags&=32767,Oe=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{De=6,Oe=null;return}}if(t=t.sibling,t!==null){Oe=t;return}Oe=t=e}while(t!==null);De===0&&(De=5)}function bn(e,t,n){var r=Ee,l=gt.transition;try{gt.transition=null,Ee=1,Jd(e,t,n,r)}finally{gt.transition=l,Ee=r}return null}function Jd(e,t,n,r){do nr();while(an!==null);if((Se&6)!==0)throw Error(u(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(u(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(Pc(e,o),e===Ue&&(Oe=Ue=null,$e=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Vl||(Vl=!0,bu(el,function(){return nr(),null})),o=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||o){o=gt.transition,gt.transition=null;var s=Ee;Ee=1;var p=Se;Se|=4,ba.current=null,Vd(e,n),pu(n,e),yd(Fo),sl=!!Io,Fo=Io=null,e.current=n,qd(n),jc(),Se=p,Ee=s,gt.transition=o}else e.current=n;if(Vl&&(Vl=!1,an=e,ql=l),o=e.pendingLanes,o===0&&(on=null),Nc(n.stateNode),rt(e,Ie()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if($l)throw $l=!1,e=Ta,Ta=null,e;return(ql&1)!==0&&e.tag!==0&&nr(),o=e.pendingLanes,(o&1)!==0?e===Aa?Gr++:(Gr=0,Aa=e):Gr=0,tn(),null}function nr(){if(an!==null){var e=ds(ql),t=gt.transition,n=Ee;try{if(gt.transition=null,Ee=16>e?16:e,an===null)var r=!1;else{if(e=an,an=null,ql=0,(Se&6)!==0)throw Error(u(331));var l=Se;for(Se|=4,K=e.current;K!==null;){var o=K,s=o.child;if((K.flags&16)!==0){var p=o.deletions;if(p!==null){for(var g=0;g<p.length;g++){var C=p[g];for(K=C;K!==null;){var z=K;switch(z.tag){case 0:case 11:case 15:Ur(8,z,o)}var D=z.child;if(D!==null)D.return=z,K=D;else for(;K!==null;){z=K;var F=z.sibling,q=z.return;if(iu(z),z===C){K=null;break}if(F!==null){F.return=q,K=F;break}K=q}}}var Q=o.alternate;if(Q!==null){var Y=Q.child;if(Y!==null){Q.child=null;do{var Fe=Y.sibling;Y.sibling=null,Y=Fe}while(Y!==null)}}K=o}}if((o.subtreeFlags&2064)!==0&&s!==null)s.return=o,K=s;else e:for(;K!==null;){if(o=K,(o.flags&2048)!==0)switch(o.tag){case 0:case 11:case 15:Ur(9,o,o.return)}var w=o.sibling;if(w!==null){w.return=o.return,K=w;break e}K=o.return}}var y=e.current;for(K=y;K!==null;){s=K;var k=s.child;if((s.subtreeFlags&2064)!==0&&k!==null)k.return=s,K=k;else e:for(s=y;K!==null;){if(p=K,(p.flags&2048)!==0)try{switch(p.tag){case 0:case 11:case 15:Wl(9,p)}}catch(X){_e(p,p.return,X)}if(p===s){K=null;break e}var U=p.sibling;if(U!==null){U.return=p.return,K=U;break e}K=p.return}}if(Se=l,tn(),bt&&typeof bt.onPostCommitFiberRoot=="function")try{bt.onPostCommitFiberRoot(tl,e)}catch{}r=!0}return r}finally{Ee=n,gt.transition=t}}return!1}function Eu(e,t,n){t=Jn(n,t),t=Wi(e,t,1),e=rn(e,t,1),t=Je(),e!==null&&(hr(e,1,t),rt(e,t))}function _e(e,t,n){if(e.tag===3)Eu(e,e,n);else for(;t!==null;){if(t.tag===3){Eu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(on===null||!on.has(r))){e=Jn(n,e),e=Hi(t,e,1),t=rn(t,e,1),e=Je(),t!==null&&(hr(t,1,e),rt(t,e));break}}t=t.return}}function Zd(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Je(),e.pingedLanes|=e.suspendedLanes&n,Ue===e&&($e&n)===n&&(De===4||De===3&&($e&130023424)===$e&&500>Ie()-Ra?Nn(e,0):La|=n),rt(e,t)}function Cu(e,t){t===0&&((e.mode&1)===0?t=1:(t=rl,rl<<=1,(rl&130023424)===0&&(rl=4194304)));var n=Je();e=Bt(e,t),e!==null&&(hr(e,t,n),rt(e,n))}function ef(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Cu(e,n)}function tf(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(u(314))}r!==null&&r.delete(t),Cu(e,n)}var Nu;Nu=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ze.current)tt=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return tt=!1,Wd(e,t,n);tt=(e.flags&131072)!==0}else tt=!1,Te&&(t.flags&1048576)!==0&&oi(t,Cl,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Bl(e,t),e=t.pendingProps;var l=Gn(t,qe.current);Yn(t,n),l=aa(null,t,r,e,l,n);var o=sa();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,et(r)?(o=!0,Sl(t)):o=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,Zo(t),l.updater=zl,t.stateNode=l,l._reactInternals=t,pa(t,r,e,n),t=va(null,t,r,!0,o,n)):(t.tag=0,Te&&o&&Ho(t),Xe(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Bl(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=rf(r),e=St(r,e),l){case 0:t=ga(null,t,r,e,n);break e;case 1:t=Ji(null,t,r,e,n);break e;case 11:t=qi(null,t,r,e,n);break e;case 14:t=Ki(null,t,r,St(r.type,e),n);break e}throw Error(u(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:St(r,l),ga(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:St(r,l),Ji(e,t,r,l,n);case 3:e:{if(Zi(t),e===null)throw Error(u(387));r=t.pendingProps,o=t.memoizedState,l=o.element,hi(e,t),Al(t,r,null,n);var s=t.memoizedState;if(r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){l=Jn(Error(u(423)),t),t=eu(e,t,r,n,l);break e}else if(r!==l){l=Jn(Error(u(424)),t),t=eu(e,t,r,n,l);break e}else for(it=Jt(t.stateNode.containerInfo.firstChild),st=t,Te=!0,kt=null,n=fi(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(qn(),r===l){t=Wt(e,t,n);break e}Xe(e,t,r,n)}t=t.child}return t;case 5:return vi(t),e===null&&Vo(t),r=t.type,l=t.pendingProps,o=e!==null?e.memoizedProps:null,s=l.children,Oo(r,l)?s=null:o!==null&&Oo(r,o)&&(t.flags|=32),Xi(e,t),Xe(e,t,s,n),t.child;case 6:return e===null&&Vo(t),null;case 13:return tu(e,t,n);case 4:return ea(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Kn(t,null,r,n):Xe(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:St(r,l),qi(e,t,r,l,n);case 7:return Xe(e,t,t.pendingProps,n),t.child;case 8:return Xe(e,t,t.pendingProps.children,n),t.child;case 12:return Xe(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,o=t.memoizedProps,s=l.value,be(Ll,r._currentValue),r._currentValue=s,o!==null)if(wt(o.value,s)){if(o.children===l.children&&!Ze.current){t=Wt(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var p=o.dependencies;if(p!==null){s=o.child;for(var g=p.firstContext;g!==null;){if(g.context===r){if(o.tag===1){g=Ut(-1,n&-n),g.tag=2;var C=o.updateQueue;if(C!==null){C=C.shared;var z=C.pending;z===null?g.next=g:(g.next=z.next,z.next=g),C.pending=g}}o.lanes|=n,g=o.alternate,g!==null&&(g.lanes|=n),Xo(o.return,n,t),p.lanes|=n;break}g=g.next}}else if(o.tag===10)s=o.type===t.type?null:o.child;else if(o.tag===18){if(s=o.return,s===null)throw Error(u(341));s.lanes|=n,p=s.alternate,p!==null&&(p.lanes|=n),Xo(s,n,t),s=o.sibling}else s=o.child;if(s!==null)s.return=o;else for(s=o;s!==null;){if(s===t){s=null;break}if(o=s.sibling,o!==null){o.return=s.return,s=o;break}s=s.return}o=s}Xe(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,Yn(t,n),l=ht(l),r=r(l),t.flags|=1,Xe(e,t,r,n),t.child;case 14:return r=t.type,l=St(r,t.pendingProps),l=St(r.type,l),Ki(e,t,r,l,n);case 15:return Qi(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:St(r,l),Bl(e,t),t.tag=1,et(r)?(e=!0,Sl(t)):e=!1,Yn(t,n),Bi(t,r,l),pa(t,r,l,n),va(null,t,r,!0,e,n);case 19:return ru(e,t,n);case 22:return Yi(e,t,n)}throw Error(u(156,t.tag))};function bu(e,t){return as(e,t)}function nf(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function vt(e,t,n,r){return new nf(e,t,n,r)}function Oa(e){return e=e.prototype,!(!e||!e.isReactComponent)}function rf(e){if(typeof e=="function")return Oa(e)?1:0;if(e!=null){if(e=e.$$typeof,e===fe)return 11;if(e===ge)return 14}return 2}function cn(e,t){var n=e.alternate;return n===null?(n=vt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Xl(e,t,n,r,l,o){var s=2;if(r=e,typeof e=="function")Oa(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case ue:return Ln(n.children,l,o,t);case Z:s=8,l|=8;break;case he:return e=vt(12,n,t,l|2),e.elementType=he,e.lanes=o,e;case ne:return e=vt(13,n,t,l),e.elementType=ne,e.lanes=o,e;case me:return e=vt(19,n,t,l),e.elementType=me,e.lanes=o,e;case se:return Jl(n,l,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ye:s=10;break e;case J:s=9;break e;case fe:s=11;break e;case ge:s=14;break e;case xe:s=16,r=null;break e}throw Error(u(130,e==null?e:typeof e,""))}return t=vt(s,n,t,l),t.elementType=e,t.type=r,t.lanes=o,t}function Ln(e,t,n,r){return e=vt(7,e,r,t),e.lanes=n,e}function Jl(e,t,n,r){return e=vt(22,e,r,t),e.elementType=se,e.lanes=n,e.stateNode={isHidden:!1},e}function za(e,t,n){return e=vt(6,e,null,t),e.lanes=n,e}function Da(e,t,n){return t=vt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function lf(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=fo(0),this.expirationTimes=fo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fo(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Ba(e,t,n,r,l,o,s,p,g){return e=new lf(e,t,n,p,g),t===1?(t=1,o===!0&&(t|=8)):t=0,o=vt(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Zo(o),e}function of(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:oe,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Lu(e){if(!e)return en;e=e._reactInternals;e:{if(gn(e)!==e||e.tag!==1)throw Error(u(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(et(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(u(171))}if(e.tag===1){var n=e.type;if(et(n))return ni(e,n,t)}return t}function Ru(e,t,n,r,l,o,s,p,g){return e=Ba(n,r,!0,e,l,o,s,p,g),e.context=Lu(null),n=e.current,r=Je(),l=sn(n),o=Ut(r,l),o.callback=t??null,rn(n,o,l),e.current.lanes=l,hr(e,l,r),rt(e,r),e}function Zl(e,t,n,r){var l=t.current,o=Je(),s=sn(l);return n=Lu(n),t.context===null?t.context=n:t.pendingContext=n,t=Ut(o,s),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=rn(l,t,s),e!==null&&(Ct(e,l,s,o),Tl(e,l,s)),s}function eo(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Tu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ua(e,t){Tu(e,t),(e=e.alternate)&&Tu(e,t)}function af(){return null}var Au=typeof reportError=="function"?reportError:function(e){console.error(e)};function Wa(e){this._internalRoot=e}to.prototype.render=Wa.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));Zl(e,t,null,null)},to.prototype.unmount=Wa.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Cn(function(){Zl(null,e,null,null)}),t[Ft]=null}};function to(e){this._internalRoot=e}to.prototype.unstable_scheduleHydration=function(e){if(e){var t=hs();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Qt.length&&t!==0&&t<Qt[n].priority;n++);Qt.splice(n,0,e),n===0&&vs(e)}};function Ha(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function no(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Pu(){}function sf(e,t,n,r,l){if(l){if(typeof r=="function"){var o=r;r=function(){var C=eo(s);o.call(C)}}var s=Ru(t,r,e,0,null,!1,!1,"",Pu);return e._reactRootContainer=s,e[Ft]=s.current,Lr(e.nodeType===8?e.parentNode:e),Cn(),s}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var p=r;r=function(){var C=eo(g);p.call(C)}}var g=Ba(e,0,!1,null,null,!1,!1,"",Pu);return e._reactRootContainer=g,e[Ft]=g.current,Lr(e.nodeType===8?e.parentNode:e),Cn(function(){Zl(t,g,n,r)}),g}function ro(e,t,n,r,l){var o=n._reactRootContainer;if(o){var s=o;if(typeof l=="function"){var p=l;l=function(){var g=eo(s);p.call(g)}}Zl(t,s,e,l)}else s=sf(n,t,e,l,r);return eo(s)}fs=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=pr(t.pendingLanes);n!==0&&(po(t,n|1),rt(t,Ie()),(Se&6)===0&&(tr=Ie()+500,tn()))}break;case 13:Cn(function(){var r=Bt(e,1);if(r!==null){var l=Je();Ct(r,e,1,l)}}),Ua(e,1)}},ho=function(e){if(e.tag===13){var t=Bt(e,134217728);if(t!==null){var n=Je();Ct(t,e,134217728,n)}Ua(e,134217728)}},ps=function(e){if(e.tag===13){var t=sn(e),n=Bt(e,t);if(n!==null){var r=Je();Ct(n,e,t,r)}Ua(e,t)}},hs=function(){return Ee},ms=function(e,t){var n=Ee;try{return Ee=e,t()}finally{Ee=n}},hn=function(e,t,n){switch(t){case"input":if(or(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=wl(r);if(!l)throw Error(u(90));Kr(r),or(r,l)}}}break;case"textarea":Pn(e,n);break;case"select":t=n.value,t!=null&&yt(e,!!n.multiple,t,!1)}},Za=Ma,es=Cn;var uf={usingClientEntryPoint:!1,Events:[Ar,Wn,wl,Mn,mn,Ma]},$r={findFiberByHostInstance:vn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},cf={bundleType:$r.bundleType,version:$r.version,rendererPackageName:$r.rendererPackageName,rendererConfig:$r.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:de.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=ls(e),e===null?null:e.stateNode},findFiberByHostInstance:$r.findFiberByHostInstance||af,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var lo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!lo.isDisabled&&lo.supportsFiber)try{tl=lo.inject(cf),bt=lo}catch{}}return lt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=uf,lt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ha(t))throw Error(u(200));return of(e,t,null,n)},lt.createRoot=function(e,t){if(!Ha(e))throw Error(u(299));var n=!1,r="",l=Au;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=Ba(e,1,!1,null,null,n,!1,r,l),e[Ft]=t.current,Lr(e.nodeType===8?e.parentNode:e),new Wa(t)},lt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=ls(t),e=e===null?null:e.stateNode,e},lt.flushSync=function(e){return Cn(e)},lt.hydrate=function(e,t,n){if(!no(t))throw Error(u(200));return ro(null,e,t,!0,n)},lt.hydrateRoot=function(e,t,n){if(!Ha(e))throw Error(u(405));var r=n!=null&&n.hydratedSources||null,l=!1,o="",s=Au;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=Ru(t,null,e,1,n??null,l,!1,o,s),e[Ft]=t.current,Lr(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new to(t)},lt.render=function(e,t,n){if(!no(t))throw Error(u(200));return ro(null,e,t,!1,n)},lt.unmountComponentAtNode=function(e){if(!no(e))throw Error(u(40));return e._reactRootContainer?(Cn(function(){ro(null,null,e,!1,function(){e._reactRootContainer=null,e[Ft]=null})}),!0):!1},lt.unstable_batchedUpdates=Ma,lt.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!no(n))throw Error(u(200));if(e==null||e._reactInternals===void 0)throw Error(u(38));return ro(e,t,n,!1,r)},lt.version="18.3.1-next-f1338f8080-20240426",lt}var Bu;function wf(){if(Bu)return Va.exports;Bu=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(m){console.error(m)}}return i(),Va.exports=xf(),Va.exports}var Uu;function kf(){if(Uu)return oo;Uu=1;var i=wf();return oo.createRoot=i.createRoot,oo.hydrateRoot=i.hydrateRoot,oo}var Sf=kf();async function hc(){const i=jf();if(i)try{return lr(i)}catch{}try{const m=await fetch("menu.json",{cache:"no-store"});if(!m.ok)throw new Error(`HTTP ${m.status}`);return lr(await m.json())}catch{}try{const m=await fetch("config.xml",{cache:"no-store"});if(!m.ok)throw new Error(`HTTP ${m.status}`);return lr(Nf(await m.text()))}catch{}try{return lr(JSON.parse(`{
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
      "liquidGlass": true,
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
      "liquidGlass": true,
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
      "liquidGlass": true,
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
      }
    }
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
  }
}
`))}catch(m){throw console.error("[config] geen configuratie beschikbaar",m),m}}const He=(i,m)=>{const u=parseFloat(i);return Number.isFinite(u)?u:m},Ja="hd.menu.local";function jf(){try{const i=localStorage.getItem(Ja);if(!i)return null;const m=JSON.parse(i);return m&&Array.isArray(m.cards)?m:null}catch{return null}}function Ef(i){try{return localStorage.setItem(Ja,JSON.stringify(i)),!0}catch{return!1}}function Cf(){try{localStorage.removeItem(Ja)}catch{}}function lr(i){const m=i&&typeof i=="object"?i:{},u={};m.__help&&(u.__help=String(m.__help)),u.profiles={};for(const[d,x]of Object.entries(m.profiles||{}))u.profiles[d]={id:d,layout:x.layout||"auto",textScale:He(x.textScale,1),fontFamily:String(x.fontFamily||"Poppins"),rotationSeconds:He(x.rotationSeconds??x.rotation,0),background:x.background||"smoke",bgSpeed:He(x.bgSpeed,1),bgGain:He(x.bgGain,1),showIllustration:x.showIllustration!==!1&&x.illustrations!=="no",showMenuButton:x.showMenuButton!==!1,menuButtonLabel:String(x.menuButtonLabel||""),menuButtonColor:String(x.menuButtonColor||"neon"),menuButtonSize:He(x.menuButtonSize,1.5),qrScale:He(x.qrScale,1),qrTitle:String(x.qrTitle||""),footerTextScale:He(x.footerTextScale,1),showProductInfo:x.showProductInfo!==!1,menuFx:x.menuFx!==!1,liquidGlass:x.liquidGlass!==!1,perfMode:["full","balanced","light"].includes(x.perfMode)?x.perfMode:"balanced",fxGlow:He(x.fxGlow,1),smokeIntensity:He(x.smokeIntensity,1),calm:!!x.calm,clouds:["off","band","full"].includes(x.clouds)?x.clouds:"off",cloudSpeed:He(x.cloudSpeed,1),cloudDensity:He(x.cloudDensity,1),cloudTint:String(x.cloudTint||"#8fe07a"),theme:x.theme==="kerst"?"kerst":"dark",xmasWeight:He(x.xmasWeight,1),hueShift:He(x.hueShift,0),saturation:He(x.saturation,1)};if(Object.keys(u.profiles).length||(u.profiles.ipad={id:"ipad",layout:"auto",textScale:1,rotationSeconds:20,background:"smoke",bgSpeed:1,bgGain:1,showIllustration:!0}),u.legend={strains:(m.legend&&m.legend.strains?m.legend.strains:[]).map(d=>({name:String(d.name||""),color:String(d.color||"grn"),text:String(d.text||"")})),note:String(m.legend&&m.legend.note||"")},u.illustrations={weed:String(m.illustrations&&m.illustrations.weed||""),drinks:String(m.illustrations&&m.illustrations.drinks||""),qr:String(m.illustrations&&m.illustrations.qr||""),qrText:String(m.illustrations&&m.illustrations.qrText||"")},u.cards=(Array.isArray(m.cards)?m.cards:[]).map((d,x)=>{const N={id:String(d.id||`kaart${x+1}`),label:String(d.label||"Kaart"),type:d.type==="drinks"?"drinks":"weed",legend:!!d.legend,headerLayout:d.headerLayout==="centered"?"centered":"default",colWidths:Array.isArray(d.colWidths)&&d.colWidths.length===3?d.colWidths.map(S=>Math.min(3,Math.max(.4,He(S,1)))):[1,1,1],sections:(Array.isArray(d.sections)?d.sections:[]).map(S=>({name:String(S.name||""),unit:String(S.unit||""),col:Math.min(3,Math.max(1,Math.round(He(S.col,1)))),fontSize:He(S.fontSize,1),weights:(Array.isArray(S.weights)?S.weights:[]).map(R=>He(R,0)).filter(R=>R>0).filter((R,b,L)=>L.indexOf(R)===b).sort((R,b)=>R-b),items:(Array.isArray(S.items)?S.items:[]).map(R=>({name:String(R.name||""),price:R.price!=null?String(R.price):"",dot:R.dot?String(R.dot):"",sub:R.sub?String(R.sub):"",trophy:!!R.trophy,flag:R.flag?String(R.flag):"",group:!!R.group}))}))};if(d&&typeof d=="object"&&"footer"in d){const S=d.footer&&typeof d.footer=="object"?d.footer.socials:null;N.footer={socials:(Array.isArray(S)?S:[]).map(R=>({icon:String(R.icon||"instagram"),l1:String(R.l1??R.line1??""),l2:String(R.l2??R.line2??"")}))}}return N}),!u.cards.length)throw new Error("geen kaarten gevonden in de configuratie");return u.footer={socials:(m.footer&&m.footer.socials?m.footer.socials:[]).map(d=>({icon:String(d.icon||"instagram"),l1:String(d.l1??d.line1??""),l2:String(d.l2??d.line2??"")}))},u}function Nf(i){const m=new DOMParser().parseFromString(i,"application/xml");if(m.querySelector("parsererror"))throw new Error("config.xml: parsefout");const u=(T,E=m)=>Array.from(E.querySelectorAll(T)),d=(T,E,_="")=>T.getAttribute(E)??_,x={};for(const T of u("profiles > profile"))x[d(T,"id")]={id:d(T,"id"),layout:d(T,"layout","auto"),textScale:parseFloat(d(T,"textScale","1"))||1,rotationSeconds:parseFloat(d(T,"rotation","0"))||0,background:d(T,"background","smoke"),bgSpeed:parseFloat(d(T,"bgSpeed","1"))||1,bgGain:parseFloat(d(T,"bgGain","1"))||1,showIllustration:d(T,"illustrations","yes")!=="no"};const N=m.querySelector("legend"),S={strains:N?u("strain",N).map(T=>({name:d(T,"name"),color:d(T,"color"),text:T.textContent.trim()})):[],note:N?.querySelector("note")?.textContent.trim()||""},R=m.querySelector("illustrations"),b={weed:R?.getAttribute("weed")||"",drinks:R?.getAttribute("drinks")||""},L=u("cards > card").map(T=>({id:d(T,"id","card"),label:d(T,"label","Kaart"),type:d(T,"type","weed"),legend:d(T,"legend")==="yes",sections:u("section",T).map(E=>({name:d(E,"name"),unit:d(E,"unit"),col:parseInt(d(E,"col","1"),10)||1,weights:(d(E,"weights")||"").split(/[, ]+/).map(_=>parseFloat(_)).filter(_=>Number.isFinite(_)&&_>0),items:u("item",E).map(_=>({name:d(_,"name"),price:d(_,"price"),dot:d(_,"dot"),sub:d(_,"sub"),trophy:_.hasAttribute("trophy"),flag:d(_,"flag"),group:_.hasAttribute("group")}))}))})),f={socials:u("footer > social").map(T=>({icon:d(T,"icon","instagram"),l1:d(T,"line1"),l2:d(T,"line2")}))};if(!L.length||!Object.keys(x).length)throw new Error("config.xml: leeg of ongeldig");return lr({profiles:x,legend:S,illustrations:b,cards:L,footer:f})}const Wu=["tv","ipad","mobiel"];function bf(){const i=window.innerWidth,m=window.innerHeight,u=i/Math.max(1,m),d=window.matchMedia("(pointer: coarse)").matches;return!Rf()&&u>1.35&&i>=Lf?"tv":d&&Math.min(i,m)<=560?"mobiel":"ipad"}const Lf=1500,Rf=()=>window.matchMedia("(pointer: fine)").matches||window.matchMedia("(hover: hover)").matches;function Tf(){try{const i=new URLSearchParams(window.location.search).get("device");if(i&&Wu.includes(i))return i;const m=localStorage.getItem("hd.device");if(m&&Wu.includes(m))return m}catch{}return bf()}function Af(i,m){return i!=="auto"?i:m>1.05?"poster":"portrait"}const mc="hd.overrides.v1";function Pf(){try{return JSON.parse(localStorage.getItem(mc)||"{}")||{}}catch{return{}}}function Hu(i){try{localStorage.setItem(mc,JSON.stringify(i))}catch{}}const Gu={full:{mode:"full",maxFps:0,bgDpr:1.5,bgMaxW:2200,smokeDpr:.85,glassResolution:1.6,glassEveryNth:1,heavyCss:!0},balanced:{mode:"balanced",maxFps:45,bgDpr:1.25,bgMaxW:1600,smokeDpr:.68,glassResolution:1.25,glassEveryNth:2,heavyCss:!0},light:{mode:"light",maxFps:28,bgDpr:1,bgMaxW:1280,smokeDpr:.5,glassResolution:1,glassEveryNth:3,heavyCss:!1}};function $u(i){return Gu[i]||Gu.balanced}function qr(i){if(!i||i<=0)return()=>!0;const m=1e3/i-1.5;let u=-1e9;return d=>d-u<m?!1:(u=d,!0)}const _f=`
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`,Mf=`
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
  for (int i = 0; i < 6; i++) {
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
`;function Vu(i,m,u){const d=i.createShader(m);return d?(i.shaderSource(d,u),i.compileShader(d),i.getShaderParameter(d,i.COMPILE_STATUS)?{sh:d,log:""}:{sh:null,log:i.getShaderInfoLog(d)||`glError ${i.getError()}`}):{sh:null,log:"createShader gaf null (context weg?)"}}function If(i){const m=[["webgl",{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}],["webgl",{}],["experimental-webgl",{}]];for(const[u,d]of m){let x=null;try{x=i.getContext(u,d)}catch{}if(x&&!x.isContextLost())return x}return null}function Ff({mode:i=0,speed:m=1,gain:u=1,perf:d}){const[x,N]=O.useState(0),S=O.useRef(null),R=O.useRef(0),b=O.useRef({mode:i,speed:m,gain:u,perf:d});return b.current={mode:i,speed:m,gain:u,perf:d},O.useEffect(()=>{const L=S.current;if(!L)return;const f=If(L);if(!f){R.current<4?(R.current+=1,console.warn(`[bg] WebGL-context onbruikbaar — retry ${R.current}/4`),N(P=>P+1)):console.warn("[bg] geen werkende WebGL — val terug op de stille CSS-achtergrond");return}R.current=0;const T=Vu(f,f.VERTEX_SHADER,_f),E=Vu(f,f.FRAGMENT_SHADER,Mf);if(!T.sh||!E.sh){console.error("[bg] shader-feil:",E.log||T.log),L.style.display="none";return}const _=f.createProgram();if(f.attachShader(_,T.sh),f.attachShader(_,E.sh),f.linkProgram(_),!f.getProgramParameter(_,f.LINK_STATUS)){console.error("[bg] link:",f.getProgramInfoLog(_)),L.style.display="none";return}f.useProgram(_);const le=f.createBuffer();f.bindBuffer(f.ARRAY_BUFFER,le),f.bufferData(f.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),f.STATIC_DRAW);const G=f.getAttribLocation(_,"a_pos");f.enableVertexAttribArray(G),f.vertexAttribPointer(G,2,f.FLOAT,!1,0,0);const V=f.getUniformLocation(_,"uRes"),ve=f.getUniformLocation(_,"uTime"),A=f.getUniformLocation(_,"uMode"),we=f.getUniformLocation(_,"uSpeed"),de=f.getUniformLocation(_,"uGain");function $(){const P=b.current.perf||{},M=Math.min(window.devicePixelRatio||1,P.bgDpr??1.25),h=P.bgMaxW??1600;let c=window.innerWidth*M,v=window.innerHeight*M;c>h&&(v*=h/c,c=h),L.width=Math.round(c),L.height=Math.round(v),f.viewport(0,0,L.width,L.height)}$();const oe=window.matchMedia("(prefers-reduced-motion: reduce)").matches,ue=performance.now();let Z=b.current.mode,he=b.current.speed,ye=b.current.gain,J=0;const fe=qr((b.current.perf||{}).maxFps??45);function ne(P){Z+=(b.current.mode-Z)*.05,he+=(b.current.speed-he)*.05,ye+=(b.current.gain-ye)*.05,f.uniform2f(V,L.width,L.height),f.uniform1f(ve,(P-ue)/1e3),f.uniform1f(A,Z),f.uniform1f(we,he),f.uniform1f(de,ye),f.drawArrays(f.TRIANGLES,0,3)}const me=P=>{fe(P)&&ne(P),J=requestAnimationFrame(me)};oe?ne(ue):J=requestAnimationFrame(me);const ge=P=>{P.preventDefault(),cancelAnimationFrame(J),J=0,console.warn("[bg] WebGL-context verbroken — wacht op herstel")},xe=()=>{console.info("[bg] WebGL-hersteld — verse canvas opbouwen"),N(P=>P+1)};L.addEventListener("webglcontextlost",ge),L.addEventListener("webglcontextrestored",xe);const se=()=>{$(),oe&&ne(performance.now())},B=()=>{document.hidden?(cancelAnimationFrame(J),J=0):!oe&&!J&&(J=requestAnimationFrame(me))};return window.addEventListener("resize",se),document.addEventListener("visibilitychange",B),()=>{cancelAnimationFrame(J),window.removeEventListener("resize",se),document.removeEventListener("visibilitychange",B),L.removeEventListener("webglcontextlost",ge),L.removeEventListener("webglcontextrestored",xe),f.isContextLost()||(f.deleteBuffer(le),f.deleteShader(T.sh),f.deleteShader(E.sh),f.deleteProgram(_),f.getExtension("WEBGL_lose_context")?.loseContext())}},[x]),a.jsx("canvas",{ref:S,className:"bg-canvas","aria-hidden":"true"},x)}const Of="attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }",zf=`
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
`;function qu(i,m,u){const d=i.createShader(m);return d?(i.shaderSource(d,u),i.compileShader(d),i.getShaderParameter(d,i.COMPILE_STATUS)?d:(console.warn("[clouds] shader:",i.getShaderInfoLog(d)),null)):null}function Df(i){const m=[["webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!1,depth:!1,stencil:!1}],["webgl",{alpha:!0}],["experimental-webgl",{alpha:!0}]];for(const[u,d]of m){let x=null;try{x=i.getContext(u,d)}catch{}if(x&&!x.isContextLost())return x}return null}const Bf=i=>{const m=String(i||"#8fe07a").replace("#",""),u=m.length===3?m.split("").map(x=>x+x).join(""):m,d=parseInt(u.slice(0,6)||"8fe07a",16);return[(d>>16&255)/255,(d>>8&255)/255,(d&255)/255]};function Uf({mode:i="band",speed:m=1,density:u=1,tint:d="#8fe07a",calm:x=!1,perf:N}){const S=O.useRef(null),[R,b]=O.useState(0),L=O.useRef(0),f=O.useRef({speed:m,density:u,tint:d,calm:x,mode:i,perf:N});return f.current={speed:m,density:u,tint:d,calm:x,mode:i,perf:N},O.useEffect(()=>{const T=S.current;if(!T)return;const E=Df(T);if(!E){L.current<3&&(L.current+=1,b(h=>h+1));return}L.current=0;const _=qu(E,E.VERTEX_SHADER,Of),le=qu(E,E.FRAGMENT_SHADER,zf);if(!_||!le)return;const G=E.createProgram();if(E.attachShader(G,_),E.attachShader(G,le),E.linkProgram(G),!E.getProgramParameter(G,E.LINK_STATUS)){console.warn("[clouds] link:",E.getProgramInfoLog(G));return}E.useProgram(G);const V=E.createBuffer();E.bindBuffer(E.ARRAY_BUFFER,V),E.bufferData(E.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),E.STATIC_DRAW);const ve=E.getAttribLocation(G,"a_pos");E.enableVertexAttribArray(ve),E.vertexAttribPointer(ve,2,E.FLOAT,!1,0,0);const A=E.getUniformLocation(G,"uRes"),we=E.getUniformLocation(G,"uTime"),de=E.getUniformLocation(G,"uSpeed"),$=E.getUniformLocation(G,"uDensity"),oe=E.getUniformLocation(G,"uBand"),ue=E.getUniformLocation(G,"uTint"),Z=()=>{const h=Math.min(window.devicePixelRatio||1,1.5),c=2e3;let v=window.innerWidth*h,j=window.innerHeight*h;v>c&&(j*=c/v,v=c),T.width=Math.max(2,Math.round(v)),T.height=Math.max(2,Math.round(j)),E.viewport(0,0,T.width,T.height)};Z();const he=window.matchMedia("(prefers-reduced-motion: reduce)").matches||x,ye=performance.now();let J=f.current.speed,fe=f.current.density,ne=0;const me=qr((f.current.perf||{}).maxFps??45),ge=h=>{J+=(f.current.speed-J)*.05,fe+=(f.current.density-fe)*.05;const[c,v,j]=Bf(f.current.tint);E.uniform2f(A,T.width,T.height),E.uniform1f(we,he?30:(h-ye)/1e3),E.uniform1f(de,Math.max(0,J)),E.uniform1f($,Math.max(0,fe)),E.uniform1f(oe,f.current.mode==="band"?1:0),E.uniform3f(ue,c,v,j),E.drawArrays(E.TRIANGLES,0,3)},xe=h=>{me(h)&&ge(h),ne=requestAnimationFrame(xe)};he?ge(ye):ne=requestAnimationFrame(xe);const se=h=>{h.preventDefault(),cancelAnimationFrame(ne),ne=0},B=()=>b(h=>h+1);T.addEventListener("webglcontextlost",se),T.addEventListener("webglcontextrestored",B);const P=()=>{Z(),he&&ge(performance.now())},M=()=>{document.hidden?(cancelAnimationFrame(ne),ne=0):!he&&!ne&&(ne=requestAnimationFrame(xe))};return window.addEventListener("resize",P),document.addEventListener("visibilitychange",M),()=>{cancelAnimationFrame(ne),window.removeEventListener("resize",P),document.removeEventListener("visibilitychange",M),T.removeEventListener("webglcontextlost",se),T.removeEventListener("webglcontextrestored",B),E.isContextLost()||(E.deleteBuffer(V),E.deleteShader(_),E.deleteShader(le),E.deleteProgram(G))}},[R]),a.jsx("canvas",{ref:S,className:`clouds-canvas ${i==="band"?"band":"full"}`,"aria-hidden":"true"},R)}const Wf="attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }",Hf=`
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
  float halo = smoothstep(r * 2.6, r * 0.6, d);
  float tw = 0.70 + 0.30 * sin(uTime * 1.7 + phase);
  if (uCalm > 0.5) tw = 1.0;
  return col * (core * 1.0 + halo * 0.20) * tw;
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

    // sneeuw op de bovenrand van de kaart (buiten de inhoud, dus de tekst
    // blijft scherp en leesbaar)
    float capX = smoothstep(lo.x, lo.x + 6.0, frag.x) *
                 smoothstep(hi.x, hi.x - 6.0, frag.x);
    float cap = smoothstep(3.0, 0.0, abs(frag.y - hi.y - 1.0)) * capX;
    acc += vec3(0.90, 0.97, 1.0) * cap * 0.30;

    // lampgrootte schaalt met de KORTE zijde, zodat een lage sectie
    // (EDIBLES) niet met reuzenlampen komt te zitten
    float R = clamp(min(r.z, r.w) * 0.016, 1.9, 5.5) * (0.8 + 0.3 * W);

    // ---- slinger bóven de sectiekop ----
    // niet hoger dan 12% van de kaarthoogte, anders raakt hij de sectie
    // erboven (dat ging mis bij EDIBLES onder HASH)
    float arcH = min(R * 5.2, r.w * 0.10) ;
    float gx = frag.x - lo.x;
    if (gx > -R && gx < r.z + R && frag.y > hi.y - 1.0 && frag.y < hi.y + arcH * 2.0) {
      float count = max(2.0, floor(r.z / (R * 9.0)));
      float seg = r.z / count;
      float u = fract(gx / seg);
      float arc = hi.y + R * 0.65 + arcH * sin(u * 3.14159);

      float thick = R * (0.26 + 0.18 * W);
      float strand = smoothstep(thick, 0.0, abs(frag.y - arc));
      vec3 gCol = mix(vec3(0.06, 0.34, 0.10), vec3(0.24, 0.78, 0.22),
                      sin(u * 16.0 + uTime * 0.35) * 0.5 + 0.5);
      acc += gCol * strand * 0.72;

      // kerstbal in het midden van elk boogje
      float cell = floor(gx / seg);
      vec2 orb = vec2(lo.x + (cell + 0.5) * seg, hi.y + R * 0.65 + arcH);
      float pick = fract(seed + cell * 0.61 + 0.2);
      vec3 oc = pick < 0.45 ? cRed : pick < 0.75 ? cGold : cWhite;
      acc += bulb(frag, orb, R * 0.95, oc, cell * 2.3);
    }

    // ---- lampjes langs de buitenrand ----
    float off = R * 1.5;
    float perim = 2.0 * r.z + 2.0 * r.w;
    float sp = R * (5.0 + 1.4 * W);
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
  float s1 = snowLayer(uv, aspect, 11.0, 0.055, 3.7, 0.085);
  float s2 = snowLayer(uv, aspect, 19.0, 0.095, 11.2, 0.060);
  float s3 = snowLayer(uv, aspect, 31.0, 0.150, 27.9, 0.042);
  acc += vec3(0.90, 0.97, 1.0) * (s1 * 0.42 + s2 * 0.62 + s3 * 0.82) * 0.55;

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
`;function Ku(i,m,u){const d=i.createShader(m);return d?(i.shaderSource(d,u),i.compileShader(d),i.getShaderParameter(d,i.COMPILE_STATUS)?d:(console.warn("[kerst] shader:",i.getShaderInfoLog(d)),null)):null}function Gf(i){const m=[["webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!1,depth:!1,stencil:!1}],["webgl",{alpha:!0}],["experimental-webgl",{alpha:!0}]];for(const[u,d]of m){let x=null;try{x=i.getContext(u,d)}catch{}if(x&&!x.isContextLost())return x}return null}const Qu=12;function $f({active:i=!1,calm:m=!1,weight:u=1,perf:d}){const x=O.useRef(null),[N,S]=O.useState(0),R=O.useRef(0),b=O.useRef({calm:m,weight:u,perf:d});return b.current={calm:m,weight:u,perf:d},O.useEffect(()=>{if(!i)return;const L=x.current;if(!L)return;const f=Gf(L);if(!f){R.current<3&&(R.current+=1,S(M=>M+1));return}R.current=0;const T=Ku(f,f.VERTEX_SHADER,Wf),E=Ku(f,f.FRAGMENT_SHADER,Hf);if(!T||!E)return;const _=f.createProgram();if(f.attachShader(_,T),f.attachShader(_,E),f.linkProgram(_),!f.getProgramParameter(_,f.LINK_STATUS)){console.warn("[kerst] link:",f.getProgramInfoLog(_));return}f.useProgram(_);const le=f.createBuffer();f.bindBuffer(f.ARRAY_BUFFER,le),f.bufferData(f.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),f.STATIC_DRAW);const G=f.getAttribLocation(_,"a_pos");f.enableVertexAttribArray(G),f.vertexAttribPointer(G,2,f.FLOAT,!1,0,0);const V=f.getUniformLocation(_,"uRes"),ve=f.getUniformLocation(_,"uTime"),A=f.getUniformLocation(_,"uCount"),we=f.getUniformLocation(_,"uRects[0]"),de=f.getUniformLocation(_,"uCalm"),$=f.getUniformLocation(_,"uWeight"),oe=new Float32Array(Qu*4);let ue=0,Z=1;const he=()=>{const M=document.querySelectorAll(".board .sec");ue=Math.min(M.length,Qu);const h=window.innerHeight;for(let c=0;c<ue;c++){const v=M[c].getBoundingClientRect();oe[c*4+0]=v.left*Z,oe[c*4+1]=(h-v.bottom)*Z,oe[c*4+2]=Math.max(0,v.width*Z),oe[c*4+3]=Math.max(0,v.height*Z)}},ye=()=>{Z=Math.min(window.devicePixelRatio||1,1.5),L.width=Math.max(1,Math.round(window.innerWidth*Z)),L.height=Math.max(1,Math.round(window.innerHeight*Z)),f.viewport(0,0,L.width,L.height),he()};ye();const J=performance.now();let fe=0;const ne=qr((b.current.perf||{}).maxFps??45),me=M=>{f.uniform2f(V,L.width,L.height),f.uniform1f(ve,(M-J)/1e3),f.uniform1f(A,ue),f.uniform4fv(we,oe),f.uniform1f(de,b.current.calm?1:0),f.uniform1f($,b.current.weight??1),f.drawArrays(f.TRIANGLES,0,3)},ge=M=>{ne(M)&&me(M),fe=requestAnimationFrame(ge)};fe=requestAnimationFrame(ge);const xe=setInterval(he,350),se=M=>{M.preventDefault(),cancelAnimationFrame(fe),fe=0},B=()=>S(M=>M+1),P=()=>{document.hidden?(cancelAnimationFrame(fe),fe=0):fe||(fe=requestAnimationFrame(ge))};return L.addEventListener("webglcontextlost",se),L.addEventListener("webglcontextrestored",B),window.addEventListener("resize",ye),document.addEventListener("scroll",he,!0),document.addEventListener("visibilitychange",P),()=>{cancelAnimationFrame(fe),clearInterval(xe),window.removeEventListener("resize",ye),document.removeEventListener("scroll",he,!0),document.removeEventListener("visibilitychange",P),L.removeEventListener("webglcontextlost",se),L.removeEventListener("webglcontextrestored",B),f.isContextLost()||(f.deleteBuffer(le),f.deleteShader(T),f.deleteShader(E),f.deleteProgram(_))}},[N,i]),i?a.jsx("canvas",{ref:x,className:"xmas-canvas","aria-hidden":"true"},N):null}const Vf=`
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`,qf=`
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
    float line = smoothstep(2.8, 0.0, abs(d + 1.2));
    float halo = smoothstep(38.0, 0.0, max(d, 0.0));
    float glow = (line * 0.60 + halo * halo * 0.26) * shimmer * breathe * uGlow;
    vec3 neon = vec3(0.50, 1.0, 0.30);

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
`;function Yu(i,m,u){const d=i.createShader(m);return d?(i.shaderSource(d,u),i.compileShader(d),i.getShaderParameter(d,i.COMPILE_STATUS)?{sh:d,log:""}:{sh:null,log:i.getShaderInfoLog(d)||`glError ${i.getError()}`}):{sh:null,log:"createShader gaf null"}}function Kf(i){const m=[["webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}],["webgl",{alpha:!0}],["experimental-webgl",{alpha:!0}]];for(const[u,d]of m){let x=null;try{x=i.getContext(u,d)}catch{}if(x&&!x.isContextLost())return x}return null}function Qf({glow:i=1,calm:m=!1,perf:u}){const[d,x]=O.useState(0),N=O.useRef(null),S=O.useRef(0),R=O.useRef({glow:i,calm:m,perf:u});R.current={glow:i,calm:m,perf:u},O.useEffect(()=>{const L=N.current;if(!L)return;const f=Kf(L);if(!f){S.current<4?(S.current+=1,x(c=>c+1)):console.warn("[fx] geen WebGL — kaartlaag overgeslagen");return}S.current=0;const T=Yu(f,f.VERTEX_SHADER,Vf),E=Yu(f,f.FRAGMENT_SHADER,qf);if(!T.sh||!E.sh){console.error("[fx] shader-feil:",E.log||T.log),L.style.display="none";return}const _=f.createProgram();if(f.attachShader(_,T.sh),f.attachShader(_,E.sh),f.linkProgram(_),!f.getProgramParameter(_,f.LINK_STATUS)){console.error("[fx] link:",f.getProgramInfoLog(_)),L.style.display="none";return}f.useProgram(_);const le=f.createBuffer();f.bindBuffer(f.ARRAY_BUFFER,le),f.bufferData(f.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),f.STATIC_DRAW);const G=f.getAttribLocation(_,"a_pos");f.enableVertexAttribArray(G),f.vertexAttribPointer(G,2,f.FLOAT,!1,0,0);const V=f.getUniformLocation(_,"uRes"),ve=f.getUniformLocation(_,"uTime"),A=f.getUniformLocation(_,"uGlow"),we=f.getUniformLocation(_,"uCount"),de=f.getUniformLocation(_,"uRects[0]"),$=8,oe=new Float32Array($*4);let ue=0,Z=1;const he=()=>{const c=R.current.perf||{};Z=Math.min(window.devicePixelRatio||1,1.5)*(c.smokeDpr??.68),L.width=Math.max(1,Math.round(window.innerWidth*Z)),L.height=Math.max(1,Math.round(window.innerHeight*Z)),f.viewport(0,0,L.width,L.height),ye()};function ye(){const c=document.querySelectorAll(".board .sec");ue=Math.min(c.length,$);const v=window.innerHeight;for(let j=0;j<ue;j++){const I=c[j].getBoundingClientRect();oe[j*4+0]=I.left*Z,oe[j*4+1]=(v-I.bottom)*Z,oe[j*4+2]=Math.max(0,I.width*Z),oe[j*4+3]=Math.max(0,I.height*Z)}}const J=window.matchMedia("(prefers-reduced-motion: reduce)").matches||R.current.calm,fe=performance.now(),ne=qr((R.current.perf||{}).maxFps??45);let me=R.current.glow,ge=0;const xe=c=>{me+=(R.current.glow-me)*.08,f.uniform2f(V,L.width,L.height),f.uniform1f(ve,J?4:(c-fe)/1e3),f.uniform1f(A,me),f.uniform1f(we,ue),f.uniform4fv(de,oe),f.drawArrays(f.TRIANGLES,0,3)},se=c=>{ne(c)&&xe(c),ge=requestAnimationFrame(se)};he();const B=setInterval(ye,300);window.matchMedia("(prefers-reduced-motion: reduce)").matches||R.current.calm?xe(fe):ge=requestAnimationFrame(se);const M=c=>{c.preventDefault(),cancelAnimationFrame(ge),ge=0},h=()=>x(c=>c+1);return L.addEventListener("webglcontextlost",M),L.addEventListener("webglcontextrestored",h),window.addEventListener("resize",he),document.addEventListener("scroll",ye,!0),()=>{cancelAnimationFrame(ge),clearInterval(B),window.removeEventListener("resize",he),document.removeEventListener("scroll",ye,!0),L.removeEventListener("webglcontextlost",M),L.removeEventListener("webglcontextrestored",h),f.isContextLost()||(f.deleteBuffer(le),f.deleteShader(T.sh),f.deleteShader(E.sh),f.deleteProgram(_))}},[d]);const b=O.useRef(!0);return O.useEffect(()=>{if(b.current){b.current=!1;return}x(L=>L+1)},[m]),a.jsx("canvas",{ref:N,className:"fx-canvas","aria-hidden":"true"},d)}const Yf="modulepreload",Xf=function(i,m){return new URL(i,m).href},Xu={},Jf=function(m,u,d){let x=Promise.resolve();if(u&&u.length>0){let S=function(f){return Promise.all(f.map(T=>Promise.resolve(T).then(E=>({status:"fulfilled",value:E}),E=>({status:"rejected",reason:E}))))};const R=document.getElementsByTagName("link"),b=document.querySelector("meta[property=csp-nonce]"),L=b?.nonce||b?.getAttribute("nonce");x=S(u.map(f=>{if(f=Xf(f,d),f in Xu)return;Xu[f]=!0;const T=f.endsWith(".css"),E=T?'[rel="stylesheet"]':"";if(!!d)for(let G=R.length-1;G>=0;G--){const V=R[G];if(V.href===f&&(!T||V.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${E}`))return;const le=document.createElement("link");if(le.rel=T?"stylesheet":Yf,T||(le.as="script"),le.crossOrigin="",le.href=f,L&&le.setAttribute("nonce",L),document.head.appendChild(le),T)return new Promise((G,V)=>{le.addEventListener("load",G),le.addEventListener("error",()=>V(new Error(`Unable to preload CSS for ${f}`)))})}))}function N(S){const R=new Event("vite:preloadError",{cancelable:!0});if(R.payload=S,window.dispatchEvent(R),!R.defaultPrevented)throw S}return x.then(S=>{for(const R of S||[])R.status==="rejected"&&N(R.reason);return m().catch(N)})};function Zf({boardKey:i,perf:m}){const u=O.useRef(null),d=O.useRef(m);return d.current=m,O.useEffect(()=>{let x=!1;const N=d.current||{};return(async()=>{for(let R=0;R<50&&!document.querySelector(".board .sec");R++)await new Promise(b=>setTimeout(b,80));if(!(x||!document.querySelector(".board .sec")))try{const{default:R}=await Jf(async()=>{const{default:T}=await import("./liquidGL-41YbhMic.js");return{default:T}},[],import.meta.url);if(x)return;const b=R({target:".board .sec",content:!1,snapshot:"body",resolution:N.glassResolution??1.25,engine:"auto",zIndex:2,refraction:.02,aberration:.12,bevelDepth:.1,bevelWidth:.14,frost:1.2,shadow:!1,specular:!0,reveal:"fade",tilt:!1,interaction:"none",magnify:1,tint:"rgba(5, 20, 11, 0.42)"});if(x){(Array.isArray(b)?b:[b]).forEach(T=>T?.destroy?.());return}u.current=Array.isArray(b)?b:[b];const L=Math.max(1,Math.round(N.glassEveryNth??2)),f=window.__liquidGLRenderer__;if(L>1&&f&&!f.__throttled){const T=f.render.bind(f);let E=0;f.render=function(...le){if(E=(E+1)%L,E===0)return T(...le)},f.__throttled=!0,f.__restoreRender=()=>{f.render=T,f.__throttled=!1}}}catch(R){console.warn("[liquidGL] init:",R)}})(),()=>{x=!0;for(const b of u.current||[])try{b?.destroy?.()}catch{}u.current=null;const R=window.__liquidGLRenderer__;R&&R.__restoreRender&&(R.__restoreRender(),R.__restoreRender=null)}},[i]),null}const ep=""+new URL("logo-Bv06IMF9.webp",import.meta.url).href;function Ju({src:i=ep,onLongPress:m,title:u,xmas:d=!1}){const x=O.useRef(null),N=O.useRef(null);O.useEffect(()=>{let b=!1;const L=new Image;return L.src=i,L.onload=()=>{if(b)return;const f=x.current;if(!f)return;f.width=L.naturalWidth,f.height=L.naturalHeight;const T=f.getContext("2d");T.clearRect(0,0,f.width,f.height),T.drawImage(L,0,0),T.globalCompositeOperation="source-in";const E=T.createLinearGradient(0,0,0,f.height);E.addColorStop(0,"#daffa2"),E.addColorStop(.55,"#c3ff55"),E.addColorStop(1,"#9df02e"),T.fillStyle=E,T.fillRect(0,0,f.width,f.height)},L.onerror=()=>{console.warn("[logo] kon",L.src,"niet laden")},()=>{b=!0}},[i]);const S=()=>{m&&(clearTimeout(N.current),N.current=setTimeout(m,650))},R=()=>clearTimeout(N.current);return a.jsxs("div",{className:`logo ${d?"logo-xmas":""}`,title:u||"Happy Days — hou ingedrukt voor instellingen",onPointerDown:S,onPointerUp:R,onPointerLeave:R,onPointerCancel:R,children:[a.jsx("canvas",{ref:x}),d&&a.jsxs(a.Fragment,{children:[a.jsxs("span",{className:"xmas-hat","aria-hidden":"true",children:[a.jsx("span",{className:"xmas-hat-cone"}),a.jsx("span",{className:"xmas-hat-brim"}),a.jsx("span",{className:"xmas-hat-pom"})]}),a.jsx("span",{className:"xmas-star s1","aria-hidden":"true",children:"✦"}),a.jsx("span",{className:"xmas-star s2","aria-hidden":"true",children:"✧"}),a.jsx("span",{className:"xmas-star s3","aria-hidden":"true",children:"✦"})]})]})}function gc(i,m){const u=parseFloat(String(i||"").replace(",","."));return!Number.isFinite(u)||!(m>0)?"":(u*m).toFixed(2)}const Zu={g:"var(--grn)",o:"var(--org)",r:"var(--red)"},tp=i=>/^new!?$/i.test(String(i||"").trim());function np(){return a.jsxs("svg",{className:"flag",viewBox:"0 0 30 20","aria-hidden":"true",children:[a.jsx("rect",{width:"30",height:"20",fill:"#f2f2f2"}),[0,2,4,6,8,10,12].map(i=>a.jsx("rect",{y:i*(20/13),width:"30",height:20/13,fill:"#d5202e"},i)),a.jsx("rect",{width:"13",height:140/13,fill:"#26356e"}),a.jsx("g",{fill:"#ffffff",children:[0,1,2,3].map(i=>[0,1,2].map(m=>a.jsx("circle",{cx:2.2+m*3.4,cy:2+i*3.3,r:"0.75"},`${i}-${m}`)))})]})}function rp({item:i,weights:m,onOpen:u}){if(i.group)return a.jsx("div",{className:"grh",children:i.name});const d=m.length>1,x=!!(i.name&&i.price)&&typeof u=="function";return a.jsxs("div",{className:"row"+(d?" row-gw":"")+(x?" row-btn":""),...x?{role:"button",tabIndex:0,onClick:()=>u(i),onKeyDown:N=>{(N.key==="Enter"||N.key===" ")&&(N.preventDefault(),u(i))}}:{},children:[i.dot?a.jsx("span",{className:"dot",style:{background:Zu[i.dot]||i.dot,color:Zu[i.dot]||i.dot}}):null,a.jsxs("span",{className:"nm",children:[i.name,i.flag==="us"?a.jsx(np,{}):null,i.sub?tp(i.sub)?a.jsx("span",{className:"newbadge",children:"NEW!"}):a.jsx("span",{className:"sub",children:i.sub}):null,i.trophy?a.jsx("span",{className:"trophy",role:"img","aria-label":"topseller",children:"🏆"}):null]}),d?m.map((N,S)=>a.jsx("span",{className:"price gw-cell",children:S===0?i.price:gc(i.price,N)},N)):i.price?a.jsx("span",{className:"price",children:i.price}):null]})}function Qa({section:i,onOpen:m}){const u=Array.isArray(i.weights)?i.weights:[],d=u.length>1;return a.jsxs("section",{className:"sec"+(d?" sec-gw":""),style:{"--sec-fs":i.fontSize||1},children:[a.jsxs("div",{className:"sec-h",children:[a.jsx("span",{className:"pill",children:i.name}),i.unit?a.jsx("span",{className:"unit",children:i.unit}):null]}),d&&a.jsx("div",{className:"gw-h","aria-hidden":"true",children:u.map(x=>a.jsxs("span",{className:"gw-cell",children:[x,"G"]},x))}),a.jsx("div",{className:"list",children:i.items.map((x,N)=>a.jsx(rp,{item:x,weights:u,onOpen:m?S=>m(S,i):void 0},N))})]})}function lp({card:i,layout:m,onOpenProduct:u}){if(m==="poster"){const d=[];for(i.sections.forEach(N=>{var R;const S=Math.min(3,Math.max(1,N.col||1));(d[R=S-1]||(d[R]=[])).push(N)});d.length<3;)d.push([]);const x=i.colWidths&&i.colWidths.length===3?i.colWidths:[1,1,1];return a.jsx(a.Fragment,{children:d.map((N,S)=>a.jsx("div",{className:"bcol",style:{flexGrow:x[S]},children:N.map((R,b)=>a.jsx(Qa,{section:R,onOpen:u},b))},S))})}if(m==="board"){const d=[[],[]],x=[0,0];return i.sections.forEach(N=>{const S=Math.max(1,N.items.length),R=x[0]<=x[1]?0:1;d[R].push(N),x[R]+=S}),a.jsx(a.Fragment,{children:d.map((N,S)=>a.jsx("div",{className:"bcol",children:N.map((R,b)=>a.jsx(Qa,{section:R,onOpen:u},b))},S))})}return a.jsx(a.Fragment,{children:i.sections.map((d,x)=>a.jsx(Qa,{section:d,onOpen:u},x))})}function op({legend:i}){const m=i.note?i.note.split(/\b(Only|not)\b/):[];return a.jsxs("aside",{className:"legend",children:[a.jsx("div",{className:"lg-rows",children:i.strains.map(u=>a.jsxs("div",{className:"lg-row",children:[a.jsx("span",{className:`lp lp-${u.color}`,children:u.name}),a.jsx("span",{className:"lg-tx",children:u.text})]},u.name))}),a.jsx("div",{className:"pure",children:m.map((u,d)=>u==="Only"||u==="not"?a.jsx("b",{children:u},d):a.jsx("span",{children:u},d))})]})}const ap={instagram:a.jsx("span",{className:"fico ig",children:a.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.9","aria-hidden":"true",children:[a.jsx("rect",{x:"3.2",y:"3.2",width:"17.6",height:"17.6",rx:"5"}),a.jsx("circle",{cx:"12",cy:"12",r:"4"}),a.jsx("circle",{cx:"17.1",cy:"6.9",r:"1.15",fill:"#fff",stroke:"none"})]})}),mail:a.jsx("span",{className:"fico ml",children:a.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.9","aria-hidden":"true",children:[a.jsx("rect",{x:"2.8",y:"5",width:"18.4",height:"14",rx:"2.6"}),a.jsx("path",{d:"M3.4 6.4 12 13l8.6-6.6"})]})})};function ec({footer:i,stacked:m}){return!i||!Array.isArray(i.socials)||i.socials.length===0?null:a.jsx("footer",{className:`ftr ${m?"ftr-stacked":""}`,children:a.jsx("div",{className:"ftr-in",children:i.socials.map((u,d)=>a.jsxs("div",{className:"fseg",children:[ap[u.icon]||null,a.jsxs("div",{className:"ftx",children:[a.jsx("div",{className:"l1",children:u.l1}),a.jsx("div",{className:"l2",children:u.l2})]})]},d))})})}const rr={smoke:a.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:[a.jsx("path",{d:"M4 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2"}),a.jsx("path",{d:"M6 10c2 0 2-1.6 4-1.6S12 10 14 10s2-1.6 4-1.6"}),a.jsx("path",{d:"M8 19c2 0 2-1.6 4-1.6s2 1.6 4 1.6"})]}),sparkle:a.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinejoin:"round","aria-hidden":"true",children:[a.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"}),a.jsx("path",{d:"M19 16.5l0.9 2.6 2.6 0.9-2.6 0.9-0.9 2.6-0.9-2.6-2.6-0.9 2.6-0.9z",strokeWidth:"1.3"})]}),layout:a.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8","aria-hidden":"true",children:[a.jsx("rect",{x:"3",y:"4",width:"7",height:"6",rx:"1.4"}),a.jsx("rect",{x:"14",y:"4",width:"7",height:"10",rx:"1.4"}),a.jsx("rect",{x:"3",y:"14",width:"7",height:"6",rx:"1.4"}),a.jsx("rect",{x:"14",y:"18",width:"7",height:"2",rx:"1"})]}),pencil:a.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[a.jsx("path",{d:"M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1z"}),a.jsx("path",{d:"M14.5 6.5l3 3"})]}),expand:a.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:[a.jsx("path",{d:"M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9"}),a.jsx("path",{d:"M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9"}),a.jsx("path",{d:"M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15"}),a.jsx("path",{d:"M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15"})]}),gear:a.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round","aria-hidden":"true",children:[a.jsx("circle",{cx:"12",cy:"12",r:"3.2"}),a.jsx("path",{d:"M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"})]})};function sp({hidden:i,cards:m,cardIdx:u,onSelect:d,layout:x,onCycleLayout:N,bgMode:S,onToggleBg:R,onFullscreen:b,onSettings:L,onMaker:f}){const T={poster:"Poster",board:"Bord",portrait:"Portret"};return a.jsxs("div",{className:`ctl ${i?"hide":""}`,children:[m.map((E,_)=>a.jsx("button",{className:_===u?"on":"",onClick:()=>d(_),children:E.label},E.id)),a.jsx("button",{className:"ib",title:`Achtergrond: ${S?"rook + vonken":"rook"} — tik om te wisselen`,onClick:R,children:S?rr.sparkle:rr.smoke}),a.jsx("button",{className:"ib",title:`Layout: ${T[x]||x} — tik voor de volgende`,onClick:N,children:rr.layout}),a.jsx("button",{className:"ib",title:"Volledig scherm aan/uit",onClick:b,children:rr.expand}),a.jsx("button",{className:"ib",title:"Menu Maker — menu bewerken (M)",onClick:f,children:rr.pencil}),a.jsx("button",{className:"ib",title:"Instellingen",onClick:L,children:rr.gear})]})}const ip=[["","— geen —"],["g","● groen"],["o","● oranje"],["r","● rood"]],up=[["grn","groen"],["org","oranje"],["red","rood"]],tc=(i,m,u)=>{const d=m+u;if(d<0||d>=i.length)return;const x=i[m];i[m]=i[d],i[d]=x};function cp({cfg:i,setCfg:m,cardIdx:u,onSelectCard:d,onClose:x,initialTab:N}){const[S,R]=O.useState(N||"cards"),[b,L]=O.useState(Math.min(u,i.cards.length-1)),[f,T]=O.useState(!1),[E,_]=O.useState(!1),[le,G]=O.useState(""),[V,ve]=O.useState(null),[A,we]=O.useState(null),de=O.useRef(null),$=c=>{m(v=>{const j=structuredClone(v);return c(j),j}),T(!0),G("")},oe=c=>{L(c),d(c)},ue=async()=>{_(!0),G("Opslaan…");const c=Ef(i);try{const v=await fetch("/api/menu",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(i,null,2)}),j=await v.json().catch(()=>({}));if(!v.ok||j.ok===!1)throw new Error(j.error||`HTTP ${v.status}`);T(!1),G(`Opgeslagen ✓ menu.json · ${new Date().toLocaleTimeString()}`)}catch(v){T(!1),G(c?`Bewaard in deze browser ✓ (${new Date().toLocaleTimeString()}) — deze server schrijft niet naar schijf. Gebruik Export om menu.json in de repo bij te werken.`:`Opslaan mislukt (${v.message}). Gebruik Export.`)}finally{_(!1)}},Z=()=>{const c=new Blob([JSON.stringify(i,null,2)+`
`],{type:"application/json"}),v=document.createElement("a");v.href=URL.createObjectURL(c),v.download="menu.json",v.click(),setTimeout(()=>URL.revokeObjectURL(v.href),4e3),G("menu.json gedownload ✓ — vervang er public/menu.json mee voor offline-gebruik.")},he=async c=>{try{const v=lr(JSON.parse(await c.text()));m(v),L(0),d(0),T(!0),G(`Importeerd "${c.name}" ✓ — nog niet opgeslagen.`)}catch(v){G(`Import mislukt: ${v.message}`)}},ye=async()=>{try{Cf();const c=await hc();m(c),L(v=>Math.min(v,c.cards.length-1)),T(!1),G("Herlaad van menu.json ✓ — lokale bewerkingen gewist")}catch(c){G(`Herladen mislukt: ${c.message}`)}},J=i.cards[b]||i.cards[0],fe=(c,v)=>$(j=>{j.cards[b][c]=v}),ne=(c,v,j)=>$(I=>{I.cards[b].sections[c][v]=j}),me=(c,v,j,I)=>$(H=>{H.cards[b].sections[c].items[v][j]=I}),ge=()=>{$(c=>{c.cards.push({id:"kaart-"+Date.now().toString(36),label:"Nieuwe kaart",type:"weed",legend:!1,sections:[{name:"NIEUWE SECTIE",unit:"",col:1,weights:[],items:[]}]})}),oe(i.cards.length)},xe=c=>{i.cards.length<=1||window.confirm(`Kaart “${i.cards[c].label}” verwijderen?`)&&($(v=>v.cards.splice(c,1)),oe(Math.max(0,c-1)))},se=()=>$(c=>{c.cards[b].sections.push({name:"NIEUWE SECTIE",unit:"",col:1,weights:[],items:[]})}),B=(c,v)=>{const j=(J.sections[c].weights||[]).map(Number),H=(j.includes(v)?j.filter(re=>re!==v):[...j,v]).sort((re,ce)=>re-ce);ne(c,"weights",H)},P=c=>{const v=(c.items||[]).find(I=>I.name&&!I.group&&parseFloat(String(I.price).replace(",","."))>0);if(!v)return"";const j=parseFloat(String(v.price).replace(",","."));return(c.weights||[]).map(I=>`${I}G ${(j*I).toFixed(2)}`).join(" · ")},M=c=>{window.confirm(`Sectie “${J.sections[c].name}” verwijderen?`)&&$(v=>v.cards[b].sections.splice(c,1))},h=c=>$(v=>{v.cards[b].sections[c].items.push({name:"",price:"",dot:"",sub:"",trophy:!1,flag:"",group:!1})});return a.jsx("div",{className:"mk-ov",onPointerDown:c=>{c.target===c.currentTarget&&x()},children:a.jsxs("div",{className:"mk",role:"dialog","aria-label":"Menu Maker",children:[a.jsxs("div",{className:"mk-top",children:[a.jsxs("h2",{children:["Menu Maker ",f&&a.jsx("span",{className:"mk-dirty",title:"Niet opgeslagen wijzigingen",children:"●"})]}),a.jsx("div",{className:"mk-tabs",children:[["cards","Kaarten"],["legend","Legenda"],["footer","Onderkant"],["settings","Instellingen"]].map(([c,v])=>a.jsx("button",{className:S===c?"on":"",onClick:()=>R(c),children:v},c))}),a.jsx("button",{className:"mk-x",onClick:x,title:"Sluiten (Esc)",children:"✕"})]}),a.jsxs("div",{className:"mk-body",children:[S==="cards"&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"mk-cardtabs",children:[i.cards.map((c,v)=>a.jsx("button",{className:v===b?"on":"",onClick:()=>oe(v),children:c.label||c.id},c.id)),a.jsx("button",{className:"mk-new",onClick:ge,children:"+ kaart"})]}),a.jsxs("div",{className:"mk-row2",children:[a.jsxs("label",{className:"mk-f",children:[a.jsx("span",{className:"mk-lbl",children:"Kaartnaam"}),a.jsx("input",{value:J.label,onChange:c=>fe("label",c.target.value)})]}),a.jsxs("label",{className:"mk-f",children:[a.jsx("span",{className:"mk-lbl",children:"Type"}),a.jsxs("select",{value:J.type,onChange:c=>fe("type",c.target.value),children:[a.jsx("option",{value:"weed",children:"Wiet / hasj (menukaart)"}),a.jsx("option",{value:"drinks",children:"Dranken (drankenkaart)"})]})]}),a.jsxs("label",{className:"mk-f",children:[a.jsx("span",{className:"mk-lbl",children:"Header-layout"}),a.jsxs("select",{value:J.headerLayout||"default",onChange:c=>fe("headerLayout",c.target.value),children:[a.jsx("option",{value:"default",children:"Standaard (logo links)"}),a.jsx("option",{value:"centered",children:"Gecentreerd (logo midden, QR links, footer rechts)"})]})]}),a.jsxs("label",{className:"mk-f mk-check",children:[a.jsx("input",{type:"checkbox",checked:J.legend,onChange:c=>fe("legend",c.target.checked)}),a.jsx("span",{className:"mk-lbl",children:"Legenda tonen (Sativa/Indica/Hybrid)"})]}),a.jsxs("label",{className:"mk-f mk-check",children:[a.jsx("input",{type:"checkbox",checked:!!i.illustrations[J.type==="drinks"?"drinks":"weed"],disabled:!0}),a.jsx("span",{className:"mk-lbl",children:"Illustratie: zie Instellingen"})]})]}),a.jsxs("div",{className:"mk-sec",children:[a.jsxs("div",{className:"mk-sech",children:[a.jsx("span",{className:"mk-lbl",children:"Kolombreedtes"}),a.jsx("button",{className:"mk-add",onClick:()=>$(c=>{c.cards[b].colWidths=[1,1,1]}),title:"Alle kolommen weer even breed",children:"↻ gelijk"})]}),(J.colWidths||[1,1,1]).map((c,v)=>a.jsxs("label",{className:"mk-f",style:{flexDirection:"row",alignItems:"center",gap:8},children:[a.jsxs("span",{className:"mk-lbl",style:{width:56},children:["Kolom ",v+1]}),a.jsx("input",{type:"range",min:"0.4",max:"2.4",step:"0.1",value:c,style:{flex:1},onChange:j=>$(I=>{const H=I.cards[b].colWidths||[1,1,1];H[v]=parseFloat(j.target.value),I.cards[b].colWidths=H})}),a.jsxs("span",{className:"mk-lbl",style:{width:40,textAlign:"right"},children:[(c*100).toFixed(0),"%"]})]},v)),a.jsx("p",{className:"mk-tip",children:"Sleep om een kolom breder of smaller te maken. De verhouding wordt automatisch herschaald; geldt alleen voor de poster-layout."})]}),J.sections.map((c,v)=>a.jsxs("div",{className:"mk-sec"+(V&&V.kind==="section"&&V.si===v?" dragging":"")+(A&&A.kind==="section"&&A.si===v?" drag-over":""),draggable:!0,onDragStart:()=>ve({kind:"section",si:v}),onDragOver:j=>{j.preventDefault(),V?.kind==="section"&&V.si!==v&&we({kind:"section",si:v})},onDrop:()=>{V?.kind==="section"&&V.si!==v&&$(j=>{const I=j.cards[b].sections,[H]=I.splice(V.si,1);I.splice(v,0,H)}),ve(null),we(null)},onDragEnd:()=>{ve(null),we(null)},children:[a.jsxs("div",{className:"mk-sech",children:[a.jsx("span",{className:"mk-lbl",children:"Sectie"}),a.jsx("input",{className:"mk-secname",value:c.name,onChange:j=>ne(v,"name",j.target.value.toUpperCase()),title:"Sectienaam (grote letters op de kaart)"}),a.jsx("input",{value:c.unit,placeholder:"eenheid, bv. 1.0 GR",onChange:j=>ne(v,"unit",j.target.value.toUpperCase()),title:"Eenheid, bv. 1.0 GR"}),a.jsxs("select",{value:c.col,onChange:j=>ne(v,"col",parseInt(j.target.value,10)),title:"Kolom in de poster-layout",children:[a.jsx("option",{value:1,children:"kolom 1"}),a.jsx("option",{value:2,children:"kolom 2"}),a.jsx("option",{value:3,children:"kolom 3"})]}),a.jsx("input",{type:"number",min:"0.7",max:"1.6",step:"0.05",value:c.fontSize??1,onChange:j=>ne(v,"fontSize",parseFloat(j.target.value)||1),title:"Tekstgrootte van deze sectie (multiplier)",style:{width:58}}),a.jsx("button",{className:"mk-del",onClick:()=>M(v),title:"Sectie verwijderen",children:"🗑"})]}),a.jsxs("div",{className:"mk-sech",children:[a.jsx("span",{className:"mk-lbl",children:"Gramkolommen"}),[1,2,3,5].map(j=>a.jsxs("button",{className:"mk-chip"+((c.weights||[]).includes(j)?" on":""),onClick:()=>B(v,j),title:`${j} gram naast de prijs zetten (prijs × ${j}, zonder korting)`,children:[j,"G"]},j)),a.jsx("span",{className:"mk-tip",style:{margin:0},children:P(c)?`voorbeeld: ${P(c)}`:"alleen 1G = gewone prijslijst"})]}),a.jsx("div",{className:"mk-items",children:c.items.map((j,I)=>a.jsxs("div",{className:"mk-item"+(j.group?" grp":"")+(V&&V.kind==="item"&&V.si===v&&V.ii===I?" dragging":"")+(A&&A.kind==="item"&&A.si===v&&A.ii===I?" drag-over":""),draggable:!0,onDragStart:()=>ve({kind:"item",si:v,ii:I}),onDragOver:H=>{H.preventDefault(),V?.kind==="item"&&V.si===v&&V.ii!==I&&we({kind:"item",si:v,ii:I})},onDrop:()=>{V?.kind==="item"&&V.si===v&&V.ii!==I&&$(H=>{const re=H.cards[b].sections[v].items,[ce]=re.splice(V.ii,1);re.splice(I,0,ce)}),ve(null),we(null)},onDragEnd:()=>{ve(null),we(null)},children:[a.jsx("select",{value:j.dot,disabled:j.group,onChange:H=>me(v,I,"dot",H.target.value),title:"Kleurstipje",children:ip.map(([H,re])=>a.jsx("option",{value:H,children:re},H))}),a.jsx("input",{value:j.name,placeholder:"Naam",onChange:H=>me(v,I,"name",H.target.value.toUpperCase())}),a.jsx("input",{value:j.sub,placeholder:"subtekst",onChange:H=>me(v,I,"sub",H.target.value.toUpperCase()),title:"Optionele subtekst, bv. (LEMON/PEACH/GREEN)"}),a.jsx("input",{value:j.price,placeholder:"prijs",inputMode:"decimal",disabled:j.group,onChange:H=>me(v,I,"price",H.target.value),title:"Prijs (tekst, bv. 8.50)"}),a.jsx("button",{className:"mk-tog"+(j.trophy?" on":""),onClick:()=>me(v,I,"trophy",!j.trophy),title:"🏆 beste keuze",children:"🏆"}),a.jsxs("select",{value:j.flag,disabled:j.group,onChange:H=>me(v,I,"flag",H.target.value),title:"Vlaggetje",children:[a.jsx("option",{value:"",children:"— geen —"}),a.jsx("option",{value:"us",children:"🇺🇸 VS"})]}),a.jsx("button",{className:"mk-tog"+(j.group?" on":""),onClick:()=>me(v,I,"group",!j.group),title:"Koptekst-regel (geen prijs)",children:"K"}),a.jsxs("div",{className:"mk-acts",children:[a.jsx("button",{onClick:()=>$(H=>tc(H.cards[b].sections[v].items,I,-1)),title:"Omhoog",children:"▲"}),a.jsx("button",{onClick:()=>$(H=>tc(H.cards[b].sections[v].items,I,1)),title:"Omlaag",children:"▼"}),a.jsx("button",{onClick:()=>$(H=>H.cards[b].sections[v].items.splice(I,1)),title:"Verwijderen",children:"✕"})]})]},I))}),a.jsx("button",{className:"mk-add",onClick:()=>h(v),children:"+ item"})]},v)),a.jsx("button",{className:"mk-add big",onClick:se,children:"+ sectie toevoegen"}),i.cards.length>1&&a.jsxs("button",{className:"mk-danger",onClick:()=>xe(b),children:["🗑 Kaart “",J.label,"” verwijderen"]})]}),S==="legend"&&a.jsxs(a.Fragment,{children:[i.legend.strains.map((c,v)=>a.jsxs("div",{className:"mk-sec",children:[a.jsxs("div",{className:"mk-sech",children:[a.jsx("span",{className:"mk-lbl",children:"Soort"}),a.jsx("input",{value:c.name,placeholder:"Naam, bv. Sativa",onChange:j=>$(I=>{I.legend.strains[v].name=j.target.value})}),a.jsx("select",{value:c.color,onChange:j=>$(I=>{I.legend.strains[v].color=j.target.value}),title:"Kleur van het stipje",children:up.map(([j,I])=>a.jsx("option",{value:j,children:I},j))}),a.jsx("button",{className:"mk-del",onClick:()=>$(j=>j.legend.strains.splice(v,1)),title:"Verwijderen",children:"🗑"})]}),a.jsx("input",{className:"mk-wide",value:c.text,placeholder:"Beschrijving, bv. Uplifting, energizing…",onChange:j=>$(I=>{I.legend.strains[v].text=j.target.value})})]},v)),a.jsx("button",{className:"mk-add",onClick:()=>$(c=>c.legend.strains.push({name:"NIEUW",color:"grn",text:""})),children:"+ soort toevoegen"}),a.jsxs("label",{className:"mk-f",children:[a.jsx("span",{className:"mk-lbl",children:"Tekst onder de legenda (“Only pure joints…”)"}),a.jsx("input",{value:i.legend.note,onChange:c=>$(v=>{v.legend.note=c.target.value})})]})]}),S==="footer"&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"mk-row2",style:{alignItems:"center"},children:[a.jsx("span",{className:"mk-lbl",style:{alignSelf:"center"},children:J.footer!==void 0?`Eigen footer — ${J.label} (geldt alleen voor deze kaart)`:"Centrale footer (geldt voor alle kaarten zonder eigen footer)"}),J.footer!==void 0?a.jsx("button",{className:"mk-danger",onClick:()=>$(c=>{delete c.cards[b].footer}),children:"↻ Terug naar centrale footer"}):a.jsx("button",{className:"mk-add",onClick:()=>$(c=>{c.cards[b].footer=structuredClone(c.footer||{socials:[]})}),children:"+ Eigen footer maken"})]}),J.footer!==void 0&&a.jsxs(a.Fragment,{children:[J.footer.socials.map((c,v)=>a.jsx("div",{className:"mk-sec",children:a.jsxs("div",{className:"mk-sech",children:[a.jsx("span",{className:"mk-lbl",children:"Regel"}),a.jsxs("select",{value:c.icon,onChange:j=>$(I=>{const H=I.cards[b];"footer"in H||(H.footer=structuredClone(I.footer||{socials:[]})),H.footer.socials[v].icon=j.target.value}),title:"Icoon",children:[a.jsx("option",{value:"instagram",children:"📷 Instagram"}),a.jsx("option",{value:"mail",children:"✉️ E-mail"})]}),a.jsx("input",{value:c.l1,placeholder:"FOLLOW US",onChange:j=>$(I=>{const H=I.cards[b];"footer"in H||(H.footer=structuredClone(I.footer||{socials:[]})),H.footer.socials[v].l1=j.target.value.toUpperCase()})}),a.jsx("input",{value:c.l2,placeholder:"@HAPPYDAYSAMSTERDAM",onChange:j=>$(I=>{const H=I.cards[b];"footer"in H||(H.footer=structuredClone(I.footer||{socials:[]})),H.footer.socials[v].l2=j.target.value.toUpperCase()})}),a.jsx("button",{className:"mk-del",onClick:()=>$(j=>{const I=j.cards[b];"footer"in I||(I.footer=structuredClone(j.footer||{socials:[]})),I.footer.socials.splice(v,1)}),title:"Verwijderen",children:"🗑"})]})},v)),a.jsx("button",{className:"mk-add",onClick:()=>$(c=>{const v=c.cards[b];"footer"in v||(v.footer=structuredClone(c.footer||{socials:[]})),v.footer.socials.push({icon:"instagram",l1:"",l2:""})}),children:"+ regel toevoegen"}),a.jsx("p",{className:"mk-tip",children:"Lijst leegmaken = geen footer op deze kaart (verbergt de balk volledig)."})]}),J.footer===void 0&&a.jsxs(a.Fragment,{children:[i.footer.socials.map((c,v)=>a.jsx("div",{className:"mk-sec",children:a.jsxs("div",{className:"mk-sech",children:[a.jsx("span",{className:"mk-lbl",children:"Regel"}),a.jsxs("select",{value:c.icon,onChange:j=>$(I=>{I.footer.socials[v].icon=j.target.value}),title:"Icoon",children:[a.jsx("option",{value:"instagram",children:"📷 Instagram"}),a.jsx("option",{value:"mail",children:"✉️ E-mail"})]}),a.jsx("input",{value:c.l1,placeholder:"FOLLOW US",onChange:j=>$(I=>{I.footer.socials[v].l1=j.target.value.toUpperCase()})}),a.jsx("input",{value:c.l2,placeholder:"@HAPPYDAYSAMSTERDAM",onChange:j=>$(I=>{I.footer.socials[v].l2=j.target.value.toUpperCase()})}),a.jsx("button",{className:"mk-del",onClick:()=>$(j=>j.footer.socials.splice(v,1)),title:"Verwijderen",children:"🗑"})]})},v)),a.jsx("button",{className:"mk-add",onClick:()=>$(c=>c.footer.socials.push({icon:"instagram",l1:"",l2:""})),children:"+ regel toevoegen"}),a.jsx("p",{className:"mk-tip",children:"Dit is de centrale footer: geldt voor alle kaarten zonder eigen footer. De rechterrand lijnt uit op de kolomscheiding van de kaart."})]})]}),S==="settings"&&a.jsxs(a.Fragment,{children:[a.jsx("h3",{className:"mk-h3",children:"Illustraties (afbeeldingen per kaarttype)"}),a.jsxs("div",{className:"mk-row2",children:[a.jsxs("label",{className:"mk-f",children:[a.jsx("span",{className:"mk-lbl",children:"Bestand — menukaart (wiet)"}),a.jsx("input",{value:i.illustrations.weed,placeholder:"bv. hand-joint.png (in public/)",onChange:c=>$(v=>{v.illustrations.weed=c.target.value.trim()})})]}),a.jsxs("label",{className:"mk-f",children:[a.jsx("span",{className:"mk-lbl",children:"Bestand — drankenkaart"}),a.jsx("input",{value:i.illustrations.drinks,placeholder:"leeg = geen illustratie",onChange:c=>$(v=>{v.illustrations.drinks=c.target.value.trim()})})]}),a.jsxs("label",{className:"mk-f",children:[a.jsx("span",{className:"mk-lbl",children:"QR-code (review)"}),a.jsx("input",{value:i.illustrations.qr||"",placeholder:"bv. qr-review.png (in public/)",onChange:c=>$(v=>{v.illustrations.qr=c.target.value.trim()})})]}),a.jsxs("label",{className:"mk-f",children:[a.jsx("span",{className:"mk-lbl",children:"QR-tekst (onder de code)"}),a.jsx("input",{value:i.illustrations.qrText||"",placeholder:"bv. SHARE YOUR EXPERIENCE",onChange:c=>$(v=>{v.illustrations.qrText=c.target.value})})]})]}),a.jsx("h3",{className:"mk-h3",children:"Apparaatprofielen"}),Object.values(i.profiles).map(c=>a.jsxs("div",{className:"mk-profile",children:[a.jsx("h4",{children:c.id==="tv"?"🖥 TV (groot scherm)":c.id==="ipad"?"💻 iPad / tablet":c.id==="mobiel"?"📱 Mobiele telefoon":c.id}),a.jsxs("div",{className:"mk-row2",children:[a.jsxs("label",{className:"mk-f",children:[a.jsx("span",{className:"mk-lbl",children:"Rotatie (seconden, 0 = uit)"}),a.jsx("input",{type:"number",min:"0",value:c.rotationSeconds,onChange:v=>$(j=>{j.profiles[c.id].rotationSeconds=parseInt(v.target.value,10)||0})})]}),a.jsxs("label",{className:"mk-f",children:[a.jsx("span",{className:"mk-lbl",children:"Achtergrond"}),a.jsxs("select",{value:c.background,onChange:v=>$(j=>{j.profiles[c.id].background=v.target.value}),children:[a.jsx("option",{value:"smoke",children:"Rook (WebGL)"}),a.jsx("option",{value:"particles",children:"Vonken (WebGL)"}),a.jsx("option",{value:"nevel",children:"Neon-nevel (CSS)"}),a.jsx("option",{value:"plain",children:"Egaal zwart"})]})]}),a.jsxs("label",{className:"mk-f",children:[a.jsx("span",{className:"mk-lbl",children:"Achtergrondsnelheid"}),a.jsx("input",{type:"number",min:"0",step:"0.1",value:c.bgSpeed,onChange:v=>$(j=>{j.profiles[c.id].bgSpeed=parseFloat(v.target.value)||0})})]}),a.jsxs("label",{className:"mk-f",children:[a.jsx("span",{className:"mk-lbl",children:"Tekstgrootte"}),a.jsx("input",{type:"number",min:"0.5",step:"0.05",value:c.textScale,onChange:v=>$(j=>{j.profiles[c.id].textScale=parseFloat(v.target.value)||1})})]}),a.jsxs("label",{className:"mk-f",children:[a.jsx("span",{className:"mk-lbl",children:"Lettertype"}),a.jsxs("select",{value:c.fontFamily||"Poppins",onChange:v=>$(j=>{j.profiles[c.id].fontFamily=v.target.value}),children:[a.jsx("option",{value:"Poppins",children:"Poppins"}),a.jsx("option",{value:"monospace",children:"Monospace"}),a.jsx("option",{value:"serif",children:"Serif"}),a.jsx("option",{value:"sans-serif",children:"Sans-serif"}),a.jsx("option",{value:"cursive",children:"Cursive"})]})]}),a.jsxs("label",{className:"mk-f",children:[a.jsx("span",{className:"mk-lbl",children:"Layout"}),a.jsxs("select",{value:c.layout,onChange:v=>$(j=>{j.profiles[c.id].layout=v.target.value}),children:[a.jsx("option",{value:"auto",children:"Automatisch"}),a.jsx("option",{value:"poster",children:"Poster (liggend)"}),a.jsx("option",{value:"portrait",children:"Portret"})]})]}),a.jsxs("label",{className:"mk-f mk-check",children:[a.jsx("input",{type:"checkbox",checked:c.showIllustration,onChange:v=>$(j=>{j.profiles[c.id].showIllustration=v.target.checked})}),a.jsx("span",{className:"mk-lbl",children:"Illustraties tonen"})]})]})]},c.id)),a.jsx("p",{className:"mk-tip",children:"Tip: instellingen die je in het ⚙-paneel per apparaat wijzigt, staan bovenop dit profiel (localStorage). “Profiel herstellen” in dat paneel zet ze terug."})]})]}),a.jsxs("div",{className:"mk-foot",children:[a.jsx("button",{className:"primary",onClick:ue,disabled:E,children:"💾 Opslaan"}),a.jsx("button",{onClick:Z,children:"⤓ Export"}),a.jsx("button",{onClick:()=>de.current?.click(),children:"⤒ Import"}),a.jsx("button",{onClick:ye,title:"Wijzigingen weggooien en opnieuw laden vanaf schijf",children:"↻ Herlaad"}),a.jsx("span",{className:"st",children:le||(f?"Niet opgeslagen wijzigingen…":"Alles opgeslagen")}),a.jsx("input",{ref:de,type:"file",accept:".json,application/json",hidden:!0,onChange:c=>{const v=c.target.files?.[0];v&&he(v),c.target.value=""}})]})]})})}const dp=["Poppins","Roboto","Inter","Montserrat","Oswald","Playfair Display","Bebas Neue","Lobster","Pacifico"],fp=[{id:"neon",label:"Neon-groen",sw1:"#ceff64",sw2:"#9ee02c"},{id:"wit",label:"Wit",sw1:"#f7fcef",sw2:"#d6e2cb"},{id:"rood",label:"Rood",sw1:"#ff7a7a",sw2:"#e64539"},{id:"oranje",label:"Oranje",sw1:"#ffc46b",sw2:"#f6832c"},{id:"blauw",label:"Blauw",sw1:"#7ec8ff",sw2:"#2f9bff"},{id:"paars",label:"Paars",sw1:"#d3b2ff",sw2:"#9a5bff"}];function pp({open:i,onClose:m,profile:u,onPatch:d,device:x,onDevice:N}){const[S,R]=O.useState(()=>{try{return parseFloat(localStorage.getItem("hd.vignette")||"0.62")}catch{return .62}}),[b,L]=O.useState(()=>{try{return parseFloat(localStorage.getItem("hd.noise")||"0.5")}catch{return .5}}),[f,T]=O.useState(()=>{try{return parseFloat(localStorage.getItem("hd.illusScale")||"0.9")}catch{return .9}}),[E,_]=O.useState(()=>{try{return parseFloat(localStorage.getItem("hd.jointSmoke")||"1")}catch{return 1}}),le=A=>{R(A);try{localStorage.setItem("hd.vignette",String(A))}catch{}document.documentElement.style.setProperty("--vignette",String(A))},G=A=>{L(A);try{localStorage.setItem("hd.noise",String(A))}catch{}document.documentElement.style.setProperty("--noise",String(A))},V=A=>{T(A);try{localStorage.setItem("hd.illusScale",String(A))}catch{}document.documentElement.style.setProperty("--illus-scale",String(A))},ve=A=>{_(A);try{localStorage.setItem("hd.jointSmoke",String(A))}catch{}document.documentElement.style.setProperty("--joint-smoke",String(A))};return i?a.jsx("div",{className:"sb-ov",onPointerDown:A=>{A.target===A.currentTarget&&m()},children:a.jsxs("aside",{className:"sb",children:[a.jsxs("div",{className:"sb-top",children:[a.jsxs("h2",{children:["Instellingen — ",x]}),a.jsx("button",{className:"sb-x",onClick:m,children:"✕"})]}),a.jsxs("div",{className:"sb-body",children:[a.jsx("h3",{className:"sb-h3",children:"Dit scherm"}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Apparaatprofiel"}),a.jsxs("select",{value:x,onChange:A=>N(A.target.value),children:[a.jsx("option",{value:"tv",children:"TV (groot scherm)"}),a.jsx("option",{value:"ipad",children:"iPad / tablet"}),a.jsx("option",{value:"mobiel",children:"Mobiele telefoon"})]})]}),a.jsxs("p",{className:"sb-note",children:["Automatisch herkend profiel: ",a.jsx("code",{children:x}),". Een groot scherm zonder muis/vinger (een echte tv) krijgt ",a.jsx("code",{children:"tv"}),"; deze computer/tablet krijgt bediening. Klopt de keuze niet, kies hierboven het juiste profiel — dat wordt op dit scherm bewaard."]}),a.jsx("h3",{className:"sb-h3",children:"Grafiek & achtergrond"}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Achtergrond"}),a.jsxs("select",{value:u.background,onChange:A=>d({background:A.target.value}),children:[a.jsx("option",{value:"smoke",children:"Rook (WebGL)"}),a.jsx("option",{value:"particles",children:"Vonken (WebGL)"}),a.jsx("option",{value:"nevel",children:"Neon-nevel (CSS)"}),a.jsx("option",{value:"plain",children:"Egaal zwart"})]})]}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Rook-snelheid"}),a.jsx("input",{type:"range",min:"0",max:"2",step:"0.1",value:u.bgSpeed??1,onChange:A=>d({bgSpeed:parseFloat(A.target.value)})}),a.jsxs("span",{className:"sb-val",children:[(u.bgSpeed??1).toFixed(1),"×"]})]}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Rook-intensiteit"}),a.jsx("input",{type:"range",min:"0",max:"2",step:"0.1",value:u.bgGain??1,onChange:A=>d({bgGain:parseFloat(A.target.value)})}),a.jsxs("span",{className:"sb-val",children:[(u.bgGain??1).toFixed(1),"×"]})]}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Vignet (donkere randen)"}),a.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:S,onChange:A=>le(parseFloat(A.target.value))}),a.jsx("span",{className:"sb-val",children:S.toFixed(2)})]}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Illustratie-grootte"}),a.jsx("input",{type:"range",min:"0.5",max:"2",step:"0.1",value:f,onChange:A=>V(parseFloat(A.target.value))}),a.jsxs("span",{className:"sb-val",children:[f.toFixed(1),"×"]})]}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Joint-rook intensiteit"}),a.jsx("input",{type:"range",min:"0",max:"3",step:"0.1",value:E,onChange:A=>ve(parseFloat(A.target.value))}),a.jsxs("span",{className:"sb-val",children:[E.toFixed(1),"×"]})]}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Noise (filmkorrel)"}),a.jsx("input",{type:"range",min:"0",max:"0.5",step:"0.01",value:b,onChange:A=>G(parseFloat(A.target.value))}),a.jsx("span",{className:"sb-val",children:b.toFixed(2)})]}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Thema"}),a.jsxs("select",{value:u.theme||"dark",onChange:A=>d({theme:A.target.value}),children:[a.jsx("option",{value:"dark",children:"Standaard (neon)"}),a.jsx("option",{value:"kerst",children:"Kerst (slingers + lampjes)"})]})]}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Kerst-gewicht"}),a.jsx("input",{type:"range",min:"0.5",max:"2.5",step:"0.1",value:u.xmasWeight??1,onChange:A=>d({xmasWeight:parseFloat(A.target.value)})}),a.jsxs("span",{className:"sb-val",children:[(u.xmasWeight??1).toFixed(1),"×"]})]}),a.jsx("h3",{className:"sb-h3",children:"Kleur"}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Kleurtint (hue)"}),a.jsx("input",{type:"range",min:"-180",max:"180",step:"1",value:u.hueShift??0,onChange:A=>d({hueShift:parseInt(A.target.value,10)||0})}),a.jsxs("span",{className:"sb-val",children:[u.hueShift??0,"°"]})]}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Verzadiging"}),a.jsx("input",{type:"range",min:"0",max:"2.5",step:"0.05",value:u.saturation??1,onChange:A=>d({saturation:parseFloat(A.target.value)})}),a.jsxs("span",{className:"sb-val",children:[(u.saturation??1).toFixed(2),"×"]})]}),a.jsx("h3",{className:"sb-h3",children:"Wolken (WebGL)"}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Wolkenlaag"}),a.jsxs("select",{value:u.clouds||"off",onChange:A=>d({clouds:A.target.value}),children:[a.jsx("option",{value:"off",children:"Uit"}),a.jsx("option",{value:"band",children:"Strook onderaan"}),a.jsx("option",{value:"full",children:"Hele achtergrond"})]})]}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Wolksnelheid"}),a.jsx("input",{type:"range",min:"0",max:"3",step:"0.1",value:u.cloudSpeed??1,onChange:A=>d({cloudSpeed:parseFloat(A.target.value)})}),a.jsxs("span",{className:"sb-val",children:[(u.cloudSpeed??1).toFixed(1),"×"]})]}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Wolkdichtheid"}),a.jsx("input",{type:"range",min:"0",max:"2",step:"0.1",value:u.cloudDensity??1,onChange:A=>d({cloudDensity:parseFloat(A.target.value)})}),a.jsxs("span",{className:"sb-val",children:[(u.cloudDensity??1).toFixed(1),"×"]})]}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Wolkkleur"}),a.jsx("input",{type:"color",value:u.cloudTint||"#8fe07a",onChange:A=>d({cloudTint:A.target.value})})]}),a.jsx("h3",{className:"sb-h3",children:"Prestaties"}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Effecten"}),a.jsxs("select",{value:u.perfMode||"balanced",onChange:A=>d({perfMode:A.target.value}),children:[a.jsx("option",{value:"full",children:"Vol — alles op volle kwaliteit"}),a.jsx("option",{value:"balanced",children:"Gebalanceerd — vlot (standaard)"}),a.jsx("option",{value:"light",children:"Licht — trage tv/tablet"})]})]}),a.jsxs("p",{className:"sb-note",children:["Bepaalt resolutie en framerate van de rook, de glaspanelen en de korrel. Het menu zelf (tekst, prijzen) blijft altijd even scherp.",a.jsx("code",{children:"Licht"})," zet ook de zware blur-lagen uit — kies dat op een tv of tablet die hapert."]}),a.jsx("h3",{className:"sb-h3",children:"QR-code"}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Grootte"}),a.jsx("input",{type:"range",min:"0.6",max:"2.2",step:"0.05",value:typeof u.qrScale=="number"&&u.qrScale>0?u.qrScale:1,onChange:A=>d({qrScale:parseFloat(A.target.value)})}),a.jsxs("span",{className:"sb-val",children:[(typeof u.qrScale=="number"&&u.qrScale>0?u.qrScale:1).toFixed(2),"×"]})]}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Titel boven de QR"}),a.jsx("input",{type:"text",value:u.qrTitle||"",placeholder:"bv. Scan & review on Google",onChange:A=>d({qrTitle:A.target.value})})]}),a.jsxs("p",{className:"sb-note",children:["Leeg titelveld = geen titel boven de code. De tekst eronder komt uit het menu-bestand (",a.jsx("code",{children:"illustrations.qrText"}),"). Grootte en titel gelden per apparaat."]}),a.jsx("h3",{className:"sb-h3",children:"Layout & tekst"}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Layout"}),a.jsxs("select",{value:u.layout,onChange:A=>d({layout:A.target.value}),children:[a.jsx("option",{value:"auto",children:"Automatisch"}),a.jsx("option",{value:"poster",children:"Poster (liggend)"}),a.jsx("option",{value:"portrait",children:"Portret"})]})]}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Tekstgrootte"}),a.jsx("input",{type:"range",min:"0.5",max:"1.5",step:"0.05",value:u.textScale??1,onChange:A=>d({textScale:parseFloat(A.target.value)})}),a.jsxs("span",{className:"sb-val",children:[(u.textScale??1).toFixed(2),"×"]})]}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Footer-grootte"}),a.jsx("input",{type:"range",min:"0.6",max:"1.3",step:"0.05",value:typeof u.footerTextScale=="number"&&u.footerTextScale>0?u.footerTextScale:1,onChange:A=>d({footerTextScale:parseFloat(A.target.value)})}),a.jsxs("span",{className:"sb-val",children:[(typeof u.footerTextScale=="number"&&u.footerTextScale>0?u.footerTextScale:1).toFixed(2),"×"]})]}),a.jsxs("p",{className:"sb-note",children:["De footer onderaan heeft een ",a.jsx("b",{children:"eigen"})," schaal, los van de tekstgrootte hierboven: die kun je dus groot zetten voor de kaart terwijl de footer klein blijft."]}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Lettertype"}),a.jsx("select",{value:u.fontFamily||"Poppins",onChange:A=>d({fontFamily:A.target.value}),children:dp.map(A=>a.jsx("option",{value:A,children:A},A))})]}),a.jsxs("label",{className:"sb-row sb-check",children:[a.jsx("input",{type:"checkbox",checked:u.showIllustration!==!1,onChange:A=>d({showIllustration:A.target.checked})}),a.jsx("span",{children:"Illustraties tonen"})]}),a.jsxs("label",{className:"sb-row sb-check",children:[a.jsx("input",{type:"checkbox",checked:u.showProductInfo!==!1,onChange:A=>d({showProductInfo:A.target.checked})}),a.jsx("span",{children:"Productinfo bij klikken"})]}),a.jsx("p",{className:"sb-note",children:"Tik op een regel van de menukaart voor een korte uitleg: genetica, sterkte, effecten en smaak. Tv's: uit, tablet/telefoon: aan."}),a.jsxs("label",{className:"sb-row sb-check",children:[a.jsx("input",{type:"checkbox",checked:u.liquidGlass!==!1,onChange:A=>d({liquidGlass:A.target.checked})}),a.jsx("span",{children:"Liquid-glass panelen"})]}),a.jsxs("label",{className:"sb-row sb-check",children:[a.jsx("input",{type:"checkbox",checked:u.showMenuButton!==!1,onChange:A=>d({showMenuButton:A.target.checked})}),a.jsx("span",{children:"Wissel-knop rechtsonder tonen"})]}),a.jsxs("p",{className:"sb-note",children:["Grote knop ",a.jsx("code",{children:"Show drinks menu"})," rechtsonder. Tv's: uit (bediening via de verborgen balk), tablet/telefoon: aan."]}),u.showMenuButton!==!1&&a.jsxs(a.Fragment,{children:[a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Eigen tekst"}),a.jsx("input",{type:"text",value:u.menuButtonLabel||"",placeholder:"Show drinks menu",onChange:A=>d({menuButtonLabel:A.target.value})})]}),a.jsxs("div",{className:"sb-row",children:[a.jsx("span",{children:"Kleur"}),a.jsx("div",{className:"sb-swatches",children:fp.map(A=>a.jsx("button",{type:"button",title:A.label,"aria-label":A.label,className:`sb-swatch${(u.menuButtonColor||"neon")===A.id?" on":""}`,style:{background:`linear-gradient(160deg, ${A.sw1}, ${A.sw2})`},onClick:()=>d({menuButtonColor:A.id})},A.id))})]}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Grootte"}),a.jsx("input",{type:"range",min:"0.7",max:"1.6",step:"0.05",value:typeof u.menuButtonSize=="number"&&u.menuButtonSize>0?u.menuButtonSize:1,onChange:A=>d({menuButtonSize:parseFloat(A.target.value)})}),a.jsxs("span",{className:"sb-val",children:[(typeof u.menuButtonSize=="number"&&u.menuButtonSize>0?u.menuButtonSize:1).toFixed(2),"×"]})]}),a.jsxs("p",{className:"sb-note",children:["Leeg tekstveld = automatisch: wisselen tussen"," ",a.jsx("code",{children:"Show drinks menu"})," en ",a.jsx("code",{children:"Show weed menu"}),". Tekst, kleur en grootte gelden per apparaat."]})]}),a.jsxs("label",{className:"sb-row",children:[a.jsx("span",{children:"Auto-wissel (seconden, 0 = uit)"}),a.jsx("input",{type:"number",min:"0",value:u.rotationSeconds??0,onChange:A=>d({rotationSeconds:parseInt(A.target.value,10)||0})})]})]}),a.jsx("div",{className:"sb-foot",children:a.jsx("button",{className:"sb-reset",onClick:()=>{try{localStorage.removeItem("hd.overrides.v1")}catch{}window.location.reload()},children:"Profiel herstellen"})})]})}):null}const hp=`
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`,mp=`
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
`;function nc(i,m,u){const d=i.createShader(m);return d?(i.shaderSource(d,u),i.compileShader(d),i.getShaderParameter(d,i.COMPILE_STATUS)?d:(console.error("[lightbox] shader:",i.getShaderInfoLog(d)),null)):null}const Ya=i=>{const m=String(i||"#b6ff5c").replace("#",""),u=m.length===3?m.split("").map(x=>x+x).join(""):m,d=parseInt(u,16);return[(d>>16&255)/255,(d>>8&255)/255,(d&255)/255]},rc=i=>Ya(i).map(m=>Math.round(m*255)).join(", ");function gp({form:i,tint:m,accent:u,seed:d}){const x=O.useRef(null);return O.useEffect(()=>{const N=x.current;if(!N)return;const S=N.getContext("webgl",{antialias:!1,alpha:!1,depth:!1,stencil:!1})||N.getContext("experimental-webgl",{alpha:!1});if(!S){N.style.display="none";return}const R=nc(S,S.VERTEX_SHADER,hp),b=nc(S,S.FRAGMENT_SHADER,mp);if(!R||!b)return;const L=S.createProgram();if(S.attachShader(L,R),S.attachShader(L,b),S.linkProgram(L),!S.getProgramParameter(L,S.LINK_STATUS)){console.error("[lightbox] link:",S.getProgramInfoLog(L));return}S.useProgram(L);const f=S.createBuffer();S.bindBuffer(S.ARRAY_BUFFER,f),S.bufferData(S.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),S.STATIC_DRAW);const T=S.getAttribLocation(L,"a_pos");S.enableVertexAttribArray(T),S.vertexAttribPointer(T,2,S.FLOAT,!1,0,0);const E={res:S.getUniformLocation(L,"uRes"),time:S.getUniformLocation(L,"uTime"),seed:S.getUniformLocation(L,"uSeed"),form:S.getUniformLocation(L,"uForm"),reveal:S.getUniformLocation(L,"uReveal"),tint:S.getUniformLocation(L,"uTint"),accent:S.getUniformLocation(L,"uAccent")},_=Ya(m),le=Ya(u),G=()=>{const oe=Math.min(window.devicePixelRatio||1,2),ue=Math.max(1,Math.round(N.clientWidth*oe)),Z=Math.max(1,Math.round(N.clientHeight*oe));(N.width!==ue||N.height!==Z)&&(N.width=ue,N.height=Z,S.viewport(0,0,ue,Z))},V=window.matchMedia("(prefers-reduced-motion: reduce)").matches,ve=performance.now();let A=0;const we=oe=>{const ue=(oe-ve)/1e3,Z=Math.min(1,ue/.5)*1.35;S.uniform2f(E.res,N.width,N.height),S.uniform1f(E.time,V?4:ue),S.uniform1f(E.seed,d),S.uniform1f(E.form,i),S.uniform1f(E.reveal,Z),S.uniform3f(E.tint,_[0],_[1],_[2]),S.uniform3f(E.accent,le[0],le[1],le[2]),S.drawArrays(S.TRIANGLES,0,3)},de=oe=>{we(oe),A=requestAnimationFrame(de)};G(),V?we(ve):A=requestAnimationFrame(de);const $=new ResizeObserver(G);return $.observe(N),()=>{cancelAnimationFrame(A),$.disconnect(),S.isContextLost()||(S.deleteBuffer(f),S.deleteShader(R),S.deleteShader(b),S.deleteProgram(L))}},[i,m,u,d]),a.jsx("canvas",{ref:x,className:"lb-fx","aria-hidden":"true"})}function vp(i,m){const u=String(i.price||"").trim();return u?!Array.isArray(m)||m.length<2?[]:m.map((d,x)=>({label:`${d} G`,value:x===0?u:gc(u,d)})):[]}function yp({data:i,onClose:m}){const u=O.useRef(null),[d,x]=O.useState(!1);if(O.useEffect(()=>{if(!i)return;const E=_=>{_.key==="Escape"&&(_.stopPropagation(),m())};return window.addEventListener("keydown",E,!0),()=>window.removeEventListener("keydown",E,!0)},[i,m]),O.useEffect(()=>{if(!i)return;const E=requestAnimationFrame(()=>x(!0)),_=document.body.style.overflow;return document.body.style.overflow="hidden",u.current?.focus?.(),()=>{cancelAnimationFrame(E),x(!1),document.body.style.overflow=_}},[i]),!i)return null;const{info:N,item:S,sectionName:R,unit:b,weights:L}=i,f=vp(S,L),T=String(S.price||"").trim();return a.jsx("div",{className:`lb-ov${d?" on":""}`,onPointerDown:E=>{E.target===E.currentTarget&&m()},children:a.jsxs("div",{className:"lb",role:"dialog","aria-modal":"true","aria-label":S.name,style:{"--lb-tint":N.tint,"--lb-accent":N.accent,"--lb-tint-rgb":rc(N.tint),"--lb-accent-rgb":rc(N.accent)},children:[a.jsx("button",{ref:u,type:"button",className:"lb-x",onClick:m,"aria-label":"Sluiten",children:"✕"}),a.jsxs("div",{className:"lb-hero",children:[a.jsx(gp,{form:N.form,tint:N.tint,accent:N.accent,seed:N.seed}),a.jsx("span",{className:"lb-tag",children:N.classLabel})]}),a.jsxs("div",{className:"lb-body",children:[a.jsxs("div",{className:"lb-kicker",children:[R,b?a.jsx("span",{className:"lb-kicker-unit",children:b}):null]}),a.jsxs("h2",{className:"lb-name",children:[S.name,S.flag==="us"?a.jsx("span",{className:"lb-flag","aria-hidden":"true"}):null]}),T?a.jsxs("div",{className:"lb-price",children:[a.jsx("span",{className:"lb-price-main",children:T}),b?a.jsxs("span",{className:"lb-price-unit",children:["per ",b]}):null]}):null,f.length?a.jsx("div",{className:"lb-weights",children:f.map(E=>a.jsxs("span",{className:"lb-weight",children:[a.jsx("b",{children:E.label}),E.value]},E.label))}):null,a.jsx("p",{className:"lb-blurb",children:N.blurb}),a.jsxs("dl",{className:"lb-meta",children:[a.jsxs("div",{children:[a.jsx("dt",{children:"Genetics"}),a.jsx("dd",{children:N.lineage})]}),a.jsxs("div",{children:[a.jsx("dt",{children:"THC"}),a.jsx("dd",{children:N.thc})]}),N.flavour?a.jsxs("div",{children:[a.jsx("dt",{children:"Flavour"}),a.jsx("dd",{children:N.flavour})]}):null]}),N.effects.length?a.jsx("div",{className:"lb-effects",children:N.effects.map(E=>a.jsx("span",{className:"lb-effect",children:E},E))}):null,a.jsx("p",{className:"lb-note",children:N.note})]})]})})}const lc=i=>String(i||"").toUpperCase().replace(/\s+/g," ").trim(),oc={sativa:{label:"Sativa",tint:"#b6ff5c",accent:"#ffb347"},indica:{label:"Indica",tint:"#ff6b7f",accent:"#ff9a4d"},hybrid:{label:"Hybrid",tint:"#ffb02e",accent:"#ffd166"},hash:{label:"Hash",tint:"#e0a758",accent:"#ffcf8a"},edible:{label:"Edible",tint:"#c98a4b",accent:"#ffd8a3"},joint:{label:"Joint",tint:"#a8e04a",accent:"#ff9a3c"}},xp={g:"sativa",o:"hybrid",r:"indica"},ac={"ORACLE OCTANE":{type:"indica",thc:"22–28%",lineage:"Blackberry Octane × Black Oracle",effects:["Deep body stone","Euphoric","Munchies"],flavour:"dark berry, diesel, cream",blurb:"A sweet berry cloud that slowly turns into a heavy blanket over the whole body. Built for the end of the evening, not the middle of it."},SKYWALKER:{type:"hybrid",thc:"20–25%",lineage:"Skywalker × OG Kush (Skywalker OG)",effects:["Euphoric lift","Heavy body","Sleepy"],flavour:"earthy, pine, citrus, clove",blurb:"Starts with a short head-rush, then settles into the neck and shoulders. Myrcene-dominant, so it fades into a sofa-lock rather than a buzz."},"FRUITY PEBBLES":{type:"hybrid",thc:"18–26%",lineage:"Green Ribbon × Granddaddy Purple × Tahoe Alien",effects:["Uplifting","Giggly","Relaxed"],flavour:"berry, sweet cereal, tropical",blurb:"The cereal-shop classic: bright and chatty up top while the body quietly lets go. The most balanced daytime-leaning hybrid on this card."},GLITTERBOMB:{type:"indica",thc:"21–26%",lineage:"Grape Gas × OG Kush Breath",effects:["Giggly","Deep relaxation","Appetite"],flavour:"grape, fuel, blueberry",blurb:"Resin-coated and loud. The first ten minutes are social and giggly, after that it is a slow, syrupy body high. Heavy hitter for experienced smokers."},KILIMANJARO:{type:"sativa",thc:"15–20%",lineage:"Pure African landrace — Kenyan slopes of Mt. Kilimanjaro",effects:["Clear-headed","Energetic","Creative"],flavour:"citrus, sweet herb, pepper",blurb:"Untouched landrace sativa, known locally as “elephant killer”. Fast, bright and functional — the one to take before a walk through town."},"CALI KUSH":{type:"indica",thc:"18–24%",lineage:"OG Kush × Afghani indica lineage",effects:["Calm","Clear-headed","Munchies"],flavour:"earthy, pine, citrus fuel",blurb:"The classic Kush backbone: a warm pressure behind the eyes, no racing thoughts, and a serious appetite. Solid all-rounder for the evening."},AMNESIA:{type:"sativa",thc:"19–24%",lineage:"Dutch Haze × Asian & Jamaican lines (Amnesia core cut)",effects:["Cerebral","Talkative","Energetic"],flavour:"lemon, citrus peel, earthy",blurb:"The Amsterdam benchmark. A soaring, head-first high that keeps you moving and talking — and famously makes you forget where you put your lighter."},"ORGANIC GREEN":{type:"sativa",thc:"Ask the counter",lineage:"House selection — organically grown green",effects:["Mild uplift","Clear","Easy on the throat"],flavour:"fresh green, grass, sweet herb",blurb:"Our organic house green: grown without mineral feed, gently dried. Softer in potency than the hazes, which makes it a good first joint of the day."},ZENSATION:{type:"indica",thc:"20–24%",lineage:"Selected premium indica × stable white strain",effects:["Dreamy","Calm","Body-centred"],flavour:"sweet fruit, herbal, earthy",blurb:"Quietly strong. Almost no raciness — a warm, dreamy weight that makes films better and conversations slower."},"ORANGE GLUE":{type:"hybrid",thc:"20–25%",lineage:"Citrus (Orange Bud) × GG4 lineage",effects:["Euphoric","Heavy","Sticky"],flavour:"orange peel, pine, sweet gas",blurb:"Orange soda on the nose, glue on the fingers. Balanced on paper, but the GG4 side drags the body down after an hour."},"WHITE SHARK":{type:"indica",thc:"15–22%",lineage:"Great White Shark — Super Skunk × Brazilian × South Indian",effects:["Strong body effect","Calming","Pain relief"],flavour:"earthy, skunky, sweet",blurb:"A 1997 Cannabis Cup winner: dense, pale buds with a heavy, medicinal body effect. Less heady than its White-family cousins."},"LAVA CAKE":{thc:"Ask the counter",lineage:"Pressed from the Lava Cake cultivar (Thin Mint GSC × Grape Pie)",effects:["Warm body high","Cocoa-sweet","Relaxing"],flavour:"cacao, grape, roasted nut",blurb:"Soft, oily plate that melts under a flame. Sweet chocolate on the inhale, a slow warming body high after. Our trophy holder for a reason."},"24K":{thc:"Ask the counter",lineage:"Golden blonde sieve, finely pressed",effects:["Clear","Uplifting","Cerebral"],flavour:"citrus, liquorice, spice",blurb:"The gold-coloured grade: fine trichome heads with almost no plant material, so the high stays light and clear instead of heavy."},ROYAL:{thc:"Ask the counter",lineage:"Royal grade — first sieve of the harvest",effects:["Full","Warm","Balanced"],flavour:"spice, leather, dark honey",blurb:"The first pass over the harvest, before anything else is touched. Richer and darker than the blonde grades, with a full, rounded smoke."},"MORROCAN DREAM":{thc:"Ask the counter",lineage:"Moroccan import, traditionally sieved",effects:["Soft","Even","Social"],flavour:"sweet earth, mint, tobacco leaf",blurb:"Classic Moroccan: pliable, sandy-brown and easy to crumble. The taste of every coffeeshop in this city for the last forty years."},"CHOCO FUDGE":{thc:"Ask the counter",lineage:"Dark, soft pressed plate",effects:["Deep","Slow","Heavy"],flavour:"cocoa, coffee, dark earth",blurb:"Dark and sticky, almost fudge-like to the touch. Burns slow and heavy — a little goes a long way in a joint."},"SUPER POLM":{thc:"Ask the counter",lineage:"Classic Dutch polm — hand-rubbed Moroccan",effects:["Smooth","Mellow","Everyday"],flavour:"earthy, herbal, hay",blurb:"The workhorse of the card: hand-rubbed, soft and forgiving. Easy to roll with, easy to smoke, and steady from start to finish."},"GOLDEN MOON":{thc:"Ask the counter",lineage:"Baked in-house, 0.5 g of cannabis per piece",effects:["Body high","Long lasting","Sleepy"],flavour:"Pandan, Coconut Milk, White Chocolate",blurb:"Our strongest baked item. It creeps in after 45–90 minutes and stays for hours — far longer than a joint, and much harder to judge."},"PASTRY COOKIES":{thc:"Ask the counter",lineage:"Baked in-house, 0.5 g of cannabis per piece",effects:["Gentle","Warm","Relaxing"],flavour:"butter, vanilla, light cannabis",blurb:"A soft butter cookie with a mild, friendly dose. The easiest way in if you have never eaten cannabis before."},BROWNIE:{thc:"Ask the counter",lineage:"Baked in-house, 0.5 g of cannabis per piece",effects:["Heavy","Relaxing","Long lasting"],flavour:"dark chocolate, cocoa, earthy",blurb:"Dense, fudgy and the classic for a reason. The cocoa hides the taste of the cannabis almost completely — which is exactly why you should not take a second one too soon."},"PURE JOINT":{thc:"Ask the counter",lineage:"Pure flower, rolled in-house — no tobacco",effects:["Full flavour","Clean high","No nicotine"],flavour:"as the strain",blurb:"Rolled with flower only. Nothing is blended in, so what you taste is exactly what is in the jar behind the counter."},"CHOCO FUDGE JOINT":{thc:"Ask the counter",lineage:"Choco Fudge hash, rolled in-house",effects:["Smooth","Warm","Mellow"],flavour:"cocoa, coffee, dark earth",blurb:"A pre-rolled with our Choco Fudge plate instead of flower. Slower to light, softer in the throat, deeper in the body."},"KUSH JOINT":{thc:"Ask the counter",lineage:"Kush flower, rolled in-house",effects:["Calm","Body-centred","Munchies"],flavour:"earthy, pine, citrus",blurb:"The Kush profile in a ready-made: warm, round and reliable. No surprises, nothing sharp."},"AMNESIA JOINT":{thc:"Ask the counter",lineage:"Amnesia sativa, rolled in-house",effects:["Cerebral","Social","Energetic"],flavour:"lemon, citrus, earthy",blurb:"The Amsterdam sativa, rolled for you. Bright and talkative — the one to share at the start of the night rather than the end."},"SUPER POLM JOINT":{thc:"Ask the counter",lineage:"Super Polm hash, rolled in-house",effects:["Mellow","Even","Everyday"],flavour:"earthy, herbal, classic polm",blurb:"Our cheapest way to smoke hash properly: the classic polm roll-up, ready to go."},"ZENSATION JOINT":{thc:"Ask the counter",lineage:"Zensation indica, rolled in-house",effects:["Dreamy","Calm","Sleepy"],flavour:"sweet fruit, herbal",blurb:"Zensation pre-rolled: soft, sweet and quietly heavy. The last joint of the night, not the first."}},sc={flower:{thc:"Ask the counter",lineage:"House selection",blurb:"Ask the counter for the genetics and the current strength of this batch."},hash:{thc:"Ask the counter",lineage:"Sieved and pressed resin",blurb:"Quality, texture and strength differ per block — ask the counter what is in today."},edible:{thc:"Ask the counter",lineage:"Baked, cannabis-infused",blurb:"Give it 60–90 minutes before deciding you need more."},joint:{thc:"Ask the counter",lineage:"Rolled in-house",blurb:"Ask the counter what went into this one."}},wp={flower:"Cultivar data is indicative — potency differs per harvest and per batch. Ask the counter for the current percentage.",hash:"Hash is graded on sieve and texture, not on a fixed percentage. Ask the counter to show you the block before you buy.",edible:"Start with one piece and wait at least 60–90 minutes. Edibles last far longer than a joint.",joint:"Rolled in-house. Pure joints contain no tobacco."},kp=i=>/HASH/.test(i)?"hash":/(EDIBLE|SNACK|SWEET|CAKE)/.test(i)?"edible":/(JOINT|PRE-ROLL|PREROLL)/.test(i)?"joint":"flower",Sp={flower:0,hash:1,edible:2,joint:3},jp=i=>String(i).split("").reduce((m,u)=>m+u.charCodeAt(0),0)%97/23;function Ep(i,m){const u=lc(m&&m.name);if(!u)return null;const d=kp(lc(i)),x=u.replace(/\s+(JOINT|PRE-ROLL)(\s|$)/,"").trim(),N=ac[u]||ac[x]||null,S=xp[String(m&&m.dot||"").toLowerCase()]||null,R=N&&N.type||S||"hybrid",b=d==="hash"||d==="edible"?d:R,L=oc[b]||oc.hybrid,f=sc[d]||sc.flower;return{kind:d,form:Sp[d]??0,classKey:b,classLabel:L.label,tint:L.tint,accent:L.accent,seed:jp(u),thc:N&&N.thc||f.thc,lineage:N&&N.lineage||f.lineage,effects:N&&N.effects||[],flavour:N&&N.flavour||"",blurb:N&&N.blurb||f.blurb,note:wp[d]}}const Cp="attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }",Np=`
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
`;function ic(i,m,u){const d=i.createShader(m);return d?(i.shaderSource(d,u),i.compileShader(d),i.getShaderParameter(d,i.COMPILE_STATUS)?d:(console.warn("[rook] shader:",i.getShaderInfoLog(d)),null)):null}function bp(i){const m=[["webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!1,depth:!1,stencil:!1}],["webgl",{alpha:!0}],["experimental-webgl",{alpha:!0}]];for(const[u,d]of m){let x=null;try{x=i.getContext(u,d)}catch{}if(x&&!x.isContextLost())return x}return null}const uc=.63,cc=.475;function Lp({active:i=!0,intensity:m=1,calm:u=!1,perf:d}){const x=O.useRef(null),[N,S]=O.useState(0),R=O.useRef(0),b=O.useRef({intensity:m,calm:u,perf:d});return b.current={intensity:m,calm:u,perf:d},O.useEffect(()=>{if(!i)return;const L=x.current;if(!L)return;const f=bp(L);if(!f){R.current<3&&(R.current+=1,S(h=>h+1));return}R.current=0;const T=ic(f,f.VERTEX_SHADER,Cp),E=ic(f,f.FRAGMENT_SHADER,Np);if(!T||!E)return;const _=f.createProgram();if(f.attachShader(_,T),f.attachShader(_,E),f.linkProgram(_),!f.getProgramParameter(_,f.LINK_STATUS)){console.warn("[rook] link:",f.getProgramInfoLog(_));return}f.useProgram(_);const le=f.createBuffer();f.bindBuffer(f.ARRAY_BUFFER,le),f.bufferData(f.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),f.STATIC_DRAW);const G=f.getAttribLocation(_,"a_pos");f.enableVertexAttribArray(G),f.vertexAttribPointer(G,2,f.FLOAT,!1,0,0);const V=f.getUniformLocation(_,"uRes"),ve=f.getUniformLocation(_,"uOrigin"),A=f.getUniformLocation(_,"uTime"),we=f.getUniformLocation(_,"uInt"),de=()=>{const h=b.current.perf||{},c=Math.min(window.devicePixelRatio||1,1.5)*(h.smokeDpr??.68),v=Math.max(2,Math.round(window.innerWidth*c)),j=Math.max(2,Math.round(window.innerHeight*c));(L.width!==v||L.height!==j)&&(L.width=v,L.height=j,f.viewport(0,0,v,j))};de();let $=uc,oe=cc,ue=!1,Z=1;const he=()=>{const h=document.querySelector(".illus img");if(ue=!1,h){const v=h.getBoundingClientRect();if(v.width>1&&v.height>1){const j=v.left+uc*v.width,I=v.bottom-cc*v.height;$=j/window.innerWidth,oe=1-I/window.innerHeight,ue=!0}}const c=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--joint-smoke")||"1");Z=Number.isFinite(c)?c:1};he();const ye=window.matchMedia("(prefers-reduced-motion: reduce)").matches||u,J=performance.now(),fe=qr((b.current.perf||{}).maxFps??45);let ne=0;const me=h=>{de(),ue&&f.uniform2f(ve,$,oe),f.uniform2f(V,L.width,L.height),f.uniform1f(A,ye?8:(h-J)/1e3),f.uniform1f(we,Math.max(0,(ue?1:0)*Z*b.current.intensity)),f.drawArrays(f.TRIANGLES,0,3)},ge=h=>{fe(h)&&me(h),ne=requestAnimationFrame(ge)};ye?me(J):ne=requestAnimationFrame(ge);const xe=h=>{h.preventDefault(),cancelAnimationFrame(ne),ne=0},se=()=>S(h=>h+1);L.addEventListener("webglcontextlost",xe),L.addEventListener("webglcontextrestored",se);const B=()=>{document.hidden?(cancelAnimationFrame(ne),ne=0):(he(),!ye&&!ne&&(ne=requestAnimationFrame(ge)))},P=()=>{de(),he(),ye&&me(performance.now())},M=setInterval(he,300);return document.addEventListener("visibilitychange",B),window.addEventListener("resize",P),document.addEventListener("scroll",he,!0),()=>{cancelAnimationFrame(ne),clearInterval(M),document.removeEventListener("visibilitychange",B),window.removeEventListener("resize",P),document.removeEventListener("scroll",he,!0),L.removeEventListener("webglcontextlost",xe),L.removeEventListener("webglcontextrestored",se),f.isContextLost()||(f.deleteBuffer(le),f.deleteShader(T),f.deleteShader(E),f.deleteProgram(_))}},[N,i]),i?a.jsx("canvas",{ref:x,className:"jsm-canvas","aria-hidden":"true"},N):null}function Rp({src:i}){const[m,u]=O.useState(i?"loading":"off"),d=O.useRef(null),x=O.useRef(null);return O.useEffect(()=>{u(i?"loading":"off");const N=d.current;N&&N.complete&&N.naturalWidth>0&&u("ok")},[i]),O.useLayoutEffect(()=>{const N=x.current;if(!N)return;const S=N.closest(".board")||N.parentElement;if(!S)return;const R=()=>{const f=S.getBoundingClientRect(),T=N.closest(".app"),E=T?T.getBoundingClientRect().bottom:window.innerHeight,_=Math.max(0,Math.ceil(E-f.bottom-2));N.style.setProperty("--illus-drop",`${_}px`)};R();const b=new ResizeObserver(R);try{b.observe(S),b.observe(document.documentElement)}catch{}window.addEventListener("resize",R);const L=setTimeout(R,120);return()=>{clearTimeout(L),b.disconnect(),window.removeEventListener("resize",R)}},[i,m]),!i||m==="error"?null:a.jsx("div",{ref:x,className:`illus ${m==="ok"?"on":""}`,"aria-hidden":"true",children:a.jsxs("div",{className:"iwrap",children:[a.jsx("img",{ref:d,src:i,alt:"",onLoad:()=>u("ok"),onError:()=>u("error")}),a.jsx("span",{className:"jtip"})]})})}const Tp=[[200,120],[165,165],[235,165],[140,225],[200,225],[260,225],[112,290],[165,290],[235,290],[288,290],[92,355],[150,355],[210,355],[270,355],[320,355],[135,405],[200,405],[265,405]],Ap=Array.from({length:26},(i,m)=>({i:m,dur:4.6+m%7*.55,begin:-(m*.37),kind:m%4}));function Pp({x:i,y:m,s:u=1}){return a.jsx("g",{transform:`translate(${i} ${m}) scale(${u})`,children:a.jsx("path",{className:"xmas-tree-star",d:"M0,-13 L3.8,-4 L13,-4 L5.5,2 L8.4,11 L0,6 L-8.4,11 L-5.5,2 L-13,-4 L-3.8,-4 Z"})})}function _p({calm:i}){return a.jsxs("svg",{className:`xmas-tree-svg ${i?"calm":""}`,viewBox:"0 0 400 520",role:"img","aria-label":"Geanimeerde kerstboom",children:[a.jsxs("defs",{children:[a.jsxs("linearGradient",{id:"xmasTreeGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[a.jsx("stop",{offset:"0",stopColor:"#4aaa5a"}),a.jsx("stop",{offset:"0.55",stopColor:"#1d7038"}),a.jsx("stop",{offset:"1",stopColor:"#0a3d20"})]}),a.jsxs("radialGradient",{id:"xmasTreeSpark",children:[a.jsx("stop",{offset:"0",stopColor:"#ffffff",stopOpacity:"1"}),a.jsx("stop",{offset:"0.25",stopColor:"#bfe9ff",stopOpacity:"0.65"}),a.jsx("stop",{offset:"1",stopColor:"#7fd0ff",stopOpacity:"0"})]}),a.jsx("path",{id:"xmasTreePath",d:"M200,52 L120,215 L152,215 L82,330 L118,330 L52,430 L348,430 L282,330 L318,330 L248,215 L280,215 Z"})]}),a.jsx("ellipse",{className:"xmas-tree-ground",cx:"200",cy:"482",rx:"150",ry:"14"}),a.jsx("path",{className:"xmas-tree-trunk",d:"M176,426 L224,426 L232,478 L168,478 Z"}),a.jsx("path",{className:"tree-tier t1",pathLength:"1",d:"M200,55 L120,215 L280,215 Z"}),a.jsx("path",{className:"tree-tier t2",pathLength:"1",d:"M200,150 L82,330 L318,330 Z"}),a.jsx("path",{className:"tree-tier t3",pathLength:"1",d:"M200,248 L52,430 L348,430 Z"}),a.jsx("path",{className:"tree-edge e1",pathLength:"1",d:"M200,55 L120,215 L280,215 Z"}),a.jsx("path",{className:"tree-edge e2",pathLength:"1",d:"M200,150 L82,330 L318,330 Z"}),a.jsx("path",{className:"tree-edge e3",pathLength:"1",d:"M200,248 L52,430 L348,430 Z"}),Tp.map(([m,u],d)=>a.jsx("circle",{className:`xmas-tree-orn o${d%4}`,cx:m,cy:u,r:d%3===0?5:3.8,style:{animationDelay:`${1.4+d*.07}s`}},d)),a.jsx("circle",{className:"xmas-tree-star-glow",cx:"200",cy:"48",r:"26",fill:"url(#xmasTreeSpark)"}),a.jsx(Pp,{x:200,y:48,s:1.7}),a.jsx("g",{className:"xmas-tree-particles",children:Ap.map(({i:m,dur:u,begin:d,kind:x})=>x===0?a.jsxs("circle",{className:"xmas-tree-particle",r:m%3===0?3:2,children:[!i&&a.jsx("animateMotion",{dur:`${u}s`,begin:`${d}s`,repeatCount:"indefinite",rotate:"auto",children:a.jsx("mpath",{href:"#xmasTreePath"})}),i&&a.jsx("animate",{attributeName:"opacity",values:"0.35;0.9;0.35",dur:"3s",repeatCount:"indefinite"})]},m):a.jsxs("path",{className:`xmas-tree-particle p${x}`,d:"M0,-2.6 L0.8,-0.8 L2.6,0 L0.8,0.8 L0,2.6 L-0.8,0.8 L-2.6,0 L-0.8,-0.8 Z",children:[!i&&a.jsx("animateMotion",{dur:`${u}s`,begin:`${d}s`,repeatCount:"indefinite",rotate:"auto",children:a.jsx("mpath",{href:"#xmasTreePath"})}),i&&a.jsx("animate",{attributeName:"opacity",values:"0.35;0.9;0.35",dur:"3s",repeatCount:"indefinite"})]},m))}),a.jsx("circle",{className:"xmas-tree-halo",cx:"200",cy:"250",r:"120",fill:"url(#xmasTreeSpark)"})]})}function Mp({calm:i=!1}){const m=O.useRef(null);return O.useLayoutEffect(()=>{const u=m.current;if(!u)return;const d=u.closest(".board")||u.parentElement;if(!d)return;const x=()=>{const R=d.getBoundingClientRect(),b=u.closest(".app"),L=b?b.getBoundingClientRect().bottom:window.innerHeight;u.style.setProperty("--illus-drop",`${Math.max(0,Math.ceil(L-R.bottom-2))}px`)};x();const N=new ResizeObserver(x);try{N.observe(d),N.observe(document.documentElement)}catch{}window.addEventListener("resize",x);const S=setTimeout(x,120);return()=>{clearTimeout(S),N.disconnect(),window.removeEventListener("resize",x)}},[]),a.jsx("div",{ref:m,className:"illus xmas-tree on","aria-hidden":"true",children:a.jsx("div",{className:"iwrap",children:a.jsx(_p,{calm:i})})})}const Ip=""+new URL("hand-joint-B_vVDopG.png",import.meta.url).href,Fp=""+new URL("qr-review-DxH8VmVQ.jpg",import.meta.url).href,dc=20,fc={"hand-joint.png":Ip,"qr-review.jpg":Fp},pc={neon:{c1:"rgba(206, 255, 100, 0.98)",c2:"rgba(158, 224, 44, 0.96)",glow:"rgba(140, 235, 30, 0.5)",txt:"#0a0f05"},wit:{c1:"rgba(247, 252, 239, 0.98)",c2:"rgba(214, 226, 203, 0.96)",glow:"rgba(255, 255, 255, 0.4)",txt:"#0a0f05"},rood:{c1:"rgba(255, 122, 122, 0.98)",c2:"rgba(230, 69, 57, 0.96)",glow:"rgba(255, 90, 80, 0.55)",txt:"#fff2ef"},oranje:{c1:"rgba(255, 196, 107, 0.98)",c2:"rgba(246, 131, 44, 0.96)",glow:"rgba(255, 170, 60, 0.55)",txt:"#2b1503"},blauw:{c1:"rgba(126, 200, 255, 0.98)",c2:"rgba(47, 155, 255, 0.96)",glow:"rgba(80, 180, 255, 0.55)",txt:"#04203a"},paars:{c1:"rgba(211, 178, 255, 0.98)",c2:"rgba(154, 91, 255, 0.96)",glow:"rgba(170, 110, 255, 0.55)",txt:"#180338"}};function Op(){const[i,m]=O.useState(null),[u,d]=O.useState(Tf),[x,N]=O.useState(Pf),[S,R]=O.useState(()=>{try{return parseInt(localStorage.getItem("hd.card")||"0",10)===1?1:0}catch{return 0}}),[b,L]=O.useState(!1),[f,T]=O.useState("cards"),[E,_]=O.useState(!1),[le,G]=O.useState(null),V=O.useRef(!1);V.current=b;const ve=O.useRef(!1);ve.current=b;const[A,we]=O.useState(!1),[de,$]=O.useState(!1),[oe,ue]=O.useState(0),[Z,he]=O.useState(()=>window.innerWidth/Math.max(1,window.innerHeight)),ye=O.useRef(null),[J,fe]=O.useState(1),[ne,me]=O.useState(0),[ge,xe]=O.useState(0),se=O.useRef({n:0,t:0}),B=O.useMemo(()=>{const W=parseFloat(new URLSearchParams(window.location.search).get("rot"));return Number.isFinite(W)&&W>=0?W:null},[]);O.useEffect(()=>{let W=!0;return hc().then(ae=>{W&&m(ae)}).catch(ae=>console.error("[app] config laden mislukt",ae)),()=>{W=!1}},[]),O.useEffect(()=>{try{const W=localStorage.getItem("hd.vignette"),ae=localStorage.getItem("hd.noise"),ke=localStorage.getItem("hd.illusScale"),Ne=localStorage.getItem("hd.jointSmoke");W!=null&&document.documentElement.style.setProperty("--vignette",W),ae!=null&&document.documentElement.style.setProperty("--noise",ae),ke!=null&&document.documentElement.style.setProperty("--illus-scale",ke),Ne!=null&&document.documentElement.style.setProperty("--joint-smoke",Ne)}catch{}},[]),O.useEffect(()=>{const W=()=>he(window.innerWidth/Math.max(1,window.innerHeight));return window.addEventListener("resize",W),window.addEventListener("orientationchange",W),()=>{window.removeEventListener("resize",W),window.removeEventListener("orientationchange",W)}},[]);const P=O.useMemo(()=>i?{...i.profiles[u]||i.profiles.ipad||Object.values(i.profiles)[0],...x[u]||{},...B!==null?{rotationSeconds:B}:{}}:null,[i,u,x,B]),M=O.useMemo(()=>P?Af(P.layout||"auto",Z):"poster",[P,Z]);O.useEffect(()=>{const W=ye.current;if(!W)return;let ae=0;const ke=()=>{const ot=Array.from(W.children).filter(Me=>getComputedStyle(Me).position!=="absolute");let Mt=W.scrollHeight;ot.length&&(Mt=M==="portrait"?ot.reduce((Me,dt)=>Me+dt.scrollHeight,0)+(parseFloat(getComputedStyle(W).rowGap)||0)*(ot.length-1):Math.max(...ot.map(Me=>Me.scrollHeight)));let pn=W.clientHeight;const It=W.closest(".app");if(It&&It!==W){const Me=getComputedStyle(It);let dt=It.clientHeight-(parseFloat(Me.paddingTop)||0)-(parseFloat(Me.paddingBottom)||0);for(const Mn of It.children){if(Mn===W)continue;const mn=getComputedStyle(Mn);mn.position==="fixed"||mn.position==="absolute"||(dt-=Mn.getBoundingClientRect().height+(parseFloat(mn.marginTop)||0)+(parseFloat(mn.marginBottom)||0))}const ur=getComputedStyle(W);dt-=(parseFloat(ur.marginTop)||0)+(parseFloat(ur.marginBottom)||0),pn=Math.max(0,Math.min(dt,W.clientHeight))}if(!pn||!Mt)return;let hn=Math.min(1,Math.max(.28,pn/Mt));M==="portrait"&&Z<=1.05&&(hn=1),fe(Me=>Math.abs(Me-hn)<.005?Me:hn),me(Me=>Math.abs(Me-Mt)<1?Me:Mt)},Ne=()=>{cancelAnimationFrame(ae),ae=requestAnimationFrame(ke)};Ne();const $t=new ResizeObserver(Ne);return $t.observe(W),Array.from(W.children).forEach(ot=>$t.observe(ot)),document.fonts?.ready&&document.fonts.ready.then(Ne).catch(()=>{}),window.addEventListener("resize",Ne),()=>{$t.disconnect(),cancelAnimationFrame(ae),window.removeEventListener("resize",Ne)}},[i,S,M,Z]),O.useEffect(()=>{if(P){const W=document.documentElement;W.style.setProperty("--ts",String(P.textScale??1)),W.style.setProperty("--font",P.fontFamily||"Poppins"),W.style.setProperty("--ftr-ts",String(P.footerTextScale??1));const ae=P.hueShift??0,ke=P.saturation??1;W.style.setProperty("--hue",`${ae}deg`),W.style.setProperty("--sat",String(ke));const Ne=ae!==0||ke!==1;W.dataset.hue=Ne?"on":"off"}},[P]),O.useEffect(()=>{const W=P?$u(P.perfMode).heavyCss===!1:!1;document.documentElement.classList.toggle("perf-light",W)},[P]),O.useEffect(()=>{if(!i||!P)return;const W=P.rotationSeconds||0;if(W<=0||b)return;const ae=setInterval(()=>{R(ke=>{const Ne=ke===0?1:0;try{localStorage.setItem("hd.card",String(Ne))}catch{}return Ne})},W*1e3);return()=>clearInterval(ae)},[i,P,b,oe]),O.useEffect(()=>{},[]),O.useEffect(()=>{let W;const ae=()=>{we(!1),clearTimeout(W),W=setTimeout(()=>we(!0),7e3)};ae();const ke=["pointermove","pointerdown","keydown","wheel"];return ke.forEach(Ne=>window.addEventListener(Ne,ae,{passive:!0})),()=>{ke.forEach(Ne=>window.removeEventListener(Ne,ae)),clearTimeout(W)}},[]),O.useEffect(()=>{const W='button, a, input, select, textarea, label, code, [role="button"]';let ae;const ke=Ne=>{if(ve.current)return;const $t=Ne.target instanceof Element?Ne.target:null;if($t&&$t.closest(W))return;const ot=performance.now();if(ot-se.current.t>1400&&(se.current.n=0),se.current.t=ot,se.current.n+=1,clearTimeout(ae),se.current.n>=dc){se.current.n=0,xe(0),$(!0),_(!0);return}xe(se.current.n),ae=setTimeout(()=>{se.current.n=0,xe(0)},1400)};return window.addEventListener("pointerdown",ke),()=>{window.removeEventListener("pointerdown",ke),clearTimeout(ae)}},[]),O.useEffect(()=>{let W=null;const ae=async()=>{try{!W&&navigator.wakeLock&&(W=await navigator.wakeLock.request("screen"))}catch{}};ae();const ke=()=>{!document.hidden&&!W&&ae()};return document.addEventListener("visibilitychange",ke),()=>{document.removeEventListener("visibilitychange",ke);try{W?.release()}catch{}}},[]);const h=O.useCallback(W=>{R(W);try{localStorage.setItem("hd.card",String(W))}catch{}ue(ae=>ae+1)},[]),c=O.useCallback(W=>{d(W);try{localStorage.setItem("hd.device",W)}catch{}},[]),v=O.useCallback(W=>{N(ae=>{const ke={...ae,[u]:{...ae[u]||{},...W}};return Hu(ke),ke})},[u]);O.useCallback(()=>{N(W=>{const ae={...W};return delete ae[u],Hu(ae),ae})},[u]);const j=O.useCallback((W,ae)=>{const ke=Ep(ae.name,W);ke&&G({info:ke,item:W,sectionName:ae.name,unit:ae.unit||"",weights:Array.isArray(ae.weights)?ae.weights:[]})},[]),I=O.useCallback(()=>G(null),[]);O.useEffect(()=>{P&&P.showProductInfo===!1&&G(null)},[P]);const H=O.useCallback(()=>{if(document.fullscreenElement||document.webkitFullscreenElement)(document.exitFullscreen||document.webkitExitFullscreen)?.call(document);else{const W=document.documentElement;(W.requestFullscreen||W.webkitRequestFullscreen)?.call(W)?.catch?.(()=>{})}},[]);if(O.useEffect(()=>{const W=ae=>{if(!de||ae.target&&/INPUT|SELECT|TEXTAREA/.test(ae.target.tagName||""))return;const ke=(ae.key||"").toLowerCase();ke==="s"&&_(Ne=>!Ne),ke==="m"&&(T("cards"),L(Ne=>!Ne)),ke==="f"&&H(),(ke==="arrowleft"||ke==="arrowright")&&h(1-S),ke==="escape"&&L(!1)};return window.addEventListener("keydown",W),()=>window.removeEventListener("keydown",W)},[S,h,H,de]),O.useEffect(()=>{i&&(document.title=`Happy Days Coffeeshop — ${i.cards[S]?.label||"Menu"}`)},[i,S]),!i||!P)return a.jsx("div",{className:"splash",children:a.jsx(Ju,{})});const re=i.cards[S]||i.cards[0],ce=re.type==="drinks",Ce=P.background==="particles"?1:0,Ve=P.showIllustration!==!1&&M==="poster",Nt=(ce?i.illustrations?.drinks:i.illustrations?.weed)||"",Kr=Nt?fc[Nt]||new URL(Nt,document.baseURI).href:"",Gt=i.illustrations?.qr||"",Rn=Gt?fc[Gt]||new URL(Gt,document.baseURI).href:"",Pt=!!P.calm,Qr=P.showMenuButton!==!1,or=P.showProductInfo!==!1,Tn=P.liquidGlass!==!1,An=(P.menuButtonLabel||"").trim(),fn=typeof P.menuButtonSize=="number"&&P.menuButtonSize>0?P.menuButtonSize:1,yt=pc[P.menuButtonColor]||pc.neon,ar=P.menuFx!==!1,Yr=typeof P.qrScale=="number"&&P.qrScale>0?P.qrScale:1,Pn=String(P.qrTitle||"").trim(),Xr=P.fxGlow??1,sr=P.smokeIntensity??1,_n=P.clouds||"off",_t=P.theme==="kerst",ir=_t&&!ce&&(Nt==="hand-joint.png"||!Nt),ct=$u(P.perfMode);return a.jsxs(a.Fragment,{children:[a.jsx(Ff,{mode:Ce,speed:P.bgSpeed??1,gain:P.bgGain??1,perf:ct}),_n!=="off"&&a.jsx(Uf,{mode:_n,speed:P.cloudSpeed??1,density:P.cloudDensity??1,tint:P.cloudTint||"#8fe07a",calm:Pt,perf:ct}),a.jsx("div",{className:"fx-vignette","aria-hidden":"true"}),a.jsx("div",{className:"fx-noise","aria-hidden":"true"}),a.jsx(Lp,{active:Ve&&!ir,intensity:sr,calm:Pt,perf:ct}),a.jsxs("div",{className:`app fx-${M} ${Z>1.05?"orient-land":"orient-port"} ${_t?"theme-xmas":""} ${Tn?"liquid-glass":""}`,children:[ar&&(!Tn||M==="portrait")&&a.jsx(Qf,{glow:Xr,calm:Pt,perf:ct}),Tn&&M!=="portrait"&&a.jsx(Zf,{boardKey:`${re.id}-${M}`,perf:ct}),a.jsx($f,{active:_t,calm:Pt,weight:P.xmasWeight??1,perf:ct}),a.jsxs("header",{className:`hdr ${re.headerLayout==="centered"?"hdr-centered":""}`,children:[a.jsx(Ju,{xmas:_t,onLongPress:()=>_(!0)}),re.headerLayout==="centered"&&a.jsx(ec,{footer:re.footer!==void 0?re.footer:i.footer,stacked:!0}),a.jsxs("div",{className:"qr-wrap",style:{"--qr-scale":String(Yr)},children:[Pn?a.jsx("span",{className:"qr-title",children:Pn}):null,a.jsx("div",{className:"qr-slot",title:"QR-code voor review (bestandsnaam in menu.json → illustrations.qr)",children:Rn?a.jsx("img",{className:"qr-img",src:Rn,alt:Pn||"Review QR-code"}):a.jsx("span",{className:"qr-ph",children:"QR"})}),a.jsx("span",{className:"qr-label",children:i.illustrations?.qrText||"SHARE YOUR EXPERIENCE"})]}),re.headerLayout!=="centered"&&re.legend&&i.legend&&a.jsx(op,{legend:i.legend})]}),a.jsxs("main",{className:`board card-fade ${ce?"board-drinks":""}`,ref:ye,"data-fit":J<.999?J.toFixed(3):"1",style:J<.999?M==="portrait"?{transform:`scale(${J})`,transformOrigin:"top center",height:ne?`${Math.round(ne*J)}px`:void 0}:{transform:`scale(${J})`,transformOrigin:"top left",width:`${100/J}%`}:void 0,children:[a.jsx(lp,{card:re,layout:M,onOpenProduct:ce||!or?void 0:j}),Ve&&(ir?a.jsx(Mp,{calm:Pt}):a.jsx(Rp,{src:Kr,intensity:sr,calm:Pt}))]},`${re.id}-${M}`),re.headerLayout!=="centered"&&a.jsx(ec,{footer:re.footer!==void 0?re.footer:i.footer}),a.jsx(sp,{hidden:!de||A,cards:i.cards,cardIdx:S,onSelect:h,layout:M,onCycleLayout:()=>{const W=["poster","board","portrait"];v({layout:W[(W.indexOf(M)+1)%W.length]}),ue(ae=>ae+1)},bgMode:Ce,onToggleBg:()=>v({background:Ce?"smoke":"particles"}),onFullscreen:H,onSettings:()=>_(!0),onMaker:()=>L(!0)}),Qr&&a.jsx("button",{type:"button",className:"show-menu-btn",style:{"--smb1":yt.c1,"--smb2":yt.c2,"--smb-glow":yt.glow,"--smb-txt":yt.txt,"--smb-size":String(fn)},onClick:()=>h((S+1)%Math.max(1,i.cards.length)),children:i.cards.length>1?a.jsxs(a.Fragment,{children:[a.jsx("span",{className:"smb-arrow","aria-hidden":"true",children:"›"}),An||(ce?"Show weed menu":"Show drinks menu")]}):An||re.label}),ge>0&&a.jsxs("div",{className:"tap-hint tap-hint-count","aria-hidden":"true",children:[a.jsx("span",{className:"tap-hint-n",children:ge}),a.jsxs("span",{className:"tap-hint-of",children:["/ ",dc]})]}),b&&a.jsx(cp,{cfg:i,setCfg:m,cardIdx:S,onSelectCard:h,onClose:()=>L(!1),initialTab:f}),a.jsx(pp,{open:E,onClose:()=>_(!1),profile:P,onPatch:v,device:u,onDevice:c}),a.jsx(yp,{data:le,onClose:I})]}),a.jsx("div",{className:"grain","aria-hidden":"true"})]})}Sf.createRoot(document.getElementById("root")).render(a.jsx(gf.StrictMode,{children:a.jsx(Op,{})}));
