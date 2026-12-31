var pd=Object.defineProperty;var hd=(a,u,s)=>u in a?pd(a,u,{enumerable:!0,configurable:!0,writable:!0,value:s}):a[u]=s;var I=(a,u,s)=>hd(a,typeof u!="symbol"?u+"":u,s);(function(){const u=document.createElement("link").relList;if(u&&u.supports&&u.supports("modulepreload"))return;for(const m of document.querySelectorAll('link[rel="modulepreload"]'))c(m);new MutationObserver(m=>{for(const E of m)if(E.type==="childList")for(const w of E.addedNodes)w.tagName==="LINK"&&w.rel==="modulepreload"&&c(w)}).observe(document,{childList:!0,subtree:!0});function s(m){const E={};return m.integrity&&(E.integrity=m.integrity),m.referrerPolicy&&(E.referrerPolicy=m.referrerPolicy),m.crossOrigin==="use-credentials"?E.credentials="include":m.crossOrigin==="anonymous"?E.credentials="omit":E.credentials="same-origin",E}function c(m){if(m.ep)return;m.ep=!0;const E=s(m);fetch(m.href,E)}})();function md(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}var bi={exports:{}},br={},Di={exports:{}},ce={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zu;function gd(){if(zu)return ce;zu=1;var a=Symbol.for("react.element"),u=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),E=Symbol.for("react.provider"),w=Symbol.for("react.context"),C=Symbol.for("react.forward_ref"),N=Symbol.for("react.suspense"),A=Symbol.for("react.memo"),d=Symbol.for("react.lazy"),k=Symbol.iterator;function L(p){return p===null||typeof p!="object"?null:(p=k&&p[k]||p["@@iterator"],typeof p=="function"?p:null)}var j={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},X=Object.assign,H={};function q(p,S,U){this.props=p,this.context=S,this.refs=H,this.updater=U||j}q.prototype.isReactComponent={},q.prototype.setState=function(p,S){if(typeof p!="object"&&typeof p!="function"&&p!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,p,S,"setState")},q.prototype.forceUpdate=function(p){this.updater.enqueueForceUpdate(this,p,"forceUpdate")};function Ee(){}Ee.prototype=q.prototype;function ye(p,S,U){this.props=p,this.context=S,this.refs=H,this.updater=U||j}var b=ye.prototype=new Ee;b.constructor=ye,X(b,q.prototype),b.isPureReactComponent=!0;var ne=Array.isArray,Se=Object.prototype.hasOwnProperty,re={current:null},le={key:!0,ref:!0,__self:!0,__source:!0};function Q(p,S,U){var G,ee={},de=null,we=null;if(S!=null)for(G in S.ref!==void 0&&(we=S.ref),S.key!==void 0&&(de=""+S.key),S)Se.call(S,G)&&!le.hasOwnProperty(G)&&(ee[G]=S[G]);var me=arguments.length-2;if(me===1)ee.children=U;else if(1<me){for(var ke=Array(me),be=0;be<me;be++)ke[be]=arguments[be+2];ee.children=ke}if(p&&p.defaultProps)for(G in me=p.defaultProps,me)ee[G]===void 0&&(ee[G]=me[G]);return{$$typeof:a,type:p,key:de,ref:we,props:ee,_owner:re.current}}function se(p,S){return{$$typeof:a,type:p.type,key:S,ref:p.ref,props:p.props,_owner:p._owner}}function ve(p){return typeof p=="object"&&p!==null&&p.$$typeof===a}function Le(p){var S={"=":"=0",":":"=2"};return"$"+p.replace(/[=:]/g,function(U){return S[U]})}var ae=/\/+/g;function oe(p,S){return typeof p=="object"&&p!==null&&p.key!=null?Le(""+p.key):S.toString(36)}function fe(p,S,U,G,ee){var de=typeof p;(de==="undefined"||de==="boolean")&&(p=null);var we=!1;if(p===null)we=!0;else switch(de){case"string":case"number":we=!0;break;case"object":switch(p.$$typeof){case a:case u:we=!0}}if(we)return we=p,ee=ee(we),p=G===""?"."+oe(we,0):G,ne(ee)?(U="",p!=null&&(U=p.replace(ae,"$&/")+"/"),fe(ee,S,U,"",function(be){return be})):ee!=null&&(ve(ee)&&(ee=se(ee,U+(!ee.key||we&&we.key===ee.key?"":(""+ee.key).replace(ae,"$&/")+"/")+p)),S.push(ee)),1;if(we=0,G=G===""?".":G+":",ne(p))for(var me=0;me<p.length;me++){de=p[me];var ke=G+oe(de,me);we+=fe(de,S,U,ke,ee)}else if(ke=L(p),typeof ke=="function")for(p=ke.call(p),me=0;!(de=p.next()).done;)de=de.value,ke=G+oe(de,me++),we+=fe(de,S,U,ke,ee);else if(de==="object")throw S=String(p),Error("Objects are not valid as a React child (found: "+(S==="[object Object]"?"object with keys {"+Object.keys(p).join(", ")+"}":S)+"). If you meant to render a collection of children, use an array instead.");return we}function pe(p,S,U){if(p==null)return p;var G=[],ee=0;return fe(p,G,"","",function(de){return S.call(U,de,ee++)}),G}function ue(p){if(p._status===-1){var S=p._result;S=S(),S.then(function(U){(p._status===0||p._status===-1)&&(p._status=1,p._result=U)},function(U){(p._status===0||p._status===-1)&&(p._status=2,p._result=U)}),p._status===-1&&(p._status=0,p._result=S)}if(p._status===1)return p._result.default;throw p._result}var ie={current:null},O={transition:null},B={ReactCurrentDispatcher:ie,ReactCurrentBatchConfig:O,ReactCurrentOwner:re};function M(){throw Error("act(...) is not supported in production builds of React.")}return ce.Children={map:pe,forEach:function(p,S,U){pe(p,function(){S.apply(this,arguments)},U)},count:function(p){var S=0;return pe(p,function(){S++}),S},toArray:function(p){return pe(p,function(S){return S})||[]},only:function(p){if(!ve(p))throw Error("React.Children.only expected to receive a single React element child.");return p}},ce.Component=q,ce.Fragment=s,ce.Profiler=m,ce.PureComponent=ye,ce.StrictMode=c,ce.Suspense=N,ce.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=B,ce.act=M,ce.cloneElement=function(p,S,U){if(p==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+p+".");var G=X({},p.props),ee=p.key,de=p.ref,we=p._owner;if(S!=null){if(S.ref!==void 0&&(de=S.ref,we=re.current),S.key!==void 0&&(ee=""+S.key),p.type&&p.type.defaultProps)var me=p.type.defaultProps;for(ke in S)Se.call(S,ke)&&!le.hasOwnProperty(ke)&&(G[ke]=S[ke]===void 0&&me!==void 0?me[ke]:S[ke])}var ke=arguments.length-2;if(ke===1)G.children=U;else if(1<ke){me=Array(ke);for(var be=0;be<ke;be++)me[be]=arguments[be+2];G.children=me}return{$$typeof:a,type:p.type,key:ee,ref:de,props:G,_owner:we}},ce.createContext=function(p){return p={$$typeof:w,_currentValue:p,_currentValue2:p,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},p.Provider={$$typeof:E,_context:p},p.Consumer=p},ce.createElement=Q,ce.createFactory=function(p){var S=Q.bind(null,p);return S.type=p,S},ce.createRef=function(){return{current:null}},ce.forwardRef=function(p){return{$$typeof:C,render:p}},ce.isValidElement=ve,ce.lazy=function(p){return{$$typeof:d,_payload:{_status:-1,_result:p},_init:ue}},ce.memo=function(p,S){return{$$typeof:A,type:p,compare:S===void 0?null:S}},ce.startTransition=function(p){var S=O.transition;O.transition={};try{p()}finally{O.transition=S}},ce.unstable_act=M,ce.useCallback=function(p,S){return ie.current.useCallback(p,S)},ce.useContext=function(p){return ie.current.useContext(p)},ce.useDebugValue=function(){},ce.useDeferredValue=function(p){return ie.current.useDeferredValue(p)},ce.useEffect=function(p,S){return ie.current.useEffect(p,S)},ce.useId=function(){return ie.current.useId()},ce.useImperativeHandle=function(p,S,U){return ie.current.useImperativeHandle(p,S,U)},ce.useInsertionEffect=function(p,S){return ie.current.useInsertionEffect(p,S)},ce.useLayoutEffect=function(p,S){return ie.current.useLayoutEffect(p,S)},ce.useMemo=function(p,S){return ie.current.useMemo(p,S)},ce.useReducer=function(p,S,U){return ie.current.useReducer(p,S,U)},ce.useRef=function(p){return ie.current.useRef(p)},ce.useState=function(p){return ie.current.useState(p)},ce.useSyncExternalStore=function(p,S,U){return ie.current.useSyncExternalStore(p,S,U)},ce.useTransition=function(){return ie.current.useTransition()},ce.version="18.3.1",ce}var Ou;function qi(){return Ou||(Ou=1,Di.exports=gd()),Di.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Iu;function vd(){if(Iu)return br;Iu=1;var a=qi(),u=Symbol.for("react.element"),s=Symbol.for("react.fragment"),c=Object.prototype.hasOwnProperty,m=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,E={key:!0,ref:!0,__self:!0,__source:!0};function w(C,N,A){var d,k={},L=null,j=null;A!==void 0&&(L=""+A),N.key!==void 0&&(L=""+N.key),N.ref!==void 0&&(j=N.ref);for(d in N)c.call(N,d)&&!E.hasOwnProperty(d)&&(k[d]=N[d]);if(C&&C.defaultProps)for(d in N=C.defaultProps,N)k[d]===void 0&&(k[d]=N[d]);return{$$typeof:u,type:C,key:L,ref:j,props:k,_owner:m.current}}return br.Fragment=s,br.jsx=w,br.jsxs=w,br}var Fu;function yd(){return Fu||(Fu=1,bi.exports=vd()),bi.exports}var v=yd(),F=qi();const wd=md(F);var Ko={},Ui={exports:{}},lt={},Bi={exports:{}},Wi={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bu;function xd(){return bu||(bu=1,(function(a){function u(O,B){var M=O.length;O.push(B);e:for(;0<M;){var p=M-1>>>1,S=O[p];if(0<m(S,B))O[p]=B,O[M]=S,M=p;else break e}}function s(O){return O.length===0?null:O[0]}function c(O){if(O.length===0)return null;var B=O[0],M=O.pop();if(M!==B){O[0]=M;e:for(var p=0,S=O.length,U=S>>>1;p<U;){var G=2*(p+1)-1,ee=O[G],de=G+1,we=O[de];if(0>m(ee,M))de<S&&0>m(we,ee)?(O[p]=we,O[de]=M,p=de):(O[p]=ee,O[G]=M,p=G);else if(de<S&&0>m(we,M))O[p]=we,O[de]=M,p=de;else break e}}return B}function m(O,B){var M=O.sortIndex-B.sortIndex;return M!==0?M:O.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var E=performance;a.unstable_now=function(){return E.now()}}else{var w=Date,C=w.now();a.unstable_now=function(){return w.now()-C}}var N=[],A=[],d=1,k=null,L=3,j=!1,X=!1,H=!1,q=typeof setTimeout=="function"?setTimeout:null,Ee=typeof clearTimeout=="function"?clearTimeout:null,ye=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function b(O){for(var B=s(A);B!==null;){if(B.callback===null)c(A);else if(B.startTime<=O)c(A),B.sortIndex=B.expirationTime,u(N,B);else break;B=s(A)}}function ne(O){if(H=!1,b(O),!X)if(s(N)!==null)X=!0,ue(Se);else{var B=s(A);B!==null&&ie(ne,B.startTime-O)}}function Se(O,B){X=!1,H&&(H=!1,Ee(Q),Q=-1),j=!0;var M=L;try{for(b(B),k=s(N);k!==null&&(!(k.expirationTime>B)||O&&!Le());){var p=k.callback;if(typeof p=="function"){k.callback=null,L=k.priorityLevel;var S=p(k.expirationTime<=B);B=a.unstable_now(),typeof S=="function"?k.callback=S:k===s(N)&&c(N),b(B)}else c(N);k=s(N)}if(k!==null)var U=!0;else{var G=s(A);G!==null&&ie(ne,G.startTime-B),U=!1}return U}finally{k=null,L=M,j=!1}}var re=!1,le=null,Q=-1,se=5,ve=-1;function Le(){return!(a.unstable_now()-ve<se)}function ae(){if(le!==null){var O=a.unstable_now();ve=O;var B=!0;try{B=le(!0,O)}finally{B?oe():(re=!1,le=null)}}else re=!1}var oe;if(typeof ye=="function")oe=function(){ye(ae)};else if(typeof MessageChannel<"u"){var fe=new MessageChannel,pe=fe.port2;fe.port1.onmessage=ae,oe=function(){pe.postMessage(null)}}else oe=function(){q(ae,0)};function ue(O){le=O,re||(re=!0,oe())}function ie(O,B){Q=q(function(){O(a.unstable_now())},B)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(O){O.callback=null},a.unstable_continueExecution=function(){X||j||(X=!0,ue(Se))},a.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):se=0<O?Math.floor(1e3/O):5},a.unstable_getCurrentPriorityLevel=function(){return L},a.unstable_getFirstCallbackNode=function(){return s(N)},a.unstable_next=function(O){switch(L){case 1:case 2:case 3:var B=3;break;default:B=L}var M=L;L=B;try{return O()}finally{L=M}},a.unstable_pauseExecution=function(){},a.unstable_requestPaint=function(){},a.unstable_runWithPriority=function(O,B){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var M=L;L=O;try{return B()}finally{L=M}},a.unstable_scheduleCallback=function(O,B,M){var p=a.unstable_now();switch(typeof M=="object"&&M!==null?(M=M.delay,M=typeof M=="number"&&0<M?p+M:p):M=p,O){case 1:var S=-1;break;case 2:S=250;break;case 5:S=1073741823;break;case 4:S=1e4;break;default:S=5e3}return S=M+S,O={id:d++,callback:B,priorityLevel:O,startTime:M,expirationTime:S,sortIndex:-1},M>p?(O.sortIndex=M,u(A,O),s(N)===null&&O===s(A)&&(H?(Ee(Q),Q=-1):H=!0,ie(ne,M-p))):(O.sortIndex=S,u(N,O),X||j||(X=!0,ue(Se))),O},a.unstable_shouldYield=Le,a.unstable_wrapCallback=function(O){var B=L;return function(){var M=L;L=B;try{return O.apply(this,arguments)}finally{L=M}}}})(Wi)),Wi}var Du;function Sd(){return Du||(Du=1,Bi.exports=xd()),Bi.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uu;function kd(){if(Uu)return lt;Uu=1;var a=qi(),u=Sd();function s(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var c=new Set,m={};function E(e,t){w(e,t),w(e+"Capture",t)}function w(e,t){for(m[e]=t,e=0;e<t.length;e++)c.add(t[e])}var C=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),N=Object.prototype.hasOwnProperty,A=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,d={},k={};function L(e){return N.call(k,e)?!0:N.call(d,e)?!1:A.test(e)?k[e]=!0:(d[e]=!0,!1)}function j(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function X(e,t,n,r){if(t===null||typeof t>"u"||j(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function H(e,t,n,r,o,l,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=i}var q={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){q[e]=new H(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];q[t]=new H(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){q[e]=new H(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){q[e]=new H(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){q[e]=new H(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){q[e]=new H(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){q[e]=new H(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){q[e]=new H(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){q[e]=new H(e,5,!1,e.toLowerCase(),null,!1,!1)});var Ee=/[\-:]([a-z])/g;function ye(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Ee,ye);q[t]=new H(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Ee,ye);q[t]=new H(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Ee,ye);q[t]=new H(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){q[e]=new H(e,1,!1,e.toLowerCase(),null,!1,!1)}),q.xlinkHref=new H("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){q[e]=new H(e,1,!1,e.toLowerCase(),null,!0,!0)});function b(e,t,n,r){var o=q.hasOwnProperty(t)?q[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(X(t,n,o,r)&&(n=null),r||o===null?L(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var ne=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Se=Symbol.for("react.element"),re=Symbol.for("react.portal"),le=Symbol.for("react.fragment"),Q=Symbol.for("react.strict_mode"),se=Symbol.for("react.profiler"),ve=Symbol.for("react.provider"),Le=Symbol.for("react.context"),ae=Symbol.for("react.forward_ref"),oe=Symbol.for("react.suspense"),fe=Symbol.for("react.suspense_list"),pe=Symbol.for("react.memo"),ue=Symbol.for("react.lazy"),ie=Symbol.for("react.offscreen"),O=Symbol.iterator;function B(e){return e===null||typeof e!="object"?null:(e=O&&e[O]||e["@@iterator"],typeof e=="function"?e:null)}var M=Object.assign,p;function S(e){if(p===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);p=t&&t[1]||""}return`
`+p+e}var U=!1;function G(e,t){if(!e||U)return"";U=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(R){var r=R}Reflect.construct(e,[],t)}else{try{t.call()}catch(R){r=R}e.call(t.prototype)}else{try{throw Error()}catch(R){r=R}e()}}catch(R){if(R&&r&&typeof R.stack=="string"){for(var o=R.stack.split(`
`),l=r.stack.split(`
`),i=o.length-1,f=l.length-1;1<=i&&0<=f&&o[i]!==l[f];)f--;for(;1<=i&&0<=f;i--,f--)if(o[i]!==l[f]){if(i!==1||f!==1)do if(i--,f--,0>f||o[i]!==l[f]){var h=`
`+o[i].replace(" at new "," at ");return e.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",e.displayName)),h}while(1<=i&&0<=f);break}}}finally{U=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?S(e):""}function ee(e){switch(e.tag){case 5:return S(e.type);case 16:return S("Lazy");case 13:return S("Suspense");case 19:return S("SuspenseList");case 0:case 2:case 15:return e=G(e.type,!1),e;case 11:return e=G(e.type.render,!1),e;case 1:return e=G(e.type,!0),e;default:return""}}function de(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case le:return"Fragment";case re:return"Portal";case se:return"Profiler";case Q:return"StrictMode";case oe:return"Suspense";case fe:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Le:return(e.displayName||"Context")+".Consumer";case ve:return(e._context.displayName||"Context")+".Provider";case ae:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case pe:return t=e.displayName||null,t!==null?t:de(e.type)||"Memo";case ue:t=e._payload,e=e._init;try{return de(e(t))}catch{}}return null}function we(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return de(t);case 8:return t===Q?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function me(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ke(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function be(e){var t=ke(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(i){r=""+i,l.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Cn(e){e._valueTracker||(e._valueTracker=be(e))}function Jn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=ke(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function ct(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Y(e,t){var n=t.checked;return M({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Re(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=me(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Ye(e,t){t=t.checked,t!=null&&b(e,"checked",t,!1)}function Ze(e,t){Ye(e,t);var n=me(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Ct(e,t.type,n):t.hasOwnProperty("defaultValue")&&Ct(e,t.type,me(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Ln(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Ct(e,t,n){(t!=="number"||ct(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var vt=Array.isArray;function Lt(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+me(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function jt(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(s(91));return M({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Nn(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(s(92));if(vt(n)){if(1<n.length)throw Error(s(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:me(n)}}function He(e,t){var n=me(t.value),r=me(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Ht(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Zn(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function cn(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Zn(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var zt,Ki=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(zt=zt||document.createElement("div"),zt.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=zt.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function er(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var tr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},gc=["Webkit","ms","Moz","O"];Object.keys(tr).forEach(function(e){gc.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),tr[t]=tr[e]})});function Qi(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||tr.hasOwnProperty(e)&&tr[e]?(""+t).trim():t+"px"}function Yi(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=Qi(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var vc=M({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Yo(e,t){if(t){if(vc[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(s(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(s(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(s(61))}if(t.style!=null&&typeof t.style!="object")throw Error(s(62))}}function Xo(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Jo=null;function Zo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var el=null,An=null,Tn=null;function Xi(e){if(e=Er(e)){if(typeof el!="function")throw Error(s(280));var t=e.stateNode;t&&(t=ao(t),el(e.stateNode,e.type,t))}}function Ji(e){An?Tn?Tn.push(e):Tn=[e]:An=e}function Zi(){if(An){var e=An,t=Tn;if(Tn=An=null,Xi(e),t)for(e=0;e<t.length;e++)Xi(t[e])}}function es(e,t){return e(t)}function ts(){}var tl=!1;function ns(e,t,n){if(tl)return e(t,n);tl=!0;try{return es(e,t,n)}finally{tl=!1,(An!==null||Tn!==null)&&(ts(),Zi())}}function nr(e,t){var n=e.stateNode;if(n===null)return null;var r=ao(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(s(231,t,typeof n));return n}var nl=!1;if(C)try{var rr={};Object.defineProperty(rr,"passive",{get:function(){nl=!0}}),window.addEventListener("test",rr,rr),window.removeEventListener("test",rr,rr)}catch{nl=!1}function yc(e,t,n,r,o,l,i,f,h){var R=Array.prototype.slice.call(arguments,3);try{t.apply(n,R)}catch(_){this.onError(_)}}var or=!1,Ur=null,Br=!1,rl=null,wc={onError:function(e){or=!0,Ur=e}};function xc(e,t,n,r,o,l,i,f,h){or=!1,Ur=null,yc.apply(wc,arguments)}function Sc(e,t,n,r,o,l,i,f,h){if(xc.apply(this,arguments),or){if(or){var R=Ur;or=!1,Ur=null}else throw Error(s(198));Br||(Br=!0,rl=R)}}function fn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function rs(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function os(e){if(fn(e)!==e)throw Error(s(188))}function kc(e){var t=e.alternate;if(!t){if(t=fn(e),t===null)throw Error(s(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var l=o.alternate;if(l===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===l.child){for(l=o.child;l;){if(l===n)return os(o),e;if(l===r)return os(o),t;l=l.sibling}throw Error(s(188))}if(n.return!==r.return)n=o,r=l;else{for(var i=!1,f=o.child;f;){if(f===n){i=!0,n=o,r=l;break}if(f===r){i=!0,r=o,n=l;break}f=f.sibling}if(!i){for(f=l.child;f;){if(f===n){i=!0,n=l,r=o;break}if(f===r){i=!0,r=l,n=o;break}f=f.sibling}if(!i)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function ls(e){return e=kc(e),e!==null?is(e):null}function is(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=is(e);if(t!==null)return t;e=e.sibling}return null}var ss=u.unstable_scheduleCallback,as=u.unstable_cancelCallback,Ec=u.unstable_shouldYield,Rc=u.unstable_requestPaint,je=u.unstable_now,Cc=u.unstable_getCurrentPriorityLevel,ol=u.unstable_ImmediatePriority,us=u.unstable_UserBlockingPriority,Wr=u.unstable_NormalPriority,Lc=u.unstable_LowPriority,cs=u.unstable_IdlePriority,Hr=null,Nt=null;function Nc(e){if(Nt&&typeof Nt.onCommitFiberRoot=="function")try{Nt.onCommitFiberRoot(Hr,e,void 0,(e.current.flags&128)===128)}catch{}}var yt=Math.clz32?Math.clz32:_c,Ac=Math.log,Tc=Math.LN2;function _c(e){return e>>>=0,e===0?32:31-(Ac(e)/Tc|0)|0}var Gr=64,$r=4194304;function lr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Vr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,l=e.pingedLanes,i=n&268435455;if(i!==0){var f=i&~o;f!==0?r=lr(f):(l&=i,l!==0&&(r=lr(l)))}else i=n&~o,i!==0?r=lr(i):l!==0&&(r=lr(l));if(r===0)return 0;if(t!==0&&t!==r&&(t&o)===0&&(o=r&-r,l=t&-t,o>=l||o===16&&(l&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-yt(t),o=1<<n,r|=e[n],t&=~o;return r}function Pc(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Mc(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,l=e.pendingLanes;0<l;){var i=31-yt(l),f=1<<i,h=o[i];h===-1?((f&n)===0||(f&r)!==0)&&(o[i]=Pc(f,t)):h<=t&&(e.expiredLanes|=f),l&=~f}}function ll(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function fs(){var e=Gr;return Gr<<=1,(Gr&4194240)===0&&(Gr=64),e}function il(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ir(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-yt(t),e[t]=n}function jc(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-yt(n),l=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~l}}function sl(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-yt(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var xe=0;function ds(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var ps,al,hs,ms,gs,ul=!1,qr=[],Gt=null,$t=null,Vt=null,sr=new Map,ar=new Map,qt=[],zc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function vs(e,t){switch(e){case"focusin":case"focusout":Gt=null;break;case"dragenter":case"dragleave":$t=null;break;case"mouseover":case"mouseout":Vt=null;break;case"pointerover":case"pointerout":sr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ar.delete(t.pointerId)}}function ur(e,t,n,r,o,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:l,targetContainers:[o]},t!==null&&(t=Er(t),t!==null&&al(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function Oc(e,t,n,r,o){switch(t){case"focusin":return Gt=ur(Gt,e,t,n,r,o),!0;case"dragenter":return $t=ur($t,e,t,n,r,o),!0;case"mouseover":return Vt=ur(Vt,e,t,n,r,o),!0;case"pointerover":var l=o.pointerId;return sr.set(l,ur(sr.get(l)||null,e,t,n,r,o)),!0;case"gotpointercapture":return l=o.pointerId,ar.set(l,ur(ar.get(l)||null,e,t,n,r,o)),!0}return!1}function ys(e){var t=dn(e.target);if(t!==null){var n=fn(t);if(n!==null){if(t=n.tag,t===13){if(t=rs(n),t!==null){e.blockedOn=t,gs(e.priority,function(){hs(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Kr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=fl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Jo=r,n.target.dispatchEvent(r),Jo=null}else return t=Er(n),t!==null&&al(t),e.blockedOn=n,!1;t.shift()}return!0}function ws(e,t,n){Kr(e)&&n.delete(t)}function Ic(){ul=!1,Gt!==null&&Kr(Gt)&&(Gt=null),$t!==null&&Kr($t)&&($t=null),Vt!==null&&Kr(Vt)&&(Vt=null),sr.forEach(ws),ar.forEach(ws)}function cr(e,t){e.blockedOn===t&&(e.blockedOn=null,ul||(ul=!0,u.unstable_scheduleCallback(u.unstable_NormalPriority,Ic)))}function fr(e){function t(o){return cr(o,e)}if(0<qr.length){cr(qr[0],e);for(var n=1;n<qr.length;n++){var r=qr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Gt!==null&&cr(Gt,e),$t!==null&&cr($t,e),Vt!==null&&cr(Vt,e),sr.forEach(t),ar.forEach(t),n=0;n<qt.length;n++)r=qt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<qt.length&&(n=qt[0],n.blockedOn===null);)ys(n),n.blockedOn===null&&qt.shift()}var _n=ne.ReactCurrentBatchConfig,Qr=!0;function Fc(e,t,n,r){var o=xe,l=_n.transition;_n.transition=null;try{xe=1,cl(e,t,n,r)}finally{xe=o,_n.transition=l}}function bc(e,t,n,r){var o=xe,l=_n.transition;_n.transition=null;try{xe=4,cl(e,t,n,r)}finally{xe=o,_n.transition=l}}function cl(e,t,n,r){if(Qr){var o=fl(e,t,n,r);if(o===null)Al(e,t,r,Yr,n),vs(e,r);else if(Oc(o,e,t,n,r))r.stopPropagation();else if(vs(e,r),t&4&&-1<zc.indexOf(e)){for(;o!==null;){var l=Er(o);if(l!==null&&ps(l),l=fl(e,t,n,r),l===null&&Al(e,t,r,Yr,n),l===o)break;o=l}o!==null&&r.stopPropagation()}else Al(e,t,r,null,n)}}var Yr=null;function fl(e,t,n,r){if(Yr=null,e=Zo(r),e=dn(e),e!==null)if(t=fn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=rs(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Yr=e,null}function xs(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Cc()){case ol:return 1;case us:return 4;case Wr:case Lc:return 16;case cs:return 536870912;default:return 16}default:return 16}}var Kt=null,dl=null,Xr=null;function Ss(){if(Xr)return Xr;var e,t=dl,n=t.length,r,o="value"in Kt?Kt.value:Kt.textContent,l=o.length;for(e=0;e<n&&t[e]===o[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===o[l-r];r++);return Xr=o.slice(e,1<r?1-r:void 0)}function Jr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Zr(){return!0}function ks(){return!1}function it(e){function t(n,r,o,l,i){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=l,this.target=i,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(n=e[f],this[f]=n?n(l):l[f]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Zr:ks,this.isPropagationStopped=ks,this}return M(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Zr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Zr)},persist:function(){},isPersistent:Zr}),t}var Pn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pl=it(Pn),dr=M({},Pn,{view:0,detail:0}),Dc=it(dr),hl,ml,pr,eo=M({},dr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==pr&&(pr&&e.type==="mousemove"?(hl=e.screenX-pr.screenX,ml=e.screenY-pr.screenY):ml=hl=0,pr=e),hl)},movementY:function(e){return"movementY"in e?e.movementY:ml}}),Es=it(eo),Uc=M({},eo,{dataTransfer:0}),Bc=it(Uc),Wc=M({},dr,{relatedTarget:0}),gl=it(Wc),Hc=M({},Pn,{animationName:0,elapsedTime:0,pseudoElement:0}),Gc=it(Hc),$c=M({},Pn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Vc=it($c),qc=M({},Pn,{data:0}),Rs=it(qc),Kc={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Qc={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Yc={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Xc(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Yc[e])?!!t[e]:!1}function vl(){return Xc}var Jc=M({},dr,{key:function(e){if(e.key){var t=Kc[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Jr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Qc[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vl,charCode:function(e){return e.type==="keypress"?Jr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Jr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Zc=it(Jc),ef=M({},eo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Cs=it(ef),tf=M({},dr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vl}),nf=it(tf),rf=M({},Pn,{propertyName:0,elapsedTime:0,pseudoElement:0}),of=it(rf),lf=M({},eo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),sf=it(lf),af=[9,13,27,32],yl=C&&"CompositionEvent"in window,hr=null;C&&"documentMode"in document&&(hr=document.documentMode);var uf=C&&"TextEvent"in window&&!hr,Ls=C&&(!yl||hr&&8<hr&&11>=hr),Ns=" ",As=!1;function Ts(e,t){switch(e){case"keyup":return af.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function _s(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Mn=!1;function cf(e,t){switch(e){case"compositionend":return _s(t);case"keypress":return t.which!==32?null:(As=!0,Ns);case"textInput":return e=t.data,e===Ns&&As?null:e;default:return null}}function ff(e,t){if(Mn)return e==="compositionend"||!yl&&Ts(e,t)?(e=Ss(),Xr=dl=Kt=null,Mn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ls&&t.locale!=="ko"?null:t.data;default:return null}}var df={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ps(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!df[e.type]:t==="textarea"}function Ms(e,t,n,r){Ji(r),t=lo(t,"onChange"),0<t.length&&(n=new pl("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var mr=null,gr=null;function pf(e){Ys(e,0)}function to(e){var t=Fn(e);if(Jn(t))return e}function hf(e,t){if(e==="change")return t}var js=!1;if(C){var wl;if(C){var xl="oninput"in document;if(!xl){var zs=document.createElement("div");zs.setAttribute("oninput","return;"),xl=typeof zs.oninput=="function"}wl=xl}else wl=!1;js=wl&&(!document.documentMode||9<document.documentMode)}function Os(){mr&&(mr.detachEvent("onpropertychange",Is),gr=mr=null)}function Is(e){if(e.propertyName==="value"&&to(gr)){var t=[];Ms(t,gr,e,Zo(e)),ns(pf,t)}}function mf(e,t,n){e==="focusin"?(Os(),mr=t,gr=n,mr.attachEvent("onpropertychange",Is)):e==="focusout"&&Os()}function gf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return to(gr)}function vf(e,t){if(e==="click")return to(t)}function yf(e,t){if(e==="input"||e==="change")return to(t)}function wf(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var wt=typeof Object.is=="function"?Object.is:wf;function vr(e,t){if(wt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!N.call(t,o)||!wt(e[o],t[o]))return!1}return!0}function Fs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function bs(e,t){var n=Fs(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Fs(n)}}function Ds(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ds(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Us(){for(var e=window,t=ct();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=ct(e.document)}return t}function Sl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function xf(e){var t=Us(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Ds(n.ownerDocument.documentElement,n)){if(r!==null&&Sl(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,l=Math.min(r.start,o);r=r.end===void 0?l:Math.min(r.end,o),!e.extend&&l>r&&(o=r,r=l,l=o),o=bs(n,l);var i=bs(n,r);o&&i&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),l>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Sf=C&&"documentMode"in document&&11>=document.documentMode,jn=null,kl=null,yr=null,El=!1;function Bs(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;El||jn==null||jn!==ct(r)||(r=jn,"selectionStart"in r&&Sl(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),yr&&vr(yr,r)||(yr=r,r=lo(kl,"onSelect"),0<r.length&&(t=new pl("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=jn)))}function no(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var zn={animationend:no("Animation","AnimationEnd"),animationiteration:no("Animation","AnimationIteration"),animationstart:no("Animation","AnimationStart"),transitionend:no("Transition","TransitionEnd")},Rl={},Ws={};C&&(Ws=document.createElement("div").style,"AnimationEvent"in window||(delete zn.animationend.animation,delete zn.animationiteration.animation,delete zn.animationstart.animation),"TransitionEvent"in window||delete zn.transitionend.transition);function ro(e){if(Rl[e])return Rl[e];if(!zn[e])return e;var t=zn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ws)return Rl[e]=t[n];return e}var Hs=ro("animationend"),Gs=ro("animationiteration"),$s=ro("animationstart"),Vs=ro("transitionend"),qs=new Map,Ks="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Qt(e,t){qs.set(e,t),E(t,[e])}for(var Cl=0;Cl<Ks.length;Cl++){var Ll=Ks[Cl],kf=Ll.toLowerCase(),Ef=Ll[0].toUpperCase()+Ll.slice(1);Qt(kf,"on"+Ef)}Qt(Hs,"onAnimationEnd"),Qt(Gs,"onAnimationIteration"),Qt($s,"onAnimationStart"),Qt("dblclick","onDoubleClick"),Qt("focusin","onFocus"),Qt("focusout","onBlur"),Qt(Vs,"onTransitionEnd"),w("onMouseEnter",["mouseout","mouseover"]),w("onMouseLeave",["mouseout","mouseover"]),w("onPointerEnter",["pointerout","pointerover"]),w("onPointerLeave",["pointerout","pointerover"]),E("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),E("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),E("onBeforeInput",["compositionend","keypress","textInput","paste"]),E("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),E("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),E("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Rf=new Set("cancel close invalid load scroll toggle".split(" ").concat(wr));function Qs(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Sc(r,t,void 0,e),e.currentTarget=null}function Ys(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var l=void 0;if(t)for(var i=r.length-1;0<=i;i--){var f=r[i],h=f.instance,R=f.currentTarget;if(f=f.listener,h!==l&&o.isPropagationStopped())break e;Qs(o,f,R),l=h}else for(i=0;i<r.length;i++){if(f=r[i],h=f.instance,R=f.currentTarget,f=f.listener,h!==l&&o.isPropagationStopped())break e;Qs(o,f,R),l=h}}}if(Br)throw e=rl,Br=!1,rl=null,e}function Ne(e,t){var n=t[zl];n===void 0&&(n=t[zl]=new Set);var r=e+"__bubble";n.has(r)||(Xs(t,e,2,!1),n.add(r))}function Nl(e,t,n){var r=0;t&&(r|=4),Xs(n,e,r,t)}var oo="_reactListening"+Math.random().toString(36).slice(2);function xr(e){if(!e[oo]){e[oo]=!0,c.forEach(function(n){n!=="selectionchange"&&(Rf.has(n)||Nl(n,!1,e),Nl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[oo]||(t[oo]=!0,Nl("selectionchange",!1,t))}}function Xs(e,t,n,r){switch(xs(t)){case 1:var o=Fc;break;case 4:o=bc;break;default:o=cl}n=o.bind(null,t,n,e),o=void 0,!nl||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function Al(e,t,n,r,o){var l=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var f=r.stateNode.containerInfo;if(f===o||f.nodeType===8&&f.parentNode===o)break;if(i===4)for(i=r.return;i!==null;){var h=i.tag;if((h===3||h===4)&&(h=i.stateNode.containerInfo,h===o||h.nodeType===8&&h.parentNode===o))return;i=i.return}for(;f!==null;){if(i=dn(f),i===null)return;if(h=i.tag,h===5||h===6){r=l=i;continue e}f=f.parentNode}}r=r.return}ns(function(){var R=l,_=Zo(n),P=[];e:{var T=qs.get(e);if(T!==void 0){var D=pl,$=e;switch(e){case"keypress":if(Jr(n)===0)break e;case"keydown":case"keyup":D=Zc;break;case"focusin":$="focus",D=gl;break;case"focusout":$="blur",D=gl;break;case"beforeblur":case"afterblur":D=gl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":D=Es;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":D=Bc;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":D=nf;break;case Hs:case Gs:case $s:D=Gc;break;case Vs:D=of;break;case"scroll":D=Dc;break;case"wheel":D=sf;break;case"copy":case"cut":case"paste":D=Vc;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":D=Cs}var V=(t&4)!==0,ze=!V&&e==="scroll",y=V?T!==null?T+"Capture":null:T;V=[];for(var g=R,x;g!==null;){x=g;var z=x.stateNode;if(x.tag===5&&z!==null&&(x=z,y!==null&&(z=nr(g,y),z!=null&&V.push(Sr(g,z,x)))),ze)break;g=g.return}0<V.length&&(T=new D(T,$,null,n,_),P.push({event:T,listeners:V}))}}if((t&7)===0){e:{if(T=e==="mouseover"||e==="pointerover",D=e==="mouseout"||e==="pointerout",T&&n!==Jo&&($=n.relatedTarget||n.fromElement)&&(dn($)||$[Ot]))break e;if((D||T)&&(T=_.window===_?_:(T=_.ownerDocument)?T.defaultView||T.parentWindow:window,D?($=n.relatedTarget||n.toElement,D=R,$=$?dn($):null,$!==null&&(ze=fn($),$!==ze||$.tag!==5&&$.tag!==6)&&($=null)):(D=null,$=R),D!==$)){if(V=Es,z="onMouseLeave",y="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(V=Cs,z="onPointerLeave",y="onPointerEnter",g="pointer"),ze=D==null?T:Fn(D),x=$==null?T:Fn($),T=new V(z,g+"leave",D,n,_),T.target=ze,T.relatedTarget=x,z=null,dn(_)===R&&(V=new V(y,g+"enter",$,n,_),V.target=x,V.relatedTarget=ze,z=V),ze=z,D&&$)t:{for(V=D,y=$,g=0,x=V;x;x=On(x))g++;for(x=0,z=y;z;z=On(z))x++;for(;0<g-x;)V=On(V),g--;for(;0<x-g;)y=On(y),x--;for(;g--;){if(V===y||y!==null&&V===y.alternate)break t;V=On(V),y=On(y)}V=null}else V=null;D!==null&&Js(P,T,D,V,!1),$!==null&&ze!==null&&Js(P,ze,$,V,!0)}}e:{if(T=R?Fn(R):window,D=T.nodeName&&T.nodeName.toLowerCase(),D==="select"||D==="input"&&T.type==="file")var K=hf;else if(Ps(T))if(js)K=yf;else{K=gf;var J=mf}else(D=T.nodeName)&&D.toLowerCase()==="input"&&(T.type==="checkbox"||T.type==="radio")&&(K=vf);if(K&&(K=K(e,R))){Ms(P,K,n,_);break e}J&&J(e,T,R),e==="focusout"&&(J=T._wrapperState)&&J.controlled&&T.type==="number"&&Ct(T,"number",T.value)}switch(J=R?Fn(R):window,e){case"focusin":(Ps(J)||J.contentEditable==="true")&&(jn=J,kl=R,yr=null);break;case"focusout":yr=kl=jn=null;break;case"mousedown":El=!0;break;case"contextmenu":case"mouseup":case"dragend":El=!1,Bs(P,n,_);break;case"selectionchange":if(Sf)break;case"keydown":case"keyup":Bs(P,n,_)}var Z;if(yl)e:{switch(e){case"compositionstart":var te="onCompositionStart";break e;case"compositionend":te="onCompositionEnd";break e;case"compositionupdate":te="onCompositionUpdate";break e}te=void 0}else Mn?Ts(e,n)&&(te="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(te="onCompositionStart");te&&(Ls&&n.locale!=="ko"&&(Mn||te!=="onCompositionStart"?te==="onCompositionEnd"&&Mn&&(Z=Ss()):(Kt=_,dl="value"in Kt?Kt.value:Kt.textContent,Mn=!0)),J=lo(R,te),0<J.length&&(te=new Rs(te,e,null,n,_),P.push({event:te,listeners:J}),Z?te.data=Z:(Z=_s(n),Z!==null&&(te.data=Z)))),(Z=uf?cf(e,n):ff(e,n))&&(R=lo(R,"onBeforeInput"),0<R.length&&(_=new Rs("onBeforeInput","beforeinput",null,n,_),P.push({event:_,listeners:R}),_.data=Z))}Ys(P,t)})}function Sr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function lo(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,l=o.stateNode;o.tag===5&&l!==null&&(o=l,l=nr(e,n),l!=null&&r.unshift(Sr(e,l,o)),l=nr(e,t),l!=null&&r.push(Sr(e,l,o))),e=e.return}return r}function On(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Js(e,t,n,r,o){for(var l=t._reactName,i=[];n!==null&&n!==r;){var f=n,h=f.alternate,R=f.stateNode;if(h!==null&&h===r)break;f.tag===5&&R!==null&&(f=R,o?(h=nr(n,l),h!=null&&i.unshift(Sr(n,h,f))):o||(h=nr(n,l),h!=null&&i.push(Sr(n,h,f)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var Cf=/\r\n?/g,Lf=/\u0000|\uFFFD/g;function Zs(e){return(typeof e=="string"?e:""+e).replace(Cf,`
`).replace(Lf,"")}function io(e,t,n){if(t=Zs(t),Zs(e)!==t&&n)throw Error(s(425))}function so(){}var Tl=null,_l=null;function Pl(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ml=typeof setTimeout=="function"?setTimeout:void 0,Nf=typeof clearTimeout=="function"?clearTimeout:void 0,ea=typeof Promise=="function"?Promise:void 0,Af=typeof queueMicrotask=="function"?queueMicrotask:typeof ea<"u"?function(e){return ea.resolve(null).then(e).catch(Tf)}:Ml;function Tf(e){setTimeout(function(){throw e})}function jl(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),fr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);fr(t)}function Yt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function ta(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var In=Math.random().toString(36).slice(2),At="__reactFiber$"+In,kr="__reactProps$"+In,Ot="__reactContainer$"+In,zl="__reactEvents$"+In,_f="__reactListeners$"+In,Pf="__reactHandles$"+In;function dn(e){var t=e[At];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ot]||n[At]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ta(e);e!==null;){if(n=e[At])return n;e=ta(e)}return t}e=n,n=e.parentNode}return null}function Er(e){return e=e[At]||e[Ot],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Fn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(s(33))}function ao(e){return e[kr]||null}var Ol=[],bn=-1;function Xt(e){return{current:e}}function Ae(e){0>bn||(e.current=Ol[bn],Ol[bn]=null,bn--)}function Ce(e,t){bn++,Ol[bn]=e.current,e.current=t}var Jt={},Ve=Xt(Jt),et=Xt(!1),pn=Jt;function Dn(e,t){var n=e.type.contextTypes;if(!n)return Jt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},l;for(l in n)o[l]=t[l];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function tt(e){return e=e.childContextTypes,e!=null}function uo(){Ae(et),Ae(Ve)}function na(e,t,n){if(Ve.current!==Jt)throw Error(s(168));Ce(Ve,t),Ce(et,n)}function ra(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(s(108,we(e)||"Unknown",o));return M({},n,r)}function co(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Jt,pn=Ve.current,Ce(Ve,e),Ce(et,et.current),!0}function oa(e,t,n){var r=e.stateNode;if(!r)throw Error(s(169));n?(e=ra(e,t,pn),r.__reactInternalMemoizedMergedChildContext=e,Ae(et),Ae(Ve),Ce(Ve,e)):Ae(et),Ce(et,n)}var It=null,fo=!1,Il=!1;function la(e){It===null?It=[e]:It.push(e)}function Mf(e){fo=!0,la(e)}function Zt(){if(!Il&&It!==null){Il=!0;var e=0,t=xe;try{var n=It;for(xe=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}It=null,fo=!1}catch(o){throw It!==null&&(It=It.slice(e+1)),ss(ol,Zt),o}finally{xe=t,Il=!1}}return null}var Un=[],Bn=0,po=null,ho=0,ft=[],dt=0,hn=null,Ft=1,bt="";function mn(e,t){Un[Bn++]=ho,Un[Bn++]=po,po=e,ho=t}function ia(e,t,n){ft[dt++]=Ft,ft[dt++]=bt,ft[dt++]=hn,hn=e;var r=Ft;e=bt;var o=32-yt(r)-1;r&=~(1<<o),n+=1;var l=32-yt(t)+o;if(30<l){var i=o-o%5;l=(r&(1<<i)-1).toString(32),r>>=i,o-=i,Ft=1<<32-yt(t)+o|n<<o|r,bt=l+e}else Ft=1<<l|n<<o|r,bt=e}function Fl(e){e.return!==null&&(mn(e,1),ia(e,1,0))}function bl(e){for(;e===po;)po=Un[--Bn],Un[Bn]=null,ho=Un[--Bn],Un[Bn]=null;for(;e===hn;)hn=ft[--dt],ft[dt]=null,bt=ft[--dt],ft[dt]=null,Ft=ft[--dt],ft[dt]=null}var st=null,at=null,Te=!1,xt=null;function sa(e,t){var n=gt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function aa(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,st=e,at=Yt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,st=e,at=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=hn!==null?{id:Ft,overflow:bt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=gt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,st=e,at=null,!0):!1;default:return!1}}function Dl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ul(e){if(Te){var t=at;if(t){var n=t;if(!aa(e,t)){if(Dl(e))throw Error(s(418));t=Yt(n.nextSibling);var r=st;t&&aa(e,t)?sa(r,n):(e.flags=e.flags&-4097|2,Te=!1,st=e)}}else{if(Dl(e))throw Error(s(418));e.flags=e.flags&-4097|2,Te=!1,st=e}}}function ua(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;st=e}function mo(e){if(e!==st)return!1;if(!Te)return ua(e),Te=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Pl(e.type,e.memoizedProps)),t&&(t=at)){if(Dl(e))throw ca(),Error(s(418));for(;t;)sa(e,t),t=Yt(t.nextSibling)}if(ua(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){at=Yt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}at=null}}else at=st?Yt(e.stateNode.nextSibling):null;return!0}function ca(){for(var e=at;e;)e=Yt(e.nextSibling)}function Wn(){at=st=null,Te=!1}function Bl(e){xt===null?xt=[e]:xt.push(e)}var jf=ne.ReactCurrentBatchConfig;function Rr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(s(309));var r=n.stateNode}if(!r)throw Error(s(147,e));var o=r,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(i){var f=o.refs;i===null?delete f[l]:f[l]=i},t._stringRef=l,t)}if(typeof e!="string")throw Error(s(284));if(!n._owner)throw Error(s(290,e))}return e}function go(e,t){throw e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function fa(e){var t=e._init;return t(e._payload)}function da(e){function t(y,g){if(e){var x=y.deletions;x===null?(y.deletions=[g],y.flags|=16):x.push(g)}}function n(y,g){if(!e)return null;for(;g!==null;)t(y,g),g=g.sibling;return null}function r(y,g){for(y=new Map;g!==null;)g.key!==null?y.set(g.key,g):y.set(g.index,g),g=g.sibling;return y}function o(y,g){return y=an(y,g),y.index=0,y.sibling=null,y}function l(y,g,x){return y.index=x,e?(x=y.alternate,x!==null?(x=x.index,x<g?(y.flags|=2,g):x):(y.flags|=2,g)):(y.flags|=1048576,g)}function i(y){return e&&y.alternate===null&&(y.flags|=2),y}function f(y,g,x,z){return g===null||g.tag!==6?(g=Mi(x,y.mode,z),g.return=y,g):(g=o(g,x),g.return=y,g)}function h(y,g,x,z){var K=x.type;return K===le?_(y,g,x.props.children,z,x.key):g!==null&&(g.elementType===K||typeof K=="object"&&K!==null&&K.$$typeof===ue&&fa(K)===g.type)?(z=o(g,x.props),z.ref=Rr(y,g,x),z.return=y,z):(z=Uo(x.type,x.key,x.props,null,y.mode,z),z.ref=Rr(y,g,x),z.return=y,z)}function R(y,g,x,z){return g===null||g.tag!==4||g.stateNode.containerInfo!==x.containerInfo||g.stateNode.implementation!==x.implementation?(g=ji(x,y.mode,z),g.return=y,g):(g=o(g,x.children||[]),g.return=y,g)}function _(y,g,x,z,K){return g===null||g.tag!==7?(g=En(x,y.mode,z,K),g.return=y,g):(g=o(g,x),g.return=y,g)}function P(y,g,x){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Mi(""+g,y.mode,x),g.return=y,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Se:return x=Uo(g.type,g.key,g.props,null,y.mode,x),x.ref=Rr(y,null,g),x.return=y,x;case re:return g=ji(g,y.mode,x),g.return=y,g;case ue:var z=g._init;return P(y,z(g._payload),x)}if(vt(g)||B(g))return g=En(g,y.mode,x,null),g.return=y,g;go(y,g)}return null}function T(y,g,x,z){var K=g!==null?g.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return K!==null?null:f(y,g,""+x,z);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Se:return x.key===K?h(y,g,x,z):null;case re:return x.key===K?R(y,g,x,z):null;case ue:return K=x._init,T(y,g,K(x._payload),z)}if(vt(x)||B(x))return K!==null?null:_(y,g,x,z,null);go(y,x)}return null}function D(y,g,x,z,K){if(typeof z=="string"&&z!==""||typeof z=="number")return y=y.get(x)||null,f(g,y,""+z,K);if(typeof z=="object"&&z!==null){switch(z.$$typeof){case Se:return y=y.get(z.key===null?x:z.key)||null,h(g,y,z,K);case re:return y=y.get(z.key===null?x:z.key)||null,R(g,y,z,K);case ue:var J=z._init;return D(y,g,x,J(z._payload),K)}if(vt(z)||B(z))return y=y.get(x)||null,_(g,y,z,K,null);go(g,z)}return null}function $(y,g,x,z){for(var K=null,J=null,Z=g,te=g=0,Be=null;Z!==null&&te<x.length;te++){Z.index>te?(Be=Z,Z=null):Be=Z.sibling;var ge=T(y,Z,x[te],z);if(ge===null){Z===null&&(Z=Be);break}e&&Z&&ge.alternate===null&&t(y,Z),g=l(ge,g,te),J===null?K=ge:J.sibling=ge,J=ge,Z=Be}if(te===x.length)return n(y,Z),Te&&mn(y,te),K;if(Z===null){for(;te<x.length;te++)Z=P(y,x[te],z),Z!==null&&(g=l(Z,g,te),J===null?K=Z:J.sibling=Z,J=Z);return Te&&mn(y,te),K}for(Z=r(y,Z);te<x.length;te++)Be=D(Z,y,te,x[te],z),Be!==null&&(e&&Be.alternate!==null&&Z.delete(Be.key===null?te:Be.key),g=l(Be,g,te),J===null?K=Be:J.sibling=Be,J=Be);return e&&Z.forEach(function(un){return t(y,un)}),Te&&mn(y,te),K}function V(y,g,x,z){var K=B(x);if(typeof K!="function")throw Error(s(150));if(x=K.call(x),x==null)throw Error(s(151));for(var J=K=null,Z=g,te=g=0,Be=null,ge=x.next();Z!==null&&!ge.done;te++,ge=x.next()){Z.index>te?(Be=Z,Z=null):Be=Z.sibling;var un=T(y,Z,ge.value,z);if(un===null){Z===null&&(Z=Be);break}e&&Z&&un.alternate===null&&t(y,Z),g=l(un,g,te),J===null?K=un:J.sibling=un,J=un,Z=Be}if(ge.done)return n(y,Z),Te&&mn(y,te),K;if(Z===null){for(;!ge.done;te++,ge=x.next())ge=P(y,ge.value,z),ge!==null&&(g=l(ge,g,te),J===null?K=ge:J.sibling=ge,J=ge);return Te&&mn(y,te),K}for(Z=r(y,Z);!ge.done;te++,ge=x.next())ge=D(Z,y,te,ge.value,z),ge!==null&&(e&&ge.alternate!==null&&Z.delete(ge.key===null?te:ge.key),g=l(ge,g,te),J===null?K=ge:J.sibling=ge,J=ge);return e&&Z.forEach(function(dd){return t(y,dd)}),Te&&mn(y,te),K}function ze(y,g,x,z){if(typeof x=="object"&&x!==null&&x.type===le&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Se:e:{for(var K=x.key,J=g;J!==null;){if(J.key===K){if(K=x.type,K===le){if(J.tag===7){n(y,J.sibling),g=o(J,x.props.children),g.return=y,y=g;break e}}else if(J.elementType===K||typeof K=="object"&&K!==null&&K.$$typeof===ue&&fa(K)===J.type){n(y,J.sibling),g=o(J,x.props),g.ref=Rr(y,J,x),g.return=y,y=g;break e}n(y,J);break}else t(y,J);J=J.sibling}x.type===le?(g=En(x.props.children,y.mode,z,x.key),g.return=y,y=g):(z=Uo(x.type,x.key,x.props,null,y.mode,z),z.ref=Rr(y,g,x),z.return=y,y=z)}return i(y);case re:e:{for(J=x.key;g!==null;){if(g.key===J)if(g.tag===4&&g.stateNode.containerInfo===x.containerInfo&&g.stateNode.implementation===x.implementation){n(y,g.sibling),g=o(g,x.children||[]),g.return=y,y=g;break e}else{n(y,g);break}else t(y,g);g=g.sibling}g=ji(x,y.mode,z),g.return=y,y=g}return i(y);case ue:return J=x._init,ze(y,g,J(x._payload),z)}if(vt(x))return $(y,g,x,z);if(B(x))return V(y,g,x,z);go(y,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,g!==null&&g.tag===6?(n(y,g.sibling),g=o(g,x),g.return=y,y=g):(n(y,g),g=Mi(x,y.mode,z),g.return=y,y=g),i(y)):n(y,g)}return ze}var Hn=da(!0),pa=da(!1),vo=Xt(null),yo=null,Gn=null,Wl=null;function Hl(){Wl=Gn=yo=null}function Gl(e){var t=vo.current;Ae(vo),e._currentValue=t}function $l(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function $n(e,t){yo=e,Wl=Gn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(nt=!0),e.firstContext=null)}function pt(e){var t=e._currentValue;if(Wl!==e)if(e={context:e,memoizedValue:t,next:null},Gn===null){if(yo===null)throw Error(s(308));Gn=e,yo.dependencies={lanes:0,firstContext:e}}else Gn=Gn.next=e;return t}var gn=null;function Vl(e){gn===null?gn=[e]:gn.push(e)}function ha(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,Vl(t)):(n.next=o.next,o.next=n),t.interleaved=n,Dt(e,r)}function Dt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var en=!1;function ql(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ma(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ut(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function tn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(he&2)!==0){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,Dt(e,n)}return o=r.interleaved,o===null?(t.next=t,Vl(r)):(t.next=o.next,o.next=t),r.interleaved=t,Dt(e,n)}function wo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,sl(e,n)}}function ga(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};l===null?o=l=i:l=l.next=i,n=n.next}while(n!==null);l===null?o=l=t:l=l.next=t}else o=l=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:l,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function xo(e,t,n,r){var o=e.updateQueue;en=!1;var l=o.firstBaseUpdate,i=o.lastBaseUpdate,f=o.shared.pending;if(f!==null){o.shared.pending=null;var h=f,R=h.next;h.next=null,i===null?l=R:i.next=R,i=h;var _=e.alternate;_!==null&&(_=_.updateQueue,f=_.lastBaseUpdate,f!==i&&(f===null?_.firstBaseUpdate=R:f.next=R,_.lastBaseUpdate=h))}if(l!==null){var P=o.baseState;i=0,_=R=h=null,f=l;do{var T=f.lane,D=f.eventTime;if((r&T)===T){_!==null&&(_=_.next={eventTime:D,lane:0,tag:f.tag,payload:f.payload,callback:f.callback,next:null});e:{var $=e,V=f;switch(T=t,D=n,V.tag){case 1:if($=V.payload,typeof $=="function"){P=$.call(D,P,T);break e}P=$;break e;case 3:$.flags=$.flags&-65537|128;case 0:if($=V.payload,T=typeof $=="function"?$.call(D,P,T):$,T==null)break e;P=M({},P,T);break e;case 2:en=!0}}f.callback!==null&&f.lane!==0&&(e.flags|=64,T=o.effects,T===null?o.effects=[f]:T.push(f))}else D={eventTime:D,lane:T,tag:f.tag,payload:f.payload,callback:f.callback,next:null},_===null?(R=_=D,h=P):_=_.next=D,i|=T;if(f=f.next,f===null){if(f=o.shared.pending,f===null)break;T=f,f=T.next,T.next=null,o.lastBaseUpdate=T,o.shared.pending=null}}while(!0);if(_===null&&(h=P),o.baseState=h,o.firstBaseUpdate=R,o.lastBaseUpdate=_,t=o.shared.interleaved,t!==null){o=t;do i|=o.lane,o=o.next;while(o!==t)}else l===null&&(o.shared.lanes=0);wn|=i,e.lanes=i,e.memoizedState=P}}function va(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(s(191,o));o.call(r)}}}var Cr={},Tt=Xt(Cr),Lr=Xt(Cr),Nr=Xt(Cr);function vn(e){if(e===Cr)throw Error(s(174));return e}function Kl(e,t){switch(Ce(Nr,t),Ce(Lr,e),Ce(Tt,Cr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:cn(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=cn(t,e)}Ae(Tt),Ce(Tt,t)}function Vn(){Ae(Tt),Ae(Lr),Ae(Nr)}function ya(e){vn(Nr.current);var t=vn(Tt.current),n=cn(t,e.type);t!==n&&(Ce(Lr,e),Ce(Tt,n))}function Ql(e){Lr.current===e&&(Ae(Tt),Ae(Lr))}var _e=Xt(0);function So(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Yl=[];function Xl(){for(var e=0;e<Yl.length;e++)Yl[e]._workInProgressVersionPrimary=null;Yl.length=0}var ko=ne.ReactCurrentDispatcher,Jl=ne.ReactCurrentBatchConfig,yn=0,Pe=null,Ie=null,De=null,Eo=!1,Ar=!1,Tr=0,zf=0;function qe(){throw Error(s(321))}function Zl(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!wt(e[n],t[n]))return!1;return!0}function ei(e,t,n,r,o,l){if(yn=l,Pe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ko.current=e===null||e.memoizedState===null?bf:Df,e=n(r,o),Ar){l=0;do{if(Ar=!1,Tr=0,25<=l)throw Error(s(301));l+=1,De=Ie=null,t.updateQueue=null,ko.current=Uf,e=n(r,o)}while(Ar)}if(ko.current=Lo,t=Ie!==null&&Ie.next!==null,yn=0,De=Ie=Pe=null,Eo=!1,t)throw Error(s(300));return e}function ti(){var e=Tr!==0;return Tr=0,e}function _t(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return De===null?Pe.memoizedState=De=e:De=De.next=e,De}function ht(){if(Ie===null){var e=Pe.alternate;e=e!==null?e.memoizedState:null}else e=Ie.next;var t=De===null?Pe.memoizedState:De.next;if(t!==null)De=t,Ie=e;else{if(e===null)throw Error(s(310));Ie=e,e={memoizedState:Ie.memoizedState,baseState:Ie.baseState,baseQueue:Ie.baseQueue,queue:Ie.queue,next:null},De===null?Pe.memoizedState=De=e:De=De.next=e}return De}function _r(e,t){return typeof t=="function"?t(e):t}function ni(e){var t=ht(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=Ie,o=r.baseQueue,l=n.pending;if(l!==null){if(o!==null){var i=o.next;o.next=l.next,l.next=i}r.baseQueue=o=l,n.pending=null}if(o!==null){l=o.next,r=r.baseState;var f=i=null,h=null,R=l;do{var _=R.lane;if((yn&_)===_)h!==null&&(h=h.next={lane:0,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null}),r=R.hasEagerState?R.eagerState:e(r,R.action);else{var P={lane:_,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null};h===null?(f=h=P,i=r):h=h.next=P,Pe.lanes|=_,wn|=_}R=R.next}while(R!==null&&R!==l);h===null?i=r:h.next=f,wt(r,t.memoizedState)||(nt=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=h,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do l=o.lane,Pe.lanes|=l,wn|=l,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function ri(e){var t=ht(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,l=t.memoizedState;if(o!==null){n.pending=null;var i=o=o.next;do l=e(l,i.action),i=i.next;while(i!==o);wt(l,t.memoizedState)||(nt=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,r]}function wa(){}function xa(e,t){var n=Pe,r=ht(),o=t(),l=!wt(r.memoizedState,o);if(l&&(r.memoizedState=o,nt=!0),r=r.queue,oi(Ea.bind(null,n,r,e),[e]),r.getSnapshot!==t||l||De!==null&&De.memoizedState.tag&1){if(n.flags|=2048,Pr(9,ka.bind(null,n,r,o,t),void 0,null),Ue===null)throw Error(s(349));(yn&30)!==0||Sa(n,t,o)}return o}function Sa(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Pe.updateQueue,t===null?(t={lastEffect:null,stores:null},Pe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ka(e,t,n,r){t.value=n,t.getSnapshot=r,Ra(t)&&Ca(e)}function Ea(e,t,n){return n(function(){Ra(t)&&Ca(e)})}function Ra(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!wt(e,n)}catch{return!0}}function Ca(e){var t=Dt(e,1);t!==null&&Rt(t,e,1,-1)}function La(e){var t=_t();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:_r,lastRenderedState:e},t.queue=e,e=e.dispatch=Ff.bind(null,Pe,e),[t.memoizedState,e]}function Pr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Pe.updateQueue,t===null?(t={lastEffect:null,stores:null},Pe.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Na(){return ht().memoizedState}function Ro(e,t,n,r){var o=_t();Pe.flags|=e,o.memoizedState=Pr(1|t,n,void 0,r===void 0?null:r)}function Co(e,t,n,r){var o=ht();r=r===void 0?null:r;var l=void 0;if(Ie!==null){var i=Ie.memoizedState;if(l=i.destroy,r!==null&&Zl(r,i.deps)){o.memoizedState=Pr(t,n,l,r);return}}Pe.flags|=e,o.memoizedState=Pr(1|t,n,l,r)}function Aa(e,t){return Ro(8390656,8,e,t)}function oi(e,t){return Co(2048,8,e,t)}function Ta(e,t){return Co(4,2,e,t)}function _a(e,t){return Co(4,4,e,t)}function Pa(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ma(e,t,n){return n=n!=null?n.concat([e]):null,Co(4,4,Pa.bind(null,t,e),n)}function li(){}function ja(e,t){var n=ht();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Zl(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function za(e,t){var n=ht();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Zl(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Oa(e,t,n){return(yn&21)===0?(e.baseState&&(e.baseState=!1,nt=!0),e.memoizedState=n):(wt(n,t)||(n=fs(),Pe.lanes|=n,wn|=n,e.baseState=!0),t)}function Of(e,t){var n=xe;xe=n!==0&&4>n?n:4,e(!0);var r=Jl.transition;Jl.transition={};try{e(!1),t()}finally{xe=n,Jl.transition=r}}function Ia(){return ht().memoizedState}function If(e,t,n){var r=ln(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Fa(e))ba(t,n);else if(n=ha(e,t,n,r),n!==null){var o=Je();Rt(n,e,r,o),Da(n,t,r)}}function Ff(e,t,n){var r=ln(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Fa(e))ba(t,o);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var i=t.lastRenderedState,f=l(i,n);if(o.hasEagerState=!0,o.eagerState=f,wt(f,i)){var h=t.interleaved;h===null?(o.next=o,Vl(t)):(o.next=h.next,h.next=o),t.interleaved=o;return}}catch{}finally{}n=ha(e,t,o,r),n!==null&&(o=Je(),Rt(n,e,r,o),Da(n,t,r))}}function Fa(e){var t=e.alternate;return e===Pe||t!==null&&t===Pe}function ba(e,t){Ar=Eo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Da(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,sl(e,n)}}var Lo={readContext:pt,useCallback:qe,useContext:qe,useEffect:qe,useImperativeHandle:qe,useInsertionEffect:qe,useLayoutEffect:qe,useMemo:qe,useReducer:qe,useRef:qe,useState:qe,useDebugValue:qe,useDeferredValue:qe,useTransition:qe,useMutableSource:qe,useSyncExternalStore:qe,useId:qe,unstable_isNewReconciler:!1},bf={readContext:pt,useCallback:function(e,t){return _t().memoizedState=[e,t===void 0?null:t],e},useContext:pt,useEffect:Aa,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Ro(4194308,4,Pa.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ro(4194308,4,e,t)},useInsertionEffect:function(e,t){return Ro(4,2,e,t)},useMemo:function(e,t){var n=_t();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=_t();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=If.bind(null,Pe,e),[r.memoizedState,e]},useRef:function(e){var t=_t();return e={current:e},t.memoizedState=e},useState:La,useDebugValue:li,useDeferredValue:function(e){return _t().memoizedState=e},useTransition:function(){var e=La(!1),t=e[0];return e=Of.bind(null,e[1]),_t().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Pe,o=_t();if(Te){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),Ue===null)throw Error(s(349));(yn&30)!==0||Sa(r,t,n)}o.memoizedState=n;var l={value:n,getSnapshot:t};return o.queue=l,Aa(Ea.bind(null,r,l,e),[e]),r.flags|=2048,Pr(9,ka.bind(null,r,l,n,t),void 0,null),n},useId:function(){var e=_t(),t=Ue.identifierPrefix;if(Te){var n=bt,r=Ft;n=(r&~(1<<32-yt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Tr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=zf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Df={readContext:pt,useCallback:ja,useContext:pt,useEffect:oi,useImperativeHandle:Ma,useInsertionEffect:Ta,useLayoutEffect:_a,useMemo:za,useReducer:ni,useRef:Na,useState:function(){return ni(_r)},useDebugValue:li,useDeferredValue:function(e){var t=ht();return Oa(t,Ie.memoizedState,e)},useTransition:function(){var e=ni(_r)[0],t=ht().memoizedState;return[e,t]},useMutableSource:wa,useSyncExternalStore:xa,useId:Ia,unstable_isNewReconciler:!1},Uf={readContext:pt,useCallback:ja,useContext:pt,useEffect:oi,useImperativeHandle:Ma,useInsertionEffect:Ta,useLayoutEffect:_a,useMemo:za,useReducer:ri,useRef:Na,useState:function(){return ri(_r)},useDebugValue:li,useDeferredValue:function(e){var t=ht();return Ie===null?t.memoizedState=e:Oa(t,Ie.memoizedState,e)},useTransition:function(){var e=ri(_r)[0],t=ht().memoizedState;return[e,t]},useMutableSource:wa,useSyncExternalStore:xa,useId:Ia,unstable_isNewReconciler:!1};function St(e,t){if(e&&e.defaultProps){t=M({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function ii(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:M({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var No={isMounted:function(e){return(e=e._reactInternals)?fn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Je(),o=ln(e),l=Ut(r,o);l.payload=t,n!=null&&(l.callback=n),t=tn(e,l,o),t!==null&&(Rt(t,e,o,r),wo(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Je(),o=ln(e),l=Ut(r,o);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=tn(e,l,o),t!==null&&(Rt(t,e,o,r),wo(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Je(),r=ln(e),o=Ut(n,r);o.tag=2,t!=null&&(o.callback=t),t=tn(e,o,r),t!==null&&(Rt(t,e,r,n),wo(t,e,r))}};function Ua(e,t,n,r,o,l,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,l,i):t.prototype&&t.prototype.isPureReactComponent?!vr(n,r)||!vr(o,l):!0}function Ba(e,t,n){var r=!1,o=Jt,l=t.contextType;return typeof l=="object"&&l!==null?l=pt(l):(o=tt(t)?pn:Ve.current,r=t.contextTypes,l=(r=r!=null)?Dn(e,o):Jt),t=new t(n,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=No,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=l),t}function Wa(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&No.enqueueReplaceState(t,t.state,null)}function si(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},ql(e);var l=t.contextType;typeof l=="object"&&l!==null?o.context=pt(l):(l=tt(t)?pn:Ve.current,o.context=Dn(e,l)),o.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(ii(e,t,l,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&No.enqueueReplaceState(o,o.state,null),xo(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function qn(e,t){try{var n="",r=t;do n+=ee(r),r=r.return;while(r);var o=n}catch(l){o=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:o,digest:null}}function ai(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function ui(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Bf=typeof WeakMap=="function"?WeakMap:Map;function Ha(e,t,n){n=Ut(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){zo||(zo=!0,Ri=r),ui(e,t)},n}function Ga(e,t,n){n=Ut(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){ui(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(n.callback=function(){ui(e,t),typeof r!="function"&&(rn===null?rn=new Set([this]):rn.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function $a(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Bf;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=td.bind(null,e,t,n),t.then(e,e))}function Va(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function qa(e,t,n,r,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Ut(-1,1),t.tag=2,tn(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var Wf=ne.ReactCurrentOwner,nt=!1;function Xe(e,t,n,r){t.child=e===null?pa(t,null,n,r):Hn(t,e.child,n,r)}function Ka(e,t,n,r,o){n=n.render;var l=t.ref;return $n(t,o),r=ei(e,t,n,r,l,o),n=ti(),e!==null&&!nt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Bt(e,t,o)):(Te&&n&&Fl(t),t.flags|=1,Xe(e,t,r,o),t.child)}function Qa(e,t,n,r,o){if(e===null){var l=n.type;return typeof l=="function"&&!Pi(l)&&l.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=l,Ya(e,t,l,r,o)):(e=Uo(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,(e.lanes&o)===0){var i=l.memoizedProps;if(n=n.compare,n=n!==null?n:vr,n(i,r)&&e.ref===t.ref)return Bt(e,t,o)}return t.flags|=1,e=an(l,r),e.ref=t.ref,e.return=t,t.child=e}function Ya(e,t,n,r,o){if(e!==null){var l=e.memoizedProps;if(vr(l,r)&&e.ref===t.ref)if(nt=!1,t.pendingProps=r=l,(e.lanes&o)!==0)(e.flags&131072)!==0&&(nt=!0);else return t.lanes=e.lanes,Bt(e,t,o)}return ci(e,t,n,r,o)}function Xa(e,t,n){var r=t.pendingProps,o=r.children,l=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ce(Qn,ut),ut|=n;else{if((n&1073741824)===0)return e=l!==null?l.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Ce(Qn,ut),ut|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=l!==null?l.baseLanes:n,Ce(Qn,ut),ut|=r}else l!==null?(r=l.baseLanes|n,t.memoizedState=null):r=n,Ce(Qn,ut),ut|=r;return Xe(e,t,o,n),t.child}function Ja(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function ci(e,t,n,r,o){var l=tt(n)?pn:Ve.current;return l=Dn(t,l),$n(t,o),n=ei(e,t,n,r,l,o),r=ti(),e!==null&&!nt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Bt(e,t,o)):(Te&&r&&Fl(t),t.flags|=1,Xe(e,t,n,o),t.child)}function Za(e,t,n,r,o){if(tt(n)){var l=!0;co(t)}else l=!1;if($n(t,o),t.stateNode===null)To(e,t),Ba(t,n,r),si(t,n,r,o),r=!0;else if(e===null){var i=t.stateNode,f=t.memoizedProps;i.props=f;var h=i.context,R=n.contextType;typeof R=="object"&&R!==null?R=pt(R):(R=tt(n)?pn:Ve.current,R=Dn(t,R));var _=n.getDerivedStateFromProps,P=typeof _=="function"||typeof i.getSnapshotBeforeUpdate=="function";P||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(f!==r||h!==R)&&Wa(t,i,r,R),en=!1;var T=t.memoizedState;i.state=T,xo(t,r,i,o),h=t.memoizedState,f!==r||T!==h||et.current||en?(typeof _=="function"&&(ii(t,n,_,r),h=t.memoizedState),(f=en||Ua(t,n,f,r,T,h,R))?(P||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=h),i.props=r,i.state=h,i.context=R,r=f):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,ma(e,t),f=t.memoizedProps,R=t.type===t.elementType?f:St(t.type,f),i.props=R,P=t.pendingProps,T=i.context,h=n.contextType,typeof h=="object"&&h!==null?h=pt(h):(h=tt(n)?pn:Ve.current,h=Dn(t,h));var D=n.getDerivedStateFromProps;(_=typeof D=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(f!==P||T!==h)&&Wa(t,i,r,h),en=!1,T=t.memoizedState,i.state=T,xo(t,r,i,o);var $=t.memoizedState;f!==P||T!==$||et.current||en?(typeof D=="function"&&(ii(t,n,D,r),$=t.memoizedState),(R=en||Ua(t,n,R,r,T,$,h)||!1)?(_||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,$,h),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,$,h)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||f===e.memoizedProps&&T===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&T===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=$),i.props=r,i.state=$,i.context=h,r=R):(typeof i.componentDidUpdate!="function"||f===e.memoizedProps&&T===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&T===e.memoizedState||(t.flags|=1024),r=!1)}return fi(e,t,n,r,l,o)}function fi(e,t,n,r,o,l){Ja(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return o&&oa(t,n,!1),Bt(e,t,l);r=t.stateNode,Wf.current=t;var f=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=Hn(t,e.child,null,l),t.child=Hn(t,null,f,l)):Xe(e,t,f,l),t.memoizedState=r.state,o&&oa(t,n,!0),t.child}function eu(e){var t=e.stateNode;t.pendingContext?na(e,t.pendingContext,t.pendingContext!==t.context):t.context&&na(e,t.context,!1),Kl(e,t.containerInfo)}function tu(e,t,n,r,o){return Wn(),Bl(o),t.flags|=256,Xe(e,t,n,r),t.child}var di={dehydrated:null,treeContext:null,retryLane:0};function pi(e){return{baseLanes:e,cachePool:null,transitions:null}}function nu(e,t,n){var r=t.pendingProps,o=_e.current,l=!1,i=(t.flags&128)!==0,f;if((f=i)||(f=e!==null&&e.memoizedState===null?!1:(o&2)!==0),f?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),Ce(_e,o&1),e===null)return Ul(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(i=r.children,e=r.fallback,l?(r=t.mode,l=t.child,i={mode:"hidden",children:i},(r&1)===0&&l!==null?(l.childLanes=0,l.pendingProps=i):l=Bo(i,r,0,null),e=En(e,r,n,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=pi(n),t.memoizedState=di,e):hi(t,i));if(o=e.memoizedState,o!==null&&(f=o.dehydrated,f!==null))return Hf(e,t,i,r,f,o,n);if(l){l=r.fallback,i=t.mode,o=e.child,f=o.sibling;var h={mode:"hidden",children:r.children};return(i&1)===0&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=h,t.deletions=null):(r=an(o,h),r.subtreeFlags=o.subtreeFlags&14680064),f!==null?l=an(f,l):(l=En(l,i,n,null),l.flags|=2),l.return=t,r.return=t,r.sibling=l,t.child=r,r=l,l=t.child,i=e.child.memoizedState,i=i===null?pi(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},l.memoizedState=i,l.childLanes=e.childLanes&~n,t.memoizedState=di,r}return l=e.child,e=l.sibling,r=an(l,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function hi(e,t){return t=Bo({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Ao(e,t,n,r){return r!==null&&Bl(r),Hn(t,e.child,null,n),e=hi(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Hf(e,t,n,r,o,l,i){if(n)return t.flags&256?(t.flags&=-257,r=ai(Error(s(422))),Ao(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=r.fallback,o=t.mode,r=Bo({mode:"visible",children:r.children},o,0,null),l=En(l,o,i,null),l.flags|=2,r.return=t,l.return=t,r.sibling=l,t.child=r,(t.mode&1)!==0&&Hn(t,e.child,null,i),t.child.memoizedState=pi(i),t.memoizedState=di,l);if((t.mode&1)===0)return Ao(e,t,i,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var f=r.dgst;return r=f,l=Error(s(419)),r=ai(l,r,void 0),Ao(e,t,i,r)}if(f=(i&e.childLanes)!==0,nt||f){if(r=Ue,r!==null){switch(i&-i){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|i))!==0?0:o,o!==0&&o!==l.retryLane&&(l.retryLane=o,Dt(e,o),Rt(r,e,o,-1))}return _i(),r=ai(Error(s(421))),Ao(e,t,i,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=nd.bind(null,e),o._reactRetry=t,null):(e=l.treeContext,at=Yt(o.nextSibling),st=t,Te=!0,xt=null,e!==null&&(ft[dt++]=Ft,ft[dt++]=bt,ft[dt++]=hn,Ft=e.id,bt=e.overflow,hn=t),t=hi(t,r.children),t.flags|=4096,t)}function ru(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),$l(e.return,t,n)}function mi(e,t,n,r,o){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=r,l.tail=n,l.tailMode=o)}function ou(e,t,n){var r=t.pendingProps,o=r.revealOrder,l=r.tail;if(Xe(e,t,r.children,n),r=_e.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ru(e,n,t);else if(e.tag===19)ru(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(Ce(_e,r),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&So(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),mi(t,!1,o,n,l);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&So(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}mi(t,!0,n,null,l);break;case"together":mi(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function To(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Bt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),wn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=an(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=an(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Gf(e,t,n){switch(t.tag){case 3:eu(t),Wn();break;case 5:ya(t);break;case 1:tt(t.type)&&co(t);break;case 4:Kl(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;Ce(vo,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(Ce(_e,_e.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?nu(e,t,n):(Ce(_e,_e.current&1),e=Bt(e,t,n),e!==null?e.sibling:null);Ce(_e,_e.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return ou(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),Ce(_e,_e.current),r)break;return null;case 22:case 23:return t.lanes=0,Xa(e,t,n)}return Bt(e,t,n)}var lu,gi,iu,su;lu=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},gi=function(){},iu=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,vn(Tt.current);var l=null;switch(n){case"input":o=Y(e,o),r=Y(e,r),l=[];break;case"select":o=M({},o,{value:void 0}),r=M({},r,{value:void 0}),l=[];break;case"textarea":o=jt(e,o),r=jt(e,r),l=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=so)}Yo(n,r);var i;n=null;for(R in o)if(!r.hasOwnProperty(R)&&o.hasOwnProperty(R)&&o[R]!=null)if(R==="style"){var f=o[R];for(i in f)f.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else R!=="dangerouslySetInnerHTML"&&R!=="children"&&R!=="suppressContentEditableWarning"&&R!=="suppressHydrationWarning"&&R!=="autoFocus"&&(m.hasOwnProperty(R)?l||(l=[]):(l=l||[]).push(R,null));for(R in r){var h=r[R];if(f=o?.[R],r.hasOwnProperty(R)&&h!==f&&(h!=null||f!=null))if(R==="style")if(f){for(i in f)!f.hasOwnProperty(i)||h&&h.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in h)h.hasOwnProperty(i)&&f[i]!==h[i]&&(n||(n={}),n[i]=h[i])}else n||(l||(l=[]),l.push(R,n)),n=h;else R==="dangerouslySetInnerHTML"?(h=h?h.__html:void 0,f=f?f.__html:void 0,h!=null&&f!==h&&(l=l||[]).push(R,h)):R==="children"?typeof h!="string"&&typeof h!="number"||(l=l||[]).push(R,""+h):R!=="suppressContentEditableWarning"&&R!=="suppressHydrationWarning"&&(m.hasOwnProperty(R)?(h!=null&&R==="onScroll"&&Ne("scroll",e),l||f===h||(l=[])):(l=l||[]).push(R,h))}n&&(l=l||[]).push("style",n);var R=l;(t.updateQueue=R)&&(t.flags|=4)}},su=function(e,t,n,r){n!==r&&(t.flags|=4)};function Mr(e,t){if(!Te)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ke(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function $f(e,t,n){var r=t.pendingProps;switch(bl(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(t),null;case 1:return tt(t.type)&&uo(),Ke(t),null;case 3:return r=t.stateNode,Vn(),Ae(et),Ae(Ve),Xl(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(mo(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,xt!==null&&(Ni(xt),xt=null))),gi(e,t),Ke(t),null;case 5:Ql(t);var o=vn(Nr.current);if(n=t.type,e!==null&&t.stateNode!=null)iu(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(s(166));return Ke(t),null}if(e=vn(Tt.current),mo(t)){r=t.stateNode,n=t.type;var l=t.memoizedProps;switch(r[At]=t,r[kr]=l,e=(t.mode&1)!==0,n){case"dialog":Ne("cancel",r),Ne("close",r);break;case"iframe":case"object":case"embed":Ne("load",r);break;case"video":case"audio":for(o=0;o<wr.length;o++)Ne(wr[o],r);break;case"source":Ne("error",r);break;case"img":case"image":case"link":Ne("error",r),Ne("load",r);break;case"details":Ne("toggle",r);break;case"input":Re(r,l),Ne("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!l.multiple},Ne("invalid",r);break;case"textarea":Nn(r,l),Ne("invalid",r)}Yo(n,l),o=null;for(var i in l)if(l.hasOwnProperty(i)){var f=l[i];i==="children"?typeof f=="string"?r.textContent!==f&&(l.suppressHydrationWarning!==!0&&io(r.textContent,f,e),o=["children",f]):typeof f=="number"&&r.textContent!==""+f&&(l.suppressHydrationWarning!==!0&&io(r.textContent,f,e),o=["children",""+f]):m.hasOwnProperty(i)&&f!=null&&i==="onScroll"&&Ne("scroll",r)}switch(n){case"input":Cn(r),Ln(r,l,!0);break;case"textarea":Cn(r),Ht(r);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(r.onclick=so)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Zn(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[At]=t,e[kr]=r,lu(e,t,!1,!1),t.stateNode=e;e:{switch(i=Xo(n,r),n){case"dialog":Ne("cancel",e),Ne("close",e),o=r;break;case"iframe":case"object":case"embed":Ne("load",e),o=r;break;case"video":case"audio":for(o=0;o<wr.length;o++)Ne(wr[o],e);o=r;break;case"source":Ne("error",e),o=r;break;case"img":case"image":case"link":Ne("error",e),Ne("load",e),o=r;break;case"details":Ne("toggle",e),o=r;break;case"input":Re(e,r),o=Y(e,r),Ne("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=M({},r,{value:void 0}),Ne("invalid",e);break;case"textarea":Nn(e,r),o=jt(e,r),Ne("invalid",e);break;default:o=r}Yo(n,o),f=o;for(l in f)if(f.hasOwnProperty(l)){var h=f[l];l==="style"?Yi(e,h):l==="dangerouslySetInnerHTML"?(h=h?h.__html:void 0,h!=null&&Ki(e,h)):l==="children"?typeof h=="string"?(n!=="textarea"||h!=="")&&er(e,h):typeof h=="number"&&er(e,""+h):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(m.hasOwnProperty(l)?h!=null&&l==="onScroll"&&Ne("scroll",e):h!=null&&b(e,l,h,i))}switch(n){case"input":Cn(e),Ln(e,r,!1);break;case"textarea":Cn(e),Ht(e);break;case"option":r.value!=null&&e.setAttribute("value",""+me(r.value));break;case"select":e.multiple=!!r.multiple,l=r.value,l!=null?Lt(e,!!r.multiple,l,!1):r.defaultValue!=null&&Lt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=so)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ke(t),null;case 6:if(e&&t.stateNode!=null)su(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(s(166));if(n=vn(Nr.current),vn(Tt.current),mo(t)){if(r=t.stateNode,n=t.memoizedProps,r[At]=t,(l=r.nodeValue!==n)&&(e=st,e!==null))switch(e.tag){case 3:io(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&io(r.nodeValue,n,(e.mode&1)!==0)}l&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[At]=t,t.stateNode=r}return Ke(t),null;case 13:if(Ae(_e),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Te&&at!==null&&(t.mode&1)!==0&&(t.flags&128)===0)ca(),Wn(),t.flags|=98560,l=!1;else if(l=mo(t),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(s(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[At]=t}else Wn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ke(t),l=!1}else xt!==null&&(Ni(xt),xt=null),l=!0;if(!l)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(_e.current&1)!==0?Fe===0&&(Fe=3):_i())),t.updateQueue!==null&&(t.flags|=4),Ke(t),null);case 4:return Vn(),gi(e,t),e===null&&xr(t.stateNode.containerInfo),Ke(t),null;case 10:return Gl(t.type._context),Ke(t),null;case 17:return tt(t.type)&&uo(),Ke(t),null;case 19:if(Ae(_e),l=t.memoizedState,l===null)return Ke(t),null;if(r=(t.flags&128)!==0,i=l.rendering,i===null)if(r)Mr(l,!1);else{if(Fe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=So(e),i!==null){for(t.flags|=128,Mr(l,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)l=n,e=r,l.flags&=14680066,i=l.alternate,i===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=i.childLanes,l.lanes=i.lanes,l.child=i.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=i.memoizedProps,l.memoizedState=i.memoizedState,l.updateQueue=i.updateQueue,l.type=i.type,e=i.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return Ce(_e,_e.current&1|2),t.child}e=e.sibling}l.tail!==null&&je()>Yn&&(t.flags|=128,r=!0,Mr(l,!1),t.lanes=4194304)}else{if(!r)if(e=So(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Mr(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!Te)return Ke(t),null}else 2*je()-l.renderingStartTime>Yn&&n!==1073741824&&(t.flags|=128,r=!0,Mr(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(n=l.last,n!==null?n.sibling=i:t.child=i,l.last=i)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=je(),t.sibling=null,n=_e.current,Ce(_e,r?n&1|2:n&1),t):(Ke(t),null);case 22:case 23:return Ti(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(ut&1073741824)!==0&&(Ke(t),t.subtreeFlags&6&&(t.flags|=8192)):Ke(t),null;case 24:return null;case 25:return null}throw Error(s(156,t.tag))}function Vf(e,t){switch(bl(t),t.tag){case 1:return tt(t.type)&&uo(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Vn(),Ae(et),Ae(Ve),Xl(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Ql(t),null;case 13:if(Ae(_e),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));Wn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ae(_e),null;case 4:return Vn(),null;case 10:return Gl(t.type._context),null;case 22:case 23:return Ti(),null;case 24:return null;default:return null}}var _o=!1,Qe=!1,qf=typeof WeakSet=="function"?WeakSet:Set,W=null;function Kn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Me(e,t,r)}else n.current=null}function vi(e,t,n){try{n()}catch(r){Me(e,t,r)}}var au=!1;function Kf(e,t){if(Tl=Qr,e=Us(),Sl(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{n.nodeType,l.nodeType}catch{n=null;break e}var i=0,f=-1,h=-1,R=0,_=0,P=e,T=null;t:for(;;){for(var D;P!==n||o!==0&&P.nodeType!==3||(f=i+o),P!==l||r!==0&&P.nodeType!==3||(h=i+r),P.nodeType===3&&(i+=P.nodeValue.length),(D=P.firstChild)!==null;)T=P,P=D;for(;;){if(P===e)break t;if(T===n&&++R===o&&(f=i),T===l&&++_===r&&(h=i),(D=P.nextSibling)!==null)break;P=T,T=P.parentNode}P=D}n=f===-1||h===-1?null:{start:f,end:h}}else n=null}n=n||{start:0,end:0}}else n=null;for(_l={focusedElem:e,selectionRange:n},Qr=!1,W=t;W!==null;)if(t=W,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,W=e;else for(;W!==null;){t=W;try{var $=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if($!==null){var V=$.memoizedProps,ze=$.memoizedState,y=t.stateNode,g=y.getSnapshotBeforeUpdate(t.elementType===t.type?V:St(t.type,V),ze);y.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var x=t.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(s(163))}}catch(z){Me(t,t.return,z)}if(e=t.sibling,e!==null){e.return=t.return,W=e;break}W=t.return}return $=au,au=!1,$}function jr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var l=o.destroy;o.destroy=void 0,l!==void 0&&vi(t,n,l)}o=o.next}while(o!==r)}}function Po(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function yi(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function uu(e){var t=e.alternate;t!==null&&(e.alternate=null,uu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[At],delete t[kr],delete t[zl],delete t[_f],delete t[Pf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function cu(e){return e.tag===5||e.tag===3||e.tag===4}function fu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||cu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function wi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=so));else if(r!==4&&(e=e.child,e!==null))for(wi(e,t,n),e=e.sibling;e!==null;)wi(e,t,n),e=e.sibling}function xi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(xi(e,t,n),e=e.sibling;e!==null;)xi(e,t,n),e=e.sibling}var Ge=null,kt=!1;function nn(e,t,n){for(n=n.child;n!==null;)du(e,t,n),n=n.sibling}function du(e,t,n){if(Nt&&typeof Nt.onCommitFiberUnmount=="function")try{Nt.onCommitFiberUnmount(Hr,n)}catch{}switch(n.tag){case 5:Qe||Kn(n,t);case 6:var r=Ge,o=kt;Ge=null,nn(e,t,n),Ge=r,kt=o,Ge!==null&&(kt?(e=Ge,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Ge.removeChild(n.stateNode));break;case 18:Ge!==null&&(kt?(e=Ge,n=n.stateNode,e.nodeType===8?jl(e.parentNode,n):e.nodeType===1&&jl(e,n),fr(e)):jl(Ge,n.stateNode));break;case 4:r=Ge,o=kt,Ge=n.stateNode.containerInfo,kt=!0,nn(e,t,n),Ge=r,kt=o;break;case 0:case 11:case 14:case 15:if(!Qe&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var l=o,i=l.destroy;l=l.tag,i!==void 0&&((l&2)!==0||(l&4)!==0)&&vi(n,t,i),o=o.next}while(o!==r)}nn(e,t,n);break;case 1:if(!Qe&&(Kn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(f){Me(n,t,f)}nn(e,t,n);break;case 21:nn(e,t,n);break;case 22:n.mode&1?(Qe=(r=Qe)||n.memoizedState!==null,nn(e,t,n),Qe=r):nn(e,t,n);break;default:nn(e,t,n)}}function pu(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new qf),t.forEach(function(r){var o=rd.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function Et(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var l=e,i=t,f=i;e:for(;f!==null;){switch(f.tag){case 5:Ge=f.stateNode,kt=!1;break e;case 3:Ge=f.stateNode.containerInfo,kt=!0;break e;case 4:Ge=f.stateNode.containerInfo,kt=!0;break e}f=f.return}if(Ge===null)throw Error(s(160));du(l,i,o),Ge=null,kt=!1;var h=o.alternate;h!==null&&(h.return=null),o.return=null}catch(R){Me(o,t,R)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)hu(t,e),t=t.sibling}function hu(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Et(t,e),Pt(e),r&4){try{jr(3,e,e.return),Po(3,e)}catch(V){Me(e,e.return,V)}try{jr(5,e,e.return)}catch(V){Me(e,e.return,V)}}break;case 1:Et(t,e),Pt(e),r&512&&n!==null&&Kn(n,n.return);break;case 5:if(Et(t,e),Pt(e),r&512&&n!==null&&Kn(n,n.return),e.flags&32){var o=e.stateNode;try{er(o,"")}catch(V){Me(e,e.return,V)}}if(r&4&&(o=e.stateNode,o!=null)){var l=e.memoizedProps,i=n!==null?n.memoizedProps:l,f=e.type,h=e.updateQueue;if(e.updateQueue=null,h!==null)try{f==="input"&&l.type==="radio"&&l.name!=null&&Ye(o,l),Xo(f,i);var R=Xo(f,l);for(i=0;i<h.length;i+=2){var _=h[i],P=h[i+1];_==="style"?Yi(o,P):_==="dangerouslySetInnerHTML"?Ki(o,P):_==="children"?er(o,P):b(o,_,P,R)}switch(f){case"input":Ze(o,l);break;case"textarea":He(o,l);break;case"select":var T=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!l.multiple;var D=l.value;D!=null?Lt(o,!!l.multiple,D,!1):T!==!!l.multiple&&(l.defaultValue!=null?Lt(o,!!l.multiple,l.defaultValue,!0):Lt(o,!!l.multiple,l.multiple?[]:"",!1))}o[kr]=l}catch(V){Me(e,e.return,V)}}break;case 6:if(Et(t,e),Pt(e),r&4){if(e.stateNode===null)throw Error(s(162));o=e.stateNode,l=e.memoizedProps;try{o.nodeValue=l}catch(V){Me(e,e.return,V)}}break;case 3:if(Et(t,e),Pt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{fr(t.containerInfo)}catch(V){Me(e,e.return,V)}break;case 4:Et(t,e),Pt(e);break;case 13:Et(t,e),Pt(e),o=e.child,o.flags&8192&&(l=o.memoizedState!==null,o.stateNode.isHidden=l,!l||o.alternate!==null&&o.alternate.memoizedState!==null||(Ei=je())),r&4&&pu(e);break;case 22:if(_=n!==null&&n.memoizedState!==null,e.mode&1?(Qe=(R=Qe)||_,Et(t,e),Qe=R):Et(t,e),Pt(e),r&8192){if(R=e.memoizedState!==null,(e.stateNode.isHidden=R)&&!_&&(e.mode&1)!==0)for(W=e,_=e.child;_!==null;){for(P=W=_;W!==null;){switch(T=W,D=T.child,T.tag){case 0:case 11:case 14:case 15:jr(4,T,T.return);break;case 1:Kn(T,T.return);var $=T.stateNode;if(typeof $.componentWillUnmount=="function"){r=T,n=T.return;try{t=r,$.props=t.memoizedProps,$.state=t.memoizedState,$.componentWillUnmount()}catch(V){Me(r,n,V)}}break;case 5:Kn(T,T.return);break;case 22:if(T.memoizedState!==null){vu(P);continue}}D!==null?(D.return=T,W=D):vu(P)}_=_.sibling}e:for(_=null,P=e;;){if(P.tag===5){if(_===null){_=P;try{o=P.stateNode,R?(l=o.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(f=P.stateNode,h=P.memoizedProps.style,i=h!=null&&h.hasOwnProperty("display")?h.display:null,f.style.display=Qi("display",i))}catch(V){Me(e,e.return,V)}}}else if(P.tag===6){if(_===null)try{P.stateNode.nodeValue=R?"":P.memoizedProps}catch(V){Me(e,e.return,V)}}else if((P.tag!==22&&P.tag!==23||P.memoizedState===null||P===e)&&P.child!==null){P.child.return=P,P=P.child;continue}if(P===e)break e;for(;P.sibling===null;){if(P.return===null||P.return===e)break e;_===P&&(_=null),P=P.return}_===P&&(_=null),P.sibling.return=P.return,P=P.sibling}}break;case 19:Et(t,e),Pt(e),r&4&&pu(e);break;case 21:break;default:Et(t,e),Pt(e)}}function Pt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(cu(n)){var r=n;break e}n=n.return}throw Error(s(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(er(o,""),r.flags&=-33);var l=fu(e);xi(e,l,o);break;case 3:case 4:var i=r.stateNode.containerInfo,f=fu(e);wi(e,f,i);break;default:throw Error(s(161))}}catch(h){Me(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Qf(e,t,n){W=e,mu(e)}function mu(e,t,n){for(var r=(e.mode&1)!==0;W!==null;){var o=W,l=o.child;if(o.tag===22&&r){var i=o.memoizedState!==null||_o;if(!i){var f=o.alternate,h=f!==null&&f.memoizedState!==null||Qe;f=_o;var R=Qe;if(_o=i,(Qe=h)&&!R)for(W=o;W!==null;)i=W,h=i.child,i.tag===22&&i.memoizedState!==null?yu(o):h!==null?(h.return=i,W=h):yu(o);for(;l!==null;)W=l,mu(l),l=l.sibling;W=o,_o=f,Qe=R}gu(e)}else(o.subtreeFlags&8772)!==0&&l!==null?(l.return=o,W=l):gu(e)}}function gu(e){for(;W!==null;){var t=W;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Qe||Po(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Qe)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:St(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&va(t,l,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}va(t,i,n)}break;case 5:var f=t.stateNode;if(n===null&&t.flags&4){n=f;var h=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":h.autoFocus&&n.focus();break;case"img":h.src&&(n.src=h.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var R=t.alternate;if(R!==null){var _=R.memoizedState;if(_!==null){var P=_.dehydrated;P!==null&&fr(P)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(s(163))}Qe||t.flags&512&&yi(t)}catch(T){Me(t,t.return,T)}}if(t===e){W=null;break}if(n=t.sibling,n!==null){n.return=t.return,W=n;break}W=t.return}}function vu(e){for(;W!==null;){var t=W;if(t===e){W=null;break}var n=t.sibling;if(n!==null){n.return=t.return,W=n;break}W=t.return}}function yu(e){for(;W!==null;){var t=W;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Po(4,t)}catch(h){Me(t,n,h)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(h){Me(t,o,h)}}var l=t.return;try{yi(t)}catch(h){Me(t,l,h)}break;case 5:var i=t.return;try{yi(t)}catch(h){Me(t,i,h)}}}catch(h){Me(t,t.return,h)}if(t===e){W=null;break}var f=t.sibling;if(f!==null){f.return=t.return,W=f;break}W=t.return}}var Yf=Math.ceil,Mo=ne.ReactCurrentDispatcher,Si=ne.ReactCurrentOwner,mt=ne.ReactCurrentBatchConfig,he=0,Ue=null,Oe=null,$e=0,ut=0,Qn=Xt(0),Fe=0,zr=null,wn=0,jo=0,ki=0,Or=null,rt=null,Ei=0,Yn=1/0,Wt=null,zo=!1,Ri=null,rn=null,Oo=!1,on=null,Io=0,Ir=0,Ci=null,Fo=-1,bo=0;function Je(){return(he&6)!==0?je():Fo!==-1?Fo:Fo=je()}function ln(e){return(e.mode&1)===0?1:(he&2)!==0&&$e!==0?$e&-$e:jf.transition!==null?(bo===0&&(bo=fs()),bo):(e=xe,e!==0||(e=window.event,e=e===void 0?16:xs(e.type)),e)}function Rt(e,t,n,r){if(50<Ir)throw Ir=0,Ci=null,Error(s(185));ir(e,n,r),((he&2)===0||e!==Ue)&&(e===Ue&&((he&2)===0&&(jo|=n),Fe===4&&sn(e,$e)),ot(e,r),n===1&&he===0&&(t.mode&1)===0&&(Yn=je()+500,fo&&Zt()))}function ot(e,t){var n=e.callbackNode;Mc(e,t);var r=Vr(e,e===Ue?$e:0);if(r===0)n!==null&&as(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&as(n),t===1)e.tag===0?Mf(xu.bind(null,e)):la(xu.bind(null,e)),Af(function(){(he&6)===0&&Zt()}),n=null;else{switch(ds(r)){case 1:n=ol;break;case 4:n=us;break;case 16:n=Wr;break;case 536870912:n=cs;break;default:n=Wr}n=Au(n,wu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function wu(e,t){if(Fo=-1,bo=0,(he&6)!==0)throw Error(s(327));var n=e.callbackNode;if(Xn()&&e.callbackNode!==n)return null;var r=Vr(e,e===Ue?$e:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Do(e,r);else{t=r;var o=he;he|=2;var l=ku();(Ue!==e||$e!==t)&&(Wt=null,Yn=je()+500,Sn(e,t));do try{Zf();break}catch(f){Su(e,f)}while(!0);Hl(),Mo.current=l,he=o,Oe!==null?t=0:(Ue=null,$e=0,t=Fe)}if(t!==0){if(t===2&&(o=ll(e),o!==0&&(r=o,t=Li(e,o))),t===1)throw n=zr,Sn(e,0),sn(e,r),ot(e,je()),n;if(t===6)sn(e,r);else{if(o=e.current.alternate,(r&30)===0&&!Xf(o)&&(t=Do(e,r),t===2&&(l=ll(e),l!==0&&(r=l,t=Li(e,l))),t===1))throw n=zr,Sn(e,0),sn(e,r),ot(e,je()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(s(345));case 2:kn(e,rt,Wt);break;case 3:if(sn(e,r),(r&130023424)===r&&(t=Ei+500-je(),10<t)){if(Vr(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){Je(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Ml(kn.bind(null,e,rt,Wt),t);break}kn(e,rt,Wt);break;case 4:if(sn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var i=31-yt(r);l=1<<i,i=t[i],i>o&&(o=i),r&=~l}if(r=o,r=je()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Yf(r/1960))-r,10<r){e.timeoutHandle=Ml(kn.bind(null,e,rt,Wt),r);break}kn(e,rt,Wt);break;case 5:kn(e,rt,Wt);break;default:throw Error(s(329))}}}return ot(e,je()),e.callbackNode===n?wu.bind(null,e):null}function Li(e,t){var n=Or;return e.current.memoizedState.isDehydrated&&(Sn(e,t).flags|=256),e=Do(e,t),e!==2&&(t=rt,rt=n,t!==null&&Ni(t)),e}function Ni(e){rt===null?rt=e:rt.push.apply(rt,e)}function Xf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],l=o.getSnapshot;o=o.value;try{if(!wt(l(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function sn(e,t){for(t&=~ki,t&=~jo,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-yt(t),r=1<<n;e[n]=-1,t&=~r}}function xu(e){if((he&6)!==0)throw Error(s(327));Xn();var t=Vr(e,0);if((t&1)===0)return ot(e,je()),null;var n=Do(e,t);if(e.tag!==0&&n===2){var r=ll(e);r!==0&&(t=r,n=Li(e,r))}if(n===1)throw n=zr,Sn(e,0),sn(e,t),ot(e,je()),n;if(n===6)throw Error(s(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,kn(e,rt,Wt),ot(e,je()),null}function Ai(e,t){var n=he;he|=1;try{return e(t)}finally{he=n,he===0&&(Yn=je()+500,fo&&Zt())}}function xn(e){on!==null&&on.tag===0&&(he&6)===0&&Xn();var t=he;he|=1;var n=mt.transition,r=xe;try{if(mt.transition=null,xe=1,e)return e()}finally{xe=r,mt.transition=n,he=t,(he&6)===0&&Zt()}}function Ti(){ut=Qn.current,Ae(Qn)}function Sn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Nf(n)),Oe!==null)for(n=Oe.return;n!==null;){var r=n;switch(bl(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&uo();break;case 3:Vn(),Ae(et),Ae(Ve),Xl();break;case 5:Ql(r);break;case 4:Vn();break;case 13:Ae(_e);break;case 19:Ae(_e);break;case 10:Gl(r.type._context);break;case 22:case 23:Ti()}n=n.return}if(Ue=e,Oe=e=an(e.current,null),$e=ut=t,Fe=0,zr=null,ki=jo=wn=0,rt=Or=null,gn!==null){for(t=0;t<gn.length;t++)if(n=gn[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,l=n.pending;if(l!==null){var i=l.next;l.next=o,r.next=i}n.pending=r}gn=null}return e}function Su(e,t){do{var n=Oe;try{if(Hl(),ko.current=Lo,Eo){for(var r=Pe.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}Eo=!1}if(yn=0,De=Ie=Pe=null,Ar=!1,Tr=0,Si.current=null,n===null||n.return===null){Fe=1,zr=t,Oe=null;break}e:{var l=e,i=n.return,f=n,h=t;if(t=$e,f.flags|=32768,h!==null&&typeof h=="object"&&typeof h.then=="function"){var R=h,_=f,P=_.tag;if((_.mode&1)===0&&(P===0||P===11||P===15)){var T=_.alternate;T?(_.updateQueue=T.updateQueue,_.memoizedState=T.memoizedState,_.lanes=T.lanes):(_.updateQueue=null,_.memoizedState=null)}var D=Va(i);if(D!==null){D.flags&=-257,qa(D,i,f,l,t),D.mode&1&&$a(l,R,t),t=D,h=R;var $=t.updateQueue;if($===null){var V=new Set;V.add(h),t.updateQueue=V}else $.add(h);break e}else{if((t&1)===0){$a(l,R,t),_i();break e}h=Error(s(426))}}else if(Te&&f.mode&1){var ze=Va(i);if(ze!==null){(ze.flags&65536)===0&&(ze.flags|=256),qa(ze,i,f,l,t),Bl(qn(h,f));break e}}l=h=qn(h,f),Fe!==4&&(Fe=2),Or===null?Or=[l]:Or.push(l),l=i;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var y=Ha(l,h,t);ga(l,y);break e;case 1:f=h;var g=l.type,x=l.stateNode;if((l.flags&128)===0&&(typeof g.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(rn===null||!rn.has(x)))){l.flags|=65536,t&=-t,l.lanes|=t;var z=Ga(l,f,t);ga(l,z);break e}}l=l.return}while(l!==null)}Ru(n)}catch(K){t=K,Oe===n&&n!==null&&(Oe=n=n.return);continue}break}while(!0)}function ku(){var e=Mo.current;return Mo.current=Lo,e===null?Lo:e}function _i(){(Fe===0||Fe===3||Fe===2)&&(Fe=4),Ue===null||(wn&268435455)===0&&(jo&268435455)===0||sn(Ue,$e)}function Do(e,t){var n=he;he|=2;var r=ku();(Ue!==e||$e!==t)&&(Wt=null,Sn(e,t));do try{Jf();break}catch(o){Su(e,o)}while(!0);if(Hl(),he=n,Mo.current=r,Oe!==null)throw Error(s(261));return Ue=null,$e=0,Fe}function Jf(){for(;Oe!==null;)Eu(Oe)}function Zf(){for(;Oe!==null&&!Ec();)Eu(Oe)}function Eu(e){var t=Nu(e.alternate,e,ut);e.memoizedProps=e.pendingProps,t===null?Ru(e):Oe=t,Si.current=null}function Ru(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=$f(n,t,ut),n!==null){Oe=n;return}}else{if(n=Vf(n,t),n!==null){n.flags&=32767,Oe=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Fe=6,Oe=null;return}}if(t=t.sibling,t!==null){Oe=t;return}Oe=t=e}while(t!==null);Fe===0&&(Fe=5)}function kn(e,t,n){var r=xe,o=mt.transition;try{mt.transition=null,xe=1,ed(e,t,n,r)}finally{mt.transition=o,xe=r}return null}function ed(e,t,n,r){do Xn();while(on!==null);if((he&6)!==0)throw Error(s(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(s(177));e.callbackNode=null,e.callbackPriority=0;var l=n.lanes|n.childLanes;if(jc(e,l),e===Ue&&(Oe=Ue=null,$e=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Oo||(Oo=!0,Au(Wr,function(){return Xn(),null})),l=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||l){l=mt.transition,mt.transition=null;var i=xe;xe=1;var f=he;he|=4,Si.current=null,Kf(e,n),hu(n,e),xf(_l),Qr=!!Tl,_l=Tl=null,e.current=n,Qf(n),Rc(),he=f,xe=i,mt.transition=l}else e.current=n;if(Oo&&(Oo=!1,on=e,Io=o),l=e.pendingLanes,l===0&&(rn=null),Nc(n.stateNode),ot(e,je()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(zo)throw zo=!1,e=Ri,Ri=null,e;return(Io&1)!==0&&e.tag!==0&&Xn(),l=e.pendingLanes,(l&1)!==0?e===Ci?Ir++:(Ir=0,Ci=e):Ir=0,Zt(),null}function Xn(){if(on!==null){var e=ds(Io),t=mt.transition,n=xe;try{if(mt.transition=null,xe=16>e?16:e,on===null)var r=!1;else{if(e=on,on=null,Io=0,(he&6)!==0)throw Error(s(331));var o=he;for(he|=4,W=e.current;W!==null;){var l=W,i=l.child;if((W.flags&16)!==0){var f=l.deletions;if(f!==null){for(var h=0;h<f.length;h++){var R=f[h];for(W=R;W!==null;){var _=W;switch(_.tag){case 0:case 11:case 15:jr(8,_,l)}var P=_.child;if(P!==null)P.return=_,W=P;else for(;W!==null;){_=W;var T=_.sibling,D=_.return;if(uu(_),_===R){W=null;break}if(T!==null){T.return=D,W=T;break}W=D}}}var $=l.alternate;if($!==null){var V=$.child;if(V!==null){$.child=null;do{var ze=V.sibling;V.sibling=null,V=ze}while(V!==null)}}W=l}}if((l.subtreeFlags&2064)!==0&&i!==null)i.return=l,W=i;else e:for(;W!==null;){if(l=W,(l.flags&2048)!==0)switch(l.tag){case 0:case 11:case 15:jr(9,l,l.return)}var y=l.sibling;if(y!==null){y.return=l.return,W=y;break e}W=l.return}}var g=e.current;for(W=g;W!==null;){i=W;var x=i.child;if((i.subtreeFlags&2064)!==0&&x!==null)x.return=i,W=x;else e:for(i=g;W!==null;){if(f=W,(f.flags&2048)!==0)try{switch(f.tag){case 0:case 11:case 15:Po(9,f)}}catch(K){Me(f,f.return,K)}if(f===i){W=null;break e}var z=f.sibling;if(z!==null){z.return=f.return,W=z;break e}W=f.return}}if(he=o,Zt(),Nt&&typeof Nt.onPostCommitFiberRoot=="function")try{Nt.onPostCommitFiberRoot(Hr,e)}catch{}r=!0}return r}finally{xe=n,mt.transition=t}}return!1}function Cu(e,t,n){t=qn(n,t),t=Ha(e,t,1),e=tn(e,t,1),t=Je(),e!==null&&(ir(e,1,t),ot(e,t))}function Me(e,t,n){if(e.tag===3)Cu(e,e,n);else for(;t!==null;){if(t.tag===3){Cu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(rn===null||!rn.has(r))){e=qn(n,e),e=Ga(t,e,1),t=tn(t,e,1),e=Je(),t!==null&&(ir(t,1,e),ot(t,e));break}}t=t.return}}function td(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Je(),e.pingedLanes|=e.suspendedLanes&n,Ue===e&&($e&n)===n&&(Fe===4||Fe===3&&($e&130023424)===$e&&500>je()-Ei?Sn(e,0):ki|=n),ot(e,t)}function Lu(e,t){t===0&&((e.mode&1)===0?t=1:(t=$r,$r<<=1,($r&130023424)===0&&($r=4194304)));var n=Je();e=Dt(e,t),e!==null&&(ir(e,t,n),ot(e,n))}function nd(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Lu(e,n)}function rd(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(s(314))}r!==null&&r.delete(t),Lu(e,n)}var Nu;Nu=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||et.current)nt=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return nt=!1,Gf(e,t,n);nt=(e.flags&131072)!==0}else nt=!1,Te&&(t.flags&1048576)!==0&&ia(t,ho,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;To(e,t),e=t.pendingProps;var o=Dn(t,Ve.current);$n(t,n),o=ei(null,t,r,e,o,n);var l=ti();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,tt(r)?(l=!0,co(t)):l=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,ql(t),o.updater=No,t.stateNode=o,o._reactInternals=t,si(t,r,e,n),t=fi(null,t,r,!0,l,n)):(t.tag=0,Te&&l&&Fl(t),Xe(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(To(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=ld(r),e=St(r,e),o){case 0:t=ci(null,t,r,e,n);break e;case 1:t=Za(null,t,r,e,n);break e;case 11:t=Ka(null,t,r,e,n);break e;case 14:t=Qa(null,t,r,St(r.type,e),n);break e}throw Error(s(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:St(r,o),ci(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:St(r,o),Za(e,t,r,o,n);case 3:e:{if(eu(t),e===null)throw Error(s(387));r=t.pendingProps,l=t.memoizedState,o=l.element,ma(e,t),xo(t,r,null,n);var i=t.memoizedState;if(r=i.element,l.isDehydrated)if(l={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){o=qn(Error(s(423)),t),t=tu(e,t,r,n,o);break e}else if(r!==o){o=qn(Error(s(424)),t),t=tu(e,t,r,n,o);break e}else for(at=Yt(t.stateNode.containerInfo.firstChild),st=t,Te=!0,xt=null,n=pa(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Wn(),r===o){t=Bt(e,t,n);break e}Xe(e,t,r,n)}t=t.child}return t;case 5:return ya(t),e===null&&Ul(t),r=t.type,o=t.pendingProps,l=e!==null?e.memoizedProps:null,i=o.children,Pl(r,o)?i=null:l!==null&&Pl(r,l)&&(t.flags|=32),Ja(e,t),Xe(e,t,i,n),t.child;case 6:return e===null&&Ul(t),null;case 13:return nu(e,t,n);case 4:return Kl(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Hn(t,null,r,n):Xe(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:St(r,o),Ka(e,t,r,o,n);case 7:return Xe(e,t,t.pendingProps,n),t.child;case 8:return Xe(e,t,t.pendingProps.children,n),t.child;case 12:return Xe(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,l=t.memoizedProps,i=o.value,Ce(vo,r._currentValue),r._currentValue=i,l!==null)if(wt(l.value,i)){if(l.children===o.children&&!et.current){t=Bt(e,t,n);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var f=l.dependencies;if(f!==null){i=l.child;for(var h=f.firstContext;h!==null;){if(h.context===r){if(l.tag===1){h=Ut(-1,n&-n),h.tag=2;var R=l.updateQueue;if(R!==null){R=R.shared;var _=R.pending;_===null?h.next=h:(h.next=_.next,_.next=h),R.pending=h}}l.lanes|=n,h=l.alternate,h!==null&&(h.lanes|=n),$l(l.return,n,t),f.lanes|=n;break}h=h.next}}else if(l.tag===10)i=l.type===t.type?null:l.child;else if(l.tag===18){if(i=l.return,i===null)throw Error(s(341));i.lanes|=n,f=i.alternate,f!==null&&(f.lanes|=n),$l(i,n,t),i=l.sibling}else i=l.child;if(i!==null)i.return=l;else for(i=l;i!==null;){if(i===t){i=null;break}if(l=i.sibling,l!==null){l.return=i.return,i=l;break}i=i.return}l=i}Xe(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,$n(t,n),o=pt(o),r=r(o),t.flags|=1,Xe(e,t,r,n),t.child;case 14:return r=t.type,o=St(r,t.pendingProps),o=St(r.type,o),Qa(e,t,r,o,n);case 15:return Ya(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:St(r,o),To(e,t),t.tag=1,tt(r)?(e=!0,co(t)):e=!1,$n(t,n),Ba(t,r,o),si(t,r,o,n),fi(null,t,r,!0,e,n);case 19:return ou(e,t,n);case 22:return Xa(e,t,n)}throw Error(s(156,t.tag))};function Au(e,t){return ss(e,t)}function od(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function gt(e,t,n,r){return new od(e,t,n,r)}function Pi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ld(e){if(typeof e=="function")return Pi(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ae)return 11;if(e===pe)return 14}return 2}function an(e,t){var n=e.alternate;return n===null?(n=gt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Uo(e,t,n,r,o,l){var i=2;if(r=e,typeof e=="function")Pi(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case le:return En(n.children,o,l,t);case Q:i=8,o|=8;break;case se:return e=gt(12,n,t,o|2),e.elementType=se,e.lanes=l,e;case oe:return e=gt(13,n,t,o),e.elementType=oe,e.lanes=l,e;case fe:return e=gt(19,n,t,o),e.elementType=fe,e.lanes=l,e;case ie:return Bo(n,o,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ve:i=10;break e;case Le:i=9;break e;case ae:i=11;break e;case pe:i=14;break e;case ue:i=16,r=null;break e}throw Error(s(130,e==null?e:typeof e,""))}return t=gt(i,n,t,o),t.elementType=e,t.type=r,t.lanes=l,t}function En(e,t,n,r){return e=gt(7,e,r,t),e.lanes=n,e}function Bo(e,t,n,r){return e=gt(22,e,r,t),e.elementType=ie,e.lanes=n,e.stateNode={isHidden:!1},e}function Mi(e,t,n){return e=gt(6,e,null,t),e.lanes=n,e}function ji(e,t,n){return t=gt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function id(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=il(0),this.expirationTimes=il(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=il(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function zi(e,t,n,r,o,l,i,f,h){return e=new id(e,t,n,f,h),t===1?(t=1,l===!0&&(t|=8)):t=0,l=gt(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},ql(l),e}function sd(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:re,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Tu(e){if(!e)return Jt;e=e._reactInternals;e:{if(fn(e)!==e||e.tag!==1)throw Error(s(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(tt(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(s(171))}if(e.tag===1){var n=e.type;if(tt(n))return ra(e,n,t)}return t}function _u(e,t,n,r,o,l,i,f,h){return e=zi(n,r,!0,e,o,l,i,f,h),e.context=Tu(null),n=e.current,r=Je(),o=ln(n),l=Ut(r,o),l.callback=t??null,tn(n,l,o),e.current.lanes=o,ir(e,o,r),ot(e,r),e}function Wo(e,t,n,r){var o=t.current,l=Je(),i=ln(o);return n=Tu(n),t.context===null?t.context=n:t.pendingContext=n,t=Ut(l,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=tn(o,t,i),e!==null&&(Rt(e,o,i,l),wo(e,o,i)),i}function Ho(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Pu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Oi(e,t){Pu(e,t),(e=e.alternate)&&Pu(e,t)}function ad(){return null}var Mu=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ii(e){this._internalRoot=e}Go.prototype.render=Ii.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));Wo(e,t,null,null)},Go.prototype.unmount=Ii.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;xn(function(){Wo(null,e,null,null)}),t[Ot]=null}};function Go(e){this._internalRoot=e}Go.prototype.unstable_scheduleHydration=function(e){if(e){var t=ms();e={blockedOn:null,target:e,priority:t};for(var n=0;n<qt.length&&t!==0&&t<qt[n].priority;n++);qt.splice(n,0,e),n===0&&ys(e)}};function Fi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function $o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function ju(){}function ud(e,t,n,r,o){if(o){if(typeof r=="function"){var l=r;r=function(){var R=Ho(i);l.call(R)}}var i=_u(t,r,e,0,null,!1,!1,"",ju);return e._reactRootContainer=i,e[Ot]=i.current,xr(e.nodeType===8?e.parentNode:e),xn(),i}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var f=r;r=function(){var R=Ho(h);f.call(R)}}var h=zi(e,0,!1,null,null,!1,!1,"",ju);return e._reactRootContainer=h,e[Ot]=h.current,xr(e.nodeType===8?e.parentNode:e),xn(function(){Wo(t,h,n,r)}),h}function Vo(e,t,n,r,o){var l=n._reactRootContainer;if(l){var i=l;if(typeof o=="function"){var f=o;o=function(){var h=Ho(i);f.call(h)}}Wo(t,i,e,o)}else i=ud(n,t,e,o,r);return Ho(i)}ps=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=lr(t.pendingLanes);n!==0&&(sl(t,n|1),ot(t,je()),(he&6)===0&&(Yn=je()+500,Zt()))}break;case 13:xn(function(){var r=Dt(e,1);if(r!==null){var o=Je();Rt(r,e,1,o)}}),Oi(e,1)}},al=function(e){if(e.tag===13){var t=Dt(e,134217728);if(t!==null){var n=Je();Rt(t,e,134217728,n)}Oi(e,134217728)}},hs=function(e){if(e.tag===13){var t=ln(e),n=Dt(e,t);if(n!==null){var r=Je();Rt(n,e,t,r)}Oi(e,t)}},ms=function(){return xe},gs=function(e,t){var n=xe;try{return xe=e,t()}finally{xe=n}},el=function(e,t,n){switch(t){case"input":if(Ze(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=ao(r);if(!o)throw Error(s(90));Jn(r),Ze(r,o)}}}break;case"textarea":He(e,n);break;case"select":t=n.value,t!=null&&Lt(e,!!n.multiple,t,!1)}},es=Ai,ts=xn;var cd={usingClientEntryPoint:!1,Events:[Er,Fn,ao,Ji,Zi,Ai]},Fr={findFiberByHostInstance:dn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},fd={bundleType:Fr.bundleType,version:Fr.version,rendererPackageName:Fr.rendererPackageName,rendererConfig:Fr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ne.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=ls(e),e===null?null:e.stateNode},findFiberByHostInstance:Fr.findFiberByHostInstance||ad,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var qo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!qo.isDisabled&&qo.supportsFiber)try{Hr=qo.inject(fd),Nt=qo}catch{}}return lt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=cd,lt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Fi(t))throw Error(s(200));return sd(e,t,null,n)},lt.createRoot=function(e,t){if(!Fi(e))throw Error(s(299));var n=!1,r="",o=Mu;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=zi(e,1,!1,null,null,n,!1,r,o),e[Ot]=t.current,xr(e.nodeType===8?e.parentNode:e),new Ii(t)},lt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=ls(t),e=e===null?null:e.stateNode,e},lt.flushSync=function(e){return xn(e)},lt.hydrate=function(e,t,n){if(!$o(t))throw Error(s(200));return Vo(null,e,t,!0,n)},lt.hydrateRoot=function(e,t,n){if(!Fi(e))throw Error(s(405));var r=n!=null&&n.hydratedSources||null,o=!1,l="",i=Mu;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=_u(t,null,e,1,n??null,o,!1,l,i),e[Ot]=t.current,xr(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new Go(t)},lt.render=function(e,t,n){if(!$o(t))throw Error(s(200));return Vo(null,e,t,!1,n)},lt.unmountComponentAtNode=function(e){if(!$o(e))throw Error(s(40));return e._reactRootContainer?(xn(function(){Vo(null,null,e,!1,function(){e._reactRootContainer=null,e[Ot]=null})}),!0):!1},lt.unstable_batchedUpdates=Ai,lt.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!$o(n))throw Error(s(200));if(e==null||e._reactInternals===void 0)throw Error(s(38));return Vo(e,t,n,!1,r)},lt.version="18.3.1-next-f1338f8080-20240426",lt}var Bu;function Ed(){if(Bu)return Ui.exports;Bu=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(u){console.error(u)}}return a(),Ui.exports=kd(),Ui.exports}var Wu;function Rd(){if(Wu)return Ko;Wu=1;var a=Ed();return Ko.createRoot=a.createRoot,Ko.hydrateRoot=a.hydrateRoot,Ko}var Cd=Rd();async function Ld(){try{const a=await fetch("menu.json",{cache:"no-store"});if(!a.ok)throw new Error(`HTTP ${a.status}`);return Qo(await a.json())}catch{}try{const a=await fetch("config.xml",{cache:"no-store"});if(!a.ok)throw new Error(`HTTP ${a.status}`);return Qo(Nd(await a.text()))}catch{}try{return Qo(JSON.parse(`{\r
  "__help": "MENU MAKER: open de app en druk op M (of het potlood-icoon) om alles visueel te bewerken en op te slaan. HANDMATIG: bewerk dit bestand direct (prijzen, namen, secties) en ververs de pagina. Lege velden mag je laten weg. Kleur-stipjes: dot = g (groen) / o (oranje) / r (rood). Kolom: col = 1/2/3 (poster-layout).",\r
  "profiles": {\r
    "tv": {\r
      "id": "tv",\r
      "layout": "poster",\r
      "textScale": 1.3,\r
      "fontFamily": "Poppins",\r
      "rotationSeconds": 0,\r
      "background": "smoke",\r
      "bgSpeed": 3.4,\r
      "bgGain": 1,\r
      "showIllustration": true,\r
      "showMenuButton": false,\r
      "menuButtonLabel": "",\r
      "menuButtonColor": "neon",\r
      "menuButtonSize": 0.7,\r
      "qrScale": 1,\r
      "qrTitle": "REVIEW US",\r
      "footerTextScale": 1,\r
      "showProductInfo": false,\r
      "menuFx": false,\r
      "liquidGlass": false,\r
      "perfMode": "light",\r
      "fxGlow": 1,\r
      "smokeIntensity": 1,\r
      "calm": false,\r
      "clouds": "off",\r
      "cloudSpeed": 1,\r
      "cloudDensity": 1,\r
      "cloudTint": "#8fe07a",\r
      "theme": "dark",\r
      "xmasWeight": 1,\r
      "hueShift": 0,\r
      "saturation": 1\r
    },\r
    "ipad": {\r
      "id": "ipad",\r
      "layout": "auto",\r
      "textScale": 1.5,\r
      "fontFamily": "Poppins",\r
      "rotationSeconds": 0,\r
      "background": "smoke",\r
      "bgSpeed": 4.1,\r
      "bgGain": 1,\r
      "showIllustration": true,\r
      "showMenuButton": true,\r
      "menuButtonLabel": "",\r
      "menuButtonColor": "neon",\r
      "menuButtonSize": 0.7,\r
      "qrScale": 1,\r
      "qrTitle": "REVIEW US",\r
      "footerTextScale": 1,\r
      "showProductInfo": true,\r
      "menuFx": false,\r
      "liquidGlass": false,\r
      "perfMode": "light",\r
      "fxGlow": 1,\r
      "smokeIntensity": 1,\r
      "calm": false,\r
      "clouds": "off",\r
      "cloudSpeed": 1,\r
      "cloudDensity": 1,\r
      "cloudTint": "#8fe07a",\r
      "theme": "dark",\r
      "xmasWeight": 1,\r
      "hueShift": 0,\r
      "saturation": 1\r
    },\r
    "mobiel": {\r
      "id": "mobiel",\r
      "layout": "auto",\r
      "textScale": 0.95,\r
      "fontFamily": "Poppins",\r
      "rotationSeconds": 0,\r
      "background": "smoke",\r
      "bgSpeed": 1.2,\r
      "bgGain": 1,\r
      "showIllustration": false,\r
      "showMenuButton": true,\r
      "menuButtonLabel": "",\r
      "menuButtonColor": "neon",\r
      "menuButtonSize": 0.7,\r
      "qrScale": 1,\r
      "qrTitle": "REVIEW US",\r
      "footerTextScale": 1,\r
      "showProductInfo": true,\r
      "menuFx": false,\r
      "liquidGlass": false,\r
      "perfMode": "balanced",\r
      "fxGlow": 1,\r
      "smokeIntensity": 1,\r
      "calm": false,\r
      "clouds": "off",\r
      "cloudSpeed": 1,\r
      "cloudDensity": 1,\r
      "cloudTint": "#8fe07a",\r
      "theme": "dark",\r
      "xmasWeight": 1,\r
      "hueShift": 0,\r
      "saturation": 1\r
    }\r
  },\r
  "legend": {\r
    "strains": [\r
      {\r
        "name": "Sativa",\r
        "color": "grn",\r
        "text": "Uplifting, energizing, and cerebral effects."\r
      },\r
      {\r
        "name": "Indica",\r
        "color": "red",\r
        "text": "Relaxing, sedating, and body-centered effects."\r
      },\r
      {\r
        "name": "Hybrid",\r
        "color": "org",\r
        "text": "Combination of sativa and indica, offering varied effects based on the dominant strain."\r
      }\r
    ],\r
    "note": "Only pure joints are not mixed with tobacco*"\r
  },\r
  "illustrations": {\r
    "weed": "hand-joint.png",\r
    "drinks": "",\r
    "qr": "qr-review.jpg",\r
    "qrText": "SHARE YOUR EXPERIENCE"\r
  },\r
  "footer": {\r
    "socials": [\r
      {\r
        "icon": "instagram",\r
        "l1": "FOLLOW US",\r
        "l2": "@HAPPYDAYSAMSTERDAM"\r
      },\r
      {\r
        "icon": "mail",\r
        "l1": "MEMBERSHIP & QUESTIONS",\r
        "l2": "HAPPYDAYSMEMBERS@GMAIL.COM"\r
      }\r
    ]\r
  },\r
  "cards": [\r
    {\r
      "id": "menu",\r
      "label": "Menukaart",\r
      "type": "weed",\r
      "legend": true,\r
      "headerLayout": "default",\r
      "colWidths": [\r
        1,\r
        1,\r
        1\r
      ],\r
      "sections": [\r
        {\r
          "name": "WEED",\r
          "unit": "1.0 GR",\r
          "col": 1,\r
          "fontSize": 1,\r
          "weights": [\r
            1\r
          ],\r
          "items": [\r
            {\r
              "name": "ORACLE OCTANE",\r
              "price": "18.50",\r
              "dot": "r",\r
              "sub": "NEW!",\r
              "trophy": false,\r
              "flag": "us",\r
              "group": false\r
            },\r
            {\r
              "name": "SKYWALKER",\r
              "price": "16.00",\r
              "dot": "o",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "FRUITY PEBBLES",\r
              "price": "16.00",\r
              "dot": "o",\r
              "sub": "NEW!",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "GLITTER BOMB",\r
              "price": "15.00",\r
              "dot": "r",\r
              "sub": "NEW!",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "KILIMANJARO",\r
              "price": "13.00",\r
              "dot": "g",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "CALI KUSH",\r
              "price": "12.50",\r
              "dot": "r",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "AMNESIA",\r
              "price": "11.00",\r
              "dot": "g",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "ORGANIC GREEN",\r
              "price": "10.00",\r
              "dot": "g",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "ZENSATION",\r
              "price": "10.00",\r
              "dot": "r",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "ORANGE GLUE",\r
              "price": "9.50",\r
              "dot": "o",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "WHITE SHARK",\r
              "price": "8.50",\r
              "dot": "r",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "",\r
              "price": "",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "",\r
              "price": "",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            }\r
          ]\r
        },\r
        {\r
          "name": "HASH",\r
          "unit": "1.0 GR",\r
          "col": 2,\r
          "fontSize": 1,\r
          "weights": [\r
            1\r
          ],\r
          "items": [\r
            {\r
              "name": "LAVA CAKE",\r
              "price": "17.00",\r
              "dot": "g",\r
              "sub": "",\r
              "trophy": true,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "24K",\r
              "price": "16.00",\r
              "dot": "r",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "ROYAL",\r
              "price": "12.00",\r
              "dot": "r",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "MORROCAN DREAM",\r
              "price": "11.00",\r
              "dot": "o",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "CHOCO FUDGE",\r
              "price": "10.00",\r
              "dot": "o",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "SUPER POLM",\r
              "price": "8.50",\r
              "dot": "r",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "",\r
              "price": "",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "",\r
              "price": "",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            }\r
          ]\r
        },\r
        {\r
          "name": "EDIBLES",\r
          "unit": "1 PCS. (0,5GR)",\r
          "col": 2,\r
          "fontSize": 1,\r
          "weights": [],\r
          "items": [\r
            {\r
              "name": "GOLDEN MOON",\r
              "price": "10.00",\r
              "dot": "r",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "PASTRY COOKIES",\r
              "price": "9.00",\r
              "dot": "o",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "BROWNIE",\r
              "price": "9.00",\r
              "dot": "o",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "",\r
              "price": "",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "",\r
              "price": "",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            }\r
          ]\r
        },\r
        {\r
          "name": "PRE-ROLLED JOINTS",\r
          "unit": "1 PCS",\r
          "col": 3,\r
          "fontSize": 1,\r
          "weights": [],\r
          "items": [\r
            {\r
              "name": "PURE JOINT",\r
              "price": "11.00",\r
              "dot": "g",\r
              "sub": "",\r
              "trophy": true,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "PURE JOINT",\r
              "price": "9.00",\r
              "dot": "r",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "KUSH JOINT",\r
              "price": "5.50",\r
              "dot": "r",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "AMNESIA JOINT",\r
              "price": "5.50",\r
              "dot": "g",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "CHOCO FUDGE JOINT",\r
              "price": "5.50",\r
              "dot": "o",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "SUPER POLM JOINT",\r
              "price": "5.00",\r
              "dot": "r",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "ZENSATION JOINT",\r
              "price": "4.50",\r
              "dot": "r",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "",\r
              "price": "",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "",\r
              "price": "",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            }\r
          ]\r
        }\r
      ]\r
    },\r
    {\r
      "id": "drinks",\r
      "label": "Drankenkaart",\r
      "type": "drinks",\r
      "legend": false,\r
      "headerLayout": "centered",\r
      "colWidths": [\r
        1,\r
        1,\r
        1\r
      ],\r
      "footer": {\r
        "socials": [\r
          {\r
            "icon": "instagram",\r
            "l1": "FOLLOW US",\r
            "l2": "@HAPPYDAYSAMSTERDAM"\r
          },\r
          {\r
            "icon": "mail",\r
            "l1": "MEMBERSHIP & QUESTIONS",\r
            "l2": "HAPPYDAYSMEMBERS@GMAIL.COM"\r
          }\r
        ]\r
      },\r
      "sections": [\r
        {\r
          "name": "JUICES",\r
          "unit": "",\r
          "col": 3,\r
          "fontSize": 1,\r
          "weights": [],\r
          "items": [\r
            {\r
              "name": "TROPICAL",\r
              "price": "3.00",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "POMEGRANATE",\r
              "price": "3.00",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "MANGO",\r
              "price": "3.00",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "APPLE",\r
              "price": "3.00",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "APPLE-PEAR",\r
              "price": "3.00",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "APPLE-GINGER",\r
              "price": "3.00",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "STRAWBERRY",\r
              "price": "3.00",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "",\r
              "price": "",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "",\r
              "price": "",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            }\r
          ]\r
        },\r
        {\r
          "name": "SNACKS",\r
          "unit": "",\r
          "col": 3,\r
          "fontSize": 1,\r
          "weights": [],\r
          "items": [\r
            {\r
              "name": "PRINGLES CHIPS",\r
              "price": "2.50",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "DUTCH COOKIES",\r
              "price": "2.25",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "CANDY BARS",\r
              "price": "2.00",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "",\r
              "price": "",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "",\r
              "price": "",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            }\r
          ]\r
        },\r
        {\r
          "name": "COLD DRINKS",\r
          "unit": "",\r
          "col": 1,\r
          "fontSize": 1,\r
          "weights": [],\r
          "items": [\r
            {\r
              "name": "REDBULL",\r
              "price": "3.50",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "FRISTI",\r
              "price": "3.25",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "CHOCOMEL",\r
              "price": "3.25",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "AA SPORTS DRINK",\r
              "price": "3.00",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "COLA",\r
              "price": "3.00",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "COLA ZERO",\r
              "price": "3.00",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "LIPTON ICE TEA",\r
              "price": "3.00",\r
              "dot": "",\r
              "sub": "(LEMON/PEACH/GREEN)",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "ORANGINA",\r
              "price": "3.00",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "FANTA",\r
              "price": "3.00",\r
              "dot": "",\r
              "sub": "(ORANGE/CASSIS)",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "FERNANDES",\r
              "price": "3.00",\r
              "dot": "",\r
              "sub": "(RED/GREEN/YELLOW)",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "WATER",\r
              "price": "2.50",\r
              "dot": "",\r
              "sub": "(FLAT/CARBONATED)",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "",\r
              "price": "",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "",\r
              "price": "",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            }\r
          ]\r
        },\r
        {\r
          "name": "HOT DRINKS",\r
          "unit": "",\r
          "col": 2,\r
          "fontSize": 1,\r
          "weights": [],\r
          "items": [\r
            {\r
              "name": "COFFEE",\r
              "price": "",\r
              "dot": "",\r
              "sub": "WITH A COMPLIMENTARY BISCOFF ",\r
              "trophy": false,\r
              "flag": "",\r
              "group": true\r
            },\r
            {\r
              "name": "AMERICANO",\r
              "price": "3.00",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "CAPPUCCINO",\r
              "price": "3.00",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "LATTE",\r
              "price": "3.00",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "ESPRESSO",\r
              "price": "2.50",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "HOT CHOCO WITH CREAM TOPPING",\r
              "price": "4.00",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "HOT CHOCO",\r
              "price": "3.50",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "TEA",\r
              "price": "",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": true\r
            },\r
            {\r
              "name": "PICKWICK VARIATION",\r
              "price": "2.50",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "",\r
              "price": "",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "",\r
              "price": "",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            }\r
          ]\r
        },\r
        {\r
          "name": "THE HAPPY TOASTY",\r
          "unit": "",\r
          "col": 2,\r
          "fontSize": 1,\r
          "weights": [],\r
          "items": [\r
            {\r
              "name": "CHEESE AND CHICKEN",\r
              "price": "4.25",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "CHEESE",\r
              "price": "3.75",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "",\r
              "price": "",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            },\r
            {\r
              "name": "",\r
              "price": "",\r
              "dot": "",\r
              "sub": "",\r
              "trophy": false,\r
              "flag": "",\r
              "group": false\r
            }\r
          ]\r
        }\r
      ]\r
    }\r
  ]\r
}\r
`))}catch(a){throw console.error("[config] geen configuratie beschikbaar",a),a}}const We=(a,u)=>{const s=parseFloat(a);return Number.isFinite(s)?s:u};function Qo(a){const u=a&&typeof a=="object"?a:{},s={};u.__help&&(s.__help=String(u.__help)),s.profiles={};for(const[c,m]of Object.entries(u.profiles||{}))s.profiles[c]={id:c,layout:m.layout||"auto",textScale:We(m.textScale,1),fontFamily:String(m.fontFamily||"Poppins"),rotationSeconds:We(m.rotationSeconds??m.rotation,0),background:m.background||"smoke",bgSpeed:We(m.bgSpeed,1),bgGain:We(m.bgGain,1),showIllustration:m.showIllustration!==!1&&m.illustrations!=="no",showMenuButton:m.showMenuButton!==!1,menuButtonLabel:String(m.menuButtonLabel||""),menuButtonColor:String(m.menuButtonColor||"neon"),menuButtonSize:We(m.menuButtonSize,1.5),qrScale:We(m.qrScale,1),qrTitle:String(m.qrTitle||""),footerTextScale:We(m.footerTextScale,1),showProductInfo:m.showProductInfo!==!1,menuFx:m.menuFx!==!1,liquidGlass:m.liquidGlass!==!1,perfMode:["full","balanced","light"].includes(m.perfMode)?m.perfMode:"balanced",fxGlow:We(m.fxGlow,1),smokeIntensity:We(m.smokeIntensity,1),calm:!!m.calm,clouds:["off","band","full"].includes(m.clouds)?m.clouds:"off",cloudSpeed:We(m.cloudSpeed,1),cloudDensity:We(m.cloudDensity,1),cloudTint:String(m.cloudTint||"#8fe07a"),theme:["kerst","newyear"].includes(m.theme)?m.theme:"dark",xmasWeight:We(m.xmasWeight,1),hueShift:We(m.hueShift,0),saturation:We(m.saturation,1)};if(Object.keys(s.profiles).length||(s.profiles.ipad={id:"ipad",layout:"auto",textScale:1,rotationSeconds:20,background:"smoke",bgSpeed:1,bgGain:1,showIllustration:!0}),s.legend={strains:(u.legend&&u.legend.strains?u.legend.strains:[]).map(c=>({name:String(c.name||""),color:String(c.color||"grn"),text:String(c.text||"")})),note:String(u.legend&&u.legend.note||"")},s.illustrations={weed:String(u.illustrations&&u.illustrations.weed||""),drinks:String(u.illustrations&&u.illustrations.drinks||""),qr:String(u.illustrations&&u.illustrations.qr||""),qrText:String(u.illustrations&&u.illustrations.qrText||"")},s.cards=(Array.isArray(u.cards)?u.cards:[]).map((c,m)=>{const E={id:String(c.id||`kaart${m+1}`),label:String(c.label||"Kaart"),type:c.type==="drinks"?"drinks":"weed",legend:!!c.legend,headerLayout:c.headerLayout==="centered"?"centered":"default",colWidths:Array.isArray(c.colWidths)&&c.colWidths.length===3?c.colWidths.map(w=>Math.min(3,Math.max(.4,We(w,1)))):[1,1,1],sections:(Array.isArray(c.sections)?c.sections:[]).map(w=>({name:String(w.name||""),unit:String(w.unit||""),col:Math.min(3,Math.max(1,Math.round(We(w.col,1)))),fontSize:We(w.fontSize,1),weights:(Array.isArray(w.weights)?w.weights:[]).map(C=>We(C,0)).filter(C=>C>0).filter((C,N,A)=>A.indexOf(C)===N).sort((C,N)=>C-N),items:(Array.isArray(w.items)?w.items:[]).map(C=>({name:String(C.name||""),price:C.price!=null?String(C.price):"",dot:C.dot?String(C.dot):"",sub:C.sub?String(C.sub):"",trophy:!!C.trophy,flag:C.flag?String(C.flag):"",group:!!C.group}))}))};if(c&&typeof c=="object"&&"footer"in c){const w=c.footer&&typeof c.footer=="object"?c.footer.socials:null;E.footer={socials:(Array.isArray(w)?w:[]).map(C=>({icon:String(C.icon||"instagram"),l1:String(C.l1??C.line1??""),l2:String(C.l2??C.line2??"")}))}}return E}),!s.cards.length)throw new Error("geen kaarten gevonden in de configuratie");return s.footer={socials:(u.footer&&u.footer.socials?u.footer.socials:[]).map(c=>({icon:String(c.icon||"instagram"),l1:String(c.l1??c.line1??""),l2:String(c.l2??c.line2??"")}))},s}function Nd(a){const u=new DOMParser().parseFromString(a,"application/xml");if(u.querySelector("parsererror"))throw new Error("config.xml: parsefout");const s=(k,L=u)=>Array.from(L.querySelectorAll(k)),c=(k,L,j="")=>k.getAttribute(L)??j,m={};for(const k of s("profiles > profile"))m[c(k,"id")]={id:c(k,"id"),layout:c(k,"layout","auto"),textScale:parseFloat(c(k,"textScale","1"))||1,rotationSeconds:parseFloat(c(k,"rotation","0"))||0,background:c(k,"background","smoke"),bgSpeed:parseFloat(c(k,"bgSpeed","1"))||1,bgGain:parseFloat(c(k,"bgGain","1"))||1,showIllustration:c(k,"illustrations","yes")!=="no"};const E=u.querySelector("legend"),w={strains:E?s("strain",E).map(k=>({name:c(k,"name"),color:c(k,"color"),text:k.textContent.trim()})):[],note:E?.querySelector("note")?.textContent.trim()||""},C=u.querySelector("illustrations"),N={weed:C?.getAttribute("weed")||"",drinks:C?.getAttribute("drinks")||""},A=s("cards > card").map(k=>({id:c(k,"id","card"),label:c(k,"label","Kaart"),type:c(k,"type","weed"),legend:c(k,"legend")==="yes",sections:s("section",k).map(L=>({name:c(L,"name"),unit:c(L,"unit"),col:parseInt(c(L,"col","1"),10)||1,weights:(c(L,"weights")||"").split(/[, ]+/).map(j=>parseFloat(j)).filter(j=>Number.isFinite(j)&&j>0),items:s("item",L).map(j=>({name:c(j,"name"),price:c(j,"price"),dot:c(j,"dot"),sub:c(j,"sub"),trophy:j.hasAttribute("trophy"),flag:c(j,"flag"),group:j.hasAttribute("group")}))}))})),d={socials:s("footer > social").map(k=>({icon:c(k,"icon","instagram"),l1:c(k,"line1"),l2:c(k,"line2")}))};if(!A.length||!Object.keys(m).length)throw new Error("config.xml: leeg of ongeldig");return Qo({profiles:m,legend:w,illustrations:N,cards:A,footer:d})}const Ad=["tv","ipad","mobiel"];function Td(){const a=window.innerWidth,u=window.innerHeight,s=a/Math.max(1,u),c=window.matchMedia("(pointer: coarse)").matches;return!Pd()&&s>1.35&&a>=_d?"tv":c&&Math.min(a,u)<=560?"mobiel":"ipad"}const _d=1500,Pd=()=>window.matchMedia("(pointer: fine)").matches||window.matchMedia("(hover: hover)").matches;function Md(){try{const a=new URLSearchParams(window.location.search).get("device");if(a&&Ad.includes(a))return a}catch{}return Td()}function jd(a,u){return a!=="auto"?a:u>1.05?"poster":"portrait"}function Hu(a=new Date){const u=a.getMonth()+1,s=a.getDate();return u===12&&s<=30?"kerst":u===12&&s===31||u===1&&s<=2?"newyear":"none"}const Gu={full:{mode:"full",maxFps:0,bgDpr:1.5,bgMaxW:2200,smokeDpr:.85,glassResolution:1.6,glassEveryNth:1,heavyCss:!0},balanced:{mode:"balanced",maxFps:45,bgDpr:1.25,bgMaxW:1600,smokeDpr:.68,glassResolution:1.25,glassEveryNth:2,heavyCss:!0},light:{mode:"light",maxFps:28,bgDpr:1,bgMaxW:1280,smokeDpr:.5,glassResolution:1,glassEveryNth:3,heavyCss:!1}};function $u(a){return Gu[a]||Gu.balanced}function Dr(a){if(!a||a<=0)return()=>!0;const u=1e3/a-1.5;let s=-1e9;return c=>c-s<u?!1:(s=c,!0)}const zd=`
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`,Od=`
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
`;function Vu(a,u,s){const c=a.createShader(u);return c?(a.shaderSource(c,s),a.compileShader(c),a.getShaderParameter(c,a.COMPILE_STATUS)?{sh:c,log:""}:{sh:null,log:a.getShaderInfoLog(c)||`glError ${a.getError()}`}):{sh:null,log:"createShader gaf null (context weg?)"}}function Id(a){const u=[["webgl",{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}],["webgl",{}],["experimental-webgl",{}]];for(const[s,c]of u){let m=null;try{m=a.getContext(s,c)}catch{}if(m&&!m.isContextLost())return m}return null}function Fd({mode:a=0,speed:u=1,gain:s=1,perf:c}){const[m,E]=F.useState(0),w=F.useRef(null),C=F.useRef(0),N=F.useRef({mode:a,speed:u,gain:s,perf:c});N.current={mode:a,speed:u,gain:s,perf:c};const A=(c||{}).mode||"balanced";return F.useEffect(()=>{const d=w.current;if(!d)return;const k=Id(d);if(!k){C.current<4?(C.current+=1,console.warn(`[bg] WebGL-context onbruikbaar — retry ${C.current}/4`),E(S=>S+1)):console.warn("[bg] geen werkende WebGL — val terug op de stille CSS-achtergrond");return}C.current=0;const L=A==="light"?4:A==="balanced"?5:6,j=Od.replace("FBM_OCTAVES",String(L)),X=Vu(k,k.VERTEX_SHADER,zd),H=Vu(k,k.FRAGMENT_SHADER,j);if(!X.sh||!H.sh){console.error("[bg] shader-feil:",H.log||X.log),d.style.display="none";return}const q=k.createProgram();if(k.attachShader(q,X.sh),k.attachShader(q,H.sh),k.linkProgram(q),!k.getProgramParameter(q,k.LINK_STATUS)){console.error("[bg] link:",k.getProgramInfoLog(q)),d.style.display="none";return}k.useProgram(q);const Ee=k.createBuffer();k.bindBuffer(k.ARRAY_BUFFER,Ee),k.bufferData(k.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),k.STATIC_DRAW);const ye=k.getAttribLocation(q,"a_pos");k.enableVertexAttribArray(ye),k.vertexAttribPointer(ye,2,k.FLOAT,!1,0,0);const b=k.getUniformLocation(q,"uRes"),ne=k.getUniformLocation(q,"uTime"),Se=k.getUniformLocation(q,"uMode"),re=k.getUniformLocation(q,"uSpeed"),le=k.getUniformLocation(q,"uGain");function Q(){const S=N.current.perf||{},U=Math.min(window.devicePixelRatio||1,S.bgDpr??1.25),G=S.bgMaxW??1600;let ee=window.innerWidth*U,de=window.innerHeight*U;ee>G&&(de*=G/ee,ee=G),d.width=Math.round(ee),d.height=Math.round(de),k.viewport(0,0,d.width,d.height)}Q();const se=window.matchMedia("(prefers-reduced-motion: reduce)").matches,ve=performance.now();let Le=N.current.mode,ae=N.current.speed,oe=N.current.gain,fe=0;const pe=Dr((N.current.perf||{}).maxFps??45);function ue(S){Le+=(N.current.mode-Le)*.05,ae+=(N.current.speed-ae)*.05,oe+=(N.current.gain-oe)*.05,k.uniform2f(b,d.width,d.height),k.uniform1f(ne,(S-ve)/1e3),k.uniform1f(Se,Le),k.uniform1f(re,ae),k.uniform1f(le,oe),k.drawArrays(k.TRIANGLES,0,3)}const ie=S=>{pe(S)&&ue(S),fe=requestAnimationFrame(ie)};se?ue(ve):fe=requestAnimationFrame(ie);const O=S=>{S.preventDefault(),cancelAnimationFrame(fe),fe=0,console.warn("[bg] WebGL-context verbroken — wacht op herstel")},B=()=>{console.info("[bg] WebGL-hersteld — verse canvas opbouwen"),E(S=>S+1)};d.addEventListener("webglcontextlost",O),d.addEventListener("webglcontextrestored",B);const M=()=>{Q(),se&&ue(performance.now())},p=()=>{document.hidden?(cancelAnimationFrame(fe),fe=0):!se&&!fe&&(fe=requestAnimationFrame(ie))};return window.addEventListener("resize",M),document.addEventListener("visibilitychange",p),()=>{cancelAnimationFrame(fe),window.removeEventListener("resize",M),document.removeEventListener("visibilitychange",p),d.removeEventListener("webglcontextlost",O),d.removeEventListener("webglcontextrestored",B),k.isContextLost()||(k.deleteBuffer(Ee),k.deleteShader(X.sh),k.deleteShader(H.sh),k.deleteProgram(q),k.getExtension("WEBGL_lose_context")?.loseContext())}},[m,A]),v.jsx("canvas",{ref:w,className:"bg-canvas","aria-hidden":"true"},m)}const bd="attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }",Dd=`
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
`;function qu(a,u,s){const c=a.createShader(u);return c?(a.shaderSource(c,s),a.compileShader(c),a.getShaderParameter(c,a.COMPILE_STATUS)?c:(console.warn("[clouds] shader:",a.getShaderInfoLog(c)),null)):null}function Ud(a){const u=[["webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!1,depth:!1,stencil:!1}],["webgl",{alpha:!0}],["experimental-webgl",{alpha:!0}]];for(const[s,c]of u){let m=null;try{m=a.getContext(s,c)}catch{}if(m&&!m.isContextLost())return m}return null}const Bd=a=>{const u=String(a||"#8fe07a").replace("#",""),s=u.length===3?u.split("").map(m=>m+m).join(""):u,c=parseInt(s.slice(0,6)||"8fe07a",16);return[(c>>16&255)/255,(c>>8&255)/255,(c&255)/255]};function Wd({mode:a="band",speed:u=1,density:s=1,tint:c="#8fe07a",calm:m=!1,perf:E}){const w=F.useRef(null),[C,N]=F.useState(0),A=F.useRef(0),d=F.useRef({speed:u,density:s,tint:c,calm:m,mode:a,perf:E});return d.current={speed:u,density:s,tint:c,calm:m,mode:a,perf:E},F.useEffect(()=>{const k=w.current;if(!k)return;const L=Ud(k);if(!L){A.current<3&&(A.current+=1,N(p=>p+1));return}A.current=0;const j=qu(L,L.VERTEX_SHADER,bd),X=qu(L,L.FRAGMENT_SHADER,Dd);if(!j||!X)return;const H=L.createProgram();if(L.attachShader(H,j),L.attachShader(H,X),L.linkProgram(H),!L.getProgramParameter(H,L.LINK_STATUS)){console.warn("[clouds] link:",L.getProgramInfoLog(H));return}L.useProgram(H);const q=L.createBuffer();L.bindBuffer(L.ARRAY_BUFFER,q),L.bufferData(L.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),L.STATIC_DRAW);const Ee=L.getAttribLocation(H,"a_pos");L.enableVertexAttribArray(Ee),L.vertexAttribPointer(Ee,2,L.FLOAT,!1,0,0);const ye=L.getUniformLocation(H,"uRes"),b=L.getUniformLocation(H,"uTime"),ne=L.getUniformLocation(H,"uSpeed"),Se=L.getUniformLocation(H,"uDensity"),re=L.getUniformLocation(H,"uBand"),le=L.getUniformLocation(H,"uTint"),Q=()=>{const p=d.current.perf||{},S=Math.min(window.devicePixelRatio||1,1.5)*(p.smokeDpr??.68),U=p.bgMaxW??1600;let G=window.innerWidth*S,ee=window.innerHeight*S;G>U&&(ee*=U/G,G=U),k.width=Math.max(2,Math.round(G)),k.height=Math.max(2,Math.round(ee)),L.viewport(0,0,k.width,k.height)};Q();const se=window.matchMedia("(prefers-reduced-motion: reduce)").matches||m,ve=performance.now();let Le=d.current.speed,ae=d.current.density,oe=0;const fe=Dr((d.current.perf||{}).maxFps??45),pe=p=>{Le+=(d.current.speed-Le)*.05,ae+=(d.current.density-ae)*.05;const[S,U,G]=Bd(d.current.tint);L.uniform2f(ye,k.width,k.height),L.uniform1f(b,se?30:(p-ve)/1e3),L.uniform1f(ne,Math.max(0,Le)),L.uniform1f(Se,Math.max(0,ae)),L.uniform1f(re,d.current.mode==="band"?1:0),L.uniform3f(le,S,U,G),L.drawArrays(L.TRIANGLES,0,3)},ue=p=>{fe(p)&&pe(p),oe=requestAnimationFrame(ue)};se?pe(ve):oe=requestAnimationFrame(ue);const ie=p=>{p.preventDefault(),cancelAnimationFrame(oe),oe=0},O=()=>N(p=>p+1);k.addEventListener("webglcontextlost",ie),k.addEventListener("webglcontextrestored",O);const B=()=>{Q(),se&&pe(performance.now())},M=()=>{document.hidden?(cancelAnimationFrame(oe),oe=0):!se&&!oe&&(oe=requestAnimationFrame(ue))};return window.addEventListener("resize",B),document.addEventListener("visibilitychange",M),()=>{cancelAnimationFrame(oe),window.removeEventListener("resize",B),document.removeEventListener("visibilitychange",M),k.removeEventListener("webglcontextlost",ie),k.removeEventListener("webglcontextrestored",O),L.isContextLost()||(L.deleteBuffer(q),L.deleteShader(j),L.deleteShader(X),L.deleteProgram(H))}},[C]),v.jsx("canvas",{ref:w,className:`clouds-canvas ${a==="band"?"band":"full"}`,"aria-hidden":"true"},C)}const Hd="attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }",Gd=`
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
`;function Ku(a,u,s){const c=a.createShader(u);return c?(a.shaderSource(c,s),a.compileShader(c),a.getShaderParameter(c,a.COMPILE_STATUS)?c:(console.warn("[kerst] shader:",a.getShaderInfoLog(c)),null)):null}function $d(a){const u=[["webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!1,depth:!1,stencil:!1}],["webgl",{alpha:!0}],["experimental-webgl",{alpha:!0}]];for(const[s,c]of u){let m=null;try{m=a.getContext(s,c)}catch{}if(m&&!m.isContextLost())return m}return null}const Qu=12;function Vd({active:a=!1,calm:u=!1,weight:s=1,perf:c}){const m=F.useRef(null),[E,w]=F.useState(0),C=F.useRef(0),N=F.useRef({calm:u,weight:s,perf:c});return N.current={calm:u,weight:s,perf:c},F.useEffect(()=>{if(!a)return;const A=m.current;if(!A)return;const d=$d(A);if(!d){C.current<3&&(C.current+=1,w(M=>M+1));return}C.current=0;const k=Ku(d,d.VERTEX_SHADER,Hd),L=Ku(d,d.FRAGMENT_SHADER,Gd);if(!k||!L)return;const j=d.createProgram();if(d.attachShader(j,k),d.attachShader(j,L),d.linkProgram(j),!d.getProgramParameter(j,d.LINK_STATUS)){console.warn("[kerst] link:",d.getProgramInfoLog(j));return}d.useProgram(j);const X=d.createBuffer();d.bindBuffer(d.ARRAY_BUFFER,X),d.bufferData(d.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),d.STATIC_DRAW);const H=d.getAttribLocation(j,"a_pos");d.enableVertexAttribArray(H),d.vertexAttribPointer(H,2,d.FLOAT,!1,0,0);const q=d.getUniformLocation(j,"uRes"),Ee=d.getUniformLocation(j,"uTime"),ye=d.getUniformLocation(j,"uCount"),b=d.getUniformLocation(j,"uRects[0]"),ne=d.getUniformLocation(j,"uCalm"),Se=d.getUniformLocation(j,"uWeight"),re=new Float32Array(Qu*4);let le=0,Q=1;const se=()=>{const M=document.querySelectorAll(".board .sec");le=Math.min(M.length,Qu);const p=window.innerHeight;for(let S=0;S<le;S++){const U=M[S].getBoundingClientRect();re[S*4+0]=U.left*Q,re[S*4+1]=(p-U.bottom)*Q,re[S*4+2]=Math.max(0,U.width*Q),re[S*4+3]=Math.max(0,U.height*Q)}},ve=()=>{const M=N.current.perf||{};Q=Math.min(window.devicePixelRatio||1,1.5)*(M.smokeDpr??.68),A.width=Math.max(1,Math.round(window.innerWidth*Q)),A.height=Math.max(1,Math.round(window.innerHeight*Q)),d.viewport(0,0,A.width,A.height),se()};ve();const Le=performance.now();let ae=0;const oe=Dr((N.current.perf||{}).maxFps??45),fe=M=>{d.uniform2f(q,A.width,A.height),d.uniform1f(Ee,(M-Le)/1e3),d.uniform1f(ye,le),d.uniform4fv(b,re),d.uniform1f(ne,N.current.calm?1:0),d.uniform1f(Se,N.current.weight??1),d.drawArrays(d.TRIANGLES,0,3)},pe=M=>{oe(M)&&fe(M),ae=requestAnimationFrame(pe)};ae=requestAnimationFrame(pe);const ue=setInterval(se,350),ie=M=>{M.preventDefault(),cancelAnimationFrame(ae),ae=0},O=()=>w(M=>M+1),B=()=>{document.hidden?(cancelAnimationFrame(ae),ae=0):ae||(ae=requestAnimationFrame(pe))};return A.addEventListener("webglcontextlost",ie),A.addEventListener("webglcontextrestored",O),window.addEventListener("resize",ve),document.addEventListener("scroll",se,!0),document.addEventListener("visibilitychange",B),()=>{cancelAnimationFrame(ae),clearInterval(ue),window.removeEventListener("resize",ve),document.removeEventListener("scroll",se,!0),document.removeEventListener("visibilitychange",B),A.removeEventListener("webglcontextlost",ie),A.removeEventListener("webglcontextrestored",O),d.isContextLost()||(d.deleteBuffer(X),d.deleteShader(k),d.deleteShader(L),d.deleteProgram(j))}},[E,a]),a?v.jsx("canvas",{ref:m,className:"xmas-canvas","aria-hidden":"true"},E):null}const qd=`
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`,Kd=`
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
`;function Yu(a,u,s){const c=a.createShader(u);return c?(a.shaderSource(c,s),a.compileShader(c),a.getShaderParameter(c,a.COMPILE_STATUS)?{sh:c,log:""}:{sh:null,log:a.getShaderInfoLog(c)||`glError ${a.getError()}`}):{sh:null,log:"createShader gaf null"}}function Qd(a){const u=[["webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}],["webgl",{alpha:!0}],["experimental-webgl",{alpha:!0}]];for(const[s,c]of u){let m=null;try{m=a.getContext(s,c)}catch{}if(m&&!m.isContextLost())return m}return null}function Yd({glow:a=1,calm:u=!1,perf:s}){const[c,m]=F.useState(0),E=F.useRef(null),w=F.useRef(0),C=F.useRef({glow:a,calm:u,perf:s});C.current={glow:a,calm:u,perf:s},F.useEffect(()=>{const A=E.current;if(!A)return;const d=Qd(A);if(!d){w.current<4?(w.current+=1,m(S=>S+1)):console.warn("[fx] geen WebGL — kaartlaag overgeslagen");return}w.current=0;const k=Yu(d,d.VERTEX_SHADER,qd),L=Yu(d,d.FRAGMENT_SHADER,Kd);if(!k.sh||!L.sh){console.error("[fx] shader-feil:",L.log||k.log),A.style.display="none";return}const j=d.createProgram();if(d.attachShader(j,k.sh),d.attachShader(j,L.sh),d.linkProgram(j),!d.getProgramParameter(j,d.LINK_STATUS)){console.error("[fx] link:",d.getProgramInfoLog(j)),A.style.display="none";return}d.useProgram(j);const X=d.createBuffer();d.bindBuffer(d.ARRAY_BUFFER,X),d.bufferData(d.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),d.STATIC_DRAW);const H=d.getAttribLocation(j,"a_pos");d.enableVertexAttribArray(H),d.vertexAttribPointer(H,2,d.FLOAT,!1,0,0);const q=d.getUniformLocation(j,"uRes"),Ee=d.getUniformLocation(j,"uTime"),ye=d.getUniformLocation(j,"uGlow"),b=d.getUniformLocation(j,"uCount"),ne=d.getUniformLocation(j,"uRects[0]"),Se=8,re=new Float32Array(Se*4);let le=0,Q=1;const se=()=>{const S=C.current.perf||{};Q=Math.min(window.devicePixelRatio||1,1.5)*(S.smokeDpr??.68),A.width=Math.max(1,Math.round(window.innerWidth*Q)),A.height=Math.max(1,Math.round(window.innerHeight*Q)),d.viewport(0,0,A.width,A.height),ve()};function ve(){const S=document.querySelectorAll(".board .sec");le=Math.min(S.length,Se);const U=window.innerHeight;for(let G=0;G<le;G++){const ee=S[G].getBoundingClientRect();re[G*4+0]=ee.left*Q,re[G*4+1]=(U-ee.bottom)*Q,re[G*4+2]=Math.max(0,ee.width*Q),re[G*4+3]=Math.max(0,ee.height*Q)}}const Le=window.matchMedia("(prefers-reduced-motion: reduce)").matches||C.current.calm,ae=performance.now(),oe=Dr((C.current.perf||{}).maxFps??45);let fe=C.current.glow,pe=0;const ue=S=>{fe+=(C.current.glow-fe)*.08,d.uniform2f(q,A.width,A.height),d.uniform1f(Ee,Le?4:(S-ae)/1e3),d.uniform1f(ye,fe),d.uniform1f(b,le),d.uniform4fv(ne,re),d.drawArrays(d.TRIANGLES,0,3)},ie=S=>{oe(S)&&ue(S),pe=requestAnimationFrame(ie)};se();const O=setInterval(ve,300);window.matchMedia("(prefers-reduced-motion: reduce)").matches||C.current.calm?ue(ae):pe=requestAnimationFrame(ie);const M=S=>{S.preventDefault(),cancelAnimationFrame(pe),pe=0},p=()=>m(S=>S+1);return A.addEventListener("webglcontextlost",M),A.addEventListener("webglcontextrestored",p),window.addEventListener("resize",se),document.addEventListener("scroll",ve,!0),()=>{cancelAnimationFrame(pe),clearInterval(O),window.removeEventListener("resize",se),document.removeEventListener("scroll",ve,!0),A.removeEventListener("webglcontextlost",M),A.removeEventListener("webglcontextrestored",p),d.isContextLost()||(d.deleteBuffer(X),d.deleteShader(k.sh),d.deleteShader(L.sh),d.deleteProgram(j))}},[c]);const N=F.useRef(!0);return F.useEffect(()=>{if(N.current){N.current=!1;return}m(A=>A+1)},[u]),v.jsx("canvas",{ref:E,className:"fx-canvas","aria-hidden":"true"},c)}const Xd="modulepreload",Jd=function(a,u){return new URL(a,u).href},Xu={},Zd=function(u,s,c){let m=Promise.resolve();if(s&&s.length>0){let w=function(d){return Promise.all(d.map(k=>Promise.resolve(k).then(L=>({status:"fulfilled",value:L}),L=>({status:"rejected",reason:L}))))};const C=document.getElementsByTagName("link"),N=document.querySelector("meta[property=csp-nonce]"),A=N?.nonce||N?.getAttribute("nonce");m=w(s.map(d=>{if(d=Jd(d,c),d in Xu)return;Xu[d]=!0;const k=d.endsWith(".css"),L=k?'[rel="stylesheet"]':"";if(!!c)for(let H=C.length-1;H>=0;H--){const q=C[H];if(q.href===d&&(!k||q.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${L}`))return;const X=document.createElement("link");if(X.rel=k?"stylesheet":Xd,k||(X.as="script"),X.crossOrigin="",X.href=d,A&&X.setAttribute("nonce",A),document.head.appendChild(X),k)return new Promise((H,q)=>{X.addEventListener("load",H),X.addEventListener("error",()=>q(new Error(`Unable to preload CSS for ${d}`)))})}))}function E(w){const C=new Event("vite:preloadError",{cancelable:!0});if(C.payload=w,window.dispatchEvent(C),!C.defaultPrevented)throw w}return m.then(w=>{for(const C of w||[])C.status==="rejected"&&E(C.reason);return u().catch(E)})};function ep({boardKey:a,perf:u}){const s=F.useRef(null),c=F.useRef(u);return c.current=u,F.useEffect(()=>{let m=!1;const E=c.current||{};return(async()=>{for(let C=0;C<50&&!document.querySelector(".board .sec");C++)await new Promise(N=>setTimeout(N,80));if(!(m||!document.querySelector(".board .sec")))try{const{default:C}=await Zd(async()=>{const{default:k}=await import("./liquidGL-41YbhMic.js");return{default:k}},[],import.meta.url);if(m)return;const N=C({target:".board .sec",content:!1,snapshot:"body",resolution:E.glassResolution??1.25,engine:"auto",zIndex:2,refraction:.02,aberration:.12,bevelDepth:.1,bevelWidth:.14,frost:1.2,shadow:!1,specular:!0,reveal:"fade",tilt:!1,interaction:"none",magnify:1,tint:"rgba(5, 20, 11, 0.42)"});if(m){(Array.isArray(N)?N:[N]).forEach(k=>k?.destroy?.());return}s.current=Array.isArray(N)?N:[N];const A=Math.max(1,Math.round(E.glassEveryNth??2)),d=window.__liquidGLRenderer__;if(A>1&&d&&!d.__throttled){const k=d.render.bind(d);let L=0;d.render=function(...X){if(L=(L+1)%A,L===0)return k(...X)},d.__throttled=!0,d.__restoreRender=()=>{d.render=k,d.__throttled=!1}}}catch(C){console.warn("[liquidGL] init:",C)}})(),()=>{m=!0;for(const N of s.current||[])try{N?.destroy?.()}catch{}s.current=null;const C=window.__liquidGLRenderer__;C&&C.__restoreRender&&(C.__restoreRender(),C.__restoreRender=null)}},[a]),null}const tp=""+new URL("logo-Bv06IMF9.webp",import.meta.url).href;function Ju({src:a=tp,title:u,xmas:s=!1}){const c=F.useRef(null);return F.useEffect(()=>{let m=!1;const E=new Image;return E.src=a,E.onload=()=>{if(m)return;const w=c.current;if(!w)return;w.width=E.naturalWidth,w.height=E.naturalHeight;const C=w.getContext("2d");C.clearRect(0,0,w.width,w.height),C.drawImage(E,0,0),C.globalCompositeOperation="source-in";const N=C.createLinearGradient(0,0,0,w.height);N.addColorStop(0,"#daffa2"),N.addColorStop(.55,"#c3ff55"),N.addColorStop(1,"#9df02e"),C.fillStyle=N,C.fillRect(0,0,w.width,w.height)},E.onerror=()=>{console.warn("[logo] kon",E.src,"niet laden")},()=>{m=!0}},[a]),v.jsxs("div",{className:`logo ${s?"logo-xmas":""}`,title:u||"Happy Days Coffeeshop",children:[v.jsx("canvas",{ref:c}),s&&v.jsxs(v.Fragment,{children:[v.jsxs("span",{className:"xmas-hat","aria-hidden":"true",children:[v.jsx("span",{className:"xmas-hat-cone"}),v.jsx("span",{className:"xmas-hat-brim"}),v.jsx("span",{className:"xmas-hat-pom"})]}),v.jsx("span",{className:"xmas-star s1","aria-hidden":"true",children:"✦"}),v.jsx("span",{className:"xmas-star s2","aria-hidden":"true",children:"✧"}),v.jsx("span",{className:"xmas-star s3","aria-hidden":"true",children:"✦"})]})]})}function hc(a,u){const s=parseFloat(String(a||"").replace(",","."));return!Number.isFinite(s)||!(u>0)?"":(s*u).toFixed(2)}const Zu={g:"var(--grn)",o:"var(--org)",r:"var(--red)"},np=a=>/^new!?$/i.test(String(a||"").trim());function rp(){return v.jsxs("svg",{className:"flag",viewBox:"0 0 30 20","aria-hidden":"true",children:[v.jsx("rect",{width:"30",height:"20",fill:"#f2f2f2"}),[0,2,4,6,8,10,12].map(a=>v.jsx("rect",{y:a*(20/13),width:"30",height:20/13,fill:"#d5202e"},a)),v.jsx("rect",{width:"13",height:140/13,fill:"#26356e"}),v.jsx("g",{fill:"#ffffff",children:[0,1,2,3].map(a=>[0,1,2].map(u=>v.jsx("circle",{cx:2.2+u*3.4,cy:2+a*3.3,r:"0.75"},`${a}-${u}`)))})]})}function op({item:a,weights:u,onOpen:s}){if(a.group)return v.jsx("div",{className:"grh",children:a.name});const c=u.length>1,m=!!(a.name&&a.price)&&typeof s=="function";return v.jsxs("div",{className:"row"+(c?" row-gw":"")+(m?" row-btn":""),...m?{role:"button",tabIndex:0,onClick:()=>s(a),onKeyDown:E=>{(E.key==="Enter"||E.key===" ")&&(E.preventDefault(),s(a))}}:{},children:[a.dot?v.jsx("span",{className:"dot",style:{background:Zu[a.dot]||a.dot,color:Zu[a.dot]||a.dot}}):null,v.jsxs("span",{className:"nm",children:[a.name,a.flag==="us"?v.jsx(rp,{}):null,a.sub?np(a.sub)?v.jsx("span",{className:"newbadge",children:"NEW!"}):v.jsx("span",{className:"sub",children:a.sub}):null,a.trophy?v.jsx("span",{className:"trophy",role:"img","aria-label":"topseller",children:"🏆"}):null]}),c?u.map((E,w)=>v.jsx("span",{className:"price gw-cell",children:w===0?a.price:hc(a.price,E)},E)):a.price?v.jsx("span",{className:"price",children:a.price}):null]})}function Hi({section:a,onOpen:u}){const s=Array.isArray(a.weights)?a.weights:[],c=s.length>1;return v.jsxs("section",{className:"sec"+(c?" sec-gw":""),style:{"--sec-fs":a.fontSize||1},children:[v.jsxs("div",{className:"sec-h",children:[v.jsx("span",{className:"pill",children:a.name}),a.unit?v.jsx("span",{className:"unit",children:a.unit}):null]}),c&&v.jsx("div",{className:"gw-h","aria-hidden":"true",children:s.map(m=>v.jsxs("span",{className:"gw-cell",children:[m,"G"]},m))}),v.jsx("div",{className:"list",children:a.items.map((m,E)=>v.jsx(op,{item:m,weights:s,onOpen:u?w=>u(w,a):void 0},E))})]})}function lp({card:a,layout:u,onOpenProduct:s}){if(u==="poster"){const c=[];for(a.sections.forEach(E=>{var C;const w=Math.min(3,Math.max(1,E.col||1));(c[C=w-1]||(c[C]=[])).push(E)});c.length<3;)c.push([]);const m=a.colWidths&&a.colWidths.length===3?a.colWidths:[1,1,1];return v.jsx(v.Fragment,{children:c.map((E,w)=>v.jsx("div",{className:"bcol",style:{flexGrow:m[w]},children:E.map((C,N)=>v.jsx(Hi,{section:C,onOpen:s},N))},w))})}if(u==="board"){const c=[[],[]],m=[0,0];return a.sections.forEach(E=>{const w=Math.max(1,E.items.length),C=m[0]<=m[1]?0:1;c[C].push(E),m[C]+=w}),v.jsx(v.Fragment,{children:c.map((E,w)=>v.jsx("div",{className:"bcol",children:E.map((C,N)=>v.jsx(Hi,{section:C,onOpen:s},N))},w))})}return v.jsx(v.Fragment,{children:a.sections.map((c,m)=>v.jsx(Hi,{section:c,onOpen:s},m))})}function ip({legend:a}){const u=a.note?a.note.split(/\b(Only|not)\b/):[];return v.jsxs("aside",{className:"legend",children:[v.jsx("div",{className:"lg-rows",children:a.strains.map(s=>v.jsxs("div",{className:"lg-row",children:[v.jsx("span",{className:`lp lp-${s.color}`,children:s.name}),v.jsx("span",{className:"lg-tx",children:s.text})]},s.name))}),v.jsx("div",{className:"pure",children:u.map((s,c)=>s==="Only"||s==="not"?v.jsx("b",{children:s},c):v.jsx("span",{children:s},c))})]})}const sp={instagram:v.jsx("span",{className:"fico ig",children:v.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.9","aria-hidden":"true",children:[v.jsx("rect",{x:"3.2",y:"3.2",width:"17.6",height:"17.6",rx:"5"}),v.jsx("circle",{cx:"12",cy:"12",r:"4"}),v.jsx("circle",{cx:"17.1",cy:"6.9",r:"1.15",fill:"#fff",stroke:"none"})]})}),mail:v.jsx("span",{className:"fico ml",children:v.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.9","aria-hidden":"true",children:[v.jsx("rect",{x:"2.8",y:"5",width:"18.4",height:"14",rx:"2.6"}),v.jsx("path",{d:"M3.4 6.4 12 13l8.6-6.6"})]})})};function ec({footer:a,stacked:u}){return!a||!Array.isArray(a.socials)||a.socials.length===0?null:v.jsx("footer",{className:`ftr ${u?"ftr-stacked":""}`,children:v.jsx("div",{className:"ftr-in",children:a.socials.map((s,c)=>v.jsxs("div",{className:"fseg",children:[sp[s.icon]||null,v.jsxs("div",{className:"ftx",children:[v.jsx("div",{className:"l1",children:s.l1}),v.jsx("div",{className:"l2",children:s.l2})]})]},c))})})}const ap=`
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`,up=`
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
`;function tc(a,u,s){const c=a.createShader(u);return c?(a.shaderSource(c,s),a.compileShader(c),a.getShaderParameter(c,a.COMPILE_STATUS)?c:(console.error("[lightbox] shader:",a.getShaderInfoLog(c)),null)):null}const $i=a=>{const u=String(a||"#b6ff5c").replace("#",""),s=u.length===3?u.split("").map(m=>m+m).join(""):u,c=parseInt(s,16);return[(c>>16&255)/255,(c>>8&255)/255,(c&255)/255]},nc=a=>$i(a).map(u=>Math.round(u*255)).join(", ");function cp({form:a,tint:u,accent:s,seed:c}){const m=F.useRef(null);return F.useEffect(()=>{const E=m.current;if(!E)return;const w=E.getContext("webgl",{antialias:!1,alpha:!1,depth:!1,stencil:!1})||E.getContext("experimental-webgl",{alpha:!1});if(!w){E.style.display="none";return}const C=tc(w,w.VERTEX_SHADER,ap),N=tc(w,w.FRAGMENT_SHADER,up);if(!C||!N)return;const A=w.createProgram();if(w.attachShader(A,C),w.attachShader(A,N),w.linkProgram(A),!w.getProgramParameter(A,w.LINK_STATUS)){console.error("[lightbox] link:",w.getProgramInfoLog(A));return}w.useProgram(A);const d=w.createBuffer();w.bindBuffer(w.ARRAY_BUFFER,d),w.bufferData(w.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),w.STATIC_DRAW);const k=w.getAttribLocation(A,"a_pos");w.enableVertexAttribArray(k),w.vertexAttribPointer(k,2,w.FLOAT,!1,0,0);const L={res:w.getUniformLocation(A,"uRes"),time:w.getUniformLocation(A,"uTime"),seed:w.getUniformLocation(A,"uSeed"),form:w.getUniformLocation(A,"uForm"),reveal:w.getUniformLocation(A,"uReveal"),tint:w.getUniformLocation(A,"uTint"),accent:w.getUniformLocation(A,"uAccent")},j=$i(u),X=$i(s),H=()=>{const re=Math.min(window.devicePixelRatio||1,2),le=Math.max(1,Math.round(E.clientWidth*re)),Q=Math.max(1,Math.round(E.clientHeight*re));(E.width!==le||E.height!==Q)&&(E.width=le,E.height=Q,w.viewport(0,0,le,Q))},q=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Ee=performance.now();let ye=0;const b=re=>{const le=(re-Ee)/1e3,Q=Math.min(1,le/.5)*1.35;w.uniform2f(L.res,E.width,E.height),w.uniform1f(L.time,q?4:le),w.uniform1f(L.seed,c),w.uniform1f(L.form,a),w.uniform1f(L.reveal,Q),w.uniform3f(L.tint,j[0],j[1],j[2]),w.uniform3f(L.accent,X[0],X[1],X[2]),w.drawArrays(w.TRIANGLES,0,3)},ne=re=>{b(re),ye=requestAnimationFrame(ne)};H(),q?b(Ee):ye=requestAnimationFrame(ne);const Se=new ResizeObserver(H);return Se.observe(E),()=>{cancelAnimationFrame(ye),Se.disconnect(),w.isContextLost()||(w.deleteBuffer(d),w.deleteShader(C),w.deleteShader(N),w.deleteProgram(A))}},[a,u,s,c]),v.jsx("canvas",{ref:m,className:"lb-fx","aria-hidden":"true"})}function fp(a,u){const s=String(a.price||"").trim();return s?!Array.isArray(u)||u.length<2?[]:u.map((c,m)=>({label:`${c} G`,value:m===0?s:hc(s,c)})):[]}function dp({data:a,onClose:u}){const s=F.useRef(null),[c,m]=F.useState(!1);if(F.useEffect(()=>{if(!a)return;const L=j=>{j.key==="Escape"&&(j.stopPropagation(),u())};return window.addEventListener("keydown",L,!0),()=>window.removeEventListener("keydown",L,!0)},[a,u]),F.useEffect(()=>{if(!a)return;const L=requestAnimationFrame(()=>m(!0)),j=document.body.style.overflow;return document.body.style.overflow="hidden",s.current?.focus?.(),()=>{cancelAnimationFrame(L),m(!1),document.body.style.overflow=j}},[a]),!a)return null;const{info:E,item:w,sectionName:C,unit:N,weights:A}=a,d=fp(w,A),k=String(w.price||"").trim();return v.jsx("div",{className:`lb-ov${c?" on":""}`,onPointerDown:L=>{L.target===L.currentTarget&&u()},children:v.jsxs("div",{className:"lb",role:"dialog","aria-modal":"true","aria-label":w.name,style:{"--lb-tint":E.tint,"--lb-accent":E.accent,"--lb-tint-rgb":nc(E.tint),"--lb-accent-rgb":nc(E.accent)},children:[v.jsx("button",{ref:s,type:"button",className:"lb-x",onClick:u,"aria-label":"Sluiten",children:"✕"}),v.jsxs("div",{className:"lb-hero",children:[v.jsx(cp,{form:E.form,tint:E.tint,accent:E.accent,seed:E.seed}),v.jsx("span",{className:"lb-tag",children:E.classLabel})]}),v.jsxs("div",{className:"lb-body",children:[v.jsxs("div",{className:"lb-kicker",children:[C,N?v.jsx("span",{className:"lb-kicker-unit",children:N}):null]}),v.jsxs("h2",{className:"lb-name",children:[w.name,w.flag==="us"?v.jsx("span",{className:"lb-flag","aria-hidden":"true"}):null]}),k?v.jsxs("div",{className:"lb-price",children:[v.jsx("span",{className:"lb-price-main",children:k}),N?v.jsxs("span",{className:"lb-price-unit",children:["per ",N]}):null]}):null,d.length?v.jsx("div",{className:"lb-weights",children:d.map(L=>v.jsxs("span",{className:"lb-weight",children:[v.jsx("b",{children:L.label}),L.value]},L.label))}):null,v.jsx("p",{className:"lb-blurb",children:E.blurb}),v.jsxs("dl",{className:"lb-meta",children:[v.jsxs("div",{children:[v.jsx("dt",{children:"Genetics"}),v.jsx("dd",{children:E.lineage})]}),v.jsxs("div",{children:[v.jsx("dt",{children:"THC"}),v.jsx("dd",{children:E.thc})]}),E.flavour?v.jsxs("div",{children:[v.jsx("dt",{children:"Flavour"}),v.jsx("dd",{children:E.flavour})]}):null]}),E.effects.length?v.jsx("div",{className:"lb-effects",children:E.effects.map(L=>v.jsx("span",{className:"lb-effect",children:L},L))}):null,v.jsx("p",{className:"lb-note",children:E.note})]})]})})}const rc=a=>String(a||"").toUpperCase().replace(/\s+/g," ").trim(),oc={sativa:{label:"Sativa",tint:"#b6ff5c",accent:"#ffb347"},indica:{label:"Indica",tint:"#ff6b7f",accent:"#ff9a4d"},hybrid:{label:"Hybrid",tint:"#ffb02e",accent:"#ffd166"},hash:{label:"Hash",tint:"#e0a758",accent:"#ffcf8a"},edible:{label:"Edible",tint:"#c98a4b",accent:"#ffd8a3"},joint:{label:"Joint",tint:"#a8e04a",accent:"#ff9a3c"}},pp={g:"sativa",o:"hybrid",r:"indica"},lc={"ORACLE OCTANE":{type:"indica",thc:"22–28%",lineage:"Blackberry Octane × Black Oracle",effects:["Deep body stone","Euphoric","Munchies"],flavour:"dark berry, diesel, cream",blurb:"A sweet berry cloud that slowly turns into a heavy blanket over the whole body. Built for the end of the evening, not the middle of it."},SKYWALKER:{type:"hybrid",thc:"20–25%",lineage:"Skywalker × OG Kush (Skywalker OG)",effects:["Euphoric lift","Heavy body","Sleepy"],flavour:"earthy, pine, citrus, clove",blurb:"Starts with a short head-rush, then settles into the neck and shoulders. Myrcene-dominant, so it fades into a sofa-lock rather than a buzz."},"FRUITY PEBBLES":{type:"hybrid",thc:"18–26%",lineage:"Green Ribbon × Granddaddy Purple × Tahoe Alien",effects:["Uplifting","Giggly","Relaxed"],flavour:"berry, sweet cereal, tropical",blurb:"The cereal-shop classic: bright and chatty up top while the body quietly lets go. The most balanced daytime-leaning hybrid on this card."},GLITTERBOMB:{type:"indica",thc:"21–26%",lineage:"Grape Gas × OG Kush Breath",effects:["Giggly","Deep relaxation","Appetite"],flavour:"grape, fuel, blueberry",blurb:"Resin-coated and loud. The first ten minutes are social and giggly, after that it is a slow, syrupy body high. Heavy hitter for experienced smokers."},KILIMANJARO:{type:"sativa",thc:"15–20%",lineage:"Pure African landrace — Kenyan slopes of Mt. Kilimanjaro",effects:["Clear-headed","Energetic","Creative"],flavour:"citrus, sweet herb, pepper",blurb:"Untouched landrace sativa, known locally as “elephant killer”. Fast, bright and functional — the one to take before a walk through town."},"CALI KUSH":{type:"indica",thc:"18–24%",lineage:"OG Kush × Afghani indica lineage",effects:["Calm","Clear-headed","Munchies"],flavour:"earthy, pine, citrus fuel",blurb:"The classic Kush backbone: a warm pressure behind the eyes, no racing thoughts, and a serious appetite. Solid all-rounder for the evening."},AMNESIA:{type:"sativa",thc:"19–24%",lineage:"Dutch Haze × Asian & Jamaican lines (Amnesia core cut)",effects:["Cerebral","Talkative","Energetic"],flavour:"lemon, citrus peel, earthy",blurb:"The Amsterdam benchmark. A soaring, head-first high that keeps you moving and talking — and famously makes you forget where you put your lighter."},"ORGANIC GREEN":{type:"sativa",thc:"Ask the counter",lineage:"House selection — organically grown green",effects:["Mild uplift","Clear","Easy on the throat"],flavour:"fresh green, grass, sweet herb",blurb:"Our organic house green: grown without mineral feed, gently dried. Softer in potency than the hazes, which makes it a good first joint of the day."},ZENSATION:{type:"indica",thc:"20–24%",lineage:"Selected premium indica × stable white strain",effects:["Dreamy","Calm","Body-centred"],flavour:"sweet fruit, herbal, earthy",blurb:"Quietly strong. Almost no raciness — a warm, dreamy weight that makes films better and conversations slower."},"ORANGE GLUE":{type:"hybrid",thc:"20–25%",lineage:"Citrus (Orange Bud) × GG4 lineage",effects:["Euphoric","Heavy","Sticky"],flavour:"orange peel, pine, sweet gas",blurb:"Orange soda on the nose, glue on the fingers. Balanced on paper, but the GG4 side drags the body down after an hour."},"WHITE SHARK":{type:"indica",thc:"15–22%",lineage:"Great White Shark — Super Skunk × Brazilian × South Indian",effects:["Strong body effect","Calming","Pain relief"],flavour:"earthy, skunky, sweet",blurb:"A 1997 Cannabis Cup winner: dense, pale buds with a heavy, medicinal body effect. Less heady than its White-family cousins."},"LAVA CAKE":{thc:"Ask the counter",lineage:"Pressed from the Lava Cake cultivar (Thin Mint GSC × Grape Pie)",effects:["Warm body high","Cocoa-sweet","Relaxing"],flavour:"cacao, grape, roasted nut",blurb:"Soft, oily plate that melts under a flame. Sweet chocolate on the inhale, a slow warming body high after. Our trophy holder for a reason."},"24K":{thc:"Ask the counter",lineage:"Golden blonde sieve, finely pressed",effects:["Clear","Uplifting","Cerebral"],flavour:"citrus, liquorice, spice",blurb:"The gold-coloured grade: fine trichome heads with almost no plant material, so the high stays light and clear instead of heavy."},ROYAL:{thc:"Ask the counter",lineage:"Royal grade — first sieve of the harvest",effects:["Full","Warm","Balanced"],flavour:"spice, leather, dark honey",blurb:"The first pass over the harvest, before anything else is touched. Richer and darker than the blonde grades, with a full, rounded smoke."},"MORROCAN DREAM":{thc:"Ask the counter",lineage:"Moroccan import, traditionally sieved",effects:["Soft","Even","Social"],flavour:"sweet earth, mint, tobacco leaf",blurb:"Classic Moroccan: pliable, sandy-brown and easy to crumble. The taste of every coffeeshop in this city for the last forty years."},"CHOCO FUDGE":{thc:"Ask the counter",lineage:"Dark, soft pressed plate",effects:["Deep","Slow","Heavy"],flavour:"cocoa, coffee, dark earth",blurb:"Dark and sticky, almost fudge-like to the touch. Burns slow and heavy — a little goes a long way in a joint."},"SUPER POLM":{thc:"Ask the counter",lineage:"Classic Dutch polm — hand-rubbed Moroccan",effects:["Smooth","Mellow","Everyday"],flavour:"earthy, herbal, hay",blurb:"The workhorse of the card: hand-rubbed, soft and forgiving. Easy to roll with, easy to smoke, and steady from start to finish."},"GOLDEN MOON":{thc:"Ask the counter",lineage:"Baked in-house, 0.5 g of cannabis per piece",effects:["Body high","Long lasting","Sleepy"],flavour:"Pandan, Coconut Milk, White Chocolate",blurb:"Our strongest baked item. It creeps in after 45–90 minutes and stays for hours — far longer than a joint, and much harder to judge."},"PASTRY COOKIES":{thc:"Ask the counter",lineage:"Baked in-house, 0.5 g of cannabis per piece",effects:["Gentle","Warm","Relaxing"],flavour:"butter, vanilla, light cannabis",blurb:"A soft butter cookie with a mild, friendly dose. The easiest way in if you have never eaten cannabis before."},BROWNIE:{thc:"Ask the counter",lineage:"Baked in-house, 0.5 g of cannabis per piece",effects:["Heavy","Relaxing","Long lasting"],flavour:"dark chocolate, cocoa, earthy",blurb:"Dense, fudgy and the classic for a reason. The cocoa hides the taste of the cannabis almost completely — which is exactly why you should not take a second one too soon."},"PURE JOINT":{thc:"Ask the counter",lineage:"Pure flower, rolled in-house — no tobacco",effects:["Full flavour","Clean high","No nicotine"],flavour:"as the strain",blurb:"Rolled with flower only. Nothing is blended in, so what you taste is exactly what is in the jar behind the counter."},"CHOCO FUDGE JOINT":{thc:"Ask the counter",lineage:"Choco Fudge hash, rolled in-house",effects:["Smooth","Warm","Mellow"],flavour:"cocoa, coffee, dark earth",blurb:"A pre-rolled with our Choco Fudge plate instead of flower. Slower to light, softer in the throat, deeper in the body."},"KUSH JOINT":{thc:"Ask the counter",lineage:"Kush flower, rolled in-house",effects:["Calm","Body-centred","Munchies"],flavour:"earthy, pine, citrus",blurb:"The Kush profile in a ready-made: warm, round and reliable. No surprises, nothing sharp."},"AMNESIA JOINT":{thc:"Ask the counter",lineage:"Amnesia sativa, rolled in-house",effects:["Cerebral","Social","Energetic"],flavour:"lemon, citrus, earthy",blurb:"The Amsterdam sativa, rolled for you. Bright and talkative — the one to share at the start of the night rather than the end."},"SUPER POLM JOINT":{thc:"Ask the counter",lineage:"Super Polm hash, rolled in-house",effects:["Mellow","Even","Everyday"],flavour:"earthy, herbal, classic polm",blurb:"Our cheapest way to smoke hash properly: the classic polm roll-up, ready to go."},"ZENSATION JOINT":{thc:"Ask the counter",lineage:"Zensation indica, rolled in-house",effects:["Dreamy","Calm","Sleepy"],flavour:"sweet fruit, herbal",blurb:"Zensation pre-rolled: soft, sweet and quietly heavy. The last joint of the night, not the first."}},ic={flower:{thc:"Ask the counter",lineage:"House selection",blurb:"Ask the counter for the genetics and the current strength of this batch."},hash:{thc:"Ask the counter",lineage:"Sieved and pressed resin",blurb:"Quality, texture and strength differ per block — ask the counter what is in today."},edible:{thc:"Ask the counter",lineage:"Baked, cannabis-infused",blurb:"Give it 60–90 minutes before deciding you need more."},joint:{thc:"Ask the counter",lineage:"Rolled in-house",blurb:"Ask the counter what went into this one."}},hp={flower:"Cultivar data is indicative — potency differs per harvest and per batch. Ask the counter for the current percentage.",hash:"Hash is graded on sieve and texture, not on a fixed percentage. Ask the counter to show you the block before you buy.",edible:"Start with one piece and wait at least 60–90 minutes. Edibles last far longer than a joint.",joint:"Rolled in-house. Pure joints contain no tobacco."},mp=a=>/HASH/.test(a)?"hash":/(EDIBLE|SNACK|SWEET|CAKE)/.test(a)?"edible":/(JOINT|PRE-ROLL|PREROLL)/.test(a)?"joint":"flower",gp={flower:0,hash:1,edible:2,joint:3},vp=a=>String(a).split("").reduce((u,s)=>u+s.charCodeAt(0),0)%97/23;function yp(a,u){const s=rc(u&&u.name);if(!s)return null;const c=mp(rc(a)),m=s.replace(/\s+(JOINT|PRE-ROLL)(\s|$)/,"").trim(),E=lc[s]||lc[m]||null,w=pp[String(u&&u.dot||"").toLowerCase()]||null,C=E&&E.type||w||"hybrid",N=c==="hash"||c==="edible"?c:C,A=oc[N]||oc.hybrid,d=ic[c]||ic.flower;return{kind:c,form:gp[c]??0,classKey:N,classLabel:A.label,tint:A.tint,accent:A.accent,seed:vp(s),thc:E&&E.thc||d.thc,lineage:E&&E.lineage||d.lineage,effects:E&&E.effects||[],flavour:E&&E.flavour||"",blurb:E&&E.blurb||d.blurb,note:hp[c]}}const wp="attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }",xp=`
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
`;function sc(a,u,s){const c=a.createShader(u);return c?(a.shaderSource(c,s),a.compileShader(c),a.getShaderParameter(c,a.COMPILE_STATUS)?c:(console.warn("[rook] shader:",a.getShaderInfoLog(c)),null)):null}function Sp(a){const u=[["webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!1,depth:!1,stencil:!1}],["webgl",{alpha:!0}],["experimental-webgl",{alpha:!0}]];for(const[s,c]of u){let m=null;try{m=a.getContext(s,c)}catch{}if(m&&!m.isContextLost())return m}return null}const ac=.63,uc=.475;function kp({active:a=!0,intensity:u=1,calm:s=!1,perf:c}){const m=F.useRef(null),[E,w]=F.useState(0),C=F.useRef(0),N=F.useRef({intensity:u,calm:s,perf:c});return N.current={intensity:u,calm:s,perf:c},F.useEffect(()=>{if(!a)return;const A=m.current;if(!A)return;const d=Sp(A);if(!d){C.current<3&&(C.current+=1,w(p=>p+1));return}C.current=0;const k=sc(d,d.VERTEX_SHADER,wp),L=sc(d,d.FRAGMENT_SHADER,xp);if(!k||!L)return;const j=d.createProgram();if(d.attachShader(j,k),d.attachShader(j,L),d.linkProgram(j),!d.getProgramParameter(j,d.LINK_STATUS)){console.warn("[rook] link:",d.getProgramInfoLog(j));return}d.useProgram(j);const X=d.createBuffer();d.bindBuffer(d.ARRAY_BUFFER,X),d.bufferData(d.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),d.STATIC_DRAW);const H=d.getAttribLocation(j,"a_pos");d.enableVertexAttribArray(H),d.vertexAttribPointer(H,2,d.FLOAT,!1,0,0);const q=d.getUniformLocation(j,"uRes"),Ee=d.getUniformLocation(j,"uOrigin"),ye=d.getUniformLocation(j,"uTime"),b=d.getUniformLocation(j,"uInt"),ne=()=>{const p=N.current.perf||{},S=Math.min(window.devicePixelRatio||1,1.5)*(p.smokeDpr??.68),U=Math.max(2,Math.round(window.innerWidth*S)),G=Math.max(2,Math.round(window.innerHeight*S));(A.width!==U||A.height!==G)&&(A.width=U,A.height=G,d.viewport(0,0,U,G))};ne();let Se=ac,re=uc,le=!1,Q=1;const se=()=>{const p=document.querySelector(".illus img");if(le=!1,p){const U=p.getBoundingClientRect();if(U.width>1&&U.height>1){const G=U.left+ac*U.width,ee=U.bottom-uc*U.height;Se=G/window.innerWidth,re=1-ee/window.innerHeight,le=!0}}const S=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--joint-smoke")||"1");Q=Number.isFinite(S)?S:1};se();const ve=window.matchMedia("(prefers-reduced-motion: reduce)").matches||s,Le=performance.now(),ae=Dr((N.current.perf||{}).maxFps??45);let oe=0;const fe=p=>{ne(),le&&d.uniform2f(Ee,Se,re),d.uniform2f(q,A.width,A.height),d.uniform1f(ye,ve?8:(p-Le)/1e3),d.uniform1f(b,Math.max(0,(le?1:0)*Q*N.current.intensity)),d.drawArrays(d.TRIANGLES,0,3)},pe=p=>{ae(p)&&fe(p),oe=requestAnimationFrame(pe)};ve?fe(Le):oe=requestAnimationFrame(pe);const ue=p=>{p.preventDefault(),cancelAnimationFrame(oe),oe=0},ie=()=>w(p=>p+1);A.addEventListener("webglcontextlost",ue),A.addEventListener("webglcontextrestored",ie);const O=()=>{document.hidden?(cancelAnimationFrame(oe),oe=0):(se(),!ve&&!oe&&(oe=requestAnimationFrame(pe)))},B=()=>{ne(),se(),ve&&fe(performance.now())},M=setInterval(se,300);return document.addEventListener("visibilitychange",O),window.addEventListener("resize",B),document.addEventListener("scroll",se,!0),()=>{cancelAnimationFrame(oe),clearInterval(M),document.removeEventListener("visibilitychange",O),window.removeEventListener("resize",B),document.removeEventListener("scroll",se,!0),A.removeEventListener("webglcontextlost",ue),A.removeEventListener("webglcontextrestored",ie),d.isContextLost()||(d.deleteBuffer(X),d.deleteShader(k),d.deleteShader(L),d.deleteProgram(j))}},[E,a]),a?v.jsx("canvas",{ref:m,className:"jsm-canvas","aria-hidden":"true"},E):null}function Ep({src:a}){const[u,s]=F.useState(a?"loading":"off"),c=F.useRef(null),m=F.useRef(null);return F.useEffect(()=>{s(a?"loading":"off");const E=c.current;E&&E.complete&&E.naturalWidth>0&&s("ok")},[a]),F.useLayoutEffect(()=>{const E=m.current;if(!E)return;const w=E.closest(".board")||E.parentElement;if(!w)return;const C=()=>{const d=w.getBoundingClientRect(),k=E.closest(".app"),L=k?k.getBoundingClientRect().bottom:window.innerHeight,j=Math.max(0,Math.ceil(L-d.bottom-2));E.style.setProperty("--illus-drop",`${j}px`)};C();const N=new ResizeObserver(C);try{N.observe(w),N.observe(document.documentElement)}catch{}window.addEventListener("resize",C);const A=setTimeout(C,120);return()=>{clearTimeout(A),N.disconnect(),window.removeEventListener("resize",C)}},[a,u]),!a||u==="error"?null:v.jsx("div",{ref:m,className:`illus ${u==="ok"?"on":""}`,"aria-hidden":"true",children:v.jsxs("div",{className:"iwrap",children:[v.jsx("img",{ref:c,src:a,alt:"",onLoad:()=>s("ok"),onError:()=>s("error")}),v.jsx("span",{className:"jtip"})]})})}const Rp=[[200,120],[165,165],[235,165],[140,225],[200,225],[260,225],[112,290],[165,290],[235,290],[288,290],[92,355],[150,355],[210,355],[270,355],[320,355],[135,405],[200,405],[265,405]],Cp=Array.from({length:26},(a,u)=>({i:u,dur:4.6+u%7*.55,begin:-(u*.37),kind:u%4}));function Lp({x:a,y:u,s=1}){return v.jsx("g",{transform:`translate(${a} ${u}) scale(${s})`,children:v.jsx("path",{className:"xmas-tree-star",d:"M0,-13 L3.8,-4 L13,-4 L5.5,2 L8.4,11 L0,6 L-8.4,11 L-5.5,2 L-13,-4 L-3.8,-4 Z"})})}function Np({calm:a}){return v.jsxs("svg",{className:`xmas-tree-svg ${a?"calm":""}`,viewBox:"0 0 400 520",role:"img","aria-label":"Geanimeerde kerstboom",children:[v.jsxs("defs",{children:[v.jsxs("linearGradient",{id:"xmasTreeGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[v.jsx("stop",{offset:"0",stopColor:"#4aaa5a"}),v.jsx("stop",{offset:"0.55",stopColor:"#1d7038"}),v.jsx("stop",{offset:"1",stopColor:"#0a3d20"})]}),v.jsxs("radialGradient",{id:"xmasTreeSpark",children:[v.jsx("stop",{offset:"0",stopColor:"#ffffff",stopOpacity:"1"}),v.jsx("stop",{offset:"0.25",stopColor:"#bfe9ff",stopOpacity:"0.65"}),v.jsx("stop",{offset:"1",stopColor:"#7fd0ff",stopOpacity:"0"})]}),v.jsx("path",{id:"xmasTreePath",d:"M200,52 L120,215 L152,215 L82,330 L118,330 L52,430 L348,430 L282,330 L318,330 L248,215 L280,215 Z"})]}),v.jsx("ellipse",{className:"xmas-tree-ground",cx:"200",cy:"482",rx:"150",ry:"14"}),v.jsx("path",{className:"xmas-tree-trunk",d:"M176,426 L224,426 L232,478 L168,478 Z"}),v.jsx("path",{className:"tree-tier t1",pathLength:"1",d:"M200,55 L120,215 L280,215 Z"}),v.jsx("path",{className:"tree-tier t2",pathLength:"1",d:"M200,150 L82,330 L318,330 Z"}),v.jsx("path",{className:"tree-tier t3",pathLength:"1",d:"M200,248 L52,430 L348,430 Z"}),v.jsx("path",{className:"tree-edge e1",pathLength:"1",d:"M200,55 L120,215 L280,215 Z"}),v.jsx("path",{className:"tree-edge e2",pathLength:"1",d:"M200,150 L82,330 L318,330 Z"}),v.jsx("path",{className:"tree-edge e3",pathLength:"1",d:"M200,248 L52,430 L348,430 Z"}),Rp.map(([u,s],c)=>v.jsx("circle",{className:`xmas-tree-orn o${c%4}`,cx:u,cy:s,r:c%3===0?5:3.8,style:{animationDelay:`${1.4+c*.07}s`}},c)),v.jsx("circle",{className:"xmas-tree-star-glow",cx:"200",cy:"48",r:"26",fill:"url(#xmasTreeSpark)"}),v.jsx(Lp,{x:200,y:48,s:1.7}),v.jsx("g",{className:"xmas-tree-particles",children:Cp.map(({i:u,dur:s,begin:c,kind:m})=>m===0?v.jsxs("circle",{className:"xmas-tree-particle",r:u%3===0?3:2,children:[!a&&v.jsx("animateMotion",{dur:`${s}s`,begin:`${c}s`,repeatCount:"indefinite",rotate:"auto",children:v.jsx("mpath",{href:"#xmasTreePath"})}),a&&v.jsx("animate",{attributeName:"opacity",values:"0.35;0.9;0.35",dur:"3s",repeatCount:"indefinite"})]},u):v.jsxs("path",{className:`xmas-tree-particle p${m}`,d:"M0,-2.6 L0.8,-0.8 L2.6,0 L0.8,0.8 L0,2.6 L-0.8,0.8 L-2.6,0 L-0.8,-0.8 Z",children:[!a&&v.jsx("animateMotion",{dur:`${s}s`,begin:`${c}s`,repeatCount:"indefinite",rotate:"auto",children:v.jsx("mpath",{href:"#xmasTreePath"})}),a&&v.jsx("animate",{attributeName:"opacity",values:"0.35;0.9;0.35",dur:"3s",repeatCount:"indefinite"})]},u))}),v.jsx("circle",{className:"xmas-tree-halo",cx:"200",cy:"250",r:"120",fill:"url(#xmasTreeSpark)"})]})}function Ap({calm:a=!1}){const u=F.useRef(null);return F.useLayoutEffect(()=>{const s=u.current;if(!s)return;const c=s.closest(".board")||s.parentElement;if(!c)return;const m=()=>{const C=c.getBoundingClientRect(),N=s.closest(".app"),A=N?N.getBoundingClientRect().bottom:window.innerHeight;s.style.setProperty("--illus-drop",`${Math.max(0,Math.ceil(A-C.bottom-2))}px`)};m();const E=new ResizeObserver(m);try{E.observe(c),E.observe(document.documentElement)}catch{}window.addEventListener("resize",m);const w=setTimeout(m,120);return()=>{clearTimeout(w),E.disconnect(),window.removeEventListener("resize",m)}},[]),v.jsx("div",{ref:u,className:"illus xmas-tree on","aria-hidden":"true",children:v.jsx("div",{className:"iwrap",children:v.jsx(Np,{calm:a})})})}function Gi(a){return Math.abs(Math.floor(a))}function Rn(a,u){return Math.random()*(u-a)+a}function Mt(a,u){return Math.floor(Rn(a,u+1))}function cc(a,u,s,c){const m=Math.pow;return Math.sqrt(m(a-s,2)+m(u-c,2))}function Vi(a,u,s=1){if(a>360||a<0)throw new Error(`Expected hue 0-360 range, got \`${a}\``);if(u>100||u<0)throw new Error(`Expected lightness 0-100 range, got \`${u}\``);if(s>1||s<0)throw new Error(`Expected alpha 0-1 range, got \`${s}\``);return`hsla(${a}, 100%, ${u}%, ${s})`}const fc=a=>{if(typeof a=="object"&&a!==null){if(typeof Object.getPrototypeOf=="function"){const u=Object.getPrototypeOf(a);return u===Object.prototype||u===null}return Object.prototype.toString.call(a)==="[object Object]"}return!1},Tp=["__proto__","constructor","prototype"],mc=(...a)=>a.reduce((u,s)=>(Object.keys(s).forEach(c=>{Tp.includes(c)||(Array.isArray(u[c])&&Array.isArray(s[c])?u[c]=s[c]:fc(u[c])&&fc(s[c])?u[c]=mc(u[c],s[c]):u[c]=s[c])}),u),{});function _p(a,u){let s;return(...c)=>{s&&clearTimeout(s),s=setTimeout(()=>a(...c),u)}}class Pp{constructor({x:u,y:s,ctx:c,hue:m,decay:E,gravity:w,friction:C,brightness:N,flickering:A,lineWidth:d,explosionLength:k}){I(this,"x");I(this,"y");I(this,"ctx");I(this,"hue");I(this,"friction");I(this,"gravity");I(this,"flickering");I(this,"lineWidth");I(this,"explosionLength");I(this,"angle");I(this,"speed");I(this,"brightness");I(this,"coordinates",[]);I(this,"decay");I(this,"alpha",1);for(this.x=u,this.y=s,this.ctx=c,this.hue=m,this.gravity=w,this.friction=C,this.flickering=A,this.lineWidth=d,this.explosionLength=k,this.angle=Rn(0,Math.PI*2),this.speed=Mt(1,10),this.brightness=Mt(N.min,N.max),this.decay=Rn(E.min,E.max);this.explosionLength--;)this.coordinates.push([u,s])}update(u){this.coordinates.pop(),this.coordinates.unshift([this.x,this.y]),this.speed*=this.friction,this.x+=Math.cos(this.angle)*this.speed,this.y+=Math.sin(this.angle)*this.speed+this.gravity,this.alpha-=this.decay,this.alpha<=this.decay&&u()}draw(){const u=this.coordinates.length-1;this.ctx.beginPath(),this.ctx.lineWidth=this.lineWidth,this.ctx.fillStyle=Vi(this.hue,this.brightness,this.alpha),this.ctx.moveTo(this.coordinates[u][0],this.coordinates[u][1]),this.ctx.lineTo(this.x,this.y),this.ctx.strokeStyle=Vi(this.hue,this.flickering?Rn(0,this.brightness):this.brightness,this.alpha),this.ctx.stroke()}}class Mp{constructor(u,s){I(this,"active",!1);I(this,"x");I(this,"y");this.options=u,this.canvas=s,this.pointerDown=this.pointerDown.bind(this),this.pointerUp=this.pointerUp.bind(this),this.pointerMove=this.pointerMove.bind(this)}get mouseOptions(){return this.options.mouse}mount(){this.canvas.addEventListener("pointerdown",this.pointerDown),this.canvas.addEventListener("pointerup",this.pointerUp),this.canvas.addEventListener("pointermove",this.pointerMove)}unmount(){this.canvas.removeEventListener("pointerdown",this.pointerDown),this.canvas.removeEventListener("pointerup",this.pointerUp),this.canvas.removeEventListener("pointermove",this.pointerMove)}usePointer(u,s){const{click:c,move:m}=this.mouseOptions;(c||m)&&(this.x=u.pageX-this.canvas.offsetLeft,this.y=u.pageY-this.canvas.offsetTop,this.active=s)}pointerDown(u){this.usePointer(u,this.mouseOptions.click)}pointerUp(u){this.usePointer(u,!1)}pointerMove(u){this.usePointer(u,this.active)}}class jp{constructor(){I(this,"hue");I(this,"rocketsPoint");I(this,"opacity");I(this,"acceleration");I(this,"friction");I(this,"gravity");I(this,"particles");I(this,"explosion");I(this,"mouse");I(this,"boundaries");I(this,"sound");I(this,"delay");I(this,"brightness");I(this,"decay");I(this,"flickering");I(this,"intensity");I(this,"traceLength");I(this,"traceSpeed");I(this,"lineWidth");I(this,"lineStyle");I(this,"autoresize");this.autoresize=!0,this.lineStyle="round",this.flickering=50,this.traceLength=3,this.traceSpeed=10,this.intensity=30,this.explosion=5,this.gravity=1.5,this.opacity=.5,this.particles=50,this.friction=.95,this.acceleration=1.05,this.hue={min:0,max:360},this.rocketsPoint={min:50,max:50},this.lineWidth={explosion:{min:1,max:3},trace:{min:1,max:2}},this.mouse={click:!1,move:!1,max:1},this.delay={min:30,max:60},this.brightness={min:50,max:80},this.decay={min:.015,max:.03},this.sound={enabled:!1,files:["explosion0.mp3","explosion1.mp3","explosion2.mp3"],volume:{min:4,max:8}},this.boundaries={debug:!1,height:0,width:0,x:50,y:50}}update(u){Object.assign(this,mc(this,u))}}class zp{constructor(u,s){I(this,"tick",0);I(this,"rafId",0);I(this,"fps",60);I(this,"tolerance",.1);I(this,"now");this.options=u,this.render=s}mount(){this.now=performance.now();const u=1e3/this.fps,s=c=>{this.rafId=requestAnimationFrame(s);const m=c-this.now;m>=u-this.tolerance&&(this.render(),this.now=c-m%u,this.tick+=m*(this.options.intensity*Math.PI)/1e3)};this.rafId=requestAnimationFrame(s)}unmount(){cancelAnimationFrame(this.rafId)}}class Op{constructor(u,s,c){I(this,"resizer");this.options=u,this.updateSize=s,this.container=c}mount(){if(!this.resizer){const u=_p(()=>this.updateSize(),100);this.resizer=new ResizeObserver(u)}this.options.autoresize&&this.resizer.observe(this.container)}unmount(){this.resizer&&this.resizer.unobserve(this.container)}}class Ip{constructor(u){I(this,"buffers",[]);I(this,"audioContext");I(this,"onInit",!1);this.options=u,this.init()}get isEnabled(){return this.options.sound.enabled}get soundOptions(){return this.options.sound}init(){!this.onInit&&this.isEnabled&&(this.onInit=!0,this.audioContext=new(window.AudioContext||window.webkitAudioContext),this.loadSounds())}async loadSounds(){for(const u of this.soundOptions.files){const s=await(await fetch(u)).arrayBuffer();this.audioContext.decodeAudioData(s).then(c=>{this.buffers.push(c)}).catch(c=>{throw c})}}play(){if(this.isEnabled&&this.buffers.length){const u=this.audioContext.createBufferSource(),s=this.buffers[Mt(0,this.buffers.length-1)],c=this.audioContext.createGain();u.buffer=s,c.gain.value=Rn(this.soundOptions.volume.min/100,this.soundOptions.volume.max/100),c.connect(this.audioContext.destination),u.connect(c),u.start(0)}else this.init()}}class Fp{constructor({x:u,y:s,dx:c,dy:m,ctx:E,hue:w,speed:C,traceLength:N,acceleration:A}){I(this,"x");I(this,"y");I(this,"sx");I(this,"sy");I(this,"dx");I(this,"dy");I(this,"ctx");I(this,"hue");I(this,"speed");I(this,"acceleration");I(this,"traceLength");I(this,"totalDistance");I(this,"angle");I(this,"brightness");I(this,"coordinates",[]);I(this,"currentDistance",0);for(this.x=u,this.y=s,this.sx=u,this.sy=s,this.dx=c,this.dy=m,this.ctx=E,this.hue=w,this.speed=C,this.traceLength=N,this.acceleration=A,this.totalDistance=cc(u,s,c,m),this.angle=Math.atan2(m-s,c-u),this.brightness=Mt(50,70);this.traceLength--;)this.coordinates.push([u,s])}update(u){this.coordinates.pop(),this.coordinates.unshift([this.x,this.y]),this.speed*=this.acceleration;const s=Math.cos(this.angle)*this.speed,c=Math.sin(this.angle)*this.speed;this.currentDistance=cc(this.sx,this.sy,this.x+s,this.y+c),this.currentDistance>=this.totalDistance?u(this.dx,this.dy,this.hue):(this.x+=s,this.y+=c)}draw(){const u=this.coordinates.length-1;this.ctx.beginPath(),this.ctx.moveTo(this.coordinates[u][0],this.coordinates[u][1]),this.ctx.lineTo(this.x,this.y),this.ctx.strokeStyle=Vi(this.hue,this.brightness),this.ctx.stroke()}}class bp{constructor(u,s={}){I(this,"target");I(this,"container");I(this,"canvas");I(this,"ctx");I(this,"width");I(this,"height");I(this,"traces",[]);I(this,"explosions",[]);I(this,"waitStopRaf");I(this,"running",!1);I(this,"opts");I(this,"sound");I(this,"resize");I(this,"mouse");I(this,"raf");this.target=u,this.container=u,this.opts=new jp,this.createCanvas(this.target),this.updateOptions(s),this.sound=new Ip(this.opts),this.resize=new Op(this.opts,this.updateSize.bind(this),this.container),this.mouse=new Mp(this.opts,this.canvas),this.raf=new zp(this.opts,this.render.bind(this))}get isRunning(){return this.running}get version(){return"2.10.8"}get currentOptions(){return this.opts}start(){this.running||(this.canvas.isConnected||this.createCanvas(this.target),this.running=!0,this.resize.mount(),this.mouse.mount(),this.raf.mount())}stop(u=!1){this.running&&(this.running=!1,this.resize.unmount(),this.mouse.unmount(),this.raf.unmount(),this.clear(),u&&this.canvas.remove())}async waitStop(u){if(this.running)return new Promise(s=>{this.waitStopRaf=()=>{this.waitStopRaf&&(requestAnimationFrame(this.waitStopRaf),!this.traces.length&&!this.explosions.length&&(this.waitStopRaf=null,this.stop(u),s()))},this.waitStopRaf()})}pause(){this.running=!this.running,this.running?this.raf.mount():this.raf.unmount()}clear(){this.ctx&&(this.traces=[],this.explosions=[],this.ctx.clearRect(0,0,this.width,this.height))}launch(u=1){for(let s=0;s<u;s++)this.createTrace();this.waitStopRaf||(this.start(),this.waitStop())}updateOptions(u){this.opts.update(u)}updateSize({width:u=this.container.clientWidth,height:s=this.container.clientHeight}={}){this.width=u,this.height=s,this.canvas.width=u,this.canvas.height=s,this.updateBoundaries({...this.opts.boundaries,width:u,height:s})}updateBoundaries(u){this.updateOptions({boundaries:u})}createCanvas(u){u instanceof HTMLCanvasElement?(u.isConnected||document.body.append(u),this.canvas=u):(this.canvas=document.createElement("canvas"),this.container.append(this.canvas)),this.ctx=this.canvas.getContext("2d"),this.updateSize()}render(){if(!this.ctx||!this.running)return;const{opacity:u,lineStyle:s,lineWidth:c}=this.opts;this.ctx.globalCompositeOperation="destination-out",this.ctx.fillStyle=`rgba(0, 0, 0, ${u})`,this.ctx.fillRect(0,0,this.width,this.height),this.ctx.globalCompositeOperation="lighter",this.ctx.lineCap=s,this.ctx.lineJoin="round",this.ctx.lineWidth=Rn(c.trace.min,c.trace.max),this.initTrace(),this.drawTrace(),this.drawExplosion()}createTrace(){const{hue:u,rocketsPoint:s,boundaries:c,traceLength:m,traceSpeed:E,acceleration:w,mouse:C}=this.opts;this.traces.push(new Fp({x:this.width*Mt(s.min,s.max)/100,y:this.height,dx:this.mouse.x&&C.move||this.mouse.active?this.mouse.x:Mt(c.x,c.width-c.x*2),dy:this.mouse.y&&C.move||this.mouse.active?this.mouse.y:Mt(c.y,c.height*.5),ctx:this.ctx,hue:Mt(u.min,u.max),speed:E,acceleration:w,traceLength:Gi(m)}))}initTrace(){if(this.waitStopRaf)return;const{delay:u,mouse:s}=this.opts;(this.raf.tick>Mt(u.min,u.max)||this.mouse.active&&s.max>this.traces.length)&&(this.createTrace(),this.raf.tick=0)}drawTrace(){let u=this.traces.length;for(;u--;)this.traces[u].draw(),this.traces[u].update((s,c,m)=>{this.initExplosion(s,c,m),this.sound.play(),this.traces.splice(u,1)})}initExplosion(u,s,c){const{particles:m,flickering:E,lineWidth:w,explosion:C,brightness:N,friction:A,gravity:d,decay:k}=this.opts;let L=Gi(m);for(;L--;)this.explosions.push(new Pp({x:u,y:s,ctx:this.ctx,hue:c,friction:A,gravity:d,flickering:Mt(0,100)<=E,lineWidth:Rn(w.explosion.min,w.explosion.max),explosionLength:Gi(C),brightness:N,decay:k}))}drawExplosion(){let u=this.explosions.length;for(;u--;)this.explosions[u].draw(),this.explosions[u].update(()=>{this.explosions.splice(u,1)})}}function Dp({perf:a,calm:u=!1}){const s=F.useRef(null),c=F.useRef(u);return c.current=u,F.useEffect(()=>{const m=s.current;if(!m)return;const E=(a||{}).mode==="light",w=c.current,C=new bp(m,{autoresize:!0,opacity:.38,acceleration:1.05,friction:.96,gravity:1.4,particles:w?40:E?55:75,explosion:5,intensity:w?22:E?32:42,traceLength:3,traceSpeed:9,flickering:60,delay:w?{min:55,max:100}:{min:30,max:60},hue:{min:0,max:360},brightness:{min:55,max:90},decay:{min:.012,max:.026},rocketsPoint:{min:5,max:95},lineWidth:{explosion:{min:1,max:2.6},trace:{min:.9,max:1.6}},mouse:{click:!1,move:!1},sound:{enabled:!1}});C.start();const N=()=>{document.hidden?C.stop():C.isRunning||C.start()};return document.addEventListener("visibilitychange",N),()=>{document.removeEventListener("visibilitychange",N),C.stop(!0)}},[a?.mode,u]),v.jsx("div",{ref:s,className:"ny-fireworks","aria-hidden":"true"})}const Up=""+new URL("hand-joint-B_vVDopG.png",import.meta.url).href,Bp=""+new URL("qr-review-DxH8VmVQ.jpg",import.meta.url).href,dc={"hand-joint.png":Up,"qr-review.jpg":Bp},pc={neon:{c1:"rgba(206, 255, 100, 0.98)",c2:"rgba(158, 224, 44, 0.96)",glow:"rgba(140, 235, 30, 0.5)",txt:"#0a0f05"},wit:{c1:"rgba(247, 252, 239, 0.98)",c2:"rgba(214, 226, 203, 0.96)",glow:"rgba(255, 255, 255, 0.4)",txt:"#0a0f05"},rood:{c1:"rgba(255, 122, 122, 0.98)",c2:"rgba(230, 69, 57, 0.96)",glow:"rgba(255, 90, 80, 0.55)",txt:"#fff2ef"},oranje:{c1:"rgba(255, 196, 107, 0.98)",c2:"rgba(246, 131, 44, 0.96)",glow:"rgba(255, 170, 60, 0.55)",txt:"#2b1503"},blauw:{c1:"rgba(126, 200, 255, 0.98)",c2:"rgba(47, 155, 255, 0.96)",glow:"rgba(80, 180, 255, 0.55)",txt:"#04203a"},paars:{c1:"rgba(211, 178, 255, 0.98)",c2:"rgba(154, 91, 255, 0.96)",glow:"rgba(170, 110, 255, 0.55)",txt:"#180338"}};function Wp(){const[a,u]=F.useState(null),[s]=F.useState(Md),[c,m]=F.useState(()=>{try{return parseInt(localStorage.getItem("hd.card")||"0",10)===1?1:0}catch{return 0}}),[E,w]=F.useState(null),[C,N]=F.useState(Hu),[A,d]=F.useState(0),[k,L]=F.useState(()=>window.innerWidth/Math.max(1,window.innerHeight)),j=F.useRef(null),[X,H]=F.useState(1),[q,Ee]=F.useState(0),ye=F.useMemo(()=>{const Y=parseFloat(new URLSearchParams(window.location.search).get("rot"));return Number.isFinite(Y)&&Y>=0?Y:null},[]);F.useEffect(()=>{let Y=!0;return Ld().then(Re=>{Y&&u(Re)}).catch(Re=>console.error("[app] config laden mislukt",Re)),()=>{Y=!1}},[]),F.useEffect(()=>{const Y=()=>L(window.innerWidth/Math.max(1,window.innerHeight));return window.addEventListener("resize",Y),window.addEventListener("orientationchange",Y),()=>{window.removeEventListener("resize",Y),window.removeEventListener("orientationchange",Y)}},[]);const b=F.useMemo(()=>a?{...a.profiles[s]||a.profiles.ipad||Object.values(a.profiles)[0],...ye!==null?{rotationSeconds:ye}:{}}:null,[a,s,ye]),ne=F.useMemo(()=>b?jd(b.layout||"auto",k):"poster",[b,k]);F.useEffect(()=>{const Y=j.current;if(!Y)return;let Re=0;const Ye=()=>{const Ct=Array.from(Y.children).filter(He=>getComputedStyle(He).position!=="absolute");let vt=Y.scrollHeight;Ct.length&&(vt=ne==="portrait"?Ct.reduce((He,Ht)=>He+Ht.scrollHeight,0)+(parseFloat(getComputedStyle(Y).rowGap)||0)*(Ct.length-1):Math.max(...Ct.map(He=>He.scrollHeight)));let Lt=Y.clientHeight;const jt=Y.closest(".app");if(jt&&jt!==Y){const He=getComputedStyle(jt);let Ht=jt.clientHeight-(parseFloat(He.paddingTop)||0)-(parseFloat(He.paddingBottom)||0);for(const cn of jt.children){if(cn===Y)continue;const zt=getComputedStyle(cn);zt.position==="fixed"||zt.position==="absolute"||(Ht-=cn.getBoundingClientRect().height+(parseFloat(zt.marginTop)||0)+(parseFloat(zt.marginBottom)||0))}const Zn=getComputedStyle(Y);Ht-=(parseFloat(Zn.marginTop)||0)+(parseFloat(Zn.marginBottom)||0),Lt=Math.max(0,Math.min(Ht,Y.clientHeight))}if(!Lt||!vt)return;let Nn=Math.min(1,Math.max(.28,Lt/vt));ne==="portrait"&&k<=1.05&&(Nn=1),H(He=>Math.abs(He-Nn)<.005?He:Nn),Ee(He=>Math.abs(He-vt)<1?He:vt)},Ze=()=>{cancelAnimationFrame(Re),Re=requestAnimationFrame(Ye)};Ze();const Ln=new ResizeObserver(Ze);return Ln.observe(Y),Array.from(Y.children).forEach(Ct=>Ln.observe(Ct)),document.fonts?.ready&&document.fonts.ready.then(Ze).catch(()=>{}),window.addEventListener("resize",Ze),()=>{Ln.disconnect(),cancelAnimationFrame(Re),window.removeEventListener("resize",Ze)}},[a,c,ne,k]),F.useEffect(()=>{if(b){const Y=document.documentElement;Y.style.setProperty("--ts",String(b.textScale??1)),Y.style.setProperty("--font",b.fontFamily||"Poppins"),Y.style.setProperty("--ftr-ts",String(b.footerTextScale??1));const Re=b.hueShift??0,Ye=b.saturation??1;Y.style.setProperty("--hue",`${Re}deg`),Y.style.setProperty("--sat",String(Ye));const Ze=Re!==0||Ye!==1;Y.dataset.hue=Ze?"on":"off"}},[b]),F.useEffect(()=>{const Y=b?$u(b.perfMode).heavyCss===!1:!1;document.documentElement.classList.toggle("perf-light",Y)},[b]),F.useEffect(()=>{if(!a||!b)return;const Y=b.rotationSeconds||0;if(Y<=0)return;const Re=setInterval(()=>{m(Ye=>{const Ze=Ye===0?1:0;try{localStorage.setItem("hd.card",String(Ze))}catch{}return Ze})},Y*1e3);return()=>clearInterval(Re)},[a,b,A]),F.useEffect(()=>{},[]),F.useEffect(()=>{const Y=setInterval(()=>N(Hu()),6e4);return()=>clearInterval(Y)},[]),F.useEffect(()=>{let Y=null;const Re=async()=>{try{!Y&&navigator.wakeLock&&(Y=await navigator.wakeLock.request("screen"))}catch{}};Re();const Ye=()=>{!document.hidden&&!Y&&Re()};return document.addEventListener("visibilitychange",Ye),()=>{document.removeEventListener("visibilitychange",Ye);try{Y?.release()}catch{}}},[]);const Se=F.useCallback(Y=>{m(Y);try{localStorage.setItem("hd.card",String(Y))}catch{}d(Re=>Re+1)},[]),re=F.useCallback((Y,Re)=>{const Ye=yp(Re.name,Y);Ye&&w({info:Ye,item:Y,sectionName:Re.name,unit:Re.unit||"",weights:Array.isArray(Re.weights)?Re.weights:[]})},[]),le=F.useCallback(()=>w(null),[]);if(F.useEffect(()=>{b&&b.showProductInfo===!1&&w(null)},[b]),F.useEffect(()=>{a&&(document.title=`Happy Days Coffeeshop — ${a.cards[c]?.label||"Menu"}`)},[a,c]),!a||!b)return v.jsx("div",{className:"splash",children:v.jsx(Ju,{})});const Q=a.cards[c]||a.cards[0],se=Q.type==="drinks",ve=b.background==="particles"?1:0,Le=b.showIllustration!==!1&&ne==="poster",ae=(se?a.illustrations?.drinks:a.illustrations?.weed)||"",oe=ae?dc[ae]||new URL(ae,document.baseURI).href:"",fe=a.illustrations?.qr||"",pe=fe?dc[fe]||new URL(fe,document.baseURI).href:"",ue=!!b.calm,ie=b.showMenuButton!==!1,O=b.showProductInfo!==!1,B=b.liquidGlass!==!1,M=(b.menuButtonLabel||"").trim(),p=typeof b.menuButtonSize=="number"&&b.menuButtonSize>0?b.menuButtonSize:1,S=pc[b.menuButtonColor]||pc.neon,U=b.menuFx!==!1,G=typeof b.qrScale=="number"&&b.qrScale>0?b.qrScale:1,ee=String(b.qrTitle||"").trim(),de=b.fxGlow??1,we=b.smokeIntensity??1,me=b.clouds||"off",ke=C==="newyear"||b.theme==="newyear",be=C==="kerst"||b.theme==="kerst"&&!ke,Cn=new Date().getFullYear()+(new Date().getMonth()===11?1:0),Jn=be&&!se&&(ae==="hand-joint.png"||!ae),ct=$u(b.perfMode);return v.jsxs(v.Fragment,{children:[v.jsx(Fd,{mode:ve,speed:b.bgSpeed??1,gain:b.bgGain??1,perf:ct}),ke&&v.jsx(Dp,{perf:ct,calm:ue}),me!=="off"&&v.jsx(Wd,{mode:me,speed:b.cloudSpeed??1,density:b.cloudDensity??1,tint:b.cloudTint||"#8fe07a",calm:ue,perf:ct}),v.jsx("div",{className:"fx-vignette","aria-hidden":"true"}),v.jsx("div",{className:"fx-noise","aria-hidden":"true"}),v.jsx(kp,{active:Le&&!Jn,intensity:we,calm:ue,perf:ct}),v.jsxs("div",{className:`app fx-${ne} ${k>1.05?"orient-land":"orient-port"} ${be?"theme-xmas":""} ${B?"liquid-glass":""}`,children:[U&&(!B||ne==="portrait")&&v.jsx(Yd,{glow:de,calm:ue,perf:ct}),B&&ne!=="portrait"&&v.jsx(ep,{boardKey:`${Q.id}-${ne}`,perf:ct}),v.jsx(Vd,{active:be,calm:ue,weight:b.xmasWeight??1,perf:ct}),v.jsxs("header",{className:`hdr ${Q.headerLayout==="centered"?"hdr-centered":""}`,children:[v.jsx(Ju,{xmas:be}),Q.headerLayout==="centered"&&v.jsx(ec,{footer:Q.footer!==void 0?Q.footer:a.footer,stacked:!0}),v.jsxs("div",{className:"qr-wrap",style:{"--qr-scale":String(G)},children:[ee?v.jsx("span",{className:"qr-title",children:ee}):null,v.jsx("div",{className:"qr-slot",title:"QR-code voor review (bestandsnaam in menu.json → illustrations.qr)",children:pe?v.jsx("img",{className:"qr-img",src:pe,alt:ee||"Review QR-code"}):v.jsx("span",{className:"qr-ph",children:"QR"})}),v.jsx("span",{className:"qr-label",children:a.illustrations?.qrText||"SHARE YOUR EXPERIENCE"})]}),Q.headerLayout!=="centered"&&Q.legend&&a.legend&&v.jsx(ip,{legend:a.legend}),ke&&v.jsxs("div",{className:"ny-banner","aria-hidden":"true",children:["HAPPY NEW YEAR ",v.jsx("span",{children:Cn})]})]}),v.jsxs("main",{className:`board card-fade ${se?"board-drinks":""}`,ref:j,"data-fit":X<.999?X.toFixed(3):"1",style:X<.999?ne==="portrait"?{transform:`scale(${X})`,transformOrigin:"top center",height:q?`${Math.round(q*X)}px`:void 0}:{transform:`scale(${X})`,transformOrigin:"top left",width:`${100/X}%`}:void 0,children:[v.jsx(lp,{card:Q,layout:ne,onOpenProduct:se||!O?void 0:re}),Le&&(Jn?v.jsx(Ap,{calm:ue}):v.jsx(Ep,{src:oe,intensity:we,calm:ue}))]},`${Q.id}-${ne}`),Q.headerLayout!=="centered"&&v.jsx(ec,{footer:Q.footer!==void 0?Q.footer:a.footer}),ie&&v.jsx("button",{type:"button",className:"show-menu-btn",style:{"--smb1":S.c1,"--smb2":S.c2,"--smb-glow":S.glow,"--smb-txt":S.txt,"--smb-size":String(p)},onClick:()=>Se((c+1)%Math.max(1,a.cards.length)),children:a.cards.length>1?v.jsxs(v.Fragment,{children:[v.jsx("span",{className:"smb-arrow","aria-hidden":"true",children:"›"}),M||(se?"Show weed menu":"Show drinks menu")]}):M||Q.label}),v.jsx(dp,{data:E,onClose:le})]}),v.jsx("div",{className:"grain","aria-hidden":"true"})]})}Cd.createRoot(document.getElementById("root")).render(v.jsx(wd.StrictMode,{children:v.jsx(Wp,{})}));
