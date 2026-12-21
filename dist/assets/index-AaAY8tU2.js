(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var ng={exports:{}},Iu={},ig={exports:{}},Ze={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ra=Symbol.for("react.element"),gx=Symbol.for("react.portal"),vx=Symbol.for("react.fragment"),_x=Symbol.for("react.strict_mode"),xx=Symbol.for("react.profiler"),Sx=Symbol.for("react.provider"),Mx=Symbol.for("react.context"),yx=Symbol.for("react.forward_ref"),Ex=Symbol.for("react.suspense"),wx=Symbol.for("react.memo"),Tx=Symbol.for("react.lazy"),Cp=Symbol.iterator;function Ax(t){return t===null||typeof t!="object"?null:(t=Cp&&t[Cp]||t["@@iterator"],typeof t=="function"?t:null)}var rg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},sg=Object.assign,og={};function ho(t,e,n){this.props=t,this.context=e,this.refs=og,this.updater=n||rg}ho.prototype.isReactComponent={};ho.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ho.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function ag(){}ag.prototype=ho.prototype;function th(t,e,n){this.props=t,this.context=e,this.refs=og,this.updater=n||rg}var nh=th.prototype=new ag;nh.constructor=th;sg(nh,ho.prototype);nh.isPureReactComponent=!0;var bp=Array.isArray,lg=Object.prototype.hasOwnProperty,ih={current:null},ug={key:!0,ref:!0,__self:!0,__source:!0};function cg(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)lg.call(e,i)&&!ug.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Ra,type:t,key:s,ref:o,props:r,_owner:ih.current}}function Rx(t,e){return{$$typeof:Ra,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function rh(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ra}function Cx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Pp=/\/+/g;function tc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Cx(""+t.key):e.toString(36)}function Dl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Ra:case gx:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+tc(o,0):i,bp(r)?(n="",t!=null&&(n=t.replace(Pp,"$&/")+"/"),Dl(r,e,n,"",function(u){return u})):r!=null&&(rh(r)&&(r=Rx(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Pp,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",bp(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+tc(s,a);o+=Dl(s,e,n,l,r)}else if(l=Ax(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+tc(s,a++),o+=Dl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function ka(t,e,n){if(t==null)return t;var i=[],r=0;return Dl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function bx(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var An={current:null},Ul={transition:null},Px={ReactCurrentDispatcher:An,ReactCurrentBatchConfig:Ul,ReactCurrentOwner:ih};function fg(){throw Error("act(...) is not supported in production builds of React.")}Ze.Children={map:ka,forEach:function(t,e,n){ka(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return ka(t,function(){e++}),e},toArray:function(t){return ka(t,function(e){return e})||[]},only:function(t){if(!rh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Ze.Component=ho;Ze.Fragment=vx;Ze.Profiler=xx;Ze.PureComponent=th;Ze.StrictMode=_x;Ze.Suspense=Ex;Ze.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Px;Ze.act=fg;Ze.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=sg({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=ih.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)lg.call(e,l)&&!ug.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:Ra,type:t.type,key:r,ref:s,props:i,_owner:o}};Ze.createContext=function(t){return t={$$typeof:Mx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Sx,_context:t},t.Consumer=t};Ze.createElement=cg;Ze.createFactory=function(t){var e=cg.bind(null,t);return e.type=t,e};Ze.createRef=function(){return{current:null}};Ze.forwardRef=function(t){return{$$typeof:yx,render:t}};Ze.isValidElement=rh;Ze.lazy=function(t){return{$$typeof:Tx,_payload:{_status:-1,_result:t},_init:bx}};Ze.memo=function(t,e){return{$$typeof:wx,type:t,compare:e===void 0?null:e}};Ze.startTransition=function(t){var e=Ul.transition;Ul.transition={};try{t()}finally{Ul.transition=e}};Ze.unstable_act=fg;Ze.useCallback=function(t,e){return An.current.useCallback(t,e)};Ze.useContext=function(t){return An.current.useContext(t)};Ze.useDebugValue=function(){};Ze.useDeferredValue=function(t){return An.current.useDeferredValue(t)};Ze.useEffect=function(t,e){return An.current.useEffect(t,e)};Ze.useId=function(){return An.current.useId()};Ze.useImperativeHandle=function(t,e,n){return An.current.useImperativeHandle(t,e,n)};Ze.useInsertionEffect=function(t,e){return An.current.useInsertionEffect(t,e)};Ze.useLayoutEffect=function(t,e){return An.current.useLayoutEffect(t,e)};Ze.useMemo=function(t,e){return An.current.useMemo(t,e)};Ze.useReducer=function(t,e,n){return An.current.useReducer(t,e,n)};Ze.useRef=function(t){return An.current.useRef(t)};Ze.useState=function(t){return An.current.useState(t)};Ze.useSyncExternalStore=function(t,e,n){return An.current.useSyncExternalStore(t,e,n)};Ze.useTransition=function(){return An.current.useTransition()};Ze.version="18.3.1";ig.exports=Ze;var qo=ig.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lx=qo,Nx=Symbol.for("react.element"),Ix=Symbol.for("react.fragment"),Dx=Object.prototype.hasOwnProperty,Ux=Lx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Fx={key:!0,ref:!0,__self:!0,__source:!0};function dg(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Dx.call(e,i)&&!Fx.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Nx,type:t,key:s,ref:o,props:r,_owner:Ux.current}}Iu.Fragment=Ix;Iu.jsx=dg;Iu.jsxs=dg;ng.exports=Iu;var hg=ng.exports;const Ox="arcade-sdk",kx="arcade-host",pg=2,df=/^[a-z][a-z0-9-]{1,23}$/,mg=4096;let Fl={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Lp=!1,hf=new Set,pf="",mf=null,$o=!1,gf=null,ko=!1,Ol="",zo=null;function Xr(t){window.parent!==window&&window.parent.postMessage({ns:Ox,v:pg,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==kx||e.v!==pg||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(hf=new Set(e.owned.filter(n=>typeof n=="string"&&df.test(n))),typeof e.saved=="string"&&e.saved.length<=mg&&(pf=e.saved),ko=e.store===!0,Ol=typeof e.coin=="string"&&df.test(e.coin)?e.coin:"",zo==null||zo(),zo=null):e.type==="continue"&&$o&&mf?($o=!1,mf()):e.type==="pause"&&gf&&gf())});function zx(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);zo=()=>{window.clearTimeout(n),e()},Xr({type:"hello"})})}const un={ready(){Lp||(Lp=!0,Xr({type:"ready"}))},gameplayStart(){$o=!1,Xr({type:"gameplayStart"})},gameOver(t,e){$o=!e,Xr({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){Fl=t},owns(t){return hf.has(t)},setOwnedForPreview(t){hf=new Set(t.filter(e=>df.test(e)))},onContinue(t){mf=t},onPause(t){gf=t},hasStore(){return ko},hasContinue(){return ko&&Ol!==""},openStore(){ko&&Xr({type:"store"})},offerContinue(){ko&&Ol&&$o&&Xr({type:"store",item:Ol})},loadSaved(){return pf},save(t){t.length>mg||(pf=t,Xr({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Fl,stats:{...Fl.stats},camera:[...Fl.camera]}),writable:!1,configurable:!1});var gg={exports:{}},$n={},vg={exports:{}},_g={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(H,z){var Y=H.length;H.push(z);e:for(;0<Y;){var ee=Y-1>>>1,pe=H[ee];if(0<r(pe,z))H[ee]=z,H[Y]=pe,Y=ee;else break e}}function n(H){return H.length===0?null:H[0]}function i(H){if(H.length===0)return null;var z=H[0],Y=H.pop();if(Y!==z){H[0]=Y;e:for(var ee=0,pe=H.length,De=pe>>>1;ee<De;){var ie=2*(ee+1)-1,de=H[ie],he=ie+1,oe=H[he];if(0>r(de,Y))he<pe&&0>r(oe,de)?(H[ee]=oe,H[he]=Y,ee=he):(H[ee]=de,H[ie]=Y,ee=ie);else if(he<pe&&0>r(oe,Y))H[ee]=oe,H[he]=Y,ee=he;else break e}}return z}function r(H,z){var Y=H.sortIndex-z.sortIndex;return Y!==0?Y:H.id-z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],u=[],f=1,p=null,h=3,x=!1,v=!1,w=!1,d=typeof setTimeout=="function"?setTimeout:null,c=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(H){for(var z=n(u);z!==null;){if(z.callback===null)i(u);else if(z.startTime<=H)i(u),z.sortIndex=z.expirationTime,e(l,z);else break;z=n(u)}}function S(H){if(w=!1,_(H),!v)if(n(l)!==null)v=!0,Z(M);else{var z=n(u);z!==null&&G(S,z.startTime-H)}}function M(H,z){v=!1,w&&(w=!1,c(y),y=-1),x=!0;var Y=h;try{for(_(z),p=n(l);p!==null&&(!(p.expirationTime>z)||H&&!L());){var ee=p.callback;if(typeof ee=="function"){p.callback=null,h=p.priorityLevel;var pe=ee(p.expirationTime<=z);z=t.unstable_now(),typeof pe=="function"?p.callback=pe:p===n(l)&&i(l),_(z)}else i(l);p=n(l)}if(p!==null)var De=!0;else{var ie=n(u);ie!==null&&G(S,ie.startTime-z),De=!1}return De}finally{p=null,h=Y,x=!1}}var T=!1,g=null,y=-1,C=5,R=-1;function L(){return!(t.unstable_now()-R<C)}function D(){if(g!==null){var H=t.unstable_now();R=H;var z=!0;try{z=g(!0,H)}finally{z?I():(T=!1,g=null)}}else T=!1}var I;if(typeof m=="function")I=function(){m(D)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,k=P.port2;P.port1.onmessage=D,I=function(){k.postMessage(null)}}else I=function(){d(D,0)};function Z(H){g=H,T||(T=!0,I())}function G(H,z){y=d(function(){H(t.unstable_now())},z)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(H){H.callback=null},t.unstable_continueExecution=function(){v||x||(v=!0,Z(M))},t.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<H?Math.floor(1e3/H):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(H){switch(h){case 1:case 2:case 3:var z=3;break;default:z=h}var Y=h;h=z;try{return H()}finally{h=Y}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(H,z){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var Y=h;h=H;try{return z()}finally{h=Y}},t.unstable_scheduleCallback=function(H,z,Y){var ee=t.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?ee+Y:ee):Y=ee,H){case 1:var pe=-1;break;case 2:pe=250;break;case 5:pe=1073741823;break;case 4:pe=1e4;break;default:pe=5e3}return pe=Y+pe,H={id:f++,callback:z,priorityLevel:H,startTime:Y,expirationTime:pe,sortIndex:-1},Y>ee?(H.sortIndex=Y,e(u,H),n(l)===null&&H===n(u)&&(w?(c(y),y=-1):w=!0,G(S,Y-ee))):(H.sortIndex=pe,e(l,H),v||x||(v=!0,Z(M))),H},t.unstable_shouldYield=L,t.unstable_wrapCallback=function(H){var z=h;return function(){var Y=h;h=z;try{return H.apply(this,arguments)}finally{h=Y}}}})(_g);vg.exports=_g;var Bx=vg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hx=qo,qn=Bx;function me(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var xg=new Set,sa={};function hs(t,e){eo(t,e),eo(t+"Capture",e)}function eo(t,e){for(sa[t]=e,t=0;t<e.length;t++)xg.add(e[t])}var er=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),vf=Object.prototype.hasOwnProperty,Gx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Np={},Ip={};function Vx(t){return vf.call(Ip,t)?!0:vf.call(Np,t)?!1:Gx.test(t)?Ip[t]=!0:(Np[t]=!0,!1)}function Wx(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Xx(t,e,n,i){if(e===null||typeof e>"u"||Wx(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Rn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var sn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){sn[t]=new Rn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];sn[e]=new Rn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){sn[t]=new Rn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){sn[t]=new Rn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){sn[t]=new Rn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){sn[t]=new Rn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){sn[t]=new Rn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){sn[t]=new Rn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){sn[t]=new Rn(t,5,!1,t.toLowerCase(),null,!1,!1)});var sh=/[\-:]([a-z])/g;function oh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(sh,oh);sn[e]=new Rn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(sh,oh);sn[e]=new Rn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(sh,oh);sn[e]=new Rn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){sn[t]=new Rn(t,1,!1,t.toLowerCase(),null,!1,!1)});sn.xlinkHref=new Rn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){sn[t]=new Rn(t,1,!1,t.toLowerCase(),null,!0,!0)});function ah(t,e,n,i){var r=sn.hasOwnProperty(e)?sn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Xx(e,n,r,i)&&(n=null),i||r===null?Vx(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var sr=Hx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,za=Symbol.for("react.element"),Ds=Symbol.for("react.portal"),Us=Symbol.for("react.fragment"),lh=Symbol.for("react.strict_mode"),_f=Symbol.for("react.profiler"),Sg=Symbol.for("react.provider"),Mg=Symbol.for("react.context"),uh=Symbol.for("react.forward_ref"),xf=Symbol.for("react.suspense"),Sf=Symbol.for("react.suspense_list"),ch=Symbol.for("react.memo"),hr=Symbol.for("react.lazy"),yg=Symbol.for("react.offscreen"),Dp=Symbol.iterator;function Mo(t){return t===null||typeof t!="object"?null:(t=Dp&&t[Dp]||t["@@iterator"],typeof t=="function"?t:null)}var It=Object.assign,nc;function Bo(t){if(nc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);nc=e&&e[1]||""}return`
`+nc+t}var ic=!1;function rc(t,e){if(!t||ic)return"";ic=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{ic=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Bo(t):""}function Yx(t){switch(t.tag){case 5:return Bo(t.type);case 16:return Bo("Lazy");case 13:return Bo("Suspense");case 19:return Bo("SuspenseList");case 0:case 2:case 15:return t=rc(t.type,!1),t;case 11:return t=rc(t.type.render,!1),t;case 1:return t=rc(t.type,!0),t;default:return""}}function Mf(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Us:return"Fragment";case Ds:return"Portal";case _f:return"Profiler";case lh:return"StrictMode";case xf:return"Suspense";case Sf:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Mg:return(t.displayName||"Context")+".Consumer";case Sg:return(t._context.displayName||"Context")+".Provider";case uh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ch:return e=t.displayName||null,e!==null?e:Mf(t.type)||"Memo";case hr:e=t._payload,t=t._init;try{return Mf(t(e))}catch{}}return null}function qx(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Mf(e);case 8:return e===lh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Lr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Eg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function $x(t){var e=Eg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Ba(t){t._valueTracker||(t._valueTracker=$x(t))}function wg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Eg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function tu(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function yf(t,e){var n=e.checked;return It({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Up(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Lr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Tg(t,e){e=e.checked,e!=null&&ah(t,"checked",e,!1)}function Ef(t,e){Tg(t,e);var n=Lr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?wf(t,e.type,n):e.hasOwnProperty("defaultValue")&&wf(t,e.type,Lr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Fp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function wf(t,e,n){(e!=="number"||tu(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Ho=Array.isArray;function Ys(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Lr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Tf(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(me(91));return It({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Op(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(me(92));if(Ho(n)){if(1<n.length)throw Error(me(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Lr(n)}}function Ag(t,e){var n=Lr(e.value),i=Lr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function kp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Rg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Af(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Rg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ha,Cg=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Ha=Ha||document.createElement("div"),Ha.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ha.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function oa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Ko={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Kx=["Webkit","ms","Moz","O"];Object.keys(Ko).forEach(function(t){Kx.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Ko[e]=Ko[t]})});function bg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Ko.hasOwnProperty(t)&&Ko[t]?(""+e).trim():e+"px"}function Pg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=bg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var Zx=It({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Rf(t,e){if(e){if(Zx[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(me(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(me(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(me(61))}if(e.style!=null&&typeof e.style!="object")throw Error(me(62))}}function Cf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var bf=null;function fh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Pf=null,qs=null,$s=null;function zp(t){if(t=Pa(t)){if(typeof Pf!="function")throw Error(me(280));var e=t.stateNode;e&&(e=ku(e),Pf(t.stateNode,t.type,e))}}function Lg(t){qs?$s?$s.push(t):$s=[t]:qs=t}function Ng(){if(qs){var t=qs,e=$s;if($s=qs=null,zp(t),e)for(t=0;t<e.length;t++)zp(e[t])}}function Ig(t,e){return t(e)}function Dg(){}var sc=!1;function Ug(t,e,n){if(sc)return t(e,n);sc=!0;try{return Ig(t,e,n)}finally{sc=!1,(qs!==null||$s!==null)&&(Dg(),Ng())}}function aa(t,e){var n=t.stateNode;if(n===null)return null;var i=ku(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(me(231,e,typeof n));return n}var Lf=!1;if(er)try{var yo={};Object.defineProperty(yo,"passive",{get:function(){Lf=!0}}),window.addEventListener("test",yo,yo),window.removeEventListener("test",yo,yo)}catch{Lf=!1}function Jx(t,e,n,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(f){this.onError(f)}}var Zo=!1,nu=null,iu=!1,Nf=null,Qx={onError:function(t){Zo=!0,nu=t}};function jx(t,e,n,i,r,s,o,a,l){Zo=!1,nu=null,Jx.apply(Qx,arguments)}function eS(t,e,n,i,r,s,o,a,l){if(jx.apply(this,arguments),Zo){if(Zo){var u=nu;Zo=!1,nu=null}else throw Error(me(198));iu||(iu=!0,Nf=u)}}function ps(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Fg(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Bp(t){if(ps(t)!==t)throw Error(me(188))}function tS(t){var e=t.alternate;if(!e){if(e=ps(t),e===null)throw Error(me(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Bp(r),t;if(s===i)return Bp(r),e;s=s.sibling}throw Error(me(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(me(189))}}if(n.alternate!==i)throw Error(me(190))}if(n.tag!==3)throw Error(me(188));return n.stateNode.current===n?t:e}function Og(t){return t=tS(t),t!==null?kg(t):null}function kg(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=kg(t);if(e!==null)return e;t=t.sibling}return null}var zg=qn.unstable_scheduleCallback,Hp=qn.unstable_cancelCallback,nS=qn.unstable_shouldYield,iS=qn.unstable_requestPaint,Ft=qn.unstable_now,rS=qn.unstable_getCurrentPriorityLevel,dh=qn.unstable_ImmediatePriority,Bg=qn.unstable_UserBlockingPriority,ru=qn.unstable_NormalPriority,sS=qn.unstable_LowPriority,Hg=qn.unstable_IdlePriority,Du=null,bi=null;function oS(t){if(bi&&typeof bi.onCommitFiberRoot=="function")try{bi.onCommitFiberRoot(Du,t,void 0,(t.current.flags&128)===128)}catch{}}var gi=Math.clz32?Math.clz32:uS,aS=Math.log,lS=Math.LN2;function uS(t){return t>>>=0,t===0?32:31-(aS(t)/lS|0)|0}var Ga=64,Va=4194304;function Go(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function su(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=Go(a):(s&=o,s!==0&&(i=Go(s)))}else o=n&~r,o!==0?i=Go(o):s!==0&&(i=Go(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-gi(e),r=1<<n,i|=t[n],e&=~r;return i}function cS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function fS(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-gi(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=cS(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function If(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Gg(){var t=Ga;return Ga<<=1,!(Ga&4194240)&&(Ga=64),t}function oc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Ca(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-gi(e),t[e]=n}function dS(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-gi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function hh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-gi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var pt=0;function Vg(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Wg,ph,Xg,Yg,qg,Df=!1,Wa=[],Er=null,wr=null,Tr=null,la=new Map,ua=new Map,gr=[],hS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Gp(t,e){switch(t){case"focusin":case"focusout":Er=null;break;case"dragenter":case"dragleave":wr=null;break;case"mouseover":case"mouseout":Tr=null;break;case"pointerover":case"pointerout":la.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ua.delete(e.pointerId)}}function Eo(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Pa(e),e!==null&&ph(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function pS(t,e,n,i,r){switch(e){case"focusin":return Er=Eo(Er,t,e,n,i,r),!0;case"dragenter":return wr=Eo(wr,t,e,n,i,r),!0;case"mouseover":return Tr=Eo(Tr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return la.set(s,Eo(la.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,ua.set(s,Eo(ua.get(s)||null,t,e,n,i,r)),!0}return!1}function $g(t){var e=Kr(t.target);if(e!==null){var n=ps(e);if(n!==null){if(e=n.tag,e===13){if(e=Fg(n),e!==null){t.blockedOn=e,qg(t.priority,function(){Xg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function kl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Uf(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);bf=i,n.target.dispatchEvent(i),bf=null}else return e=Pa(n),e!==null&&ph(e),t.blockedOn=n,!1;e.shift()}return!0}function Vp(t,e,n){kl(t)&&n.delete(e)}function mS(){Df=!1,Er!==null&&kl(Er)&&(Er=null),wr!==null&&kl(wr)&&(wr=null),Tr!==null&&kl(Tr)&&(Tr=null),la.forEach(Vp),ua.forEach(Vp)}function wo(t,e){t.blockedOn===e&&(t.blockedOn=null,Df||(Df=!0,qn.unstable_scheduleCallback(qn.unstable_NormalPriority,mS)))}function ca(t){function e(r){return wo(r,t)}if(0<Wa.length){wo(Wa[0],t);for(var n=1;n<Wa.length;n++){var i=Wa[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Er!==null&&wo(Er,t),wr!==null&&wo(wr,t),Tr!==null&&wo(Tr,t),la.forEach(e),ua.forEach(e),n=0;n<gr.length;n++)i=gr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<gr.length&&(n=gr[0],n.blockedOn===null);)$g(n),n.blockedOn===null&&gr.shift()}var Ks=sr.ReactCurrentBatchConfig,ou=!0;function gS(t,e,n,i){var r=pt,s=Ks.transition;Ks.transition=null;try{pt=1,mh(t,e,n,i)}finally{pt=r,Ks.transition=s}}function vS(t,e,n,i){var r=pt,s=Ks.transition;Ks.transition=null;try{pt=4,mh(t,e,n,i)}finally{pt=r,Ks.transition=s}}function mh(t,e,n,i){if(ou){var r=Uf(t,e,n,i);if(r===null)gc(t,e,i,au,n),Gp(t,i);else if(pS(r,t,e,n,i))i.stopPropagation();else if(Gp(t,i),e&4&&-1<hS.indexOf(t)){for(;r!==null;){var s=Pa(r);if(s!==null&&Wg(s),s=Uf(t,e,n,i),s===null&&gc(t,e,i,au,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else gc(t,e,i,null,n)}}var au=null;function Uf(t,e,n,i){if(au=null,t=fh(i),t=Kr(t),t!==null)if(e=ps(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Fg(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return au=t,null}function Kg(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(rS()){case dh:return 1;case Bg:return 4;case ru:case sS:return 16;case Hg:return 536870912;default:return 16}default:return 16}}var xr=null,gh=null,zl=null;function Zg(){if(zl)return zl;var t,e=gh,n=e.length,i,r="value"in xr?xr.value:xr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return zl=r.slice(t,1<i?1-i:void 0)}function Bl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Xa(){return!0}function Wp(){return!1}function Kn(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Xa:Wp,this.isPropagationStopped=Wp,this}return It(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Xa)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Xa)},persist:function(){},isPersistent:Xa}),e}var po={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vh=Kn(po),ba=It({},po,{view:0,detail:0}),_S=Kn(ba),ac,lc,To,Uu=It({},ba,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_h,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==To&&(To&&t.type==="mousemove"?(ac=t.screenX-To.screenX,lc=t.screenY-To.screenY):lc=ac=0,To=t),ac)},movementY:function(t){return"movementY"in t?t.movementY:lc}}),Xp=Kn(Uu),xS=It({},Uu,{dataTransfer:0}),SS=Kn(xS),MS=It({},ba,{relatedTarget:0}),uc=Kn(MS),yS=It({},po,{animationName:0,elapsedTime:0,pseudoElement:0}),ES=Kn(yS),wS=It({},po,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),TS=Kn(wS),AS=It({},po,{data:0}),Yp=Kn(AS),RS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},CS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},bS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function PS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=bS[t])?!!e[t]:!1}function _h(){return PS}var LS=It({},ba,{key:function(t){if(t.key){var e=RS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Bl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?CS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_h,charCode:function(t){return t.type==="keypress"?Bl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Bl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),NS=Kn(LS),IS=It({},Uu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qp=Kn(IS),DS=It({},ba,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_h}),US=Kn(DS),FS=It({},po,{propertyName:0,elapsedTime:0,pseudoElement:0}),OS=Kn(FS),kS=It({},Uu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),zS=Kn(kS),BS=[9,13,27,32],xh=er&&"CompositionEvent"in window,Jo=null;er&&"documentMode"in document&&(Jo=document.documentMode);var HS=er&&"TextEvent"in window&&!Jo,Jg=er&&(!xh||Jo&&8<Jo&&11>=Jo),$p=" ",Kp=!1;function Qg(t,e){switch(t){case"keyup":return BS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function jg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Fs=!1;function GS(t,e){switch(t){case"compositionend":return jg(e);case"keypress":return e.which!==32?null:(Kp=!0,$p);case"textInput":return t=e.data,t===$p&&Kp?null:t;default:return null}}function VS(t,e){if(Fs)return t==="compositionend"||!xh&&Qg(t,e)?(t=Zg(),zl=gh=xr=null,Fs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Jg&&e.locale!=="ko"?null:e.data;default:return null}}var WS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!WS[t.type]:e==="textarea"}function ev(t,e,n,i){Lg(i),e=lu(e,"onChange"),0<e.length&&(n=new vh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Qo=null,fa=null;function XS(t){fv(t,0)}function Fu(t){var e=zs(t);if(wg(e))return t}function YS(t,e){if(t==="change")return e}var tv=!1;if(er){var cc;if(er){var fc="oninput"in document;if(!fc){var Jp=document.createElement("div");Jp.setAttribute("oninput","return;"),fc=typeof Jp.oninput=="function"}cc=fc}else cc=!1;tv=cc&&(!document.documentMode||9<document.documentMode)}function Qp(){Qo&&(Qo.detachEvent("onpropertychange",nv),fa=Qo=null)}function nv(t){if(t.propertyName==="value"&&Fu(fa)){var e=[];ev(e,fa,t,fh(t)),Ug(XS,e)}}function qS(t,e,n){t==="focusin"?(Qp(),Qo=e,fa=n,Qo.attachEvent("onpropertychange",nv)):t==="focusout"&&Qp()}function $S(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Fu(fa)}function KS(t,e){if(t==="click")return Fu(e)}function ZS(t,e){if(t==="input"||t==="change")return Fu(e)}function JS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var _i=typeof Object.is=="function"?Object.is:JS;function da(t,e){if(_i(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!vf.call(e,r)||!_i(t[r],e[r]))return!1}return!0}function jp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function em(t,e){var n=jp(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=jp(n)}}function iv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?iv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function rv(){for(var t=window,e=tu();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=tu(t.document)}return e}function Sh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function QS(t){var e=rv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&iv(n.ownerDocument.documentElement,n)){if(i!==null&&Sh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=em(n,s);var o=em(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var jS=er&&"documentMode"in document&&11>=document.documentMode,Os=null,Ff=null,jo=null,Of=!1;function tm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Of||Os==null||Os!==tu(i)||(i=Os,"selectionStart"in i&&Sh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),jo&&da(jo,i)||(jo=i,i=lu(Ff,"onSelect"),0<i.length&&(e=new vh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Os)))}function Ya(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var ks={animationend:Ya("Animation","AnimationEnd"),animationiteration:Ya("Animation","AnimationIteration"),animationstart:Ya("Animation","AnimationStart"),transitionend:Ya("Transition","TransitionEnd")},dc={},sv={};er&&(sv=document.createElement("div").style,"AnimationEvent"in window||(delete ks.animationend.animation,delete ks.animationiteration.animation,delete ks.animationstart.animation),"TransitionEvent"in window||delete ks.transitionend.transition);function Ou(t){if(dc[t])return dc[t];if(!ks[t])return t;var e=ks[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in sv)return dc[t]=e[n];return t}var ov=Ou("animationend"),av=Ou("animationiteration"),lv=Ou("animationstart"),uv=Ou("transitionend"),cv=new Map,nm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Dr(t,e){cv.set(t,e),hs(e,[t])}for(var hc=0;hc<nm.length;hc++){var pc=nm[hc],eM=pc.toLowerCase(),tM=pc[0].toUpperCase()+pc.slice(1);Dr(eM,"on"+tM)}Dr(ov,"onAnimationEnd");Dr(av,"onAnimationIteration");Dr(lv,"onAnimationStart");Dr("dblclick","onDoubleClick");Dr("focusin","onFocus");Dr("focusout","onBlur");Dr(uv,"onTransitionEnd");eo("onMouseEnter",["mouseout","mouseover"]);eo("onMouseLeave",["mouseout","mouseover"]);eo("onPointerEnter",["pointerout","pointerover"]);eo("onPointerLeave",["pointerout","pointerover"]);hs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));hs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));hs("onBeforeInput",["compositionend","keypress","textInput","paste"]);hs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));hs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));hs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Vo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),nM=new Set("cancel close invalid load scroll toggle".split(" ").concat(Vo));function im(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,eS(i,e,void 0,t),t.currentTarget=null}function fv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;im(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;im(r,a,u),s=l}}}if(iu)throw t=Nf,iu=!1,Nf=null,t}function wt(t,e){var n=e[Gf];n===void 0&&(n=e[Gf]=new Set);var i=t+"__bubble";n.has(i)||(dv(e,t,2,!1),n.add(i))}function mc(t,e,n){var i=0;e&&(i|=4),dv(n,t,i,e)}var qa="_reactListening"+Math.random().toString(36).slice(2);function ha(t){if(!t[qa]){t[qa]=!0,xg.forEach(function(n){n!=="selectionchange"&&(nM.has(n)||mc(n,!1,t),mc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[qa]||(e[qa]=!0,mc("selectionchange",!1,e))}}function dv(t,e,n,i){switch(Kg(e)){case 1:var r=gS;break;case 4:r=vS;break;default:r=mh}n=r.bind(null,e,n,t),r=void 0,!Lf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function gc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Kr(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Ug(function(){var u=s,f=fh(n),p=[];e:{var h=cv.get(t);if(h!==void 0){var x=vh,v=t;switch(t){case"keypress":if(Bl(n)===0)break e;case"keydown":case"keyup":x=NS;break;case"focusin":v="focus",x=uc;break;case"focusout":v="blur",x=uc;break;case"beforeblur":case"afterblur":x=uc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=Xp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=SS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=US;break;case ov:case av:case lv:x=ES;break;case uv:x=OS;break;case"scroll":x=_S;break;case"wheel":x=zS;break;case"copy":case"cut":case"paste":x=TS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=qp}var w=(e&4)!==0,d=!w&&t==="scroll",c=w?h!==null?h+"Capture":null:h;w=[];for(var m=u,_;m!==null;){_=m;var S=_.stateNode;if(_.tag===5&&S!==null&&(_=S,c!==null&&(S=aa(m,c),S!=null&&w.push(pa(m,S,_)))),d)break;m=m.return}0<w.length&&(h=new x(h,v,null,n,f),p.push({event:h,listeners:w}))}}if(!(e&7)){e:{if(h=t==="mouseover"||t==="pointerover",x=t==="mouseout"||t==="pointerout",h&&n!==bf&&(v=n.relatedTarget||n.fromElement)&&(Kr(v)||v[tr]))break e;if((x||h)&&(h=f.window===f?f:(h=f.ownerDocument)?h.defaultView||h.parentWindow:window,x?(v=n.relatedTarget||n.toElement,x=u,v=v?Kr(v):null,v!==null&&(d=ps(v),v!==d||v.tag!==5&&v.tag!==6)&&(v=null)):(x=null,v=u),x!==v)){if(w=Xp,S="onMouseLeave",c="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(w=qp,S="onPointerLeave",c="onPointerEnter",m="pointer"),d=x==null?h:zs(x),_=v==null?h:zs(v),h=new w(S,m+"leave",x,n,f),h.target=d,h.relatedTarget=_,S=null,Kr(f)===u&&(w=new w(c,m+"enter",v,n,f),w.target=_,w.relatedTarget=d,S=w),d=S,x&&v)t:{for(w=x,c=v,m=0,_=w;_;_=_s(_))m++;for(_=0,S=c;S;S=_s(S))_++;for(;0<m-_;)w=_s(w),m--;for(;0<_-m;)c=_s(c),_--;for(;m--;){if(w===c||c!==null&&w===c.alternate)break t;w=_s(w),c=_s(c)}w=null}else w=null;x!==null&&rm(p,h,x,w,!1),v!==null&&d!==null&&rm(p,d,v,w,!0)}}e:{if(h=u?zs(u):window,x=h.nodeName&&h.nodeName.toLowerCase(),x==="select"||x==="input"&&h.type==="file")var M=YS;else if(Zp(h))if(tv)M=ZS;else{M=$S;var T=qS}else(x=h.nodeName)&&x.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(M=KS);if(M&&(M=M(t,u))){ev(p,M,n,f);break e}T&&T(t,h,u),t==="focusout"&&(T=h._wrapperState)&&T.controlled&&h.type==="number"&&wf(h,"number",h.value)}switch(T=u?zs(u):window,t){case"focusin":(Zp(T)||T.contentEditable==="true")&&(Os=T,Ff=u,jo=null);break;case"focusout":jo=Ff=Os=null;break;case"mousedown":Of=!0;break;case"contextmenu":case"mouseup":case"dragend":Of=!1,tm(p,n,f);break;case"selectionchange":if(jS)break;case"keydown":case"keyup":tm(p,n,f)}var g;if(xh)e:{switch(t){case"compositionstart":var y="onCompositionStart";break e;case"compositionend":y="onCompositionEnd";break e;case"compositionupdate":y="onCompositionUpdate";break e}y=void 0}else Fs?Qg(t,n)&&(y="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(y="onCompositionStart");y&&(Jg&&n.locale!=="ko"&&(Fs||y!=="onCompositionStart"?y==="onCompositionEnd"&&Fs&&(g=Zg()):(xr=f,gh="value"in xr?xr.value:xr.textContent,Fs=!0)),T=lu(u,y),0<T.length&&(y=new Yp(y,t,null,n,f),p.push({event:y,listeners:T}),g?y.data=g:(g=jg(n),g!==null&&(y.data=g)))),(g=HS?GS(t,n):VS(t,n))&&(u=lu(u,"onBeforeInput"),0<u.length&&(f=new Yp("onBeforeInput","beforeinput",null,n,f),p.push({event:f,listeners:u}),f.data=g))}fv(p,e)})}function pa(t,e,n){return{instance:t,listener:e,currentTarget:n}}function lu(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=aa(t,n),s!=null&&i.unshift(pa(t,s,r)),s=aa(t,e),s!=null&&i.push(pa(t,s,r))),t=t.return}return i}function _s(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function rm(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=aa(n,s),l!=null&&o.unshift(pa(n,l,a))):r||(l=aa(n,s),l!=null&&o.push(pa(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var iM=/\r\n?/g,rM=/\u0000|\uFFFD/g;function sm(t){return(typeof t=="string"?t:""+t).replace(iM,`
`).replace(rM,"")}function $a(t,e,n){if(e=sm(e),sm(t)!==e&&n)throw Error(me(425))}function uu(){}var kf=null,zf=null;function Bf(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Hf=typeof setTimeout=="function"?setTimeout:void 0,sM=typeof clearTimeout=="function"?clearTimeout:void 0,om=typeof Promise=="function"?Promise:void 0,oM=typeof queueMicrotask=="function"?queueMicrotask:typeof om<"u"?function(t){return om.resolve(null).then(t).catch(aM)}:Hf;function aM(t){setTimeout(function(){throw t})}function vc(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ca(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ca(e)}function Ar(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function am(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var mo=Math.random().toString(36).slice(2),Ai="__reactFiber$"+mo,ma="__reactProps$"+mo,tr="__reactContainer$"+mo,Gf="__reactEvents$"+mo,lM="__reactListeners$"+mo,uM="__reactHandles$"+mo;function Kr(t){var e=t[Ai];if(e)return e;for(var n=t.parentNode;n;){if(e=n[tr]||n[Ai]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=am(t);t!==null;){if(n=t[Ai])return n;t=am(t)}return e}t=n,n=t.parentNode}return null}function Pa(t){return t=t[Ai]||t[tr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function zs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(me(33))}function ku(t){return t[ma]||null}var Vf=[],Bs=-1;function Ur(t){return{current:t}}function Tt(t){0>Bs||(t.current=Vf[Bs],Vf[Bs]=null,Bs--)}function yt(t,e){Bs++,Vf[Bs]=t.current,t.current=e}var Nr={},vn=Ur(Nr),Dn=Ur(!1),rs=Nr;function to(t,e){var n=t.type.contextTypes;if(!n)return Nr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Un(t){return t=t.childContextTypes,t!=null}function cu(){Tt(Dn),Tt(vn)}function lm(t,e,n){if(vn.current!==Nr)throw Error(me(168));yt(vn,e),yt(Dn,n)}function hv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(me(108,qx(t)||"Unknown",r));return It({},n,i)}function fu(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Nr,rs=vn.current,yt(vn,t),yt(Dn,Dn.current),!0}function um(t,e,n){var i=t.stateNode;if(!i)throw Error(me(169));n?(t=hv(t,e,rs),i.__reactInternalMemoizedMergedChildContext=t,Tt(Dn),Tt(vn),yt(vn,t)):Tt(Dn),yt(Dn,n)}var Wi=null,zu=!1,_c=!1;function pv(t){Wi===null?Wi=[t]:Wi.push(t)}function cM(t){zu=!0,pv(t)}function Fr(){if(!_c&&Wi!==null){_c=!0;var t=0,e=pt;try{var n=Wi;for(pt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Wi=null,zu=!1}catch(r){throw Wi!==null&&(Wi=Wi.slice(t+1)),zg(dh,Fr),r}finally{pt=e,_c=!1}}return null}var Hs=[],Gs=0,du=null,hu=0,jn=[],ei=0,ss=null,$i=1,Ki="";function Yr(t,e){Hs[Gs++]=hu,Hs[Gs++]=du,du=t,hu=e}function mv(t,e,n){jn[ei++]=$i,jn[ei++]=Ki,jn[ei++]=ss,ss=t;var i=$i;t=Ki;var r=32-gi(i)-1;i&=~(1<<r),n+=1;var s=32-gi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,$i=1<<32-gi(e)+r|n<<r|i,Ki=s+t}else $i=1<<s|n<<r|i,Ki=t}function Mh(t){t.return!==null&&(Yr(t,1),mv(t,1,0))}function yh(t){for(;t===du;)du=Hs[--Gs],Hs[Gs]=null,hu=Hs[--Gs],Hs[Gs]=null;for(;t===ss;)ss=jn[--ei],jn[ei]=null,Ki=jn[--ei],jn[ei]=null,$i=jn[--ei],jn[ei]=null}var Yn=null,Xn=null,At=!1,di=null;function gv(t,e){var n=ti(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function cm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Yn=t,Xn=Ar(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Yn=t,Xn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ss!==null?{id:$i,overflow:Ki}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=ti(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Yn=t,Xn=null,!0):!1;default:return!1}}function Wf(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Xf(t){if(At){var e=Xn;if(e){var n=e;if(!cm(t,e)){if(Wf(t))throw Error(me(418));e=Ar(n.nextSibling);var i=Yn;e&&cm(t,e)?gv(i,n):(t.flags=t.flags&-4097|2,At=!1,Yn=t)}}else{if(Wf(t))throw Error(me(418));t.flags=t.flags&-4097|2,At=!1,Yn=t}}}function fm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Yn=t}function Ka(t){if(t!==Yn)return!1;if(!At)return fm(t),At=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Bf(t.type,t.memoizedProps)),e&&(e=Xn)){if(Wf(t))throw vv(),Error(me(418));for(;e;)gv(t,e),e=Ar(e.nextSibling)}if(fm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(me(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Xn=Ar(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Xn=null}}else Xn=Yn?Ar(t.stateNode.nextSibling):null;return!0}function vv(){for(var t=Xn;t;)t=Ar(t.nextSibling)}function no(){Xn=Yn=null,At=!1}function Eh(t){di===null?di=[t]:di.push(t)}var fM=sr.ReactCurrentBatchConfig;function Ao(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(me(309));var i=n.stateNode}if(!i)throw Error(me(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(me(284));if(!n._owner)throw Error(me(290,t))}return t}function Za(t,e){throw t=Object.prototype.toString.call(e),Error(me(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function dm(t){var e=t._init;return e(t._payload)}function _v(t){function e(c,m){if(t){var _=c.deletions;_===null?(c.deletions=[m],c.flags|=16):_.push(m)}}function n(c,m){if(!t)return null;for(;m!==null;)e(c,m),m=m.sibling;return null}function i(c,m){for(c=new Map;m!==null;)m.key!==null?c.set(m.key,m):c.set(m.index,m),m=m.sibling;return c}function r(c,m){return c=Pr(c,m),c.index=0,c.sibling=null,c}function s(c,m,_){return c.index=_,t?(_=c.alternate,_!==null?(_=_.index,_<m?(c.flags|=2,m):_):(c.flags|=2,m)):(c.flags|=1048576,m)}function o(c){return t&&c.alternate===null&&(c.flags|=2),c}function a(c,m,_,S){return m===null||m.tag!==6?(m=Tc(_,c.mode,S),m.return=c,m):(m=r(m,_),m.return=c,m)}function l(c,m,_,S){var M=_.type;return M===Us?f(c,m,_.props.children,S,_.key):m!==null&&(m.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===hr&&dm(M)===m.type)?(S=r(m,_.props),S.ref=Ao(c,m,_),S.return=c,S):(S=ql(_.type,_.key,_.props,null,c.mode,S),S.ref=Ao(c,m,_),S.return=c,S)}function u(c,m,_,S){return m===null||m.tag!==4||m.stateNode.containerInfo!==_.containerInfo||m.stateNode.implementation!==_.implementation?(m=Ac(_,c.mode,S),m.return=c,m):(m=r(m,_.children||[]),m.return=c,m)}function f(c,m,_,S,M){return m===null||m.tag!==7?(m=es(_,c.mode,S,M),m.return=c,m):(m=r(m,_),m.return=c,m)}function p(c,m,_){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Tc(""+m,c.mode,_),m.return=c,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case za:return _=ql(m.type,m.key,m.props,null,c.mode,_),_.ref=Ao(c,null,m),_.return=c,_;case Ds:return m=Ac(m,c.mode,_),m.return=c,m;case hr:var S=m._init;return p(c,S(m._payload),_)}if(Ho(m)||Mo(m))return m=es(m,c.mode,_,null),m.return=c,m;Za(c,m)}return null}function h(c,m,_,S){var M=m!==null?m.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return M!==null?null:a(c,m,""+_,S);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case za:return _.key===M?l(c,m,_,S):null;case Ds:return _.key===M?u(c,m,_,S):null;case hr:return M=_._init,h(c,m,M(_._payload),S)}if(Ho(_)||Mo(_))return M!==null?null:f(c,m,_,S,null);Za(c,_)}return null}function x(c,m,_,S,M){if(typeof S=="string"&&S!==""||typeof S=="number")return c=c.get(_)||null,a(m,c,""+S,M);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case za:return c=c.get(S.key===null?_:S.key)||null,l(m,c,S,M);case Ds:return c=c.get(S.key===null?_:S.key)||null,u(m,c,S,M);case hr:var T=S._init;return x(c,m,_,T(S._payload),M)}if(Ho(S)||Mo(S))return c=c.get(_)||null,f(m,c,S,M,null);Za(m,S)}return null}function v(c,m,_,S){for(var M=null,T=null,g=m,y=m=0,C=null;g!==null&&y<_.length;y++){g.index>y?(C=g,g=null):C=g.sibling;var R=h(c,g,_[y],S);if(R===null){g===null&&(g=C);break}t&&g&&R.alternate===null&&e(c,g),m=s(R,m,y),T===null?M=R:T.sibling=R,T=R,g=C}if(y===_.length)return n(c,g),At&&Yr(c,y),M;if(g===null){for(;y<_.length;y++)g=p(c,_[y],S),g!==null&&(m=s(g,m,y),T===null?M=g:T.sibling=g,T=g);return At&&Yr(c,y),M}for(g=i(c,g);y<_.length;y++)C=x(g,c,y,_[y],S),C!==null&&(t&&C.alternate!==null&&g.delete(C.key===null?y:C.key),m=s(C,m,y),T===null?M=C:T.sibling=C,T=C);return t&&g.forEach(function(L){return e(c,L)}),At&&Yr(c,y),M}function w(c,m,_,S){var M=Mo(_);if(typeof M!="function")throw Error(me(150));if(_=M.call(_),_==null)throw Error(me(151));for(var T=M=null,g=m,y=m=0,C=null,R=_.next();g!==null&&!R.done;y++,R=_.next()){g.index>y?(C=g,g=null):C=g.sibling;var L=h(c,g,R.value,S);if(L===null){g===null&&(g=C);break}t&&g&&L.alternate===null&&e(c,g),m=s(L,m,y),T===null?M=L:T.sibling=L,T=L,g=C}if(R.done)return n(c,g),At&&Yr(c,y),M;if(g===null){for(;!R.done;y++,R=_.next())R=p(c,R.value,S),R!==null&&(m=s(R,m,y),T===null?M=R:T.sibling=R,T=R);return At&&Yr(c,y),M}for(g=i(c,g);!R.done;y++,R=_.next())R=x(g,c,y,R.value,S),R!==null&&(t&&R.alternate!==null&&g.delete(R.key===null?y:R.key),m=s(R,m,y),T===null?M=R:T.sibling=R,T=R);return t&&g.forEach(function(D){return e(c,D)}),At&&Yr(c,y),M}function d(c,m,_,S){if(typeof _=="object"&&_!==null&&_.type===Us&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case za:e:{for(var M=_.key,T=m;T!==null;){if(T.key===M){if(M=_.type,M===Us){if(T.tag===7){n(c,T.sibling),m=r(T,_.props.children),m.return=c,c=m;break e}}else if(T.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===hr&&dm(M)===T.type){n(c,T.sibling),m=r(T,_.props),m.ref=Ao(c,T,_),m.return=c,c=m;break e}n(c,T);break}else e(c,T);T=T.sibling}_.type===Us?(m=es(_.props.children,c.mode,S,_.key),m.return=c,c=m):(S=ql(_.type,_.key,_.props,null,c.mode,S),S.ref=Ao(c,m,_),S.return=c,c=S)}return o(c);case Ds:e:{for(T=_.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===_.containerInfo&&m.stateNode.implementation===_.implementation){n(c,m.sibling),m=r(m,_.children||[]),m.return=c,c=m;break e}else{n(c,m);break}else e(c,m);m=m.sibling}m=Ac(_,c.mode,S),m.return=c,c=m}return o(c);case hr:return T=_._init,d(c,m,T(_._payload),S)}if(Ho(_))return v(c,m,_,S);if(Mo(_))return w(c,m,_,S);Za(c,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,m!==null&&m.tag===6?(n(c,m.sibling),m=r(m,_),m.return=c,c=m):(n(c,m),m=Tc(_,c.mode,S),m.return=c,c=m),o(c)):n(c,m)}return d}var io=_v(!0),xv=_v(!1),pu=Ur(null),mu=null,Vs=null,wh=null;function Th(){wh=Vs=mu=null}function Ah(t){var e=pu.current;Tt(pu),t._currentValue=e}function Yf(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Zs(t,e){mu=t,wh=Vs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Nn=!0),t.firstContext=null)}function ii(t){var e=t._currentValue;if(wh!==t)if(t={context:t,memoizedValue:e,next:null},Vs===null){if(mu===null)throw Error(me(308));Vs=t,mu.dependencies={lanes:0,firstContext:t}}else Vs=Vs.next=t;return e}var Zr=null;function Rh(t){Zr===null?Zr=[t]:Zr.push(t)}function Sv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Rh(e)):(n.next=r.next,r.next=n),e.interleaved=n,nr(t,i)}function nr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var pr=!1;function Ch(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Mv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ji(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Rr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,st&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,nr(t,n)}return r=i.interleaved,r===null?(e.next=e,Rh(i)):(e.next=r.next,r.next=e),i.interleaved=e,nr(t,n)}function Hl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,hh(t,n)}}function hm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function gu(t,e,n,i){var r=t.updateQueue;pr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var f=t.alternate;f!==null&&(f=f.updateQueue,a=f.lastBaseUpdate,a!==o&&(a===null?f.firstBaseUpdate=u:a.next=u,f.lastBaseUpdate=l))}if(s!==null){var p=r.baseState;o=0,f=u=l=null,a=s;do{var h=a.lane,x=a.eventTime;if((i&h)===h){f!==null&&(f=f.next={eventTime:x,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var v=t,w=a;switch(h=e,x=n,w.tag){case 1:if(v=w.payload,typeof v=="function"){p=v.call(x,p,h);break e}p=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=w.payload,h=typeof v=="function"?v.call(x,p,h):v,h==null)break e;p=It({},p,h);break e;case 2:pr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else x={eventTime:x,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},f===null?(u=f=x,l=p):f=f.next=x,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(f===null&&(l=p),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);as|=o,t.lanes=o,t.memoizedState=p}}function pm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(me(191,r));r.call(i)}}}var La={},Pi=Ur(La),ga=Ur(La),va=Ur(La);function Jr(t){if(t===La)throw Error(me(174));return t}function bh(t,e){switch(yt(va,e),yt(ga,t),yt(Pi,La),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Af(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Af(e,t)}Tt(Pi),yt(Pi,e)}function ro(){Tt(Pi),Tt(ga),Tt(va)}function yv(t){Jr(va.current);var e=Jr(Pi.current),n=Af(e,t.type);e!==n&&(yt(ga,t),yt(Pi,n))}function Ph(t){ga.current===t&&(Tt(Pi),Tt(ga))}var bt=Ur(0);function vu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var xc=[];function Lh(){for(var t=0;t<xc.length;t++)xc[t]._workInProgressVersionPrimary=null;xc.length=0}var Gl=sr.ReactCurrentDispatcher,Sc=sr.ReactCurrentBatchConfig,os=0,Nt=null,Vt=null,Qt=null,_u=!1,ea=!1,_a=0,dM=0;function cn(){throw Error(me(321))}function Nh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!_i(t[n],e[n]))return!1;return!0}function Ih(t,e,n,i,r,s){if(os=s,Nt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Gl.current=t===null||t.memoizedState===null?gM:vM,t=n(i,r),ea){s=0;do{if(ea=!1,_a=0,25<=s)throw Error(me(301));s+=1,Qt=Vt=null,e.updateQueue=null,Gl.current=_M,t=n(i,r)}while(ea)}if(Gl.current=xu,e=Vt!==null&&Vt.next!==null,os=0,Qt=Vt=Nt=null,_u=!1,e)throw Error(me(300));return t}function Dh(){var t=_a!==0;return _a=0,t}function wi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Qt===null?Nt.memoizedState=Qt=t:Qt=Qt.next=t,Qt}function ri(){if(Vt===null){var t=Nt.alternate;t=t!==null?t.memoizedState:null}else t=Vt.next;var e=Qt===null?Nt.memoizedState:Qt.next;if(e!==null)Qt=e,Vt=t;else{if(t===null)throw Error(me(310));Vt=t,t={memoizedState:Vt.memoizedState,baseState:Vt.baseState,baseQueue:Vt.baseQueue,queue:Vt.queue,next:null},Qt===null?Nt.memoizedState=Qt=t:Qt=Qt.next=t}return Qt}function xa(t,e){return typeof e=="function"?e(t):e}function Mc(t){var e=ri(),n=e.queue;if(n===null)throw Error(me(311));n.lastRenderedReducer=t;var i=Vt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var f=u.lane;if((os&f)===f)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var p={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=p,o=i):l=l.next=p,Nt.lanes|=f,as|=f}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,_i(i,e.memoizedState)||(Nn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Nt.lanes|=s,as|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function yc(t){var e=ri(),n=e.queue;if(n===null)throw Error(me(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);_i(s,e.memoizedState)||(Nn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Ev(){}function wv(t,e){var n=Nt,i=ri(),r=e(),s=!_i(i.memoizedState,r);if(s&&(i.memoizedState=r,Nn=!0),i=i.queue,Uh(Rv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Qt!==null&&Qt.memoizedState.tag&1){if(n.flags|=2048,Sa(9,Av.bind(null,n,i,r,e),void 0,null),jt===null)throw Error(me(349));os&30||Tv(n,e,r)}return r}function Tv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Nt.updateQueue,e===null?(e={lastEffect:null,stores:null},Nt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Av(t,e,n,i){e.value=n,e.getSnapshot=i,Cv(e)&&bv(t)}function Rv(t,e,n){return n(function(){Cv(e)&&bv(t)})}function Cv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!_i(t,n)}catch{return!0}}function bv(t){var e=nr(t,1);e!==null&&vi(e,t,1,-1)}function mm(t){var e=wi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:xa,lastRenderedState:t},e.queue=t,t=t.dispatch=mM.bind(null,Nt,t),[e.memoizedState,t]}function Sa(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Nt.updateQueue,e===null?(e={lastEffect:null,stores:null},Nt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Pv(){return ri().memoizedState}function Vl(t,e,n,i){var r=wi();Nt.flags|=t,r.memoizedState=Sa(1|e,n,void 0,i===void 0?null:i)}function Bu(t,e,n,i){var r=ri();i=i===void 0?null:i;var s=void 0;if(Vt!==null){var o=Vt.memoizedState;if(s=o.destroy,i!==null&&Nh(i,o.deps)){r.memoizedState=Sa(e,n,s,i);return}}Nt.flags|=t,r.memoizedState=Sa(1|e,n,s,i)}function gm(t,e){return Vl(8390656,8,t,e)}function Uh(t,e){return Bu(2048,8,t,e)}function Lv(t,e){return Bu(4,2,t,e)}function Nv(t,e){return Bu(4,4,t,e)}function Iv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Dv(t,e,n){return n=n!=null?n.concat([t]):null,Bu(4,4,Iv.bind(null,e,t),n)}function Fh(){}function Uv(t,e){var n=ri();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Nh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Fv(t,e){var n=ri();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Nh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Ov(t,e,n){return os&21?(_i(n,e)||(n=Gg(),Nt.lanes|=n,as|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Nn=!0),t.memoizedState=n)}function hM(t,e){var n=pt;pt=n!==0&&4>n?n:4,t(!0);var i=Sc.transition;Sc.transition={};try{t(!1),e()}finally{pt=n,Sc.transition=i}}function kv(){return ri().memoizedState}function pM(t,e,n){var i=br(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},zv(t))Bv(e,n);else if(n=Sv(t,e,n,i),n!==null){var r=Tn();vi(n,t,i,r),Hv(n,e,i)}}function mM(t,e,n){var i=br(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(zv(t))Bv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,_i(a,o)){var l=e.interleaved;l===null?(r.next=r,Rh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=Sv(t,e,r,i),n!==null&&(r=Tn(),vi(n,t,i,r),Hv(n,e,i))}}function zv(t){var e=t.alternate;return t===Nt||e!==null&&e===Nt}function Bv(t,e){ea=_u=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Hv(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,hh(t,n)}}var xu={readContext:ii,useCallback:cn,useContext:cn,useEffect:cn,useImperativeHandle:cn,useInsertionEffect:cn,useLayoutEffect:cn,useMemo:cn,useReducer:cn,useRef:cn,useState:cn,useDebugValue:cn,useDeferredValue:cn,useTransition:cn,useMutableSource:cn,useSyncExternalStore:cn,useId:cn,unstable_isNewReconciler:!1},gM={readContext:ii,useCallback:function(t,e){return wi().memoizedState=[t,e===void 0?null:e],t},useContext:ii,useEffect:gm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Vl(4194308,4,Iv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Vl(4194308,4,t,e)},useInsertionEffect:function(t,e){return Vl(4,2,t,e)},useMemo:function(t,e){var n=wi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=wi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=pM.bind(null,Nt,t),[i.memoizedState,t]},useRef:function(t){var e=wi();return t={current:t},e.memoizedState=t},useState:mm,useDebugValue:Fh,useDeferredValue:function(t){return wi().memoizedState=t},useTransition:function(){var t=mm(!1),e=t[0];return t=hM.bind(null,t[1]),wi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Nt,r=wi();if(At){if(n===void 0)throw Error(me(407));n=n()}else{if(n=e(),jt===null)throw Error(me(349));os&30||Tv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,gm(Rv.bind(null,i,s,t),[t]),i.flags|=2048,Sa(9,Av.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=wi(),e=jt.identifierPrefix;if(At){var n=Ki,i=$i;n=(i&~(1<<32-gi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=_a++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=dM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},vM={readContext:ii,useCallback:Uv,useContext:ii,useEffect:Uh,useImperativeHandle:Dv,useInsertionEffect:Lv,useLayoutEffect:Nv,useMemo:Fv,useReducer:Mc,useRef:Pv,useState:function(){return Mc(xa)},useDebugValue:Fh,useDeferredValue:function(t){var e=ri();return Ov(e,Vt.memoizedState,t)},useTransition:function(){var t=Mc(xa)[0],e=ri().memoizedState;return[t,e]},useMutableSource:Ev,useSyncExternalStore:wv,useId:kv,unstable_isNewReconciler:!1},_M={readContext:ii,useCallback:Uv,useContext:ii,useEffect:Uh,useImperativeHandle:Dv,useInsertionEffect:Lv,useLayoutEffect:Nv,useMemo:Fv,useReducer:yc,useRef:Pv,useState:function(){return yc(xa)},useDebugValue:Fh,useDeferredValue:function(t){var e=ri();return Vt===null?e.memoizedState=t:Ov(e,Vt.memoizedState,t)},useTransition:function(){var t=yc(xa)[0],e=ri().memoizedState;return[t,e]},useMutableSource:Ev,useSyncExternalStore:wv,useId:kv,unstable_isNewReconciler:!1};function ci(t,e){if(t&&t.defaultProps){e=It({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function qf(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:It({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Hu={isMounted:function(t){return(t=t._reactInternals)?ps(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Tn(),r=br(t),s=Ji(i,r);s.payload=e,n!=null&&(s.callback=n),e=Rr(t,s,r),e!==null&&(vi(e,t,r,i),Hl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Tn(),r=br(t),s=Ji(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Rr(t,s,r),e!==null&&(vi(e,t,r,i),Hl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Tn(),i=br(t),r=Ji(n,i);r.tag=2,e!=null&&(r.callback=e),e=Rr(t,r,i),e!==null&&(vi(e,t,i,n),Hl(e,t,i))}};function vm(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!da(n,i)||!da(r,s):!0}function Gv(t,e,n){var i=!1,r=Nr,s=e.contextType;return typeof s=="object"&&s!==null?s=ii(s):(r=Un(e)?rs:vn.current,i=e.contextTypes,s=(i=i!=null)?to(t,r):Nr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Hu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function _m(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Hu.enqueueReplaceState(e,e.state,null)}function $f(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Ch(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ii(s):(s=Un(e)?rs:vn.current,r.context=to(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(qf(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Hu.enqueueReplaceState(r,r.state,null),gu(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function so(t,e){try{var n="",i=e;do n+=Yx(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Ec(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Kf(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var xM=typeof WeakMap=="function"?WeakMap:Map;function Vv(t,e,n){n=Ji(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Mu||(Mu=!0,sd=i),Kf(t,e)},n}function Wv(t,e,n){n=Ji(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Kf(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Kf(t,e),typeof i!="function"&&(Cr===null?Cr=new Set([this]):Cr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function xm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new xM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=IM.bind(null,t,e,n),e.then(t,t))}function Sm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Mm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Ji(-1,1),e.tag=2,Rr(n,e,1))),n.lanes|=1),t)}var SM=sr.ReactCurrentOwner,Nn=!1;function yn(t,e,n,i){e.child=t===null?xv(e,null,n,i):io(e,t.child,n,i)}function ym(t,e,n,i,r){n=n.render;var s=e.ref;return Zs(e,r),i=Ih(t,e,n,i,s,r),n=Dh(),t!==null&&!Nn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,ir(t,e,r)):(At&&n&&Mh(e),e.flags|=1,yn(t,e,i,r),e.child)}function Em(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Wh(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Xv(t,e,s,i,r)):(t=ql(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:da,n(o,i)&&t.ref===e.ref)return ir(t,e,r)}return e.flags|=1,t=Pr(s,i),t.ref=e.ref,t.return=e,e.child=t}function Xv(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(da(s,i)&&t.ref===e.ref)if(Nn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Nn=!0);else return e.lanes=t.lanes,ir(t,e,r)}return Zf(t,e,n,i,r)}function Yv(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},yt(Xs,Hn),Hn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,yt(Xs,Hn),Hn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,yt(Xs,Hn),Hn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,yt(Xs,Hn),Hn|=i;return yn(t,e,r,n),e.child}function qv(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Zf(t,e,n,i,r){var s=Un(n)?rs:vn.current;return s=to(e,s),Zs(e,r),n=Ih(t,e,n,i,s,r),i=Dh(),t!==null&&!Nn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,ir(t,e,r)):(At&&i&&Mh(e),e.flags|=1,yn(t,e,n,r),e.child)}function wm(t,e,n,i,r){if(Un(n)){var s=!0;fu(e)}else s=!1;if(Zs(e,r),e.stateNode===null)Wl(t,e),Gv(e,n,i),$f(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=ii(u):(u=Un(n)?rs:vn.current,u=to(e,u));var f=n.getDerivedStateFromProps,p=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";p||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&_m(e,o,i,u),pr=!1;var h=e.memoizedState;o.state=h,gu(e,i,o,r),l=e.memoizedState,a!==i||h!==l||Dn.current||pr?(typeof f=="function"&&(qf(e,n,f,i),l=e.memoizedState),(a=pr||vm(e,n,a,i,h,l,u))?(p||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Mv(t,e),a=e.memoizedProps,u=e.type===e.elementType?a:ci(e.type,a),o.props=u,p=e.pendingProps,h=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=ii(l):(l=Un(n)?rs:vn.current,l=to(e,l));var x=n.getDerivedStateFromProps;(f=typeof x=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==p||h!==l)&&_m(e,o,i,l),pr=!1,h=e.memoizedState,o.state=h,gu(e,i,o,r);var v=e.memoizedState;a!==p||h!==v||Dn.current||pr?(typeof x=="function"&&(qf(e,n,x,i),v=e.memoizedState),(u=pr||vm(e,n,u,i,h,v,l)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,v,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,v,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),o.props=i,o.state=v,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),i=!1)}return Jf(t,e,n,i,s,r)}function Jf(t,e,n,i,r,s){qv(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&um(e,n,!1),ir(t,e,s);i=e.stateNode,SM.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=io(e,t.child,null,s),e.child=io(e,null,a,s)):yn(t,e,a,s),e.memoizedState=i.state,r&&um(e,n,!0),e.child}function $v(t){var e=t.stateNode;e.pendingContext?lm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&lm(t,e.context,!1),bh(t,e.containerInfo)}function Tm(t,e,n,i,r){return no(),Eh(r),e.flags|=256,yn(t,e,n,i),e.child}var Qf={dehydrated:null,treeContext:null,retryLane:0};function jf(t){return{baseLanes:t,cachePool:null,transitions:null}}function Kv(t,e,n){var i=e.pendingProps,r=bt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),yt(bt,r&1),t===null)return Xf(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Wu(o,i,0,null),t=es(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=jf(n),e.memoizedState=Qf,t):Oh(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return MM(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Pr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Pr(a,s):(s=es(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?jf(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Qf,i}return s=t.child,t=s.sibling,i=Pr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Oh(t,e){return e=Wu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Ja(t,e,n,i){return i!==null&&Eh(i),io(e,t.child,null,n),t=Oh(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function MM(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Ec(Error(me(422))),Ja(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Wu({mode:"visible",children:i.children},r,0,null),s=es(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&io(e,t.child,null,o),e.child.memoizedState=jf(o),e.memoizedState=Qf,s);if(!(e.mode&1))return Ja(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(me(419)),i=Ec(s,i,void 0),Ja(t,e,o,i)}if(a=(o&t.childLanes)!==0,Nn||a){if(i=jt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,nr(t,r),vi(i,t,r,-1))}return Vh(),i=Ec(Error(me(421))),Ja(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=DM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Xn=Ar(r.nextSibling),Yn=e,At=!0,di=null,t!==null&&(jn[ei++]=$i,jn[ei++]=Ki,jn[ei++]=ss,$i=t.id,Ki=t.overflow,ss=e),e=Oh(e,i.children),e.flags|=4096,e)}function Am(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Yf(t.return,e,n)}function wc(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function Zv(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(yn(t,e,i.children,n),i=bt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Am(t,n,e);else if(t.tag===19)Am(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(yt(bt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&vu(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),wc(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&vu(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}wc(e,!0,n,null,s);break;case"together":wc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Wl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function ir(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),as|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(me(153));if(e.child!==null){for(t=e.child,n=Pr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Pr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function yM(t,e,n){switch(e.tag){case 3:$v(e),no();break;case 5:yv(e);break;case 1:Un(e.type)&&fu(e);break;case 4:bh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;yt(pu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(yt(bt,bt.current&1),e.flags|=128,null):n&e.child.childLanes?Kv(t,e,n):(yt(bt,bt.current&1),t=ir(t,e,n),t!==null?t.sibling:null);yt(bt,bt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return Zv(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),yt(bt,bt.current),i)break;return null;case 22:case 23:return e.lanes=0,Yv(t,e,n)}return ir(t,e,n)}var Jv,ed,Qv,jv;Jv=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};ed=function(){};Qv=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Jr(Pi.current);var s=null;switch(n){case"input":r=yf(t,r),i=yf(t,i),s=[];break;case"select":r=It({},r,{value:void 0}),i=It({},i,{value:void 0}),s=[];break;case"textarea":r=Tf(t,r),i=Tf(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=uu)}Rf(n,i);var o;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(sa.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(sa.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&wt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};jv=function(t,e,n,i){n!==i&&(e.flags|=4)};function Ro(t,e){if(!At)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function fn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function EM(t,e,n){var i=e.pendingProps;switch(yh(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return fn(e),null;case 1:return Un(e.type)&&cu(),fn(e),null;case 3:return i=e.stateNode,ro(),Tt(Dn),Tt(vn),Lh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Ka(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,di!==null&&(ld(di),di=null))),ed(t,e),fn(e),null;case 5:Ph(e);var r=Jr(va.current);if(n=e.type,t!==null&&e.stateNode!=null)Qv(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(me(166));return fn(e),null}if(t=Jr(Pi.current),Ka(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Ai]=e,i[ma]=s,t=(e.mode&1)!==0,n){case"dialog":wt("cancel",i),wt("close",i);break;case"iframe":case"object":case"embed":wt("load",i);break;case"video":case"audio":for(r=0;r<Vo.length;r++)wt(Vo[r],i);break;case"source":wt("error",i);break;case"img":case"image":case"link":wt("error",i),wt("load",i);break;case"details":wt("toggle",i);break;case"input":Up(i,s),wt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},wt("invalid",i);break;case"textarea":Op(i,s),wt("invalid",i)}Rf(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&$a(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&$a(i.textContent,a,t),r=["children",""+a]):sa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&wt("scroll",i)}switch(n){case"input":Ba(i),Fp(i,s,!0);break;case"textarea":Ba(i),kp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=uu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Rg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Ai]=e,t[ma]=i,Jv(t,e,!1,!1),e.stateNode=t;e:{switch(o=Cf(n,i),n){case"dialog":wt("cancel",t),wt("close",t),r=i;break;case"iframe":case"object":case"embed":wt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Vo.length;r++)wt(Vo[r],t);r=i;break;case"source":wt("error",t),r=i;break;case"img":case"image":case"link":wt("error",t),wt("load",t),r=i;break;case"details":wt("toggle",t),r=i;break;case"input":Up(t,i),r=yf(t,i),wt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=It({},i,{value:void 0}),wt("invalid",t);break;case"textarea":Op(t,i),r=Tf(t,i),wt("invalid",t);break;default:r=i}Rf(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Pg(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Cg(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&oa(t,l):typeof l=="number"&&oa(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(sa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&wt("scroll",t):l!=null&&ah(t,s,l,o))}switch(n){case"input":Ba(t),Fp(t,i,!1);break;case"textarea":Ba(t),kp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Lr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Ys(t,!!i.multiple,s,!1):i.defaultValue!=null&&Ys(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=uu)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return fn(e),null;case 6:if(t&&e.stateNode!=null)jv(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(me(166));if(n=Jr(va.current),Jr(Pi.current),Ka(e)){if(i=e.stateNode,n=e.memoizedProps,i[Ai]=e,(s=i.nodeValue!==n)&&(t=Yn,t!==null))switch(t.tag){case 3:$a(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&$a(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Ai]=e,e.stateNode=i}return fn(e),null;case 13:if(Tt(bt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(At&&Xn!==null&&e.mode&1&&!(e.flags&128))vv(),no(),e.flags|=98560,s=!1;else if(s=Ka(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(me(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(me(317));s[Ai]=e}else no(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;fn(e),s=!1}else di!==null&&(ld(di),di=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||bt.current&1?Wt===0&&(Wt=3):Vh())),e.updateQueue!==null&&(e.flags|=4),fn(e),null);case 4:return ro(),ed(t,e),t===null&&ha(e.stateNode.containerInfo),fn(e),null;case 10:return Ah(e.type._context),fn(e),null;case 17:return Un(e.type)&&cu(),fn(e),null;case 19:if(Tt(bt),s=e.memoizedState,s===null)return fn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Ro(s,!1);else{if(Wt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=vu(t),o!==null){for(e.flags|=128,Ro(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return yt(bt,bt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Ft()>oo&&(e.flags|=128,i=!0,Ro(s,!1),e.lanes=4194304)}else{if(!i)if(t=vu(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ro(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!At)return fn(e),null}else 2*Ft()-s.renderingStartTime>oo&&n!==1073741824&&(e.flags|=128,i=!0,Ro(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Ft(),e.sibling=null,n=bt.current,yt(bt,i?n&1|2:n&1),e):(fn(e),null);case 22:case 23:return Gh(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Hn&1073741824&&(fn(e),e.subtreeFlags&6&&(e.flags|=8192)):fn(e),null;case 24:return null;case 25:return null}throw Error(me(156,e.tag))}function wM(t,e){switch(yh(e),e.tag){case 1:return Un(e.type)&&cu(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ro(),Tt(Dn),Tt(vn),Lh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Ph(e),null;case 13:if(Tt(bt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(me(340));no()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Tt(bt),null;case 4:return ro(),null;case 10:return Ah(e.type._context),null;case 22:case 23:return Gh(),null;case 24:return null;default:return null}}var Qa=!1,pn=!1,TM=typeof WeakSet=="function"?WeakSet:Set,Re=null;function Ws(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Dt(t,e,i)}else n.current=null}function td(t,e,n){try{n()}catch(i){Dt(t,e,i)}}var Rm=!1;function AM(t,e){if(kf=ou,t=rv(),Sh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,u=0,f=0,p=t,h=null;t:for(;;){for(var x;p!==n||r!==0&&p.nodeType!==3||(a=o+r),p!==s||i!==0&&p.nodeType!==3||(l=o+i),p.nodeType===3&&(o+=p.nodeValue.length),(x=p.firstChild)!==null;)h=p,p=x;for(;;){if(p===t)break t;if(h===n&&++u===r&&(a=o),h===s&&++f===i&&(l=o),(x=p.nextSibling)!==null)break;p=h,h=p.parentNode}p=x}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(zf={focusedElem:t,selectionRange:n},ou=!1,Re=e;Re!==null;)if(e=Re,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Re=t;else for(;Re!==null;){e=Re;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var w=v.memoizedProps,d=v.memoizedState,c=e.stateNode,m=c.getSnapshotBeforeUpdate(e.elementType===e.type?w:ci(e.type,w),d);c.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(me(163))}}catch(S){Dt(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,Re=t;break}Re=e.return}return v=Rm,Rm=!1,v}function ta(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&td(e,n,s)}r=r.next}while(r!==i)}}function Gu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function nd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function e_(t){var e=t.alternate;e!==null&&(t.alternate=null,e_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Ai],delete e[ma],delete e[Gf],delete e[lM],delete e[uM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function t_(t){return t.tag===5||t.tag===3||t.tag===4}function Cm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||t_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function id(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=uu));else if(i!==4&&(t=t.child,t!==null))for(id(t,e,n),t=t.sibling;t!==null;)id(t,e,n),t=t.sibling}function rd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(rd(t,e,n),t=t.sibling;t!==null;)rd(t,e,n),t=t.sibling}var nn=null,fi=!1;function ar(t,e,n){for(n=n.child;n!==null;)n_(t,e,n),n=n.sibling}function n_(t,e,n){if(bi&&typeof bi.onCommitFiberUnmount=="function")try{bi.onCommitFiberUnmount(Du,n)}catch{}switch(n.tag){case 5:pn||Ws(n,e);case 6:var i=nn,r=fi;nn=null,ar(t,e,n),nn=i,fi=r,nn!==null&&(fi?(t=nn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):nn.removeChild(n.stateNode));break;case 18:nn!==null&&(fi?(t=nn,n=n.stateNode,t.nodeType===8?vc(t.parentNode,n):t.nodeType===1&&vc(t,n),ca(t)):vc(nn,n.stateNode));break;case 4:i=nn,r=fi,nn=n.stateNode.containerInfo,fi=!0,ar(t,e,n),nn=i,fi=r;break;case 0:case 11:case 14:case 15:if(!pn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&td(n,e,o),r=r.next}while(r!==i)}ar(t,e,n);break;case 1:if(!pn&&(Ws(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Dt(n,e,a)}ar(t,e,n);break;case 21:ar(t,e,n);break;case 22:n.mode&1?(pn=(i=pn)||n.memoizedState!==null,ar(t,e,n),pn=i):ar(t,e,n);break;default:ar(t,e,n)}}function bm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new TM),e.forEach(function(i){var r=UM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function oi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:nn=a.stateNode,fi=!1;break e;case 3:nn=a.stateNode.containerInfo,fi=!0;break e;case 4:nn=a.stateNode.containerInfo,fi=!0;break e}a=a.return}if(nn===null)throw Error(me(160));n_(s,o,r),nn=null,fi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Dt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)i_(e,t),e=e.sibling}function i_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(oi(e,t),Si(t),i&4){try{ta(3,t,t.return),Gu(3,t)}catch(w){Dt(t,t.return,w)}try{ta(5,t,t.return)}catch(w){Dt(t,t.return,w)}}break;case 1:oi(e,t),Si(t),i&512&&n!==null&&Ws(n,n.return);break;case 5:if(oi(e,t),Si(t),i&512&&n!==null&&Ws(n,n.return),t.flags&32){var r=t.stateNode;try{oa(r,"")}catch(w){Dt(t,t.return,w)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Tg(r,s),Cf(a,o);var u=Cf(a,s);for(o=0;o<l.length;o+=2){var f=l[o],p=l[o+1];f==="style"?Pg(r,p):f==="dangerouslySetInnerHTML"?Cg(r,p):f==="children"?oa(r,p):ah(r,f,p,u)}switch(a){case"input":Ef(r,s);break;case"textarea":Ag(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var x=s.value;x!=null?Ys(r,!!s.multiple,x,!1):h!==!!s.multiple&&(s.defaultValue!=null?Ys(r,!!s.multiple,s.defaultValue,!0):Ys(r,!!s.multiple,s.multiple?[]:"",!1))}r[ma]=s}catch(w){Dt(t,t.return,w)}}break;case 6:if(oi(e,t),Si(t),i&4){if(t.stateNode===null)throw Error(me(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(w){Dt(t,t.return,w)}}break;case 3:if(oi(e,t),Si(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ca(e.containerInfo)}catch(w){Dt(t,t.return,w)}break;case 4:oi(e,t),Si(t);break;case 13:oi(e,t),Si(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Bh=Ft())),i&4&&bm(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(pn=(u=pn)||f,oi(e,t),pn=u):oi(e,t),Si(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!f&&t.mode&1)for(Re=t,f=t.child;f!==null;){for(p=Re=f;Re!==null;){switch(h=Re,x=h.child,h.tag){case 0:case 11:case 14:case 15:ta(4,h,h.return);break;case 1:Ws(h,h.return);var v=h.stateNode;if(typeof v.componentWillUnmount=="function"){i=h,n=h.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(w){Dt(i,n,w)}}break;case 5:Ws(h,h.return);break;case 22:if(h.memoizedState!==null){Lm(p);continue}}x!==null?(x.return=h,Re=x):Lm(p)}f=f.sibling}e:for(f=null,p=t;;){if(p.tag===5){if(f===null){f=p;try{r=p.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=p.stateNode,l=p.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=bg("display",o))}catch(w){Dt(t,t.return,w)}}}else if(p.tag===6){if(f===null)try{p.stateNode.nodeValue=u?"":p.memoizedProps}catch(w){Dt(t,t.return,w)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;f===p&&(f=null),p=p.return}f===p&&(f=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:oi(e,t),Si(t),i&4&&bm(t);break;case 21:break;default:oi(e,t),Si(t)}}function Si(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(t_(n)){var i=n;break e}n=n.return}throw Error(me(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(oa(r,""),i.flags&=-33);var s=Cm(t);rd(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Cm(t);id(t,a,o);break;default:throw Error(me(161))}}catch(l){Dt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function RM(t,e,n){Re=t,r_(t)}function r_(t,e,n){for(var i=(t.mode&1)!==0;Re!==null;){var r=Re,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Qa;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||pn;a=Qa;var u=pn;if(Qa=o,(pn=l)&&!u)for(Re=r;Re!==null;)o=Re,l=o.child,o.tag===22&&o.memoizedState!==null?Nm(r):l!==null?(l.return=o,Re=l):Nm(r);for(;s!==null;)Re=s,r_(s),s=s.sibling;Re=r,Qa=a,pn=u}Pm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Re=s):Pm(t)}}function Pm(t){for(;Re!==null;){var e=Re;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:pn||Gu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!pn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:ci(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&pm(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}pm(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var p=f.dehydrated;p!==null&&ca(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(me(163))}pn||e.flags&512&&nd(e)}catch(h){Dt(e,e.return,h)}}if(e===t){Re=null;break}if(n=e.sibling,n!==null){n.return=e.return,Re=n;break}Re=e.return}}function Lm(t){for(;Re!==null;){var e=Re;if(e===t){Re=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Re=n;break}Re=e.return}}function Nm(t){for(;Re!==null;){var e=Re;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Gu(4,e)}catch(l){Dt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Dt(e,r,l)}}var s=e.return;try{nd(e)}catch(l){Dt(e,s,l)}break;case 5:var o=e.return;try{nd(e)}catch(l){Dt(e,o,l)}}}catch(l){Dt(e,e.return,l)}if(e===t){Re=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Re=a;break}Re=e.return}}var CM=Math.ceil,Su=sr.ReactCurrentDispatcher,kh=sr.ReactCurrentOwner,ni=sr.ReactCurrentBatchConfig,st=0,jt=null,Ht=null,rn=0,Hn=0,Xs=Ur(0),Wt=0,Ma=null,as=0,Vu=0,zh=0,na=null,Ln=null,Bh=0,oo=1/0,Vi=null,Mu=!1,sd=null,Cr=null,ja=!1,Sr=null,yu=0,ia=0,od=null,Xl=-1,Yl=0;function Tn(){return st&6?Ft():Xl!==-1?Xl:Xl=Ft()}function br(t){return t.mode&1?st&2&&rn!==0?rn&-rn:fM.transition!==null?(Yl===0&&(Yl=Gg()),Yl):(t=pt,t!==0||(t=window.event,t=t===void 0?16:Kg(t.type)),t):1}function vi(t,e,n,i){if(50<ia)throw ia=0,od=null,Error(me(185));Ca(t,n,i),(!(st&2)||t!==jt)&&(t===jt&&(!(st&2)&&(Vu|=n),Wt===4&&vr(t,rn)),Fn(t,i),n===1&&st===0&&!(e.mode&1)&&(oo=Ft()+500,zu&&Fr()))}function Fn(t,e){var n=t.callbackNode;fS(t,e);var i=su(t,t===jt?rn:0);if(i===0)n!==null&&Hp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Hp(n),e===1)t.tag===0?cM(Im.bind(null,t)):pv(Im.bind(null,t)),oM(function(){!(st&6)&&Fr()}),n=null;else{switch(Vg(i)){case 1:n=dh;break;case 4:n=Bg;break;case 16:n=ru;break;case 536870912:n=Hg;break;default:n=ru}n=d_(n,s_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function s_(t,e){if(Xl=-1,Yl=0,st&6)throw Error(me(327));var n=t.callbackNode;if(Js()&&t.callbackNode!==n)return null;var i=su(t,t===jt?rn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Eu(t,i);else{e=i;var r=st;st|=2;var s=a_();(jt!==t||rn!==e)&&(Vi=null,oo=Ft()+500,jr(t,e));do try{LM();break}catch(a){o_(t,a)}while(!0);Th(),Su.current=s,st=r,Ht!==null?e=0:(jt=null,rn=0,e=Wt)}if(e!==0){if(e===2&&(r=If(t),r!==0&&(i=r,e=ad(t,r))),e===1)throw n=Ma,jr(t,0),vr(t,i),Fn(t,Ft()),n;if(e===6)vr(t,i);else{if(r=t.current.alternate,!(i&30)&&!bM(r)&&(e=Eu(t,i),e===2&&(s=If(t),s!==0&&(i=s,e=ad(t,s))),e===1))throw n=Ma,jr(t,0),vr(t,i),Fn(t,Ft()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(me(345));case 2:qr(t,Ln,Vi);break;case 3:if(vr(t,i),(i&130023424)===i&&(e=Bh+500-Ft(),10<e)){if(su(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Tn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Hf(qr.bind(null,t,Ln,Vi),e);break}qr(t,Ln,Vi);break;case 4:if(vr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-gi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Ft()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*CM(i/1960))-i,10<i){t.timeoutHandle=Hf(qr.bind(null,t,Ln,Vi),i);break}qr(t,Ln,Vi);break;case 5:qr(t,Ln,Vi);break;default:throw Error(me(329))}}}return Fn(t,Ft()),t.callbackNode===n?s_.bind(null,t):null}function ad(t,e){var n=na;return t.current.memoizedState.isDehydrated&&(jr(t,e).flags|=256),t=Eu(t,e),t!==2&&(e=Ln,Ln=n,e!==null&&ld(e)),t}function ld(t){Ln===null?Ln=t:Ln.push.apply(Ln,t)}function bM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!_i(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function vr(t,e){for(e&=~zh,e&=~Vu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-gi(e),i=1<<n;t[n]=-1,e&=~i}}function Im(t){if(st&6)throw Error(me(327));Js();var e=su(t,0);if(!(e&1))return Fn(t,Ft()),null;var n=Eu(t,e);if(t.tag!==0&&n===2){var i=If(t);i!==0&&(e=i,n=ad(t,i))}if(n===1)throw n=Ma,jr(t,0),vr(t,e),Fn(t,Ft()),n;if(n===6)throw Error(me(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,qr(t,Ln,Vi),Fn(t,Ft()),null}function Hh(t,e){var n=st;st|=1;try{return t(e)}finally{st=n,st===0&&(oo=Ft()+500,zu&&Fr())}}function ls(t){Sr!==null&&Sr.tag===0&&!(st&6)&&Js();var e=st;st|=1;var n=ni.transition,i=pt;try{if(ni.transition=null,pt=1,t)return t()}finally{pt=i,ni.transition=n,st=e,!(st&6)&&Fr()}}function Gh(){Hn=Xs.current,Tt(Xs)}function jr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,sM(n)),Ht!==null)for(n=Ht.return;n!==null;){var i=n;switch(yh(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&cu();break;case 3:ro(),Tt(Dn),Tt(vn),Lh();break;case 5:Ph(i);break;case 4:ro();break;case 13:Tt(bt);break;case 19:Tt(bt);break;case 10:Ah(i.type._context);break;case 22:case 23:Gh()}n=n.return}if(jt=t,Ht=t=Pr(t.current,null),rn=Hn=e,Wt=0,Ma=null,zh=Vu=as=0,Ln=na=null,Zr!==null){for(e=0;e<Zr.length;e++)if(n=Zr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}Zr=null}return t}function o_(t,e){do{var n=Ht;try{if(Th(),Gl.current=xu,_u){for(var i=Nt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}_u=!1}if(os=0,Qt=Vt=Nt=null,ea=!1,_a=0,kh.current=null,n===null||n.return===null){Wt=1,Ma=e,Ht=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=rn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,f=a,p=f.tag;if(!(f.mode&1)&&(p===0||p===11||p===15)){var h=f.alternate;h?(f.updateQueue=h.updateQueue,f.memoizedState=h.memoizedState,f.lanes=h.lanes):(f.updateQueue=null,f.memoizedState=null)}var x=Sm(o);if(x!==null){x.flags&=-257,Mm(x,o,a,s,e),x.mode&1&&xm(s,u,e),e=x,l=u;var v=e.updateQueue;if(v===null){var w=new Set;w.add(l),e.updateQueue=w}else v.add(l);break e}else{if(!(e&1)){xm(s,u,e),Vh();break e}l=Error(me(426))}}else if(At&&a.mode&1){var d=Sm(o);if(d!==null){!(d.flags&65536)&&(d.flags|=256),Mm(d,o,a,s,e),Eh(so(l,a));break e}}s=l=so(l,a),Wt!==4&&(Wt=2),na===null?na=[s]:na.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var c=Vv(s,l,e);hm(s,c);break e;case 1:a=l;var m=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(Cr===null||!Cr.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=Wv(s,a,e);hm(s,S);break e}}s=s.return}while(s!==null)}u_(n)}catch(M){e=M,Ht===n&&n!==null&&(Ht=n=n.return);continue}break}while(!0)}function a_(){var t=Su.current;return Su.current=xu,t===null?xu:t}function Vh(){(Wt===0||Wt===3||Wt===2)&&(Wt=4),jt===null||!(as&268435455)&&!(Vu&268435455)||vr(jt,rn)}function Eu(t,e){var n=st;st|=2;var i=a_();(jt!==t||rn!==e)&&(Vi=null,jr(t,e));do try{PM();break}catch(r){o_(t,r)}while(!0);if(Th(),st=n,Su.current=i,Ht!==null)throw Error(me(261));return jt=null,rn=0,Wt}function PM(){for(;Ht!==null;)l_(Ht)}function LM(){for(;Ht!==null&&!nS();)l_(Ht)}function l_(t){var e=f_(t.alternate,t,Hn);t.memoizedProps=t.pendingProps,e===null?u_(t):Ht=e,kh.current=null}function u_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=wM(n,e),n!==null){n.flags&=32767,Ht=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Wt=6,Ht=null;return}}else if(n=EM(n,e,Hn),n!==null){Ht=n;return}if(e=e.sibling,e!==null){Ht=e;return}Ht=e=t}while(e!==null);Wt===0&&(Wt=5)}function qr(t,e,n){var i=pt,r=ni.transition;try{ni.transition=null,pt=1,NM(t,e,n,i)}finally{ni.transition=r,pt=i}return null}function NM(t,e,n,i){do Js();while(Sr!==null);if(st&6)throw Error(me(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(me(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(dS(t,s),t===jt&&(Ht=jt=null,rn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ja||(ja=!0,d_(ru,function(){return Js(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=ni.transition,ni.transition=null;var o=pt;pt=1;var a=st;st|=4,kh.current=null,AM(t,n),i_(n,t),QS(zf),ou=!!kf,zf=kf=null,t.current=n,RM(n),iS(),st=a,pt=o,ni.transition=s}else t.current=n;if(ja&&(ja=!1,Sr=t,yu=r),s=t.pendingLanes,s===0&&(Cr=null),oS(n.stateNode),Fn(t,Ft()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Mu)throw Mu=!1,t=sd,sd=null,t;return yu&1&&t.tag!==0&&Js(),s=t.pendingLanes,s&1?t===od?ia++:(ia=0,od=t):ia=0,Fr(),null}function Js(){if(Sr!==null){var t=Vg(yu),e=ni.transition,n=pt;try{if(ni.transition=null,pt=16>t?16:t,Sr===null)var i=!1;else{if(t=Sr,Sr=null,yu=0,st&6)throw Error(me(331));var r=st;for(st|=4,Re=t.current;Re!==null;){var s=Re,o=s.child;if(Re.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Re=u;Re!==null;){var f=Re;switch(f.tag){case 0:case 11:case 15:ta(8,f,s)}var p=f.child;if(p!==null)p.return=f,Re=p;else for(;Re!==null;){f=Re;var h=f.sibling,x=f.return;if(e_(f),f===u){Re=null;break}if(h!==null){h.return=x,Re=h;break}Re=x}}}var v=s.alternate;if(v!==null){var w=v.child;if(w!==null){v.child=null;do{var d=w.sibling;w.sibling=null,w=d}while(w!==null)}}Re=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Re=o;else e:for(;Re!==null;){if(s=Re,s.flags&2048)switch(s.tag){case 0:case 11:case 15:ta(9,s,s.return)}var c=s.sibling;if(c!==null){c.return=s.return,Re=c;break e}Re=s.return}}var m=t.current;for(Re=m;Re!==null;){o=Re;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,Re=_;else e:for(o=m;Re!==null;){if(a=Re,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Gu(9,a)}}catch(M){Dt(a,a.return,M)}if(a===o){Re=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,Re=S;break e}Re=a.return}}if(st=r,Fr(),bi&&typeof bi.onPostCommitFiberRoot=="function")try{bi.onPostCommitFiberRoot(Du,t)}catch{}i=!0}return i}finally{pt=n,ni.transition=e}}return!1}function Dm(t,e,n){e=so(n,e),e=Vv(t,e,1),t=Rr(t,e,1),e=Tn(),t!==null&&(Ca(t,1,e),Fn(t,e))}function Dt(t,e,n){if(t.tag===3)Dm(t,t,n);else for(;e!==null;){if(e.tag===3){Dm(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Cr===null||!Cr.has(i))){t=so(n,t),t=Wv(e,t,1),e=Rr(e,t,1),t=Tn(),e!==null&&(Ca(e,1,t),Fn(e,t));break}}e=e.return}}function IM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Tn(),t.pingedLanes|=t.suspendedLanes&n,jt===t&&(rn&n)===n&&(Wt===4||Wt===3&&(rn&130023424)===rn&&500>Ft()-Bh?jr(t,0):zh|=n),Fn(t,e)}function c_(t,e){e===0&&(t.mode&1?(e=Va,Va<<=1,!(Va&130023424)&&(Va=4194304)):e=1);var n=Tn();t=nr(t,e),t!==null&&(Ca(t,e,n),Fn(t,n))}function DM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),c_(t,n)}function UM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(me(314))}i!==null&&i.delete(e),c_(t,n)}var f_;f_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Dn.current)Nn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Nn=!1,yM(t,e,n);Nn=!!(t.flags&131072)}else Nn=!1,At&&e.flags&1048576&&mv(e,hu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Wl(t,e),t=e.pendingProps;var r=to(e,vn.current);Zs(e,n),r=Ih(null,e,i,t,r,n);var s=Dh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Un(i)?(s=!0,fu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Ch(e),r.updater=Hu,e.stateNode=r,r._reactInternals=e,$f(e,i,t,n),e=Jf(null,e,i,!0,s,n)):(e.tag=0,At&&s&&Mh(e),yn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Wl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=OM(i),t=ci(i,t),r){case 0:e=Zf(null,e,i,t,n);break e;case 1:e=wm(null,e,i,t,n);break e;case 11:e=ym(null,e,i,t,n);break e;case 14:e=Em(null,e,i,ci(i.type,t),n);break e}throw Error(me(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ci(i,r),Zf(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ci(i,r),wm(t,e,i,r,n);case 3:e:{if($v(e),t===null)throw Error(me(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Mv(t,e),gu(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=so(Error(me(423)),e),e=Tm(t,e,i,n,r);break e}else if(i!==r){r=so(Error(me(424)),e),e=Tm(t,e,i,n,r);break e}else for(Xn=Ar(e.stateNode.containerInfo.firstChild),Yn=e,At=!0,di=null,n=xv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(no(),i===r){e=ir(t,e,n);break e}yn(t,e,i,n)}e=e.child}return e;case 5:return yv(e),t===null&&Xf(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Bf(i,r)?o=null:s!==null&&Bf(i,s)&&(e.flags|=32),qv(t,e),yn(t,e,o,n),e.child;case 6:return t===null&&Xf(e),null;case 13:return Kv(t,e,n);case 4:return bh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=io(e,null,i,n):yn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ci(i,r),ym(t,e,i,r,n);case 7:return yn(t,e,e.pendingProps,n),e.child;case 8:return yn(t,e,e.pendingProps.children,n),e.child;case 12:return yn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,yt(pu,i._currentValue),i._currentValue=o,s!==null)if(_i(s.value,o)){if(s.children===r.children&&!Dn.current){e=ir(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Ji(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?l.next=l:(l.next=f.next,f.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Yf(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(me(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Yf(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}yn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Zs(e,n),r=ii(r),i=i(r),e.flags|=1,yn(t,e,i,n),e.child;case 14:return i=e.type,r=ci(i,e.pendingProps),r=ci(i.type,r),Em(t,e,i,r,n);case 15:return Xv(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ci(i,r),Wl(t,e),e.tag=1,Un(i)?(t=!0,fu(e)):t=!1,Zs(e,n),Gv(e,i,r),$f(e,i,r,n),Jf(null,e,i,!0,t,n);case 19:return Zv(t,e,n);case 22:return Yv(t,e,n)}throw Error(me(156,e.tag))};function d_(t,e){return zg(t,e)}function FM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ti(t,e,n,i){return new FM(t,e,n,i)}function Wh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function OM(t){if(typeof t=="function")return Wh(t)?1:0;if(t!=null){if(t=t.$$typeof,t===uh)return 11;if(t===ch)return 14}return 2}function Pr(t,e){var n=t.alternate;return n===null?(n=ti(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function ql(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Wh(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Us:return es(n.children,r,s,e);case lh:o=8,r|=8;break;case _f:return t=ti(12,n,e,r|2),t.elementType=_f,t.lanes=s,t;case xf:return t=ti(13,n,e,r),t.elementType=xf,t.lanes=s,t;case Sf:return t=ti(19,n,e,r),t.elementType=Sf,t.lanes=s,t;case yg:return Wu(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Sg:o=10;break e;case Mg:o=9;break e;case uh:o=11;break e;case ch:o=14;break e;case hr:o=16,i=null;break e}throw Error(me(130,t==null?t:typeof t,""))}return e=ti(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function es(t,e,n,i){return t=ti(7,t,i,e),t.lanes=n,t}function Wu(t,e,n,i){return t=ti(22,t,i,e),t.elementType=yg,t.lanes=n,t.stateNode={isHidden:!1},t}function Tc(t,e,n){return t=ti(6,t,null,e),t.lanes=n,t}function Ac(t,e,n){return e=ti(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function kM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=oc(0),this.expirationTimes=oc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=oc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Xh(t,e,n,i,r,s,o,a,l){return t=new kM(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ti(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ch(s),t}function zM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ds,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function h_(t){if(!t)return Nr;t=t._reactInternals;e:{if(ps(t)!==t||t.tag!==1)throw Error(me(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Un(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(me(171))}if(t.tag===1){var n=t.type;if(Un(n))return hv(t,n,e)}return e}function p_(t,e,n,i,r,s,o,a,l){return t=Xh(n,i,!0,t,r,s,o,a,l),t.context=h_(null),n=t.current,i=Tn(),r=br(n),s=Ji(i,r),s.callback=e??null,Rr(n,s,r),t.current.lanes=r,Ca(t,r,i),Fn(t,i),t}function Xu(t,e,n,i){var r=e.current,s=Tn(),o=br(r);return n=h_(n),e.context===null?e.context=n:e.pendingContext=n,e=Ji(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Rr(r,e,o),t!==null&&(vi(t,r,o,s),Hl(t,r,o)),o}function wu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Um(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Yh(t,e){Um(t,e),(t=t.alternate)&&Um(t,e)}function BM(){return null}var m_=typeof reportError=="function"?reportError:function(t){console.error(t)};function qh(t){this._internalRoot=t}Yu.prototype.render=qh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(me(409));Xu(t,e,null,null)};Yu.prototype.unmount=qh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ls(function(){Xu(null,t,null,null)}),e[tr]=null}};function Yu(t){this._internalRoot=t}Yu.prototype.unstable_scheduleHydration=function(t){if(t){var e=Yg();t={blockedOn:null,target:t,priority:e};for(var n=0;n<gr.length&&e!==0&&e<gr[n].priority;n++);gr.splice(n,0,t),n===0&&$g(t)}};function $h(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function qu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Fm(){}function HM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=wu(o);s.call(u)}}var o=p_(e,i,t,0,null,!1,!1,"",Fm);return t._reactRootContainer=o,t[tr]=o.current,ha(t.nodeType===8?t.parentNode:t),ls(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=wu(l);a.call(u)}}var l=Xh(t,0,!1,null,null,!1,!1,"",Fm);return t._reactRootContainer=l,t[tr]=l.current,ha(t.nodeType===8?t.parentNode:t),ls(function(){Xu(e,l,n,i)}),l}function $u(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=wu(o);a.call(l)}}Xu(e,o,t,r)}else o=HM(n,e,t,r,i);return wu(o)}Wg=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Go(e.pendingLanes);n!==0&&(hh(e,n|1),Fn(e,Ft()),!(st&6)&&(oo=Ft()+500,Fr()))}break;case 13:ls(function(){var i=nr(t,1);if(i!==null){var r=Tn();vi(i,t,1,r)}}),Yh(t,1)}};ph=function(t){if(t.tag===13){var e=nr(t,134217728);if(e!==null){var n=Tn();vi(e,t,134217728,n)}Yh(t,134217728)}};Xg=function(t){if(t.tag===13){var e=br(t),n=nr(t,e);if(n!==null){var i=Tn();vi(n,t,e,i)}Yh(t,e)}};Yg=function(){return pt};qg=function(t,e){var n=pt;try{return pt=t,e()}finally{pt=n}};Pf=function(t,e,n){switch(e){case"input":if(Ef(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=ku(i);if(!r)throw Error(me(90));wg(i),Ef(i,r)}}}break;case"textarea":Ag(t,n);break;case"select":e=n.value,e!=null&&Ys(t,!!n.multiple,e,!1)}};Ig=Hh;Dg=ls;var GM={usingClientEntryPoint:!1,Events:[Pa,zs,ku,Lg,Ng,Hh]},Co={findFiberByHostInstance:Kr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},VM={bundleType:Co.bundleType,version:Co.version,rendererPackageName:Co.rendererPackageName,rendererConfig:Co.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:sr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Og(t),t===null?null:t.stateNode},findFiberByHostInstance:Co.findFiberByHostInstance||BM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var el=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!el.isDisabled&&el.supportsFiber)try{Du=el.inject(VM),bi=el}catch{}}$n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=GM;$n.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!$h(e))throw Error(me(200));return zM(t,e,null,n)};$n.createRoot=function(t,e){if(!$h(t))throw Error(me(299));var n=!1,i="",r=m_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Xh(t,1,!1,null,null,n,!1,i,r),t[tr]=e.current,ha(t.nodeType===8?t.parentNode:t),new qh(e)};$n.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(me(188)):(t=Object.keys(t).join(","),Error(me(268,t)));return t=Og(e),t=t===null?null:t.stateNode,t};$n.flushSync=function(t){return ls(t)};$n.hydrate=function(t,e,n){if(!qu(e))throw Error(me(200));return $u(null,t,e,!0,n)};$n.hydrateRoot=function(t,e,n){if(!$h(t))throw Error(me(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=m_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=p_(e,null,t,1,n??null,r,!1,s,o),t[tr]=e.current,ha(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Yu(e)};$n.render=function(t,e,n){if(!qu(e))throw Error(me(200));return $u(null,t,e,!1,n)};$n.unmountComponentAtNode=function(t){if(!qu(t))throw Error(me(40));return t._reactRootContainer?(ls(function(){$u(null,null,t,!1,function(){t._reactRootContainer=null,t[tr]=null})}),!0):!1};$n.unstable_batchedUpdates=Hh;$n.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!qu(n))throw Error(me(200));if(t==null||t._reactInternals===void 0)throw Error(me(38));return $u(t,e,n,!1,i)};$n.version="18.3.1-next-f1338f8080-20240426";function g_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(g_)}catch(t){console.error(t)}}g_(),gg.exports=$n;var WM=gg.exports,v_,Om=WM;v_=Om.createRoot,Om.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kh="187",XM=0,km=1,YM=2,$l=1,__=2,Wo=3,us=0,On=1,Yi=2,Qs=0,ra=1,zm=2,Bm=3,Hm=4,qM=5,Is=100,$M=101,KM=102,ZM=103,JM=104,QM=200,jM=201,ey=202,ty=203,x_=204,S_=205,ny=206,iy=207,ry=208,sy=209,oy=210,ay=211,ly=212,uy=213,cy=214,ud=0,cd=1,fd=2,ya=3,dd=4,hd=5,pd=6,md=7,M_=0,fy=1,dy=2,Qi=0,y_=1,E_=2,w_=3,Zh=4,T_=5,A_=6,R_=7,C_=300,ao=301,Ea=302,Rc=303,Cc=304,gd=1e3,Zi=1001,vd=1002,Xt=1003,hy=1004,tl=1005,In=1006,bc=1007,Mr=1008,Vn=1009,b_=1010,P_=1011,wa=1012,Jh=1013,Ii=1014,pi=1015,Di=1016,Qh=1017,jh=1018,lo=1020,L_=35902,N_=35899,I_=1021,D_=1022,Ri=1023,Ir=1026,yr=1027,Ku=1028,ep=1029,cs=1030,tp=1031,np=1033,Kl=33776,Zl=33777,Jl=33778,Ql=33779,_d=35840,xd=35841,Sd=35842,Md=35843,yd=36196,Ed=37492,wd=37496,Td=37488,Ad=37489,Tu=37490,Rd=37491,Cd=37808,bd=37809,Pd=37810,Ld=37811,Nd=37812,Id=37813,Dd=37814,Ud=37815,Fd=37816,Od=37817,kd=37818,zd=37819,Bd=37820,Hd=37821,Gd=36492,Vd=36494,Wd=36495,Xd=36283,Yd=36284,Au=36285,qd=36286,py=3200,Ru=0,my=1,_r="",En="srgb",Cu="srgb-linear",bu="linear",ht="srgb",Pc=7680,gy=519,vy=512,_y=513,xy=514,U_=515,Sy=516,My=517,F_=518,O_=519,yy=35044,Gm="300 es",mi=2e3,Ta=2001;function Ey(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Pu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function wy(){const t=Pu("canvas");return t.style.display="block",t}const Vm={};function Wm(...t){const e="THREE."+t.shift();console.log(e,...t)}function k_(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Be(...t){t=k_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function lt(...t){t=k_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function jl(...t){const e=t.join(" ");e in Vm||(Vm[e]=!0,Be(...t))}function Ty(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const Ay={[ud]:ud,[fd]:pd,[dd]:dd,[ya]:hd,[cd]:cd,[pd]:fd,[md]:md,[hd]:ya};class ms{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lc=Math.PI/180,$d=180/Math.PI;function Na(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[t&255]+dn[t>>8&255]+dn[t>>16&255]+dn[t>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[n&63|128]+dn[n>>8&255]+"-"+dn[n>>16&255]+dn[n>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function nt(t,e,n){return Math.max(e,Math.min(n,t))}function Ry(t,e){return(t%e+e)%e}function Nc(t,e,n){return(1-n)*t+n*e}function Cy(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function ip(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function by(t,e){if(e.constructor===Float32Array)return t;const n=ip(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Py(t,e){if(e.constructor===Float32Array)return t;const n=ip(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const vp=class vp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=nt(this.x,e.x,n.x),this.y=nt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=nt(this.x,e,n),this.y=nt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vp.prototype.isVector2=!0;let qe=vp;class gs{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],u=i[r+1],f=i[r+2],p=i[r+3],h=s[o+0],x=s[o+1],v=s[o+2],w=s[o+3];if(p!==w||l!==h||u!==x||f!==v){let d=l*h+u*x+f*v+p*w;d<0&&(h=-h,x=-x,v=-v,w=-w,d=-d);let c=1-a;if(d<.9995){const m=Math.acos(d),_=Math.sin(m);c=Math.sin(c*m)/_,a=Math.sin(a*m)/_,l=l*c+h*a,u=u*c+x*a,f=f*c+v*a,p=p*c+w*a}else{l=l*c+h*a,u=u*c+x*a,f=f*c+v*a,p=p*c+w*a;const m=1/Math.sqrt(l*l+u*u+f*f+p*p);l*=m,u*=m,f*=m,p*=m}}e[n]=l,e[n+1]=u,e[n+2]=f,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],f=i[r+3],p=s[o],h=s[o+1],x=s[o+2],v=s[o+3];return e[n]=a*v+f*p+l*x-u*h,e[n+1]=l*v+f*h+u*p-a*x,e[n+2]=u*v+f*x+a*h-l*p,e[n+3]=f*v-a*p-l*h-u*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),f=a(r/2),p=a(s/2),h=l(i/2),x=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=h*f*p+u*x*v,this._y=u*x*p-h*f*v,this._z=u*f*v+h*x*p,this._w=u*f*p-h*x*v;break;case"YXZ":this._x=h*f*p+u*x*v,this._y=u*x*p-h*f*v,this._z=u*f*v-h*x*p,this._w=u*f*p+h*x*v;break;case"ZXY":this._x=h*f*p-u*x*v,this._y=u*x*p+h*f*v,this._z=u*f*v+h*x*p,this._w=u*f*p-h*x*v;break;case"ZYX":this._x=h*f*p-u*x*v,this._y=u*x*p+h*f*v,this._z=u*f*v-h*x*p,this._w=u*f*p+h*x*v;break;case"YZX":this._x=h*f*p+u*x*v,this._y=u*x*p+h*f*v,this._z=u*f*v-h*x*p,this._w=u*f*p-h*x*v;break;case"XZY":this._x=h*f*p-u*x*v,this._y=u*x*p-h*f*v,this._z=u*f*v+h*x*p,this._w=u*f*p+h*x*v;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],u=n[2],f=n[6],p=n[10],h=i+a+p;if(h>0){const x=.5/Math.sqrt(h+1);this._w=.25/x,this._x=(f-l)*x,this._y=(s-u)*x,this._z=(o-r)*x}else if(i>a&&i>p){const x=2*Math.sqrt(1+i-a-p);this._w=(f-l)/x,this._x=.25*x,this._y=(r+o)/x,this._z=(s+u)/x}else if(a>p){const x=2*Math.sqrt(1+a-i-p);this._w=(s-u)/x,this._x=(r+o)/x,this._y=.25*x,this._z=(l+f)/x}else{const x=2*Math.sqrt(1+p-i-a);this._w=(o-r)/x,this._x=(s+u)/x,this._y=(l+f)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,u=n._z,f=n._w;return this._x=i*f+o*a+r*u-s*l,this._y=r*f+o*l+s*a-i*u,this._z=s*f+o*u+i*l-r*a,this._w=o*f-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const u=Math.acos(a),f=Math.sin(u);l=Math.sin(l*u)/f,n=Math.sin(n*u)/f,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const _p=class _p{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Xm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Xm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),f=2*(a*n-s*r),p=2*(s*i-o*n);return this.x=n+l*u+o*p-a*f,this.y=i+l*f+a*u-s*p,this.z=r+l*p+s*f-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=nt(this.x,e.x,n.x),this.y=nt(this.y,e.y,n.y),this.z=nt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=nt(this.x,e,n),this.y=nt(this.y,e,n),this.z=nt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ic.copy(this).projectOnVector(e),this.sub(Ic)}reflect(e){return this.sub(Ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_p.prototype.isVector3=!0;let W=_p;const Ic=new W,Xm=new gs,xp=class xp{constructor(e,n,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u)}set(e,n,i,r,s,o,a,l,u){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=n,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],f=i[4],p=i[7],h=i[2],x=i[5],v=i[8],w=r[0],d=r[3],c=r[6],m=r[1],_=r[4],S=r[7],M=r[2],T=r[5],g=r[8];return s[0]=o*w+a*m+l*M,s[3]=o*d+a*_+l*T,s[6]=o*c+a*S+l*g,s[1]=u*w+f*m+p*M,s[4]=u*d+f*_+p*T,s[7]=u*c+f*S+p*g,s[2]=h*w+x*m+v*M,s[5]=h*d+x*_+v*T,s[8]=h*c+x*S+v*g,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8];return n*o*f-n*a*u-i*s*f+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8],p=f*o-a*u,h=a*l-f*s,x=u*s-o*l,v=n*p+i*h+r*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/v;return e[0]=p*w,e[1]=(r*u-f*i)*w,e[2]=(a*i-r*o)*w,e[3]=h*w,e[4]=(f*n-r*l)*w,e[5]=(r*s-a*n)*w,e[6]=x*w,e[7]=(i*l-u*n)*w,e[8]=(o*n-i*s)*w,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+n,0,0,1),this}scale(e,n){return jl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dc.makeScale(e,n)),this}rotate(e){return jl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dc.makeRotation(-e)),this}translate(e,n){return jl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};xp.prototype.isMatrix3=!0;let Ge=xp;const Dc=new Ge,Ym=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qm=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ly(){const t={enabled:!0,workingColorSpace:Cu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ht&&(r.r=ji(r.r),r.g=ji(r.g),r.b=ji(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(r.r=js(r.r),r.g=js(r.g),r.b=js(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===_r?bu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Cu]:{primaries:e,whitePoint:i,transfer:bu,toXYZ:Ym,fromXYZ:qm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Ym,fromXYZ:qm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),t}const tt=Ly();function ji(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function js(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let xs;class Ny{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xs===void 0&&(xs=Pu("canvas")),xs.width=e.width,xs.height=e.height;const r=xs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=xs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Pu("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ji(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ji(n[i]/255)*255):n[i]=ji(n[i]);return{data:n,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Iy=0;class rp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=Na(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Uc(r[o].image)):s.push(Uc(r[o]))}else s=Uc(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Uc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Ny.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}let Dy=0;const Fc=new W;class gn extends ms{constructor(e=gn.DEFAULT_IMAGE,n=gn.DEFAULT_MAPPING,i=Zi,r=Zi,s=In,o=Mr,a=Ri,l=Vn,u=gn.DEFAULT_ANISOTROPY,f=_r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dy++}),this.uuid=Na(),this.name="",this.source=new rp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Be(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Be(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==C_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gd:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case vd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gd:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case vd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=C_;gn.DEFAULT_ANISOTROPY=1;const Sp=class Sp{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],f=l[4],p=l[8],h=l[1],x=l[5],v=l[9],w=l[2],d=l[6],c=l[10];if(Math.abs(f-h)<.01&&Math.abs(p-w)<.01&&Math.abs(v-d)<.01){if(Math.abs(f+h)<.1&&Math.abs(p+w)<.1&&Math.abs(v+d)<.1&&Math.abs(u+x+c-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const _=(u+1)/2,S=(x+1)/2,M=(c+1)/2,T=(f+h)/4,g=(p+w)/4,y=(v+d)/4;return _>S&&_>M?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=T/i,s=g/i):S>M?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=T/r,s=y/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=g/s,r=y/s),this.set(i,r,s,n),this}let m=Math.sqrt((d-v)*(d-v)+(p-w)*(p-w)+(h-f)*(h-f));return Math.abs(m)<.001&&(m=1),this.x=(d-v)/m,this.y=(p-w)/m,this.z=(h-f)/m,this.w=Math.acos((u+x+c-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=nt(this.x,e.x,n.x),this.y=nt(this.y,e.y,n.y),this.z=nt(this.z,e.z,n.z),this.w=nt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=nt(this.x,e,n),this.y=nt(this.y,e,n),this.z=nt(this.z,e,n),this.w=nt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sp.prototype.isVector4=!0;let Pt=Sp;class Uy extends ms{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Pt(0,0,e,n),this.scissorTest=!1,this.viewport=new Pt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new gn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new rp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Li extends Uy{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class z_ extends gn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fy extends gn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Nu=class Nu{constructor(e,n,i,r,s,o,a,l,u,f,p,h,x,v,w,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u,f,p,h,x,v,w,d)}set(e,n,i,r,s,o,a,l,u,f,p,h,x,v,w,d){const c=this.elements;return c[0]=e,c[4]=n,c[8]=i,c[12]=r,c[1]=s,c[5]=o,c[9]=a,c[13]=l,c[2]=u,c[6]=f,c[10]=p,c[14]=h,c[3]=x,c[7]=v,c[11]=w,c[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ss.setFromMatrixColumn(e,0).length(),s=1/Ss.setFromMatrixColumn(e,1).length(),o=1/Ss.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),f=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const h=o*f,x=o*p,v=a*f,w=a*p;n[0]=l*f,n[4]=-l*p,n[8]=u,n[1]=x+v*u,n[5]=h-w*u,n[9]=-a*l,n[2]=w-h*u,n[6]=v+x*u,n[10]=o*l}else if(e.order==="YXZ"){const h=l*f,x=l*p,v=u*f,w=u*p;n[0]=h+w*a,n[4]=v*a-x,n[8]=o*u,n[1]=o*p,n[5]=o*f,n[9]=-a,n[2]=x*a-v,n[6]=w+h*a,n[10]=o*l}else if(e.order==="ZXY"){const h=l*f,x=l*p,v=u*f,w=u*p;n[0]=h-w*a,n[4]=-o*p,n[8]=v+x*a,n[1]=x+v*a,n[5]=o*f,n[9]=w-h*a,n[2]=-o*u,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const h=o*f,x=o*p,v=a*f,w=a*p;n[0]=l*f,n[4]=v*u-x,n[8]=h*u+w,n[1]=l*p,n[5]=w*u+h,n[9]=x*u-v,n[2]=-u,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const h=o*l,x=o*u,v=a*l,w=a*u;n[0]=l*f,n[4]=w-h*p,n[8]=v*p+x,n[1]=p,n[5]=o*f,n[9]=-a*f,n[2]=-u*f,n[6]=x*p+v,n[10]=h-w*p}else if(e.order==="XZY"){const h=o*l,x=o*u,v=a*l,w=a*u;n[0]=l*f,n[4]=-p,n[8]=u*f,n[1]=h*p+w,n[5]=o*f,n[9]=x*p-v,n[2]=v*p-x,n[6]=a*f,n[10]=w*p+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Oy,e,ky)}lookAt(e,n,i){const r=this.elements;return zn.subVectors(e,n),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),lr.crossVectors(i,zn),lr.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),lr.crossVectors(i,zn)),lr.normalize(),nl.crossVectors(zn,lr),r[0]=lr.x,r[4]=nl.x,r[8]=zn.x,r[1]=lr.y,r[5]=nl.y,r[9]=zn.y,r[2]=lr.z,r[6]=nl.z,r[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],f=i[1],p=i[5],h=i[9],x=i[13],v=i[2],w=i[6],d=i[10],c=i[14],m=i[3],_=i[7],S=i[11],M=i[15],T=r[0],g=r[4],y=r[8],C=r[12],R=r[1],L=r[5],D=r[9],I=r[13],P=r[2],k=r[6],Z=r[10],G=r[14],H=r[3],z=r[7],Y=r[11],ee=r[15];return s[0]=o*T+a*R+l*P+u*H,s[4]=o*g+a*L+l*k+u*z,s[8]=o*y+a*D+l*Z+u*Y,s[12]=o*C+a*I+l*G+u*ee,s[1]=f*T+p*R+h*P+x*H,s[5]=f*g+p*L+h*k+x*z,s[9]=f*y+p*D+h*Z+x*Y,s[13]=f*C+p*I+h*G+x*ee,s[2]=v*T+w*R+d*P+c*H,s[6]=v*g+w*L+d*k+c*z,s[10]=v*y+w*D+d*Z+c*Y,s[14]=v*C+w*I+d*G+c*ee,s[3]=m*T+_*R+S*P+M*H,s[7]=m*g+_*L+S*k+M*z,s[11]=m*y+_*D+S*Z+M*Y,s[15]=m*C+_*I+S*G+M*ee,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],f=e[2],p=e[6],h=e[10],x=e[14],v=e[3],w=e[7],d=e[11],c=e[15],m=l*x-u*h,_=a*x-u*p,S=a*h-l*p,M=o*x-u*f,T=o*h-l*f,g=o*p-a*f;return n*(w*m-d*_+c*S)-i*(v*m-d*M+c*T)+r*(v*_-w*M+c*g)-s*(v*S-w*T+d*g)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],f=e[10];return n*(o*f-a*u)-i*(s*f-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8],p=e[9],h=e[10],x=e[11],v=e[12],w=e[13],d=e[14],c=e[15],m=n*a-i*o,_=n*l-r*o,S=n*u-s*o,M=i*l-r*a,T=i*u-s*a,g=r*u-s*l,y=f*w-p*v,C=f*d-h*v,R=f*c-x*v,L=p*d-h*w,D=p*c-x*w,I=h*c-x*d,P=m*I-_*D+S*L+M*R-T*C+g*y;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/P;return e[0]=(a*I-l*D+u*L)*k,e[1]=(r*D-i*I-s*L)*k,e[2]=(w*g-d*T+c*M)*k,e[3]=(h*T-p*g-x*M)*k,e[4]=(l*R-o*I-u*C)*k,e[5]=(n*I-r*R+s*C)*k,e[6]=(d*S-v*g-c*_)*k,e[7]=(f*g-h*S+x*_)*k,e[8]=(o*D-a*R+u*y)*k,e[9]=(i*R-n*D-s*y)*k,e[10]=(v*T-w*S+c*m)*k,e[11]=(p*S-f*T-x*m)*k,e[12]=(a*C-o*L-l*y)*k,e[13]=(n*L-i*C+r*y)*k,e[14]=(w*_-v*M-d*m)*k,e[15]=(f*M-p*_+h*m)*k,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,f=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,f*a+i,f*l-r*o,0,u*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,u=s+s,f=o+o,p=a+a,h=s*u,x=s*f,v=s*p,w=o*f,d=o*p,c=a*p,m=l*u,_=l*f,S=l*p,M=i.x,T=i.y,g=i.z;return r[0]=(1-(w+c))*M,r[1]=(x+S)*M,r[2]=(v-_)*M,r[3]=0,r[4]=(x-S)*T,r[5]=(1-(h+c))*T,r[6]=(d+m)*T,r[7]=0,r[8]=(v+_)*g,r[9]=(d-m)*g,r[10]=(1-(h+w))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=Ss.set(r[0],r[1],r[2]).length();const a=Ss.set(r[4],r[5],r[6]).length(),l=Ss.set(r[8],r[9],r[10]).length();s<0&&(o=-o),ai.copy(this);const u=1/o,f=1/a,p=1/l;return ai.elements[0]*=u,ai.elements[1]*=u,ai.elements[2]*=u,ai.elements[4]*=f,ai.elements[5]*=f,ai.elements[6]*=f,ai.elements[8]*=p,ai.elements[9]*=p,ai.elements[10]*=p,n.setFromRotationMatrix(ai),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=mi,l=!1){const u=this.elements,f=2*s/(n-e),p=2*s/(i-r),h=(n+e)/(n-e),x=(i+r)/(i-r);let v,w;if(l)v=s/(o-s),w=o*s/(o-s);else if(a===mi)v=-(o+s)/(o-s),w=-2*o*s/(o-s);else if(a===Ta)v=-o/(o-s),w=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=p,u[9]=x,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=w,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=mi,l=!1){const u=this.elements,f=2/(n-e),p=2/(i-r),h=-(n+e)/(n-e),x=-(i+r)/(i-r);let v,w;if(l)v=1/(o-s),w=o/(o-s);else if(a===mi)v=-2/(o-s),w=-(o+s)/(o-s);else if(a===Ta)v=-1/(o-s),w=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=p,u[9]=0,u[13]=x,u[2]=0,u[6]=0,u[10]=v,u[14]=w,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Nu.prototype.isMatrix4=!0;let xt=Nu;const Ss=new W,ai=new xt,Oy=new W(0,0,0),ky=new W(1,1,1),lr=new W,nl=new W,zn=new W,$m=new xt,Km=new gs;class rr{constructor(e=0,n=0,i=0,r=rr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],f=r[9],p=r[2],h=r[6],x=r[10];switch(n){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,x),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,x),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,x),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,x),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(a,x));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,x),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return $m.makeRotationFromQuaternion(e),this.setFromRotationMatrix($m,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Km.setFromEuler(this),this.setFromQuaternion(Km,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rr.DEFAULT_ORDER="XYZ";class B_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zy=0;const Zm=new W,Ms=new gs,ki=new xt,il=new W,bo=new W,By=new W,Hy=new gs,Jm=new W(1,0,0),Qm=new W(0,1,0),jm=new W(0,0,1),e0={type:"added"},Gy={type:"removed"},ys={type:"childadded",child:null},Oc={type:"childremoved",child:null};class Ut extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zy++}),this.uuid=Na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ut.DEFAULT_UP.clone();const e=new W,n=new rr,i=new gs,r=new W(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ge}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Ut.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new B_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ms.setFromAxisAngle(e,n),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,n){return Ms.setFromAxisAngle(e,n),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(Jm,e)}rotateY(e){return this.rotateOnAxis(Qm,e)}rotateZ(e){return this.rotateOnAxis(jm,e)}translateOnAxis(e,n){return Zm.copy(e).applyQuaternion(this.quaternion),this.position.add(Zm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Jm,e)}translateY(e){return this.translateOnAxis(Qm,e)}translateZ(e){return this.translateOnAxis(jm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?il.copy(e):il.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(bo,il,this.up):ki.lookAt(il,bo,this.up),this.quaternion.setFromRotationMatrix(ki),r&&(ki.extractRotation(r.matrixWorld),Ms.setFromRotationMatrix(ki),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(e0),ys.child=e,this.dispatchEvent(ys),ys.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Gy),Oc.child=e,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(e0),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,By),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,Hy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){const p=l[u];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),f=o(e.images),p=o(e.shapes),h=o(e.skeletons),x=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),x.length>0&&(i.animations=x),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){const l=[];for(const u in a){const f=a[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ut.DEFAULT_UP=new W(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class mn extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vy={type:"move"};class kc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const w of e.hand.values()){const d=n.getJointPose(w,i),c=this._getHandJoint(u,w);d!==null&&(c.matrix.fromArray(d.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=d.radius),c.visible=d!==null}const f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],h=f.position.distanceTo(p.position),x=.02,v=.005;u.inputState.pinching&&h>x+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=x-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vy)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const H_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ur={h:0,s:0,l:0},rl={h:0,s:0,l:0};function zc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class We{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=tt.workingColorSpace){return this.r=e,this.g=n,this.b=i,tt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=tt.workingColorSpace){if(e=Ry(e,1),n=nt(n,0,1),i=nt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=zc(o,s,e+1/3),this.g=zc(o,s,e),this.b=zc(o,s,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,n=En){function i(s){s!==void 0&&parseFloat(s)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Be("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=En){const i=H_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return tt.workingToColorSpace(hn.copy(this),e),Math.round(nt(hn.r*255,0,255))*65536+Math.round(nt(hn.g*255,0,255))*256+Math.round(nt(hn.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=tt.workingColorSpace){tt.workingToColorSpace(hn.copy(this),n);const i=hn.r,r=hn.g,s=hn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const f=(a+o)/2;if(a===o)l=0,u=0;else{const p=o-a;switch(u=f<=.5?p/(o+a):p/(2-o-a),o){case i:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-i)/p+2;break;case s:l=(i-r)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,n=tt.workingColorSpace){return tt.workingToColorSpace(hn.copy(this),n),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=En){tt.workingToColorSpace(hn.copy(this),e);const n=hn.r,i=hn.g,r=hn.b;return e!==En?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(ur),this.setHSL(ur.h+e,ur.s+n,ur.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(ur),e.getHSL(rl);const i=Nc(ur.h,rl.h,n),r=Nc(ur.s,rl.s,n),s=Nc(ur.l,rl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new We;We.NAMES=H_;class sp{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=n,this.far=i}clone(){return new sp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class G_ extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rr,this.environmentIntensity=1,this.environmentRotation=new rr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const li=new W,zi=new W,Bc=new W,Bi=new W,Es=new W,ws=new W,t0=new W,Hc=new W,Gc=new W,Vc=new W,Wc=new Pt,Xc=new Pt,Yc=new Pt;class hi{constructor(e=new W,n=new W,i=new W){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),li.subVectors(e,n),r.cross(li);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){li.subVectors(r,n),zi.subVectors(i,n),Bc.subVectors(e,n);const o=li.dot(li),a=li.dot(zi),l=li.dot(Bc),u=zi.dot(zi),f=zi.dot(Bc),p=o*u-a*a;if(p===0)return s.set(0,0,0),null;const h=1/p,x=(u*l-a*f)*h,v=(o*f-a*l)*h;return s.set(1-x-v,v,x)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return Wc.setScalar(0),Xc.setScalar(0),Yc.setScalar(0),Wc.fromBufferAttribute(e,n),Xc.fromBufferAttribute(e,i),Yc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Wc,s.x),o.addScaledVector(Xc,s.y),o.addScaledVector(Yc,s.z),o}static isFrontFacing(e,n,i,r){return li.subVectors(i,n),zi.subVectors(e,n),li.cross(zi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),li.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return hi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return hi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Es.subVectors(r,i),ws.subVectors(s,i),Hc.subVectors(e,i);const l=Es.dot(Hc),u=ws.dot(Hc);if(l<=0&&u<=0)return n.copy(i);Gc.subVectors(e,r);const f=Es.dot(Gc),p=ws.dot(Gc);if(f>=0&&p<=f)return n.copy(r);const h=l*p-f*u;if(h<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),n.copy(i).addScaledVector(Es,o);Vc.subVectors(e,s);const x=Es.dot(Vc),v=ws.dot(Vc);if(v>=0&&x<=v)return n.copy(s);const w=x*u-l*v;if(w<=0&&u>=0&&v<=0)return a=u/(u-v),n.copy(i).addScaledVector(ws,a);const d=f*v-x*p;if(d<=0&&p-f>=0&&x-v>=0)return t0.subVectors(s,r),a=(p-f)/(p-f+(x-v)),n.copy(r).addScaledVector(t0,a);const c=1/(d+w+h);return o=w*c,a=h*c,n.copy(i).addScaledVector(Es,o).addScaledVector(ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Or{constructor(e=new W(1/0,1/0,1/0),n=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ui.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ui.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ui.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ui):ui.fromBufferAttribute(s,o),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sl.copy(i.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Po),ol.subVectors(this.max,Po),Ts.subVectors(e.a,Po),As.subVectors(e.b,Po),Rs.subVectors(e.c,Po),cr.subVectors(As,Ts),fr.subVectors(Rs,As),Br.subVectors(Ts,Rs);let n=[0,-cr.z,cr.y,0,-fr.z,fr.y,0,-Br.z,Br.y,cr.z,0,-cr.x,fr.z,0,-fr.x,Br.z,0,-Br.x,-cr.y,cr.x,0,-fr.y,fr.x,0,-Br.y,Br.x,0];return!qc(n,Ts,As,Rs,ol)||(n=[1,0,0,0,1,0,0,0,1],!qc(n,Ts,As,Rs,ol))?!1:(al.crossVectors(cr,fr),n=[al.x,al.y,al.z],qc(n,Ts,As,Rs,ol))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Hi=[new W,new W,new W,new W,new W,new W,new W,new W],ui=new W,sl=new Or,Ts=new W,As=new W,Rs=new W,cr=new W,fr=new W,Br=new W,Po=new W,ol=new W,al=new W,Hr=new W;function qc(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Hr.fromArray(t,s);const a=r.x*Math.abs(Hr.x)+r.y*Math.abs(Hr.y)+r.z*Math.abs(Hr.z),l=e.dot(Hr),u=n.dot(Hr),f=i.dot(Hr);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>a)return!1}return!0}const Bt=new W,ll=new qe;let Wy=0;class Ni extends ms{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wy++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=yy,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=e!==void 0?ip(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ll.fromBufferAttribute(this,n),ll.applyMatrix3(e),this.setXY(n,ll.x,ll.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.applyMatrix3(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.applyMatrix4(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.applyNormalMatrix(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.transformDirection(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):by(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Py(e,this.array)}}class V_ extends Ni{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class W_ extends Ni{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class ct extends Ni{constructor(e,n,i){super(new Float32Array(e),n,i)}}const Xy=new Or,Lo=new W,$c=new W;class Ia{constructor(e=new W,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):Xy.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lo.subVectors(e,this.center);const n=Lo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Lo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lo.copy(e.center).add($c)),this.expandByPoint(Lo.copy(e.center).sub($c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Yy=0;const Jn=new xt,Kc=new Ut,Cs=new W,Bn=new Or,No=new Or,Zt=new W;class Cn extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yy++}),this.uuid=Na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ey(e)?W_:V_)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ge().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,n,i){return Jn.makeTranslation(e,n,i),this.applyMatrix4(Jn),this}scale(e,n,i){return Jn.makeScale(e,n,i),this.applyMatrix4(Jn),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Or);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Bn.setFromBufferAttribute(s),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ia);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];No.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(Bn.min,No.min),Bn.expandByPoint(Zt),Zt.addVectors(Bn.max,No.max),Bn.expandByPoint(Zt)):(Bn.expandByPoint(No.min),Bn.expandByPoint(No.max))}Bn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Zt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Zt));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let u=0,f=a.count;u<f;u++)Zt.fromBufferAttribute(a,u),l&&(Cs.fromBufferAttribute(e,u),Zt.add(Cs)),r=Math.max(r,i.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ni(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new W,l[C]=new W;const f=new W,p=new W,h=new W,x=new qe,v=new qe,w=new qe,d=new W,c=new W;function m(C,R,L){u[C]=u[R]=u[L]=1,f.fromBufferAttribute(i,C),p.fromBufferAttribute(i,R),h.fromBufferAttribute(i,L),x.fromBufferAttribute(s,C),v.fromBufferAttribute(s,R),w.fromBufferAttribute(s,L),p.sub(f),h.sub(f),v.sub(x),w.sub(x);const D=1/(v.x*w.y-w.x*v.y);isFinite(D)&&(d.copy(p).multiplyScalar(w.y).addScaledVector(h,-v.y).multiplyScalar(D),c.copy(h).multiplyScalar(v.x).addScaledVector(p,-w.x).multiplyScalar(D),a[C].add(d),a[R].add(d),a[L].add(d),l[C].add(c),l[R].add(c),l[L].add(c))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,R=_.length;C<R;++C){const L=_[C],D=L.start,I=L.count;for(let P=D,k=D+I;P<k;P+=3)m(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const S=new W,M=new W,T=new W,g=new W;function y(C){T.fromBufferAttribute(r,C),g.copy(T);const R=a[C];S.copy(R),S.sub(T.multiplyScalar(T.dot(R))).normalize(),M.crossVectors(g,R);const D=M.dot(l[C])<0?-1:1;o.setXYZW(C,S.x,S.y,S.z,D)}for(let C=0,R=i.count;C<R;++C)u[C]&&y(C);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Ni(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,x=i.count;h<x;h++)i.setXYZ(h,0,0,0);const r=new W,s=new W,o=new W,a=new W,l=new W,u=new W,f=new W,p=new W;if(e)for(let h=0,x=e.count;h<x;h+=3){const v=e.getX(h+0),w=e.getX(h+1),d=e.getX(h+2);r.fromBufferAttribute(n,v),s.fromBufferAttribute(n,w),o.fromBufferAttribute(n,d),f.subVectors(o,s),p.subVectors(r,s),f.cross(p),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,w),u.fromBufferAttribute(i,d),a.add(f),l.add(f),u.add(f),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(d,u.x,u.y,u.z)}else for(let h=0,x=n.count;h<x;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),o.fromBufferAttribute(n,h+2),f.subVectors(o,s),p.subVectors(r,s),f.cross(p),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Zt.fromBufferAttribute(e,n),Zt.normalize(),e.setXYZ(n,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,l){const u=a.array,f=a.itemSize,p=a.normalized,h=new u.constructor(l.length*f);let x=0,v=0;for(let w=0,d=l.length;w<d;w++){a.isInterleavedBufferAttribute?x=l[w]*a.data.stride+a.offset:x=l[w]*f;for(let c=0;c<f;c++)h[v++]=u[x++]}return new Ni(h,f,p)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Cn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);n.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let f=0,p=u.length;f<p;f++){const h=u[f],x=e(h,i);l.push(x)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],f=[];for(let p=0,h=u.length;p<h;p++){const x=u[p];f.push(x.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(n))}const s=e.morphAttributes;for(const u in s){const f=[],p=s[u];for(let h=0,x=p.length;h<x;h++)f.push(p[h].clone(n));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,f=o.length;u<f;u++){const p=o[u];this.addGroup(p.start,p.count,p.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zc=new W,qy=new W,$y=new Ge;class mr{constructor(e=new W(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Zc.subVectors(i,n).cross(qy.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Zc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||$y.getNormalMatrix(e),r=this.coplanarPoint(Zc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Ky=0;class go extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ky++}),this.uuid=Na(),this.name="",this.type="Material",this.blending=ra,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=x_,this.blendDst=S_,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pc,this.stencilZFail=Pc,this.stencilZPass=Pc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Be(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Be(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new mr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Gi=new W,Jc=new W,ul=new W,cl=new W;class Zy{constructor(e=new W,n=new W(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Gi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,n),Gi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Jc.copy(e).add(n).multiplyScalar(.5),ul.copy(n).sub(e).normalize(),cl.copy(this.origin).sub(Jc);const s=e.distanceTo(n)*.5,o=-this.direction.dot(ul),a=cl.dot(this.direction),l=-cl.dot(ul),u=cl.lengthSq(),f=Math.abs(1-o*o);let p,h,x,v;if(f>0)if(p=o*l-a,h=o*a-l,v=s*f,p>=0)if(h>=-v)if(h<=v){const w=1/f;p*=w,h*=w,x=p*(p+o*h+2*a)+h*(o*p+h+2*l)+u}else h=s,p=Math.max(0,-(o*h+a)),x=-p*p+h*(h+2*l)+u;else h=-s,p=Math.max(0,-(o*h+a)),x=-p*p+h*(h+2*l)+u;else h<=-v?(p=Math.max(0,-(-o*s+a)),h=p>0?-s:Math.min(Math.max(-s,-l),s),x=-p*p+h*(h+2*l)+u):h<=v?(p=0,h=Math.min(Math.max(-s,-l),s),x=h*(h+2*l)+u):(p=Math.max(0,-(o*s+a)),h=p>0?s:Math.min(Math.max(-s,-l),s),x=-p*p+h*(h+2*l)+u);else h=o>0?-s:s,p=Math.max(0,-(o*h+a)),x=-p*p+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Jc).addScaledVector(ul,h),x}intersectSphere(e,n){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);const i=Gi.dot(this.direction),r=Gi.dot(Gi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),f>=0?(s=(e.min.y-h.y)*f,o=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,o=(e.min.y-h.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),p>=0?(a=(e.min.z-h.z)*p,l=(e.max.z-h.z)*p):(a=(e.max.z-h.z)*p,l=(e.min.z-h.z)*p),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,f=a.z,p=e.x-o.x,h=e.y-o.y,x=e.z-o.z,v=n.x-o.x,w=n.y-o.y,d=n.z-o.z,c=i.x-o.x,m=i.y-o.y,_=i.z-o.z,S=Math.abs(l),M=Math.abs(u),T=Math.abs(f);let g,y,C,R,L,D,I,P,k,Z,G,H;if(S>=M&&S>=T?(C=l,D=p,k=v,H=c,l>=0?(g=u,y=f,R=h,L=x,I=w,P=d,Z=m,G=_):(g=f,y=u,R=x,L=h,I=d,P=w,Z=_,G=m)):M>=T?(C=u,D=h,k=w,H=m,u>=0?(g=f,y=l,R=x,L=p,I=d,P=v,Z=_,G=c):(g=l,y=f,R=p,L=x,I=v,P=d,Z=c,G=_)):(C=f,D=x,k=d,H=_,f>=0?(g=l,y=u,R=p,L=h,I=v,P=w,Z=c,G=m):(g=u,y=l,R=h,L=p,I=w,P=v,Z=m,G=c)),C===0)return null;const z=g/C,Y=y/C,ee=1/C,pe=R-z*D,De=L-Y*D,ie=I-z*k,de=P-Y*k,he=Z-z*H,oe=G-Y*H,fe=he*de-oe*ie,be=pe*oe-De*he,it=ie*De-de*pe;if(r){if(fe<0||be<0||it<0)return null}else if((fe<0||be<0||it<0)&&(fe>0||be>0||it>0))return null;const Pe=fe+be+it;if(Pe===0)return null;const Xe=ee*(fe*D+be*k+it*H);return(Pe>0?Xe<0:Xe>0)?null:this.at(Xe/Pe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fs extends go{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.combine=M_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const n0=new xt,Gr=new Zy,fl=new Ia,i0=new W,dl=new W,hl=new W,pl=new W,Qc=new W,ml=new W,r0=new W,gl=new W;class Mt extends Ut{constructor(e=new Cn,n=new fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ml.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const f=a[l],p=s[l];f!==0&&(Qc.fromBufferAttribute(p,e),o?ml.addScaledVector(Qc,f):ml.addScaledVector(Qc.sub(n),f))}n.add(ml)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fl.copy(i.boundingSphere),fl.applyMatrix4(s),Gr.copy(e.ray).recast(e.near),!(fl.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(fl,i0)===null||Gr.origin.distanceToSquared(i0)>(e.far-e.near)**2))&&(n0.copy(s).invert(),Gr.copy(e.ray).applyMatrix4(n0),!(i.boundingBox!==null&&Gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Gr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,p=s.attributes.normal,h=s.groups,x=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,w=h.length;v<w;v++){const d=h[v],c=o[d.materialIndex],m=Math.max(d.start,x.start),_=Math.min(a.count,Math.min(d.start+d.count,x.start+x.count));for(let S=m,M=_;S<M;S+=3){const T=a.getX(S),g=a.getX(S+1),y=a.getX(S+2);r=vl(this,c,e,i,u,f,p,T,g,y),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=d.materialIndex,n.push(r))}}else{const v=Math.max(0,x.start),w=Math.min(a.count,x.start+x.count);for(let d=v,c=w;d<c;d+=3){const m=a.getX(d),_=a.getX(d+1),S=a.getX(d+2);r=vl(this,o,e,i,u,f,p,m,_,S),r&&(r.faceIndex=Math.floor(d/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,w=h.length;v<w;v++){const d=h[v],c=o[d.materialIndex],m=Math.max(d.start,x.start),_=Math.min(l.count,Math.min(d.start+d.count,x.start+x.count));for(let S=m,M=_;S<M;S+=3){const T=S,g=S+1,y=S+2;r=vl(this,c,e,i,u,f,p,T,g,y),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=d.materialIndex,n.push(r))}}else{const v=Math.max(0,x.start),w=Math.min(l.count,x.start+x.count);for(let d=v,c=w;d<c;d+=3){const m=d,_=d+1,S=d+2;r=vl(this,o,e,i,u,f,p,m,_,S),r&&(r.faceIndex=Math.floor(d/3),n.push(r))}}}}function Jy(t,e,n,i,r,s,o,a){let l;if(e.side===On?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===us,a),l===null)return null;gl.copy(a),gl.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(gl);return u<n.near||u>n.far?null:{distance:u,point:gl.clone(),object:t}}function vl(t,e,n,i,r,s,o,a,l,u){t.getVertexPosition(a,dl),t.getVertexPosition(l,hl),t.getVertexPosition(u,pl);const f=Jy(t,e,n,i,dl,hl,pl,r0);if(f){const p=new W;hi.getBarycoord(r0,dl,hl,pl,p),r&&(f.uv=hi.getInterpolatedAttribute(r,a,l,u,p,new qe)),s&&(f.uv1=hi.getInterpolatedAttribute(s,a,l,u,p,new qe)),o&&(f.normal=hi.getInterpolatedAttribute(o,a,l,u,p,new W),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:l,c:u,normal:new W,materialIndex:0};hi.getNormal(dl,hl,pl,h.normal),f.face=h,f.barycoord=p}return f}class op extends gn{constructor(e=null,n=1,i=1,r,s,o,a,l,u=Xt,f=Xt,p,h){super(null,o,a,l,u,f,r,s,p,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class s0 extends Ni{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const bs=new xt,o0=new xt,_l=[],a0=new Or,Qy=new xt,Io=new Mt,Do=new Ia;class ap extends Mt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new s0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Qy)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Or),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,bs),a0.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(a0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ia),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,bs),Do.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(Do)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Io.geometry=this.geometry,Io.material=this.material,Io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(i),e.ray.intersectsSphere(Do)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,bs),o0.multiplyMatrices(i,bs),Io.matrixWorld=o0,Io.raycast(e,_l);for(let o=0,a=_l.length;o<a;o++){const l=_l[o];l.instanceId=s,l.object=this,n.push(l)}_l.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new s0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new op(new Float32Array(r*this.count),r,this.count,Ku,pi));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Vr=new Ia,jy=new qe(.5,.5),xl=new W;class Aa{constructor(e=new mr,n=new mr,i=new mr,r=new mr,s=new mr,o=new mr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=mi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],f=s[4],p=s[5],h=s[6],x=s[7],v=s[8],w=s[9],d=s[10],c=s[11],m=s[12],_=s[13],S=s[14],M=s[15];if(r[0].setComponents(u-o,x-f,c-v,M-m).normalize(),r[1].setComponents(u+o,x+f,c+v,M+m).normalize(),r[2].setComponents(u+a,x+p,c+w,M+_).normalize(),r[3].setComponents(u-a,x-p,c-w,M-_).normalize(),i)r[4].setComponents(l,h,d,S).normalize(),r[5].setComponents(u-l,x-h,c-d,M-S).normalize();else if(r[4].setComponents(u-l,x-h,c-d,M-S).normalize(),n===mi)r[5].setComponents(u+l,x+h,c+d,M+S).normalize();else if(n===Ta)r[5].setComponents(l,h,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(e){Vr.center.set(0,0,0);const n=jy.distanceTo(e.center);return Vr.radius=.7071067811865476+n,Vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(xl.x=r.normal.x>0?e.max.x:e.min.x,xl.y=r.normal.y>0?e.max.y:e.min.y,xl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const l0=new xt;class lp{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];l0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Aa),i[r].setFromProjectionMatrix(l0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Aa),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new lp().copy(this)}}class X_ extends gn{constructor(e=[],n=ao,i,r,s,o,a,l,u,f){super(e,n,i,r,s,o,a,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class up extends gn{constructor(e,n,i,r,s,o,a,l,u){super(e,n,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class uo extends gn{constructor(e,n,i=Ii,r,s,o,a=Xt,l=Xt,u,f=Ir,p=1){if(f!==Ir&&f!==yr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:n,depth:p};super(h,r,s,o,a,l,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Y_ extends uo{constructor(e,n=Ii,i=ao,r,s,o=Xt,a=Xt,l,u=Ir){const f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,n,i,r,s,o,a,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class q_ extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vs extends Cn{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],f=[],p=[];let h=0,x=0;v("z","y","x",-1,-1,i,n,e,o,s,0),v("z","y","x",1,-1,i,n,-e,o,s,1),v("x","z","y",1,1,e,i,n,r,o,2),v("x","z","y",1,-1,e,i,-n,r,o,3),v("x","y","z",1,-1,e,n,i,r,s,4),v("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(p,2));function v(w,d,c,m,_,S,M,T,g,y,C){const R=S/g,L=M/y,D=S/2,I=M/2,P=T/2,k=g+1,Z=y+1;let G=0,H=0;const z=new W;for(let Y=0;Y<Z;Y++){const ee=Y*L-I;for(let pe=0;pe<k;pe++){const De=pe*R-D;z[w]=De*m,z[d]=ee*_,z[c]=P,u.push(z.x,z.y,z.z),z[w]=0,z[d]=0,z[c]=T>0?1:-1,f.push(z.x,z.y,z.z),p.push(pe/g),p.push(1-Y/y),G+=1}}for(let Y=0;Y<y;Y++)for(let ee=0;ee<g;ee++){const pe=h+ee+k*Y,De=h+ee+k*(Y+1),ie=h+(ee+1)+k*(Y+1),de=h+(ee+1)+k*Y;l.push(pe,De,de),l.push(De,ie,de),H+=6}a.addGroup(x,H,C),x+=H,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class cp extends Cn{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],f=n/2,p=Math.PI/2*e,h=n,x=2*p+h,v=i*2+s,w=r+1,d=new W,c=new W;for(let m=0;m<=v;m++){let _=0,S=0,M=0,T=0;if(m<=i){const C=m/i,R=C*Math.PI/2;S=-f-e*Math.cos(R),M=e*Math.sin(R),T=-e*Math.cos(R),_=C*p}else if(m<=i+s){const C=(m-i)/s;S=-f+C*n,M=e,T=0,_=p+C*h}else{const C=(m-i-s)/i,R=C*Math.PI/2;S=f+e*Math.sin(R),M=e*Math.cos(R),T=e*Math.sin(R),_=p+h+C*p}const g=Math.max(0,Math.min(1,_/x));let y=0;m===0?y=.5/r:m===v&&(y=-.5/r);for(let C=0;C<=r;C++){const R=C/r,L=R*Math.PI*2,D=Math.sin(L),I=Math.cos(L);c.x=-M*I,c.y=S,c.z=M*D,a.push(c.x,c.y,c.z),d.set(-M*I,T,M*D),d.normalize(),l.push(d.x,d.y,d.z),u.push(R+y,g)}if(m>0){const C=(m-1)*w;for(let R=0;R<r;R++){const L=C+R,D=C+R+1,I=m*w+R,P=m*w+R+1;o.push(L,D,I),o.push(D,P,I)}}}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cp(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class co extends Cn{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],u=new W,f=new qe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,h=3;p<=n;p++,h+=3){const x=i+p/n*r;u.x=e*Math.cos(x),u.y=e*Math.sin(x),o.push(u.x,u.y,u.z),a.push(0,0,1),f.x=(o[h]/e+1)/2,f.y=(o[h+1]/e+1)/2,l.push(f.x,f.y)}for(let p=1;p<=n;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new co(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Zu extends Cn{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const f=[],p=[],h=[],x=[];let v=0;const w=[],d=i/2;let c=0;m(),o===!1&&(e>0&&_(!0),n>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(x,2));function m(){const S=new W,M=new W;let T=0;const g=(n-e)/i;for(let y=0;y<=s;y++){const C=[],R=y/s,L=R*(n-e)+e;for(let D=0;D<=r;D++){const I=D/r,P=I*l+a,k=Math.sin(P),Z=Math.cos(P);M.x=L*k,M.y=-R*i+d,M.z=L*Z,p.push(M.x,M.y,M.z),S.set(k,g,Z).normalize(),h.push(S.x,S.y,S.z),x.push(I,1-R),C.push(v++)}w.push(C)}for(let y=0;y<r;y++)for(let C=0;C<s;C++){const R=w[C][y],L=w[C+1][y],D=w[C+1][y+1],I=w[C][y+1];(e>0||C!==0)&&(f.push(R,L,I),T+=3),(n>0||C!==s-1)&&(f.push(L,D,I),T+=3)}u.addGroup(c,T,0),c+=T}function _(S){const M=v,T=new qe,g=new W;let y=0;const C=S===!0?e:n,R=S===!0?1:-1;for(let D=1;D<=r;D++)p.push(0,d*R,0),h.push(0,R,0),x.push(.5,.5),v++;const L=v;for(let D=0;D<=r;D++){const P=D/r*l+a,k=Math.cos(P),Z=Math.sin(P);g.x=C*Z,g.y=d*R,g.z=C*k,p.push(g.x,g.y,g.z),h.push(0,R,0),T.x=k*.5+.5,T.y=Z*.5*R+.5,x.push(T.x,T.y),v++}for(let D=0;D<r;D++){const I=M+D,P=L+D;S===!0?f.push(P,P+1,I):f.push(P+1,P,I),y+=3}u.addGroup(c,y,S===!0?1:2),c+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zu(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class fp extends Zu{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new fp(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class dp extends Cn{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),u(i),f(),this.setAttribute("position",new ct(s,3)),this.setAttribute("normal",new ct(s.slice(),3)),this.setAttribute("uv",new ct(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const _=new W,S=new W,M=new W;for(let T=0;T<n.length;T+=3)x(n[T+0],_),x(n[T+1],S),x(n[T+2],M),l(_,S,M,m)}function l(m,_,S,M){const T=M+1,g=[];for(let y=0;y<=T;y++){g[y]=[];const C=m.clone().lerp(S,y/T),R=_.clone().lerp(S,y/T),L=T-y;for(let D=0;D<=L;D++)D===0&&y===T?g[y][D]=C:g[y][D]=C.clone().lerp(R,D/L)}for(let y=0;y<T;y++)for(let C=0;C<2*(T-y)-1;C++){const R=Math.floor(C/2);C%2===0?(h(g[y][R+1]),h(g[y+1][R]),h(g[y][R])):(h(g[y][R+1]),h(g[y+1][R+1]),h(g[y+1][R]))}}function u(m){const _=new W;for(let S=0;S<s.length;S+=3)_.x=s[S+0],_.y=s[S+1],_.z=s[S+2],_.normalize().multiplyScalar(m),s[S+0]=_.x,s[S+1]=_.y,s[S+2]=_.z}function f(){const m=new W;for(let _=0;_<s.length;_+=3){m.x=s[_+0],m.y=s[_+1],m.z=s[_+2];const S=d(m)/2/Math.PI+.5,M=c(m)/Math.PI+.5;o.push(S,1-M)}v(),p()}function p(){for(let m=0;m<o.length;m+=6){const _=o[m+0],S=o[m+2],M=o[m+4],T=Math.max(_,S,M),g=Math.min(_,S,M);T>.9&&g<.1&&(_<.2&&(o[m+0]+=1),S<.2&&(o[m+2]+=1),M<.2&&(o[m+4]+=1))}}function h(m){s.push(m.x,m.y,m.z)}function x(m,_){const S=m*3;_.x=e[S+0],_.y=e[S+1],_.z=e[S+2]}function v(){const m=new W,_=new W,S=new W,M=new W,T=new qe,g=new qe,y=new qe;for(let C=0,R=0;C<s.length;C+=9,R+=6){m.set(s[C+0],s[C+1],s[C+2]),_.set(s[C+3],s[C+4],s[C+5]),S.set(s[C+6],s[C+7],s[C+8]),T.set(o[R+0],o[R+1]),g.set(o[R+2],o[R+3]),y.set(o[R+4],o[R+5]),M.copy(m).add(_).add(S).divideScalar(3);const L=d(M);w(T,R+0,m,L),w(g,R+2,_,L),w(y,R+4,S,L)}}function w(m,_,S,M){M<0&&m.x===1&&(o[_]=m.x-1),S.x===0&&S.z===0&&(o[_]=M/2/Math.PI+.5)}function d(m){return Math.atan2(m.z,-m.x)}function c(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dp(e.vertices,e.indices,e.radius,e.detail)}}class hp extends dp{constructor(e=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new hp(e.radius,e.detail)}}class ts extends Cn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),u=a+1,f=l+1,p=e/a,h=n/l,x=[],v=[],w=[],d=[];for(let c=0;c<f;c++){const m=c*h-o;for(let _=0;_<u;_++){const S=_*p-s;v.push(S,-m,0),w.push(0,0,1),d.push(_/a),d.push(1-c/l)}}for(let c=0;c<l;c++)for(let m=0;m<a;m++){const _=m+u*c,S=m+u*(c+1),M=m+1+u*(c+1),T=m+1+u*c;x.push(_,S,T),x.push(S,M,T)}this.setIndex(x),this.setAttribute("position",new ct(v,3)),this.setAttribute("normal",new ct(w,3)),this.setAttribute("uv",new ct(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ts(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ju extends Cn{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],f=[];let p=e;const h=(n-e)/r,x=new W,v=new qe;for(let w=0;w<=r;w++){for(let d=0;d<=i;d++){const c=s+d/i*o;x.x=p*Math.cos(c),x.y=p*Math.sin(c),l.push(x.x,x.y,x.z),u.push(0,0,1),v.x=(x.x/n+1)/2,v.y=(x.y/n+1)/2,f.push(v.x,v.y)}p+=h}for(let w=0;w<r;w++){const d=w*(i+1);for(let c=0;c<i;c++){const m=c+d,_=m,S=m+i+1,M=m+i+2,T=m+1;a.push(_,S,T),a.push(S,M,T)}}this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ju(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Qu extends Cn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const f=[],p=new W,h=new W,x=[],v=[],w=[],d=[];for(let c=0;c<=i;c++){const m=[],_=c/i,S=o+_*a,M=e*Math.cos(S),T=Math.sqrt(e*e-M*M);let g=0;c===0&&o===0?g=.5/n:c===i&&l===Math.PI&&(g=-.5/n);for(let y=0;y<=n;y++){const C=y/n,R=r+C*s;p.x=-T*Math.cos(R),p.y=M,p.z=T*Math.sin(R),v.push(p.x,p.y,p.z),h.copy(p).normalize(),w.push(h.x,h.y,h.z),d.push(C+g,1-_),m.push(u++)}f.push(m)}for(let c=0;c<i;c++)for(let m=0;m<n;m++){const _=f[c][m+1],S=f[c][m],M=f[c+1][m],T=f[c+1][m+1];(c!==0||o>0)&&x.push(_,S,T),(c!==i-1||l<Math.PI)&&x.push(S,M,T)}this.setIndex(x),this.setAttribute("position",new ct(v,3)),this.setAttribute("normal",new ct(w,3)),this.setAttribute("uv",new ct(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vo extends Cn{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],f=[],p=[],h=new W,x=new W,v=new W;for(let w=0;w<=i;w++){const d=o+w/i*a;for(let c=0;c<=r;c++){const m=c/r*s;x.x=(e+n*Math.cos(d))*Math.cos(m),x.y=(e+n*Math.cos(d))*Math.sin(m),x.z=n*Math.sin(d),u.push(x.x,x.y,x.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),v.subVectors(x,h).normalize(),f.push(v.x,v.y,v.z),p.push(c/r),p.push(w/i)}}for(let w=1;w<=i;w++)for(let d=1;d<=r;d++){const c=(r+1)*w+d-1,m=(r+1)*(w-1)+d-1,_=(r+1)*(w-1)+d,S=(r+1)*w+d;l.push(c,m,S),l.push(m,_,S)}this.setIndex(l),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function fo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(u0(r))r.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(u0(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Mn(t){const e={};for(let n=0;n<t.length;n++){const i=fo(t[n]);for(const r in i)e[r]=i[r]}return e}function u0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function e1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function $_(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const t1={clone:fo,merge:Mn};var n1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ds extends go{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n1,this.fragmentShader=i1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fo(e.uniforms),this.uniformsGroups=e1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(r.value);break;case"v2":this.uniforms[i].value=new qe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new W().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(r.value);break;case"m4":this.uniforms[i].value=new xt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class r1 extends ds{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class s1 extends go{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ru,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ns extends go{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new We(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ru,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class o1 extends go{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=py,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class a1 extends go{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class pp extends Ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class K_ extends pp{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const jc=new xt,c0=new W,f0=new W;class Z_{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Aa,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;c0.setFromMatrixPosition(e.matrixWorld),n.position.copy(c0),f0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(f0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(jc,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Ta||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),n.multiply(jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Sl=new W,Ml=new gs,Mi=new W;class J_ extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sl,Ml,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,Ml,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Sl,Ml,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,Ml,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const dr=new W,d0=new qe,h0=new qe;class Gn extends J_{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=$d*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Lc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $d*2*Math.atan(Math.tan(Lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dr.x,dr.y).multiplyScalar(-e/dr.z),dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(dr.x,dr.y).multiplyScalar(-e/dr.z)}getViewSize(e,n){return this.getViewBounds(e,d0,h0),n.subVectors(h0,d0)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Lc*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class l1 extends Z_{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}}class u1 extends pp{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new l1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Q_ extends J_{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class c1 extends Z_{constructor(){super(new Q_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kd extends pp{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new c1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Ps=-90,Ls=1;class Zd extends Ut{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Gn(Ps,Ls,e,n);r.layers=this.layers,this.add(r);const s=new Gn(Ps,Ls,e,n);s.layers=this.layers,this.add(s);const o=new Gn(Ps,Ls,e,n);o.layers=this.layers,this.add(o);const a=new Gn(Ps,Ls,e,n);a.layers=this.layers,this.add(a);const l=new Gn(Ps,Ls,e,n);l.layers=this.layers,this.add(l);const u=new Gn(Ps,Ls,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const u of n)this.remove(u);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,f]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=w,e.setRenderTarget(i,5,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(p,h,x),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class f1 extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function p0(t,e,n,i){const r=d1(i);switch(n){case I_:return t*e;case Ku:return t*e/r.components*r.byteLength;case ep:return t*e/r.components*r.byteLength;case cs:return t*e*2/r.components*r.byteLength;case tp:return t*e*2/r.components*r.byteLength;case D_:return t*e*3/r.components*r.byteLength;case Ri:return t*e*4/r.components*r.byteLength;case np:return t*e*4/r.components*r.byteLength;case Kl:case Zl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Jl:case Ql:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case xd:case Md:return Math.max(t,16)*Math.max(e,8)/4;case _d:case Sd:return Math.max(t,8)*Math.max(e,8)/2;case yd:case Ed:case Td:case Ad:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case wd:case Tu:case Rd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Cd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case bd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Pd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Nd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Id:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Dd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Ud:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Fd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Od:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case kd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case zd:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Bd:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Hd:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Gd:case Vd:case Wd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Xd:case Yd:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Au:case qd:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function d1(t){switch(t){case Vn:case b_:return{byteLength:1,components:1};case wa:case P_:case Di:return{byteLength:2,components:1};case Qh:case jh:return{byteLength:2,components:4};case Ii:case Jh:case pi:return{byteLength:4,components:1};case L_:case N_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kh}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function j_(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function h1(t){const e=new WeakMap;function n(a,l){const u=a.array,f=a.usage,p=u.byteLength,h=t.createBuffer();t.bindBuffer(l,h),t.bufferData(l,u,f),a.onUploadCallback();let x;if(u instanceof Float32Array)x=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=t.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?x=t.HALF_FLOAT:x=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=t.SHORT;else if(u instanceof Uint32Array)x=t.UNSIGNED_INT;else if(u instanceof Int32Array)x=t.INT;else if(u instanceof Int8Array)x=t.BYTE;else if(u instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,u){const f=l.array,p=l.updateRanges;if(t.bindBuffer(u,a),p.length===0)t.bufferSubData(u,0,f);else{p.sort((x,v)=>x.start-v.start);let h=0;for(let x=1;x<p.length;x++){const v=p[h],w=p[x];w.start<=v.start+v.count+1?v.count=Math.max(v.count,w.start+w.count-v.start):(++h,p[h]=w)}p.length=h+1;for(let x=0,v=p.length;x<v;x++){const w=p[x];t.bufferSubData(u,w.start*f.BYTES_PER_ELEMENT,f,w.start,w.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,n(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var p1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m1=`#ifdef USE_ALPHAHASH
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
#endif`,g1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S1=`#ifdef USE_AOMAP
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
#endif`,M1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y1=`#ifdef USE_BATCHING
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
#endif`,E1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R1=`#ifdef USE_IRIDESCENCE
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
#endif`,C1=`#ifdef USE_BUMPMAP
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
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,D1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O1=`#define PI 3.141592653589793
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
} // validated`,k1=`vec3 transformedNormal = objectNormal;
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
#endif`,z1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V1="gl_FragColor = linearToOutputTexel( gl_FragColor );",W1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,$1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K1=`#ifdef USE_ENVMAP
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
#endif`,Z1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eE=`#ifdef USE_GRADIENTMAP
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
}`,tE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sE=`#ifdef USE_ENVMAP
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
#endif`,oE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,aE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cE=`PhysicalMaterial material;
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
#endif`,fE=`uniform sampler2D dfgLUT;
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
}`,dE=`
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
#endif`,hE=`#if defined( RE_IndirectDiffuse )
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
#endif`,pE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_E=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,SE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ME=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,EE=`#if defined( USE_POINTS_UV )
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
#endif`,wE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,TE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,AE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,RE=`#if defined( USE_MORPHCOLORS )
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
#endif`,CE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bE=`#ifdef USE_MORPHTARGETS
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
#endif`,PE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,NE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,IE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,FE=`#ifdef USE_NORMALMAP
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
#endif`,OE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,BE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,HE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,GE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,VE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,WE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,XE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,YE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$E=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,KE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ZE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,JE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,QE=`float getShadowMask() {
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
}`,jE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ew=`#ifdef USE_SKINNING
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
#endif`,tw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nw=`#ifdef USE_SKINNING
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
#endif`,iw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ow=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,aw=`#ifdef USE_TRANSMISSION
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
#endif`,lw=`#ifdef USE_TRANSMISSION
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
#endif`,uw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pw=`uniform sampler2D t2D;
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
}`,mw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gw=`uniform float backgroundBlurriness;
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
}`,vw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_w=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xw=`#include <common>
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
}`,Sw=`#if DEPTH_PACKING == 3200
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
}`,Mw=`#define DISTANCE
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
}`,yw=`#define DISTANCE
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
}`,Ew=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ww=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tw=`uniform float scale;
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
}`,Aw=`uniform vec3 diffuse;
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
}`,Rw=`#include <common>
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
}`,Cw=`uniform vec3 diffuse;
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
}`,bw=`#define LAMBERT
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
}`,Pw=`#define LAMBERT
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
}`,Lw=`#define MATCAP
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
}`,Nw=`#define MATCAP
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
}`,Iw=`#define NORMAL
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
}`,Dw=`#define NORMAL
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
}`,Uw=`#define PHONG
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
}`,Fw=`#define PHONG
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
}`,Ow=`#define STANDARD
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
}`,kw=`#define STANDARD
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
}`,zw=`#define TOON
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
}`,Bw=`#define TOON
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
}`,Hw=`uniform float size;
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
}`,Gw=`uniform vec3 diffuse;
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
}`,Vw=`#include <common>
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
}`,Ww=`uniform vec3 color;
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
}`,Xw=`uniform float rotation;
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
}`,Yw=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:p1,alphahash_pars_fragment:m1,alphamap_fragment:g1,alphamap_pars_fragment:v1,alphatest_fragment:_1,alphatest_pars_fragment:x1,aomap_fragment:S1,aomap_pars_fragment:M1,batching_pars_vertex:y1,batching_vertex:E1,begin_vertex:w1,beginnormal_vertex:T1,bsdfs:A1,iridescence_fragment:R1,bumpmap_pars_fragment:C1,clipping_planes_fragment:b1,clipping_planes_pars_fragment:P1,clipping_planes_pars_vertex:L1,clipping_planes_vertex:N1,color_fragment:I1,color_pars_fragment:D1,color_pars_vertex:U1,color_vertex:F1,common:O1,defaultnormal_vertex:k1,displacementmap_pars_vertex:z1,displacementmap_vertex:B1,emissivemap_fragment:H1,emissivemap_pars_fragment:G1,colorspace_fragment:V1,colorspace_pars_fragment:W1,envmap_fragment:X1,envmap_common_pars_fragment:Y1,envmap_pars_fragment:q1,envmap_pars_vertex:$1,envmap_physical_pars_fragment:sE,envmap_vertex:K1,fog_vertex:Z1,fog_pars_vertex:J1,fog_fragment:Q1,fog_pars_fragment:j1,gradientmap_pars_fragment:eE,lightmap_pars_fragment:tE,lights_lambert_fragment:nE,lights_lambert_pars_fragment:iE,lights_pars_begin:rE,lights_toon_fragment:oE,lights_toon_pars_fragment:aE,lights_phong_fragment:lE,lights_phong_pars_fragment:uE,lights_physical_fragment:cE,lights_physical_pars_fragment:fE,lights_fragment_begin:dE,lights_fragment_maps:hE,lights_fragment_end:pE,lightprobes_pars_fragment:mE,logdepthbuf_fragment:gE,logdepthbuf_pars_fragment:vE,logdepthbuf_pars_vertex:_E,logdepthbuf_vertex:xE,map_fragment:SE,map_pars_fragment:ME,map_particle_fragment:yE,map_particle_pars_fragment:EE,metalnessmap_fragment:wE,metalnessmap_pars_fragment:TE,morphinstance_vertex:AE,morphcolor_vertex:RE,morphnormal_vertex:CE,morphtarget_pars_vertex:bE,morphtarget_vertex:PE,normal_fragment_begin:LE,normal_fragment_maps:NE,normal_pars_fragment:IE,normal_pars_vertex:DE,normal_vertex:UE,normalmap_pars_fragment:FE,clearcoat_normal_fragment_begin:OE,clearcoat_normal_fragment_maps:kE,clearcoat_pars_fragment:zE,iridescence_pars_fragment:BE,opaque_fragment:HE,packing:GE,premultiplied_alpha_fragment:VE,project_vertex:WE,dithering_fragment:XE,dithering_pars_fragment:YE,roughnessmap_fragment:qE,roughnessmap_pars_fragment:$E,shadowmap_pars_fragment:KE,shadowmap_pars_vertex:ZE,shadowmap_vertex:JE,shadowmask_pars_fragment:QE,skinbase_vertex:jE,skinning_pars_vertex:ew,skinning_vertex:tw,skinnormal_vertex:nw,specularmap_fragment:iw,specularmap_pars_fragment:rw,tonemapping_fragment:sw,tonemapping_pars_fragment:ow,transmission_fragment:aw,transmission_pars_fragment:lw,uv_pars_fragment:uw,uv_pars_vertex:cw,uv_vertex:fw,worldpos_vertex:dw,background_vert:hw,background_frag:pw,backgroundCube_vert:mw,backgroundCube_frag:gw,cube_vert:vw,cube_frag:_w,depth_vert:xw,depth_frag:Sw,distance_vert:Mw,distance_frag:yw,equirect_vert:Ew,equirect_frag:ww,linedashed_vert:Tw,linedashed_frag:Aw,meshbasic_vert:Rw,meshbasic_frag:Cw,meshlambert_vert:bw,meshlambert_frag:Pw,meshmatcap_vert:Lw,meshmatcap_frag:Nw,meshnormal_vert:Iw,meshnormal_frag:Dw,meshphong_vert:Uw,meshphong_frag:Fw,meshphysical_vert:Ow,meshphysical_frag:kw,meshtoon_vert:zw,meshtoon_frag:Bw,points_vert:Hw,points_frag:Gw,shadow_vert:Vw,shadow_frag:Ww,sprite_vert:Xw,sprite_frag:Yw},Ee={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Ti={basic:{uniforms:Mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Mn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Mn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Mn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Mn([Ee.points,Ee.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Mn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Mn([Ee.common,Ee.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Mn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Mn([Ee.sprite,Ee.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Mn([Ee.common,Ee.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Mn([Ee.lights,Ee.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Ti.physical={uniforms:Mn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const yl={r:0,b:0,g:0},qw=new xt,ex=new Ge;ex.set(-1,0,0,0,1,0,0,0,1);function $w(t,e,n,i,r,s){const o=new We(0);let a=r===!0?0:1,l,u,f=null,p=0,h=null;function x(m){let _=m.isScene===!0?m.background:null;if(_&&_.isTexture){const S=m.backgroundBlurriness>0;_=e.get(_,S)}return _}function v(m){let _=!1;const S=x(m);S===null?d(o,a):S&&S.isColor&&(d(S,1),_=!0);const M=t.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function w(m,_){const S=x(_);S&&S.isCubeTexture?(u===void 0&&(u=new Mt(new vs(1,1,1),new ds({name:"BackgroundCubeMaterial",uniforms:fo(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qw.makeRotationFromEuler(_.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(ex),u.material.toneMapped=tt.getTransfer(S.colorSpace)!==ht,(f!==S||p!==S.version||h!==t.toneMapping)&&(u.material.needsUpdate=!0,f=S,p=S.version,h=t.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Mt(new ts(2,2),new ds({name:"BackgroundMaterial",uniforms:fo(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=tt.getTransfer(S.colorSpace)!==ht,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||p!==S.version||h!==t.toneMapping)&&(l.material.needsUpdate=!0,f=S,p=S.version,h=t.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function d(m,_){m.getRGB(yl,$_(t)),n.buffers.color.setClear(yl.r,yl.g,yl.b,_,s)}function c(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,_=1){o.set(m),a=_,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,d(o,a)},render:v,addToRenderList:w,dispose:c}}function Kw(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(L,D,I,P,k){let Z=!1;const G=p(L,P,I,D);s!==G&&(s=G,u(s.object)),Z=x(L,P,I,k),Z&&v(L,P,I,k),k!==null&&e.update(k,t.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,S(L,D,I,P),k!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return t.createVertexArray()}function u(L){return t.bindVertexArray(L)}function f(L){return t.deleteVertexArray(L)}function p(L,D,I,P){const k=P.wireframe===!0;let Z=i[D.id];Z===void 0&&(Z={},i[D.id]=Z);const G=L.isInstancedMesh===!0?L.id:0;let H=Z[G];H===void 0&&(H={},Z[G]=H);let z=H[I.id];z===void 0&&(z={},H[I.id]=z);let Y=z[k];return Y===void 0&&(Y=h(l()),z[k]=Y),Y}function h(L){const D=[],I=[],P=[];for(let k=0;k<n;k++)D[k]=0,I[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:P,object:L,attributes:{},index:null}}function x(L,D,I,P){const k=s.attributes,Z=D.attributes;let G=0;const H=I.getAttributes();for(const z in H)if(H[z].location>=0){const ee=k[z];let pe=Z[z];if(pe===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(pe=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(pe=L.instanceColor)),ee===void 0||ee.attribute!==pe||pe&&ee.data!==pe.data)return!0;G++}return s.attributesNum!==G||s.index!==P}function v(L,D,I,P){const k={},Z=D.attributes;let G=0;const H=I.getAttributes();for(const z in H)if(H[z].location>=0){let ee=Z[z];ee===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor));const pe={};pe.attribute=ee,ee&&ee.data&&(pe.data=ee.data),k[z]=pe,G++}s.attributes=k,s.attributesNum=G,s.index=P}function w(){const L=s.newAttributes;for(let D=0,I=L.length;D<I;D++)L[D]=0}function d(L){c(L,0)}function c(L,D){const I=s.newAttributes,P=s.enabledAttributes,k=s.attributeDivisors;I[L]=1,P[L]===0&&(t.enableVertexAttribArray(L),P[L]=1),k[L]!==D&&(t.vertexAttribDivisor(L,D),k[L]=D)}function m(){const L=s.newAttributes,D=s.enabledAttributes;for(let I=0,P=D.length;I<P;I++)D[I]!==L[I]&&(t.disableVertexAttribArray(I),D[I]=0)}function _(L,D,I,P,k,Z,G){G===!0?t.vertexAttribIPointer(L,D,I,k,Z):t.vertexAttribPointer(L,D,I,P,k,Z)}function S(L,D,I,P){w();const k=P.attributes,Z=I.getAttributes(),G=D.defaultAttributeValues;for(const H in Z){const z=Z[H];if(z.location>=0){let Y=k[H];if(Y===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),Y!==void 0){const ee=Y.normalized,pe=Y.itemSize,De=e.get(Y);if(De===void 0)continue;const ie=De.buffer,de=De.type,he=De.bytesPerElement,oe=de===t.INT||de===t.UNSIGNED_INT||Y.gpuType===Jh;if(Y.isInterleavedBufferAttribute){const fe=Y.data,be=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,it=Y.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Pe=0;Pe<z.locationSize;Pe++)c(z.location+Pe,fe.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Pe=0;Pe<z.locationSize;Pe++)d(z.location+Pe);t.bindBuffer(t.ARRAY_BUFFER,ie);for(let Pe=0;Pe<z.locationSize;Pe++)_(z.location+Pe,pe/z.locationSize,de,ee,be*he,(it+pe/z.locationSize*Pe)*he,oe)}else{if(Y.isInstancedBufferAttribute){for(let fe=0;fe<z.locationSize;fe++)c(z.location+fe,Y.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let fe=0;fe<z.locationSize;fe++)d(z.location+fe);t.bindBuffer(t.ARRAY_BUFFER,ie);for(let fe=0;fe<z.locationSize;fe++)_(z.location+fe,pe/z.locationSize,de,ee,pe*he,pe/z.locationSize*fe*he,oe)}}else if(G!==void 0){const ee=G[H];if(ee!==void 0)switch(ee.length){case 2:t.vertexAttrib2fv(z.location,ee);break;case 3:t.vertexAttrib3fv(z.location,ee);break;case 4:t.vertexAttrib4fv(z.location,ee);break;default:t.vertexAttrib1fv(z.location,ee)}}}}m()}function M(){C();for(const L in i){const D=i[L];for(const I in D){const P=D[I];for(const k in P){const Z=P[k];for(const G in Z)f(Z[G].object),delete Z[G];delete P[k]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;const D=i[L.id];for(const I in D){const P=D[I];for(const k in P){const Z=P[k];for(const G in Z)f(Z[G].object),delete Z[G];delete P[k]}}delete i[L.id]}function g(L){for(const D in i){const I=i[D];for(const P in I){const k=I[P];if(k[L.id]===void 0)continue;const Z=k[L.id];for(const G in Z)f(Z[G].object),delete Z[G];delete k[L.id]}}}function y(L){for(const D in i){const I=i[D],P=L.isInstancedMesh===!0?L.id:0,k=I[P];if(k!==void 0){for(const Z in k){const G=k[Z];for(const H in G)f(G[H].object),delete G[H];delete k[Z]}delete I[P],Object.keys(I).length===0&&delete i[D]}}}function C(){R(),o=!0,s!==r&&(s=r,u(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:w,enableAttribute:d,disableUnusedAttributes:m}}function Zw(t,e,n){let i;function r(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function o(l,u,f){f!==0&&(t.drawArraysInstanced(i,l,u,f),n.update(u,i,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let h=0;for(let x=0;x<f;x++)h+=u[x];n.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Jw(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(g){return!(g!==Ri&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){const y=g===Di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Vn&&g!==pi&&!y&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const f=l(u);f!==u&&(Be("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const x=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=t.getParameter(t.MAX_TEXTURE_SIZE),d=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),c=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=t.getParameter(t.MAX_SAMPLES),T=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:v,maxTextureSize:w,maxCubemapSize:d,maxAttributes:c,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:S,maxSamples:M,samples:T}}function Qw(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new mr,a=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){const x=p.length!==0||h||i!==0||r;return r=h,i=p.length,x},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,h){n=f(p,h,0)},this.setState=function(p,h,x){const v=p.clippingPlanes,w=p.clipIntersection,d=p.clipShadows,c=t.get(p);if(!r||v===null||v.length===0||s&&!d)s?f(null):u();else{const m=s?0:i,_=m*4;let S=c.clippingState||null;l.value=S,S=f(v,h,_,x);for(let M=0;M!==_;++M)S[M]=n[M];c.clippingState=S,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(p,h,x,v){const w=p!==null?p.length:0;let d=null;if(w!==0){if(d=l.value,v!==!0||d===null){const c=x+w*4,m=h.matrixWorldInverse;a.getNormalMatrix(m),(d===null||d.length<c)&&(d=new Float32Array(c));for(let _=0,S=x;_!==w;++_,S+=4)o.copy(p[_]).applyMatrix4(m,a),o.normal.toArray(d,S),d[S+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,d}}class mp extends Li{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new X_(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vs(5,5,5),s=new ds({name:"CubemapFromEquirect",uniforms:fo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:Qs});s.uniforms.tEquirect.value=n;const o=new Mt(r,s),a=n.minFilter;return n.minFilter===Mr&&(n.minFilter=In),new Zd(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const m0=256,jw=3,eT=20,tx=256,nx=16,tT=3,nT=new W,iT=new We;class Lu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zd(1,10,null),this._boxMesh=new Mt(new vs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=nT}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,h=l.autoClearColor,x=l.autoClearDepth,v=l.autoClearStencil,w=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(e.background=l.getClearColor(iT));const d=new Zd(i,r,f);return d.position.copy(a),d.update(l,e),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=x,l.autoClearStencil=v,e.background=w,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(m0,Cy(e))}_fromTexture(e,n){e.mapping===ao||e.mapping===Ea?this._setSize(e.image.length===0?m0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=g0(e,!1,!1),i=Math.log2(e)-jw;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=g0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===ao||e.mapping===Ea?(this._cubemapMaterial===null&&(this._cubemapMaterial=_0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=v0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rT(),this._integrationMaterial=sT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/nx);for(let o=0;o<=i;o++){const a=Lu.lodToRoughness(o,i);if(o>i-tT)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(tx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=oT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function g0(t,e,n){return new mp(t,{minFilter:Mr,generateMipmaps:e,type:Di,colorSpace:Cu,depthBuffer:n})}function Da(t,e,n){return new ds({name:t,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:n,side:On,blending:Qs,depthTest:!1,depthWrite:!1})}function rT(){return Da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tx}u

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
	`)}function sT(){return Da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nx}},`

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
	`)}function oT(){return Da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eT}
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
	`)}function v0(){return Da("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _0(){return Da("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function aT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(h,x=!1){return h==null?null:x?o(h):s(h)}function s(h){if(h&&h.isTexture){const x=h.mapping;if(x===Rc||x===Cc)if(e.has(h)){const v=e.get(h).texture;return a(v,h.mapping)}else{const v=h.image;if(v&&v.height>0){const w=new mp(v.height);return w.fromEquirectangularTexture(t,h),e.set(h,w),h.addEventListener("dispose",u),a(w.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const x=h.mapping,v=x===Rc||x===Cc,w=x===ao||x===Ea;if(v||w){let d=n.get(h);const c=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==c)return i===null&&(i=new Lu(t)),d=v?i.fromEquirectangular(h,d):i.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,n.set(h,d),d.texture;if(d!==void 0)return d.texture;{const m=h.image;return v&&m&&m.height>0||w&&m&&l(m)?(i===null&&(i=new Lu(t)),d=v?i.fromEquirectangular(h):i.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,n.set(h,d),h.addEventListener("dispose",f),d.texture):null}}}return h}function a(h,x){return x===Rc?h.mapping=ao:x===Cc&&(h.mapping=Ea),h}function l(h){let x=0;const v=6;for(let w=0;w<v;w++)h[w]!==void 0&&x++;return x===v}function u(h){const x=h.target;x.removeEventListener("dispose",u);const v=e.get(x);v!==void 0&&(e.delete(x),v.dispose())}function f(h){const x=h.target;x.removeEventListener("dispose",f);const v=n.get(x);v!==void 0&&(n.delete(x),v.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function lT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&jl("WebGLRenderer: "+i+" extension not supported."),r}}}function uT(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(v=>delete r[v]);function a(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(const d in v.attributes)e.remove(v.attributes[d]);v.removeEventListener("dispose",a),delete r[v.id],o.unregister(v);const w=s.get(v);w&&(e.remove(w),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function u(v,w){return r[w.id]!==void 0||(w.addEventListener("dispose",a),r[w.id]=new WeakRef(w),o.register(w,w.id,w),n.memory.geometries++),w}function f(v){const w=v.attributes;for(const d in w)e.update(w[d],t.ARRAY_BUFFER)}function p(v){const w=v.index,d=v.attributes.position;let c=0;if(d===void 0)return;const m=w!==null?w.array.length:d.array.length/3-1,_=d.count>=65535?W_:V_,S=new _(Math.ceil(m/3)*6,1),M=S.array;if(w!==null){const g=w.array;c=w.version;for(let y=0,C=0;y<m;y+=3){const R=g[y+0],L=g[y+1],D=g[y+2];M[C++]=R,M[C++]=L,M[C++]=L,M[C++]=D,M[C++]=D,M[C++]=R}}else{c=d.version;for(let g=0,y=0;g<m;g+=3){const C=g+0,R=g+1,L=g+2;M[y++]=C,M[y++]=R,M[y++]=R,M[y++]=L,M[y++]=L,M[y++]=C}}S.version=c;const T=s.get(v);T&&e.remove(T),s.set(v,S)}function h(v){const w=s.get(v);if(w){const d=v.index;d!==null&&w.version<d.version&&p(v)}else p(v);return s.get(v)}function x(){for(const v in r){const w=r[v].deref();w!==void 0&&l(w)}}return{get:u,update:f,getWireframeAttribute:h,dispose:x}}function cT(t,e,n){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,h){t.drawElements(i,h,s,p*o),n.update(h,i,1)}function u(p,h,x){x!==0&&(t.drawElementsInstanced(i,h,s,p*o,x),n.update(h,i,x))}function f(p,h,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,p,0,x);let w=0;for(let d=0;d<x;d++)w+=h[d];n.update(w,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function fT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:lt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function dT(t,e,n){const i=new WeakMap,r=new Pt;function s(o,a,l){const u=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=f!==void 0?f.length:0;let h=i.get(a);if(h===void 0||h.count!==p){let R=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var x=R;h!==void 0&&h.texture.dispose();const v=a.morphAttributes.position!==void 0,w=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,c=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let S=0;v===!0&&(S=1),w===!0&&(S=2),d===!0&&(S=3);let M=a.attributes.position.count*S,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const g=new Float32Array(M*T*4*p),y=new z_(g,M,T,p);y.type=pi,y.needsUpdate=!0;const C=S*4;for(let L=0;L<p;L++){const D=c[L],I=m[L],P=_[L],k=M*T*4*L;for(let Z=0;Z<D.count;Z++){const G=Z*C;v===!0&&(r.fromBufferAttribute(D,Z),g[k+G+0]=r.x,g[k+G+1]=r.y,g[k+G+2]=r.z,g[k+G+3]=0),w===!0&&(r.fromBufferAttribute(I,Z),g[k+G+4]=r.x,g[k+G+5]=r.y,g[k+G+6]=r.z,g[k+G+7]=0),d===!0&&(r.fromBufferAttribute(P,Z),g[k+G+8]=r.x,g[k+G+9]=r.y,g[k+G+10]=r.z,g[k+G+11]=P.itemSize===4?r.w:1)}}h={count:p,texture:y,size:new qe(M,T)},i.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let v=0;for(let d=0;d<u.length;d++)v+=u[d];const w=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(t,"morphTargetBaseInfluence",w),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:s}}function hT(t,e,n,i,r){let s=new WeakMap;function o(u){const f=r.render.frame,p=u.geometry,h=e.get(u,p);if(s.get(h)!==f&&(e.update(h),s.set(h,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==f&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){const x=u.skeleton;s.get(x)!==f&&(x.update(),s.set(x,f))}return h}function a(){s=new WeakMap}function l(u){const f=u.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:o,dispose:a}}const pT={[y_]:"LINEAR_TONE_MAPPING",[E_]:"REINHARD_TONE_MAPPING",[w_]:"CINEON_TONE_MAPPING",[Zh]:"ACES_FILMIC_TONE_MAPPING",[A_]:"AGX_TONE_MAPPING",[R_]:"NEUTRAL_TONE_MAPPING",[T_]:"CUSTOM_TONE_MAPPING"};function mT(t,e,n,i,r,s){const o=new Li(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const f=new Cn;f.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ct([0,2,0,0,2,0],2));const p=new r1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Mt(f,p),x=new Q_(-1,1,1,-1,0,1);let v=null,w=null,d=!1,c,m=null,_=[],S=!1;this.setSize=function(M,T){o.setSize(M,T),a!==null&&a.setSize(M,T),l!==null&&l.setSize(M,T);for(let g=0;g<_.length;g++){const y=_[g];y.setSize&&y.setSize(M,T)}},this.setEffects=function(M){_=M,S=_.length>0&&_[0].isRenderPass===!0;const T=o.width,g=o.height;_.length>0&&a===null&&(a=new Li(T,g,{type:Di,depthBuffer:!1,stencilBuffer:!1}),l=new Li(T,g,{type:Di,depthBuffer:!1,stencilBuffer:!1}));const y=r===!0&&_.some(C=>C.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&u===null&&(u=new uo(T,g),s===!0&&(u.format=yr,u.type=lo)),o.dispose(),o.depthTexture=y?u:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let C=0;C<_.length;C++){const R=_[C];R.setSize&&R.setSize(T,g),y&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(M,T){if(d||M.toneMapping===Qi&&_.length===0)return!1;if(m=T,T!==null){const g=T.width,y=T.height;(o.width!==g||o.height!==y)&&this.setSize(g,y)}return S===!1&&M.setRenderTarget(o),c=M.toneMapping,M.toneMapping=Qi,!0},this.hasRenderPass=function(){return S},this.end=function(M,T){M.toneMapping=c,d=!0;let g=o,y=a;for(let C=0;C<_.length;C++){const R=_[C];R.enabled!==!1&&(R.render(M,y,g,T),R.needsSwap!==!1&&(g=y,y=y===a?l:a))}if(v!==M.outputColorSpace||w!==M.toneMapping){v=M.outputColorSpace,w=M.toneMapping,p.defines={},tt.getTransfer(v)===ht&&(p.defines.SRGB_TRANSFER="");const C=pT[w];C&&(p.defines[C]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=g.texture,M.setRenderTarget(m),M.render(h,x),m=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),p.dispose()}}const ix=new gn,rx=new uo(1,1),sx=new Y_(1),ox=new z_,ax=new Fy,lx=new X_,x0=[],S0=[],M0=new Float32Array(16),y0=new Float32Array(9),E0=new Float32Array(4);function _o(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=x0[r];if(s===void 0&&(s=new Float32Array(r),x0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Yt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function qt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function ju(t,e){let n=S0[e];n===void 0&&(n=new Int32Array(e),S0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function gT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function vT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Yt(n,e))return;t.uniform2fv(this.addr,e),qt(n,e)}}function _T(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Yt(n,e))return;t.uniform3fv(this.addr,e),qt(n,e)}}function xT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Yt(n,e))return;t.uniform4fv(this.addr,e),qt(n,e)}}function ST(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Yt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),qt(n,e)}else{if(Yt(n,i))return;E0.set(i),t.uniformMatrix2fv(this.addr,!1,E0),qt(n,i)}}function MT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Yt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),qt(n,e)}else{if(Yt(n,i))return;y0.set(i),t.uniformMatrix3fv(this.addr,!1,y0),qt(n,i)}}function yT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Yt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),qt(n,e)}else{if(Yt(n,i))return;M0.set(i),t.uniformMatrix4fv(this.addr,!1,M0),qt(n,i)}}function ET(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function wT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Yt(n,e))return;t.uniform2iv(this.addr,e),qt(n,e)}}function TT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Yt(n,e))return;t.uniform3iv(this.addr,e),qt(n,e)}}function AT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Yt(n,e))return;t.uniform4iv(this.addr,e),qt(n,e)}}function RT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function CT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Yt(n,e))return;t.uniform2uiv(this.addr,e),qt(n,e)}}function bT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Yt(n,e))return;t.uniform3uiv(this.addr,e),qt(n,e)}}function PT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Yt(n,e))return;t.uniform4uiv(this.addr,e),qt(n,e)}}function ec(t){return t.version===0&&(t.compareFunction=O_,t.needsUpdate=!0),t}function LT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=ec(rx):s=ix,n.setTexture2D(e||s,r)}function NT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||ax,r)}function IT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=ec(sx):s=lx,n.setTextureCube(e||s,r)}function DT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||ox,r)}function UT(t){switch(t){case 5126:return gT;case 35664:return vT;case 35665:return _T;case 35666:return xT;case 35674:return ST;case 35675:return MT;case 35676:return yT;case 5124:case 35670:return ET;case 35667:case 35671:return wT;case 35668:case 35672:return TT;case 35669:case 35673:return AT;case 5125:return RT;case 36294:return CT;case 36295:return bT;case 36296:return PT;case 35678:case 36198:case 36298:case 36306:case 35682:return LT;case 35679:case 36299:case 36307:return NT;case 35680:case 36300:case 36308:case 36293:return IT;case 36289:case 36303:case 36311:case 36292:return DT}}function FT(t,e){t.uniform1fv(this.addr,e)}function OT(t,e){const n=_o(e,this.size,2);t.uniform2fv(this.addr,n)}function kT(t,e){const n=_o(e,this.size,3);t.uniform3fv(this.addr,n)}function zT(t,e){const n=_o(e,this.size,4);t.uniform4fv(this.addr,n)}function BT(t,e){const n=_o(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function HT(t,e){const n=_o(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function GT(t,e){const n=_o(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function VT(t,e){t.uniform1iv(this.addr,e)}function WT(t,e){t.uniform2iv(this.addr,e)}function XT(t,e){t.uniform3iv(this.addr,e)}function YT(t,e){t.uniform4iv(this.addr,e)}function qT(t,e){t.uniform1uiv(this.addr,e)}function $T(t,e){t.uniform2uiv(this.addr,e)}function KT(t,e){t.uniform3uiv(this.addr,e)}function ZT(t,e){t.uniform4uiv(this.addr,e)}function JT(t,e,n){const i=this.cache,r=e.length,s=ju(n,r);Yt(i,s)||(t.uniform1iv(this.addr,s),qt(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=ec(rx):o=ix;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function QT(t,e,n){const i=this.cache,r=e.length,s=ju(n,r);Yt(i,s)||(t.uniform1iv(this.addr,s),qt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||ax,s[o])}function jT(t,e,n){const i=this.cache,r=e.length,s=ju(n,r);Yt(i,s)||(t.uniform1iv(this.addr,s),qt(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=ec(sx):o=lx;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function eA(t,e,n){const i=this.cache,r=e.length,s=ju(n,r);Yt(i,s)||(t.uniform1iv(this.addr,s),qt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||ox,s[o])}function tA(t){switch(t){case 5126:return FT;case 35664:return OT;case 35665:return kT;case 35666:return zT;case 35674:return BT;case 35675:return HT;case 35676:return GT;case 5124:case 35670:return VT;case 35667:case 35671:return WT;case 35668:case 35672:return XT;case 35669:case 35673:return YT;case 5125:return qT;case 36294:return $T;case 36295:return KT;case 36296:return ZT;case 35678:case 36198:case 36298:case 36306:case 35682:return JT;case 35679:case 36299:case 36307:return QT;case 35680:case 36300:case 36308:case 36293:return jT;case 36289:case 36303:case 36311:case 36292:return eA}}class nA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=UT(n.type)}}class iA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=tA(n.type)}}class rA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const ef=/(\w+)(\])?(\[|\.)?/g;function w0(t,e){t.seq.push(e),t.map[e.id]=e}function sA(t,e,n){const i=t.name,r=i.length;for(ef.lastIndex=0;;){const s=ef.exec(i),o=ef.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){w0(n,u===void 0?new nA(a,t,e):new iA(a,t,e));break}else{let p=n.map[a];p===void 0&&(p=new rA(a),w0(n,p)),n=p}}}class eu{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);sA(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function T0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const oA=37297;let aA=0;function lA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const A0=new Ge;function uA(t){tt._getMatrix(A0,tt.workingColorSpace,t);const e=`mat3( ${A0.elements.map(n=>n.toFixed(4))} )`;switch(tt.getTransfer(t)){case bu:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function R0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+lA(t.getShaderSource(e),a)}else return s}function cA(t,e){const n=uA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const fA={[y_]:"Linear",[E_]:"Reinhard",[w_]:"Cineon",[Zh]:"ACESFilmic",[A_]:"AgX",[R_]:"Neutral",[T_]:"Custom"};function dA(t,e){const n=fA[e];return n===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const El=new W;function hA(){tt.getLuminanceCoefficients(El);const t=El.x.toFixed(4),e=El.y.toFixed(4),n=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function mA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function gA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Xo(t){return t!==""}function C0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function b0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const vA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jd(t){return t.replace(vA,_A)}function _A(t,e){const n=$e[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Jd(n)}const xA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function P0(t){return t.replace(xA,SA)}function SA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function L0(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const MA={[$l]:"SHADOWMAP_TYPE_PCF",[Wo]:"SHADOWMAP_TYPE_VSM"};function yA(t){return MA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const EA={[Ea]:"ENVMAP_MODE_REFRACTION"};function wA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":EA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const TA={[M_]:"ENVMAP_BLENDING_MULTIPLY",[fy]:"ENVMAP_BLENDING_MIX",[dy]:"ENVMAP_BLENDING_ADD"};function AA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":TA[t.combine]||"ENVMAP_BLENDING_NONE"}function RA(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=yA(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=wA(n),p=AA(n),h=pA(n),x=mA(s),v=r.createProgram();let w,d,c=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(w=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Xo).join(`
`),w.length>0&&(w+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Xo).join(`
`),d.length>0&&(d+=`
`)):(w=[L0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),d=[L0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Qi?"#define TONE_MAPPING":"",n.toneMapping!==Qi?$e.tonemapping_pars_fragment:"",n.toneMapping!==Qi?dA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,cA("linearToOutputTexel",n.outputColorSpace),hA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Xo).join(`
`)),o=Jd(o),o=C0(o,n),o=b0(o,n),a=Jd(a),a=C0(a,n),a=b0(a,n),o=P0(o),a=P0(a),n.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,w=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,d=["#define varying in",n.glslVersion===Gm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Gm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const m=c+w+o,_=c+d+a,S=T0(r,r.VERTEX_SHADER,m),M=T0(r,r.FRAGMENT_SHADER,_);r.attachShader(v,S),r.attachShader(v,M),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(R){if(t.debug.checkShaderErrors){const L=r.getProgramInfoLog(v)||"",D=r.getShaderInfoLog(S)||"",I=r.getShaderInfoLog(M)||"",P=L.trim(),k=D.trim(),Z=I.trim();let G=!0,H=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(G=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,v,S,M);else{const z=R0(r,S,"vertex"),Y=R0(r,M,"fragment");lt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+z+`
`+Y)}else P!==""?Be("WebGLProgram: Program Info Log:",P):(k===""||Z==="")&&(H=!1);H&&(R.diagnostics={runnable:G,programLog:P,vertexShader:{log:k,prefix:w},fragmentShader:{log:Z,prefix:d}})}r.deleteShader(S),r.deleteShader(M),g=new eu(r,v),y=gA(r,v)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(v,oA)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=aA++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=M,this}let CA=0;class bA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new PA(e),n.set(e,i)),i}}class PA{constructor(e){this.id=CA++,this.code=e,this.usedTimes=0}}function LA(t){return t===cs||t===Tu||t===Au}function NA(t,e,n,i,r,s){const o=new B_,a=new bA,l=new Set,u=[],f=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,y,C,R,L,D){const I=R.fog,P=L.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=e.get(g.envMap||k,Z),H=h[g.type];let z=i.precision;g.precision!==null&&(z=i.getMaxPrecision(g.precision),z!==g.precision&&Be("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead."));const Y=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ee=Y!==void 0?Y.length:0;let pe=0;P.morphAttributes.position!==void 0&&(pe=1),P.morphAttributes.normal!==void 0&&(pe=2),P.morphAttributes.color!==void 0&&(pe=3);let De,ie,de,he;if(H){const xe=Ti[H];De=xe.vertexShader,ie=xe.fragmentShader}else{De=g.vertexShader,ie=g.fragmentShader;const xe=a.getVertexShaderStage(g),He=a.getFragmentShaderStage(g);a.update(g,xe,He),de=xe.id,he=He.id}const oe=t.getRenderTarget(),fe=t.state.buffers.depth.getReversed(),be=L.isInstancedMesh===!0,it=L.isBatchedMesh===!0,Pe=!!g.map,Xe=!!g.matcap,ze=!!G,Fe=ze&&G.isPMREMTexture===!0,vt=!!g.aoMap,mt=!!g.lightMap,Ye=!!g.bumpMap&&g.wireframe===!1,ot=!!g.normalMap,Gt=!!g.displacementMap,Et=!!g.emissiveMap,Ke=!!g.metalnessMap,Ot=!!g.roughnessMap,$t=g.anisotropy>0,B=g.clearcoat>0,en=g.diffuseRoughness>0,et=g.dispersion>0,ft=g.retroreflectivity>0,ve=g.iridescence>0,dt=g.sheen>0,Te=g.transmission>0,Oe=$t&&!!g.anisotropyMap,b=B&&!!g.clearcoatMap,E=B&&!!g.clearcoatNormalMap,U=B&&!!g.clearcoatRoughnessMap,J=en&&!!g.diffuseRoughnessMap,q=ve&&!!g.iridescenceMap,ae=ve&&!!g.iridescenceThicknessMap,ue=dt&&!!g.sheenColorMap,$=dt&&!!g.sheenRoughnessMap,te=!!g.specularMap,ce=!!g.specularColorMap,N=!!g.specularIntensityMap,re=Te&&!!g.transmissionMap,ne=Te&&!!g.thicknessMap,F=!!g.gradientMap,V=!!g.alphaMap,Q=g.alphaTest>0,se=!!g.alphaHash,_e=!!g.extensions;let le=Qi;g.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(le=t.toneMapping);const Ae=Fe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ke={shaderID:H,shaderType:g.type,shaderName:g.name,vertexShader:De,fragmentShader:ie,defines:g.defines,customVertexShaderID:de,customFragmentShaderID:he,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:it,batchingColor:it&&L._colorsTexture!==null,instancing:be,instancingColor:be&&L.instanceColor!==null,instancingMorph:be&&L.morphTexture!==null,outputColorSpace:oe===null?t.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Pe,matcap:Xe,envMap:ze,envMapMode:ze&&G.mapping,envMapPMREM:Fe,envMapMaxLod:Fe?Ae.length-1:null,envMapSize:Fe?Ae[0].width:null,aoMap:vt,lightMap:mt,bumpMap:Ye,normalMap:ot,displacementMap:Gt,emissiveMap:Et,normalMapObjectSpace:ot&&g.normalMapType===my,normalMapTangentSpace:ot&&g.normalMapType===Ru,packedNormalMap:ot&&g.normalMapType===Ru&&LA(g.normalMap.format),metalnessMap:Ke,roughnessMap:Ot,anisotropy:$t,anisotropyMap:Oe,clearcoat:B,clearcoatMap:b,clearcoatNormalMap:E,clearcoatRoughnessMap:U,diffuseRoughness:en,diffuseRoughnessMap:J,dispersion:et,retroreflection:ft,iridescence:ve,iridescenceMap:q,iridescenceThicknessMap:ae,sheen:dt,sheenColorMap:ue,sheenRoughnessMap:$,specularMap:te,specularColorMap:ce,specularIntensityMap:N,transmission:Te,transmissionMap:re,thicknessMap:ne,gradientMap:F,opaque:g.transparent===!1&&g.blending===ra&&g.alphaToCoverage===!1,alphaMap:V,alphaTest:Q,alphaHash:se,combine:g.combine,mapUv:Pe&&x(g.map.channel),aoMapUv:vt&&x(g.aoMap.channel),lightMapUv:mt&&x(g.lightMap.channel),bumpMapUv:Ye&&x(g.bumpMap.channel),normalMapUv:ot&&x(g.normalMap.channel),displacementMapUv:Gt&&x(g.displacementMap.channel),emissiveMapUv:Et&&x(g.emissiveMap.channel),metalnessMapUv:Ke&&x(g.metalnessMap.channel),roughnessMapUv:Ot&&x(g.roughnessMap.channel),anisotropyMapUv:Oe&&x(g.anisotropyMap.channel),clearcoatMapUv:b&&x(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&x(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&x(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&x(g.diffuseRoughnessMap.channel),iridescenceMapUv:q&&x(g.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&x(g.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&x(g.sheenColorMap.channel),sheenRoughnessMapUv:$&&x(g.sheenRoughnessMap.channel),specularMapUv:te&&x(g.specularMap.channel),specularColorMapUv:ce&&x(g.specularColorMap.channel),specularIntensityMapUv:N&&x(g.specularIntensityMap.channel),transmissionMapUv:re&&x(g.transmissionMap.channel),thicknessMapUv:ne&&x(g.thicknessMap.channel),alphaMapUv:V&&x(g.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ot||$t),vertexNormals:!!P.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Pe||V),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||P.attributes.normal===void 0&&ot===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:fe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:pe,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:D.filter(xe=>xe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:le,decodeVideoTexture:Pe&&g.map.isVideoTexture===!0&&tt.getTransfer(g.map.colorSpace)===ht,decodeVideoTextureEmissive:Et&&g.emissiveMap.isVideoTexture===!0&&tt.getTransfer(g.emissiveMap.colorSpace)===ht,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Yi,flipSided:g.side===On,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:_e&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&g.extensions.multiDraw===!0||it)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function w(g){const y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(const C in g.defines)y.push(C),y.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(d(y,g),c(y,g),y.push(t.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function d(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function c(g,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function m(g){const y=h[g.type];let C;if(y){const R=Ti[y];C=t1.clone(R.uniforms)}else C=g.uniforms;return C}function _(g,y){let C=f.get(y);return C!==void 0?++C.usedTimes:(C=new RA(t,y,g,r),u.push(C),f.set(y,C)),C}function S(g){if(--g.usedTimes===0){const y=u.indexOf(g);u[y]=u[u.length-1],u.pop(),f.delete(g.cacheKey),g.destroy()}}function M(g){a.remove(g)}function T(){a.dispose()}return{getParameters:v,getProgramCacheKey:w,getUniforms:m,acquireProgram:_,releaseProgram:S,releaseShaderCache:M,programs:u,dispose:T}}function IA(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function DA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function N0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function I0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(h){let x=0;return h.isInstancedMesh&&(x+=2),h.isSkinnedMesh&&(x+=1),x}function a(h,x,v,w,d,c){let m=t[e];return m===void 0?(m={id:h.id,object:h,geometry:x,material:v,materialVariant:o(h),groupOrder:w,renderOrder:h.renderOrder,z:d,group:c},t[e]=m):(m.id=h.id,m.object=h,m.geometry=x,m.material=v,m.materialVariant=o(h),m.groupOrder=w,m.renderOrder=h.renderOrder,m.z=d,m.group=c),e++,m}function l(h,x,v,w,d,c,m){m.reversedDepth===!0&&(d=-d);const _=a(h,x,v,w,d,c);v.transmission>0?i.push(_):v.transparent===!0?r.push(_):n.push(_)}function u(h,x,v,w,d,c){const m=a(h,x,v,w,d,c);v.transmission>0?i.unshift(m):v.transparent===!0?r.unshift(m):n.unshift(m)}function f(h,x){n.length>1&&n.sort(h||DA),i.length>1&&i.sort(x||N0),r.length>1&&r.sort(x||N0)}function p(){for(let h=e,x=t.length;h<x;h++){const v=t[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:p,sort:f}}function UA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new I0,t.set(i,[o])):r>=s.length?(o=new I0,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function FA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new W,color:new We};break;case"SpotLight":n={position:new W,direction:new W,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new W,color:new We,distance:0,decay:0};break;case"HemisphereLight":n={direction:new W,skyColor:new We,groundColor:new We};break;case"RectAreaLight":n={color:new We,position:new W,halfWidth:new W,halfHeight:new W};break}return t[e.id]=n,n}}}function OA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let kA=0;function zA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function BA(t){const e=new FA,n=OA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new W);const r=new W,s=new xt,o=new xt;function a(u){let f=0,p=0,h=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let x=0,v=0,w=0,d=0,c=0,m=0,_=0,S=0,M=0,T=0,g=0,y=0,C=0,R=0;u.sort(zA);for(let D=0,I=u.length;D<I;D++){const P=u[D],k=P.color,Z=P.intensity,G=P.distance;let H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===cs?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=k.r*Z,p+=k.g*Z,h+=k.b*Z;else if(P.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(P.sh.coefficients[z],Z);R++}else if(P.isSunLight){const z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Y=P.shadow,ee=n.get(P);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[v]=ee,i.sunShadowMap[v]=H;const pe=Y.getViewportCount();for(let De=0;De<pe;De++)i.sunShadowMatrix[w+De]=Y.getMatrix(De),i.sunShadowCascade[w+De]=Y._cascadeData[De];w+=pe,v++}i.sun[x]=z,x++}else if(P.isDirectionalLight){const z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Y=P.shadow,ee=n.get(P);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,i.directionalShadow[d]=ee,i.directionalShadowMap[d]=H,i.directionalShadowMatrix[d]=P.shadow.matrix,M++}i.directional[d]=z,d++}else if(P.isSpotLight){const z=e.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(k).multiplyScalar(Z),z.distance=G,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,i.spot[m]=z;const Y=P.shadow;if(P.map&&(i.spotLightMap[y]=P.map,y++,Y.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[m]=Y.matrix,P.castShadow){const ee=n.get(P);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,i.spotShadow[m]=ee,i.spotShadowMap[m]=H,g++}m++}else if(P.isRectAreaLight){const z=e.get(P);z.color.copy(k).multiplyScalar(Z),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),i.rectArea[_]=z,_++}else if(P.isPointLight){const z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){const Y=P.shadow,ee=n.get(P);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,ee.shadowCameraNear=Y.camera.near,ee.shadowCameraFar=Y.camera.far,i.pointShadow[c]=ee,i.pointShadowMap[c]=H,i.pointShadowMatrix[c]=P.shadow.matrix,T++}i.point[c]=z,c++}else if(P.isHemisphereLight){const z=e.get(P);z.skyColor.copy(P.color).multiplyScalar(Z),z.groundColor.copy(P.groundColor).multiplyScalar(Z),i.hemi[S]=z,S++}}_>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=h;const L=i.hash;(L.sunLength!==x||L.directionalLength!==d||L.pointLength!==c||L.spotLength!==m||L.rectAreaLength!==_||L.hemiLength!==S||L.numSunShadows!==v||L.numDirectionalShadows!==M||L.numPointShadows!==T||L.numSpotShadows!==g||L.numSpotMaps!==y||L.numLightProbes!==R)&&(i.sun.length=x,i.directional.length=d,i.spot.length=m,i.rectArea.length=_,i.point.length=c,i.hemi.length=S,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+y-C,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,L.sunLength=x,L.directionalLength=d,L.pointLength=c,L.spotLength=m,L.rectAreaLength=_,L.hemiLength=S,L.numSunShadows=v,L.numDirectionalShadows=M,L.numPointShadows=T,L.numSpotShadows=g,L.numSpotMaps=y,L.numLightProbes=R,i.version=kA++)}function l(u,f){let p=0,h=0,x=0,v=0,w=0,d=0;const c=f.matrixWorldInverse;for(let m=0,_=u.length;m<_;m++){const S=u[m];if(S.isSunLight){const M=i.sun[p];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(c),p++}else if(S.isDirectionalLight){const M=i.directional[h];M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(c),h++}else if(S.isSpotLight){const M=i.spot[v];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(c),M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(c),v++}else if(S.isRectAreaLight){const M=i.rectArea[w];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(c),o.identity(),s.copy(S.matrixWorld),s.premultiply(c),o.extractRotation(s),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),w++}else if(S.isPointLight){const M=i.point[x];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(c),x++}else if(S.isHemisphereLight){const M=i.hemi[d];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(c),d++}}}return{setup:a,setupView:l,state:i}}function D0(t){const e=new BA(t),n=[],i=[],r=[];function s(p){f.camera=p,n.length=0,i.length=0,r.length=0}function o(p){p.isLightProbeGrid?r.push(p):n.push(p)}function a(p){i.push(p)}function l(){e.setup(n),r.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function u(p){e.setupView(n,p)}const f={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function HA(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new D0(t),e.set(r,[a])):s>=o.length?(a=new D0(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const GA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VA=`uniform sampler2D shadow_pass;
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
}`,WA=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],XA=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],U0=new xt,Uo=new W,tf=new W;function YA(t,e,n){let i=new Aa;const r=new qe,s=new qe,o=new Pt,a=new o1,l=new a1,u={},f=n.maxTextureSize,p={[us]:On,[On]:us,[Yi]:Yi},h=new ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:GA,fragmentShader:VA}),x=h.clone();x.defines.HORIZONTAL_PASS=1;const v=new Cn;v.setAttribute("position",new Ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Mt(v,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let c=this.type;this.render=function(T,g,y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;this.type===__&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$l);const C=t.getRenderTarget(),R=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),D=t.state;D.setBlending(Qs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const I=c!==this.type;I&&g.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=T.length;P<k;P++){const Z=T[P],G=Z.shadow;if(G===void 0){Be("WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const H=G.getFrameExtents();r.multiply(H),s.copy(G.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/H.x),r.x=s.x*H.x,G.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/H.y),r.y=s.y*H.y,G.mapSize.y=s.y));const z=t.state.buffers.depth.getReversed();if(G.camera._reversedDepth=z,G.map===null||I===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Wo){if(Z.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Li(r.x,r.y,{format:cs,type:Di,minFilter:In,magFilter:In,generateMipmaps:!1}),G.map.texture.name=Z.name+".shadowMap",G.map.depthTexture=new uo(r.x,r.y,pi),G.map.depthTexture.name=Z.name+".shadowMapDepth",G.map.depthTexture.format=Ir,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Xt,G.map.depthTexture.magFilter=Xt}else Z.isPointLight?(G.map=new mp(r.x),G.map.depthTexture=new Y_(r.x,Ii)):(G.map=new Li(r.x,r.y),G.map.depthTexture=new uo(r.x,r.y,Ii)),G.map.depthTexture.name=Z.name+".shadowMap",G.map.depthTexture.format=Ir,this.type===$l?(G.map.depthTexture.compareFunction=z?F_:U_,G.map.depthTexture.minFilter=In,G.map.depthTexture.magFilter=In):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Xt,G.map.depthTexture.magFilter=Xt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);const Y=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Z.isPointLight!==!0&&G.updateMatrices(Z,y);const ee=G.camera.layers.mask&4294967294?G.camera.layers:y.layers;for(let pe=0;pe<Y;pe++){const De=G.getCamera(pe);if(Z.isPointLight){const ie=G.camera,de=G.matrix,he=Z.distance||ie.far;he!==ie.far&&(ie.far=he,ie.updateProjectionMatrix()),Uo.setFromMatrixPosition(Z.matrixWorld),ie.position.copy(Uo),tf.copy(ie.position),tf.add(WA[pe]),ie.up.copy(XA[pe]),ie.lookAt(tf),ie.updateMatrixWorld(),de.makeTranslation(-Uo.x,-Uo.y,-Uo.z),U0.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),G._frustum.setFromProjectionMatrix(U0,ie.coordinateSystem,ie.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)t.setRenderTarget(G.map,pe),t.clear();else{pe===0&&(t.setRenderTarget(G.map),t.clear());const ie=G.getViewport(pe);o.set(s.x*ie.x,s.y*ie.y,s.x*ie.z,s.y*ie.w),D.viewport(o)}i=G.getFrustum(pe),S(g,y,De,Z,ee,this.type)}G.isPointLightShadow!==!0&&this.type===Wo&&m(G,y),G.needsUpdate=!1}c=this.type,d.needsUpdate=!1,t.setRenderTarget(C,R,L)};function m(T,g){const y=e.update(w);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,x.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,x.needsUpdate=!0),T.mapPass===null?T.mapPass=new Li(r.x,r.y,{format:cs,type:Di}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(g,null,y,h,w,null),x.uniforms.shadow_pass.value=T.mapPass.texture,x.uniforms.resolution.value.set(T.map.width,T.map.height),x.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(g,null,y,x,w,null)}function _(T,g,y,C){let R=null;const L=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)R=L;else if(R=y.isPointLight===!0?l:a,t.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const D=R.uuid,I=g.uuid;let P=u[D];P===void 0&&(P={},u[D]=P);let k=P[I];k===void 0&&(k=R.clone(),P[I]=k,g.addEventListener("dispose",M)),R=k}if(R.visible=g.visible,R.wireframe=g.wireframe,C===Wo?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:p[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const D=t.properties.get(R);D.light=y}return R}function S(T,g,y,C,R,L){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Wo)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);const P=e.update(T),k=T.material;if(Array.isArray(k)){const Z=P.groups;for(let G=0,H=Z.length;G<H;G++){const z=Z[G],Y=k[z.materialIndex];if(Y&&Y.visible){const ee=_(T,Y,C,L);T.onBeforeShadow(t,T,g,y,P,ee,z),t.renderBufferDirect(y,null,P,ee,T,z),T.onAfterShadow(t,T,g,y,P,ee,z)}}}else if(k.visible){const Z=_(T,k,C,L);T.onBeforeShadow(t,T,g,y,P,Z,null),t.renderBufferDirect(y,null,P,Z,T,null),T.onAfterShadow(t,T,g,y,P,Z,null)}}const I=T.children;for(let P=0,k=I.length;P<k;P++)S(I[P],g,y,C,R,L)}function M(T){T.target.removeEventListener("dispose",M);for(const y in u){const C=u[y],R=T.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function qA(t,e){function n(){let N=!1;const re=new Pt;let ne=null;const F=new Pt(0,0,0,0);return{setMask:function(V){ne!==V&&!N&&(t.colorMask(V,V,V,V),ne=V)},setLocked:function(V){N=V},setClear:function(V,Q,se,_e,le){le===!0&&(V*=_e,Q*=_e,se*=_e),re.set(V,Q,se,_e),F.equals(re)===!1&&(t.clearColor(V,Q,se,_e),F.copy(re))},reset:function(){N=!1,ne=null,F.set(-1,0,0,0)}}}function i(){let N=!1,re=!1,ne=null,F=null,V=null;return{setReversed:function(Q){if(re!==Q){const se=e.get("EXT_clip_control");Q?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),re=Q;const _e=V;V=null,this.setClear(_e)}},getReversed:function(){return re},setTest:function(Q){Q?fe(t.DEPTH_TEST):be(t.DEPTH_TEST)},setMask:function(Q){ne!==Q&&!N&&(t.depthMask(Q),ne=Q)},setFunc:function(Q){if(re&&(Q=Ay[Q]),F!==Q){switch(Q){case ud:t.depthFunc(t.NEVER);break;case cd:t.depthFunc(t.ALWAYS);break;case fd:t.depthFunc(t.LESS);break;case ya:t.depthFunc(t.LEQUAL);break;case dd:t.depthFunc(t.EQUAL);break;case hd:t.depthFunc(t.GEQUAL);break;case pd:t.depthFunc(t.GREATER);break;case md:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}F=Q}},setLocked:function(Q){N=Q},setClear:function(Q){V!==Q&&(V=Q,re&&(Q=1-Q),t.clearDepth(Q))},reset:function(){N=!1,ne=null,F=null,V=null,re=!1}}}function r(){let N=!1,re=null,ne=null,F=null,V=null,Q=null,se=null,_e=null,le=null;return{setTest:function(Ae){N||(Ae?fe(t.STENCIL_TEST):be(t.STENCIL_TEST))},setMask:function(Ae){re!==Ae&&!N&&(t.stencilMask(Ae),re=Ae)},setFunc:function(Ae,ke,xe){(ne!==Ae||F!==ke||V!==xe)&&(t.stencilFunc(Ae,ke,xe),ne=Ae,F=ke,V=xe)},setOp:function(Ae,ke,xe){(Q!==Ae||se!==ke||_e!==xe)&&(t.stencilOp(Ae,ke,xe),Q=Ae,se=ke,_e=xe)},setLocked:function(Ae){N=Ae},setClear:function(Ae){le!==Ae&&(t.clearStencil(Ae),le=Ae)},reset:function(){N=!1,re=null,ne=null,F=null,V=null,Q=null,se=null,_e=null,le=null}}}const s=new n,o=new i,a=new r;let l={};const u=new WeakMap;let f={},p={},h={},x=new WeakMap,v=[],w=null,d=!1,c=null,m=null,_=null,S=null,M=null,T=null,g=null,y=new We(0,0,0),C=0,R=!1,L=null,D=null,I=null,P=null,k=null;const Z=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,H=0;const z=t.getParameter(t.VERSION);z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=H>=1):z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=H>=2);let Y=null,ee={};const pe=t.getParameter(t.SCISSOR_BOX),De=t.getParameter(t.VIEWPORT),ie=new Pt().fromArray(pe),de=new Pt().fromArray(De);function he(N,re,ne,F){const V=new Uint8Array(4),Q=t.createTexture();t.bindTexture(N,Q),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let se=0;se<ne;se++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D(re,0,t.RGBA,1,1,F,0,t.RGBA,t.UNSIGNED_BYTE,V):t.texImage2D(re+se,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,V);return Q}const oe={};oe[t.TEXTURE_2D]=he(t.TEXTURE_2D,t.TEXTURE_2D,1),oe[t.TEXTURE_CUBE_MAP]=he(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[t.TEXTURE_2D_ARRAY]=he(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),oe[t.TEXTURE_3D]=he(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(t.DEPTH_TEST),o.setFunc(ya),Ye(!1),ot(km),fe(t.CULL_FACE),vt(Qs);function fe(N){f[N]!==!0&&(t.enable(N),f[N]=!0)}function be(N){f[N]!==!1&&(t.disable(N),f[N]=!1)}function it(N,re){return h[N]!==re?(t.bindFramebuffer(N,re),h[N]=re,N===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=re),N===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=re),!0):!1}function Pe(N,re){let ne=v,F=!1;if(N){ne=x.get(re),ne===void 0&&(ne=[],x.set(re,ne));const V=N.textures;if(ne.length!==V.length||ne[0]!==t.COLOR_ATTACHMENT0){for(let Q=0,se=V.length;Q<se;Q++)ne[Q]=t.COLOR_ATTACHMENT0+Q;ne.length=V.length,F=!0}}else ne[0]!==t.BACK&&(ne[0]=t.BACK,F=!0);F&&t.drawBuffers(ne)}function Xe(N){return w!==N?(t.useProgram(N),w=N,!0):!1}const ze={[Is]:t.FUNC_ADD,[$M]:t.FUNC_SUBTRACT,[KM]:t.FUNC_REVERSE_SUBTRACT};ze[ZM]=t.MIN,ze[JM]=t.MAX;const Fe={[QM]:t.ZERO,[jM]:t.ONE,[ey]:t.SRC_COLOR,[x_]:t.SRC_ALPHA,[oy]:t.SRC_ALPHA_SATURATE,[ry]:t.DST_COLOR,[ny]:t.DST_ALPHA,[ty]:t.ONE_MINUS_SRC_COLOR,[S_]:t.ONE_MINUS_SRC_ALPHA,[sy]:t.ONE_MINUS_DST_COLOR,[iy]:t.ONE_MINUS_DST_ALPHA,[ay]:t.CONSTANT_COLOR,[ly]:t.ONE_MINUS_CONSTANT_COLOR,[uy]:t.CONSTANT_ALPHA,[cy]:t.ONE_MINUS_CONSTANT_ALPHA};function vt(N,re,ne,F,V,Q,se,_e,le,Ae){if(N===Qs){d===!0&&(be(t.BLEND),d=!1);return}if(d===!1&&(fe(t.BLEND),d=!0),N!==qM){if(N!==c||Ae!==R){if((m!==Is||M!==Is)&&(t.blendEquation(t.FUNC_ADD),m=Is,M=Is),Ae)switch(N){case ra:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case zm:t.blendFunc(t.ONE,t.ONE);break;case Bm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Hm:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:lt("WebGLState: Invalid blending: ",N);break}else switch(N){case ra:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case zm:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Bm:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hm:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",N);break}_=null,S=null,T=null,g=null,y.set(0,0,0),C=0,c=N,R=Ae}return}V=V||re,Q=Q||ne,se=se||F,(re!==m||V!==M)&&(t.blendEquationSeparate(ze[re],ze[V]),m=re,M=V),(ne!==_||F!==S||Q!==T||se!==g)&&(t.blendFuncSeparate(Fe[ne],Fe[F],Fe[Q],Fe[se]),_=ne,S=F,T=Q,g=se),(_e.equals(y)===!1||le!==C)&&(t.blendColor(_e.r,_e.g,_e.b,le),y.copy(_e),C=le),c=N,R=!1}function mt(N,re){N.side===Yi?be(t.CULL_FACE):fe(t.CULL_FACE);let ne=N.side===On;re&&(ne=!ne),Ye(ne),N.blending===ra&&N.transparent===!1?vt(Qs):vt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const F=N.stencilWrite;a.setTest(F),F&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Et(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?fe(t.SAMPLE_ALPHA_TO_COVERAGE):be(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(N){L!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),L=N)}function ot(N){N!==XM?(fe(t.CULL_FACE),N!==D&&(N===km?t.cullFace(t.BACK):N===YM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):be(t.CULL_FACE),D=N}function Gt(N){N!==I&&(G&&t.lineWidth(N),I=N)}function Et(N,re,ne){N?(fe(t.POLYGON_OFFSET_FILL),(P!==re||k!==ne)&&(P=re,k=ne,o.getReversed()&&(re=-re,ne=-ne),t.polygonOffset(re,ne))):be(t.POLYGON_OFFSET_FILL)}function Ke(N){N?fe(t.SCISSOR_TEST):be(t.SCISSOR_TEST)}function Ot(N){N===void 0&&(N=t.TEXTURE0+Z-1),Y!==N&&(t.activeTexture(N),Y=N)}function $t(N,re,ne){ne===void 0&&(Y===null?ne=t.TEXTURE0+Z-1:ne=Y);let F=ee[ne];F===void 0&&(F={type:void 0,texture:void 0},ee[ne]=F),(F.type!==N||F.texture!==re)&&(Y!==ne&&(t.activeTexture(ne),Y=ne),t.bindTexture(N,re||oe[N]),F.type=N,F.texture=re)}function B(){const N=ee[Y];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function en(){try{t.compressedTexImage2D(...arguments)}catch(N){lt("WebGLState:",N)}}function et(){try{t.compressedTexImage3D(...arguments)}catch(N){lt("WebGLState:",N)}}function ft(){try{t.texSubImage2D(...arguments)}catch(N){lt("WebGLState:",N)}}function ve(){try{t.texSubImage3D(...arguments)}catch(N){lt("WebGLState:",N)}}function dt(){try{t.compressedTexSubImage2D(...arguments)}catch(N){lt("WebGLState:",N)}}function Te(){try{t.compressedTexSubImage3D(...arguments)}catch(N){lt("WebGLState:",N)}}function Oe(){try{t.texStorage2D(...arguments)}catch(N){lt("WebGLState:",N)}}function b(){try{t.texStorage3D(...arguments)}catch(N){lt("WebGLState:",N)}}function E(){try{t.texImage2D(...arguments)}catch(N){lt("WebGLState:",N)}}function U(){try{t.texImage3D(...arguments)}catch(N){lt("WebGLState:",N)}}function J(N){return p[N]!==void 0?p[N]:t.getParameter(N)}function q(N,re){p[N]!==re&&(t.pixelStorei(N,re),p[N]=re)}function ae(N){ie.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),ie.copy(N))}function ue(N){de.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),de.copy(N))}function $(N,re){let ne=u.get(re);ne===void 0&&(ne=new WeakMap,u.set(re,ne));let F=ne.get(N);F===void 0&&(F=t.getUniformBlockIndex(re,N.name),t.uniformBlockBinding(re,F,F),ne.set(N,F))}function te(N,re,ne){const V=u.get(re).get(N);l[V]!==ne&&(t.bindBufferBase(t.UNIFORM_BUFFER,V,ne),l[V]=ne)}function ce(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},p={},Y=null,ee={},h={},l={},x=new WeakMap,v=[],w=null,d=!1,c=null,m=null,_=null,S=null,M=null,T=null,g=null,y=new We(0,0,0),C=0,R=!1,L=null,D=null,I=null,P=null,k=null,ie.set(0,0,t.canvas.width,t.canvas.height),de.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:fe,disable:be,bindFramebuffer:it,drawBuffers:Pe,useProgram:Xe,setBlending:vt,setMaterial:mt,setFlipSided:Ye,setCullFace:ot,setLineWidth:Gt,setPolygonOffset:Et,setScissorTest:Ke,activeTexture:Ot,bindTexture:$t,unbindTexture:B,compressedTexImage2D:en,compressedTexImage3D:et,texImage2D:E,texImage3D:U,pixelStorei:q,getParameter:J,updateUBOMapping:$,uniformBlockBinding:te,texStorage2D:Oe,texStorage3D:b,texSubImage2D:ft,texSubImage3D:ve,compressedTexSubImage2D:dt,compressedTexSubImage3D:Te,scissor:ae,viewport:ue,reset:ce}}function $A(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new qe,f=new WeakMap,p=new Set;let h;const x=new WeakMap,v=new Set,w=new FinalizationRegistry(b=>v.delete(b));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(b,E){return d?new OffscreenCanvas(b,E):Pu("canvas")}function m(b,E,U){let J=1;const q=Oe(b);if((q.width>U||q.height>U)&&(J=U/Math.max(q.width,q.height)),J<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const ae=Math.floor(J*q.width),ue=Math.floor(J*q.height);h===void 0&&(h=c(ae,ue));const $=E?c(ae,ue):h;return $.width=ae,$.height=ue,$.getContext("2d").drawImage(b,0,0,ae,ue),Be("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+ae+"x"+ue+")."),$}else return"data"in b&&Be("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),b;return b}function _(b){return b.generateMipmaps}function S(b){t.generateMipmap(b)}function M(b){return b.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?t.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function T(b,E,U,J,q,ae=!1){if(b!==null){if(t[b]!==void 0)return t[b];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ue;J&&(ue=e.get("EXT_texture_norm16"),ue||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=E;if(E===t.RED&&(U===t.FLOAT&&($=t.R32F),U===t.HALF_FLOAT&&($=t.R16F),U===t.UNSIGNED_BYTE&&($=t.R8),U===t.UNSIGNED_SHORT&&ue&&($=ue.R16_EXT),U===t.SHORT&&ue&&($=ue.R16_SNORM_EXT)),E===t.RED_INTEGER&&(U===t.UNSIGNED_BYTE&&($=t.R8UI),U===t.UNSIGNED_SHORT&&($=t.R16UI),U===t.UNSIGNED_INT&&($=t.R32UI),U===t.BYTE&&($=t.R8I),U===t.SHORT&&($=t.R16I),U===t.INT&&($=t.R32I)),E===t.RG&&(U===t.FLOAT&&($=t.RG32F),U===t.HALF_FLOAT&&($=t.RG16F),U===t.UNSIGNED_BYTE&&($=t.RG8),U===t.UNSIGNED_SHORT&&ue&&($=ue.RG16_EXT),U===t.SHORT&&ue&&($=ue.RG16_SNORM_EXT)),E===t.RG_INTEGER&&(U===t.UNSIGNED_BYTE&&($=t.RG8UI),U===t.UNSIGNED_SHORT&&($=t.RG16UI),U===t.UNSIGNED_INT&&($=t.RG32UI),U===t.BYTE&&($=t.RG8I),U===t.SHORT&&($=t.RG16I),U===t.INT&&($=t.RG32I)),E===t.RGB_INTEGER&&(U===t.UNSIGNED_BYTE&&($=t.RGB8UI),U===t.UNSIGNED_SHORT&&($=t.RGB16UI),U===t.UNSIGNED_INT&&($=t.RGB32UI),U===t.BYTE&&($=t.RGB8I),U===t.SHORT&&($=t.RGB16I),U===t.INT&&($=t.RGB32I)),E===t.RGBA_INTEGER&&(U===t.UNSIGNED_BYTE&&($=t.RGBA8UI),U===t.UNSIGNED_SHORT&&($=t.RGBA16UI),U===t.UNSIGNED_INT&&($=t.RGBA32UI),U===t.BYTE&&($=t.RGBA8I),U===t.SHORT&&($=t.RGBA16I),U===t.INT&&($=t.RGBA32I)),E===t.RGB&&(U===t.UNSIGNED_SHORT&&ue&&($=ue.RGB16_EXT),U===t.SHORT&&ue&&($=ue.RGB16_SNORM_EXT),U===t.UNSIGNED_INT_5_9_9_9_REV&&($=t.RGB9_E5),U===t.UNSIGNED_INT_10F_11F_11F_REV&&($=t.R11F_G11F_B10F)),E===t.RGBA){const te=ae?bu:tt.getTransfer(q);U===t.FLOAT&&($=t.RGBA32F),U===t.HALF_FLOAT&&($=t.RGBA16F),U===t.UNSIGNED_BYTE&&($=te===ht?t.SRGB8_ALPHA8:t.RGBA8),U===t.UNSIGNED_SHORT&&ue&&($=ue.RGBA16_EXT),U===t.SHORT&&ue&&($=ue.RGBA16_SNORM_EXT),U===t.UNSIGNED_SHORT_4_4_4_4&&($=t.RGBA4),U===t.UNSIGNED_SHORT_5_5_5_1&&($=t.RGB5_A1)}return($===t.R16F||$===t.R32F||$===t.RG16F||$===t.RG32F||$===t.RGBA16F||$===t.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function g(b,E){let U;return b?E===null||E===Ii||E===lo?U=t.DEPTH24_STENCIL8:E===pi?U=t.DEPTH32F_STENCIL8:E===wa&&(U=t.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ii||E===lo?U=t.DEPTH_COMPONENT24:E===pi?U=t.DEPTH_COMPONENT32F:E===wa&&(U=t.DEPTH_COMPONENT16),U}function y(b,E){return _(b)===!0||b.isFramebufferTexture&&b.minFilter!==Xt&&b.minFilter!==In?Math.log2(Math.max(E.width,E.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?E.mipmaps.length:1}function C(b){const E=new WeakRef(b);i.get(b).__ref=E,v.add(E),w.register(b,E,E)}function R(b){const E=i.get(b).__ref;E!==void 0&&(v.delete(E),w.unregister(E))}function L(b){I(b.target)}function D(b){P(b.target)}function I(b){b.removeEventListener("dispose",L),R(b),Z(b),b.isVideoTexture&&f.delete(b),b.isHTMLTexture&&p.delete(b)}function P(b){b.removeEventListener("dispose",D),R(b),H(b)}function k(){for(const b of v){const E=b.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):I(E))}v.clear(),p.clear()}function Z(b){const E=i.get(b);if(E.__webglInit===void 0)return;const U=b.source,J=x.get(U);if(J){const q=J[E.__cacheKey];q.usedTimes--,q.usedTimes===0&&G(b),Object.keys(J).length===0&&x.delete(U)}i.remove(b)}function G(b){const E=i.get(b);t.deleteTexture(E.__webglTexture);const U=b.source,J=x.get(U);delete J[E.__cacheKey],o.memory.textures--}function H(b){const E=i.get(b);E.__depthDisposeCallback&&E.__depthDisposeCallback();const U=b.depthTexture;if(U&&U.renderTarget===b&&I(U),b.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(E.__webglFramebuffer[q]))for(let ae=0;ae<E.__webglFramebuffer[q].length;ae++)t.deleteFramebuffer(E.__webglFramebuffer[q][ae]);else t.deleteFramebuffer(E.__webglFramebuffer[q]);E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer[q])}else{if(Array.isArray(E.__webglFramebuffer))for(let q=0;q<E.__webglFramebuffer.length;q++)t.deleteFramebuffer(E.__webglFramebuffer[q]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&t.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let q=0;q<E.__webglColorRenderbuffer.length;q++)E.__webglColorRenderbuffer[q]&&t.deleteRenderbuffer(E.__webglColorRenderbuffer[q]);E.__webglDepthRenderbuffer&&t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const J=b.textures;for(let q=0,ae=J.length;q<ae;q++){const ue=i.get(J[q]);ue.__webglTexture&&(t.deleteTexture(ue.__webglTexture),o.memory.textures--),i.remove(J[q])}i.remove(b)}let z=0;function Y(){z=0}function ee(){return z}function pe(b){z=b}function De(){const b=z;return b>=r.maxTextures&&Be("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,b}function ie(b){const E=[];return E.push(b.wrapS),E.push(b.wrapT),E.push(b.wrapR||0),E.push(b.magFilter),E.push(b.minFilter),E.push(b.anisotropy),E.push(b.internalFormat),E.push(b.format),E.push(b.type),E.push(b.generateMipmaps),E.push(b.mipmapsAutoUpdate),E.push(b.premultiplyAlpha),E.push(b.flipY),E.push(b.unpackAlignment),E.push(b.colorSpace),E.join()}function de(b,E){const U=i.get(b);if(b.isVideoTexture&&dt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&U.__version!==b.version){const J=b.image;if(J===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(U,b,E);return}}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,U.__webglTexture,t.TEXTURE0+E)}function he(b,E){const U=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){mt(U,b,E);return}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,U.__webglTexture,t.TEXTURE0+E)}function oe(b,E){const U=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){mt(U,b,E);return}n.bindTexture(t.TEXTURE_3D,U.__webglTexture,t.TEXTURE0+E)}function fe(b,E){const U=i.get(b);if(b.version>0&&U.__version!==b.version){Ye(U,b,E);return}n.bindTexture(t.TEXTURE_CUBE_MAP,U.__webglTexture,t.TEXTURE0+E)}const be={[gd]:t.REPEAT,[Zi]:t.CLAMP_TO_EDGE,[vd]:t.MIRRORED_REPEAT},it={[Xt]:t.NEAREST,[hy]:t.NEAREST_MIPMAP_NEAREST,[tl]:t.NEAREST_MIPMAP_LINEAR,[In]:t.LINEAR,[bc]:t.LINEAR_MIPMAP_NEAREST,[Mr]:t.LINEAR_MIPMAP_LINEAR},Pe={[vy]:t.NEVER,[O_]:t.ALWAYS,[_y]:t.LESS,[U_]:t.LEQUAL,[xy]:t.EQUAL,[F_]:t.GEQUAL,[Sy]:t.GREATER,[My]:t.NOTEQUAL};function Xe(b,E){if(E.type===pi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===In||E.magFilter===bc||E.magFilter===tl||E.magFilter===Mr||E.minFilter===In||E.minFilter===bc||E.minFilter===tl||E.minFilter===Mr)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(b,t.TEXTURE_WRAP_S,be[E.wrapS]),t.texParameteri(b,t.TEXTURE_WRAP_T,be[E.wrapT]),(b===t.TEXTURE_3D||b===t.TEXTURE_2D_ARRAY)&&t.texParameteri(b,t.TEXTURE_WRAP_R,be[E.wrapR]),t.texParameteri(b,t.TEXTURE_MAG_FILTER,it[E.magFilter]),t.texParameteri(b,t.TEXTURE_MIN_FILTER,it[E.minFilter]),E.compareFunction&&(t.texParameteri(b,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(b,t.TEXTURE_COMPARE_FUNC,Pe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Xt||E.minFilter!==tl&&E.minFilter!==Mr||E.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");t.texParameterf(b,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ze(b,E){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,E.addEventListener("dispose",L),C(E));const J=E.source;let q=x.get(J);q===void 0&&(q={},x.set(J,q));const ae=ie(E);if(ae!==b.__cacheKey){q[ae]===void 0&&(q[ae]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,U=!0),q[ae].usedTimes++;const ue=q[b.__cacheKey];ue!==void 0&&(q[b.__cacheKey].usedTimes--,ue.usedTimes===0&&G(E)),b.__cacheKey=ae,b.__webglTexture=q[ae].texture}return U}function Fe(b,E,U){return Math.floor(Math.floor(b/U)/E)}function vt(b,E,U,J){const ae=b.updateRanges;if(ae.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,E.width,E.height,U,J,E.data);else{ae.sort((N,re)=>N.start-re.start);let ue=0;for(let N=1;N<ae.length;N++){const re=ae[ue],ne=ae[N],F=re.start+re.count,V=Fe(ne.start,E.width,4),Q=Fe(re.start,E.width,4);ne.start<=F+1&&V===Q&&Fe(ne.start+ne.count-1,E.width,4)===V?re.count=Math.max(re.count,ne.start+ne.count-re.start):(++ue,ae[ue]=ne)}ae.length=ue+1;const $=n.getParameter(t.UNPACK_ROW_LENGTH),te=n.getParameter(t.UNPACK_SKIP_PIXELS),ce=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,E.width);for(let N=0,re=ae.length;N<re;N++){const ne=ae[N],F=Math.floor(ne.start/4),V=Math.ceil(ne.count/4),Q=F%E.width,se=Math.floor(F/E.width),_e=V,le=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(t.UNPACK_SKIP_ROWS,se),n.texSubImage2D(t.TEXTURE_2D,0,Q,se,_e,le,U,J,E.data)}b.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,$),n.pixelStorei(t.UNPACK_SKIP_PIXELS,te),n.pixelStorei(t.UNPACK_SKIP_ROWS,ce)}}function mt(b,E,U){let J=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=t.TEXTURE_3D);const q=ze(b,E),ae=E.source;n.bindTexture(J,b.__webglTexture,t.TEXTURE0+U);const ue=i.get(ae);if(ae.version!==ue.__version||q===!0){if(n.activeTexture(t.TEXTURE0+U),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const le=tt.getPrimaries(tt.workingColorSpace),Ae=E.colorSpace===_r?null:tt.getPrimaries(E.colorSpace),ke=E.colorSpace===_r||le===Ae?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment);let te=m(E.image,!1,r.maxTextureSize);te=Te(E,te);const ce=s.convert(E.format,E.colorSpace),N=s.convert(E.type);let re=T(E.internalFormat,ce,N,E.normalized,E.colorSpace,E.isVideoTexture);Xe(J,E);let ne;const F=E.mipmaps,V=E.isVideoTexture!==!0,Q=ue.__version===void 0||q===!0,se=ae.dataReady,_e=y(E,te);if(E.isDepthTexture)re=g(E.format===yr,E.type),Q&&(V?n.texStorage2D(t.TEXTURE_2D,1,re,te.width,te.height):n.texImage2D(t.TEXTURE_2D,0,re,te.width,te.height,0,ce,N,null));else if(E.isDataTexture)if(F.length>0){V&&Q&&n.texStorage2D(t.TEXTURE_2D,_e,re,F[0].width,F[0].height);for(let le=0,Ae=F.length;le<Ae;le++)ne=F[le],V?se&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,ne.width,ne.height,ce,N,ne.data):n.texImage2D(t.TEXTURE_2D,le,re,ne.width,ne.height,0,ce,N,ne.data);E.generateMipmaps=!1}else V?(Q&&n.texStorage2D(t.TEXTURE_2D,_e,re,te.width,te.height),se&&vt(E,te,ce,N)):n.texImage2D(t.TEXTURE_2D,0,re,te.width,te.height,0,ce,N,te.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){V&&Q&&n.texStorage3D(t.TEXTURE_2D_ARRAY,_e,re,F[0].width,F[0].height,te.depth);for(let le=0,Ae=F.length;le<Ae;le++)if(ne=F[le],E.format!==Ri)if(ce!==null)if(V){if(se)if(E.layerUpdates.size>0){const ke=p0(ne.width,ne.height,E.format,E.type);for(const xe of E.layerUpdates){const He=ne.data.subarray(xe*ke/ne.data.BYTES_PER_ELEMENT,(xe+1)*ke/ne.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,xe,ne.width,ne.height,1,ce,He)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,0,ne.width,ne.height,te.depth,ce,ne.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,le,re,ne.width,ne.height,te.depth,0,ne.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?se&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,0,ne.width,ne.height,te.depth,ce,N,ne.data):n.texImage3D(t.TEXTURE_2D_ARRAY,le,re,ne.width,ne.height,te.depth,0,ce,N,ne.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{V&&Q&&n.texStorage2D(t.TEXTURE_2D,_e,re,F[0].width,F[0].height);for(let le=0,Ae=F.length;le<Ae;le++)ne=F[le],E.format!==Ri?ce!==null?V?se&&n.compressedTexSubImage2D(t.TEXTURE_2D,le,0,0,ne.width,ne.height,ce,ne.data):n.compressedTexImage2D(t.TEXTURE_2D,le,re,ne.width,ne.height,0,ne.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?se&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,ne.width,ne.height,ce,N,ne.data):n.texImage2D(t.TEXTURE_2D,le,re,ne.width,ne.height,0,ce,N,ne.data)}else if(E.isDataArrayTexture)if(V){if(Q&&n.texStorage3D(t.TEXTURE_2D_ARRAY,_e,re,te.width,te.height,te.depth),se)if(E.layerUpdates.size>0){const le=p0(te.width,te.height,E.format,E.type);for(const Ae of E.layerUpdates){const ke=te.data.subarray(Ae*le/te.data.BYTES_PER_ELEMENT,(Ae+1)*le/te.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ae,te.width,te.height,1,ce,N,ke)}E.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ce,N,te.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,re,te.width,te.height,te.depth,0,ce,N,te.data);else if(E.isData3DTexture)V?(Q&&n.texStorage3D(t.TEXTURE_3D,_e,re,te.width,te.height,te.depth),se&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ce,N,te.data)):n.texImage3D(t.TEXTURE_3D,0,re,te.width,te.height,te.depth,0,ce,N,te.data);else if(E.isFramebufferTexture){if(Q)if(V)n.texStorage2D(t.TEXTURE_2D,_e,re,te.width,te.height);else{let le=te.width,Ae=te.height;for(let ke=0;ke<_e;ke++)n.texImage2D(t.TEXTURE_2D,ke,re,le,Ae,0,ce,N,null),le>>=1,Ae>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in t){const le=t.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),te.parentNode!==le){le.appendChild(te),p.add(E),le.onpaint=Ae=>{const ke=Ae.changedElements;for(const xe of p)ke.includes(xe.image)&&(xe.needsUpdate=!0)},le.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,te);else{const ke=t.RGBA,xe=t.RGBA,He=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,ke,xe,He,te)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(F.length>0){if(V&&Q){const le=Oe(F[0]);n.texStorage2D(t.TEXTURE_2D,_e,re,le.width,le.height)}for(let le=0,Ae=F.length;le<Ae;le++)ne=F[le],V?se&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,ce,N,ne):n.texImage2D(t.TEXTURE_2D,le,re,ce,N,ne);E.generateMipmaps=!1}else if(V){if(Q){const le=Oe(te);n.texStorage2D(t.TEXTURE_2D,_e,re,le.width,le.height)}se&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ce,N,te)}else n.texImage2D(t.TEXTURE_2D,0,re,ce,N,te);_(E)&&E.mipmapsAutoUpdate===!0&&S(J),ue.__version=ae.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function Ye(b,E,U){if(E.image.length!==6)return;const J=ze(b,E),q=E.source;n.bindTexture(t.TEXTURE_CUBE_MAP,b.__webglTexture,t.TEXTURE0+U);const ae=i.get(q);if(q.version!==ae.__version||J===!0){n.activeTexture(t.TEXTURE0+U);const ue=tt.getPrimaries(tt.workingColorSpace),$=E.colorSpace===_r?null:tt.getPrimaries(E.colorSpace),te=E.colorSpace===_r||ue===$?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const ce=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,re=[];for(let xe=0;xe<6;xe++)!ce&&!N?re[xe]=m(E.image[xe],!0,r.maxCubemapSize):re[xe]=N?E.image[xe].image:E.image[xe],re[xe]=Te(E,re[xe]);const ne=re[0],F=s.convert(E.format,E.colorSpace),V=s.convert(E.type);let Q=T(E.internalFormat,F,V,E.normalized,E.colorSpace);const se=E.isVideoTexture!==!0,_e=ae.__version===void 0||J===!0,le=q.dataReady;let Ae=y(E,ne);Xe(t.TEXTURE_CUBE_MAP,E);let ke;if(E.isDepthTexture){if(Q=g(E.format===yr,E.type),_e)if(se)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Q,ne.width,ne.height);else for(let xe=0;xe<6;xe++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Q,ne.width,ne.height,0,F,V,null)}else if(ce){se&&_e&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ae,Q,ne.width,ne.height);for(let xe=0;xe<6;xe++){ke=re[xe].mipmaps;for(let He=0;He<ke.length;He++){const Je=ke[He];E.format!==Ri?F!==null?se?le&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He,0,0,Je.width,Je.height,F,Je.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He,Q,Je.width,Je.height,0,Je.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He,0,0,Je.width,Je.height,F,V,Je.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He,Q,Je.width,Je.height,0,F,V,Je.data)}}}else{if(ke=E.mipmaps,se&&_e){ke.length>0&&Ae++;const xe=Oe(re[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ae,Q,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(N){se?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,re[xe].width,re[xe].height,F,V,re[xe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Q,re[xe].width,re[xe].height,0,F,V,re[xe].data);for(let He=0;He<ke.length;He++){const kt=ke[He].image[xe].image;se?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He+1,0,0,kt.width,kt.height,F,V,kt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He+1,Q,kt.width,kt.height,0,F,V,kt.data)}}else{se?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,F,V,re[xe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Q,F,V,re[xe]);for(let He=0;He<ke.length;He++){const Je=ke[He];se?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He+1,0,0,F,V,Je.image[xe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He+1,Q,F,V,Je.image[xe])}}}_(E)&&E.mipmapsAutoUpdate===!0&&S(t.TEXTURE_CUBE_MAP),ae.__version=q.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function ot(b,E,U,J,q,ae){const ue=s.convert(U.format,U.colorSpace),$=s.convert(U.type),te=T(U.internalFormat,ue,$,U.normalized,U.colorSpace),ce=i.get(E),N=i.get(U);if(N.__renderTarget=E,!ce.__hasExternalTextures){const re=Math.max(1,E.width>>ae),ne=Math.max(1,E.height>>ae);q===t.TEXTURE_3D||q===t.TEXTURE_2D_ARRAY?n.texImage3D(q,ae,te,re,ne,E.depth,0,ue,$,null):n.texImage2D(q,ae,te,re,ne,0,ue,$,null)}n.bindFramebuffer(t.FRAMEBUFFER,b),ve(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,J,q,N.__webglTexture,0,ft(E)):(q===t.TEXTURE_2D||q>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,J,q,N.__webglTexture,ae),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Gt(b,E,U){if(t.bindRenderbuffer(t.RENDERBUFFER,b),E.depthBuffer){const J=E.depthTexture,q=J&&J.isDepthTexture?J.type:null,ae=g(E.stencilBuffer,q),ue=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ve(E)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ft(E),ae,E.width,E.height):U?t.renderbufferStorageMultisample(t.RENDERBUFFER,ft(E),ae,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,ae,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ue,t.RENDERBUFFER,b)}else{const J=E.textures;for(let q=0;q<J.length;q++){const ae=J[q],ue=s.convert(ae.format,ae.colorSpace),$=s.convert(ae.type),te=T(ae.internalFormat,ue,$,ae.normalized,ae.colorSpace);ve(E)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ft(E),te,E.width,E.height):U?t.renderbufferStorageMultisample(t.RENDERBUFFER,ft(E),te,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,te,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Et(b,E,U){const J=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,b),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const q=i.get(E.depthTexture);q.__renderTarget=E;const ae=J?E.depthTexture.image[0]:E.depthTexture.image;(!q.__webglTexture||ae.width!==E.width||ae.height!==E.height)&&(ae.width=E.width,ae.height=E.height,E.depthTexture.needsUpdate=!0),J?fe(E.depthTexture,0):de(E.depthTexture,0);const ue=q.__webglTexture,$=ft(E),te=J?t.TEXTURE_CUBE_MAP_POSITIVE_X+U:t.TEXTURE_2D,ce=E.depthTexture.format===yr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ir)ve(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ce,te,ue,0,$):t.framebufferTexture2D(t.FRAMEBUFFER,ce,te,ue,0);else if(E.depthTexture.format===yr)ve(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ce,te,ue,0,$):t.framebufferTexture2D(t.FRAMEBUFFER,ce,te,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(b){const E=i.get(b),U=b.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==b.depthTexture){const J=b.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){const q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",q)};J.addEventListener("dispose",q),E.__depthDisposeCallback=q}E.__boundDepthTexture=J}if(b.depthTexture&&!E.__autoAllocateDepthBuffer)if(U)for(let J=0;J<6;J++)Et(E.__webglFramebuffer[J],b,J);else b.texture.mipmaps.length>0?Et(E.__webglFramebuffer[0],b,0):Et(E.__webglFramebuffer,b,0);else if(U){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=t.createRenderbuffer(),Gt(E.__webglDepthbuffer[J],b,!1);else{const q=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer[J];t.bindRenderbuffer(t.RENDERBUFFER,ae),t.framebufferRenderbuffer(t.FRAMEBUFFER,q,t.RENDERBUFFER,ae)}}else if(b.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),Gt(E.__webglDepthbuffer,b,!1);else{const q=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ae),t.framebufferRenderbuffer(t.FRAMEBUFFER,q,t.RENDERBUFFER,ae)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ot(b,E,U){const J=i.get(b);E!==void 0&&ot(J.__webglFramebuffer,b,b.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),U!==void 0&&Ke(b)}function $t(b){const E=b.texture,U=i.get(b),J=i.get(E);b.addEventListener("dispose",D),C(b);const q=b.textures,ae=b.isWebGLCubeRenderTarget===!0,ue=q.length>1;if(ue||(J.__webglTexture===void 0&&(J.__webglTexture=t.createTexture()),J.__version=E.version,o.memory.textures++),ae){U.__webglFramebuffer=[];for(let $=0;$<6;$++)if(E.mipmaps.length>0){U.__webglFramebuffer[$]=[];for(let te=0;te<E.mipmaps.length;te++)U.__webglFramebuffer[$][te]=t.createFramebuffer()}else U.__webglFramebuffer[$]=t.createFramebuffer()}else{if(E.mipmaps.length>0){U.__webglFramebuffer=[];for(let $=0;$<E.mipmaps.length;$++)U.__webglFramebuffer[$]=t.createFramebuffer()}else U.__webglFramebuffer=t.createFramebuffer();if(ue)for(let $=0,te=q.length;$<te;$++){const ce=i.get(q[$]);ce.__webglTexture===void 0&&(ce.__webglTexture=t.createTexture(),o.memory.textures++)}if(b.samples>0&&ve(b)===!1){U.__webglMultisampledFramebuffer=t.createFramebuffer(),U.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let $=0;$<q.length;$++){const te=q[$];U.__webglColorRenderbuffer[$]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,U.__webglColorRenderbuffer[$]);const ce=s.convert(te.format,te.colorSpace),N=s.convert(te.type),re=T(te.internalFormat,ce,N,te.normalized,te.colorSpace,b.isXRRenderTarget===!0),ne=ft(b);t.renderbufferStorageMultisample(t.RENDERBUFFER,ne,re,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+$,t.RENDERBUFFER,U.__webglColorRenderbuffer[$])}t.bindRenderbuffer(t.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=t.createRenderbuffer(),Gt(U.__webglDepthRenderbuffer,b,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ae){n.bindTexture(t.TEXTURE_CUBE_MAP,J.__webglTexture),Xe(t.TEXTURE_CUBE_MAP,E);for(let $=0;$<6;$++)if(E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)ot(U.__webglFramebuffer[$][te],b,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+$,te);else ot(U.__webglFramebuffer[$],b,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);_(E)?S(t.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}else if(ue){for(let $=0,te=q.length;$<te;$++){const ce=q[$],N=i.get(ce);let re=t.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(re=b.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(re,N.__webglTexture),Xe(re,ce),ot(U.__webglFramebuffer,b,ce,t.COLOR_ATTACHMENT0+$,re,0),_(ce)&&S(re)}n.unbindTexture()}else{let $=t.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&($=b.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture($,J.__webglTexture),Xe($,E),E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)ot(U.__webglFramebuffer[te],b,E,t.COLOR_ATTACHMENT0,$,te);else ot(U.__webglFramebuffer,b,E,t.COLOR_ATTACHMENT0,$,0);_(E)?S($):E.mipmaps.length>0&&t.texParameteri($,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}b.depthBuffer&&Ke(b)}function B(b){const E=b.textures;for(let U=0,J=E.length;U<J;U++){const q=E[U];if(_(q)&&q.mipmapsAutoUpdate===!0){const ae=M(b),ue=i.get(q).__webglTexture;n.bindTexture(ae,ue),S(ae),n.unbindTexture()}}}const en=[];function et(b){if(b.samples>0){if(ve(b)===!1){const E=b.textures,U=b.width,J=b.height;let q=t.COLOR_BUFFER_BIT;const ae=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=i.get(b),$=E.length>1;if($)for(let ce=0;ce<E.length;ce++)n.bindFramebuffer(t.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ue.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ce=0;ce<E.length;ce++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(q|=t.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(q|=t.STENCIL_BUFFER_BIT)),$){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);const N=i.get(E[ce]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,N,0)}t.blitFramebuffer(0,0,U,J,0,0,U,J,q,t.NEAREST),l===!0&&(en.length=0,en.push(t.COLOR_ATTACHMENT0+ce),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&en.push(ae),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,en))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),$)for(let ce=0;ce<E.length;ce++){n.bindFramebuffer(t.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);const N=i.get(E[ce]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ue.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.TEXTURE_2D,N,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){const E=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function ft(b){return Math.min(r.maxSamples,b.samples)}function ve(b){const E=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function dt(b){const E=o.render.frame;f.get(b)!==E&&(f.set(b,E),b.update())}function Te(b,E){const U=b.colorSpace,J=b.format,q=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==Cu&&U!==_r&&(tt.getTransfer(U)===ht?(J!==Ri||q!==Vn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",U)),E}function Oe(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(u.width=b.naturalWidth||b.width,u.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(u.width=b.displayWidth,u.height=b.displayHeight):(u.width=b.width,u.height=b.height),u}this.allocateTextureUnit=De,this.resetTextureUnits=Y,this.getTextureUnits=ee,this.setTextureUnits=pe,this.setTexture2D=de,this.setTexture2DArray=he,this.setTexture3D=oe,this.setTextureCube=fe,this.rebindTextures=Ot,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=ve,this.dispose=k}function KA(t,e){function n(i,r=_r){let s;const o=tt.getTransfer(r);if(i===Vn)return t.UNSIGNED_BYTE;if(i===Qh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===jh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===L_)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===N_)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===b_)return t.BYTE;if(i===P_)return t.SHORT;if(i===wa)return t.UNSIGNED_SHORT;if(i===Jh)return t.INT;if(i===Ii)return t.UNSIGNED_INT;if(i===pi)return t.FLOAT;if(i===Di)return t.HALF_FLOAT;if(i===I_)return t.ALPHA;if(i===D_)return t.RGB;if(i===Ri)return t.RGBA;if(i===Ir)return t.DEPTH_COMPONENT;if(i===yr)return t.DEPTH_STENCIL;if(i===Ku)return t.RED;if(i===ep)return t.RED_INTEGER;if(i===cs)return t.RG;if(i===tp)return t.RG_INTEGER;if(i===np)return t.RGBA_INTEGER;if(i===Kl||i===Zl||i===Jl||i===Ql)if(o===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Kl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ql)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Kl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ql)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_d||i===xd||i===Sd||i===Md)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===_d)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Md)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yd||i===Ed||i===wd||i===Td||i===Ad||i===Tu||i===Rd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===yd||i===Ed)return o===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===wd)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Td)return s.COMPRESSED_R11_EAC;if(i===Ad)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Tu)return s.COMPRESSED_RG11_EAC;if(i===Rd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cd||i===bd||i===Pd||i===Ld||i===Nd||i===Id||i===Dd||i===Ud||i===Fd||i===Od||i===kd||i===zd||i===Bd||i===Hd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Cd)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bd)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pd)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ld)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nd)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Id)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dd)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ud)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fd)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Od)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kd)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zd)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bd)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hd)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gd||i===Vd||i===Wd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Gd)return o===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xd||i===Yd||i===Au||i===qd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Xd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Yd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Au)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lo?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const ZA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JA=`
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

}`;class QA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new q_(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new ds({vertexShader:ZA,fragmentShader:JA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Mt(new ts(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jA extends ms{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,f=null,p=null,h=null,x=null,v=null;const w=typeof XRWebGLBinding<"u",d=new QA,c={},m=n.getContextAttributes();let _=null,S=null;const M=[],T=[],g=new qe;let y=null,C=null;const R=new Gn;R.viewport=new Pt;const L=new Gn;L.viewport=new Pt;const D=[R,L],I=new f1;let P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let de=M[ie];return de===void 0&&(de=new kc,M[ie]=de),de.getTargetRaySpace()},this.getControllerGrip=function(ie){let de=M[ie];return de===void 0&&(de=new kc,M[ie]=de),de.getGripSpace()},this.getHand=function(ie){let de=M[ie];return de===void 0&&(de=new kc,M[ie]=de),de.getHandSpace()};function Z(ie){const de=T.indexOf(ie.inputSource);if(de===-1)return;const he=M[de];he!==void 0&&(he.update(ie.inputSource,ie.frame,u||o),he.dispatchEvent({type:ie.type,data:ie.inputSource}))}function G(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",H);for(let ie=0;ie<M.length;ie++){const de=T[ie];de!==null&&(T[ie]=null,M[ie].disconnect(de))}P=null,k=null,d.reset();for(const ie in c)delete c[ie];if(e.setRenderTarget(_),x=null,h=null,p=null,r=null,S=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(g.width,g.height,!1),C!==null){const ie=C.camera;ie.fov=C.fov,ie.zoom=C.zoom,ie.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){s=ie,i.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){a=ie,i.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(ie){u=ie},this.getBaseLayer=function(){return h!==null?h:x},this.getBinding=function(){return p===null&&w&&(p=new XRWebGLBinding(r,n)),p},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(ie){if(r=ie,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",G),r.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await n.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(g),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,oe=null,fe=null;m.depth&&(fe=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,he=m.stencil?yr:Ir,oe=m.stencil?lo:Ii);const be={colorFormat:n.RGBA8,depthFormat:fe,scaleFactor:s};p=this.getBinding(),h=p.createProjectionLayer(be),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Li(h.textureWidth,h.textureHeight,{format:Ri,type:Vn,depthTexture:new uo(h.textureWidth,h.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const he={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};x=new XRWebGLLayer(r,n,he),r.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),S=new Li(x.framebufferWidth,x.framebufferHeight,{format:Ri,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),De.setContext(r),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function H(ie){for(let de=0;de<ie.removed.length;de++){const he=ie.removed[de],oe=T.indexOf(he);oe>=0&&(T[oe]=null,M[oe].disconnect(he))}for(let de=0;de<ie.added.length;de++){const he=ie.added[de];let oe=T.indexOf(he);if(oe===-1){for(let be=0;be<M.length;be++)if(be>=T.length){T.push(he),oe=be;break}else if(T[be]===null){T[be]=he,oe=be;break}if(oe===-1)break}const fe=M[oe];fe&&fe.connect(he)}}function z(ie,de){de===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(de.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(r===null)return;let de=ie.near,he=ie.far;d.texture!==null&&(d.depthNear>0&&(de=d.depthNear),d.depthFar>0&&(he=d.depthFar)),I.near=L.near=R.near=de,I.far=L.far=R.far=he,(P!==I.near||k!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),P=I.near,k=I.far),I.layers.mask=ie.layers.mask|6,R.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;const oe=ie.parent,fe=I.cameras;z(I,oe);for(let be=0;be<fe.length;be++)z(fe[be],oe);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&ie.isPerspectiveCamera&&(C={camera:ie,fov:ie.fov,zoom:ie.zoom}),Y(ie,I,oe)};function Y(ie,de,he){he===null?ie.matrix.copy(de.matrixWorld):(ie.matrix.copy(he.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(de.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(de.projectionMatrix),ie.projectionMatrixInverse.copy(de.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=$d*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&x===null))return l},this.setFoveation=function(ie){l=ie,h!==null&&(h.fixedFoveation=ie),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ie)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(I)},this.getCameraTexture=function(ie){return c[ie]};let ee=null;function pe(ie,de){if(f=de.getViewerPose(u||o),v=de,f!==null){const he=f.views;x!==null&&(e.setRenderTargetFramebuffer(S,x.framebuffer),e.setRenderTarget(S));let oe=!1;he.length!==I.cameras.length&&(I.cameras.length=0,oe=!0);for(let Pe=0;Pe<he.length;Pe++){const Xe=he[Pe];let ze=null;if(x!==null)ze=x.getViewport(Xe);else{const vt=p.getViewSubImage(h,Xe);ze=vt.viewport,Pe===0&&(e.setRenderTargetTextures(S,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(S))}let Fe=D[Pe];Fe===void 0&&(Fe=new Gn,Fe.layers.enable(Pe),Fe.viewport=new Pt,D[Pe]=Fe),Fe.matrix.fromArray(Xe.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Xe.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(ze.x,ze.y,ze.width,ze.height),Pe===0&&(I.matrix.copy(Fe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),oe===!0&&I.cameras.push(Fe)}const fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){p=i.getBinding();const Pe=p.getDepthInformation(he[0]);Pe&&Pe.isValid&&Pe.texture&&d.init(Pe,r.renderState)}if(fe&&fe.includes("camera-access")&&w){e.state.unbindTexture(),p=i.getBinding();for(let Pe=0;Pe<he.length;Pe++){const Xe=he[Pe].camera;if(Xe){let ze=c[Xe];ze||(ze=new q_,c[Xe]=ze);const Fe=p.getCameraImage(Xe);ze.sourceTexture=Fe}}}}for(let he=0;he<M.length;he++){const oe=T[he],fe=M[he];oe!==null&&fe!==void 0&&fe.update(oe,de,u||o)}ee&&ee(ie,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),v=null}const De=new j_;De.setAnimationLoop(pe),this.setAnimationLoop=function(ie){ee=ie},this.dispose=function(){}}}const eR=new xt,ux=new Ge;ux.set(-1,0,0,0,1,0,0,0,1);function tR(t,e){function n(d,c){d.matrixAutoUpdate===!0&&d.updateMatrix(),c.value.copy(d.matrix)}function i(d,c){c.color.getRGB(d.fogColor.value,$_(t)),c.isFog?(d.fogNear.value=c.near,d.fogFar.value=c.far):c.isFogExp2&&(d.fogDensity.value=c.density)}function r(d,c,m,_,S){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?s(d,c):c.isMeshLambertMaterial?(s(d,c),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(s(d,c),p(d,c)):c.isMeshPhongMaterial?(s(d,c),f(d,c),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(s(d,c),h(d,c),c.isMeshPhysicalMaterial&&x(d,c,S)):c.isMeshMatcapMaterial?(s(d,c),v(d,c)):c.isMeshDepthMaterial?s(d,c):c.isMeshDistanceMaterial?(s(d,c),w(d,c)):c.isMeshNormalMaterial?s(d,c):c.isLineBasicMaterial?(o(d,c),c.isLineDashedMaterial&&a(d,c)):c.isPointsMaterial?l(d,c,m,_):c.isSpriteMaterial?u(d,c):c.isShadowMaterial?(d.color.value.copy(c.color),d.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(d,c){d.opacity.value=c.opacity,c.color&&d.diffuse.value.copy(c.color),c.emissive&&d.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(d.map.value=c.map,n(c.map,d.mapTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,n(c.alphaMap,d.alphaMapTransform)),c.bumpMap&&(d.bumpMap.value=c.bumpMap,n(c.bumpMap,d.bumpMapTransform),d.bumpScale.value=c.bumpScale,c.side===On&&(d.bumpScale.value*=-1)),c.normalMap&&(d.normalMap.value=c.normalMap,n(c.normalMap,d.normalMapTransform),d.normalScale.value.copy(c.normalScale),c.side===On&&d.normalScale.value.negate()),c.displacementMap&&(d.displacementMap.value=c.displacementMap,n(c.displacementMap,d.displacementMapTransform),d.displacementScale.value=c.displacementScale,d.displacementBias.value=c.displacementBias),c.emissiveMap&&(d.emissiveMap.value=c.emissiveMap,n(c.emissiveMap,d.emissiveMapTransform)),c.specularMap&&(d.specularMap.value=c.specularMap,n(c.specularMap,d.specularMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest);const m=e.get(c),_=m.envMap,S=m.envMapRotation;_&&(d.envMap.value=_,d.envMapRotation.value.setFromMatrix4(eR.makeRotationFromEuler(S)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(ux),d.reflectivity.value=c.reflectivity,d.ior.value=c.ior,d.refractionRatio.value=c.refractionRatio),c.lightMap&&(d.lightMap.value=c.lightMap,d.lightMapIntensity.value=c.lightMapIntensity,n(c.lightMap,d.lightMapTransform)),c.aoMap&&(d.aoMap.value=c.aoMap,d.aoMapIntensity.value=c.aoMapIntensity,n(c.aoMap,d.aoMapTransform))}function o(d,c){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,c.map&&(d.map.value=c.map,n(c.map,d.mapTransform))}function a(d,c){d.dashSize.value=c.dashSize,d.totalSize.value=c.dashSize+c.gapSize,d.scale.value=c.scale}function l(d,c,m,_){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,d.size.value=c.size*m,d.scale.value=_*.5,c.map&&(d.map.value=c.map,n(c.map,d.uvTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,n(c.alphaMap,d.alphaMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest)}function u(d,c){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,d.rotation.value=c.rotation,c.map&&(d.map.value=c.map,n(c.map,d.mapTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,n(c.alphaMap,d.alphaMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest)}function f(d,c){d.specular.value.copy(c.specular),d.shininess.value=Math.max(c.shininess,1e-4)}function p(d,c){c.gradientMap&&(d.gradientMap.value=c.gradientMap)}function h(d,c){d.metalness.value=c.metalness,c.metalnessMap&&(d.metalnessMap.value=c.metalnessMap,n(c.metalnessMap,d.metalnessMapTransform)),d.roughness.value=c.roughness,c.roughnessMap&&(d.roughnessMap.value=c.roughnessMap,n(c.roughnessMap,d.roughnessMapTransform)),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)}function x(d,c,m){d.ior.value=c.ior,c.diffuseRoughness>0&&(d.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=c.diffuseRoughnessMap,n(c.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),c.sheen>0&&(d.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),d.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(d.sheenColorMap.value=c.sheenColorMap,n(c.sheenColorMap,d.sheenColorMapTransform)),c.sheenRoughnessMap&&(d.sheenRoughnessMap.value=c.sheenRoughnessMap,n(c.sheenRoughnessMap,d.sheenRoughnessMapTransform))),c.clearcoat>0&&(d.clearcoat.value=c.clearcoat,d.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(d.clearcoatMap.value=c.clearcoatMap,n(c.clearcoatMap,d.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,n(c.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(d.clearcoatNormalMap.value=c.clearcoatNormalMap,n(c.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===On&&d.clearcoatNormalScale.value.negate())),c.dispersion>0&&(d.dispersion.value=c.dispersion),c.retroreflectivity>0&&(d.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(d.iridescence.value=c.iridescence,d.iridescenceIOR.value=c.iridescenceIOR,d.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(d.iridescenceMap.value=c.iridescenceMap,n(c.iridescenceMap,d.iridescenceMapTransform)),c.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=c.iridescenceThicknessMap,n(c.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),c.transmission>0&&(d.transmission.value=c.transmission,d.transmissionSamplerMap.value=m.texture,d.transmissionSamplerSize.value.set(m.width,m.height),c.transmissionMap&&(d.transmissionMap.value=c.transmissionMap,n(c.transmissionMap,d.transmissionMapTransform)),d.thickness.value=c.thickness,c.thicknessMap&&(d.thicknessMap.value=c.thicknessMap,n(c.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=c.attenuationDistance,d.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(d.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(d.anisotropyMap.value=c.anisotropyMap,n(c.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=c.specularIntensity,d.specularColor.value.copy(c.specularColor),c.specularColorMap&&(d.specularColorMap.value=c.specularColorMap,n(c.specularColorMap,d.specularColorMapTransform)),c.specularIntensityMap&&(d.specularIntensityMap.value=c.specularIntensityMap,n(c.specularIntensityMap,d.specularIntensityMapTransform))}function v(d,c){c.matcap&&(d.matcap.value=c.matcap)}function w(d,c){const m=e.get(c).light;d.referencePosition.value.setFromMatrixPosition(m.matrixWorld),d.nearDistance.value=m.shadow.camera.near,d.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function nR(t,e,n,i){let r={},s={};function o(m,_){const S=_.program;i.uniformBlockBinding(m,S,r[m.id])}function a(m,_){let S=r[m.id];S===void 0&&(v(m),S=l(m),r[m.id]=S,m.addEventListener("dispose",d));const M=_.program;i.updateUBOMapping(m,M);const T=e.render.frame;s[m.id]!==T&&(u(m),s[m.id]=T)}function l(m){const _=t.createBuffer(),S=m.__size,M=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,S,M),t.bindBuffer(t.UNIFORM_BUFFER,null),_}function u(m){const _=r[m.id],S=m.uniforms,M=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let T=0,g=S.length;T<g;T++){const y=S[T];if(Array.isArray(y))for(let C=0,R=y.length;C<R;C++)f(y[C],T,C,M);else f(y,T,0,M)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(m,_,S,M){if(h(m,_,S,M)===!0){const T=m.__offset,g=m.value;if(Array.isArray(g)){let y=0;for(let C=0;C<g.length;C++){const R=g[C],L=w(R,!0);p(R,m.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,T,m.__data)}}function p(m,_,S){typeof m=="number"||typeof m=="boolean"?_[S]=m:m.isMatrix3?(_[S]=m.elements[0],_[S+1]=m.elements[1],_[S+2]=m.elements[2],_[S+3]=0,_[S+4]=m.elements[3],_[S+5]=m.elements[4],_[S+6]=m.elements[5],_[S+7]=0,_[S+8]=m.elements[6],_[S+9]=m.elements[7],_[S+10]=m.elements[8],_[S+11]=0):ArrayBuffer.isView(m)?_.set(m.subarray(0,_.length-S),S):m.toArray(_,S)}function h(m,_,S,M){const T=m.value,g=_+"_"+S;if(Array.isArray(T)){M[g]===void 0&&(M[g]=[]);const y=M[g];let C=!1;for(let R=0;R<T.length;R++)x(T[R],y,R)===!0&&(C=!0);return C}return x(T,M,g)}function x(m,_,S){if(_[S]===void 0)return typeof m=="number"||typeof m=="boolean"?_[S]=m:ArrayBuffer.isView(m)?_[S]=m.slice():_[S]=m.clone(),!0;{const M=_[S];if(typeof m=="number"||typeof m=="boolean"){if(M!==m)return _[S]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(M.equals(m)===!1)return M.copy(m),!0}}return!1}function v(m){const _=m.uniforms;let S=0;const M=16;for(let g=0,y=_.length;g<y;g++){const C=Array.isArray(_[g])?_[g]:[_[g]];for(let R=0,L=C.length;R<L;R++){const D=C[R],I=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(_[g])||Array.isArray(D.value);let k=S;for(let G=0,H=I.length;G<H;G++){const z=I[G],Y=w(z,P),ee=S%M,pe=ee%Y.boundary,De=ee+pe;S+=pe,De!==0&&M-De<Y.storage&&(S+=M-De),G===0&&(k=S),S+=Y.storage}const Z=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Z((S-k)/Float32Array.BYTES_PER_ELEMENT),D.__offset=k}}const T=S%M;return T>0&&(S+=M-T),m.__size=S,m.__cache={},this}function w(m,_){const S={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(S.boundary=4,S.storage=4):m.isVector2?(S.boundary=8,S.storage=8):m.isVector3||m.isColor?(S.boundary=16,S.storage=12):m.isVector4?(S.boundary=16,S.storage=16):m.isMatrix3?(S.boundary=16,S.storage=48):m.isMatrix4?(S.boundary=16,S.storage=64):m.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(S.boundary=16,S.storage=m.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",m),_===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(m){const _=m.target;_.removeEventListener("dispose",d),t.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function c(){for(const m in r)t.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:c}}const iR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yi=null;function rR(){return yi===null&&(yi=new op(iR,16,16,cs,Di),yi.name="DFG_LUT",yi.minFilter=In,yi.magFilter=In,yi.wrapS=Zi,yi.wrapT=Zi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}class sR{constructor(e={}){const{canvas:n=wy(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:x=Vn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;const w=x,d=new Set([np,tp,ep]),c=new Set([Vn,Ii,wa,lo,Qh,jh]),m=new Uint32Array(4),_=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let M=null,T=null;const g=[],y=[];let C=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let L=!1,D=null,I=null,P=null,k=null;this._outputColorSpace=En;let Z=0,G=0,H=null,z=-1,Y=null;const ee=new Pt,pe=new Pt;let De=null;const ie=new We(0);let de=0,he=n.width,oe=n.height,fe=1,be=null,it=null;const Pe=new Pt(0,0,he,oe),Xe=new Pt(0,0,he,oe);let ze=!1;const Fe=new Aa,vt=new lp;let mt=!1,Ye=!1;const ot=new xt,Gt=new W,Et=new Pt,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function $t(){return H===null?fe:1}let B=i;function en(A,O){return n.getContext(A,O)}let et,ft,ve,dt,Te,Oe,b,E,U,J,q,ae,ue,$,te,ce,N,re,ne,F,V,Q,se;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Kh}`),n.addEventListener("webglcontextlost",Ae,!1),n.addEventListener("webglcontextrestored",ke,!1),n.addEventListener("webglcontextcreationerror",xe,!1),B===null){const O="webgl2";if(B=en(O,A),B===null)throw en(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(A){throw n.removeEventListener("webglcontextlost",Ae,!1),n.removeEventListener("webglcontextrestored",ke,!1),n.removeEventListener("webglcontextcreationerror",xe,!1),lt("WebGLRenderer: "+A.message),A}function _e(){et=new lT(B),et.init(),V=new KA(B,et),ft=new Jw(B,et,e,V),ve=new qA(B,et),ft.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),I=B.createFramebuffer(),P=B.createFramebuffer(),k=B.createFramebuffer(),dt=new fT(B),Te=new IA,Oe=new $A(B,et,ve,Te,ft,V,dt),b=new aT(R),E=new h1(B),Q=new Kw(B,E),U=new uT(B,E,dt,Q),J=new hT(B,U,E,Q,dt),re=new dT(B,ft,Oe),te=new Qw(Te),q=new NA(R,b,et,ft,Q,te),ae=new tR(R,Te),ue=new UA,$=new HA(et),N=new $w(R,b,ve,J,v,l),ce=new YA(R,J,ft),se=new nR(B,dt,ft,ve),ne=new Zw(B,et,dt),F=new cT(B,et,dt),dt.programs=q.programs,R.capabilities=ft,R.extensions=et,R.properties=Te,R.renderLists=ue,R.shadowMap=ce,R.state=ve,R.info=dt}w!==Vn&&(C=new mT(w,n.width,n.height,a,r,s));const le=new jA(R,B);this.xr=le,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=et.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=et.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(A){A!==void 0&&(fe=A,this.setSize(he,oe,!1))},this.getSize=function(A){return A.set(he,oe)},this.setSize=function(A,O,j=!0){if(le.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}he=A,oe=O,n.width=Math.floor(A*fe),n.height=Math.floor(O*fe),j===!0&&(n.style.width=A+"px",n.style.height=O+"px"),C!==null&&C.setSize(n.width,n.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(he*fe,oe*fe).floor()},this.setDrawingBufferSize=function(A,O,j){he=A,oe=O,fe=j,n.width=Math.floor(A*j),n.height=Math.floor(O*j),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(w===Vn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ee)},this.getViewport=function(A){return A.copy(Pe)},this.setViewport=function(A,O,j,X){A.isVector4?Pe.set(A.x,A.y,A.z,A.w):Pe.set(A,O,j,X),ve.viewport(ee.copy(Pe).multiplyScalar($t()).round())},this.getScissor=function(A){return A.copy(Xe)},this.setScissor=function(A,O,j,X){A.isVector4?Xe.set(A.x,A.y,A.z,A.w):Xe.set(A,O,j,X),ve.scissor(pe.copy(Xe).multiplyScalar($t()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(A){ve.setScissorTest(ze=A)},this.setOpaqueSort=function(A){be=A},this.setTransparentSort=function(A){it=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,j=!0){let X=0;if(A){let K=!1;if(H!==null){const Me=H.texture.format;K=d.has(Me)}if(K){const Me=H.texture.type,Ce=c.has(Me),Se=N.getClearColor(),we=N.getClearAlpha(),Ue=Se.r,Ve=Se.g,Qe=Se.b;Ce?(m[0]=Ue,m[1]=Ve,m[2]=Qe,m[3]=we,B.clearBufferuiv(B.COLOR,0,m)):(_[0]=Ue,_[1]=Ve,_[2]=Qe,_[3]=we,B.clearBufferiv(B.COLOR,0,_))}else X|=B.COLOR_BUFFER_BIT}O&&(X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){n.removeEventListener("webglcontextlost",Ae,!1),n.removeEventListener("webglcontextrestored",ke,!1),n.removeEventListener("webglcontextcreationerror",xe,!1),N.dispose(),ue.dispose(),$.dispose(),Oe.dispose(),Te.dispose(),b.dispose(),J.dispose(),U.dispose(),Q.dispose(),se.dispose(),q.dispose(),le.dispose(),le.removeEventListener("sessionstart",_n),le.removeEventListener("sessionend",Zn),on.stop()};function Ae(A){A.preventDefault(),Wm("WebGLRenderer: Context Lost."),L=!0}function ke(){Wm("WebGLRenderer: Context Restored."),L=!1;const A=dt.autoReset,O=ce.enabled,j=ce.autoUpdate,X=ce.needsUpdate,K=ce.type;_e(),dt.autoReset=A,ce.enabled=O,ce.autoUpdate=j,ce.needsUpdate=X,ce.type=K}function xe(A){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function He(A){const O=A.target;O.removeEventListener("dispose",He),Je(O)}function Je(A){kt(A),Te.remove(A)}function kt(A){const O=Te.get(A).programs;O!==void 0&&(O.forEach(function(j){q.releaseProgram(j)}),A.isShaderMaterial&&q.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,j,X,K,Me){O===null&&(O=Ke);const Ce=K.isMesh&&K.matrixWorld.determinantAffine()<0,Se=hx(A,O,j,X,K);ve.setMaterial(X,Ce);let we=j.index,Ue=1;if(X.wireframe===!0){if(we=U.getWireframeAttribute(j),we===void 0)return;Ue=2}const Ve=j.drawRange,Qe=j.attributes.position;let Le=Ve.start*Ue,je=(Ve.start+Ve.count)*Ue;Me!==null&&(Le=Math.max(Le,Me.start*Ue),je=Math.min(je,(Me.start+Me.count)*Ue)),we!==null?(Le=Math.max(Le,0),je=Math.min(je,we.count)):Qe!=null&&(Le=Math.max(Le,0),je=Math.min(je,Qe.count));const zt=je-Le;if(zt<0||zt===1/0)return;Q.setup(K,X,Se,j,we);let St,_t=ne;if(we!==null&&(St=E.get(we),_t=F,_t.setIndex(St)),K.isMesh)X.wireframe===!0?(ve.setLineWidth(X.wireframeLinewidth*$t()),_t.setMode(B.LINES)):_t.setMode(B.TRIANGLES);else if(K.isLine){let an=X.linewidth;an===void 0&&(an=1),ve.setLineWidth(an*$t()),K.isLineSegments?_t.setMode(B.LINES):K.isLineLoop?_t.setMode(B.LINE_LOOP):_t.setMode(B.LINE_STRIP)}else K.isPoints?_t.setMode(B.POINTS):K.isSprite&&_t.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(et.get("WEBGL_multi_draw"))_t.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const an=K._multiDrawStarts,Ne=K._multiDrawCounts,xn=K._multiDrawCount,at=we?E.get(we).bytesPerElement:1,kr=Te.get(X).currentProgram.getUniforms();for(let ln=0;ln<xn;ln++)kr.setValue(B,"_gl_DrawID",ln),_t.render(an[ln]/at,Ne[ln])}else if(K.isInstancedMesh)_t.renderInstances(Le,zt,K.count);else if(j.isInstancedBufferGeometry){const an=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ne=Math.min(j.instanceCount,an);_t.renderInstances(Le,zt,Ne)}else _t.render(Le,zt)};function bn(A,O,j,X){D!==null&&A.isNodeMaterial&&D.setObject(X,A),mt===!0&&te.setState(A,j,!1),A.transparent===!0&&A.side===Yi&&A.forceSinglePass===!1?(A.side=On,A.needsUpdate=!0,So(A,O,X),A.side=us,A.needsUpdate=!0,So(A,O,X),A.side=Yi):So(A,O,X)}this.compile=function(A,O,j=null){j===null&&(j=A),D!==null&&D.renderStart(A,O,j),T=$.get(j),T.init(O),y.push(T),j.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),A!==j&&A.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),Ye=this.localClippingEnabled,mt=te.init(this.clippingPlanes,Ye),mt===!0&&te.setGlobalState(this.clippingPlanes,O),D!==null&&ce.render(T.state.shadowsArray,j,O);const X=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Me=K.material;if(Me)if(Array.isArray(Me))for(let Ce=0;Ce<Me.length;Ce++){const Se=Me[Ce];bn(Se,j,O,K),X.add(Se)}else bn(Me,j,O,K),X.add(Me)}),T=y.pop(),D!==null&&D.renderEnd(),X},this.compileAsync=function(A,O,j=null){const X=this.compile(A,O,j);return new Promise(K=>{function Me(){if(X.forEach(function(Ce){const we=Te.get(Ce).currentProgram;(we===void 0||we.isReady())&&X.delete(Ce)}),X.size===0){K(A);return}setTimeout(Me,10)}et.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let xi=null;function Ui(A){xi&&xi(A)}function _n(){on.stop()}function Zn(){on.start()}const on=new j_;on.setAnimationLoop(Ui),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(A){xi=A,le.setAnimationLoop(A),A===null?on.stop():on.start()},le.addEventListener("sessionstart",_n),le.addEventListener("sessionend",Zn),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(A,O);const j=le.enabled===!0&&le.isPresenting===!0,X=C!==null&&(H===null||j)&&C.begin(R,H);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(O),O=le.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,O,H),T=$.get(A,y.length),T.init(O),T.state.textureUnits=Oe.getTextureUnits(),y.push(T),ot.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?vt.setFromArrayCamera(O):Fe.setFromProjectionMatrix(ot,mi,O.reversedDepth),Ye=this.localClippingEnabled,mt=te.init(this.clippingPlanes,Ye),M=ue.get(A,g.length),M.init(),g.push(M),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const Ce=R.xr.getDepthSensingMesh();Ce!==null&&kn(Ce,O,-1/0,R.sortObjects)}kn(A,O,0,R.sortObjects),M.finish(),D!==null&&D.updateLights(T.state.lightsArray),R.sortObjects===!0&&M.sort(be,it),Ot=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Ot&&N.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),mt===!0&&te.beginShadows();const K=T.state.shadowsArray;if(ce.render(K,A,O),mt===!0&&te.endShadows(),(X&&C.hasRenderPass())===!1){const Ce=M.opaque,Se=M.transmissive;if(T.setupLights(),O.isArrayCamera){const we=O.cameras;if(Se.length>0)for(let Ue=0,Ve=we.length;Ue<Ve;Ue++){const Qe=we[Ue];Mp(Ce,Se,A,Qe)}Ot&&N.render(A);for(let Ue=0,Ve=we.length;Ue<Ve;Ue++){const Qe=we[Ue];Fi(M,A,Qe,Qe.viewport)}}else Se.length>0&&Mp(Ce,Se,A,O),Ot&&N.render(A),Fi(M,A,O)}H!==null&&G===0&&(Oe.updateMultisampleRenderTarget(H),Oe.updateRenderTargetMipmap(H)),X&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,O),Q.resetDefaultState(),z=-1,Y=null,y.pop(),y.length>0?(T=y[y.length-1],Oe.setTextureUnits(T.state.textureUnits),mt===!0&&te.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?M=g[g.length-1]:M=null,D!==null&&D.renderEnd()};function kn(A,O,j,X){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){const Ce=O.isArrayCamera?vt:Fe;if(!A.frustumCulled||A.intersectsFrustum(Ce)){X&&Et.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ot);const Se=J.update(A),we=A.material;we.visible&&M.push(A,Se,we,j,Et.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){const Ce=O.isArrayCamera?vt:Fe;if(!A.frustumCulled||A.intersectsFrustum(Ce)){const Se=J.update(A),we=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Et.copy(A.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Et.copy(Se.boundingSphere.center)),Et.applyMatrix4(A.matrixWorld).applyMatrix4(ot)),Array.isArray(we)){const Ue=Se.groups;for(let Ve=0,Qe=Ue.length;Ve<Qe;Ve++){const Le=Ue[Ve],je=we[Le.materialIndex];je&&je.visible&&M.push(A,Se,je,j,Et.z,Le,O)}}else we.visible&&M.push(A,Se,we,j,Et.z,null,O)}}}const Me=A.children;for(let Ce=0,Se=Me.length;Ce<Se;Ce++)kn(Me[Ce],O,j,X)}function Fi(A,O,j,X){const{opaque:K,transmissive:Me,transparent:Ce}=A;T.setupLightsView(j),mt===!0&&te.setGlobalState(R.clippingPlanes,j),X&&ve.viewport(ee.copy(X)),K.length>0&&Fa(K,O,j),Me.length>0&&Fa(Me,O,j),Ce.length>0&&Fa(Ce,O,j),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Mp(A,O,j,X){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[X.id]===void 0){const Le=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[X.id]=new Li(1,1,{generateMipmaps:!0,type:Le?Di:Vn,minFilter:Mr,samples:Math.max(4,ft.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}const Me=T.state.transmissionRenderTarget[X.id],Ce=X.viewport||ee;Me.setSize(Ce.z*R.transmissionResolutionScale,Ce.w*R.transmissionResolutionScale);const Se=R.getRenderTarget(),we=R.getActiveCubeFace(),Ue=R.getActiveMipmapLevel();R.setRenderTarget(Me),R.getClearColor(ie),de=R.getClearAlpha(),de<1&&R.setClearColor(16777215,.5),R.clear(),Ot&&N.render(j);const Ve=R.toneMapping;R.toneMapping=Qi;const Qe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),T.setupLightsView(X),mt===!0&&te.setGlobalState(R.clippingPlanes,X),Fa(A,j,X),Oe.updateMultisampleRenderTarget(Me),Oe.updateRenderTargetMipmap(Me),et.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let je=0,zt=O.length;je<zt;je++){const St=O[je],{object:_t,geometry:an,material:Ne,group:xn}=St;if(Ne.side===Yi&&_t.layers.test(X.layers)){const at=Ne.side;Ne.side=On,Ne.needsUpdate=!0,yp(_t,j,X,an,Ne,xn),Ne.side=at,Ne.needsUpdate=!0,Le=!0}}Le===!0&&(Oe.updateMultisampleRenderTarget(Me),Oe.updateRenderTargetMipmap(Me))}R.setRenderTarget(Se,we,Ue),R.setClearColor(ie,de),Qe!==void 0&&(X.viewport=Qe),R.toneMapping=Ve}function Fa(A,O,j){const X=O.isScene===!0?O.overrideMaterial:null;for(let K=0,Me=A.length;K<Me;K++){const Ce=A[K],{object:Se,geometry:we,group:Ue}=Ce;let Ve=Ce.material;Ve.allowOverride===!0&&X!==null&&(Ve=X),Se.layers.test(j.layers)&&yp(Se,O,j,we,Ve,Ue)}}function yp(A,O,j,X,K,Me){D!==null&&K.isNodeMaterial&&D.setObject(A,K),A.onBeforeRender(R,O,j,X,K,Me),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(R,O,j,X,A,Me),K.transparent===!0&&K.side===Yi&&K.forceSinglePass===!1?(K.side=On,K.needsUpdate=!0,R.renderBufferDirect(j,O,X,K,A,Me),K.side=us,K.needsUpdate=!0,R.renderBufferDirect(j,O,X,K,A,Me),K.side=Yi):R.renderBufferDirect(j,O,X,K,A,Me),A.onAfterRender(R,O,j,X,K,Me)}function Ep(A){let O=0;for(const j of A)j.texture!==null&&O++;return O}function So(A,O,j){O.isScene!==!0&&(O=Ke);const X=Te.get(A),K=T.state.lights,Me=T.state.shadowsArray,Ce=K.state.version,Se=q.getParameters(A,K.state,Me,O,j,T.state.lightProbeGridArray),we=q.getProgramCacheKey(Se);let Ue=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;const Ve=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=b.get(A.envMap||X.environment,Ve),X.envMapRotation=X.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Ue===void 0&&(A.addEventListener("dispose",He),Ue=new Map,X.programs=Ue,X.programVariants=new Map);let Qe=Ue.get(we);if(Qe!==void 0){if(X.currentProgram===Qe&&X.lightsStateVersion===Ce)return Tp(A,Se),Qe}else Se.uniforms=q.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,j,Se),A.onBeforeCompile(Se,R),Qe=q.acquireProgram(Se,we),Ue.set(we,Qe),X.uniforms=Se.uniforms;const Le=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Le.clippingPlanes=te.uniform),Tp(A,Se),X.needsLights=mx(A),X.lightsStateVersion=Ce,X.needsLights&&(Le.ambientLightColor.value=K.state.ambient,Le.lightProbe.value=K.state.probe,Le.sunLights.value=K.state.sun,Le.sunLightShadows.value=K.state.sunShadow,Le.directionalLights.value=K.state.directional,Le.directionalLightShadows.value=K.state.directionalShadow,Le.spotLights.value=K.state.spot,Le.spotLightShadows.value=K.state.spotShadow,Le.rectAreaLights.value=K.state.rectArea,Le.ltc_1.value=K.state.rectAreaLTC1,Le.ltc_2.value=K.state.rectAreaLTC2,Le.pointLights.value=K.state.point,Le.pointLightShadows.value=K.state.pointShadow,Le.hemisphereLights.value=K.state.hemi,Le.sunShadowMatrix.value=K.state.sunShadowMatrix,Le.sunShadowCascade.value=K.state.sunShadowCascade,Le.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Le.spotLightMatrix.value=K.state.spotLightMatrix,Le.spotLightMap.value=K.state.spotLightMap,Le.pointShadowMatrix.value=K.state.pointShadowMatrix),X.numLightProbeGrids=Ep(T.state.lightProbeGridArray),X.currentProgram=Qe,X.uniformsList=null,Qe}function dx(A,O,j,X,K){const Me=Te.get(A),Ce=Me.currentProgram.id+","+X+","+K;let Se=Me.programVariants.get(Ce);return Se===void 0?(Se=So(A,O,j),Me.programVariants.set(Ce,Se)):(Me.currentProgram=Se,Me.uniformsList=null,Me.outputColorSpace=X,Me.toneMapping=K),Se}function wp(A){if(A.uniformsList===null){const O=A.currentProgram.getUniforms();A.uniformsList=eu.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Tp(A,O){const j=Te.get(A);j.outputColorSpace=O.outputColorSpace,j.batching=O.batching,j.batchingColor=O.batchingColor,j.instancing=O.instancing,j.instancingColor=O.instancingColor,j.instancingMorph=O.instancingMorph,j.skinning=O.skinning,j.morphTargets=O.morphTargets,j.morphNormals=O.morphNormals,j.morphColors=O.morphColors,j.morphTargetsCount=O.morphTargetsCount,j.numClippingPlanes=O.numClippingPlanes,j.numIntersection=O.numClipIntersection,j.vertexAlphas=O.vertexAlphas,j.vertexTangents=O.vertexTangents,j.toneMapping=O.toneMapping}function hx(A,O,j,X,K){O.isScene!==!0&&(O=Ke),Oe.resetTextureUnits();const Me=O.fog,Ce=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,Se=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:tt.workingColorSpace,we=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ue=b.get(X.envMap||Ce,we),Ve=X.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Qe=!!j.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Le=!!j.morphAttributes.position,je=!!j.morphAttributes.normal,zt=!!j.morphAttributes.color;let St=Qi;X.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(St=R.toneMapping);const _t=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,an=_t!==void 0?_t.length:0,Ne=Te.get(X),xn=T.state.lights;if(mt===!0&&(Ye===!0||A!==Y)){const Rt=A===Y&&X.id===z;te.setState(X,A,Rt)}let at=!1,kr=!1;X.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==xn.state.version||K.isBatchedMesh&&Ne.batching===!1||!K.isBatchedMesh&&Ne.batching===!0||K.isBatchedMesh&&Ne.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ne.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ne.instancing===!1||!K.isInstancedMesh&&Ne.instancing===!0||K.isSkinnedMesh&&Ne.skinning===!1||!K.isSkinnedMesh&&Ne.skinning===!0||K.isInstancedMesh&&Ne.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ne.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ne.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ne.instancingMorph===!1&&K.morphTexture!==null||Ne.envMap!==Ue||X.fog===!0&&Ne.fog!==Me||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==te.numPlanes||Ne.numIntersection!==te.numIntersection)||Ne.vertexAlphas!==Ve||Ne.vertexTangents!==Qe||Ne.morphTargets!==Le||Ne.morphNormals!==je||Ne.morphColors!==zt||Ne.morphTargetsCount!==an||Ne.numLightProbeGrids!==Ep(T.state.lightProbeGridArray)?at=!0:(Ne.outputColorSpace!==Se||Ne.toneMapping!==St)&&(kr=!0):(at=!0,Ne.__version=X.version);let ln=Ne.currentProgram;(at===!0||kr===!0)&&(ln=kr===!0?dx(X,O,K,Se,St):So(X,O,K),D&&X.isNodeMaterial&&D.onUpdateProgram(X,ln,Ne));let Oa=!1,or=!1,zr=!1;const rt=ln.getUniforms(),tn=Ne.uniforms;if(ve.useProgram(ln.program)&&(Oa=!0,or=!0,zr=!0),X.id!==z&&(z=X.id,or=!0),Oa||Y!==A){ve.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),rt.setValue(B,"projectionMatrix",A.projectionMatrix),rt.setValue(B,"viewMatrix",A.matrixWorldInverse);const Kt=rt.map.cameraPosition;Kt!==void 0&&Kt.setValue(B,Gt.setFromMatrixPosition(A.matrixWorld)),ft.logarithmicDepthBuffer&&rt.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&rt.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,or=!0,zr=!0)}if(Ne.needsLights&&(xn.state.sunShadowMap.length>0&&rt.setValue(B,"sunShadowMap",xn.state.sunShadowMap,Oe),xn.state.directionalShadowMap.length>0&&rt.setValue(B,"directionalShadowMap",xn.state.directionalShadowMap,Oe),xn.state.spotShadowMap.length>0&&rt.setValue(B,"spotShadowMap",xn.state.spotShadowMap,Oe),xn.state.pointShadowMap.length>0&&rt.setValue(B,"pointShadowMap",xn.state.pointShadowMap,Oe)),K.isSkinnedMesh){rt.setOptional(B,K,"bindMatrix"),rt.setOptional(B,K,"bindMatrixInverse");const Rt=K.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),rt.setValue(B,"boneTexture",Rt.boneTexture,Oe))}K.isBatchedMesh&&(rt.setOptional(B,K,"batchingTexture"),rt.setValue(B,"batchingTexture",K._matricesTexture,Oe),rt.setOptional(B,K,"batchingIdTexture"),rt.setValue(B,"batchingIdTexture",K._indirectTexture,Oe),rt.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&rt.setValue(B,"batchingColorTexture",K._colorsTexture,Oe));const si=j.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&re.update(K,j,ln),(or||Ne.receiveShadow!==K.receiveShadow)&&(Ne.receiveShadow=K.receiveShadow,rt.setValue(B,"receiveShadow",K.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(tn.envMapIntensity.value=O.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=rR()),or){if(rt.setValue(B,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&px(tn,zr),Me&&X.fog===!0&&ae.refreshFogUniforms(tn,Me),ae.refreshMaterialUniforms(tn,X,fe,oe,T.state.transmissionRenderTarget[A.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const Rt=S;let Kt=0;for(const Oi of T.state.lightProbeGridArray)Oi.texture!==null&&(Rt.textures[Kt]=Oi.texture,Rt.min[Kt]=Oi.boundingBox.min,Rt.max[Kt]=Oi.boundingBox.max,Rt.resolution[Kt]=Oi.resolution,Kt++);for(const Oi in Rt)Rt[Oi].length=Kt;tn.probesSH.value=Rt.textures,tn.probesMin.value=Rt.min,tn.probesMax.value=Rt.max,tn.probesResolution.value=Rt.resolution}eu.upload(B,wp(Ne),tn,Oe)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(eu.upload(B,wp(Ne),tn,Oe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&rt.setValue(B,"center",K.center),rt.setValue(B,"modelViewMatrix",K.modelViewMatrix),rt.setValue(B,"normalMatrix",K.normalMatrix),rt.setValue(B,"modelMatrix",K.matrixWorld),X.uniformsGroups!==void 0){const Rt=X.uniformsGroups;for(let Kt=0,Oi=Rt.length;Kt<Oi;Kt++){const Rp=Rt[Kt];se.update(Rp,ln),se.bind(Rp,ln)}}return ln}function px(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function mx(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(A,O,j){const X=Te.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Te.get(A.texture).__webglTexture=O,Te.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:j,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){const j=Te.get(A);j.__webglFramebuffer=O,j.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,j=0){H=A,Z=O,G=j;let X=null,K=!1,Me=!1;if(A){const Se=Te.get(A);if(Se.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(B.FRAMEBUFFER,Se.__webglFramebuffer),ee.copy(A.viewport),pe.copy(A.scissor),De=A.scissorTest,ve.viewport(ee),ve.scissor(pe),ve.setScissorTest(De),z=-1;return}else if(Se.__webglFramebuffer===void 0)Oe.setupRenderTarget(A);else if(Se.__hasExternalTextures)Oe.rebindTextures(A,Te.get(A.texture).__webglTexture,Te.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ve=A.depthTexture;if(Se.__boundDepthTexture!==Ve){if(Ve!==null&&Te.has(Ve)&&(A.width!==Ve.image.width||A.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(A)}}const we=A.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(Me=!0);const Ue=Te.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ue[O])?X=Ue[O][j]:X=Ue[O],K=!0):A.samples>0&&Oe.useMultisampledRTT(A)===!1?X=Te.get(A).__webglMultisampledFramebuffer:Array.isArray(Ue)?X=Ue[j]:X=Ue,ee.copy(A.viewport),pe.copy(A.scissor),De=A.scissorTest}else ee.copy(Pe).multiplyScalar(fe).floor(),pe.copy(Xe).multiplyScalar(fe).floor(),De=ze;if(j!==0&&(X=I),ve.bindFramebuffer(B.FRAMEBUFFER,X)&&ve.drawBuffers(A,X),ve.viewport(ee),ve.scissor(pe),ve.setScissorTest(De),K){const Se=Te.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Se.__webglTexture,j)}else if(Me){const Se=O;for(let we=0;we<A.textures.length;we++){const Ue=Te.get(A.textures[we]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+we,Ue.__webglTexture,j,Se)}}else if(A!==null&&j!==0){const Se=Te.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Se.__webglTexture,j)}z=-1};function Ap(A){const O=Te.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=ft.textureFormatReadable(A.format),O.__typeReadable=ft.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,j,X,K,Me,Ce,Se=0){if(!(A&&A.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce],Array.isArray(we)&&(we=we[0])),we){ve.bindFramebuffer(B.FRAMEBUFFER,we);try{const Ue=A.textures[Se],Ve=Ue.format,Qe=Ue.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);const Le=Ap(Ue);if(Le.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-X&&j>=0&&j<=A.height-K&&B.readPixels(O,j,X,K,V.convert(Ve),V.convert(Qe),Me)}finally{const Ue=H!==null?Te.get(H).__webglFramebuffer:null;ve.bindFramebuffer(B.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(A,O,j,X,K,Me,Ce,Se=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce],Array.isArray(we)&&(we=we[0])),we)if(O>=0&&O<=A.width-X&&j>=0&&j<=A.height-K){ve.bindFramebuffer(B.FRAMEBUFFER,we);const Ue=A.textures[Se],Ve=Ue.format,Qe=Ue.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);const Le=Ap(Ue);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const je=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,je),B.bufferData(B.PIXEL_PACK_BUFFER,Me.byteLength,B.STREAM_READ),B.readPixels(O,j,X,K,V.convert(Ve),V.convert(Qe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const zt=H!==null?Te.get(H).__webglFramebuffer:null;ve.bindFramebuffer(B.FRAMEBUFFER,zt);const St=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ty(B,St,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,je),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Me),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(je),B.deleteSync(St),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,j=0){const X=Math.pow(2,-j),K=Math.floor(A.image.width*X),Me=Math.floor(A.image.height*X),Ce=O!==null?O.x:0,Se=O!==null?O.y:0;Oe.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,Ce,Se,K,Me),ve.unbindTexture()},this.copyTextureToTexture=function(A,O,j=null,X=null,K=0,Me=0){let Ce,Se,we,Ue,Ve,Qe,Le,je,zt;const St=A.isCompressedTexture?A.mipmaps[Me]:A.image;if(j!==null)Ce=j.max.x-j.min.x,Se=j.max.y-j.min.y,we=j.isBox3?j.max.z-j.min.z:1,Ue=j.min.x,Ve=j.min.y,Qe=j.isBox3?j.min.z:0;else{const rt=Math.pow(2,-K);Ce=Math.floor(St.width*rt),Se=Math.floor(St.height*rt),A.isDataArrayTexture?we=St.depth:A.isData3DTexture?we=Math.floor(St.depth*rt):we=1,Ue=0,Ve=0,Qe=0}X!==null?(Le=X.x,je=X.y,zt=X.z):(Le=0,je=0,zt=0);const _t=V.convert(O.format),an=V.convert(O.type);let Ne;O.isData3DTexture?(Oe.setTexture3D(O,0),Ne=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Oe.setTexture2DArray(O,0),Ne=B.TEXTURE_2D_ARRAY):(Oe.setTexture2D(O,0),Ne=B.TEXTURE_2D),ve.activeTexture(B.TEXTURE0),ve.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),ve.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ve.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);const xn=ve.getParameter(B.UNPACK_ROW_LENGTH),at=ve.getParameter(B.UNPACK_IMAGE_HEIGHT),kr=ve.getParameter(B.UNPACK_SKIP_PIXELS),ln=ve.getParameter(B.UNPACK_SKIP_ROWS),Oa=ve.getParameter(B.UNPACK_SKIP_IMAGES);ve.pixelStorei(B.UNPACK_ROW_LENGTH,St.width),ve.pixelStorei(B.UNPACK_IMAGE_HEIGHT,St.height),ve.pixelStorei(B.UNPACK_SKIP_PIXELS,Ue),ve.pixelStorei(B.UNPACK_SKIP_ROWS,Ve),ve.pixelStorei(B.UNPACK_SKIP_IMAGES,Qe);const or=A.isDataArrayTexture||A.isData3DTexture,zr=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){const rt=Te.get(A),tn=Te.get(O),si=Te.get(rt.__renderTarget),Rt=Te.get(tn.__renderTarget);ve.bindFramebuffer(B.READ_FRAMEBUFFER,si.__webglFramebuffer),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Kt=0;Kt<we;Kt++)or&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Te.get(A).__webglTexture,K,Qe+Kt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Te.get(O).__webglTexture,Me,zt+Kt)),B.blitFramebuffer(Ue,Ve,Ue+Ce,Ve+Se,Le,je,Le+Ce,je+Se,B.DEPTH_BUFFER_BIT,B.NEAREST);ve.bindFramebuffer(B.READ_FRAMEBUFFER,null),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||Te.has(A)){const rt=Te.get(A),tn=Te.get(O);ve.bindFramebuffer(B.READ_FRAMEBUFFER,P),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let si=0;si<we;si++)or?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rt.__webglTexture,K,Qe+si):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,rt.__webglTexture,K),zr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,tn.__webglTexture,Me,zt+si):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,tn.__webglTexture,Me),K!==0?B.blitFramebuffer(Ue,Ve,Ue+Ce,Ve+Se,Le,je,Le+Ce,je+Se,B.COLOR_BUFFER_BIT,B.NEAREST):zr?B.copyTexSubImage3D(Ne,Me,Le,je,zt+si,Ue,Ve,Ce,Se):B.copyTexSubImage2D(Ne,Me,Le,je,Ue,Ve,Ce,Se);ve.bindFramebuffer(B.READ_FRAMEBUFFER,null),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else zr?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Ne,Me,Le,je,zt,Ce,Se,we,_t,an,St.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Ne,Me,Le,je,zt,Ce,Se,we,_t,St.data):B.texSubImage3D(Ne,Me,Le,je,zt,Ce,Se,we,_t,an,St):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Me,Le,je,Ce,Se,_t,an,St.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Me,Le,je,St.width,St.height,_t,St.data):B.texSubImage2D(B.TEXTURE_2D,Me,Le,je,Ce,Se,_t,an,St);ve.pixelStorei(B.UNPACK_ROW_LENGTH,xn),ve.pixelStorei(B.UNPACK_IMAGE_HEIGHT,at),ve.pixelStorei(B.UNPACK_SKIP_PIXELS,kr),ve.pixelStorei(B.UNPACK_SKIP_ROWS,ln),ve.pixelStorei(B.UNPACK_SKIP_IMAGES,Oa),Me===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Ne),ve.unbindTexture()},this.initRenderTarget=function(A){Te.get(A).__webglFramebuffer===void 0&&Oe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Oe.setTextureCube(A,0):A.isData3DTexture?Oe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Oe.setTexture2DArray(A,0):Oe.setTexture2D(A,0),ve.unbindTexture()},this.resetState=function(){Z=0,G=0,H=null,ve.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),n.unpackColorSpace=tt._getUnpackColorSpace()}}const gt=t=>220*Math.pow(2,t/12),wl=[-21,-14,-21,-14,-19,-14,-16,-14,-21,-14,-12,-16,-19,-14,-21,-21],oR=[[3,7,10],[3,7,10],[2,5,10],[2,5,10],[3,7,10],[5,8,12],[2,5,10],[3,7,10]],$r=-99,aR=[15,14,15,19,$r,15,12,$r,14,12,14,17,$r,14,10,$r,15,14,15,19,20,19,17,15,14,17,14,10,15,$r,15,$r];function lR(t){const{ctx:e,out:n}=t.audio,i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=5,i.connect(n);const r=e.createGain();r.gain.value=0,r.connect(i);const s=e.createBuffer(1,e.sampleRate,e.sampleRate),o=s.getChannelData(0);for(let _=0;_<o.length;_+=1)o[_]=Math.random()*2-1;const a=(_,S,M,T,g,y,C,R=.008)=>{const L=e.createOscillator(),D=e.createGain();L.type=S,L.frequency.setValueAtTime(M,g),L.frequency.exponentialRampToValueAtTime(Math.max(20,T),g+y),D.gain.setValueAtTime(1e-4,g),D.gain.exponentialRampToValueAtTime(C,g+R),D.gain.exponentialRampToValueAtTime(1e-4,g+y),L.connect(D).connect(_),L.start(g),L.stop(g+y+.02)},l=(_,S,M,T,g,y)=>{const C=e.createBufferSource(),R=e.createBiquadFilter(),L=e.createGain();C.buffer=s,C.loop=!0,R.type="bandpass",R.Q.value=M,R.frequency.setValueAtTime(_,T),R.frequency.exponentialRampToValueAtTime(S,T+g),L.gain.setValueAtTime(y,T),L.gain.exponentialRampToValueAtTime(1e-4,T+g),C.connect(R).connect(L).connect(i),C.start(T,Math.random()*.5),C.stop(T+g+.02)},u=(_,S,M,T)=>{const g=e.createGain();g.gain.setValueAtTime(1e-4,_),g.gain.exponentialRampToValueAtTime(T,_+.018),g.gain.setValueAtTime(T,_+M*.55),g.gain.exponentialRampToValueAtTime(1e-4,_+M);for(const C of[0,14]){const R=e.createOscillator();R.type="sawtooth",R.detune.value=C,R.frequency.setValueAtTime(S*.72,_),R.frequency.exponentialRampToValueAtTime(S*1.32,_+.05),R.frequency.setValueAtTime(S*1.32,_+.07),R.frequency.exponentialRampToValueAtTime(S*.86,_+M),R.connect(g),R.start(_),R.stop(_+M+.02)}const y=[[720,4,1.5],[1250,6,1.2],[2700,7,.5]];for(const[C,R,L]of y){const D=e.createBiquadFilter();D.type="bandpass",D.frequency.value=C,D.Q.value=R;const I=e.createGain();I.gain.value=L,g.connect(D).connect(I).connect(i)}},f=e.createBuffer(1,e.sampleRate*3,e.sampleRate),p=f.getChannelData(0);let h=0;for(let _=0;_<p.length;_+=1)h=(h+.02*(Math.random()*2-1))/1.02,p[_]=h*3.5;const x=e.createGain();x.gain.value=.9,x.connect(i);const v=(_,S,M,T,g,y)=>{const C=e.createBufferSource();C.buffer=f,C.loop=!0;const R=e.createBiquadFilter();R.type=S,R.frequency.value=_,R.Q.value=M;const L=e.createGain();L.gain.value=T;const D=e.createOscillator();D.frequency.value=y;const I=e.createGain();I.gain.value=g,D.connect(I).connect(L.gain),C.connect(R).connect(L).connect(x),C.start(0,Math.random()*2),D.start()};v(420,"lowpass",.7,.22,.09,.11),v(330,"bandpass",1.6,.12,.06,.73),v(900,"bandpass",2.2,.05,.03,1.3);let w=0,d=0,c=1;const m=(_,S)=>{const M=w%32;if(M%2===0)a(r,"triangle",gt(wl[M/2%16]),gt(wl[M/2%16])*.985,_,S*1.5,.5,.015),a(r,"sawtooth",gt(wl[M/2%16]),gt(wl[M/2%16]),_,S*.9,.07,.02);else for(const g of oR[Math.floor(M/4)%8])a(r,"square",gt(g-12),gt(g-12),_,S*.6,.045);const T=aR[M];T!==$r&&a(r,"square",gt(T),gt(T),_,S*.85,.075,.012),w+=1};return{honk(_){const S=e.currentTime,M=(285+Math.random()*60)*Math.pow(.84,_),T=.34+_*.07;u(S,M,T,.62),_>=2&&u(S,M*.5,T,.35),Math.random()<.35&&u(S+T*.7,M*1.12,.2,.45);for(let g=1;g<_;g+=1)u(S+g*.21,M*(1-g*.02),T*.8,.5*Math.pow(.55,g));_>=3&&a(i,"sine",90,38,S,.5,.55)},grab(_){const S=e.currentTime,M=10+Math.min(14,_)*1;a(i,"triangle",gt(M),gt(M+7),S,.11,.34),a(i,"square",gt(M+12),gt(M+12),S+.045,.07,.08),l(2400,900,1.4,S,.07,.16)},play(_){const S=e.currentTime;if(_==="scream")for(let M=0;M<2;M+=1){const T=520+Math.random()*420;a(i,"sawtooth",T,T*1.55,S+.06+M*.05,.16,.07),a(i,"triangle",T*1.55,T*.75,S+.2+M*.05,.38,.15)}else if(_==="empty")a(i,"triangle",240,170,S+.18,.14,.16);else if(_==="whistle")for(const M of[0,.2])a(i,"square",2150,2280,S+M,.15,.055),a(i,"square",2225,2330,S+M,.15,.055);else if(_==="windup")a(i,"square",330,660,S,.3,.1);else if(_==="swipe")l(500,2600,1.1,S,.2,.5),a(i,"sine",150,60,S+.1,.14,.45);else if(_==="hit")a(i,"sine",260,60,S,.22,.8),l(1500,300,.8,S,.16,.5),u(S+.05,430,.2,.5);else if(_==="bagged")a(i,"sine",200,45,S,.3,.8),[6,5,4,3].forEach((M,T)=>{a(i,"sawtooth",gt(M-12),gt(M-12)*(T===3?.86:.98),S+.18+T*.27,T===3?.75:.25,.2,.03)});else if(_==="hike")[0,4,7,12].forEach((M,T)=>{a(i,"sawtooth",gt(M),gt(M),S+T*.07,T===3?.55:.12,.16,.01),a(i,"square",gt(M-12),gt(M-12),S+T*.07,T===3?.55:.12,.08,.01)}),l(9e3,5e3,.6,S+.21,.7,.28);else if(_==="land")a(i,"sine",140,40,S,.3,.7),l(800,200,.7,S,.25,.4);else if(_==="rank")[12,16,19,24].forEach((M,T)=>a(i,"triangle",gt(M),gt(M),S+T*.06,.18,.2));else if(_==="splash")l(1800,400,.9,S,.35,.55),a(i,"sine",320,90,S,.18,.4),a(i,"sine",700,1400,S+.12,.08,.12);else if(_==="streak")[0,7,12,19].forEach((M,T)=>a(i,"square",gt(M+12),gt(M+12),S+T*.05,.1,.09)),l(7e3,9e3,.8,S+.15,.3,.16);else if(_==="siren")for(let M=0;M<3;M+=1)a(i,"square",880,660,S+M*.26,.24,.08),a(i,"sawtooth",440,330,S+M*.26,.24,.07);else _==="tick"?a(i,"square",1250,1250,S,.045,.12):_==="win"?([3,7,10,15,10,15].forEach((M,T)=>{a(i,"sawtooth",gt(M),gt(M),S+T*.12,T===5?.7:.14,.15,.012),a(i,"square",gt(M-12),gt(M-12),S+T*.12,T===5?.7:.14,.09,.012)}),u(S+.95,320,.4,.55)):a(i,"sine",gt(15),gt(22),S,.12,.09)},step(_,S){const M=e.currentTime;if(S){l(900,500,1.2,M,.12,.22);return}const T=(170+Math.random()*40)*Math.pow(.85,_);a(i,"sine",T,T*.45,M,.07,.3),l(2600,1200,1.5,M,.04,.12)},update(_,S,M){if(e.state==="running"){if(r.gain.setTargetAtTime(S?.62:0,e.currentTime,S?.05:.2),x.gain.setTargetAtTime(S?.55:.9,e.currentTime,.4),S){const T=60/(232+M*84);for(d<e.currentTime-.2&&(d=e.currentTime+.05,w=0);d<e.currentTime+.12;)m(d,T),d+=T}if(c-=_,c<=0){c=1.2+Math.random()*3;const T=2300+Math.random()*1500;for(let g=0;g<2+Math.random()*3;g+=1)a(i,"sine",T,T*(1.15+Math.random()*.2),e.currentTime+g*.11,.08,.035)}}}}}const uR={count:22,color:16777215,speed:4.5,lift:5,size:.2,life:1.5,fall:5},nf={count:7,color:15778426,speed:2.4,lift:3,size:.1,life:.5,fall:12},F0={count:2,color:15128238,speed:.7,lift:1,size:.15,life:.4,fall:1},O0={count:3,color:14677759,speed:1.6,lift:2.6,size:.13,life:.45,fall:9},Tl={count:26,color:16760906,speed:6,lift:7,size:.18,life:1.4,fall:7},cR={count:14,color:15128238,speed:4,lift:2,size:.22,life:.6,fall:4},Ei={honk:16773544,grab:16760906,hit:16726832,hike:16771522},k0=12;class fR{constructor(e,n,i){this.density=i,this.rings=[],this.bits=[],this.nextBit=0,this.nextRing=0,this.place=new Ut,this.tint=new We,this.glare=0,this.most=n;const r=new Ju(.86,1,56).rotateX(-Math.PI/2);for(let s=0;s<k0;s+=1){const o=new Mt(r,new fs({color:16774072,transparent:!0,opacity:0,depthWrite:!1}));o.visible=!1,e.add(o),this.rings.push({mesh:o,age:1,reach:1})}this.mesh=new ap(new hp(1,0).scale(1,.25,.55),new fs({color:16777215}),n),this.mesh.frustumCulled=!1;for(let s=0;s<n;s+=1)this.bits.push({x:0,y:-9,z:0,vx:0,vy:0,vz:0,size:0,age:1,life:1,fall:0,spin:0}),this.mesh.setColorAt(s,this.tint);e.add(this.mesh),this.light=new u1(Ei.honk,0,16,1.4),e.add(this.light)}flash(e,n,i,r,s){s<this.glare*.6||(this.glare=s,this.light.color.set(r),this.light.position.set(e,n,i))}honk(e,n,i,r=3){for(let s=0;s<Math.min(r,k0);s+=1){const o=this.rings[this.nextRing];this.nextRing=(this.nextRing+1)%this.rings.length,o.age=-s*(.48/r),o.reach=i,o.mesh.position.set(e,.12+s*.02,n)}}burst(e,n,i,r){this.tint.set(r.color);const s=Math.max(1,Math.round(r.count*this.density()));for(let o=0;o<s;o+=1){const a=Math.random()*Math.PI*2,l=r.speed*(.4+Math.random()*.8),u=this.bits[this.nextBit];u.x=e,u.y=n,u.z=i,u.vx=Math.sin(a)*l,u.vz=Math.cos(a)*l,u.vy=r.lift*(.4+Math.random()*.8),u.size=r.size*(.7+Math.random()*.7),u.age=0,u.life=r.life*(.7+Math.random()*.6),u.fall=r.fall,u.spin=(Math.random()-.5)*14,this.mesh.setColorAt(this.nextBit,this.tint),this.nextBit=(this.nextBit+1)%this.most}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}clear(){this.glare=0,this.light.intensity=0;for(const e of this.rings)e.age=1;for(const e of this.bits)e.age=e.life}update(e){this.glare*=Math.exp(-e*7),this.light.intensity=this.glare;for(const i of this.rings){if(i.age=Math.min(1,i.age+e*2.6),i.mesh.visible=i.age>0&&i.age<1,!i.mesh.visible)continue;const r=1-(1-i.age)*(1-i.age);i.mesh.scale.setScalar(.5+r*(i.reach-.5)),i.mesh.material.opacity=(1-i.age)*.75}const n=Math.exp(-e*1.6);this.bits.forEach((i,r)=>{i.age+=e;const s=Math.max(0,1-i.age/i.life);s>0&&(i.vy-=i.fall*e,i.vx*=n,i.vz*=n,i.x+=i.vx*e,i.y=Math.max(.06,i.y+i.vy*e),i.z+=i.vz*e),this.place.position.set(i.x,i.y,i.z),this.place.rotation.set(i.age*i.spin,i.age*i.spin*.7,r),this.place.scale.setScalar(s>0?i.size*Math.min(1,s*2.5):0),this.place.updateMatrix(),this.mesh.setMatrixAt(r,this.place.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0}}function dR(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},o={},a=t[0].morphTargetsRelative,l=new Cn;l.morphTargetsRelative=a;let u=0;for(let f=0;f<t.length;++f){const p=t[f];let h=0,x=0;if(n!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const v in p.attributes){if(!i.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;s[v]===void 0&&(s[v]=[]),s[v].push(p.attributes[v]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const v in p.morphAttributes){if(!r.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[v].length!==t[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;o[v]===void 0&&(o[v]=[]),o[v].push(p.morphAttributes[v]),x++}if(x!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let v;if(n)v=p.index.count;else if(p.attributes.position!==void 0)v=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,v,f),u+=v}}if(n){let f=0;const p=[];for(let h=0;h<t.length;++h){const x=t[h].index;for(let v=0;v<x.count;++v)p.push(x.getX(v)+f);f+=t[h].attributes.position.count}l.setIndex(p)}for(const f in s){const p=z0(s[f]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,p)}for(const f in o){const p=o[f][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<p;++h){const x=[];for(let w=0;w<o[f].length;++w)x.push(o[f][w][h]);const v=z0(x);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(v)}}}return l}function z0(t){let e,n,i,r=-1,s=0;for(let u=0;u<t.length;++u){const f=t[u];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=f.itemSize),n!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*n}const o=new e(s),a=new Ni(o,n,i);let l=0;for(let u=0;u<t.length;++u){const f=t[u];if(f.isInterleavedBufferAttribute){const p=l/n;for(let h=0,x=f.count;h<x;h++)for(let v=0;v<n;v++){const w=f.getComponent(h,v);a.setComponent(h+p,v,w)}}else o.set(f.array,l);l+=f.count*n}return r!==void 0&&(a.gpuType=r),a}function ge(t,e,n=[0,0,0],i=[0,0,0],r=[1,1,1]){const s=t.index?t.toNonIndexed():t.clone();t.dispose(),s.deleteAttribute("uv"),s.applyMatrix4(new xt().compose(new W(n[0],n[1],n[2]),new gs().setFromEuler(new rr(i[0],i[1],i[2])),new W(r[0],r[1],r[2])));const o=new We(e),a=s.getAttribute("position").count,l=new Float32Array(a*3);for(let u=0;u<a;u+=1)l[u*3]=o.r,l[u*3+1]=o.g,l[u*3+2]=o.b;return s.setAttribute("color",new Ni(l,3)),s}function Ua(t){const e=dR(t);for(const n of t)n.dispose();return e}const ut=(t,e=14)=>new Qu(t,e,Math.max(6,Math.floor(e*.7))),wn=(t,e,n)=>new vs(t,e,n),Lt=(t,e,n,i=10)=>new Zu(t,e,n,i),qi=(t,e,n=10)=>new fp(t,e,n),Qr=(t,e)=>new cp(t,e,4,12),xo=new op(new Uint8Array([120,175,225,255]),4,1,Ku);xo.minFilter=Xt;xo.magFilter=Xt;xo.needsUpdate=!0;const Ci=new ns({vertexColors:!0,gradientMap:xo}),Wr=new ns({vertexColors:!0,gradientMap:xo,emissive:3816e3});function Qd(t){return new ns({color:t,gradientMap:xo})}function Pn(t,e=Ci){const n=new Mt(Ua(t),e);return n.castShadow=!0,n.receiveShadow=!0,n}const is=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i));function jd(t,e,n,i){const r=Math.atan2(Math.sin(e-t),Math.cos(e-t));return t+r*(1-Math.exp(-n*i))}const Ns=45,Fo=3,Wn=18,Al={x:0,z:7.6},Yo={speed:7.2,grip:11,radius:.55,reach:1.25},hR={cooldown:.42},Jt={radius:.5,wait:1.1,slow:.7,fast:.92,windupPace:.75,lead:1.2,grip:2.8,wade:.5,swingAt:2.1,hitWithin:2.2,windup:.58,swing:.2,recover:1.6},pR=3,B0=7,Ct=[{at:0,caption:"TAX SEASON!",detail:"Honk. Grab. Repeat.",goose:1.25,range:4.9,each:2,restock:6.5,net:1,picnics:7,glow:0},{at:9,caption:"TAX HIKE!",detail:"Bigger goose. Bigger lunches.",goose:1.6,range:6.2,each:3,restock:5,net:1.12,picnics:7,glow:.25},{at:18,caption:"PICNIC RUSH!",detail:"More taxpayers incoming",goose:1.95,range:7.4,each:3,restock:4,net:1.24,picnics:11,glow:.5},{at:27,caption:"MEGA HONK!",detail:"Hear it from space",goose:2.35,range:9,each:4,restock:3.2,net:1.36,picnics:11,glow:.75},{at:36,caption:"TOTAL GOOSE TAX!",detail:"Everything is taxable",goose:2.85,range:11,each:5,restock:2.4,net:1.5,picnics:11,glow:1}];function mR(t){let e=0;return Ct.forEach((n,i)=>{t>=n.at&&(e=i)}),e}const Ie={grass:3106089,grassDark:2710052,path:13215077,hedge:2911029,leaf:3836476,leafLight:5743944,trunk:8014891,water:4171734,sky:10476789,white:16775920,beak:16747039,black:1907234,tie:14233391,bread:15778426,crust:12088110,ham:16748448,lettuce:7130943,cheese:16764723,keeper:2051705,brass:16763196,net:16052192,danger:16726832},Xi={accent:"#ffc04a",ink:"#fff6dc",surface:"#12301f"},cx="#ff6a5c",Rl=[{from:0,title:"Gosling"},{from:6,title:"Crumb Inspector"},{from:14,title:"Junior Honker"},{from:25,title:"Bread Bailiff"},{from:40,title:"Sandwich Auditor"},{from:58,title:"Chief of Beak Staff"},{from:80,title:"Tax Authority"}];function Cl(t){let e=0;Rl.forEach((i,r)=>{t>=i.from&&(e=r)});const n=e+1<Rl.length?Rl[e+1]:null;return{title:Rl[e].title,next:n?n.title:"",missing:n?n.from-t:0}}const bl=.78,gR=1.25;function vR(){const t=new mn;t.name="goose",t.scale.setScalar(gR);const e=new mn;t.add(e),e.add(Pn([ge(ut(.5,18),Ie.white,[0,.68,0],[-.12,0,0],[.86,.78,1.22]),ge(qi(.24,.5,8),Ie.white,[0,.86,-.72],[-1.95,0,0],[1.2,1,.6]),ge(ut(.3,12),Ie.white,[0,.78,.4])],Wr));const n=m=>{const _=Pn([ge(ut(.4,12),15328472,[m*.05,-.14,-.12],[.25,0,0],[.24,.62,1.15]),ge(qi(.14,.4,6),13617336,[m*.05,-.12,-.6],[-1.7,0,0],[.6,1,1])],Wr);return _.position.set(m*.42,.86,.02),e.add(_),_},i=[n(1),n(-1)],r=new mn;r.position.set(0,.86,.44),r.rotation.x=.16,e.add(r);const s=Pn([ge(Lt(.12,.2,bl,12),Ie.white,[0,bl/2,0]),ge(wn(.13,.1,.07),Ie.tie,[0,.4,.17]),ge(qi(.1,.42,4),Ie.tie,[0,.16,.24],[Math.PI-.1,.78,0]),ge(new vo(.165,.03,6,16),Ie.tie,[0,.42,0],[Math.PI/2,0,0])],Wr);r.add(s);const o=new mn;o.position.y=bl,r.add(o),o.add(Pn([ge(ut(.2,14),Ie.white,[0,.08,.03],[0,0,0],[.95,.95,1.15]),ge(ut(.045,8),Ie.black,[.155,.12,.13]),ge(ut(.045,8),Ie.black,[-.155,.12,.13]),ge(wn(.035,.035,.17),Ie.black,[.165,.185,.13],[.45,0,0]),ge(wn(.035,.035,.17),Ie.black,[-.165,.185,.13],[.45,0,0]),ge(Lt(.29,.29,.035,18),Ie.black,[0,.24,-.01],[-.08,0,0]),ge(ut(.19,14),Ie.black,[0,.27,-.02],[0,0,0],[1,1.05,1]),ge(Lt(.196,.196,.05,16),Ie.tie,[0,.285,-.015],[-.08,0,0])],Wr));const a=Pn([ge(qi(.1,.36,8),Ie.beak,[0,0,.18],[Math.PI/2,0,0],[1.15,1,.55])],Wr);a.position.set(0,.07,.2),o.add(a);const l=Pn([ge(qi(.085,.3,8),14707216,[0,0,.15],[Math.PI/2,0,0],[1.15,1,.4])],Wr);l.position.set(0,.03,.19),o.add(l);const u=new Ut;u.position.set(0,.07,.55),o.add(u);const f=m=>{const _=Pn([ge(Lt(.045,.045,.36,7),Ie.beak,[0,-.17,0]),ge(Lt(.2,.2,.05,3),Ie.beak,[0,-.35,.1],[0,Math.PI,0])],Wr);return _.position.set(m*.2,.38,0),e.add(_),_},p=[f(1),f(-1)],h=new Ut;h.position.set(0,1.07,-.12),e.add(h);let x=0,v=0,w=0,d=0,c=0;return{group:t,back:h,beak:u,honk(){w=1},gulp(){c=1},update(m,_){x+=m,v+=m*(5+_.pace*13)*(_.pace>.05?1:0),w=Math.max(0,w-m*3),c=Math.max(0,c-m*5);const S=Math.sin(c*Math.PI);e.scale.set(1+S*.14,1-S*.12,1+S*.14);const M=w>0?Math.sin(Math.min(1,w*1.6)*Math.PI*.5):0,T=Math.sin(v),g=_.caught?Math.sin(x*24):0;d=is(d,_.swimming?-.34:0,10,m),e.position.y=d+Math.abs(T)*.07*_.pace+(_.swimming?Math.sin(x*5)*.03:0),e.rotation.z=T*.17*_.pace+g*.12,e.rotation.x=_.pace*.08-M*.16,p[0].rotation.x=T*.85*_.pace+g,p[1].rotation.x=-T*.85*_.pace-g;const y=M*1.25+(_.caught?.7+g*.4:0);i[0].rotation.z=y+Math.sin(x*40)*.2*M,i[1].rotation.z=-y-Math.sin(x*40)*.2*M;const C=1+M*.42+Math.sin(x*2.6)*.02;s.scale.set(1-M*.12,C,1-M*.12),o.position.y=bl*C,o.scale.setScalar(1+M*.28),r.rotation.x=.16+M*.42+Math.sin(v*2)*.09*_.pace,o.rotation.x=-r.rotation.x+.05-M*.12,a.rotation.x=-M*.35,l.rotation.x=.04+M*.75}}}function fx(t,e){const n=new Mt(Ua([ge(new vo(t,.05,6,22),Ie.brass,[0,0,0],[Math.PI/2,0,0])]),Ci);n.castShadow=!0;const i=new Qu(t,14,7,0,Math.PI*2,0,Math.PI/2).scale(1,e/t,1),r=new Mt(i,new fs({color:Ie.net,wireframe:!0,transparent:!0,opacity:.85}));return{hoop:n,mesh:r}}function _R(t){const e=new mn;e.name="keeper";const n=new mn;e.add(n);const i=15905932;n.add(Pn([ge(Qr(.44,.62),Ie.keeper,[0,1.32,0],[0,0,0],[1.05,1,.95]),ge(Lt(.475,.475,.1,16),Ie.black,[0,1.02,0]),ge(wn(.16,.12,.06),Ie.brass,[0,1.02,.46]),ge(ut(.045,6),Ie.brass,[0,1.32,.42]),ge(ut(.045,6),Ie.brass,[0,1.55,.41]),ge(ut(.33,14),i,[0,2.2,0]),ge(ut(.09,8),15043178,[0,2.18,.34]),ge(ut(.045,6),Ie.black,[.12,2.28,.29]),ge(ut(.045,6),Ie.black,[-.12,2.28,.29]),ge(wn(.17,.045,.05),5911064,[.13,2.37,.3],[0,0,.35]),ge(wn(.17,.045,.05),5911064,[-.13,2.37,.3],[0,0,-.35]),ge(qi(.09,.34,6),5911064,[.16,2.06,.31],[0,0,-1.85]),ge(qi(.09,.34,6),5911064,[-.16,2.06,.31],[0,0,1.85]),ge(Lt(.37,.33,.2,16),Ie.keeper,[0,2.5,0]),ge(Lt(.4,.4,.05,16),Ie.black,[0,2.42,0]),ge(wn(.5,.04,.26),Ie.black,[0,2.42,.36],[.2,0,0]),ge(ut(.06,6),Ie.brass,[0,2.52,.36])]));const r=g=>{const y=Pn([ge(Lt(.17,.15,.62,9),2764602,[0,-.32,0]),ge(wn(.27,.26,.46),4033098,[0,-.7,.08])]);return y.position.set(g*.22,.86,0),e.add(y),y},s=[r(1),r(-1)],o=new mn;o.position.set(0,1.72,.1),n.add(o),o.add(Pn([ge(Qr(.12,.5),Ie.keeper,[.34,-.02,.32],[Math.PI/2,0,-.5]),ge(Qr(.12,.5),Ie.keeper,[-.34,-.02,.32],[Math.PI/2,0,.5]),ge(ut(.14,8),i,[.14,0,.68]),ge(ut(.14,8),i,[-.14,0,.62]),ge(Lt(.045,.045,1.9,7),11036730,[0,0,1.2],[Math.PI/2,0,0])]));const a=fx(.62,.8),l=new mn;l.position.set(0,0,2.7),l.add(a.hoop,a.mesh),o.add(l);const u=new Mt(new co(1,32).rotateX(-Math.PI/2),new fs({color:Ie.danger,transparent:!0,opacity:0,depthWrite:!1}));u.position.y=.09,t.add(e,u);let f=0,p=0,h=0,x=0,v=0,w="wait",d=Jt.wait,c=0,m=-.9,_=1,S=1,M=7.2;return{group:e,get x(){return f},get z(){return p},get speed(){return Math.hypot(h,x)},get mood(){return w},reaches:(g,y)=>{const C=g-f,R=y-p,L=Math.hypot(C,R);return L<Jt.hitWithin*_&&(L<.9*_||(C*Math.sin(v)+R*Math.cos(v))/L>.35)},gloat(){w="gloat",h=0,x=0},giveUp(){w="recover",d=1/0},setNet(g){_=g},setPace(g){M=g},reset(g,y){_=1,S=1,f=g,p=y,h=0,x=0,w="wait",d=Jt.wait,m=-.9,v=Math.atan2(-g,-y)},update(g,y,C,R,L,D){let I=null;d-=g;const P=C.x-f,k=C.z-p,Z=Math.hypot(P,k)||1;let G=0,H=0;if(w==="wait"&&d<=0&&(w="chase",I="spotted"),w==="chase"||w==="windup"){const de=Math.min(Jt.lead,Z/Math.max(1,M*Jt.fast));let he=P+C.vx*de,oe=k+C.vz*de;const fe=Math.hypot(he,oe)||1;he/=fe,oe/=fe;for(const Pe of L){const Xe=Pe.x-f,ze=Pe.z-p,Fe=Math.hypot(Xe,ze)||1,vt=Fe-Pe.r-Jt.radius;if(vt>1.1||Fe>Z||(Xe*he+ze*oe)/Fe<.2)continue;const mt=Xe*oe-ze*he>0?1:-1,Ye=(1-Math.max(0,vt)/1.1)*1.3*mt,ot=-ze/Fe,Gt=Xe/Fe;he+=ot*Ye,oe+=Gt*Ye}const be=Math.hypot(he,oe)||1,it=M*(Jt.slow+(Jt.fast-Jt.slow)*R)*(D?Jt.wade:1)*(w==="windup"?Jt.windupPace:1);G=he/be*it,H=oe/be*it,v=jd(v,Math.atan2(P,k),w==="windup"?3:8,g)}w==="chase"&&Z<Jt.swingAt*_?(w="windup",d=Jt.windup,I="windup"):w==="windup"&&d<=0?(w="swing",d=Jt.swing,I="strike"):w==="swing"&&d<=0?(w="recover",d=Jt.recover):w==="recover"&&d<=0&&(w="chase");const z=1-Math.exp(-g*(w==="chase"?Jt.grip:8));h+=(G-h)*z,x+=(H-x)*z,f+=h*g,p+=x*g;for(const de of L){const he=f-de.x,oe=p-de.z,fe=Math.hypot(he,oe)||.001,be=de.r+Jt.radius;fe<be&&(f=de.x+he/fe*be,p=de.z+oe/fe*be)}f=Math.max(-Wn,Math.min(Wn,f)),p=Math.max(-Wn,Math.min(Wn,p));const Y=Math.hypot(h,x),ee=Math.min(1,Y/5);c+=g*(3+Y*2.1);const pe=Math.sin(c)*ee;e.position.set(f,D?-.42:0,p),e.rotation.y=v,s[0].rotation.x=pe*1.05,s[1].rotation.x=-pe*1.05,n.position.y=Math.abs(pe)*.12,n.rotation.z=pe*.1,n.rotation.x=ee*.16+(w==="recover"?.4:0)+(w==="windup"?-.22:0);const De=w==="windup"?-1.9:w==="swing"||w==="recover"?.5:w==="gloat"?-1.35+Math.sin(y*9)*.25:-.75+pe*.12;m=is(m,De,w==="swing"?26:13,g),o.rotation.x=m,w==="gloat"&&(n.position.y=Math.abs(Math.sin(y*9))*.16),S=is(S,_,6,g),l.scale.setScalar(S+Math.sin(y*18)*Math.max(0,_-S)*2),l.position.z=2.7+(S-1)*.9;const ie=w==="windup"?1-Math.max(0,d)/Jt.windup:0;return u.visible=w==="windup"||w==="swing",u.position.x=f+Math.sin(v)*1.5*_,u.position.z=p+Math.cos(v)*1.5*_,u.scale.setScalar((.7+ie*.6)*_),u.material.opacity=.3+ie*.4,I}}}const H0={large:1,medium:2,small:3},Oo={small:16,medium:24,large:44},xR=72,SR=48,MR=1.9,rf={plain:Xi.ink,accent:Xi.accent,danger:cx},sf="ui-sans-serif, system-ui, -apple-system, sans-serif",G0=10;class yR{constructor(e){this.hud=e,this.shouts=[],this.banners=[],this.rim=0,this.spot=new W,this.ctx=e.canvas.getContext("2d")}shout(e,n,i,r,s,o,a=.9,l="",u=!1){l&&(this.shouts=this.shouts.filter(f=>f.kind!==l)),this.shouts.length>10&&this.shouts.shift(),this.shouts.push({x:n,y:i,z:r,text:e,tone:s,size:o,age:0,life:a,tilt:(Math.random()-.5)*.22,kind:l,inView:u})}banner(e,n,i){this.banners=[{text:e,detail:n,tone:i,age:0,life:MR}]}hurt(){this.rim=1}clear(){this.shouts=[],this.banners=[],this.rim=0,this.wipe()}wipe(){var e;(e=this.ctx)==null||e.clearRect(0,0,this.hud.canvas.width,this.hud.canvas.height)}project(e,n,i,r,s){this.spot.set(i,r,s).project(e);const o=this.spot.z<1;return this.spot.x=(this.spot.x*.5+.5)*n.width,this.spot.y=(.5-this.spot.y*.5)*n.height,o}place(e,n,i,r,s,o,a){const{free:l}=n;e.font=`900 ${Math.round(o)}px ${sf}`;const u=e.measureText(i).width,f=l.right-l.left-G0*2,p=Math.min(1,f/Math.max(1,u)),h=u/2*p+o*.3,x=o*.62*p+Math.abs(a)*h;if(l.bottom-l.top<x*2||f<40)return null;const v=Math.max(l.left+h,Math.min(l.right-h,r)),w=Math.max(l.top+x,Math.min(l.bottom-x,s));return{cx:v,cy:w,halfW:h,halfH:x,fit:p,size:o,text:i,tilt:a}}paint(e,n,i){e.save(),e.font=`900 ${Math.round(n.size)}px ${sf}`,e.translate(n.cx,n.cy),e.rotate(n.tilt),e.scale(n.fit,n.fit),e.lineWidth=Math.max(4,n.size*.2),e.strokeStyle=Xi.surface,e.strokeText(n.text,0,0),e.fillStyle=i,e.fillText(n.text,0,0),e.restore()}claim(e,n){const i={l:n.cx-n.halfW,t:n.cy-n.halfH,r:n.cx+n.halfW,b:n.cy+n.halfH};for(const r of e)if(i.l<r.r&&i.r>r.l&&i.t<r.b&&i.b>r.t)return!1;return e.push(i),!0}write(e,n,i,r,s,o,a,l,u){const f=this.place(e,n,r,s,o,a,u);return!f||!this.claim(i,f)?!1:(this.paint(e,f,l),!0)}point(e,n,i,r,s){const{free:o}=i,a=this.project(n,i,s.x,s.y,s.z),l=34,u=o.left+l,f=o.right-l,p=o.top+l,h=o.bottom-l;if(f<=u||h<=p||a&&this.spot.x>0&&this.spot.x<i.width&&this.spot.y>0&&this.spot.y<i.height)return;const x=(u+f)/2,v=(p+h)/2,w=(this.spot.x-x)*(a?1:-1),d=(this.spot.y-v)*(a?1:-1),c=Math.min((f-u)/2/Math.max(1,Math.abs(w)),(h-p)/2/Math.max(1,Math.abs(d))),m=x+w*c,_=v+d*c,S=30;for(const M of r)if(m-S<M.r&&m+S>M.l&&_-S<M.b&&_+S>M.t)return;r.push({l:m-S,t:_-S,r:m+S,b:_+S}),e.save(),e.translate(m,_),e.save(),e.rotate(Math.atan2(d,w)),e.beginPath(),e.arc(0,0,17,.85,Math.PI*2-.85),e.lineTo(27,0),e.closePath(),e.fillStyle=rf[s.tone],e.strokeStyle=Xi.surface,e.lineWidth=6,e.stroke(),e.fill(),e.restore(),e.font=`900 ${Oo.medium}px ${sf}`,e.fillStyle=Xi.surface,s.label?e.fillText(s.label,0,1):(e.beginPath(),e.moveTo(0,-9),e.lineTo(11,8),e.lineTo(-11,8),e.closePath(),e.fill()),e.restore()}draw(e,n,i,r,s){const o=this.ctx;if(!o)return;this.wipe();const a=this.hud.layout(),l=a.shape==="wide"?1:.82;o.textAlign="center",o.textBaseline="middle",o.lineJoin="round",this.shouts=this.shouts.filter(v=>(v.age+=e,v.age<v.life)),this.banners=this.banners.filter(v=>(v.age+=e,v.age<v.life));const u=[],{free:f}=a,p=a.shape==="short";for(const v of this.banners){const w=v.age/v.life,d=s?1:w<.1?.4+w/.1*.75:Math.max(1,1.15-(w-.1)*1.5),c=(p?SR:xR*l)*d,m=p?f.top+c*.6+G0:f.top+Math.max(c*.8,(f.bottom-f.top)*.24);o.globalAlpha=Math.min(1,(1-w)*4);const _=(f.left+f.right)/2,S=this.place(o,a,v.text,_,m,c,s?0:-.04);if(!S)continue;this.claim(u,S),this.paint(o,S,rf[v.tone]);const M=v.detail?this.place(o,a,v.detail,_,0,Oo.medium*l,0):null;M&&(M.cy=Math.min(f.bottom-M.halfH,S.cy+S.halfH+M.halfH),this.claim(u,M)&&this.paint(o,M,Xi.ink))}o.globalAlpha=1,o.globalAlpha=this.banners.length>0?.35:1;for(const v of i)this.point(o,n,a,u,v);if(o.globalAlpha=1,r&&this.project(n,a,r.x,0,r.z)){const v=Oo.large*l*.8,w=this.spot.x,d=Math.max(f.top+v,Math.min(f.bottom-v*1.7,this.spot.y+v*1.7));this.write(o,a,u,r.text,w,d,v,Xi.accent,0)&&r.detail&&this.write(o,a,u,r.detail,w,d+v*.95,Oo.small*(l<1?.95:1),Xi.ink,0)}const h=this.shouts.filter(v=>!(this.banners.length>0&&v.size==="large")).sort((v,w)=>(v.tone==="danger"?0:H0[v.size])-(w.tone==="danger"?0:H0[w.size])||v.age-w.age),x=new Set;for(const v of h){const w=v.age/v.life;if(!this.project(n,a,v.x,v.y+w*1.1,v.z))continue;if(v.inView&&(this.spot.x<f.left||this.spot.x>f.right||this.spot.y<f.top||this.spot.y>f.bottom)){x.add(v);continue}const d=s?1:w<.14?.5+w/.14*.7:Math.max(1,1.2-(w-.14)*1.6);o.globalAlpha=Math.min(1,(1-w)*3.5),this.write(o,a,u,v.text,this.spot.x,this.spot.y,Oo[v.size]*l*d,rf[v.tone],s?0:v.tilt)||x.add(v)}if(o.globalAlpha=1,x.size>0&&(this.shouts=this.shouts.filter(v=>!x.has(v))),this.rim>.01&&!s){const v=a.width,w=a.height,d=Math.min(v,w)*.12,c=o.createLinearGradient(0,0,0,d);c.addColorStop(0,cx),c.addColorStop(1,"rgba(255, 106, 92, 0)"),o.globalAlpha=this.rim*.7;const m=[[0,0,0,v],[v,w,Math.PI,v],[0,w,-Math.PI/2,w],[v,0,Math.PI/2,w]];for(const[_,S,M,T]of m)o.save(),o.translate(_,S),o.rotate(M),o.fillStyle=c,o.fillRect(0,0,T,d),o.restore();o.globalAlpha=1}this.rim*=Math.exp(-e*4)}}const Qn={x:4.6,z:-4.6,r:3.5},V0=[[-13.6,11.8,1.1],[14.6,11,1],[-15.4,-12.4,1.15],[14.8,-13.6,1.1],[-15.6,2.4,.95],[15.8,-1.4,1],[5.6,-15.2,1],[10.8,15.8,.9]];function ER(t){const n=t.canvas2d(1024,1024),i=n.getContext("2d");if(i){const s=l=>`#${l.toString(16).padStart(6,"0")}`;for(let l=0;l<12;l+=1)i.fillStyle=s(l%2?Ie.grass:Ie.grassDark),i.fillRect(l*1024/12,0,1024/12+1,1024);i.lineCap="round",i.strokeStyle="#b99554";const a=l=>{i.lineWidth=l,i.beginPath(),i.moveTo(-20,1024*.62),i.bezierCurveTo(1024*.3,1024*.5,1024*.42,1024*.82,1024*.62,1024*.66),i.bezierCurveTo(1024*.8,1024*.52,1024*.86,1024*.5,1044,1024*.44),i.stroke()};a(66),i.strokeStyle=s(Ie.path),a(54);for(let l=0;l<1500;l+=1){const u=l%14===0;i.fillStyle=u?"#f4ecd2":l%2?"rgba(16, 52, 20, 0.35)":"rgba(150, 205, 95, 0.22)",i.beginPath(),i.arc(Math.random()*1024,Math.random()*1024,u?2:1.5,0,Math.PI*2),i.fill()}}const r=new up(n);return r.colorSpace=En,r.anisotropy=8,r}const wR="900 {size}px ui-sans-serif, system-ui, -apple-system, sans-serif",TR=16757611,W0=46,AR=26;function X0(t,e,n,i){const r=t.canvas2d(e,n),s=r.getContext("2d");s&&(s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",i(s,a=>wR.replace("{size}",String(Math.round(a)))));const o=new up(r);return o.colorSpace=En,o.anisotropy=8,o}function RR(){return Ua([ge(Lt(.24,.36,1.5,8),Ie.trunk,[0,.75,0]),ge(ut(1.25,12),Ie.leaf,[0,2.3,0]),ge(ut(.9,10),Ie.leafLight,[.55,3,.35]),ge(ut(.8,10),Ie.leaf,[-.7,2.9,-.3])])}function CR(t,e){e.background=new We(Ie.sky),e.fog=new sp(Ie.sky,38,85),e.add(new K_(15924223,8367714,1.7));const n=new Kd(16773327,2.5),i=t.quality==="high"?2048:1024;n.shadow.mapSize.set(i,i),n.shadow.camera.left=-17,n.shadow.camera.right=17,n.shadow.camera.top=17,n.shadow.camera.bottom=-17,n.shadow.camera.near=1,n.shadow.camera.far=60,n.shadow.bias=-6e-4,n.shadow.normalBias=.03,e.add(n,n.target);const r=new Mt(new ts(Wn*2+2,Wn*2+2).rotateX(-Math.PI/2),new ns({map:ER(t),gradientMap:Ci.gradientMap}));r.receiveShadow=!0,e.add(r);const s=new Mt(new co(110,40).rotateX(-Math.PI/2),Qd(Ie.grassDark));s.position.y=-.06,e.add(s);const o=new Mt(new co(Qn.r,40).rotateX(-Math.PI/2),Qd(Ie.water));o.position.set(Qn.x,.05,Qn.z),o.receiveShadow=!0,e.add(o);const a=new Mt(new Ju(.94,1,40).rotateX(-Math.PI/2),new fs({color:14218495,transparent:!0,opacity:.4}));a.position.set(Qn.x,.07,Qn.z),e.add(a);const l=[ge(new vo(Qn.r,.24,6,40),13153418,[0,0,0],[Math.PI/2,0,0],[1,1,.6])];for(let I=0;I<5;I+=1){const P=I*1.9+.4;l.push(ge(Lt(.42,.42,.04,9),4825156,[Math.cos(P)*2.5,.08,Math.sin(P)*2.5])),I%2===0&&l.push(ge(qi(.16,.24,6),16752326,[Math.cos(P)*2.5,.2,Math.sin(P)*2.5]))}const u=Pn(l);u.position.set(Qn.x,.03,Qn.z),e.add(u);const f=[],p=Wn+.9;for(let I=-Wn;I<=Wn;I+=1.8)for(const P of[-p,p]){const k=.86+Math.random()*.3;f.push(ge(ut(1.1,8),Math.random()<.5?Ie.hedge:3373116,[I,.45,P],[0,I,0],[1.05,k,.75])),f.push(ge(ut(1.1,8),Math.random()<.5?Ie.hedge:3373116,[P,.45,I],[0,I,0],[.75,k,1.05]))}const h=[[-9.6,1.2,.2],[13.4,2.2,-.35]];for(const[I,P,k]of h){const Z=(G,H,z)=>[I+G*Math.cos(k)+z*Math.sin(k),H,P-G*Math.sin(k)+z*Math.cos(k)];f.push(ge(wn(2.2,.1,.6),11036730,Z(0,.5,0),[0,k,0])),f.push(ge(wn(2.2,.45,.1),11036730,Z(0,.95,-.3),[-.12,k,0])),f.push(ge(wn(.12,.5,.5),3948616,Z(.85,.25,0),[0,k,0])),f.push(ge(wn(.12,.5,.5),3948616,Z(-.85,.25,0),[0,k,0]))}f.push(ge(Lt(.07,.07,1.9,6),Ie.trunk,[3,.95,6])),f.push(ge(Lt(.07,.07,1.9,6),Ie.trunk,[5,.95,6])),f.push(ge(wn(2.6,1.3,.1),Ie.tie,[4,1.7,6])),e.add(Pn(f));const x=X0(t,512,256,(I,P)=>{I.fillStyle="#f6eccb",I.fillRect(10,10,492,236),I.fillStyle="#1d1a22",I.font=P(104),I.fillText("GOOSE",256,82),I.fillText("TAX",256,178),I.fillStyle="#d92f2f",I.font=P(26),I.fillText("ALL LUNCHES TAXABLE",256,228)}),v=new Mt(new ts(2.5,1.2),new ns({map:x,gradientMap:Ci.gradientMap}));v.position.set(4,1.7,6.056),v.receiveShadow=!0,e.add(v);const w=X0(t,1024,220,(I,P)=>{I.font=P(178),I.lineWidth=16,I.strokeStyle="rgba(18, 48, 31, 0.45)",I.strokeText("GOOSE TAX",512,116),I.fillStyle="rgba(255, 250, 235, 0.92)",I.fillText("GOOSE TAX",512,116)}),d=new Mt(new ts(13,13*(220/1024)).rotateX(-Math.PI/2),new ns({map:w,gradientMap:Ci.gradientMap,transparent:!0,depthWrite:!1}));d.position.set(-.4,.03,.4),d.receiveShadow=!0,e.add(d);const c=new Ut,m=RR(),_=(I,P)=>{const k=new ap(m,Ci,I.length);return I.forEach(([Z,G,H],z)=>{c.position.set(Z,0,G),c.rotation.y=z*2.4,c.scale.setScalar(H),c.updateMatrix(),k.setMatrixAt(z,c.matrix)}),k.castShadow=P,k.receiveShadow=P,k.frustumCulled=!1,e.add(k),k};_(V0,!0);const S=W0,M=Math.ceil(S/2),T=_(Array.from({length:S},(I,P)=>{const Z=(P<M?P*2:(P-M)*2+1)/S*Math.PI*2+Math.random()*.08,G=34+Math.random()*14;return[Math.cos(Z)*G,Math.sin(Z)*G,1.6+Math.random()*1.1]}),!1),g=V0.map(([I,P,k])=>({x:I,z:P,r:.45*k})),y=[...g];for(const[I,P]of h)y.push({x:I,z:P,r:.95});y.push({x:3,z:6,r:.25},{x:4,z:6,r:.25},{x:5,z:6,r:.25});const C=new We(Ie.sky),R=new We(TR),L=new We(Ie.sky),D=e.fog;return{posts:y,trees:g,inPond:(I,P)=>Math.hypot(I-Qn.x,P-Qn.z)<Qn.r-.25,update(I,P,k,Z){const G=t.quality==="low";n.castShadow=!G,T.count=G?AR:W0,L.lerpColors(C,R,Z*.8),e.background=L,D&&D.color.copy(L),n.color.setRGB(1,.94-Z*.14,.81-Z*.3),n.target.position.set(P,0,k),n.position.set(P+9,22,k+8);const H=I*.35%1;a.scale.setScalar(.4+H*(Qn.r-.7)),a.material.opacity=(1-H)*.45}}}const bR=[[0,3.4,0],[-9.6,7,.5],[10.4,6.6,-.4],[-11,-5.4,.2],[-2.6,-10.8,-.3],[12,-7.4,.35],[-7.2,13.4,.1],[2.8,12.6,.2],[-4.6,-6.6,-.3],[7.8,-12,.4],[-9.6,-14.2,.1]],PR=14,LR=.7,Y0=[16740185,4030171,16763196,9134033,1616281,16748472,15921906],q0=[3875862,14260794,1907234,11027754,13617600],$0=[16173472,13208154,9067066,16768192],K0=["MY LUNCH!","NOT AGAIN!","TAKE IT!","IT HAS A HAT!","I PAID LAST WEEK!","WHY A GOOSE?","AAAAH!","THE CRUSTS TOO?"];function NR(t,e){const n=t.canvas2d(128,128),i=n.getContext("2d");if(i){i.fillStyle="#fff8ea",i.fillRect(0,0,128,128),i.fillStyle=e,i.globalAlpha=.55;for(let s=0;s<4;s+=1)i.fillRect(s*32,0,16,128),i.fillRect(0,s*32,128,16)}const r=new up(n);return r.colorSpace=En,r}function IR(t,e,n){const i=["#d8342c","#2f6fd0","#2f8f4a"].map(d=>new ns({map:NR(t,d),gradientMap:Ci.gradientMap})),r=new vs(3.3,.06,2.7),s=(d,c)=>Ua([ge(Qr(.09,.3),d,[0,-.2,0]),ge(ut(.1,8),c,[0,-.46,0])]),o=ut(.075,8),a=Qd(5903392),l=qi(.26,.5,4).rotateX(Math.PI),u=new fs({color:Ie.brass}),f=(d,c,m,_,S)=>{const M=Y0[d%Y0.length],T=$0[d*3%$0.length],g=q0[d*2%q0.length],y=d%2?3756142:7166536,C=[ge(Qr(.27,.42),M,[0,.5,0]),ge(Qr(.12,.5),y,[.17,.16,.36],[Math.PI/2,0,-.2]),ge(Qr(.12,.5),y,[-.17,.16,.36],[Math.PI/2,0,.2]),ge(ut(.27,14),T,[0,1.18,0]),ge(ut(.04,6),Ie.black,[.1,1.23,.245]),ge(ut(.04,6),Ie.black,[-.1,1.23,.245]),ge(ut(.285,12),g,[0,1.25,-.05],[0,0,0],[1,.9,.95])];d%3===0?(C.push(ge(Lt(.46,.46,.04,16),15783308,[0,1.38,0])),C.push(ge(Lt(.22,.27,.2,14),15783308,[0,1.48,0]))):d%3===1&&C.push(ge(ut(.15,8),g,[0,1.56,-.08]));const R=new mn;R.add(Pn(C));const L=P=>{const k=new Mt(s(M,T),Ci);return k.position.set(P*.3,.82,0),k.castShadow=!0,R.add(k),k},D=new Mt(o,a);D.position.set(0,1.08,.24),R.add(D);const I=new Mt(n,Ci);return I.position.set(0,.86,.5),I.scale.setScalar(.8),I.castShadow=!0,R.add(I),R.position.set(c,.03,m),R.rotation.y=_,e.add(R),S.push({x:c,z:m,r:.42}),{group:R,arms:[L(1),L(-1)],mouth:D,lunch:I,x:c,z:m,facing:_,fright:0,phase:d*1.7,hands:0}},p=bR.map(([d,c,m],_)=>{const S=new Mt(r,i[_%i.length]);S.position.set(d,.03,c),S.rotation.y=m,S.receiveShadow=!0,e.add(S);const M=Pn([ge(wn(.72,.4,.48),12156991,[0,.26,0]),ge(wn(.78,.07,.54),9395240,[0,.47,0]),ge(new vo(.28,.035,6,14,Math.PI),9395240,[0,.47,0]),ge(Lt(.24,.2,.04,14),Ie.white,[.72,.09,.4]),ge(ut(.11,8),Ie.tie,[.72,.18,.4]),ge(Lt(.07,.07,.36,8),4168298,[-.62,.24,.46])]);M.position.set(d,.03,c),M.rotation.y=m,e.add(M);const T=[],g=[1,-1].map((R,L)=>f(_*2+L,d+Math.cos(m)*R*1.2,c-Math.sin(m)*R*1.2,m-R*Math.PI/2+R*.45,T)),y=new Mt(l,u);y.position.set(d,2.6,c),e.add(y);const C=[S,M,...g.map(R=>R.group)];return{x:d,z:c,restock:0,people:g,marker:y,open:!0,fall:0,parts:C,posts:T}}),h=d=>{const c=d.fall*d.fall*PR;for(const m of d.parts)m.visible=d.open,m.position.y=.03+c;d.marker.visible=d.open&&d.fall<=0&&d.restock<=0},x=[],v=[];let w=0;return{posts(){const d=[];for(const c of p)c.open&&d.push(...c.posts);return d},list:p,refilled:v,reset(d){p.forEach((c,m)=>{c.restock=0,c.open=m<d,c.fall=0;for(const _ of c.people)_.fright=0,_.hands=0;h(c)})},open(d){const c=[];return p.forEach((m,_)=>{_>=d||m.open||(m.open=!0,m.fall=1,m.restock=0,c.push(m),h(m))}),c},honk(d,c,m,_,S,M){const T={people:0,picnics:[]};for(const g of p){if(!g.open||g.fall>0||g.people.filter(R=>Math.hypot(R.x-d,R.z-c)<m).length===0)continue;const C=g.restock<=0;for(const R of g.people)R.fright=1;if(C){g.restock=S,T.picnics.push(g);for(const R of g.people){T.people+=1;const L=Math.atan2(R.x-g.x,R.z-g.z);for(let D=0;D<_;D+=1){const I=D%2===0?1:-1;M(R.x,1.3,R.z,L+I*(.35+Math.random()*.6+D*.12))}}}}return T},nearest(d,c){let m=null,_=1/0;for(const S of p){const M=Math.hypot(S.x-d,S.z-c);S.open&&S.fall<=0&&S.restock<=0&&M<_&&(_=M,m=S)}return m},cry(){return w+=1,K0[w%K0.length]},update(d,c,m,_,S){x.length=0,v.length=0;for(const M of p){if(!M.open||M.fall>0&&(M.fall=Math.max(0,M.fall-d/LR),M.fall<=0&&x.push(M),h(M),M.fall>0))continue;const T=M.restock>0;M.restock=Math.max(0,M.restock-d);const g=M.restock<=0;if(T&&g){for(const y of M.people)y.hands=0;v.push(M)}M.marker.visible=g,M.marker.position.y=2.55+Math.sin(c*5+M.x)*.16,M.marker.rotation.y=c*2;for(const y of M.people){y.fright=Math.max(0,y.fright-d*.55),y.hands=is(y.hands,g?1:0,9,d);const C=y.fright>.25?1:y.fright*4,R=Math.sin(c*34+y.phase)*C;y.group.position.y=.03+(y.fright>.62?Math.sin((1-y.fright)/.38*Math.PI)*.75*S:0),y.group.rotation.z=R*.07;const L=Math.atan2(m-y.x,_-y.z);y.group.rotation.y=y.facing+Math.atan2(Math.sin(L-y.facing),Math.cos(L-y.facing))*C*.6;const D=-.35-y.hands*.95+Math.sin(c*2+y.phase)*.06,I=D+(-2.9-D)*C+R*.35;y.arms[0].rotation.set(I,0,C*.35-y.hands*.4*(1-C)),y.arms[1].rotation.set(I,0,-C*.35+y.hands*.4*(1-C)),y.mouth.scale.set(.8+C,.35+C*1.7,.6),y.lunch.visible=g,y.lunch.scale.setScalar(.8*y.hands),y.lunch.rotation.y=y.phase}}return x}}}const of=320,DR=110,Pl=20,UR=.17;function FR(){return Ua([ge(Lt(.4,.4,.07,3),Ie.bread,[0,.085,0]),ge(Lt(.43,.43,.025,3),Ie.lettuce,[0,.04,0]),ge(Lt(.41,.41,.03,3),Ie.ham,[0,.01,0]),ge(Lt(.42,.42,.025,3),Ie.cheese,[0,-.02,0]),ge(Lt(.4,.4,.07,3),Ie.crust,[0,-.07,0]),ge(ut(.05,6),Ie.tie,[0,.14,0])])}class OR{constructor(e){this.loose=[],this.pile=[],this.leanX=0,this.leanZ=0,this.lastX=0,this.lastZ=0,this.place=new Ut,this.base=new W,this.mesh=new ap(e,Ci,of),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=0}get carried(){return this.pile.length}get lying(){return this.loose.length}clear(){this.loose=[],this.pile=[],this.leanX=0,this.leanZ=0}toss(e,n,i,r,s){this.loose.length+this.pile.length>=of||this.loose.push({x:e,y:n,z:i,vx:Math.sin(r)*s,vy:6+Math.random()*1.6,vz:Math.cos(r)*s,spin:5+Math.random()*7,turn:Math.random()*6,age:0,down:!1})}spill(e,n,i){const r=Math.min(e,this.pile.length);this.pile.length-=r;for(let s=0;s<r;s+=1)this.toss(n,1.8,i,Math.random()*Math.PI*2,2.6+Math.random());return r}gather(e,n,i){let r=0;return this.loose=this.loose.filter(s=>{const o=s.age>.3&&s.y<1.6+i*.4&&Math.hypot(s.x-e,s.z-n)<i;return o&&(r+=1,this.pile.push({fromX:s.x,fromY:s.y,fromZ:s.z,at:0,turn:Math.random()*6})),!o}),r}nearest(e,n){let i=null,r=1/0;for(const s of this.loose){const o=Math.hypot(s.x-e,s.z-n);o<r&&(r=o,i=s)}return i}update(e,n,i,r){for(const f of this.loose)f.age+=e,!f.down&&(f.vy-=19*e,f.x=Math.max(-i,Math.min(i,f.x+f.vx*e)),f.y+=f.vy*e,f.z=Math.max(-i,Math.min(i,f.z+f.vz*e)),f.turn+=f.spin*e,f.y<.2&&f.vy<0&&(f.y=.2,f.vx*=.4,f.vz*=.4,f.vy=f.vy<-3?-f.vy*.32:0,f.down=f.vy===0));this.loose=this.loose.filter(f=>f.age<B0),n.getWorldPosition(this.base);const s=e>0?(this.base.x-this.lastX)/e:0,o=e>0?(this.base.z-this.lastZ)/e:0;this.lastX=this.base.x,this.lastZ=this.base.z;const a=1-Math.exp(-e*5);this.leanX+=(Math.max(-9,Math.min(9,s))*-.006-this.leanX)*a,this.leanZ+=(Math.max(-9,Math.min(9,o))*-.006-this.leanZ)*a;let l=0;const u=this.place;for(const f of this.loose)f.age>B0-1.8&&Math.floor(f.age*7)%2===0||(u.position.set(f.x,f.y+(f.down?.12+Math.sin(f.age*5)*.07:0),f.z),u.rotation.set(f.down?.35:f.turn,f.down?f.age*2.2:f.turn*.7,0),u.scale.setScalar(1.15*r),u.updateMatrix(),this.mesh.setMatrixAt(l,u.matrix),l+=1);this.pile.forEach((f,p)=>{if(f.at=Math.min(1,f.at+e*4.5),p>=DR||l>=of)return;const h=p<=Pl?p*p*.35:Pl*Pl*.35+(p-Pl)*4,x=this.base.x+this.leanX*h+Math.sin(p*2.1)*.04,v=this.base.y+p*UR*r,w=this.base.z+this.leanZ*h+Math.cos(p*1.7)*.04,d=f.at;u.position.set(f.fromX+(x-f.fromX)*d,f.fromY+(v-f.fromY)*d+Math.sin(d*Math.PI)*1.1,f.fromZ+(w-f.fromZ)*d),u.rotation.set(this.leanZ*p*.5,f.turn+(1-d)*8,-this.leanX*p*.5),u.scale.setScalar(r*(1+Math.sin(d*Math.PI)*.5)),u.updateMatrix(),this.mesh.setMatrixAt(l,u.matrix),l+=1}),this.mesh.count=l,this.mesh.instanceMatrix.needsUpdate=!0}}const Z0=[[-13.5,-4],[14.2,-4.6],[-8,-8.6]],kR=1.6,zR=.75,BR=["HONK!","HONK!!","HOOONK!","HOOOOONK!!","HOOOOOOONK!!!"],af=5,lf=5,HR=16,J0=["NOBODY HEARD","HONK? HELLO?","WASTED HONK","TAX-FREE ZONE"],Ll=t=>Yo.speed*(1+(t/Ct[0].goose-1)*.35),uf=(t,e)=>`${t} ${e}${t===1?"":e.endsWith("ch")?"es":"s"}`;function GR(t){const e=new G_,n=new Gn(50,16/9,.1,220);t.renderer.toneMappingExposure=1.12;const i=CR(t,e),r=FR(),s=IR(t,e,r),o=new OR(r);e.add(o.mesh);const a=vR();e.add(a.group);const l=_R(e),u=new fR(e,220,()=>t.quality==="low"?.4:t.quality==="medium"?.75:1),f=(E,U,J,q,ae)=>u.flash(E,U,J,q,t.reducedMotion?ae*.4:ae),p=new yR(t.hud),h=lR(t);let x=[...i.posts,...s.posts()];const v=new mn,w=fx(1.05,2.5);v.add(w.hoop,w.mesh),v.visible=!1,e.add(v);const d=new W(Al.x,0,Al.z),c=new W,m=new W,_=new W,S=new W;let M=Math.PI,T=0,g=.86,y=12.5,C=0,R=0,L=0,D=0,I=Ns,P=0,k=Fo,Z=0,G=0,H=0,z=0,Y=0,ee=0,pe=0,De=0,ie=0,de=0,he=0,oe=0,fe=Ct[0].goose,be=0,it=null,Pe=!1,Xe=!1,ze=!1;const Fe=[],vt=(E,U)=>{const J=d.x+c.x*.16,q=d.z+c.z*.16,ae=U?1:1-Math.exp(-E*7);_.x+=(J-_.x)*ae,_.z+=(q-_.z)*ae;const ue=y*(1+(fe/Ct[0].goose-1)*.3),$=Math.cos(g)*ue;n.position.set(_.x+Math.sin(T)*$,.9+Math.sin(g)*ue,_.z+Math.cos(T)*$),C>.002&&(n.position.x+=(Math.random()-.5)*C,n.position.y+=(Math.random()-.5)*C,C*=Math.exp(-E*7)),n.lookAt(_.x,.9,_.z)},mt=()=>fe/Ct[0].goose,Ye=()=>(n.aspect>1?5.6:10.5)*mt(),ot=()=>{const E=Ye(),U=Math.atan2(d.x-l.x,d.z-l.z);let J=U,q=1/0;for(let ae=0;ae<24;ae+=1){const ue=U+ae/24*Math.PI*2,$=Math.sin(ue+.25),te=Math.cos(ue+.25);let ce=1-Math.cos(ue-U);ce+=Math.max(0,Math.abs(d.x+$*E)-Wn,Math.abs(d.z+te*E)-Wn);for(const N of i.trees){const re=(N.x-d.x)*$+(N.z-d.z)*te,ne=Math.abs((N.x-d.x)*te-(N.z-d.z)*$);re>0&&re<E+2&&ne<2.4&&(ce+=4)}ce<q&&(q=ce,J=ue)}return J},Gt=(E,U)=>{const J=n.aspect>1,q=Ye(),ae=t.reducedMotion?.42:.42+Math.sin(D*.3)*.16,ue=R+ae*(ze?.6:1),$=d.x+Math.sin(ue)*q,te=d.z+Math.cos(ue)*q,ce=U?1:1-Math.exp(-E*3.2);n.position.x+=($-n.position.x)*ce,n.position.y+=((J?2.1:3.4)*mt()-n.position.y)*ce,n.position.z+=(te-n.position.z)*ce;const N=J?-q*.35:0;n.lookAt(d.x+Math.cos(ue)*N,(J?1.35:-2)*mt(),d.z-Math.sin(ue)*N)},Et=E=>{const U=Cl(P),J=U.next?` ${U.missing} more makes you ${U.next}.`:" There is no higher office.",q=uf(P,"sandwich");it={won:E,title:U.title,reason:(E?`Time. You collected ${q} and gave no receipts.`:`The park keeper netted you with ${q}.`)+J,results:[{label:"Picnickers taxed",value:String(pe)},{label:"Honks",value:String(ee)},{label:"Best grab streak",value:String(Y)},{label:"Tax bracket reached",value:`${oe+1} of ${Ct.length}`},{label:"Feathers left",value:`${k} of ${Fo}`}]},he=zR,R=ot(),h.play(E?"win":"bagged"),E?(a.honk(),l.giveUp(),p.banner("TAX SEASON OVER!",`${uf(P,"sandwich")}: ${U.title}`,"accent"),u.burst(d.x,2,d.z,Tl),f(d.x,3,d.z,Ei.grab,60)):(l.gloat(),v.scale.setScalar(Ke()),v.position.set(d.x,2.6*Ke(),d.z),v.visible=!0,p.banner("BAGGED!",`${uf(P,"sandwich")}: ${U.title}`,"danger"),f(d.x,2.5,d.z,Ei.hit,70))},Ke=()=>fe/Ct[0].goose,Ot=()=>{const E=Ct[oe];G=hR.cooldown,L=.5,ee+=1,a.honk(),a.beak.getWorldPosition(S),u.honk(d.x,d.z,E.range,3+oe*2),f(S.x,S.y+.6,S.z,Ei.honk,18+oe*12),h.honk(oe),p.shout(BR[oe],S.x+Math.cos(T)*2.3,1.7*Ke(),S.z-Math.sin(T)*2.3,"plain","large",.5+oe*.08,"honk"),t.reducedMotion||(C=Math.max(C,.22+oe*.12));const U=1+oe*.22,J=s.honk(d.x,d.z,E.range,E.each,E.restock,(q,ae,ue,$)=>o.toss(q,ae,ue,$,(2.2+Math.random()*1.1)*U));if(J.people>0){pe+=J.people,h.play("scream");for(const q of J.picnics)p.shout(s.cry(),q.x,2.4,q.z,"accent","medium",1.3),u.burst(q.x,1.2,q.z,nf);J.picnics.length>=3&&p.shout(`${J.picnics.length} PICNICS AT ONCE!`,d.x,4.2*Ke(),d.z,"accent","large",1.2,"combo")}else h.play("empty"),de+=1,p.shout(J0[de%J0.length],d.x,3*Ke(),d.z,"plain","small",.9,"honk")},$t=()=>{k-=1;const E=d.x-l.x,U=d.z-l.z,J=Math.hypot(E,U)||1;if(u.burst(d.x,1.2,d.z,uR),f(d.x,2,d.z,Ei.hit,55),t.reducedMotion||(C=Math.max(C,.7),p.hurt()),k<=0){Et(!1);return}m.set(E/J*11,0,U/J*11),Z=1.3,L=1.1,H=0,h.play("hit"),P-=o.spill(Math.min(pR,Math.ceil(P/3)),d.x,d.z),p.shout(k===1?"LAST FEATHER!":"OW! MY FEATHERS!",d.x,2.8,d.z,"danger","medium",1.2,"hurt")},B=(E,U)=>{T-=U.look.x,g=Math.max(.5,Math.min(1.2,g-U.look.y));const{x:J,y:q}=U.move,ae=Ll(fe),ue=(Math.cos(T)*J-Math.sin(T)*q)*ae,$=(-Math.sin(T)*J-Math.cos(T)*q)*ae,te=1-Math.exp(-E*Yo.grip);c.x+=(ue-c.x)*te,c.z+=($-c.z)*te,d.x+=(c.x+m.x)*E,d.z+=(c.z+m.z)*E,m.multiplyScalar(Math.exp(-E*5));for(const N of x){const re=d.x-N.x,ne=d.z-N.z,F=Math.hypot(re,ne)||.001,V=N.r+Yo.radius*.8*Ke();F<V&&(d.x=N.x+re/F*V,d.z=N.z+ne/F*V)}const ce=Wn-.5;d.x=Math.max(-ce,Math.min(ce,d.x)),d.z=Math.max(-ce,Math.min(ce,d.z)),Math.hypot(J,q)>.08&&(M=jd(M,Math.atan2(ue,$),14,E))},en=E=>{z-=E,z<=0&&(H=0);const U=o.gather(d.x,d.z,Yo.reach*Ke());if(U===0)return;P+=U;const J=H;H+=U,H>=lf&&Math.floor(H/lf)>Math.floor(J/lf)&&(p.shout(`STREAK x${H}!`,d.x-1.2,3*Ke(),d.z,"accent","large",1,"streak"),h.play("streak"),u.burst(d.x,2*Ke(),d.z,Tl)),z=kR,h.grab(H),Y=Math.max(Y,H),u.burst(d.x,1.1*Ke(),d.z,nf),f(d.x,2.2*Ke(),d.z,Ei.grab,10+U*3),a.gulp(),p.shout(`+${U}`,d.x+(Math.random()-.5),2.4*Ke(),d.z,"plain",U>=5?"large":"medium",.6,"grab");const q=Cl(P);Cl(P-U).title!==q.title&&(p.shout(`${q.title.toUpperCase()}!`,d.x,3.6*Ke(),d.z,"accent","large",1.4,"rank"),u.burst(d.x,2.4*Ke(),d.z,Tl),h.play("rank"))},et=E=>{oe=E,t.hud.meter("hike","",null);const U=Ct[oe];l.setPace(Ll(U.goose)),p.banner(U.caption,U.detail,oe===Ct.length-1?"danger":"accent"),h.play("hike"),l.setNet(U.net),u.burst(d.x,2*Ke(),d.z,Tl),f(d.x,4,d.z,Ei.hike,45),t.reducedMotion||(C=Math.max(C,.35));const J=s.open(U.picnics);if(J.length>0){x=[...i.posts,...s.posts()];for(const q of J)p.shout("INCOMING!",q.x,3,q.z,"accent","medium",1.1,"",!0)}},ft=E=>E.device==="touch"?"Tap the Honk button":E.device==="gamepad"?"Right trigger or A":"Click or press Space",ve=E=>{if(P>0||he>0||L>0)return null;const U=o.nearest(d.x,d.z);if(U)return{x:U.x,z:U.z,text:"GRAB IT",detail:""};const J=s.nearest(d.x,d.z);return J?J.people.some(ae=>Math.hypot(ae.x-d.x,ae.z-d.z)<Ct[oe].range)?{x:d.x,z:d.z,text:"HONK!",detail:ft(E)}:{x:J.x,z:J.z,text:"LUNCH",detail:E.device==="touch"?"Drag to waddle over":"Waddle over here"}:null},dt=()=>{t.hud.counter("sandwiches","Sandwiches",String(P)),t.hud.counter("time","Time",String(Math.ceil(Math.max(0,I)))),t.hud.meter("feathers","Feathers",k/Fo);const E=oe+1<Ct.length?Ct[oe+1]:null,U=Ns-I,J=Ct[oe].at;t.hud.meter("hike",E?`Tax bracket ${oe+1} of ${Ct.length}`:"Top tax bracket",E?(U-J)/(E.at-J):1);const q=Cl(P);t.hud.objective(ee===0?"Honk at a picnic":P===0?"Grab the sandwiches":q.next?`${q.missing} more: ${q.next}`:"Tax Authority. Keep honking")},Te=E=>{D+=E;const U=Math.min(1,Math.hypot(c.x,c.z)/(Yo.speed*Ke())),J=Ct[oe].goose;fe=is(fe,J,5,E);const q=t.reducedMotion?0:Math.sin(D*22)*Math.min(.25,Math.abs(J-fe))*.8;a.group.scale.setScalar(fe+q),be=is(be,Ct[oe].glow,1.5,E),a.group.position.set(d.x,0,d.z),a.group.rotation.y=M,a.group.visible=!(Z>0&&!t.reducedMotion&&Math.floor(D*15)%2===0),a.update(E,{pace:U,swimming:Pe,caught:v.visible}),a.group.updateMatrixWorld(!0),v.visible&&(v.position.y=is(v.position.y,.08,16,E),v.rotation.z=Math.sin(D*21)*.04);for(const ae of s.update(E,D,d.x,d.z,1+oe*.45))u.burst(ae.x,.3,ae.z,cR),f(ae.x,2,ae.z,Ei.hike,25),h.play("land"),t.reducedMotion||(C=Math.max(C,.3));o.update(E,a.back,Wn-.8,1+oe*.2),u.update(E),i.update(D,d.x,d.z,be)},Oe=()=>{const E=n.aspect<.8;n.fov=E?58:50,y=E?15:n.aspect>1.9?11.8:12.5,n.updateProjectionMatrix()},b=()=>{d.set(Al.x,0,Al.z),c.set(0,0,0),m.set(0,0,0),M=Math.PI,T=0,g=.86,C=0,I=Ns,P=0,k=Fo,Z=0,G=0,H=0,z=0,Y=0,ee=0,pe=0,De=0,ie=0,de=0,R=0,L=0,he=0,oe=0,fe=Ct[0].goose,be=0,it=null,Pe=!1,v.visible=!1,s.reset(Ct[0].picnics),x=[...i.posts,...s.posts()],l.setNet(1),l.setPace(Ll(Ct[0].goose)),o.clear(),u.clear(),p.clear();const[E,U]=Z0[Math.floor(Math.random()*Z0.length)];l.reset(E,U)};return b(),M=.25,l.reset(-13.5,-4),Oe(),Te(0),Gt(0,!0),{scene:e,camera:n,start(){b(),Xe=!0,ze=!1,Oe(),vt(0,!0),Te(0),t.hud.meter("hike","",null),dt(),h.play("whistle"),p.banner(Ct[0].caption,Ct[0].detail,"accent")},update(E,U){if(!Xe)return;const J=he<=0;if(J){const ue=Math.ceil(I);I-=E,I<5.5&&Math.ceil(I)!==ue&&I>0&&(h.play("tick"),Math.ceil(I)<af&&p.shout(String(Math.ceil(I)),d.x+1.4,3.4*Ke(),d.z,"danger","large",.8,"count")),ue>af&&I<=af&&(p.shout("LAST CALL!",d.x,4*Ke(),d.z,"danger","large",1.2,"count"),h.play("siren"),f(d.x,4,d.z,Ei.hit,30));const $=mR(Ns-I);$>oe&&et($),Z=Math.max(0,Z-E),L=Math.max(0,L-E),G=Math.max(0,G-E),B(E,U);const te=i.inPond(d.x,d.z);if(te!==Pe){Pe=te;for(let N=0;N<4;N+=1)u.burst(d.x,.3,d.z,O0);h.play("splash"),p.shout(te?"SPLOSH!":"DRIP DRIP",d.x,2.6*Ke(),d.z,"plain",te?"medium":"small",.8,"splash"),te&&!t.reducedMotion&&(C=Math.max(C,.2))}G<=0&&(U.pressed("primary")||U.pressed("jump")||U.pressed("use"))&&Ot();const ce=Math.hypot(c.x,c.z)/Ll(fe);ie-=E,ce>.25&&ie<=0&&(ie=.3/Math.max(.6,ce),h.step(oe,Pe)),De-=E,De<=0&&Math.hypot(c.x,c.z)>3&&(De=.09,u.burst(d.x,.12,d.z,Pe?O0:F0)),en(E)}else c.multiplyScalar(Math.exp(-E*8));const q=1-I/Ns,ae=l.update(E,D,{x:d.x,z:d.z,vx:c.x,vz:c.z},q,x,i.inPond(l.x,l.z));if(J&&(ae==="spotted"&&(h.play("whistle"),p.shout("OI! GOOSE!",l.x,3.4,l.z,"danger","medium",1.2,"keeper")),ae==="windup"&&(h.play("windup"),p.shout("SWING!",l.x,3.4,l.z,"danger","medium",.7,"keeper"),f(l.x,2.4,l.z,Ei.hit,14)),ae==="strike"&&(h.play("swipe"),u.burst(l.x+Math.sin(l.group.rotation.y)*1.6,.1,l.z+Math.cos(l.group.rotation.y)*1.6,F0),Z<=0&&l.reaches(d.x,d.z)?$t():p.shout("MISSED",l.x,3.1,l.z,"plain","small",.7,"keeper")),he<=0&&I<=0&&(I=0,Et(!0))),Te(E),J){let ue=!1;for(const $ of s.refilled)Math.hypot($.x-d.x,$.z-d.z)>HR||(p.shout("MORE LUNCH!",$.x,2.8,$.z,"accent","small",1,"",!0),u.burst($.x,1.4,$.z,nf),ue=!0);ue&&h.play("restock")}if(vt(E,!1),h.update(E,he<=0,I<12?1:0),Fe.length=0,he<=0){const ue=s.nearest(d.x,d.z);ue&&Fe.push({x:ue.x,y:1,z:ue.z,tone:"accent",label:""}),Fe.push({x:l.x,y:1.2,z:l.z,tone:"danger",label:"!"})}p.draw(E,n,Fe,ve(U),t.reducedMotion),dt(),he>0&&it&&(he-=E,he<=0&&(Xe=!1,ze=!0,p.clear(),t.end(it)))},idle(E){Xe&&(Xe=!1,ze=!1,b(),M=.25,l.reset(-13.5,-4)),c.set(0,0,0),Z=0,ze&&(M=jd(M,R+.25,5,E)),Te(E);for(const U of s.list)U.marker.visible=!1;ze&&l.update(E,D,{x:d.x,z:d.z,vx:0,vz:0},0,x,!1),Gt(E,!1),h.update(E,!1,0)},snapshot(){return{score:P,progress:Math.max(0,Math.min(1,1-I/Ns)),health:Math.max(0,k/Fo),stats:{speed:Math.round(Math.hypot(c.x,c.z)*10)/10,pile:o.carried,streak:H,feathers:k,honkRange:Ct[oe].range,bracket:oe+1,gooseSize:Math.round(fe*100)/100,keeperSpeed:Math.round(l.speed*10)/10,secondsLeft:Math.round(Math.max(0,I)*10)/10}}},resize(){Oe()}}}const VR={title:"Goose Tax",tagline:"You are a goose. Lunch is taxable.",briefing:"Honk at picnickers and grab the sandwiches they drop. The park keeper has a net and 45 seconds to stop you.",theme:Xi,actions:{primary:"Honk"},setup:GR},WR=["primary","secondary","jump","dash","use"],Q0=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],j0={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Nl={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},XR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},cf=56,YR=.16;class qR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,cf);this.stickVector={x:s/a*(l/cf),y:-o/a*(l/cf)};const u=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,x;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const v of n)Nl[v]&&a.add(Nl[v]);for(const v of this.tapped)Nl[v]&&a.add(Nl[v]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const v of l){if(!v||!v.connected)continue;const w=M=>Math.abs(v.axes[M]??0)>YR?v.axes[M]:0,d=w(0),c=w(1),m=w(2),_=w(3);let S=d!==0||c!==0||m!==0||_!==0;i+=d,r-=c,s+=m*2.6*e,o-=_*1.8*e;for(const[M,T]of Object.entries(XR))(h=v.buttons[Number(M)])!=null&&h.pressed&&(a.add(T),S=!0);(x=v.buttons[9])!=null&&x.pressed&&(u=!0),S&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const f=Math.hypot(i,r);f>1&&(i/=f,r/=f);const p=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*p,y:o*p*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const $R=[],ff={items:$R},eg=ff==null?void 0:ff.items,gp=(Array.isArray(eg)?eg:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),KR=new Set(gp.map(t=>t.id)),tg=gp.some(t=>t.kind==="coin"),Il={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},ZR={low:1,medium:1.5,high:2},JR={low:1e6,medium:16e5,high:16e5},eh=new Set,Sn=t=>(t&&eh.size<4e3&&eh.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...eh],writable:!1,configurable:!1});function ye(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function QR(t,e){var ne;await zx();let n={...Il},i={},r=0;try{const F=JSON.parse(un.loadSaved()||"{}");if(F&&typeof F=="object"){const V=F.settings||{};n={volume:typeof V.volume=="number"?Math.min(1,Math.max(0,V.volume)):Il.volume,sensitivity:typeof V.sensitivity=="number"?Math.min(3,Math.max(.2,V.sensitivity)):Il.sensitivity,invertY:V.invertY===!0,quality:["low","medium","high"].includes(V.quality)?V.quality:Il.quality,reducedMotion:typeof V.reducedMotion=="boolean"?V.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},F.store&&typeof F.store=="object"&&(i=F.store),typeof F.best=="number"&&Number.isFinite(F.best)&&(r=Math.max(0,Math.floor(F.best)))}}catch{}const s=()=>un.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=ye("canvas",{id:"toki-view",tabindex:0}),f=ye("canvas",{id:"toki-hud-canvas"}),p=ye("div",{class:"toki-objective"}),h=ye("div",{class:"toki-meters"}),x=ye("div",{class:"toki-counters"}),v=ye("div",{class:"toki-say",role:"status"}),w=ye("div",{class:"toki-crosshair",hidden:!0}),d=ye("div",{class:"toki-say-room"},[v]),c=ye("div",{id:"toki-hud"},[p,h,x,d,w]),m=ye("div",{class:"toki-safe"}),_=ye("div",{class:"toki-stick",hidden:!0},[ye("div",{class:"toki-knob"})]),S=ye("div",{class:"toki-touch-buttons",hidden:!0}),M=ye("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ot()}),T=ye("div",{id:"toki-screen",hidden:!0}),g=ye("div",{id:"toki-shell"},[u,f,c,_,S,M,T,m]);g.style.setProperty("--accent",t.theme.accent),g.style.setProperty("--ink",t.theme.ink),g.style.setProperty("--surface",t.theme.surface),e.replaceChildren(g),document.title=t.title;const y=new sR({canvas:u,antialias:n.quality!=="low",powerPreference:"high-performance"});y.shadowMap.enabled=n.quality!=="low",y.shadowMap.type=__,y.toneMapping=Zh,y.info.autoReset=!1;let C=1,R=0,L=!1;const D=()=>{const F=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),V=Math.sqrt(JR[n.quality]/F),Q=Math.min(window.devicePixelRatio||1,ZR[n.quality],V)*C;Math.abs(Q-y.getPixelRatio())>.01&&y.setPixelRatio(Q)};D();const I=new AudioContext,P=I.createGain(),k=I.createAnalyser();k.fftSize=512,P.gain.value=n.volume,P.connect(k),k.connect(I.destination);const Z=new Float32Array(k.fftSize);let G=0;const H=new Map,z=new Map;let Y=0,ee=null,pe=!1;const De=[],ie=()=>{const F=g.getBoundingClientRect(),V=e.clientWidth||1,Q=e.clientHeight||1,se=kn=>{const Fi=kn.getBoundingClientRect();return Fi.width<1||Fi.height<1?null:Object.freeze({left:Math.floor(Fi.left-F.left),top:Math.floor(Fi.top-F.top),right:Math.ceil(Fi.right-F.left),bottom:Math.ceil(Fi.bottom-F.top)})},_e=window.getComputedStyle(m),le=kn=>Math.max(0,Math.round(parseFloat(kn)||0)),Ae=Object.freeze({top:le(_e.paddingTop),right:le(_e.paddingRight),bottom:le(_e.paddingBottom),left:le(_e.paddingLeft)}),ke=window.getComputedStyle(g).getPropertyValue("--toki-shape").trim(),xe=se(p),He=se(h),Je=se(x),kt=se(d),bn=se(S),xi=se(M);let Ui=Ae.left,_n=Ae.top,Zn=V-Ae.right,on=Q-Ae.bottom;for(const kn of[xe,xi,Je,He,kt])kn&&(kn.top+kn.bottom<Q?_n=Math.max(_n,kn.bottom):on=Math.min(on,kn.top));return bn&&bn.top<on&&bn.bottom>_n&&((bn.left-Ui)*(on-_n)>=(Zn-Ui)*(bn.top-_n)?Zn=Math.min(Zn,bn.left):on=bn.top),Zn=Math.max(Ui,Zn),on=Math.max(_n,on),Object.freeze({width:V,height:Q,shape:ke==="upright"||ke==="short"?ke:"wide",touch:!M.hidden,inset:Ae,objective:xe,meters:He,counters:Je,say:kt,actions:bn,pause:xi,free:Object.freeze({left:Ui,top:_n,right:Zn,bottom:on})})},de={layout(){return ee??(ee=ie())},onLayout(F){typeof F=="function"&&De.length<8&&De.push(F)},objective(F){p.textContent!==F&&(ee=null),p.textContent=Sn(F),p.hidden=!F},meter(F,V,Q){let se=H.get(F);if(Q===null){se==null||se.row.remove(),H.delete(F),ee=null;return}if(!se){ee=null;const _e=ye("div",{class:"toki-meter-fill"}),le=ye("div",{class:"toki-meter"},[ye("span",{text:Sn(V)}),ye("div",{class:"toki-meter-track"},[_e])]);h.append(le),se={row:le,fill:_e},H.set(F,se)}se.fill.style.width=`${Math.round(Math.min(1,Math.max(0,Q))*100)}%`},counter(F,V,Q){let se=z.get(F);if(Q===null){se==null||se.row.remove(),z.delete(F),ee=null;return}if(!se){ee=null;const _e=ye("strong"),le=ye("div",{class:"toki-counter"},[ye("span",{text:Sn(V)}),_e]);x.append(le),se={row:le,value:_e},z.set(F,se)}se.value.textContent!==Q&&((se.value.textContent||"").length!==Q.length&&(ee=null),se.value.textContent=Sn(Q))},say(F,V=4){v.textContent=Sn(F),v.hidden=!F,ee=null,window.clearTimeout(Y),F&&(Y=window.setTimeout(()=>{v.hidden=!0,ee=null},V*1e3))},crosshair(F){w.hidden=!F},canvas:f},he=()=>{var F;de.objective("");for(const V of[...H.keys()])de.meter(V,"",null);for(const V of[...z.keys()])de.counter(V,"",null);de.say(""),de.crosshair(!1),(F=f.getContext("2d"))==null||F.clearRect(0,0,f.width,f.height)};let oe=a?"preview":"title",fe=!1,be={title:"",reason:"",results:[],newBest:!1};const it=(F,V)=>typeof F=="string"||typeof F=="number"?String(F).replace(/\s+/g," ").trim().slice(0,V):"",Pe={renderer:y,audio:{ctx:I,out:P},hud:de,owns:F=>KR.has(F)&&un.owns(F),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(F,V){const Q=document.createElement("canvas");return Q.width=Math.max(1,Math.min(4096,Math.floor(F))),Q.height=Math.max(1,Math.min(4096,Math.floor(V))),Q},end(F){if(oe!=="playing")return;oe="ended",fe=!!(F!=null&&F.won),ze.releaseAll(),mt();const V=Math.max(0,Math.floor(Ye.snapshot().score||0)),Q=(Array.isArray(F==null?void 0:F.results)?F.results:[]).slice(0,6).map(_e=>({label:it(_e==null?void 0:_e.label,24),value:it(_e==null?void 0:_e.value,24)})).filter(_e=>_e.label&&_e.value),se=V>r;se&&(r=V,s()),be={title:it(F==null?void 0:F.title,40),reason:it(F==null?void 0:F.reason,160),results:Q,newBest:se},un.gameOver(V,fe),J("ended")},store:{get:F=>i[F],set(F,V){F.length>32||Object.keys(i).length>=16&&!(F in i)||(i[F]=typeof V=="string"?V.slice(0,120):V,s())}}};if(a){const F=(o.get("preview")||"").split(",").filter(Boolean);un.setOwnedForPreview(F),c.hidden=!0;const V=new G_;V.background=new We(1645345),V.add(new K_(14673663,2105898,1.1));const Q=new Kd(16777215,2.4);Q.position.set(3,5,4),Q.castShadow=!0,V.add(Q);const se=new Kd(10467327,1.2);se.position.set(-4,2,-3),V.add(se);const _e=new Mt(new co(1.6,48),new s1({color:2369070,roughness:.9}));_e.rotation.x=-Math.PI/2,_e.receiveShadow=!0,V.add(_e);const le=t.preview?t.preview(Pe,F):new mn,Ae=new Or().setFromObject(le),ke=Ae.getSize(new W),xe=Ae.getCenter(new W),He=1.5/Math.max(ke.x,ke.y,ke.z,.001),Je=new mn;le.position.sub(xe),Je.add(le),Je.scale.setScalar(He),Je.position.y=ke.y*He/2+.02,V.add(Je);const kt=new Gn(38,1,.1,50);kt.position.set(2.1,1.5,2.6),kt.lookAt(0,.7,0);const bn=()=>{const _n=e.clientWidth||1,Zn=e.clientHeight||1;y.setSize(_n,Zn,!1),kt.aspect=_n/Zn,kt.updateProjectionMatrix()};new ResizeObserver(bn).observe(e),bn();let xi=0;const Ui=_n=>{l||(Je.rotation.y=_n*6e-4),y.info.reset(),y.render(V,kt),xi+=1,un.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:xi,runSeconds:0,fps:0,triangles:y.info.render.triangles,drawCalls:y.info.render.calls,shadows:!0,audioPeak:0,camera:[kt.position.x,kt.position.y,kt.position.z],yaw:0,pitch:0,device:"keyboard"}),xi===3&&un.ready(),window.requestAnimationFrame(Ui)};window.requestAnimationFrame(Ui);return}const Xe=WR.filter(F=>typeof t.actions[F]=="string"),ze=new qR({surface:u,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{oe==="playing"?Ot():oe==="paused"&&et==="pause"&&$t()},onTouch:()=>{ft=!0,ve()},onStick:F=>{_.hidden=!F,F&&(_.style.left=`${F.x}px`,_.style.top=`${F.y}px`,_.firstElementChild.style.transform=`translate(${F.dx}px, ${F.dy}px)`)}});for(const F of Xe){const V=ye("button",{type:"button",class:`toki-touch toki-touch-${F}`,text:Sn(t.actions[F])}),Q=se=>_e=>{_e.preventDefault(),ze.setTouchAction(F,se)};V.addEventListener("pointerdown",Q(!0));for(const se of["pointerup","pointercancel","pointerleave"])V.addEventListener(se,Q(!1));S.append(V)}let Fe=!1;const vt=()=>{var F;if(ze.device==="keyboard")try{const V=u.requestPointerLock();(F=V==null?void 0:V.catch)==null||F.call(V,()=>{})}catch{}},mt=()=>{document.pointerLockElement&&document.exitPointerLock(),Fe=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?Fe=!0:Fe&&oe==="playing"&&(Fe=!1,Ot())}),document.addEventListener("visibilitychange",()=>{document.hidden&&oe==="playing"&&Ot()}),u.addEventListener("pointerdown",F=>{window.focus(),oe==="playing"&&F.pointerType==="mouse"&&vt()});const Ye=t.setup(Pe),ot={};for(const F of t.options||[])ot[F.id]=((ne=F.choices[0])==null?void 0:ne.id)??"";let Gt=0,Et=0;const Ke=()=>{he(),ze.releaseAll(),Ye.start({...ot}),Gt=0,Et=0,G=0,oe="playing",J(null),I.resume(),un.gameplayStart(),vt(),L=!1,R=0},Ot=()=>{oe==="playing"&&(oe="paused",ze.releaseAll(),mt(),I.suspend(),J("pause"))},$t=()=>{oe==="paused"&&(oe="playing",J(null),I.resume(),vt())},B=()=>{he(),oe="title",I.resume(),J("title")};un.onPause(()=>Ot()),un.onContinue(()=>{oe!=="ended"||fe||!tg||!Ye.resume||(ze.releaseAll(),Ye.resume(),oe="playing",J(null),I.resume())}),window.addEventListener("keydown",F=>{F.code!=="Enter"||F.repeat||et!=="title"&&et!=="ended"&&et!=="pause"||(F.preventDefault(),et==="pause"?$t():Ke())});const en=F=>{var V;F&&(window.parent===window||(V=navigator.userActivation)!=null&&V.hasBeenActive)&&F.focus({preventScroll:!0})};let et=null,ft=!1;function ve(){const F=ft&&et===null;S.hidden===F&&(ee=null,pe=!0),S.hidden=!F,M.hidden=!F}let dt="title";const Te=(F,V,Q,se=!1)=>ye("button",{id:F,type:"button",class:se?"toki-button toki-primary":"toki-button",text:V,onclick:Q}),Oe=(F,V,Q,se)=>ye("div",{class:"toki-field"},[ye("span",{class:"toki-label",text:F}),ye("div",{class:"toki-segmented",role:"group","aria-label":F},V.map(_e=>ye("button",{type:"button",class:"toki-segment","aria-pressed":String(Q()===_e.id),text:_e.label,onclick:()=>{se(_e.id),J(et)}})))]),b=(F,V,Q,se,_e,le)=>{const Ae=ye("input",{type:"range",min:V,max:Q,step:se,value:_e,"aria-label":F,oninput:()=>{le(Number(Ae.value)),s()}});return ye("label",{class:"toki-field"},[ye("span",{class:"toki-label",text:F}),Ae])},E=(F,V,Q)=>{const se=ye("input",{type:"checkbox","aria-label":F,oninput:()=>{Q(se.checked),s()}});return se.checked=V,ye("label",{class:"toki-field toki-toggle"},[ye("span",{class:"toki-label",text:F}),se])},U=()=>gp.length>0&&un.hasStore()?Te("toki-store","Store",()=>un.openStore()):null;function J(F){if(et=F,ve(),T.hidden=F===null,T.dataset.screen=F??"",c.hidden=oe!=="playing"&&oe!=="paused",ee=null,F===null){T.replaceChildren(),en(u);return}let V;if(F==="title")V=ye("div",{class:"toki-panel toki-title"},[ye("h1",{text:Sn(t.title)}),ye("p",{class:"toki-tagline",text:Sn(t.tagline)}),ye("p",{class:"toki-briefing",text:Sn(t.briefing)}),...(t.options||[]).map(Q=>Oe(Sn(Q.label),Q.choices.map(se=>({id:se.id,label:Sn(se.label)})),()=>ot[Q.id],se=>{ot[Q.id]=se})),ye("div",{class:"toki-row"},[Te("toki-play","Play",Ke,!0),U(),Te("toki-settings","Settings",()=>{dt="title",J("settings")}),Te("toki-controls","Controls",()=>{dt="title",J("controls")})])]);else if(F==="pause")V=ye("div",{class:"toki-panel"},[ye("h2",{text:"Paused"}),ye("div",{class:"toki-column"},[Te("toki-resume","Resume",$t,!0),U(),Te("toki-settings","Settings",()=>{dt="pause",J("settings")}),Te("toki-controls","Controls",()=>{dt="pause",J("controls")}),Te("toki-restart","Restart",Ke),Te("toki-title","Quit to title",B)])]);else if(F==="ended"){const Q=Math.max(0,Math.floor(Ye.snapshot().score||0)),se=_e=>_e.toLocaleString("en-US");V=ye("div",{class:`toki-panel toki-ended ${fe?"toki-won":"toki-lost"}`},[ye("p",{class:"toki-tagline",text:fe?"Run complete":"Run over"}),ye("h2",{text:Sn(be.title)||(fe?"You made it":"Not this time")}),be.reason?ye("p",{class:"toki-briefing",text:Sn(be.reason)}):null,ye("div",{class:"toki-scoreline"},[ye("div",{class:"toki-score"},[ye("span",{class:"toki-label",text:"Score"}),ye("strong",{text:se(Q)})]),ye("div",{class:"toki-score toki-best"},[ye("span",{class:"toki-label",text:be.newBest?"New best":"Best"}),ye("strong",{text:se(Math.max(r,Q))})])]),be.results.length?ye("dl",{class:"toki-results"},be.results.flatMap(_e=>[ye("dt",{text:Sn(_e.label)}),ye("dd",{text:Sn(_e.value)})])):null,ye("div",{class:"toki-row"},[Te("toki-again","Play again",Ke,!0),!fe&&tg&&Ye.resume&&un.hasContinue()?Te("toki-continue","Continue",()=>un.offerContinue()):null,U(),Te("toki-title","Title",B)])])}else if(F==="settings")V=ye("div",{class:"toki-panel"},[ye("h2",{text:"Settings"}),b("Volume",0,1,.05,n.volume,Q=>{n.volume=Q,P.gain.value=Q}),b("Look sensitivity",.2,3,.1,n.sensitivity,Q=>{n.sensitivity=Q}),E("Invert look up and down",n.invertY,Q=>{n.invertY=Q}),Oe("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,Q=>{n.quality=Q,y.shadowMap.enabled=Q!=="low",C=1,L=!1,R=0,D(),s()}),E("Reduce motion",n.reducedMotion,Q=>{n.reducedMotion=Q}),ye("div",{class:"toki-row"},[Te("toki-back","Back",()=>J(dt),!0)])]);else{const Q=[["Move",Q0[0][1],"Left stick"],["Look",Q0[1][1],"Right stick"],...Xe.map(se=>[t.actions[se],j0[se].keyboard,j0[se].controller]),["Pause","Esc or P","Start"]];V=ye("div",{class:"toki-panel"},[ye("h2",{text:"Controls"}),ye("table",{class:"toki-table"},[ye("thead",{},[ye("tr",{},[ye("th",{text:""}),ye("th",{text:"Keyboard and mouse"}),ye("th",{text:"Controller"})])]),ye("tbody",{},Q.map(([se,_e,le])=>ye("tr",{},[ye("th",{text:se}),ye("td",{text:_e}),ye("td",{text:le})])))]),ye("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),ye("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),ye("div",{class:"toki-row"},[Te("toki-back","Back",()=>J(dt),!0)])])}T.replaceChildren(V),T.scrollTop=0,en(V.querySelector(".toki-primary"))}const q=()=>{var Q;const F=e.clientWidth||1,V=e.clientHeight||1;D(),y.setSize(F,V,!1),Ye.camera.aspect=F/V,Ye.camera.updateProjectionMatrix(),f.width=F,f.height=V,ee=null,pe=!0,(Q=Ye.resize)==null||Q.call(Ye,F,V)};new ResizeObserver(q).observe(e),q();const ae=new W,ue=new W,$=[];let te=performance.now(),ce=0,N=0;const re=F=>{var xe;const V=(F-te)/1e3;te=F;const Q=Math.min(Math.max(V,0),1/20);if(N+=1,pe){pe=!1;const He=de.layout();for(const Je of De)Je(He)}oe==="playing"?(ze.beginFrame(Q),Ye.update(Q,ze),Gt+=1,Et+=Q):(oe==="title"||oe==="ended")&&((xe=Ye.idle)==null||xe.call(Ye,Q)),y.info.reset(),Ye.render?Ye.render(y):y.render(Ye.scene,Ye.camera);const se=V>.25;oe!=="paused"&&!se&&($.push(V),$.length>90&&$.shift());const _e=$.reduce((He,Je)=>He+Je,0)/Math.max(1,$.length),le=_e>0?1/_e:0;if(N%6===0&&I.state==="running"){k.getFloatTimeDomainData(Z);let He=0;for(let Je=0;Je<Z.length;Je+=1)He+=Z[Je]*Z[Je];G=Math.max(G,Math.sqrt(He/Z.length))}if(se)ce=0;else if(oe!=="paused"&&$.length>=45&&!L){if(R>0)le<R*1.1&&(L=!0,C=1,D(),$.length=0),R=0,ce=0;else if(ce=le<50?ce+V:0,ce>1.5&&C>.5){const He=C===1;He&&(R=le),C=Math.max(.5,C*(He?.7:.85)),D(),ce=0,$.length=0}}const Ae=Ye.snapshot();Ye.camera.getWorldPosition(ue),Ye.camera.getWorldDirection(ae);const ke={phase:oe,score:Math.max(0,Math.floor(Ae.score||0)),progress:Math.min(1,Math.max(0,Ae.progress||0)),health:Math.min(1,Math.max(0,Ae.health??1)),stats:Ae.stats||{},tick:Gt,runSeconds:Et,fps:le,triangles:y.info.render.triangles,drawCalls:y.info.render.calls,shadows:y.shadowMap.enabled,audioPeak:G,camera:[ue.x,ue.y,ue.z],yaw:Math.atan2(ae.x,ae.z),pitch:Math.asin(Math.max(-1,Math.min(1,ae.y))),device:ze.device};un.report(ke),N===2&&un.ready(),window.requestAnimationFrame(re)};J("title"),window.requestAnimationFrame(re)}function jR(){const t=qo.useRef(null),e=qo.useRef(!1);return qo.useEffect(()=>{e.current||!t.current||(e.current=!0,QR(VR,t.current))},[]),hg.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}v_(document.getElementById("root")).render(hg.jsx(jR,{}));
