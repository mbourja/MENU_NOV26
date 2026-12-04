(function(){const m=document.createElement("link").relList;if(m&&m.supports&&m.supports("modulepreload"))return;for(const v of document.querySelectorAll('link[rel="modulepreload"]'))f(v);new MutationObserver(v=>{for(const E of v)if(E.type==="childList")for(const k of E.addedNodes)k.tagName==="LINK"&&k.rel==="modulepreload"&&f(k)}).observe(document,{childList:!0,subtree:!0});function s(v){const E={};return v.integrity&&(E.integrity=v.integrity),v.referrerPolicy&&(E.referrerPolicy=v.referrerPolicy),v.crossOrigin==="use-credentials"?E.credentials="include":v.crossOrigin==="anonymous"?E.credentials="omit":E.credentials="same-origin",E}function f(v){if(v.ep)return;v.ep=!0;const E=s(v);fetch(v.href,E)}})();function ld(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}var Ii={exports:{}},jr={},Fi={exports:{}},ae={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Au;function id(){if(Au)return ae;Au=1;var a=Symbol.for("react.element"),m=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),f=Symbol.for("react.strict_mode"),v=Symbol.for("react.profiler"),E=Symbol.for("react.provider"),k=Symbol.for("react.context"),C=Symbol.for("react.forward_ref"),_=Symbol.for("react.suspense"),L=Symbol.for("react.memo"),c=Symbol.for("react.lazy"),N=Symbol.iterator;function R(d){return d===null||typeof d!="object"?null:(d=N&&d[N]||d["@@iterator"],typeof d=="function"?d:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},X=Object.assign,W={};function J(d,S,U){this.props=d,this.context=S,this.refs=W,this.updater=U||A}J.prototype.isReactComponent={},J.prototype.setState=function(d,S){if(typeof d!="object"&&typeof d!="function"&&d!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,d,S,"setState")},J.prototype.forceUpdate=function(d){this.updater.enqueueForceUpdate(this,d,"forceUpdate")};function Ce(){}Ce.prototype=J.prototype;function ke(d,S,U){this.props=d,this.context=S,this.refs=W,this.updater=U||A}var D=ke.prototype=new Ce;D.constructor=ke,X(D,J.prototype),D.isPureReactComponent=!0;var te=Array.isArray,ye=Object.prototype.hasOwnProperty,ee={current:null},oe={key:!0,ref:!0,__self:!0,__source:!0};function V(d,S,U){var q,re={},fe=null,we=null;if(S!=null)for(q in S.ref!==void 0&&(we=S.ref),S.key!==void 0&&(fe=""+S.key),S)ye.call(S,q)&&!oe.hasOwnProperty(q)&&(re[q]=S[q]);var he=arguments.length-2;if(he===1)re.children=U;else if(1<he){for(var Se=Array(he),Ge=0;Ge<he;Ge++)Se[Ge]=arguments[Ge+2];re.children=Se}if(d&&d.defaultProps)for(q in he=d.defaultProps,he)re[q]===void 0&&(re[q]=he[q]);return{$$typeof:a,type:d,key:fe,ref:we,props:re,_owner:ee.current}}function le(d,S){return{$$typeof:a,type:d.type,key:S,ref:d.ref,props:d.props,_owner:d._owner}}function pe(d){return typeof d=="object"&&d!==null&&d.$$typeof===a}function ge(d){var S={"=":"=0",":":"=2"};return"$"+d.replace(/[=:]/g,function(U){return S[U]})}var se=/\/+/g;function ne(d,S){return typeof d=="object"&&d!==null&&d.key!=null?ge(""+d.key):S.toString(36)}function ve(d,S,U,q,re){var fe=typeof d;(fe==="undefined"||fe==="boolean")&&(d=null);var we=!1;if(d===null)we=!0;else switch(fe){case"string":case"number":we=!0;break;case"object":switch(d.$$typeof){case a:case m:we=!0}}if(we)return we=d,re=re(we),d=q===""?"."+ne(we,0):q,te(re)?(U="",d!=null&&(U=d.replace(se,"$&/")+"/"),ve(re,S,U,"",function(Ge){return Ge})):re!=null&&(pe(re)&&(re=le(re,U+(!re.key||we&&we.key===re.key?"":(""+re.key).replace(se,"$&/")+"/")+d)),S.push(re)),1;if(we=0,q=q===""?".":q+":",te(d))for(var he=0;he<d.length;he++){fe=d[he];var Se=q+ne(fe,he);we+=ve(fe,S,U,Se,re)}else if(Se=R(d),typeof Se=="function")for(d=Se.call(d),he=0;!(fe=d.next()).done;)fe=fe.value,Se=q+ne(fe,he++),we+=ve(fe,S,U,Se,re);else if(fe==="object")throw S=String(d),Error("Objects are not valid as a React child (found: "+(S==="[object Object]"?"object with keys {"+Object.keys(d).join(", ")+"}":S)+"). If you meant to render a collection of children, use an array instead.");return we}function ce(d,S,U){if(d==null)return d;var q=[],re=0;return ve(d,q,"","",function(fe){return S.call(U,fe,re++)}),q}function ue(d){if(d._status===-1){var S=d._result;S=S(),S.then(function(U){(d._status===0||d._status===-1)&&(d._status=1,d._result=U)},function(U){(d._status===0||d._status===-1)&&(d._status=2,d._result=U)}),d._status===-1&&(d._status=0,d._result=S)}if(d._status===1)return d._result.default;throw d._result}var ie={current:null},I={transition:null},F={ReactCurrentDispatcher:ie,ReactCurrentBatchConfig:I,ReactCurrentOwner:ee};function j(){throw Error("act(...) is not supported in production builds of React.")}return ae.Children={map:ce,forEach:function(d,S,U){ce(d,function(){S.apply(this,arguments)},U)},count:function(d){var S=0;return ce(d,function(){S++}),S},toArray:function(d){return ce(d,function(S){return S})||[]},only:function(d){if(!pe(d))throw Error("React.Children.only expected to receive a single React element child.");return d}},ae.Component=J,ae.Fragment=s,ae.Profiler=v,ae.PureComponent=ke,ae.StrictMode=f,ae.Suspense=_,ae.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=F,ae.act=j,ae.cloneElement=function(d,S,U){if(d==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+d+".");var q=X({},d.props),re=d.key,fe=d.ref,we=d._owner;if(S!=null){if(S.ref!==void 0&&(fe=S.ref,we=ee.current),S.key!==void 0&&(re=""+S.key),d.type&&d.type.defaultProps)var he=d.type.defaultProps;for(Se in S)ye.call(S,Se)&&!oe.hasOwnProperty(Se)&&(q[Se]=S[Se]===void 0&&he!==void 0?he[Se]:S[Se])}var Se=arguments.length-2;if(Se===1)q.children=U;else if(1<Se){he=Array(Se);for(var Ge=0;Ge<Se;Ge++)he[Ge]=arguments[Ge+2];q.children=he}return{$$typeof:a,type:d.type,key:re,ref:fe,props:q,_owner:we}},ae.createContext=function(d){return d={$$typeof:k,_currentValue:d,_currentValue2:d,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},d.Provider={$$typeof:E,_context:d},d.Consumer=d},ae.createElement=V,ae.createFactory=function(d){var S=V.bind(null,d);return S.type=d,S},ae.createRef=function(){return{current:null}},ae.forwardRef=function(d){return{$$typeof:C,render:d}},ae.isValidElement=pe,ae.lazy=function(d){return{$$typeof:c,_payload:{_status:-1,_result:d},_init:ue}},ae.memo=function(d,S){return{$$typeof:L,type:d,compare:S===void 0?null:S}},ae.startTransition=function(d){var S=I.transition;I.transition={};try{d()}finally{I.transition=S}},ae.unstable_act=j,ae.useCallback=function(d,S){return ie.current.useCallback(d,S)},ae.useContext=function(d){return ie.current.useContext(d)},ae.useDebugValue=function(){},ae.useDeferredValue=function(d){return ie.current.useDeferredValue(d)},ae.useEffect=function(d,S){return ie.current.useEffect(d,S)},ae.useId=function(){return ie.current.useId()},ae.useImperativeHandle=function(d,S,U){return ie.current.useImperativeHandle(d,S,U)},ae.useInsertionEffect=function(d,S){return ie.current.useInsertionEffect(d,S)},ae.useLayoutEffect=function(d,S){return ie.current.useLayoutEffect(d,S)},ae.useMemo=function(d,S){return ie.current.useMemo(d,S)},ae.useReducer=function(d,S,U){return ie.current.useReducer(d,S,U)},ae.useRef=function(d){return ie.current.useRef(d)},ae.useState=function(d){return ie.current.useState(d)},ae.useSyncExternalStore=function(d,S,U){return ie.current.useSyncExternalStore(d,S,U)},ae.useTransition=function(){return ie.current.useTransition()},ae.version="18.3.1",ae}var Tu;function Hi(){return Tu||(Tu=1,Fi.exports=id()),Fi.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pu;function ad(){if(Pu)return jr;Pu=1;var a=Hi(),m=Symbol.for("react.element"),s=Symbol.for("react.fragment"),f=Object.prototype.hasOwnProperty,v=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,E={key:!0,ref:!0,__self:!0,__source:!0};function k(C,_,L){var c,N={},R=null,A=null;L!==void 0&&(R=""+L),_.key!==void 0&&(R=""+_.key),_.ref!==void 0&&(A=_.ref);for(c in _)f.call(_,c)&&!E.hasOwnProperty(c)&&(N[c]=_[c]);if(C&&C.defaultProps)for(c in _=C.defaultProps,_)N[c]===void 0&&(N[c]=_[c]);return{$$typeof:m,type:C,key:R,ref:A,props:N,_owner:v.current}}return jr.Fragment=s,jr.jsx=k,jr.jsxs=k,jr}var Mu;function sd(){return Mu||(Mu=1,Ii.exports=ad()),Ii.exports}var g=sd(),O=Hi();const ud=ld(O);var Go={},Oi={exports:{}},rt={},Di={exports:{}},bi={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ju;function cd(){return ju||(ju=1,(function(a){function m(I,F){var j=I.length;I.push(F);e:for(;0<j;){var d=j-1>>>1,S=I[d];if(0<v(S,F))I[d]=F,I[j]=S,j=d;else break e}}function s(I){return I.length===0?null:I[0]}function f(I){if(I.length===0)return null;var F=I[0],j=I.pop();if(j!==F){I[0]=j;e:for(var d=0,S=I.length,U=S>>>1;d<U;){var q=2*(d+1)-1,re=I[q],fe=q+1,we=I[fe];if(0>v(re,j))fe<S&&0>v(we,re)?(I[d]=we,I[fe]=j,d=fe):(I[d]=re,I[q]=j,d=q);else if(fe<S&&0>v(we,j))I[d]=we,I[fe]=j,d=fe;else break e}}return F}function v(I,F){var j=I.sortIndex-F.sortIndex;return j!==0?j:I.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var E=performance;a.unstable_now=function(){return E.now()}}else{var k=Date,C=k.now();a.unstable_now=function(){return k.now()-C}}var _=[],L=[],c=1,N=null,R=3,A=!1,X=!1,W=!1,J=typeof setTimeout=="function"?setTimeout:null,Ce=typeof clearTimeout=="function"?clearTimeout:null,ke=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D(I){for(var F=s(L);F!==null;){if(F.callback===null)f(L);else if(F.startTime<=I)f(L),F.sortIndex=F.expirationTime,m(_,F);else break;F=s(L)}}function te(I){if(W=!1,D(I),!X)if(s(_)!==null)X=!0,ue(ye);else{var F=s(L);F!==null&&ie(te,F.startTime-I)}}function ye(I,F){X=!1,W&&(W=!1,Ce(V),V=-1),A=!0;var j=R;try{for(D(F),N=s(_);N!==null&&(!(N.expirationTime>F)||I&&!ge());){var d=N.callback;if(typeof d=="function"){N.callback=null,R=N.priorityLevel;var S=d(N.expirationTime<=F);F=a.unstable_now(),typeof S=="function"?N.callback=S:N===s(_)&&f(_),D(F)}else f(_);N=s(_)}if(N!==null)var U=!0;else{var q=s(L);q!==null&&ie(te,q.startTime-F),U=!1}return U}finally{N=null,R=j,A=!1}}var ee=!1,oe=null,V=-1,le=5,pe=-1;function ge(){return!(a.unstable_now()-pe<le)}function se(){if(oe!==null){var I=a.unstable_now();pe=I;var F=!0;try{F=oe(!0,I)}finally{F?ne():(ee=!1,oe=null)}}else ee=!1}var ne;if(typeof ke=="function")ne=function(){ke(se)};else if(typeof MessageChannel<"u"){var ve=new MessageChannel,ce=ve.port2;ve.port1.onmessage=se,ne=function(){ce.postMessage(null)}}else ne=function(){J(se,0)};function ue(I){oe=I,ee||(ee=!0,ne())}function ie(I,F){V=J(function(){I(a.unstable_now())},F)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(I){I.callback=null},a.unstable_continueExecution=function(){X||A||(X=!0,ue(ye))},a.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):le=0<I?Math.floor(1e3/I):5},a.unstable_getCurrentPriorityLevel=function(){return R},a.unstable_getFirstCallbackNode=function(){return s(_)},a.unstable_next=function(I){switch(R){case 1:case 2:case 3:var F=3;break;default:F=R}var j=R;R=F;try{return I()}finally{R=j}},a.unstable_pauseExecution=function(){},a.unstable_requestPaint=function(){},a.unstable_runWithPriority=function(I,F){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var j=R;R=I;try{return F()}finally{R=j}},a.unstable_scheduleCallback=function(I,F,j){var d=a.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?d+j:d):j=d,I){case 1:var S=-1;break;case 2:S=250;break;case 5:S=1073741823;break;case 4:S=1e4;break;default:S=5e3}return S=j+S,I={id:c++,callback:F,priorityLevel:I,startTime:j,expirationTime:S,sortIndex:-1},j>d?(I.sortIndex=j,m(L,I),s(_)===null&&I===s(L)&&(W?(Ce(V),V=-1):W=!0,ie(te,j-d))):(I.sortIndex=S,m(_,I),X||A||(X=!0,ue(ye))),I},a.unstable_shouldYield=ge,a.unstable_wrapCallback=function(I){var F=R;return function(){var j=R;R=F;try{return I.apply(this,arguments)}finally{R=j}}}})(bi)),bi}var zu;function fd(){return zu||(zu=1,Di.exports=cd()),Di.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Iu;function dd(){if(Iu)return rt;Iu=1;var a=Hi(),m=fd();function s(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var f=new Set,v={};function E(e,t){k(e,t),k(e+"Capture",t)}function k(e,t){for(v[e]=t,e=0;e<t.length;e++)f.add(t[e])}var C=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),_=Object.prototype.hasOwnProperty,L=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,c={},N={};function R(e){return _.call(N,e)?!0:_.call(c,e)?!1:L.test(e)?N[e]=!0:(c[e]=!0,!1)}function A(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function X(e,t,n,r){if(t===null||typeof t>"u"||A(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function W(e,t,n,r,o,l,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=i}var J={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){J[e]=new W(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];J[t]=new W(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){J[e]=new W(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){J[e]=new W(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){J[e]=new W(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){J[e]=new W(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){J[e]=new W(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){J[e]=new W(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){J[e]=new W(e,5,!1,e.toLowerCase(),null,!1,!1)});var Ce=/[\-:]([a-z])/g;function ke(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Ce,ke);J[t]=new W(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Ce,ke);J[t]=new W(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Ce,ke);J[t]=new W(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){J[e]=new W(e,1,!1,e.toLowerCase(),null,!1,!1)}),J.xlinkHref=new W("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){J[e]=new W(e,1,!1,e.toLowerCase(),null,!0,!0)});function D(e,t,n,r){var o=J.hasOwnProperty(t)?J[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(X(t,n,o,r)&&(n=null),r||o===null?R(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var te=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ye=Symbol.for("react.element"),ee=Symbol.for("react.portal"),oe=Symbol.for("react.fragment"),V=Symbol.for("react.strict_mode"),le=Symbol.for("react.profiler"),pe=Symbol.for("react.provider"),ge=Symbol.for("react.context"),se=Symbol.for("react.forward_ref"),ne=Symbol.for("react.suspense"),ve=Symbol.for("react.suspense_list"),ce=Symbol.for("react.memo"),ue=Symbol.for("react.lazy"),ie=Symbol.for("react.offscreen"),I=Symbol.iterator;function F(e){return e===null||typeof e!="object"?null:(e=I&&e[I]||e["@@iterator"],typeof e=="function"?e:null)}var j=Object.assign,d;function S(e){if(d===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);d=t&&t[1]||""}return`
`+d+e}var U=!1;function q(e,t){if(!e||U)return"";U=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(x){var r=x}Reflect.construct(e,[],t)}else{try{t.call()}catch(x){r=x}e.call(t.prototype)}else{try{throw Error()}catch(x){r=x}e()}}catch(x){if(x&&r&&typeof x.stack=="string"){for(var o=x.stack.split(`
`),l=r.stack.split(`
`),i=o.length-1,u=l.length-1;1<=i&&0<=u&&o[i]!==l[u];)u--;for(;1<=i&&0<=u;i--,u--)if(o[i]!==l[u]){if(i!==1||u!==1)do if(i--,u--,0>u||o[i]!==l[u]){var p=`
`+o[i].replace(" at new "," at ");return e.displayName&&p.includes("<anonymous>")&&(p=p.replace("<anonymous>",e.displayName)),p}while(1<=i&&0<=u);break}}}finally{U=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?S(e):""}function re(e){switch(e.tag){case 5:return S(e.type);case 16:return S("Lazy");case 13:return S("Suspense");case 19:return S("SuspenseList");case 0:case 2:case 15:return e=q(e.type,!1),e;case 11:return e=q(e.type.render,!1),e;case 1:return e=q(e.type,!0),e;default:return""}}function fe(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case oe:return"Fragment";case ee:return"Portal";case le:return"Profiler";case V:return"StrictMode";case ne:return"Suspense";case ve:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ge:return(e.displayName||"Context")+".Consumer";case pe:return(e._context.displayName||"Context")+".Provider";case se:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ce:return t=e.displayName||null,t!==null?t:fe(e.type)||"Memo";case ue:t=e._payload,e=e._init;try{return fe(e(t))}catch{}}return null}function we(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return fe(t);case 8:return t===V?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function he(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Se(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ge(e){var t=Se(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(i){r=""+i,l.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function mt(e){e._valueTracker||(e._valueTracker=Ge(e))}function K(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Se(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Ee(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function $e(e,t){var n=t.checked;return j({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function ot(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=he(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function kn(e,t){t=t.checked,t!=null&&D(e,"checked",t,!1)}function Rt(e,t){kn(e,t);var n=he(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?an(e,t.type,n):t.hasOwnProperty("defaultValue")&&an(e,t.type,he(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function bt(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function an(e,t,n){(t!=="number"||Ee(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var gt=Array.isArray;function Ct(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+he(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function Oe(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(s(91));return j({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ut(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(s(92));if(gt(n)){if(1<n.length)throw Error(s(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:he(n)}}function Kn(e,t){var n=he(t.value),r=he(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function En(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function sn(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Vo(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?sn(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Ir,Wi=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Ir=Ir||document.createElement("div"),Ir.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Ir.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Qn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Yn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},sc=["Webkit","ms","Moz","O"];Object.keys(Yn).forEach(function(e){sc.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Yn[t]=Yn[e]})});function Gi(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Yn.hasOwnProperty(e)&&Yn[e]?(""+t).trim():t+"px"}function $i(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=Gi(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var uc=j({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function qo(e,t){if(t){if(uc[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(s(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(s(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(s(61))}if(t.style!=null&&typeof t.style!="object")throw Error(s(62))}}function Ko(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Qo=null;function Yo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Xo=null,Rn=null,Cn=null;function Vi(e){if(e=yr(e)){if(typeof Xo!="function")throw Error(s(280));var t=e.stateNode;t&&(t=oo(t),Xo(e.stateNode,e.type,t))}}function qi(e){Rn?Cn?Cn.push(e):Cn=[e]:Rn=e}function Ki(){if(Rn){var e=Rn,t=Cn;if(Cn=Rn=null,Vi(e),t)for(e=0;e<t.length;e++)Vi(t[e])}}function Qi(e,t){return e(t)}function Yi(){}var Jo=!1;function Xi(e,t,n){if(Jo)return e(t,n);Jo=!0;try{return Qi(e,t,n)}finally{Jo=!1,(Rn!==null||Cn!==null)&&(Yi(),Ki())}}function Xn(e,t){var n=e.stateNode;if(n===null)return null;var r=oo(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(s(231,t,typeof n));return n}var Zo=!1;if(C)try{var Jn={};Object.defineProperty(Jn,"passive",{get:function(){Zo=!0}}),window.addEventListener("test",Jn,Jn),window.removeEventListener("test",Jn,Jn)}catch{Zo=!1}function cc(e,t,n,r,o,l,i,u,p){var x=Array.prototype.slice.call(arguments,3);try{t.apply(n,x)}catch(P){this.onError(P)}}var Zn=!1,Fr=null,Or=!1,el=null,fc={onError:function(e){Zn=!0,Fr=e}};function dc(e,t,n,r,o,l,i,u,p){Zn=!1,Fr=null,cc.apply(fc,arguments)}function pc(e,t,n,r,o,l,i,u,p){if(dc.apply(this,arguments),Zn){if(Zn){var x=Fr;Zn=!1,Fr=null}else throw Error(s(198));Or||(Or=!0,el=x)}}function un(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Ji(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Zi(e){if(un(e)!==e)throw Error(s(188))}function hc(e){var t=e.alternate;if(!t){if(t=un(e),t===null)throw Error(s(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var l=o.alternate;if(l===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===l.child){for(l=o.child;l;){if(l===n)return Zi(o),e;if(l===r)return Zi(o),t;l=l.sibling}throw Error(s(188))}if(n.return!==r.return)n=o,r=l;else{for(var i=!1,u=o.child;u;){if(u===n){i=!0,n=o,r=l;break}if(u===r){i=!0,r=o,n=l;break}u=u.sibling}if(!i){for(u=l.child;u;){if(u===n){i=!0,n=l,r=o;break}if(u===r){i=!0,r=l,n=o;break}u=u.sibling}if(!i)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function ea(e){return e=hc(e),e!==null?ta(e):null}function ta(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=ta(e);if(t!==null)return t;e=e.sibling}return null}var na=m.unstable_scheduleCallback,ra=m.unstable_cancelCallback,mc=m.unstable_shouldYield,gc=m.unstable_requestPaint,Me=m.unstable_now,vc=m.unstable_getCurrentPriorityLevel,tl=m.unstable_ImmediatePriority,oa=m.unstable_UserBlockingPriority,Dr=m.unstable_NormalPriority,yc=m.unstable_LowPriority,la=m.unstable_IdlePriority,br=null,Lt=null;function wc(e){if(Lt&&typeof Lt.onCommitFiberRoot=="function")try{Lt.onCommitFiberRoot(br,e,void 0,(e.current.flags&128)===128)}catch{}}var vt=Math.clz32?Math.clz32:kc,Sc=Math.log,xc=Math.LN2;function kc(e){return e>>>=0,e===0?32:31-(Sc(e)/xc|0)|0}var Ur=64,Br=4194304;function er(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Hr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,l=e.pingedLanes,i=n&268435455;if(i!==0){var u=i&~o;u!==0?r=er(u):(l&=i,l!==0&&(r=er(l)))}else i=n&~o,i!==0?r=er(i):l!==0&&(r=er(l));if(r===0)return 0;if(t!==0&&t!==r&&(t&o)===0&&(o=r&-r,l=t&-t,o>=l||o===16&&(l&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-vt(t),o=1<<n,r|=e[n],t&=~o;return r}function Ec(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Rc(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,l=e.pendingLanes;0<l;){var i=31-vt(l),u=1<<i,p=o[i];p===-1?((u&n)===0||(u&r)!==0)&&(o[i]=Ec(u,t)):p<=t&&(e.expiredLanes|=u),l&=~u}}function nl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function ia(){var e=Ur;return Ur<<=1,(Ur&4194240)===0&&(Ur=64),e}function rl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function tr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-vt(t),e[t]=n}function Cc(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-vt(n),l=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~l}}function ol(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-vt(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var xe=0;function aa(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var sa,ll,ua,ca,fa,il=!1,Wr=[],Bt=null,Ht=null,Wt=null,nr=new Map,rr=new Map,Gt=[],Lc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function da(e,t){switch(e){case"focusin":case"focusout":Bt=null;break;case"dragenter":case"dragleave":Ht=null;break;case"mouseover":case"mouseout":Wt=null;break;case"pointerover":case"pointerout":nr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":rr.delete(t.pointerId)}}function or(e,t,n,r,o,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:l,targetContainers:[o]},t!==null&&(t=yr(t),t!==null&&ll(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function Nc(e,t,n,r,o){switch(t){case"focusin":return Bt=or(Bt,e,t,n,r,o),!0;case"dragenter":return Ht=or(Ht,e,t,n,r,o),!0;case"mouseover":return Wt=or(Wt,e,t,n,r,o),!0;case"pointerover":var l=o.pointerId;return nr.set(l,or(nr.get(l)||null,e,t,n,r,o)),!0;case"gotpointercapture":return l=o.pointerId,rr.set(l,or(rr.get(l)||null,e,t,n,r,o)),!0}return!1}function pa(e){var t=cn(e.target);if(t!==null){var n=un(t);if(n!==null){if(t=n.tag,t===13){if(t=Ji(n),t!==null){e.blockedOn=t,fa(e.priority,function(){ua(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Gr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=sl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Qo=r,n.target.dispatchEvent(r),Qo=null}else return t=yr(n),t!==null&&ll(t),e.blockedOn=n,!1;t.shift()}return!0}function ha(e,t,n){Gr(e)&&n.delete(t)}function _c(){il=!1,Bt!==null&&Gr(Bt)&&(Bt=null),Ht!==null&&Gr(Ht)&&(Ht=null),Wt!==null&&Gr(Wt)&&(Wt=null),nr.forEach(ha),rr.forEach(ha)}function lr(e,t){e.blockedOn===t&&(e.blockedOn=null,il||(il=!0,m.unstable_scheduleCallback(m.unstable_NormalPriority,_c)))}function ir(e){function t(o){return lr(o,e)}if(0<Wr.length){lr(Wr[0],e);for(var n=1;n<Wr.length;n++){var r=Wr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Bt!==null&&lr(Bt,e),Ht!==null&&lr(Ht,e),Wt!==null&&lr(Wt,e),nr.forEach(t),rr.forEach(t),n=0;n<Gt.length;n++)r=Gt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Gt.length&&(n=Gt[0],n.blockedOn===null);)pa(n),n.blockedOn===null&&Gt.shift()}var Ln=te.ReactCurrentBatchConfig,$r=!0;function Ac(e,t,n,r){var o=xe,l=Ln.transition;Ln.transition=null;try{xe=1,al(e,t,n,r)}finally{xe=o,Ln.transition=l}}function Tc(e,t,n,r){var o=xe,l=Ln.transition;Ln.transition=null;try{xe=4,al(e,t,n,r)}finally{xe=o,Ln.transition=l}}function al(e,t,n,r){if($r){var o=sl(e,t,n,r);if(o===null)Cl(e,t,r,Vr,n),da(e,r);else if(Nc(o,e,t,n,r))r.stopPropagation();else if(da(e,r),t&4&&-1<Lc.indexOf(e)){for(;o!==null;){var l=yr(o);if(l!==null&&sa(l),l=sl(e,t,n,r),l===null&&Cl(e,t,r,Vr,n),l===o)break;o=l}o!==null&&r.stopPropagation()}else Cl(e,t,r,null,n)}}var Vr=null;function sl(e,t,n,r){if(Vr=null,e=Yo(r),e=cn(e),e!==null)if(t=un(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Ji(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Vr=e,null}function ma(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(vc()){case tl:return 1;case oa:return 4;case Dr:case yc:return 16;case la:return 536870912;default:return 16}default:return 16}}var $t=null,ul=null,qr=null;function ga(){if(qr)return qr;var e,t=ul,n=t.length,r,o="value"in $t?$t.value:$t.textContent,l=o.length;for(e=0;e<n&&t[e]===o[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===o[l-r];r++);return qr=o.slice(e,1<r?1-r:void 0)}function Kr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Qr(){return!0}function va(){return!1}function lt(e){function t(n,r,o,l,i){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=l,this.target=i,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(n=e[u],this[u]=n?n(l):l[u]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Qr:va,this.isPropagationStopped=va,this}return j(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Qr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Qr)},persist:function(){},isPersistent:Qr}),t}var Nn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},cl=lt(Nn),ar=j({},Nn,{view:0,detail:0}),Pc=lt(ar),fl,dl,sr,Yr=j({},ar,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==sr&&(sr&&e.type==="mousemove"?(fl=e.screenX-sr.screenX,dl=e.screenY-sr.screenY):dl=fl=0,sr=e),fl)},movementY:function(e){return"movementY"in e?e.movementY:dl}}),ya=lt(Yr),Mc=j({},Yr,{dataTransfer:0}),jc=lt(Mc),zc=j({},ar,{relatedTarget:0}),pl=lt(zc),Ic=j({},Nn,{animationName:0,elapsedTime:0,pseudoElement:0}),Fc=lt(Ic),Oc=j({},Nn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Dc=lt(Oc),bc=j({},Nn,{data:0}),wa=lt(bc),Uc={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Bc={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Hc={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Wc(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Hc[e])?!!t[e]:!1}function hl(){return Wc}var Gc=j({},ar,{key:function(e){if(e.key){var t=Uc[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Kr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Bc[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hl,charCode:function(e){return e.type==="keypress"?Kr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Kr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),$c=lt(Gc),Vc=j({},Yr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Sa=lt(Vc),qc=j({},ar,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hl}),Kc=lt(qc),Qc=j({},Nn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Yc=lt(Qc),Xc=j({},Yr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Jc=lt(Xc),Zc=[9,13,27,32],ml=C&&"CompositionEvent"in window,ur=null;C&&"documentMode"in document&&(ur=document.documentMode);var ef=C&&"TextEvent"in window&&!ur,xa=C&&(!ml||ur&&8<ur&&11>=ur),ka=" ",Ea=!1;function Ra(e,t){switch(e){case"keyup":return Zc.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ca(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var _n=!1;function tf(e,t){switch(e){case"compositionend":return Ca(t);case"keypress":return t.which!==32?null:(Ea=!0,ka);case"textInput":return e=t.data,e===ka&&Ea?null:e;default:return null}}function nf(e,t){if(_n)return e==="compositionend"||!ml&&Ra(e,t)?(e=ga(),qr=ul=$t=null,_n=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return xa&&t.locale!=="ko"?null:t.data;default:return null}}var rf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function La(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!rf[e.type]:t==="textarea"}function Na(e,t,n,r){qi(r),t=to(t,"onChange"),0<t.length&&(n=new cl("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var cr=null,fr=null;function of(e){$a(e,0)}function Xr(e){var t=jn(e);if(K(t))return e}function lf(e,t){if(e==="change")return t}var _a=!1;if(C){var gl;if(C){var vl="oninput"in document;if(!vl){var Aa=document.createElement("div");Aa.setAttribute("oninput","return;"),vl=typeof Aa.oninput=="function"}gl=vl}else gl=!1;_a=gl&&(!document.documentMode||9<document.documentMode)}function Ta(){cr&&(cr.detachEvent("onpropertychange",Pa),fr=cr=null)}function Pa(e){if(e.propertyName==="value"&&Xr(fr)){var t=[];Na(t,fr,e,Yo(e)),Xi(of,t)}}function af(e,t,n){e==="focusin"?(Ta(),cr=t,fr=n,cr.attachEvent("onpropertychange",Pa)):e==="focusout"&&Ta()}function sf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Xr(fr)}function uf(e,t){if(e==="click")return Xr(t)}function cf(e,t){if(e==="input"||e==="change")return Xr(t)}function ff(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var yt=typeof Object.is=="function"?Object.is:ff;function dr(e,t){if(yt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!_.call(t,o)||!yt(e[o],t[o]))return!1}return!0}function Ma(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ja(e,t){var n=Ma(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ma(n)}}function za(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?za(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ia(){for(var e=window,t=Ee();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ee(e.document)}return t}function yl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function df(e){var t=Ia(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&za(n.ownerDocument.documentElement,n)){if(r!==null&&yl(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,l=Math.min(r.start,o);r=r.end===void 0?l:Math.min(r.end,o),!e.extend&&l>r&&(o=r,r=l,l=o),o=ja(n,l);var i=ja(n,r);o&&i&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),l>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var pf=C&&"documentMode"in document&&11>=document.documentMode,An=null,wl=null,pr=null,Sl=!1;function Fa(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Sl||An==null||An!==Ee(r)||(r=An,"selectionStart"in r&&yl(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),pr&&dr(pr,r)||(pr=r,r=to(wl,"onSelect"),0<r.length&&(t=new cl("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=An)))}function Jr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Tn={animationend:Jr("Animation","AnimationEnd"),animationiteration:Jr("Animation","AnimationIteration"),animationstart:Jr("Animation","AnimationStart"),transitionend:Jr("Transition","TransitionEnd")},xl={},Oa={};C&&(Oa=document.createElement("div").style,"AnimationEvent"in window||(delete Tn.animationend.animation,delete Tn.animationiteration.animation,delete Tn.animationstart.animation),"TransitionEvent"in window||delete Tn.transitionend.transition);function Zr(e){if(xl[e])return xl[e];if(!Tn[e])return e;var t=Tn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Oa)return xl[e]=t[n];return e}var Da=Zr("animationend"),ba=Zr("animationiteration"),Ua=Zr("animationstart"),Ba=Zr("transitionend"),Ha=new Map,Wa="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Vt(e,t){Ha.set(e,t),E(t,[e])}for(var kl=0;kl<Wa.length;kl++){var El=Wa[kl],hf=El.toLowerCase(),mf=El[0].toUpperCase()+El.slice(1);Vt(hf,"on"+mf)}Vt(Da,"onAnimationEnd"),Vt(ba,"onAnimationIteration"),Vt(Ua,"onAnimationStart"),Vt("dblclick","onDoubleClick"),Vt("focusin","onFocus"),Vt("focusout","onBlur"),Vt(Ba,"onTransitionEnd"),k("onMouseEnter",["mouseout","mouseover"]),k("onMouseLeave",["mouseout","mouseover"]),k("onPointerEnter",["pointerout","pointerover"]),k("onPointerLeave",["pointerout","pointerover"]),E("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),E("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),E("onBeforeInput",["compositionend","keypress","textInput","paste"]),E("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),E("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),E("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var hr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gf=new Set("cancel close invalid load scroll toggle".split(" ").concat(hr));function Ga(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,pc(r,t,void 0,e),e.currentTarget=null}function $a(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var l=void 0;if(t)for(var i=r.length-1;0<=i;i--){var u=r[i],p=u.instance,x=u.currentTarget;if(u=u.listener,p!==l&&o.isPropagationStopped())break e;Ga(o,u,x),l=p}else for(i=0;i<r.length;i++){if(u=r[i],p=u.instance,x=u.currentTarget,u=u.listener,p!==l&&o.isPropagationStopped())break e;Ga(o,u,x),l=p}}}if(Or)throw e=el,Or=!1,el=null,e}function Le(e,t){var n=t[Pl];n===void 0&&(n=t[Pl]=new Set);var r=e+"__bubble";n.has(r)||(Va(t,e,2,!1),n.add(r))}function Rl(e,t,n){var r=0;t&&(r|=4),Va(n,e,r,t)}var eo="_reactListening"+Math.random().toString(36).slice(2);function mr(e){if(!e[eo]){e[eo]=!0,f.forEach(function(n){n!=="selectionchange"&&(gf.has(n)||Rl(n,!1,e),Rl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[eo]||(t[eo]=!0,Rl("selectionchange",!1,t))}}function Va(e,t,n,r){switch(ma(t)){case 1:var o=Ac;break;case 4:o=Tc;break;default:o=al}n=o.bind(null,t,n,e),o=void 0,!Zo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function Cl(e,t,n,r,o){var l=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var u=r.stateNode.containerInfo;if(u===o||u.nodeType===8&&u.parentNode===o)break;if(i===4)for(i=r.return;i!==null;){var p=i.tag;if((p===3||p===4)&&(p=i.stateNode.containerInfo,p===o||p.nodeType===8&&p.parentNode===o))return;i=i.return}for(;u!==null;){if(i=cn(u),i===null)return;if(p=i.tag,p===5||p===6){r=l=i;continue e}u=u.parentNode}}r=r.return}Xi(function(){var x=l,P=Yo(n),M=[];e:{var T=Ha.get(e);if(T!==void 0){var b=cl,H=e;switch(e){case"keypress":if(Kr(n)===0)break e;case"keydown":case"keyup":b=$c;break;case"focusin":H="focus",b=pl;break;case"focusout":H="blur",b=pl;break;case"beforeblur":case"afterblur":b=pl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":b=ya;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":b=jc;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":b=Kc;break;case Da:case ba:case Ua:b=Fc;break;case Ba:b=Yc;break;case"scroll":b=Pc;break;case"wheel":b=Jc;break;case"copy":case"cut":case"paste":b=Dc;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":b=Sa}var G=(t&4)!==0,je=!G&&e==="scroll",y=G?T!==null?T+"Capture":null:T;G=[];for(var h=x,w;h!==null;){w=h;var z=w.stateNode;if(w.tag===5&&z!==null&&(w=z,y!==null&&(z=Xn(h,y),z!=null&&G.push(gr(h,z,w)))),je)break;h=h.return}0<G.length&&(T=new b(T,H,null,n,P),M.push({event:T,listeners:G}))}}if((t&7)===0){e:{if(T=e==="mouseover"||e==="pointerover",b=e==="mouseout"||e==="pointerout",T&&n!==Qo&&(H=n.relatedTarget||n.fromElement)&&(cn(H)||H[Pt]))break e;if((b||T)&&(T=P.window===P?P:(T=P.ownerDocument)?T.defaultView||T.parentWindow:window,b?(H=n.relatedTarget||n.toElement,b=x,H=H?cn(H):null,H!==null&&(je=un(H),H!==je||H.tag!==5&&H.tag!==6)&&(H=null)):(b=null,H=x),b!==H)){if(G=ya,z="onMouseLeave",y="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(G=Sa,z="onPointerLeave",y="onPointerEnter",h="pointer"),je=b==null?T:jn(b),w=H==null?T:jn(H),T=new G(z,h+"leave",b,n,P),T.target=je,T.relatedTarget=w,z=null,cn(P)===x&&(G=new G(y,h+"enter",H,n,P),G.target=w,G.relatedTarget=je,z=G),je=z,b&&H)t:{for(G=b,y=H,h=0,w=G;w;w=Pn(w))h++;for(w=0,z=y;z;z=Pn(z))w++;for(;0<h-w;)G=Pn(G),h--;for(;0<w-h;)y=Pn(y),w--;for(;h--;){if(G===y||y!==null&&G===y.alternate)break t;G=Pn(G),y=Pn(y)}G=null}else G=null;b!==null&&qa(M,T,b,G,!1),H!==null&&je!==null&&qa(M,je,H,G,!0)}}e:{if(T=x?jn(x):window,b=T.nodeName&&T.nodeName.toLowerCase(),b==="select"||b==="input"&&T.type==="file")var $=lf;else if(La(T))if(_a)$=cf;else{$=sf;var Q=af}else(b=T.nodeName)&&b.toLowerCase()==="input"&&(T.type==="checkbox"||T.type==="radio")&&($=uf);if($&&($=$(e,x))){Na(M,$,n,P);break e}Q&&Q(e,T,x),e==="focusout"&&(Q=T._wrapperState)&&Q.controlled&&T.type==="number"&&an(T,"number",T.value)}switch(Q=x?jn(x):window,e){case"focusin":(La(Q)||Q.contentEditable==="true")&&(An=Q,wl=x,pr=null);break;case"focusout":pr=wl=An=null;break;case"mousedown":Sl=!0;break;case"contextmenu":case"mouseup":case"dragend":Sl=!1,Fa(M,n,P);break;case"selectionchange":if(pf)break;case"keydown":case"keyup":Fa(M,n,P)}var Y;if(ml)e:{switch(e){case"compositionstart":var Z="onCompositionStart";break e;case"compositionend":Z="onCompositionEnd";break e;case"compositionupdate":Z="onCompositionUpdate";break e}Z=void 0}else _n?Ra(e,n)&&(Z="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(Z="onCompositionStart");Z&&(xa&&n.locale!=="ko"&&(_n||Z!=="onCompositionStart"?Z==="onCompositionEnd"&&_n&&(Y=ga()):($t=P,ul="value"in $t?$t.value:$t.textContent,_n=!0)),Q=to(x,Z),0<Q.length&&(Z=new wa(Z,e,null,n,P),M.push({event:Z,listeners:Q}),Y?Z.data=Y:(Y=Ca(n),Y!==null&&(Z.data=Y)))),(Y=ef?tf(e,n):nf(e,n))&&(x=to(x,"onBeforeInput"),0<x.length&&(P=new wa("onBeforeInput","beforeinput",null,n,P),M.push({event:P,listeners:x}),P.data=Y))}$a(M,t)})}function gr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function to(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,l=o.stateNode;o.tag===5&&l!==null&&(o=l,l=Xn(e,n),l!=null&&r.unshift(gr(e,l,o)),l=Xn(e,t),l!=null&&r.push(gr(e,l,o))),e=e.return}return r}function Pn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function qa(e,t,n,r,o){for(var l=t._reactName,i=[];n!==null&&n!==r;){var u=n,p=u.alternate,x=u.stateNode;if(p!==null&&p===r)break;u.tag===5&&x!==null&&(u=x,o?(p=Xn(n,l),p!=null&&i.unshift(gr(n,p,u))):o||(p=Xn(n,l),p!=null&&i.push(gr(n,p,u)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var vf=/\r\n?/g,yf=/\u0000|\uFFFD/g;function Ka(e){return(typeof e=="string"?e:""+e).replace(vf,`
`).replace(yf,"")}function no(e,t,n){if(t=Ka(t),Ka(e)!==t&&n)throw Error(s(425))}function ro(){}var Ll=null,Nl=null;function _l(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Al=typeof setTimeout=="function"?setTimeout:void 0,wf=typeof clearTimeout=="function"?clearTimeout:void 0,Qa=typeof Promise=="function"?Promise:void 0,Sf=typeof queueMicrotask=="function"?queueMicrotask:typeof Qa<"u"?function(e){return Qa.resolve(null).then(e).catch(xf)}:Al;function xf(e){setTimeout(function(){throw e})}function Tl(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),ir(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);ir(t)}function qt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Ya(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Mn=Math.random().toString(36).slice(2),Nt="__reactFiber$"+Mn,vr="__reactProps$"+Mn,Pt="__reactContainer$"+Mn,Pl="__reactEvents$"+Mn,kf="__reactListeners$"+Mn,Ef="__reactHandles$"+Mn;function cn(e){var t=e[Nt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Pt]||n[Nt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Ya(e);e!==null;){if(n=e[Nt])return n;e=Ya(e)}return t}e=n,n=e.parentNode}return null}function yr(e){return e=e[Nt]||e[Pt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function jn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(s(33))}function oo(e){return e[vr]||null}var Ml=[],zn=-1;function Kt(e){return{current:e}}function Ne(e){0>zn||(e.current=Ml[zn],Ml[zn]=null,zn--)}function Re(e,t){zn++,Ml[zn]=e.current,e.current=t}var Qt={},Ve=Kt(Qt),Je=Kt(!1),fn=Qt;function In(e,t){var n=e.type.contextTypes;if(!n)return Qt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},l;for(l in n)o[l]=t[l];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function Ze(e){return e=e.childContextTypes,e!=null}function lo(){Ne(Je),Ne(Ve)}function Xa(e,t,n){if(Ve.current!==Qt)throw Error(s(168));Re(Ve,t),Re(Je,n)}function Ja(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(s(108,we(e)||"Unknown",o));return j({},n,r)}function io(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Qt,fn=Ve.current,Re(Ve,e),Re(Je,Je.current),!0}function Za(e,t,n){var r=e.stateNode;if(!r)throw Error(s(169));n?(e=Ja(e,t,fn),r.__reactInternalMemoizedMergedChildContext=e,Ne(Je),Ne(Ve),Re(Ve,e)):Ne(Je),Re(Je,n)}var Mt=null,ao=!1,jl=!1;function es(e){Mt===null?Mt=[e]:Mt.push(e)}function Rf(e){ao=!0,es(e)}function Yt(){if(!jl&&Mt!==null){jl=!0;var e=0,t=xe;try{var n=Mt;for(xe=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Mt=null,ao=!1}catch(o){throw Mt!==null&&(Mt=Mt.slice(e+1)),na(tl,Yt),o}finally{xe=t,jl=!1}}return null}var Fn=[],On=0,so=null,uo=0,ut=[],ct=0,dn=null,jt=1,zt="";function pn(e,t){Fn[On++]=uo,Fn[On++]=so,so=e,uo=t}function ts(e,t,n){ut[ct++]=jt,ut[ct++]=zt,ut[ct++]=dn,dn=e;var r=jt;e=zt;var o=32-vt(r)-1;r&=~(1<<o),n+=1;var l=32-vt(t)+o;if(30<l){var i=o-o%5;l=(r&(1<<i)-1).toString(32),r>>=i,o-=i,jt=1<<32-vt(t)+o|n<<o|r,zt=l+e}else jt=1<<l|n<<o|r,zt=e}function zl(e){e.return!==null&&(pn(e,1),ts(e,1,0))}function Il(e){for(;e===so;)so=Fn[--On],Fn[On]=null,uo=Fn[--On],Fn[On]=null;for(;e===dn;)dn=ut[--ct],ut[ct]=null,zt=ut[--ct],ut[ct]=null,jt=ut[--ct],ut[ct]=null}var it=null,at=null,_e=!1,wt=null;function ns(e,t){var n=ht(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function rs(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,it=e,at=qt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,it=e,at=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=dn!==null?{id:jt,overflow:zt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=ht(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,it=e,at=null,!0):!1;default:return!1}}function Fl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ol(e){if(_e){var t=at;if(t){var n=t;if(!rs(e,t)){if(Fl(e))throw Error(s(418));t=qt(n.nextSibling);var r=it;t&&rs(e,t)?ns(r,n):(e.flags=e.flags&-4097|2,_e=!1,it=e)}}else{if(Fl(e))throw Error(s(418));e.flags=e.flags&-4097|2,_e=!1,it=e}}}function os(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;it=e}function co(e){if(e!==it)return!1;if(!_e)return os(e),_e=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!_l(e.type,e.memoizedProps)),t&&(t=at)){if(Fl(e))throw ls(),Error(s(418));for(;t;)ns(e,t),t=qt(t.nextSibling)}if(os(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){at=qt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}at=null}}else at=it?qt(e.stateNode.nextSibling):null;return!0}function ls(){for(var e=at;e;)e=qt(e.nextSibling)}function Dn(){at=it=null,_e=!1}function Dl(e){wt===null?wt=[e]:wt.push(e)}var Cf=te.ReactCurrentBatchConfig;function wr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(s(309));var r=n.stateNode}if(!r)throw Error(s(147,e));var o=r,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(i){var u=o.refs;i===null?delete u[l]:u[l]=i},t._stringRef=l,t)}if(typeof e!="string")throw Error(s(284));if(!n._owner)throw Error(s(290,e))}return e}function fo(e,t){throw e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function is(e){var t=e._init;return t(e._payload)}function as(e){function t(y,h){if(e){var w=y.deletions;w===null?(y.deletions=[h],y.flags|=16):w.push(h)}}function n(y,h){if(!e)return null;for(;h!==null;)t(y,h),h=h.sibling;return null}function r(y,h){for(y=new Map;h!==null;)h.key!==null?y.set(h.key,h):y.set(h.index,h),h=h.sibling;return y}function o(y,h){return y=on(y,h),y.index=0,y.sibling=null,y}function l(y,h,w){return y.index=w,e?(w=y.alternate,w!==null?(w=w.index,w<h?(y.flags|=2,h):w):(y.flags|=2,h)):(y.flags|=1048576,h)}function i(y){return e&&y.alternate===null&&(y.flags|=2),y}function u(y,h,w,z){return h===null||h.tag!==6?(h=Ai(w,y.mode,z),h.return=y,h):(h=o(h,w),h.return=y,h)}function p(y,h,w,z){var $=w.type;return $===oe?P(y,h,w.props.children,z,w.key):h!==null&&(h.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===ue&&is($)===h.type)?(z=o(h,w.props),z.ref=wr(y,h,w),z.return=y,z):(z=Fo(w.type,w.key,w.props,null,y.mode,z),z.ref=wr(y,h,w),z.return=y,z)}function x(y,h,w,z){return h===null||h.tag!==4||h.stateNode.containerInfo!==w.containerInfo||h.stateNode.implementation!==w.implementation?(h=Ti(w,y.mode,z),h.return=y,h):(h=o(h,w.children||[]),h.return=y,h)}function P(y,h,w,z,$){return h===null||h.tag!==7?(h=xn(w,y.mode,z,$),h.return=y,h):(h=o(h,w),h.return=y,h)}function M(y,h,w){if(typeof h=="string"&&h!==""||typeof h=="number")return h=Ai(""+h,y.mode,w),h.return=y,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case ye:return w=Fo(h.type,h.key,h.props,null,y.mode,w),w.ref=wr(y,null,h),w.return=y,w;case ee:return h=Ti(h,y.mode,w),h.return=y,h;case ue:var z=h._init;return M(y,z(h._payload),w)}if(gt(h)||F(h))return h=xn(h,y.mode,w,null),h.return=y,h;fo(y,h)}return null}function T(y,h,w,z){var $=h!==null?h.key:null;if(typeof w=="string"&&w!==""||typeof w=="number")return $!==null?null:u(y,h,""+w,z);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case ye:return w.key===$?p(y,h,w,z):null;case ee:return w.key===$?x(y,h,w,z):null;case ue:return $=w._init,T(y,h,$(w._payload),z)}if(gt(w)||F(w))return $!==null?null:P(y,h,w,z,null);fo(y,w)}return null}function b(y,h,w,z,$){if(typeof z=="string"&&z!==""||typeof z=="number")return y=y.get(w)||null,u(h,y,""+z,$);if(typeof z=="object"&&z!==null){switch(z.$$typeof){case ye:return y=y.get(z.key===null?w:z.key)||null,p(h,y,z,$);case ee:return y=y.get(z.key===null?w:z.key)||null,x(h,y,z,$);case ue:var Q=z._init;return b(y,h,w,Q(z._payload),$)}if(gt(z)||F(z))return y=y.get(w)||null,P(h,y,z,$,null);fo(h,z)}return null}function H(y,h,w,z){for(var $=null,Q=null,Y=h,Z=h=0,Ue=null;Y!==null&&Z<w.length;Z++){Y.index>Z?(Ue=Y,Y=null):Ue=Y.sibling;var me=T(y,Y,w[Z],z);if(me===null){Y===null&&(Y=Ue);break}e&&Y&&me.alternate===null&&t(y,Y),h=l(me,h,Z),Q===null?$=me:Q.sibling=me,Q=me,Y=Ue}if(Z===w.length)return n(y,Y),_e&&pn(y,Z),$;if(Y===null){for(;Z<w.length;Z++)Y=M(y,w[Z],z),Y!==null&&(h=l(Y,h,Z),Q===null?$=Y:Q.sibling=Y,Q=Y);return _e&&pn(y,Z),$}for(Y=r(y,Y);Z<w.length;Z++)Ue=b(Y,y,Z,w[Z],z),Ue!==null&&(e&&Ue.alternate!==null&&Y.delete(Ue.key===null?Z:Ue.key),h=l(Ue,h,Z),Q===null?$=Ue:Q.sibling=Ue,Q=Ue);return e&&Y.forEach(function(ln){return t(y,ln)}),_e&&pn(y,Z),$}function G(y,h,w,z){var $=F(w);if(typeof $!="function")throw Error(s(150));if(w=$.call(w),w==null)throw Error(s(151));for(var Q=$=null,Y=h,Z=h=0,Ue=null,me=w.next();Y!==null&&!me.done;Z++,me=w.next()){Y.index>Z?(Ue=Y,Y=null):Ue=Y.sibling;var ln=T(y,Y,me.value,z);if(ln===null){Y===null&&(Y=Ue);break}e&&Y&&ln.alternate===null&&t(y,Y),h=l(ln,h,Z),Q===null?$=ln:Q.sibling=ln,Q=ln,Y=Ue}if(me.done)return n(y,Y),_e&&pn(y,Z),$;if(Y===null){for(;!me.done;Z++,me=w.next())me=M(y,me.value,z),me!==null&&(h=l(me,h,Z),Q===null?$=me:Q.sibling=me,Q=me);return _e&&pn(y,Z),$}for(Y=r(y,Y);!me.done;Z++,me=w.next())me=b(Y,y,Z,me.value,z),me!==null&&(e&&me.alternate!==null&&Y.delete(me.key===null?Z:me.key),h=l(me,h,Z),Q===null?$=me:Q.sibling=me,Q=me);return e&&Y.forEach(function(od){return t(y,od)}),_e&&pn(y,Z),$}function je(y,h,w,z){if(typeof w=="object"&&w!==null&&w.type===oe&&w.key===null&&(w=w.props.children),typeof w=="object"&&w!==null){switch(w.$$typeof){case ye:e:{for(var $=w.key,Q=h;Q!==null;){if(Q.key===$){if($=w.type,$===oe){if(Q.tag===7){n(y,Q.sibling),h=o(Q,w.props.children),h.return=y,y=h;break e}}else if(Q.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===ue&&is($)===Q.type){n(y,Q.sibling),h=o(Q,w.props),h.ref=wr(y,Q,w),h.return=y,y=h;break e}n(y,Q);break}else t(y,Q);Q=Q.sibling}w.type===oe?(h=xn(w.props.children,y.mode,z,w.key),h.return=y,y=h):(z=Fo(w.type,w.key,w.props,null,y.mode,z),z.ref=wr(y,h,w),z.return=y,y=z)}return i(y);case ee:e:{for(Q=w.key;h!==null;){if(h.key===Q)if(h.tag===4&&h.stateNode.containerInfo===w.containerInfo&&h.stateNode.implementation===w.implementation){n(y,h.sibling),h=o(h,w.children||[]),h.return=y,y=h;break e}else{n(y,h);break}else t(y,h);h=h.sibling}h=Ti(w,y.mode,z),h.return=y,y=h}return i(y);case ue:return Q=w._init,je(y,h,Q(w._payload),z)}if(gt(w))return H(y,h,w,z);if(F(w))return G(y,h,w,z);fo(y,w)}return typeof w=="string"&&w!==""||typeof w=="number"?(w=""+w,h!==null&&h.tag===6?(n(y,h.sibling),h=o(h,w),h.return=y,y=h):(n(y,h),h=Ai(w,y.mode,z),h.return=y,y=h),i(y)):n(y,h)}return je}var bn=as(!0),ss=as(!1),po=Kt(null),ho=null,Un=null,bl=null;function Ul(){bl=Un=ho=null}function Bl(e){var t=po.current;Ne(po),e._currentValue=t}function Hl(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Bn(e,t){ho=e,bl=Un=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(et=!0),e.firstContext=null)}function ft(e){var t=e._currentValue;if(bl!==e)if(e={context:e,memoizedValue:t,next:null},Un===null){if(ho===null)throw Error(s(308));Un=e,ho.dependencies={lanes:0,firstContext:e}}else Un=Un.next=e;return t}var hn=null;function Wl(e){hn===null?hn=[e]:hn.push(e)}function us(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,Wl(t)):(n.next=o.next,o.next=n),t.interleaved=n,It(e,r)}function It(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Xt=!1;function Gl(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function cs(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ft(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Jt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(de&2)!==0){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,It(e,n)}return o=r.interleaved,o===null?(t.next=t,Wl(r)):(t.next=o.next,o.next=t),r.interleaved=t,It(e,n)}function mo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ol(e,n)}}function fs(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};l===null?o=l=i:l=l.next=i,n=n.next}while(n!==null);l===null?o=l=t:l=l.next=t}else o=l=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:l,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function go(e,t,n,r){var o=e.updateQueue;Xt=!1;var l=o.firstBaseUpdate,i=o.lastBaseUpdate,u=o.shared.pending;if(u!==null){o.shared.pending=null;var p=u,x=p.next;p.next=null,i===null?l=x:i.next=x,i=p;var P=e.alternate;P!==null&&(P=P.updateQueue,u=P.lastBaseUpdate,u!==i&&(u===null?P.firstBaseUpdate=x:u.next=x,P.lastBaseUpdate=p))}if(l!==null){var M=o.baseState;i=0,P=x=p=null,u=l;do{var T=u.lane,b=u.eventTime;if((r&T)===T){P!==null&&(P=P.next={eventTime:b,lane:0,tag:u.tag,payload:u.payload,callback:u.callback,next:null});e:{var H=e,G=u;switch(T=t,b=n,G.tag){case 1:if(H=G.payload,typeof H=="function"){M=H.call(b,M,T);break e}M=H;break e;case 3:H.flags=H.flags&-65537|128;case 0:if(H=G.payload,T=typeof H=="function"?H.call(b,M,T):H,T==null)break e;M=j({},M,T);break e;case 2:Xt=!0}}u.callback!==null&&u.lane!==0&&(e.flags|=64,T=o.effects,T===null?o.effects=[u]:T.push(u))}else b={eventTime:b,lane:T,tag:u.tag,payload:u.payload,callback:u.callback,next:null},P===null?(x=P=b,p=M):P=P.next=b,i|=T;if(u=u.next,u===null){if(u=o.shared.pending,u===null)break;T=u,u=T.next,T.next=null,o.lastBaseUpdate=T,o.shared.pending=null}}while(!0);if(P===null&&(p=M),o.baseState=p,o.firstBaseUpdate=x,o.lastBaseUpdate=P,t=o.shared.interleaved,t!==null){o=t;do i|=o.lane,o=o.next;while(o!==t)}else l===null&&(o.shared.lanes=0);vn|=i,e.lanes=i,e.memoizedState=M}}function ds(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(s(191,o));o.call(r)}}}var Sr={},_t=Kt(Sr),xr=Kt(Sr),kr=Kt(Sr);function mn(e){if(e===Sr)throw Error(s(174));return e}function $l(e,t){switch(Re(kr,t),Re(xr,e),Re(_t,Sr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Vo(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Vo(t,e)}Ne(_t),Re(_t,t)}function Hn(){Ne(_t),Ne(xr),Ne(kr)}function ps(e){mn(kr.current);var t=mn(_t.current),n=Vo(t,e.type);t!==n&&(Re(xr,e),Re(_t,n))}function Vl(e){xr.current===e&&(Ne(_t),Ne(xr))}var Ae=Kt(0);function vo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ql=[];function Kl(){for(var e=0;e<ql.length;e++)ql[e]._workInProgressVersionPrimary=null;ql.length=0}var yo=te.ReactCurrentDispatcher,Ql=te.ReactCurrentBatchConfig,gn=0,Te=null,Ie=null,De=null,wo=!1,Er=!1,Rr=0,Lf=0;function qe(){throw Error(s(321))}function Yl(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!yt(e[n],t[n]))return!1;return!0}function Xl(e,t,n,r,o,l){if(gn=l,Te=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,yo.current=e===null||e.memoizedState===null?Tf:Pf,e=n(r,o),Er){l=0;do{if(Er=!1,Rr=0,25<=l)throw Error(s(301));l+=1,De=Ie=null,t.updateQueue=null,yo.current=Mf,e=n(r,o)}while(Er)}if(yo.current=ko,t=Ie!==null&&Ie.next!==null,gn=0,De=Ie=Te=null,wo=!1,t)throw Error(s(300));return e}function Jl(){var e=Rr!==0;return Rr=0,e}function At(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return De===null?Te.memoizedState=De=e:De=De.next=e,De}function dt(){if(Ie===null){var e=Te.alternate;e=e!==null?e.memoizedState:null}else e=Ie.next;var t=De===null?Te.memoizedState:De.next;if(t!==null)De=t,Ie=e;else{if(e===null)throw Error(s(310));Ie=e,e={memoizedState:Ie.memoizedState,baseState:Ie.baseState,baseQueue:Ie.baseQueue,queue:Ie.queue,next:null},De===null?Te.memoizedState=De=e:De=De.next=e}return De}function Cr(e,t){return typeof t=="function"?t(e):t}function Zl(e){var t=dt(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=Ie,o=r.baseQueue,l=n.pending;if(l!==null){if(o!==null){var i=o.next;o.next=l.next,l.next=i}r.baseQueue=o=l,n.pending=null}if(o!==null){l=o.next,r=r.baseState;var u=i=null,p=null,x=l;do{var P=x.lane;if((gn&P)===P)p!==null&&(p=p.next={lane:0,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null}),r=x.hasEagerState?x.eagerState:e(r,x.action);else{var M={lane:P,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null};p===null?(u=p=M,i=r):p=p.next=M,Te.lanes|=P,vn|=P}x=x.next}while(x!==null&&x!==l);p===null?i=r:p.next=u,yt(r,t.memoizedState)||(et=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=p,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do l=o.lane,Te.lanes|=l,vn|=l,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function ei(e){var t=dt(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,l=t.memoizedState;if(o!==null){n.pending=null;var i=o=o.next;do l=e(l,i.action),i=i.next;while(i!==o);yt(l,t.memoizedState)||(et=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,r]}function hs(){}function ms(e,t){var n=Te,r=dt(),o=t(),l=!yt(r.memoizedState,o);if(l&&(r.memoizedState=o,et=!0),r=r.queue,ti(ys.bind(null,n,r,e),[e]),r.getSnapshot!==t||l||De!==null&&De.memoizedState.tag&1){if(n.flags|=2048,Lr(9,vs.bind(null,n,r,o,t),void 0,null),be===null)throw Error(s(349));(gn&30)!==0||gs(n,t,o)}return o}function gs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Te.updateQueue,t===null?(t={lastEffect:null,stores:null},Te.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function vs(e,t,n,r){t.value=n,t.getSnapshot=r,ws(t)&&Ss(e)}function ys(e,t,n){return n(function(){ws(t)&&Ss(e)})}function ws(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!yt(e,n)}catch{return!0}}function Ss(e){var t=It(e,1);t!==null&&Et(t,e,1,-1)}function xs(e){var t=At();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Cr,lastRenderedState:e},t.queue=e,e=e.dispatch=Af.bind(null,Te,e),[t.memoizedState,e]}function Lr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Te.updateQueue,t===null?(t={lastEffect:null,stores:null},Te.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function ks(){return dt().memoizedState}function So(e,t,n,r){var o=At();Te.flags|=e,o.memoizedState=Lr(1|t,n,void 0,r===void 0?null:r)}function xo(e,t,n,r){var o=dt();r=r===void 0?null:r;var l=void 0;if(Ie!==null){var i=Ie.memoizedState;if(l=i.destroy,r!==null&&Yl(r,i.deps)){o.memoizedState=Lr(t,n,l,r);return}}Te.flags|=e,o.memoizedState=Lr(1|t,n,l,r)}function Es(e,t){return So(8390656,8,e,t)}function ti(e,t){return xo(2048,8,e,t)}function Rs(e,t){return xo(4,2,e,t)}function Cs(e,t){return xo(4,4,e,t)}function Ls(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ns(e,t,n){return n=n!=null?n.concat([e]):null,xo(4,4,Ls.bind(null,t,e),n)}function ni(){}function _s(e,t){var n=dt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Yl(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function As(e,t){var n=dt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Yl(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Ts(e,t,n){return(gn&21)===0?(e.baseState&&(e.baseState=!1,et=!0),e.memoizedState=n):(yt(n,t)||(n=ia(),Te.lanes|=n,vn|=n,e.baseState=!0),t)}function Nf(e,t){var n=xe;xe=n!==0&&4>n?n:4,e(!0);var r=Ql.transition;Ql.transition={};try{e(!1),t()}finally{xe=n,Ql.transition=r}}function Ps(){return dt().memoizedState}function _f(e,t,n){var r=nn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Ms(e))js(t,n);else if(n=us(e,t,n,r),n!==null){var o=Xe();Et(n,e,r,o),zs(n,t,r)}}function Af(e,t,n){var r=nn(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ms(e))js(t,o);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var i=t.lastRenderedState,u=l(i,n);if(o.hasEagerState=!0,o.eagerState=u,yt(u,i)){var p=t.interleaved;p===null?(o.next=o,Wl(t)):(o.next=p.next,p.next=o),t.interleaved=o;return}}catch{}finally{}n=us(e,t,o,r),n!==null&&(o=Xe(),Et(n,e,r,o),zs(n,t,r))}}function Ms(e){var t=e.alternate;return e===Te||t!==null&&t===Te}function js(e,t){Er=wo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function zs(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ol(e,n)}}var ko={readContext:ft,useCallback:qe,useContext:qe,useEffect:qe,useImperativeHandle:qe,useInsertionEffect:qe,useLayoutEffect:qe,useMemo:qe,useReducer:qe,useRef:qe,useState:qe,useDebugValue:qe,useDeferredValue:qe,useTransition:qe,useMutableSource:qe,useSyncExternalStore:qe,useId:qe,unstable_isNewReconciler:!1},Tf={readContext:ft,useCallback:function(e,t){return At().memoizedState=[e,t===void 0?null:t],e},useContext:ft,useEffect:Es,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,So(4194308,4,Ls.bind(null,t,e),n)},useLayoutEffect:function(e,t){return So(4194308,4,e,t)},useInsertionEffect:function(e,t){return So(4,2,e,t)},useMemo:function(e,t){var n=At();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=At();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=_f.bind(null,Te,e),[r.memoizedState,e]},useRef:function(e){var t=At();return e={current:e},t.memoizedState=e},useState:xs,useDebugValue:ni,useDeferredValue:function(e){return At().memoizedState=e},useTransition:function(){var e=xs(!1),t=e[0];return e=Nf.bind(null,e[1]),At().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Te,o=At();if(_e){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),be===null)throw Error(s(349));(gn&30)!==0||gs(r,t,n)}o.memoizedState=n;var l={value:n,getSnapshot:t};return o.queue=l,Es(ys.bind(null,r,l,e),[e]),r.flags|=2048,Lr(9,vs.bind(null,r,l,n,t),void 0,null),n},useId:function(){var e=At(),t=be.identifierPrefix;if(_e){var n=zt,r=jt;n=(r&~(1<<32-vt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Rr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Lf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Pf={readContext:ft,useCallback:_s,useContext:ft,useEffect:ti,useImperativeHandle:Ns,useInsertionEffect:Rs,useLayoutEffect:Cs,useMemo:As,useReducer:Zl,useRef:ks,useState:function(){return Zl(Cr)},useDebugValue:ni,useDeferredValue:function(e){var t=dt();return Ts(t,Ie.memoizedState,e)},useTransition:function(){var e=Zl(Cr)[0],t=dt().memoizedState;return[e,t]},useMutableSource:hs,useSyncExternalStore:ms,useId:Ps,unstable_isNewReconciler:!1},Mf={readContext:ft,useCallback:_s,useContext:ft,useEffect:ti,useImperativeHandle:Ns,useInsertionEffect:Rs,useLayoutEffect:Cs,useMemo:As,useReducer:ei,useRef:ks,useState:function(){return ei(Cr)},useDebugValue:ni,useDeferredValue:function(e){var t=dt();return Ie===null?t.memoizedState=e:Ts(t,Ie.memoizedState,e)},useTransition:function(){var e=ei(Cr)[0],t=dt().memoizedState;return[e,t]},useMutableSource:hs,useSyncExternalStore:ms,useId:Ps,unstable_isNewReconciler:!1};function St(e,t){if(e&&e.defaultProps){t=j({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function ri(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:j({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Eo={isMounted:function(e){return(e=e._reactInternals)?un(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Xe(),o=nn(e),l=Ft(r,o);l.payload=t,n!=null&&(l.callback=n),t=Jt(e,l,o),t!==null&&(Et(t,e,o,r),mo(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Xe(),o=nn(e),l=Ft(r,o);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=Jt(e,l,o),t!==null&&(Et(t,e,o,r),mo(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Xe(),r=nn(e),o=Ft(n,r);o.tag=2,t!=null&&(o.callback=t),t=Jt(e,o,r),t!==null&&(Et(t,e,r,n),mo(t,e,r))}};function Is(e,t,n,r,o,l,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,l,i):t.prototype&&t.prototype.isPureReactComponent?!dr(n,r)||!dr(o,l):!0}function Fs(e,t,n){var r=!1,o=Qt,l=t.contextType;return typeof l=="object"&&l!==null?l=ft(l):(o=Ze(t)?fn:Ve.current,r=t.contextTypes,l=(r=r!=null)?In(e,o):Qt),t=new t(n,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Eo,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=l),t}function Os(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Eo.enqueueReplaceState(t,t.state,null)}function oi(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},Gl(e);var l=t.contextType;typeof l=="object"&&l!==null?o.context=ft(l):(l=Ze(t)?fn:Ve.current,o.context=In(e,l)),o.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(ri(e,t,l,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&Eo.enqueueReplaceState(o,o.state,null),go(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Wn(e,t){try{var n="",r=t;do n+=re(r),r=r.return;while(r);var o=n}catch(l){o=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:o,digest:null}}function li(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function ii(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var jf=typeof WeakMap=="function"?WeakMap:Map;function Ds(e,t,n){n=Ft(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){To||(To=!0,xi=r),ii(e,t)},n}function bs(e,t,n){n=Ft(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){ii(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(n.callback=function(){ii(e,t),typeof r!="function"&&(en===null?en=new Set([this]):en.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function Us(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new jf;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=qf.bind(null,e,t,n),t.then(e,e))}function Bs(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Hs(e,t,n,r,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Ft(-1,1),t.tag=2,Jt(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var zf=te.ReactCurrentOwner,et=!1;function Ye(e,t,n,r){t.child=e===null?ss(t,null,n,r):bn(t,e.child,n,r)}function Ws(e,t,n,r,o){n=n.render;var l=t.ref;return Bn(t,o),r=Xl(e,t,n,r,l,o),n=Jl(),e!==null&&!et?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Ot(e,t,o)):(_e&&n&&zl(t),t.flags|=1,Ye(e,t,r,o),t.child)}function Gs(e,t,n,r,o){if(e===null){var l=n.type;return typeof l=="function"&&!_i(l)&&l.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=l,$s(e,t,l,r,o)):(e=Fo(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,(e.lanes&o)===0){var i=l.memoizedProps;if(n=n.compare,n=n!==null?n:dr,n(i,r)&&e.ref===t.ref)return Ot(e,t,o)}return t.flags|=1,e=on(l,r),e.ref=t.ref,e.return=t,t.child=e}function $s(e,t,n,r,o){if(e!==null){var l=e.memoizedProps;if(dr(l,r)&&e.ref===t.ref)if(et=!1,t.pendingProps=r=l,(e.lanes&o)!==0)(e.flags&131072)!==0&&(et=!0);else return t.lanes=e.lanes,Ot(e,t,o)}return ai(e,t,n,r,o)}function Vs(e,t,n){var r=t.pendingProps,o=r.children,l=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Re($n,st),st|=n;else{if((n&1073741824)===0)return e=l!==null?l.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Re($n,st),st|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=l!==null?l.baseLanes:n,Re($n,st),st|=r}else l!==null?(r=l.baseLanes|n,t.memoizedState=null):r=n,Re($n,st),st|=r;return Ye(e,t,o,n),t.child}function qs(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function ai(e,t,n,r,o){var l=Ze(n)?fn:Ve.current;return l=In(t,l),Bn(t,o),n=Xl(e,t,n,r,l,o),r=Jl(),e!==null&&!et?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Ot(e,t,o)):(_e&&r&&zl(t),t.flags|=1,Ye(e,t,n,o),t.child)}function Ks(e,t,n,r,o){if(Ze(n)){var l=!0;io(t)}else l=!1;if(Bn(t,o),t.stateNode===null)Co(e,t),Fs(t,n,r),oi(t,n,r,o),r=!0;else if(e===null){var i=t.stateNode,u=t.memoizedProps;i.props=u;var p=i.context,x=n.contextType;typeof x=="object"&&x!==null?x=ft(x):(x=Ze(n)?fn:Ve.current,x=In(t,x));var P=n.getDerivedStateFromProps,M=typeof P=="function"||typeof i.getSnapshotBeforeUpdate=="function";M||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==r||p!==x)&&Os(t,i,r,x),Xt=!1;var T=t.memoizedState;i.state=T,go(t,r,i,o),p=t.memoizedState,u!==r||T!==p||Je.current||Xt?(typeof P=="function"&&(ri(t,n,P,r),p=t.memoizedState),(u=Xt||Is(t,n,u,r,T,p,x))?(M||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=p),i.props=r,i.state=p,i.context=x,r=u):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,cs(e,t),u=t.memoizedProps,x=t.type===t.elementType?u:St(t.type,u),i.props=x,M=t.pendingProps,T=i.context,p=n.contextType,typeof p=="object"&&p!==null?p=ft(p):(p=Ze(n)?fn:Ve.current,p=In(t,p));var b=n.getDerivedStateFromProps;(P=typeof b=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==M||T!==p)&&Os(t,i,r,p),Xt=!1,T=t.memoizedState,i.state=T,go(t,r,i,o);var H=t.memoizedState;u!==M||T!==H||Je.current||Xt?(typeof b=="function"&&(ri(t,n,b,r),H=t.memoizedState),(x=Xt||Is(t,n,x,r,T,H,p)||!1)?(P||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,H,p),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,H,p)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&T===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&T===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=H),i.props=r,i.state=H,i.context=p,r=x):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&T===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&T===e.memoizedState||(t.flags|=1024),r=!1)}return si(e,t,n,r,l,o)}function si(e,t,n,r,o,l){qs(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return o&&Za(t,n,!1),Ot(e,t,l);r=t.stateNode,zf.current=t;var u=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=bn(t,e.child,null,l),t.child=bn(t,null,u,l)):Ye(e,t,u,l),t.memoizedState=r.state,o&&Za(t,n,!0),t.child}function Qs(e){var t=e.stateNode;t.pendingContext?Xa(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Xa(e,t.context,!1),$l(e,t.containerInfo)}function Ys(e,t,n,r,o){return Dn(),Dl(o),t.flags|=256,Ye(e,t,n,r),t.child}var ui={dehydrated:null,treeContext:null,retryLane:0};function ci(e){return{baseLanes:e,cachePool:null,transitions:null}}function Xs(e,t,n){var r=t.pendingProps,o=Ae.current,l=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(o&2)!==0),u?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),Re(Ae,o&1),e===null)return Ol(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(i=r.children,e=r.fallback,l?(r=t.mode,l=t.child,i={mode:"hidden",children:i},(r&1)===0&&l!==null?(l.childLanes=0,l.pendingProps=i):l=Oo(i,r,0,null),e=xn(e,r,n,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=ci(n),t.memoizedState=ui,e):fi(t,i));if(o=e.memoizedState,o!==null&&(u=o.dehydrated,u!==null))return If(e,t,i,r,u,o,n);if(l){l=r.fallback,i=t.mode,o=e.child,u=o.sibling;var p={mode:"hidden",children:r.children};return(i&1)===0&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=p,t.deletions=null):(r=on(o,p),r.subtreeFlags=o.subtreeFlags&14680064),u!==null?l=on(u,l):(l=xn(l,i,n,null),l.flags|=2),l.return=t,r.return=t,r.sibling=l,t.child=r,r=l,l=t.child,i=e.child.memoizedState,i=i===null?ci(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},l.memoizedState=i,l.childLanes=e.childLanes&~n,t.memoizedState=ui,r}return l=e.child,e=l.sibling,r=on(l,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function fi(e,t){return t=Oo({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Ro(e,t,n,r){return r!==null&&Dl(r),bn(t,e.child,null,n),e=fi(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function If(e,t,n,r,o,l,i){if(n)return t.flags&256?(t.flags&=-257,r=li(Error(s(422))),Ro(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=r.fallback,o=t.mode,r=Oo({mode:"visible",children:r.children},o,0,null),l=xn(l,o,i,null),l.flags|=2,r.return=t,l.return=t,r.sibling=l,t.child=r,(t.mode&1)!==0&&bn(t,e.child,null,i),t.child.memoizedState=ci(i),t.memoizedState=ui,l);if((t.mode&1)===0)return Ro(e,t,i,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var u=r.dgst;return r=u,l=Error(s(419)),r=li(l,r,void 0),Ro(e,t,i,r)}if(u=(i&e.childLanes)!==0,et||u){if(r=be,r!==null){switch(i&-i){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|i))!==0?0:o,o!==0&&o!==l.retryLane&&(l.retryLane=o,It(e,o),Et(r,e,o,-1))}return Ni(),r=li(Error(s(421))),Ro(e,t,i,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=Kf.bind(null,e),o._reactRetry=t,null):(e=l.treeContext,at=qt(o.nextSibling),it=t,_e=!0,wt=null,e!==null&&(ut[ct++]=jt,ut[ct++]=zt,ut[ct++]=dn,jt=e.id,zt=e.overflow,dn=t),t=fi(t,r.children),t.flags|=4096,t)}function Js(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Hl(e.return,t,n)}function di(e,t,n,r,o){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=r,l.tail=n,l.tailMode=o)}function Zs(e,t,n){var r=t.pendingProps,o=r.revealOrder,l=r.tail;if(Ye(e,t,r.children,n),r=Ae.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Js(e,n,t);else if(e.tag===19)Js(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(Re(Ae,r),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&vo(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),di(t,!1,o,n,l);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&vo(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}di(t,!0,n,null,l);break;case"together":di(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Co(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Ot(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),vn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=on(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=on(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Ff(e,t,n){switch(t.tag){case 3:Qs(t),Dn();break;case 5:ps(t);break;case 1:Ze(t.type)&&io(t);break;case 4:$l(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;Re(po,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(Re(Ae,Ae.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?Xs(e,t,n):(Re(Ae,Ae.current&1),e=Ot(e,t,n),e!==null?e.sibling:null);Re(Ae,Ae.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return Zs(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),Re(Ae,Ae.current),r)break;return null;case 22:case 23:return t.lanes=0,Vs(e,t,n)}return Ot(e,t,n)}var eu,pi,tu,nu;eu=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},pi=function(){},tu=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,mn(_t.current);var l=null;switch(n){case"input":o=$e(e,o),r=$e(e,r),l=[];break;case"select":o=j({},o,{value:void 0}),r=j({},r,{value:void 0}),l=[];break;case"textarea":o=Oe(e,o),r=Oe(e,r),l=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ro)}qo(n,r);var i;n=null;for(x in o)if(!r.hasOwnProperty(x)&&o.hasOwnProperty(x)&&o[x]!=null)if(x==="style"){var u=o[x];for(i in u)u.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else x!=="dangerouslySetInnerHTML"&&x!=="children"&&x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(v.hasOwnProperty(x)?l||(l=[]):(l=l||[]).push(x,null));for(x in r){var p=r[x];if(u=o?.[x],r.hasOwnProperty(x)&&p!==u&&(p!=null||u!=null))if(x==="style")if(u){for(i in u)!u.hasOwnProperty(i)||p&&p.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in p)p.hasOwnProperty(i)&&u[i]!==p[i]&&(n||(n={}),n[i]=p[i])}else n||(l||(l=[]),l.push(x,n)),n=p;else x==="dangerouslySetInnerHTML"?(p=p?p.__html:void 0,u=u?u.__html:void 0,p!=null&&u!==p&&(l=l||[]).push(x,p)):x==="children"?typeof p!="string"&&typeof p!="number"||(l=l||[]).push(x,""+p):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&(v.hasOwnProperty(x)?(p!=null&&x==="onScroll"&&Le("scroll",e),l||u===p||(l=[])):(l=l||[]).push(x,p))}n&&(l=l||[]).push("style",n);var x=l;(t.updateQueue=x)&&(t.flags|=4)}},nu=function(e,t,n,r){n!==r&&(t.flags|=4)};function Nr(e,t){if(!_e)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ke(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Of(e,t,n){var r=t.pendingProps;switch(Il(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(t),null;case 1:return Ze(t.type)&&lo(),Ke(t),null;case 3:return r=t.stateNode,Hn(),Ne(Je),Ne(Ve),Kl(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(co(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,wt!==null&&(Ri(wt),wt=null))),pi(e,t),Ke(t),null;case 5:Vl(t);var o=mn(kr.current);if(n=t.type,e!==null&&t.stateNode!=null)tu(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(s(166));return Ke(t),null}if(e=mn(_t.current),co(t)){r=t.stateNode,n=t.type;var l=t.memoizedProps;switch(r[Nt]=t,r[vr]=l,e=(t.mode&1)!==0,n){case"dialog":Le("cancel",r),Le("close",r);break;case"iframe":case"object":case"embed":Le("load",r);break;case"video":case"audio":for(o=0;o<hr.length;o++)Le(hr[o],r);break;case"source":Le("error",r);break;case"img":case"image":case"link":Le("error",r),Le("load",r);break;case"details":Le("toggle",r);break;case"input":ot(r,l),Le("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!l.multiple},Le("invalid",r);break;case"textarea":Ut(r,l),Le("invalid",r)}qo(n,l),o=null;for(var i in l)if(l.hasOwnProperty(i)){var u=l[i];i==="children"?typeof u=="string"?r.textContent!==u&&(l.suppressHydrationWarning!==!0&&no(r.textContent,u,e),o=["children",u]):typeof u=="number"&&r.textContent!==""+u&&(l.suppressHydrationWarning!==!0&&no(r.textContent,u,e),o=["children",""+u]):v.hasOwnProperty(i)&&u!=null&&i==="onScroll"&&Le("scroll",r)}switch(n){case"input":mt(r),bt(r,l,!0);break;case"textarea":mt(r),En(r);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(r.onclick=ro)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=sn(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[Nt]=t,e[vr]=r,eu(e,t,!1,!1),t.stateNode=e;e:{switch(i=Ko(n,r),n){case"dialog":Le("cancel",e),Le("close",e),o=r;break;case"iframe":case"object":case"embed":Le("load",e),o=r;break;case"video":case"audio":for(o=0;o<hr.length;o++)Le(hr[o],e);o=r;break;case"source":Le("error",e),o=r;break;case"img":case"image":case"link":Le("error",e),Le("load",e),o=r;break;case"details":Le("toggle",e),o=r;break;case"input":ot(e,r),o=$e(e,r),Le("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=j({},r,{value:void 0}),Le("invalid",e);break;case"textarea":Ut(e,r),o=Oe(e,r),Le("invalid",e);break;default:o=r}qo(n,o),u=o;for(l in u)if(u.hasOwnProperty(l)){var p=u[l];l==="style"?$i(e,p):l==="dangerouslySetInnerHTML"?(p=p?p.__html:void 0,p!=null&&Wi(e,p)):l==="children"?typeof p=="string"?(n!=="textarea"||p!=="")&&Qn(e,p):typeof p=="number"&&Qn(e,""+p):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(v.hasOwnProperty(l)?p!=null&&l==="onScroll"&&Le("scroll",e):p!=null&&D(e,l,p,i))}switch(n){case"input":mt(e),bt(e,r,!1);break;case"textarea":mt(e),En(e);break;case"option":r.value!=null&&e.setAttribute("value",""+he(r.value));break;case"select":e.multiple=!!r.multiple,l=r.value,l!=null?Ct(e,!!r.multiple,l,!1):r.defaultValue!=null&&Ct(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=ro)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ke(t),null;case 6:if(e&&t.stateNode!=null)nu(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(s(166));if(n=mn(kr.current),mn(_t.current),co(t)){if(r=t.stateNode,n=t.memoizedProps,r[Nt]=t,(l=r.nodeValue!==n)&&(e=it,e!==null))switch(e.tag){case 3:no(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&no(r.nodeValue,n,(e.mode&1)!==0)}l&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Nt]=t,t.stateNode=r}return Ke(t),null;case 13:if(Ne(Ae),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(_e&&at!==null&&(t.mode&1)!==0&&(t.flags&128)===0)ls(),Dn(),t.flags|=98560,l=!1;else if(l=co(t),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(s(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Nt]=t}else Dn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ke(t),l=!1}else wt!==null&&(Ri(wt),wt=null),l=!0;if(!l)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Ae.current&1)!==0?Fe===0&&(Fe=3):Ni())),t.updateQueue!==null&&(t.flags|=4),Ke(t),null);case 4:return Hn(),pi(e,t),e===null&&mr(t.stateNode.containerInfo),Ke(t),null;case 10:return Bl(t.type._context),Ke(t),null;case 17:return Ze(t.type)&&lo(),Ke(t),null;case 19:if(Ne(Ae),l=t.memoizedState,l===null)return Ke(t),null;if(r=(t.flags&128)!==0,i=l.rendering,i===null)if(r)Nr(l,!1);else{if(Fe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=vo(e),i!==null){for(t.flags|=128,Nr(l,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)l=n,e=r,l.flags&=14680066,i=l.alternate,i===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=i.childLanes,l.lanes=i.lanes,l.child=i.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=i.memoizedProps,l.memoizedState=i.memoizedState,l.updateQueue=i.updateQueue,l.type=i.type,e=i.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return Re(Ae,Ae.current&1|2),t.child}e=e.sibling}l.tail!==null&&Me()>Vn&&(t.flags|=128,r=!0,Nr(l,!1),t.lanes=4194304)}else{if(!r)if(e=vo(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Nr(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!_e)return Ke(t),null}else 2*Me()-l.renderingStartTime>Vn&&n!==1073741824&&(t.flags|=128,r=!0,Nr(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(n=l.last,n!==null?n.sibling=i:t.child=i,l.last=i)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=Me(),t.sibling=null,n=Ae.current,Re(Ae,r?n&1|2:n&1),t):(Ke(t),null);case 22:case 23:return Li(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(st&1073741824)!==0&&(Ke(t),t.subtreeFlags&6&&(t.flags|=8192)):Ke(t),null;case 24:return null;case 25:return null}throw Error(s(156,t.tag))}function Df(e,t){switch(Il(t),t.tag){case 1:return Ze(t.type)&&lo(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Hn(),Ne(Je),Ne(Ve),Kl(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Vl(t),null;case 13:if(Ne(Ae),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));Dn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ne(Ae),null;case 4:return Hn(),null;case 10:return Bl(t.type._context),null;case 22:case 23:return Li(),null;case 24:return null;default:return null}}var Lo=!1,Qe=!1,bf=typeof WeakSet=="function"?WeakSet:Set,B=null;function Gn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Pe(e,t,r)}else n.current=null}function hi(e,t,n){try{n()}catch(r){Pe(e,t,r)}}var ru=!1;function Uf(e,t){if(Ll=$r,e=Ia(),yl(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{n.nodeType,l.nodeType}catch{n=null;break e}var i=0,u=-1,p=-1,x=0,P=0,M=e,T=null;t:for(;;){for(var b;M!==n||o!==0&&M.nodeType!==3||(u=i+o),M!==l||r!==0&&M.nodeType!==3||(p=i+r),M.nodeType===3&&(i+=M.nodeValue.length),(b=M.firstChild)!==null;)T=M,M=b;for(;;){if(M===e)break t;if(T===n&&++x===o&&(u=i),T===l&&++P===r&&(p=i),(b=M.nextSibling)!==null)break;M=T,T=M.parentNode}M=b}n=u===-1||p===-1?null:{start:u,end:p}}else n=null}n=n||{start:0,end:0}}else n=null;for(Nl={focusedElem:e,selectionRange:n},$r=!1,B=t;B!==null;)if(t=B,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,B=e;else for(;B!==null;){t=B;try{var H=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(H!==null){var G=H.memoizedProps,je=H.memoizedState,y=t.stateNode,h=y.getSnapshotBeforeUpdate(t.elementType===t.type?G:St(t.type,G),je);y.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var w=t.stateNode.containerInfo;w.nodeType===1?w.textContent="":w.nodeType===9&&w.documentElement&&w.removeChild(w.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(s(163))}}catch(z){Pe(t,t.return,z)}if(e=t.sibling,e!==null){e.return=t.return,B=e;break}B=t.return}return H=ru,ru=!1,H}function _r(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var l=o.destroy;o.destroy=void 0,l!==void 0&&hi(t,n,l)}o=o.next}while(o!==r)}}function No(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function mi(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function ou(e){var t=e.alternate;t!==null&&(e.alternate=null,ou(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Nt],delete t[vr],delete t[Pl],delete t[kf],delete t[Ef])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function lu(e){return e.tag===5||e.tag===3||e.tag===4}function iu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||lu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function gi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ro));else if(r!==4&&(e=e.child,e!==null))for(gi(e,t,n),e=e.sibling;e!==null;)gi(e,t,n),e=e.sibling}function vi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(vi(e,t,n),e=e.sibling;e!==null;)vi(e,t,n),e=e.sibling}var He=null,xt=!1;function Zt(e,t,n){for(n=n.child;n!==null;)au(e,t,n),n=n.sibling}function au(e,t,n){if(Lt&&typeof Lt.onCommitFiberUnmount=="function")try{Lt.onCommitFiberUnmount(br,n)}catch{}switch(n.tag){case 5:Qe||Gn(n,t);case 6:var r=He,o=xt;He=null,Zt(e,t,n),He=r,xt=o,He!==null&&(xt?(e=He,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):He.removeChild(n.stateNode));break;case 18:He!==null&&(xt?(e=He,n=n.stateNode,e.nodeType===8?Tl(e.parentNode,n):e.nodeType===1&&Tl(e,n),ir(e)):Tl(He,n.stateNode));break;case 4:r=He,o=xt,He=n.stateNode.containerInfo,xt=!0,Zt(e,t,n),He=r,xt=o;break;case 0:case 11:case 14:case 15:if(!Qe&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var l=o,i=l.destroy;l=l.tag,i!==void 0&&((l&2)!==0||(l&4)!==0)&&hi(n,t,i),o=o.next}while(o!==r)}Zt(e,t,n);break;case 1:if(!Qe&&(Gn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(u){Pe(n,t,u)}Zt(e,t,n);break;case 21:Zt(e,t,n);break;case 22:n.mode&1?(Qe=(r=Qe)||n.memoizedState!==null,Zt(e,t,n),Qe=r):Zt(e,t,n);break;default:Zt(e,t,n)}}function su(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new bf),t.forEach(function(r){var o=Qf.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function kt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var l=e,i=t,u=i;e:for(;u!==null;){switch(u.tag){case 5:He=u.stateNode,xt=!1;break e;case 3:He=u.stateNode.containerInfo,xt=!0;break e;case 4:He=u.stateNode.containerInfo,xt=!0;break e}u=u.return}if(He===null)throw Error(s(160));au(l,i,o),He=null,xt=!1;var p=o.alternate;p!==null&&(p.return=null),o.return=null}catch(x){Pe(o,t,x)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)uu(t,e),t=t.sibling}function uu(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(kt(t,e),Tt(e),r&4){try{_r(3,e,e.return),No(3,e)}catch(G){Pe(e,e.return,G)}try{_r(5,e,e.return)}catch(G){Pe(e,e.return,G)}}break;case 1:kt(t,e),Tt(e),r&512&&n!==null&&Gn(n,n.return);break;case 5:if(kt(t,e),Tt(e),r&512&&n!==null&&Gn(n,n.return),e.flags&32){var o=e.stateNode;try{Qn(o,"")}catch(G){Pe(e,e.return,G)}}if(r&4&&(o=e.stateNode,o!=null)){var l=e.memoizedProps,i=n!==null?n.memoizedProps:l,u=e.type,p=e.updateQueue;if(e.updateQueue=null,p!==null)try{u==="input"&&l.type==="radio"&&l.name!=null&&kn(o,l),Ko(u,i);var x=Ko(u,l);for(i=0;i<p.length;i+=2){var P=p[i],M=p[i+1];P==="style"?$i(o,M):P==="dangerouslySetInnerHTML"?Wi(o,M):P==="children"?Qn(o,M):D(o,P,M,x)}switch(u){case"input":Rt(o,l);break;case"textarea":Kn(o,l);break;case"select":var T=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!l.multiple;var b=l.value;b!=null?Ct(o,!!l.multiple,b,!1):T!==!!l.multiple&&(l.defaultValue!=null?Ct(o,!!l.multiple,l.defaultValue,!0):Ct(o,!!l.multiple,l.multiple?[]:"",!1))}o[vr]=l}catch(G){Pe(e,e.return,G)}}break;case 6:if(kt(t,e),Tt(e),r&4){if(e.stateNode===null)throw Error(s(162));o=e.stateNode,l=e.memoizedProps;try{o.nodeValue=l}catch(G){Pe(e,e.return,G)}}break;case 3:if(kt(t,e),Tt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{ir(t.containerInfo)}catch(G){Pe(e,e.return,G)}break;case 4:kt(t,e),Tt(e);break;case 13:kt(t,e),Tt(e),o=e.child,o.flags&8192&&(l=o.memoizedState!==null,o.stateNode.isHidden=l,!l||o.alternate!==null&&o.alternate.memoizedState!==null||(Si=Me())),r&4&&su(e);break;case 22:if(P=n!==null&&n.memoizedState!==null,e.mode&1?(Qe=(x=Qe)||P,kt(t,e),Qe=x):kt(t,e),Tt(e),r&8192){if(x=e.memoizedState!==null,(e.stateNode.isHidden=x)&&!P&&(e.mode&1)!==0)for(B=e,P=e.child;P!==null;){for(M=B=P;B!==null;){switch(T=B,b=T.child,T.tag){case 0:case 11:case 14:case 15:_r(4,T,T.return);break;case 1:Gn(T,T.return);var H=T.stateNode;if(typeof H.componentWillUnmount=="function"){r=T,n=T.return;try{t=r,H.props=t.memoizedProps,H.state=t.memoizedState,H.componentWillUnmount()}catch(G){Pe(r,n,G)}}break;case 5:Gn(T,T.return);break;case 22:if(T.memoizedState!==null){du(M);continue}}b!==null?(b.return=T,B=b):du(M)}P=P.sibling}e:for(P=null,M=e;;){if(M.tag===5){if(P===null){P=M;try{o=M.stateNode,x?(l=o.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(u=M.stateNode,p=M.memoizedProps.style,i=p!=null&&p.hasOwnProperty("display")?p.display:null,u.style.display=Gi("display",i))}catch(G){Pe(e,e.return,G)}}}else if(M.tag===6){if(P===null)try{M.stateNode.nodeValue=x?"":M.memoizedProps}catch(G){Pe(e,e.return,G)}}else if((M.tag!==22&&M.tag!==23||M.memoizedState===null||M===e)&&M.child!==null){M.child.return=M,M=M.child;continue}if(M===e)break e;for(;M.sibling===null;){if(M.return===null||M.return===e)break e;P===M&&(P=null),M=M.return}P===M&&(P=null),M.sibling.return=M.return,M=M.sibling}}break;case 19:kt(t,e),Tt(e),r&4&&su(e);break;case 21:break;default:kt(t,e),Tt(e)}}function Tt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(lu(n)){var r=n;break e}n=n.return}throw Error(s(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(Qn(o,""),r.flags&=-33);var l=iu(e);vi(e,l,o);break;case 3:case 4:var i=r.stateNode.containerInfo,u=iu(e);gi(e,u,i);break;default:throw Error(s(161))}}catch(p){Pe(e,e.return,p)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Bf(e,t,n){B=e,cu(e)}function cu(e,t,n){for(var r=(e.mode&1)!==0;B!==null;){var o=B,l=o.child;if(o.tag===22&&r){var i=o.memoizedState!==null||Lo;if(!i){var u=o.alternate,p=u!==null&&u.memoizedState!==null||Qe;u=Lo;var x=Qe;if(Lo=i,(Qe=p)&&!x)for(B=o;B!==null;)i=B,p=i.child,i.tag===22&&i.memoizedState!==null?pu(o):p!==null?(p.return=i,B=p):pu(o);for(;l!==null;)B=l,cu(l),l=l.sibling;B=o,Lo=u,Qe=x}fu(e)}else(o.subtreeFlags&8772)!==0&&l!==null?(l.return=o,B=l):fu(e)}}function fu(e){for(;B!==null;){var t=B;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Qe||No(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Qe)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:St(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&ds(t,l,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}ds(t,i,n)}break;case 5:var u=t.stateNode;if(n===null&&t.flags&4){n=u;var p=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":p.autoFocus&&n.focus();break;case"img":p.src&&(n.src=p.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var x=t.alternate;if(x!==null){var P=x.memoizedState;if(P!==null){var M=P.dehydrated;M!==null&&ir(M)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(s(163))}Qe||t.flags&512&&mi(t)}catch(T){Pe(t,t.return,T)}}if(t===e){B=null;break}if(n=t.sibling,n!==null){n.return=t.return,B=n;break}B=t.return}}function du(e){for(;B!==null;){var t=B;if(t===e){B=null;break}var n=t.sibling;if(n!==null){n.return=t.return,B=n;break}B=t.return}}function pu(e){for(;B!==null;){var t=B;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{No(4,t)}catch(p){Pe(t,n,p)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(p){Pe(t,o,p)}}var l=t.return;try{mi(t)}catch(p){Pe(t,l,p)}break;case 5:var i=t.return;try{mi(t)}catch(p){Pe(t,i,p)}}}catch(p){Pe(t,t.return,p)}if(t===e){B=null;break}var u=t.sibling;if(u!==null){u.return=t.return,B=u;break}B=t.return}}var Hf=Math.ceil,_o=te.ReactCurrentDispatcher,yi=te.ReactCurrentOwner,pt=te.ReactCurrentBatchConfig,de=0,be=null,ze=null,We=0,st=0,$n=Kt(0),Fe=0,Ar=null,vn=0,Ao=0,wi=0,Tr=null,tt=null,Si=0,Vn=1/0,Dt=null,To=!1,xi=null,en=null,Po=!1,tn=null,Mo=0,Pr=0,ki=null,jo=-1,zo=0;function Xe(){return(de&6)!==0?Me():jo!==-1?jo:jo=Me()}function nn(e){return(e.mode&1)===0?1:(de&2)!==0&&We!==0?We&-We:Cf.transition!==null?(zo===0&&(zo=ia()),zo):(e=xe,e!==0||(e=window.event,e=e===void 0?16:ma(e.type)),e)}function Et(e,t,n,r){if(50<Pr)throw Pr=0,ki=null,Error(s(185));tr(e,n,r),((de&2)===0||e!==be)&&(e===be&&((de&2)===0&&(Ao|=n),Fe===4&&rn(e,We)),nt(e,r),n===1&&de===0&&(t.mode&1)===0&&(Vn=Me()+500,ao&&Yt()))}function nt(e,t){var n=e.callbackNode;Rc(e,t);var r=Hr(e,e===be?We:0);if(r===0)n!==null&&ra(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&ra(n),t===1)e.tag===0?Rf(mu.bind(null,e)):es(mu.bind(null,e)),Sf(function(){(de&6)===0&&Yt()}),n=null;else{switch(aa(r)){case 1:n=tl;break;case 4:n=oa;break;case 16:n=Dr;break;case 536870912:n=la;break;default:n=Dr}n=Eu(n,hu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function hu(e,t){if(jo=-1,zo=0,(de&6)!==0)throw Error(s(327));var n=e.callbackNode;if(qn()&&e.callbackNode!==n)return null;var r=Hr(e,e===be?We:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Io(e,r);else{t=r;var o=de;de|=2;var l=vu();(be!==e||We!==t)&&(Dt=null,Vn=Me()+500,wn(e,t));do try{$f();break}catch(u){gu(e,u)}while(!0);Ul(),_o.current=l,de=o,ze!==null?t=0:(be=null,We=0,t=Fe)}if(t!==0){if(t===2&&(o=nl(e),o!==0&&(r=o,t=Ei(e,o))),t===1)throw n=Ar,wn(e,0),rn(e,r),nt(e,Me()),n;if(t===6)rn(e,r);else{if(o=e.current.alternate,(r&30)===0&&!Wf(o)&&(t=Io(e,r),t===2&&(l=nl(e),l!==0&&(r=l,t=Ei(e,l))),t===1))throw n=Ar,wn(e,0),rn(e,r),nt(e,Me()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(s(345));case 2:Sn(e,tt,Dt);break;case 3:if(rn(e,r),(r&130023424)===r&&(t=Si+500-Me(),10<t)){if(Hr(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){Xe(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Al(Sn.bind(null,e,tt,Dt),t);break}Sn(e,tt,Dt);break;case 4:if(rn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var i=31-vt(r);l=1<<i,i=t[i],i>o&&(o=i),r&=~l}if(r=o,r=Me()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Hf(r/1960))-r,10<r){e.timeoutHandle=Al(Sn.bind(null,e,tt,Dt),r);break}Sn(e,tt,Dt);break;case 5:Sn(e,tt,Dt);break;default:throw Error(s(329))}}}return nt(e,Me()),e.callbackNode===n?hu.bind(null,e):null}function Ei(e,t){var n=Tr;return e.current.memoizedState.isDehydrated&&(wn(e,t).flags|=256),e=Io(e,t),e!==2&&(t=tt,tt=n,t!==null&&Ri(t)),e}function Ri(e){tt===null?tt=e:tt.push.apply(tt,e)}function Wf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],l=o.getSnapshot;o=o.value;try{if(!yt(l(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function rn(e,t){for(t&=~wi,t&=~Ao,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-vt(t),r=1<<n;e[n]=-1,t&=~r}}function mu(e){if((de&6)!==0)throw Error(s(327));qn();var t=Hr(e,0);if((t&1)===0)return nt(e,Me()),null;var n=Io(e,t);if(e.tag!==0&&n===2){var r=nl(e);r!==0&&(t=r,n=Ei(e,r))}if(n===1)throw n=Ar,wn(e,0),rn(e,t),nt(e,Me()),n;if(n===6)throw Error(s(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Sn(e,tt,Dt),nt(e,Me()),null}function Ci(e,t){var n=de;de|=1;try{return e(t)}finally{de=n,de===0&&(Vn=Me()+500,ao&&Yt())}}function yn(e){tn!==null&&tn.tag===0&&(de&6)===0&&qn();var t=de;de|=1;var n=pt.transition,r=xe;try{if(pt.transition=null,xe=1,e)return e()}finally{xe=r,pt.transition=n,de=t,(de&6)===0&&Yt()}}function Li(){st=$n.current,Ne($n)}function wn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,wf(n)),ze!==null)for(n=ze.return;n!==null;){var r=n;switch(Il(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&lo();break;case 3:Hn(),Ne(Je),Ne(Ve),Kl();break;case 5:Vl(r);break;case 4:Hn();break;case 13:Ne(Ae);break;case 19:Ne(Ae);break;case 10:Bl(r.type._context);break;case 22:case 23:Li()}n=n.return}if(be=e,ze=e=on(e.current,null),We=st=t,Fe=0,Ar=null,wi=Ao=vn=0,tt=Tr=null,hn!==null){for(t=0;t<hn.length;t++)if(n=hn[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,l=n.pending;if(l!==null){var i=l.next;l.next=o,r.next=i}n.pending=r}hn=null}return e}function gu(e,t){do{var n=ze;try{if(Ul(),yo.current=ko,wo){for(var r=Te.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}wo=!1}if(gn=0,De=Ie=Te=null,Er=!1,Rr=0,yi.current=null,n===null||n.return===null){Fe=1,Ar=t,ze=null;break}e:{var l=e,i=n.return,u=n,p=t;if(t=We,u.flags|=32768,p!==null&&typeof p=="object"&&typeof p.then=="function"){var x=p,P=u,M=P.tag;if((P.mode&1)===0&&(M===0||M===11||M===15)){var T=P.alternate;T?(P.updateQueue=T.updateQueue,P.memoizedState=T.memoizedState,P.lanes=T.lanes):(P.updateQueue=null,P.memoizedState=null)}var b=Bs(i);if(b!==null){b.flags&=-257,Hs(b,i,u,l,t),b.mode&1&&Us(l,x,t),t=b,p=x;var H=t.updateQueue;if(H===null){var G=new Set;G.add(p),t.updateQueue=G}else H.add(p);break e}else{if((t&1)===0){Us(l,x,t),Ni();break e}p=Error(s(426))}}else if(_e&&u.mode&1){var je=Bs(i);if(je!==null){(je.flags&65536)===0&&(je.flags|=256),Hs(je,i,u,l,t),Dl(Wn(p,u));break e}}l=p=Wn(p,u),Fe!==4&&(Fe=2),Tr===null?Tr=[l]:Tr.push(l),l=i;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var y=Ds(l,p,t);fs(l,y);break e;case 1:u=p;var h=l.type,w=l.stateNode;if((l.flags&128)===0&&(typeof h.getDerivedStateFromError=="function"||w!==null&&typeof w.componentDidCatch=="function"&&(en===null||!en.has(w)))){l.flags|=65536,t&=-t,l.lanes|=t;var z=bs(l,u,t);fs(l,z);break e}}l=l.return}while(l!==null)}wu(n)}catch($){t=$,ze===n&&n!==null&&(ze=n=n.return);continue}break}while(!0)}function vu(){var e=_o.current;return _o.current=ko,e===null?ko:e}function Ni(){(Fe===0||Fe===3||Fe===2)&&(Fe=4),be===null||(vn&268435455)===0&&(Ao&268435455)===0||rn(be,We)}function Io(e,t){var n=de;de|=2;var r=vu();(be!==e||We!==t)&&(Dt=null,wn(e,t));do try{Gf();break}catch(o){gu(e,o)}while(!0);if(Ul(),de=n,_o.current=r,ze!==null)throw Error(s(261));return be=null,We=0,Fe}function Gf(){for(;ze!==null;)yu(ze)}function $f(){for(;ze!==null&&!mc();)yu(ze)}function yu(e){var t=ku(e.alternate,e,st);e.memoizedProps=e.pendingProps,t===null?wu(e):ze=t,yi.current=null}function wu(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=Of(n,t,st),n!==null){ze=n;return}}else{if(n=Df(n,t),n!==null){n.flags&=32767,ze=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Fe=6,ze=null;return}}if(t=t.sibling,t!==null){ze=t;return}ze=t=e}while(t!==null);Fe===0&&(Fe=5)}function Sn(e,t,n){var r=xe,o=pt.transition;try{pt.transition=null,xe=1,Vf(e,t,n,r)}finally{pt.transition=o,xe=r}return null}function Vf(e,t,n,r){do qn();while(tn!==null);if((de&6)!==0)throw Error(s(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(s(177));e.callbackNode=null,e.callbackPriority=0;var l=n.lanes|n.childLanes;if(Cc(e,l),e===be&&(ze=be=null,We=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Po||(Po=!0,Eu(Dr,function(){return qn(),null})),l=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||l){l=pt.transition,pt.transition=null;var i=xe;xe=1;var u=de;de|=4,yi.current=null,Uf(e,n),uu(n,e),df(Nl),$r=!!Ll,Nl=Ll=null,e.current=n,Bf(n),gc(),de=u,xe=i,pt.transition=l}else e.current=n;if(Po&&(Po=!1,tn=e,Mo=o),l=e.pendingLanes,l===0&&(en=null),wc(n.stateNode),nt(e,Me()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(To)throw To=!1,e=xi,xi=null,e;return(Mo&1)!==0&&e.tag!==0&&qn(),l=e.pendingLanes,(l&1)!==0?e===ki?Pr++:(Pr=0,ki=e):Pr=0,Yt(),null}function qn(){if(tn!==null){var e=aa(Mo),t=pt.transition,n=xe;try{if(pt.transition=null,xe=16>e?16:e,tn===null)var r=!1;else{if(e=tn,tn=null,Mo=0,(de&6)!==0)throw Error(s(331));var o=de;for(de|=4,B=e.current;B!==null;){var l=B,i=l.child;if((B.flags&16)!==0){var u=l.deletions;if(u!==null){for(var p=0;p<u.length;p++){var x=u[p];for(B=x;B!==null;){var P=B;switch(P.tag){case 0:case 11:case 15:_r(8,P,l)}var M=P.child;if(M!==null)M.return=P,B=M;else for(;B!==null;){P=B;var T=P.sibling,b=P.return;if(ou(P),P===x){B=null;break}if(T!==null){T.return=b,B=T;break}B=b}}}var H=l.alternate;if(H!==null){var G=H.child;if(G!==null){H.child=null;do{var je=G.sibling;G.sibling=null,G=je}while(G!==null)}}B=l}}if((l.subtreeFlags&2064)!==0&&i!==null)i.return=l,B=i;else e:for(;B!==null;){if(l=B,(l.flags&2048)!==0)switch(l.tag){case 0:case 11:case 15:_r(9,l,l.return)}var y=l.sibling;if(y!==null){y.return=l.return,B=y;break e}B=l.return}}var h=e.current;for(B=h;B!==null;){i=B;var w=i.child;if((i.subtreeFlags&2064)!==0&&w!==null)w.return=i,B=w;else e:for(i=h;B!==null;){if(u=B,(u.flags&2048)!==0)try{switch(u.tag){case 0:case 11:case 15:No(9,u)}}catch($){Pe(u,u.return,$)}if(u===i){B=null;break e}var z=u.sibling;if(z!==null){z.return=u.return,B=z;break e}B=u.return}}if(de=o,Yt(),Lt&&typeof Lt.onPostCommitFiberRoot=="function")try{Lt.onPostCommitFiberRoot(br,e)}catch{}r=!0}return r}finally{xe=n,pt.transition=t}}return!1}function Su(e,t,n){t=Wn(n,t),t=Ds(e,t,1),e=Jt(e,t,1),t=Xe(),e!==null&&(tr(e,1,t),nt(e,t))}function Pe(e,t,n){if(e.tag===3)Su(e,e,n);else for(;t!==null;){if(t.tag===3){Su(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(en===null||!en.has(r))){e=Wn(n,e),e=bs(t,e,1),t=Jt(t,e,1),e=Xe(),t!==null&&(tr(t,1,e),nt(t,e));break}}t=t.return}}function qf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Xe(),e.pingedLanes|=e.suspendedLanes&n,be===e&&(We&n)===n&&(Fe===4||Fe===3&&(We&130023424)===We&&500>Me()-Si?wn(e,0):wi|=n),nt(e,t)}function xu(e,t){t===0&&((e.mode&1)===0?t=1:(t=Br,Br<<=1,(Br&130023424)===0&&(Br=4194304)));var n=Xe();e=It(e,t),e!==null&&(tr(e,t,n),nt(e,n))}function Kf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),xu(e,n)}function Qf(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(s(314))}r!==null&&r.delete(t),xu(e,n)}var ku;ku=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Je.current)et=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return et=!1,Ff(e,t,n);et=(e.flags&131072)!==0}else et=!1,_e&&(t.flags&1048576)!==0&&ts(t,uo,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Co(e,t),e=t.pendingProps;var o=In(t,Ve.current);Bn(t,n),o=Xl(null,t,r,e,o,n);var l=Jl();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ze(r)?(l=!0,io(t)):l=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Gl(t),o.updater=Eo,t.stateNode=o,o._reactInternals=t,oi(t,r,e,n),t=si(null,t,r,!0,l,n)):(t.tag=0,_e&&l&&zl(t),Ye(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Co(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=Xf(r),e=St(r,e),o){case 0:t=ai(null,t,r,e,n);break e;case 1:t=Ks(null,t,r,e,n);break e;case 11:t=Ws(null,t,r,e,n);break e;case 14:t=Gs(null,t,r,St(r.type,e),n);break e}throw Error(s(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:St(r,o),ai(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:St(r,o),Ks(e,t,r,o,n);case 3:e:{if(Qs(t),e===null)throw Error(s(387));r=t.pendingProps,l=t.memoizedState,o=l.element,cs(e,t),go(t,r,null,n);var i=t.memoizedState;if(r=i.element,l.isDehydrated)if(l={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){o=Wn(Error(s(423)),t),t=Ys(e,t,r,n,o);break e}else if(r!==o){o=Wn(Error(s(424)),t),t=Ys(e,t,r,n,o);break e}else for(at=qt(t.stateNode.containerInfo.firstChild),it=t,_e=!0,wt=null,n=ss(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Dn(),r===o){t=Ot(e,t,n);break e}Ye(e,t,r,n)}t=t.child}return t;case 5:return ps(t),e===null&&Ol(t),r=t.type,o=t.pendingProps,l=e!==null?e.memoizedProps:null,i=o.children,_l(r,o)?i=null:l!==null&&_l(r,l)&&(t.flags|=32),qs(e,t),Ye(e,t,i,n),t.child;case 6:return e===null&&Ol(t),null;case 13:return Xs(e,t,n);case 4:return $l(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=bn(t,null,r,n):Ye(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:St(r,o),Ws(e,t,r,o,n);case 7:return Ye(e,t,t.pendingProps,n),t.child;case 8:return Ye(e,t,t.pendingProps.children,n),t.child;case 12:return Ye(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,l=t.memoizedProps,i=o.value,Re(po,r._currentValue),r._currentValue=i,l!==null)if(yt(l.value,i)){if(l.children===o.children&&!Je.current){t=Ot(e,t,n);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var u=l.dependencies;if(u!==null){i=l.child;for(var p=u.firstContext;p!==null;){if(p.context===r){if(l.tag===1){p=Ft(-1,n&-n),p.tag=2;var x=l.updateQueue;if(x!==null){x=x.shared;var P=x.pending;P===null?p.next=p:(p.next=P.next,P.next=p),x.pending=p}}l.lanes|=n,p=l.alternate,p!==null&&(p.lanes|=n),Hl(l.return,n,t),u.lanes|=n;break}p=p.next}}else if(l.tag===10)i=l.type===t.type?null:l.child;else if(l.tag===18){if(i=l.return,i===null)throw Error(s(341));i.lanes|=n,u=i.alternate,u!==null&&(u.lanes|=n),Hl(i,n,t),i=l.sibling}else i=l.child;if(i!==null)i.return=l;else for(i=l;i!==null;){if(i===t){i=null;break}if(l=i.sibling,l!==null){l.return=i.return,i=l;break}i=i.return}l=i}Ye(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,Bn(t,n),o=ft(o),r=r(o),t.flags|=1,Ye(e,t,r,n),t.child;case 14:return r=t.type,o=St(r,t.pendingProps),o=St(r.type,o),Gs(e,t,r,o,n);case 15:return $s(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:St(r,o),Co(e,t),t.tag=1,Ze(r)?(e=!0,io(t)):e=!1,Bn(t,n),Fs(t,r,o),oi(t,r,o,n),si(null,t,r,!0,e,n);case 19:return Zs(e,t,n);case 22:return Vs(e,t,n)}throw Error(s(156,t.tag))};function Eu(e,t){return na(e,t)}function Yf(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ht(e,t,n,r){return new Yf(e,t,n,r)}function _i(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Xf(e){if(typeof e=="function")return _i(e)?1:0;if(e!=null){if(e=e.$$typeof,e===se)return 11;if(e===ce)return 14}return 2}function on(e,t){var n=e.alternate;return n===null?(n=ht(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Fo(e,t,n,r,o,l){var i=2;if(r=e,typeof e=="function")_i(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case oe:return xn(n.children,o,l,t);case V:i=8,o|=8;break;case le:return e=ht(12,n,t,o|2),e.elementType=le,e.lanes=l,e;case ne:return e=ht(13,n,t,o),e.elementType=ne,e.lanes=l,e;case ve:return e=ht(19,n,t,o),e.elementType=ve,e.lanes=l,e;case ie:return Oo(n,o,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case pe:i=10;break e;case ge:i=9;break e;case se:i=11;break e;case ce:i=14;break e;case ue:i=16,r=null;break e}throw Error(s(130,e==null?e:typeof e,""))}return t=ht(i,n,t,o),t.elementType=e,t.type=r,t.lanes=l,t}function xn(e,t,n,r){return e=ht(7,e,r,t),e.lanes=n,e}function Oo(e,t,n,r){return e=ht(22,e,r,t),e.elementType=ie,e.lanes=n,e.stateNode={isHidden:!1},e}function Ai(e,t,n){return e=ht(6,e,null,t),e.lanes=n,e}function Ti(e,t,n){return t=ht(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Jf(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=rl(0),this.expirationTimes=rl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rl(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Pi(e,t,n,r,o,l,i,u,p){return e=new Jf(e,t,n,u,p),t===1?(t=1,l===!0&&(t|=8)):t=0,l=ht(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Gl(l),e}function Zf(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ee,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Ru(e){if(!e)return Qt;e=e._reactInternals;e:{if(un(e)!==e||e.tag!==1)throw Error(s(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ze(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(s(171))}if(e.tag===1){var n=e.type;if(Ze(n))return Ja(e,n,t)}return t}function Cu(e,t,n,r,o,l,i,u,p){return e=Pi(n,r,!0,e,o,l,i,u,p),e.context=Ru(null),n=e.current,r=Xe(),o=nn(n),l=Ft(r,o),l.callback=t??null,Jt(n,l,o),e.current.lanes=o,tr(e,o,r),nt(e,r),e}function Do(e,t,n,r){var o=t.current,l=Xe(),i=nn(o);return n=Ru(n),t.context===null?t.context=n:t.pendingContext=n,t=Ft(l,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Jt(o,t,i),e!==null&&(Et(e,o,i,l),mo(e,o,i)),i}function bo(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Lu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Mi(e,t){Lu(e,t),(e=e.alternate)&&Lu(e,t)}function ed(){return null}var Nu=typeof reportError=="function"?reportError:function(e){console.error(e)};function ji(e){this._internalRoot=e}Uo.prototype.render=ji.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));Do(e,t,null,null)},Uo.prototype.unmount=ji.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;yn(function(){Do(null,e,null,null)}),t[Pt]=null}};function Uo(e){this._internalRoot=e}Uo.prototype.unstable_scheduleHydration=function(e){if(e){var t=ca();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Gt.length&&t!==0&&t<Gt[n].priority;n++);Gt.splice(n,0,e),n===0&&pa(e)}};function zi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Bo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function _u(){}function td(e,t,n,r,o){if(o){if(typeof r=="function"){var l=r;r=function(){var x=bo(i);l.call(x)}}var i=Cu(t,r,e,0,null,!1,!1,"",_u);return e._reactRootContainer=i,e[Pt]=i.current,mr(e.nodeType===8?e.parentNode:e),yn(),i}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var u=r;r=function(){var x=bo(p);u.call(x)}}var p=Pi(e,0,!1,null,null,!1,!1,"",_u);return e._reactRootContainer=p,e[Pt]=p.current,mr(e.nodeType===8?e.parentNode:e),yn(function(){Do(t,p,n,r)}),p}function Ho(e,t,n,r,o){var l=n._reactRootContainer;if(l){var i=l;if(typeof o=="function"){var u=o;o=function(){var p=bo(i);u.call(p)}}Do(t,i,e,o)}else i=td(n,t,e,o,r);return bo(i)}sa=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=er(t.pendingLanes);n!==0&&(ol(t,n|1),nt(t,Me()),(de&6)===0&&(Vn=Me()+500,Yt()))}break;case 13:yn(function(){var r=It(e,1);if(r!==null){var o=Xe();Et(r,e,1,o)}}),Mi(e,1)}},ll=function(e){if(e.tag===13){var t=It(e,134217728);if(t!==null){var n=Xe();Et(t,e,134217728,n)}Mi(e,134217728)}},ua=function(e){if(e.tag===13){var t=nn(e),n=It(e,t);if(n!==null){var r=Xe();Et(n,e,t,r)}Mi(e,t)}},ca=function(){return xe},fa=function(e,t){var n=xe;try{return xe=e,t()}finally{xe=n}},Xo=function(e,t,n){switch(t){case"input":if(Rt(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=oo(r);if(!o)throw Error(s(90));K(r),Rt(r,o)}}}break;case"textarea":Kn(e,n);break;case"select":t=n.value,t!=null&&Ct(e,!!n.multiple,t,!1)}},Qi=Ci,Yi=yn;var nd={usingClientEntryPoint:!1,Events:[yr,jn,oo,qi,Ki,Ci]},Mr={findFiberByHostInstance:cn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},rd={bundleType:Mr.bundleType,version:Mr.version,rendererPackageName:Mr.rendererPackageName,rendererConfig:Mr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:te.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=ea(e),e===null?null:e.stateNode},findFiberByHostInstance:Mr.findFiberByHostInstance||ed,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wo.isDisabled&&Wo.supportsFiber)try{br=Wo.inject(rd),Lt=Wo}catch{}}return rt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=nd,rt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!zi(t))throw Error(s(200));return Zf(e,t,null,n)},rt.createRoot=function(e,t){if(!zi(e))throw Error(s(299));var n=!1,r="",o=Nu;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Pi(e,1,!1,null,null,n,!1,r,o),e[Pt]=t.current,mr(e.nodeType===8?e.parentNode:e),new ji(t)},rt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=ea(t),e=e===null?null:e.stateNode,e},rt.flushSync=function(e){return yn(e)},rt.hydrate=function(e,t,n){if(!Bo(t))throw Error(s(200));return Ho(null,e,t,!0,n)},rt.hydrateRoot=function(e,t,n){if(!zi(e))throw Error(s(405));var r=n!=null&&n.hydratedSources||null,o=!1,l="",i=Nu;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=Cu(t,null,e,1,n??null,o,!1,l,i),e[Pt]=t.current,mr(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new Uo(t)},rt.render=function(e,t,n){if(!Bo(t))throw Error(s(200));return Ho(null,e,t,!1,n)},rt.unmountComponentAtNode=function(e){if(!Bo(e))throw Error(s(40));return e._reactRootContainer?(yn(function(){Ho(null,null,e,!1,function(){e._reactRootContainer=null,e[Pt]=null})}),!0):!1},rt.unstable_batchedUpdates=Ci,rt.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Bo(n))throw Error(s(200));if(e==null||e._reactInternals===void 0)throw Error(s(38));return Ho(e,t,n,!1,r)},rt.version="18.3.1-next-f1338f8080-20240426",rt}var Fu;function pd(){if(Fu)return Oi.exports;Fu=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(m){console.error(m)}}return a(),Oi.exports=dd(),Oi.exports}var Ou;function hd(){if(Ou)return Go;Ou=1;var a=pd();return Go.createRoot=a.createRoot,Go.hydrateRoot=a.hydrateRoot,Go}var md=hd();async function gd(){try{const a=await fetch("menu.json",{cache:"no-store"});if(!a.ok)throw new Error(`HTTP ${a.status}`);return $o(await a.json())}catch{}try{const a=await fetch("config.xml",{cache:"no-store"});if(!a.ok)throw new Error(`HTTP ${a.status}`);return $o(vd(await a.text()))}catch{}try{return $o(JSON.parse(`{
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
`))}catch(a){throw console.error("[config] geen configuratie beschikbaar",a),a}}const Be=(a,m)=>{const s=parseFloat(a);return Number.isFinite(s)?s:m};function $o(a){const m=a&&typeof a=="object"?a:{},s={};m.__help&&(s.__help=String(m.__help)),s.profiles={};for(const[f,v]of Object.entries(m.profiles||{}))s.profiles[f]={id:f,layout:v.layout||"auto",textScale:Be(v.textScale,1),fontFamily:String(v.fontFamily||"Poppins"),rotationSeconds:Be(v.rotationSeconds??v.rotation,0),background:v.background||"smoke",bgSpeed:Be(v.bgSpeed,1),bgGain:Be(v.bgGain,1),showIllustration:v.showIllustration!==!1&&v.illustrations!=="no",showMenuButton:v.showMenuButton!==!1,menuButtonLabel:String(v.menuButtonLabel||""),menuButtonColor:String(v.menuButtonColor||"neon"),menuButtonSize:Be(v.menuButtonSize,1.5),qrScale:Be(v.qrScale,1),qrTitle:String(v.qrTitle||""),footerTextScale:Be(v.footerTextScale,1),showProductInfo:v.showProductInfo!==!1,menuFx:v.menuFx!==!1,liquidGlass:v.liquidGlass!==!1,perfMode:["full","balanced","light"].includes(v.perfMode)?v.perfMode:"balanced",fxGlow:Be(v.fxGlow,1),smokeIntensity:Be(v.smokeIntensity,1),calm:!!v.calm,clouds:["off","band","full"].includes(v.clouds)?v.clouds:"off",cloudSpeed:Be(v.cloudSpeed,1),cloudDensity:Be(v.cloudDensity,1),cloudTint:String(v.cloudTint||"#8fe07a"),theme:v.theme==="kerst"?"kerst":"dark",xmasWeight:Be(v.xmasWeight,1),hueShift:Be(v.hueShift,0),saturation:Be(v.saturation,1)};if(Object.keys(s.profiles).length||(s.profiles.ipad={id:"ipad",layout:"auto",textScale:1,rotationSeconds:20,background:"smoke",bgSpeed:1,bgGain:1,showIllustration:!0}),s.legend={strains:(m.legend&&m.legend.strains?m.legend.strains:[]).map(f=>({name:String(f.name||""),color:String(f.color||"grn"),text:String(f.text||"")})),note:String(m.legend&&m.legend.note||"")},s.illustrations={weed:String(m.illustrations&&m.illustrations.weed||""),drinks:String(m.illustrations&&m.illustrations.drinks||""),qr:String(m.illustrations&&m.illustrations.qr||""),qrText:String(m.illustrations&&m.illustrations.qrText||"")},s.cards=(Array.isArray(m.cards)?m.cards:[]).map((f,v)=>{const E={id:String(f.id||`kaart${v+1}`),label:String(f.label||"Kaart"),type:f.type==="drinks"?"drinks":"weed",legend:!!f.legend,headerLayout:f.headerLayout==="centered"?"centered":"default",colWidths:Array.isArray(f.colWidths)&&f.colWidths.length===3?f.colWidths.map(k=>Math.min(3,Math.max(.4,Be(k,1)))):[1,1,1],sections:(Array.isArray(f.sections)?f.sections:[]).map(k=>({name:String(k.name||""),unit:String(k.unit||""),col:Math.min(3,Math.max(1,Math.round(Be(k.col,1)))),fontSize:Be(k.fontSize,1),weights:(Array.isArray(k.weights)?k.weights:[]).map(C=>Be(C,0)).filter(C=>C>0).filter((C,_,L)=>L.indexOf(C)===_).sort((C,_)=>C-_),items:(Array.isArray(k.items)?k.items:[]).map(C=>({name:String(C.name||""),price:C.price!=null?String(C.price):"",dot:C.dot?String(C.dot):"",sub:C.sub?String(C.sub):"",trophy:!!C.trophy,flag:C.flag?String(C.flag):"",group:!!C.group}))}))};if(f&&typeof f=="object"&&"footer"in f){const k=f.footer&&typeof f.footer=="object"?f.footer.socials:null;E.footer={socials:(Array.isArray(k)?k:[]).map(C=>({icon:String(C.icon||"instagram"),l1:String(C.l1??C.line1??""),l2:String(C.l2??C.line2??"")}))}}return E}),!s.cards.length)throw new Error("geen kaarten gevonden in de configuratie");return s.footer={socials:(m.footer&&m.footer.socials?m.footer.socials:[]).map(f=>({icon:String(f.icon||"instagram"),l1:String(f.l1??f.line1??""),l2:String(f.l2??f.line2??"")}))},s}function vd(a){const m=new DOMParser().parseFromString(a,"application/xml");if(m.querySelector("parsererror"))throw new Error("config.xml: parsefout");const s=(N,R=m)=>Array.from(R.querySelectorAll(N)),f=(N,R,A="")=>N.getAttribute(R)??A,v={};for(const N of s("profiles > profile"))v[f(N,"id")]={id:f(N,"id"),layout:f(N,"layout","auto"),textScale:parseFloat(f(N,"textScale","1"))||1,rotationSeconds:parseFloat(f(N,"rotation","0"))||0,background:f(N,"background","smoke"),bgSpeed:parseFloat(f(N,"bgSpeed","1"))||1,bgGain:parseFloat(f(N,"bgGain","1"))||1,showIllustration:f(N,"illustrations","yes")!=="no"};const E=m.querySelector("legend"),k={strains:E?s("strain",E).map(N=>({name:f(N,"name"),color:f(N,"color"),text:N.textContent.trim()})):[],note:E?.querySelector("note")?.textContent.trim()||""},C=m.querySelector("illustrations"),_={weed:C?.getAttribute("weed")||"",drinks:C?.getAttribute("drinks")||""},L=s("cards > card").map(N=>({id:f(N,"id","card"),label:f(N,"label","Kaart"),type:f(N,"type","weed"),legend:f(N,"legend")==="yes",sections:s("section",N).map(R=>({name:f(R,"name"),unit:f(R,"unit"),col:parseInt(f(R,"col","1"),10)||1,weights:(f(R,"weights")||"").split(/[, ]+/).map(A=>parseFloat(A)).filter(A=>Number.isFinite(A)&&A>0),items:s("item",R).map(A=>({name:f(A,"name"),price:f(A,"price"),dot:f(A,"dot"),sub:f(A,"sub"),trophy:A.hasAttribute("trophy"),flag:f(A,"flag"),group:A.hasAttribute("group")}))}))})),c={socials:s("footer > social").map(N=>({icon:f(N,"icon","instagram"),l1:f(N,"line1"),l2:f(N,"line2")}))};if(!L.length||!Object.keys(v).length)throw new Error("config.xml: leeg of ongeldig");return $o({profiles:v,legend:k,illustrations:_,cards:L,footer:c})}const yd=["tv","ipad","mobiel"];function wd(){const a=window.innerWidth,m=window.innerHeight,s=a/Math.max(1,m),f=window.matchMedia("(pointer: coarse)").matches;return!xd()&&s>1.35&&a>=Sd?"tv":f&&Math.min(a,m)<=560?"mobiel":"ipad"}const Sd=1500,xd=()=>window.matchMedia("(pointer: fine)").matches||window.matchMedia("(hover: hover)").matches;function kd(){try{const a=new URLSearchParams(window.location.search).get("device");if(a&&yd.includes(a))return a}catch{}return wd()}function Ed(a,m){return a!=="auto"?a:m>1.05?"poster":"portrait"}function Du(a=new Date){const m=a.getMonth()+1;return m===12||m===1&&a.getDate()===1}const bu={full:{mode:"full",maxFps:0,bgDpr:1.5,bgMaxW:2200,smokeDpr:.85,glassResolution:1.6,glassEveryNth:1,heavyCss:!0},balanced:{mode:"balanced",maxFps:45,bgDpr:1.25,bgMaxW:1600,smokeDpr:.68,glassResolution:1.25,glassEveryNth:2,heavyCss:!0},light:{mode:"light",maxFps:28,bgDpr:1,bgMaxW:1280,smokeDpr:.5,glassResolution:1,glassEveryNth:3,heavyCss:!1}};function Uu(a){return bu[a]||bu.balanced}function zr(a){if(!a||a<=0)return()=>!0;const m=1e3/a-1.5;let s=-1e9;return f=>f-s<m?!1:(s=f,!0)}const Rd=`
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
`;function Bu(a,m,s){const f=a.createShader(m);return f?(a.shaderSource(f,s),a.compileShader(f),a.getShaderParameter(f,a.COMPILE_STATUS)?{sh:f,log:""}:{sh:null,log:a.getShaderInfoLog(f)||`glError ${a.getError()}`}):{sh:null,log:"createShader gaf null (context weg?)"}}function Ld(a){const m=[["webgl",{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}],["webgl",{}],["experimental-webgl",{}]];for(const[s,f]of m){let v=null;try{v=a.getContext(s,f)}catch{}if(v&&!v.isContextLost())return v}return null}function Nd({mode:a=0,speed:m=1,gain:s=1,perf:f}){const[v,E]=O.useState(0),k=O.useRef(null),C=O.useRef(0),_=O.useRef({mode:a,speed:m,gain:s,perf:f});return _.current={mode:a,speed:m,gain:s,perf:f},O.useEffect(()=>{const L=k.current;if(!L)return;const c=Ld(L);if(!c){C.current<4?(C.current+=1,console.warn(`[bg] WebGL-context onbruikbaar — retry ${C.current}/4`),E(F=>F+1)):console.warn("[bg] geen werkende WebGL — val terug op de stille CSS-achtergrond");return}C.current=0;const N=Bu(c,c.VERTEX_SHADER,Rd),R=Bu(c,c.FRAGMENT_SHADER,Cd);if(!N.sh||!R.sh){console.error("[bg] shader-feil:",R.log||N.log),L.style.display="none";return}const A=c.createProgram();if(c.attachShader(A,N.sh),c.attachShader(A,R.sh),c.linkProgram(A),!c.getProgramParameter(A,c.LINK_STATUS)){console.error("[bg] link:",c.getProgramInfoLog(A)),L.style.display="none";return}c.useProgram(A);const X=c.createBuffer();c.bindBuffer(c.ARRAY_BUFFER,X),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),c.STATIC_DRAW);const W=c.getAttribLocation(A,"a_pos");c.enableVertexAttribArray(W),c.vertexAttribPointer(W,2,c.FLOAT,!1,0,0);const J=c.getUniformLocation(A,"uRes"),Ce=c.getUniformLocation(A,"uTime"),ke=c.getUniformLocation(A,"uMode"),D=c.getUniformLocation(A,"uSpeed"),te=c.getUniformLocation(A,"uGain");function ye(){const F=_.current.perf||{},j=Math.min(window.devicePixelRatio||1,F.bgDpr??1.25),d=F.bgMaxW??1600;let S=window.innerWidth*j,U=window.innerHeight*j;S>d&&(U*=d/S,S=d),L.width=Math.round(S),L.height=Math.round(U),c.viewport(0,0,L.width,L.height)}ye();const ee=window.matchMedia("(prefers-reduced-motion: reduce)").matches,oe=performance.now();let V=_.current.mode,le=_.current.speed,pe=_.current.gain,ge=0;const se=zr((_.current.perf||{}).maxFps??45);function ne(F){V+=(_.current.mode-V)*.05,le+=(_.current.speed-le)*.05,pe+=(_.current.gain-pe)*.05,c.uniform2f(J,L.width,L.height),c.uniform1f(Ce,(F-oe)/1e3),c.uniform1f(ke,V),c.uniform1f(D,le),c.uniform1f(te,pe),c.drawArrays(c.TRIANGLES,0,3)}const ve=F=>{se(F)&&ne(F),ge=requestAnimationFrame(ve)};ee?ne(oe):ge=requestAnimationFrame(ve);const ce=F=>{F.preventDefault(),cancelAnimationFrame(ge),ge=0,console.warn("[bg] WebGL-context verbroken — wacht op herstel")},ue=()=>{console.info("[bg] WebGL-hersteld — verse canvas opbouwen"),E(F=>F+1)};L.addEventListener("webglcontextlost",ce),L.addEventListener("webglcontextrestored",ue);const ie=()=>{ye(),ee&&ne(performance.now())},I=()=>{document.hidden?(cancelAnimationFrame(ge),ge=0):!ee&&!ge&&(ge=requestAnimationFrame(ve))};return window.addEventListener("resize",ie),document.addEventListener("visibilitychange",I),()=>{cancelAnimationFrame(ge),window.removeEventListener("resize",ie),document.removeEventListener("visibilitychange",I),L.removeEventListener("webglcontextlost",ce),L.removeEventListener("webglcontextrestored",ue),c.isContextLost()||(c.deleteBuffer(X),c.deleteShader(N.sh),c.deleteShader(R.sh),c.deleteProgram(A),c.getExtension("WEBGL_lose_context")?.loseContext())}},[v]),g.jsx("canvas",{ref:k,className:"bg-canvas","aria-hidden":"true"},v)}const _d="attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }",Ad=`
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
`;function Hu(a,m,s){const f=a.createShader(m);return f?(a.shaderSource(f,s),a.compileShader(f),a.getShaderParameter(f,a.COMPILE_STATUS)?f:(console.warn("[clouds] shader:",a.getShaderInfoLog(f)),null)):null}function Td(a){const m=[["webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!1,depth:!1,stencil:!1}],["webgl",{alpha:!0}],["experimental-webgl",{alpha:!0}]];for(const[s,f]of m){let v=null;try{v=a.getContext(s,f)}catch{}if(v&&!v.isContextLost())return v}return null}const Pd=a=>{const m=String(a||"#8fe07a").replace("#",""),s=m.length===3?m.split("").map(v=>v+v).join(""):m,f=parseInt(s.slice(0,6)||"8fe07a",16);return[(f>>16&255)/255,(f>>8&255)/255,(f&255)/255]};function Md({mode:a="band",speed:m=1,density:s=1,tint:f="#8fe07a",calm:v=!1,perf:E}){const k=O.useRef(null),[C,_]=O.useState(0),L=O.useRef(0),c=O.useRef({speed:m,density:s,tint:f,calm:v,mode:a,perf:E});return c.current={speed:m,density:s,tint:f,calm:v,mode:a,perf:E},O.useEffect(()=>{const N=k.current;if(!N)return;const R=Td(N);if(!R){L.current<3&&(L.current+=1,_(d=>d+1));return}L.current=0;const A=Hu(R,R.VERTEX_SHADER,_d),X=Hu(R,R.FRAGMENT_SHADER,Ad);if(!A||!X)return;const W=R.createProgram();if(R.attachShader(W,A),R.attachShader(W,X),R.linkProgram(W),!R.getProgramParameter(W,R.LINK_STATUS)){console.warn("[clouds] link:",R.getProgramInfoLog(W));return}R.useProgram(W);const J=R.createBuffer();R.bindBuffer(R.ARRAY_BUFFER,J),R.bufferData(R.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),R.STATIC_DRAW);const Ce=R.getAttribLocation(W,"a_pos");R.enableVertexAttribArray(Ce),R.vertexAttribPointer(Ce,2,R.FLOAT,!1,0,0);const ke=R.getUniformLocation(W,"uRes"),D=R.getUniformLocation(W,"uTime"),te=R.getUniformLocation(W,"uSpeed"),ye=R.getUniformLocation(W,"uDensity"),ee=R.getUniformLocation(W,"uBand"),oe=R.getUniformLocation(W,"uTint"),V=()=>{const d=Math.min(window.devicePixelRatio||1,1.5),S=2e3;let U=window.innerWidth*d,q=window.innerHeight*d;U>S&&(q*=S/U,U=S),N.width=Math.max(2,Math.round(U)),N.height=Math.max(2,Math.round(q)),R.viewport(0,0,N.width,N.height)};V();const le=window.matchMedia("(prefers-reduced-motion: reduce)").matches||v,pe=performance.now();let ge=c.current.speed,se=c.current.density,ne=0;const ve=zr((c.current.perf||{}).maxFps??45),ce=d=>{ge+=(c.current.speed-ge)*.05,se+=(c.current.density-se)*.05;const[S,U,q]=Pd(c.current.tint);R.uniform2f(ke,N.width,N.height),R.uniform1f(D,le?30:(d-pe)/1e3),R.uniform1f(te,Math.max(0,ge)),R.uniform1f(ye,Math.max(0,se)),R.uniform1f(ee,c.current.mode==="band"?1:0),R.uniform3f(oe,S,U,q),R.drawArrays(R.TRIANGLES,0,3)},ue=d=>{ve(d)&&ce(d),ne=requestAnimationFrame(ue)};le?ce(pe):ne=requestAnimationFrame(ue);const ie=d=>{d.preventDefault(),cancelAnimationFrame(ne),ne=0},I=()=>_(d=>d+1);N.addEventListener("webglcontextlost",ie),N.addEventListener("webglcontextrestored",I);const F=()=>{V(),le&&ce(performance.now())},j=()=>{document.hidden?(cancelAnimationFrame(ne),ne=0):!le&&!ne&&(ne=requestAnimationFrame(ue))};return window.addEventListener("resize",F),document.addEventListener("visibilitychange",j),()=>{cancelAnimationFrame(ne),window.removeEventListener("resize",F),document.removeEventListener("visibilitychange",j),N.removeEventListener("webglcontextlost",ie),N.removeEventListener("webglcontextrestored",I),R.isContextLost()||(R.deleteBuffer(J),R.deleteShader(A),R.deleteShader(X),R.deleteProgram(W))}},[C]),g.jsx("canvas",{ref:k,className:`clouds-canvas ${a==="band"?"band":"full"}`,"aria-hidden":"true"},C)}const jd="attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }",zd=`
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
`;function Wu(a,m,s){const f=a.createShader(m);return f?(a.shaderSource(f,s),a.compileShader(f),a.getShaderParameter(f,a.COMPILE_STATUS)?f:(console.warn("[kerst] shader:",a.getShaderInfoLog(f)),null)):null}function Id(a){const m=[["webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!1,depth:!1,stencil:!1}],["webgl",{alpha:!0}],["experimental-webgl",{alpha:!0}]];for(const[s,f]of m){let v=null;try{v=a.getContext(s,f)}catch{}if(v&&!v.isContextLost())return v}return null}const Gu=12;function Fd({active:a=!1,calm:m=!1,weight:s=1,perf:f}){const v=O.useRef(null),[E,k]=O.useState(0),C=O.useRef(0),_=O.useRef({calm:m,weight:s,perf:f});return _.current={calm:m,weight:s,perf:f},O.useEffect(()=>{if(!a)return;const L=v.current;if(!L)return;const c=Id(L);if(!c){C.current<3&&(C.current+=1,k(j=>j+1));return}C.current=0;const N=Wu(c,c.VERTEX_SHADER,jd),R=Wu(c,c.FRAGMENT_SHADER,zd);if(!N||!R)return;const A=c.createProgram();if(c.attachShader(A,N),c.attachShader(A,R),c.linkProgram(A),!c.getProgramParameter(A,c.LINK_STATUS)){console.warn("[kerst] link:",c.getProgramInfoLog(A));return}c.useProgram(A);const X=c.createBuffer();c.bindBuffer(c.ARRAY_BUFFER,X),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),c.STATIC_DRAW);const W=c.getAttribLocation(A,"a_pos");c.enableVertexAttribArray(W),c.vertexAttribPointer(W,2,c.FLOAT,!1,0,0);const J=c.getUniformLocation(A,"uRes"),Ce=c.getUniformLocation(A,"uTime"),ke=c.getUniformLocation(A,"uCount"),D=c.getUniformLocation(A,"uRects[0]"),te=c.getUniformLocation(A,"uCalm"),ye=c.getUniformLocation(A,"uWeight"),ee=new Float32Array(Gu*4);let oe=0,V=1;const le=()=>{const j=document.querySelectorAll(".board .sec");oe=Math.min(j.length,Gu);const d=window.innerHeight;for(let S=0;S<oe;S++){const U=j[S].getBoundingClientRect();ee[S*4+0]=U.left*V,ee[S*4+1]=(d-U.bottom)*V,ee[S*4+2]=Math.max(0,U.width*V),ee[S*4+3]=Math.max(0,U.height*V)}},pe=()=>{V=Math.min(window.devicePixelRatio||1,1.5),L.width=Math.max(1,Math.round(window.innerWidth*V)),L.height=Math.max(1,Math.round(window.innerHeight*V)),c.viewport(0,0,L.width,L.height),le()};pe();const ge=performance.now();let se=0;const ne=zr((_.current.perf||{}).maxFps??45),ve=j=>{c.uniform2f(J,L.width,L.height),c.uniform1f(Ce,(j-ge)/1e3),c.uniform1f(ke,oe),c.uniform4fv(D,ee),c.uniform1f(te,_.current.calm?1:0),c.uniform1f(ye,_.current.weight??1),c.drawArrays(c.TRIANGLES,0,3)},ce=j=>{ne(j)&&ve(j),se=requestAnimationFrame(ce)};se=requestAnimationFrame(ce);const ue=setInterval(le,350),ie=j=>{j.preventDefault(),cancelAnimationFrame(se),se=0},I=()=>k(j=>j+1),F=()=>{document.hidden?(cancelAnimationFrame(se),se=0):se||(se=requestAnimationFrame(ce))};return L.addEventListener("webglcontextlost",ie),L.addEventListener("webglcontextrestored",I),window.addEventListener("resize",pe),document.addEventListener("scroll",le,!0),document.addEventListener("visibilitychange",F),()=>{cancelAnimationFrame(se),clearInterval(ue),window.removeEventListener("resize",pe),document.removeEventListener("scroll",le,!0),document.removeEventListener("visibilitychange",F),L.removeEventListener("webglcontextlost",ie),L.removeEventListener("webglcontextrestored",I),c.isContextLost()||(c.deleteBuffer(X),c.deleteShader(N),c.deleteShader(R),c.deleteProgram(A))}},[E,a]),a?g.jsx("canvas",{ref:v,className:"xmas-canvas","aria-hidden":"true"},E):null}const Od=`
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`,Dd=`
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
`;function $u(a,m,s){const f=a.createShader(m);return f?(a.shaderSource(f,s),a.compileShader(f),a.getShaderParameter(f,a.COMPILE_STATUS)?{sh:f,log:""}:{sh:null,log:a.getShaderInfoLog(f)||`glError ${a.getError()}`}):{sh:null,log:"createShader gaf null"}}function bd(a){const m=[["webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}],["webgl",{alpha:!0}],["experimental-webgl",{alpha:!0}]];for(const[s,f]of m){let v=null;try{v=a.getContext(s,f)}catch{}if(v&&!v.isContextLost())return v}return null}function Ud({glow:a=1,calm:m=!1,perf:s}){const[f,v]=O.useState(0),E=O.useRef(null),k=O.useRef(0),C=O.useRef({glow:a,calm:m,perf:s});C.current={glow:a,calm:m,perf:s},O.useEffect(()=>{const L=E.current;if(!L)return;const c=bd(L);if(!c){k.current<4?(k.current+=1,v(S=>S+1)):console.warn("[fx] geen WebGL — kaartlaag overgeslagen");return}k.current=0;const N=$u(c,c.VERTEX_SHADER,Od),R=$u(c,c.FRAGMENT_SHADER,Dd);if(!N.sh||!R.sh){console.error("[fx] shader-feil:",R.log||N.log),L.style.display="none";return}const A=c.createProgram();if(c.attachShader(A,N.sh),c.attachShader(A,R.sh),c.linkProgram(A),!c.getProgramParameter(A,c.LINK_STATUS)){console.error("[fx] link:",c.getProgramInfoLog(A)),L.style.display="none";return}c.useProgram(A);const X=c.createBuffer();c.bindBuffer(c.ARRAY_BUFFER,X),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),c.STATIC_DRAW);const W=c.getAttribLocation(A,"a_pos");c.enableVertexAttribArray(W),c.vertexAttribPointer(W,2,c.FLOAT,!1,0,0);const J=c.getUniformLocation(A,"uRes"),Ce=c.getUniformLocation(A,"uTime"),ke=c.getUniformLocation(A,"uGlow"),D=c.getUniformLocation(A,"uCount"),te=c.getUniformLocation(A,"uRects[0]"),ye=8,ee=new Float32Array(ye*4);let oe=0,V=1;const le=()=>{const S=C.current.perf||{};V=Math.min(window.devicePixelRatio||1,1.5)*(S.smokeDpr??.68),L.width=Math.max(1,Math.round(window.innerWidth*V)),L.height=Math.max(1,Math.round(window.innerHeight*V)),c.viewport(0,0,L.width,L.height),pe()};function pe(){const S=document.querySelectorAll(".board .sec");oe=Math.min(S.length,ye);const U=window.innerHeight;for(let q=0;q<oe;q++){const re=S[q].getBoundingClientRect();ee[q*4+0]=re.left*V,ee[q*4+1]=(U-re.bottom)*V,ee[q*4+2]=Math.max(0,re.width*V),ee[q*4+3]=Math.max(0,re.height*V)}}const ge=window.matchMedia("(prefers-reduced-motion: reduce)").matches||C.current.calm,se=performance.now(),ne=zr((C.current.perf||{}).maxFps??45);let ve=C.current.glow,ce=0;const ue=S=>{ve+=(C.current.glow-ve)*.08,c.uniform2f(J,L.width,L.height),c.uniform1f(Ce,ge?4:(S-se)/1e3),c.uniform1f(ke,ve),c.uniform1f(D,oe),c.uniform4fv(te,ee),c.drawArrays(c.TRIANGLES,0,3)},ie=S=>{ne(S)&&ue(S),ce=requestAnimationFrame(ie)};le();const I=setInterval(pe,300);window.matchMedia("(prefers-reduced-motion: reduce)").matches||C.current.calm?ue(se):ce=requestAnimationFrame(ie);const j=S=>{S.preventDefault(),cancelAnimationFrame(ce),ce=0},d=()=>v(S=>S+1);return L.addEventListener("webglcontextlost",j),L.addEventListener("webglcontextrestored",d),window.addEventListener("resize",le),document.addEventListener("scroll",pe,!0),()=>{cancelAnimationFrame(ce),clearInterval(I),window.removeEventListener("resize",le),document.removeEventListener("scroll",pe,!0),L.removeEventListener("webglcontextlost",j),L.removeEventListener("webglcontextrestored",d),c.isContextLost()||(c.deleteBuffer(X),c.deleteShader(N.sh),c.deleteShader(R.sh),c.deleteProgram(A))}},[f]);const _=O.useRef(!0);return O.useEffect(()=>{if(_.current){_.current=!1;return}v(L=>L+1)},[m]),g.jsx("canvas",{ref:E,className:"fx-canvas","aria-hidden":"true"},f)}const Bd="modulepreload",Hd=function(a,m){return new URL(a,m).href},Vu={},Wd=function(m,s,f){let v=Promise.resolve();if(s&&s.length>0){let k=function(c){return Promise.all(c.map(N=>Promise.resolve(N).then(R=>({status:"fulfilled",value:R}),R=>({status:"rejected",reason:R}))))};const C=document.getElementsByTagName("link"),_=document.querySelector("meta[property=csp-nonce]"),L=_?.nonce||_?.getAttribute("nonce");v=k(s.map(c=>{if(c=Hd(c,f),c in Vu)return;Vu[c]=!0;const N=c.endsWith(".css"),R=N?'[rel="stylesheet"]':"";if(!!f)for(let W=C.length-1;W>=0;W--){const J=C[W];if(J.href===c&&(!N||J.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${R}`))return;const X=document.createElement("link");if(X.rel=N?"stylesheet":Bd,N||(X.as="script"),X.crossOrigin="",X.href=c,L&&X.setAttribute("nonce",L),document.head.appendChild(X),N)return new Promise((W,J)=>{X.addEventListener("load",W),X.addEventListener("error",()=>J(new Error(`Unable to preload CSS for ${c}`)))})}))}function E(k){const C=new Event("vite:preloadError",{cancelable:!0});if(C.payload=k,window.dispatchEvent(C),!C.defaultPrevented)throw k}return v.then(k=>{for(const C of k||[])C.status==="rejected"&&E(C.reason);return m().catch(E)})};function Gd({boardKey:a,perf:m}){const s=O.useRef(null),f=O.useRef(m);return f.current=m,O.useEffect(()=>{let v=!1;const E=f.current||{};return(async()=>{for(let C=0;C<50&&!document.querySelector(".board .sec");C++)await new Promise(_=>setTimeout(_,80));if(!(v||!document.querySelector(".board .sec")))try{const{default:C}=await Wd(async()=>{const{default:N}=await import("./liquidGL-41YbhMic.js");return{default:N}},[],import.meta.url);if(v)return;const _=C({target:".board .sec",content:!1,snapshot:"body",resolution:E.glassResolution??1.25,engine:"auto",zIndex:2,refraction:.02,aberration:.12,bevelDepth:.1,bevelWidth:.14,frost:1.2,shadow:!1,specular:!0,reveal:"fade",tilt:!1,interaction:"none",magnify:1,tint:"rgba(5, 20, 11, 0.42)"});if(v){(Array.isArray(_)?_:[_]).forEach(N=>N?.destroy?.());return}s.current=Array.isArray(_)?_:[_];const L=Math.max(1,Math.round(E.glassEveryNth??2)),c=window.__liquidGLRenderer__;if(L>1&&c&&!c.__throttled){const N=c.render.bind(c);let R=0;c.render=function(...X){if(R=(R+1)%L,R===0)return N(...X)},c.__throttled=!0,c.__restoreRender=()=>{c.render=N,c.__throttled=!1}}}catch(C){console.warn("[liquidGL] init:",C)}})(),()=>{v=!0;for(const _ of s.current||[])try{_?.destroy?.()}catch{}s.current=null;const C=window.__liquidGLRenderer__;C&&C.__restoreRender&&(C.__restoreRender(),C.__restoreRender=null)}},[a]),null}const $d=""+new URL("logo-Bv06IMF9.webp",import.meta.url).href;function qu({src:a=$d,title:m,xmas:s=!1}){const f=O.useRef(null);return O.useEffect(()=>{let v=!1;const E=new Image;return E.src=a,E.onload=()=>{if(v)return;const k=f.current;if(!k)return;k.width=E.naturalWidth,k.height=E.naturalHeight;const C=k.getContext("2d");C.clearRect(0,0,k.width,k.height),C.drawImage(E,0,0),C.globalCompositeOperation="source-in";const _=C.createLinearGradient(0,0,0,k.height);_.addColorStop(0,"#daffa2"),_.addColorStop(.55,"#c3ff55"),_.addColorStop(1,"#9df02e"),C.fillStyle=_,C.fillRect(0,0,k.width,k.height)},E.onerror=()=>{console.warn("[logo] kon",E.src,"niet laden")},()=>{v=!0}},[a]),g.jsxs("div",{className:`logo ${s?"logo-xmas":""}`,title:m||"Happy Days Coffeeshop",children:[g.jsx("canvas",{ref:f}),s&&g.jsxs(g.Fragment,{children:[g.jsxs("span",{className:"xmas-hat","aria-hidden":"true",children:[g.jsx("span",{className:"xmas-hat-cone"}),g.jsx("span",{className:"xmas-hat-brim"}),g.jsx("span",{className:"xmas-hat-pom"})]}),g.jsx("span",{className:"xmas-star s1","aria-hidden":"true",children:"✦"}),g.jsx("span",{className:"xmas-star s2","aria-hidden":"true",children:"✧"}),g.jsx("span",{className:"xmas-star s3","aria-hidden":"true",children:"✦"})]})]})}function ac(a,m){const s=parseFloat(String(a||"").replace(",","."));return!Number.isFinite(s)||!(m>0)?"":(s*m).toFixed(2)}const Ku={g:"var(--grn)",o:"var(--org)",r:"var(--red)"},Vd=a=>/^new!?$/i.test(String(a||"").trim());function qd(){return g.jsxs("svg",{className:"flag",viewBox:"0 0 30 20","aria-hidden":"true",children:[g.jsx("rect",{width:"30",height:"20",fill:"#f2f2f2"}),[0,2,4,6,8,10,12].map(a=>g.jsx("rect",{y:a*(20/13),width:"30",height:20/13,fill:"#d5202e"},a)),g.jsx("rect",{width:"13",height:140/13,fill:"#26356e"}),g.jsx("g",{fill:"#ffffff",children:[0,1,2,3].map(a=>[0,1,2].map(m=>g.jsx("circle",{cx:2.2+m*3.4,cy:2+a*3.3,r:"0.75"},`${a}-${m}`)))})]})}function Kd({item:a,weights:m,onOpen:s}){if(a.group)return g.jsx("div",{className:"grh",children:a.name});const f=m.length>1,v=!!(a.name&&a.price)&&typeof s=="function";return g.jsxs("div",{className:"row"+(f?" row-gw":"")+(v?" row-btn":""),...v?{role:"button",tabIndex:0,onClick:()=>s(a),onKeyDown:E=>{(E.key==="Enter"||E.key===" ")&&(E.preventDefault(),s(a))}}:{},children:[a.dot?g.jsx("span",{className:"dot",style:{background:Ku[a.dot]||a.dot,color:Ku[a.dot]||a.dot}}):null,g.jsxs("span",{className:"nm",children:[a.name,a.flag==="us"?g.jsx(qd,{}):null,a.sub?Vd(a.sub)?g.jsx("span",{className:"newbadge",children:"NEW!"}):g.jsx("span",{className:"sub",children:a.sub}):null,a.trophy?g.jsx("span",{className:"trophy",role:"img","aria-label":"topseller",children:"🏆"}):null]}),f?m.map((E,k)=>g.jsx("span",{className:"price gw-cell",children:k===0?a.price:ac(a.price,E)},E)):a.price?g.jsx("span",{className:"price",children:a.price}):null]})}function Ui({section:a,onOpen:m}){const s=Array.isArray(a.weights)?a.weights:[],f=s.length>1;return g.jsxs("section",{className:"sec"+(f?" sec-gw":""),style:{"--sec-fs":a.fontSize||1},children:[g.jsxs("div",{className:"sec-h",children:[g.jsx("span",{className:"pill",children:a.name}),a.unit?g.jsx("span",{className:"unit",children:a.unit}):null]}),f&&g.jsx("div",{className:"gw-h","aria-hidden":"true",children:s.map(v=>g.jsxs("span",{className:"gw-cell",children:[v,"G"]},v))}),g.jsx("div",{className:"list",children:a.items.map((v,E)=>g.jsx(Kd,{item:v,weights:s,onOpen:m?k=>m(k,a):void 0},E))})]})}function Qd({card:a,layout:m,onOpenProduct:s}){if(m==="poster"){const f=[];for(a.sections.forEach(E=>{var C;const k=Math.min(3,Math.max(1,E.col||1));(f[C=k-1]||(f[C]=[])).push(E)});f.length<3;)f.push([]);const v=a.colWidths&&a.colWidths.length===3?a.colWidths:[1,1,1];return g.jsx(g.Fragment,{children:f.map((E,k)=>g.jsx("div",{className:"bcol",style:{flexGrow:v[k]},children:E.map((C,_)=>g.jsx(Ui,{section:C,onOpen:s},_))},k))})}if(m==="board"){const f=[[],[]],v=[0,0];return a.sections.forEach(E=>{const k=Math.max(1,E.items.length),C=v[0]<=v[1]?0:1;f[C].push(E),v[C]+=k}),g.jsx(g.Fragment,{children:f.map((E,k)=>g.jsx("div",{className:"bcol",children:E.map((C,_)=>g.jsx(Ui,{section:C,onOpen:s},_))},k))})}return g.jsx(g.Fragment,{children:a.sections.map((f,v)=>g.jsx(Ui,{section:f,onOpen:s},v))})}function Yd({legend:a}){const m=a.note?a.note.split(/\b(Only|not)\b/):[];return g.jsxs("aside",{className:"legend",children:[g.jsx("div",{className:"lg-rows",children:a.strains.map(s=>g.jsxs("div",{className:"lg-row",children:[g.jsx("span",{className:`lp lp-${s.color}`,children:s.name}),g.jsx("span",{className:"lg-tx",children:s.text})]},s.name))}),g.jsx("div",{className:"pure",children:m.map((s,f)=>s==="Only"||s==="not"?g.jsx("b",{children:s},f):g.jsx("span",{children:s},f))})]})}const Xd={instagram:g.jsx("span",{className:"fico ig",children:g.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.9","aria-hidden":"true",children:[g.jsx("rect",{x:"3.2",y:"3.2",width:"17.6",height:"17.6",rx:"5"}),g.jsx("circle",{cx:"12",cy:"12",r:"4"}),g.jsx("circle",{cx:"17.1",cy:"6.9",r:"1.15",fill:"#fff",stroke:"none"})]})}),mail:g.jsx("span",{className:"fico ml",children:g.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.9","aria-hidden":"true",children:[g.jsx("rect",{x:"2.8",y:"5",width:"18.4",height:"14",rx:"2.6"}),g.jsx("path",{d:"M3.4 6.4 12 13l8.6-6.6"})]})})};function Qu({footer:a,stacked:m}){return!a||!Array.isArray(a.socials)||a.socials.length===0?null:g.jsx("footer",{className:`ftr ${m?"ftr-stacked":""}`,children:g.jsx("div",{className:"ftr-in",children:a.socials.map((s,f)=>g.jsxs("div",{className:"fseg",children:[Xd[s.icon]||null,g.jsxs("div",{className:"ftx",children:[g.jsx("div",{className:"l1",children:s.l1}),g.jsx("div",{className:"l2",children:s.l2})]})]},f))})})}const Jd=`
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
`;function Yu(a,m,s){const f=a.createShader(m);return f?(a.shaderSource(f,s),a.compileShader(f),a.getShaderParameter(f,a.COMPILE_STATUS)?f:(console.error("[lightbox] shader:",a.getShaderInfoLog(f)),null)):null}const Bi=a=>{const m=String(a||"#b6ff5c").replace("#",""),s=m.length===3?m.split("").map(v=>v+v).join(""):m,f=parseInt(s,16);return[(f>>16&255)/255,(f>>8&255)/255,(f&255)/255]},Xu=a=>Bi(a).map(m=>Math.round(m*255)).join(", ");function ep({form:a,tint:m,accent:s,seed:f}){const v=O.useRef(null);return O.useEffect(()=>{const E=v.current;if(!E)return;const k=E.getContext("webgl",{antialias:!1,alpha:!1,depth:!1,stencil:!1})||E.getContext("experimental-webgl",{alpha:!1});if(!k){E.style.display="none";return}const C=Yu(k,k.VERTEX_SHADER,Jd),_=Yu(k,k.FRAGMENT_SHADER,Zd);if(!C||!_)return;const L=k.createProgram();if(k.attachShader(L,C),k.attachShader(L,_),k.linkProgram(L),!k.getProgramParameter(L,k.LINK_STATUS)){console.error("[lightbox] link:",k.getProgramInfoLog(L));return}k.useProgram(L);const c=k.createBuffer();k.bindBuffer(k.ARRAY_BUFFER,c),k.bufferData(k.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),k.STATIC_DRAW);const N=k.getAttribLocation(L,"a_pos");k.enableVertexAttribArray(N),k.vertexAttribPointer(N,2,k.FLOAT,!1,0,0);const R={res:k.getUniformLocation(L,"uRes"),time:k.getUniformLocation(L,"uTime"),seed:k.getUniformLocation(L,"uSeed"),form:k.getUniformLocation(L,"uForm"),reveal:k.getUniformLocation(L,"uReveal"),tint:k.getUniformLocation(L,"uTint"),accent:k.getUniformLocation(L,"uAccent")},A=Bi(m),X=Bi(s),W=()=>{const ee=Math.min(window.devicePixelRatio||1,2),oe=Math.max(1,Math.round(E.clientWidth*ee)),V=Math.max(1,Math.round(E.clientHeight*ee));(E.width!==oe||E.height!==V)&&(E.width=oe,E.height=V,k.viewport(0,0,oe,V))},J=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Ce=performance.now();let ke=0;const D=ee=>{const oe=(ee-Ce)/1e3,V=Math.min(1,oe/.5)*1.35;k.uniform2f(R.res,E.width,E.height),k.uniform1f(R.time,J?4:oe),k.uniform1f(R.seed,f),k.uniform1f(R.form,a),k.uniform1f(R.reveal,V),k.uniform3f(R.tint,A[0],A[1],A[2]),k.uniform3f(R.accent,X[0],X[1],X[2]),k.drawArrays(k.TRIANGLES,0,3)},te=ee=>{D(ee),ke=requestAnimationFrame(te)};W(),J?D(Ce):ke=requestAnimationFrame(te);const ye=new ResizeObserver(W);return ye.observe(E),()=>{cancelAnimationFrame(ke),ye.disconnect(),k.isContextLost()||(k.deleteBuffer(c),k.deleteShader(C),k.deleteShader(_),k.deleteProgram(L))}},[a,m,s,f]),g.jsx("canvas",{ref:v,className:"lb-fx","aria-hidden":"true"})}function tp(a,m){const s=String(a.price||"").trim();return s?!Array.isArray(m)||m.length<2?[]:m.map((f,v)=>({label:`${f} G`,value:v===0?s:ac(s,f)})):[]}function np({data:a,onClose:m}){const s=O.useRef(null),[f,v]=O.useState(!1);if(O.useEffect(()=>{if(!a)return;const R=A=>{A.key==="Escape"&&(A.stopPropagation(),m())};return window.addEventListener("keydown",R,!0),()=>window.removeEventListener("keydown",R,!0)},[a,m]),O.useEffect(()=>{if(!a)return;const R=requestAnimationFrame(()=>v(!0)),A=document.body.style.overflow;return document.body.style.overflow="hidden",s.current?.focus?.(),()=>{cancelAnimationFrame(R),v(!1),document.body.style.overflow=A}},[a]),!a)return null;const{info:E,item:k,sectionName:C,unit:_,weights:L}=a,c=tp(k,L),N=String(k.price||"").trim();return g.jsx("div",{className:`lb-ov${f?" on":""}`,onPointerDown:R=>{R.target===R.currentTarget&&m()},children:g.jsxs("div",{className:"lb",role:"dialog","aria-modal":"true","aria-label":k.name,style:{"--lb-tint":E.tint,"--lb-accent":E.accent,"--lb-tint-rgb":Xu(E.tint),"--lb-accent-rgb":Xu(E.accent)},children:[g.jsx("button",{ref:s,type:"button",className:"lb-x",onClick:m,"aria-label":"Sluiten",children:"✕"}),g.jsxs("div",{className:"lb-hero",children:[g.jsx(ep,{form:E.form,tint:E.tint,accent:E.accent,seed:E.seed}),g.jsx("span",{className:"lb-tag",children:E.classLabel})]}),g.jsxs("div",{className:"lb-body",children:[g.jsxs("div",{className:"lb-kicker",children:[C,_?g.jsx("span",{className:"lb-kicker-unit",children:_}):null]}),g.jsxs("h2",{className:"lb-name",children:[k.name,k.flag==="us"?g.jsx("span",{className:"lb-flag","aria-hidden":"true"}):null]}),N?g.jsxs("div",{className:"lb-price",children:[g.jsx("span",{className:"lb-price-main",children:N}),_?g.jsxs("span",{className:"lb-price-unit",children:["per ",_]}):null]}):null,c.length?g.jsx("div",{className:"lb-weights",children:c.map(R=>g.jsxs("span",{className:"lb-weight",children:[g.jsx("b",{children:R.label}),R.value]},R.label))}):null,g.jsx("p",{className:"lb-blurb",children:E.blurb}),g.jsxs("dl",{className:"lb-meta",children:[g.jsxs("div",{children:[g.jsx("dt",{children:"Genetics"}),g.jsx("dd",{children:E.lineage})]}),g.jsxs("div",{children:[g.jsx("dt",{children:"THC"}),g.jsx("dd",{children:E.thc})]}),E.flavour?g.jsxs("div",{children:[g.jsx("dt",{children:"Flavour"}),g.jsx("dd",{children:E.flavour})]}):null]}),E.effects.length?g.jsx("div",{className:"lb-effects",children:E.effects.map(R=>g.jsx("span",{className:"lb-effect",children:R},R))}):null,g.jsx("p",{className:"lb-note",children:E.note})]})]})})}const Ju=a=>String(a||"").toUpperCase().replace(/\s+/g," ").trim(),Zu={sativa:{label:"Sativa",tint:"#b6ff5c",accent:"#ffb347"},indica:{label:"Indica",tint:"#ff6b7f",accent:"#ff9a4d"},hybrid:{label:"Hybrid",tint:"#ffb02e",accent:"#ffd166"},hash:{label:"Hash",tint:"#e0a758",accent:"#ffcf8a"},edible:{label:"Edible",tint:"#c98a4b",accent:"#ffd8a3"},joint:{label:"Joint",tint:"#a8e04a",accent:"#ff9a3c"}},rp={g:"sativa",o:"hybrid",r:"indica"},ec={"ORACLE OCTANE":{type:"indica",thc:"22–28%",lineage:"Blackberry Octane × Black Oracle",effects:["Deep body stone","Euphoric","Munchies"],flavour:"dark berry, diesel, cream",blurb:"A sweet berry cloud that slowly turns into a heavy blanket over the whole body. Built for the end of the evening, not the middle of it."},SKYWALKER:{type:"hybrid",thc:"20–25%",lineage:"Skywalker × OG Kush (Skywalker OG)",effects:["Euphoric lift","Heavy body","Sleepy"],flavour:"earthy, pine, citrus, clove",blurb:"Starts with a short head-rush, then settles into the neck and shoulders. Myrcene-dominant, so it fades into a sofa-lock rather than a buzz."},"FRUITY PEBBLES":{type:"hybrid",thc:"18–26%",lineage:"Green Ribbon × Granddaddy Purple × Tahoe Alien",effects:["Uplifting","Giggly","Relaxed"],flavour:"berry, sweet cereal, tropical",blurb:"The cereal-shop classic: bright and chatty up top while the body quietly lets go. The most balanced daytime-leaning hybrid on this card."},GLITTERBOMB:{type:"indica",thc:"21–26%",lineage:"Grape Gas × OG Kush Breath",effects:["Giggly","Deep relaxation","Appetite"],flavour:"grape, fuel, blueberry",blurb:"Resin-coated and loud. The first ten minutes are social and giggly, after that it is a slow, syrupy body high. Heavy hitter for experienced smokers."},KILIMANJARO:{type:"sativa",thc:"15–20%",lineage:"Pure African landrace — Kenyan slopes of Mt. Kilimanjaro",effects:["Clear-headed","Energetic","Creative"],flavour:"citrus, sweet herb, pepper",blurb:"Untouched landrace sativa, known locally as “elephant killer”. Fast, bright and functional — the one to take before a walk through town."},"CALI KUSH":{type:"indica",thc:"18–24%",lineage:"OG Kush × Afghani indica lineage",effects:["Calm","Clear-headed","Munchies"],flavour:"earthy, pine, citrus fuel",blurb:"The classic Kush backbone: a warm pressure behind the eyes, no racing thoughts, and a serious appetite. Solid all-rounder for the evening."},AMNESIA:{type:"sativa",thc:"19–24%",lineage:"Dutch Haze × Asian & Jamaican lines (Amnesia core cut)",effects:["Cerebral","Talkative","Energetic"],flavour:"lemon, citrus peel, earthy",blurb:"The Amsterdam benchmark. A soaring, head-first high that keeps you moving and talking — and famously makes you forget where you put your lighter."},"ORGANIC GREEN":{type:"sativa",thc:"Ask the counter",lineage:"House selection — organically grown green",effects:["Mild uplift","Clear","Easy on the throat"],flavour:"fresh green, grass, sweet herb",blurb:"Our organic house green: grown without mineral feed, gently dried. Softer in potency than the hazes, which makes it a good first joint of the day."},ZENSATION:{type:"indica",thc:"20–24%",lineage:"Selected premium indica × stable white strain",effects:["Dreamy","Calm","Body-centred"],flavour:"sweet fruit, herbal, earthy",blurb:"Quietly strong. Almost no raciness — a warm, dreamy weight that makes films better and conversations slower."},"ORANGE GLUE":{type:"hybrid",thc:"20–25%",lineage:"Citrus (Orange Bud) × GG4 lineage",effects:["Euphoric","Heavy","Sticky"],flavour:"orange peel, pine, sweet gas",blurb:"Orange soda on the nose, glue on the fingers. Balanced on paper, but the GG4 side drags the body down after an hour."},"WHITE SHARK":{type:"indica",thc:"15–22%",lineage:"Great White Shark — Super Skunk × Brazilian × South Indian",effects:["Strong body effect","Calming","Pain relief"],flavour:"earthy, skunky, sweet",blurb:"A 1997 Cannabis Cup winner: dense, pale buds with a heavy, medicinal body effect. Less heady than its White-family cousins."},"LAVA CAKE":{thc:"Ask the counter",lineage:"Pressed from the Lava Cake cultivar (Thin Mint GSC × Grape Pie)",effects:["Warm body high","Cocoa-sweet","Relaxing"],flavour:"cacao, grape, roasted nut",blurb:"Soft, oily plate that melts under a flame. Sweet chocolate on the inhale, a slow warming body high after. Our trophy holder for a reason."},"24K":{thc:"Ask the counter",lineage:"Golden blonde sieve, finely pressed",effects:["Clear","Uplifting","Cerebral"],flavour:"citrus, liquorice, spice",blurb:"The gold-coloured grade: fine trichome heads with almost no plant material, so the high stays light and clear instead of heavy."},ROYAL:{thc:"Ask the counter",lineage:"Royal grade — first sieve of the harvest",effects:["Full","Warm","Balanced"],flavour:"spice, leather, dark honey",blurb:"The first pass over the harvest, before anything else is touched. Richer and darker than the blonde grades, with a full, rounded smoke."},"MORROCAN DREAM":{thc:"Ask the counter",lineage:"Moroccan import, traditionally sieved",effects:["Soft","Even","Social"],flavour:"sweet earth, mint, tobacco leaf",blurb:"Classic Moroccan: pliable, sandy-brown and easy to crumble. The taste of every coffeeshop in this city for the last forty years."},"CHOCO FUDGE":{thc:"Ask the counter",lineage:"Dark, soft pressed plate",effects:["Deep","Slow","Heavy"],flavour:"cocoa, coffee, dark earth",blurb:"Dark and sticky, almost fudge-like to the touch. Burns slow and heavy — a little goes a long way in a joint."},"SUPER POLM":{thc:"Ask the counter",lineage:"Classic Dutch polm — hand-rubbed Moroccan",effects:["Smooth","Mellow","Everyday"],flavour:"earthy, herbal, hay",blurb:"The workhorse of the card: hand-rubbed, soft and forgiving. Easy to roll with, easy to smoke, and steady from start to finish."},"GOLDEN MOON":{thc:"Ask the counter",lineage:"Baked in-house, 0.5 g of cannabis per piece",effects:["Body high","Long lasting","Sleepy"],flavour:"Pandan, Coconut Milk, White Chocolate",blurb:"Our strongest baked item. It creeps in after 45–90 minutes and stays for hours — far longer than a joint, and much harder to judge."},"PASTRY COOKIES":{thc:"Ask the counter",lineage:"Baked in-house, 0.5 g of cannabis per piece",effects:["Gentle","Warm","Relaxing"],flavour:"butter, vanilla, light cannabis",blurb:"A soft butter cookie with a mild, friendly dose. The easiest way in if you have never eaten cannabis before."},BROWNIE:{thc:"Ask the counter",lineage:"Baked in-house, 0.5 g of cannabis per piece",effects:["Heavy","Relaxing","Long lasting"],flavour:"dark chocolate, cocoa, earthy",blurb:"Dense, fudgy and the classic for a reason. The cocoa hides the taste of the cannabis almost completely — which is exactly why you should not take a second one too soon."},"PURE JOINT":{thc:"Ask the counter",lineage:"Pure flower, rolled in-house — no tobacco",effects:["Full flavour","Clean high","No nicotine"],flavour:"as the strain",blurb:"Rolled with flower only. Nothing is blended in, so what you taste is exactly what is in the jar behind the counter."},"CHOCO FUDGE JOINT":{thc:"Ask the counter",lineage:"Choco Fudge hash, rolled in-house",effects:["Smooth","Warm","Mellow"],flavour:"cocoa, coffee, dark earth",blurb:"A pre-rolled with our Choco Fudge plate instead of flower. Slower to light, softer in the throat, deeper in the body."},"KUSH JOINT":{thc:"Ask the counter",lineage:"Kush flower, rolled in-house",effects:["Calm","Body-centred","Munchies"],flavour:"earthy, pine, citrus",blurb:"The Kush profile in a ready-made: warm, round and reliable. No surprises, nothing sharp."},"AMNESIA JOINT":{thc:"Ask the counter",lineage:"Amnesia sativa, rolled in-house",effects:["Cerebral","Social","Energetic"],flavour:"lemon, citrus, earthy",blurb:"The Amsterdam sativa, rolled for you. Bright and talkative — the one to share at the start of the night rather than the end."},"SUPER POLM JOINT":{thc:"Ask the counter",lineage:"Super Polm hash, rolled in-house",effects:["Mellow","Even","Everyday"],flavour:"earthy, herbal, classic polm",blurb:"Our cheapest way to smoke hash properly: the classic polm roll-up, ready to go."},"ZENSATION JOINT":{thc:"Ask the counter",lineage:"Zensation indica, rolled in-house",effects:["Dreamy","Calm","Sleepy"],flavour:"sweet fruit, herbal",blurb:"Zensation pre-rolled: soft, sweet and quietly heavy. The last joint of the night, not the first."}},tc={flower:{thc:"Ask the counter",lineage:"House selection",blurb:"Ask the counter for the genetics and the current strength of this batch."},hash:{thc:"Ask the counter",lineage:"Sieved and pressed resin",blurb:"Quality, texture and strength differ per block — ask the counter what is in today."},edible:{thc:"Ask the counter",lineage:"Baked, cannabis-infused",blurb:"Give it 60–90 minutes before deciding you need more."},joint:{thc:"Ask the counter",lineage:"Rolled in-house",blurb:"Ask the counter what went into this one."}},op={flower:"Cultivar data is indicative — potency differs per harvest and per batch. Ask the counter for the current percentage.",hash:"Hash is graded on sieve and texture, not on a fixed percentage. Ask the counter to show you the block before you buy.",edible:"Start with one piece and wait at least 60–90 minutes. Edibles last far longer than a joint.",joint:"Rolled in-house. Pure joints contain no tobacco."},lp=a=>/HASH/.test(a)?"hash":/(EDIBLE|SNACK|SWEET|CAKE)/.test(a)?"edible":/(JOINT|PRE-ROLL|PREROLL)/.test(a)?"joint":"flower",ip={flower:0,hash:1,edible:2,joint:3},ap=a=>String(a).split("").reduce((m,s)=>m+s.charCodeAt(0),0)%97/23;function sp(a,m){const s=Ju(m&&m.name);if(!s)return null;const f=lp(Ju(a)),v=s.replace(/\s+(JOINT|PRE-ROLL)(\s|$)/,"").trim(),E=ec[s]||ec[v]||null,k=rp[String(m&&m.dot||"").toLowerCase()]||null,C=E&&E.type||k||"hybrid",_=f==="hash"||f==="edible"?f:C,L=Zu[_]||Zu.hybrid,c=tc[f]||tc.flower;return{kind:f,form:ip[f]??0,classKey:_,classLabel:L.label,tint:L.tint,accent:L.accent,seed:ap(s),thc:E&&E.thc||c.thc,lineage:E&&E.lineage||c.lineage,effects:E&&E.effects||[],flavour:E&&E.flavour||"",blurb:E&&E.blurb||c.blurb,note:op[f]}}const up="attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }",cp=`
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
`;function nc(a,m,s){const f=a.createShader(m);return f?(a.shaderSource(f,s),a.compileShader(f),a.getShaderParameter(f,a.COMPILE_STATUS)?f:(console.warn("[rook] shader:",a.getShaderInfoLog(f)),null)):null}function fp(a){const m=[["webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!1,depth:!1,stencil:!1}],["webgl",{alpha:!0}],["experimental-webgl",{alpha:!0}]];for(const[s,f]of m){let v=null;try{v=a.getContext(s,f)}catch{}if(v&&!v.isContextLost())return v}return null}const rc=.63,oc=.475;function dp({active:a=!0,intensity:m=1,calm:s=!1,perf:f}){const v=O.useRef(null),[E,k]=O.useState(0),C=O.useRef(0),_=O.useRef({intensity:m,calm:s,perf:f});return _.current={intensity:m,calm:s,perf:f},O.useEffect(()=>{if(!a)return;const L=v.current;if(!L)return;const c=fp(L);if(!c){C.current<3&&(C.current+=1,k(d=>d+1));return}C.current=0;const N=nc(c,c.VERTEX_SHADER,up),R=nc(c,c.FRAGMENT_SHADER,cp);if(!N||!R)return;const A=c.createProgram();if(c.attachShader(A,N),c.attachShader(A,R),c.linkProgram(A),!c.getProgramParameter(A,c.LINK_STATUS)){console.warn("[rook] link:",c.getProgramInfoLog(A));return}c.useProgram(A);const X=c.createBuffer();c.bindBuffer(c.ARRAY_BUFFER,X),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),c.STATIC_DRAW);const W=c.getAttribLocation(A,"a_pos");c.enableVertexAttribArray(W),c.vertexAttribPointer(W,2,c.FLOAT,!1,0,0);const J=c.getUniformLocation(A,"uRes"),Ce=c.getUniformLocation(A,"uOrigin"),ke=c.getUniformLocation(A,"uTime"),D=c.getUniformLocation(A,"uInt"),te=()=>{const d=_.current.perf||{},S=Math.min(window.devicePixelRatio||1,1.5)*(d.smokeDpr??.68),U=Math.max(2,Math.round(window.innerWidth*S)),q=Math.max(2,Math.round(window.innerHeight*S));(L.width!==U||L.height!==q)&&(L.width=U,L.height=q,c.viewport(0,0,U,q))};te();let ye=rc,ee=oc,oe=!1,V=1;const le=()=>{const d=document.querySelector(".illus img");if(oe=!1,d){const U=d.getBoundingClientRect();if(U.width>1&&U.height>1){const q=U.left+rc*U.width,re=U.bottom-oc*U.height;ye=q/window.innerWidth,ee=1-re/window.innerHeight,oe=!0}}const S=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--joint-smoke")||"1");V=Number.isFinite(S)?S:1};le();const pe=window.matchMedia("(prefers-reduced-motion: reduce)").matches||s,ge=performance.now(),se=zr((_.current.perf||{}).maxFps??45);let ne=0;const ve=d=>{te(),oe&&c.uniform2f(Ce,ye,ee),c.uniform2f(J,L.width,L.height),c.uniform1f(ke,pe?8:(d-ge)/1e3),c.uniform1f(D,Math.max(0,(oe?1:0)*V*_.current.intensity)),c.drawArrays(c.TRIANGLES,0,3)},ce=d=>{se(d)&&ve(d),ne=requestAnimationFrame(ce)};pe?ve(ge):ne=requestAnimationFrame(ce);const ue=d=>{d.preventDefault(),cancelAnimationFrame(ne),ne=0},ie=()=>k(d=>d+1);L.addEventListener("webglcontextlost",ue),L.addEventListener("webglcontextrestored",ie);const I=()=>{document.hidden?(cancelAnimationFrame(ne),ne=0):(le(),!pe&&!ne&&(ne=requestAnimationFrame(ce)))},F=()=>{te(),le(),pe&&ve(performance.now())},j=setInterval(le,300);return document.addEventListener("visibilitychange",I),window.addEventListener("resize",F),document.addEventListener("scroll",le,!0),()=>{cancelAnimationFrame(ne),clearInterval(j),document.removeEventListener("visibilitychange",I),window.removeEventListener("resize",F),document.removeEventListener("scroll",le,!0),L.removeEventListener("webglcontextlost",ue),L.removeEventListener("webglcontextrestored",ie),c.isContextLost()||(c.deleteBuffer(X),c.deleteShader(N),c.deleteShader(R),c.deleteProgram(A))}},[E,a]),a?g.jsx("canvas",{ref:v,className:"jsm-canvas","aria-hidden":"true"},E):null}function pp({src:a}){const[m,s]=O.useState(a?"loading":"off"),f=O.useRef(null),v=O.useRef(null);return O.useEffect(()=>{s(a?"loading":"off");const E=f.current;E&&E.complete&&E.naturalWidth>0&&s("ok")},[a]),O.useLayoutEffect(()=>{const E=v.current;if(!E)return;const k=E.closest(".board")||E.parentElement;if(!k)return;const C=()=>{const c=k.getBoundingClientRect(),N=E.closest(".app"),R=N?N.getBoundingClientRect().bottom:window.innerHeight,A=Math.max(0,Math.ceil(R-c.bottom-2));E.style.setProperty("--illus-drop",`${A}px`)};C();const _=new ResizeObserver(C);try{_.observe(k),_.observe(document.documentElement)}catch{}window.addEventListener("resize",C);const L=setTimeout(C,120);return()=>{clearTimeout(L),_.disconnect(),window.removeEventListener("resize",C)}},[a,m]),!a||m==="error"?null:g.jsx("div",{ref:v,className:`illus ${m==="ok"?"on":""}`,"aria-hidden":"true",children:g.jsxs("div",{className:"iwrap",children:[g.jsx("img",{ref:f,src:a,alt:"",onLoad:()=>s("ok"),onError:()=>s("error")}),g.jsx("span",{className:"jtip"})]})})}const hp=[[200,120],[165,165],[235,165],[140,225],[200,225],[260,225],[112,290],[165,290],[235,290],[288,290],[92,355],[150,355],[210,355],[270,355],[320,355],[135,405],[200,405],[265,405]],mp=Array.from({length:26},(a,m)=>({i:m,dur:4.6+m%7*.55,begin:-(m*.37),kind:m%4}));function gp({x:a,y:m,s=1}){return g.jsx("g",{transform:`translate(${a} ${m}) scale(${s})`,children:g.jsx("path",{className:"xmas-tree-star",d:"M0,-13 L3.8,-4 L13,-4 L5.5,2 L8.4,11 L0,6 L-8.4,11 L-5.5,2 L-13,-4 L-3.8,-4 Z"})})}function vp({calm:a}){return g.jsxs("svg",{className:`xmas-tree-svg ${a?"calm":""}`,viewBox:"0 0 400 520",role:"img","aria-label":"Geanimeerde kerstboom",children:[g.jsxs("defs",{children:[g.jsxs("linearGradient",{id:"xmasTreeGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[g.jsx("stop",{offset:"0",stopColor:"#4aaa5a"}),g.jsx("stop",{offset:"0.55",stopColor:"#1d7038"}),g.jsx("stop",{offset:"1",stopColor:"#0a3d20"})]}),g.jsxs("radialGradient",{id:"xmasTreeSpark",children:[g.jsx("stop",{offset:"0",stopColor:"#ffffff",stopOpacity:"1"}),g.jsx("stop",{offset:"0.25",stopColor:"#bfe9ff",stopOpacity:"0.65"}),g.jsx("stop",{offset:"1",stopColor:"#7fd0ff",stopOpacity:"0"})]}),g.jsx("path",{id:"xmasTreePath",d:"M200,52 L120,215 L152,215 L82,330 L118,330 L52,430 L348,430 L282,330 L318,330 L248,215 L280,215 Z"})]}),g.jsx("ellipse",{className:"xmas-tree-ground",cx:"200",cy:"482",rx:"150",ry:"14"}),g.jsx("path",{className:"xmas-tree-trunk",d:"M176,426 L224,426 L232,478 L168,478 Z"}),g.jsx("path",{className:"tree-tier t1",pathLength:"1",d:"M200,55 L120,215 L280,215 Z"}),g.jsx("path",{className:"tree-tier t2",pathLength:"1",d:"M200,150 L82,330 L318,330 Z"}),g.jsx("path",{className:"tree-tier t3",pathLength:"1",d:"M200,248 L52,430 L348,430 Z"}),g.jsx("path",{className:"tree-edge e1",pathLength:"1",d:"M200,55 L120,215 L280,215 Z"}),g.jsx("path",{className:"tree-edge e2",pathLength:"1",d:"M200,150 L82,330 L318,330 Z"}),g.jsx("path",{className:"tree-edge e3",pathLength:"1",d:"M200,248 L52,430 L348,430 Z"}),hp.map(([m,s],f)=>g.jsx("circle",{className:`xmas-tree-orn o${f%4}`,cx:m,cy:s,r:f%3===0?5:3.8,style:{animationDelay:`${1.4+f*.07}s`}},f)),g.jsx("circle",{className:"xmas-tree-star-glow",cx:"200",cy:"48",r:"26",fill:"url(#xmasTreeSpark)"}),g.jsx(gp,{x:200,y:48,s:1.7}),g.jsx("g",{className:"xmas-tree-particles",children:mp.map(({i:m,dur:s,begin:f,kind:v})=>v===0?g.jsxs("circle",{className:"xmas-tree-particle",r:m%3===0?3:2,children:[!a&&g.jsx("animateMotion",{dur:`${s}s`,begin:`${f}s`,repeatCount:"indefinite",rotate:"auto",children:g.jsx("mpath",{href:"#xmasTreePath"})}),a&&g.jsx("animate",{attributeName:"opacity",values:"0.35;0.9;0.35",dur:"3s",repeatCount:"indefinite"})]},m):g.jsxs("path",{className:`xmas-tree-particle p${v}`,d:"M0,-2.6 L0.8,-0.8 L2.6,0 L0.8,0.8 L0,2.6 L-0.8,0.8 L-2.6,0 L-0.8,-0.8 Z",children:[!a&&g.jsx("animateMotion",{dur:`${s}s`,begin:`${f}s`,repeatCount:"indefinite",rotate:"auto",children:g.jsx("mpath",{href:"#xmasTreePath"})}),a&&g.jsx("animate",{attributeName:"opacity",values:"0.35;0.9;0.35",dur:"3s",repeatCount:"indefinite"})]},m))}),g.jsx("circle",{className:"xmas-tree-halo",cx:"200",cy:"250",r:"120",fill:"url(#xmasTreeSpark)"})]})}function yp({calm:a=!1}){const m=O.useRef(null);return O.useLayoutEffect(()=>{const s=m.current;if(!s)return;const f=s.closest(".board")||s.parentElement;if(!f)return;const v=()=>{const C=f.getBoundingClientRect(),_=s.closest(".app"),L=_?_.getBoundingClientRect().bottom:window.innerHeight;s.style.setProperty("--illus-drop",`${Math.max(0,Math.ceil(L-C.bottom-2))}px`)};v();const E=new ResizeObserver(v);try{E.observe(f),E.observe(document.documentElement)}catch{}window.addEventListener("resize",v);const k=setTimeout(v,120);return()=>{clearTimeout(k),E.disconnect(),window.removeEventListener("resize",v)}},[]),g.jsx("div",{ref:m,className:"illus xmas-tree on","aria-hidden":"true",children:g.jsx("div",{className:"iwrap",children:g.jsx(vp,{calm:a})})})}const wp=""+new URL("hand-joint-B_vVDopG.png",import.meta.url).href,Sp=""+new URL("qr-review-DxH8VmVQ.jpg",import.meta.url).href,lc={"hand-joint.png":wp,"qr-review.jpg":Sp},ic={neon:{c1:"rgba(206, 255, 100, 0.98)",c2:"rgba(158, 224, 44, 0.96)",glow:"rgba(140, 235, 30, 0.5)",txt:"#0a0f05"},wit:{c1:"rgba(247, 252, 239, 0.98)",c2:"rgba(214, 226, 203, 0.96)",glow:"rgba(255, 255, 255, 0.4)",txt:"#0a0f05"},rood:{c1:"rgba(255, 122, 122, 0.98)",c2:"rgba(230, 69, 57, 0.96)",glow:"rgba(255, 90, 80, 0.55)",txt:"#fff2ef"},oranje:{c1:"rgba(255, 196, 107, 0.98)",c2:"rgba(246, 131, 44, 0.96)",glow:"rgba(255, 170, 60, 0.55)",txt:"#2b1503"},blauw:{c1:"rgba(126, 200, 255, 0.98)",c2:"rgba(47, 155, 255, 0.96)",glow:"rgba(80, 180, 255, 0.55)",txt:"#04203a"},paars:{c1:"rgba(211, 178, 255, 0.98)",c2:"rgba(154, 91, 255, 0.96)",glow:"rgba(170, 110, 255, 0.55)",txt:"#180338"}};function xp(){const[a,m]=O.useState(null),[s]=O.useState(kd),[f,v]=O.useState(()=>{try{return parseInt(localStorage.getItem("hd.card")||"0",10)===1?1:0}catch{return 0}}),[E,k]=O.useState(null),[C,_]=O.useState(Du),[L,c]=O.useState(0),[N,R]=O.useState(()=>window.innerWidth/Math.max(1,window.innerHeight)),A=O.useRef(null),[X,W]=O.useState(1),[J,Ce]=O.useState(0),ke=O.useMemo(()=>{const K=parseFloat(new URLSearchParams(window.location.search).get("rot"));return Number.isFinite(K)&&K>=0?K:null},[]);O.useEffect(()=>{let K=!0;return gd().then(Ee=>{K&&m(Ee)}).catch(Ee=>console.error("[app] config laden mislukt",Ee)),()=>{K=!1}},[]),O.useEffect(()=>{const K=()=>R(window.innerWidth/Math.max(1,window.innerHeight));return window.addEventListener("resize",K),window.addEventListener("orientationchange",K),()=>{window.removeEventListener("resize",K),window.removeEventListener("orientationchange",K)}},[]);const D=O.useMemo(()=>a?{...a.profiles[s]||a.profiles.ipad||Object.values(a.profiles)[0],...ke!==null?{rotationSeconds:ke}:{}}:null,[a,s,ke]),te=O.useMemo(()=>D?Ed(D.layout||"auto",N):"poster",[D,N]);O.useEffect(()=>{const K=A.current;if(!K)return;let Ee=0;const $e=()=>{const Rt=Array.from(K.children).filter(Oe=>getComputedStyle(Oe).position!=="absolute");let bt=K.scrollHeight;Rt.length&&(bt=te==="portrait"?Rt.reduce((Oe,Ut)=>Oe+Ut.scrollHeight,0)+(parseFloat(getComputedStyle(K).rowGap)||0)*(Rt.length-1):Math.max(...Rt.map(Oe=>Oe.scrollHeight)));let an=K.clientHeight;const gt=K.closest(".app");if(gt&&gt!==K){const Oe=getComputedStyle(gt);let Ut=gt.clientHeight-(parseFloat(Oe.paddingTop)||0)-(parseFloat(Oe.paddingBottom)||0);for(const En of gt.children){if(En===K)continue;const sn=getComputedStyle(En);sn.position==="fixed"||sn.position==="absolute"||(Ut-=En.getBoundingClientRect().height+(parseFloat(sn.marginTop)||0)+(parseFloat(sn.marginBottom)||0))}const Kn=getComputedStyle(K);Ut-=(parseFloat(Kn.marginTop)||0)+(parseFloat(Kn.marginBottom)||0),an=Math.max(0,Math.min(Ut,K.clientHeight))}if(!an||!bt)return;let Ct=Math.min(1,Math.max(.28,an/bt));te==="portrait"&&N<=1.05&&(Ct=1),W(Oe=>Math.abs(Oe-Ct)<.005?Oe:Ct),Ce(Oe=>Math.abs(Oe-bt)<1?Oe:bt)},ot=()=>{cancelAnimationFrame(Ee),Ee=requestAnimationFrame($e)};ot();const kn=new ResizeObserver(ot);return kn.observe(K),Array.from(K.children).forEach(Rt=>kn.observe(Rt)),document.fonts?.ready&&document.fonts.ready.then(ot).catch(()=>{}),window.addEventListener("resize",ot),()=>{kn.disconnect(),cancelAnimationFrame(Ee),window.removeEventListener("resize",ot)}},[a,f,te,N]),O.useEffect(()=>{if(D){const K=document.documentElement;K.style.setProperty("--ts",String(D.textScale??1)),K.style.setProperty("--font",D.fontFamily||"Poppins"),K.style.setProperty("--ftr-ts",String(D.footerTextScale??1));const Ee=D.hueShift??0,$e=D.saturation??1;K.style.setProperty("--hue",`${Ee}deg`),K.style.setProperty("--sat",String($e));const ot=Ee!==0||$e!==1;K.dataset.hue=ot?"on":"off"}},[D]),O.useEffect(()=>{const K=D?Uu(D.perfMode).heavyCss===!1:!1;document.documentElement.classList.toggle("perf-light",K)},[D]),O.useEffect(()=>{if(!a||!D)return;const K=D.rotationSeconds||0;if(K<=0)return;const Ee=setInterval(()=>{v($e=>{const ot=$e===0?1:0;try{localStorage.setItem("hd.card",String(ot))}catch{}return ot})},K*1e3);return()=>clearInterval(Ee)},[a,D,L]),O.useEffect(()=>{},[]),O.useEffect(()=>{const K=setInterval(()=>_(Du()),6e4);return()=>clearInterval(K)},[]),O.useEffect(()=>{let K=null;const Ee=async()=>{try{!K&&navigator.wakeLock&&(K=await navigator.wakeLock.request("screen"))}catch{}};Ee();const $e=()=>{!document.hidden&&!K&&Ee()};return document.addEventListener("visibilitychange",$e),()=>{document.removeEventListener("visibilitychange",$e);try{K?.release()}catch{}}},[]);const ye=O.useCallback(K=>{v(K);try{localStorage.setItem("hd.card",String(K))}catch{}c(Ee=>Ee+1)},[]),ee=O.useCallback((K,Ee)=>{const $e=sp(Ee.name,K);$e&&k({info:$e,item:K,sectionName:Ee.name,unit:Ee.unit||"",weights:Array.isArray(Ee.weights)?Ee.weights:[]})},[]),oe=O.useCallback(()=>k(null),[]);if(O.useEffect(()=>{D&&D.showProductInfo===!1&&k(null)},[D]),O.useEffect(()=>{a&&(document.title=`Happy Days Coffeeshop — ${a.cards[f]?.label||"Menu"}`)},[a,f]),!a||!D)return g.jsx("div",{className:"splash",children:g.jsx(qu,{})});const V=a.cards[f]||a.cards[0],le=V.type==="drinks",pe=D.background==="particles"?1:0,ge=D.showIllustration!==!1&&te==="poster",se=(le?a.illustrations?.drinks:a.illustrations?.weed)||"",ne=se?lc[se]||new URL(se,document.baseURI).href:"",ve=a.illustrations?.qr||"",ce=ve?lc[ve]||new URL(ve,document.baseURI).href:"",ue=!!D.calm,ie=D.showMenuButton!==!1,I=D.showProductInfo!==!1,F=D.liquidGlass!==!1,j=(D.menuButtonLabel||"").trim(),d=typeof D.menuButtonSize=="number"&&D.menuButtonSize>0?D.menuButtonSize:1,S=ic[D.menuButtonColor]||ic.neon,U=D.menuFx!==!1,q=typeof D.qrScale=="number"&&D.qrScale>0?D.qrScale:1,re=String(D.qrTitle||"").trim(),fe=D.fxGlow??1,we=D.smokeIntensity??1,he=D.clouds||"off",Se=C||D.theme==="kerst",Ge=Se&&!le&&(se==="hand-joint.png"||!se),mt=Uu(D.perfMode);return g.jsxs(g.Fragment,{children:[g.jsx(Nd,{mode:pe,speed:D.bgSpeed??1,gain:D.bgGain??1,perf:mt}),he!=="off"&&g.jsx(Md,{mode:he,speed:D.cloudSpeed??1,density:D.cloudDensity??1,tint:D.cloudTint||"#8fe07a",calm:ue,perf:mt}),g.jsx("div",{className:"fx-vignette","aria-hidden":"true"}),g.jsx("div",{className:"fx-noise","aria-hidden":"true"}),g.jsx(dp,{active:ge&&!Ge,intensity:we,calm:ue,perf:mt}),g.jsxs("div",{className:`app fx-${te} ${N>1.05?"orient-land":"orient-port"} ${Se?"theme-xmas":""} ${F?"liquid-glass":""}`,children:[U&&(!F||te==="portrait")&&g.jsx(Ud,{glow:fe,calm:ue,perf:mt}),F&&te!=="portrait"&&g.jsx(Gd,{boardKey:`${V.id}-${te}`,perf:mt}),g.jsx(Fd,{active:Se,calm:ue,weight:D.xmasWeight??1,perf:mt}),g.jsxs("header",{className:`hdr ${V.headerLayout==="centered"?"hdr-centered":""}`,children:[g.jsx(qu,{xmas:Se}),V.headerLayout==="centered"&&g.jsx(Qu,{footer:V.footer!==void 0?V.footer:a.footer,stacked:!0}),g.jsxs("div",{className:"qr-wrap",style:{"--qr-scale":String(q)},children:[re?g.jsx("span",{className:"qr-title",children:re}):null,g.jsx("div",{className:"qr-slot",title:"QR-code voor review (bestandsnaam in menu.json → illustrations.qr)",children:ce?g.jsx("img",{className:"qr-img",src:ce,alt:re||"Review QR-code"}):g.jsx("span",{className:"qr-ph",children:"QR"})}),g.jsx("span",{className:"qr-label",children:a.illustrations?.qrText||"SHARE YOUR EXPERIENCE"})]}),V.headerLayout!=="centered"&&V.legend&&a.legend&&g.jsx(Yd,{legend:a.legend})]}),g.jsxs("main",{className:`board card-fade ${le?"board-drinks":""}`,ref:A,"data-fit":X<.999?X.toFixed(3):"1",style:X<.999?te==="portrait"?{transform:`scale(${X})`,transformOrigin:"top center",height:J?`${Math.round(J*X)}px`:void 0}:{transform:`scale(${X})`,transformOrigin:"top left",width:`${100/X}%`}:void 0,children:[g.jsx(Qd,{card:V,layout:te,onOpenProduct:le||!I?void 0:ee}),ge&&(Ge?g.jsx(yp,{calm:ue}):g.jsx(pp,{src:ne,intensity:we,calm:ue}))]},`${V.id}-${te}`),V.headerLayout!=="centered"&&g.jsx(Qu,{footer:V.footer!==void 0?V.footer:a.footer}),ie&&g.jsx("button",{type:"button",className:"show-menu-btn",style:{"--smb1":S.c1,"--smb2":S.c2,"--smb-glow":S.glow,"--smb-txt":S.txt,"--smb-size":String(d)},onClick:()=>ye((f+1)%Math.max(1,a.cards.length)),children:a.cards.length>1?g.jsxs(g.Fragment,{children:[g.jsx("span",{className:"smb-arrow","aria-hidden":"true",children:"›"}),j||(le?"Show weed menu":"Show drinks menu")]}):j||V.label}),g.jsx(np,{data:E,onClose:oe})]}),g.jsx("div",{className:"grain","aria-hidden":"true"})]})}md.createRoot(document.getElementById("root")).render(g.jsx(ud.StrictMode,{children:g.jsx(xp,{})}));
