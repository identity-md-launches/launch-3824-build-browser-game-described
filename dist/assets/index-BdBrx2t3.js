(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var Z0={exports:{}},Lu={},J0={exports:{}},Ze={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ra=Symbol.for("react.element"),cx=Symbol.for("react.portal"),fx=Symbol.for("react.fragment"),dx=Symbol.for("react.strict_mode"),hx=Symbol.for("react.profiler"),px=Symbol.for("react.provider"),mx=Symbol.for("react.context"),gx=Symbol.for("react.forward_ref"),vx=Symbol.for("react.suspense"),_x=Symbol.for("react.memo"),xx=Symbol.for("react.lazy"),Ep=Symbol.iterator;function Sx(t){return t===null||typeof t!="object"?null:(t=Ep&&t[Ep]||t["@@iterator"],typeof t=="function"?t:null)}var Q0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},j0=Object.assign,eg={};function ho(t,e,n){this.props=t,this.context=e,this.refs=eg,this.updater=n||Q0}ho.prototype.isReactComponent={};ho.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ho.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function tg(){}tg.prototype=ho.prototype;function Zd(t,e,n){this.props=t,this.context=e,this.refs=eg,this.updater=n||Q0}var Jd=Zd.prototype=new tg;Jd.constructor=Zd;j0(Jd,ho.prototype);Jd.isPureReactComponent=!0;var wp=Array.isArray,ng=Object.prototype.hasOwnProperty,Qd={current:null},ig={key:!0,ref:!0,__self:!0,__source:!0};function rg(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)ng.call(e,i)&&!ig.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Ra,type:t,key:s,ref:o,props:r,_owner:Qd.current}}function Mx(t,e){return{$$typeof:Ra,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function jd(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ra}function yx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Tp=/\/+/g;function ju(t,e){return typeof t=="object"&&t!==null&&t.key!=null?yx(""+t.key):e.toString(36)}function Nl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Ra:case cx:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+ju(o,0):i,wp(r)?(n="",t!=null&&(n=t.replace(Tp,"$&/")+"/"),Nl(r,e,n,"",function(u){return u})):r!=null&&(jd(r)&&(r=Mx(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Tp,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",wp(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+ju(s,a);o+=Nl(s,e,n,l,r)}else if(l=Sx(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+ju(s,a++),o+=Nl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function ka(t,e,n){if(t==null)return t;var i=[],r=0;return Nl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Ex(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var An={current:null},Il={transition:null},wx={ReactCurrentDispatcher:An,ReactCurrentBatchConfig:Il,ReactCurrentOwner:Qd};function sg(){throw Error("act(...) is not supported in production builds of React.")}Ze.Children={map:ka,forEach:function(t,e,n){ka(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return ka(t,function(){e++}),e},toArray:function(t){return ka(t,function(e){return e})||[]},only:function(t){if(!jd(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Ze.Component=ho;Ze.Fragment=fx;Ze.Profiler=hx;Ze.PureComponent=Zd;Ze.StrictMode=dx;Ze.Suspense=vx;Ze.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=wx;Ze.act=sg;Ze.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=j0({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Qd.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)ng.call(e,l)&&!ig.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:Ra,type:t.type,key:r,ref:s,props:i,_owner:o}};Ze.createContext=function(t){return t={$$typeof:mx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:px,_context:t},t.Consumer=t};Ze.createElement=rg;Ze.createFactory=function(t){var e=rg.bind(null,t);return e.type=t,e};Ze.createRef=function(){return{current:null}};Ze.forwardRef=function(t){return{$$typeof:gx,render:t}};Ze.isValidElement=jd;Ze.lazy=function(t){return{$$typeof:xx,_payload:{_status:-1,_result:t},_init:Ex}};Ze.memo=function(t,e){return{$$typeof:_x,type:t,compare:e===void 0?null:e}};Ze.startTransition=function(t){var e=Il.transition;Il.transition={};try{t()}finally{Il.transition=e}};Ze.unstable_act=sg;Ze.useCallback=function(t,e){return An.current.useCallback(t,e)};Ze.useContext=function(t){return An.current.useContext(t)};Ze.useDebugValue=function(){};Ze.useDeferredValue=function(t){return An.current.useDeferredValue(t)};Ze.useEffect=function(t,e){return An.current.useEffect(t,e)};Ze.useId=function(){return An.current.useId()};Ze.useImperativeHandle=function(t,e,n){return An.current.useImperativeHandle(t,e,n)};Ze.useInsertionEffect=function(t,e){return An.current.useInsertionEffect(t,e)};Ze.useLayoutEffect=function(t,e){return An.current.useLayoutEffect(t,e)};Ze.useMemo=function(t,e){return An.current.useMemo(t,e)};Ze.useReducer=function(t,e,n){return An.current.useReducer(t,e,n)};Ze.useRef=function(t){return An.current.useRef(t)};Ze.useState=function(t){return An.current.useState(t)};Ze.useSyncExternalStore=function(t,e,n){return An.current.useSyncExternalStore(t,e,n)};Ze.useTransition=function(){return An.current.useTransition()};Ze.version="18.3.1";J0.exports=Ze;var qo=J0.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tx=qo,Ax=Symbol.for("react.element"),Rx=Symbol.for("react.fragment"),Cx=Object.prototype.hasOwnProperty,bx=Tx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Px={key:!0,ref:!0,__self:!0,__source:!0};function og(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Cx.call(e,i)&&!Px.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Ax,type:t,key:s,ref:o,props:r,_owner:bx.current}}Lu.Fragment=Rx;Lu.jsx=og;Lu.jsxs=og;Z0.exports=Lu;var ag=Z0.exports;const Lx="arcade-sdk",Nx="arcade-host",lg=2,af=/^[a-z][a-z0-9-]{1,23}$/,ug=4096;let Dl={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Ap=!1,lf=new Set,uf="",cf=null,$o=!1,ff=null,Bo=!1,Ul="",zo=null;function Xr(t){window.parent!==window&&window.parent.postMessage({ns:Lx,v:lg,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==Nx||e.v!==lg||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(lf=new Set(e.owned.filter(n=>typeof n=="string"&&af.test(n))),typeof e.saved=="string"&&e.saved.length<=ug&&(uf=e.saved),Bo=e.store===!0,Ul=typeof e.coin=="string"&&af.test(e.coin)?e.coin:"",zo==null||zo(),zo=null):e.type==="continue"&&$o&&cf?($o=!1,cf()):e.type==="pause"&&ff&&ff())});function Ix(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);zo=()=>{window.clearTimeout(n),e()},Xr({type:"hello"})})}const ln={ready(){Ap||(Ap=!0,Xr({type:"ready"}))},gameplayStart(){$o=!1,Xr({type:"gameplayStart"})},gameOver(t,e){$o=!e,Xr({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){Dl=t},owns(t){return lf.has(t)},setOwnedForPreview(t){lf=new Set(t.filter(e=>af.test(e)))},onContinue(t){cf=t},onPause(t){ff=t},hasStore(){return Bo},hasContinue(){return Bo&&Ul!==""},openStore(){Bo&&Xr({type:"store"})},offerContinue(){Bo&&Ul&&$o&&Xr({type:"store",item:Ul})},loadSaved(){return uf},save(t){t.length>ug||(uf=t,Xr({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Dl,stats:{...Dl.stats},camera:[...Dl.camera]}),writable:!1,configurable:!1});var cg={exports:{}},$n={},fg={exports:{}},dg={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(G,B){var Y=G.length;G.push(B);e:for(;0<Y;){var Q=Y-1>>>1,ve=G[Q];if(0<r(ve,B))G[Q]=B,G[Y]=ve,Y=Q;else break e}}function n(G){return G.length===0?null:G[0]}function i(G){if(G.length===0)return null;var B=G[0],Y=G.pop();if(Y!==B){G[0]=Y;e:for(var Q=0,ve=G.length,De=ve>>>1;Q<De;){var $=2*(Q+1)-1,oe=G[$],he=$+1,ge=G[he];if(0>r(oe,Y))he<ve&&0>r(ge,oe)?(G[Q]=ge,G[he]=Y,Q=he):(G[Q]=oe,G[$]=Y,Q=$);else if(he<ve&&0>r(ge,Y))G[Q]=ge,G[he]=Y,Q=he;else break e}}return B}function r(G,B){var Y=G.sortIndex-B.sortIndex;return Y!==0?Y:G.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],u=[],f=1,p=null,h=3,_=!1,v=!1,x=!1,d=typeof setTimeout=="function"?setTimeout:null,c=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(G){for(var B=n(u);B!==null;){if(B.callback===null)i(u);else if(B.startTime<=G)i(u),B.sortIndex=B.expirationTime,e(l,B);else break;B=n(u)}}function M(G){if(x=!1,S(G),!v)if(n(l)!==null)v=!0,J(T);else{var B=n(u);B!==null&&z(M,B.startTime-G)}}function T(G,B){v=!1,x&&(x=!1,c(y),y=-1),_=!0;var Y=h;try{for(S(B),p=n(l);p!==null&&(!(p.expirationTime>B)||G&&!P());){var Q=p.callback;if(typeof Q=="function"){p.callback=null,h=p.priorityLevel;var ve=Q(p.expirationTime<=B);B=t.unstable_now(),typeof ve=="function"?p.callback=ve:p===n(l)&&i(l),S(B)}else i(l);p=n(l)}if(p!==null)var De=!0;else{var $=n(u);$!==null&&z(M,$.startTime-B),De=!1}return De}finally{p=null,h=Y,_=!1}}var w=!1,g=null,y=-1,b=5,C=-1;function P(){return!(t.unstable_now()-C<b)}function N(){if(g!==null){var G=t.unstable_now();C=G;var B=!0;try{B=g(!0,G)}finally{B?F():(w=!1,g=null)}}else w=!1}var F;if(typeof m=="function")F=function(){m(N)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,V=L.port2;L.port1.onmessage=N,F=function(){V.postMessage(null)}}else F=function(){d(N,0)};function J(G){g=G,w||(w=!0,F())}function z(G,B){y=d(function(){G(t.unstable_now())},B)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(G){G.callback=null},t.unstable_continueExecution=function(){v||_||(v=!0,J(T))},t.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<G?Math.floor(1e3/G):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(G){switch(h){case 1:case 2:case 3:var B=3;break;default:B=h}var Y=h;h=B;try{return G()}finally{h=Y}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(G,B){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var Y=h;h=G;try{return B()}finally{h=Y}},t.unstable_scheduleCallback=function(G,B,Y){var Q=t.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?Q+Y:Q):Y=Q,G){case 1:var ve=-1;break;case 2:ve=250;break;case 5:ve=1073741823;break;case 4:ve=1e4;break;default:ve=5e3}return ve=Y+ve,G={id:f++,callback:B,priorityLevel:G,startTime:Y,expirationTime:ve,sortIndex:-1},Y>Q?(G.sortIndex=Y,e(u,G),n(l)===null&&G===n(u)&&(x?(c(y),y=-1):x=!0,z(M,Y-Q))):(G.sortIndex=ve,e(l,G),v||_||(v=!0,J(T))),G},t.unstable_shouldYield=P,t.unstable_wrapCallback=function(G){var B=h;return function(){var Y=h;h=B;try{return G.apply(this,arguments)}finally{h=Y}}}})(dg);fg.exports=dg;var Dx=fg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ux=qo,qn=Dx;function me(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var hg=new Set,sa={};function hs(t,e){eo(t,e),eo(t+"Capture",e)}function eo(t,e){for(sa[t]=e,t=0;t<e.length;t++)hg.add(e[t])}var ji=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),df=Object.prototype.hasOwnProperty,Fx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Rp={},Cp={};function Ox(t){return df.call(Cp,t)?!0:df.call(Rp,t)?!1:Fx.test(t)?Cp[t]=!0:(Rp[t]=!0,!1)}function kx(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Bx(t,e,n,i){if(e===null||typeof e>"u"||kx(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Rn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var nn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){nn[t]=new Rn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];nn[e]=new Rn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){nn[t]=new Rn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){nn[t]=new Rn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){nn[t]=new Rn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){nn[t]=new Rn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){nn[t]=new Rn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){nn[t]=new Rn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){nn[t]=new Rn(t,5,!1,t.toLowerCase(),null,!1,!1)});var eh=/[\-:]([a-z])/g;function th(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(eh,th);nn[e]=new Rn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(eh,th);nn[e]=new Rn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(eh,th);nn[e]=new Rn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){nn[t]=new Rn(t,1,!1,t.toLowerCase(),null,!1,!1)});nn.xlinkHref=new Rn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){nn[t]=new Rn(t,1,!1,t.toLowerCase(),null,!0,!0)});function nh(t,e,n,i){var r=nn.hasOwnProperty(e)?nn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Bx(e,n,r,i)&&(n=null),i||r===null?Ox(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var rr=Ux.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ba=Symbol.for("react.element"),Ds=Symbol.for("react.portal"),Us=Symbol.for("react.fragment"),ih=Symbol.for("react.strict_mode"),hf=Symbol.for("react.profiler"),pg=Symbol.for("react.provider"),mg=Symbol.for("react.context"),rh=Symbol.for("react.forward_ref"),pf=Symbol.for("react.suspense"),mf=Symbol.for("react.suspense_list"),sh=Symbol.for("react.memo"),hr=Symbol.for("react.lazy"),gg=Symbol.for("react.offscreen"),bp=Symbol.iterator;function Mo(t){return t===null||typeof t!="object"?null:(t=bp&&t[bp]||t["@@iterator"],typeof t=="function"?t:null)}var Lt=Object.assign,ec;function Ho(t){if(ec===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);ec=e&&e[1]||""}return`
`+ec+t}var tc=!1;function nc(t,e){if(!t||tc)return"";tc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{tc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Ho(t):""}function zx(t){switch(t.tag){case 5:return Ho(t.type);case 16:return Ho("Lazy");case 13:return Ho("Suspense");case 19:return Ho("SuspenseList");case 0:case 2:case 15:return t=nc(t.type,!1),t;case 11:return t=nc(t.type.render,!1),t;case 1:return t=nc(t.type,!0),t;default:return""}}function gf(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Us:return"Fragment";case Ds:return"Portal";case hf:return"Profiler";case ih:return"StrictMode";case pf:return"Suspense";case mf:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case mg:return(t.displayName||"Context")+".Consumer";case pg:return(t._context.displayName||"Context")+".Provider";case rh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case sh:return e=t.displayName||null,e!==null?e:gf(t.type)||"Memo";case hr:e=t._payload,t=t._init;try{return gf(t(e))}catch{}}return null}function Hx(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return gf(e);case 8:return e===ih?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Lr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function vg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Gx(t){var e=vg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function za(t){t._valueTracker||(t._valueTracker=Gx(t))}function _g(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=vg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function jl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function vf(t,e){var n=e.checked;return Lt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Pp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Lr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function xg(t,e){e=e.checked,e!=null&&nh(t,"checked",e,!1)}function _f(t,e){xg(t,e);var n=Lr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?xf(t,e.type,n):e.hasOwnProperty("defaultValue")&&xf(t,e.type,Lr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Lp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function xf(t,e,n){(e!=="number"||jl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Go=Array.isArray;function Ys(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Lr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Sf(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(me(91));return Lt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Np(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(me(92));if(Go(n)){if(1<n.length)throw Error(me(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Lr(n)}}function Sg(t,e){var n=Lr(e.value),i=Lr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Ip(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Mg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Mf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Mg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ha,yg=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Ha=Ha||document.createElement("div"),Ha.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ha.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function oa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Ko={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Vx=["Webkit","ms","Moz","O"];Object.keys(Ko).forEach(function(t){Vx.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Ko[e]=Ko[t]})});function Eg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Ko.hasOwnProperty(t)&&Ko[t]?(""+e).trim():e+"px"}function wg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Eg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var Wx=Lt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yf(t,e){if(e){if(Wx[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(me(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(me(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(me(61))}if(e.style!=null&&typeof e.style!="object")throw Error(me(62))}}function Ef(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wf=null;function oh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Tf=null,qs=null,$s=null;function Dp(t){if(t=Pa(t)){if(typeof Tf!="function")throw Error(me(280));var e=t.stateNode;e&&(e=Fu(e),Tf(t.stateNode,t.type,e))}}function Tg(t){qs?$s?$s.push(t):$s=[t]:qs=t}function Ag(){if(qs){var t=qs,e=$s;if($s=qs=null,Dp(t),e)for(t=0;t<e.length;t++)Dp(e[t])}}function Rg(t,e){return t(e)}function Cg(){}var ic=!1;function bg(t,e,n){if(ic)return t(e,n);ic=!0;try{return Rg(t,e,n)}finally{ic=!1,(qs!==null||$s!==null)&&(Cg(),Ag())}}function aa(t,e){var n=t.stateNode;if(n===null)return null;var i=Fu(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(me(231,e,typeof n));return n}var Af=!1;if(ji)try{var yo={};Object.defineProperty(yo,"passive",{get:function(){Af=!0}}),window.addEventListener("test",yo,yo),window.removeEventListener("test",yo,yo)}catch{Af=!1}function Xx(t,e,n,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(f){this.onError(f)}}var Zo=!1,eu=null,tu=!1,Rf=null,Yx={onError:function(t){Zo=!0,eu=t}};function qx(t,e,n,i,r,s,o,a,l){Zo=!1,eu=null,Xx.apply(Yx,arguments)}function $x(t,e,n,i,r,s,o,a,l){if(qx.apply(this,arguments),Zo){if(Zo){var u=eu;Zo=!1,eu=null}else throw Error(me(198));tu||(tu=!0,Rf=u)}}function ps(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Pg(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Up(t){if(ps(t)!==t)throw Error(me(188))}function Kx(t){var e=t.alternate;if(!e){if(e=ps(t),e===null)throw Error(me(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Up(r),t;if(s===i)return Up(r),e;s=s.sibling}throw Error(me(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(me(189))}}if(n.alternate!==i)throw Error(me(190))}if(n.tag!==3)throw Error(me(188));return n.stateNode.current===n?t:e}function Lg(t){return t=Kx(t),t!==null?Ng(t):null}function Ng(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Ng(t);if(e!==null)return e;t=t.sibling}return null}var Ig=qn.unstable_scheduleCallback,Fp=qn.unstable_cancelCallback,Zx=qn.unstable_shouldYield,Jx=qn.unstable_requestPaint,Dt=qn.unstable_now,Qx=qn.unstable_getCurrentPriorityLevel,ah=qn.unstable_ImmediatePriority,Dg=qn.unstable_UserBlockingPriority,nu=qn.unstable_NormalPriority,jx=qn.unstable_LowPriority,Ug=qn.unstable_IdlePriority,Nu=null,Ci=null;function eS(t){if(Ci&&typeof Ci.onCommitFiberRoot=="function")try{Ci.onCommitFiberRoot(Nu,t,void 0,(t.current.flags&128)===128)}catch{}}var gi=Math.clz32?Math.clz32:iS,tS=Math.log,nS=Math.LN2;function iS(t){return t>>>=0,t===0?32:31-(tS(t)/nS|0)|0}var Ga=64,Va=4194304;function Vo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function iu(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=Vo(a):(s&=o,s!==0&&(i=Vo(s)))}else o=n&~r,o!==0?i=Vo(o):s!==0&&(i=Vo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-gi(e),r=1<<n,i|=t[n],e&=~r;return i}function rS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function sS(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-gi(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=rS(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Cf(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Fg(){var t=Ga;return Ga<<=1,!(Ga&4194240)&&(Ga=64),t}function rc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Ca(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-gi(e),t[e]=n}function oS(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-gi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function lh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-gi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var ht=0;function Og(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var kg,uh,Bg,zg,Hg,bf=!1,Wa=[],Er=null,wr=null,Tr=null,la=new Map,ua=new Map,gr=[],aS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Op(t,e){switch(t){case"focusin":case"focusout":Er=null;break;case"dragenter":case"dragleave":wr=null;break;case"mouseover":case"mouseout":Tr=null;break;case"pointerover":case"pointerout":la.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ua.delete(e.pointerId)}}function Eo(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Pa(e),e!==null&&uh(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function lS(t,e,n,i,r){switch(e){case"focusin":return Er=Eo(Er,t,e,n,i,r),!0;case"dragenter":return wr=Eo(wr,t,e,n,i,r),!0;case"mouseover":return Tr=Eo(Tr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return la.set(s,Eo(la.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,ua.set(s,Eo(ua.get(s)||null,t,e,n,i,r)),!0}return!1}function Gg(t){var e=Kr(t.target);if(e!==null){var n=ps(e);if(n!==null){if(e=n.tag,e===13){if(e=Pg(n),e!==null){t.blockedOn=e,Hg(t.priority,function(){Bg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Fl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Pf(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);wf=i,n.target.dispatchEvent(i),wf=null}else return e=Pa(n),e!==null&&uh(e),t.blockedOn=n,!1;e.shift()}return!0}function kp(t,e,n){Fl(t)&&n.delete(e)}function uS(){bf=!1,Er!==null&&Fl(Er)&&(Er=null),wr!==null&&Fl(wr)&&(wr=null),Tr!==null&&Fl(Tr)&&(Tr=null),la.forEach(kp),ua.forEach(kp)}function wo(t,e){t.blockedOn===e&&(t.blockedOn=null,bf||(bf=!0,qn.unstable_scheduleCallback(qn.unstable_NormalPriority,uS)))}function ca(t){function e(r){return wo(r,t)}if(0<Wa.length){wo(Wa[0],t);for(var n=1;n<Wa.length;n++){var i=Wa[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Er!==null&&wo(Er,t),wr!==null&&wo(wr,t),Tr!==null&&wo(Tr,t),la.forEach(e),ua.forEach(e),n=0;n<gr.length;n++)i=gr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<gr.length&&(n=gr[0],n.blockedOn===null);)Gg(n),n.blockedOn===null&&gr.shift()}var Ks=rr.ReactCurrentBatchConfig,ru=!0;function cS(t,e,n,i){var r=ht,s=Ks.transition;Ks.transition=null;try{ht=1,ch(t,e,n,i)}finally{ht=r,Ks.transition=s}}function fS(t,e,n,i){var r=ht,s=Ks.transition;Ks.transition=null;try{ht=4,ch(t,e,n,i)}finally{ht=r,Ks.transition=s}}function ch(t,e,n,i){if(ru){var r=Pf(t,e,n,i);if(r===null)pc(t,e,i,su,n),Op(t,i);else if(lS(r,t,e,n,i))i.stopPropagation();else if(Op(t,i),e&4&&-1<aS.indexOf(t)){for(;r!==null;){var s=Pa(r);if(s!==null&&kg(s),s=Pf(t,e,n,i),s===null&&pc(t,e,i,su,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else pc(t,e,i,null,n)}}var su=null;function Pf(t,e,n,i){if(su=null,t=oh(i),t=Kr(t),t!==null)if(e=ps(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Pg(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return su=t,null}function Vg(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Qx()){case ah:return 1;case Dg:return 4;case nu:case jx:return 16;case Ug:return 536870912;default:return 16}default:return 16}}var xr=null,fh=null,Ol=null;function Wg(){if(Ol)return Ol;var t,e=fh,n=e.length,i,r="value"in xr?xr.value:xr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Ol=r.slice(t,1<i?1-i:void 0)}function kl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Xa(){return!0}function Bp(){return!1}function Kn(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Xa:Bp,this.isPropagationStopped=Bp,this}return Lt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Xa)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Xa)},persist:function(){},isPersistent:Xa}),e}var po={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},dh=Kn(po),ba=Lt({},po,{view:0,detail:0}),dS=Kn(ba),sc,oc,To,Iu=Lt({},ba,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==To&&(To&&t.type==="mousemove"?(sc=t.screenX-To.screenX,oc=t.screenY-To.screenY):oc=sc=0,To=t),sc)},movementY:function(t){return"movementY"in t?t.movementY:oc}}),zp=Kn(Iu),hS=Lt({},Iu,{dataTransfer:0}),pS=Kn(hS),mS=Lt({},ba,{relatedTarget:0}),ac=Kn(mS),gS=Lt({},po,{animationName:0,elapsedTime:0,pseudoElement:0}),vS=Kn(gS),_S=Lt({},po,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),xS=Kn(_S),SS=Lt({},po,{data:0}),Hp=Kn(SS),MS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ES={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function wS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=ES[t])?!!e[t]:!1}function hh(){return wS}var TS=Lt({},ba,{key:function(t){if(t.key){var e=MS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=kl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?yS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hh,charCode:function(t){return t.type==="keypress"?kl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?kl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),AS=Kn(TS),RS=Lt({},Iu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Gp=Kn(RS),CS=Lt({},ba,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hh}),bS=Kn(CS),PS=Lt({},po,{propertyName:0,elapsedTime:0,pseudoElement:0}),LS=Kn(PS),NS=Lt({},Iu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),IS=Kn(NS),DS=[9,13,27,32],ph=ji&&"CompositionEvent"in window,Jo=null;ji&&"documentMode"in document&&(Jo=document.documentMode);var US=ji&&"TextEvent"in window&&!Jo,Xg=ji&&(!ph||Jo&&8<Jo&&11>=Jo),Vp=" ",Wp=!1;function Yg(t,e){switch(t){case"keyup":return DS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function qg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Fs=!1;function FS(t,e){switch(t){case"compositionend":return qg(e);case"keypress":return e.which!==32?null:(Wp=!0,Vp);case"textInput":return t=e.data,t===Vp&&Wp?null:t;default:return null}}function OS(t,e){if(Fs)return t==="compositionend"||!ph&&Yg(t,e)?(t=Wg(),Ol=fh=xr=null,Fs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Xg&&e.locale!=="ko"?null:e.data;default:return null}}var kS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Xp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!kS[t.type]:e==="textarea"}function $g(t,e,n,i){Tg(i),e=ou(e,"onChange"),0<e.length&&(n=new dh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Qo=null,fa=null;function BS(t){sv(t,0)}function Du(t){var e=Bs(t);if(_g(e))return t}function zS(t,e){if(t==="change")return e}var Kg=!1;if(ji){var lc;if(ji){var uc="oninput"in document;if(!uc){var Yp=document.createElement("div");Yp.setAttribute("oninput","return;"),uc=typeof Yp.oninput=="function"}lc=uc}else lc=!1;Kg=lc&&(!document.documentMode||9<document.documentMode)}function qp(){Qo&&(Qo.detachEvent("onpropertychange",Zg),fa=Qo=null)}function Zg(t){if(t.propertyName==="value"&&Du(fa)){var e=[];$g(e,fa,t,oh(t)),bg(BS,e)}}function HS(t,e,n){t==="focusin"?(qp(),Qo=e,fa=n,Qo.attachEvent("onpropertychange",Zg)):t==="focusout"&&qp()}function GS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Du(fa)}function VS(t,e){if(t==="click")return Du(e)}function WS(t,e){if(t==="input"||t==="change")return Du(e)}function XS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var _i=typeof Object.is=="function"?Object.is:XS;function da(t,e){if(_i(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!df.call(e,r)||!_i(t[r],e[r]))return!1}return!0}function $p(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Kp(t,e){var n=$p(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=$p(n)}}function Jg(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Jg(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Qg(){for(var t=window,e=jl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=jl(t.document)}return e}function mh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function YS(t){var e=Qg(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Jg(n.ownerDocument.documentElement,n)){if(i!==null&&mh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Kp(n,s);var o=Kp(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var qS=ji&&"documentMode"in document&&11>=document.documentMode,Os=null,Lf=null,jo=null,Nf=!1;function Zp(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Nf||Os==null||Os!==jl(i)||(i=Os,"selectionStart"in i&&mh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),jo&&da(jo,i)||(jo=i,i=ou(Lf,"onSelect"),0<i.length&&(e=new dh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Os)))}function Ya(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var ks={animationend:Ya("Animation","AnimationEnd"),animationiteration:Ya("Animation","AnimationIteration"),animationstart:Ya("Animation","AnimationStart"),transitionend:Ya("Transition","TransitionEnd")},cc={},jg={};ji&&(jg=document.createElement("div").style,"AnimationEvent"in window||(delete ks.animationend.animation,delete ks.animationiteration.animation,delete ks.animationstart.animation),"TransitionEvent"in window||delete ks.transitionend.transition);function Uu(t){if(cc[t])return cc[t];if(!ks[t])return t;var e=ks[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in jg)return cc[t]=e[n];return t}var ev=Uu("animationend"),tv=Uu("animationiteration"),nv=Uu("animationstart"),iv=Uu("transitionend"),rv=new Map,Jp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Dr(t,e){rv.set(t,e),hs(e,[t])}for(var fc=0;fc<Jp.length;fc++){var dc=Jp[fc],$S=dc.toLowerCase(),KS=dc[0].toUpperCase()+dc.slice(1);Dr($S,"on"+KS)}Dr(ev,"onAnimationEnd");Dr(tv,"onAnimationIteration");Dr(nv,"onAnimationStart");Dr("dblclick","onDoubleClick");Dr("focusin","onFocus");Dr("focusout","onBlur");Dr(iv,"onTransitionEnd");eo("onMouseEnter",["mouseout","mouseover"]);eo("onMouseLeave",["mouseout","mouseover"]);eo("onPointerEnter",["pointerout","pointerover"]);eo("onPointerLeave",["pointerout","pointerover"]);hs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));hs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));hs("onBeforeInput",["compositionend","keypress","textInput","paste"]);hs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));hs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));hs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Wo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ZS=new Set("cancel close invalid load scroll toggle".split(" ").concat(Wo));function Qp(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,$x(i,e,void 0,t),t.currentTarget=null}function sv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Qp(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Qp(r,a,u),s=l}}}if(tu)throw t=Rf,tu=!1,Rf=null,t}function yt(t,e){var n=e[Of];n===void 0&&(n=e[Of]=new Set);var i=t+"__bubble";n.has(i)||(ov(e,t,2,!1),n.add(i))}function hc(t,e,n){var i=0;e&&(i|=4),ov(n,t,i,e)}var qa="_reactListening"+Math.random().toString(36).slice(2);function ha(t){if(!t[qa]){t[qa]=!0,hg.forEach(function(n){n!=="selectionchange"&&(ZS.has(n)||hc(n,!1,t),hc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[qa]||(e[qa]=!0,hc("selectionchange",!1,e))}}function ov(t,e,n,i){switch(Vg(e)){case 1:var r=cS;break;case 4:r=fS;break;default:r=ch}n=r.bind(null,e,n,t),r=void 0,!Af||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function pc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Kr(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}bg(function(){var u=s,f=oh(n),p=[];e:{var h=rv.get(t);if(h!==void 0){var _=dh,v=t;switch(t){case"keypress":if(kl(n)===0)break e;case"keydown":case"keyup":_=AS;break;case"focusin":v="focus",_=ac;break;case"focusout":v="blur",_=ac;break;case"beforeblur":case"afterblur":_=ac;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":_=zp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":_=pS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":_=bS;break;case ev:case tv:case nv:_=vS;break;case iv:_=LS;break;case"scroll":_=dS;break;case"wheel":_=IS;break;case"copy":case"cut":case"paste":_=xS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":_=Gp}var x=(e&4)!==0,d=!x&&t==="scroll",c=x?h!==null?h+"Capture":null:h;x=[];for(var m=u,S;m!==null;){S=m;var M=S.stateNode;if(S.tag===5&&M!==null&&(S=M,c!==null&&(M=aa(m,c),M!=null&&x.push(pa(m,M,S)))),d)break;m=m.return}0<x.length&&(h=new _(h,v,null,n,f),p.push({event:h,listeners:x}))}}if(!(e&7)){e:{if(h=t==="mouseover"||t==="pointerover",_=t==="mouseout"||t==="pointerout",h&&n!==wf&&(v=n.relatedTarget||n.fromElement)&&(Kr(v)||v[er]))break e;if((_||h)&&(h=f.window===f?f:(h=f.ownerDocument)?h.defaultView||h.parentWindow:window,_?(v=n.relatedTarget||n.toElement,_=u,v=v?Kr(v):null,v!==null&&(d=ps(v),v!==d||v.tag!==5&&v.tag!==6)&&(v=null)):(_=null,v=u),_!==v)){if(x=zp,M="onMouseLeave",c="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(x=Gp,M="onPointerLeave",c="onPointerEnter",m="pointer"),d=_==null?h:Bs(_),S=v==null?h:Bs(v),h=new x(M,m+"leave",_,n,f),h.target=d,h.relatedTarget=S,M=null,Kr(f)===u&&(x=new x(c,m+"enter",v,n,f),x.target=S,x.relatedTarget=d,M=x),d=M,_&&v)t:{for(x=_,c=v,m=0,S=x;S;S=_s(S))m++;for(S=0,M=c;M;M=_s(M))S++;for(;0<m-S;)x=_s(x),m--;for(;0<S-m;)c=_s(c),S--;for(;m--;){if(x===c||c!==null&&x===c.alternate)break t;x=_s(x),c=_s(c)}x=null}else x=null;_!==null&&jp(p,h,_,x,!1),v!==null&&d!==null&&jp(p,d,v,x,!0)}}e:{if(h=u?Bs(u):window,_=h.nodeName&&h.nodeName.toLowerCase(),_==="select"||_==="input"&&h.type==="file")var T=zS;else if(Xp(h))if(Kg)T=WS;else{T=GS;var w=HS}else(_=h.nodeName)&&_.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(T=VS);if(T&&(T=T(t,u))){$g(p,T,n,f);break e}w&&w(t,h,u),t==="focusout"&&(w=h._wrapperState)&&w.controlled&&h.type==="number"&&xf(h,"number",h.value)}switch(w=u?Bs(u):window,t){case"focusin":(Xp(w)||w.contentEditable==="true")&&(Os=w,Lf=u,jo=null);break;case"focusout":jo=Lf=Os=null;break;case"mousedown":Nf=!0;break;case"contextmenu":case"mouseup":case"dragend":Nf=!1,Zp(p,n,f);break;case"selectionchange":if(qS)break;case"keydown":case"keyup":Zp(p,n,f)}var g;if(ph)e:{switch(t){case"compositionstart":var y="onCompositionStart";break e;case"compositionend":y="onCompositionEnd";break e;case"compositionupdate":y="onCompositionUpdate";break e}y=void 0}else Fs?Yg(t,n)&&(y="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(y="onCompositionStart");y&&(Xg&&n.locale!=="ko"&&(Fs||y!=="onCompositionStart"?y==="onCompositionEnd"&&Fs&&(g=Wg()):(xr=f,fh="value"in xr?xr.value:xr.textContent,Fs=!0)),w=ou(u,y),0<w.length&&(y=new Hp(y,t,null,n,f),p.push({event:y,listeners:w}),g?y.data=g:(g=qg(n),g!==null&&(y.data=g)))),(g=US?FS(t,n):OS(t,n))&&(u=ou(u,"onBeforeInput"),0<u.length&&(f=new Hp("onBeforeInput","beforeinput",null,n,f),p.push({event:f,listeners:u}),f.data=g))}sv(p,e)})}function pa(t,e,n){return{instance:t,listener:e,currentTarget:n}}function ou(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=aa(t,n),s!=null&&i.unshift(pa(t,s,r)),s=aa(t,e),s!=null&&i.push(pa(t,s,r))),t=t.return}return i}function _s(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function jp(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=aa(n,s),l!=null&&o.unshift(pa(n,l,a))):r||(l=aa(n,s),l!=null&&o.push(pa(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var JS=/\r\n?/g,QS=/\u0000|\uFFFD/g;function em(t){return(typeof t=="string"?t:""+t).replace(JS,`
`).replace(QS,"")}function $a(t,e,n){if(e=em(e),em(t)!==e&&n)throw Error(me(425))}function au(){}var If=null,Df=null;function Uf(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Ff=typeof setTimeout=="function"?setTimeout:void 0,jS=typeof clearTimeout=="function"?clearTimeout:void 0,tm=typeof Promise=="function"?Promise:void 0,eM=typeof queueMicrotask=="function"?queueMicrotask:typeof tm<"u"?function(t){return tm.resolve(null).then(t).catch(tM)}:Ff;function tM(t){setTimeout(function(){throw t})}function mc(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ca(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ca(e)}function Ar(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function nm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var mo=Math.random().toString(36).slice(2),Ti="__reactFiber$"+mo,ma="__reactProps$"+mo,er="__reactContainer$"+mo,Of="__reactEvents$"+mo,nM="__reactListeners$"+mo,iM="__reactHandles$"+mo;function Kr(t){var e=t[Ti];if(e)return e;for(var n=t.parentNode;n;){if(e=n[er]||n[Ti]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=nm(t);t!==null;){if(n=t[Ti])return n;t=nm(t)}return e}t=n,n=t.parentNode}return null}function Pa(t){return t=t[Ti]||t[er],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Bs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(me(33))}function Fu(t){return t[ma]||null}var kf=[],zs=-1;function Ur(t){return{current:t}}function Et(t){0>zs||(t.current=kf[zs],kf[zs]=null,zs--)}function St(t,e){zs++,kf[zs]=t.current,t.current=e}var Nr={},gn=Ur(Nr),Dn=Ur(!1),rs=Nr;function to(t,e){var n=t.type.contextTypes;if(!n)return Nr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Un(t){return t=t.childContextTypes,t!=null}function lu(){Et(Dn),Et(gn)}function im(t,e,n){if(gn.current!==Nr)throw Error(me(168));St(gn,e),St(Dn,n)}function av(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(me(108,Hx(t)||"Unknown",r));return Lt({},n,i)}function uu(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Nr,rs=gn.current,St(gn,t),St(Dn,Dn.current),!0}function rm(t,e,n){var i=t.stateNode;if(!i)throw Error(me(169));n?(t=av(t,e,rs),i.__reactInternalMemoizedMergedChildContext=t,Et(Dn),Et(gn),St(gn,t)):Et(Dn),St(Dn,n)}var Vi=null,Ou=!1,gc=!1;function lv(t){Vi===null?Vi=[t]:Vi.push(t)}function rM(t){Ou=!0,lv(t)}function Fr(){if(!gc&&Vi!==null){gc=!0;var t=0,e=ht;try{var n=Vi;for(ht=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Vi=null,Ou=!1}catch(r){throw Vi!==null&&(Vi=Vi.slice(t+1)),Ig(ah,Fr),r}finally{ht=e,gc=!1}}return null}var Hs=[],Gs=0,cu=null,fu=0,jn=[],ei=0,ss=null,qi=1,$i="";function Yr(t,e){Hs[Gs++]=fu,Hs[Gs++]=cu,cu=t,fu=e}function uv(t,e,n){jn[ei++]=qi,jn[ei++]=$i,jn[ei++]=ss,ss=t;var i=qi;t=$i;var r=32-gi(i)-1;i&=~(1<<r),n+=1;var s=32-gi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,qi=1<<32-gi(e)+r|n<<r|i,$i=s+t}else qi=1<<s|n<<r|i,$i=t}function gh(t){t.return!==null&&(Yr(t,1),uv(t,1,0))}function vh(t){for(;t===cu;)cu=Hs[--Gs],Hs[Gs]=null,fu=Hs[--Gs],Hs[Gs]=null;for(;t===ss;)ss=jn[--ei],jn[ei]=null,$i=jn[--ei],jn[ei]=null,qi=jn[--ei],jn[ei]=null}var Yn=null,Xn=null,Tt=!1,di=null;function cv(t,e){var n=ti(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function sm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Yn=t,Xn=Ar(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Yn=t,Xn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ss!==null?{id:qi,overflow:$i}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=ti(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Yn=t,Xn=null,!0):!1;default:return!1}}function Bf(t){return(t.mode&1)!==0&&(t.flags&128)===0}function zf(t){if(Tt){var e=Xn;if(e){var n=e;if(!sm(t,e)){if(Bf(t))throw Error(me(418));e=Ar(n.nextSibling);var i=Yn;e&&sm(t,e)?cv(i,n):(t.flags=t.flags&-4097|2,Tt=!1,Yn=t)}}else{if(Bf(t))throw Error(me(418));t.flags=t.flags&-4097|2,Tt=!1,Yn=t}}}function om(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Yn=t}function Ka(t){if(t!==Yn)return!1;if(!Tt)return om(t),Tt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Uf(t.type,t.memoizedProps)),e&&(e=Xn)){if(Bf(t))throw fv(),Error(me(418));for(;e;)cv(t,e),e=Ar(e.nextSibling)}if(om(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(me(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Xn=Ar(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Xn=null}}else Xn=Yn?Ar(t.stateNode.nextSibling):null;return!0}function fv(){for(var t=Xn;t;)t=Ar(t.nextSibling)}function no(){Xn=Yn=null,Tt=!1}function _h(t){di===null?di=[t]:di.push(t)}var sM=rr.ReactCurrentBatchConfig;function Ao(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(me(309));var i=n.stateNode}if(!i)throw Error(me(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(me(284));if(!n._owner)throw Error(me(290,t))}return t}function Za(t,e){throw t=Object.prototype.toString.call(e),Error(me(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function am(t){var e=t._init;return e(t._payload)}function dv(t){function e(c,m){if(t){var S=c.deletions;S===null?(c.deletions=[m],c.flags|=16):S.push(m)}}function n(c,m){if(!t)return null;for(;m!==null;)e(c,m),m=m.sibling;return null}function i(c,m){for(c=new Map;m!==null;)m.key!==null?c.set(m.key,m):c.set(m.index,m),m=m.sibling;return c}function r(c,m){return c=Pr(c,m),c.index=0,c.sibling=null,c}function s(c,m,S){return c.index=S,t?(S=c.alternate,S!==null?(S=S.index,S<m?(c.flags|=2,m):S):(c.flags|=2,m)):(c.flags|=1048576,m)}function o(c){return t&&c.alternate===null&&(c.flags|=2),c}function a(c,m,S,M){return m===null||m.tag!==6?(m=Ec(S,c.mode,M),m.return=c,m):(m=r(m,S),m.return=c,m)}function l(c,m,S,M){var T=S.type;return T===Us?f(c,m,S.props.children,M,S.key):m!==null&&(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===hr&&am(T)===m.type)?(M=r(m,S.props),M.ref=Ao(c,m,S),M.return=c,M):(M=Xl(S.type,S.key,S.props,null,c.mode,M),M.ref=Ao(c,m,S),M.return=c,M)}function u(c,m,S,M){return m===null||m.tag!==4||m.stateNode.containerInfo!==S.containerInfo||m.stateNode.implementation!==S.implementation?(m=wc(S,c.mode,M),m.return=c,m):(m=r(m,S.children||[]),m.return=c,m)}function f(c,m,S,M,T){return m===null||m.tag!==7?(m=es(S,c.mode,M,T),m.return=c,m):(m=r(m,S),m.return=c,m)}function p(c,m,S){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Ec(""+m,c.mode,S),m.return=c,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Ba:return S=Xl(m.type,m.key,m.props,null,c.mode,S),S.ref=Ao(c,null,m),S.return=c,S;case Ds:return m=wc(m,c.mode,S),m.return=c,m;case hr:var M=m._init;return p(c,M(m._payload),S)}if(Go(m)||Mo(m))return m=es(m,c.mode,S,null),m.return=c,m;Za(c,m)}return null}function h(c,m,S,M){var T=m!==null?m.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return T!==null?null:a(c,m,""+S,M);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Ba:return S.key===T?l(c,m,S,M):null;case Ds:return S.key===T?u(c,m,S,M):null;case hr:return T=S._init,h(c,m,T(S._payload),M)}if(Go(S)||Mo(S))return T!==null?null:f(c,m,S,M,null);Za(c,S)}return null}function _(c,m,S,M,T){if(typeof M=="string"&&M!==""||typeof M=="number")return c=c.get(S)||null,a(m,c,""+M,T);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Ba:return c=c.get(M.key===null?S:M.key)||null,l(m,c,M,T);case Ds:return c=c.get(M.key===null?S:M.key)||null,u(m,c,M,T);case hr:var w=M._init;return _(c,m,S,w(M._payload),T)}if(Go(M)||Mo(M))return c=c.get(S)||null,f(m,c,M,T,null);Za(m,M)}return null}function v(c,m,S,M){for(var T=null,w=null,g=m,y=m=0,b=null;g!==null&&y<S.length;y++){g.index>y?(b=g,g=null):b=g.sibling;var C=h(c,g,S[y],M);if(C===null){g===null&&(g=b);break}t&&g&&C.alternate===null&&e(c,g),m=s(C,m,y),w===null?T=C:w.sibling=C,w=C,g=b}if(y===S.length)return n(c,g),Tt&&Yr(c,y),T;if(g===null){for(;y<S.length;y++)g=p(c,S[y],M),g!==null&&(m=s(g,m,y),w===null?T=g:w.sibling=g,w=g);return Tt&&Yr(c,y),T}for(g=i(c,g);y<S.length;y++)b=_(g,c,y,S[y],M),b!==null&&(t&&b.alternate!==null&&g.delete(b.key===null?y:b.key),m=s(b,m,y),w===null?T=b:w.sibling=b,w=b);return t&&g.forEach(function(P){return e(c,P)}),Tt&&Yr(c,y),T}function x(c,m,S,M){var T=Mo(S);if(typeof T!="function")throw Error(me(150));if(S=T.call(S),S==null)throw Error(me(151));for(var w=T=null,g=m,y=m=0,b=null,C=S.next();g!==null&&!C.done;y++,C=S.next()){g.index>y?(b=g,g=null):b=g.sibling;var P=h(c,g,C.value,M);if(P===null){g===null&&(g=b);break}t&&g&&P.alternate===null&&e(c,g),m=s(P,m,y),w===null?T=P:w.sibling=P,w=P,g=b}if(C.done)return n(c,g),Tt&&Yr(c,y),T;if(g===null){for(;!C.done;y++,C=S.next())C=p(c,C.value,M),C!==null&&(m=s(C,m,y),w===null?T=C:w.sibling=C,w=C);return Tt&&Yr(c,y),T}for(g=i(c,g);!C.done;y++,C=S.next())C=_(g,c,y,C.value,M),C!==null&&(t&&C.alternate!==null&&g.delete(C.key===null?y:C.key),m=s(C,m,y),w===null?T=C:w.sibling=C,w=C);return t&&g.forEach(function(N){return e(c,N)}),Tt&&Yr(c,y),T}function d(c,m,S,M){if(typeof S=="object"&&S!==null&&S.type===Us&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case Ba:e:{for(var T=S.key,w=m;w!==null;){if(w.key===T){if(T=S.type,T===Us){if(w.tag===7){n(c,w.sibling),m=r(w,S.props.children),m.return=c,c=m;break e}}else if(w.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===hr&&am(T)===w.type){n(c,w.sibling),m=r(w,S.props),m.ref=Ao(c,w,S),m.return=c,c=m;break e}n(c,w);break}else e(c,w);w=w.sibling}S.type===Us?(m=es(S.props.children,c.mode,M,S.key),m.return=c,c=m):(M=Xl(S.type,S.key,S.props,null,c.mode,M),M.ref=Ao(c,m,S),M.return=c,c=M)}return o(c);case Ds:e:{for(w=S.key;m!==null;){if(m.key===w)if(m.tag===4&&m.stateNode.containerInfo===S.containerInfo&&m.stateNode.implementation===S.implementation){n(c,m.sibling),m=r(m,S.children||[]),m.return=c,c=m;break e}else{n(c,m);break}else e(c,m);m=m.sibling}m=wc(S,c.mode,M),m.return=c,c=m}return o(c);case hr:return w=S._init,d(c,m,w(S._payload),M)}if(Go(S))return v(c,m,S,M);if(Mo(S))return x(c,m,S,M);Za(c,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,m!==null&&m.tag===6?(n(c,m.sibling),m=r(m,S),m.return=c,c=m):(n(c,m),m=Ec(S,c.mode,M),m.return=c,c=m),o(c)):n(c,m)}return d}var io=dv(!0),hv=dv(!1),du=Ur(null),hu=null,Vs=null,xh=null;function Sh(){xh=Vs=hu=null}function Mh(t){var e=du.current;Et(du),t._currentValue=e}function Hf(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Zs(t,e){hu=t,xh=Vs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Nn=!0),t.firstContext=null)}function ii(t){var e=t._currentValue;if(xh!==t)if(t={context:t,memoizedValue:e,next:null},Vs===null){if(hu===null)throw Error(me(308));Vs=t,hu.dependencies={lanes:0,firstContext:t}}else Vs=Vs.next=t;return e}var Zr=null;function yh(t){Zr===null?Zr=[t]:Zr.push(t)}function pv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,yh(e)):(n.next=r.next,r.next=n),e.interleaved=n,tr(t,i)}function tr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var pr=!1;function Eh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function mv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Zi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Rr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,st&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,tr(t,n)}return r=i.interleaved,r===null?(e.next=e,yh(i)):(e.next=r.next,r.next=e),i.interleaved=e,tr(t,n)}function Bl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,lh(t,n)}}function lm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function pu(t,e,n,i){var r=t.updateQueue;pr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var f=t.alternate;f!==null&&(f=f.updateQueue,a=f.lastBaseUpdate,a!==o&&(a===null?f.firstBaseUpdate=u:a.next=u,f.lastBaseUpdate=l))}if(s!==null){var p=r.baseState;o=0,f=u=l=null,a=s;do{var h=a.lane,_=a.eventTime;if((i&h)===h){f!==null&&(f=f.next={eventTime:_,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var v=t,x=a;switch(h=e,_=n,x.tag){case 1:if(v=x.payload,typeof v=="function"){p=v.call(_,p,h);break e}p=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=x.payload,h=typeof v=="function"?v.call(_,p,h):v,h==null)break e;p=Lt({},p,h);break e;case 2:pr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else _={eventTime:_,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},f===null?(u=f=_,l=p):f=f.next=_,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(f===null&&(l=p),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);as|=o,t.lanes=o,t.memoizedState=p}}function um(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(me(191,r));r.call(i)}}}var La={},bi=Ur(La),ga=Ur(La),va=Ur(La);function Jr(t){if(t===La)throw Error(me(174));return t}function wh(t,e){switch(St(va,e),St(ga,t),St(bi,La),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Mf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Mf(e,t)}Et(bi),St(bi,e)}function ro(){Et(bi),Et(ga),Et(va)}function gv(t){Jr(va.current);var e=Jr(bi.current),n=Mf(e,t.type);e!==n&&(St(ga,t),St(bi,n))}function Th(t){ga.current===t&&(Et(bi),Et(ga))}var Rt=Ur(0);function mu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var vc=[];function Ah(){for(var t=0;t<vc.length;t++)vc[t]._workInProgressVersionPrimary=null;vc.length=0}var zl=rr.ReactCurrentDispatcher,_c=rr.ReactCurrentBatchConfig,os=0,Pt=null,Gt=null,Zt=null,gu=!1,ea=!1,_a=0,oM=0;function un(){throw Error(me(321))}function Rh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!_i(t[n],e[n]))return!1;return!0}function Ch(t,e,n,i,r,s){if(os=s,Pt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,zl.current=t===null||t.memoizedState===null?cM:fM,t=n(i,r),ea){s=0;do{if(ea=!1,_a=0,25<=s)throw Error(me(301));s+=1,Zt=Gt=null,e.updateQueue=null,zl.current=dM,t=n(i,r)}while(ea)}if(zl.current=vu,e=Gt!==null&&Gt.next!==null,os=0,Zt=Gt=Pt=null,gu=!1,e)throw Error(me(300));return t}function bh(){var t=_a!==0;return _a=0,t}function Ei(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Zt===null?Pt.memoizedState=Zt=t:Zt=Zt.next=t,Zt}function ri(){if(Gt===null){var t=Pt.alternate;t=t!==null?t.memoizedState:null}else t=Gt.next;var e=Zt===null?Pt.memoizedState:Zt.next;if(e!==null)Zt=e,Gt=t;else{if(t===null)throw Error(me(310));Gt=t,t={memoizedState:Gt.memoizedState,baseState:Gt.baseState,baseQueue:Gt.baseQueue,queue:Gt.queue,next:null},Zt===null?Pt.memoizedState=Zt=t:Zt=Zt.next=t}return Zt}function xa(t,e){return typeof e=="function"?e(t):e}function xc(t){var e=ri(),n=e.queue;if(n===null)throw Error(me(311));n.lastRenderedReducer=t;var i=Gt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var f=u.lane;if((os&f)===f)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var p={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=p,o=i):l=l.next=p,Pt.lanes|=f,as|=f}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,_i(i,e.memoizedState)||(Nn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Pt.lanes|=s,as|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Sc(t){var e=ri(),n=e.queue;if(n===null)throw Error(me(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);_i(s,e.memoizedState)||(Nn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function vv(){}function _v(t,e){var n=Pt,i=ri(),r=e(),s=!_i(i.memoizedState,r);if(s&&(i.memoizedState=r,Nn=!0),i=i.queue,Ph(Mv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Zt!==null&&Zt.memoizedState.tag&1){if(n.flags|=2048,Sa(9,Sv.bind(null,n,i,r,e),void 0,null),Jt===null)throw Error(me(349));os&30||xv(n,e,r)}return r}function xv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Pt.updateQueue,e===null?(e={lastEffect:null,stores:null},Pt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Sv(t,e,n,i){e.value=n,e.getSnapshot=i,yv(e)&&Ev(t)}function Mv(t,e,n){return n(function(){yv(e)&&Ev(t)})}function yv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!_i(t,n)}catch{return!0}}function Ev(t){var e=tr(t,1);e!==null&&vi(e,t,1,-1)}function cm(t){var e=Ei();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:xa,lastRenderedState:t},e.queue=t,t=t.dispatch=uM.bind(null,Pt,t),[e.memoizedState,t]}function Sa(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Pt.updateQueue,e===null?(e={lastEffect:null,stores:null},Pt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function wv(){return ri().memoizedState}function Hl(t,e,n,i){var r=Ei();Pt.flags|=t,r.memoizedState=Sa(1|e,n,void 0,i===void 0?null:i)}function ku(t,e,n,i){var r=ri();i=i===void 0?null:i;var s=void 0;if(Gt!==null){var o=Gt.memoizedState;if(s=o.destroy,i!==null&&Rh(i,o.deps)){r.memoizedState=Sa(e,n,s,i);return}}Pt.flags|=t,r.memoizedState=Sa(1|e,n,s,i)}function fm(t,e){return Hl(8390656,8,t,e)}function Ph(t,e){return ku(2048,8,t,e)}function Tv(t,e){return ku(4,2,t,e)}function Av(t,e){return ku(4,4,t,e)}function Rv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Cv(t,e,n){return n=n!=null?n.concat([t]):null,ku(4,4,Rv.bind(null,e,t),n)}function Lh(){}function bv(t,e){var n=ri();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Rh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Pv(t,e){var n=ri();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Rh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Lv(t,e,n){return os&21?(_i(n,e)||(n=Fg(),Pt.lanes|=n,as|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Nn=!0),t.memoizedState=n)}function aM(t,e){var n=ht;ht=n!==0&&4>n?n:4,t(!0);var i=_c.transition;_c.transition={};try{t(!1),e()}finally{ht=n,_c.transition=i}}function Nv(){return ri().memoizedState}function lM(t,e,n){var i=br(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Iv(t))Dv(e,n);else if(n=pv(t,e,n,i),n!==null){var r=Tn();vi(n,t,i,r),Uv(n,e,i)}}function uM(t,e,n){var i=br(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Iv(t))Dv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,_i(a,o)){var l=e.interleaved;l===null?(r.next=r,yh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=pv(t,e,r,i),n!==null&&(r=Tn(),vi(n,t,i,r),Uv(n,e,i))}}function Iv(t){var e=t.alternate;return t===Pt||e!==null&&e===Pt}function Dv(t,e){ea=gu=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Uv(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,lh(t,n)}}var vu={readContext:ii,useCallback:un,useContext:un,useEffect:un,useImperativeHandle:un,useInsertionEffect:un,useLayoutEffect:un,useMemo:un,useReducer:un,useRef:un,useState:un,useDebugValue:un,useDeferredValue:un,useTransition:un,useMutableSource:un,useSyncExternalStore:un,useId:un,unstable_isNewReconciler:!1},cM={readContext:ii,useCallback:function(t,e){return Ei().memoizedState=[t,e===void 0?null:e],t},useContext:ii,useEffect:fm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Hl(4194308,4,Rv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Hl(4194308,4,t,e)},useInsertionEffect:function(t,e){return Hl(4,2,t,e)},useMemo:function(t,e){var n=Ei();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Ei();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=lM.bind(null,Pt,t),[i.memoizedState,t]},useRef:function(t){var e=Ei();return t={current:t},e.memoizedState=t},useState:cm,useDebugValue:Lh,useDeferredValue:function(t){return Ei().memoizedState=t},useTransition:function(){var t=cm(!1),e=t[0];return t=aM.bind(null,t[1]),Ei().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Pt,r=Ei();if(Tt){if(n===void 0)throw Error(me(407));n=n()}else{if(n=e(),Jt===null)throw Error(me(349));os&30||xv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,fm(Mv.bind(null,i,s,t),[t]),i.flags|=2048,Sa(9,Sv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Ei(),e=Jt.identifierPrefix;if(Tt){var n=$i,i=qi;n=(i&~(1<<32-gi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=_a++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=oM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},fM={readContext:ii,useCallback:bv,useContext:ii,useEffect:Ph,useImperativeHandle:Cv,useInsertionEffect:Tv,useLayoutEffect:Av,useMemo:Pv,useReducer:xc,useRef:wv,useState:function(){return xc(xa)},useDebugValue:Lh,useDeferredValue:function(t){var e=ri();return Lv(e,Gt.memoizedState,t)},useTransition:function(){var t=xc(xa)[0],e=ri().memoizedState;return[t,e]},useMutableSource:vv,useSyncExternalStore:_v,useId:Nv,unstable_isNewReconciler:!1},dM={readContext:ii,useCallback:bv,useContext:ii,useEffect:Ph,useImperativeHandle:Cv,useInsertionEffect:Tv,useLayoutEffect:Av,useMemo:Pv,useReducer:Sc,useRef:wv,useState:function(){return Sc(xa)},useDebugValue:Lh,useDeferredValue:function(t){var e=ri();return Gt===null?e.memoizedState=t:Lv(e,Gt.memoizedState,t)},useTransition:function(){var t=Sc(xa)[0],e=ri().memoizedState;return[t,e]},useMutableSource:vv,useSyncExternalStore:_v,useId:Nv,unstable_isNewReconciler:!1};function ci(t,e){if(t&&t.defaultProps){e=Lt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Gf(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Lt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Bu={isMounted:function(t){return(t=t._reactInternals)?ps(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Tn(),r=br(t),s=Zi(i,r);s.payload=e,n!=null&&(s.callback=n),e=Rr(t,s,r),e!==null&&(vi(e,t,r,i),Bl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Tn(),r=br(t),s=Zi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Rr(t,s,r),e!==null&&(vi(e,t,r,i),Bl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Tn(),i=br(t),r=Zi(n,i);r.tag=2,e!=null&&(r.callback=e),e=Rr(t,r,i),e!==null&&(vi(e,t,i,n),Bl(e,t,i))}};function dm(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!da(n,i)||!da(r,s):!0}function Fv(t,e,n){var i=!1,r=Nr,s=e.contextType;return typeof s=="object"&&s!==null?s=ii(s):(r=Un(e)?rs:gn.current,i=e.contextTypes,s=(i=i!=null)?to(t,r):Nr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Bu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function hm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Bu.enqueueReplaceState(e,e.state,null)}function Vf(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Eh(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ii(s):(s=Un(e)?rs:gn.current,r.context=to(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Gf(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Bu.enqueueReplaceState(r,r.state,null),pu(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function so(t,e){try{var n="",i=e;do n+=zx(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Mc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Wf(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var hM=typeof WeakMap=="function"?WeakMap:Map;function Ov(t,e,n){n=Zi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){xu||(xu=!0,ed=i),Wf(t,e)},n}function kv(t,e,n){n=Zi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Wf(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Wf(t,e),typeof i!="function"&&(Cr===null?Cr=new Set([this]):Cr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function pm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new hM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=RM.bind(null,t,e,n),e.then(t,t))}function mm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function gm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Zi(-1,1),e.tag=2,Rr(n,e,1))),n.lanes|=1),t)}var pM=rr.ReactCurrentOwner,Nn=!1;function yn(t,e,n,i){e.child=t===null?hv(e,null,n,i):io(e,t.child,n,i)}function vm(t,e,n,i,r){n=n.render;var s=e.ref;return Zs(e,r),i=Ch(t,e,n,i,s,r),n=bh(),t!==null&&!Nn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,nr(t,e,r)):(Tt&&n&&gh(e),e.flags|=1,yn(t,e,i,r),e.child)}function _m(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Bh(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Bv(t,e,s,i,r)):(t=Xl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:da,n(o,i)&&t.ref===e.ref)return nr(t,e,r)}return e.flags|=1,t=Pr(s,i),t.ref=e.ref,t.return=e,e.child=t}function Bv(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(da(s,i)&&t.ref===e.ref)if(Nn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Nn=!0);else return e.lanes=t.lanes,nr(t,e,r)}return Xf(t,e,n,i,r)}function zv(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},St(Xs,Hn),Hn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,St(Xs,Hn),Hn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,St(Xs,Hn),Hn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,St(Xs,Hn),Hn|=i;return yn(t,e,r,n),e.child}function Hv(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Xf(t,e,n,i,r){var s=Un(n)?rs:gn.current;return s=to(e,s),Zs(e,r),n=Ch(t,e,n,i,s,r),i=bh(),t!==null&&!Nn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,nr(t,e,r)):(Tt&&i&&gh(e),e.flags|=1,yn(t,e,n,r),e.child)}function xm(t,e,n,i,r){if(Un(n)){var s=!0;uu(e)}else s=!1;if(Zs(e,r),e.stateNode===null)Gl(t,e),Fv(e,n,i),Vf(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=ii(u):(u=Un(n)?rs:gn.current,u=to(e,u));var f=n.getDerivedStateFromProps,p=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";p||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&hm(e,o,i,u),pr=!1;var h=e.memoizedState;o.state=h,pu(e,i,o,r),l=e.memoizedState,a!==i||h!==l||Dn.current||pr?(typeof f=="function"&&(Gf(e,n,f,i),l=e.memoizedState),(a=pr||dm(e,n,a,i,h,l,u))?(p||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,mv(t,e),a=e.memoizedProps,u=e.type===e.elementType?a:ci(e.type,a),o.props=u,p=e.pendingProps,h=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=ii(l):(l=Un(n)?rs:gn.current,l=to(e,l));var _=n.getDerivedStateFromProps;(f=typeof _=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==p||h!==l)&&hm(e,o,i,l),pr=!1,h=e.memoizedState,o.state=h,pu(e,i,o,r);var v=e.memoizedState;a!==p||h!==v||Dn.current||pr?(typeof _=="function"&&(Gf(e,n,_,i),v=e.memoizedState),(u=pr||dm(e,n,u,i,h,v,l)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,v,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,v,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),o.props=i,o.state=v,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),i=!1)}return Yf(t,e,n,i,s,r)}function Yf(t,e,n,i,r,s){Hv(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&rm(e,n,!1),nr(t,e,s);i=e.stateNode,pM.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=io(e,t.child,null,s),e.child=io(e,null,a,s)):yn(t,e,a,s),e.memoizedState=i.state,r&&rm(e,n,!0),e.child}function Gv(t){var e=t.stateNode;e.pendingContext?im(t,e.pendingContext,e.pendingContext!==e.context):e.context&&im(t,e.context,!1),wh(t,e.containerInfo)}function Sm(t,e,n,i,r){return no(),_h(r),e.flags|=256,yn(t,e,n,i),e.child}var qf={dehydrated:null,treeContext:null,retryLane:0};function $f(t){return{baseLanes:t,cachePool:null,transitions:null}}function Vv(t,e,n){var i=e.pendingProps,r=Rt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),St(Rt,r&1),t===null)return zf(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Gu(o,i,0,null),t=es(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=$f(n),e.memoizedState=qf,t):Nh(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return mM(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Pr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Pr(a,s):(s=es(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?$f(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=qf,i}return s=t.child,t=s.sibling,i=Pr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Nh(t,e){return e=Gu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Ja(t,e,n,i){return i!==null&&_h(i),io(e,t.child,null,n),t=Nh(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function mM(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Mc(Error(me(422))),Ja(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Gu({mode:"visible",children:i.children},r,0,null),s=es(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&io(e,t.child,null,o),e.child.memoizedState=$f(o),e.memoizedState=qf,s);if(!(e.mode&1))return Ja(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(me(419)),i=Mc(s,i,void 0),Ja(t,e,o,i)}if(a=(o&t.childLanes)!==0,Nn||a){if(i=Jt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,tr(t,r),vi(i,t,r,-1))}return kh(),i=Mc(Error(me(421))),Ja(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=CM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Xn=Ar(r.nextSibling),Yn=e,Tt=!0,di=null,t!==null&&(jn[ei++]=qi,jn[ei++]=$i,jn[ei++]=ss,qi=t.id,$i=t.overflow,ss=e),e=Nh(e,i.children),e.flags|=4096,e)}function Mm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Hf(t.return,e,n)}function yc(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function Wv(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(yn(t,e,i.children,n),i=Rt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Mm(t,n,e);else if(t.tag===19)Mm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(St(Rt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&mu(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),yc(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&mu(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}yc(e,!0,n,null,s);break;case"together":yc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Gl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function nr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),as|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(me(153));if(e.child!==null){for(t=e.child,n=Pr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Pr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function gM(t,e,n){switch(e.tag){case 3:Gv(e),no();break;case 5:gv(e);break;case 1:Un(e.type)&&uu(e);break;case 4:wh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;St(du,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(St(Rt,Rt.current&1),e.flags|=128,null):n&e.child.childLanes?Vv(t,e,n):(St(Rt,Rt.current&1),t=nr(t,e,n),t!==null?t.sibling:null);St(Rt,Rt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return Wv(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),St(Rt,Rt.current),i)break;return null;case 22:case 23:return e.lanes=0,zv(t,e,n)}return nr(t,e,n)}var Xv,Kf,Yv,qv;Xv=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Kf=function(){};Yv=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Jr(bi.current);var s=null;switch(n){case"input":r=vf(t,r),i=vf(t,i),s=[];break;case"select":r=Lt({},r,{value:void 0}),i=Lt({},i,{value:void 0}),s=[];break;case"textarea":r=Sf(t,r),i=Sf(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=au)}yf(n,i);var o;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(sa.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(sa.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&yt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};qv=function(t,e,n,i){n!==i&&(e.flags|=4)};function Ro(t,e){if(!Tt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function cn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function vM(t,e,n){var i=e.pendingProps;switch(vh(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return cn(e),null;case 1:return Un(e.type)&&lu(),cn(e),null;case 3:return i=e.stateNode,ro(),Et(Dn),Et(gn),Ah(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Ka(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,di!==null&&(id(di),di=null))),Kf(t,e),cn(e),null;case 5:Th(e);var r=Jr(va.current);if(n=e.type,t!==null&&e.stateNode!=null)Yv(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(me(166));return cn(e),null}if(t=Jr(bi.current),Ka(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Ti]=e,i[ma]=s,t=(e.mode&1)!==0,n){case"dialog":yt("cancel",i),yt("close",i);break;case"iframe":case"object":case"embed":yt("load",i);break;case"video":case"audio":for(r=0;r<Wo.length;r++)yt(Wo[r],i);break;case"source":yt("error",i);break;case"img":case"image":case"link":yt("error",i),yt("load",i);break;case"details":yt("toggle",i);break;case"input":Pp(i,s),yt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},yt("invalid",i);break;case"textarea":Np(i,s),yt("invalid",i)}yf(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&$a(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&$a(i.textContent,a,t),r=["children",""+a]):sa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&yt("scroll",i)}switch(n){case"input":za(i),Lp(i,s,!0);break;case"textarea":za(i),Ip(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=au)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Mg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Ti]=e,t[ma]=i,Xv(t,e,!1,!1),e.stateNode=t;e:{switch(o=Ef(n,i),n){case"dialog":yt("cancel",t),yt("close",t),r=i;break;case"iframe":case"object":case"embed":yt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Wo.length;r++)yt(Wo[r],t);r=i;break;case"source":yt("error",t),r=i;break;case"img":case"image":case"link":yt("error",t),yt("load",t),r=i;break;case"details":yt("toggle",t),r=i;break;case"input":Pp(t,i),r=vf(t,i),yt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Lt({},i,{value:void 0}),yt("invalid",t);break;case"textarea":Np(t,i),r=Sf(t,i),yt("invalid",t);break;default:r=i}yf(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?wg(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&yg(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&oa(t,l):typeof l=="number"&&oa(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(sa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&yt("scroll",t):l!=null&&nh(t,s,l,o))}switch(n){case"input":za(t),Lp(t,i,!1);break;case"textarea":za(t),Ip(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Lr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Ys(t,!!i.multiple,s,!1):i.defaultValue!=null&&Ys(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=au)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return cn(e),null;case 6:if(t&&e.stateNode!=null)qv(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(me(166));if(n=Jr(va.current),Jr(bi.current),Ka(e)){if(i=e.stateNode,n=e.memoizedProps,i[Ti]=e,(s=i.nodeValue!==n)&&(t=Yn,t!==null))switch(t.tag){case 3:$a(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&$a(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Ti]=e,e.stateNode=i}return cn(e),null;case 13:if(Et(Rt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Tt&&Xn!==null&&e.mode&1&&!(e.flags&128))fv(),no(),e.flags|=98560,s=!1;else if(s=Ka(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(me(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(me(317));s[Ti]=e}else no(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;cn(e),s=!1}else di!==null&&(id(di),di=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Rt.current&1?Vt===0&&(Vt=3):kh())),e.updateQueue!==null&&(e.flags|=4),cn(e),null);case 4:return ro(),Kf(t,e),t===null&&ha(e.stateNode.containerInfo),cn(e),null;case 10:return Mh(e.type._context),cn(e),null;case 17:return Un(e.type)&&lu(),cn(e),null;case 19:if(Et(Rt),s=e.memoizedState,s===null)return cn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Ro(s,!1);else{if(Vt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=mu(t),o!==null){for(e.flags|=128,Ro(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return St(Rt,Rt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Dt()>oo&&(e.flags|=128,i=!0,Ro(s,!1),e.lanes=4194304)}else{if(!i)if(t=mu(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ro(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Tt)return cn(e),null}else 2*Dt()-s.renderingStartTime>oo&&n!==1073741824&&(e.flags|=128,i=!0,Ro(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Dt(),e.sibling=null,n=Rt.current,St(Rt,i?n&1|2:n&1),e):(cn(e),null);case 22:case 23:return Oh(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Hn&1073741824&&(cn(e),e.subtreeFlags&6&&(e.flags|=8192)):cn(e),null;case 24:return null;case 25:return null}throw Error(me(156,e.tag))}function _M(t,e){switch(vh(e),e.tag){case 1:return Un(e.type)&&lu(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ro(),Et(Dn),Et(gn),Ah(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Th(e),null;case 13:if(Et(Rt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(me(340));no()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Et(Rt),null;case 4:return ro(),null;case 10:return Mh(e.type._context),null;case 22:case 23:return Oh(),null;case 24:return null;default:return null}}var Qa=!1,hn=!1,xM=typeof WeakSet=="function"?WeakSet:Set,Ce=null;function Ws(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Nt(t,e,i)}else n.current=null}function Zf(t,e,n){try{n()}catch(i){Nt(t,e,i)}}var ym=!1;function SM(t,e){if(If=ru,t=Qg(),mh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,u=0,f=0,p=t,h=null;t:for(;;){for(var _;p!==n||r!==0&&p.nodeType!==3||(a=o+r),p!==s||i!==0&&p.nodeType!==3||(l=o+i),p.nodeType===3&&(o+=p.nodeValue.length),(_=p.firstChild)!==null;)h=p,p=_;for(;;){if(p===t)break t;if(h===n&&++u===r&&(a=o),h===s&&++f===i&&(l=o),(_=p.nextSibling)!==null)break;p=h,h=p.parentNode}p=_}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Df={focusedElem:t,selectionRange:n},ru=!1,Ce=e;Ce!==null;)if(e=Ce,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ce=t;else for(;Ce!==null;){e=Ce;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var x=v.memoizedProps,d=v.memoizedState,c=e.stateNode,m=c.getSnapshotBeforeUpdate(e.elementType===e.type?x:ci(e.type,x),d);c.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(me(163))}}catch(M){Nt(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,Ce=t;break}Ce=e.return}return v=ym,ym=!1,v}function ta(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Zf(e,n,s)}r=r.next}while(r!==i)}}function zu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Jf(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function $v(t){var e=t.alternate;e!==null&&(t.alternate=null,$v(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Ti],delete e[ma],delete e[Of],delete e[nM],delete e[iM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Kv(t){return t.tag===5||t.tag===3||t.tag===4}function Em(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Kv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Qf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=au));else if(i!==4&&(t=t.child,t!==null))for(Qf(t,e,n),t=t.sibling;t!==null;)Qf(t,e,n),t=t.sibling}function jf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(jf(t,e,n),t=t.sibling;t!==null;)jf(t,e,n),t=t.sibling}var en=null,fi=!1;function or(t,e,n){for(n=n.child;n!==null;)Zv(t,e,n),n=n.sibling}function Zv(t,e,n){if(Ci&&typeof Ci.onCommitFiberUnmount=="function")try{Ci.onCommitFiberUnmount(Nu,n)}catch{}switch(n.tag){case 5:hn||Ws(n,e);case 6:var i=en,r=fi;en=null,or(t,e,n),en=i,fi=r,en!==null&&(fi?(t=en,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):en.removeChild(n.stateNode));break;case 18:en!==null&&(fi?(t=en,n=n.stateNode,t.nodeType===8?mc(t.parentNode,n):t.nodeType===1&&mc(t,n),ca(t)):mc(en,n.stateNode));break;case 4:i=en,r=fi,en=n.stateNode.containerInfo,fi=!0,or(t,e,n),en=i,fi=r;break;case 0:case 11:case 14:case 15:if(!hn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Zf(n,e,o),r=r.next}while(r!==i)}or(t,e,n);break;case 1:if(!hn&&(Ws(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Nt(n,e,a)}or(t,e,n);break;case 21:or(t,e,n);break;case 22:n.mode&1?(hn=(i=hn)||n.memoizedState!==null,or(t,e,n),hn=i):or(t,e,n);break;default:or(t,e,n)}}function wm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new xM),e.forEach(function(i){var r=bM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function oi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:en=a.stateNode,fi=!1;break e;case 3:en=a.stateNode.containerInfo,fi=!0;break e;case 4:en=a.stateNode.containerInfo,fi=!0;break e}a=a.return}if(en===null)throw Error(me(160));Zv(s,o,r),en=null,fi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Nt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Jv(e,t),e=e.sibling}function Jv(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(oi(e,t),Si(t),i&4){try{ta(3,t,t.return),zu(3,t)}catch(x){Nt(t,t.return,x)}try{ta(5,t,t.return)}catch(x){Nt(t,t.return,x)}}break;case 1:oi(e,t),Si(t),i&512&&n!==null&&Ws(n,n.return);break;case 5:if(oi(e,t),Si(t),i&512&&n!==null&&Ws(n,n.return),t.flags&32){var r=t.stateNode;try{oa(r,"")}catch(x){Nt(t,t.return,x)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&xg(r,s),Ef(a,o);var u=Ef(a,s);for(o=0;o<l.length;o+=2){var f=l[o],p=l[o+1];f==="style"?wg(r,p):f==="dangerouslySetInnerHTML"?yg(r,p):f==="children"?oa(r,p):nh(r,f,p,u)}switch(a){case"input":_f(r,s);break;case"textarea":Sg(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var _=s.value;_!=null?Ys(r,!!s.multiple,_,!1):h!==!!s.multiple&&(s.defaultValue!=null?Ys(r,!!s.multiple,s.defaultValue,!0):Ys(r,!!s.multiple,s.multiple?[]:"",!1))}r[ma]=s}catch(x){Nt(t,t.return,x)}}break;case 6:if(oi(e,t),Si(t),i&4){if(t.stateNode===null)throw Error(me(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(x){Nt(t,t.return,x)}}break;case 3:if(oi(e,t),Si(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ca(e.containerInfo)}catch(x){Nt(t,t.return,x)}break;case 4:oi(e,t),Si(t);break;case 13:oi(e,t),Si(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Uh=Dt())),i&4&&wm(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(hn=(u=hn)||f,oi(e,t),hn=u):oi(e,t),Si(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!f&&t.mode&1)for(Ce=t,f=t.child;f!==null;){for(p=Ce=f;Ce!==null;){switch(h=Ce,_=h.child,h.tag){case 0:case 11:case 14:case 15:ta(4,h,h.return);break;case 1:Ws(h,h.return);var v=h.stateNode;if(typeof v.componentWillUnmount=="function"){i=h,n=h.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(x){Nt(i,n,x)}}break;case 5:Ws(h,h.return);break;case 22:if(h.memoizedState!==null){Am(p);continue}}_!==null?(_.return=h,Ce=_):Am(p)}f=f.sibling}e:for(f=null,p=t;;){if(p.tag===5){if(f===null){f=p;try{r=p.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=p.stateNode,l=p.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Eg("display",o))}catch(x){Nt(t,t.return,x)}}}else if(p.tag===6){if(f===null)try{p.stateNode.nodeValue=u?"":p.memoizedProps}catch(x){Nt(t,t.return,x)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;f===p&&(f=null),p=p.return}f===p&&(f=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:oi(e,t),Si(t),i&4&&wm(t);break;case 21:break;default:oi(e,t),Si(t)}}function Si(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Kv(n)){var i=n;break e}n=n.return}throw Error(me(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(oa(r,""),i.flags&=-33);var s=Em(t);jf(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Em(t);Qf(t,a,o);break;default:throw Error(me(161))}}catch(l){Nt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function MM(t,e,n){Ce=t,Qv(t)}function Qv(t,e,n){for(var i=(t.mode&1)!==0;Ce!==null;){var r=Ce,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Qa;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||hn;a=Qa;var u=hn;if(Qa=o,(hn=l)&&!u)for(Ce=r;Ce!==null;)o=Ce,l=o.child,o.tag===22&&o.memoizedState!==null?Rm(r):l!==null?(l.return=o,Ce=l):Rm(r);for(;s!==null;)Ce=s,Qv(s),s=s.sibling;Ce=r,Qa=a,hn=u}Tm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ce=s):Tm(t)}}function Tm(t){for(;Ce!==null;){var e=Ce;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:hn||zu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!hn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:ci(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&um(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}um(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var p=f.dehydrated;p!==null&&ca(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(me(163))}hn||e.flags&512&&Jf(e)}catch(h){Nt(e,e.return,h)}}if(e===t){Ce=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ce=n;break}Ce=e.return}}function Am(t){for(;Ce!==null;){var e=Ce;if(e===t){Ce=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ce=n;break}Ce=e.return}}function Rm(t){for(;Ce!==null;){var e=Ce;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{zu(4,e)}catch(l){Nt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Nt(e,r,l)}}var s=e.return;try{Jf(e)}catch(l){Nt(e,s,l)}break;case 5:var o=e.return;try{Jf(e)}catch(l){Nt(e,o,l)}}}catch(l){Nt(e,e.return,l)}if(e===t){Ce=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ce=a;break}Ce=e.return}}var yM=Math.ceil,_u=rr.ReactCurrentDispatcher,Ih=rr.ReactCurrentOwner,ni=rr.ReactCurrentBatchConfig,st=0,Jt=null,zt=null,tn=0,Hn=0,Xs=Ur(0),Vt=0,Ma=null,as=0,Hu=0,Dh=0,na=null,Ln=null,Uh=0,oo=1/0,Gi=null,xu=!1,ed=null,Cr=null,ja=!1,Sr=null,Su=0,ia=0,td=null,Vl=-1,Wl=0;function Tn(){return st&6?Dt():Vl!==-1?Vl:Vl=Dt()}function br(t){return t.mode&1?st&2&&tn!==0?tn&-tn:sM.transition!==null?(Wl===0&&(Wl=Fg()),Wl):(t=ht,t!==0||(t=window.event,t=t===void 0?16:Vg(t.type)),t):1}function vi(t,e,n,i){if(50<ia)throw ia=0,td=null,Error(me(185));Ca(t,n,i),(!(st&2)||t!==Jt)&&(t===Jt&&(!(st&2)&&(Hu|=n),Vt===4&&vr(t,tn)),Fn(t,i),n===1&&st===0&&!(e.mode&1)&&(oo=Dt()+500,Ou&&Fr()))}function Fn(t,e){var n=t.callbackNode;sS(t,e);var i=iu(t,t===Jt?tn:0);if(i===0)n!==null&&Fp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Fp(n),e===1)t.tag===0?rM(Cm.bind(null,t)):lv(Cm.bind(null,t)),eM(function(){!(st&6)&&Fr()}),n=null;else{switch(Og(i)){case 1:n=ah;break;case 4:n=Dg;break;case 16:n=nu;break;case 536870912:n=Ug;break;default:n=nu}n=o_(n,jv.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function jv(t,e){if(Vl=-1,Wl=0,st&6)throw Error(me(327));var n=t.callbackNode;if(Js()&&t.callbackNode!==n)return null;var i=iu(t,t===Jt?tn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Mu(t,i);else{e=i;var r=st;st|=2;var s=t_();(Jt!==t||tn!==e)&&(Gi=null,oo=Dt()+500,jr(t,e));do try{TM();break}catch(a){e_(t,a)}while(!0);Sh(),_u.current=s,st=r,zt!==null?e=0:(Jt=null,tn=0,e=Vt)}if(e!==0){if(e===2&&(r=Cf(t),r!==0&&(i=r,e=nd(t,r))),e===1)throw n=Ma,jr(t,0),vr(t,i),Fn(t,Dt()),n;if(e===6)vr(t,i);else{if(r=t.current.alternate,!(i&30)&&!EM(r)&&(e=Mu(t,i),e===2&&(s=Cf(t),s!==0&&(i=s,e=nd(t,s))),e===1))throw n=Ma,jr(t,0),vr(t,i),Fn(t,Dt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(me(345));case 2:qr(t,Ln,Gi);break;case 3:if(vr(t,i),(i&130023424)===i&&(e=Uh+500-Dt(),10<e)){if(iu(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Tn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Ff(qr.bind(null,t,Ln,Gi),e);break}qr(t,Ln,Gi);break;case 4:if(vr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-gi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Dt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*yM(i/1960))-i,10<i){t.timeoutHandle=Ff(qr.bind(null,t,Ln,Gi),i);break}qr(t,Ln,Gi);break;case 5:qr(t,Ln,Gi);break;default:throw Error(me(329))}}}return Fn(t,Dt()),t.callbackNode===n?jv.bind(null,t):null}function nd(t,e){var n=na;return t.current.memoizedState.isDehydrated&&(jr(t,e).flags|=256),t=Mu(t,e),t!==2&&(e=Ln,Ln=n,e!==null&&id(e)),t}function id(t){Ln===null?Ln=t:Ln.push.apply(Ln,t)}function EM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!_i(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function vr(t,e){for(e&=~Dh,e&=~Hu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-gi(e),i=1<<n;t[n]=-1,e&=~i}}function Cm(t){if(st&6)throw Error(me(327));Js();var e=iu(t,0);if(!(e&1))return Fn(t,Dt()),null;var n=Mu(t,e);if(t.tag!==0&&n===2){var i=Cf(t);i!==0&&(e=i,n=nd(t,i))}if(n===1)throw n=Ma,jr(t,0),vr(t,e),Fn(t,Dt()),n;if(n===6)throw Error(me(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,qr(t,Ln,Gi),Fn(t,Dt()),null}function Fh(t,e){var n=st;st|=1;try{return t(e)}finally{st=n,st===0&&(oo=Dt()+500,Ou&&Fr())}}function ls(t){Sr!==null&&Sr.tag===0&&!(st&6)&&Js();var e=st;st|=1;var n=ni.transition,i=ht;try{if(ni.transition=null,ht=1,t)return t()}finally{ht=i,ni.transition=n,st=e,!(st&6)&&Fr()}}function Oh(){Hn=Xs.current,Et(Xs)}function jr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,jS(n)),zt!==null)for(n=zt.return;n!==null;){var i=n;switch(vh(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&lu();break;case 3:ro(),Et(Dn),Et(gn),Ah();break;case 5:Th(i);break;case 4:ro();break;case 13:Et(Rt);break;case 19:Et(Rt);break;case 10:Mh(i.type._context);break;case 22:case 23:Oh()}n=n.return}if(Jt=t,zt=t=Pr(t.current,null),tn=Hn=e,Vt=0,Ma=null,Dh=Hu=as=0,Ln=na=null,Zr!==null){for(e=0;e<Zr.length;e++)if(n=Zr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}Zr=null}return t}function e_(t,e){do{var n=zt;try{if(Sh(),zl.current=vu,gu){for(var i=Pt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}gu=!1}if(os=0,Zt=Gt=Pt=null,ea=!1,_a=0,Ih.current=null,n===null||n.return===null){Vt=1,Ma=e,zt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=tn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,f=a,p=f.tag;if(!(f.mode&1)&&(p===0||p===11||p===15)){var h=f.alternate;h?(f.updateQueue=h.updateQueue,f.memoizedState=h.memoizedState,f.lanes=h.lanes):(f.updateQueue=null,f.memoizedState=null)}var _=mm(o);if(_!==null){_.flags&=-257,gm(_,o,a,s,e),_.mode&1&&pm(s,u,e),e=_,l=u;var v=e.updateQueue;if(v===null){var x=new Set;x.add(l),e.updateQueue=x}else v.add(l);break e}else{if(!(e&1)){pm(s,u,e),kh();break e}l=Error(me(426))}}else if(Tt&&a.mode&1){var d=mm(o);if(d!==null){!(d.flags&65536)&&(d.flags|=256),gm(d,o,a,s,e),_h(so(l,a));break e}}s=l=so(l,a),Vt!==4&&(Vt=2),na===null?na=[s]:na.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var c=Ov(s,l,e);lm(s,c);break e;case 1:a=l;var m=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(Cr===null||!Cr.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=kv(s,a,e);lm(s,M);break e}}s=s.return}while(s!==null)}i_(n)}catch(T){e=T,zt===n&&n!==null&&(zt=n=n.return);continue}break}while(!0)}function t_(){var t=_u.current;return _u.current=vu,t===null?vu:t}function kh(){(Vt===0||Vt===3||Vt===2)&&(Vt=4),Jt===null||!(as&268435455)&&!(Hu&268435455)||vr(Jt,tn)}function Mu(t,e){var n=st;st|=2;var i=t_();(Jt!==t||tn!==e)&&(Gi=null,jr(t,e));do try{wM();break}catch(r){e_(t,r)}while(!0);if(Sh(),st=n,_u.current=i,zt!==null)throw Error(me(261));return Jt=null,tn=0,Vt}function wM(){for(;zt!==null;)n_(zt)}function TM(){for(;zt!==null&&!Zx();)n_(zt)}function n_(t){var e=s_(t.alternate,t,Hn);t.memoizedProps=t.pendingProps,e===null?i_(t):zt=e,Ih.current=null}function i_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=_M(n,e),n!==null){n.flags&=32767,zt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Vt=6,zt=null;return}}else if(n=vM(n,e,Hn),n!==null){zt=n;return}if(e=e.sibling,e!==null){zt=e;return}zt=e=t}while(e!==null);Vt===0&&(Vt=5)}function qr(t,e,n){var i=ht,r=ni.transition;try{ni.transition=null,ht=1,AM(t,e,n,i)}finally{ni.transition=r,ht=i}return null}function AM(t,e,n,i){do Js();while(Sr!==null);if(st&6)throw Error(me(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(me(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(oS(t,s),t===Jt&&(zt=Jt=null,tn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ja||(ja=!0,o_(nu,function(){return Js(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=ni.transition,ni.transition=null;var o=ht;ht=1;var a=st;st|=4,Ih.current=null,SM(t,n),Jv(n,t),YS(Df),ru=!!If,Df=If=null,t.current=n,MM(n),Jx(),st=a,ht=o,ni.transition=s}else t.current=n;if(ja&&(ja=!1,Sr=t,Su=r),s=t.pendingLanes,s===0&&(Cr=null),eS(n.stateNode),Fn(t,Dt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(xu)throw xu=!1,t=ed,ed=null,t;return Su&1&&t.tag!==0&&Js(),s=t.pendingLanes,s&1?t===td?ia++:(ia=0,td=t):ia=0,Fr(),null}function Js(){if(Sr!==null){var t=Og(Su),e=ni.transition,n=ht;try{if(ni.transition=null,ht=16>t?16:t,Sr===null)var i=!1;else{if(t=Sr,Sr=null,Su=0,st&6)throw Error(me(331));var r=st;for(st|=4,Ce=t.current;Ce!==null;){var s=Ce,o=s.child;if(Ce.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Ce=u;Ce!==null;){var f=Ce;switch(f.tag){case 0:case 11:case 15:ta(8,f,s)}var p=f.child;if(p!==null)p.return=f,Ce=p;else for(;Ce!==null;){f=Ce;var h=f.sibling,_=f.return;if($v(f),f===u){Ce=null;break}if(h!==null){h.return=_,Ce=h;break}Ce=_}}}var v=s.alternate;if(v!==null){var x=v.child;if(x!==null){v.child=null;do{var d=x.sibling;x.sibling=null,x=d}while(x!==null)}}Ce=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ce=o;else e:for(;Ce!==null;){if(s=Ce,s.flags&2048)switch(s.tag){case 0:case 11:case 15:ta(9,s,s.return)}var c=s.sibling;if(c!==null){c.return=s.return,Ce=c;break e}Ce=s.return}}var m=t.current;for(Ce=m;Ce!==null;){o=Ce;var S=o.child;if(o.subtreeFlags&2064&&S!==null)S.return=o,Ce=S;else e:for(o=m;Ce!==null;){if(a=Ce,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:zu(9,a)}}catch(T){Nt(a,a.return,T)}if(a===o){Ce=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,Ce=M;break e}Ce=a.return}}if(st=r,Fr(),Ci&&typeof Ci.onPostCommitFiberRoot=="function")try{Ci.onPostCommitFiberRoot(Nu,t)}catch{}i=!0}return i}finally{ht=n,ni.transition=e}}return!1}function bm(t,e,n){e=so(n,e),e=Ov(t,e,1),t=Rr(t,e,1),e=Tn(),t!==null&&(Ca(t,1,e),Fn(t,e))}function Nt(t,e,n){if(t.tag===3)bm(t,t,n);else for(;e!==null;){if(e.tag===3){bm(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Cr===null||!Cr.has(i))){t=so(n,t),t=kv(e,t,1),e=Rr(e,t,1),t=Tn(),e!==null&&(Ca(e,1,t),Fn(e,t));break}}e=e.return}}function RM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Tn(),t.pingedLanes|=t.suspendedLanes&n,Jt===t&&(tn&n)===n&&(Vt===4||Vt===3&&(tn&130023424)===tn&&500>Dt()-Uh?jr(t,0):Dh|=n),Fn(t,e)}function r_(t,e){e===0&&(t.mode&1?(e=Va,Va<<=1,!(Va&130023424)&&(Va=4194304)):e=1);var n=Tn();t=tr(t,e),t!==null&&(Ca(t,e,n),Fn(t,n))}function CM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),r_(t,n)}function bM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(me(314))}i!==null&&i.delete(e),r_(t,n)}var s_;s_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Dn.current)Nn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Nn=!1,gM(t,e,n);Nn=!!(t.flags&131072)}else Nn=!1,Tt&&e.flags&1048576&&uv(e,fu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Gl(t,e),t=e.pendingProps;var r=to(e,gn.current);Zs(e,n),r=Ch(null,e,i,t,r,n);var s=bh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Un(i)?(s=!0,uu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Eh(e),r.updater=Bu,e.stateNode=r,r._reactInternals=e,Vf(e,i,t,n),e=Yf(null,e,i,!0,s,n)):(e.tag=0,Tt&&s&&gh(e),yn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Gl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=LM(i),t=ci(i,t),r){case 0:e=Xf(null,e,i,t,n);break e;case 1:e=xm(null,e,i,t,n);break e;case 11:e=vm(null,e,i,t,n);break e;case 14:e=_m(null,e,i,ci(i.type,t),n);break e}throw Error(me(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ci(i,r),Xf(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ci(i,r),xm(t,e,i,r,n);case 3:e:{if(Gv(e),t===null)throw Error(me(387));i=e.pendingProps,s=e.memoizedState,r=s.element,mv(t,e),pu(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=so(Error(me(423)),e),e=Sm(t,e,i,n,r);break e}else if(i!==r){r=so(Error(me(424)),e),e=Sm(t,e,i,n,r);break e}else for(Xn=Ar(e.stateNode.containerInfo.firstChild),Yn=e,Tt=!0,di=null,n=hv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(no(),i===r){e=nr(t,e,n);break e}yn(t,e,i,n)}e=e.child}return e;case 5:return gv(e),t===null&&zf(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Uf(i,r)?o=null:s!==null&&Uf(i,s)&&(e.flags|=32),Hv(t,e),yn(t,e,o,n),e.child;case 6:return t===null&&zf(e),null;case 13:return Vv(t,e,n);case 4:return wh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=io(e,null,i,n):yn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ci(i,r),vm(t,e,i,r,n);case 7:return yn(t,e,e.pendingProps,n),e.child;case 8:return yn(t,e,e.pendingProps.children,n),e.child;case 12:return yn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,St(du,i._currentValue),i._currentValue=o,s!==null)if(_i(s.value,o)){if(s.children===r.children&&!Dn.current){e=nr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Zi(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?l.next=l:(l.next=f.next,f.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Hf(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(me(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Hf(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}yn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Zs(e,n),r=ii(r),i=i(r),e.flags|=1,yn(t,e,i,n),e.child;case 14:return i=e.type,r=ci(i,e.pendingProps),r=ci(i.type,r),_m(t,e,i,r,n);case 15:return Bv(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ci(i,r),Gl(t,e),e.tag=1,Un(i)?(t=!0,uu(e)):t=!1,Zs(e,n),Fv(e,i,r),Vf(e,i,r,n),Yf(null,e,i,!0,t,n);case 19:return Wv(t,e,n);case 22:return zv(t,e,n)}throw Error(me(156,e.tag))};function o_(t,e){return Ig(t,e)}function PM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ti(t,e,n,i){return new PM(t,e,n,i)}function Bh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function LM(t){if(typeof t=="function")return Bh(t)?1:0;if(t!=null){if(t=t.$$typeof,t===rh)return 11;if(t===sh)return 14}return 2}function Pr(t,e){var n=t.alternate;return n===null?(n=ti(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Xl(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Bh(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Us:return es(n.children,r,s,e);case ih:o=8,r|=8;break;case hf:return t=ti(12,n,e,r|2),t.elementType=hf,t.lanes=s,t;case pf:return t=ti(13,n,e,r),t.elementType=pf,t.lanes=s,t;case mf:return t=ti(19,n,e,r),t.elementType=mf,t.lanes=s,t;case gg:return Gu(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case pg:o=10;break e;case mg:o=9;break e;case rh:o=11;break e;case sh:o=14;break e;case hr:o=16,i=null;break e}throw Error(me(130,t==null?t:typeof t,""))}return e=ti(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function es(t,e,n,i){return t=ti(7,t,i,e),t.lanes=n,t}function Gu(t,e,n,i){return t=ti(22,t,i,e),t.elementType=gg,t.lanes=n,t.stateNode={isHidden:!1},t}function Ec(t,e,n){return t=ti(6,t,null,e),t.lanes=n,t}function wc(t,e,n){return e=ti(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function NM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=rc(0),this.expirationTimes=rc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function zh(t,e,n,i,r,s,o,a,l){return t=new NM(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ti(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Eh(s),t}function IM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ds,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function a_(t){if(!t)return Nr;t=t._reactInternals;e:{if(ps(t)!==t||t.tag!==1)throw Error(me(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Un(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(me(171))}if(t.tag===1){var n=t.type;if(Un(n))return av(t,n,e)}return e}function l_(t,e,n,i,r,s,o,a,l){return t=zh(n,i,!0,t,r,s,o,a,l),t.context=a_(null),n=t.current,i=Tn(),r=br(n),s=Zi(i,r),s.callback=e??null,Rr(n,s,r),t.current.lanes=r,Ca(t,r,i),Fn(t,i),t}function Vu(t,e,n,i){var r=e.current,s=Tn(),o=br(r);return n=a_(n),e.context===null?e.context=n:e.pendingContext=n,e=Zi(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Rr(r,e,o),t!==null&&(vi(t,r,o,s),Bl(t,r,o)),o}function yu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Pm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Hh(t,e){Pm(t,e),(t=t.alternate)&&Pm(t,e)}function DM(){return null}var u_=typeof reportError=="function"?reportError:function(t){console.error(t)};function Gh(t){this._internalRoot=t}Wu.prototype.render=Gh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(me(409));Vu(t,e,null,null)};Wu.prototype.unmount=Gh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ls(function(){Vu(null,t,null,null)}),e[er]=null}};function Wu(t){this._internalRoot=t}Wu.prototype.unstable_scheduleHydration=function(t){if(t){var e=zg();t={blockedOn:null,target:t,priority:e};for(var n=0;n<gr.length&&e!==0&&e<gr[n].priority;n++);gr.splice(n,0,t),n===0&&Gg(t)}};function Vh(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Xu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Lm(){}function UM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=yu(o);s.call(u)}}var o=l_(e,i,t,0,null,!1,!1,"",Lm);return t._reactRootContainer=o,t[er]=o.current,ha(t.nodeType===8?t.parentNode:t),ls(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=yu(l);a.call(u)}}var l=zh(t,0,!1,null,null,!1,!1,"",Lm);return t._reactRootContainer=l,t[er]=l.current,ha(t.nodeType===8?t.parentNode:t),ls(function(){Vu(e,l,n,i)}),l}function Yu(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=yu(o);a.call(l)}}Vu(e,o,t,r)}else o=UM(n,e,t,r,i);return yu(o)}kg=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Vo(e.pendingLanes);n!==0&&(lh(e,n|1),Fn(e,Dt()),!(st&6)&&(oo=Dt()+500,Fr()))}break;case 13:ls(function(){var i=tr(t,1);if(i!==null){var r=Tn();vi(i,t,1,r)}}),Hh(t,1)}};uh=function(t){if(t.tag===13){var e=tr(t,134217728);if(e!==null){var n=Tn();vi(e,t,134217728,n)}Hh(t,134217728)}};Bg=function(t){if(t.tag===13){var e=br(t),n=tr(t,e);if(n!==null){var i=Tn();vi(n,t,e,i)}Hh(t,e)}};zg=function(){return ht};Hg=function(t,e){var n=ht;try{return ht=t,e()}finally{ht=n}};Tf=function(t,e,n){switch(e){case"input":if(_f(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Fu(i);if(!r)throw Error(me(90));_g(i),_f(i,r)}}}break;case"textarea":Sg(t,n);break;case"select":e=n.value,e!=null&&Ys(t,!!n.multiple,e,!1)}};Rg=Fh;Cg=ls;var FM={usingClientEntryPoint:!1,Events:[Pa,Bs,Fu,Tg,Ag,Fh]},Co={findFiberByHostInstance:Kr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},OM={bundleType:Co.bundleType,version:Co.version,rendererPackageName:Co.rendererPackageName,rendererConfig:Co.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:rr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Lg(t),t===null?null:t.stateNode},findFiberByHostInstance:Co.findFiberByHostInstance||DM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var el=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!el.isDisabled&&el.supportsFiber)try{Nu=el.inject(OM),Ci=el}catch{}}$n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=FM;$n.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Vh(e))throw Error(me(200));return IM(t,e,null,n)};$n.createRoot=function(t,e){if(!Vh(t))throw Error(me(299));var n=!1,i="",r=u_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=zh(t,1,!1,null,null,n,!1,i,r),t[er]=e.current,ha(t.nodeType===8?t.parentNode:t),new Gh(e)};$n.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(me(188)):(t=Object.keys(t).join(","),Error(me(268,t)));return t=Lg(e),t=t===null?null:t.stateNode,t};$n.flushSync=function(t){return ls(t)};$n.hydrate=function(t,e,n){if(!Xu(e))throw Error(me(200));return Yu(null,t,e,!0,n)};$n.hydrateRoot=function(t,e,n){if(!Vh(t))throw Error(me(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=u_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=l_(e,null,t,1,n??null,r,!1,s,o),t[er]=e.current,ha(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Wu(e)};$n.render=function(t,e,n){if(!Xu(e))throw Error(me(200));return Yu(null,t,e,!1,n)};$n.unmountComponentAtNode=function(t){if(!Xu(t))throw Error(me(40));return t._reactRootContainer?(ls(function(){Yu(null,null,t,!1,function(){t._reactRootContainer=null,t[er]=null})}),!0):!1};$n.unstable_batchedUpdates=Fh;$n.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Xu(n))throw Error(me(200));if(t==null||t._reactInternals===void 0)throw Error(me(38));return Yu(t,e,n,!1,i)};$n.version="18.3.1-next-f1338f8080-20240426";function c_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c_)}catch(t){console.error(t)}}c_(),cg.exports=$n;var kM=cg.exports,f_,Nm=kM;f_=Nm.createRoot,Nm.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wh="187",BM=0,Im=1,zM=2,Yl=1,d_=2,Xo=3,us=0,On=1,Xi=2,Qs=0,ra=1,Dm=2,Um=3,Fm=4,HM=5,Is=100,GM=101,VM=102,WM=103,XM=104,YM=200,qM=201,$M=202,KM=203,h_=204,p_=205,ZM=206,JM=207,QM=208,jM=209,ey=210,ty=211,ny=212,iy=213,ry=214,rd=0,sd=1,od=2,ya=3,ad=4,ld=5,ud=6,cd=7,m_=0,sy=1,oy=2,Ji=0,g_=1,v_=2,__=3,Xh=4,x_=5,S_=6,M_=7,y_=300,ao=301,Ea=302,Tc=303,Ac=304,fd=1e3,Ki=1001,dd=1002,Wt=1003,ay=1004,tl=1005,In=1006,Rc=1007,Mr=1008,Vn=1009,E_=1010,w_=1011,wa=1012,Yh=1013,Ni=1014,pi=1015,Ii=1016,qh=1017,$h=1018,lo=1020,T_=35902,A_=35899,R_=1021,C_=1022,Ai=1023,Ir=1026,yr=1027,qu=1028,Kh=1029,cs=1030,Zh=1031,Jh=1033,ql=33776,$l=33777,Kl=33778,Zl=33779,hd=35840,pd=35841,md=35842,gd=35843,vd=36196,_d=37492,xd=37496,Sd=37488,Md=37489,Eu=37490,yd=37491,Ed=37808,wd=37809,Td=37810,Ad=37811,Rd=37812,Cd=37813,bd=37814,Pd=37815,Ld=37816,Nd=37817,Id=37818,Dd=37819,Ud=37820,Fd=37821,Od=36492,kd=36494,Bd=36495,zd=36283,Hd=36284,wu=36285,Gd=36286,ly=3200,Tu=0,uy=1,_r="",En="srgb",Au="srgb-linear",Ru="linear",dt="srgb",Cc=7680,cy=519,fy=512,dy=513,hy=514,b_=515,py=516,my=517,P_=518,L_=519,gy=35044,Om="300 es",mi=2e3,Ta=2001;function vy(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Cu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function _y(){const t=Cu("canvas");return t.style.display="block",t}const km={};function Bm(...t){const e="THREE."+t.shift();console.log(e,...t)}function N_(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function ze(...t){t=N_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function lt(...t){t=N_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Jl(...t){const e=t.join(" ");e in km||(km[e]=!0,ze(...t))}function xy(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const Sy={[rd]:rd,[od]:ud,[ad]:ad,[ya]:ld,[sd]:sd,[ud]:od,[cd]:cd,[ld]:ya};class ms{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bc=Math.PI/180,Vd=180/Math.PI;function Na(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[t&255]+fn[t>>8&255]+fn[t>>16&255]+fn[t>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[n&63|128]+fn[n>>8&255]+"-"+fn[n>>16&255]+fn[n>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function it(t,e,n){return Math.max(e,Math.min(n,t))}function My(t,e){return(t%e+e)%e}function Pc(t,e,n){return(1-n)*t+n*e}function yy(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Qh(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ey(t,e){if(e.constructor===Float32Array)return t;const n=Qh(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function wy(t,e){if(e.constructor===Float32Array)return t;const n=Qh(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const dp=class dp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=it(this.x,e.x,n.x),this.y=it(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=it(this.x,e,n),this.y=it(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dp.prototype.isVector2=!0;let $e=dp;class gs{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],u=i[r+1],f=i[r+2],p=i[r+3],h=s[o+0],_=s[o+1],v=s[o+2],x=s[o+3];if(p!==x||l!==h||u!==_||f!==v){let d=l*h+u*_+f*v+p*x;d<0&&(h=-h,_=-_,v=-v,x=-x,d=-d);let c=1-a;if(d<.9995){const m=Math.acos(d),S=Math.sin(m);c=Math.sin(c*m)/S,a=Math.sin(a*m)/S,l=l*c+h*a,u=u*c+_*a,f=f*c+v*a,p=p*c+x*a}else{l=l*c+h*a,u=u*c+_*a,f=f*c+v*a,p=p*c+x*a;const m=1/Math.sqrt(l*l+u*u+f*f+p*p);l*=m,u*=m,f*=m,p*=m}}e[n]=l,e[n+1]=u,e[n+2]=f,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],f=i[r+3],p=s[o],h=s[o+1],_=s[o+2],v=s[o+3];return e[n]=a*v+f*p+l*_-u*h,e[n+1]=l*v+f*h+u*p-a*_,e[n+2]=u*v+f*_+a*h-l*p,e[n+3]=f*v-a*p-l*h-u*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),f=a(r/2),p=a(s/2),h=l(i/2),_=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=h*f*p+u*_*v,this._y=u*_*p-h*f*v,this._z=u*f*v+h*_*p,this._w=u*f*p-h*_*v;break;case"YXZ":this._x=h*f*p+u*_*v,this._y=u*_*p-h*f*v,this._z=u*f*v-h*_*p,this._w=u*f*p+h*_*v;break;case"ZXY":this._x=h*f*p-u*_*v,this._y=u*_*p+h*f*v,this._z=u*f*v+h*_*p,this._w=u*f*p-h*_*v;break;case"ZYX":this._x=h*f*p-u*_*v,this._y=u*_*p+h*f*v,this._z=u*f*v-h*_*p,this._w=u*f*p+h*_*v;break;case"YZX":this._x=h*f*p+u*_*v,this._y=u*_*p+h*f*v,this._z=u*f*v-h*_*p,this._w=u*f*p-h*_*v;break;case"XZY":this._x=h*f*p-u*_*v,this._y=u*_*p-h*f*v,this._z=u*f*v+h*_*p,this._w=u*f*p+h*_*v;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],u=n[2],f=n[6],p=n[10],h=i+a+p;if(h>0){const _=.5/Math.sqrt(h+1);this._w=.25/_,this._x=(f-l)*_,this._y=(s-u)*_,this._z=(o-r)*_}else if(i>a&&i>p){const _=2*Math.sqrt(1+i-a-p);this._w=(f-l)/_,this._x=.25*_,this._y=(r+o)/_,this._z=(s+u)/_}else if(a>p){const _=2*Math.sqrt(1+a-i-p);this._w=(s-u)/_,this._x=(r+o)/_,this._y=.25*_,this._z=(l+f)/_}else{const _=2*Math.sqrt(1+p-i-a);this._w=(o-r)/_,this._x=(s+u)/_,this._y=(l+f)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,u=n._z,f=n._w;return this._x=i*f+o*a+r*u-s*l,this._y=r*f+o*l+s*a-i*u,this._z=s*f+o*u+i*l-r*a,this._w=o*f-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const u=Math.acos(a),f=Math.sin(u);l=Math.sin(l*u)/f,n=Math.sin(n*u)/f,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const hp=class hp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(zm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(zm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),f=2*(a*n-s*r),p=2*(s*i-o*n);return this.x=n+l*u+o*p-a*f,this.y=i+l*f+a*u-s*p,this.z=r+l*p+s*f-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=it(this.x,e.x,n.x),this.y=it(this.y,e.y,n.y),this.z=it(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=it(this.x,e,n),this.y=it(this.y,e,n),this.z=it(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Lc.copy(this).projectOnVector(e),this.sub(Lc)}reflect(e){return this.sub(Lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hp.prototype.isVector3=!0;let H=hp;const Lc=new H,zm=new gs,pp=class pp{constructor(e,n,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u)}set(e,n,i,r,s,o,a,l,u){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=n,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],f=i[4],p=i[7],h=i[2],_=i[5],v=i[8],x=r[0],d=r[3],c=r[6],m=r[1],S=r[4],M=r[7],T=r[2],w=r[5],g=r[8];return s[0]=o*x+a*m+l*T,s[3]=o*d+a*S+l*w,s[6]=o*c+a*M+l*g,s[1]=u*x+f*m+p*T,s[4]=u*d+f*S+p*w,s[7]=u*c+f*M+p*g,s[2]=h*x+_*m+v*T,s[5]=h*d+_*S+v*w,s[8]=h*c+_*M+v*g,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8];return n*o*f-n*a*u-i*s*f+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8],p=f*o-a*u,h=a*l-f*s,_=u*s-o*l,v=n*p+i*h+r*_;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return e[0]=p*x,e[1]=(r*u-f*i)*x,e[2]=(a*i-r*o)*x,e[3]=h*x,e[4]=(f*n-r*l)*x,e[5]=(r*s-a*n)*x,e[6]=_*x,e[7]=(i*l-u*n)*x,e[8]=(o*n-i*s)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+n,0,0,1),this}scale(e,n){return Jl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nc.makeScale(e,n)),this}rotate(e){return Jl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nc.makeRotation(-e)),this}translate(e,n){return Jl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pp.prototype.isMatrix3=!0;let Ge=pp;const Nc=new Ge,Hm=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gm=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ty(){const t={enabled:!0,workingColorSpace:Au,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===dt&&(r.r=Qi(r.r),r.g=Qi(r.g),r.b=Qi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(r.r=js(r.r),r.g=js(r.g),r.b=js(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===_r?Ru:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Au]:{primaries:e,whitePoint:i,transfer:Ru,toXYZ:Hm,fromXYZ:Gm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:Hm,fromXYZ:Gm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),t}const nt=Ty();function Qi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function js(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let xs;class Ay{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xs===void 0&&(xs=Cu("canvas")),xs.width=e.width,xs.height=e.height;const r=xs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=xs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Cu("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Qi(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Qi(n[i]/255)*255):n[i]=Qi(n[i]);return{data:n,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ry=0;class jh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=Na(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ic(r[o].image)):s.push(Ic(r[o]))}else s=Ic(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Ic(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Ay.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}let Cy=0;const Dc=new H;class mn extends ms{constructor(e=mn.DEFAULT_IMAGE,n=mn.DEFAULT_MAPPING,i=Ki,r=Ki,s=In,o=Mr,a=Ai,l=Vn,u=mn.DEFAULT_ANISOTROPY,f=_r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=Na(),this.name="",this.source=new jh(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){ze(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){ze(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==y_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fd:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case dd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fd:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case dd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=y_;mn.DEFAULT_ANISOTROPY=1;const mp=class mp{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],f=l[4],p=l[8],h=l[1],_=l[5],v=l[9],x=l[2],d=l[6],c=l[10];if(Math.abs(f-h)<.01&&Math.abs(p-x)<.01&&Math.abs(v-d)<.01){if(Math.abs(f+h)<.1&&Math.abs(p+x)<.1&&Math.abs(v+d)<.1&&Math.abs(u+_+c-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(u+1)/2,M=(_+1)/2,T=(c+1)/2,w=(f+h)/4,g=(p+x)/4,y=(v+d)/4;return S>M&&S>T?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=w/i,s=g/i):M>T?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=y/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=g/s,r=y/s),this.set(i,r,s,n),this}let m=Math.sqrt((d-v)*(d-v)+(p-x)*(p-x)+(h-f)*(h-f));return Math.abs(m)<.001&&(m=1),this.x=(d-v)/m,this.y=(p-x)/m,this.z=(h-f)/m,this.w=Math.acos((u+_+c-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=it(this.x,e.x,n.x),this.y=it(this.y,e.y,n.y),this.z=it(this.z,e.z,n.z),this.w=it(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=it(this.x,e,n),this.y=it(this.y,e,n),this.z=it(this.z,e,n),this.w=it(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mp.prototype.isVector4=!0;let Ct=mp;class by extends ms{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ct(0,0,e,n),this.scissorTest=!1,this.viewport=new Ct(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new mn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new jh(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pi extends by{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class I_ extends mn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Py extends mn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Pu=class Pu{constructor(e,n,i,r,s,o,a,l,u,f,p,h,_,v,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u,f,p,h,_,v,x,d)}set(e,n,i,r,s,o,a,l,u,f,p,h,_,v,x,d){const c=this.elements;return c[0]=e,c[4]=n,c[8]=i,c[12]=r,c[1]=s,c[5]=o,c[9]=a,c[13]=l,c[2]=u,c[6]=f,c[10]=p,c[14]=h,c[3]=_,c[7]=v,c[11]=x,c[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ss.setFromMatrixColumn(e,0).length(),s=1/Ss.setFromMatrixColumn(e,1).length(),o=1/Ss.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),f=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const h=o*f,_=o*p,v=a*f,x=a*p;n[0]=l*f,n[4]=-l*p,n[8]=u,n[1]=_+v*u,n[5]=h-x*u,n[9]=-a*l,n[2]=x-h*u,n[6]=v+_*u,n[10]=o*l}else if(e.order==="YXZ"){const h=l*f,_=l*p,v=u*f,x=u*p;n[0]=h+x*a,n[4]=v*a-_,n[8]=o*u,n[1]=o*p,n[5]=o*f,n[9]=-a,n[2]=_*a-v,n[6]=x+h*a,n[10]=o*l}else if(e.order==="ZXY"){const h=l*f,_=l*p,v=u*f,x=u*p;n[0]=h-x*a,n[4]=-o*p,n[8]=v+_*a,n[1]=_+v*a,n[5]=o*f,n[9]=x-h*a,n[2]=-o*u,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const h=o*f,_=o*p,v=a*f,x=a*p;n[0]=l*f,n[4]=v*u-_,n[8]=h*u+x,n[1]=l*p,n[5]=x*u+h,n[9]=_*u-v,n[2]=-u,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const h=o*l,_=o*u,v=a*l,x=a*u;n[0]=l*f,n[4]=x-h*p,n[8]=v*p+_,n[1]=p,n[5]=o*f,n[9]=-a*f,n[2]=-u*f,n[6]=_*p+v,n[10]=h-x*p}else if(e.order==="XZY"){const h=o*l,_=o*u,v=a*l,x=a*u;n[0]=l*f,n[4]=-p,n[8]=u*f,n[1]=h*p+x,n[5]=o*f,n[9]=_*p-v,n[2]=v*p-_,n[6]=a*f,n[10]=x*p+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ly,e,Ny)}lookAt(e,n,i){const r=this.elements;return Bn.subVectors(e,n),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ar.crossVectors(i,Bn),ar.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ar.crossVectors(i,Bn)),ar.normalize(),nl.crossVectors(Bn,ar),r[0]=ar.x,r[4]=nl.x,r[8]=Bn.x,r[1]=ar.y,r[5]=nl.y,r[9]=Bn.y,r[2]=ar.z,r[6]=nl.z,r[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],f=i[1],p=i[5],h=i[9],_=i[13],v=i[2],x=i[6],d=i[10],c=i[14],m=i[3],S=i[7],M=i[11],T=i[15],w=r[0],g=r[4],y=r[8],b=r[12],C=r[1],P=r[5],N=r[9],F=r[13],L=r[2],V=r[6],J=r[10],z=r[14],G=r[3],B=r[7],Y=r[11],Q=r[15];return s[0]=o*w+a*C+l*L+u*G,s[4]=o*g+a*P+l*V+u*B,s[8]=o*y+a*N+l*J+u*Y,s[12]=o*b+a*F+l*z+u*Q,s[1]=f*w+p*C+h*L+_*G,s[5]=f*g+p*P+h*V+_*B,s[9]=f*y+p*N+h*J+_*Y,s[13]=f*b+p*F+h*z+_*Q,s[2]=v*w+x*C+d*L+c*G,s[6]=v*g+x*P+d*V+c*B,s[10]=v*y+x*N+d*J+c*Y,s[14]=v*b+x*F+d*z+c*Q,s[3]=m*w+S*C+M*L+T*G,s[7]=m*g+S*P+M*V+T*B,s[11]=m*y+S*N+M*J+T*Y,s[15]=m*b+S*F+M*z+T*Q,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],f=e[2],p=e[6],h=e[10],_=e[14],v=e[3],x=e[7],d=e[11],c=e[15],m=l*_-u*h,S=a*_-u*p,M=a*h-l*p,T=o*_-u*f,w=o*h-l*f,g=o*p-a*f;return n*(x*m-d*S+c*M)-i*(v*m-d*T+c*w)+r*(v*S-x*T+c*g)-s*(v*M-x*w+d*g)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],f=e[10];return n*(o*f-a*u)-i*(s*f-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8],p=e[9],h=e[10],_=e[11],v=e[12],x=e[13],d=e[14],c=e[15],m=n*a-i*o,S=n*l-r*o,M=n*u-s*o,T=i*l-r*a,w=i*u-s*a,g=r*u-s*l,y=f*x-p*v,b=f*d-h*v,C=f*c-_*v,P=p*d-h*x,N=p*c-_*x,F=h*c-_*d,L=m*F-S*N+M*P+T*C-w*b+g*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/L;return e[0]=(a*F-l*N+u*P)*V,e[1]=(r*N-i*F-s*P)*V,e[2]=(x*g-d*w+c*T)*V,e[3]=(h*w-p*g-_*T)*V,e[4]=(l*C-o*F-u*b)*V,e[5]=(n*F-r*C+s*b)*V,e[6]=(d*M-v*g-c*S)*V,e[7]=(f*g-h*M+_*S)*V,e[8]=(o*N-a*C+u*y)*V,e[9]=(i*C-n*N-s*y)*V,e[10]=(v*w-x*M+c*m)*V,e[11]=(p*M-f*w-_*m)*V,e[12]=(a*b-o*P-l*y)*V,e[13]=(n*P-i*b+r*y)*V,e[14]=(x*S-v*T-d*m)*V,e[15]=(f*T-p*S+h*m)*V,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,f=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,f*a+i,f*l-r*o,0,u*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,u=s+s,f=o+o,p=a+a,h=s*u,_=s*f,v=s*p,x=o*f,d=o*p,c=a*p,m=l*u,S=l*f,M=l*p,T=i.x,w=i.y,g=i.z;return r[0]=(1-(x+c))*T,r[1]=(_+M)*T,r[2]=(v-S)*T,r[3]=0,r[4]=(_-M)*w,r[5]=(1-(h+c))*w,r[6]=(d+m)*w,r[7]=0,r[8]=(v+S)*g,r[9]=(d-m)*g,r[10]=(1-(h+x))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=Ss.set(r[0],r[1],r[2]).length();const a=Ss.set(r[4],r[5],r[6]).length(),l=Ss.set(r[8],r[9],r[10]).length();s<0&&(o=-o),ai.copy(this);const u=1/o,f=1/a,p=1/l;return ai.elements[0]*=u,ai.elements[1]*=u,ai.elements[2]*=u,ai.elements[4]*=f,ai.elements[5]*=f,ai.elements[6]*=f,ai.elements[8]*=p,ai.elements[9]*=p,ai.elements[10]*=p,n.setFromRotationMatrix(ai),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=mi,l=!1){const u=this.elements,f=2*s/(n-e),p=2*s/(i-r),h=(n+e)/(n-e),_=(i+r)/(i-r);let v,x;if(l)v=s/(o-s),x=o*s/(o-s);else if(a===mi)v=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ta)v=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=p,u[9]=_,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=mi,l=!1){const u=this.elements,f=2/(n-e),p=2/(i-r),h=-(n+e)/(n-e),_=-(i+r)/(i-r);let v,x;if(l)v=1/(o-s),x=o/(o-s);else if(a===mi)v=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ta)v=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=p,u[9]=0,u[13]=_,u[2]=0,u[6]=0,u[10]=v,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Pu.prototype.isMatrix4=!0;let gt=Pu;const Ss=new H,ai=new gt,Ly=new H(0,0,0),Ny=new H(1,1,1),ar=new H,nl=new H,Bn=new H,Vm=new gt,Wm=new gs;class ir{constructor(e=0,n=0,i=0,r=ir.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],f=r[9],p=r[2],h=r[6],_=r[10];switch(n){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,_),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,_),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,_),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-it(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,_),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(a,_));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,_),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Vm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vm,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Wm.setFromEuler(this),this.setFromQuaternion(Wm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ir.DEFAULT_ORDER="XYZ";class D_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Iy=0;const Xm=new H,Ms=new gs,Oi=new gt,il=new H,bo=new H,Dy=new H,Uy=new gs,Ym=new H(1,0,0),qm=new H(0,1,0),$m=new H(0,0,1),Km={type:"added"},Fy={type:"removed"},ys={type:"childadded",child:null},Uc={type:"childremoved",child:null};class It extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=Na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new H,n=new ir,i=new gs,r=new H(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new gt},normalMatrix:{value:new Ge}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new D_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ms.setFromAxisAngle(e,n),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,n){return Ms.setFromAxisAngle(e,n),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(Ym,e)}rotateY(e){return this.rotateOnAxis(qm,e)}rotateZ(e){return this.rotateOnAxis($m,e)}translateOnAxis(e,n){return Xm.copy(e).applyQuaternion(this.quaternion),this.position.add(Xm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Ym,e)}translateY(e){return this.translateOnAxis(qm,e)}translateZ(e){return this.translateOnAxis($m,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?il.copy(e):il.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(bo,il,this.up):Oi.lookAt(il,bo,this.up),this.quaternion.setFromRotationMatrix(Oi),r&&(Oi.extractRotation(r.matrixWorld),Ms.setFromRotationMatrix(Oi),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Km),ys.child=e,this.dispatchEvent(ys),ys.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Fy),Uc.child=e,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Km),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,Dy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,Uy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){const p=l[u];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),f=o(e.images),p=o(e.shapes),h=o(e.skeletons),_=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),_.length>0&&(i.animations=_),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){const l=[];for(const u in a){const f=a[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}It.DEFAULT_UP=new H(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class pn extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Oy={type:"move"};class Fc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const x of e.hand.values()){const d=n.getJointPose(x,i),c=this._getHandJoint(u,x);d!==null&&(c.matrix.fromArray(d.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=d.radius),c.visible=d!==null}const f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],h=f.position.distanceTo(p.position),_=.02,v=.005;u.inputState.pinching&&h>_+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=_-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Oy)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new pn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const U_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},lr={h:0,s:0,l:0},rl={h:0,s:0,l:0};function Oc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Xe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=nt.workingColorSpace){return this.r=e,this.g=n,this.b=i,nt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=nt.workingColorSpace){if(e=My(e,1),n=it(n,0,1),i=it(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Oc(o,s,e+1/3),this.g=Oc(o,s,e),this.b=Oc(o,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,n=En){function i(s){s!==void 0&&parseFloat(s)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=En){const i=U_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return nt.workingToColorSpace(dn.copy(this),e),Math.round(it(dn.r*255,0,255))*65536+Math.round(it(dn.g*255,0,255))*256+Math.round(it(dn.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=nt.workingColorSpace){nt.workingToColorSpace(dn.copy(this),n);const i=dn.r,r=dn.g,s=dn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const f=(a+o)/2;if(a===o)l=0,u=0;else{const p=o-a;switch(u=f<=.5?p/(o+a):p/(2-o-a),o){case i:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-i)/p+2;break;case s:l=(i-r)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,n=nt.workingColorSpace){return nt.workingToColorSpace(dn.copy(this),n),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=En){nt.workingToColorSpace(dn.copy(this),e);const n=dn.r,i=dn.g,r=dn.b;return e!==En?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(lr),this.setHSL(lr.h+e,lr.s+n,lr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(lr),e.getHSL(rl);const i=Pc(lr.h,rl.h,n),r=Pc(lr.s,rl.s,n),s=Pc(lr.l,rl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new Xe;Xe.NAMES=U_;class ep{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=n,this.far=i}clone(){return new ep(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class F_ extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ir,this.environmentIntensity=1,this.environmentRotation=new ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const li=new H,ki=new H,kc=new H,Bi=new H,Es=new H,ws=new H,Zm=new H,Bc=new H,zc=new H,Hc=new H,Gc=new Ct,Vc=new Ct,Wc=new Ct;class hi{constructor(e=new H,n=new H,i=new H){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),li.subVectors(e,n),r.cross(li);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){li.subVectors(r,n),ki.subVectors(i,n),kc.subVectors(e,n);const o=li.dot(li),a=li.dot(ki),l=li.dot(kc),u=ki.dot(ki),f=ki.dot(kc),p=o*u-a*a;if(p===0)return s.set(0,0,0),null;const h=1/p,_=(u*l-a*f)*h,v=(o*f-a*l)*h;return s.set(1-_-v,v,_)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return Gc.setScalar(0),Vc.setScalar(0),Wc.setScalar(0),Gc.fromBufferAttribute(e,n),Vc.fromBufferAttribute(e,i),Wc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Gc,s.x),o.addScaledVector(Vc,s.y),o.addScaledVector(Wc,s.z),o}static isFrontFacing(e,n,i,r){return li.subVectors(i,n),ki.subVectors(e,n),li.cross(ki).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),li.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return hi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return hi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Es.subVectors(r,i),ws.subVectors(s,i),Bc.subVectors(e,i);const l=Es.dot(Bc),u=ws.dot(Bc);if(l<=0&&u<=0)return n.copy(i);zc.subVectors(e,r);const f=Es.dot(zc),p=ws.dot(zc);if(f>=0&&p<=f)return n.copy(r);const h=l*p-f*u;if(h<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),n.copy(i).addScaledVector(Es,o);Hc.subVectors(e,s);const _=Es.dot(Hc),v=ws.dot(Hc);if(v>=0&&_<=v)return n.copy(s);const x=_*u-l*v;if(x<=0&&u>=0&&v<=0)return a=u/(u-v),n.copy(i).addScaledVector(ws,a);const d=f*v-_*p;if(d<=0&&p-f>=0&&_-v>=0)return Zm.subVectors(s,r),a=(p-f)/(p-f+(_-v)),n.copy(r).addScaledVector(Zm,a);const c=1/(d+x+h);return o=x*c,a=h*c,n.copy(i).addScaledVector(Es,o).addScaledVector(ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Or{constructor(e=new H(1/0,1/0,1/0),n=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ui.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ui.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ui.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ui):ui.fromBufferAttribute(s,o),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sl.copy(i.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Po),ol.subVectors(this.max,Po),Ts.subVectors(e.a,Po),As.subVectors(e.b,Po),Rs.subVectors(e.c,Po),ur.subVectors(As,Ts),cr.subVectors(Rs,As),zr.subVectors(Ts,Rs);let n=[0,-ur.z,ur.y,0,-cr.z,cr.y,0,-zr.z,zr.y,ur.z,0,-ur.x,cr.z,0,-cr.x,zr.z,0,-zr.x,-ur.y,ur.x,0,-cr.y,cr.x,0,-zr.y,zr.x,0];return!Xc(n,Ts,As,Rs,ol)||(n=[1,0,0,0,1,0,0,0,1],!Xc(n,Ts,As,Rs,ol))?!1:(al.crossVectors(ur,cr),n=[al.x,al.y,al.z],Xc(n,Ts,As,Rs,ol))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const zi=[new H,new H,new H,new H,new H,new H,new H,new H],ui=new H,sl=new Or,Ts=new H,As=new H,Rs=new H,ur=new H,cr=new H,zr=new H,Po=new H,ol=new H,al=new H,Hr=new H;function Xc(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Hr.fromArray(t,s);const a=r.x*Math.abs(Hr.x)+r.y*Math.abs(Hr.y)+r.z*Math.abs(Hr.z),l=e.dot(Hr),u=n.dot(Hr),f=i.dot(Hr);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>a)return!1}return!0}const kt=new H,ll=new $e;let ky=0;class Li extends ms{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ky++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=gy,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=e!==void 0?Qh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ll.fromBufferAttribute(this,n),ll.applyMatrix3(e),this.setXY(n,ll.x,ll.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.applyMatrix3(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.applyMatrix4(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.applyNormalMatrix(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.transformDirection(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Ey(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):wy(e,this.array)}}class O_ extends Li{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class k_ extends Li{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class ft extends Li{constructor(e,n,i){super(new Float32Array(e),n,i)}}const By=new Or,Lo=new H,Yc=new H;class Ia{constructor(e=new H,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):By.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lo.subVectors(e,this.center);const n=Lo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Lo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lo.copy(e.center).add(Yc)),this.expandByPoint(Lo.copy(e.center).sub(Yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let zy=0;const Jn=new gt,qc=new It,Cs=new H,zn=new Or,No=new Or,Kt=new H;class Cn extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zy++}),this.uuid=Na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vy(e)?k_:O_)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ge().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,n,i){return Jn.makeTranslation(e,n,i),this.applyMatrix4(Jn),this}scale(e,n,i){return Jn.makeScale(e,n,i),this.applyMatrix4(Jn),this}lookAt(e){return qc.lookAt(e),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Or);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];zn.setFromBufferAttribute(s),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ia);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];No.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(zn.min,No.min),zn.expandByPoint(Kt),Kt.addVectors(zn.max,No.max),zn.expandByPoint(Kt)):(zn.expandByPoint(No.min),zn.expandByPoint(No.max))}zn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Kt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Kt));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let u=0,f=a.count;u<f;u++)Kt.fromBufferAttribute(a,u),l&&(Cs.fromBufferAttribute(e,u),Kt.add(Cs)),r=Math.max(r,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Li(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let b=0;b<i.count;b++)a[b]=new H,l[b]=new H;const f=new H,p=new H,h=new H,_=new $e,v=new $e,x=new $e,d=new H,c=new H;function m(b,C,P){u[b]=u[C]=u[P]=1,f.fromBufferAttribute(i,b),p.fromBufferAttribute(i,C),h.fromBufferAttribute(i,P),_.fromBufferAttribute(s,b),v.fromBufferAttribute(s,C),x.fromBufferAttribute(s,P),p.sub(f),h.sub(f),v.sub(_),x.sub(_);const N=1/(v.x*x.y-x.x*v.y);isFinite(N)&&(d.copy(p).multiplyScalar(x.y).addScaledVector(h,-v.y).multiplyScalar(N),c.copy(h).multiplyScalar(v.x).addScaledVector(p,-x.x).multiplyScalar(N),a[b].add(d),a[C].add(d),a[P].add(d),l[b].add(c),l[C].add(c),l[P].add(c))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let b=0,C=S.length;b<C;++b){const P=S[b],N=P.start,F=P.count;for(let L=N,V=N+F;L<V;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const M=new H,T=new H,w=new H,g=new H;function y(b){w.fromBufferAttribute(r,b),g.copy(w);const C=a[b];M.copy(C),M.sub(w.multiplyScalar(w.dot(C))).normalize(),T.crossVectors(g,C);const N=T.dot(l[b])<0?-1:1;o.setXYZW(b,M.x,M.y,M.z,N)}for(let b=0,C=i.count;b<C;++b)u[b]&&y(b);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Li(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,_=i.count;h<_;h++)i.setXYZ(h,0,0,0);const r=new H,s=new H,o=new H,a=new H,l=new H,u=new H,f=new H,p=new H;if(e)for(let h=0,_=e.count;h<_;h+=3){const v=e.getX(h+0),x=e.getX(h+1),d=e.getX(h+2);r.fromBufferAttribute(n,v),s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,d),f.subVectors(o,s),p.subVectors(r,s),f.cross(p),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,d),a.add(f),l.add(f),u.add(f),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(d,u.x,u.y,u.z)}else for(let h=0,_=n.count;h<_;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),o.fromBufferAttribute(n,h+2),f.subVectors(o,s),p.subVectors(r,s),f.cross(p),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Kt.fromBufferAttribute(e,n),Kt.normalize(),e.setXYZ(n,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,l){const u=a.array,f=a.itemSize,p=a.normalized,h=new u.constructor(l.length*f);let _=0,v=0;for(let x=0,d=l.length;x<d;x++){a.isInterleavedBufferAttribute?_=l[x]*a.data.stride+a.offset:_=l[x]*f;for(let c=0;c<f;c++)h[v++]=u[_++]}return new Li(h,f,p)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Cn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);n.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let f=0,p=u.length;f<p;f++){const h=u[f],_=e(h,i);l.push(_)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],f=[];for(let p=0,h=u.length;p<h;p++){const _=u[p];f.push(_.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(n))}const s=e.morphAttributes;for(const u in s){const f=[],p=s[u];for(let h=0,_=p.length;h<_;h++)f.push(p[h].clone(n));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,f=o.length;u<f;u++){const p=o[u];this.addGroup(p.start,p.count,p.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $c=new H,Hy=new H,Gy=new Ge;class mr{constructor(e=new H(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=$c.subVectors(i,n).cross(Hy.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta($c),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||Gy.getNormalMatrix(e),r=this.coplanarPoint($c).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Vy=0;class go extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vy++}),this.uuid=Na(),this.name="",this.type="Material",this.blending=ra,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=h_,this.blendDst=p_,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cc,this.stencilZFail=Cc,this.stencilZPass=Cc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){ze(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){ze(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new mr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $e().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Hi=new H,Kc=new H,ul=new H,cl=new H;class Wy{constructor(e=new H,n=new H(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Hi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,n),Hi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Kc.copy(e).add(n).multiplyScalar(.5),ul.copy(n).sub(e).normalize(),cl.copy(this.origin).sub(Kc);const s=e.distanceTo(n)*.5,o=-this.direction.dot(ul),a=cl.dot(this.direction),l=-cl.dot(ul),u=cl.lengthSq(),f=Math.abs(1-o*o);let p,h,_,v;if(f>0)if(p=o*l-a,h=o*a-l,v=s*f,p>=0)if(h>=-v)if(h<=v){const x=1/f;p*=x,h*=x,_=p*(p+o*h+2*a)+h*(o*p+h+2*l)+u}else h=s,p=Math.max(0,-(o*h+a)),_=-p*p+h*(h+2*l)+u;else h=-s,p=Math.max(0,-(o*h+a)),_=-p*p+h*(h+2*l)+u;else h<=-v?(p=Math.max(0,-(-o*s+a)),h=p>0?-s:Math.min(Math.max(-s,-l),s),_=-p*p+h*(h+2*l)+u):h<=v?(p=0,h=Math.min(Math.max(-s,-l),s),_=h*(h+2*l)+u):(p=Math.max(0,-(o*s+a)),h=p>0?s:Math.min(Math.max(-s,-l),s),_=-p*p+h*(h+2*l)+u);else h=o>0?-s:s,p=Math.max(0,-(o*h+a)),_=-p*p+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Kc).addScaledVector(ul,h),_}intersectSphere(e,n){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);const i=Hi.dot(this.direction),r=Hi.dot(Hi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),f>=0?(s=(e.min.y-h.y)*f,o=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,o=(e.min.y-h.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),p>=0?(a=(e.min.z-h.z)*p,l=(e.max.z-h.z)*p):(a=(e.max.z-h.z)*p,l=(e.min.z-h.z)*p),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,f=a.z,p=e.x-o.x,h=e.y-o.y,_=e.z-o.z,v=n.x-o.x,x=n.y-o.y,d=n.z-o.z,c=i.x-o.x,m=i.y-o.y,S=i.z-o.z,M=Math.abs(l),T=Math.abs(u),w=Math.abs(f);let g,y,b,C,P,N,F,L,V,J,z,G;if(M>=T&&M>=w?(b=l,N=p,V=v,G=c,l>=0?(g=u,y=f,C=h,P=_,F=x,L=d,J=m,z=S):(g=f,y=u,C=_,P=h,F=d,L=x,J=S,z=m)):T>=w?(b=u,N=h,V=x,G=m,u>=0?(g=f,y=l,C=_,P=p,F=d,L=v,J=S,z=c):(g=l,y=f,C=p,P=_,F=v,L=d,J=c,z=S)):(b=f,N=_,V=d,G=S,f>=0?(g=l,y=u,C=p,P=h,F=v,L=x,J=c,z=m):(g=u,y=l,C=h,P=p,F=x,L=v,J=m,z=c)),b===0)return null;const B=g/b,Y=y/b,Q=1/b,ve=C-B*N,De=P-Y*N,$=F-B*V,oe=L-Y*V,he=J-B*G,ge=z-Y*G,pe=he*oe-ge*$,Ue=ve*ge-De*he,tt=$*De-oe*ve;if(r){if(pe<0||Ue<0||tt<0)return null}else if((pe<0||Ue<0||tt<0)&&(pe>0||Ue>0||tt>0))return null;const be=pe+Ue+tt;if(be===0)return null;const Ye=Q*(pe*N+Ue*V+tt*G);return(be>0?Ye<0:Ye>0)?null:this.at(Ye/be,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fs extends go{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.combine=m_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jm=new gt,Gr=new Wy,fl=new Ia,Qm=new H,dl=new H,hl=new H,pl=new H,Zc=new H,ml=new H,jm=new H,gl=new H;class xt extends It{constructor(e=new Cn,n=new fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ml.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const f=a[l],p=s[l];f!==0&&(Zc.fromBufferAttribute(p,e),o?ml.addScaledVector(Zc,f):ml.addScaledVector(Zc.sub(n),f))}n.add(ml)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fl.copy(i.boundingSphere),fl.applyMatrix4(s),Gr.copy(e.ray).recast(e.near),!(fl.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(fl,Qm)===null||Gr.origin.distanceToSquared(Qm)>(e.far-e.near)**2))&&(Jm.copy(s).invert(),Gr.copy(e.ray).applyMatrix4(Jm),!(i.boundingBox!==null&&Gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Gr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,p=s.attributes.normal,h=s.groups,_=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,x=h.length;v<x;v++){const d=h[v],c=o[d.materialIndex],m=Math.max(d.start,_.start),S=Math.min(a.count,Math.min(d.start+d.count,_.start+_.count));for(let M=m,T=S;M<T;M+=3){const w=a.getX(M),g=a.getX(M+1),y=a.getX(M+2);r=vl(this,c,e,i,u,f,p,w,g,y),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=d.materialIndex,n.push(r))}}else{const v=Math.max(0,_.start),x=Math.min(a.count,_.start+_.count);for(let d=v,c=x;d<c;d+=3){const m=a.getX(d),S=a.getX(d+1),M=a.getX(d+2);r=vl(this,o,e,i,u,f,p,m,S,M),r&&(r.faceIndex=Math.floor(d/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,x=h.length;v<x;v++){const d=h[v],c=o[d.materialIndex],m=Math.max(d.start,_.start),S=Math.min(l.count,Math.min(d.start+d.count,_.start+_.count));for(let M=m,T=S;M<T;M+=3){const w=M,g=M+1,y=M+2;r=vl(this,c,e,i,u,f,p,w,g,y),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=d.materialIndex,n.push(r))}}else{const v=Math.max(0,_.start),x=Math.min(l.count,_.start+_.count);for(let d=v,c=x;d<c;d+=3){const m=d,S=d+1,M=d+2;r=vl(this,o,e,i,u,f,p,m,S,M),r&&(r.faceIndex=Math.floor(d/3),n.push(r))}}}}function Xy(t,e,n,i,r,s,o,a){let l;if(e.side===On?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===us,a),l===null)return null;gl.copy(a),gl.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(gl);return u<n.near||u>n.far?null:{distance:u,point:gl.clone(),object:t}}function vl(t,e,n,i,r,s,o,a,l,u){t.getVertexPosition(a,dl),t.getVertexPosition(l,hl),t.getVertexPosition(u,pl);const f=Xy(t,e,n,i,dl,hl,pl,jm);if(f){const p=new H;hi.getBarycoord(jm,dl,hl,pl,p),r&&(f.uv=hi.getInterpolatedAttribute(r,a,l,u,p,new $e)),s&&(f.uv1=hi.getInterpolatedAttribute(s,a,l,u,p,new $e)),o&&(f.normal=hi.getInterpolatedAttribute(o,a,l,u,p,new H),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:l,c:u,normal:new H,materialIndex:0};hi.getNormal(dl,hl,pl,h.normal),f.face=h,f.barycoord=p}return f}class tp extends mn{constructor(e=null,n=1,i=1,r,s,o,a,l,u=Wt,f=Wt,p,h){super(null,o,a,l,u,f,r,s,p,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class e0 extends Li{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const bs=new gt,t0=new gt,_l=[],n0=new Or,Yy=new gt,Io=new xt,Do=new Ia;class np extends xt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new e0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Yy)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Or),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,bs),n0.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(n0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ia),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,bs),Do.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(Do)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Io.geometry=this.geometry,Io.material=this.material,Io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(i),e.ray.intersectsSphere(Do)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,bs),t0.multiplyMatrices(i,bs),Io.matrixWorld=t0,Io.raycast(e,_l);for(let o=0,a=_l.length;o<a;o++){const l=_l[o];l.instanceId=s,l.object=this,n.push(l)}_l.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new e0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new tp(new Float32Array(r*this.count),r,this.count,qu,pi));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Vr=new Ia,qy=new $e(.5,.5),xl=new H;class Aa{constructor(e=new mr,n=new mr,i=new mr,r=new mr,s=new mr,o=new mr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=mi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],f=s[4],p=s[5],h=s[6],_=s[7],v=s[8],x=s[9],d=s[10],c=s[11],m=s[12],S=s[13],M=s[14],T=s[15];if(r[0].setComponents(u-o,_-f,c-v,T-m).normalize(),r[1].setComponents(u+o,_+f,c+v,T+m).normalize(),r[2].setComponents(u+a,_+p,c+x,T+S).normalize(),r[3].setComponents(u-a,_-p,c-x,T-S).normalize(),i)r[4].setComponents(l,h,d,M).normalize(),r[5].setComponents(u-l,_-h,c-d,T-M).normalize();else if(r[4].setComponents(u-l,_-h,c-d,T-M).normalize(),n===mi)r[5].setComponents(u+l,_+h,c+d,T+M).normalize();else if(n===Ta)r[5].setComponents(l,h,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(e){Vr.center.set(0,0,0);const n=qy.distanceTo(e.center);return Vr.radius=.7071067811865476+n,Vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(xl.x=r.normal.x>0?e.max.x:e.min.x,xl.y=r.normal.y>0?e.max.y:e.min.y,xl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const i0=new gt;class ip{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];i0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Aa),i[r].setFromProjectionMatrix(i0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Aa),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new ip().copy(this)}}class B_ extends mn{constructor(e=[],n=ao,i,r,s,o,a,l,u,f){super(e,n,i,r,s,o,a,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rp extends mn{constructor(e,n,i,r,s,o,a,l,u){super(e,n,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class uo extends mn{constructor(e,n,i=Ni,r,s,o,a=Wt,l=Wt,u,f=Ir,p=1){if(f!==Ir&&f!==yr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:n,depth:p};super(h,r,s,o,a,l,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class z_ extends uo{constructor(e,n=Ni,i=ao,r,s,o=Wt,a=Wt,l,u=Ir){const f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,n,i,r,s,o,a,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class H_ extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vs extends Cn{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],f=[],p=[];let h=0,_=0;v("z","y","x",-1,-1,i,n,e,o,s,0),v("z","y","x",1,-1,i,n,-e,o,s,1),v("x","z","y",1,1,e,i,n,r,o,2),v("x","z","y",1,-1,e,i,-n,r,o,3),v("x","y","z",1,-1,e,n,i,r,s,4),v("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(p,2));function v(x,d,c,m,S,M,T,w,g,y,b){const C=M/g,P=T/y,N=M/2,F=T/2,L=w/2,V=g+1,J=y+1;let z=0,G=0;const B=new H;for(let Y=0;Y<J;Y++){const Q=Y*P-F;for(let ve=0;ve<V;ve++){const De=ve*C-N;B[x]=De*m,B[d]=Q*S,B[c]=L,u.push(B.x,B.y,B.z),B[x]=0,B[d]=0,B[c]=w>0?1:-1,f.push(B.x,B.y,B.z),p.push(ve/g),p.push(1-Y/y),z+=1}}for(let Y=0;Y<y;Y++)for(let Q=0;Q<g;Q++){const ve=h+Q+V*Y,De=h+Q+V*(Y+1),$=h+(Q+1)+V*(Y+1),oe=h+(Q+1)+V*Y;l.push(ve,De,oe),l.push(De,$,oe),G+=6}a.addGroup(_,G,b),_+=G,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class sp extends Cn{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],f=n/2,p=Math.PI/2*e,h=n,_=2*p+h,v=i*2+s,x=r+1,d=new H,c=new H;for(let m=0;m<=v;m++){let S=0,M=0,T=0,w=0;if(m<=i){const b=m/i,C=b*Math.PI/2;M=-f-e*Math.cos(C),T=e*Math.sin(C),w=-e*Math.cos(C),S=b*p}else if(m<=i+s){const b=(m-i)/s;M=-f+b*n,T=e,w=0,S=p+b*h}else{const b=(m-i-s)/i,C=b*Math.PI/2;M=f+e*Math.sin(C),T=e*Math.cos(C),w=e*Math.sin(C),S=p+h+b*p}const g=Math.max(0,Math.min(1,S/_));let y=0;m===0?y=.5/r:m===v&&(y=-.5/r);for(let b=0;b<=r;b++){const C=b/r,P=C*Math.PI*2,N=Math.sin(P),F=Math.cos(P);c.x=-T*F,c.y=M,c.z=T*N,a.push(c.x,c.y,c.z),d.set(-T*F,w,T*N),d.normalize(),l.push(d.x,d.y,d.z),u.push(C+y,g)}if(m>0){const b=(m-1)*x;for(let C=0;C<r;C++){const P=b+C,N=b+C+1,F=m*x+C,L=m*x+C+1;o.push(P,N,F),o.push(N,L,F)}}}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sp(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class co extends Cn{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],u=new H,f=new $e;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,h=3;p<=n;p++,h+=3){const _=i+p/n*r;u.x=e*Math.cos(_),u.y=e*Math.sin(_),o.push(u.x,u.y,u.z),a.push(0,0,1),f.x=(o[h]/e+1)/2,f.y=(o[h+1]/e+1)/2,l.push(f.x,f.y)}for(let p=1;p<=n;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new co(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class $u extends Cn{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const f=[],p=[],h=[],_=[];let v=0;const x=[],d=i/2;let c=0;m(),o===!1&&(e>0&&S(!0),n>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(_,2));function m(){const M=new H,T=new H;let w=0;const g=(n-e)/i;for(let y=0;y<=s;y++){const b=[],C=y/s,P=C*(n-e)+e;for(let N=0;N<=r;N++){const F=N/r,L=F*l+a,V=Math.sin(L),J=Math.cos(L);T.x=P*V,T.y=-C*i+d,T.z=P*J,p.push(T.x,T.y,T.z),M.set(V,g,J).normalize(),h.push(M.x,M.y,M.z),_.push(F,1-C),b.push(v++)}x.push(b)}for(let y=0;y<r;y++)for(let b=0;b<s;b++){const C=x[b][y],P=x[b+1][y],N=x[b+1][y+1],F=x[b][y+1];(e>0||b!==0)&&(f.push(C,P,F),w+=3),(n>0||b!==s-1)&&(f.push(P,N,F),w+=3)}u.addGroup(c,w,0),c+=w}function S(M){const T=v,w=new $e,g=new H;let y=0;const b=M===!0?e:n,C=M===!0?1:-1;for(let N=1;N<=r;N++)p.push(0,d*C,0),h.push(0,C,0),_.push(.5,.5),v++;const P=v;for(let N=0;N<=r;N++){const L=N/r*l+a,V=Math.cos(L),J=Math.sin(L);g.x=b*J,g.y=d*C,g.z=b*V,p.push(g.x,g.y,g.z),h.push(0,C,0),w.x=V*.5+.5,w.y=J*.5*C+.5,_.push(w.x,w.y),v++}for(let N=0;N<r;N++){const F=T+N,L=P+N;M===!0?f.push(L,L+1,F):f.push(L+1,L,F),y+=3}u.addGroup(c,y,M===!0?1:2),c+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $u(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class op extends $u{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new op(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ap extends Cn{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),u(i),f(),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(s.slice(),3)),this.setAttribute("uv",new ft(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const S=new H,M=new H,T=new H;for(let w=0;w<n.length;w+=3)_(n[w+0],S),_(n[w+1],M),_(n[w+2],T),l(S,M,T,m)}function l(m,S,M,T){const w=T+1,g=[];for(let y=0;y<=w;y++){g[y]=[];const b=m.clone().lerp(M,y/w),C=S.clone().lerp(M,y/w),P=w-y;for(let N=0;N<=P;N++)N===0&&y===w?g[y][N]=b:g[y][N]=b.clone().lerp(C,N/P)}for(let y=0;y<w;y++)for(let b=0;b<2*(w-y)-1;b++){const C=Math.floor(b/2);b%2===0?(h(g[y][C+1]),h(g[y+1][C]),h(g[y][C])):(h(g[y][C+1]),h(g[y+1][C+1]),h(g[y+1][C]))}}function u(m){const S=new H;for(let M=0;M<s.length;M+=3)S.x=s[M+0],S.y=s[M+1],S.z=s[M+2],S.normalize().multiplyScalar(m),s[M+0]=S.x,s[M+1]=S.y,s[M+2]=S.z}function f(){const m=new H;for(let S=0;S<s.length;S+=3){m.x=s[S+0],m.y=s[S+1],m.z=s[S+2];const M=d(m)/2/Math.PI+.5,T=c(m)/Math.PI+.5;o.push(M,1-T)}v(),p()}function p(){for(let m=0;m<o.length;m+=6){const S=o[m+0],M=o[m+2],T=o[m+4],w=Math.max(S,M,T),g=Math.min(S,M,T);w>.9&&g<.1&&(S<.2&&(o[m+0]+=1),M<.2&&(o[m+2]+=1),T<.2&&(o[m+4]+=1))}}function h(m){s.push(m.x,m.y,m.z)}function _(m,S){const M=m*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function v(){const m=new H,S=new H,M=new H,T=new H,w=new $e,g=new $e,y=new $e;for(let b=0,C=0;b<s.length;b+=9,C+=6){m.set(s[b+0],s[b+1],s[b+2]),S.set(s[b+3],s[b+4],s[b+5]),M.set(s[b+6],s[b+7],s[b+8]),w.set(o[C+0],o[C+1]),g.set(o[C+2],o[C+3]),y.set(o[C+4],o[C+5]),T.copy(m).add(S).add(M).divideScalar(3);const P=d(T);x(w,C+0,m,P),x(g,C+2,S,P),x(y,C+4,M,P)}}function x(m,S,M,T){T<0&&m.x===1&&(o[S]=m.x-1),M.x===0&&M.z===0&&(o[S]=T/2/Math.PI+.5)}function d(m){return Math.atan2(m.z,-m.x)}function c(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ap(e.vertices,e.indices,e.radius,e.detail)}}class lp extends ap{constructor(e=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new lp(e.radius,e.detail)}}class ts extends Cn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),u=a+1,f=l+1,p=e/a,h=n/l,_=[],v=[],x=[],d=[];for(let c=0;c<f;c++){const m=c*h-o;for(let S=0;S<u;S++){const M=S*p-s;v.push(M,-m,0),x.push(0,0,1),d.push(S/a),d.push(1-c/l)}}for(let c=0;c<l;c++)for(let m=0;m<a;m++){const S=m+u*c,M=m+u*(c+1),T=m+1+u*(c+1),w=m+1+u*c;_.push(S,M,w),_.push(M,T,w)}this.setIndex(_),this.setAttribute("position",new ft(v,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ts(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ku extends Cn{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],f=[];let p=e;const h=(n-e)/r,_=new H,v=new $e;for(let x=0;x<=r;x++){for(let d=0;d<=i;d++){const c=s+d/i*o;_.x=p*Math.cos(c),_.y=p*Math.sin(c),l.push(_.x,_.y,_.z),u.push(0,0,1),v.x=(_.x/n+1)/2,v.y=(_.y/n+1)/2,f.push(v.x,v.y)}p+=h}for(let x=0;x<r;x++){const d=x*(i+1);for(let c=0;c<i;c++){const m=c+d,S=m,M=m+i+1,T=m+i+2,w=m+1;a.push(S,M,w),a.push(M,T,w)}}this.setIndex(a),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ku(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Zu extends Cn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const f=[],p=new H,h=new H,_=[],v=[],x=[],d=[];for(let c=0;c<=i;c++){const m=[],S=c/i,M=o+S*a,T=e*Math.cos(M),w=Math.sqrt(e*e-T*T);let g=0;c===0&&o===0?g=.5/n:c===i&&l===Math.PI&&(g=-.5/n);for(let y=0;y<=n;y++){const b=y/n,C=r+b*s;p.x=-w*Math.cos(C),p.y=T,p.z=w*Math.sin(C),v.push(p.x,p.y,p.z),h.copy(p).normalize(),x.push(h.x,h.y,h.z),d.push(b+g,1-S),m.push(u++)}f.push(m)}for(let c=0;c<i;c++)for(let m=0;m<n;m++){const S=f[c][m+1],M=f[c][m],T=f[c+1][m],w=f[c+1][m+1];(c!==0||o>0)&&_.push(S,M,w),(c!==i-1||l<Math.PI)&&_.push(M,T,w)}this.setIndex(_),this.setAttribute("position",new ft(v,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vo extends Cn{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],f=[],p=[],h=new H,_=new H,v=new H;for(let x=0;x<=i;x++){const d=o+x/i*a;for(let c=0;c<=r;c++){const m=c/r*s;_.x=(e+n*Math.cos(d))*Math.cos(m),_.y=(e+n*Math.cos(d))*Math.sin(m),_.z=n*Math.sin(d),u.push(_.x,_.y,_.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),v.subVectors(_,h).normalize(),f.push(v.x,v.y,v.z),p.push(c/r),p.push(x/i)}}for(let x=1;x<=i;x++)for(let d=1;d<=r;d++){const c=(r+1)*x+d-1,m=(r+1)*(x-1)+d-1,S=(r+1)*(x-1)+d,M=(r+1)*x+d;l.push(c,m,M),l.push(m,S,M)}this.setIndex(l),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function fo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(r0(r))r.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(r0(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Mn(t){const e={};for(let n=0;n<t.length;n++){const i=fo(t[n]);for(const r in i)e[r]=i[r]}return e}function r0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function $y(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function G_(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const Ky={clone:fo,merge:Mn};var Zy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ds extends go{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zy,this.fragmentShader=Jy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fo(e.uniforms),this.uniformsGroups=$y(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[i].value=new $e().fromArray(r.value);break;case"v3":this.uniforms[i].value=new H().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ct().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(r.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Qy extends ds{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class jy extends go{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tu,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ns extends go{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Xe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tu,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class e1 extends go{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ly,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class t1 extends go{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class up extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class V_ extends up{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Jc=new gt,s0=new H,o0=new H;class W_{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Aa,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;s0.setFromMatrixPosition(e.matrixWorld),n.position.copy(s0),o0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(o0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){Jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Jc,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Ta||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),n.multiply(Jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Sl=new H,Ml=new gs,Mi=new H;class X_ extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sl,Ml,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,Ml,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Sl,Ml,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,Ml,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const fr=new H,a0=new $e,l0=new $e;class Gn extends X_{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Vd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vd*2*Math.atan(Math.tan(bc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fr.x,fr.y).multiplyScalar(-e/fr.z),fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fr.x,fr.y).multiplyScalar(-e/fr.z)}getViewSize(e,n){return this.getViewBounds(e,a0,l0),n.subVectors(l0,a0)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(bc*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class n1 extends W_{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}}class i1 extends up{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new n1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Y_ extends X_{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class r1 extends W_{constructor(){super(new Y_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wd extends up{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new r1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Ps=-90,Ls=1;class Xd extends It{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Gn(Ps,Ls,e,n);r.layers=this.layers,this.add(r);const s=new Gn(Ps,Ls,e,n);s.layers=this.layers,this.add(s);const o=new Gn(Ps,Ls,e,n);o.layers=this.layers,this.add(o);const a=new Gn(Ps,Ls,e,n);a.layers=this.layers,this.add(a);const l=new Gn(Ps,Ls,e,n);l.layers=this.layers,this.add(l);const u=new Gn(Ps,Ls,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const u of n)this.remove(u);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,f]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(p,h,_),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class s1 extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function u0(t,e,n,i){const r=o1(i);switch(n){case R_:return t*e;case qu:return t*e/r.components*r.byteLength;case Kh:return t*e/r.components*r.byteLength;case cs:return t*e*2/r.components*r.byteLength;case Zh:return t*e*2/r.components*r.byteLength;case C_:return t*e*3/r.components*r.byteLength;case Ai:return t*e*4/r.components*r.byteLength;case Jh:return t*e*4/r.components*r.byteLength;case ql:case $l:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Kl:case Zl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case pd:case gd:return Math.max(t,16)*Math.max(e,8)/4;case hd:case md:return Math.max(t,8)*Math.max(e,8)/2;case vd:case _d:case Sd:case Md:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case xd:case Eu:case yd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ed:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case wd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Td:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Ad:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Rd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Cd:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case bd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Pd:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Ld:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Nd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Id:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Dd:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Ud:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Fd:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Od:case kd:case Bd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case zd:case Hd:return Math.ceil(t/4)*Math.ceil(e/4)*8;case wu:case Gd:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function o1(t){switch(t){case Vn:case E_:return{byteLength:1,components:1};case wa:case w_:case Ii:return{byteLength:2,components:1};case qh:case $h:return{byteLength:2,components:4};case Ni:case Yh:case pi:return{byteLength:4,components:1};case T_:case A_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wh}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function q_(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function a1(t){const e=new WeakMap;function n(a,l){const u=a.array,f=a.usage,p=u.byteLength,h=t.createBuffer();t.bindBuffer(l,h),t.bufferData(l,u,f),a.onUploadCallback();let _;if(u instanceof Float32Array)_=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=t.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?_=t.HALF_FLOAT:_=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=t.SHORT;else if(u instanceof Uint32Array)_=t.UNSIGNED_INT;else if(u instanceof Int32Array)_=t.INT;else if(u instanceof Int8Array)_=t.BYTE;else if(u instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,u){const f=l.array,p=l.updateRanges;if(t.bindBuffer(u,a),p.length===0)t.bufferSubData(u,0,f);else{p.sort((_,v)=>_.start-v.start);let h=0;for(let _=1;_<p.length;_++){const v=p[h],x=p[_];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++h,p[h]=x)}p.length=h+1;for(let _=0,v=p.length;_<v;_++){const x=p[_];t.bufferSubData(u,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,n(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var l1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,c1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,m1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,v1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,M1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,y1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,C1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,P1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,L1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,N1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,I1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O1="gl_FragColor = linearToOutputTexel( gl_FragColor );",k1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,z1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,H1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,W1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,K1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,j1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,eE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tE=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iE=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,sE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,oE=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,aE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uE=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,cE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,vE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_E=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,SE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ME=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,EE=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,AE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,RE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,PE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,LE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,NE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,IE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,DE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,UE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,FE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,OE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,BE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,HE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,GE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,VE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,WE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,XE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,YE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,qE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$E=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,KE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ZE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,JE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,QE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ew=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,tw=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nw=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,iw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ow=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const aw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lw=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cw=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,pw=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mw=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gw=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,vw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_w=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xw=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sw=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,yw=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ew=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ww=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tw=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Aw=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rw=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Cw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bw=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lw=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Nw=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Iw=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uw=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Fw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ow=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kw=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bw=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:l1,alphahash_pars_fragment:u1,alphamap_fragment:c1,alphamap_pars_fragment:f1,alphatest_fragment:d1,alphatest_pars_fragment:h1,aomap_fragment:p1,aomap_pars_fragment:m1,batching_pars_vertex:g1,batching_vertex:v1,begin_vertex:_1,beginnormal_vertex:x1,bsdfs:S1,iridescence_fragment:M1,bumpmap_pars_fragment:y1,clipping_planes_fragment:E1,clipping_planes_pars_fragment:w1,clipping_planes_pars_vertex:T1,clipping_planes_vertex:A1,color_fragment:R1,color_pars_fragment:C1,color_pars_vertex:b1,color_vertex:P1,common:L1,defaultnormal_vertex:N1,displacementmap_pars_vertex:I1,displacementmap_vertex:D1,emissivemap_fragment:U1,emissivemap_pars_fragment:F1,colorspace_fragment:O1,colorspace_pars_fragment:k1,envmap_fragment:B1,envmap_common_pars_fragment:z1,envmap_pars_fragment:H1,envmap_pars_vertex:G1,envmap_physical_pars_fragment:j1,envmap_vertex:V1,fog_vertex:W1,fog_pars_vertex:X1,fog_fragment:Y1,fog_pars_fragment:q1,gradientmap_pars_fragment:$1,lightmap_pars_fragment:K1,lights_lambert_fragment:Z1,lights_lambert_pars_fragment:J1,lights_pars_begin:Q1,lights_toon_fragment:eE,lights_toon_pars_fragment:tE,lights_phong_fragment:nE,lights_phong_pars_fragment:iE,lights_physical_fragment:rE,lights_physical_pars_fragment:sE,lights_fragment_begin:oE,lights_fragment_maps:aE,lights_fragment_end:lE,lightprobes_pars_fragment:uE,logdepthbuf_fragment:cE,logdepthbuf_pars_fragment:fE,logdepthbuf_pars_vertex:dE,logdepthbuf_vertex:hE,map_fragment:pE,map_pars_fragment:mE,map_particle_fragment:gE,map_particle_pars_fragment:vE,metalnessmap_fragment:_E,metalnessmap_pars_fragment:xE,morphinstance_vertex:SE,morphcolor_vertex:ME,morphnormal_vertex:yE,morphtarget_pars_vertex:EE,morphtarget_vertex:wE,normal_fragment_begin:TE,normal_fragment_maps:AE,normal_pars_fragment:RE,normal_pars_vertex:CE,normal_vertex:bE,normalmap_pars_fragment:PE,clearcoat_normal_fragment_begin:LE,clearcoat_normal_fragment_maps:NE,clearcoat_pars_fragment:IE,iridescence_pars_fragment:DE,opaque_fragment:UE,packing:FE,premultiplied_alpha_fragment:OE,project_vertex:kE,dithering_fragment:BE,dithering_pars_fragment:zE,roughnessmap_fragment:HE,roughnessmap_pars_fragment:GE,shadowmap_pars_fragment:VE,shadowmap_pars_vertex:WE,shadowmap_vertex:XE,shadowmask_pars_fragment:YE,skinbase_vertex:qE,skinning_pars_vertex:$E,skinning_vertex:KE,skinnormal_vertex:ZE,specularmap_fragment:JE,specularmap_pars_fragment:QE,tonemapping_fragment:jE,tonemapping_pars_fragment:ew,transmission_fragment:tw,transmission_pars_fragment:nw,uv_pars_fragment:iw,uv_pars_vertex:rw,uv_vertex:sw,worldpos_vertex:ow,background_vert:aw,background_frag:lw,backgroundCube_vert:uw,backgroundCube_frag:cw,cube_vert:fw,cube_frag:dw,depth_vert:hw,depth_frag:pw,distance_vert:mw,distance_frag:gw,equirect_vert:vw,equirect_frag:_w,linedashed_vert:xw,linedashed_frag:Sw,meshbasic_vert:Mw,meshbasic_frag:yw,meshlambert_vert:Ew,meshlambert_frag:ww,meshmatcap_vert:Tw,meshmatcap_frag:Aw,meshnormal_vert:Rw,meshnormal_frag:Cw,meshphong_vert:bw,meshphong_frag:Pw,meshphysical_vert:Lw,meshphysical_frag:Nw,meshtoon_vert:Iw,meshtoon_frag:Dw,points_vert:Uw,points_frag:Fw,shadow_vert:Ow,shadow_frag:kw,sprite_vert:Bw,sprite_frag:zw},Te={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},wi={basic:{uniforms:Mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Mn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Mn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Mn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Mn([Te.points,Te.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Mn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Mn([Te.common,Te.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Mn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Mn([Te.sprite,Te.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Mn([Te.common,Te.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Mn([Te.lights,Te.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};wi.physical={uniforms:Mn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const yl={r:0,b:0,g:0},Hw=new gt,$_=new Ge;$_.set(-1,0,0,0,1,0,0,0,1);function Gw(t,e,n,i,r,s){const o=new Xe(0);let a=r===!0?0:1,l,u,f=null,p=0,h=null;function _(m){let S=m.isScene===!0?m.background:null;if(S&&S.isTexture){const M=m.backgroundBlurriness>0;S=e.get(S,M)}return S}function v(m){let S=!1;const M=_(m);M===null?d(o,a):M&&M.isColor&&(d(M,1),S=!0);const T=t.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(m,S){const M=_(S);M&&M.isCubeTexture?(u===void 0&&(u=new xt(new vs(1,1,1),new ds({name:"BackgroundCubeMaterial",uniforms:fo(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,w,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Hw.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply($_),u.material.toneMapped=nt.getTransfer(M.colorSpace)!==dt,(f!==M||p!==M.version||h!==t.toneMapping)&&(u.material.needsUpdate=!0,f=M,p=M.version,h=t.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new xt(new ts(2,2),new ds({name:"BackgroundMaterial",uniforms:fo(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=nt.getTransfer(M.colorSpace)!==dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||p!==M.version||h!==t.toneMapping)&&(l.material.needsUpdate=!0,f=M,p=M.version,h=t.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function d(m,S){m.getRGB(yl,G_(t)),n.buffers.color.setClear(yl.r,yl.g,yl.b,S,s)}function c(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,S=1){o.set(m),a=S,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,d(o,a)},render:v,addToRenderList:x,dispose:c}}function Vw(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(P,N,F,L,V){let J=!1;const z=p(P,L,F,N);s!==z&&(s=z,u(s.object)),J=_(P,L,F,V),J&&v(P,L,F,V),V!==null&&e.update(V,t.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,M(P,N,F,L),V!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return t.createVertexArray()}function u(P){return t.bindVertexArray(P)}function f(P){return t.deleteVertexArray(P)}function p(P,N,F,L){const V=L.wireframe===!0;let J=i[N.id];J===void 0&&(J={},i[N.id]=J);const z=P.isInstancedMesh===!0?P.id:0;let G=J[z];G===void 0&&(G={},J[z]=G);let B=G[F.id];B===void 0&&(B={},G[F.id]=B);let Y=B[V];return Y===void 0&&(Y=h(l()),B[V]=Y),Y}function h(P){const N=[],F=[],L=[];for(let V=0;V<n;V++)N[V]=0,F[V]=0,L[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:L,object:P,attributes:{},index:null}}function _(P,N,F,L){const V=s.attributes,J=N.attributes;let z=0;const G=F.getAttributes();for(const B in G)if(G[B].location>=0){const Q=V[B];let ve=J[B];if(ve===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(ve=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(ve=P.instanceColor)),Q===void 0||Q.attribute!==ve||ve&&Q.data!==ve.data)return!0;z++}return s.attributesNum!==z||s.index!==L}function v(P,N,F,L){const V={},J=N.attributes;let z=0;const G=F.getAttributes();for(const B in G)if(G[B].location>=0){let Q=J[B];Q===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor));const ve={};ve.attribute=Q,Q&&Q.data&&(ve.data=Q.data),V[B]=ve,z++}s.attributes=V,s.attributesNum=z,s.index=L}function x(){const P=s.newAttributes;for(let N=0,F=P.length;N<F;N++)P[N]=0}function d(P){c(P,0)}function c(P,N){const F=s.newAttributes,L=s.enabledAttributes,V=s.attributeDivisors;F[P]=1,L[P]===0&&(t.enableVertexAttribArray(P),L[P]=1),V[P]!==N&&(t.vertexAttribDivisor(P,N),V[P]=N)}function m(){const P=s.newAttributes,N=s.enabledAttributes;for(let F=0,L=N.length;F<L;F++)N[F]!==P[F]&&(t.disableVertexAttribArray(F),N[F]=0)}function S(P,N,F,L,V,J,z){z===!0?t.vertexAttribIPointer(P,N,F,V,J):t.vertexAttribPointer(P,N,F,L,V,J)}function M(P,N,F,L){x();const V=L.attributes,J=F.getAttributes(),z=N.defaultAttributeValues;for(const G in J){const B=J[G];if(B.location>=0){let Y=V[G];if(Y===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),Y!==void 0){const Q=Y.normalized,ve=Y.itemSize,De=e.get(Y);if(De===void 0)continue;const $=De.buffer,oe=De.type,he=De.bytesPerElement,ge=oe===t.INT||oe===t.UNSIGNED_INT||Y.gpuType===Yh;if(Y.isInterleavedBufferAttribute){const pe=Y.data,Ue=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,tt=Y.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let be=0;be<B.locationSize;be++)c(B.location+be,pe.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let be=0;be<B.locationSize;be++)d(B.location+be);t.bindBuffer(t.ARRAY_BUFFER,$);for(let be=0;be<B.locationSize;be++)S(B.location+be,ve/B.locationSize,oe,Q,Ue*he,(tt+ve/B.locationSize*be)*he,ge)}else{if(Y.isInstancedBufferAttribute){for(let pe=0;pe<B.locationSize;pe++)c(B.location+pe,Y.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let pe=0;pe<B.locationSize;pe++)d(B.location+pe);t.bindBuffer(t.ARRAY_BUFFER,$);for(let pe=0;pe<B.locationSize;pe++)S(B.location+pe,ve/B.locationSize,oe,Q,ve*he,ve/B.locationSize*pe*he,ge)}}else if(z!==void 0){const Q=z[G];if(Q!==void 0)switch(Q.length){case 2:t.vertexAttrib2fv(B.location,Q);break;case 3:t.vertexAttrib3fv(B.location,Q);break;case 4:t.vertexAttrib4fv(B.location,Q);break;default:t.vertexAttrib1fv(B.location,Q)}}}}m()}function T(){b();for(const P in i){const N=i[P];for(const F in N){const L=N[F];for(const V in L){const J=L[V];for(const z in J)f(J[z].object),delete J[z];delete L[V]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;const N=i[P.id];for(const F in N){const L=N[F];for(const V in L){const J=L[V];for(const z in J)f(J[z].object),delete J[z];delete L[V]}}delete i[P.id]}function g(P){for(const N in i){const F=i[N];for(const L in F){const V=F[L];if(V[P.id]===void 0)continue;const J=V[P.id];for(const z in J)f(J[z].object),delete J[z];delete V[P.id]}}}function y(P){for(const N in i){const F=i[N],L=P.isInstancedMesh===!0?P.id:0,V=F[L];if(V!==void 0){for(const J in V){const z=V[J];for(const G in z)f(z[G].object),delete z[G];delete V[J]}delete F[L],Object.keys(F).length===0&&delete i[N]}}}function b(){C(),o=!0,s!==r&&(s=r,u(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:b,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:d,disableUnusedAttributes:m}}function Ww(t,e,n){let i;function r(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function o(l,u,f){f!==0&&(t.drawArraysInstanced(i,l,u,f),n.update(u,i,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let h=0;for(let _=0;_<f;_++)h+=u[_];n.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Xw(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(g){return!(g!==Ai&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){const y=g===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Vn&&g!==pi&&!y&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const f=l(u);f!==u&&(ze("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const _=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),d=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),c=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:_,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:d,maxAttributes:c,maxVertexUniforms:m,maxVaryings:S,maxFragmentUniforms:M,maxSamples:T,samples:w}}function Yw(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new mr,a=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){const _=p.length!==0||h||i!==0||r;return r=h,i=p.length,_},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,h){n=f(p,h,0)},this.setState=function(p,h,_){const v=p.clippingPlanes,x=p.clipIntersection,d=p.clipShadows,c=t.get(p);if(!r||v===null||v.length===0||s&&!d)s?f(null):u();else{const m=s?0:i,S=m*4;let M=c.clippingState||null;l.value=M,M=f(v,h,S,_);for(let T=0;T!==S;++T)M[T]=n[T];c.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(p,h,_,v){const x=p!==null?p.length:0;let d=null;if(x!==0){if(d=l.value,v!==!0||d===null){const c=_+x*4,m=h.matrixWorldInverse;a.getNormalMatrix(m),(d===null||d.length<c)&&(d=new Float32Array(c));for(let S=0,M=_;S!==x;++S,M+=4)o.copy(p[S]).applyMatrix4(m,a),o.normal.toArray(d,M),d[M+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}class cp extends Pi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new B_(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new vs(5,5,5),s=new ds({name:"CubemapFromEquirect",uniforms:fo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:Qs});s.uniforms.tEquirect.value=n;const o=new xt(r,s),a=n.minFilter;return n.minFilter===Mr&&(n.minFilter=In),new Xd(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const c0=256,qw=3,$w=20,K_=256,Z_=16,Kw=3,Zw=new H,Jw=new Xe;class bu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xd(1,10,null),this._boxMesh=new xt(new vs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=Zw}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,h=l.autoClearColor,_=l.autoClearDepth,v=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Jw));const d=new Xd(i,r,f);return d.position.copy(a),d.update(l,e),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=_,l.autoClearStencil=v,e.background=x,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=h0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=d0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(c0,yy(e))}_fromTexture(e,n){e.mapping===ao||e.mapping===Ea?this._setSize(e.image.length===0?c0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=f0(e,!1,!1),i=Math.log2(e)-qw;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=f0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===ao||e.mapping===Ea?(this._cubemapMaterial===null&&(this._cubemapMaterial=h0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=d0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Qw(),this._integrationMaterial=jw());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Z_);for(let o=0;o<=i;o++){const a=bu.lodToRoughness(o,i);if(o>i-Kw)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(K_*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=eT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function f0(t,e,n){return new cp(t,{minFilter:Mr,generateMipmaps:e,type:Ii,colorSpace:Au,depthBuffer:n})}function Da(t,e,n){return new ds({name:t,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:n,side:On,blending:Qs,depthTest:!1,depthWrite:!1})}function Qw(){return Da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${K_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jw(){return Da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Z_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function eT(){return Da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$w}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function d0(){return Da("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function h0(){return Da("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function tT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(h,_=!1){return h==null?null:_?o(h):s(h)}function s(h){if(h&&h.isTexture){const _=h.mapping;if(_===Tc||_===Ac)if(e.has(h)){const v=e.get(h).texture;return a(v,h.mapping)}else{const v=h.image;if(v&&v.height>0){const x=new cp(v.height);return x.fromEquirectangularTexture(t,h),e.set(h,x),h.addEventListener("dispose",u),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const _=h.mapping,v=_===Tc||_===Ac,x=_===ao||_===Ea;if(v||x){let d=n.get(h);const c=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==c)return i===null&&(i=new bu(t)),d=v?i.fromEquirectangular(h,d):i.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,n.set(h,d),d.texture;if(d!==void 0)return d.texture;{const m=h.image;return v&&m&&m.height>0||x&&m&&l(m)?(i===null&&(i=new bu(t)),d=v?i.fromEquirectangular(h):i.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,n.set(h,d),h.addEventListener("dispose",f),d.texture):null}}}return h}function a(h,_){return _===Tc?h.mapping=ao:_===Ac&&(h.mapping=Ea),h}function l(h){let _=0;const v=6;for(let x=0;x<v;x++)h[x]!==void 0&&_++;return _===v}function u(h){const _=h.target;_.removeEventListener("dispose",u);const v=e.get(_);v!==void 0&&(e.delete(_),v.dispose())}function f(h){const _=h.target;_.removeEventListener("dispose",f);const v=n.get(_);v!==void 0&&(n.delete(_),v.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function nT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Jl("WebGLRenderer: "+i+" extension not supported."),r}}}function iT(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(v=>delete r[v]);function a(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(const d in v.attributes)e.remove(v.attributes[d]);v.removeEventListener("dispose",a),delete r[v.id],o.unregister(v);const x=s.get(v);x&&(e.remove(x),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function u(v,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),n.memory.geometries++),x}function f(v){const x=v.attributes;for(const d in x)e.update(x[d],t.ARRAY_BUFFER)}function p(v){const x=v.index,d=v.attributes.position;let c=0;if(d===void 0)return;const m=x!==null?x.array.length:d.array.length/3-1,S=d.count>=65535?k_:O_,M=new S(Math.ceil(m/3)*6,1),T=M.array;if(x!==null){const g=x.array;c=x.version;for(let y=0,b=0;y<m;y+=3){const C=g[y+0],P=g[y+1],N=g[y+2];T[b++]=C,T[b++]=P,T[b++]=P,T[b++]=N,T[b++]=N,T[b++]=C}}else{c=d.version;for(let g=0,y=0;g<m;g+=3){const b=g+0,C=g+1,P=g+2;T[y++]=b,T[y++]=C,T[y++]=C,T[y++]=P,T[y++]=P,T[y++]=b}}M.version=c;const w=s.get(v);w&&e.remove(w),s.set(v,M)}function h(v){const x=s.get(v);if(x){const d=v.index;d!==null&&x.version<d.version&&p(v)}else p(v);return s.get(v)}function _(){for(const v in r){const x=r[v].deref();x!==void 0&&l(x)}}return{get:u,update:f,getWireframeAttribute:h,dispose:_}}function rT(t,e,n){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,h){t.drawElements(i,h,s,p*o),n.update(h,i,1)}function u(p,h,_){_!==0&&(t.drawElementsInstanced(i,h,s,p*o,_),n.update(h,i,_))}function f(p,h,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,p,0,_);let x=0;for(let d=0;d<_;d++)x+=h[d];n.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function sT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:lt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function oT(t,e,n){const i=new WeakMap,r=new Ct;function s(o,a,l){const u=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=f!==void 0?f.length:0;let h=i.get(a);if(h===void 0||h.count!==p){let C=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",C)};var _=C;h!==void 0&&h.texture.dispose();const v=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,c=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;v===!0&&(M=1),x===!0&&(M=2),d===!0&&(M=3);let T=a.attributes.position.count*M,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const g=new Float32Array(T*w*4*p),y=new I_(g,T,w,p);y.type=pi,y.needsUpdate=!0;const b=M*4;for(let P=0;P<p;P++){const N=c[P],F=m[P],L=S[P],V=T*w*4*P;for(let J=0;J<N.count;J++){const z=J*b;v===!0&&(r.fromBufferAttribute(N,J),g[V+z+0]=r.x,g[V+z+1]=r.y,g[V+z+2]=r.z,g[V+z+3]=0),x===!0&&(r.fromBufferAttribute(F,J),g[V+z+4]=r.x,g[V+z+5]=r.y,g[V+z+6]=r.z,g[V+z+7]=0),d===!0&&(r.fromBufferAttribute(L,J),g[V+z+8]=r.x,g[V+z+9]=r.y,g[V+z+10]=r.z,g[V+z+11]=L.itemSize===4?r.w:1)}}h={count:p,texture:y,size:new $e(T,w)},i.set(a,h),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let v=0;for(let d=0;d<u.length;d++)v+=u[d];const x=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:s}}function aT(t,e,n,i,r){let s=new WeakMap;function o(u){const f=r.render.frame,p=u.geometry,h=e.get(u,p);if(s.get(h)!==f&&(e.update(h),s.set(h,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==f&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){const _=u.skeleton;s.get(_)!==f&&(_.update(),s.set(_,f))}return h}function a(){s=new WeakMap}function l(u){const f=u.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:o,dispose:a}}const lT={[g_]:"LINEAR_TONE_MAPPING",[v_]:"REINHARD_TONE_MAPPING",[__]:"CINEON_TONE_MAPPING",[Xh]:"ACES_FILMIC_TONE_MAPPING",[S_]:"AGX_TONE_MAPPING",[M_]:"NEUTRAL_TONE_MAPPING",[x_]:"CUSTOM_TONE_MAPPING"};function uT(t,e,n,i,r,s){const o=new Pi(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const f=new Cn;f.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ft([0,2,0,0,2,0],2));const p=new Qy({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new xt(f,p),_=new Y_(-1,1,1,-1,0,1);let v=null,x=null,d=!1,c,m=null,S=[],M=!1;this.setSize=function(T,w){o.setSize(T,w),a!==null&&a.setSize(T,w),l!==null&&l.setSize(T,w);for(let g=0;g<S.length;g++){const y=S[g];y.setSize&&y.setSize(T,w)}},this.setEffects=function(T){S=T,M=S.length>0&&S[0].isRenderPass===!0;const w=o.width,g=o.height;S.length>0&&a===null&&(a=new Pi(w,g,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),l=new Pi(w,g,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));const y=r===!0&&S.some(b=>b.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&u===null&&(u=new uo(w,g),s===!0&&(u.format=yr,u.type=lo)),o.dispose(),o.depthTexture=y?u:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let b=0;b<S.length;b++){const C=S[b];C.setSize&&C.setSize(w,g),y&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(u)}},this.begin=function(T,w){if(d||T.toneMapping===Ji&&S.length===0)return!1;if(m=w,w!==null){const g=w.width,y=w.height;(o.width!==g||o.height!==y)&&this.setSize(g,y)}return M===!1&&T.setRenderTarget(o),c=T.toneMapping,T.toneMapping=Ji,!0},this.hasRenderPass=function(){return M},this.end=function(T,w){T.toneMapping=c,d=!0;let g=o,y=a;for(let b=0;b<S.length;b++){const C=S[b];C.enabled!==!1&&(C.render(T,y,g,w),C.needsSwap!==!1&&(g=y,y=y===a?l:a))}if(v!==T.outputColorSpace||x!==T.toneMapping){v=T.outputColorSpace,x=T.toneMapping,p.defines={},nt.getTransfer(v)===dt&&(p.defines.SRGB_TRANSFER="");const b=lT[x];b&&(p.defines[b]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=g.texture,T.setRenderTarget(m),T.render(h,_),m=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),p.dispose()}}const J_=new mn,Q_=new uo(1,1),j_=new z_(1),ex=new I_,tx=new Py,nx=new B_,p0=[],m0=[],g0=new Float32Array(16),v0=new Float32Array(9),_0=new Float32Array(4);function _o(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=p0[r];if(s===void 0&&(s=new Float32Array(r),p0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Xt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Yt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Ju(t,e){let n=m0[e];n===void 0&&(n=new Int32Array(e),m0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function cT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function fT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Xt(n,e))return;t.uniform2fv(this.addr,e),Yt(n,e)}}function dT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Xt(n,e))return;t.uniform3fv(this.addr,e),Yt(n,e)}}function hT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Xt(n,e))return;t.uniform4fv(this.addr,e),Yt(n,e)}}function pT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Xt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Yt(n,e)}else{if(Xt(n,i))return;_0.set(i),t.uniformMatrix2fv(this.addr,!1,_0),Yt(n,i)}}function mT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Xt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Yt(n,e)}else{if(Xt(n,i))return;v0.set(i),t.uniformMatrix3fv(this.addr,!1,v0),Yt(n,i)}}function gT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Xt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Yt(n,e)}else{if(Xt(n,i))return;g0.set(i),t.uniformMatrix4fv(this.addr,!1,g0),Yt(n,i)}}function vT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function _T(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Xt(n,e))return;t.uniform2iv(this.addr,e),Yt(n,e)}}function xT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Xt(n,e))return;t.uniform3iv(this.addr,e),Yt(n,e)}}function ST(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Xt(n,e))return;t.uniform4iv(this.addr,e),Yt(n,e)}}function MT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function yT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Xt(n,e))return;t.uniform2uiv(this.addr,e),Yt(n,e)}}function ET(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Xt(n,e))return;t.uniform3uiv(this.addr,e),Yt(n,e)}}function wT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Xt(n,e))return;t.uniform4uiv(this.addr,e),Yt(n,e)}}function Qu(t){return t.version===0&&(t.compareFunction=L_,t.needsUpdate=!0),t}function TT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Qu(Q_):s=J_,n.setTexture2D(e||s,r)}function AT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||tx,r)}function RT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Qu(j_):s=nx,n.setTextureCube(e||s,r)}function CT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||ex,r)}function bT(t){switch(t){case 5126:return cT;case 35664:return fT;case 35665:return dT;case 35666:return hT;case 35674:return pT;case 35675:return mT;case 35676:return gT;case 5124:case 35670:return vT;case 35667:case 35671:return _T;case 35668:case 35672:return xT;case 35669:case 35673:return ST;case 5125:return MT;case 36294:return yT;case 36295:return ET;case 36296:return wT;case 35678:case 36198:case 36298:case 36306:case 35682:return TT;case 35679:case 36299:case 36307:return AT;case 35680:case 36300:case 36308:case 36293:return RT;case 36289:case 36303:case 36311:case 36292:return CT}}function PT(t,e){t.uniform1fv(this.addr,e)}function LT(t,e){const n=_o(e,this.size,2);t.uniform2fv(this.addr,n)}function NT(t,e){const n=_o(e,this.size,3);t.uniform3fv(this.addr,n)}function IT(t,e){const n=_o(e,this.size,4);t.uniform4fv(this.addr,n)}function DT(t,e){const n=_o(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function UT(t,e){const n=_o(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function FT(t,e){const n=_o(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function OT(t,e){t.uniform1iv(this.addr,e)}function kT(t,e){t.uniform2iv(this.addr,e)}function BT(t,e){t.uniform3iv(this.addr,e)}function zT(t,e){t.uniform4iv(this.addr,e)}function HT(t,e){t.uniform1uiv(this.addr,e)}function GT(t,e){t.uniform2uiv(this.addr,e)}function VT(t,e){t.uniform3uiv(this.addr,e)}function WT(t,e){t.uniform4uiv(this.addr,e)}function XT(t,e,n){const i=this.cache,r=e.length,s=Ju(n,r);Xt(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=Qu(Q_):o=J_;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function YT(t,e,n){const i=this.cache,r=e.length,s=Ju(n,r);Xt(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||tx,s[o])}function qT(t,e,n){const i=this.cache,r=e.length,s=Ju(n,r);Xt(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=Qu(j_):o=nx;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function $T(t,e,n){const i=this.cache,r=e.length,s=Ju(n,r);Xt(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||ex,s[o])}function KT(t){switch(t){case 5126:return PT;case 35664:return LT;case 35665:return NT;case 35666:return IT;case 35674:return DT;case 35675:return UT;case 35676:return FT;case 5124:case 35670:return OT;case 35667:case 35671:return kT;case 35668:case 35672:return BT;case 35669:case 35673:return zT;case 5125:return HT;case 36294:return GT;case 36295:return VT;case 36296:return WT;case 35678:case 36198:case 36298:case 36306:case 35682:return XT;case 35679:case 36299:case 36307:return YT;case 35680:case 36300:case 36308:case 36293:return qT;case 36289:case 36303:case 36311:case 36292:return $T}}class ZT{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=bT(n.type)}}class JT{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=KT(n.type)}}class QT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Qc=/(\w+)(\])?(\[|\.)?/g;function x0(t,e){t.seq.push(e),t.map[e.id]=e}function jT(t,e,n){const i=t.name,r=i.length;for(Qc.lastIndex=0;;){const s=Qc.exec(i),o=Qc.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){x0(n,u===void 0?new ZT(a,t,e):new JT(a,t,e));break}else{let p=n.map[a];p===void 0&&(p=new QT(a),x0(n,p)),n=p}}}class Ql{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);jT(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function S0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const eA=37297;let tA=0;function nA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const M0=new Ge;function iA(t){nt._getMatrix(M0,nt.workingColorSpace,t);const e=`mat3( ${M0.elements.map(n=>n.toFixed(4))} )`;switch(nt.getTransfer(t)){case Ru:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function y0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+nA(t.getShaderSource(e),a)}else return s}function rA(t,e){const n=iA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const sA={[g_]:"Linear",[v_]:"Reinhard",[__]:"Cineon",[Xh]:"ACESFilmic",[S_]:"AgX",[M_]:"Neutral",[x_]:"Custom"};function oA(t,e){const n=sA[e];return n===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const El=new H;function aA(){nt.getLuminanceCoefficients(El);const t=El.x.toFixed(4),e=El.y.toFixed(4),n=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function uA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function cA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Yo(t){return t!==""}function E0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function w0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const fA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yd(t){return t.replace(fA,dA)}function dA(t,e){const n=Ke[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yd(n)}const hA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T0(t){return t.replace(hA,pA)}function pA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function A0(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const mA={[Yl]:"SHADOWMAP_TYPE_PCF",[Xo]:"SHADOWMAP_TYPE_VSM"};function gA(t){return mA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const vA={[Ea]:"ENVMAP_MODE_REFRACTION"};function _A(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":vA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const xA={[m_]:"ENVMAP_BLENDING_MULTIPLY",[sy]:"ENVMAP_BLENDING_MIX",[oy]:"ENVMAP_BLENDING_ADD"};function SA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":xA[t.combine]||"ENVMAP_BLENDING_NONE"}function MA(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=gA(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=_A(n),p=SA(n),h=lA(n),_=uA(s),v=r.createProgram();let x,d,c=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Yo).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Yo).join(`
`),d.length>0&&(d+=`
`)):(x=[A0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),d=[A0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ji?"#define TONE_MAPPING":"",n.toneMapping!==Ji?Ke.tonemapping_pars_fragment:"",n.toneMapping!==Ji?oA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,rA("linearToOutputTexel",n.outputColorSpace),aA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Yo).join(`
`)),o=Yd(o),o=E0(o,n),o=w0(o,n),a=Yd(a),a=E0(a,n),a=w0(a,n),o=T0(o),a=T0(a),n.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",n.glslVersion===Om?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Om?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const m=c+x+o,S=c+d+a,M=S0(r,r.VERTEX_SHADER,m),T=S0(r,r.FRAGMENT_SHADER,S);r.attachShader(v,M),r.attachShader(v,T),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(C){if(t.debug.checkShaderErrors){const P=r.getProgramInfoLog(v)||"",N=r.getShaderInfoLog(M)||"",F=r.getShaderInfoLog(T)||"",L=P.trim(),V=N.trim(),J=F.trim();let z=!0,G=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(z=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,v,M,T);else{const B=y0(r,M,"vertex"),Y=y0(r,T,"fragment");lt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+B+`
`+Y)}else L!==""?ze("WebGLProgram: Program Info Log:",L):(V===""||J==="")&&(G=!1);G&&(C.diagnostics={runnable:z,programLog:L,vertexShader:{log:V,prefix:x},fragmentShader:{log:J,prefix:d}})}r.deleteShader(M),r.deleteShader(T),g=new Ql(r,v),y=cA(r,v)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let b=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(v,eA)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=tA++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=T,this}let yA=0;class EA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new wA(e),n.set(e,i)),i}}class wA{constructor(e){this.id=yA++,this.code=e,this.usedTimes=0}}function TA(t){return t===cs||t===Eu||t===wu}function AA(t,e,n,i,r,s){const o=new D_,a=new EA,l=new Set,u=[],f=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,y,b,C,P,N){const F=C.fog,L=P.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=e.get(g.envMap||V,J),G=h[g.type];let B=i.precision;g.precision!==null&&(B=i.getMaxPrecision(g.precision),B!==g.precision&&ze("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));const Y=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Q=Y!==void 0?Y.length:0;let ve=0;L.morphAttributes.position!==void 0&&(ve=1),L.morphAttributes.normal!==void 0&&(ve=2),L.morphAttributes.color!==void 0&&(ve=3);let De,$,oe,he;if(G){const Me=wi[G];De=Me.vertexShader,$=Me.fragmentShader}else{De=g.vertexShader,$=g.fragmentShader;const Me=a.getVertexShaderStage(g),He=a.getFragmentShaderStage(g);a.update(g,Me,He),oe=Me.id,he=He.id}const ge=t.getRenderTarget(),pe=t.state.buffers.depth.getReversed(),Ue=P.isInstancedMesh===!0,tt=P.isBatchedMesh===!0,be=!!g.map,Ye=!!g.matcap,Be=!!z,ke=Be&&z.isPMREMTexture===!0,Mt=!!g.aoMap,pt=!!g.lightMap,qe=!!g.bumpMap&&g.wireframe===!1,Ve=!!g.normalMap,rn=!!g.displacementMap,wt=!!g.emissiveMap,Ht=!!g.metalnessMap,Ut=!!g.roughnessMap,qt=g.anisotropy>0,k=g.clearcoat>0,Qt=g.diffuseRoughness>0,Je=g.dispersion>0,ot=g.retroreflectivity>0,xe=g.iridescence>0,ut=g.sheen>0,j=g.transmission>0,ue=qt&&!!g.anisotropyMap,R=k&&!!g.clearcoatMap,E=k&&!!g.clearcoatNormalMap,O=k&&!!g.clearcoatRoughnessMap,ie=Qt&&!!g.diffuseRoughnessMap,te=xe&&!!g.iridescenceMap,ce=xe&&!!g.iridescenceThicknessMap,fe=ut&&!!g.sheenColorMap,K=ut&&!!g.sheenRoughnessMap,re=!!g.specularMap,de=!!g.specularColorMap,I=!!g.specularIntensityMap,se=j&&!!g.transmissionMap,ne=j&&!!g.thicknessMap,D=!!g.gradientMap,W=!!g.alphaMap,Z=g.alphaTest>0,ae=!!g.alphaHash,Se=!!g.extensions;let le=Ji;g.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(le=t.toneMapping);const Re=ke?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Oe={shaderID:G,shaderType:g.type,shaderName:g.name,vertexShader:De,fragmentShader:$,defines:g.defines,customVertexShaderID:oe,customFragmentShaderID:he,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:tt,batchingColor:tt&&P._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&P.instanceColor!==null,instancingMorph:Ue&&P.morphTexture!==null,outputColorSpace:ge===null?t.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:be,matcap:Ye,envMap:Be,envMapMode:Be&&z.mapping,envMapPMREM:ke,envMapMaxLod:ke?Re.length-1:null,envMapSize:ke?Re[0].width:null,aoMap:Mt,lightMap:pt,bumpMap:qe,normalMap:Ve,displacementMap:rn,emissiveMap:wt,normalMapObjectSpace:Ve&&g.normalMapType===uy,normalMapTangentSpace:Ve&&g.normalMapType===Tu,packedNormalMap:Ve&&g.normalMapType===Tu&&TA(g.normalMap.format),metalnessMap:Ht,roughnessMap:Ut,anisotropy:qt,anisotropyMap:ue,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:O,diffuseRoughness:Qt,diffuseRoughnessMap:ie,dispersion:Je,retroreflection:ot,iridescence:xe,iridescenceMap:te,iridescenceThicknessMap:ce,sheen:ut,sheenColorMap:fe,sheenRoughnessMap:K,specularMap:re,specularColorMap:de,specularIntensityMap:I,transmission:j,transmissionMap:se,thicknessMap:ne,gradientMap:D,opaque:g.transparent===!1&&g.blending===ra&&g.alphaToCoverage===!1,alphaMap:W,alphaTest:Z,alphaHash:ae,combine:g.combine,mapUv:be&&_(g.map.channel),aoMapUv:Mt&&_(g.aoMap.channel),lightMapUv:pt&&_(g.lightMap.channel),bumpMapUv:qe&&_(g.bumpMap.channel),normalMapUv:Ve&&_(g.normalMap.channel),displacementMapUv:rn&&_(g.displacementMap.channel),emissiveMapUv:wt&&_(g.emissiveMap.channel),metalnessMapUv:Ht&&_(g.metalnessMap.channel),roughnessMapUv:Ut&&_(g.roughnessMap.channel),anisotropyMapUv:ue&&_(g.anisotropyMap.channel),clearcoatMapUv:R&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&_(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&_(g.diffuseRoughnessMap.channel),iridescenceMapUv:te&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&_(g.sheenRoughnessMap.channel),specularMapUv:re&&_(g.specularMap.channel),specularColorMapUv:de&&_(g.specularColorMap.channel),specularIntensityMapUv:I&&_(g.specularIntensityMap.channel),transmissionMapUv:se&&_(g.transmissionMap.channel),thicknessMapUv:ne&&_(g.thicknessMap.channel),alphaMapUv:W&&_(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ve||qt),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(be||W),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&Ve===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:pe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ve,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:N.filter(Me=>Me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&b.length>0,shadowMapType:t.shadowMap.type,toneMapping:le,decodeVideoTexture:be&&g.map.isVideoTexture===!0&&nt.getTransfer(g.map.colorSpace)===dt,decodeVideoTextureEmissive:wt&&g.emissiveMap.isVideoTexture===!0&&nt.getTransfer(g.emissiveMap.colorSpace)===dt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Xi,flipSided:g.side===On,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Se&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&g.extensions.multiDraw===!0||tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function x(g){const y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(const b in g.defines)y.push(b),y.push(g.defines[b]);return g.isRawShaderMaterial===!1&&(d(y,g),c(y,g),y.push(t.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function d(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function c(g,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function m(g){const y=h[g.type];let b;if(y){const C=wi[y];b=Ky.clone(C.uniforms)}else b=g.uniforms;return b}function S(g,y){let b=f.get(y);return b!==void 0?++b.usedTimes:(b=new MA(t,y,g,r),u.push(b),f.set(y,b)),b}function M(g){if(--g.usedTimes===0){const y=u.indexOf(g);u[y]=u[u.length-1],u.pop(),f.delete(g.cacheKey),g.destroy()}}function T(g){a.remove(g)}function w(){a.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:m,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:u,dispose:w}}function RA(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function CA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function R0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function C0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(h){let _=0;return h.isInstancedMesh&&(_+=2),h.isSkinnedMesh&&(_+=1),_}function a(h,_,v,x,d,c){let m=t[e];return m===void 0?(m={id:h.id,object:h,geometry:_,material:v,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:d,group:c},t[e]=m):(m.id=h.id,m.object=h,m.geometry=_,m.material=v,m.materialVariant=o(h),m.groupOrder=x,m.renderOrder=h.renderOrder,m.z=d,m.group=c),e++,m}function l(h,_,v,x,d,c,m){m.reversedDepth===!0&&(d=-d);const S=a(h,_,v,x,d,c);v.transmission>0?i.push(S):v.transparent===!0?r.push(S):n.push(S)}function u(h,_,v,x,d,c){const m=a(h,_,v,x,d,c);v.transmission>0?i.unshift(m):v.transparent===!0?r.unshift(m):n.unshift(m)}function f(h,_){n.length>1&&n.sort(h||CA),i.length>1&&i.sort(_||R0),r.length>1&&r.sort(_||R0)}function p(){for(let h=e,_=t.length;h<_;h++){const v=t[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:p,sort:f}}function bA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new C0,t.set(i,[o])):r>=s.length?(o=new C0,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function PA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new H,color:new Xe};break;case"SpotLight":n={position:new H,direction:new H,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new H,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new H,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":n={color:new Xe,position:new H,halfWidth:new H,halfHeight:new H};break}return t[e.id]=n,n}}}function LA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let NA=0;function IA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function DA(t){const e=new PA,n=LA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new H);const r=new H,s=new gt,o=new gt;function a(u){let f=0,p=0,h=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let _=0,v=0,x=0,d=0,c=0,m=0,S=0,M=0,T=0,w=0,g=0,y=0,b=0,C=0;u.sort(IA);for(let N=0,F=u.length;N<F;N++){const L=u[N],V=L.color,J=L.intensity,z=L.distance;let G=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===cs?G=L.shadow.map.texture:G=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=V.r*J,p+=V.g*J,h+=V.b*J;else if(L.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(L.sh.coefficients[B],J);C++}else if(L.isSunLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,Q=n.get(L);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[v]=Q,i.sunShadowMap[v]=G;const ve=Y.getViewportCount();for(let De=0;De<ve;De++)i.sunShadowMatrix[x+De]=Y.getMatrix(De),i.sunShadowCascade[x+De]=Y._cascadeData[De];x+=ve,v++}i.sun[_]=B,_++}else if(L.isDirectionalLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,Q=n.get(L);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,i.directionalShadow[d]=Q,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=L.shadow.matrix,T++}i.directional[d]=B,d++}else if(L.isSpotLight){const B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(V).multiplyScalar(J),B.distance=z,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,i.spot[m]=B;const Y=L.shadow;if(L.map&&(i.spotLightMap[y]=L.map,y++,Y.updateMatrices(L),L.castShadow&&b++),i.spotLightMatrix[m]=Y.matrix,L.castShadow){const Q=n.get(L);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,i.spotShadow[m]=Q,i.spotShadowMap[m]=G,g++}m++}else if(L.isRectAreaLight){const B=e.get(L);B.color.copy(V).multiplyScalar(J),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=B,S++}else if(L.isPointLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){const Y=L.shadow,Q=n.get(L);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,i.pointShadow[c]=Q,i.pointShadowMap[c]=G,i.pointShadowMatrix[c]=L.shadow.matrix,w++}i.point[c]=B,c++}else if(L.isHemisphereLight){const B=e.get(L);B.skyColor.copy(L.color).multiplyScalar(J),B.groundColor.copy(L.groundColor).multiplyScalar(J),i.hemi[M]=B,M++}}S>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=h;const P=i.hash;(P.sunLength!==_||P.directionalLength!==d||P.pointLength!==c||P.spotLength!==m||P.rectAreaLength!==S||P.hemiLength!==M||P.numSunShadows!==v||P.numDirectionalShadows!==T||P.numPointShadows!==w||P.numSpotShadows!==g||P.numSpotMaps!==y||P.numLightProbes!==C)&&(i.sun.length=_,i.directional.length=d,i.spot.length=m,i.rectArea.length=S,i.point.length=c,i.hemi.length=M,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+y-b,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=C,P.sunLength=_,P.directionalLength=d,P.pointLength=c,P.spotLength=m,P.rectAreaLength=S,P.hemiLength=M,P.numSunShadows=v,P.numDirectionalShadows=T,P.numPointShadows=w,P.numSpotShadows=g,P.numSpotMaps=y,P.numLightProbes=C,i.version=NA++)}function l(u,f){let p=0,h=0,_=0,v=0,x=0,d=0;const c=f.matrixWorldInverse;for(let m=0,S=u.length;m<S;m++){const M=u[m];if(M.isSunLight){const T=i.sun[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(c),p++}else if(M.isDirectionalLight){const T=i.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(c),h++}else if(M.isSpotLight){const T=i.spot[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(c),T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(c),v++}else if(M.isRectAreaLight){const T=i.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(c),o.identity(),s.copy(M.matrixWorld),s.premultiply(c),o.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){const T=i.point[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(c),_++}else if(M.isHemisphereLight){const T=i.hemi[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(c),d++}}}return{setup:a,setupView:l,state:i}}function b0(t){const e=new DA(t),n=[],i=[],r=[];function s(p){f.camera=p,n.length=0,i.length=0,r.length=0}function o(p){p.isLightProbeGrid?r.push(p):n.push(p)}function a(p){i.push(p)}function l(){e.setup(n),r.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function u(p){e.setupView(n,p)}const f={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function UA(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new b0(t),e.set(r,[a])):s>=o.length?(a=new b0(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const FA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,kA=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],BA=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],P0=new gt,Uo=new H,jc=new H;function zA(t,e,n){let i=new Aa;const r=new $e,s=new $e,o=new Ct,a=new e1,l=new t1,u={},f=n.maxTextureSize,p={[us]:On,[On]:us,[Xi]:Xi},h=new ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:FA,fragmentShader:OA}),_=h.clone();_.defines.HORIZONTAL_PASS=1;const v=new Cn;v.setAttribute("position",new Li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new xt(v,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yl;let c=this.type;this.render=function(w,g,y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;this.type===d_&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yl);const b=t.getRenderTarget(),C=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),N=t.state;N.setBlending(Qs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const F=c!==this.type;F&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(V=>V.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,V=w.length;L<V;L++){const J=w[L],z=J.shadow;if(z===void 0){ze("WebGLShadowMap:",J,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const G=z.getFrameExtents();r.multiply(G),s.copy(z.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/G.x),r.x=s.x*G.x,z.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/G.y),r.y=s.y*G.y,z.mapSize.y=s.y));const B=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=B,z.map===null||F===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Xo){if(J.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Pi(r.x,r.y,{format:cs,type:Ii,minFilter:In,magFilter:In,generateMipmaps:!1}),z.map.texture.name=J.name+".shadowMap",z.map.depthTexture=new uo(r.x,r.y,pi),z.map.depthTexture.name=J.name+".shadowMapDepth",z.map.depthTexture.format=Ir,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Wt,z.map.depthTexture.magFilter=Wt}else J.isPointLight?(z.map=new cp(r.x),z.map.depthTexture=new z_(r.x,Ni)):(z.map=new Pi(r.x,r.y),z.map.depthTexture=new uo(r.x,r.y,Ni)),z.map.depthTexture.name=J.name+".shadowMap",z.map.depthTexture.format=Ir,this.type===Yl?(z.map.depthTexture.compareFunction=B?P_:b_,z.map.depthTexture.minFilter=In,z.map.depthTexture.magFilter=In):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Wt,z.map.depthTexture.magFilter=Wt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);const Y=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();J.isPointLight!==!0&&z.updateMatrices(J,y);const Q=z.camera.layers.mask&4294967294?z.camera.layers:y.layers;for(let ve=0;ve<Y;ve++){const De=z.getCamera(ve);if(J.isPointLight){const $=z.camera,oe=z.matrix,he=J.distance||$.far;he!==$.far&&($.far=he,$.updateProjectionMatrix()),Uo.setFromMatrixPosition(J.matrixWorld),$.position.copy(Uo),jc.copy($.position),jc.add(kA[ve]),$.up.copy(BA[ve]),$.lookAt(jc),$.updateMatrixWorld(),oe.makeTranslation(-Uo.x,-Uo.y,-Uo.z),P0.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),z._frustum.setFromProjectionMatrix(P0,$.coordinateSystem,$.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,ve),t.clear();else{ve===0&&(t.setRenderTarget(z.map),t.clear());const $=z.getViewport(ve);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),N.viewport(o)}i=z.getFrustum(ve),M(g,y,De,J,Q,this.type)}z.isPointLightShadow!==!0&&this.type===Xo&&m(z,y),z.needsUpdate=!1}c=this.type,d.needsUpdate=!1,t.setRenderTarget(b,C,P)};function m(w,g){const y=e.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,_.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,_.needsUpdate=!0),w.mapPass===null?w.mapPass=new Pi(r.x,r.y,{format:cs,type:Ii}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(g,null,y,h,x,null),_.uniforms.shadow_pass.value=w.mapPass.texture,_.uniforms.resolution.value.set(w.map.width,w.map.height),_.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(g,null,y,_,x,null)}function S(w,g,y,b){let C=null;const P=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)C=P;else if(C=y.isPointLight===!0?l:a,t.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const N=C.uuid,F=g.uuid;let L=u[N];L===void 0&&(L={},u[N]=L);let V=L[F];V===void 0&&(V=C.clone(),L[F]=V,g.addEventListener("dispose",T)),C=V}if(C.visible=g.visible,C.wireframe=g.wireframe,b===Xo?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:p[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const N=t.properties.get(C);N.light=y}return C}function M(w,g,y,b,C,P){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===Xo)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const L=e.update(w),V=w.material;if(Array.isArray(V)){const J=L.groups;for(let z=0,G=J.length;z<G;z++){const B=J[z],Y=V[B.materialIndex];if(Y&&Y.visible){const Q=S(w,Y,b,P);w.onBeforeShadow(t,w,g,y,L,Q,B),t.renderBufferDirect(y,null,L,Q,w,B),w.onAfterShadow(t,w,g,y,L,Q,B)}}}else if(V.visible){const J=S(w,V,b,P);w.onBeforeShadow(t,w,g,y,L,J,null),t.renderBufferDirect(y,null,L,J,w,null),w.onAfterShadow(t,w,g,y,L,J,null)}}const F=w.children;for(let L=0,V=F.length;L<V;L++)M(F[L],g,y,b,C,P)}function T(w){w.target.removeEventListener("dispose",T);for(const y in u){const b=u[y],C=w.target.uuid;C in b&&(b[C].dispose(),delete b[C])}}}function HA(t,e){function n(){let I=!1;const se=new Ct;let ne=null;const D=new Ct(0,0,0,0);return{setMask:function(W){ne!==W&&!I&&(t.colorMask(W,W,W,W),ne=W)},setLocked:function(W){I=W},setClear:function(W,Z,ae,Se,le){le===!0&&(W*=Se,Z*=Se,ae*=Se),se.set(W,Z,ae,Se),D.equals(se)===!1&&(t.clearColor(W,Z,ae,Se),D.copy(se))},reset:function(){I=!1,ne=null,D.set(-1,0,0,0)}}}function i(){let I=!1,se=!1,ne=null,D=null,W=null;return{setReversed:function(Z){if(se!==Z){const ae=e.get("EXT_clip_control");Z?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),se=Z;const Se=W;W=null,this.setClear(Se)}},getReversed:function(){return se},setTest:function(Z){Z?pe(t.DEPTH_TEST):Ue(t.DEPTH_TEST)},setMask:function(Z){ne!==Z&&!I&&(t.depthMask(Z),ne=Z)},setFunc:function(Z){if(se&&(Z=Sy[Z]),D!==Z){switch(Z){case rd:t.depthFunc(t.NEVER);break;case sd:t.depthFunc(t.ALWAYS);break;case od:t.depthFunc(t.LESS);break;case ya:t.depthFunc(t.LEQUAL);break;case ad:t.depthFunc(t.EQUAL);break;case ld:t.depthFunc(t.GEQUAL);break;case ud:t.depthFunc(t.GREATER);break;case cd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}D=Z}},setLocked:function(Z){I=Z},setClear:function(Z){W!==Z&&(W=Z,se&&(Z=1-Z),t.clearDepth(Z))},reset:function(){I=!1,ne=null,D=null,W=null,se=!1}}}function r(){let I=!1,se=null,ne=null,D=null,W=null,Z=null,ae=null,Se=null,le=null;return{setTest:function(Re){I||(Re?pe(t.STENCIL_TEST):Ue(t.STENCIL_TEST))},setMask:function(Re){se!==Re&&!I&&(t.stencilMask(Re),se=Re)},setFunc:function(Re,Oe,Me){(ne!==Re||D!==Oe||W!==Me)&&(t.stencilFunc(Re,Oe,Me),ne=Re,D=Oe,W=Me)},setOp:function(Re,Oe,Me){(Z!==Re||ae!==Oe||Se!==Me)&&(t.stencilOp(Re,Oe,Me),Z=Re,ae=Oe,Se=Me)},setLocked:function(Re){I=Re},setClear:function(Re){le!==Re&&(t.clearStencil(Re),le=Re)},reset:function(){I=!1,se=null,ne=null,D=null,W=null,Z=null,ae=null,Se=null,le=null}}}const s=new n,o=new i,a=new r;let l={};const u=new WeakMap;let f={},p={},h={},_=new WeakMap,v=[],x=null,d=!1,c=null,m=null,S=null,M=null,T=null,w=null,g=null,y=new Xe(0,0,0),b=0,C=!1,P=null,N=null,F=null,L=null,V=null;const J=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,G=0;const B=t.getParameter(t.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=G>=2);let Y=null,Q={};const ve=t.getParameter(t.SCISSOR_BOX),De=t.getParameter(t.VIEWPORT),$=new Ct().fromArray(ve),oe=new Ct().fromArray(De);function he(I,se,ne,D){const W=new Uint8Array(4),Z=t.createTexture();t.bindTexture(I,Z),t.texParameteri(I,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(I,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ae=0;ae<ne;ae++)I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY?t.texImage3D(se,0,t.RGBA,1,1,D,0,t.RGBA,t.UNSIGNED_BYTE,W):t.texImage2D(se+ae,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,W);return Z}const ge={};ge[t.TEXTURE_2D]=he(t.TEXTURE_2D,t.TEXTURE_2D,1),ge[t.TEXTURE_CUBE_MAP]=he(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[t.TEXTURE_2D_ARRAY]=he(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ge[t.TEXTURE_3D]=he(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(t.DEPTH_TEST),o.setFunc(ya),qe(!1),Ve(Im),pe(t.CULL_FACE),Mt(Qs);function pe(I){f[I]!==!0&&(t.enable(I),f[I]=!0)}function Ue(I){f[I]!==!1&&(t.disable(I),f[I]=!1)}function tt(I,se){return h[I]!==se?(t.bindFramebuffer(I,se),h[I]=se,I===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=se),I===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=se),!0):!1}function be(I,se){let ne=v,D=!1;if(I){ne=_.get(se),ne===void 0&&(ne=[],_.set(se,ne));const W=I.textures;if(ne.length!==W.length||ne[0]!==t.COLOR_ATTACHMENT0){for(let Z=0,ae=W.length;Z<ae;Z++)ne[Z]=t.COLOR_ATTACHMENT0+Z;ne.length=W.length,D=!0}}else ne[0]!==t.BACK&&(ne[0]=t.BACK,D=!0);D&&t.drawBuffers(ne)}function Ye(I){return x!==I?(t.useProgram(I),x=I,!0):!1}const Be={[Is]:t.FUNC_ADD,[GM]:t.FUNC_SUBTRACT,[VM]:t.FUNC_REVERSE_SUBTRACT};Be[WM]=t.MIN,Be[XM]=t.MAX;const ke={[YM]:t.ZERO,[qM]:t.ONE,[$M]:t.SRC_COLOR,[h_]:t.SRC_ALPHA,[ey]:t.SRC_ALPHA_SATURATE,[QM]:t.DST_COLOR,[ZM]:t.DST_ALPHA,[KM]:t.ONE_MINUS_SRC_COLOR,[p_]:t.ONE_MINUS_SRC_ALPHA,[jM]:t.ONE_MINUS_DST_COLOR,[JM]:t.ONE_MINUS_DST_ALPHA,[ty]:t.CONSTANT_COLOR,[ny]:t.ONE_MINUS_CONSTANT_COLOR,[iy]:t.CONSTANT_ALPHA,[ry]:t.ONE_MINUS_CONSTANT_ALPHA};function Mt(I,se,ne,D,W,Z,ae,Se,le,Re){if(I===Qs){d===!0&&(Ue(t.BLEND),d=!1);return}if(d===!1&&(pe(t.BLEND),d=!0),I!==HM){if(I!==c||Re!==C){if((m!==Is||T!==Is)&&(t.blendEquation(t.FUNC_ADD),m=Is,T=Is),Re)switch(I){case ra:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Dm:t.blendFunc(t.ONE,t.ONE);break;case Um:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Fm:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:lt("WebGLState: Invalid blending: ",I);break}else switch(I){case ra:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Dm:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Um:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fm:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",I);break}S=null,M=null,w=null,g=null,y.set(0,0,0),b=0,c=I,C=Re}return}W=W||se,Z=Z||ne,ae=ae||D,(se!==m||W!==T)&&(t.blendEquationSeparate(Be[se],Be[W]),m=se,T=W),(ne!==S||D!==M||Z!==w||ae!==g)&&(t.blendFuncSeparate(ke[ne],ke[D],ke[Z],ke[ae]),S=ne,M=D,w=Z,g=ae),(Se.equals(y)===!1||le!==b)&&(t.blendColor(Se.r,Se.g,Se.b,le),y.copy(Se),b=le),c=I,C=!1}function pt(I,se){I.side===Xi?Ue(t.CULL_FACE):pe(t.CULL_FACE);let ne=I.side===On;se&&(ne=!ne),qe(ne),I.blending===ra&&I.transparent===!1?Mt(Qs):Mt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),s.setMask(I.colorWrite);const D=I.stencilWrite;a.setTest(D),D&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),wt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?pe(t.SAMPLE_ALPHA_TO_COVERAGE):Ue(t.SAMPLE_ALPHA_TO_COVERAGE)}function qe(I){P!==I&&(I?t.frontFace(t.CW):t.frontFace(t.CCW),P=I)}function Ve(I){I!==BM?(pe(t.CULL_FACE),I!==N&&(I===Im?t.cullFace(t.BACK):I===zM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ue(t.CULL_FACE),N=I}function rn(I){I!==F&&(z&&t.lineWidth(I),F=I)}function wt(I,se,ne){I?(pe(t.POLYGON_OFFSET_FILL),(L!==se||V!==ne)&&(L=se,V=ne,o.getReversed()&&(se=-se,ne=-ne),t.polygonOffset(se,ne))):Ue(t.POLYGON_OFFSET_FILL)}function Ht(I){I?pe(t.SCISSOR_TEST):Ue(t.SCISSOR_TEST)}function Ut(I){I===void 0&&(I=t.TEXTURE0+J-1),Y!==I&&(t.activeTexture(I),Y=I)}function qt(I,se,ne){ne===void 0&&(Y===null?ne=t.TEXTURE0+J-1:ne=Y);let D=Q[ne];D===void 0&&(D={type:void 0,texture:void 0},Q[ne]=D),(D.type!==I||D.texture!==se)&&(Y!==ne&&(t.activeTexture(ne),Y=ne),t.bindTexture(I,se||ge[I]),D.type=I,D.texture=se)}function k(){const I=Q[Y];I!==void 0&&I.type!==void 0&&(t.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Qt(){try{t.compressedTexImage2D(...arguments)}catch(I){lt("WebGLState:",I)}}function Je(){try{t.compressedTexImage3D(...arguments)}catch(I){lt("WebGLState:",I)}}function ot(){try{t.texSubImage2D(...arguments)}catch(I){lt("WebGLState:",I)}}function xe(){try{t.texSubImage3D(...arguments)}catch(I){lt("WebGLState:",I)}}function ut(){try{t.compressedTexSubImage2D(...arguments)}catch(I){lt("WebGLState:",I)}}function j(){try{t.compressedTexSubImage3D(...arguments)}catch(I){lt("WebGLState:",I)}}function ue(){try{t.texStorage2D(...arguments)}catch(I){lt("WebGLState:",I)}}function R(){try{t.texStorage3D(...arguments)}catch(I){lt("WebGLState:",I)}}function E(){try{t.texImage2D(...arguments)}catch(I){lt("WebGLState:",I)}}function O(){try{t.texImage3D(...arguments)}catch(I){lt("WebGLState:",I)}}function ie(I){return p[I]!==void 0?p[I]:t.getParameter(I)}function te(I,se){p[I]!==se&&(t.pixelStorei(I,se),p[I]=se)}function ce(I){$.equals(I)===!1&&(t.scissor(I.x,I.y,I.z,I.w),$.copy(I))}function fe(I){oe.equals(I)===!1&&(t.viewport(I.x,I.y,I.z,I.w),oe.copy(I))}function K(I,se){let ne=u.get(se);ne===void 0&&(ne=new WeakMap,u.set(se,ne));let D=ne.get(I);D===void 0&&(D=t.getUniformBlockIndex(se,I.name),t.uniformBlockBinding(se,D,D),ne.set(I,D))}function re(I,se,ne){const W=u.get(se).get(I);l[W]!==ne&&(t.bindBufferBase(t.UNIFORM_BUFFER,W,ne),l[W]=ne)}function de(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},p={},Y=null,Q={},h={},l={},_=new WeakMap,v=[],x=null,d=!1,c=null,m=null,S=null,M=null,T=null,w=null,g=null,y=new Xe(0,0,0),b=0,C=!1,P=null,N=null,F=null,L=null,V=null,$.set(0,0,t.canvas.width,t.canvas.height),oe.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:pe,disable:Ue,bindFramebuffer:tt,drawBuffers:be,useProgram:Ye,setBlending:Mt,setMaterial:pt,setFlipSided:qe,setCullFace:Ve,setLineWidth:rn,setPolygonOffset:wt,setScissorTest:Ht,activeTexture:Ut,bindTexture:qt,unbindTexture:k,compressedTexImage2D:Qt,compressedTexImage3D:Je,texImage2D:E,texImage3D:O,pixelStorei:te,getParameter:ie,updateUBOMapping:K,uniformBlockBinding:re,texStorage2D:ue,texStorage3D:R,texSubImage2D:ot,texSubImage3D:xe,compressedTexSubImage2D:ut,compressedTexSubImage3D:j,scissor:ce,viewport:fe,reset:de}}function GA(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new $e,f=new WeakMap,p=new Set;let h;const _=new WeakMap,v=new Set,x=new FinalizationRegistry(R=>v.delete(R));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(R,E){return d?new OffscreenCanvas(R,E):Cu("canvas")}function m(R,E,O){let ie=1;const te=ue(R);if((te.width>O||te.height>O)&&(ie=O/Math.max(te.width,te.height)),ie<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ce=Math.floor(ie*te.width),fe=Math.floor(ie*te.height);h===void 0&&(h=c(ce,fe));const K=E?c(ce,fe):h;return K.width=ce,K.height=fe,K.getContext("2d").drawImage(R,0,0,ce,fe),ze("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ce+"x"+fe+")."),K}else return"data"in R&&ze("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function S(R){return R.generateMipmaps}function M(R){t.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?t.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function w(R,E,O,ie,te,ce=!1){if(R!==null){if(t[R]!==void 0)return t[R];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let fe;ie&&(fe=e.get("EXT_texture_norm16"),fe||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=E;if(E===t.RED&&(O===t.FLOAT&&(K=t.R32F),O===t.HALF_FLOAT&&(K=t.R16F),O===t.UNSIGNED_BYTE&&(K=t.R8),O===t.UNSIGNED_SHORT&&fe&&(K=fe.R16_EXT),O===t.SHORT&&fe&&(K=fe.R16_SNORM_EXT)),E===t.RED_INTEGER&&(O===t.UNSIGNED_BYTE&&(K=t.R8UI),O===t.UNSIGNED_SHORT&&(K=t.R16UI),O===t.UNSIGNED_INT&&(K=t.R32UI),O===t.BYTE&&(K=t.R8I),O===t.SHORT&&(K=t.R16I),O===t.INT&&(K=t.R32I)),E===t.RG&&(O===t.FLOAT&&(K=t.RG32F),O===t.HALF_FLOAT&&(K=t.RG16F),O===t.UNSIGNED_BYTE&&(K=t.RG8),O===t.UNSIGNED_SHORT&&fe&&(K=fe.RG16_EXT),O===t.SHORT&&fe&&(K=fe.RG16_SNORM_EXT)),E===t.RG_INTEGER&&(O===t.UNSIGNED_BYTE&&(K=t.RG8UI),O===t.UNSIGNED_SHORT&&(K=t.RG16UI),O===t.UNSIGNED_INT&&(K=t.RG32UI),O===t.BYTE&&(K=t.RG8I),O===t.SHORT&&(K=t.RG16I),O===t.INT&&(K=t.RG32I)),E===t.RGB_INTEGER&&(O===t.UNSIGNED_BYTE&&(K=t.RGB8UI),O===t.UNSIGNED_SHORT&&(K=t.RGB16UI),O===t.UNSIGNED_INT&&(K=t.RGB32UI),O===t.BYTE&&(K=t.RGB8I),O===t.SHORT&&(K=t.RGB16I),O===t.INT&&(K=t.RGB32I)),E===t.RGBA_INTEGER&&(O===t.UNSIGNED_BYTE&&(K=t.RGBA8UI),O===t.UNSIGNED_SHORT&&(K=t.RGBA16UI),O===t.UNSIGNED_INT&&(K=t.RGBA32UI),O===t.BYTE&&(K=t.RGBA8I),O===t.SHORT&&(K=t.RGBA16I),O===t.INT&&(K=t.RGBA32I)),E===t.RGB&&(O===t.UNSIGNED_SHORT&&fe&&(K=fe.RGB16_EXT),O===t.SHORT&&fe&&(K=fe.RGB16_SNORM_EXT),O===t.UNSIGNED_INT_5_9_9_9_REV&&(K=t.RGB9_E5),O===t.UNSIGNED_INT_10F_11F_11F_REV&&(K=t.R11F_G11F_B10F)),E===t.RGBA){const re=ce?Ru:nt.getTransfer(te);O===t.FLOAT&&(K=t.RGBA32F),O===t.HALF_FLOAT&&(K=t.RGBA16F),O===t.UNSIGNED_BYTE&&(K=re===dt?t.SRGB8_ALPHA8:t.RGBA8),O===t.UNSIGNED_SHORT&&fe&&(K=fe.RGBA16_EXT),O===t.SHORT&&fe&&(K=fe.RGBA16_SNORM_EXT),O===t.UNSIGNED_SHORT_4_4_4_4&&(K=t.RGBA4),O===t.UNSIGNED_SHORT_5_5_5_1&&(K=t.RGB5_A1)}return(K===t.R16F||K===t.R32F||K===t.RG16F||K===t.RG32F||K===t.RGBA16F||K===t.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function g(R,E){let O;return R?E===null||E===Ni||E===lo?O=t.DEPTH24_STENCIL8:E===pi?O=t.DEPTH32F_STENCIL8:E===wa&&(O=t.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ni||E===lo?O=t.DEPTH_COMPONENT24:E===pi?O=t.DEPTH_COMPONENT32F:E===wa&&(O=t.DEPTH_COMPONENT16),O}function y(R,E){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Wt&&R.minFilter!==In?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function b(R){const E=new WeakRef(R);i.get(R).__ref=E,v.add(E),x.register(R,E,E)}function C(R){const E=i.get(R).__ref;E!==void 0&&(v.delete(E),x.unregister(E))}function P(R){F(R.target)}function N(R){L(R.target)}function F(R){R.removeEventListener("dispose",P),C(R),J(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&p.delete(R)}function L(R){R.removeEventListener("dispose",N),C(R),G(R)}function V(){for(const R of v){const E=R.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):F(E))}v.clear(),p.clear()}function J(R){const E=i.get(R);if(E.__webglInit===void 0)return;const O=R.source,ie=_.get(O);if(ie){const te=ie[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&z(R),Object.keys(ie).length===0&&_.delete(O)}i.remove(R)}function z(R){const E=i.get(R);t.deleteTexture(E.__webglTexture);const O=R.source,ie=_.get(O);delete ie[E.__cacheKey],o.memory.textures--}function G(R){const E=i.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();const O=R.depthTexture;if(O&&O.renderTarget===R&&F(O),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let ce=0;ce<E.__webglFramebuffer[te].length;ce++)t.deleteFramebuffer(E.__webglFramebuffer[te][ce]);else t.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)t.deleteFramebuffer(E.__webglFramebuffer[te]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&t.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&t.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ie=R.textures;for(let te=0,ce=ie.length;te<ce;te++){const fe=i.get(ie[te]);fe.__webglTexture&&(t.deleteTexture(fe.__webglTexture),o.memory.textures--),i.remove(ie[te])}i.remove(R)}let B=0;function Y(){B=0}function Q(){return B}function ve(R){B=R}function De(){const R=B;return R>=r.maxTextures&&ze("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,R}function $(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function oe(R,E){const O=i.get(R);if(R.isVideoTexture&&ut(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){const ie=R.image;if(ie===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(O,R,E);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,O.__webglTexture,t.TEXTURE0+E)}function he(R,E){const O=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){pt(O,R,E);return}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,O.__webglTexture,t.TEXTURE0+E)}function ge(R,E){const O=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){pt(O,R,E);return}n.bindTexture(t.TEXTURE_3D,O.__webglTexture,t.TEXTURE0+E)}function pe(R,E){const O=i.get(R);if(R.version>0&&O.__version!==R.version){qe(O,R,E);return}n.bindTexture(t.TEXTURE_CUBE_MAP,O.__webglTexture,t.TEXTURE0+E)}const Ue={[fd]:t.REPEAT,[Ki]:t.CLAMP_TO_EDGE,[dd]:t.MIRRORED_REPEAT},tt={[Wt]:t.NEAREST,[ay]:t.NEAREST_MIPMAP_NEAREST,[tl]:t.NEAREST_MIPMAP_LINEAR,[In]:t.LINEAR,[Rc]:t.LINEAR_MIPMAP_NEAREST,[Mr]:t.LINEAR_MIPMAP_LINEAR},be={[fy]:t.NEVER,[L_]:t.ALWAYS,[dy]:t.LESS,[b_]:t.LEQUAL,[hy]:t.EQUAL,[P_]:t.GEQUAL,[py]:t.GREATER,[my]:t.NOTEQUAL};function Ye(R,E){if(E.type===pi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===In||E.magFilter===Rc||E.magFilter===tl||E.magFilter===Mr||E.minFilter===In||E.minFilter===Rc||E.minFilter===tl||E.minFilter===Mr)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(R,t.TEXTURE_WRAP_S,Ue[E.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,Ue[E.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,Ue[E.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,tt[E.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,tt[E.minFilter]),E.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,be[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Wt||E.minFilter!==tl&&E.minFilter!==Mr||E.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Be(R,E){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",P),b(E));const ie=E.source;let te=_.get(ie);te===void 0&&(te={},_.set(ie,te));const ce=$(E);if(ce!==R.__cacheKey){te[ce]===void 0&&(te[ce]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,O=!0),te[ce].usedTimes++;const fe=te[R.__cacheKey];fe!==void 0&&(te[R.__cacheKey].usedTimes--,fe.usedTimes===0&&z(E)),R.__cacheKey=ce,R.__webglTexture=te[ce].texture}return O}function ke(R,E,O){return Math.floor(Math.floor(R/O)/E)}function Mt(R,E,O,ie){const ce=R.updateRanges;if(ce.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,E.width,E.height,O,ie,E.data);else{ce.sort((I,se)=>I.start-se.start);let fe=0;for(let I=1;I<ce.length;I++){const se=ce[fe],ne=ce[I],D=se.start+se.count,W=ke(ne.start,E.width,4),Z=ke(se.start,E.width,4);ne.start<=D+1&&W===Z&&ke(ne.start+ne.count-1,E.width,4)===W?se.count=Math.max(se.count,ne.start+ne.count-se.start):(++fe,ce[fe]=ne)}ce.length=fe+1;const K=n.getParameter(t.UNPACK_ROW_LENGTH),re=n.getParameter(t.UNPACK_SKIP_PIXELS),de=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,E.width);for(let I=0,se=ce.length;I<se;I++){const ne=ce[I],D=Math.floor(ne.start/4),W=Math.ceil(ne.count/4),Z=D%E.width,ae=Math.floor(D/E.width),Se=W,le=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Z),n.pixelStorei(t.UNPACK_SKIP_ROWS,ae),n.texSubImage2D(t.TEXTURE_2D,0,Z,ae,Se,le,O,ie,E.data)}R.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,K),n.pixelStorei(t.UNPACK_SKIP_PIXELS,re),n.pixelStorei(t.UNPACK_SKIP_ROWS,de)}}function pt(R,E,O){let ie=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ie=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ie=t.TEXTURE_3D);const te=Be(R,E),ce=E.source;n.bindTexture(ie,R.__webglTexture,t.TEXTURE0+O);const fe=i.get(ce);if(ce.version!==fe.__version||te===!0){if(n.activeTexture(t.TEXTURE0+O),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const le=nt.getPrimaries(nt.workingColorSpace),Re=E.colorSpace===_r?null:nt.getPrimaries(E.colorSpace),Oe=E.colorSpace===_r||le===Re?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment);let re=m(E.image,!1,r.maxTextureSize);re=j(E,re);const de=s.convert(E.format,E.colorSpace),I=s.convert(E.type);let se=w(E.internalFormat,de,I,E.normalized,E.colorSpace,E.isVideoTexture);Ye(ie,E);let ne;const D=E.mipmaps,W=E.isVideoTexture!==!0,Z=fe.__version===void 0||te===!0,ae=ce.dataReady,Se=y(E,re);if(E.isDepthTexture)se=g(E.format===yr,E.type),Z&&(W?n.texStorage2D(t.TEXTURE_2D,1,se,re.width,re.height):n.texImage2D(t.TEXTURE_2D,0,se,re.width,re.height,0,de,I,null));else if(E.isDataTexture)if(D.length>0){W&&Z&&n.texStorage2D(t.TEXTURE_2D,Se,se,D[0].width,D[0].height);for(let le=0,Re=D.length;le<Re;le++)ne=D[le],W?ae&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,ne.width,ne.height,de,I,ne.data):n.texImage2D(t.TEXTURE_2D,le,se,ne.width,ne.height,0,de,I,ne.data);E.generateMipmaps=!1}else W?(Z&&n.texStorage2D(t.TEXTURE_2D,Se,se,re.width,re.height),ae&&Mt(E,re,de,I)):n.texImage2D(t.TEXTURE_2D,0,se,re.width,re.height,0,de,I,re.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){W&&Z&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Se,se,D[0].width,D[0].height,re.depth);for(let le=0,Re=D.length;le<Re;le++)if(ne=D[le],E.format!==Ai)if(de!==null)if(W){if(ae)if(E.layerUpdates.size>0){const Oe=u0(ne.width,ne.height,E.format,E.type);for(const Me of E.layerUpdates){const He=ne.data.subarray(Me*Oe/ne.data.BYTES_PER_ELEMENT,(Me+1)*Oe/ne.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,Me,ne.width,ne.height,1,de,He)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,0,ne.width,ne.height,re.depth,de,ne.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,le,se,ne.width,ne.height,re.depth,0,ne.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?ae&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,0,ne.width,ne.height,re.depth,de,I,ne.data):n.texImage3D(t.TEXTURE_2D_ARRAY,le,se,ne.width,ne.height,re.depth,0,de,I,ne.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{W&&Z&&n.texStorage2D(t.TEXTURE_2D,Se,se,D[0].width,D[0].height);for(let le=0,Re=D.length;le<Re;le++)ne=D[le],E.format!==Ai?de!==null?W?ae&&n.compressedTexSubImage2D(t.TEXTURE_2D,le,0,0,ne.width,ne.height,de,ne.data):n.compressedTexImage2D(t.TEXTURE_2D,le,se,ne.width,ne.height,0,ne.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?ae&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,ne.width,ne.height,de,I,ne.data):n.texImage2D(t.TEXTURE_2D,le,se,ne.width,ne.height,0,de,I,ne.data)}else if(E.isDataArrayTexture)if(W){if(Z&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Se,se,re.width,re.height,re.depth),ae)if(E.layerUpdates.size>0){const le=u0(re.width,re.height,E.format,E.type);for(const Re of E.layerUpdates){const Oe=re.data.subarray(Re*le/re.data.BYTES_PER_ELEMENT,(Re+1)*le/re.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Re,re.width,re.height,1,de,I,Oe)}E.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,de,I,re.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,se,re.width,re.height,re.depth,0,de,I,re.data);else if(E.isData3DTexture)W?(Z&&n.texStorage3D(t.TEXTURE_3D,Se,se,re.width,re.height,re.depth),ae&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,de,I,re.data)):n.texImage3D(t.TEXTURE_3D,0,se,re.width,re.height,re.depth,0,de,I,re.data);else if(E.isFramebufferTexture){if(Z)if(W)n.texStorage2D(t.TEXTURE_2D,Se,se,re.width,re.height);else{let le=re.width,Re=re.height;for(let Oe=0;Oe<Se;Oe++)n.texImage2D(t.TEXTURE_2D,Oe,se,le,Re,0,de,I,null),le>>=1,Re>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in t){const le=t.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),re.parentNode!==le){le.appendChild(re),p.add(E),le.onpaint=Re=>{const Oe=Re.changedElements;for(const Me of p)Oe.includes(Me.image)&&(Me.needsUpdate=!0)},le.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,re);else{const Oe=t.RGBA,Me=t.RGBA,He=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Oe,Me,He,re)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(D.length>0){if(W&&Z){const le=ue(D[0]);n.texStorage2D(t.TEXTURE_2D,Se,se,le.width,le.height)}for(let le=0,Re=D.length;le<Re;le++)ne=D[le],W?ae&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,de,I,ne):n.texImage2D(t.TEXTURE_2D,le,se,de,I,ne);E.generateMipmaps=!1}else if(W){if(Z){const le=ue(re);n.texStorage2D(t.TEXTURE_2D,Se,se,le.width,le.height)}ae&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,de,I,re)}else n.texImage2D(t.TEXTURE_2D,0,se,de,I,re);S(E)&&E.mipmapsAutoUpdate===!0&&M(ie),fe.__version=ce.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function qe(R,E,O){if(E.image.length!==6)return;const ie=Be(R,E),te=E.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+O);const ce=i.get(te);if(te.version!==ce.__version||ie===!0){n.activeTexture(t.TEXTURE0+O);const fe=nt.getPrimaries(nt.workingColorSpace),K=E.colorSpace===_r?null:nt.getPrimaries(E.colorSpace),re=E.colorSpace===_r||fe===K?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const de=E.isCompressedTexture||E.image[0].isCompressedTexture,I=E.image[0]&&E.image[0].isDataTexture,se=[];for(let Me=0;Me<6;Me++)!de&&!I?se[Me]=m(E.image[Me],!0,r.maxCubemapSize):se[Me]=I?E.image[Me].image:E.image[Me],se[Me]=j(E,se[Me]);const ne=se[0],D=s.convert(E.format,E.colorSpace),W=s.convert(E.type);let Z=w(E.internalFormat,D,W,E.normalized,E.colorSpace);const ae=E.isVideoTexture!==!0,Se=ce.__version===void 0||ie===!0,le=te.dataReady;let Re=y(E,ne);Ye(t.TEXTURE_CUBE_MAP,E);let Oe;if(E.isDepthTexture){if(Z=g(E.format===yr,E.type),Se)if(ae)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Z,ne.width,ne.height);else for(let Me=0;Me<6;Me++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Z,ne.width,ne.height,0,D,W,null)}else if(de){ae&&Se&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Re,Z,ne.width,ne.height);for(let Me=0;Me<6;Me++){Oe=se[Me].mipmaps;for(let He=0;He<Oe.length;He++){const Qe=Oe[He];E.format!==Ai?D!==null?ae?le&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He,0,0,Qe.width,Qe.height,D,Qe.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He,Z,Qe.width,Qe.height,0,Qe.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He,0,0,Qe.width,Qe.height,D,W,Qe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He,Z,Qe.width,Qe.height,0,D,W,Qe.data)}}}else{if(Oe=E.mipmaps,ae&&Se){Oe.length>0&&Re++;const Me=ue(se[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Re,Z,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(I){ae?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,se[Me].width,se[Me].height,D,W,se[Me].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Z,se[Me].width,se[Me].height,0,D,W,se[Me].data);for(let He=0;He<Oe.length;He++){const Ft=Oe[He].image[Me].image;ae?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He+1,0,0,Ft.width,Ft.height,D,W,Ft.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He+1,Z,Ft.width,Ft.height,0,D,W,Ft.data)}}else{ae?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,D,W,se[Me]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Z,D,W,se[Me]);for(let He=0;He<Oe.length;He++){const Qe=Oe[He];ae?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He+1,0,0,D,W,Qe.image[Me]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He+1,Z,D,W,Qe.image[Me])}}}S(E)&&E.mipmapsAutoUpdate===!0&&M(t.TEXTURE_CUBE_MAP),ce.__version=te.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Ve(R,E,O,ie,te,ce){const fe=s.convert(O.format,O.colorSpace),K=s.convert(O.type),re=w(O.internalFormat,fe,K,O.normalized,O.colorSpace),de=i.get(E),I=i.get(O);if(I.__renderTarget=E,!de.__hasExternalTextures){const se=Math.max(1,E.width>>ce),ne=Math.max(1,E.height>>ce);te===t.TEXTURE_3D||te===t.TEXTURE_2D_ARRAY?n.texImage3D(te,ce,re,se,ne,E.depth,0,fe,K,null):n.texImage2D(te,ce,re,se,ne,0,fe,K,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),xe(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ie,te,I.__webglTexture,0,ot(E)):(te===t.TEXTURE_2D||te>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ie,te,I.__webglTexture,ce),n.bindFramebuffer(t.FRAMEBUFFER,null)}function rn(R,E,O){if(t.bindRenderbuffer(t.RENDERBUFFER,R),E.depthBuffer){const ie=E.depthTexture,te=ie&&ie.isDepthTexture?ie.type:null,ce=g(E.stencilBuffer,te),fe=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;xe(E)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ot(E),ce,E.width,E.height):O?t.renderbufferStorageMultisample(t.RENDERBUFFER,ot(E),ce,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,ce,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,fe,t.RENDERBUFFER,R)}else{const ie=E.textures;for(let te=0;te<ie.length;te++){const ce=ie[te],fe=s.convert(ce.format,ce.colorSpace),K=s.convert(ce.type),re=w(ce.internalFormat,fe,K,ce.normalized,ce.colorSpace);xe(E)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ot(E),re,E.width,E.height):O?t.renderbufferStorageMultisample(t.RENDERBUFFER,ot(E),re,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,re,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function wt(R,E,O){const ie=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=i.get(E.depthTexture);te.__renderTarget=E;const ce=ie?E.depthTexture.image[0]:E.depthTexture.image;(!te.__webglTexture||ce.width!==E.width||ce.height!==E.height)&&(ce.width=E.width,ce.height=E.height,E.depthTexture.needsUpdate=!0),ie?pe(E.depthTexture,0):oe(E.depthTexture,0);const fe=te.__webglTexture,K=ot(E),re=ie?t.TEXTURE_CUBE_MAP_POSITIVE_X+O:t.TEXTURE_2D,de=E.depthTexture.format===yr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ir)xe(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,de,re,fe,0,K):t.framebufferTexture2D(t.FRAMEBUFFER,de,re,fe,0);else if(E.depthTexture.format===yr)xe(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,de,re,fe,0,K):t.framebufferTexture2D(t.FRAMEBUFFER,de,re,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(R){const E=i.get(R),O=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const ie=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ie){const te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ie.removeEventListener("dispose",te)};ie.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=ie}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(O)for(let ie=0;ie<6;ie++)wt(E.__webglFramebuffer[ie],R,ie);else R.texture.mipmaps.length>0?wt(E.__webglFramebuffer[0],R,0):wt(E.__webglFramebuffer,R,0);else if(O){E.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[ie]),E.__webglDepthbuffer[ie]===void 0)E.__webglDepthbuffer[ie]=t.createRenderbuffer(),rn(E.__webglDepthbuffer[ie],R,!1);else{const te=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ce=E.__webglDepthbuffer[ie];t.bindRenderbuffer(t.RENDERBUFFER,ce),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,ce)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),rn(E.__webglDepthbuffer,R,!1);else{const te=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ce=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ce),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,ce)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ut(R,E,O){const ie=i.get(R);E!==void 0&&Ve(ie.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),O!==void 0&&Ht(R)}function qt(R){const E=R.texture,O=i.get(R),ie=i.get(E);R.addEventListener("dispose",N),b(R);const te=R.textures,ce=R.isWebGLCubeRenderTarget===!0,fe=te.length>1;if(fe||(ie.__webglTexture===void 0&&(ie.__webglTexture=t.createTexture()),ie.__version=E.version,o.memory.textures++),ce){O.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps.length>0){O.__webglFramebuffer[K]=[];for(let re=0;re<E.mipmaps.length;re++)O.__webglFramebuffer[K][re]=t.createFramebuffer()}else O.__webglFramebuffer[K]=t.createFramebuffer()}else{if(E.mipmaps.length>0){O.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)O.__webglFramebuffer[K]=t.createFramebuffer()}else O.__webglFramebuffer=t.createFramebuffer();if(fe)for(let K=0,re=te.length;K<re;K++){const de=i.get(te[K]);de.__webglTexture===void 0&&(de.__webglTexture=t.createTexture(),o.memory.textures++)}if(R.samples>0&&xe(R)===!1){O.__webglMultisampledFramebuffer=t.createFramebuffer(),O.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let K=0;K<te.length;K++){const re=te[K];O.__webglColorRenderbuffer[K]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,O.__webglColorRenderbuffer[K]);const de=s.convert(re.format,re.colorSpace),I=s.convert(re.type),se=w(re.internalFormat,de,I,re.normalized,re.colorSpace,R.isXRRenderTarget===!0),ne=ot(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,ne,se,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+K,t.RENDERBUFFER,O.__webglColorRenderbuffer[K])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=t.createRenderbuffer(),rn(O.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ce){n.bindTexture(t.TEXTURE_CUBE_MAP,ie.__webglTexture),Ye(t.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)Ve(O.__webglFramebuffer[K][re],R,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,re);else Ve(O.__webglFramebuffer[K],R,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);S(E)?M(t.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}else if(fe){for(let K=0,re=te.length;K<re;K++){const de=te[K],I=i.get(de);let se=t.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(se=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(se,I.__webglTexture),Ye(se,de),Ve(O.__webglFramebuffer,R,de,t.COLOR_ATTACHMENT0+K,se,0),S(de)&&M(se)}n.unbindTexture()}else{let K=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(K,ie.__webglTexture),Ye(K,E),E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)Ve(O.__webglFramebuffer[re],R,E,t.COLOR_ATTACHMENT0,K,re);else Ve(O.__webglFramebuffer,R,E,t.COLOR_ATTACHMENT0,K,0);S(E)?M(K):E.mipmaps.length>0&&t.texParameteri(K,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&Ht(R)}function k(R){const E=R.textures;for(let O=0,ie=E.length;O<ie;O++){const te=E[O];if(S(te)&&te.mipmapsAutoUpdate===!0){const ce=T(R),fe=i.get(te).__webglTexture;n.bindTexture(ce,fe),M(ce),n.unbindTexture()}}}const Qt=[];function Je(R){if(R.samples>0){if(xe(R)===!1){const E=R.textures,O=R.width,ie=R.height;let te=t.COLOR_BUFFER_BIT;const ce=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=i.get(R),K=E.length>1;if(K)for(let de=0;de<E.length;de++)n.bindFramebuffer(t.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,fe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let de=0;de<E.length;de++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=t.STENCIL_BUFFER_BIT)),K){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,fe.__webglColorRenderbuffer[de]);const I=i.get(E[de]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,I,0)}t.blitFramebuffer(0,0,O,ie,0,0,O,ie,te,t.NEAREST),l===!0&&(Qt.length=0,Qt.push(t.COLOR_ATTACHMENT0+de),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Qt.push(ce),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Qt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),K)for(let de=0;de<E.length;de++){n.bindFramebuffer(t.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.RENDERBUFFER,fe.__webglColorRenderbuffer[de]);const I=i.get(E[de]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,fe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.TEXTURE_2D,I,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const E=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function ot(R){return Math.min(r.maxSamples,R.samples)}function xe(R){const E=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ut(R){const E=o.render.frame;f.get(R)!==E&&(f.set(R,E),R.update())}function j(R,E){const O=R.colorSpace,ie=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Au&&O!==_r&&(nt.getTransfer(O)===dt?(ie!==Ai||te!==Vn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",O)),E}function ue(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=De,this.resetTextureUnits=Y,this.getTextureUnits=Q,this.setTextureUnits=ve,this.setTexture2D=oe,this.setTexture2DArray=he,this.setTexture3D=ge,this.setTextureCube=pe,this.rebindTextures=Ut,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=xe,this.dispose=V}function VA(t,e){function n(i,r=_r){let s;const o=nt.getTransfer(r);if(i===Vn)return t.UNSIGNED_BYTE;if(i===qh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===$h)return t.UNSIGNED_SHORT_5_5_5_1;if(i===T_)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===A_)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===E_)return t.BYTE;if(i===w_)return t.SHORT;if(i===wa)return t.UNSIGNED_SHORT;if(i===Yh)return t.INT;if(i===Ni)return t.UNSIGNED_INT;if(i===pi)return t.FLOAT;if(i===Ii)return t.HALF_FLOAT;if(i===R_)return t.ALPHA;if(i===C_)return t.RGB;if(i===Ai)return t.RGBA;if(i===Ir)return t.DEPTH_COMPONENT;if(i===yr)return t.DEPTH_STENCIL;if(i===qu)return t.RED;if(i===Kh)return t.RED_INTEGER;if(i===cs)return t.RG;if(i===Zh)return t.RG_INTEGER;if(i===Jh)return t.RGBA_INTEGER;if(i===ql||i===$l||i===Kl||i===Zl)if(o===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ql)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$l)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ql)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$l)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hd||i===pd||i===md||i===gd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===hd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===md)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vd||i===_d||i===xd||i===Sd||i===Md||i===Eu||i===yd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===vd||i===_d)return o===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===xd)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sd)return s.COMPRESSED_R11_EAC;if(i===Md)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Eu)return s.COMPRESSED_RG11_EAC;if(i===yd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ed||i===wd||i===Td||i===Ad||i===Rd||i===Cd||i===bd||i===Pd||i===Ld||i===Nd||i===Id||i===Dd||i===Ud||i===Fd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ed)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wd)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Td)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ad)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rd)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cd)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bd)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pd)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ld)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nd)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Id)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dd)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ud)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fd)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Od||i===kd||i===Bd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Od)return o===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zd||i===Hd||i===wu||i===Gd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===zd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Hd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lo?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const WA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XA=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class YA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new H_(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new ds({vertexShader:WA,fragmentShader:XA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new xt(new ts(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qA extends ms{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,f=null,p=null,h=null,_=null,v=null;const x=typeof XRWebGLBinding<"u",d=new YA,c={},m=n.getContextAttributes();let S=null,M=null;const T=[],w=[],g=new $e;let y=null,b=null;const C=new Gn;C.viewport=new Ct;const P=new Gn;P.viewport=new Ct;const N=[C,P],F=new s1;let L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let oe=T[$];return oe===void 0&&(oe=new Fc,T[$]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function($){let oe=T[$];return oe===void 0&&(oe=new Fc,T[$]=oe),oe.getGripSpace()},this.getHand=function($){let oe=T[$];return oe===void 0&&(oe=new Fc,T[$]=oe),oe.getHandSpace()};function J($){const oe=w.indexOf($.inputSource);if(oe===-1)return;const he=T[oe];he!==void 0&&(he.update($.inputSource,$.frame,u||o),he.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",G);for(let $=0;$<T.length;$++){const oe=w[$];oe!==null&&(w[$]=null,T[$].disconnect(oe))}L=null,V=null,d.reset();for(const $ in c)delete c[$];if(e.setRenderTarget(S),_=null,h=null,p=null,r=null,M=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(g.width,g.height,!1),b!==null){const $=b.camera;$.fov=b.fov,$.zoom=b.zoom,$.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function($){u=$},this.getBaseLayer=function(){return h!==null?h:_},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(r,n)),p},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",z),r.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await n.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,ge=null,pe=null;m.depth&&(pe=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,he=m.stencil?yr:Ir,ge=m.stencil?lo:Ni);const Ue={colorFormat:n.RGBA8,depthFormat:pe,scaleFactor:s};p=this.getBinding(),h=p.createProjectionLayer(Ue),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Pi(h.textureWidth,h.textureHeight,{format:Ai,type:Vn,depthTexture:new uo(h.textureWidth,h.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const he={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};_=new XRWebGLLayer(r,n,he),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),M=new Pi(_.framebufferWidth,_.framebufferHeight,{format:Ai,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),De.setContext(r),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function G($){for(let oe=0;oe<$.removed.length;oe++){const he=$.removed[oe],ge=w.indexOf(he);ge>=0&&(w[ge]=null,T[ge].disconnect(he))}for(let oe=0;oe<$.added.length;oe++){const he=$.added[oe];let ge=w.indexOf(he);if(ge===-1){for(let Ue=0;Ue<T.length;Ue++)if(Ue>=w.length){w.push(he),ge=Ue;break}else if(w[Ue]===null){w[Ue]=he,ge=Ue;break}if(ge===-1)break}const pe=T[ge];pe&&pe.connect(he)}}function B($,oe){oe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(oe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let oe=$.near,he=$.far;d.texture!==null&&(d.depthNear>0&&(oe=d.depthNear),d.depthFar>0&&(he=d.depthFar)),F.near=P.near=C.near=oe,F.far=P.far=C.far=he,(L!==F.near||V!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,V=F.far),F.layers.mask=$.layers.mask|6,C.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;const ge=$.parent,pe=F.cameras;B(F,ge);for(let Ue=0;Ue<pe.length;Ue++)B(pe[Ue],ge);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),b===null&&$.isPerspectiveCamera&&(b={camera:$,fov:$.fov,zoom:$.zoom}),Y($,F,ge)};function Y($,oe,he){he===null?$.matrix.copy(oe.matrixWorld):($.matrix.copy(he.matrixWorld),$.matrix.invert(),$.matrix.multiply(oe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(oe.projectionMatrix),$.projectionMatrixInverse.copy(oe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Vd*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&_===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=$)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(F)},this.getCameraTexture=function($){return c[$]};let Q=null;function ve($,oe){if(f=oe.getViewerPose(u||o),v=oe,f!==null){const he=f.views;_!==null&&(e.setRenderTargetFramebuffer(M,_.framebuffer),e.setRenderTarget(M));let ge=!1;he.length!==F.cameras.length&&(F.cameras.length=0,ge=!0);for(let be=0;be<he.length;be++){const Ye=he[be];let Be=null;if(_!==null)Be=_.getViewport(Ye);else{const Mt=p.getViewSubImage(h,Ye);Be=Mt.viewport,be===0&&(e.setRenderTargetTextures(M,Mt.colorTexture,Mt.depthStencilTexture),e.setRenderTarget(M))}let ke=N[be];ke===void 0&&(ke=new Gn,ke.layers.enable(be),ke.viewport=new Ct,N[be]=ke),ke.matrix.fromArray(Ye.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Ye.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Be.x,Be.y,Be.width,Be.height),be===0&&(F.matrix.copy(ke.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ge===!0&&F.cameras.push(ke)}const pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){p=i.getBinding();const be=p.getDepthInformation(he[0]);be&&be.isValid&&be.texture&&d.init(be,r.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),p=i.getBinding();for(let be=0;be<he.length;be++){const Ye=he[be].camera;if(Ye){let Be=c[Ye];Be||(Be=new H_,c[Ye]=Be);const ke=p.getCameraImage(Ye);Be.sourceTexture=ke}}}}for(let he=0;he<T.length;he++){const ge=w[he],pe=T[he];ge!==null&&pe!==void 0&&pe.update(ge,oe,u||o)}Q&&Q($,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),v=null}const De=new q_;De.setAnimationLoop(ve),this.setAnimationLoop=function($){Q=$},this.dispose=function(){}}}const $A=new gt,ix=new Ge;ix.set(-1,0,0,0,1,0,0,0,1);function KA(t,e){function n(d,c){d.matrixAutoUpdate===!0&&d.updateMatrix(),c.value.copy(d.matrix)}function i(d,c){c.color.getRGB(d.fogColor.value,G_(t)),c.isFog?(d.fogNear.value=c.near,d.fogFar.value=c.far):c.isFogExp2&&(d.fogDensity.value=c.density)}function r(d,c,m,S,M){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?s(d,c):c.isMeshLambertMaterial?(s(d,c),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(s(d,c),p(d,c)):c.isMeshPhongMaterial?(s(d,c),f(d,c),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(s(d,c),h(d,c),c.isMeshPhysicalMaterial&&_(d,c,M)):c.isMeshMatcapMaterial?(s(d,c),v(d,c)):c.isMeshDepthMaterial?s(d,c):c.isMeshDistanceMaterial?(s(d,c),x(d,c)):c.isMeshNormalMaterial?s(d,c):c.isLineBasicMaterial?(o(d,c),c.isLineDashedMaterial&&a(d,c)):c.isPointsMaterial?l(d,c,m,S):c.isSpriteMaterial?u(d,c):c.isShadowMaterial?(d.color.value.copy(c.color),d.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(d,c){d.opacity.value=c.opacity,c.color&&d.diffuse.value.copy(c.color),c.emissive&&d.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(d.map.value=c.map,n(c.map,d.mapTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,n(c.alphaMap,d.alphaMapTransform)),c.bumpMap&&(d.bumpMap.value=c.bumpMap,n(c.bumpMap,d.bumpMapTransform),d.bumpScale.value=c.bumpScale,c.side===On&&(d.bumpScale.value*=-1)),c.normalMap&&(d.normalMap.value=c.normalMap,n(c.normalMap,d.normalMapTransform),d.normalScale.value.copy(c.normalScale),c.side===On&&d.normalScale.value.negate()),c.displacementMap&&(d.displacementMap.value=c.displacementMap,n(c.displacementMap,d.displacementMapTransform),d.displacementScale.value=c.displacementScale,d.displacementBias.value=c.displacementBias),c.emissiveMap&&(d.emissiveMap.value=c.emissiveMap,n(c.emissiveMap,d.emissiveMapTransform)),c.specularMap&&(d.specularMap.value=c.specularMap,n(c.specularMap,d.specularMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest);const m=e.get(c),S=m.envMap,M=m.envMapRotation;S&&(d.envMap.value=S,d.envMapRotation.value.setFromMatrix4($A.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(ix),d.reflectivity.value=c.reflectivity,d.ior.value=c.ior,d.refractionRatio.value=c.refractionRatio),c.lightMap&&(d.lightMap.value=c.lightMap,d.lightMapIntensity.value=c.lightMapIntensity,n(c.lightMap,d.lightMapTransform)),c.aoMap&&(d.aoMap.value=c.aoMap,d.aoMapIntensity.value=c.aoMapIntensity,n(c.aoMap,d.aoMapTransform))}function o(d,c){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,c.map&&(d.map.value=c.map,n(c.map,d.mapTransform))}function a(d,c){d.dashSize.value=c.dashSize,d.totalSize.value=c.dashSize+c.gapSize,d.scale.value=c.scale}function l(d,c,m,S){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,d.size.value=c.size*m,d.scale.value=S*.5,c.map&&(d.map.value=c.map,n(c.map,d.uvTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,n(c.alphaMap,d.alphaMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest)}function u(d,c){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,d.rotation.value=c.rotation,c.map&&(d.map.value=c.map,n(c.map,d.mapTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,n(c.alphaMap,d.alphaMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest)}function f(d,c){d.specular.value.copy(c.specular),d.shininess.value=Math.max(c.shininess,1e-4)}function p(d,c){c.gradientMap&&(d.gradientMap.value=c.gradientMap)}function h(d,c){d.metalness.value=c.metalness,c.metalnessMap&&(d.metalnessMap.value=c.metalnessMap,n(c.metalnessMap,d.metalnessMapTransform)),d.roughness.value=c.roughness,c.roughnessMap&&(d.roughnessMap.value=c.roughnessMap,n(c.roughnessMap,d.roughnessMapTransform)),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)}function _(d,c,m){d.ior.value=c.ior,c.diffuseRoughness>0&&(d.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=c.diffuseRoughnessMap,n(c.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),c.sheen>0&&(d.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),d.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(d.sheenColorMap.value=c.sheenColorMap,n(c.sheenColorMap,d.sheenColorMapTransform)),c.sheenRoughnessMap&&(d.sheenRoughnessMap.value=c.sheenRoughnessMap,n(c.sheenRoughnessMap,d.sheenRoughnessMapTransform))),c.clearcoat>0&&(d.clearcoat.value=c.clearcoat,d.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(d.clearcoatMap.value=c.clearcoatMap,n(c.clearcoatMap,d.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,n(c.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(d.clearcoatNormalMap.value=c.clearcoatNormalMap,n(c.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===On&&d.clearcoatNormalScale.value.negate())),c.dispersion>0&&(d.dispersion.value=c.dispersion),c.retroreflectivity>0&&(d.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(d.iridescence.value=c.iridescence,d.iridescenceIOR.value=c.iridescenceIOR,d.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(d.iridescenceMap.value=c.iridescenceMap,n(c.iridescenceMap,d.iridescenceMapTransform)),c.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=c.iridescenceThicknessMap,n(c.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),c.transmission>0&&(d.transmission.value=c.transmission,d.transmissionSamplerMap.value=m.texture,d.transmissionSamplerSize.value.set(m.width,m.height),c.transmissionMap&&(d.transmissionMap.value=c.transmissionMap,n(c.transmissionMap,d.transmissionMapTransform)),d.thickness.value=c.thickness,c.thicknessMap&&(d.thicknessMap.value=c.thicknessMap,n(c.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=c.attenuationDistance,d.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(d.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(d.anisotropyMap.value=c.anisotropyMap,n(c.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=c.specularIntensity,d.specularColor.value.copy(c.specularColor),c.specularColorMap&&(d.specularColorMap.value=c.specularColorMap,n(c.specularColorMap,d.specularColorMapTransform)),c.specularIntensityMap&&(d.specularIntensityMap.value=c.specularIntensityMap,n(c.specularIntensityMap,d.specularIntensityMapTransform))}function v(d,c){c.matcap&&(d.matcap.value=c.matcap)}function x(d,c){const m=e.get(c).light;d.referencePosition.value.setFromMatrixPosition(m.matrixWorld),d.nearDistance.value=m.shadow.camera.near,d.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ZA(t,e,n,i){let r={},s={};function o(m,S){const M=S.program;i.uniformBlockBinding(m,M,r[m.id])}function a(m,S){let M=r[m.id];M===void 0&&(v(m),M=l(m),r[m.id]=M,m.addEventListener("dispose",d));const T=S.program;i.updateUBOMapping(m,T);const w=e.render.frame;s[m.id]!==w&&(u(m),s[m.id]=w)}function l(m){const S=t.createBuffer(),M=m.__size,T=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,M,T),t.bindBuffer(t.UNIFORM_BUFFER,null),S}function u(m){const S=r[m.id],M=m.uniforms,T=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let w=0,g=M.length;w<g;w++){const y=M[w];if(Array.isArray(y))for(let b=0,C=y.length;b<C;b++)f(y[b],w,b,T);else f(y,w,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(m,S,M,T){if(h(m,S,M,T)===!0){const w=m.__offset,g=m.value;if(Array.isArray(g)){let y=0;for(let b=0;b<g.length;b++){const C=g[b],P=x(C,!0);p(C,m.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,m.__data)}}function p(m,S,M){typeof m=="number"||typeof m=="boolean"?S[M]=m:m.isMatrix3?(S[M]=m.elements[0],S[M+1]=m.elements[1],S[M+2]=m.elements[2],S[M+3]=0,S[M+4]=m.elements[3],S[M+5]=m.elements[4],S[M+6]=m.elements[5],S[M+7]=0,S[M+8]=m.elements[6],S[M+9]=m.elements[7],S[M+10]=m.elements[8],S[M+11]=0):ArrayBuffer.isView(m)?S.set(m.subarray(0,S.length-M),M):m.toArray(S,M)}function h(m,S,M,T){const w=m.value,g=S+"_"+M;if(Array.isArray(w)){T[g]===void 0&&(T[g]=[]);const y=T[g];let b=!1;for(let C=0;C<w.length;C++)_(w[C],y,C)===!0&&(b=!0);return b}return _(w,T,g)}function _(m,S,M){if(S[M]===void 0)return typeof m=="number"||typeof m=="boolean"?S[M]=m:ArrayBuffer.isView(m)?S[M]=m.slice():S[M]=m.clone(),!0;{const T=S[M];if(typeof m=="number"||typeof m=="boolean"){if(T!==m)return S[M]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(T.equals(m)===!1)return T.copy(m),!0}}return!1}function v(m){const S=m.uniforms;let M=0;const T=16;for(let g=0,y=S.length;g<y;g++){const b=Array.isArray(S[g])?S[g]:[S[g]];for(let C=0,P=b.length;C<P;C++){const N=b[C],F=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(S[g])||Array.isArray(N.value);let V=M;for(let z=0,G=F.length;z<G;z++){const B=F[z],Y=x(B,L),Q=M%T,ve=Q%Y.boundary,De=Q+ve;M+=ve,De!==0&&T-De<Y.storage&&(M+=T-De),z===0&&(V=M),M+=Y.storage}const J=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new J((M-V)/Float32Array.BYTES_PER_ELEMENT),N.__offset=V}}const w=M%T;return w>0&&(M+=T-w),m.__size=M,m.__cache={},this}function x(m,S){const M={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(M.boundary=4,M.storage=4):m.isVector2?(M.boundary=8,M.storage=8):m.isVector3||m.isColor?(M.boundary=16,M.storage=12):m.isVector4?(M.boundary=16,M.storage=16):m.isMatrix3?(M.boundary=16,M.storage=48):m.isMatrix4?(M.boundary=16,M.storage=64):m.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(M.boundary=16,M.storage=m.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",m),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(m){const S=m.target;S.removeEventListener("dispose",d),t.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function c(){for(const m in r)t.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:c}}const JA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yi=null;function QA(){return yi===null&&(yi=new tp(JA,16,16,cs,Ii),yi.name="DFG_LUT",yi.minFilter=In,yi.magFilter=In,yi.wrapS=Ki,yi.wrapT=Ki,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}class jA{constructor(e={}){const{canvas:n=_y(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:_=Vn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;const x=_,d=new Set([Jh,Zh,Kh]),c=new Set([Vn,Ni,wa,lo,qh,$h]),m=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let T=null,w=null;const g=[],y=[];let b=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let P=!1,N=null,F=null,L=null,V=null;this._outputColorSpace=En;let J=0,z=0,G=null,B=-1,Y=null;const Q=new Ct,ve=new Ct;let De=null;const $=new Xe(0);let oe=0,he=n.width,ge=n.height,pe=1,Ue=null,tt=null;const be=new Ct(0,0,he,ge),Ye=new Ct(0,0,he,ge);let Be=!1;const ke=new Aa,Mt=new ip;let pt=!1,qe=!1;const Ve=new gt,rn=new H,wt=new Ct,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ut=!1;function qt(){return G===null?pe:1}let k=i;function Qt(A,U){return n.getContext(A,U)}let Je,ot,xe,ut,j,ue,R,E,O,ie,te,ce,fe,K,re,de,I,se,ne,D,W,Z,ae;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Wh}`),n.addEventListener("webglcontextlost",Re,!1),n.addEventListener("webglcontextrestored",Oe,!1),n.addEventListener("webglcontextcreationerror",Me,!1),k===null){const U="webgl2";if(k=Qt(U,A),k===null)throw Qt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Se()}catch(A){throw n.removeEventListener("webglcontextlost",Re,!1),n.removeEventListener("webglcontextrestored",Oe,!1),n.removeEventListener("webglcontextcreationerror",Me,!1),lt("WebGLRenderer: "+A.message),A}function Se(){Je=new nT(k),Je.init(),W=new VA(k,Je),ot=new Xw(k,Je,e,W),xe=new HA(k,Je),ot.reversedDepthBuffer&&h&&xe.buffers.depth.setReversed(!0),F=k.createFramebuffer(),L=k.createFramebuffer(),V=k.createFramebuffer(),ut=new sT(k),j=new RA,ue=new GA(k,Je,xe,j,ot,W,ut),R=new tT(C),E=new a1(k),Z=new Vw(k,E),O=new iT(k,E,ut,Z),ie=new aT(k,O,E,Z,ut),se=new oT(k,ot,ue),re=new Yw(j),te=new AA(C,R,Je,ot,Z,re),ce=new KA(C,j),fe=new bA,K=new UA(Je),I=new Gw(C,R,xe,ie,v,l),de=new zA(C,ie,ot),ae=new ZA(k,ut,ot,xe),ne=new Ww(k,Je,ut),D=new rT(k,Je,ut),ut.programs=te.programs,C.capabilities=ot,C.extensions=Je,C.properties=j,C.renderLists=fe,C.shadowMap=de,C.state=xe,C.info=ut}x!==Vn&&(b=new uT(x,n.width,n.height,a,r,s));const le=new qA(C,k);this.xr=le,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const A=Je.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Je.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(A){A!==void 0&&(pe=A,this.setSize(he,ge,!1))},this.getSize=function(A){return A.set(he,ge)},this.setSize=function(A,U,ee=!0){if(le.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}he=A,ge=U,n.width=Math.floor(A*pe),n.height=Math.floor(U*pe),ee===!0&&(n.style.width=A+"px",n.style.height=U+"px"),b!==null&&b.setSize(n.width,n.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(he*pe,ge*pe).floor()},this.setDrawingBufferSize=function(A,U,ee){he=A,ge=U,pe=ee,n.width=Math.floor(A*ee),n.height=Math.floor(U*ee),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(x===Vn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Q)},this.getViewport=function(A){return A.copy(be)},this.setViewport=function(A,U,ee,X){A.isVector4?be.set(A.x,A.y,A.z,A.w):be.set(A,U,ee,X),xe.viewport(Q.copy(be).multiplyScalar(qt()).round())},this.getScissor=function(A){return A.copy(Ye)},this.setScissor=function(A,U,ee,X){A.isVector4?Ye.set(A.x,A.y,A.z,A.w):Ye.set(A,U,ee,X),xe.scissor(ve.copy(Ye).multiplyScalar(qt()).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(A){xe.setScissorTest(Be=A)},this.setOpaqueSort=function(A){Ue=A},this.setTransparentSort=function(A){tt=A},this.getClearColor=function(A){return A.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,ee=!0){let X=0;if(A){let q=!1;if(G!==null){const Ee=G.texture.format;q=d.has(Ee)}if(q){const Ee=G.texture.type,Pe=c.has(Ee),ye=I.getClearColor(),Ae=I.getClearAlpha(),Fe=ye.r,We=ye.g,je=ye.b;Pe?(m[0]=Fe,m[1]=We,m[2]=je,m[3]=Ae,k.clearBufferuiv(k.COLOR,0,m)):(S[0]=Fe,S[1]=We,S[2]=je,S[3]=Ae,k.clearBufferiv(k.COLOR,0,S))}else X|=k.COLOR_BUFFER_BIT}U&&(X|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){n.removeEventListener("webglcontextlost",Re,!1),n.removeEventListener("webglcontextrestored",Oe,!1),n.removeEventListener("webglcontextcreationerror",Me,!1),I.dispose(),fe.dispose(),K.dispose(),ue.dispose(),j.dispose(),R.dispose(),ie.dispose(),O.dispose(),Z.dispose(),ae.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",vn),le.removeEventListener("sessionend",Zn),sn.stop()};function Re(A){A.preventDefault(),Bm("WebGLRenderer: Context Lost."),P=!0}function Oe(){Bm("WebGLRenderer: Context Restored."),P=!1;const A=ut.autoReset,U=de.enabled,ee=de.autoUpdate,X=de.needsUpdate,q=de.type;Se(),ut.autoReset=A,de.enabled=U,de.autoUpdate=ee,de.needsUpdate=X,de.type=q}function Me(A){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function He(A){const U=A.target;U.removeEventListener("dispose",He),Qe(U)}function Qe(A){Ft(A),j.remove(A)}function Ft(A){const U=j.get(A).programs;U!==void 0&&(U.forEach(function(ee){te.releaseProgram(ee)}),A.isShaderMaterial&&te.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,ee,X,q,Ee){U===null&&(U=Ht);const Pe=q.isMesh&&q.matrixWorld.determinantAffine()<0,ye=ax(A,U,ee,X,q);xe.setMaterial(X,Pe);let Ae=ee.index,Fe=1;if(X.wireframe===!0){if(Ae=O.getWireframeAttribute(ee),Ae===void 0)return;Fe=2}const We=ee.drawRange,je=ee.attributes.position;let Le=We.start*Fe,et=(We.start+We.count)*Fe;Ee!==null&&(Le=Math.max(Le,Ee.start*Fe),et=Math.min(et,(Ee.start+Ee.count)*Fe)),Ae!==null?(Le=Math.max(Le,0),et=Math.min(et,Ae.count)):je!=null&&(Le=Math.max(Le,0),et=Math.min(et,je.count));const Ot=et-Le;if(Ot<0||Ot===1/0)return;Z.setup(q,X,ye,ee,Ae);let vt,mt=ne;if(Ae!==null&&(vt=E.get(Ae),mt=D,mt.setIndex(vt)),q.isMesh)X.wireframe===!0?(xe.setLineWidth(X.wireframeLinewidth*qt()),mt.setMode(k.LINES)):mt.setMode(k.TRIANGLES);else if(q.isLine){let on=X.linewidth;on===void 0&&(on=1),xe.setLineWidth(on*qt()),q.isLineSegments?mt.setMode(k.LINES):q.isLineLoop?mt.setMode(k.LINE_LOOP):mt.setMode(k.LINE_STRIP)}else q.isPoints?mt.setMode(k.POINTS):q.isSprite&&mt.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))mt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const on=q._multiDrawStarts,Ne=q._multiDrawCounts,_n=q._multiDrawCount,at=Ae?E.get(Ae).bytesPerElement:1,kr=j.get(X).currentProgram.getUniforms();for(let an=0;an<_n;an++)kr.setValue(k,"_gl_DrawID",an),mt.render(on[an]/at,Ne[an])}else if(q.isInstancedMesh)mt.renderInstances(Le,Ot,q.count);else if(ee.isInstancedBufferGeometry){const on=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ne=Math.min(ee.instanceCount,on);mt.renderInstances(Le,Ot,Ne)}else mt.render(Le,Ot)};function bn(A,U,ee,X){N!==null&&A.isNodeMaterial&&N.setObject(X,A),pt===!0&&re.setState(A,ee,!1),A.transparent===!0&&A.side===Xi&&A.forceSinglePass===!1?(A.side=On,A.needsUpdate=!0,So(A,U,X),A.side=us,A.needsUpdate=!0,So(A,U,X),A.side=Xi):So(A,U,X)}this.compile=function(A,U,ee=null){ee===null&&(ee=A),N!==null&&N.renderStart(A,U,ee),w=K.get(ee),w.init(U),y.push(w),ee.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),A!==ee&&A.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),qe=this.localClippingEnabled,pt=re.init(this.clippingPlanes,qe),pt===!0&&re.setGlobalState(this.clippingPlanes,U),N!==null&&de.render(w.state.shadowsArray,ee,U);const X=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Ee=q.material;if(Ee)if(Array.isArray(Ee))for(let Pe=0;Pe<Ee.length;Pe++){const ye=Ee[Pe];bn(ye,ee,U,q),X.add(ye)}else bn(Ee,ee,U,q),X.add(Ee)}),w=y.pop(),N!==null&&N.renderEnd(),X},this.compileAsync=function(A,U,ee=null){const X=this.compile(A,U,ee);return new Promise(q=>{function Ee(){if(X.forEach(function(Pe){const Ae=j.get(Pe).currentProgram;(Ae===void 0||Ae.isReady())&&X.delete(Pe)}),X.size===0){q(A);return}setTimeout(Ee,10)}Je.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let xi=null;function Di(A){xi&&xi(A)}function vn(){sn.stop()}function Zn(){sn.start()}const sn=new q_;sn.setAnimationLoop(Di),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(A){xi=A,le.setAnimationLoop(A),A===null?sn.stop():sn.start()},le.addEventListener("sessionstart",vn),le.addEventListener("sessionend",Zn),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(A,U);const ee=le.enabled===!0&&le.isPresenting===!0,X=b!==null&&(G===null||ee)&&b.begin(C,G);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(U),U=le.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,U,G),w=K.get(A,y.length),w.init(U),w.state.textureUnits=ue.getTextureUnits(),y.push(w),Ve.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Mt.setFromArrayCamera(U):ke.setFromProjectionMatrix(Ve,mi,U.reversedDepth),qe=this.localClippingEnabled,pt=re.init(this.clippingPlanes,qe),T=fe.get(A,g.length),T.init(),g.push(T),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const Pe=C.xr.getDepthSensingMesh();Pe!==null&&kn(Pe,U,-1/0,C.sortObjects)}kn(A,U,0,C.sortObjects),T.finish(),N!==null&&N.updateLights(w.state.lightsArray),C.sortObjects===!0&&T.sort(Ue,tt),Ut=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Ut&&I.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),pt===!0&&re.beginShadows();const q=w.state.shadowsArray;if(de.render(q,A,U),pt===!0&&re.endShadows(),(X&&b.hasRenderPass())===!1){const Pe=T.opaque,ye=T.transmissive;if(w.setupLights(),U.isArrayCamera){const Ae=U.cameras;if(ye.length>0)for(let Fe=0,We=Ae.length;Fe<We;Fe++){const je=Ae[Fe];gp(Pe,ye,A,je)}Ut&&I.render(A);for(let Fe=0,We=Ae.length;Fe<We;Fe++){const je=Ae[Fe];Ui(T,A,je,je.viewport)}}else ye.length>0&&gp(Pe,ye,A,U),Ut&&I.render(A),Ui(T,A,U)}G!==null&&z===0&&(ue.updateMultisampleRenderTarget(G),ue.updateRenderTargetMipmap(G)),X&&b.end(C),A.isScene===!0&&A.onAfterRender(C,A,U),Z.resetDefaultState(),B=-1,Y=null,y.pop(),y.length>0?(w=y[y.length-1],ue.setTextureUnits(w.state.textureUnits),pt===!0&&re.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,N!==null&&N.renderEnd()};function kn(A,U,ee,X){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const Pe=U.isArrayCamera?Mt:ke;if(!A.frustumCulled||A.intersectsFrustum(Pe)){X&&wt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ve);const ye=ie.update(A),Ae=A.material;Ae.visible&&T.push(A,ye,Ae,ee,wt.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){const Pe=U.isArrayCamera?Mt:ke;if(!A.frustumCulled||A.intersectsFrustum(Pe)){const ye=ie.update(A),Ae=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),wt.copy(A.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),wt.copy(ye.boundingSphere.center)),wt.applyMatrix4(A.matrixWorld).applyMatrix4(Ve)),Array.isArray(Ae)){const Fe=ye.groups;for(let We=0,je=Fe.length;We<je;We++){const Le=Fe[We],et=Ae[Le.materialIndex];et&&et.visible&&T.push(A,ye,et,ee,wt.z,Le,U)}}else Ae.visible&&T.push(A,ye,Ae,ee,wt.z,null,U)}}}const Ee=A.children;for(let Pe=0,ye=Ee.length;Pe<ye;Pe++)kn(Ee[Pe],U,ee,X)}function Ui(A,U,ee,X){const{opaque:q,transmissive:Ee,transparent:Pe}=A;w.setupLightsView(ee),pt===!0&&re.setGlobalState(C.clippingPlanes,ee),X&&xe.viewport(Q.copy(X)),q.length>0&&Fa(q,U,ee),Ee.length>0&&Fa(Ee,U,ee),Pe.length>0&&Fa(Pe,U,ee),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function gp(A,U,ee,X){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){const Le=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new Pi(1,1,{generateMipmaps:!0,type:Le?Ii:Vn,minFilter:Mr,samples:Math.max(4,ot.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const Ee=w.state.transmissionRenderTarget[X.id],Pe=X.viewport||Q;Ee.setSize(Pe.z*C.transmissionResolutionScale,Pe.w*C.transmissionResolutionScale);const ye=C.getRenderTarget(),Ae=C.getActiveCubeFace(),Fe=C.getActiveMipmapLevel();C.setRenderTarget(Ee),C.getClearColor($),oe=C.getClearAlpha(),oe<1&&C.setClearColor(16777215,.5),C.clear(),Ut&&I.render(ee);const We=C.toneMapping;C.toneMapping=Ji;const je=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),pt===!0&&re.setGlobalState(C.clippingPlanes,X),Fa(A,ee,X),ue.updateMultisampleRenderTarget(Ee),ue.updateRenderTargetMipmap(Ee),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let et=0,Ot=U.length;et<Ot;et++){const vt=U[et],{object:mt,geometry:on,material:Ne,group:_n}=vt;if(Ne.side===Xi&&mt.layers.test(X.layers)){const at=Ne.side;Ne.side=On,Ne.needsUpdate=!0,vp(mt,ee,X,on,Ne,_n),Ne.side=at,Ne.needsUpdate=!0,Le=!0}}Le===!0&&(ue.updateMultisampleRenderTarget(Ee),ue.updateRenderTargetMipmap(Ee))}C.setRenderTarget(ye,Ae,Fe),C.setClearColor($,oe),je!==void 0&&(X.viewport=je),C.toneMapping=We}function Fa(A,U,ee){const X=U.isScene===!0?U.overrideMaterial:null;for(let q=0,Ee=A.length;q<Ee;q++){const Pe=A[q],{object:ye,geometry:Ae,group:Fe}=Pe;let We=Pe.material;We.allowOverride===!0&&X!==null&&(We=X),ye.layers.test(ee.layers)&&vp(ye,U,ee,Ae,We,Fe)}}function vp(A,U,ee,X,q,Ee){N!==null&&q.isNodeMaterial&&N.setObject(A,q),A.onBeforeRender(C,U,ee,X,q,Ee),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(C,U,ee,X,A,Ee),q.transparent===!0&&q.side===Xi&&q.forceSinglePass===!1?(q.side=On,q.needsUpdate=!0,C.renderBufferDirect(ee,U,X,q,A,Ee),q.side=us,q.needsUpdate=!0,C.renderBufferDirect(ee,U,X,q,A,Ee),q.side=Xi):C.renderBufferDirect(ee,U,X,q,A,Ee),A.onAfterRender(C,U,ee,X,q,Ee)}function _p(A){let U=0;for(const ee of A)ee.texture!==null&&U++;return U}function So(A,U,ee){U.isScene!==!0&&(U=Ht);const X=j.get(A),q=w.state.lights,Ee=w.state.shadowsArray,Pe=q.state.version,ye=te.getParameters(A,q.state,Ee,U,ee,w.state.lightProbeGridArray),Ae=te.getProgramCacheKey(ye);let Fe=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,X.fog=U.fog;const We=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=R.get(A.envMap||X.environment,We),X.envMapRotation=X.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Fe===void 0&&(A.addEventListener("dispose",He),Fe=new Map,X.programs=Fe,X.programVariants=new Map);let je=Fe.get(Ae);if(je!==void 0){if(X.currentProgram===je&&X.lightsStateVersion===Pe)return Sp(A,ye),je}else ye.uniforms=te.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,ee,ye),A.onBeforeCompile(ye,C),je=te.acquireProgram(ye,Ae),Fe.set(Ae,je),X.uniforms=ye.uniforms;const Le=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Le.clippingPlanes=re.uniform),Sp(A,ye),X.needsLights=ux(A),X.lightsStateVersion=Pe,X.needsLights&&(Le.ambientLightColor.value=q.state.ambient,Le.lightProbe.value=q.state.probe,Le.sunLights.value=q.state.sun,Le.sunLightShadows.value=q.state.sunShadow,Le.directionalLights.value=q.state.directional,Le.directionalLightShadows.value=q.state.directionalShadow,Le.spotLights.value=q.state.spot,Le.spotLightShadows.value=q.state.spotShadow,Le.rectAreaLights.value=q.state.rectArea,Le.ltc_1.value=q.state.rectAreaLTC1,Le.ltc_2.value=q.state.rectAreaLTC2,Le.pointLights.value=q.state.point,Le.pointLightShadows.value=q.state.pointShadow,Le.hemisphereLights.value=q.state.hemi,Le.sunShadowMatrix.value=q.state.sunShadowMatrix,Le.sunShadowCascade.value=q.state.sunShadowCascade,Le.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Le.spotLightMatrix.value=q.state.spotLightMatrix,Le.spotLightMap.value=q.state.spotLightMap,Le.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=_p(w.state.lightProbeGridArray),X.currentProgram=je,X.uniformsList=null,je}function ox(A,U,ee,X,q){const Ee=j.get(A),Pe=Ee.currentProgram.id+","+X+","+q;let ye=Ee.programVariants.get(Pe);return ye===void 0?(ye=So(A,U,ee),Ee.programVariants.set(Pe,ye)):(Ee.currentProgram=ye,Ee.uniformsList=null,Ee.outputColorSpace=X,Ee.toneMapping=q),ye}function xp(A){if(A.uniformsList===null){const U=A.currentProgram.getUniforms();A.uniformsList=Ql.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Sp(A,U){const ee=j.get(A);ee.outputColorSpace=U.outputColorSpace,ee.batching=U.batching,ee.batchingColor=U.batchingColor,ee.instancing=U.instancing,ee.instancingColor=U.instancingColor,ee.instancingMorph=U.instancingMorph,ee.skinning=U.skinning,ee.morphTargets=U.morphTargets,ee.morphNormals=U.morphNormals,ee.morphColors=U.morphColors,ee.morphTargetsCount=U.morphTargetsCount,ee.numClippingPlanes=U.numClippingPlanes,ee.numIntersection=U.numClipIntersection,ee.vertexAlphas=U.vertexAlphas,ee.vertexTangents=U.vertexTangents,ee.toneMapping=U.toneMapping}function ax(A,U,ee,X,q){U.isScene!==!0&&(U=Ht),ue.resetTextureUnits();const Ee=U.fog,Pe=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?U.environment:null,ye=G===null?C.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:nt.workingColorSpace,Ae=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Fe=R.get(X.envMap||Pe,Ae),We=X.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,je=!!ee.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Le=!!ee.morphAttributes.position,et=!!ee.morphAttributes.normal,Ot=!!ee.morphAttributes.color;let vt=Ji;X.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(vt=C.toneMapping);const mt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,on=mt!==void 0?mt.length:0,Ne=j.get(X),_n=w.state.lights;if(pt===!0&&(qe===!0||A!==Y)){const At=A===Y&&X.id===B;re.setState(X,A,At)}let at=!1,kr=!1;X.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==_n.state.version||q.isBatchedMesh&&Ne.batching===!1||!q.isBatchedMesh&&Ne.batching===!0||q.isBatchedMesh&&Ne.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ne.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ne.instancing===!1||!q.isInstancedMesh&&Ne.instancing===!0||q.isSkinnedMesh&&Ne.skinning===!1||!q.isSkinnedMesh&&Ne.skinning===!0||q.isInstancedMesh&&Ne.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ne.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ne.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ne.instancingMorph===!1&&q.morphTexture!==null||Ne.envMap!==Fe||X.fog===!0&&Ne.fog!==Ee||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==re.numPlanes||Ne.numIntersection!==re.numIntersection)||Ne.vertexAlphas!==We||Ne.vertexTangents!==je||Ne.morphTargets!==Le||Ne.morphNormals!==et||Ne.morphColors!==Ot||Ne.morphTargetsCount!==on||Ne.numLightProbeGrids!==_p(w.state.lightProbeGridArray)?at=!0:(Ne.outputColorSpace!==ye||Ne.toneMapping!==vt)&&(kr=!0):(at=!0,Ne.__version=X.version);let an=Ne.currentProgram;(at===!0||kr===!0)&&(an=kr===!0?ox(X,U,q,ye,vt):So(X,U,q),N&&X.isNodeMaterial&&N.onUpdateProgram(X,an,Ne));let Oa=!1,sr=!1,Br=!1;const rt=an.getUniforms(),jt=Ne.uniforms;if(xe.useProgram(an.program)&&(Oa=!0,sr=!0,Br=!0),X.id!==B&&(B=X.id,sr=!0),Oa||Y!==A){xe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),rt.setValue(k,"projectionMatrix",A.projectionMatrix),rt.setValue(k,"viewMatrix",A.matrixWorldInverse);const $t=rt.map.cameraPosition;$t!==void 0&&$t.setValue(k,rn.setFromMatrixPosition(A.matrixWorld)),ot.logarithmicDepthBuffer&&rt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&rt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,sr=!0,Br=!0)}if(Ne.needsLights&&(_n.state.sunShadowMap.length>0&&rt.setValue(k,"sunShadowMap",_n.state.sunShadowMap,ue),_n.state.directionalShadowMap.length>0&&rt.setValue(k,"directionalShadowMap",_n.state.directionalShadowMap,ue),_n.state.spotShadowMap.length>0&&rt.setValue(k,"spotShadowMap",_n.state.spotShadowMap,ue),_n.state.pointShadowMap.length>0&&rt.setValue(k,"pointShadowMap",_n.state.pointShadowMap,ue)),q.isSkinnedMesh){rt.setOptional(k,q,"bindMatrix"),rt.setOptional(k,q,"bindMatrixInverse");const At=q.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),rt.setValue(k,"boneTexture",At.boneTexture,ue))}q.isBatchedMesh&&(rt.setOptional(k,q,"batchingTexture"),rt.setValue(k,"batchingTexture",q._matricesTexture,ue),rt.setOptional(k,q,"batchingIdTexture"),rt.setValue(k,"batchingIdTexture",q._indirectTexture,ue),rt.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&rt.setValue(k,"batchingColorTexture",q._colorsTexture,ue));const si=ee.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&se.update(q,ee,an),(sr||Ne.receiveShadow!==q.receiveShadow)&&(Ne.receiveShadow=q.receiveShadow,rt.setValue(k,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&U.environment!==null&&(jt.envMapIntensity.value=U.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=QA()),sr){if(rt.setValue(k,"toneMappingExposure",C.toneMappingExposure),Ne.needsLights&&lx(jt,Br),Ee&&X.fog===!0&&ce.refreshFogUniforms(jt,Ee),ce.refreshMaterialUniforms(jt,X,pe,ge,w.state.transmissionRenderTarget[A.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const At=M;let $t=0;for(const Fi of w.state.lightProbeGridArray)Fi.texture!==null&&(At.textures[$t]=Fi.texture,At.min[$t]=Fi.boundingBox.min,At.max[$t]=Fi.boundingBox.max,At.resolution[$t]=Fi.resolution,$t++);for(const Fi in At)At[Fi].length=$t;jt.probesSH.value=At.textures,jt.probesMin.value=At.min,jt.probesMax.value=At.max,jt.probesResolution.value=At.resolution}Ql.upload(k,xp(Ne),jt,ue)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ql.upload(k,xp(Ne),jt,ue),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&rt.setValue(k,"center",q.center),rt.setValue(k,"modelViewMatrix",q.modelViewMatrix),rt.setValue(k,"normalMatrix",q.normalMatrix),rt.setValue(k,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){const At=X.uniformsGroups;for(let $t=0,Fi=At.length;$t<Fi;$t++){const yp=At[$t];ae.update(yp,an),ae.bind(yp,an)}}return an}function lx(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function ux(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,U,ee){const X=j.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),j.get(A.texture).__webglTexture=U,j.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:ee,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){const ee=j.get(A);ee.__webglFramebuffer=U,ee.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,ee=0){G=A,J=U,z=ee;let X=null,q=!1,Ee=!1;if(A){const ye=j.get(A);if(ye.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(k.FRAMEBUFFER,ye.__webglFramebuffer),Q.copy(A.viewport),ve.copy(A.scissor),De=A.scissorTest,xe.viewport(Q),xe.scissor(ve),xe.setScissorTest(De),B=-1;return}else if(ye.__webglFramebuffer===void 0)ue.setupRenderTarget(A);else if(ye.__hasExternalTextures)ue.rebindTextures(A,j.get(A.texture).__webglTexture,j.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const We=A.depthTexture;if(ye.__boundDepthTexture!==We){if(We!==null&&j.has(We)&&(A.width!==We.image.width||A.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(A)}}const Ae=A.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Ee=!0);const Fe=j.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Fe[U])?X=Fe[U][ee]:X=Fe[U],q=!0):A.samples>0&&ue.useMultisampledRTT(A)===!1?X=j.get(A).__webglMultisampledFramebuffer:Array.isArray(Fe)?X=Fe[ee]:X=Fe,Q.copy(A.viewport),ve.copy(A.scissor),De=A.scissorTest}else Q.copy(be).multiplyScalar(pe).floor(),ve.copy(Ye).multiplyScalar(pe).floor(),De=Be;if(ee!==0&&(X=F),xe.bindFramebuffer(k.FRAMEBUFFER,X)&&xe.drawBuffers(A,X),xe.viewport(Q),xe.scissor(ve),xe.setScissorTest(De),q){const ye=j.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,ye.__webglTexture,ee)}else if(Ee){const ye=U;for(let Ae=0;Ae<A.textures.length;Ae++){const Fe=j.get(A.textures[Ae]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ae,Fe.__webglTexture,ee,ye)}}else if(A!==null&&ee!==0){const ye=j.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ye.__webglTexture,ee)}B=-1};function Mp(A){const U=j.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=ot.textureFormatReadable(A.format),U.__typeReadable=ot.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,ee,X,q,Ee,Pe,ye=0){if(!(A&&A.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=j.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){xe.bindFramebuffer(k.FRAMEBUFFER,Ae);try{const Fe=A.textures[ye],We=Fe.format,je=Fe.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ye);const Le=Mp(Fe);if(Le.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-X&&ee>=0&&ee<=A.height-q&&k.readPixels(U,ee,X,q,W.convert(We),W.convert(je),Ee)}finally{const Fe=G!==null?j.get(G).__webglFramebuffer:null;xe.bindFramebuffer(k.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,U,ee,X,q,Ee,Pe,ye=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=j.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(U>=0&&U<=A.width-X&&ee>=0&&ee<=A.height-q){xe.bindFramebuffer(k.FRAMEBUFFER,Ae);const Fe=A.textures[ye],We=Fe.format,je=Fe.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ye);const Le=Mp(Fe);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,et),k.bufferData(k.PIXEL_PACK_BUFFER,Ee.byteLength,k.STREAM_READ),k.readPixels(U,ee,X,q,W.convert(We),W.convert(je),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const Ot=G!==null?j.get(G).__webglFramebuffer:null;xe.bindFramebuffer(k.FRAMEBUFFER,Ot);const vt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await xy(k,vt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,et),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ee),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(et),k.deleteSync(vt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,ee=0){const X=Math.pow(2,-ee),q=Math.floor(A.image.width*X),Ee=Math.floor(A.image.height*X),Pe=U!==null?U.x:0,ye=U!==null?U.y:0;ue.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,ee,0,0,Pe,ye,q,Ee),xe.unbindTexture()},this.copyTextureToTexture=function(A,U,ee=null,X=null,q=0,Ee=0){let Pe,ye,Ae,Fe,We,je,Le,et,Ot;const vt=A.isCompressedTexture?A.mipmaps[Ee]:A.image;if(ee!==null)Pe=ee.max.x-ee.min.x,ye=ee.max.y-ee.min.y,Ae=ee.isBox3?ee.max.z-ee.min.z:1,Fe=ee.min.x,We=ee.min.y,je=ee.isBox3?ee.min.z:0;else{const rt=Math.pow(2,-q);Pe=Math.floor(vt.width*rt),ye=Math.floor(vt.height*rt),A.isDataArrayTexture?Ae=vt.depth:A.isData3DTexture?Ae=Math.floor(vt.depth*rt):Ae=1,Fe=0,We=0,je=0}X!==null?(Le=X.x,et=X.y,Ot=X.z):(Le=0,et=0,Ot=0);const mt=W.convert(U.format),on=W.convert(U.type);let Ne;U.isData3DTexture?(ue.setTexture3D(U,0),Ne=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ue.setTexture2DArray(U,0),Ne=k.TEXTURE_2D_ARRAY):(ue.setTexture2D(U,0),Ne=k.TEXTURE_2D),xe.activeTexture(k.TEXTURE0),xe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),xe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),xe.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);const _n=xe.getParameter(k.UNPACK_ROW_LENGTH),at=xe.getParameter(k.UNPACK_IMAGE_HEIGHT),kr=xe.getParameter(k.UNPACK_SKIP_PIXELS),an=xe.getParameter(k.UNPACK_SKIP_ROWS),Oa=xe.getParameter(k.UNPACK_SKIP_IMAGES);xe.pixelStorei(k.UNPACK_ROW_LENGTH,vt.width),xe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,vt.height),xe.pixelStorei(k.UNPACK_SKIP_PIXELS,Fe),xe.pixelStorei(k.UNPACK_SKIP_ROWS,We),xe.pixelStorei(k.UNPACK_SKIP_IMAGES,je);const sr=A.isDataArrayTexture||A.isData3DTexture,Br=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){const rt=j.get(A),jt=j.get(U),si=j.get(rt.__renderTarget),At=j.get(jt.__renderTarget);xe.bindFramebuffer(k.READ_FRAMEBUFFER,si.__webglFramebuffer),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let $t=0;$t<Ae;$t++)sr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,j.get(A).__webglTexture,q,je+$t),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,j.get(U).__webglTexture,Ee,Ot+$t)),k.blitFramebuffer(Fe,We,Fe+Pe,We+ye,Le,et,Le+Pe,et+ye,k.DEPTH_BUFFER_BIT,k.NEAREST);xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||j.has(A)){const rt=j.get(A),jt=j.get(U);xe.bindFramebuffer(k.READ_FRAMEBUFFER,L),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,V);for(let si=0;si<Ae;si++)sr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,rt.__webglTexture,q,je+si):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,rt.__webglTexture,q),Br?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,jt.__webglTexture,Ee,Ot+si):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,jt.__webglTexture,Ee),q!==0?k.blitFramebuffer(Fe,We,Fe+Pe,We+ye,Le,et,Le+Pe,et+ye,k.COLOR_BUFFER_BIT,k.NEAREST):Br?k.copyTexSubImage3D(Ne,Ee,Le,et,Ot+si,Fe,We,Pe,ye):k.copyTexSubImage2D(Ne,Ee,Le,et,Fe,We,Pe,ye);xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Br?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Ne,Ee,Le,et,Ot,Pe,ye,Ae,mt,on,vt.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Ne,Ee,Le,et,Ot,Pe,ye,Ae,mt,vt.data):k.texSubImage3D(Ne,Ee,Le,et,Ot,Pe,ye,Ae,mt,on,vt):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ee,Le,et,Pe,ye,mt,on,vt.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ee,Le,et,vt.width,vt.height,mt,vt.data):k.texSubImage2D(k.TEXTURE_2D,Ee,Le,et,Pe,ye,mt,on,vt);xe.pixelStorei(k.UNPACK_ROW_LENGTH,_n),xe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,at),xe.pixelStorei(k.UNPACK_SKIP_PIXELS,kr),xe.pixelStorei(k.UNPACK_SKIP_ROWS,an),xe.pixelStorei(k.UNPACK_SKIP_IMAGES,Oa),Ee===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&k.generateMipmap(Ne),xe.unbindTexture()},this.initRenderTarget=function(A){j.get(A).__webglFramebuffer===void 0&&ue.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ue.setTextureCube(A,0):A.isData3DTexture?ue.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ue.setTexture2DArray(A,0):ue.setTexture2D(A,0),xe.unbindTexture()},this.resetState=function(){J=0,z=0,G=null,xe.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),n.unpackColorSpace=nt._getUnpackColorSpace()}}const _t=t=>220*Math.pow(2,t/12),wl=[-21,-14,-21,-14,-19,-14,-16,-14,-21,-14,-12,-16,-19,-14,-21,-21],eR=[[3,7,10],[3,7,10],[2,5,10],[2,5,10],[3,7,10],[5,8,12],[2,5,10],[3,7,10]],$r=-99,tR=[15,14,15,19,$r,15,12,$r,14,12,14,17,$r,14,10,$r,15,14,15,19,20,19,17,15,14,17,14,10,15,$r,15,$r];function nR(t){const{ctx:e,out:n}=t.audio,i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=5,i.connect(n);const r=e.createGain();r.gain.value=0,r.connect(i);const s=e.createBuffer(1,e.sampleRate,e.sampleRate),o=s.getChannelData(0);for(let v=0;v<o.length;v+=1)o[v]=Math.random()*2-1;const a=(v,x,d,c,m,S,M,T=.008)=>{const w=e.createOscillator(),g=e.createGain();w.type=x,w.frequency.setValueAtTime(d,m),w.frequency.exponentialRampToValueAtTime(Math.max(20,c),m+S),g.gain.setValueAtTime(1e-4,m),g.gain.exponentialRampToValueAtTime(M,m+T),g.gain.exponentialRampToValueAtTime(1e-4,m+S),w.connect(g).connect(v),w.start(m),w.stop(m+S+.02)},l=(v,x,d,c,m,S)=>{const M=e.createBufferSource(),T=e.createBiquadFilter(),w=e.createGain();M.buffer=s,M.loop=!0,T.type="bandpass",T.Q.value=d,T.frequency.setValueAtTime(v,c),T.frequency.exponentialRampToValueAtTime(x,c+m),w.gain.setValueAtTime(S,c),w.gain.exponentialRampToValueAtTime(1e-4,c+m),M.connect(T).connect(w).connect(i),M.start(c,Math.random()*.5),M.stop(c+m+.02)},u=(v,x,d,c)=>{const m=e.createGain();m.gain.setValueAtTime(1e-4,v),m.gain.exponentialRampToValueAtTime(c,v+.018),m.gain.setValueAtTime(c,v+d*.55),m.gain.exponentialRampToValueAtTime(1e-4,v+d);for(const M of[0,14]){const T=e.createOscillator();T.type="sawtooth",T.detune.value=M,T.frequency.setValueAtTime(x*.72,v),T.frequency.exponentialRampToValueAtTime(x*1.32,v+.05),T.frequency.setValueAtTime(x*1.32,v+.07),T.frequency.exponentialRampToValueAtTime(x*.86,v+d),T.connect(m),T.start(v),T.stop(v+d+.02)}const S=[[720,4,1.5],[1250,6,1.2],[2700,7,.5]];for(const[M,T,w]of S){const g=e.createBiquadFilter();g.type="bandpass",g.frequency.value=M,g.Q.value=T;const y=e.createGain();y.gain.value=w,m.connect(g).connect(y).connect(i)}};let f=0,p=0,h=1;const _=(v,x)=>{const d=f%32;if(d%2===0)a(r,"triangle",_t(wl[d/2%16]),_t(wl[d/2%16])*.985,v,x*1.5,.5,.015),a(r,"sawtooth",_t(wl[d/2%16]),_t(wl[d/2%16]),v,x*.9,.07,.02);else for(const m of eR[Math.floor(d/4)%8])a(r,"square",_t(m-12),_t(m-12),v,x*.6,.045);const c=tR[d];c!==$r&&a(r,"square",_t(c),_t(c),v,x*.85,.075,.012),f+=1};return{honk(v){const x=e.currentTime,d=(285+Math.random()*60)*Math.pow(.84,v),c=.34+v*.07;u(x,d,c,.62),v>=2&&u(x,d*.5,c,.35),Math.random()<.35&&u(x+c*.7,d*1.12,.2,.45);for(let m=1;m<v;m+=1)u(x+m*.21,d*(1-m*.02),c*.8,.5*Math.pow(.55,m));v>=3&&a(i,"sine",90,38,x,.5,.55)},grab(v){const x=e.currentTime,d=10+Math.min(14,v)*1;a(i,"triangle",_t(d),_t(d+7),x,.11,.34),a(i,"square",_t(d+12),_t(d+12),x+.045,.07,.08),l(2400,900,1.4,x,.07,.16)},play(v){const x=e.currentTime;if(v==="scream")for(let d=0;d<2;d+=1){const c=520+Math.random()*420;a(i,"sawtooth",c,c*1.55,x+.06+d*.05,.16,.07),a(i,"triangle",c*1.55,c*.75,x+.2+d*.05,.38,.15)}else if(v==="empty")a(i,"triangle",240,170,x+.18,.14,.16);else if(v==="whistle")for(const d of[0,.2])a(i,"square",2150,2280,x+d,.15,.055),a(i,"square",2225,2330,x+d,.15,.055);else v==="windup"?a(i,"square",330,660,x,.3,.1):v==="swipe"?(l(500,2600,1.1,x,.2,.5),a(i,"sine",150,60,x+.1,.14,.45)):v==="hit"?(a(i,"sine",260,60,x,.22,.8),l(1500,300,.8,x,.16,.5),u(x+.05,430,.2,.5)):v==="bagged"?(a(i,"sine",200,45,x,.3,.8),[6,5,4,3].forEach((d,c)=>{a(i,"sawtooth",_t(d-12),_t(d-12)*(c===3?.86:.98),x+.18+c*.27,c===3?.75:.25,.2,.03)})):v==="hike"?([0,4,7,12].forEach((d,c)=>{a(i,"sawtooth",_t(d),_t(d),x+c*.07,c===3?.55:.12,.16,.01),a(i,"square",_t(d-12),_t(d-12),x+c*.07,c===3?.55:.12,.08,.01)}),l(9e3,5e3,.6,x+.21,.7,.28)):v==="land"?(a(i,"sine",140,40,x,.3,.7),l(800,200,.7,x,.25,.4)):v==="rank"?[12,16,19,24].forEach((d,c)=>a(i,"triangle",_t(d),_t(d),x+c*.06,.18,.2)):v==="tick"?a(i,"square",1250,1250,x,.045,.12):v==="win"?([3,7,10,15,10,15].forEach((d,c)=>{a(i,"sawtooth",_t(d),_t(d),x+c*.12,c===5?.7:.14,.15,.012),a(i,"square",_t(d-12),_t(d-12),x+c*.12,c===5?.7:.14,.09,.012)}),u(x+.95,320,.4,.55)):a(i,"sine",_t(15),_t(22),x,.12,.09)},update(v,x,d){if(e.state==="running"){if(r.gain.setTargetAtTime(x?.62:0,e.currentTime,x?.05:.2),x){const c=60/(232+d*84);for(p<e.currentTime-.2&&(p=e.currentTime+.05,f=0);p<e.currentTime+.12;)_(p,c),p+=c}if(h-=v,h<=0){h=1.2+Math.random()*3;const c=2300+Math.random()*1500;for(let m=0;m<2+Math.random()*3;m+=1)a(i,"sine",c,c*(1.15+Math.random()*.2),e.currentTime+m*.11,.08,.035)}}}}}const iR={count:22,color:16777215,speed:4.5,lift:5,size:.2,life:1.5,fall:5},L0={count:7,color:15778426,speed:2.4,lift:3,size:.1,life:.5,fall:12},N0={count:2,color:15128238,speed:.7,lift:1,size:.15,life:.4,fall:1},I0={count:3,color:14677759,speed:1.6,lift:2.6,size:.13,life:.45,fall:9},ef={count:26,color:16760906,speed:6,lift:7,size:.18,life:1.4,fall:7},rR={count:14,color:15128238,speed:4,lift:2,size:.22,life:.6,fall:4},dr={honk:16773544,grab:16760906,hit:16726832,hike:16771522},D0=12;class sR{constructor(e,n){this.rings=[],this.bits=[],this.nextBit=0,this.nextRing=0,this.place=new It,this.tint=new Xe,this.glare=0,this.most=n;const i=new Ku(.86,1,56).rotateX(-Math.PI/2);for(let r=0;r<D0;r+=1){const s=new xt(i,new fs({color:16774072,transparent:!0,opacity:0,depthWrite:!1}));s.visible=!1,e.add(s),this.rings.push({mesh:s,age:1,reach:1})}this.mesh=new np(new lp(1,0).scale(1,.25,.55),new fs({color:16777215}),n),this.mesh.frustumCulled=!1;for(let r=0;r<n;r+=1)this.bits.push({x:0,y:-9,z:0,vx:0,vy:0,vz:0,size:0,age:1,life:1,fall:0,spin:0}),this.mesh.setColorAt(r,this.tint);e.add(this.mesh),this.light=new i1(dr.honk,0,16,1.4),e.add(this.light)}flash(e,n,i,r,s){s<this.glare*.6||(this.glare=s,this.light.color.set(r),this.light.position.set(e,n,i))}honk(e,n,i,r=3){for(let s=0;s<Math.min(r,D0);s+=1){const o=this.rings[this.nextRing];this.nextRing=(this.nextRing+1)%this.rings.length,o.age=-s*(.48/r),o.reach=i,o.mesh.position.set(e,.12+s*.02,n)}}burst(e,n,i,r){this.tint.set(r.color);for(let s=0;s<r.count;s+=1){const o=Math.random()*Math.PI*2,a=r.speed*(.4+Math.random()*.8),l=this.bits[this.nextBit];l.x=e,l.y=n,l.z=i,l.vx=Math.sin(o)*a,l.vz=Math.cos(o)*a,l.vy=r.lift*(.4+Math.random()*.8),l.size=r.size*(.7+Math.random()*.7),l.age=0,l.life=r.life*(.7+Math.random()*.6),l.fall=r.fall,l.spin=(Math.random()-.5)*14,this.mesh.setColorAt(this.nextBit,this.tint),this.nextBit=(this.nextBit+1)%this.most}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}clear(){this.glare=0,this.light.intensity=0;for(const e of this.rings)e.age=1;for(const e of this.bits)e.age=e.life}update(e){this.glare*=Math.exp(-e*7),this.light.intensity=this.glare;for(const i of this.rings){if(i.age=Math.min(1,i.age+e*2.6),i.mesh.visible=i.age>0&&i.age<1,!i.mesh.visible)continue;const r=1-(1-i.age)*(1-i.age);i.mesh.scale.setScalar(.5+r*(i.reach-.5)),i.mesh.material.opacity=(1-i.age)*.75}const n=Math.exp(-e*1.6);this.bits.forEach((i,r)=>{i.age+=e;const s=Math.max(0,1-i.age/i.life);s>0&&(i.vy-=i.fall*e,i.vx*=n,i.vz*=n,i.x+=i.vx*e,i.y=Math.max(.06,i.y+i.vy*e),i.z+=i.vz*e),this.place.position.set(i.x,i.y,i.z),this.place.rotation.set(i.age*i.spin,i.age*i.spin*.7,r),this.place.scale.setScalar(s>0?i.size*Math.min(1,s*2.5):0),this.place.updateMatrix(),this.mesh.setMatrixAt(r,this.place.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0}}function oR(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},o={},a=t[0].morphTargetsRelative,l=new Cn;l.morphTargetsRelative=a;let u=0;for(let f=0;f<t.length;++f){const p=t[f];let h=0,_=0;if(n!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const v in p.attributes){if(!i.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;s[v]===void 0&&(s[v]=[]),s[v].push(p.attributes[v]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const v in p.morphAttributes){if(!r.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[v].length!==t[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;o[v]===void 0&&(o[v]=[]),o[v].push(p.morphAttributes[v]),_++}if(_!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let v;if(n)v=p.index.count;else if(p.attributes.position!==void 0)v=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,v,f),u+=v}}if(n){let f=0;const p=[];for(let h=0;h<t.length;++h){const _=t[h].index;for(let v=0;v<_.count;++v)p.push(_.getX(v)+f);f+=t[h].attributes.position.count}l.setIndex(p)}for(const f in s){const p=U0(s[f]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,p)}for(const f in o){const p=o[f][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<p;++h){const _=[];for(let x=0;x<o[f].length;++x)_.push(o[f][x][h]);const v=U0(_);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(v)}}}return l}function U0(t){let e,n,i,r=-1,s=0;for(let u=0;u<t.length;++u){const f=t[u];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=f.itemSize),n!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*n}const o=new e(s),a=new Li(o,n,i);let l=0;for(let u=0;u<t.length;++u){const f=t[u];if(f.isInterleavedBufferAttribute){const p=l/n;for(let h=0,_=f.count;h<_;h++)for(let v=0;v<n;v++){const x=f.getComponent(h,v);a.setComponent(h+p,v,x)}}else o.set(f.array,l);l+=f.count*n}return r!==void 0&&(a.gpuType=r),a}function _e(t,e,n=[0,0,0],i=[0,0,0],r=[1,1,1]){const s=t.index?t.toNonIndexed():t.clone();t.dispose(),s.deleteAttribute("uv"),s.applyMatrix4(new gt().compose(new H(n[0],n[1],n[2]),new gs().setFromEuler(new ir(i[0],i[1],i[2])),new H(r[0],r[1],r[2])));const o=new Xe(e),a=s.getAttribute("position").count,l=new Float32Array(a*3);for(let u=0;u<a;u+=1)l[u*3]=o.r,l[u*3+1]=o.g,l[u*3+2]=o.b;return s.setAttribute("color",new Li(l,3)),s}function Ua(t){const e=oR(t);for(const n of t)n.dispose();return e}const ct=(t,e=14)=>new Zu(t,e,Math.max(6,Math.floor(e*.7))),wn=(t,e,n)=>new vs(t,e,n),bt=(t,e,n,i=10)=>new $u(t,e,n,i),Yi=(t,e,n=10)=>new op(t,e,n),Qr=(t,e)=>new sp(t,e,4,12),xo=new tp(new Uint8Array([120,175,225,255]),4,1,qu);xo.minFilter=Wt;xo.magFilter=Wt;xo.needsUpdate=!0;const Ri=new ns({vertexColors:!0,gradientMap:xo}),Wr=new ns({vertexColors:!0,gradientMap:xo,emissive:3816e3});function qd(t){return new ns({color:t,gradientMap:xo})}function Pn(t,e=Ri){const n=new xt(Ua(t),e);return n.castShadow=!0,n.receiveShadow=!0,n}const is=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i));function $d(t,e,n,i){const r=Math.atan2(Math.sin(e-t),Math.cos(e-t));return t+r*(1-Math.exp(-n*i))}const Ns=45,Fo=3,Wn=18,Tl={x:0,z:7.6},Oo={speed:7.2,grip:11,radius:.55,reach:1.25},aR={cooldown:.42},xn={radius:.5,wait:1.1,slow:3.8,fast:5.9,grip:2.8,wade:.5,swingAt:2.1,hitWithin:2.2,windup:.58,swing:.2,recover:1.6},lR=3,F0=7,Bt=[{at:0,caption:"TAX SEASON!",detail:"Honk. Grab. Repeat.",goose:1.25,range:4.9,each:2,restock:6.5,net:1,picnics:7,glow:0},{at:9,caption:"TAX HIKE!",detail:"Bigger goose. Bigger lunches.",goose:1.6,range:6.2,each:3,restock:5,net:1.12,picnics:7,glow:.25},{at:18,caption:"PICNIC RUSH!",detail:"More taxpayers incoming",goose:1.95,range:7.4,each:3,restock:4,net:1.24,picnics:11,glow:.5},{at:27,caption:"MEGA HONK!",detail:"Hear it from space",goose:2.35,range:9,each:4,restock:3.2,net:1.36,picnics:11,glow:.75},{at:36,caption:"TOTAL GOOSE TAX!",detail:"Everything is taxable",goose:2.85,range:11,each:5,restock:2.4,net:1.5,picnics:11,glow:1}];function uR(t){let e=0;return Bt.forEach((n,i)=>{t>=n.at&&(e=i)}),e}const Ie={grass:3106089,grassDark:2710052,path:13215077,hedge:2911029,leaf:3836476,leafLight:5743944,trunk:8014891,water:4171734,sky:10476789,white:16775920,beak:16747039,black:1907234,tie:14233391,bread:15778426,crust:12088110,ham:16748448,lettuce:7130943,cheese:16764723,keeper:2051705,brass:16763196,net:16052192,danger:16726832},Wi={accent:"#ffc04a",ink:"#fff6dc",surface:"#12301f"},rx="#ff6a5c",Al=[{from:0,title:"Gosling"},{from:6,title:"Crumb Inspector"},{from:14,title:"Junior Honker"},{from:25,title:"Bread Bailiff"},{from:40,title:"Sandwich Auditor"},{from:58,title:"Chief of Beak Staff"},{from:80,title:"Tax Authority"}];function Rl(t){let e=0;Al.forEach((i,r)=>{t>=i.from&&(e=r)});const n=e+1<Al.length?Al[e+1]:null;return{title:Al[e].title,next:n?n.title:"",missing:n?n.from-t:0}}const Cl=.78,cR=1.25;function fR(){const t=new pn;t.name="goose",t.scale.setScalar(cR);const e=new pn;t.add(e),e.add(Pn([_e(ct(.5,18),Ie.white,[0,.68,0],[-.12,0,0],[.86,.78,1.22]),_e(Yi(.24,.5,8),Ie.white,[0,.86,-.72],[-1.95,0,0],[1.2,1,.6]),_e(ct(.3,12),Ie.white,[0,.78,.4])],Wr));const n=m=>{const S=Pn([_e(ct(.4,12),15328472,[m*.05,-.14,-.12],[.25,0,0],[.24,.62,1.15]),_e(Yi(.14,.4,6),13617336,[m*.05,-.12,-.6],[-1.7,0,0],[.6,1,1])],Wr);return S.position.set(m*.42,.86,.02),e.add(S),S},i=[n(1),n(-1)],r=new pn;r.position.set(0,.86,.44),r.rotation.x=.16,e.add(r);const s=Pn([_e(bt(.12,.2,Cl,12),Ie.white,[0,Cl/2,0]),_e(wn(.13,.1,.07),Ie.tie,[0,.4,.17]),_e(Yi(.1,.42,4),Ie.tie,[0,.16,.24],[Math.PI-.1,.78,0]),_e(new vo(.165,.03,6,16),Ie.tie,[0,.42,0],[Math.PI/2,0,0])],Wr);r.add(s);const o=new pn;o.position.y=Cl,r.add(o),o.add(Pn([_e(ct(.2,14),Ie.white,[0,.08,.03],[0,0,0],[.95,.95,1.15]),_e(ct(.045,8),Ie.black,[.155,.12,.13]),_e(ct(.045,8),Ie.black,[-.155,.12,.13]),_e(wn(.035,.035,.17),Ie.black,[.165,.185,.13],[.45,0,0]),_e(wn(.035,.035,.17),Ie.black,[-.165,.185,.13],[.45,0,0]),_e(bt(.29,.29,.035,18),Ie.black,[0,.24,-.01],[-.08,0,0]),_e(ct(.19,14),Ie.black,[0,.27,-.02],[0,0,0],[1,1.05,1]),_e(bt(.196,.196,.05,16),Ie.tie,[0,.285,-.015],[-.08,0,0])],Wr));const a=Pn([_e(Yi(.1,.36,8),Ie.beak,[0,0,.18],[Math.PI/2,0,0],[1.15,1,.55])],Wr);a.position.set(0,.07,.2),o.add(a);const l=Pn([_e(Yi(.085,.3,8),14707216,[0,0,.15],[Math.PI/2,0,0],[1.15,1,.4])],Wr);l.position.set(0,.03,.19),o.add(l);const u=new It;u.position.set(0,.07,.55),o.add(u);const f=m=>{const S=Pn([_e(bt(.045,.045,.36,7),Ie.beak,[0,-.17,0]),_e(bt(.2,.2,.05,3),Ie.beak,[0,-.35,.1],[0,Math.PI,0])],Wr);return S.position.set(m*.2,.38,0),e.add(S),S},p=[f(1),f(-1)],h=new It;h.position.set(0,1.07,-.12),e.add(h);let _=0,v=0,x=0,d=0,c=0;return{group:t,back:h,beak:u,honk(){x=1},gulp(){c=1},update(m,S){_+=m,v+=m*(5+S.pace*13)*(S.pace>.05?1:0),x=Math.max(0,x-m*3),c=Math.max(0,c-m*5);const M=Math.sin(c*Math.PI);e.scale.set(1+M*.14,1-M*.12,1+M*.14);const T=x>0?Math.sin(Math.min(1,x*1.6)*Math.PI*.5):0,w=Math.sin(v),g=S.caught?Math.sin(_*24):0;d=is(d,S.swimming?-.34:0,10,m),e.position.y=d+Math.abs(w)*.07*S.pace+(S.swimming?Math.sin(_*5)*.03:0),e.rotation.z=w*.17*S.pace+g*.12,e.rotation.x=S.pace*.08-T*.16,p[0].rotation.x=w*.85*S.pace+g,p[1].rotation.x=-w*.85*S.pace-g;const y=T*1.25+(S.caught?.7+g*.4:0);i[0].rotation.z=y+Math.sin(_*40)*.2*T,i[1].rotation.z=-y-Math.sin(_*40)*.2*T;const b=1+T*.42+Math.sin(_*2.6)*.02;s.scale.set(1-T*.12,b,1-T*.12),o.position.y=Cl*b,o.scale.setScalar(1+T*.28),r.rotation.x=.16+T*.42+Math.sin(v*2)*.09*S.pace,o.rotation.x=-r.rotation.x+.05-T*.12,a.rotation.x=-T*.35,l.rotation.x=.04+T*.75}}}function sx(t,e){const n=new xt(Ua([_e(new vo(t,.05,6,22),Ie.brass,[0,0,0],[Math.PI/2,0,0])]),Ri);n.castShadow=!0;const i=new Zu(t,14,7,0,Math.PI*2,0,Math.PI/2).scale(1,e/t,1),r=new xt(i,new fs({color:Ie.net,wireframe:!0,transparent:!0,opacity:.85}));return{hoop:n,mesh:r}}function dR(t){const e=new pn;e.name="keeper";const n=new pn;e.add(n);const i=15905932;n.add(Pn([_e(Qr(.44,.62),Ie.keeper,[0,1.32,0],[0,0,0],[1.05,1,.95]),_e(bt(.475,.475,.1,16),Ie.black,[0,1.02,0]),_e(wn(.16,.12,.06),Ie.brass,[0,1.02,.46]),_e(ct(.045,6),Ie.brass,[0,1.32,.42]),_e(ct(.045,6),Ie.brass,[0,1.55,.41]),_e(ct(.33,14),i,[0,2.2,0]),_e(ct(.09,8),15043178,[0,2.18,.34]),_e(ct(.045,6),Ie.black,[.12,2.28,.29]),_e(ct(.045,6),Ie.black,[-.12,2.28,.29]),_e(wn(.17,.045,.05),5911064,[.13,2.37,.3],[0,0,.35]),_e(wn(.17,.045,.05),5911064,[-.13,2.37,.3],[0,0,-.35]),_e(Yi(.09,.34,6),5911064,[.16,2.06,.31],[0,0,-1.85]),_e(Yi(.09,.34,6),5911064,[-.16,2.06,.31],[0,0,1.85]),_e(bt(.37,.33,.2,16),Ie.keeper,[0,2.5,0]),_e(bt(.4,.4,.05,16),Ie.black,[0,2.42,0]),_e(wn(.5,.04,.26),Ie.black,[0,2.42,.36],[.2,0,0]),_e(ct(.06,6),Ie.brass,[0,2.52,.36])]));const r=w=>{const g=Pn([_e(bt(.17,.15,.62,9),2764602,[0,-.32,0]),_e(wn(.27,.26,.46),4033098,[0,-.7,.08])]);return g.position.set(w*.22,.86,0),e.add(g),g},s=[r(1),r(-1)],o=new pn;o.position.set(0,1.72,.1),n.add(o),o.add(Pn([_e(Qr(.12,.5),Ie.keeper,[.34,-.02,.32],[Math.PI/2,0,-.5]),_e(Qr(.12,.5),Ie.keeper,[-.34,-.02,.32],[Math.PI/2,0,.5]),_e(ct(.14,8),i,[.14,0,.68]),_e(ct(.14,8),i,[-.14,0,.62]),_e(bt(.045,.045,1.9,7),11036730,[0,0,1.2],[Math.PI/2,0,0])]));const a=sx(.62,.8),l=new pn;l.position.set(0,0,2.7),l.add(a.hoop,a.mesh),o.add(l);const u=new xt(new co(1,32).rotateX(-Math.PI/2),new fs({color:Ie.danger,transparent:!0,opacity:0,depthWrite:!1}));u.position.y=.09,t.add(e,u);let f=0,p=0,h=0,_=0,v=0,x="wait",d=xn.wait,c=0,m=-.9,S=1,M=1;return{group:e,get x(){return f},get z(){return p},get speed(){return Math.hypot(h,_)},get mood(){return x},reaches:(w,g)=>{const y=w-f,b=g-p,C=Math.hypot(y,b);return C<xn.hitWithin*S&&(C<.9*S||(y*Math.sin(v)+b*Math.cos(v))/C>.35)},gloat(){x="gloat",h=0,_=0},giveUp(){x="recover",d=1/0},setNet(w){S=w},reset(w,g){S=1,M=1,f=w,p=g,h=0,_=0,x="wait",d=xn.wait,m=-.9,v=Math.atan2(-w,-g)},update(w,g,y,b,C,P){let N=null;d-=w;const F=y.x-f,L=y.z-p,V=Math.hypot(F,L)||1;let J=0,z=0;if(x==="wait"&&d<=0&&(x="chase",N="spotted"),x==="chase"||x==="windup"){const $=Math.min(.35,V*.05);let oe=F+y.vx*$,he=L+y.vz*$;const ge=Math.hypot(oe,he)||1;oe/=ge,he/=ge;for(const tt of C){const be=tt.x-f,Ye=tt.z-p,Be=Math.hypot(be,Ye)||1,ke=Be-tt.r-xn.radius;if(ke>1.1||Be>V||(be*oe+Ye*he)/Be<.2)continue;const Mt=be*he-Ye*oe>0?1:-1,pt=(1-Math.max(0,ke)/1.1)*1.3*Mt,qe=-Ye/Be,Ve=be/Be;oe+=qe*pt,he+=Ve*pt}const pe=Math.hypot(oe,he)||1,Ue=(xn.slow+(xn.fast-xn.slow)*b)*(P?xn.wade:1)*(x==="windup"?.35:1);J=oe/pe*Ue,z=he/pe*Ue,v=$d(v,Math.atan2(F,L),x==="windup"?3:8,w)}x==="chase"&&V<xn.swingAt*S?(x="windup",d=xn.windup,N="windup"):x==="windup"&&d<=0?(x="swing",d=xn.swing,N="strike"):x==="swing"&&d<=0?(x="recover",d=xn.recover):x==="recover"&&d<=0&&(x="chase");const G=1-Math.exp(-w*(x==="chase"?xn.grip:8));h+=(J-h)*G,_+=(z-_)*G,f+=h*w,p+=_*w;for(const $ of C){const oe=f-$.x,he=p-$.z,ge=Math.hypot(oe,he)||.001,pe=$.r+xn.radius;ge<pe&&(f=$.x+oe/ge*pe,p=$.z+he/ge*pe)}f=Math.max(-Wn,Math.min(Wn,f)),p=Math.max(-Wn,Math.min(Wn,p));const B=Math.hypot(h,_),Y=Math.min(1,B/5);c+=w*(3+B*2.1);const Q=Math.sin(c)*Y;e.position.set(f,P?-.42:0,p),e.rotation.y=v,s[0].rotation.x=Q*1.05,s[1].rotation.x=-Q*1.05,n.position.y=Math.abs(Q)*.12,n.rotation.z=Q*.1,n.rotation.x=Y*.16+(x==="recover"?.4:0)+(x==="windup"?-.22:0);const ve=x==="windup"?-1.9:x==="swing"||x==="recover"?.5:x==="gloat"?-1.35+Math.sin(g*9)*.25:-.75+Q*.12;m=is(m,ve,x==="swing"?26:13,w),o.rotation.x=m,x==="gloat"&&(n.position.y=Math.abs(Math.sin(g*9))*.16),M=is(M,S,6,w),l.scale.setScalar(M+Math.sin(g*18)*Math.max(0,S-M)*2),l.position.z=2.7+(M-1)*.9;const De=x==="windup"?1-Math.max(0,d)/xn.windup:0;return u.visible=x==="windup"||x==="swing",u.position.x=f+Math.sin(v)*1.5*S,u.position.z=p+Math.cos(v)*1.5*S,u.scale.setScalar((.7+De*.6)*S),u.material.opacity=.3+De*.4,N}}}const ko={small:16,medium:24,large:44},hR=72,pR=1.9,tf={plain:Wi.ink,accent:Wi.accent,danger:rx},O0="ui-sans-serif, system-ui, -apple-system, sans-serif",mR=10;class gR{constructor(e){this.hud=e,this.shouts=[],this.banners=[],this.rim=0,this.spot=new H,this.ctx=e.canvas.getContext("2d")}shout(e,n,i,r,s,o,a=.9){this.shouts.length>14&&this.shouts.shift(),this.shouts.push({x:n,y:i,z:r,text:e,tone:s,size:o,age:0,life:a,tilt:(Math.random()-.5)*.22})}banner(e,n,i){this.banners=[{text:e,detail:n,tone:i,age:0,life:pR}]}hurt(){this.rim=1}clear(){this.shouts=[],this.banners=[],this.rim=0,this.wipe()}wipe(){var e;(e=this.ctx)==null||e.clearRect(0,0,this.hud.canvas.width,this.hud.canvas.height)}project(e,n,i,r,s){this.spot.set(i,r,s).project(e);const o=this.spot.z<1;return this.spot.x=(this.spot.x*.5+.5)*n.width,this.spot.y=(.5-this.spot.y*.5)*n.height,o}write(e,n,i,r,s,o,a,l){const{free:u}=n;e.font=`900 ${Math.round(o)}px ${O0}`;const f=e.measureText(i).width,p=u.right-u.left-mR*2,h=Math.min(1,p/Math.max(1,f)),_=f/2*h+o*.3,v=o*.62*h+Math.abs(l)*_;if(u.bottom-u.top<v*2||p<40)return;const x=Math.max(u.left+_,Math.min(u.right-_,r)),d=Math.max(u.top+v,Math.min(u.bottom-v,s));e.save(),e.translate(x,d),e.rotate(l),e.scale(h,h),e.lineWidth=Math.max(4,o*.2),e.strokeStyle=Wi.surface,e.strokeText(i,0,0),e.fillStyle=a,e.fillText(i,0,0),e.restore()}point(e,n,i,r){const{free:s}=i,o=this.project(n,i,r.x,r.y,r.z),a=34,l=s.left+a,u=s.right-a,f=s.top+a,p=s.bottom-a;if(u<=l||p<=f||o&&this.spot.x>0&&this.spot.x<i.width&&this.spot.y>0&&this.spot.y<i.height)return;const h=(l+u)/2,_=(f+p)/2,v=(this.spot.x-h)*(o?1:-1),x=(this.spot.y-_)*(o?1:-1),d=Math.min((u-l)/2/Math.max(1,Math.abs(v)),(p-f)/2/Math.max(1,Math.abs(x)));e.save(),e.translate(h+v*d,_+x*d),e.save(),e.rotate(Math.atan2(x,v)),e.beginPath(),e.arc(0,0,17,.85,Math.PI*2-.85),e.lineTo(27,0),e.closePath(),e.fillStyle=tf[r.tone],e.strokeStyle=Wi.surface,e.lineWidth=6,e.stroke(),e.fill(),e.restore(),e.font=`900 ${ko.medium}px ${O0}`,e.fillStyle=Wi.surface,r.label?e.fillText(r.label,0,1):(e.beginPath(),e.moveTo(0,-9),e.lineTo(11,8),e.lineTo(-11,8),e.closePath(),e.fill()),e.restore()}draw(e,n,i,r,s){const o=this.ctx;if(!o)return;this.wipe();const a=this.hud.layout(),l=a.shape==="wide"?1:.82;o.textAlign="center",o.textBaseline="middle",o.lineJoin="round";for(const u of i)this.point(o,n,a,u);this.shouts=this.shouts.filter(u=>(u.age+=e,u.age<u.life));for(const u of this.shouts){const f=u.age/u.life;if(!this.project(n,a,u.x,u.y+f*1.1,u.z))continue;const p=s?1:f<.14?.5+f/.14*.7:Math.max(1,1.2-(f-.14)*1.6);o.globalAlpha=Math.min(1,(1-f)*3.5),this.write(o,a,u.text,this.spot.x,this.spot.y,ko[u.size]*l*p,tf[u.tone],s?0:u.tilt)}o.globalAlpha=1,this.banners=this.banners.filter(u=>(u.age+=e,u.age<u.life));for(const u of this.banners){const f=u.age/u.life,{free:p}=a,h=s?1:f<.1?.4+f/.1*.75:Math.max(1,1.15-(f-.1)*1.5),_=hR*l*h,v=p.top+Math.max(_*.8,(p.bottom-p.top)*.24);o.globalAlpha=Math.min(1,(1-f)*4),this.write(o,a,u.text,(p.left+p.right)/2,v,_,tf[u.tone],s?0:-.04),u.detail&&this.write(o,a,u.detail,(p.left+p.right)/2,v+_*.78,ko.medium*l,Wi.ink,0)}if(o.globalAlpha=1,this.rim>.01&&!s){const u=a.width,f=a.height,p=Math.min(u,f)*.12,h=o.createLinearGradient(0,0,0,p);h.addColorStop(0,rx),h.addColorStop(1,"rgba(255, 106, 92, 0)"),o.globalAlpha=this.rim*.7;const _=[[0,0,0,u],[u,f,Math.PI,u],[0,f,-Math.PI/2,f],[u,0,Math.PI/2,f]];for(const[v,x,d,c]of _)o.save(),o.translate(v,x),o.rotate(d),o.fillStyle=h,o.fillRect(0,0,c,p),o.restore();o.globalAlpha=1}if(this.rim*=Math.exp(-e*4),r&&this.project(n,a,r.x,0,r.z)){const u=ko.large*l*.8,f=this.spot.x,p=Math.max(a.free.top+u,Math.min(a.free.bottom-u*1.7,this.spot.y+u*1.7));this.write(o,a,r.text,f,p,u,Wi.accent,0),r.detail&&this.write(o,a,r.detail,f,p+u*.95,ko.small*(l<1?.95:1),Wi.ink,0)}}}const Qn={x:4.6,z:-4.6,r:3.5},k0=[[-5.4,-1.6,1],[7.4,11.6,.9],[-13.6,11.8,1.1],[14.6,11,1],[-15.4,-12.4,1.15],[14.8,-13.6,1.1],[-15.6,2.4,.95],[15.8,-1.4,1],[5.6,-15.2,1],[10.8,15.8,.9]];function vR(t){const n=t.canvas2d(1024,1024),i=n.getContext("2d");if(i){const s=l=>`#${l.toString(16).padStart(6,"0")}`;for(let l=0;l<12;l+=1)i.fillStyle=s(l%2?Ie.grass:Ie.grassDark),i.fillRect(l*1024/12,0,1024/12+1,1024);i.lineCap="round",i.strokeStyle="#b99554";const a=l=>{i.lineWidth=l,i.beginPath(),i.moveTo(-20,1024*.62),i.bezierCurveTo(1024*.3,1024*.5,1024*.42,1024*.82,1024*.62,1024*.66),i.bezierCurveTo(1024*.8,1024*.52,1024*.86,1024*.5,1044,1024*.44),i.stroke()};a(66),i.strokeStyle=s(Ie.path),a(54);for(let l=0;l<1500;l+=1){const u=l%14===0;i.fillStyle=u?"#f4ecd2":l%2?"rgba(16, 52, 20, 0.35)":"rgba(150, 205, 95, 0.22)",i.beginPath(),i.arc(Math.random()*1024,Math.random()*1024,u?2:1.5,0,Math.PI*2),i.fill()}}const r=new rp(n);return r.colorSpace=En,r.anisotropy=8,r}const _R="900 {size}px ui-sans-serif, system-ui, -apple-system, sans-serif",xR=16757611;function B0(t,e,n,i){const r=t.canvas2d(e,n),s=r.getContext("2d");s&&(s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",i(s,a=>_R.replace("{size}",String(Math.round(a)))));const o=new rp(r);return o.colorSpace=En,o.anisotropy=8,o}function SR(){return Ua([_e(bt(.24,.36,1.5,8),Ie.trunk,[0,.75,0]),_e(ct(1.25,12),Ie.leaf,[0,2.3,0]),_e(ct(.9,10),Ie.leafLight,[.55,3,.35]),_e(ct(.8,10),Ie.leaf,[-.7,2.9,-.3])])}function MR(t,e){e.background=new Xe(Ie.sky),e.fog=new ep(Ie.sky,38,85),e.add(new V_(15924223,8367714,1.7));const n=new Wd(16773327,2.5);n.castShadow=!0;const i=t.quality==="high"?2048:1024;n.shadow.mapSize.set(i,i),n.shadow.camera.left=-17,n.shadow.camera.right=17,n.shadow.camera.top=17,n.shadow.camera.bottom=-17,n.shadow.camera.near=1,n.shadow.camera.far=60,n.shadow.bias=-6e-4,n.shadow.normalBias=.03,e.add(n,n.target);const r=new xt(new ts(Wn*2+2,Wn*2+2).rotateX(-Math.PI/2),new ns({map:vR(t),gradientMap:Ri.gradientMap}));r.receiveShadow=!0,e.add(r);const s=new xt(new co(110,40).rotateX(-Math.PI/2),qd(Ie.grassDark));s.position.y=-.06,e.add(s);const o=new xt(new co(Qn.r,40).rotateX(-Math.PI/2),qd(Ie.water));o.position.set(Qn.x,.05,Qn.z),o.receiveShadow=!0,e.add(o);const a=new xt(new Ku(.94,1,40).rotateX(-Math.PI/2),new fs({color:14218495,transparent:!0,opacity:.4}));a.position.set(Qn.x,.07,Qn.z),e.add(a);const l=[_e(new vo(Qn.r,.24,6,40),13153418,[0,0,0],[Math.PI/2,0,0],[1,1,.6])];for(let P=0;P<5;P+=1){const N=P*1.9+.4;l.push(_e(bt(.42,.42,.04,9),4825156,[Math.cos(N)*2.5,.08,Math.sin(N)*2.5])),P%2===0&&l.push(_e(Yi(.16,.24,6),16752326,[Math.cos(N)*2.5,.2,Math.sin(N)*2.5]))}const u=Pn(l);u.position.set(Qn.x,.03,Qn.z),e.add(u);const f=[],p=Wn+.9;for(let P=-Wn;P<=Wn;P+=1.8)for(const N of[-p,p]){const F=.86+Math.random()*.3;f.push(_e(ct(1.1,8),Math.random()<.5?Ie.hedge:3373116,[P,.45,N],[0,P,0],[1.05,F,.75])),f.push(_e(ct(1.1,8),Math.random()<.5?Ie.hedge:3373116,[N,.45,P],[0,P,0],[.75,F,1.05]))}const h=[[-9.6,1.2,.2],[13.4,2.2,-.35]];for(const[P,N,F]of h){const L=(V,J,z)=>[P+V*Math.cos(F)+z*Math.sin(F),J,N-V*Math.sin(F)+z*Math.cos(F)];f.push(_e(wn(2.2,.1,.6),11036730,L(0,.5,0),[0,F,0])),f.push(_e(wn(2.2,.45,.1),11036730,L(0,.95,-.3),[-.12,F,0])),f.push(_e(wn(.12,.5,.5),3948616,L(.85,.25,0),[0,F,0])),f.push(_e(wn(.12,.5,.5),3948616,L(-.85,.25,0),[0,F,0]))}f.push(_e(bt(.07,.07,1.9,6),Ie.trunk,[3,.95,6])),f.push(_e(bt(.07,.07,1.9,6),Ie.trunk,[5,.95,6])),f.push(_e(wn(2.6,1.3,.1),Ie.tie,[4,1.7,6])),e.add(Pn(f));const _=B0(t,512,256,(P,N)=>{P.fillStyle="#f6eccb",P.fillRect(10,10,492,236),P.fillStyle="#1d1a22",P.font=N(104),P.fillText("GOOSE",256,82),P.fillText("TAX",256,178),P.fillStyle="#d92f2f",P.font=N(26),P.fillText("ALL LUNCHES TAXABLE",256,228)}),v=new xt(new ts(2.5,1.2),new ns({map:_,gradientMap:Ri.gradientMap}));v.position.set(4,1.7,6.056),v.receiveShadow=!0,e.add(v);const x=B0(t,1024,220,(P,N)=>{P.font=N(178),P.lineWidth=16,P.strokeStyle="rgba(18, 48, 31, 0.45)",P.strokeText("GOOSE TAX",512,116),P.fillStyle="rgba(255, 250, 235, 0.92)",P.fillText("GOOSE TAX",512,116)}),d=new xt(new ts(13,13*(220/1024)).rotateX(-Math.PI/2),new ns({map:x,gradientMap:Ri.gradientMap,transparent:!0,depthWrite:!1}));d.position.set(-.4,.03,.4),d.receiveShadow=!0,e.add(d);const c=new It,m=SR(),S=(P,N)=>{const F=new np(m,Ri,P.length);P.forEach(([L,V,J],z)=>{c.position.set(L,0,V),c.rotation.y=z*2.4,c.scale.setScalar(J),c.updateMatrix(),F.setMatrixAt(z,c.matrix)}),F.castShadow=N,F.receiveShadow=N,F.frustumCulled=!1,e.add(F)};S(k0,!0);const M=t.quality==="low"?26:46;S(Array.from({length:M},(P,N)=>{const F=N/M*Math.PI*2+Math.random()*.08,L=34+Math.random()*14;return[Math.cos(F)*L,Math.sin(F)*L,1.6+Math.random()*1.1]}),!1);const T=k0.map(([P,N,F])=>({x:P,z:N,r:.45*F})),w=[...T];for(const[P,N]of h)w.push({x:P,z:N,r:.95});w.push({x:3,z:6,r:.25},{x:4,z:6,r:.25},{x:5,z:6,r:.25});const g=new Xe(Ie.sky),y=new Xe(xR),b=new Xe(Ie.sky),C=e.fog;return{posts:w,trees:T,inPond:(P,N)=>Math.hypot(P-Qn.x,N-Qn.z)<Qn.r-.25,update(P,N,F,L){b.lerpColors(g,y,L*.8),e.background=b,C&&C.color.copy(b),n.color.setRGB(1,.94-L*.14,.81-L*.3),n.target.position.set(N,0,F),n.position.set(N+9,22,F+8);const V=P*.35%1;a.scale.setScalar(.4+V*(Qn.r-.7)),a.material.opacity=(1-V)*.45}}}const yR=[[0,3.4,0],[-9.6,7,.5],[10.4,6.6,-.4],[-11,-5.4,.2],[-2.6,-10.8,-.3],[12,-7.4,.35],[-7.2,13.4,.1],[2.8,12.6,.2],[-4.6,-6.6,-.3],[7.8,-12,.4],[-9.6,-14.2,.1]],ER=14,wR=.7,z0=[16740185,4030171,16763196,9134033,1616281,16748472,15921906],H0=[3875862,14260794,1907234,11027754,13617600],G0=[16173472,13208154,9067066,16768192],V0=["MY LUNCH!","NOT AGAIN!","TAKE IT!","IT HAS A HAT!","I PAID LAST WEEK!","WHY A GOOSE?","AAAAH!","THE CRUSTS TOO?"];function TR(t,e){const n=t.canvas2d(128,128),i=n.getContext("2d");if(i){i.fillStyle="#fff8ea",i.fillRect(0,0,128,128),i.fillStyle=e,i.globalAlpha=.55;for(let s=0;s<4;s+=1)i.fillRect(s*32,0,16,128),i.fillRect(0,s*32,128,16)}const r=new rp(n);return r.colorSpace=En,r}function AR(t,e,n){const i=["#d8342c","#2f6fd0","#2f8f4a"].map(x=>new ns({map:TR(t,x),gradientMap:Ri.gradientMap})),r=new vs(3.3,.06,2.7),s=(x,d)=>Ua([_e(Qr(.09,.3),x,[0,-.2,0]),_e(ct(.1,8),d,[0,-.46,0])]),o=ct(.075,8),a=qd(5903392),l=Yi(.26,.5,4).rotateX(Math.PI),u=new fs({color:Ie.brass}),f=(x,d,c,m,S)=>{const M=z0[x%z0.length],T=G0[x*3%G0.length],w=H0[x*2%H0.length],g=x%2?3756142:7166536,y=[_e(Qr(.27,.42),M,[0,.5,0]),_e(Qr(.12,.5),g,[.17,.16,.36],[Math.PI/2,0,-.2]),_e(Qr(.12,.5),g,[-.17,.16,.36],[Math.PI/2,0,.2]),_e(ct(.27,14),T,[0,1.18,0]),_e(ct(.04,6),Ie.black,[.1,1.23,.245]),_e(ct(.04,6),Ie.black,[-.1,1.23,.245]),_e(ct(.285,12),w,[0,1.25,-.05],[0,0,0],[1,.9,.95])];x%3===0?(y.push(_e(bt(.46,.46,.04,16),15783308,[0,1.38,0])),y.push(_e(bt(.22,.27,.2,14),15783308,[0,1.48,0]))):x%3===1&&y.push(_e(ct(.15,8),w,[0,1.56,-.08]));const b=new pn;b.add(Pn(y));const C=F=>{const L=new xt(s(M,T),Ri);return L.position.set(F*.3,.82,0),L.castShadow=!0,b.add(L),L},P=new xt(o,a);P.position.set(0,1.08,.24),b.add(P);const N=new xt(n,Ri);return N.position.set(0,.86,.5),N.scale.setScalar(.8),N.castShadow=!0,b.add(N),b.position.set(d,.03,c),b.rotation.y=m,e.add(b),S.push({x:d,z:c,r:.42}),{group:b,arms:[C(1),C(-1)],mouth:P,lunch:N,x:d,z:c,facing:m,fright:0,phase:x*1.7,hands:0}},p=yR.map(([x,d,c],m)=>{const S=new xt(r,i[m%i.length]);S.position.set(x,.03,d),S.rotation.y=c,S.receiveShadow=!0,e.add(S);const M=Pn([_e(wn(.72,.4,.48),12156991,[0,.26,0]),_e(wn(.78,.07,.54),9395240,[0,.47,0]),_e(new vo(.28,.035,6,14,Math.PI),9395240,[0,.47,0]),_e(bt(.24,.2,.04,14),Ie.white,[.72,.09,.4]),_e(ct(.11,8),Ie.tie,[.72,.18,.4]),_e(bt(.07,.07,.36,8),4168298,[-.62,.24,.46])]);M.position.set(x,.03,d),M.rotation.y=c,e.add(M);const T=[],w=[1,-1].map((b,C)=>f(m*2+C,x+Math.cos(c)*b*1.2,d-Math.sin(c)*b*1.2,c-b*Math.PI/2+b*.45,T)),g=new xt(l,u);g.position.set(x,2.6,d),e.add(g);const y=[S,M,...w.map(b=>b.group)];return{x,z:d,restock:0,people:w,marker:g,open:!0,fall:0,parts:y,posts:T}}),h=x=>{const d=x.fall*x.fall*ER;for(const c of x.parts)c.visible=x.open,c.position.y=.03+d;x.marker.visible=x.open&&x.fall<=0&&x.restock<=0},_=[];let v=0;return{posts(){const x=[];for(const d of p)d.open&&x.push(...d.posts);return x},list:p,reset(x){p.forEach((d,c)=>{d.restock=0,d.open=c<x,d.fall=0;for(const m of d.people)m.fright=0,m.hands=0;h(d)})},open(x){const d=[];return p.forEach((c,m)=>{m>=x||c.open||(c.open=!0,c.fall=1,c.restock=0,d.push(c),h(c))}),d},honk(x,d,c,m,S,M){const T={people:0,picnics:[]};for(const w of p){if(!w.open||w.fall>0||w.people.filter(b=>Math.hypot(b.x-x,b.z-d)<c).length===0)continue;const y=w.restock<=0;for(const b of w.people)b.fright=1;if(y){w.restock=S,T.picnics.push(w);for(const b of w.people){T.people+=1;const C=Math.atan2(b.x-w.x,b.z-w.z);for(let P=0;P<m;P+=1){const N=P%2===0?1:-1;M(b.x,1.3,b.z,C+N*(.35+Math.random()*.6+P*.12))}}}}return T},nearest(x,d){let c=null,m=1/0;for(const S of p){const M=Math.hypot(S.x-x,S.z-d);S.open&&S.fall<=0&&S.restock<=0&&M<m&&(m=M,c=S)}return c},cry(){return v+=1,V0[v%V0.length]},update(x,d,c,m,S){_.length=0;for(const M of p){if(!M.open||M.fall>0&&(M.fall=Math.max(0,M.fall-x/wR),M.fall<=0&&_.push(M),h(M),M.fall>0))continue;const T=M.restock>0;M.restock=Math.max(0,M.restock-x);const w=M.restock<=0;if(T&&w)for(const g of M.people)g.hands=0;M.marker.visible=w,M.marker.position.y=2.55+Math.sin(d*5+M.x)*.16,M.marker.rotation.y=d*2;for(const g of M.people){g.fright=Math.max(0,g.fright-x*.55),g.hands=is(g.hands,w?1:0,9,x);const y=g.fright>.25?1:g.fright*4,b=Math.sin(d*34+g.phase)*y;g.group.position.y=.03+(g.fright>.62?Math.sin((1-g.fright)/.38*Math.PI)*.75*S:0),g.group.rotation.z=b*.07;const C=Math.atan2(c-g.x,m-g.z);g.group.rotation.y=g.facing+Math.atan2(Math.sin(C-g.facing),Math.cos(C-g.facing))*y*.6;const P=-.35-g.hands*.95+Math.sin(d*2+g.phase)*.06,N=P+(-2.9-P)*y+b*.35;g.arms[0].rotation.set(N,0,y*.35-g.hands*.4*(1-y)),g.arms[1].rotation.set(N,0,-y*.35+g.hands*.4*(1-y)),g.mouth.scale.set(.8+y,.35+y*1.7,.6),g.lunch.visible=w,g.lunch.scale.setScalar(.8*g.hands),g.lunch.rotation.y=g.phase}}return _}}}const nf=320,RR=110,bl=20,CR=.17;function bR(){return Ua([_e(bt(.4,.4,.07,3),Ie.bread,[0,.085,0]),_e(bt(.43,.43,.025,3),Ie.lettuce,[0,.04,0]),_e(bt(.41,.41,.03,3),Ie.ham,[0,.01,0]),_e(bt(.42,.42,.025,3),Ie.cheese,[0,-.02,0]),_e(bt(.4,.4,.07,3),Ie.crust,[0,-.07,0]),_e(ct(.05,6),Ie.tie,[0,.14,0])])}class PR{constructor(e){this.loose=[],this.pile=[],this.leanX=0,this.leanZ=0,this.lastX=0,this.lastZ=0,this.place=new It,this.base=new H,this.mesh=new np(e,Ri,nf),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=0}get carried(){return this.pile.length}get lying(){return this.loose.length}clear(){this.loose=[],this.pile=[],this.leanX=0,this.leanZ=0}toss(e,n,i,r,s){this.loose.length+this.pile.length>=nf||this.loose.push({x:e,y:n,z:i,vx:Math.sin(r)*s,vy:6+Math.random()*1.6,vz:Math.cos(r)*s,spin:5+Math.random()*7,turn:Math.random()*6,age:0,down:!1})}spill(e,n,i){const r=Math.min(e,this.pile.length);this.pile.length-=r;for(let s=0;s<r;s+=1)this.toss(n,1.8,i,Math.random()*Math.PI*2,2.6+Math.random());return r}gather(e,n,i){let r=0;return this.loose=this.loose.filter(s=>{const o=s.age>.3&&s.y<1.6+i*.4&&Math.hypot(s.x-e,s.z-n)<i;return o&&(r+=1,this.pile.push({fromX:s.x,fromY:s.y,fromZ:s.z,at:0,turn:Math.random()*6})),!o}),r}nearest(e,n){let i=null,r=1/0;for(const s of this.loose){const o=Math.hypot(s.x-e,s.z-n);o<r&&(r=o,i=s)}return i}update(e,n,i,r){for(const f of this.loose)f.age+=e,!f.down&&(f.vy-=19*e,f.x=Math.max(-i,Math.min(i,f.x+f.vx*e)),f.y+=f.vy*e,f.z=Math.max(-i,Math.min(i,f.z+f.vz*e)),f.turn+=f.spin*e,f.y<.2&&f.vy<0&&(f.y=.2,f.vx*=.4,f.vz*=.4,f.vy=f.vy<-3?-f.vy*.32:0,f.down=f.vy===0));this.loose=this.loose.filter(f=>f.age<F0),n.getWorldPosition(this.base);const s=e>0?(this.base.x-this.lastX)/e:0,o=e>0?(this.base.z-this.lastZ)/e:0;this.lastX=this.base.x,this.lastZ=this.base.z;const a=1-Math.exp(-e*5);this.leanX+=(Math.max(-9,Math.min(9,s))*-.006-this.leanX)*a,this.leanZ+=(Math.max(-9,Math.min(9,o))*-.006-this.leanZ)*a;let l=0;const u=this.place;for(const f of this.loose)f.age>F0-1.8&&Math.floor(f.age*7)%2===0||(u.position.set(f.x,f.y+(f.down?.12+Math.sin(f.age*5)*.07:0),f.z),u.rotation.set(f.down?.35:f.turn,f.down?f.age*2.2:f.turn*.7,0),u.scale.setScalar(1.15*r),u.updateMatrix(),this.mesh.setMatrixAt(l,u.matrix),l+=1);this.pile.forEach((f,p)=>{if(f.at=Math.min(1,f.at+e*4.5),p>=RR||l>=nf)return;const h=p<=bl?p*p*.35:bl*bl*.35+(p-bl)*4,_=this.base.x+this.leanX*h+Math.sin(p*2.1)*.04,v=this.base.y+p*CR*r,x=this.base.z+this.leanZ*h+Math.cos(p*1.7)*.04,d=f.at;u.position.set(f.fromX+(_-f.fromX)*d,f.fromY+(v-f.fromY)*d+Math.sin(d*Math.PI)*1.1,f.fromZ+(x-f.fromZ)*d),u.rotation.set(this.leanZ*p*.5,f.turn+(1-d)*8,-this.leanX*p*.5),u.scale.setScalar(r*(1+Math.sin(d*Math.PI)*.5)),u.updateMatrix(),this.mesh.setMatrixAt(l,u.matrix),l+=1}),this.mesh.count=l,this.mesh.instanceMatrix.needsUpdate=!0}}const W0=[[-13.5,-4],[14.2,-4.6],[-8,-8.6]],LR=1.6,NR=.75,IR=["HONK!","HONK!!","HOOONK!","MEGA HONK!","HOOOOONK!!!"],X0=5,rf=(t,e)=>`${t} ${e}${t===1?"":e.endsWith("ch")?"es":"s"}`;function DR(t){const e=new F_,n=new Gn(50,16/9,.1,220);t.renderer.toneMappingExposure=1.12;const i=MR(t,e),r=bR(),s=AR(t,e,r),o=new PR(r);e.add(o.mesh);const a=fR();e.add(a.group);const l=dR(e),u=new sR(e,t.quality==="low"?90:220),f=(j,ue,R,E,O)=>u.flash(j,ue,R,E,t.reducedMotion?O*.4:O),p=new gR(t.hud),h=nR(t);let _=[...i.posts,...s.posts()];const v=new pn,x=sx(1.05,2.5);v.add(x.hoop,x.mesh),v.visible=!1,e.add(v);const d=new H(Tl.x,0,Tl.z),c=new H,m=new H,S=new H,M=new H;let T=Math.PI,w=0,g=.86,y=12.5,b=0,C=0,P=0,N=0,F=Ns,L=0,V=Fo,J=0,z=0,G=0,B=0,Y=0,Q=0,ve=0,De=0,$=0,oe=0,he=Bt[0].goose,ge=0,pe=null,Ue=!1,tt=!1,be=!1;const Ye=[],Be=(j,ue)=>{const R=d.x+c.x*.16,E=d.z+c.z*.16,O=ue?1:1-Math.exp(-j*7);S.x+=(R-S.x)*O,S.z+=(E-S.z)*O;const ie=y*(1+(he/Bt[0].goose-1)*.3),te=Math.cos(g)*ie;n.position.set(S.x+Math.sin(w)*te,.9+Math.sin(g)*ie,S.z+Math.cos(w)*te),b>.002&&(n.position.x+=(Math.random()-.5)*b,n.position.y+=(Math.random()-.5)*b,b*=Math.exp(-j*7)),n.lookAt(S.x,.9,S.z)},ke=()=>n.aspect>1?5.6:10.5,Mt=()=>{const j=ke(),ue=Math.atan2(d.x-l.x,d.z-l.z);let R=ue,E=1/0;for(let O=0;O<24;O+=1){const ie=ue+O/24*Math.PI*2,te=Math.sin(ie+.25),ce=Math.cos(ie+.25);let fe=1-Math.cos(ie-ue);fe+=Math.max(0,Math.abs(d.x+te*j)-Wn,Math.abs(d.z+ce*j)-Wn);for(const K of i.trees){const re=(K.x-d.x)*te+(K.z-d.z)*ce,de=Math.abs((K.x-d.x)*ce-(K.z-d.z)*te);re>0&&re<j+2&&de<2.4&&(fe+=4)}fe<E&&(E=fe,R=ie)}return R},pt=(j,ue)=>{const R=n.aspect>1,E=ke(),O=t.reducedMotion?.42:.42+Math.sin(N*.3)*.16,ie=C+O*(be?.6:1),te=d.x+Math.sin(ie)*E,ce=d.z+Math.cos(ie)*E,fe=ue?1:1-Math.exp(-j*3.2);n.position.x+=(te-n.position.x)*fe,n.position.y+=((R?2.1:3.4)-n.position.y)*fe,n.position.z+=(ce-n.position.z)*fe;const K=R?-E*.35:0;n.lookAt(d.x+Math.cos(ie)*K,R?1.35:-2,d.z-Math.sin(ie)*K)},qe=j=>{const ue=Rl(L),R=ue.next?` ${ue.missing} more makes you ${ue.next}.`:" There is no higher office.",E=rf(L,"sandwich");pe={won:j,title:ue.title,reason:(j?`Time. You collected ${E} and gave no receipts.`:`The park keeper netted you with ${E}.`)+R,results:[{label:"Picnickers taxed",value:String(ve)},{label:"Honks",value:String(Q)},{label:"Best grab streak",value:String(Y)},{label:"Tax bracket reached",value:`${oe+1} of ${Bt.length}`},{label:"Feathers left",value:`${V} of ${Fo}`}]},$=NR,C=Mt(),h.play(j?"win":"bagged"),j?(a.honk(),l.giveUp(),p.banner("TAX SEASON OVER!",`${rf(L,"sandwich")}: ${ue.title}`,"accent"),u.burst(d.x,2,d.z,ef),f(d.x,3,d.z,dr.grab,60)):(l.gloat(),v.position.set(d.x,2.6,d.z),v.visible=!0,p.banner("BAGGED!",`${rf(L,"sandwich")}: ${ue.title}`,"danger"),f(d.x,2.5,d.z,dr.hit,70))},Ve=()=>he/Bt[0].goose,rn=()=>{const j=Bt[oe];z=aR.cooldown,P=.5,Q+=1,a.honk(),a.beak.getWorldPosition(M),u.honk(d.x,d.z,j.range,3+oe*2),f(M.x,M.y+.6,M.z,dr.honk,18+oe*12),h.honk(oe),p.shout(IR[oe],M.x+Math.cos(w)*2.3,1.7*Ve(),M.z-Math.sin(w)*2.3,"plain","large",.5+oe*.08),t.reducedMotion||(b=Math.max(b,.22+oe*.12));const ue=1+oe*.22,R=s.honk(d.x,d.z,j.range,j.each,j.restock,(E,O,ie,te)=>o.toss(E,O,ie,te,(2.2+Math.random()*1.1)*ue));if(R.people>0){ve+=R.people,h.play("scream");for(const E of R.picnics)p.shout(s.cry(),E.x,2.4,E.z,"accent","medium",1.3),u.burst(E.x,1.2,E.z,L0);R.picnics.length>=3&&p.shout(`${R.picnics.length} PICNICS AT ONCE!`,d.x,4.2*Ve(),d.z,"accent","large",1.2)}else h.play("empty")},wt=()=>{V-=1;const j=d.x-l.x,ue=d.z-l.z,R=Math.hypot(j,ue)||1;if(u.burst(d.x,1.2,d.z,iR),f(d.x,2,d.z,dr.hit,55),t.reducedMotion||(b=Math.max(b,.7),p.hurt()),V<=0){qe(!1);return}m.set(j/R*11,0,ue/R*11),J=1.3,P=1.1,G=0,h.play("hit"),L-=o.spill(Math.min(lR,Math.ceil(L/3)),d.x,d.z),p.shout(V===1?"LAST FEATHER!":"OW! MY FEATHERS!",d.x,2.8,d.z,"danger","medium",1.2)},Ht=(j,ue)=>{w-=ue.look.x,g=Math.max(.5,Math.min(1.2,g-ue.look.y));const{x:R,y:E}=ue.move,O=Oo.speed*(1+(Ve()-1)*.35),ie=(Math.cos(w)*R-Math.sin(w)*E)*O,te=(-Math.sin(w)*R-Math.cos(w)*E)*O,ce=1-Math.exp(-j*Oo.grip);c.x+=(ie-c.x)*ce,c.z+=(te-c.z)*ce,d.x+=(c.x+m.x)*j,d.z+=(c.z+m.z)*j,m.multiplyScalar(Math.exp(-j*5));for(const K of _){const re=d.x-K.x,de=d.z-K.z,I=Math.hypot(re,de)||.001,se=K.r+Oo.radius*.8*Ve();I<se&&(d.x=K.x+re/I*se,d.z=K.z+de/I*se)}const fe=Wn-.5;d.x=Math.max(-fe,Math.min(fe,d.x)),d.z=Math.max(-fe,Math.min(fe,d.z)),Math.hypot(R,E)>.08&&(T=$d(T,Math.atan2(ie,te),14,j))},Ut=j=>{B-=j,B<=0&&(G=0);const ue=o.gather(d.x,d.z,Oo.reach*Ve());if(ue===0)return;L+=ue,G+=ue,B=LR,h.grab(G),Y=Math.max(Y,G),u.burst(d.x,1.1*Ve(),d.z,L0),f(d.x,2.2*Ve(),d.z,dr.grab,10+ue*3),a.gulp(),p.shout(`+${ue}`,d.x+(Math.random()-.5),2.4*Ve(),d.z,"plain",ue>=5?"large":"medium",.6);const R=Rl(L);Rl(L-ue).title!==R.title&&(p.shout(`${R.title.toUpperCase()}!`,d.x,3.6*Ve(),d.z,"accent","large",1.4),u.burst(d.x,2.4*Ve(),d.z,ef),h.play("rank"))},qt=j=>{oe=j;const ue=Bt[oe];p.banner(ue.caption,ue.detail,oe===Bt.length-1?"danger":"accent"),h.play("hike"),l.setNet(ue.net),u.burst(d.x,2*Ve(),d.z,ef),f(d.x,4,d.z,dr.hike,45),t.reducedMotion||(b=Math.max(b,.35));const R=s.open(ue.picnics);if(R.length>0){_=[...i.posts,...s.posts()];for(const E of R)p.shout("INCOMING!",E.x,3,E.z,"accent","medium",1.1)}},k=j=>j.device==="touch"?"Tap the Honk button":j.device==="gamepad"?"Right trigger or A":"Click or press Space",Qt=j=>{if(L>0||$>0||P>0)return null;const ue=o.nearest(d.x,d.z);if(ue)return{x:ue.x,z:ue.z,text:"GRAB IT",detail:""};const R=s.nearest(d.x,d.z);return R?R.people.some(O=>Math.hypot(O.x-d.x,O.z-d.z)<Bt[oe].range)?{x:d.x,z:d.z,text:"HONK!",detail:k(j)}:{x:R.x,z:R.z,text:"LUNCH",detail:j.device==="touch"?"Drag to waddle over":"Waddle over here"}:null},Je=()=>{t.hud.counter("sandwiches","Sandwiches",String(L)),t.hud.counter("time","Time",String(Math.ceil(Math.max(0,F)))),t.hud.meter("feathers","Feathers",V/Fo);const j=oe+1<Bt.length?Bt[oe+1]:null,ue=Ns-F,R=Bt[oe].at;t.hud.meter("hike",j?`Tax bracket ${oe+1} of ${Bt.length}`:"Top tax bracket",j?(ue-R)/(j.at-R):1);const E=Rl(L);t.hud.objective(Q===0?"Honk at a picnic":L===0?"Grab the sandwiches":E.next?`${E.missing} more: ${E.next}`:"Tax Authority. Keep honking")},ot=j=>{N+=j;const ue=Math.min(1,Math.hypot(c.x,c.z)/(Oo.speed*Ve())),R=Bt[oe].goose;he=is(he,R,5,j);const E=t.reducedMotion?0:Math.sin(N*22)*Math.min(.25,Math.abs(R-he))*.8;a.group.scale.setScalar(he+E),ge=is(ge,Bt[oe].glow,1.5,j),a.group.position.set(d.x,0,d.z),a.group.rotation.y=T,a.group.visible=!(J>0&&!t.reducedMotion&&Math.floor(N*15)%2===0),a.update(j,{pace:ue,swimming:Ue,caught:v.visible}),a.group.updateMatrixWorld(!0),v.visible&&(v.position.y=is(v.position.y,.08,16,j),v.rotation.z=Math.sin(N*21)*.04);for(const O of s.update(j,N,d.x,d.z,1+oe*.45))u.burst(O.x,.3,O.z,rR),f(O.x,2,O.z,dr.hike,25),h.play("land"),t.reducedMotion||(b=Math.max(b,.3));o.update(j,a.back,Wn-.8,1+oe*.2),u.update(j),i.update(N,d.x,d.z,ge)},xe=()=>{const j=n.aspect<.8;n.fov=j?58:50,y=j?15:n.aspect>1.9?11.8:12.5,n.updateProjectionMatrix()},ut=()=>{d.set(Tl.x,0,Tl.z),c.set(0,0,0),m.set(0,0,0),T=Math.PI,w=0,g=.86,b=0,F=Ns,L=0,V=Fo,J=0,z=0,G=0,B=0,Y=0,Q=0,ve=0,De=0,C=0,P=0,$=0,oe=0,he=Bt[0].goose,ge=0,pe=null,Ue=!1,v.visible=!1,s.reset(Bt[0].picnics),_=[...i.posts,...s.posts()],l.setNet(1),o.clear(),u.clear(),p.clear();const[j,ue]=W0[Math.floor(Math.random()*W0.length)];l.reset(j,ue)};return ut(),T=.25,l.reset(-13.5,-4),xe(),ot(0),pt(0,!0),{scene:e,camera:n,start(){ut(),tt=!0,be=!1,xe(),Be(0,!0),ot(0),Je(),h.play("whistle"),p.banner(Bt[0].caption,Bt[0].detail,"accent")},update(j,ue){if(!tt)return;const R=$<=0;if(R){const ie=Math.ceil(F);F-=j,F<5.5&&Math.ceil(F)!==ie&&F>0&&h.play("tick"),ie>X0&&F<=X0&&p.shout("LAST CALL!",d.x,4*Ve(),d.z,"danger","large",1.2);const te=uR(Ns-F);te>oe&&qt(te),J=Math.max(0,J-j),P=Math.max(0,P-j),z=Math.max(0,z-j),Ht(j,ue);const ce=i.inPond(d.x,d.z);ce!==Ue&&(Ue=ce,u.burst(d.x,.3,d.z,I0)),z<=0&&(ue.pressed("primary")||ue.pressed("jump")||ue.pressed("use"))&&rn(),De-=j,De<=0&&Math.hypot(c.x,c.z)>3&&(De=.09,u.burst(d.x,.12,d.z,Ue?I0:N0)),Ut(j)}else c.multiplyScalar(Math.exp(-j*8));const E=1-F/Ns,O=l.update(j,N,{x:d.x,z:d.z,vx:c.x,vz:c.z},E,_,i.inPond(l.x,l.z));if(R&&(O==="spotted"&&(h.play("whistle"),p.shout("OI! GOOSE!",l.x,3.4,l.z,"danger","medium",1.2)),O==="windup"&&h.play("windup"),O==="strike"&&(h.play("swipe"),u.burst(l.x+Math.sin(l.group.rotation.y)*1.6,.1,l.z+Math.cos(l.group.rotation.y)*1.6,N0),J<=0&&l.reaches(d.x,d.z)?wt():p.shout("MISSED",l.x,3.1,l.z,"plain","small",.7)),$<=0&&F<=0&&(F=0,qe(!0))),ot(j),Be(j,!1),h.update(j,$<=0,F<12?1:0),Ye.length=0,$<=0){const ie=s.nearest(d.x,d.z);ie&&Ye.push({x:ie.x,y:1,z:ie.z,tone:"accent",label:""}),Ye.push({x:l.x,y:1.2,z:l.z,tone:"danger",label:"!"})}p.draw(j,n,Ye,Qt(ue),t.reducedMotion),Je(),$>0&&pe&&($-=j,$<=0&&(tt=!1,be=!0,p.clear(),t.end(pe)))},idle(j){tt&&(tt=!1,be=!1,ut(),T=.25,l.reset(-13.5,-4)),c.set(0,0,0),J=0,be&&(T=$d(T,C+.25,5,j)),ot(j);for(const ue of s.list)ue.marker.visible=!1;be&&l.update(j,N,{x:d.x,z:d.z,vx:0,vz:0},0,_,!1),pt(j,!1),h.update(j,!1,0)},snapshot(){return{score:L,progress:Math.max(0,Math.min(1,1-F/Ns)),health:Math.max(0,V/Fo),stats:{speed:Math.round(Math.hypot(c.x,c.z)*10)/10,pile:o.carried,streak:G,feathers:V,honkRange:Bt[oe].range,bracket:oe+1,gooseSize:Math.round(he*100)/100,keeperSpeed:Math.round(l.speed*10)/10,secondsLeft:Math.round(Math.max(0,F)*10)/10}}},resize(){xe()}}}const UR={title:"Goose Tax",tagline:"You are a goose. Lunch is taxable.",briefing:"Honk at picnickers and grab the sandwiches they drop. The park keeper has a net and 45 seconds to stop you.",theme:Wi,actions:{primary:"Honk"},setup:DR},FR=["primary","secondary","jump","dash","use"],Y0=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],q0={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Pl={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},OR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},sf=56,kR=.16;class BR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,sf);this.stickVector={x:s/a*(l/sf),y:-o/a*(l/sf)};const u=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,_;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const v of n)Pl[v]&&a.add(Pl[v]);for(const v of this.tapped)Pl[v]&&a.add(Pl[v]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const v of l){if(!v||!v.connected)continue;const x=T=>Math.abs(v.axes[T]??0)>kR?v.axes[T]:0,d=x(0),c=x(1),m=x(2),S=x(3);let M=d!==0||c!==0||m!==0||S!==0;i+=d,r-=c,s+=m*2.6*e,o-=S*1.8*e;for(const[T,w]of Object.entries(OR))(h=v.buttons[Number(T)])!=null&&h.pressed&&(a.add(w),M=!0);(_=v.buttons[9])!=null&&_.pressed&&(u=!0),M&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const f=Math.hypot(i,r);f>1&&(i/=f,r/=f);const p=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*p,y:o*p*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const zR=[],of={items:zR},$0=of==null?void 0:of.items,fp=(Array.isArray($0)?$0:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),HR=new Set(fp.map(t=>t.id)),K0=fp.some(t=>t.kind==="coin"),Ll={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},GR={low:1,medium:1.5,high:2},VR={low:1e6,medium:16e5,high:16e5},Kd=new Set,Sn=t=>(t&&Kd.size<4e3&&Kd.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...Kd],writable:!1,configurable:!1});function we(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function WR(t,e){var ne;await Ix();let n={...Ll},i={},r=0;try{const D=JSON.parse(ln.loadSaved()||"{}");if(D&&typeof D=="object"){const W=D.settings||{};n={volume:typeof W.volume=="number"?Math.min(1,Math.max(0,W.volume)):Ll.volume,sensitivity:typeof W.sensitivity=="number"?Math.min(3,Math.max(.2,W.sensitivity)):Ll.sensitivity,invertY:W.invertY===!0,quality:["low","medium","high"].includes(W.quality)?W.quality:Ll.quality,reducedMotion:typeof W.reducedMotion=="boolean"?W.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},D.store&&typeof D.store=="object"&&(i=D.store),typeof D.best=="number"&&Number.isFinite(D.best)&&(r=Math.max(0,Math.floor(D.best)))}}catch{}const s=()=>ln.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=we("canvas",{id:"toki-view",tabindex:0}),f=we("canvas",{id:"toki-hud-canvas"}),p=we("div",{class:"toki-objective"}),h=we("div",{class:"toki-meters"}),_=we("div",{class:"toki-counters"}),v=we("div",{class:"toki-say",role:"status"}),x=we("div",{class:"toki-crosshair",hidden:!0}),d=we("div",{class:"toki-say-room"},[v]),c=we("div",{id:"toki-hud"},[p,h,_,d,x]),m=we("div",{class:"toki-safe"}),S=we("div",{class:"toki-stick",hidden:!0},[we("div",{class:"toki-knob"})]),M=we("div",{class:"toki-touch-buttons",hidden:!0}),T=we("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ut()}),w=we("div",{id:"toki-screen",hidden:!0}),g=we("div",{id:"toki-shell"},[u,f,c,S,M,T,w,m]);g.style.setProperty("--accent",t.theme.accent),g.style.setProperty("--ink",t.theme.ink),g.style.setProperty("--surface",t.theme.surface),e.replaceChildren(g),document.title=t.title;const y=new jA({canvas:u,antialias:n.quality!=="low",powerPreference:"high-performance"});y.shadowMap.enabled=n.quality!=="low",y.shadowMap.type=d_,y.toneMapping=Xh,y.info.autoReset=!1;let b=1,C=0,P=!1;const N=()=>{const D=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),W=Math.sqrt(VR[n.quality]/D),Z=Math.min(window.devicePixelRatio||1,GR[n.quality],W)*b;Math.abs(Z-y.getPixelRatio())>.01&&y.setPixelRatio(Z)};N();const F=new AudioContext,L=F.createGain(),V=F.createAnalyser();V.fftSize=512,L.gain.value=n.volume,L.connect(V),V.connect(F.destination);const J=new Float32Array(V.fftSize);let z=0;const G=new Map,B=new Map;let Y=0,Q=null,ve=!1;const De=[],$=()=>{const D=g.getBoundingClientRect(),W=e.clientWidth||1,Z=e.clientHeight||1,ae=kn=>{const Ui=kn.getBoundingClientRect();return Ui.width<1||Ui.height<1?null:Object.freeze({left:Math.floor(Ui.left-D.left),top:Math.floor(Ui.top-D.top),right:Math.ceil(Ui.right-D.left),bottom:Math.ceil(Ui.bottom-D.top)})},Se=window.getComputedStyle(m),le=kn=>Math.max(0,Math.round(parseFloat(kn)||0)),Re=Object.freeze({top:le(Se.paddingTop),right:le(Se.paddingRight),bottom:le(Se.paddingBottom),left:le(Se.paddingLeft)}),Oe=window.getComputedStyle(g).getPropertyValue("--toki-shape").trim(),Me=ae(p),He=ae(h),Qe=ae(_),Ft=ae(d),bn=ae(M),xi=ae(T);let Di=Re.left,vn=Re.top,Zn=W-Re.right,sn=Z-Re.bottom;for(const kn of[Me,xi,Qe,He,Ft])kn&&(kn.top+kn.bottom<Z?vn=Math.max(vn,kn.bottom):sn=Math.min(sn,kn.top));return bn&&bn.top<sn&&bn.bottom>vn&&((bn.left-Di)*(sn-vn)>=(Zn-Di)*(bn.top-vn)?Zn=Math.min(Zn,bn.left):sn=bn.top),Zn=Math.max(Di,Zn),sn=Math.max(vn,sn),Object.freeze({width:W,height:Z,shape:Oe==="upright"||Oe==="short"?Oe:"wide",touch:!T.hidden,inset:Re,objective:Me,meters:He,counters:Qe,say:Ft,actions:bn,pause:xi,free:Object.freeze({left:Di,top:vn,right:Zn,bottom:sn})})},oe={layout(){return Q??(Q=$())},onLayout(D){typeof D=="function"&&De.length<8&&De.push(D)},objective(D){p.textContent!==D&&(Q=null),p.textContent=Sn(D),p.hidden=!D},meter(D,W,Z){let ae=G.get(D);if(Z===null){ae==null||ae.row.remove(),G.delete(D),Q=null;return}if(!ae){Q=null;const Se=we("div",{class:"toki-meter-fill"}),le=we("div",{class:"toki-meter"},[we("span",{text:Sn(W)}),we("div",{class:"toki-meter-track"},[Se])]);h.append(le),ae={row:le,fill:Se},G.set(D,ae)}ae.fill.style.width=`${Math.round(Math.min(1,Math.max(0,Z))*100)}%`},counter(D,W,Z){let ae=B.get(D);if(Z===null){ae==null||ae.row.remove(),B.delete(D),Q=null;return}if(!ae){Q=null;const Se=we("strong"),le=we("div",{class:"toki-counter"},[we("span",{text:Sn(W)}),Se]);_.append(le),ae={row:le,value:Se},B.set(D,ae)}ae.value.textContent!==Z&&((ae.value.textContent||"").length!==Z.length&&(Q=null),ae.value.textContent=Sn(Z))},say(D,W=4){v.textContent=Sn(D),v.hidden=!D,Q=null,window.clearTimeout(Y),D&&(Y=window.setTimeout(()=>{v.hidden=!0,Q=null},W*1e3))},crosshair(D){x.hidden=!D},canvas:f},he=()=>{var D;oe.objective("");for(const W of[...G.keys()])oe.meter(W,"",null);for(const W of[...B.keys()])oe.counter(W,"",null);oe.say(""),oe.crosshair(!1),(D=f.getContext("2d"))==null||D.clearRect(0,0,f.width,f.height)};let ge=a?"preview":"title",pe=!1,Ue={title:"",reason:"",results:[],newBest:!1};const tt=(D,W)=>typeof D=="string"||typeof D=="number"?String(D).replace(/\s+/g," ").trim().slice(0,W):"",be={renderer:y,audio:{ctx:F,out:L},hud:oe,owns:D=>HR.has(D)&&ln.owns(D),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(D,W){const Z=document.createElement("canvas");return Z.width=Math.max(1,Math.min(4096,Math.floor(D))),Z.height=Math.max(1,Math.min(4096,Math.floor(W))),Z},end(D){if(ge!=="playing")return;ge="ended",pe=!!(D!=null&&D.won),Be.releaseAll(),pt();const W=Math.max(0,Math.floor(qe.snapshot().score||0)),Z=(Array.isArray(D==null?void 0:D.results)?D.results:[]).slice(0,6).map(Se=>({label:tt(Se==null?void 0:Se.label,24),value:tt(Se==null?void 0:Se.value,24)})).filter(Se=>Se.label&&Se.value),ae=W>r;ae&&(r=W,s()),Ue={title:tt(D==null?void 0:D.title,40),reason:tt(D==null?void 0:D.reason,160),results:Z,newBest:ae},ln.gameOver(W,pe),ie("ended")},store:{get:D=>i[D],set(D,W){D.length>32||Object.keys(i).length>=16&&!(D in i)||(i[D]=typeof W=="string"?W.slice(0,120):W,s())}}};if(a){const D=(o.get("preview")||"").split(",").filter(Boolean);ln.setOwnedForPreview(D),c.hidden=!0;const W=new F_;W.background=new Xe(1645345),W.add(new V_(14673663,2105898,1.1));const Z=new Wd(16777215,2.4);Z.position.set(3,5,4),Z.castShadow=!0,W.add(Z);const ae=new Wd(10467327,1.2);ae.position.set(-4,2,-3),W.add(ae);const Se=new xt(new co(1.6,48),new jy({color:2369070,roughness:.9}));Se.rotation.x=-Math.PI/2,Se.receiveShadow=!0,W.add(Se);const le=t.preview?t.preview(be,D):new pn,Re=new Or().setFromObject(le),Oe=Re.getSize(new H),Me=Re.getCenter(new H),He=1.5/Math.max(Oe.x,Oe.y,Oe.z,.001),Qe=new pn;le.position.sub(Me),Qe.add(le),Qe.scale.setScalar(He),Qe.position.y=Oe.y*He/2+.02,W.add(Qe);const Ft=new Gn(38,1,.1,50);Ft.position.set(2.1,1.5,2.6),Ft.lookAt(0,.7,0);const bn=()=>{const vn=e.clientWidth||1,Zn=e.clientHeight||1;y.setSize(vn,Zn,!1),Ft.aspect=vn/Zn,Ft.updateProjectionMatrix()};new ResizeObserver(bn).observe(e),bn();let xi=0;const Di=vn=>{l||(Qe.rotation.y=vn*6e-4),y.info.reset(),y.render(W,Ft),xi+=1,ln.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:xi,runSeconds:0,fps:0,triangles:y.info.render.triangles,drawCalls:y.info.render.calls,shadows:!0,audioPeak:0,camera:[Ft.position.x,Ft.position.y,Ft.position.z],yaw:0,pitch:0,device:"keyboard"}),xi===3&&ln.ready(),window.requestAnimationFrame(Di)};window.requestAnimationFrame(Di);return}const Ye=FR.filter(D=>typeof t.actions[D]=="string"),Be=new BR({surface:u,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{ge==="playing"?Ut():ge==="paused"&&Je==="pause"&&qt()},onTouch:()=>{ot=!0,xe()},onStick:D=>{S.hidden=!D,D&&(S.style.left=`${D.x}px`,S.style.top=`${D.y}px`,S.firstElementChild.style.transform=`translate(${D.dx}px, ${D.dy}px)`)}});for(const D of Ye){const W=we("button",{type:"button",class:`toki-touch toki-touch-${D}`,text:Sn(t.actions[D])}),Z=ae=>Se=>{Se.preventDefault(),Be.setTouchAction(D,ae)};W.addEventListener("pointerdown",Z(!0));for(const ae of["pointerup","pointercancel","pointerleave"])W.addEventListener(ae,Z(!1));M.append(W)}let ke=!1;const Mt=()=>{var D;if(Be.device==="keyboard")try{const W=u.requestPointerLock();(D=W==null?void 0:W.catch)==null||D.call(W,()=>{})}catch{}},pt=()=>{document.pointerLockElement&&document.exitPointerLock(),ke=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?ke=!0:ke&&ge==="playing"&&(ke=!1,Ut())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ge==="playing"&&Ut()}),u.addEventListener("pointerdown",D=>{window.focus(),ge==="playing"&&D.pointerType==="mouse"&&Mt()});const qe=t.setup(be),Ve={};for(const D of t.options||[])Ve[D.id]=((ne=D.choices[0])==null?void 0:ne.id)??"";let rn=0,wt=0;const Ht=()=>{he(),Be.releaseAll(),qe.start({...Ve}),rn=0,wt=0,z=0,ge="playing",ie(null),F.resume(),ln.gameplayStart(),Mt(),P=!1,C=0},Ut=()=>{ge==="playing"&&(ge="paused",Be.releaseAll(),pt(),F.suspend(),ie("pause"))},qt=()=>{ge==="paused"&&(ge="playing",ie(null),F.resume(),Mt())},k=()=>{he(),ge="title",F.resume(),ie("title")};ln.onPause(()=>Ut()),ln.onContinue(()=>{ge!=="ended"||pe||!K0||!qe.resume||(Be.releaseAll(),qe.resume(),ge="playing",ie(null),F.resume())}),window.addEventListener("keydown",D=>{D.code!=="Enter"||D.repeat||Je!=="title"&&Je!=="ended"&&Je!=="pause"||(D.preventDefault(),Je==="pause"?qt():Ht())});const Qt=D=>{var W;D&&(window.parent===window||(W=navigator.userActivation)!=null&&W.hasBeenActive)&&D.focus({preventScroll:!0})};let Je=null,ot=!1;function xe(){const D=ot&&Je===null;M.hidden===D&&(Q=null,ve=!0),M.hidden=!D,T.hidden=!D}let ut="title";const j=(D,W,Z,ae=!1)=>we("button",{id:D,type:"button",class:ae?"toki-button toki-primary":"toki-button",text:W,onclick:Z}),ue=(D,W,Z,ae)=>we("div",{class:"toki-field"},[we("span",{class:"toki-label",text:D}),we("div",{class:"toki-segmented",role:"group","aria-label":D},W.map(Se=>we("button",{type:"button",class:"toki-segment","aria-pressed":String(Z()===Se.id),text:Se.label,onclick:()=>{ae(Se.id),ie(Je)}})))]),R=(D,W,Z,ae,Se,le)=>{const Re=we("input",{type:"range",min:W,max:Z,step:ae,value:Se,"aria-label":D,oninput:()=>{le(Number(Re.value)),s()}});return we("label",{class:"toki-field"},[we("span",{class:"toki-label",text:D}),Re])},E=(D,W,Z)=>{const ae=we("input",{type:"checkbox","aria-label":D,oninput:()=>{Z(ae.checked),s()}});return ae.checked=W,we("label",{class:"toki-field toki-toggle"},[we("span",{class:"toki-label",text:D}),ae])},O=()=>fp.length>0&&ln.hasStore()?j("toki-store","Store",()=>ln.openStore()):null;function ie(D){if(Je=D,xe(),w.hidden=D===null,w.dataset.screen=D??"",c.hidden=ge!=="playing"&&ge!=="paused",Q=null,D===null){w.replaceChildren(),Qt(u);return}let W;if(D==="title")W=we("div",{class:"toki-panel toki-title"},[we("h1",{text:Sn(t.title)}),we("p",{class:"toki-tagline",text:Sn(t.tagline)}),we("p",{class:"toki-briefing",text:Sn(t.briefing)}),...(t.options||[]).map(Z=>ue(Sn(Z.label),Z.choices.map(ae=>({id:ae.id,label:Sn(ae.label)})),()=>Ve[Z.id],ae=>{Ve[Z.id]=ae})),we("div",{class:"toki-row"},[j("toki-play","Play",Ht,!0),O(),j("toki-settings","Settings",()=>{ut="title",ie("settings")}),j("toki-controls","Controls",()=>{ut="title",ie("controls")})])]);else if(D==="pause")W=we("div",{class:"toki-panel"},[we("h2",{text:"Paused"}),we("div",{class:"toki-column"},[j("toki-resume","Resume",qt,!0),O(),j("toki-settings","Settings",()=>{ut="pause",ie("settings")}),j("toki-controls","Controls",()=>{ut="pause",ie("controls")}),j("toki-restart","Restart",Ht),j("toki-title","Quit to title",k)])]);else if(D==="ended"){const Z=Math.max(0,Math.floor(qe.snapshot().score||0)),ae=Se=>Se.toLocaleString("en-US");W=we("div",{class:`toki-panel toki-ended ${pe?"toki-won":"toki-lost"}`},[we("p",{class:"toki-tagline",text:pe?"Run complete":"Run over"}),we("h2",{text:Sn(Ue.title)||(pe?"You made it":"Not this time")}),Ue.reason?we("p",{class:"toki-briefing",text:Sn(Ue.reason)}):null,we("div",{class:"toki-scoreline"},[we("div",{class:"toki-score"},[we("span",{class:"toki-label",text:"Score"}),we("strong",{text:ae(Z)})]),we("div",{class:"toki-score toki-best"},[we("span",{class:"toki-label",text:Ue.newBest?"New best":"Best"}),we("strong",{text:ae(Math.max(r,Z))})])]),Ue.results.length?we("dl",{class:"toki-results"},Ue.results.flatMap(Se=>[we("dt",{text:Sn(Se.label)}),we("dd",{text:Sn(Se.value)})])):null,we("div",{class:"toki-row"},[j("toki-again","Play again",Ht,!0),!pe&&K0&&qe.resume&&ln.hasContinue()?j("toki-continue","Continue",()=>ln.offerContinue()):null,O(),j("toki-title","Title",k)])])}else if(D==="settings")W=we("div",{class:"toki-panel"},[we("h2",{text:"Settings"}),R("Volume",0,1,.05,n.volume,Z=>{n.volume=Z,L.gain.value=Z}),R("Look sensitivity",.2,3,.1,n.sensitivity,Z=>{n.sensitivity=Z}),E("Invert look up and down",n.invertY,Z=>{n.invertY=Z}),ue("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,Z=>{n.quality=Z,y.shadowMap.enabled=Z!=="low",b=1,P=!1,C=0,N(),s()}),E("Reduce motion",n.reducedMotion,Z=>{n.reducedMotion=Z}),we("div",{class:"toki-row"},[j("toki-back","Back",()=>ie(ut),!0)])]);else{const Z=[["Move",Y0[0][1],"Left stick"],["Look",Y0[1][1],"Right stick"],...Ye.map(ae=>[t.actions[ae],q0[ae].keyboard,q0[ae].controller]),["Pause","Esc or P","Start"]];W=we("div",{class:"toki-panel"},[we("h2",{text:"Controls"}),we("table",{class:"toki-table"},[we("thead",{},[we("tr",{},[we("th",{text:""}),we("th",{text:"Keyboard and mouse"}),we("th",{text:"Controller"})])]),we("tbody",{},Z.map(([ae,Se,le])=>we("tr",{},[we("th",{text:ae}),we("td",{text:Se}),we("td",{text:le})])))]),we("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),we("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),we("div",{class:"toki-row"},[j("toki-back","Back",()=>ie(ut),!0)])])}w.replaceChildren(W),w.scrollTop=0,Qt(W.querySelector(".toki-primary"))}const te=()=>{var Z;const D=e.clientWidth||1,W=e.clientHeight||1;N(),y.setSize(D,W,!1),qe.camera.aspect=D/W,qe.camera.updateProjectionMatrix(),f.width=D,f.height=W,Q=null,ve=!0,(Z=qe.resize)==null||Z.call(qe,D,W)};new ResizeObserver(te).observe(e),te();const ce=new H,fe=new H,K=[];let re=performance.now(),de=0,I=0;const se=D=>{var Me;const W=(D-re)/1e3;re=D;const Z=Math.min(Math.max(W,0),1/20);if(I+=1,ve){ve=!1;const He=oe.layout();for(const Qe of De)Qe(He)}ge==="playing"?(Be.beginFrame(Z),qe.update(Z,Be),rn+=1,wt+=Z):(ge==="title"||ge==="ended")&&((Me=qe.idle)==null||Me.call(qe,Z)),y.info.reset(),qe.render?qe.render(y):y.render(qe.scene,qe.camera);const ae=W>.25;ge!=="paused"&&!ae&&(K.push(W),K.length>90&&K.shift());const Se=K.reduce((He,Qe)=>He+Qe,0)/Math.max(1,K.length),le=Se>0?1/Se:0;if(I%6===0&&F.state==="running"){V.getFloatTimeDomainData(J);let He=0;for(let Qe=0;Qe<J.length;Qe+=1)He+=J[Qe]*J[Qe];z=Math.max(z,Math.sqrt(He/J.length))}if(ae)de=0;else if(ge!=="paused"&&K.length>=45&&!P){if(C>0)le<C*1.1&&(P=!0,b=1,N(),K.length=0),C=0,de=0;else if(de=le<50?de+W:0,de>1.5&&b>.5){const He=b===1;He&&(C=le),b=Math.max(.5,b*(He?.7:.85)),N(),de=0,K.length=0}}const Re=qe.snapshot();qe.camera.getWorldPosition(fe),qe.camera.getWorldDirection(ce);const Oe={phase:ge,score:Math.max(0,Math.floor(Re.score||0)),progress:Math.min(1,Math.max(0,Re.progress||0)),health:Math.min(1,Math.max(0,Re.health??1)),stats:Re.stats||{},tick:rn,runSeconds:wt,fps:le,triangles:y.info.render.triangles,drawCalls:y.info.render.calls,shadows:y.shadowMap.enabled,audioPeak:z,camera:[fe.x,fe.y,fe.z],yaw:Math.atan2(ce.x,ce.z),pitch:Math.asin(Math.max(-1,Math.min(1,ce.y))),device:Be.device};ln.report(Oe),I===2&&ln.ready(),window.requestAnimationFrame(se)};ie("title"),window.requestAnimationFrame(se)}function XR(){const t=qo.useRef(null),e=qo.useRef(!1);return qo.useEffect(()=>{e.current||!t.current||(e.current=!0,WR(UR,t.current))},[]),ag.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}f_(document.getElementById("root")).render(ag.jsx(XR,{}));
