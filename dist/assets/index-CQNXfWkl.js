(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();function Oy(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var ah={exports:{}},sl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var e_;function Py(){if(e_)return sl;e_=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(r,l,f){var d=null;if(f!==void 0&&(d=""+f),l.key!==void 0&&(d=""+l.key),"key"in l){f={};for(var h in l)h!=="key"&&(f[h]=l[h])}else f=l;return l=f.ref,{$$typeof:o,type:r,key:d,ref:l!==void 0?l:null,props:f}}return sl.Fragment=t,sl.jsx=i,sl.jsxs=i,sl}var t_;function Iy(){return t_||(t_=1,ah.exports=Py()),ah.exports}var E=Iy(),sh={exports:{}},lt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var n_;function Fy(){if(n_)return lt;n_=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),T=Symbol.iterator;function R(L){return L===null||typeof L!="object"?null:(L=T&&L[T]||L["@@iterator"],typeof L=="function"?L:null)}var U={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,y={};function C(L,ee,Me){this.props=L,this.context=ee,this.refs=y,this.updater=Me||U}C.prototype.isReactComponent={},C.prototype.setState=function(L,ee){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,ee,"setState")},C.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function O(){}O.prototype=C.prototype;function D(L,ee,Me){this.props=L,this.context=ee,this.refs=y,this.updater=Me||U}var F=D.prototype=new O;F.constructor=D,M(F,C.prototype),F.isPureReactComponent=!0;var P=Array.isArray;function S(){}var w={H:null,A:null,T:null,S:null},W=Object.prototype.hasOwnProperty;function B(L,ee,Me){var Ee=Me.ref;return{$$typeof:o,type:L,key:ee,ref:Ee!==void 0?Ee:null,props:Me}}function G(L,ee){return B(L.type,ee,L.props)}function K(L){return typeof L=="object"&&L!==null&&L.$$typeof===o}function de(L){var ee={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(Me){return ee[Me]})}var X=/\/+/g;function le(L,ee){return typeof L=="object"&&L!==null&&L.key!=null?de(""+L.key):ee.toString(36)}function j(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(S,S):(L.status="pending",L.then(function(ee){L.status==="pending"&&(L.status="fulfilled",L.value=ee)},function(ee){L.status==="pending"&&(L.status="rejected",L.reason=ee)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function q(L,ee,Me,Ee,Te){var He=typeof L;(He==="undefined"||He==="boolean")&&(L=null);var tt=!1;if(L===null)tt=!0;else switch(He){case"bigint":case"string":case"number":tt=!0;break;case"object":switch(L.$$typeof){case o:case t:tt=!0;break;case x:return tt=L._init,q(tt(L._payload),ee,Me,Ee,Te)}}if(tt)return Te=Te(L),tt=Ee===""?"."+le(L,0):Ee,P(Te)?(Me="",tt!=null&&(Me=tt.replace(X,"$&/")+"/"),q(Te,ee,Me,"",function(St){return St})):Te!=null&&(K(Te)&&(Te=G(Te,Me+(Te.key==null||L&&L.key===Te.key?"":(""+Te.key).replace(X,"$&/")+"/")+tt)),ee.push(Te)),1;tt=0;var ye=Ee===""?".":Ee+":";if(P(L))for(var Ge=0;Ge<L.length;Ge++)Ee=L[Ge],He=ye+le(Ee,Ge),tt+=q(Ee,ee,Me,He,Te);else if(Ge=R(L),typeof Ge=="function")for(L=Ge.call(L),Ge=0;!(Ee=L.next()).done;)Ee=Ee.value,He=ye+le(Ee,Ge++),tt+=q(Ee,ee,Me,He,Te);else if(He==="object"){if(typeof L.then=="function")return q(j(L),ee,Me,Ee,Te);throw ee=String(L),Error("Objects are not valid as a React child (found: "+(ee==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":ee)+"). If you meant to render a collection of children, use an array instead.")}return tt}function $(L,ee,Me){if(L==null)return L;var Ee=[],Te=0;return q(L,Ee,"","",function(He){return ee.call(Me,He,Te++)}),Ee}function te(L){if(L._status===-1){var ee=L._result,Me=ee();Me.then(function(Ee){(L._status===0||L._status===-1)&&(L._status=1,L._result=Ee,Me.status===void 0&&(Me.status="fulfilled",Me.value=Ee))},function(Ee){(L._status===0||L._status===-1)&&(L._status=2,L._result=Ee,Me.status===void 0&&(Me.status="rejected",Me.reason=Ee))}),L._status===-1&&(L._status=0,L._result=Me)}if(L._status===1)return L._result.default;throw L._result}var ue=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ee=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(ee))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)};function Se(L){var ee=w.T,Me={};Me.types=ee!==null?ee.types:null,w.T=Me;try{var Ee=L(),Te=w.S;Te!==null&&Te(Me,Ee),typeof Ee=="object"&&Ee!==null&&typeof Ee.then=="function"&&Ee.then(S,ue)}catch(He){ue(He)}finally{ee!==null&&Me.types!==null&&(ee.types=Me.types),w.T=ee}}function ke(L){var ee=w.T;if(ee!==null){var Me=ee.types;Me===null?ee.types=[L]:Me.indexOf(L)===-1&&Me.push(L)}else Se(ke.bind(null,L))}var et={map:$,forEach:function(L,ee,Me){$(L,function(){ee.apply(this,arguments)},Me)},count:function(L){var ee=0;return $(L,function(){ee++}),ee},toArray:function(L){return $(L,function(ee){return ee})||[]},only:function(L){if(!K(L))throw Error("React.Children.only expected to receive a single React element child.");return L}};return lt.Activity=v,lt.Children=et,lt.Component=C,lt.Fragment=i,lt.Profiler=l,lt.PureComponent=D,lt.StrictMode=r,lt.Suspense=m,lt.ViewTransition=_,lt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,lt.__COMPILER_RUNTIME={__proto__:null,c:function(L){return w.H.useMemoCache(L)}},lt.addTransitionType=ke,lt.cache=function(L){return function(){return L.apply(null,arguments)}},lt.cacheSignal=function(){return null},lt.cloneElement=function(L,ee,Me){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var Ee=M({},L.props),Te=L.key;if(ee!=null)for(He in ee.key!==void 0&&(Te=""+ee.key),ee)!W.call(ee,He)||He==="key"||He==="__self"||He==="__source"||He==="ref"&&ee.ref===void 0||(Ee[He]=ee[He]);var He=arguments.length-2;if(He===1)Ee.children=Me;else if(1<He){for(var tt=Array(He),ye=0;ye<He;ye++)tt[ye]=arguments[ye+2];Ee.children=tt}return B(L.type,Te,Ee)},lt.createContext=function(L){return L={$$typeof:d,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:f,_context:L},L},lt.createElement=function(L,ee,Me){var Ee,Te={},He=null;if(ee!=null)for(Ee in ee.key!==void 0&&(He=""+ee.key),ee)W.call(ee,Ee)&&Ee!=="key"&&Ee!=="__self"&&Ee!=="__source"&&(Te[Ee]=ee[Ee]);var tt=arguments.length-2;if(tt===1)Te.children=Me;else if(1<tt){for(var ye=Array(tt),Ge=0;Ge<tt;Ge++)ye[Ge]=arguments[Ge+2];Te.children=ye}if(L&&L.defaultProps)for(Ee in tt=L.defaultProps,tt)Te[Ee]===void 0&&(Te[Ee]=tt[Ee]);return B(L,He,Te)},lt.createRef=function(){return{current:null}},lt.forwardRef=function(L){return{$$typeof:h,render:L}},lt.isValidElement=K,lt.lazy=function(L){return{$$typeof:x,_payload:{_status:-1,_result:L},_init:te}},lt.memo=function(L,ee){return{$$typeof:g,type:L,compare:ee===void 0?null:ee}},lt.startTransition=Se,lt.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},lt.use=function(L){return w.H.use(L)},lt.useActionState=function(L,ee,Me){return w.H.useActionState(L,ee,Me)},lt.useCallback=function(L,ee){return w.H.useCallback(L,ee)},lt.useContext=function(L){return w.H.useContext(L)},lt.useDebugValue=function(){},lt.useDeferredValue=function(L,ee){return w.H.useDeferredValue(L,ee)},lt.useEffect=function(L,ee){return w.H.useEffect(L,ee)},lt.useEffectEvent=function(L){return w.H.useEffectEvent(L)},lt.useId=function(){return w.H.useId()},lt.useImperativeHandle=function(L,ee,Me){return w.H.useImperativeHandle(L,ee,Me)},lt.useInsertionEffect=function(L,ee){return w.H.useInsertionEffect(L,ee)},lt.useLayoutEffect=function(L,ee){return w.H.useLayoutEffect(L,ee)},lt.useMemo=function(L,ee){return w.H.useMemo(L,ee)},lt.useOptimistic=function(L,ee){return w.H.useOptimistic(L,ee)},lt.useReducer=function(L,ee,Me){return w.H.useReducer(L,ee,Me)},lt.useRef=function(L){return w.H.useRef(L)},lt.useState=function(L){return w.H.useState(L)},lt.useSyncExternalStore=function(L,ee,Me){return w.H.useSyncExternalStore(L,ee,Me)},lt.useTransition=function(){return w.H.useTransition()},lt.version="19.3.1",lt}var i_;function wp(){return i_||(i_=1,sh.exports=Fy()),sh.exports}var Dt=wp();const By=Oy(Dt);var rh={exports:{}},rl={},oh={exports:{}},lh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var a_;function zy(){return a_||(a_=1,(function(o){function t(j,q){var $=j.length;j.push(q);e:for(;0<$;){var te=$-1>>>1,ue=j[te];if(0<l(ue,q))j[te]=q,j[$]=ue,$=te;else break e}}function i(j){return j.length===0?null:j[0]}function r(j){if(j.length===0)return null;var q=j[0],$=j.pop();if($!==q){j[0]=$;e:for(var te=0,ue=j.length,Se=ue>>>1;te<Se;){var ke=2*(te+1)-1,et=j[ke],L=ke+1,ee=j[L];if(0>l(et,$))L<ue&&0>l(ee,et)?(j[te]=ee,j[L]=$,te=L):(j[te]=et,j[ke]=$,te=ke);else if(L<ue&&0>l(ee,$))j[te]=ee,j[L]=$,te=L;else break e}}return q}function l(j,q){var $=j.sortIndex-q.sortIndex;return $!==0?$:j.id-q.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var m=[],g=[],x=1,v=null,_=3,T=!1,R=!1,U=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,C=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function D(j){for(var q=i(g);q!==null;){if(q.callback===null)r(g);else if(q.startTime<=j)r(g),q.sortIndex=q.expirationTime,t(m,q);else break;q=i(g)}}function F(j){if(U=!1,D(j),!R)if(i(m)!==null)R=!0,P||(P=!0,K());else{var q=i(g);q!==null&&le(F,q.startTime-j)}}var P=!1,S=-1,w=5,W=-1;function B(){return M?!0:!(o.unstable_now()-W<w)}function G(){if(M=!1,P){var j=o.unstable_now();W=j;var q=!0;try{e:{R=!1,U&&(U=!1,C(S),S=-1),T=!0;var $=_;try{t:{for(D(j),v=i(m);v!==null&&!(v.expirationTime>j&&B());){var te=v.callback;if(typeof te=="function"){v.callback=null,_=v.priorityLevel;var ue=te(v.expirationTime<=j);if(j=o.unstable_now(),typeof ue=="function"){v.callback=ue,D(j),q=!0;break t}v===i(m)&&r(m),D(j)}else r(m);v=i(m)}if(v!==null)q=!0;else{var Se=i(g);Se!==null&&le(F,Se.startTime-j),q=!1}}break e}finally{v=null,_=$,T=!1}q=void 0}}finally{q?K():P=!1}}}var K;if(typeof O=="function")K=function(){O(G)};else if(typeof MessageChannel<"u"){var de=new MessageChannel,X=de.port2;de.port1.onmessage=G,K=function(){X.postMessage(null)}}else K=function(){y(G,0)};function le(j,q){S=y(function(){j(o.unstable_now())},q)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(j){j.callback=null},o.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<j?Math.floor(1e3/j):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(j){switch(_){case 1:case 2:case 3:var q=3;break;default:q=_}var $=_;_=q;try{return j()}finally{_=$}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(j,q){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var $=_;_=j;try{return q()}finally{_=$}},o.unstable_scheduleCallback=function(j,q,$){var te=o.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?te+$:te):$=te,j){case 1:var ue=-1;break;case 2:ue=250;break;case 5:ue=1073741823;break;case 4:ue=1e4;break;default:ue=5e3}return ue=$+ue,j={id:x++,callback:q,priorityLevel:j,startTime:$,expirationTime:ue,sortIndex:-1},$>te?(j.sortIndex=$,t(g,j),i(m)===null&&j===i(g)&&(U?(C(S),S=-1):U=!0,le(F,$-te))):(j.sortIndex=ue,t(m,j),R||T||(R=!0,P||(P=!0,K()))),j},o.unstable_shouldYield=B,o.unstable_wrapCallback=function(j){var q=_;return function(){var $=_;_=q;try{return j.apply(this,arguments)}finally{_=$}}}})(lh)),lh}var s_;function Hy(){return s_||(s_=1,oh.exports=zy()),oh.exports}var ch={exports:{}},Bn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var r_;function Gy(){if(r_)return Bn;r_=1;var o=wp();function t(x){var v="https://react.dev/errors/"+x;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)v+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+x+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(x,v,_){var T=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:T==null?null:T===d?d:""+T,children:x,containerInfo:v,implementation:_}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(x,v){if(x==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Bn.browser=function(x){return{$$typeof:f,_reason:x}},Bn.createPortal=function(x,v){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(t(299));return h(x,v,null,_)},Bn.flushSync=function(x){var v=m.T,_=r.p;try{if(m.T=null,r.p=2,x)return x()}finally{m.T=v,r.p=_,r.d.f()}},Bn.preconnect=function(x,v){typeof x=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,r.d.C(x,v))},Bn.prefetchDNS=function(x){typeof x=="string"&&r.d.D(x)},Bn.preinit=function(x,v){if(typeof x=="string"&&v&&typeof v.as=="string"){var _=v.as,T=g(_,v.crossOrigin),R=typeof v.integrity=="string"?v.integrity:void 0,U=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;_==="style"?r.d.S(x,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:T,integrity:R,fetchPriority:U}):_==="script"&&r.d.X(x,{crossOrigin:T,integrity:R,fetchPriority:U,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},Bn.preinitModule=function(x,v){if(typeof x=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var _=g(v.as,v.crossOrigin);r.d.M(x,{crossOrigin:_,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}}else v==null&&r.d.M(x)},Bn.preload=function(x,v){if(typeof x=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var _=v.as,T=g(_,v.crossOrigin);r.d.L(x,_,{crossOrigin:T,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},Bn.preloadModule=function(x,v){if(typeof x=="string")if(v){var _=g(v.as,v.crossOrigin);r.d.m(x,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:_,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}else r.d.m(x)},Bn.requestFormReset=function(x){r.d.r(x)},Bn.unstable_batchedUpdates=function(x,v){return x(v)},Bn.useFormState=function(x,v,_){return m.H.useFormState(x,v,_)},Bn.useFormStatus=function(){return m.H.useHostTransitionStatus()},Bn.version="19.3.1",Bn}var o_;function Vy(){if(o_)return ch.exports;o_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),ch.exports=Gy(),ch.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var l_;function ky(){if(l_)return rl;l_=1;var o=Hy(),t=wp(),i=Vy();function r(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function f(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(f(e)!==e)throw Error(r(188))}function g(e){var n=e.alternate;if(!n){if(n=f(e),n===null)throw Error(r(188));return n!==e?null:e}for(var a=e,s=n;;){var c=a.return;if(c===null)break;var u=c.alternate;if(u===null){if(s=c.return,s!==null){a=s;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===a)return m(c),e;if(u===s)return m(c),n;u=u.sibling}throw Error(r(188))}if(a.return!==s.return)a=c,s=u;else{for(var p=!1,A=c.child;A;){if(A===a){p=!0,a=c,s=u;break}if(A===s){p=!0,s=c,a=u;break}A=A.sibling}if(!p){for(A=u.child;A;){if(A===a){p=!0,a=u,s=c;break}if(A===s){p=!0,s=u,a=c;break}A=A.sibling}if(!p)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?e:n}function x(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=x(e),n!==null)return n;e=e.sibling}return null}function v(e,n,a,s,c,u){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,s,c,u)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&v(e.child,n,a,s,c,u))return!0;e=e.sibling}return!1}function _(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function T(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function R(e){var n=[null,null],a=_(e);return a===null||U(n,e,a.child,{foundSelf:!1}),n}function U(e,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&U(e,n,a.child,s))return!0;a=a.sibling}return!1}function M(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(r(559))}}var y=null,C=null;function O(e,n,a){return e===a?!0:e===n?(y=e,!0):!1}function D(e,n,a){return e===a?(C=e,!1):e===n?(C!==null&&(y=e),!0):!1}function F(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function P(e,n,a){for(var s=0,c=e;c;c=a(c))s++;c=0;for(var u=n;u;u=a(u))c++;for(;0<s-c;)e=a(e),s--;for(;0<c-s;)n=a(n),c--;for(;s--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var S=Object.assign,w=Symbol.for("react.element"),W=Symbol.for("react.transitional.element"),B=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),K=Symbol.for("react.strict_mode"),de=Symbol.for("react.profiler"),X=Symbol.for("react.consumer"),le=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),$=Symbol.for("react.suspense_list"),te=Symbol.for("react.memo"),ue=Symbol.for("react.lazy"),Se=Symbol.for("react.activity"),ke=Symbol.for("react.legacy_hidden"),et=Symbol.for("react.memo_cache_sentinel"),L=Symbol.for("react.view_transition"),ee=Symbol.for("react.recoverable"),Me=Symbol.iterator;function Ee(e){return e===null||typeof e!="object"?null:(e=Me&&e[Me]||e["@@iterator"],typeof e=="function"?e:null)}var Te=Symbol.for("react.client.reference");function He(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Te?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case G:return"Fragment";case de:return"Profiler";case K:return"StrictMode";case q:return"Suspense";case $:return"SuspenseList";case Se:return"Activity";case L:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case B:return"Portal";case le:return e.displayName||"Context";case X:return(e._context.displayName||"Context")+".Consumer";case j:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case te:return n=e.displayName||null,n!==null?n:He(e.type)||"Memo";case ue:n=e._payload,e=e._init;try{return He(e(n))}catch{}}return null}var tt=Array.isArray,ye=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ge=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,St={pending:!1,data:null,method:null,action:null},gt=[],$t=-1;function Bt(e){return{current:e}}function Ut(e){0>$t||(e.current=gt[$t],gt[$t]=null,$t--)}function nt(e,n){$t++,gt[$t]=e.current,e.current=n}var dn=Bt(null),en=Bt(null),hn=Bt(null),Nn=Bt(null);function Dn(e,n){switch(nt(hn,n),nt(en,e),nt(dn,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?cv(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=cv(n),e=uv(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ut(dn),nt(dn,e)}function Y(){Ut(dn),Ut(en),Ut(hn)}function Hn(e){var n=e.memoizedState;n!==null&&(Hr._currentValue=n.memoizedState,nt(Nn,e)),n=dn.current;var a=uv(n,e.type);n!==a&&(nt(en,e),nt(dn,a))}function Ht(e){en.current===e&&(Ut(dn),Ut(en)),Nn.current===e&&(Ut(Nn),Hr._currentValue=St)}var qt,Ie;function Yt(e){if(qt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);qt=n&&n[1]||"",Ie=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+qt+e+Ie}var Je=!1;function st(e,n){if(!e||Je)return"";Je=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var _e=function(){throw Error()};if(Object.defineProperty(_e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_e,[])}catch(Be){var Z=Be}Reflect.construct(e,[],_e)}else{try{_e.call()}catch(Be){Z=Be}_e=!1;try{var oe=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_e=!0,new e}finally{_e&&(oe!==void 0?Object.defineProperty(e.prototype,"props",oe):delete e.prototype.props)}}}else{try{throw Error()}catch(Be){Z=Be}(_e=e())&&typeof _e.catch=="function"&&_e.catch(function(){})}}catch(Be){if(Be&&Z&&typeof Be.stack=="string")return[Be.stack,Z.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=s.DetermineComponentFrameRoot(),p=u[0],A=u[1];if(p&&A){var z=p.split(`
`),J=A.split(`
`);for(c=s=0;s<z.length&&!z[s].includes("DetermineComponentFrameRoot");)s++;for(;c<J.length&&!J[c].includes("DetermineComponentFrameRoot");)c++;if(s===z.length||c===J.length)for(s=z.length-1,c=J.length-1;1<=s&&0<=c&&z[s]!==J[c];)c--;for(;1<=s&&0<=c;s--,c--)if(z[s]!==J[c]){if(s!==1||c!==1)do if(s--,c--,0>c||z[s]!==J[c]){var ce=`
`+z[s].replace(" at new "," at ");return e.displayName&&ce.includes("<anonymous>")&&(ce=ce.replace("<anonymous>",e.displayName)),ce}while(1<=s&&0<=c);break}}}finally{Je=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Yt(a):""}function I(e,n){switch(e.tag){case 26:case 27:case 5:return Yt(e.type);case 16:return Yt("Lazy");case 13:return e.child!==n&&n!==null?Yt("Suspense Fallback"):Yt("Suspense");case 19:return Yt("SuspenseList");case 0:case 15:return st(e.type,!1);case 11:return st(e.type.render,!1);case 1:return st(e.type,!0);case 31:return Yt("Activity");case 30:return Yt("ViewTransition");default:return""}}function b(e){try{var n="",a=null;do n+=I(e,a),a=e,e=e.return;while(e);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var ie=Object.prototype.hasOwnProperty,Ae=o.unstable_scheduleCallback,xe=o.unstable_cancelCallback,Ne=o.unstable_shouldYield,Oe=o.unstable_requestPaint,he=o.unstable_now,ge=o.unstable_getCurrentPriorityLevel,De=o.unstable_ImmediatePriority,H=o.unstable_UserBlockingPriority,me=o.unstable_NormalPriority,pe=o.unstable_LowPriority,Le=o.unstable_IdlePriority,Re=o.log,Ue=o.unstable_setDisableYieldValue,Ke=null,$e=null;function be(e){if(typeof Re=="function"&&Ue(e),$e&&typeof $e.setStrictMode=="function")try{$e.setStrictMode(Ke,e)}catch{}}var We=Math.clz32?Math.clz32:Ot,ut=Math.log,ze=Math.LN2;function Ot(e){return e>>>=0,e===0?32:31-(ut(e)/ze|0)|0}var nn=256,si=262144,ys=4194304;function Di(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function $s(e,n,a){var s=e.pendingLanes;if(s===0)return 0;var c=0,u=e.suspendedLanes,p=e.pingedLanes;e=e.warmLanes;var A=s&134217727;return A!==0?(s=A&~u,s!==0?c=Di(s):(p&=A,p!==0?c=Di(p):a||(a=A&~e,a!==0&&(c=Di(a))))):(A=s&~u,A!==0?c=Di(A):p!==0?c=Di(p):a||(a=s&~e,a!==0&&(c=Di(a)))),c===0?0:n!==0&&n!==c&&(n&u)===0&&(u=c&-c,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:c}function Ia(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function fo(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var s=31-We(a),c=1<<s;n|=e[s],a&=~c}return n}function da(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function er(){var e=ys;return ys<<=1,(ys&62914560)===0&&(ys=4194304),e}function tr(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Fa(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function nr(e,n,a,s,c,u){var p=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var A=e.entanglements,z=e.expirationTimes,J=e.hiddenUpdates;for(a=p&~a;0<a;){var ce=31-We(a),_e=1<<ce;A[ce]=0,z[ce]=-1;var Z=J[ce];if(Z!==null)for(J[ce]=null,ce=0;ce<Z.length;ce++){var oe=Z[ce];oe!==null&&(oe.lane&=-536870913)}a&=~_e}s!==0&&ho(e,s,0),u!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=u&~(p&~n))}function ho(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var s=31-We(n);e.entangledLanes|=n,e.entanglements[s]=e.entanglements[s]|1073741824|a&261930}function po(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var s=31-We(a),c=1<<s;c&n|e[s]&n&&(e[s]|=n),a&=~c}}function Ba(e,n){var a=n&-n;return a=(a&42)!==0?1:mo(a),(a&(e.suspendedLanes|n))!==0?0:a}function mo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ir(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function go(){var e=Ge.p;return e!==0?e:(e=window.event,e===void 0?32:Yv(e.type))}function Al(e,n){var a=Ge.p;try{return Ge.p=e,n()}finally{Ge.p=a}}var Li=Math.random().toString(36).slice(2),Mn="__reactFiber$"+Li,Ln="__reactProps$"+Li,N="__reactContainer$"+Li,V="__reactEvents$"+Li,fe="__reactListeners$"+Li,ae="__reactHandles$"+Li,re="__reactResources$"+Li,Ce="__reactMarker$"+Li,Xe="__reactLoad$"+Li;function we(e){delete e[Mn],delete e[Ln],delete e[fe],delete e[ae]}function Fe(e){var n;if(n=e[Mn])return n;for(var a=e.parentNode;a;){if(n=a[N]||a[Mn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=Rv(e);e!==null;){if(a=e[Mn])return a;e=Rv(e)}return n}e=a,a=e.parentNode}return null}function Ye(e){if(e=e[Mn]||e[N]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function it(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(r(33))}function ft(e){var n=e[re];return n||(n=e[re]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Pe(e){e[Ce]=!0}function _t(e){e[Xe]=void 0}var an=new Set,Gt={};function At(e,n){sn(e,n),sn(e+"Capture",n)}function sn(e,n){for(Gt[e]=n,e=0;e<n.length;e++)an.add(n[e])}var je=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),bn={},wt={};function ha(e){return ie.call(wt,e)?!0:ie.call(bn,e)?!1:je.test(e)?wt[e]=!0:(bn[e]=!0,!1)}var rt=!1;function Es(){var e=rt;return rt=!1,e}function ri(e,n,a){if(ha(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function vi(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function dt(e,n,a,s){if(s===null)e.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,s)}}function Pt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Qn(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Jt(e,n,a){var s=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var c=s.get,u=s.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(p){a=""+p,u.call(this,p)}}),Object.defineProperty(e,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(p){a=""+p},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function cn(e){if(!e._valueTracker){var n=Qn(e)?"checked":"value";e._valueTracker=Jt(e,n,""+e[n])}}function _i(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return e&&(s=Qn(e)?e.checked?"true":"false":e.value),e=s,e!==a?(n.setValue(e),!0):!1}var Rl=/[\n"\\]/g;function xi(e){return e.replace(Rl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Ou(e,n,a,s,c,u,p,A){e.name="",p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"?e.type=p:e.removeAttribute("type"),n!=null?p==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Pt(n)):e.value!==""+Pt(n)&&(e.value=""+Pt(n)):p!=="submit"&&p!=="reset"||e.removeAttribute("value"),n!=null?p==="number"&&e.value==n?Pu(e,Pt(e.value)):Pu(e,Pt(n)):a!=null?Pu(e,Pt(a)):s!=null&&e.removeAttribute("value"),c==null&&u!=null&&(e.defaultChecked=!!u),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?e.name=""+Pt(A):e.removeAttribute("name")}function Jp(e,n,a,s,c,u,p,A){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){cn(e);return}a=a!=null?""+Pt(a):"",n=n!=null?""+Pt(n):a,A||n===e.value||(e.value=n),e.defaultValue=n}s=s??c,s=typeof s!="function"&&typeof s!="symbol"&&!!s,e.checked=A?e.checked:!!s,e.defaultChecked=!!s,p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"&&(e.name=p),cn(e)}function Pu(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function ar(e,n,a,s){if(e=e.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<e.length;a++)c=n.hasOwnProperty("$"+e[a].value),e[a].selected!==c&&(e[a].selected=c),c&&s&&(e[a].defaultSelected=!0)}else{for(a=""+Pt(a),n=null,c=0;c<e.length;c++){if(e[c].value===a){e[c].selected=!0,s&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function $p(e,n,a){if(n!=null&&(n=""+Pt(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+Pt(a):""}function em(e,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(tt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=Pt(n),e.defaultValue=a,s=e.textContent,s===a&&s!==""&&s!==null&&(e.value=s),cn(e)}function sr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var nS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function tm(e,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":s?e.setProperty(n,a):typeof a!="number"||a===0||nS.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function nm(e,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(e=e.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?e.setProperty(s,""):s==="float"?e.cssFloat="":e[s]="",rt=!0);for(var c in n)s=n[c],n.hasOwnProperty(c)&&a[c]!==s&&(tm(e,c,s),rt=!0)}else for(var u in n)n.hasOwnProperty(u)&&tm(e,u,n[u])}function Iu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var iS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),aS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Cl(e){return aS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function qi(){}var Fu=null;function Bu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var rr=null,or=null;function im(e){var n=Ye(e);if(n&&(e=n.stateNode)){var a=e[Ln]||null;e:switch(e=n.stateNode,n.type){case"input":if(Ou(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+xi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==e&&s.form===e.form){var c=s[Ln]||null;if(!c)throw Error(r(90));Ou(s,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===e.form&&_i(s)}break e;case"textarea":$p(e,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&ar(e,!!a.multiple,n,!1)}}}var zu=!1;function am(e,n,a){if(zu)return e(n,a);zu=!0;try{var s=e(n);return s}finally{if(zu=!1,(rr!==null||or!==null)&&(Cc(),rr&&(n=rr,e=or,or=rr=null,im(n),e)))for(n=0;n<e.length;n++)im(e[n])}}function vo(e,n){var a=e.stateNode;if(a===null)return null;var s=a[Ln]||null;if(s===null)return null;a=s[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var pa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Hu=!1;if(pa)try{var _o={};Object.defineProperty(_o,"passive",{get:function(){Hu=!0}}),window.addEventListener("test",_o,_o),window.removeEventListener("test",_o,_o)}catch{Hu=!1}var za=null,Gu=null,wl=null;function sm(){if(wl)return wl;var e,n=Gu,a=n.length,s,c="value"in za?za.value:za.textContent,u=c.length;for(e=0;e<a&&n[e]===c[e];e++);var p=a-e;for(s=1;s<=p&&n[a-s]===c[u-s];s++);return wl=c.slice(e,1<s?1-s:void 0)}function Nl(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Dl(){return!0}function rm(){return!1}function Wn(e){function n(a,s,c,u,p){this._reactName=a,this._targetInst=c,this.type=s,this.nativeEvent=u,this.target=p,this.currentTarget=null;for(var A in e)e.hasOwnProperty(A)&&(a=e[A],this[A]=a?a(u):u[A]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Dl:rm,this.isPropagationStopped=rm,this}return S(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Dl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Dl)},persist:function(){},isPersistent:Dl}),n}var Ha={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ll=Wn(Ha),xo=S({},Ha,{view:0,detail:0}),sS=Wn(xo),Vu,ku,So,Ul=S({},xo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==So&&(So&&e.type==="mousemove"?(Vu=e.screenX-So.screenX,ku=e.screenY-So.screenY):ku=Vu=0,So=e),Vu)},movementY:function(e){return"movementY"in e?e.movementY:ku}}),om=Wn(Ul),rS=S({},Ul,{dataTransfer:0}),oS=Wn(rS),lS=S({},xo,{relatedTarget:0}),Xu=Wn(lS),cS=S({},Ha,{animationName:0,elapsedTime:0,pseudoElement:0}),uS=Wn(cS),fS=S({},Ha,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),dS=Wn(fS),hS=S({},Ha,{data:0}),lm=Wn(hS),pS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},mS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},gS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vS(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=gS[e])?!!n[e]:!1}function Wu(){return vS}var _S=S({},xo,{key:function(e){if(e.key){var n=pS[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Nl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?mS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wu,charCode:function(e){return e.type==="keypress"?Nl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Nl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),xS=Wn(_S),SS=S({},Ul,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),cm=Wn(SS),MS=S({},Ha,{submitter:0}),yS=Wn(MS),ES=S({},xo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wu}),TS=Wn(ES),bS=S({},Ha,{propertyName:0,elapsedTime:0,pseudoElement:0}),AS=Wn(bS),RS=S({},Ul,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),CS=Wn(RS),wS=S({},Ha,{newState:0,oldState:0,source:0}),NS=Wn(wS),DS=[9,13,27,32],qu=pa&&"CompositionEvent"in window,Mo=null;pa&&"documentMode"in document&&(Mo=document.documentMode);var LS=pa&&"TextEvent"in window&&!Mo,um=pa&&(!qu||Mo&&8<Mo&&11>=Mo),fm=" ",dm=!1;function hm(e,n){switch(e){case"keyup":return DS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function pm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var lr=!1;function US(e,n){switch(e){case"compositionend":return pm(n);case"keypress":return n.which!==32?null:(dm=!0,fm);case"textInput":return e=n.data,e===fm&&dm?null:e;default:return null}}function OS(e,n){if(lr)return e==="compositionend"||!qu&&hm(e,n)?(e=sm(),wl=Gu=za=null,lr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return um&&n.locale!=="ko"?null:n.data;default:return null}}var PS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!PS[e.type]:n==="textarea"}function gm(e,n,a,s){rr?or?or.push(s):or=[s]:rr=s,n=Oc(n,"onChange"),0<n.length&&(a=new Ll("onChange","change",null,a,s),e.push({event:a,listeners:n}))}var yo=null,Eo=null;function IS(e){iv(e,0)}function Ol(e){var n=it(e);if(_i(n))return e}function vm(e,n){if(e==="change")return n}var _m=!1;if(pa){var Yu;if(pa){var ju="oninput"in document;if(!ju){var xm=document.createElement("div");xm.setAttribute("oninput","return;"),ju=typeof xm.oninput=="function"}Yu=ju}else Yu=!1;_m=Yu&&(!document.documentMode||9<document.documentMode)}function Sm(){yo&&(yo.detachEvent("onpropertychange",Mm),Eo=yo=null)}function Mm(e){if(e.propertyName==="value"&&Ol(Eo)){var n=[];gm(n,Eo,e,Bu(e)),am(IS,n)}}function FS(e,n,a){e==="focusin"?(Sm(),yo=n,Eo=a,yo.attachEvent("onpropertychange",Mm)):e==="focusout"&&Sm()}function BS(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ol(Eo)}function zS(e,n){if(e==="click")return Ol(n)}function HS(e,n){if(e==="input"||e==="change")return Ol(n)}function GS(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var oi=typeof Object.is=="function"?Object.is:GS;function To(e,n){if(oi(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var c=a[s];if(!ie.call(n,c)||!oi(e[c],n[c]))return!1}return!0}function Zu(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ym(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Em(e,n){var a=ym(e);e=0;for(var s;a;){if(a.nodeType===3){if(s=e+a.textContent.length,e<=n&&s>=n)return{node:a,offset:n-e};e=s}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=ym(a)}}function Tm(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Tm(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function bm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Zu(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Zu(e.document)}return n}function Ku(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var VS=pa&&"documentMode"in document&&11>=document.documentMode,cr=null,Qu=null,bo=null,Ju=!1;function Am(e,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Ju||cr==null||cr!==Zu(s)||(s=cr,"selectionStart"in s&&Ku(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),bo&&To(bo,s)||(bo=s,s=Oc(Qu,"onSelect"),0<s.length&&(n=new Ll("onSelect","select",null,n,a),e.push({event:n,listeners:s}),n.target=cr)))}function Ts(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var ur={animationend:Ts("Animation","AnimationEnd"),animationiteration:Ts("Animation","AnimationIteration"),animationstart:Ts("Animation","AnimationStart"),transitionrun:Ts("Transition","TransitionRun"),transitionstart:Ts("Transition","TransitionStart"),transitioncancel:Ts("Transition","TransitionCancel"),transitionend:Ts("Transition","TransitionEnd")},$u={},Rm={};pa&&(Rm=document.createElement("div").style,"AnimationEvent"in window||(delete ur.animationend.animation,delete ur.animationiteration.animation,delete ur.animationstart.animation),"TransitionEvent"in window||delete ur.transitionend.transition);function bs(e){if($u[e])return $u[e];if(!ur[e])return e;var n=ur[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Rm)return $u[e]=n[a];return e}var Cm=bs("animationend"),wm=bs("animationiteration"),Nm=bs("animationstart"),kS=bs("transitionrun"),XS=bs("transitionstart"),WS=bs("transitioncancel"),Dm=bs("transitionend"),Lm=new Map,ef="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ef.push("scrollEnd");function Ui(e,n){Lm.set(e,n),At(n,[e])}var qS=0;function ma(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Fi.identifierPrefix;var a=qS++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function Um(e){if(e==null||typeof e=="string")return e;var n=null,a=Nr;if(a!==null)for(var s=0;s<a.length;s++){var c=e[a[s]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??e.default}function ga(e,n){return e=Um(e),n=Um(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Pl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Si=[],fr=0,tf=0;function Il(){for(var e=fr,n=tf=fr=0;n<e;){var a=Si[n];Si[n++]=null;var s=Si[n];Si[n++]=null;var c=Si[n];Si[n++]=null;var u=Si[n];if(Si[n++]=null,s!==null&&c!==null){var p=s.pending;p===null?c.next=c:(c.next=p.next,p.next=c),s.pending=c}u!==0&&Om(a,c,u)}}function Fl(e,n,a,s){Si[fr++]=e,Si[fr++]=n,Si[fr++]=a,Si[fr++]=s,tf|=s,e.lanes|=s,e=e.alternate,e!==null&&(e.lanes|=s)}function nf(e,n,a,s){return Fl(e,n,a,s),Bl(e)}function As(e,n){return Fl(e,null,null,n),Bl(e)}function Om(e,n,a){e.lanes|=a;var s=e.alternate;s!==null&&(s.lanes|=a);for(var c=!1,u=e.return;u!==null;)u.childLanes|=a,s=u.alternate,s!==null&&(s.childLanes|=a),u.tag===22&&(e=u.stateNode,e===null||e._visibility&1||(c=!0)),e=u,u=u.return;return e.tag===3?(u=e.stateNode,c&&n!==null&&(c=31-We(a),e=u.hiddenUpdates,s=e[c],s===null?e[c]=[n]:s.push(n),n.lane=a|536870912),u):null}function Bl(e){if(50<Yo)throw Yo=0,Rc=null,Error(r(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var dr={};function YS(e,n,a,s){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(e,n,a,s){return new YS(e,n,a,s)}function af(e){return e=e.prototype,!(!e||!e.isReactComponent)}function va(e,n){var a=e.alternate;return a===null?(a=Jn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Pm(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function zl(e,n,a,s,c,u){var p=0;if(s=e,typeof s=="function")af(s)&&(p=1);else if(typeof s=="string")p=My(e,a,dn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(s){case Se:return e=Jn(31,a,n,c),e.elementType=Se,e.lanes=u,e;case G:return Rs(a.children,c,u,n);case K:p=8,c|=24;break;case de:return e=Jn(12,a,n,c|2),e.elementType=de,e.lanes=u,e;case q:return e=Jn(13,a,n,c),e.elementType=q,e.lanes=u,e;case $:return e=Jn(19,a,n,c),e.elementType=$,e.lanes=u,e;case ke:case L:return e=c|32,e=Jn(30,a,n,e),e.elementType=L,e.lanes=u,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case le:p=10;break e;case X:p=9;break e;case j:p=11;break e;case te:p=14;break e;case ue:p=16,s=null;break e}p=29,a=Error(r(130,e===null?"null":typeof e,"")),s=null}return n=Jn(p,a,n,c),n.elementType=e,n.type=s,n.lanes=u,n}function Rs(e,n,a,s){return e=Jn(7,e,s,n),e.lanes=a,e}function sf(e,n,a){return e=Jn(6,e,null,n),e.lanes=a,e}function Im(e){var n=Jn(18,null,null,0);return n.stateNode=e,n}function rf(e,n,a){return n=Jn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Fm=new WeakMap;function Mi(e,n){if(typeof e=="object"&&e!==null){var a=Fm.get(e);return a!==void 0?a:(n={value:e,source:n,stack:b(n)},Fm.set(e,n),n)}return{value:e,source:n,stack:b(n)}}var hr=[],pr=0,Hl=null,Ao=0,yi=[],Ei=0,Ga=null,Yi=1,ji="";function _a(e,n){hr[pr++]=Ao,hr[pr++]=Hl,Hl=e,Ao=n}function Bm(e,n,a){yi[Ei++]=Yi,yi[Ei++]=ji,yi[Ei++]=Ga,Ga=e;var s=Yi;e=ji;var c=32-We(s)-1;s&=~(1<<c),a+=1;var u=32-We(n)+c;if(30<u){var p=c-c%5;u=(s&(1<<p)-1).toString(32),s>>=p,c-=p,Yi=1<<32-We(n)+c|a<<c|s,ji=u+e}else Yi=1<<u|a<<c|s,ji=e}function Gl(e){e.return!==null&&(_a(e,1),Bm(e,1,0))}function of(e){for(;e===Hl;)Hl=hr[--pr],hr[pr]=null,Ao=hr[--pr],hr[pr]=null;for(;e===Ga;)Ga=yi[--Ei],yi[Ei]=null,ji=yi[--Ei],yi[Ei]=null,Yi=yi[--Ei],yi[Ei]=null}function zm(e,n){yi[Ei++]=Yi,yi[Ei++]=ji,yi[Ei++]=Ga,Yi=n.id,ji=n.overflow,Ga=e}var An=null,Kt=null,xt=!1,Va=null,Ti=!1,lf=Error(r(519));function ka(e){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ro(Mi(n,e)),lf}function Hm(e){var n=e.stateNode,a=e.type,s=e.memoizedProps;switch(n[Mn]=e,n[Ln]=s,a){case"dialog":yt("cancel",n),yt("close",n);break;case"iframe":case"object":case"embed":yt("load",n);break;case"video":case"audio":for(a=0;a<Zo.length;a++)yt(Zo[a],n);break;case"source":yt("error",n);break;case"img":case"image":case"link":yt("error",n),yt("load",n);break;case"details":yt("toggle",n);break;case"input":yt("invalid",n),Jp(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":yt("invalid",n);break;case"textarea":yt("invalid",n),em(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||ov(n.textContent,a)?(s.popover!=null&&(yt("beforetoggle",n),yt("toggle",n)),s.onScroll!=null&&yt("scroll",n),s.onScrollEnd!=null&&yt("scrollend",n),s.onClick!=null&&(n.onclick=qi),n=!0):n=!1,n||ka(e,!0)}function Vl(e){for(An=e.return;An;)switch(An.tag){case 5:case 31:case 13:Ti=!1;return;case 27:case 3:Ti=!0;return;default:An=An.return}}function mr(e){if(e!==An)return!1;if(!xt)return Vl(e),xt=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Bd(e.type,e.memoizedProps)),a=!a),a&&Kt&&ka(e),Vl(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Kt=Av(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Kt=Av(e)}else n===27?(n=Kt,ss(e.type)?(e=Yd,Yd=null,Kt=e):Kt=n):Kt=An?Ai(e.stateNode.nextSibling):null;return!0}function Cs(){Kt=An=null,xt=!1}function cf(){var e=Va;return e!==null&&(ti===null?ti=e:ti.push.apply(ti,e),Va=null),e}function Ro(e){Va===null?Va=[e]:Va.push(e)}var uf=Bt(null),ws=null,xa=null;function Xa(e,n,a){nt(uf,n._currentValue),n._currentValue=a}function Sa(e){e._currentValue=uf.current,Ut(uf)}function kl(e,n,a){for(;e!==null;){var s=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),e===a)break;e=e.return}}function ff(e,n,a,s){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var u=c.dependencies;if(u!==null){var p=c.child;u=u.firstContext;e:for(;u!==null;){var A=u;u=c;for(var z=0;z<n.length;z++)if(A.context===n[z]){u.lanes|=a,A=u.alternate,A!==null&&(A.lanes|=a),kl(u.return,a,e),s||(p=null);break e}u=A.next}}else if(c.tag===18){if(p=c.return,p===null)throw Error(r(341));p.lanes|=a,u=p.alternate,u!==null&&(u.lanes|=a),kl(p,a,e),p=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,p=c.alternate,p!==null&&(p.lanes|=a),kl(c.return,a,e),p=c.child,p=p!==null?p.sibling:null):p=c.child;if(p!==null)p.return=c;else for(p=c;p!==null;){if(p===e){p=null;break}if(c=p.sibling,c!==null){c.return=p.return,p=c;break}p=p.return}c=p}}function Ns(e,n,a,s){e=null;for(var c=n,u=!1;c!==null;){if(!u){if((c.flags&524288)!==0)u=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var p=c.alternate;if(p===null)throw Error(r(387));if(p=p.memoizedProps,p!==null){var A=c.type;oi(c.pendingProps.value,p.value)||(e!==null?e.push(A):e=[A])}}else if(c===Nn.current){if(p=c.alternate,p===null)throw Error(r(387));p.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push(Hr):e=[Hr])}c=c.return}return e!==null&&ff(n,e,a,s),n.flags|=262144,e!==null}function Xl(e){for(e=e.firstContext;e!==null;){if(!oi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ds(e){ws=e,xa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Un(e){return Gm(ws,e)}function Wl(e,n){return ws===null&&Ds(e),Gm(e,n)}function Gm(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},xa===null){if(e===null)throw Error(r(308));xa=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else xa=xa.next=n;return a}var jS=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,s){e.push(s)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},ZS=o.unstable_scheduleCallback,KS=o.unstable_NormalPriority,gn={$$typeof:le,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function df(){return{controller:new jS,data:new Map,refCount:0}}function Co(e){e.refCount--,e.refCount===0&&ZS(KS,function(){e.controller.abort()})}function Vm(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var s=n[e];a.indexOf(s)===-1&&a.push(s)}}}var wo=null;function QS(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var No=null,hf=0,Ls=0,gr=null;function JS(e,n){if(No===null){var a=No=[];hf=0,Ls=wd(),gr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return hf++,n.then(km,km),n}function km(){if(--hf===0&&(wo=null,No!==null)){gr!==null&&(gr.status="fulfilled");var e=No;No=null,Ls=0,gr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function $S(e,n){var a=[],s={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return e.then(function(){s.status="fulfilled",s.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(s.status="rejected",s.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),s}var Xm=ye.S;ye.S=function(e,n){if(I0=he(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&JS(e,n),wo!==null)for(var a=Or;a!==null;)Vm(a,wo),a=a.next;if(a=e.types,a!==null){for(var s=Or;s!==null;)Vm(s,a),s=s.next;if(Ls!==0){s=wo,s===null&&(s=wo=[]);for(var c=0;c<a.length;c++){var u=a[c];s.indexOf(u)===-1&&s.push(u)}}}Xm!==null&&Xm(e,n)};var Us=Bt(null);function pf(){var e=Us.current;return e!==null?e:Zt.pooledCache}function ql(e,n){n===null?nt(Us,Us.current):nt(Us,n.pool)}function Wm(){var e=pf();return e===null?null:{parent:gn._currentValue,pool:e}}var vr=Error(r(460)),mf=Error(r(474)),Yl=Error(r(542)),jl={then:function(){}};function qm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Ym(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(qi,qi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Zm(e),e===void 0&&!("reason"in n)?Error(r(600)):e;default:if(typeof n.status=="string")n.then(qi,qi);else{if(e=Zt,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=n,e.status="pending",e.then(function(s){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=s}},function(s){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Zm(e),e}throw Ps=n,vr}}function Os(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ps=a,vr):a}}var Ps=null;function jm(){if(Ps===null)throw Error(r(459));var e=Ps;return Ps=null,e}function Zm(e){if(e===vr||e===Yl)throw Error(r(483))}var _r=null,Do=0;function Zl(e){var n=Do;return Do+=1,_r===null&&(_r=[]),Ym(_r,e,n)}function Wa(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Kl(e,n){throw n.$$typeof===w?Error(r(525)):(e=Object.prototype.toString.call(n),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Km(e){function n(Q,k){if(e){var ne=Q.deletions;ne===null?(Q.deletions=[k],Q.flags|=16):ne.push(k)}}function a(Q,k){if(!e)return null;for(;k!==null;)n(Q,k),k=k.sibling;return null}function s(Q){for(var k=new Map;Q!==null;)Q.key===null?k.set(Q.index,Q):k.set(Q.key,Q),Q=Q.sibling;return k}function c(Q,k){return Q=va(Q,k),Q.index=0,Q.sibling=null,Q}function u(Q,k,ne){return Q.index=ne,e?(ne=Q.alternate,ne!==null?(ne=ne.index,ne<k?(Q.flags|=2,k):ne):(Q.flags|=134217730,k)):(Q.flags|=1048576,k)}function p(Q){return e&&Q.alternate===null&&(Q.flags|=134217730),Q}function A(Q,k,ne,ve){return k===null||k.tag!==6?(k=sf(ne,Q.mode,ve),k.return=Q,k):(k=c(k,ne),k.return=Q,k)}function z(Q,k,ne,ve){var qe=ne.type;return qe===G?(Q=ce(Q,k,ne.props.children,ve,ne.key),Wa(Q,ne),Q):k!==null&&(k.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===ue&&Os(qe)===k.type)?(k=c(k,ne.props),Wa(k,ne),k.return=Q,k):(k=zl(ne.type,ne.key,ne.props,null,Q.mode,ve),Wa(k,ne),k.return=Q,k)}function J(Q,k,ne,ve){return k===null||k.tag!==4||k.stateNode.containerInfo!==ne.containerInfo||k.stateNode.implementation!==ne.implementation?(k=rf(ne,Q.mode,ve),k.return=Q,k):(k=c(k,ne.children||[]),k.return=Q,k)}function ce(Q,k,ne,ve,qe){return k===null||k.tag!==7?(k=Rs(ne,Q.mode,ve,qe),k.return=Q,k):(k=c(k,ne),k.return=Q,k)}function _e(Q,k,ne){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=sf(""+k,Q.mode,ne),k.return=Q,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case W:return ne=zl(k.type,k.key,k.props,null,Q.mode,ne),Wa(ne,k),ne.return=Q,ne;case B:return k=rf(k,Q.mode,ne),k.return=Q,k;case ue:return k=Os(k),_e(Q,k,ne)}if(tt(k)||Ee(k))return k=Rs(k,Q.mode,ne,null),k.return=Q,k;if(typeof k.then=="function")return _e(Q,Zl(k),ne);if(k.$$typeof===le)return _e(Q,Wl(Q,k),ne);Kl(Q,k)}return null}function Z(Q,k,ne,ve){var qe=k!==null?k.key:null;if(typeof ne=="string"&&ne!==""||typeof ne=="number"||typeof ne=="bigint")return qe!==null?null:A(Q,k,""+ne,ve);if(typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case W:return ne.key===qe?z(Q,k,ne,ve):null;case B:return ne.key===qe?J(Q,k,ne,ve):null;case ue:return ne=Os(ne),Z(Q,k,ne,ve)}if(tt(ne)||Ee(ne))return qe!==null?null:ce(Q,k,ne,ve,null);if(typeof ne.then=="function")return Z(Q,k,Zl(ne),ve);if(ne.$$typeof===le)return Z(Q,k,Wl(Q,ne),ve);Kl(Q,ne)}return null}function oe(Q,k,ne,ve,qe){if(typeof ve=="string"&&ve!==""||typeof ve=="number"||typeof ve=="bigint")return Q=Q.get(ne)||null,A(k,Q,""+ve,qe);if(typeof ve=="object"&&ve!==null){switch(ve.$$typeof){case W:return Q=Q.get(ve.key===null?ne:ve.key)||null,z(k,Q,ve,qe);case B:return Q=Q.get(ve.key===null?ne:ve.key)||null,J(k,Q,ve,qe);case ue:return ve=Os(ve),oe(Q,k,ne,ve,qe)}if(tt(ve)||Ee(ve))return Q=Q.get(ne)||null,ce(k,Q,ve,qe,null);if(typeof ve.then=="function")return oe(Q,k,ne,Zl(ve),qe);if(ve.$$typeof===le)return oe(Q,k,ne,Wl(k,ve),qe);Kl(k,ve)}return null}function Be(Q,k,ne,ve){for(var qe=null,bt=null,Qe=k,at=k=0,xn=null;Qe!==null&&at<ne.length;at++){Qe.index>at?(xn=Qe,Qe=null):xn=Qe.sibling;var Nt=Z(Q,Qe,ne[at],ve);if(Nt===null){Qe===null&&(Qe=xn);break}e&&Qe&&Nt.alternate===null&&n(Q,Qe),k=u(Nt,k,at),bt===null?qe=Nt:bt.sibling=Nt,bt=Nt,Qe=xn}if(at===ne.length)return a(Q,Qe),xt&&_a(Q,at),qe;if(Qe===null){for(;at<ne.length;at++)Qe=_e(Q,ne[at],ve),Qe!==null&&(k=u(Qe,k,at),bt===null?qe=Qe:bt.sibling=Qe,bt=Qe);return xt&&_a(Q,at),qe}for(Qe=s(Qe);at<ne.length;at++)xn=oe(Qe,Q,at,ne[at],ve),xn!==null&&(e&&(Nt=xn.alternate,Nt!==null&&Qe.delete(Nt.key===null?at:Nt.key)),k=u(xn,k,at),bt===null?qe=xn:bt.sibling=xn,bt=xn);return e&&Qe.forEach(function(us){return n(Q,us)}),xt&&_a(Q,at),qe}function Ze(Q,k,ne,ve){if(ne==null)throw Error(r(151));for(var qe=null,bt=null,Qe=k,at=k=0,xn=null,Nt=ne.next();Qe!==null&&!Nt.done;at++,Nt=ne.next()){Qe.index>at?(xn=Qe,Qe=null):xn=Qe.sibling;var us=Z(Q,Qe,Nt.value,ve);if(us===null){Qe===null&&(Qe=xn);break}e&&Qe&&us.alternate===null&&n(Q,Qe),k=u(us,k,at),bt===null?qe=us:bt.sibling=us,bt=us,Qe=xn}if(Nt.done)return a(Q,Qe),xt&&_a(Q,at),qe;if(Qe===null){for(;!Nt.done;at++,Nt=ne.next())Nt=_e(Q,Nt.value,ve),Nt!==null&&(k=u(Nt,k,at),bt===null?qe=Nt:bt.sibling=Nt,bt=Nt);return xt&&_a(Q,at),qe}for(Qe=s(Qe);!Nt.done;at++,Nt=ne.next())Nt=oe(Qe,Q,at,Nt.value,ve),Nt!==null&&(e&&(xn=Nt.alternate,xn!==null&&Qe.delete(xn.key===null?at:xn.key)),k=u(Nt,k,at),bt===null?qe=Nt:bt.sibling=Nt,bt=Nt);return e&&Qe.forEach(function(Uy){return n(Q,Uy)}),xt&&_a(Q,at),qe}function pt(Q,k,ne,ve){if(typeof ne=="object"&&ne!==null&&ne.type===G&&ne.key===null&&ne.props.ref===void 0&&(ne=ne.props.children),typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case W:e:{for(var qe=ne.key;k!==null;){if(k.key===qe){if(qe=ne.type,qe===G){if(k.tag===7){a(Q,k.sibling),ve=c(k,ne.props.children),Wa(ve,ne),ve.return=Q,Q=ve;break e}}else if(k.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===ue&&Os(qe)===k.type){a(Q,k.sibling),ve=c(k,ne.props),Wa(ve,ne),ve.return=Q,Q=ve;break e}a(Q,k);break}else n(Q,k);k=k.sibling}ne.type===G?(ve=Rs(ne.props.children,Q.mode,ve,ne.key),Wa(ve,ne),ve.return=Q,Q=ve):(ve=zl(ne.type,ne.key,ne.props,null,Q.mode,ve),Wa(ve,ne),ve.return=Q,Q=ve)}return p(Q);case B:e:{for(qe=ne.key;k!==null;){if(k.key===qe)if(k.tag===4&&k.stateNode.containerInfo===ne.containerInfo&&k.stateNode.implementation===ne.implementation){a(Q,k.sibling),ve=c(k,ne.children||[]),ve.return=Q,Q=ve;break e}else{a(Q,k);break}else n(Q,k);k=k.sibling}ve=rf(ne,Q.mode,ve),ve.return=Q,Q=ve}return p(Q);case ue:return ne=Os(ne),pt(Q,k,ne,ve)}if(tt(ne))return Be(Q,k,ne,ve);if(Ee(ne)){if(qe=Ee(ne),typeof qe!="function")throw Error(r(150));return ne=qe.call(ne),Ze(Q,k,ne,ve)}if(typeof ne.then=="function")return pt(Q,k,Zl(ne),ve);if(ne.$$typeof===le)return pt(Q,k,Wl(Q,ne),ve);Kl(Q,ne)}return typeof ne=="string"&&ne!==""||typeof ne=="number"||typeof ne=="bigint"?(ne=""+ne,k!==null&&k.tag===6?(a(Q,k.sibling),ve=c(k,ne),ve.return=Q,Q=ve):(a(Q,k),ve=sf(ne,Q.mode,ve),ve.return=Q,Q=ve),p(Q)):a(Q,k)}return function(Q,k,ne,ve){try{Do=0;var qe=pt(Q,k,ne,ve);return _r=null,qe}catch(Qe){if(Qe===vr||Qe===Yl)throw Qe;var bt=Jn(29,Qe,null,Q.mode);return bt.lanes=ve,bt.return=Q,bt}finally{}}}var Is=Km(!0),Qm=Km(!1),qa=!1;function gf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function vf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ya(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ja(e,n,a){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,(It&2)!==0){var c=s.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),s.pending=n,n=Bl(e),Om(e,null,a),n}return Fl(e,s,n,a),Bl(e)}function Lo(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,po(e,a)}}function _f(e,n){var a=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var c=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var p={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?c=u=p:u=u.next=p,a=a.next}while(a!==null);u===null?c=u=n:u=u.next=n}else c=u=n;a={baseState:s.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:s.shared,callbacks:s.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var xf=!1;function Uo(){if(xf){var e=gr;if(e!==null)throw e}}function Oo(e,n,a,s){xf=!1;var c=e.updateQueue;qa=!1;var u=c.firstBaseUpdate,p=c.lastBaseUpdate,A=c.shared.pending;if(A!==null){c.shared.pending=null;var z=A,J=z.next;z.next=null,p===null?u=J:p.next=J,p=z;var ce=e.alternate;ce!==null&&(ce=ce.updateQueue,A=ce.lastBaseUpdate,A!==p&&(A===null?ce.firstBaseUpdate=J:A.next=J,ce.lastBaseUpdate=z))}if(u!==null){var _e=c.baseState;p=0,ce=J=z=null,A=u;do{var Z=A.lane&-536870913,oe=Z!==A.lane;if(oe?(Tt&Z)===Z:(s&Z)===Z){Z!==0&&Z===Ls&&(xf=!0),ce!==null&&(ce=ce.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});e:{var Be=e,Ze=A;Z=n;var pt=a;switch(Ze.tag){case 1:if(Be=Ze.payload,typeof Be=="function"){_e=Be.call(pt,_e,Z);break e}_e=Be;break e;case 3:Be.flags=Be.flags&-65537|128;case 0:if(Be=Ze.payload,Z=typeof Be=="function"?Be.call(pt,_e,Z):Be,Z==null)break e;_e=S({},_e,Z);break e;case 2:qa=!0}}Z=A.callback,Z!==null&&(e.flags|=64,oe&&(e.flags|=8192),oe=c.callbacks,oe===null?c.callbacks=[Z]:oe.push(Z))}else oe={lane:Z,tag:A.tag,payload:A.payload,callback:A.callback,next:null},ce===null?(J=ce=oe,z=_e):ce=ce.next=oe,p|=Z;if(A=A.next,A===null){if(A=c.shared.pending,A===null)break;oe=A,A=oe.next,oe.next=null,c.lastBaseUpdate=oe,c.shared.pending=null}}while(!0);ce===null&&(z=_e),c.baseState=z,c.firstBaseUpdate=J,c.lastBaseUpdate=ce,u===null&&(c.shared.lanes=0),ts|=p,e.lanes=p,e.memoizedState=_e}}function Jm(e,n){if(typeof e!="function")throw Error(r(191,e));e.call(n)}function $m(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Jm(a[e],n)}var Za=Bt(null),Ql=Bt(0);function eg(e,n){e=ba,nt(Ql,e),nt(Za,n),ba=e|n.baseLanes}function Sf(){nt(Ql,ba),nt(Za,Za.current)}function Mf(){ba=Ql.current,Ut(Za),Ut(Ql)}var On=Bt(null),Gn=null;function Ka(e){var n=e.alternate;nt(Pn,Pn.current&1),nt(On,e),Gn===null&&(n===null||Za.current!==null||n.memoizedState!==null)&&(Gn=e)}function yf(e){nt(Pn,Pn.current),nt(On,e),Gn===null&&(Gn=e)}function tg(e){e.tag===22?(nt(Pn,Pn.current),nt(On,e),Gn===null&&(Gn=e)):Qa()}function Qa(){nt(Pn,Pn.current),nt(On,On.current)}function li(e){Ut(On),Gn===e&&(Gn=null),Ut(Pn)}var Pn=Bt(0);function Po(e,n){nt(On,On.current),nt(Pn,n)}function Ef(e){Ut(Pn),Ut(On),Gn===e&&(Gn=null)}function Jl(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Wd(a)||qd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ma=0,ht=null,jt=null,vn=null,$l=!1,xr=!1,Fs=!1,ec=0,Io=0,Sr=null,eM=0;function un(){throw Error(r(321))}function Tf(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!oi(e[a],n[a]))return!1;return!0}function bf(e,n,a,s,c,u){return Ma=u,ht=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,ye.H=e===null||e.memoizedState===null?Bg:zg,Fs=!1,u=a(s,c),Fs=!1,xr&&(u=ig(n,a,s,c)),ng(e),u}function ng(e){ye.H=oc;var n=jt!==null&&jt.next!==null;if(Ma=0,vn=jt=ht=null,$l=!1,Io=0,Sr=null,n)throw Error(r(300));e===null||_n||(e=e.dependencies,e!==null&&Xl(e)&&(_n=!0))}function ig(e,n,a,s){ht=e;var c=0;do{if(xr&&(Sr=null),Io=0,xr=!1,25<=c)throw Error(r(301));if(c+=1,vn=jt=null,e.updateQueue!=null){var u=e.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}ye.H=lM,u=n(a,s)}while(xr);return u}function tM(){var e=ye.H,n=e.useState()[0];return n=typeof n.then=="function"?Fo(n):n,e=e.useState()[0],(jt!==null?jt.memoizedState:null)!==e&&(ht.flags|=1024),n}function Af(){var e=ec!==0;return ec=0,e}function Rf(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Cf(e){if($l){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}$l=!1}Ma=0,vn=jt=ht=null,xr=!1,Io=ec=0,Sr=null}function qn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vn===null?ht.memoizedState=vn=e:vn=vn.next=e,vn}function pn(){if(jt===null){var e=ht.alternate;e=e!==null?e.memoizedState:null}else e=jt.next;var n=vn===null?ht.memoizedState:vn.next;if(n!==null)vn=n,jt=e;else{if(e===null)throw ht.alternate===null?Error(r(467)):Error(r(310));jt=e,e={memoizedState:jt.memoizedState,baseState:jt.baseState,baseQueue:jt.baseQueue,queue:jt.queue,next:null},vn===null?ht.memoizedState=vn=e:vn=vn.next=e}return vn}function tc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Fo(e){var n=Io;return Io+=1,Sr===null&&(Sr=[]),e=Ym(Sr,e,n),n=ht,(vn===null?n.memoizedState:vn.next)===null&&(n=n.alternate,ye.H=n===null||n.memoizedState===null?Bg:zg),e}function nc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Fo(e);if(e.$$typeof===ee)return;if(e.$$typeof===le)return Un(e)}throw Error(r(438,String(e)))}function wf(e){var n=null,a=ht.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=ht.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=tc(),ht.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),s=0;s<e;s++)a[s]=et;return n.index++,a}function ya(e,n){return typeof n=="function"?n(e):n}function ic(e){var n=pn();return Nf(n,jt,e)}function Nf(e,n,a){var s=e.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var c=e.baseQueue,u=s.pending;if(u!==null){if(c!==null){var p=c.next;c.next=u.next,u.next=p}n.baseQueue=c=u,s.pending=null}if(u=e.baseState,c===null)e.memoizedState=u;else{n=c.next;var A=p=null,z=null,J=n,ce=!1;do{var _e=J.lane&-536870913;if(_e!==J.lane?(Tt&_e)===_e:(Ma&_e)===_e){var Z=J.revertLane;if(Z===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),_e===Ls&&(ce=!0);else if((Ma&Z)===Z){J=J.next,Z===Ls&&(ce=!0);continue}else _e={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},z===null?(A=z=_e,p=u):z=z.next=_e,ht.lanes|=Z,ts|=Z;_e=J.action,Fs&&a(u,_e),u=J.hasEagerState?J.eagerState:a(u,_e)}else Z={lane:_e,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},z===null?(A=z=Z,p=u):z=z.next=Z,ht.lanes|=_e,ts|=_e;J=J.next}while(J!==null&&J!==n);if(z===null?p=u:z.next=A,!oi(u,e.memoizedState)&&(_n=!0,ce&&(a=gr,a!==null)))throw a;e.memoizedState=u,e.baseState=p,e.baseQueue=z,s.lastRenderedState=u}return c===null&&(s.lanes=0),[e.memoizedState,s.dispatch]}function Df(e){var n=pn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=e;var s=a.dispatch,c=a.pending,u=n.memoizedState;if(c!==null){a.pending=null;var p=c=c.next;do u=e(u,p.action),p=p.next;while(p!==c);oi(u,n.memoizedState)||(_n=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,s]}function ag(e,n,a){var s=ht,c=pn(),u=xt;if(u){if(a===void 0)throw Error(r(407));a=a()}else a=n();var p=!oi((jt||c).memoizedState,a);if(p&&(c.memoizedState=a,_n=!0),c=c.queue,Of(og.bind(null,s,c,e),[e]),e=c.getSnapshot!==n||p||vn!==null&&(vn.memoizedState.tag&1)!==0,Mr(e?9:8,{destroy:void 0},rg.bind(null,s,c,a,n),null),e){if(s.flags|=2048,Zt===null)throw Error(r(349));u||(Ma&127)!==0||sg(s,n,a)}return a}function sg(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=ht.updateQueue,n===null?(n=tc(),ht.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function rg(e,n,a,s){n.value=a,n.getSnapshot=s,lg(n)&&cg(e)}function og(e,n,a){return a(function(){lg(n)&&cg(e)})}function lg(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!oi(e,a)}catch{return!0}}function cg(e){var n=As(e,2);n!==null&&ni(n,e,2)}function Lf(e){var n=qn();if(typeof e=="function"){var a=e;if(e=a(),Fs){be(!0);try{a()}finally{be(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:e},n}function ug(e,n,a,s){return e.baseState=a,Nf(e,jt,typeof s=="function"?s:ya)}function nM(e,n,a,s,c){if(rc(e))throw Error(r(485));if(e=n.action,e!==null){var u={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(p){u.listeners.push(p)}};ye.T!==null?a(!0):u.isTransition=!1,s(u),a=n.pending,a===null?(u.next=n.pending=u,fg(n,u)):(u.next=a.next,n.pending=a.next=u)}}function fg(e,n){var a=n.action,s=n.payload,c=e.state;if(n.isTransition){var u=ye.T,p={};p.types=u!==null?u.types:null,ye.T=p;try{var A=a(c,s),z=ye.S;z!==null&&z(p,A),dg(e,n,A)}catch(J){Uf(e,n,J)}finally{u!==null&&p.types!==null&&(u.types=p.types),ye.T=u}}else try{u=a(c,s),dg(e,n,u)}catch(J){Uf(e,n,J)}}function dg(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){hg(e,n,s)},function(s){return Uf(e,n,s)}):hg(e,n,a)}function hg(e,n,a){n.status="fulfilled",n.value=a,pg(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,fg(e,a)))}function Uf(e,n,a){var s=e.pending;if(e.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,pg(n),n=n.next;while(n!==s)}e.action=null}function pg(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function mg(e,n){return n}function gg(e,n){if(xt){var a=Zt.formState;if(a!==null){e:{var s=ht;if(xt){if(Kt){t:{for(var c=Kt,u=Ti;c.nodeType!==8;){if(!u){c=null;break t}if(c=Ai(c.nextSibling),c===null){c=null;break t}}u=c.data,c=u==="F!"||u==="F"?c:null}if(c){Kt=Ai(c.nextSibling),s=c.data==="F!";break e}}ka(s)}s=!1}s&&(n=a[0])}}return a=qn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:mg,lastRenderedState:n},a.queue=s,a=Pg.bind(null,ht,s),s.dispatch=a,s=Lf(!1),u=zf.bind(null,ht,!1,s.queue),s=qn(),c={state:n,dispatch:null,action:e,pending:null},s.queue=c,a=nM.bind(null,ht,c,u,a),c.dispatch=a,s.memoizedState=e,[n,a,!1]}function vg(e){var n=pn();return _g(n,jt,e)}function _g(e,n,a){if(n=Nf(e,n,mg)[0],e=ic(ya)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Fo(n)}catch(p){throw p===vr?Yl:p}else s=n;n=pn();var c=n.queue,u=c.dispatch;return a!==n.memoizedState&&(ht.flags|=2048,Mr(9,{destroy:void 0},iM.bind(null,c,a),null)),[s,u,e]}function iM(e,n){e.action=n}function xg(e){var n=pn(),a=jt;if(a!==null)return _g(n,a,e);pn(),n=n.memoizedState,a=pn();var s=a.queue.dispatch;return a.memoizedState=e,[n,s,!1]}function Mr(e,n,a,s){return e={tag:e,create:a,deps:s,inst:n,next:null},n=ht.updateQueue,n===null&&(n=tc(),ht.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(s=a.next,a.next=e,e.next=s,n.lastEffect=e),e}function Sg(){return pn().memoizedState}function ac(e,n,a,s){var c=qn();ht.flags|=e,c.memoizedState=Mr(1|n,{destroy:void 0},a,s===void 0?null:s)}function sc(e,n,a,s){var c=pn();s=s===void 0?null:s;var u=c.memoizedState.inst;jt!==null&&s!==null&&Tf(s,jt.memoizedState.deps)?c.memoizedState=Mr(n,u,a,s):(ht.flags|=e,c.memoizedState=Mr(1|n,u,a,s))}function Mg(e,n){ac(8390656,8,e,n)}function Of(e,n){sc(2048,8,e,n)}function aM(e){ht.flags|=4;var n=ht.updateQueue;if(n===null)n=tc(),ht.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function yg(e){var n=pn().memoizedState;return aM({ref:n,nextImpl:e}),function(){if((It&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Eg(e,n){return sc(4,2,e,n)}function Tg(e,n){return sc(4,4,e,n)}function bg(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Ag(e,n,a){a=a!=null?a.concat([e]):null,sc(4,4,bg.bind(null,n,e),a)}function Pf(){}function Rg(e,n){var a=pn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Tf(n,s[1])?s[0]:(a.memoizedState=[e,n],e)}function Cg(e,n){var a=pn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Tf(n,s[1]))return s[0];if(s=e(),Fs){be(!0);try{e()}finally{be(!1)}}return a.memoizedState=[s,n],s}function If(e,n,a){return a===void 0||(Ma&1073741824)!==0&&(Tt&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=B0(),ht.lanes|=e,ts|=e,a)}function wg(e,n,a,s){return oi(a,n)?a:Za.current!==null?(e=If(e,a,s),oi(e,n)||(_n=!0),e):(Ma&106)===0||(Ma&1073741824)!==0&&(Tt&261930)===0?(_n=!0,e.memoizedState=a):(e=B0(),ht.lanes|=e,ts|=e,n)}function Ng(e,n,a,s,c){var u=Ge.p;Ge.p=u!==0&&8>u?u:8;var p=ye.T,A={};A.types=p!==null?p.types:null,ye.T=A,zf(e,!1,n,a);try{var z=c(),J=ye.S;if(J!==null&&J(A,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var ce=$S(z,s);Bo(e,n,ce,di(e))}else Bo(e,n,s,di(e))}catch(_e){Bo(e,n,{then:function(){},status:"rejected",reason:_e},di())}finally{Ge.p=u,p!==null&&A.types!==null&&(p.types=A.types),ye.T=p}}function sM(){}function Ff(e,n,a,s){if(e.tag!==5)throw Error(r(476));var c=Dg(e).queue;Ng(e,c,n,St,a===null?sM:function(){return Lg(e),a(s)})}function Dg(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:St,baseState:St,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:St},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Lg(e){var n=Dg(e);n.next===null&&(n=e.alternate.memoizedState),Bo(e,n.next.queue,{},di())}function Bf(){return Un(Hr)}function Ug(){return pn().memoizedState}function Og(){return pn().memoizedState}function rM(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=di();e=Ya(a);var s=ja(n,e,a);s!==null&&(ni(s,n,a),Lo(s,n,a)),n={cache:df()},e.payload=n;return}n=n.return}}function oM(e,n,a){var s=di();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},rc(e)?Ig(n,a):(a=nf(e,n,a,s),a!==null&&(ni(a,e,s),Fg(a,n,s)))}function Pg(e,n,a){var s=di();Bo(e,n,a,s)}function Bo(e,n,a,s){var c={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(rc(e))Ig(n,c);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var p=n.lastRenderedState,A=u(p,a);if(c.hasEagerState=!0,c.eagerState=A,oi(A,p))return Fl(e,n,c,0),Zt===null&&Il(),!1}catch{}finally{}if(a=nf(e,n,c,s),a!==null)return ni(a,e,s),Fg(a,n,s),!0}return!1}function zf(e,n,a,s){if(s={lane:2,revertLane:wd(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},rc(e)){if(n)throw Error(r(479))}else n=nf(e,a,s,2),n!==null&&ni(n,e,2)}function rc(e){var n=e.alternate;return e===ht||n!==null&&n===ht}function Ig(e,n){xr=$l=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Fg(e,n,a){if((a&4194048)!==0){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,po(e,a)}}var oc={readContext:Un,use:nc,useCallback:un,useContext:un,useEffect:un,useImperativeHandle:un,useLayoutEffect:un,useInsertionEffect:un,useMemo:un,useReducer:un,useRef:un,useState:un,useDebugValue:un,useDeferredValue:un,useTransition:un,useSyncExternalStore:un,useId:un,useHostTransitionStatus:un,useFormState:un,useActionState:un,useOptimistic:un,useMemoCache:un,useCacheRefresh:un,useEffectEvent:un},Bg={readContext:Un,use:nc,useCallback:function(e,n){return qn().memoizedState=[e,n===void 0?null:n],e},useContext:Un,useEffect:Mg,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,ac(4194308,4,bg.bind(null,n,e),a)},useLayoutEffect:function(e,n){return ac(4194308,4,e,n)},useInsertionEffect:function(e,n){ac(4,2,e,n)},useMemo:function(e,n){var a=qn();n=n===void 0?null:n;var s=e();if(Fs){be(!0);try{e()}finally{be(!1)}}return a.memoizedState=[s,n],s},useReducer:function(e,n,a){var s=qn();if(a!==void 0){var c=a(n);if(Fs){be(!0);try{a(n)}finally{be(!1)}}}else c=n;return s.memoizedState=s.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},s.queue=e,e=e.dispatch=oM.bind(null,ht,e),[s.memoizedState,e]},useRef:function(e){var n=qn();return e={current:e},n.memoizedState=e},useState:function(e){e=Lf(e);var n=e.queue,a=Pg.bind(null,ht,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Pf,useDeferredValue:function(e,n){var a=qn();return If(a,e,n)},useTransition:function(){var e=Lf(!1);return e=Ng.bind(null,ht,e.queue,!0,!1),qn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var s=ht,c=qn();if(xt){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Zt===null)throw Error(r(349));(Tt&127)!==0||sg(s,n,a)}c.memoizedState=a;var u={value:a,getSnapshot:n};return c.queue=u,Mg(og.bind(null,s,u,e),[e]),s.flags|=2048,Mr(9,{destroy:void 0},rg.bind(null,s,u,a,n),null),a},useId:function(){var e=qn(),n=Zt.identifierPrefix;if(xt){var a=ji,s=Yi;a=(s&~(1<<32-We(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ec++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=eM++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Bf,useFormState:gg,useActionState:gg,useOptimistic:function(e){var n=qn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=zf.bind(null,ht,!0,a),a.dispatch=n,[e,n]},useMemoCache:wf,useCacheRefresh:function(){return qn().memoizedState=rM.bind(null,ht)},useEffectEvent:function(e){var n=qn(),a={impl:e};return n.memoizedState=a,function(){if((It&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},zg={readContext:Un,use:nc,useCallback:Rg,useContext:Un,useEffect:Of,useImperativeHandle:Ag,useInsertionEffect:Eg,useLayoutEffect:Tg,useMemo:Cg,useReducer:ic,useRef:Sg,useState:function(){return ic(ya)},useDebugValue:Pf,useDeferredValue:function(e,n){var a=pn();return wg(a,jt.memoizedState,e,n)},useTransition:function(){var e=ic(ya)[0],n=pn().memoizedState;return[typeof e=="boolean"?e:Fo(e),n]},useSyncExternalStore:ag,useId:Ug,useHostTransitionStatus:Bf,useFormState:vg,useActionState:vg,useOptimistic:function(e,n){var a=pn();return ug(a,jt,e,n)},useMemoCache:wf,useCacheRefresh:Og,useEffectEvent:yg},lM={readContext:Un,use:nc,useCallback:Rg,useContext:Un,useEffect:Of,useImperativeHandle:Ag,useInsertionEffect:Eg,useLayoutEffect:Tg,useMemo:Cg,useReducer:Df,useRef:Sg,useState:function(){return Df(ya)},useDebugValue:Pf,useDeferredValue:function(e,n){var a=pn();return jt===null?If(a,e,n):wg(a,jt.memoizedState,e,n)},useTransition:function(){var e=Df(ya)[0],n=pn().memoizedState;return[typeof e=="boolean"?e:Fo(e),n]},useSyncExternalStore:ag,useId:Ug,useHostTransitionStatus:Bf,useFormState:xg,useActionState:xg,useOptimistic:function(e,n){var a=pn();return jt!==null?ug(a,jt,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:wf,useCacheRefresh:Og,useEffectEvent:yg};function Hf(e,n,a,s){n=e.memoizedState,a=a(s,n),a=a==null?n:S({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Gf={enqueueSetState:function(e,n,a){e=e._reactInternals;var s=di(),c=Ya(s);c.payload=n,a!=null&&(c.callback=a),n=ja(e,c,s),n!==null&&(ni(n,e,s),Lo(n,e,s))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var s=di(),c=Ya(s);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=ja(e,c,s),n!==null&&(ni(n,e,s),Lo(n,e,s))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=di(),s=Ya(a);s.tag=2,n!=null&&(s.callback=n),n=ja(e,s,a),n!==null&&(ni(n,e,a),Lo(n,e,a))}};function Hg(e,n,a,s,c,u,p){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,u,p):n.prototype&&n.prototype.isPureReactComponent?!To(a,s)||!To(c,u):!0}function Gg(e,n,a,s){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==e&&Gf.enqueueReplaceState(n,n.state,null)}function Bs(e,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(e=e.defaultProps){a===n&&(a=S({},a));for(var c in e)a[c]===void 0&&(a[c]=e[c])}return a}function Vg(e){Pl(e)}function kg(e){console.error(e)}function Xg(e){Pl(e)}function lc(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function Wg(e,n,a){try{var s=e.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Vf(e,n,a){return a=Ya(a),a.tag=3,a.payload={element:null},a.callback=function(){lc(e,n)},a}function qg(e){return e=Ya(e),e.tag=3,e}function Yg(e,n,a,s){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var u=s.value;e.payload=function(){return c(u)},e.callback=function(){Wg(n,a,s)}}var p=a.stateNode;p!==null&&typeof p.componentDidCatch=="function"&&(e.callback=function(){Wg(n,a,s),typeof c!="function"&&(ns===null?ns=new Set([this]):ns.add(this));var A=s.stack;this.componentDidCatch(s.value,{componentStack:A!==null?A:""})})}function cM(e,n,a,s,c){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Ns(n,a,c,!0),a=On.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Gn===null?wc():a.alternate===null&&fn===0&&(fn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,s===jl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Ad(e,s,c)),!1;case 22:return a.flags|=65536,s===jl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Ad(e,s,c)),!1}throw Error(r(435,a.tag))}return Ad(e,s,c),wc(),!1}if(xt)return n=On.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,s!==lf&&(e=Error(r(422),{cause:s}),Ro(Mi(e,a)))):(s!==lf&&(n=Error(r(423),{cause:s}),Ro(Mi(n,a))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,s=Mi(s,a),c=Vf(e.stateNode,s,c),_f(e,c),fn!==4&&(fn=2)),!1;var u=Error(r(520),{cause:s});if(u=Mi(u,a),qo===null?qo=[u]:qo.push(u),fn!==4&&(fn=2),n===null)return!0;s=Mi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=c&-c,a.lanes|=e,e=Vf(a.stateNode,s,e),_f(a,e),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(ns===null||!ns.has(u))))return a.flags|=65536,c&=-c,a.lanes|=c,c=qg(c),Yg(c,e,a,s),_f(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var kf=Error(r(461)),_n=!1;function yn(e,n,a,s){n.child=e===null?Qm(n,null,a,s):Is(n,e.child,a,s)}function jg(e,n,a,s,c){a=a.render;var u=n.ref;if("ref"in s){var p={};for(var A in s)A!=="ref"&&(p[A]=s[A])}else p=s;return Ds(n),s=bf(e,n,a,p,u,c),A=Af(),e!==null&&!_n?(Rf(e,n,c),Ea(e,n,c)):(xt&&A&&Gl(n),n.flags|=1,yn(e,n,s,c),n.child)}function Zg(e,n,a,s,c){if(e===null){var u=a.type;return typeof u=="function"&&!af(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,Kg(e,n,u,s,c)):(e=zl(a.type,null,s,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(u=e.child,!Qf(e,c)){var p=u.memoizedProps;if(a=a.compare,a=a!==null?a:To,a(p,s)&&e.ref===n.ref)return Ea(e,n,c)}return n.flags|=1,e=va(u,s),e.ref=n.ref,e.return=n,n.child=e}function Kg(e,n,a,s,c){if(e!==null){var u=e.memoizedProps;if(To(u,s)&&e.ref===n.ref)if(_n=!1,n.pendingProps=s=u,Qf(e,c))(e.flags&131072)!==0&&(_n=!0);else return n.lanes=e.lanes,Ea(e,n,c)}return Xf(e,n,a,s,c)}function Qg(e,n,a,s){var c=s.children,u=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,e!==null){for(s=n.child=e.child,c=0;s!==null;)c=c|s.lanes|s.childLanes,s=s.sibling;s=c&~u}else s=0,n.child=null;return Jg(e,n,u,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&ql(n,u!==null?u.cachePool:null),u!==null?eg(n,u):Sf(),tg(n);else return s=n.lanes=536870912,Jg(e,n,u!==null?u.baseLanes|a:a,a,s)}else u!==null?(ql(n,u.cachePool),eg(n,u),Qa(),n.memoizedState=null):(e!==null&&ql(n,null),Sf(),Qa());return yn(e,n,c,a),n.child}function zo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Jg(e,n,a,s,c){var u=pf();return u=u===null?null:{parent:gn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},e!==null&&ql(n,null),Sf(),tg(n),e!==null&&Ns(e,n,s,!0),n.childLanes=c,null}function cc(e,n){return n=uc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function $g(e,n,a){return Is(n,e.child,null,a),e=cc(n,n.pendingProps),e.flags|=2,li(n),n.memoizedState=null,e}function uM(e,n,a){var s=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(xt){if(s.mode==="hidden")return e=cc(n,s),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},zo(null,e);if(yf(n),(e=Kt)?(e=bv(e,Ti),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ga!==null?{id:Yi,overflow:ji}:null,retryLane:536870912,hydrationErrors:null},a=Im(e),a.return=n,n.child=a,An=n,Kt=null)):e=null,e===null)throw ka(n);return n.lanes=536870912,null}return cc(n,s)}var u=e.memoizedState;if(u!==null){var p=u.dehydrated;if(yf(n),c)if(n.flags&256)n.flags&=-257,n=$g(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(r(558));else if(_n||Ns(e,n,a,!1),c=(a&e.childLanes)!==0,_n||c){if(Za.current===null){if(s=Zt,s!==null&&(p=Ba(s,a),p!==0&&p!==u.retryLane))throw u.retryLane=p,As(e,p),ni(s,e,p),kf;wc()}n=$g(e,n,a)}else e=u.treeContext,Kt=Ai(p.nextSibling),An=n,xt=!0,Va=null,Ti=!1,e!==null&&zm(n,e),n=cc(n,s),n.flags|=134221824;return n}return e=va(e.child,{mode:s.mode,children:s.children}),e.ref=n.ref,n.child=e,e.return=n,e}function yr(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Xf(e,n,a,s,c){return Ds(n),a=bf(e,n,a,s,void 0,c),s=Af(),e!==null&&!_n?(Rf(e,n,c),Ea(e,n,c)):(xt&&s&&Gl(n),n.flags|=1,yn(e,n,a,c),n.child)}function e0(e,n,a,s,c,u){return Ds(n),n.updateQueue=null,a=ig(n,s,a,c),ng(e),s=Af(),e!==null&&!_n?(Rf(e,n,u),Ea(e,n,u)):(xt&&s&&Gl(n),n.flags|=1,yn(e,n,a,u),n.child)}function t0(e,n,a,s,c){if(Ds(n),n.stateNode===null){var u=dr,p=a.contextType;typeof p=="object"&&p!==null&&(u=Un(p)),u=new a(s,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Gf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=s,u.state=n.memoizedState,u.refs={},gf(n),p=a.contextType,u.context=typeof p=="object"&&p!==null?Un(p):dr,u.state=n.memoizedState,p=a.getDerivedStateFromProps,typeof p=="function"&&(Hf(n,a,p,s),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(p=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),p!==u.state&&Gf.enqueueReplaceState(u,u.state,null),Oo(n,s,u,c),Uo(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(e===null){u=n.stateNode;var A=n.memoizedProps,z=Bs(a,A);u.props=z;var J=u.context,ce=a.contextType;p=dr,typeof ce=="object"&&ce!==null&&(p=Un(ce));var _e=a.getDerivedStateFromProps;ce=typeof _e=="function"||typeof u.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,ce||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(A||J!==p)&&Gg(n,u,s,p),qa=!1;var Z=n.memoizedState;u.state=Z,Oo(n,s,u,c),Uo(),J=n.memoizedState,A||Z!==J||qa?(typeof _e=="function"&&(Hf(n,a,_e,s),J=n.memoizedState),(z=qa||Hg(n,a,z,s,Z,J,p))?(ce||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=J),u.props=s,u.state=J,u.context=p,s=z):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{u=n.stateNode,vf(e,n),p=n.memoizedProps,ce=Bs(a,p),u.props=ce,_e=n.pendingProps,Z=u.context,J=a.contextType,z=dr,typeof J=="object"&&J!==null&&(z=Un(J)),A=a.getDerivedStateFromProps,(J=typeof A=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(p!==_e||Z!==z)&&Gg(n,u,s,z),qa=!1,Z=n.memoizedState,u.state=Z,Oo(n,s,u,c),Uo();var oe=n.memoizedState;p!==_e||Z!==oe||qa||e!==null&&e.dependencies!==null&&Xl(e.dependencies)?(typeof A=="function"&&(Hf(n,a,A,s),oe=n.memoizedState),(ce=qa||Hg(n,a,ce,s,Z,oe,z)||e!==null&&e.dependencies!==null&&Xl(e.dependencies))?(J||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(s,oe,z),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(s,oe,z)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||p===e.memoizedProps&&Z===e.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&Z===e.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=oe),u.props=s,u.state=oe,u.context=z,s=ce):(typeof u.componentDidUpdate!="function"||p===e.memoizedProps&&Z===e.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&Z===e.memoizedState||(n.flags|=1024),s=!1)}return u=s,yr(e,n),s=(n.flags&128)!==0,u||s?(u=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,e!==null&&s?(n.child=Is(n,e.child,null,c),n.child=Is(n,null,a,c)):yn(e,n,a,c),n.memoizedState=u.state,e=n.child):e=Ea(e,n,c),e}function n0(e,n,a,s){return Cs(),n.flags|=256,yn(e,n,a,s),n.child}var Wf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function qf(e){return{baseLanes:e,cachePool:Wm()}}function Yf(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=fi),e}function i0(e,n,a){var s=n.pendingProps,c=!1,u=(n.flags&128)!==0,p;if((p=u)||(p=e!==null&&e.memoizedState===null?!1:(Pn.current&2)!==0),p&&(c=!0,n.flags&=-129),p=(n.flags&32)!==0,n.flags&=-33,e===null){if(xt){if(c?Ka(n):Qa(),(e=Kt)?(e=bv(e,Ti),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ga!==null?{id:Yi,overflow:ji}:null,retryLane:536870912,hydrationErrors:null},a=Im(e),a.return=n,n.child=a,An=n,Kt=null)):e=null,e===null)throw ka(n);return qd(e)?n.lanes=32:n.lanes=536870912,null}return u=s.children,s=s.fallback,c?(Qa(),c=n.mode,u=uc({mode:"hidden",children:u},c),s=Rs(s,c,a,null),u.return=n,s.return=n,u.sibling=s,n.child=u,s=n.child,s.memoizedState=qf(a),s.childLanes=Yf(e,p,a),n.memoizedState=Wf,zo(null,s)):(Ka(n),jf(n,u))}var A=e.memoizedState;if(A!==null){var z=A.dehydrated;if(z!==null)return fM(e,n,u,p,s,z,A,a)}return c?(Qa(),c=s.fallback,u=n.mode,A=e.child,z=A.sibling,s=va(A,{mode:"hidden",children:s.children}),s.subtreeFlags=A.subtreeFlags&1206910976,z!==null?c=va(z,c):(c=Rs(c,u,a,null),c.flags|=2),c.return=n,s.return=n,s.sibling=c,n.child=s,zo(null,s),s=n.child,c=e.child.memoizedState,c===null?c=qf(a):(u=c.cachePool,u!==null?(A=gn._currentValue,u=u.parent!==A?{parent:A,pool:A}:u):u=Wm(),c={baseLanes:c.baseLanes|a,cachePool:u}),s.memoizedState=c,s.childLanes=Yf(e,p,a),n.memoizedState=Wf,zo(e.child,s)):(Ka(n),a=e.child,e=a.sibling,a=va(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,e!==null&&(p=n.deletions,p===null?(n.deletions=[e],n.flags|=16):p.push(e)),n.child=a,n.memoizedState=null,a)}function jf(e,n){return n=uc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function uc(e,n){return e=Jn(22,e,null,n),e.lanes=0,e}function fc(e,n,a){return Is(n,e.child,null,a),e=jf(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function fM(e,n,a,s,c,u,p,A){if(a)return n.flags&256?(Ka(n),n.flags&=-257,fc(e,n,A)):n.memoizedState!==null?(Qa(),n.child=e.child,n.flags|=128,null):(Qa(),u=c.fallback,p=n.mode,c=uc({mode:"visible",children:c.children},p),u=Rs(u,p,A,null),u.flags|=2,c.return=n,u.return=n,c.sibling=u,n.child=c,Is(n,e.child,null,A),c=n.child,c.memoizedState=qf(A),c.childLanes=Yf(e,s,A),n.memoizedState=Wf,zo(null,c));if(Ka(n),qd(u)){if(s=u.nextSibling&&u.nextSibling.dataset,s)var z=s.dgst;return s=z,s!==""&&(c=Error(r(419)),c.stack="",c.digest=s,Ro({value:c,source:null,stack:null})),fc(e,n,A)}if(_n||Ns(e,n,A,!1),s=(A&e.childLanes)!==0,_n||s){if(Za.current!==null)return fc(e,n,A);if(s=Zt,s!==null&&(c=Ba(s,A),c!==0&&c!==p.retryLane))throw p.retryLane=c,As(e,c),ni(s,e,c),kf;return Wd(u)||wc(),fc(e,n,A)}return Wd(u)?(n.flags|=192,n.child=e.child,null):(e=p.treeContext,Kt=Ai(u.nextSibling),An=n,xt=!0,Va=null,Ti=!1,e!==null&&zm(n,e),n=jf(n,c.children),n.flags|=134221824,n)}function a0(e,n,a){e.lanes|=n;var s=e.alternate;s!==null&&(s.lanes|=n),kl(e.return,n,a)}function s0(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&Jl(a)===null&&(n=e),e=e.sibling}return n}function dc(e,n,a,s,c,u){var p=e.memoizedState;p===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:c,treeForkCount:u}:(p.isBackwards=n,p.rendering=null,p.renderingStartTime=0,p.last=s,p.tail=a,p.tailMode=c,p.treeForkCount=u)}function Zf(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function Kf(e,n,a){var s=n.pendingProps,c=s.revealOrder,u=s.tail;s=s.children;var p=Pn.current;if(n.flags&128)return Po(n,p),null;var A=(p&2)!==0;if(A?(p=p&1|2,n.flags|=128):p&=1,Po(n,p),c==="backwards"&&e!==null?(Zf(e),yn(e,n,s,a),Zf(e)):yn(e,n,s,a),s=xt?Ao:0,!A&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&a0(e,a,n);else if(e.tag===19)a0(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(c){case"backwards":a=s0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,Zf(n)),dc(n,!0,c,null,u,s);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&Jl(e)===null){n.child=c;break}e=c.sibling,c.sibling=a,a=c,c=e}dc(n,!0,a,null,u,s);break;case"together":dc(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=s0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),dc(n,!1,c,a,u,s)}return n.child}function r0(e,n,a){var s=n.pendingProps;return Xa(n,n.type,s.value),yn(e,n,s.children,a),n.child}function Ea(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),ts|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Ns(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(r(153));if(n.child!==null){for(e=n.child,a=va(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=va(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Qf(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Xl(e)))}function dM(e,n,a){switch(n.tag){case 3:Dn(n,n.stateNode.containerInfo),Xa(n,gn,e.memoizedState.cache),Cs();break;case 27:case 5:Hn(n);break;case 4:Dn(n,n.stateNode.containerInfo);break;case 10:Xa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,yf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Ka(n),n.flags|=128,null;s=Ns(e,n,a,!1);var c=n.child.childLanes;return s||(a&c)!==0?i0(e,n,a):(Ka(n),e=Ea(e,n,a),e!==null?e.sibling:null)}Ka(n);break;case 19:if(n.flags&128)return Kf(e,n,a);if(c=(e.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Ns(e,n,a,!1),s=(a&n.childLanes)!==0),c){if(s)return Kf(e,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Po(n,Pn.current),s)break;return null;case 22:return n.lanes=0,Qg(e,n,a,n.pendingProps);case 24:Xa(n,gn,e.memoizedState.cache)}return Ea(e,n,a)}function o0(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)_n=!0;else{if(!Qf(e,a)&&(n.flags&128)===0)return _n=!1,dM(e,n,a);_n=(e.flags&131072)!==0}else _n=!1,xt&&(n.flags&1048576)!==0&&Bm(n,Ao,n.index);switch(n.lanes=0,n.tag){case 16:e:{var s=n.pendingProps;if(e=Os(n.elementType),n.type=e,typeof e=="function")af(e)?(s=Bs(e,s),n.tag=1,n=t0(null,n,e,s,a)):(n.tag=0,n=Xf(null,n,e,s,a));else{if(e!=null){var c=e.$$typeof;if(c===j){n.tag=11,n=jg(null,n,e,s,a);break e}else if(c===te){n.tag=14,n=Zg(null,n,e,s,a);break e}else if(c===le){n.tag=10,n.type=e,n=r0(null,n,a);break e}}throw n=He(e)||e,Error(r(306,n,""))}}return n;case 0:return Xf(e,n,n.type,n.pendingProps,a);case 1:return s=n.type,c=Bs(s,n.pendingProps),t0(e,n,s,c,a);case 3:e:{if(Dn(n,n.stateNode.containerInfo),e===null)throw Error(r(387));s=n.pendingProps;var u=n.memoizedState;c=u.element,vf(e,n),Oo(n,s,null,a);var p=n.memoizedState;if(s=p.cache,Xa(n,gn,s),s!==u.cache&&ff(n,[gn],a,!0),Uo(),s=p.element,u.isDehydrated)if(u={element:s,isDehydrated:!1,cache:p.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=n0(e,n,s,a);break e}else if(s!==c){c=Mi(Error(r(424)),n),Ro(c),n=n0(e,n,s,a);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Kt=Ai(e.firstChild),An=n,xt=!0,Va=null,Ti=!0,a=Qm(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Cs(),s===c){n=Ea(e,n,a);break e}yn(e,n,s,a)}n=n.child}return n;case 26:return yr(e,n),e===null?(a=Lv(n.type,null,n.pendingProps,null))?n.memoizedState=a:xt||(n.stateNode=fv(n.type,n.pendingProps,hn.current,n)):n.memoizedState=Lv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Hn(n),e===null&&xt&&(s=n.stateNode=Cv(n.type,n.pendingProps,hn.current),An=n,Ti=!0,c=Kt,ss(n.type)?(Yd=c,Kt=Ai(s.firstChild)):Kt=c),yn(e,n,n.pendingProps.children,a),yr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&xt&&((c=s=Kt)&&(s=ry(s,n.type,n.pendingProps,Ti),s!==null?(n.stateNode=s,An=n,Kt=Ai(s.firstChild),Ti=!1,c=!0):c=!1),c||ka(n)),Hn(n),c=n.type,u=n.pendingProps,p=e!==null?e.memoizedProps:null,s=u.children,Bd(c,u)?s=null:p!==null&&Bd(c,p)&&(n.flags|=32),n.memoizedState!==null&&(c=bf(e,n,tM,null,null,a),Hr._currentValue=c),yr(e,n),yn(e,n,s,a),n.child;case 6:return e===null&&xt&&((e=a=Kt)&&(a=oy(a,n.pendingProps,Ti),a!==null?(n.stateNode=a,An=n,Kt=null,e=!0):e=!1),e||ka(n)),null;case 13:return i0(e,n,a);case 4:return Dn(n,n.stateNode.containerInfo),s=n.pendingProps,e===null?n.child=Is(n,null,s,a):yn(e,n,s,a),n.child;case 11:return jg(e,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,yr(e,n),yn(e,n,s,a),n.child;case 8:return yn(e,n,n.pendingProps.children,a),n.child;case 12:return yn(e,n,n.pendingProps.children,a),n.child;case 10:return r0(e,n,a);case 9:return c=n.type._context,s=n.pendingProps.children,Ds(n),c=Un(c),s=s(c),n.flags|=1,yn(e,n,s,a),n.child;case 14:return Zg(e,n,n.type,n.pendingProps,a);case 15:return Kg(e,n,n.type,n.pendingProps,a);case 19:return Kf(e,n,a);case 31:return uM(e,n,a);case 22:return Qg(e,n,a,n.pendingProps);case 24:return Ds(n),s=Un(gn),e===null?(c=pf(),c===null&&(c=Zt,u=df(),c.pooledCache=u,u.refCount++,u!==null&&(c.pooledCacheLanes|=a),c=u),n.memoizedState={parent:s,cache:c},gf(n),Xa(n,gn,c)):((e.lanes&a)!==0&&(vf(e,n),Oo(n,null,null,a),Uo()),c=e.memoizedState,u=n.memoizedState,c.parent!==s?(c={parent:s,cache:s},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Xa(n,gn,s)):(s=u.cache,Xa(n,gn,s),s!==c.cache&&ff(n,[gn],a,!0))),yn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=e===null?18882560:18874368:xt&&Gl(n),e!==null&&e.memoizedProps.name!==s.name?n.flags|=4194816:yr(e,n),yn(e,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Ta(e){e.flags|=4}function Jf(e,n,a,s,c){var u;if((u=(e.mode&32)!==0)&&(u=a===null?Iv(n,s):Iv(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),u){if(e.flags|=16777216,(c&335544128)===c)if(e.stateNode.complete)e.flags|=8192;else if(V0())e.flags|=8192;else throw Ps=jl,mf}else e.flags&=-16777217}function l0(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Fv(n))if(V0())e.flags|=8192;else throw Ps=jl,mf}function hc(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?er():536870912,e.lanes|=n,Rr|=n)}function Ho(e,n){if(!xt)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function Qt(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,s=0;if(n)for(var c=e.child;c!==null;)a|=c.lanes|c.childLanes,s|=c.subtreeFlags&1206910976,s|=c.flags&1206910976,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)a|=c.lanes|c.childLanes,s|=c.subtreeFlags,s|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=s,e.childLanes=a,n}function hM(e,n,a){var s=n.pendingProps;switch(of(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qt(n),null;case 1:return Qt(n),null;case 3:return a=n.stateNode,s=null,e!==null&&(s=e.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),Sa(gn),Y(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(mr(n)?Ta(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,cf())),Qt(n),null;case 26:var c=n.type,u=n.memoizedState;return e===null?(Ta(n),u!==null?(Qt(n),l0(n,u)):(Qt(n),Jf(n,c,null,s,a))):u?u!==e.memoizedState?(Ta(n),Qt(n),l0(n,u)):(Qt(n),n.flags&=-16777217):(e=e.memoizedProps,e!==s&&Ta(n),Qt(n),Jf(n,c,e,s,a)),null;case 27:if(Ht(n),a=hn.current,c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&Ta(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Qt(n),n.subtreeFlags&=-33554433,null}e=dn.current,mr(n)?Hm(n):(e=Cv(c,s,a),n.stateNode=e,Ta(n))}return Qt(n),n.subtreeFlags&=-33554433,null;case 5:if(Ht(n),c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&Ta(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Qt(n),n.subtreeFlags&=-33554433,null}if(u=dn.current,mr(n))Hm(n);else{var p=Qo(hn.current);switch(u){case 1:u=p.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:u=p.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":u=p.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":u=p.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":u=p.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof s.is=="string"?p.createElement("select",{is:s.is}):p.createElement("select"),s.multiple?u.multiple=!0:s.size&&(u.size=s.size);break;default:u=typeof s.is=="string"?p.createElement(c,{is:s.is}):p.createElement(c)}}u[Mn]=n,u[Ln]=s;e:for(p=n.child;p!==null;){if(p.tag===5||p.tag===6)u.appendChild(p.stateNode);else if(p.tag!==4&&p.tag!==27&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===n)break e;for(;p.sibling===null;){if(p.return===null||p.return===n)break e;p=p.return}p.sibling.return=p.return,p=p.sibling}n.stateNode=u;e:switch(Fn(u,c,s),c){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}s&&Ta(n)}}return Qt(n),n.subtreeFlags&=-33554433,Jf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==s&&Ta(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(e=hn.current,mr(n)){if(e=n.stateNode,a=n.memoizedProps,s=null,c=An,c!==null)switch(c.tag){case 27:case 5:s=c.memoizedProps}e[Mn]=n,e=!!(e.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||ov(e.nodeValue,a)),e||ka(n,!0)}else e=Qo(e).createTextNode(s),e[Mn]=n,n.stateNode=e}return Qt(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(s=mr(n),a!==null){if(e===null){if(!s)throw Error(r(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[Mn]=n}else Cs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qt(n),e=!1}else a=cf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(li(n),n):(li(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Qt(n),null;case 13:if(s=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=mr(n),s!==null&&s.dehydrated!==null){if(e===null){if(!c)throw Error(r(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(r(317));c[Mn]=n}else Cs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qt(n),c=!1}else c=cf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(li(n),n):(li(n),null)}return li(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,e=e!==null&&e.memoizedState!==null,a&&(s=n.child,c=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(c=s.alternate.memoizedState.cachePool.pool),u=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(u=s.memoizedState.cachePool.pool),u!==c&&(s.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),hc(n,n.updateQueue),Qt(n),null);case 4:return Y(),e===null&&Ud(n.stateNode.containerInfo),n.flags|=67108864,Qt(n),null;case 10:return Sa(n.type),Qt(n),null;case 19:if(Ef(n),s=n.memoizedState,s===null)return Qt(n),null;if(c=(n.flags&128)!==0,u=s.rendering,u===null)if(c)Ho(s,!1);else{if(fn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(u=Jl(e),u!==null){for(n.flags|=128,Ho(s,!1),e=u.updateQueue,n.updateQueue=e,hc(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Pm(a,e),a=a.sibling;return Po(n,Pn.current&1|2),xt&&_a(n,s.treeForkCount),n.child}e=e.sibling}s.tail!==null&&he()>bc&&(n.flags|=128,c=!0,Ho(s,!1),n.lanes=4194304)}else{if(!c)if(e=Jl(u),e!==null){if(n.flags|=128,c=!0,e=e.updateQueue,n.updateQueue=e,hc(n,e),Ho(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!u.alternate&&!xt)return Qt(n),null}else 2*he()-s.renderingStartTime>bc&&a!==536870912&&(n.flags|=128,c=!0,Ho(s,!1),n.lanes=4194304);s.isBackwards?(u.sibling=n.child,n.child=u):(e=s.last,e!==null?e.sibling=u:n.child=u,s.last=u)}if(s.tail!==null){e=s.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return s.rendering=e,s.tail=e.sibling,s.renderingStartTime=he(),e.sibling=null,u=Pn.current,u=c?u&1|2:u&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||xt?Po(n,u):(a=u,nt(On,n),nt(Pn,a),Gn===null&&(Gn=n)),xt&&_a(n,s.treeForkCount),e}return Qt(n),null;case 22:case 23:return li(n),Mf(),s=n.memoizedState!==null,e!==null?e.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Qt(n),n.subtreeFlags&6&&(n.flags|=8192)):Qt(n),a=n.updateQueue,a!==null&&hc(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),e!==null&&Ut(Us),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Sa(gn),Qt(n),null;case 25:return null;case 30:return n.flags|=33554432,Qt(n),null}throw Error(r(156,n.tag))}function pM(e,n){switch(of(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Sa(gn),Y(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Ht(n),null;case 31:if(n.memoizedState!==null){if(li(n),n.alternate===null)throw Error(r(340));Cs()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(li(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Cs()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Ef(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Y(),null;case 10:return Sa(n.type),null;case 22:case 23:return li(n),Mf(),e!==null&&Ut(Us),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Sa(gn),null;case 25:return null;default:return null}}function c0(e,n){switch(of(n),n.tag){case 3:Sa(gn),Y();break;case 26:case 27:case 5:Ht(n);break;case 4:Y();break;case 31:n.memoizedState!==null&&li(n);break;case 13:li(n);break;case 19:Ef(n);break;case 10:Sa(n.type);break;case 22:case 23:li(n),Mf(),e!==null&&Ut(Us);break;case 24:Sa(gn)}}function Go(e,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var c=s.next;a=c;do{if((a.tag&e)===e){s=void 0;var u=a.create,p=a.inst;s=u(),p.destroy=s}a=a.next}while(a!==c)}}catch(A){kt(n,n.return,A)}}function Ja(e,n,a){try{var s=n.updateQueue,c=s!==null?s.lastEffect:null;if(c!==null){var u=c.next;s=u;do{if((s.tag&e)===e){var p=s.inst,A=p.destroy;if(A!==void 0){p.destroy=void 0,c=n;var z=a,J=A;try{J()}catch(ce){kt(c,z,ce)}}}s=s.next}while(s!==u)}}catch(ce){kt(n,n.return,ce)}}function u0(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{$m(n,a)}catch(s){kt(e,e.return,s)}}}function f0(e,n,a){a.props=Bs(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(s){kt(e,n,s)}}function Zi(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var s=e.stateNode;break;case 30:var c=e.stateNode,u=ma(e.memoizedProps,c);(c.ref===null||c.ref.name!==u)&&(c.ref=_v(u)),s=c.ref;break;case 7:if(e.stateNode===null){var p=new hi(e);v(e.child,!1,ay,p,void 0,void 0),e.stateNode=p}s=e.stateNode;break;default:s=e.stateNode}typeof a=="function"?e.refCleanup=a(s):a.current=s}}catch(A){kt(e,n,A)}}function In(e,n){var a=e.ref,s=e.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(c){kt(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){kt(e,n,c)}else a.current=null}function pc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Tv(e.stateNode,n[a])}function d0(e){for(var n=e.return;n!==null&&(ed(n)&&Tv(e.stateNode,n.stateNode),!$f(n));)n=n.return}function Vo(e){for(var n=e.return;n!==null&&(ed(n)&&sy(e.stateNode,n.stateNode),!$f(n));)n=n.return}function $f(e){return e.tag===5||e.tag===3||e.tag===27}function ed(e){return e&&e.tag===7&&e.stateNode!==null}function td(e){var n=e.type,a=e.memoizedProps,s=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break e;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(c){kt(e,e.return,c)}}function nd(e,n,a){try{var s=e.stateNode;HM(s,e.type,a,n),s[Ln]=n}catch(c){kt(e,e.return,c)}}function h0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ss(e.type)||e.tag===4}function id(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||h0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ss(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ad(e,n,a,s){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=qi)),pc(e,s),rt=!0;else if(c!==4&&(c===27&&(pc(e,s),s=null,ss(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(ad(e,n,a,s),e=e.sibling;e!==null;)ad(e,n,a,s),e=e.sibling}function mc(e,n,a,s){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?a.insertBefore(c,n):a.appendChild(c),pc(e,s),rt=!0;else if(c!==4&&(c===27&&(pc(e,s),s=null,ss(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(mc(e,n,a,s),e=e.sibling;e!==null;)mc(e,n,a,s),e=e.sibling}function p0(e){var n=e.stateNode,a=e.memoizedProps;try{for(var s=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Fn(n,s,a),n[Mn]=e,n[Ln]=a}catch(u){kt(e,e.return,u)}}var gc=!1,ci=null;function m0(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(gc=!0)}var Ki=null;function g0(){var e=Ki;return Ki=null,e}var $n=0;function Er(e,n,a,s,c){return $n=0,v0(e.child,n,a,s,c)}function v0(e,n,a,s,c){for(var u=!1;e!==null;){if(e.tag===5){var p=e.stateNode;if(s!==null){var A=Gd(p);s.push(A),A.view&&(u=!0)}else u||Gd(p).view&&(u=!0);gc=!0,gv(p,$n===0?n:n+"_"+$n,a),$n++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c||v0(e.child,n,a,s,c)&&(u=!0));e=e.sibling}return u}function Qi(e,n){for(;e!==null;)e.tag===5?vv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Qi(e.child,n)),e=e.sibling}function vc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(vc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=ga(n.default,n.share),n!=="none"&&(Er(e,a,n,null,!1)||Qi(e.child,!1))}e=e.sibling}}function sd(e,n){if(e.tag===30){var a=e.stateNode,s=e.memoizedProps,c=ma(s,a),u=ga(s.default,a.paired?s.share:s.enter);u!=="none"?Er(e,c,u,null,!1)?(vc(e),a.paired||n||Dr(e,s.onEnter)):Qi(e.child,!1):vc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)sd(e,n),e=e.sibling;else vc(e)}function rd(e){if(ci!==null&&ci.size!==0){var n=ci;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var c=n.get(s);if(c!==void 0){var u=ga(a.default,a.share);if(u!=="none"&&(Er(e,s,u,null,!1)?(u=e.stateNode,c.paired=u,u.paired=c,Dr(e,a.onShare)):Qi(e.child,!1)),n.delete(s),n.size===0)break}}}rd(e)}e=e.sibling}}}function od(e){if(e.tag===30){var n=e.memoizedProps,a=ma(n,e.stateNode),s=ci!==null?ci.get(a):void 0,c=ga(n.default,s!==void 0?n.share:n.exit);c!=="none"&&(Er(e,a,c,null,!1)?s!==void 0?(c=e.stateNode,s.paired=c,c.paired=s,ci.delete(a),Dr(e,n.onShare)):Dr(e,n.onExit):Qi(e.child,!1)),ci!==null&&rd(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)od(e),e=e.sibling;else ci!==null&&rd(e)}function _0(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=ma(n,e.stateNode);n=ga(n.default,n.update),e.flags&=-5,n!=="none"&&Er(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&_0(e);e=e.sibling}}function ld(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,Qi(e.child,!1))}ld(e)}e=e.sibling}}function _c(e){if(e.tag===30)e.stateNode.paired=null,Qi(e.child,!1),ld(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)_c(e),e=e.sibling;else ld(e)}function x0(e){for(e=e.child;e!==null;)e.tag===30?Qi(e.child,!1):(e.subtreeFlags&33554432)!==0&&x0(e),e=e.sibling}function cd(e,n,a,s,c,u,p){for(var A=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(u!==null&&$n<u.length){var J=u[$n],ce=Gd(z);(J.view||ce.view)&&(A=!0);var _e;if(_e=(e.flags&4)===0)if(ce.clip)_e=!0;else{_e=J.rect;var Z=ce.rect;_e=_e.y!==Z.y||_e.x!==Z.x||_e.height!==Z.height||_e.width!==Z.width}_e&&(e.flags|=4),ce.abs?ce=!J.abs:(J=J.rect,ce=ce.rect,ce=J.height!==ce.height||J.width!==ce.width),ce&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&gv(z,$n===0?a:a+"_"+$n,c),A&&(e.flags&4)!==0||(Ki===null&&(Ki=[]),Ki.push(z,$n===0?s:s+"_"+$n,n.memoizedProps)),$n++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&p?e.flags|=n.flags&32:cd(e,n.child,a,s,c,u,p)&&(A=!0));n=n.sibling}return A}function S0(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,s=e.stateNode,c=ma(a,s),u=ga(a.default,a.update),p;p=e.memoizedState,e.memoizedState=null,s=e;var A=e.child;$n=0,c=cd(s,A,c,c,u,p,!1),(e.flags&4)!==0&&c&&Dr(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&S0(e);e=e.sibling}}var Rn=!1,zt=!1,Ji=!1,ud=!1,M0=typeof WeakSet=="function"?WeakSet:Set,Cn=null,$i=!1,ko=!1,xc=!1,fd=!1;function mM(e,n,a){if(e=e.containerInfo,Id=Gr,e=bm(e),Ku(e)){if("selectionStart"in e)var s={start:e.selectionStart,end:e.selectionEnd};else e:{s=(s=e.ownerDocument)&&s.defaultView||window;var c=s.getSelection&&s.getSelection();if(c&&c.rangeCount!==0){s=c.anchorNode;var u=c.anchorOffset,p=c.focusNode;c=c.focusOffset;try{s.nodeType,p.nodeType}catch{s=null;break e}var A=0,z=-1,J=-1,ce=0,_e=0,Z=e,oe=null;t:for(;;){for(var Be;Z!==s||u!==0&&Z.nodeType!==3||(z=A+u),Z!==p||c!==0&&Z.nodeType!==3||(J=A+c),Z.nodeType===3&&(A+=Z.nodeValue.length),(Be=Z.firstChild)!==null;)oe=Z,Z=Be;for(;;){if(Z===e)break t;if(oe===s&&++ce===u&&(z=A),oe===p&&++_e===c&&(J=A),(Be=Z.nextSibling)!==null)break;Z=oe,oe=Z.parentNode}Z=Be}s=z===-1||J===-1?null:{start:z,end:J}}else s=null}s=s||{start:0,end:0}}else s=null;for(Fd={focusedElem:e,selectionRange:s},Gr=!1,a=(a&335544064)===a,Cn=n,n=a?9270:1024;Cn!==null;){if(e=Cn,a&&(s=e.deletions,s!==null))for(u=0;u<s.length;u++)a&&od(s[u]);if(e.alternate===null&&(e.flags&2)!==0)a&&m0(e),Sc(a);else{if(e.tag===22){if(s=e.alternate,e.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&od(s),Sc(a);continue}else if(s!==null&&s.memoizedState!==null){a&&m0(e),Sc(a);continue}}s=e.child,(e.subtreeFlags&n)!==0&&s!==null?(s.return=e,Cn=s):(a&&_0(e),Sc(a))}}ci=null}function Sc(e){for(;Cn!==null;){var n=Cn,a=e,s=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&s!==null){a=void 0,c=s.memoizedProps,s=s.memoizedState;var u=n.stateNode;try{var p=Bs(n.type,c);a=u.getSnapshotBeforeUpdate(p,s),u.__reactInternalSnapshotBeforeUpdate=a}catch(A){kt(n,n.return,A)}}break;case 3:if((c&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)Xd(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Xd(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=ma(s.memoizedProps,s.stateNode),c=n.memoizedProps,c=ga(c.default,c.update),c!=="none"&&Er(s,a,c,s.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Cn=s;break}Cn=n.return}}function y0(e,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:ea(e,a),s&4&&Go(5,a);break;case 1:if(ea(e,a),s&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(p){kt(a,a.return,p)}else{var c=Bs(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(p){kt(a,a.return,p)}}s&64&&u0(a),s&512&&Zi(a,a.return);break;case 3:if(ea(e,a),s&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{$m(e,n)}catch(p){kt(a,a.return,p)}}break;case 27:n===null&&s&4&&p0(a);case 26:case 5:ea(e,a),n===null&&s&4&&td(a),s&512&&Zi(a,a.return);break;case 12:ea(e,a);break;case 31:ea(e,a),s&4&&A0(e,a);break;case 13:ea(e,a),s&4&&R0(e,a),s&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=RM.bind(null,a),ly(e,a))));break;case 22:if(s=a.memoizedState!==null||Rn,!s){var u=n!==null&&n.memoizedState!==null||zt;n=Rn,c=zt,Rn=s,(zt=u)&&!c?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Ii(e,a,s)):ea(e,a),Rn=n,zt=c}break;case 30:ea(e,a),s&512&&Zi(a,a.return);break;case 7:s&512&&Zi(a,a.return);default:ea(e,a)}}function dd(e,n){for(e=e.child;e!==null;)E0(e,n),e=e.sibling}function E0(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var c=e.stateNode,u=e.memoizedProps.style,p=u!=null&&u.hasOwnProperty("display")?u.display:null;c.style.display=p==null||typeof p=="boolean"?"":(""+p).trim()}}catch(z){kt(e,e.return,z)}hd(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,rt=!0}catch(z){kt(e,e.return,z)}break;case 18:try{var A=e.stateNode;n?mv(A,!0):mv(e.stateNode,!1)}catch(z){kt(e,e.return,z)}break;case 22:case 23:e.memoizedState===null&&dd(e,n);break;default:dd(e,n)}}function hd(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,s=n;switch(a.tag){case 4:E0(a,s);break e;case 22:a.memoizedState===null&&hd(a,s);break e;default:hd(a,s)}}e=e.sibling}}function T0(e){var n=e.alternate;n!==null&&(e.alternate=null,T0(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&we(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var tn=null,ei=!1;function Oi(e,n,a){for(a=a.child;a!==null;)b0(e,n,a),a=a.sibling}function b0(e,n,a){if($e&&typeof $e.onCommitFiberUnmount=="function")try{$e.onCommitFiberUnmount(Ke,a)}catch{}switch(a.tag){case 26:zt||In(a,n),Oi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!zt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:zt||In(a,n),Vo(a);var s=tn,c=ei;ss(a.type)&&(tn=a.stateNode,ei=!1),Oi(e,n,a),wv(a.stateNode,a.type,a.memoizedProps),tn=s,ei=c;break;case 5:zt||In(a,n),Vo(a);case 6:if(a.tag===6&&Vo(a),s=tn,c=ei,tn=null,Oi(e,n,a),tn=s,ei=c,tn!==null)if(ei)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),rt=!0}catch(u){kt(a,n,u)}else try{tn.removeChild(a.stateNode),rt=!0}catch(u){kt(a,n,u)}break;case 18:tn!==null&&(ei?(e=tn,pv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Vr(e)):pv(tn,a.stateNode));break;case 4:s=tn,c=ei,tn=a.stateNode.containerInfo,ei=!0,Oi(e,n,a),tn=s,ei=c;break;case 0:case 11:case 14:case 15:Ja(2,a,n),zt||Ja(4,a,n),Oi(e,n,a);break;case 1:zt||(In(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&f0(a,n,s)),Oi(e,n,a);break;case 21:Oi(e,n,a);break;case 22:zt=(s=zt)||a.memoizedState!==null,Oi(e,n,a),zt=s;break;case 30:In(a,n),Oi(e,n,a);break;case 7:zt||In(a,n),Oi(e,n,a);break;default:Oi(e,n,a)}}function A0(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Vr(e)}catch(a){kt(n,n.return,a)}}}function R0(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Vr(e)}catch(a){kt(n,n.return,a)}}function gM(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new M0),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new M0),n;default:throw Error(r(435,e.tag))}}function Mc(e,n){var a=gM(e);n.forEach(function(s){if(!a.has(s)){a.add(s);var c=CM.bind(null,e,s);s.then(c,c)}})}function Yn(e,n,a){var s=n.deletions;if(s!==null)for(var c=0;c<s.length;c++){var u=s[c],p=e,A=n,z=A;e:for(;z!==null;){switch(z.tag){case 27:if(ss(z.type)){tn=z.stateNode,ei=!1;break e}break;case 5:tn=z.stateNode,ei=!1;break e;case 3:case 4:tn=z.stateNode.containerInfo,ei=!0;break e}z=z.return}if(tn===null)throw Error(r(160));b0(p,A,u),tn=null,ei=!1,p=u.alternate,p!==null&&(p.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)C0(n,e,a),n=n.sibling}var Pi=null;function C0(e,n,a){var s=e.alternate,c=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(c&4&&(s=e.updateQueue,s=s!==null?s.events:null,s!==null))for(var u=0;u<s.length;u++){var p=s[u];p.ref.impl=p.nextImpl}Yn(n,e,a),jn(e),c&4&&(Ja(3,e,e.return),Go(3,e),Ja(5,e,e.return));break;case 1:Yn(n,e,a),jn(e),c&512&&(zt||s===null||In(s,s.return)),c&64&&Rn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Pi,Yn(n,e,a),jn(e),c&512&&(zt||s===null||In(s,s.return)),c&4)if(c=s!==null?s.memoizedState:null,a=e.memoizedState,s===null)if(a===null)if(e.stateNode===null)if(Rn)e.stateNode=fv(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,a=e.memoizedProps,c=u.ownerDocument||u;t:switch(n){case"title":s=c.getElementsByTagName("title")[0],(!s||s[Ce]||s[Mn]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=c.createElement(n),c.head.insertBefore(s,c.querySelector("head > title"))),Fn(s,n,a),s[Mn]=e,Pe(s),n=s;break e;case"link":if(u=Pv("link","href",c).get(n+(a.href||""))){for(p=0;p<u.length;p++)if(s=u[p],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(p,1);break t}}s=c.createElement(n),Fn(s,n,a),c.head.appendChild(s);break;case"meta":if(u=Pv("meta","content",c).get(n+(a.content||""))){for(p=0;p<u.length;p++)if(s=u[p],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(p,1);break t}}s=c.createElement(n),Fn(s,n,a),c.head.appendChild(s);break;default:throw Error(r(468,n))}s[Mn]=e,Pe(s),n=s}e.stateNode=n}else Rn||Qd(u,e.type,e.stateNode);else e.stateNode=Ov(u,a,e.memoizedProps);else c!==a?(c===null?(n=s.stateNode,n===null||zt||n.parentNode.removeChild(n)):c.count--,a===null?Rn||Qd(u,e.type,e.stateNode):Ov(u,a,e.memoizedProps)):a===null&&e.stateNode!==null&&nd(e,e.memoizedProps,s.memoizedProps);break;case 27:Yn(n,e,a),jn(e),c&512&&(zt||s===null||In(s,s.return)),s!==null&&c&4&&nd(e,e.memoizedProps,s.memoizedProps);break;case 5:if(u=Ji,Ji=!1,Yn(n,e,a),Ji=u,jn(e),c&512&&(zt||s===null||In(s,s.return)),e.flags&32){n=e.stateNode;try{sr(n,""),rt=!0}catch(ce){kt(e,e.return,ce)}}c&4&&e.stateNode!=null&&(n=e.memoizedProps,nd(e,n,s!==null?s.memoizedProps:n)),c&1024&&(ud=!0);break;case 6:if(Yn(n,e,a),jn(e),c&4){if(e.stateNode===null)throw Error(r(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,rt=!0}catch(ce){kt(e,e.return,ce)}}break;case 3:if(rt=!1,Ic=null,u=Pi,Pi=Jo(n.containerInfo),Yn(n,e,a),Pi=u,jn(e),c&4&&s!==null&&s.memoizedState.isDehydrated)try{Vr(n.containerInfo)}catch(ce){kt(e,e.return,ce)}ud&&(ud=!1,w0(e)),rt=!1;break;case 4:c=Ji,Ji=Rn,s=Es(),u=Pi,Pi=Jo(e.stateNode.containerInfo),Yn(n,e,a),jn(e),Pi=u,rt&&ko&&(xc=!0),rt=s,Ji=c;break;case 12:Yn(n,e,a),jn(e);break;case 31:Yn(n,e,a),jn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Mc(e,n)));break;case 13:Yn(n,e,a),jn(e),e.child.flags&8192&&e.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Tc=he()),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Mc(e,n)));break;case 22:u=e.memoizedState!==null,p=s!==null&&s.memoizedState!==null;var A=Rn,z=zt,J=Ji;Rn=A||u,Ji=J||u,zt=z||p,Yn(n,e,a),zt=z,Ji=J,Rn=A,jn(e),c&8192&&(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||s===null||p||Rn||zt||(n=p||zt,a=Rn,s=zt,Rn=u||Rn,zt=n,$a(e,2),Rn=a,zt=s),!u&&Ji||dd(e,u)),c&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Mc(e,a))));break;case 19:Yn(n,e,a),jn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Mc(e,n)));break;case 30:c&512&&(zt||s===null||In(s,s.return)),c=Es(),u=ko,p=(a&335544064)===a,A=e.memoizedProps,ko=p&&ga(A.default,A.update)!=="none",Yn(n,e,a),jn(e),p&&s!==null&&rt&&(e.flags|=4),ko=u,rt=c;break;case 21:break;case 7:c&512&&(zt||s===null||In(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=e);default:Yn(n,e,a),jn(e)}}function jn(e){var n=e.flags;if(n&2){try{for(var a,s=e.return;s!==null;){if(h0(s)){a=s;break}s=s.return}s=null;for(var c=e.return;c!==null;){if(ed(c)){var u=c.stateNode;s===null?s=[u]:s.push(u)}if($f(c))break;c=c.return}var p=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var A=a.stateNode,z=id(e);mc(e,z,A,p);break;case 5:var J=a.stateNode;a.flags&32&&(sr(J,""),a.flags&=-33);var ce=id(e);mc(e,ce,J,p);break;case 3:case 4:var _e=a.stateNode.containerInfo,Z=id(e);ad(e,Z,_e,p);break;default:throw Error(r(161))}}catch(oe){kt(e,e.return,oe)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function w0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;w0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Gr=!0,n.reset(),Gr=!1),e=e.sibling}}function Tr(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)N0(n,e),n=n.sibling;else S0(n)}function N0(e,n){var a=e.alternate;if(a===null)sd(e,!1);else switch(e.tag){case 3:if(fd=$i=!1,g0(),Tr(n,e),!$i&&!xc){if(e=Ki,e!==null)for(var s=0;s<e.length;s+=3){a=e[s];var c=e[s+1];vv(a,e[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),fd=!0}Ki=null;break;case 5:Tr(n,e);break;case 4:s=$i,$i=!1,Tr(n,e),$i&&(xc=!0),$i=s;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?sd(e,!1):Tr(n,e));break;case 30:s=$i,c=g0(),$i=!1,Tr(n,e),$i&&(e.flags|=4);var u=e.memoizedProps,p=e.stateNode;n=ma(u,p),p=ma(a.memoizedProps,p);var A=ga(u.default,u.update);A==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=e.child,$n=0,n=cd(e,a,n,p,A,u,!0),$n!==(u===null?0:u.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Dr(e,e.memoizedProps.onUpdate),Ki=c):c!==null&&(c.push.apply(c,Ki),Ki=c),$i=(e.flags&32)!==0?!0:s;break;default:Tr(n,e)}}function ea(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)y0(e,n.alternate,n),n=n.sibling}function $a(e,n){for(e=e.child;e!==null;){var a=e,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Ja(4,a,a.return),$a(a,s);break;case 1:In(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&f0(a,a.return,c),$a(a,s);break;case 27:(s&2)!==0&&wv(a.stateNode,a.type,a.memoizedProps);case 5:In(a,a.return),a.tag!==5&&a.tag!==27||Vo(a),$a(a,s);break;case 6:Vo(a);break;case 26:In(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||zt||c.parentNode.removeChild(c),$a(a,s);break;case 22:a.memoizedState===null&&$a(a,s);break;case 30:In(a,a.return),$a(a,s);break;case 7:In(a,a.return);default:$a(a,s)}e=e.sibling}}function Ii(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,c=e,u=n,p=u.flags,A=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Ii(c,u,a),Go(4,u);break;case 1:if(Ii(c,u,a),s=u,c=s.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(ce){kt(s,s.return,ce)}if(s=u,c=s.updateQueue,c!==null){var z=s.stateNode;try{var J=c.shared.hiddenCallbacks;if(J!==null)for(c.shared.hiddenCallbacks=null,c=0;c<J.length;c++)Jm(J[c],z)}catch(ce){kt(s,s.return,ce)}}A&&p&64&&u0(u),Zi(u,u.return);break;case 27:(a&2)!==0&&p0(u);case 5:u.tag!==5&&u.tag!==27||d0(u),Ii(c,u,a),A&&s===null&&p&4&&td(u),Zi(u,u.return);break;case 6:d0(u);break;case 26:z=u.stateNode,u.memoizedState!==null||z===null||Rn||Qd(Jo(z.ownerDocument),u.type,z),Ii(c,u,a),A&&s===null&&p&4&&td(u),Zi(u,u.return);break;case 12:Ii(c,u,a);break;case 31:Ii(c,u,a),A&&p&4&&A0(c,u);break;case 13:Ii(c,u,a),A&&p&4&&R0(c,u);break;case 22:u.memoizedState===null&&Ii(c,u,a),Zi(u,u.return);break;case 30:Ii(c,u,a),Zi(u,u.return);break;case 7:Zi(u,u.return);default:Ii(c,u,a)}n=n.sibling}}function pd(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Co(a))}function md(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Co(e))}function bi(e,n,a,s){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)D0(e,n,a,s),n=n.sibling;else c&&x0(n)}function D0(e,n,a,s){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&_c(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:bi(e,n,a,s),u&2048&&Go(9,n);break;case 1:bi(e,n,a,s);break;case 3:bi(e,n,a,s),c&&fd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Co(u)));break;case 12:if(u&2048){bi(e,n,a,s),u=n.stateNode;try{var p=n.memoizedProps,A=p.id,z=p.onPostCommit;typeof z=="function"&&z(A,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(J){kt(n,n.return,J)}}else bi(e,n,a,s);break;case 31:bi(e,n,a,s);break;case 13:bi(e,n,a,s);break;case 23:break;case 22:p=n.stateNode,A=n.alternate,n.memoizedState!==null?(c&&A!==null&&A.memoizedState===null&&_c(A),p._visibility&2?bi(e,n,a,s):Xo(e,n)):(c&&A!==null&&A.memoizedState!==null&&_c(n),p._visibility&2?bi(e,n,a,s):(p._visibility|=2,br(e,n,a,s,(n.subtreeFlags&10256)!==0||!1))),u&2048&&pd(A,n);break;case 24:bi(e,n,a,s),u&2048&&md(n.alternate,n);break;case 30:c&&(u=n.alternate,u!==null&&(Qi(u.child,!0),Qi(n.child,!0))),bi(e,n,a,s);break;default:bi(e,n,a,s)}}function br(e,n,a,s,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=e,p=n,A=a,z=s,J=p.flags;switch(p.tag){case 0:case 11:case 15:br(u,p,A,z,c),Go(8,p);break;case 23:break;case 22:var ce=p.stateNode;p.memoizedState!==null?ce._visibility&2?br(u,p,A,z,c):Xo(u,p):(ce._visibility|=2,br(u,p,A,z,c)),c&&J&2048&&pd(p.alternate,p);break;case 24:br(u,p,A,z,c),c&&J&2048&&md(p.alternate,p);break;default:br(u,p,A,z,c)}n=n.sibling}}function Xo(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,s=n,c=s.flags;switch(s.tag){case 22:Xo(a,s),c&2048&&pd(s.alternate,s);break;case 24:Xo(a,s),c&2048&&md(s.alternate,s);break;default:Xo(a,s)}n=n.sibling}}var zs=8192;function Hs(e,n,a){if(e.subtreeFlags&zs)for(e=e.child;e!==null;)L0(e,n,a),e=e.sibling}function L0(e,n,a){switch(e.tag){case 26:Hs(e,n,a),e.flags&zs&&(e.memoizedState!==null?yy(a,Pi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&zv(a,e)));break;case 5:Hs(e,n,a),e.flags&zs&&(e=e.stateNode,(n&335544128)===n&&zv(a,e));break;case 3:case 4:var s=Pi;Pi=Jo(e.stateNode.containerInfo),Hs(e,n,a),Pi=s;break;case 22:e.memoizedState===null&&(s=e.alternate,s!==null&&s.memoizedState!==null?(s=zs,zs=16777216,Hs(e,n,a),zs=s):Hs(e,n,a));break;case 30:if((e.flags&zs)!==0&&(s=e.memoizedProps.name,s!=null&&s!=="auto")){var c=e.stateNode;c.paired=null,ci===null&&(ci=new Map),ci.set(s,c)}Hs(e,n,a);break;default:Hs(e,n,a)}}function U0(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Wo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Cn=s,P0(s,e)}U0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)O0(e),e=e.sibling}function O0(e){switch(e.tag){case 0:case 11:case 15:Wo(e),e.flags&2048&&Ja(9,e,e.return);break;case 3:Wo(e);break;case 12:Wo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,yc(e)):Wo(e);break;default:Wo(e)}}function yc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Cn=s,P0(s,e)}U0(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Ja(8,n,n.return),yc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,yc(n));break;default:yc(n)}e=e.sibling}}function P0(e,n){for(;Cn!==null;){var a=Cn;switch(a.tag){case 0:case 11:case 15:Ja(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Co(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Cn=s;else e:for(a=e;Cn!==null;){s=Cn;var c=s.sibling,u=s.return;if(T0(s),s===a){Cn=null;break e}if(c!==null){c.return=u,Cn=c;break e}Cn=u}}}var vM={getCacheForType:function(e){var n=Un(gn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Un(gn).controller.signal}},_M=typeof WeakMap=="function"?WeakMap:Map,It=0,Zt=null,Mt=null,Tt=0,Vt=0,ui=null,es=!1,Ar=!1,gd=!1,ba=0,fn=0,ts=0,Gs=0,Ec=0,fi=0,Rr=0,qo=null,ti=null,vd=!1,Tc=0,I0=0,bc=1/0,Ac=null,ns=null,rn=0,Fi=null,Vs=null,ta=0,_d=0,xd=null,F0=null,Cr=null,wr=null,Nr=null,Yo=0,Rc=null;function di(){return(It&2)!==0&&Tt!==0?Tt&-Tt:ye.T!==null?wd():go()}function B0(){if(fi===0)if((Tt&536870912)===0||xt){var e=si;si<<=1,(si&3932160)===0&&(si=262144),fi=e}else fi=536870912;return e=On.current,e!==null&&(e.flags|=32),fi}function Dr(e,n){if(n!=null){var a=e.stateNode,s=a.ref;s===null&&(s=a.ref=_v(ma(e.memoizedProps,a))),wr===null&&(wr=[]),wr.push(n.bind(null,s))}}function ni(e,n,a){(e===Zt&&(Vt===2||Vt===9)||e.cancelPendingCommit!==null)&&(Lr(e,0),is(e,Tt,fi,!1)),Fa(e,a),((It&2)===0||e!==Zt)&&(e===Zt&&((It&2)===0&&(Gs|=a),fn===4&&is(e,Tt,fi,!1)),na(e))}function z0(e,n,a){if((It&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Ia(e,n),c=s?MM(e,n):Md(e,n,!0),u=s;do{if(c===0){Ar&&!s&&is(e,n,0,!1);break}else{if(a=e.current.alternate,u&&!xM(a)){c=Md(e,n,!1),u=!1;continue}if(c===2){if(u=n,e.errorRecoveryDisabledLanes&u)var p=0;else p=e.pendingLanes&-536870913,p=p!==0?p:p&536870912?536870912:0;if(p!==0){n=p;e:{var A=e;c=qo;var z=A.current.memoizedState.isDehydrated;if(z&&(Lr(A,p).flags|=256),p=Md(A,p,!1),p!==2&&p!==6){if(gd&&!z){A.errorRecoveryDisabledLanes|=u,Gs|=u,c=4;break e}u=ti,ti=c,u!==null&&(ti===null?ti=u:ti.push.apply(ti,u))}c=p}if(u=!1,c!==2)continue}}if(c===1){Lr(e,0),is(e,n,0,!0);break}e:{switch(s=e,u=c,u){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:is(s,n,fi,!es);break e;case 2:ti=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(c=Tc+300-he(),10<c)){if(is(s,n,fi,!es),$s(s,0,!0)!==0)break e;ta=n,s.timeoutHandle=Hd(H0.bind(null,s,a,ti,Ac,vd,n,fi,Gs,Rr,es,u,"Throttled",-0,0),c);break e}H0(s,a,ti,Ac,vd,n,fi,Gs,Rr,es,u,null,-0,0)}}break}while(!0);na(e)}function H0(e,n,a,s,c,u,p,A,z,J,ce,_e,Z,oe){e.timeoutHandle=-1;var Be=n.subtreeFlags,Ze=(u&335544064)===u;if(_e=null,(Ze||Be&8192||(Be&16785408)===16785408)&&(_e={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qi},ci=null,L0(n,u,_e),Ze&&(Be=_e,Ze=e.containerInfo,Ze=(Ze.nodeType===9?Ze:Ze.ownerDocument).__reactViewTransition,Ze!=null&&(Be.count++,Be.waitingForViewTransition=!0,Be=tl.bind(Be),Ze.finished.then(Be,Be))),Be=(u&62914560)===u?Tc-he():(u&4194048)===u?I0-he():0,Be=Ey(_e,Be),Be!==null)){ta=u,e.cancelPendingCommit=Be(j0.bind(null,e,n,u,a,s,c,p,A,z,J,ce,_e,null,Z,oe)),is(e,u,p,!J);return}j0(e,n,u,a,s,c,p,A,z,J,ce,_e)}function xM(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var c=a[s],u=c.getSnapshot;c=c.value;try{if(!oi(u(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function is(e,n,a,s){n=fo(e,n),n&=~Ec,n&=~Gs,e.suspendedLanes|=n,e.pingedLanes&=~n,s&&(e.warmLanes|=n),s=e.expirationTimes;for(var c=n;0<c;){var u=31-We(c),p=1<<u;s[u]=-1,c&=~p}a!==0&&ho(e,a,n)}function Cc(){return(It&6)===0?(jo(0),!1):!0}function Sd(){if(Mt!==null){if(Vt===0)var e=Mt.return;else e=Mt,xa=ws=null,Cf(e),_r=null,Do=0,e=Mt;for(;e!==null;)c0(e.alternate,e),e=e.return;Mt=null}}function Lr(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,kM(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ta=0,Sd(),Zt=e,Mt=a=va(e.current,null),Tt=n,Vt=0,ui=null,es=!1,Ar=Ia(e,n),gd=!1,Rr=fi=Ec=Gs=ts=fn=0,ti=qo=null,vd=!1,ba=fo(e,n),Il(),a}function G0(e,n){ht=null,ye.H=oc,n===vr||n===Yl?(n=jm(),Vt=3):n===mf?(n=jm(),Vt=4):Vt=n===kf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ui=n,Mt===null&&(fn=1,lc(e,Mi(n,e.current)))}function V0(){var e=On.current;return e===null?!0:(Tt&4194048)===Tt?Gn===null:(Tt&62914560)===Tt||(Tt&536870912)!==0?e===Gn:!1}function k0(){var e=ye.H;return ye.H=oc,e===null?oc:e}function X0(){var e=ye.A;return ye.A=vM,e}function wc(){fn=4,es||(Tt&4194048)!==Tt&&On.current!==null||(Ar=!0),(ts&134217727)===0&&(Gs&134217727)===0||Zt===null||is(Zt,Tt,fi,!1)}function Md(e,n,a){var s=It;It|=2;var c=k0(),u=X0();(Zt!==e||Tt!==n)&&(Ac=null,Lr(e,n)),n=!1;var p=fn;e:do try{if(Vt!==0&&Mt!==null){var A=Mt,z=ui;switch(Vt){case 8:Sd(),p=6;break e;case 3:case 2:case 9:case 6:On.current===null&&(n=!0);var J=Vt;if(Vt=0,ui=null,Ur(e,A,z,J),a&&Ar){p=0;break e}break;default:J=Vt,Vt=0,ui=null,Ur(e,A,z,J)}}SM(),p=fn;break}catch(ce){G0(e,ce)}while(!0);return n&&e.shellSuspendCounter++,xa=ws=null,It=s,ye.H=c,ye.A=u,Mt===null&&(Zt=null,Tt=0,Il()),p}function SM(){for(;Mt!==null;)W0(Mt)}function MM(e,n){var a=It;It|=2;var s=k0(),c=X0();Zt!==e||Tt!==n?(Ac=null,bc=he()+500,Lr(e,n)):Ar=Ia(e,n);e:do try{if(Vt!==0&&Mt!==null){n=Mt;var u=ui;t:switch(Vt){case 1:Vt=0,ui=null,Ur(e,n,u,1);break;case 2:case 9:if(qm(u)){Vt=0,ui=null,q0(n);break}n=function(){Vt!==2&&Vt!==9||Zt!==e||(Vt=7),na(e)},u.then(n,n);break e;case 3:Vt=7;break e;case 4:Vt=5;break e;case 7:qm(u)?(Vt=0,ui=null,q0(n)):(Vt=0,ui=null,Ur(e,n,u,7));break;case 5:var p=null;switch(Mt.tag){case 26:p=Mt.memoizedState;case 5:case 27:var A=Mt;if(p?Fv(p):A.stateNode.complete){Vt=0,ui=null;var z=A.sibling;if(z!==null)Mt=z;else{var J=A.return;J!==null?(Mt=J,Nc(J)):Mt=null}break t}}Vt=0,ui=null,Ur(e,n,u,5);break;case 6:Vt=0,ui=null,Ur(e,n,u,6);break;case 8:Sd(),fn=6;break e;default:throw Error(r(462))}}yM();break}catch(ce){G0(e,ce)}while(!0);return xa=ws=null,ye.H=s,ye.A=c,It=a,Mt!==null?0:(Zt=null,Tt=0,Il(),fn)}function yM(){for(;Mt!==null&&!Ne();)W0(Mt)}function W0(e){var n=o0(e.alternate,e,ba);e.memoizedProps=e.pendingProps,n===null?Nc(e):Mt=n}function q0(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=e0(a,n,n.pendingProps,n.type,void 0,Tt);break;case 11:n=e0(a,n,n.pendingProps,n.type.render,n.ref,Tt);break;case 5:Cf(n);var s=n;s===An&&(xt?(Vl(s),s.tag===5&&s.stateNode!=null&&(Kt=s.stateNode)):(Vl(s),xt=!0));default:c0(a,n),n=Mt=Pm(n,ba),n=o0(a,n,ba)}e.memoizedProps=e.pendingProps,n===null?Nc(e):Mt=n}function Ur(e,n,a,s){xa=ws=null,Cf(n),_r=null,Do=0;var c=n.return;try{if(cM(e,c,n,a,Tt)){fn=1,lc(e,Mi(a,e.current)),Mt=null;return}}catch(u){if(c!==null)throw Mt=c,u;fn=1,lc(e,Mi(a,e.current)),Mt=null;return}n.flags&32768?(xt||s===1?e=!0:Ar||(Tt&536870912)!==0?e=!1:(es=e=!0,(s===2||s===9||s===3||s===6)&&(s=On.current,s!==null&&s.tag===13&&(s.flags|=16384))),Y0(n,e)):Nc(n)}function Nc(e){var n=e;do{if((n.flags&32768)!==0){Y0(n,es);return}e=n.return;var a=hM(n.alternate,n,ba);if(a!==null){Mt=a;return}if(n=n.sibling,n!==null){Mt=n;return}Mt=n=e}while(n!==null);fn===0&&(fn=5)}function Y0(e,n){do{var a=pM(e.alternate,e);if(a!==null){a.flags&=32767,Mt=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Mt=e;return}Mt=e=a}while(e!==null);fn=6,Mt=null}function j0(e,n,a,s,c,u,p,A,z,J,ce,_e){e.cancelPendingCommit=null;do Dc();while(rn!==0);if((It&6)!==0)throw Error(r(327));if(n!==null){if(n===e.current)throw Error(r(177));e===Zt&&(Mt=Zt=null,Tt=0),Vs=n,Fi=e,ta=a,xd=c,F0=s,EM(e,n,a,p,A,z,_e)}}function EM(e,n,a,s,c,u,p){var A=n.lanes|n.childLanes;if(_d=A,A|=tf,nr(e,a,A,s,c,u),wr=null,(a&335544064)===a?(Nr=QS(e),s=10262):(Nr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(e.callbackNode=null,e.callbackPriority=0,wM(me,function(){return bd(),null})):(e.callbackNode=null,e.callbackPriority=0),gc=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=ye.T,ye.T=null,c=Ge.p,Ge.p=2,u=It,It|=4;try{mM(e,n,a)}finally{It=u,Ge.p=c,ye.T=s}}rn=1,gc?Cr=ZM(p,e.containerInfo,Nr,yd,Ed,bM,Td,bd,TM):(yd(),Ed(),Td())}function TM(e){if(rn!==0){var n=Fi.onRecoverableError;n(e,{componentStack:null})}}function bM(){rn===3&&(rn=0,N0(Vs,Fi),rn=4)}function yd(){if(rn===1){rn=0;var e=Fi,n=Vs,a=ta,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=ye.T,ye.T=null;var c=Ge.p;Ge.p=2;var u=It;It|=4;try{ko=xc=!1,C0(n,e,a),a=Fd;var p=bm(e.containerInfo),A=a.focusedElem,z=a.selectionRange;if(p!==A&&A&&A.ownerDocument&&Tm(A.ownerDocument.documentElement,A)){if(z!==null&&Ku(A)){var J=z.start,ce=z.end;if(ce===void 0&&(ce=J),"selectionStart"in A)A.selectionStart=J,A.selectionEnd=Math.min(ce,A.value.length);else{var _e=A.ownerDocument||document,Z=_e&&_e.defaultView||window;if(Z.getSelection){var oe=Z.getSelection(),Be=A.textContent.length,Ze=Math.min(z.start,Be),pt=z.end===void 0?Ze:Math.min(z.end,Be);!oe.extend&&Ze>pt&&(p=pt,pt=Ze,Ze=p);var Q=Em(A,Ze),k=Em(A,pt);if(Q&&k&&(oe.rangeCount!==1||oe.anchorNode!==Q.node||oe.anchorOffset!==Q.offset||oe.focusNode!==k.node||oe.focusOffset!==k.offset)){var ne=_e.createRange();ne.setStart(Q.node,Q.offset),oe.removeAllRanges(),Ze>pt?(oe.addRange(ne),oe.extend(k.node,k.offset)):(ne.setEnd(k.node,k.offset),oe.addRange(ne))}}}}for(_e=[],oe=A;oe=oe.parentNode;)oe.nodeType===1&&_e.push({element:oe,left:oe.scrollLeft,top:oe.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<_e.length;A++){var ve=_e[A];ve.element.scrollLeft=ve.left,ve.element.scrollTop=ve.top}}Gr=!!Id,Fd=Id=null}finally{It=u,Ge.p=c,ye.T=s}}e.current=n,rn=2}}function Ed(){if(rn===2){rn=0;var e=Fi,n=Vs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=ye.T,ye.T=null;var s=Ge.p;Ge.p=2;var c=It;It|=4;try{y0(e,n.alternate,n)}finally{It=c,Ge.p=s,ye.T=a}}rn=3}}function Td(){if(rn===4||rn===3){rn=0;var e=Cr;Cr=null,Oe();var n=Fi,a=Vs,s=ta,c=F0,u=(s&335544064)===s?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?rn=5:(rn=0,Vs=Fi=null,Z0(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(ns=null),ir(s),a=a.stateNode,$e&&typeof $e.onCommitFiberRoot=="function")try{$e.onCommitFiberRoot(Ke,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=ye.T,u=Ge.p,Ge.p=2,ye.T=null;try{for(var p=n.onRecoverableError,A=0;A<c.length;A++){var z=c[A];p(z.value,{componentStack:z.stack})}}finally{ye.T=a,Ge.p=u}}if(c=wr,p=Nr,Nr=null,c!==null&&(wr=null,p===null&&(p=[]),e!==null))for(z=0;z<c.length;z++)a=(0,c[z])(p),a!==void 0&&e.finished.finally(a);(ta&3)!==0&&Dc(),na(n),u=n.pendingLanes,(s&261930)!==0&&(u&42)!==0?n===Rc?Yo++:(Yo=0,Rc=n):(Yo=0,Rc=null),jo(0)}}function Z0(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Co(n)))}function Dc(){return Cr!==null&&(Cr.skipTransition(),Cr=null),yd(),Ed(),Td(),bd()}function bd(){if(rn!==5)return!1;var e=Fi,n=_d;_d=0;var a=ir(ta),s=ye.T,c=Ge.p;try{Ge.p=32>a?32:a,ye.T=null,a=xd,xd=null;var u=Fi,p=ta;if(rn=0,Vs=Fi=null,ta=0,(It&6)!==0)throw Error(r(331));var A=It;if(It|=4,O0(u.current),D0(u,u.current,p,a),It=A,jo(0,!1),$e&&typeof $e.onPostCommitFiberRoot=="function")try{$e.onPostCommitFiberRoot(Ke,u)}catch{}return!0}finally{Ge.p=c,ye.T=s,Z0(e,n)}}function K0(e,n,a){n=Mi(a,n),n=Vf(e.stateNode,n,2),e=ja(e,n,2),e!==null&&(Fa(e,2),na(e))}function kt(e,n,a){if(e.tag===3)K0(e,e,a);else for(;n!==null;){if(n.tag===3){K0(n,e,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(ns===null||!ns.has(s))){e=Mi(a,e),a=qg(2),s=ja(n,a,2),s!==null&&(Yg(a,s,n,e),Fa(s,2),na(s));break}}n=n.return}}function Ad(e,n,a){var s=e.pingCache;if(s===null){s=e.pingCache=new _M;var c=new Set;s.set(n,c)}else c=s.get(n),c===void 0&&(c=new Set,s.set(n,c));c.has(a)||(gd=!0,c.add(a),e=AM.bind(null,e,n,a),n.then(e,e))}function AM(e,n,a){var s=e.pingCache;s!==null&&s.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Zt===e&&(Tt&a)===a&&((fn===4||fn===3&&(Tt&62914560)===Tt&&300>he()-Tc)&&(It&2)===0?Lr(e,0):Ec|=a,Rr===Tt&&(Rr=0)),na(e)}function Q0(e,n){n===0&&(n=er()),e=As(e,n),e!==null&&(Fa(e,n),na(e))}function RM(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),Q0(e,a)}function CM(e,n){var a=0;switch(e.tag){case 31:case 13:var s=e.stateNode,c=e.memoizedState;c!==null&&(a=c.retryLane);break;case 19:s=e.stateNode;break;case 22:s=e.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),Q0(e,a)}function wM(e,n){return Ae(e,n)}var Or=null,Pr=null,Rd=!1,Lc=!1,Cd=!1,as=0;function na(e){e!==Pr&&e.next===null&&(Pr===null?Or=Pr=e:Pr=Pr.next=e),Lc=!0,Rd||(Rd=!0,DM())}function jo(e,n){if(!Cd&&Lc){Cd=!0;do for(var a=!1,s=Or;s!==null;){if(e!==0){var c=s.pendingLanes;if(c===0)var u=0;else{var p=s.suspendedLanes,A=s.pingedLanes;u=(1<<31-We(42|e)+1)-1,u&=c&~(p&~A),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,tv(s,u))}else u=Tt,u=$s(s,s===Zt?u:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(u&3)===0||Ia(s,u)||(a=!0,tv(s,u));s=s.next}while(a);Cd=!1}}function NM(){J0()}function J0(){Lc=Rd=!1;var e=0;as!==0&&VM()&&(e=as);for(var n=he(),a=null,s=Or;s!==null;){var c=s.next,u=$0(s,n);u===0?(s.next=null,a===null?Or=c:a.next=c,c===null&&(Pr=a)):(a=s,(e!==0||(u&3)!==0)&&(Lc=!0)),s=c}rn!==0&&rn!==5||jo(e),as!==0&&(as=0)}function $0(e,n){for(var a=e.suspendedLanes,s=e.pingedLanes,c=e.expirationTimes,u=e.pendingLanes&-62914561;0<u;){var p=31-We(u),A=1<<p,z=c[p];z===-1?((A&a)===0||(A&s)!==0)&&(c[p]=da(A,n)):z<=n&&(e.expiredLanes|=A),u&=~A}if(n=Zt,a=Tt,a=$s(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s=e.callbackNode,a===0||e===n&&(Vt===2||Vt===9)||e.cancelPendingCommit!==null)return s!==null&&s!==null&&xe(s),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Ia(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(s!==null&&xe(s),ir(a)){case 2:case 8:a=H;break;case 32:a=me;break;case 268435456:a=Le;break;default:a=me}return s=ev.bind(null,e),a=Ae(a,s),e.callbackPriority=n,e.callbackNode=a,n}return s!==null&&s!==null&&xe(s),e.callbackPriority=2,e.callbackNode=null,2}function ev(e,n){if(rn!==0&&rn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Dc()&&e.callbackNode!==a)return null;var s=Tt;return s=$s(e,e===Zt?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s===0?null:(z0(e,s,n),$0(e,he()),e.callbackNode!=null&&e.callbackNode===a?ev.bind(null,e):null)}function tv(e,n){if(Dc())return null;z0(e,n,!0)}function DM(){XM(function(){(It&6)!==0?Ae(De,NM):J0()})}function wd(){if(as===0){var e=Ls;e===0&&(e=nn,nn<<=1,(nn&261888)===0&&(nn=256)),as=e}return as}function nv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Cl(e)}function LM(e,n,a,s,c){if(n==="submit"&&a&&a.stateNode===c){var u=nv((c[Ln]||null).action),p=s.submitter;p&&(n=(n=p[Ln]||null)?nv(n.formAction):p.getAttribute("formAction"),n!==null&&(u=n,p=null));var A=new Ll("action","action",null,s,c);e.push({event:A,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(as!==0){var z=new FormData(c,p);Ff(a,{pending:!0,data:z,method:c.method,action:u},null,z)}}else typeof u=="function"&&(A.preventDefault(),z=new FormData(c,p),Ff(a,{pending:!0,data:z,method:c.method,action:u},u,z))},currentTarget:c}]})}}for(var Nd=0;Nd<ef.length;Nd++){var Dd=ef[Nd],UM=Dd.toLowerCase(),OM=Dd[0].toUpperCase()+Dd.slice(1);Ui(UM,"on"+OM)}Ui(Cm,"onAnimationEnd"),Ui(wm,"onAnimationIteration"),Ui(Nm,"onAnimationStart"),Ui("dblclick","onDoubleClick"),Ui("focusin","onFocus"),Ui("focusout","onBlur"),Ui(kS,"onTransitionRun"),Ui(XS,"onTransitionStart"),Ui(WS,"onTransitionCancel"),Ui(Dm,"onTransitionEnd"),sn("onMouseEnter",["mouseout","mouseover"]),sn("onMouseLeave",["mouseout","mouseover"]),sn("onPointerEnter",["pointerout","pointerover"]),sn("onPointerLeave",["pointerout","pointerover"]),At("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),At("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),At("onBeforeInput",["compositionend","keypress","textInput","paste"]),At("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),At("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),At("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Zo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),PM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Zo));function iv(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var s=e[a],c=s.event;s=s.listeners;e:{var u=void 0;if(n)for(var p=s.length-1;0<=p;p--){var A=s[p],z=A.instance,J=A.currentTarget;if(A=A.listener,z!==u&&c.isPropagationStopped())break e;u=A,c.currentTarget=J;try{u(c)}catch(ce){Pl(ce)}c.currentTarget=null,u=z}else for(p=0;p<s.length;p++){if(A=s[p],z=A.instance,J=A.currentTarget,A=A.listener,z!==u&&c.isPropagationStopped())break e;u=A,c.currentTarget=J;try{u(c)}catch(ce){Pl(ce)}c.currentTarget=null,u=z}}}}function yt(e,n){var a=n[V];a===void 0&&(a=n[V]=new Set);var s=e+"__bubble";a.has(s)||(av(n,e,2,!1),a.add(s))}function Ld(e,n,a){var s=0;n&&(s|=4),av(a,e,s,n)}var Uc="_reactListening"+Math.random().toString(36).slice(2);function Ud(e){if(!e[Uc]){e[Uc]=!0,an.forEach(function(a){a!=="selectionchange"&&(PM.has(a)||Ld(a,!1,e),Ld(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Uc]||(n[Uc]=!0,Ld("selectionchange",!1,n))}}function av(e,n,a,s){switch(Yv(n)){case 2:var c=Ry;break;case 8:c=Cy;break;default:c=$d}a=c.bind(null,n,a,e),c=void 0,!Hu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),s?c!==void 0?e.addEventListener(n,a,{capture:!0,passive:c}):e.addEventListener(n,a,!0):c!==void 0?e.addEventListener(n,a,{passive:c}):e.addEventListener(n,a,!1)}function Od(e,n,a,s,c){var u=s;if((n&1)===0&&(n&2)===0&&s!==null)e:for(;;){if(s===null)return;var p=s.tag;if(p===3||p===4){var A=s.stateNode.containerInfo;if(A===c)break;if(p===4)for(p=s.return;p!==null;){var z=p.tag;if((z===3||z===4)&&p.stateNode.containerInfo===c)return;p=p.return}for(;A!==null;){if(p=Fe(A),p===null)return;if(z=p.tag,z===5||z===6||z===26||z===27){s=u=p;continue e}A=A.parentNode}}s=s.return}am(function(){var J=u,ce=Bu(a),_e=[];e:{var Z=Lm.get(e);if(Z!==void 0){var oe=Ll,Be=e;switch(e){case"keypress":if(Nl(a)===0)break e;case"keydown":case"keyup":oe=xS;break;case"focusin":Be="focus",oe=Xu;break;case"focusout":Be="blur",oe=Xu;break;case"beforeblur":case"afterblur":oe=Xu;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":oe=om;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":oe=oS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":oe=TS;break;case Cm:case wm:case Nm:oe=uS;break;case Dm:oe=AS;break;case"scroll":case"scrollend":oe=sS;break;case"wheel":oe=CS;break;case"copy":case"cut":case"paste":oe=dS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":oe=cm;break;case"submit":oe=yS;break;case"toggle":case"beforetoggle":oe=NS}var Ze=(n&4)!==0,pt=!Ze&&(e==="scroll"||e==="scrollend"),Q=Ze?Z!==null?Z+"Capture":null:Z;Ze=[];for(var k=J,ne;k!==null;){var ve=k;if(ne=ve.stateNode,ve=ve.tag,ve!==5&&ve!==26&&ve!==27||ne===null||Q===null||(ve=vo(k,Q),ve!=null&&Ze.push(Ko(k,ve,ne))),pt)break;k=k.return}0<Ze.length&&(Z=new oe(Z,Be,null,a,ce),_e.push({event:Z,listeners:Ze}))}}if((n&7)===0){e:{if(oe=e==="mouseover"||e==="pointerover",Z=e==="mouseout"||e==="pointerout",oe&&a!==Fu&&(Be=a.relatedTarget||a.fromElement)&&(Fe(Be)||Be[N]))break e;(Z||oe)&&(Be=ce.window===ce?ce:(oe=ce.ownerDocument)?oe.defaultView||oe.parentWindow:window,Z?(oe=a.relatedTarget||a.toElement,Z=J,oe=oe?Fe(oe):null,oe!==null&&(pt=f(oe),Ze=oe.tag,oe!==pt||Ze!==5&&Ze!==27&&Ze!==6)&&(oe=null)):(Z=null,oe=J),Z!==oe&&(Ze=om,ve="onMouseLeave",Q="onMouseEnter",k="mouse",(e==="pointerout"||e==="pointerover")&&(Ze=cm,ve="onPointerLeave",Q="onPointerEnter",k="pointer"),pt=Z==null?Be:it(Z),ne=oe==null?Be:it(oe),Be=new Ze(ve,k+"leave",Z,a,ce),Be.target=pt,Be.relatedTarget=ne,ve=null,Fe(ce)===J&&(Ze=new Ze(Q,k+"enter",oe,a,ce),Ze.target=ne,Ze.relatedTarget=pt,ve=Ze),pt=ve,Ze=Z&&oe?P(Z,oe,IM):null,Z!==null&&sv(_e,Be,Z,Ze,!1),oe!==null&&pt!==null&&sv(_e,pt,oe,Ze,!0)))}e:{if(Z=J?it(J):window,oe=Z.nodeName&&Z.nodeName.toLowerCase(),oe==="select"||oe==="input"&&Z.type==="file")var qe=vm;else if(mm(Z))if(_m)qe=HS;else{qe=BS;var bt=FS}else oe=Z.nodeName,!oe||oe.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?J&&Iu(J.elementType)&&(qe=vm):qe=zS;if(qe&&(qe=qe(e,J))){gm(_e,qe,a,ce);break e}bt&&bt(e,Z,J)}switch(bt=J?it(J):window,e){case"focusin":(mm(bt)||bt.contentEditable==="true")&&(cr=bt,Qu=J,bo=null);break;case"focusout":bo=Qu=cr=null;break;case"mousedown":Ju=!0;break;case"contextmenu":case"mouseup":case"dragend":Ju=!1,Am(_e,a,ce);break;case"selectionchange":if(VS)break;case"keydown":case"keyup":Am(_e,a,ce)}var Qe;if(qu)e:{switch(e){case"compositionstart":var at="onCompositionStart";break e;case"compositionend":at="onCompositionEnd";break e;case"compositionupdate":at="onCompositionUpdate";break e}at=void 0}else lr?hm(e,a)&&(at="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(at="onCompositionStart");at&&(um&&a.locale!=="ko"&&(lr||at!=="onCompositionStart"?at==="onCompositionEnd"&&lr&&(Qe=sm()):(za=ce,Gu="value"in za?za.value:za.textContent,lr=!0)),bt=Oc(J,at),0<bt.length&&(at=new lm(at,e,null,a,ce),_e.push({event:at,listeners:bt}),Qe?at.data=Qe:(Qe=pm(a),Qe!==null&&(at.data=Qe)))),(Qe=LS?US(e,a):OS(e,a))&&(at=Oc(J,"onBeforeInput"),0<at.length&&(bt=new lm("onBeforeInput","beforeinput",null,a,ce),_e.push({event:bt,listeners:at}),bt.data=Qe)),LM(_e,e,J,a,ce)}iv(_e,n)})}function Ko(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Oc(e,n){for(var a=n+"Capture",s=[];e!==null;){var c=e,u=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||u===null||(c=vo(e,a),c!=null&&s.unshift(Ko(e,c,u)),c=vo(e,n),c!=null&&s.push(Ko(e,c,u))),e.tag===3)return s;e=e.return}return[]}function IM(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function sv(e,n,a,s,c){for(var u=n._reactName,p=[];a!==null&&a!==s;){var A=a,z=A.alternate,J=A.stateNode;if(A=A.tag,z!==null&&z===s)break;A!==5&&A!==26&&A!==27||J===null||(z=J,c?(J=vo(a,u),J!=null&&p.unshift(Ko(a,J,z))):c||(J=vo(a,u),J!=null&&p.push(Ko(a,J,z)))),a=a.return}p.length!==0&&e.push({event:n,listeners:p})}var FM=/\r\n?/g,BM=/\u0000|\uFFFD/g;function rv(e){return(typeof e=="string"?e:""+e).replace(FM,`
`).replace(BM,"")}function ov(e,n){return n=rv(n),rv(e)===n}function Xt(e,n,a,s,c,u){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||sr(e,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&sr(e,""+s);else return;break;case"className":vi(e,"class",s);break;case"tabIndex":vi(e,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":vi(e,a,s);break;case"style":nm(e,s,u);return;case"data":if(n!=="object"){vi(e,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=Cl(s),e.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&Xt(e,n,"name",c.name,c,null),Xt(e,n,"formEncType",c.formEncType,c,null),Xt(e,n,"formMethod",c.formMethod,c,null),Xt(e,n,"formTarget",c.formTarget,c,null)):(Xt(e,n,"encType",c.encType,c,null),Xt(e,n,"method",c.method,c,null),Xt(e,n,"target",c.target,c,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=Cl(s),e.setAttribute(a,s);break;case"onClick":s!=null&&(e.onclick=qi);return;case"onScroll":s!=null&&yt("scroll",e);return;case"onScrollEnd":s!=null&&yt("scrollend",e);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(c.children!=null)throw Error(r(60));(u!=null?u.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":e.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){e.removeAttribute("xlink:href");break}a=Cl(s),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,s):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":s===!0?e.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,s):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?e.setAttribute(a,s):e.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?e.removeAttribute(a):e.setAttribute(a,s);break;case"popover":yt("beforetoggle",e),yt("toggle",e),ri(e,"popover",s);break;case"xlinkActuate":dt(e,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":dt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":dt(e,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":dt(e,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":dt(e,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":dt(e,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":dt(e,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":dt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":dt(e,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":ri(e,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=iS.get(a)||a,ri(e,a,s);else return}rt=!0}function Pd(e,n,a,s,c,u){switch(a){case"style":nm(e,s,u);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(c.children!=null)throw Error(r(60));(u!=null?u.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof s=="string")sr(e,s);else if(typeof s=="number"||typeof s=="bigint")sr(e,""+s);else return;break;case"onScroll":s!=null&&yt("scroll",e);return;case"onScrollEnd":s!=null&&yt("scrollend",e);return;case"onClick":s!=null&&(e.onclick=qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Gt.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),u=a.slice(2,c?a.length-7:void 0),n=e[Ln]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(u,n,c),typeof s=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(u,s,c);break e}rt=!0,a in e?e[a]=s:s===!0?e.setAttribute(a,""):ri(e,a,s)}return}rt=!0}function Fn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":yt("error",e),yt("load",e);var s=!1,c=!1,u;for(u in a)if(a.hasOwnProperty(u)){var p=a[u];if(p!=null)switch(u){case"src":s=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Xt(e,n,u,p,a,null)}}c&&Xt(e,n,"srcSet",a.srcSet,a,null),s&&Xt(e,n,"src",a.src,a,null);return;case"input":yt("invalid",e);var A=u=p=c=null,z=null,J=null;for(s in a)if(a.hasOwnProperty(s)){var ce=a[s];if(ce!=null)switch(s){case"name":c=ce;break;case"type":p=ce;break;case"checked":z=ce;break;case"defaultChecked":J=ce;break;case"value":u=ce;break;case"defaultValue":A=ce;break;case"children":case"dangerouslySetInnerHTML":if(ce!=null)throw Error(r(137,n));break;default:Xt(e,n,s,ce,a,null)}}Jp(e,u,A,z,J,p,c,!1);return;case"select":yt("invalid",e),s=p=u=null;for(c in a)if(a.hasOwnProperty(c)&&(A=a[c],A!=null))switch(c){case"value":u=A;break;case"defaultValue":p=A;break;case"multiple":s=A;default:Xt(e,n,c,A,a,null)}n=u,a=p,e.multiple=!!s,n!=null?ar(e,!!s,n,!1):a!=null&&ar(e,!!s,a,!0);return;case"textarea":yt("invalid",e),u=c=s=null;for(p in a)if(a.hasOwnProperty(p)&&(A=a[p],A!=null))switch(p){case"value":s=A;break;case"defaultValue":c=A;break;case"children":u=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(r(91));break;default:Xt(e,n,p,A,a,null)}em(e,s,c,u);return;case"option":for(z in a)if(a.hasOwnProperty(z)&&(s=a[z],s!=null))switch(z){case"selected":e.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Xt(e,n,z,s,a,null)}return;case"dialog":yt("beforetoggle",e),yt("toggle",e),yt("cancel",e),yt("close",e);break;case"iframe":case"object":yt("load",e);break;case"video":case"audio":for(s=0;s<Zo.length;s++)yt(Zo[s],e);break;case"image":yt("error",e),yt("load",e);break;case"details":yt("toggle",e);break;case"embed":case"source":case"link":yt("error",e),yt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in a)if(a.hasOwnProperty(J)&&(s=a[J],s!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Xt(e,n,J,s,a,null)}return;default:if(Iu(n)){for(ce in a)a.hasOwnProperty(ce)&&(s=a[ce],s!==void 0&&Pd(e,n,ce,s,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(s=a[A],s!=null&&Xt(e,n,A,s,a,null))}var zM={};function HM(e,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,u=null,p=null,A=null,z=null,J=null,ce=null;for(oe in a){var _e=a[oe];if(a.hasOwnProperty(oe)&&_e!=null)switch(oe){case"checked":break;case"value":break;case"defaultValue":z=_e;default:s.hasOwnProperty(oe)||Xt(e,n,oe,null,s,_e)}}for(var Z in s){var oe=s[Z];if(_e=a[Z],s.hasOwnProperty(Z)&&(oe!=null||_e!=null))switch(Z){case"type":oe!==_e&&(rt=!0),u=oe;break;case"name":oe!==_e&&(rt=!0),c=oe;break;case"checked":oe!==_e&&(rt=!0),J=oe;break;case"defaultChecked":oe!==_e&&(rt=!0),ce=oe;break;case"value":oe!==_e&&(rt=!0),p=oe;break;case"defaultValue":oe!==_e&&(rt=!0),A=oe;break;case"children":case"dangerouslySetInnerHTML":if(oe!=null)throw Error(r(137,n));break;default:oe!==_e&&Xt(e,n,Z,oe,s,_e)}}Ou(e,p,A,z,J,ce,u,c);return;case"select":oe=p=A=Z=null;for(u in a)if(z=a[u],a.hasOwnProperty(u)&&z!=null)switch(u){case"value":break;case"multiple":oe=z;default:s.hasOwnProperty(u)||Xt(e,n,u,null,s,z)}for(c in s)if(u=s[c],z=a[c],s.hasOwnProperty(c)&&(u!=null||z!=null))switch(c){case"value":u!==z&&(rt=!0),Z=u;break;case"defaultValue":u!==z&&(rt=!0),A=u;break;case"multiple":u!==z&&(rt=!0),p=u;default:u!==z&&Xt(e,n,c,u,s,z)}n=A,a=p,s=oe,Z!=null?ar(e,!!a,Z,!1):!!s!=!!a&&(n!=null?ar(e,!!a,n,!0):ar(e,!!a,a?[]:"",!1));return;case"textarea":oe=Z=null;for(A in a)if(c=a[A],a.hasOwnProperty(A)&&c!=null&&!s.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Xt(e,n,A,null,s,c)}for(p in s)if(c=s[p],u=a[p],s.hasOwnProperty(p)&&(c!=null||u!=null))switch(p){case"value":c!==u&&(rt=!0),Z=c;break;case"defaultValue":c!==u&&(rt=!0),oe=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(r(91));break;default:c!==u&&Xt(e,n,p,c,s,u)}$p(e,Z,oe);return;case"option":for(var Be in a)if(Z=a[Be],a.hasOwnProperty(Be)&&Z!=null&&!s.hasOwnProperty(Be))switch(Be){case"selected":e.selected=!1;break;default:Xt(e,n,Be,null,s,Z)}for(z in s)if(Z=s[z],oe=a[z],s.hasOwnProperty(z)&&Z!==oe&&(Z!=null||oe!=null))switch(z){case"selected":Z!==oe&&(rt=!0),e.selected=Z&&typeof Z!="function"&&typeof Z!="symbol";break;default:Xt(e,n,z,Z,s,oe)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Ze in a)Z=a[Ze],a.hasOwnProperty(Ze)&&Z!=null&&!s.hasOwnProperty(Ze)&&Xt(e,n,Ze,null,s,Z);for(J in s)if(Z=s[J],oe=a[J],s.hasOwnProperty(J)&&Z!==oe&&(Z!=null||oe!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(r(137,n));break;default:Xt(e,n,J,Z,s,oe)}return;default:if(Iu(n)){for(var pt in a)Z=a[pt],a.hasOwnProperty(pt)&&Z!==void 0&&!s.hasOwnProperty(pt)&&Pd(e,n,pt,void 0,s,Z);for(ce in s)Z=s[ce],oe=a[ce],!s.hasOwnProperty(ce)||Z===oe||Z===void 0&&oe===void 0||Pd(e,n,ce,Z,s,oe);return}}for(var Q in a)Z=a[Q],a.hasOwnProperty(Q)&&Z!=null&&!s.hasOwnProperty(Q)&&Xt(e,n,Q,null,s,Z);for(_e in s)Z=s[_e],oe=a[_e],!s.hasOwnProperty(_e)||Z===oe||Z==null&&oe==null||Xt(e,n,_e,Z,s,oe)}function lv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function GM(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var c=a[s],u=c.transferSize,p=c.initiatorType,A=c.duration;if(u&&A&&lv(p)){for(p=0,A=c.responseEnd,s+=1;s<a.length;s++){var z=a[s],J=z.startTime;if(J>A)break;var ce=z.transferSize,_e=z.initiatorType;ce&&lv(_e)&&(z=z.responseEnd,p+=ce*(z<A?1:(A-J)/(z-J)))}if(--s,n+=8*(u+p)/(c.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Id=null,Fd=null;function Qo(e){return e.nodeType===9?e:e.ownerDocument}function cv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function uv(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function fv(e,n,a,s){return a=Qo(a).createElement(e),a[Mn]=s,a[Ln]=n,Fn(a,e,n),Pe(a),a}function Bd(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var zd=null;function VM(){var e=window.event;return e&&e.type==="popstate"?e===zd?!1:(zd=e,!0):(zd=null,!1)}var Hd=typeof setTimeout=="function"?setTimeout:void 0,kM=typeof clearTimeout=="function"?clearTimeout:void 0,dv=typeof Promise=="function"?Promise:void 0,hv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Hd,XM=typeof queueMicrotask=="function"?queueMicrotask:typeof dv<"u"?function(e){return dv.resolve(null).then(e).catch(WM)}:Hd;function WM(e){setTimeout(function(){throw e})}function ss(e){return e==="head"}function pv(e,n){var a=n,s=0;do{var c=a.nextSibling;if(e.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(s===0){e.removeChild(c),Vr(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")jd(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,jd(a);for(var u=a.firstChild;u;){var p=u.nextSibling,A=u.nodeName;u[Ce]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=p}}else a==="body"&&jd(e.ownerDocument.body);a=c}while(a);Vr(n)}function mv(e,n){var a=e;e=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=s}while(a)}function gv(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var s=1;else for(var c=s=0;c<n.length;c++){var u=n[c];0<u.width&&0<u.height&&s++}s===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function vv(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function qM(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Gd(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return qM(n,a,e)}function YM(e){return e.documentElement.clientHeight}function jM(e){this.addEventListener("load",e),this.addEventListener("error",e)}function ZM(e,n,a,s,c,u,p,A,z){var J=n.nodeType===9?n:n.ownerDocument;try{var ce=J.startViewTransition({update:function(){var Z=J.defaultView,oe=Z.navigation&&Z.navigation.transition,Be=J.fonts.status;s();var Ze=[];if(Be==="loaded"&&(YM(J),J.fonts.status==="loading"&&Ze.push(J.fonts.ready)),Be=Ze.length,e!==null)for(var pt=e.suspenseyImages,Q=0,k=0;k<pt.length;k++){var ne=pt[k];if(!ne.complete){var ve=ne.getBoundingClientRect();if(0<ve.bottom&&0<ve.right&&ve.top<Z.innerHeight&&ve.left<Z.innerWidth){if(Q+=Bv(ne),Q>Fc){Ze.length=Be;break}ne=new Promise(jM.bind(ne)),Ze.push(ne)}}}if(0<Ze.length)return Z=Promise.race([Promise.all(Ze),new Promise(function(qe){return setTimeout(qe,500)})]).then(c,c),(oe?Promise.allSettled([oe.finished,Z]):Z).then(u,u);if(c(),oe)return oe.finished.then(u,u);u()},types:a});J.__reactViewTransition=ce;var _e=[];return ce.ready.then(function(){for(var Z=J.documentElement.getAnimations({subtree:!0}),oe=0;oe<Z.length;oe++){var Be=Z[oe],Ze=Be.effect,pt=Ze.pseudoElement;if(pt!=null&&pt.startsWith("::view-transition")){_e.push(Be),Be=Ze.getKeyframes();for(var Q=pt=void 0,k=!0,ne=0;ne<Be.length;ne++){var ve=Be[ne],qe=ve.width;if(pt===void 0)pt=qe;else if(pt!==qe){k=!1;break}if(qe=ve.height,Q===void 0)Q=qe;else if(Q!==qe){k=!1;break}delete ve.width,delete ve.height,ve.transform==="none"&&delete ve.transform}k&&pt!==void 0&&Q!==void 0&&(Ze.setKeyframes(Be),k=getComputedStyle(Ze.target,Ze.pseudoElement),k.width!==pt||k.height!==Q)&&(k=Be[0],k.width=pt,k.height=Q,k=Be[Be.length-1],k.width=pt,k.height=Q,Ze.setKeyframes(Be))}}p()},function(Z){J.__reactViewTransition===ce&&(J.__reactViewTransition=null);try{if(typeof Z=="object"&&Z!==null)switch(Z.name){case"InvalidStateError":(Z.message==="View transition was skipped because document visibility state is hidden."||Z.message==="Skipping view transition because document visibility state has become hidden."||Z.message==="Skipping view transition because viewport size changed."||Z.message==="Transition was aborted because of invalid state")&&(Z=null)}Z!==null&&z(Z)}finally{s(),c(),p()}}),ce.finished.finally(function(){for(var Z=0;Z<_e.length;Z++)_e[Z].cancel();J.__reactViewTransition===ce&&(J.__reactViewTransition=null),A()}),ce}catch{return s(),c(),p(),null}}function ks(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}ks.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:S({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},ks.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),s=[],c=0;c<a.length;c++){var u=a[c].effect;u!==null&&u.target===e&&u.pseudoElement===n&&s.push(a[c])}return s},ks.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function _v(e){return{name:e,group:new ks("group",e),imagePair:new ks("image-pair",e),old:new ks("old",e),new:new ks("new",e)}}function hi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}hi.prototype.addEventListener=function(e,n,a){var s=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Sv(u,e,n,a)===-1){var p=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(z){p.removeEventListener(e,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),s!==null&&(c=p.removeEventListener.bind(p,e,n,a),s.addEventListener("abort",c,{once:!0}),c=s.removeEventListener.bind(s,"abort",c)),s=Ir(a),u.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:c}),v(this._fragmentFiber.child,!1,KM,e,A,s)}this._eventListeners=u}};function KM(e,n,a,s){return M(e).addEventListener(n,a,s),!1}hi.prototype.removeEventListener=function(e,n,a){var s=this._eventListeners;if(s!==null&&(n=Sv(s,e,n,a),n!==-1)){var c=s[n];a=c.attachedListener;var u=c.cleanup;c=Ir(c.optionsOrUseCapture),v(this._fragmentFiber.child,!1,QM,e,a,c),s.splice(n,1),u!==null&&u()}};function QM(e,n,a,s){return M(e).removeEventListener(n,a,s),!1}function Ir(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function xv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Sv(e,n,a,s){if(e.length===0)return-1;s=xv(s);for(var c=0;c<e.length;c++){var u=e[c];if(u.type===n&&u.listener===a&&xv(u.optionsOrUseCapture)===s)return c}return-1}hi.prototype.dispatchEvent=function(e){var n=_(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var u=a[c];s.addEventListener(u.type,u.attachedListener,Ir(u.optionsOrUseCapture))}if(n.appendChild(s),e=s.dispatchEvent(e),a)for(c=0;c<a.length;c++)u=a[c],s.removeEventListener(u.type,u.attachedListener,Ir(u.optionsOrUseCapture));return n.removeChild(s),e}return n.dispatchEvent(e)},hi.prototype.focus=function(e){v(this._fragmentFiber.child,!0,Mv,e,void 0,void 0)};function Mv(e,n){return e.tag===6?!1:(e=M(e),cy(e,n))}hi.prototype.focusLast=function(e){var n=[];v(this._fragmentFiber.child,!0,Vd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Mv(n[a],e);a--);};function Vd(e,n){return n.push(e),!1}hi.prototype.blur=function(){var e=_(this._fragmentFiber);e!==null&&(e=M(e),e=Qo(e).activeElement,e!==null&&v(this._fragmentFiber.child,!1,JM,e,void 0,void 0))};function JM(e,n){return e.tag===6?!1:(e=M(e),e===n||e.contains(n)?(n.blur(),!0):!1)}hi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),v(this._fragmentFiber.child,!1,$M,e,void 0,void 0)};function $M(e,n){return e.tag===6||(e=M(e),n.observe(e)),!1}hi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),v(this._fragmentFiber.child,!1,ey,e,void 0,void 0);for(var a=n=0;a<Bi.length;a++){var s=Bi[a];s.fragmentInstance===this&&s.observer===e?e.unobserve(s.instance):Bi[n++]=s}Bi.length=n}};function ey(e,n){return e.tag===6||(e=M(e),n.unobserve(e)),!1}var Bi=[],kd=!1;function ty(e,n,a){Bi.push({fragmentInstance:e,observer:n,instance:a}),kd||(kd=!0,uy(function(){kd=!1;var s=Bi;Bi=[];for(var c=0;c<s.length;c++){var u=s[c];u.observer.unobserve(u.instance)}}))}hi.prototype.getClientRects=function(){var e=[];return v(this._fragmentFiber.child,!1,ny,e,void 0,void 0),e};function ny(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=M(e),n.push.apply(n,e.getClientRects());return!1}hi.prototype.getRootNode=function(e){var n=_(this._fragmentFiber);return n===null?this:M(n).getRootNode(e)},hi.prototype.compareDocumentPosition=function(e){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];v(this._fragmentFiber.child,!1,Vd,a,void 0,void 0);var s=M(n);if(a.length===0){if(a=s,T(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=s=a.compareDocumentPosition(e);return a===e?c=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=R(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(e=M(a).compareDocumentPosition(e),c=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var u=T(this._fragmentFiber)?n.parentElement:s;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var p=n.compareDocumentPosition(e),A=c.compareDocumentPosition(e),z=p&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=s&&u&&p&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===e||u&&c===e||z||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===e||!u&&c===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:p,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||iy(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function iy(e,n,a,s,c){var u=Fe(c);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)e:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break e}u=u.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=c.ownerDocument,c===u||c===u.documentElement||c===u.body;e:{for(u=n,n=_(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break e}u=u.return}u=!1}return u}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=P(a,u,F),n===null?n=!1:(v(n,!0,O,u,a),u=y,y=null,n=u!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===s)&&(n=P(s,u,F),n===null?n=!1:(v(n,!0,D,u,s),u=y,C=y=null,n=u!==null)),n):!1}function yv(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}hi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(r(566));var n=[];v(this._fragmentFiber.child,!1,Vd,n,void 0,void 0);var a=e!==!1;if(n.length===0){var s=R(this._fragmentFiber);if(s=a?s[1]||s[0]||_(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){e=M(s),yv(e,a);return}if(s=M(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(e);return}s.scrollIntoView(e)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var c=n[s];c.tag===6?(c=M(c),yv(c,a)):M(c).scrollIntoView(e),s+=a?-1:1}};function ay(e,n){return e=M(e),Ev(e,n),!1}function Ev(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Tv(e,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var c=a[s];e.addEventListener(c.type,c.attachedListener,Ir(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var p=0,A=0;A<Bi.length;A++){var z=Bi[A];(z.fragmentInstance!==n||z.observer!==u||z.instance!==e)&&(Bi[p++]=z)}Bi.length=p,u.observe(e)}),Ev(e,n))}function sy(e,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var c=a[s];e.removeEventListener(c.type,c.attachedListener,Ir(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?ty(n,u,e):u.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Xd(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Xd(a),we(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function ry(e,n,a,s){for(;e.nodeType===1;){var c=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(s){if(!e[Ce])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(u=e.getAttribute("rel"),u==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(u!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(u=e.getAttribute("src"),(u!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&u&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var u=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===u)return e}else return e;if(e=Ai(e.nextSibling),e===null)break}return null}function oy(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ai(e.nextSibling),e===null))return null;return e}function bv(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ai(e.nextSibling),e===null))return null;return e}function Wd(e){return e.data==="$?"||e.data==="$~"}function qd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function ly(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),e._reactRetry=s}}function Ai(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Yd=null;function Av(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Ai(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function Rv(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function cy(e,n){function a(){s=!0}if(e.ownerDocument.activeElement===e)return!0;var s=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return s}function uy(e){hv(function(){hv(function(n){return e(n)})})}function Cv(e,n,a){switch(n=Qo(a),e){case"html":if(e=n.documentElement,!e)throw Error(r(452));return e;case"head":if(e=n.head,!e)throw Error(r(453));return e;case"body":if(e=n.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function wv(e,n,a){for(var s in a){var c=a[s];a.hasOwnProperty(s)&&c!=null&&Xt(e,n,s,null,zM,c)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===qi&&(e.onclick=null),we(e)}function jd(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);we(e)}var Ri=new Map,Nv=new Set;function Jo(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Aa=Ge.d;Ge.d={f:fy,r:dy,D:hy,C:py,L:my,m:gy,X:_y,S:vy,M:xy};function fy(){var e=Aa.f(),n=Cc();return e||n}function dy(e){var n=Ye(e);n!==null&&n.tag===5&&n.type==="form"?Lg(n):Aa.r(e)}var Fr=typeof document>"u"?null:document;function Dv(e,n,a){var s=Fr;if(s&&typeof n=="string"&&n){var c=xi(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Nv.has(c)||(Nv.add(c),e={rel:e,crossOrigin:a,href:n},s.querySelector(c)===null&&(n=s.createElement("link"),Fn(n,"link",e),Pe(n),s.head.appendChild(n)))}}function hy(e){Aa.D(e),Dv("dns-prefetch",e,null)}function py(e,n){Aa.C(e,n),Dv("preconnect",e,n)}function my(e,n,a){Aa.L(e,n,a);var s=Fr;if(s&&e&&n){var c='link[rel="preload"][as="'+xi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+xi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+xi(a.imageSizes)+'"]')):c+='[href="'+xi(e)+'"]';var u=c;switch(n){case"style":u=Br(e);break;case"script":u=zr(e)}if(!(Ri.has(u)||(e=S({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Ri.set(u,e),s.querySelector(c)!==null||n==="style"&&s.querySelector($o(u))||n==="script"&&s.querySelector(el(u))))){var p=s.createElement("link");Fn(p,"link",e),n==="style"&&(p[Xe]=!0,p.onload=p.onerror=function(){_t(p)}),Pe(p),s.head.appendChild(p)}}}function gy(e,n){Aa.m(e,n);var a=Fr;if(a&&e){var s=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+xi(s)+'"][href="'+xi(e)+'"]',u=c;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=zr(e)}if(!Ri.has(u)&&(e=S({rel:"modulepreload",href:e},n),Ri.set(u,e),a.querySelector(c)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(el(u)))return}s=a.createElement("link"),Fn(s,"link",e),Pe(s),a.head.appendChild(s)}}}function vy(e,n,a){Aa.S(e,n,a);var s=Fr;if(s&&e){var c=ft(s).hoistableStyles,u=Br(e);n=n||"default";var p=c.get(u);if(!p){var A={loading:0,preload:null};if(p=s.querySelector($o(u)))A.loading=5;else{e=S({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Ri.get(u))&&Zd(e,a);var z=p=s.createElement("link");Pe(z),Fn(z,"link",e),z._p=new Promise(function(J,ce){z.onload=J,z.onerror=ce}),z.addEventListener("load",function(){A.loading|=1}),z.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Pc(p,n,s)}p={type:"stylesheet",instance:p,count:1,state:A},c.set(u,p)}}}function _y(e,n){Aa.X(e,n);var a=Fr;if(a&&e){var s=ft(a).hoistableScripts,c=zr(e),u=s.get(c);u||(u=a.querySelector(el(c)),u||(e=S({src:e,async:!0},n),(n=Ri.get(c))&&Kd(e,n),u=a.createElement("script"),Pe(u),Fn(u,"link",e),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(c,u))}}function xy(e,n){Aa.M(e,n);var a=Fr;if(a&&e){var s=ft(a).hoistableScripts,c=zr(e),u=s.get(c);u||(u=a.querySelector(el(c)),u||(e=S({src:e,async:!0,type:"module"},n),(n=Ri.get(c))&&Kd(e,n),u=a.createElement("script"),Pe(u),Fn(u,"link",e),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(c,u))}}function Lv(e,n,a,s){var c=(c=hn.current)?Jo(c):null;if(!c)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Br(a.href),n=ft(c).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Br(a.href);var u=ft(c).hoistableStyles,p=u.get(e);if(p||(c=c.ownerDocument||c,p={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(e,p),(u=c.querySelector($o(e)))?u._p||(p.instance=u,p.state.loading=5):(u=Ri.get(e),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ri.set(e,u)),Sy(c,e,u,p.state))),n&&s===null)throw Error(r(528,""));return p}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=zr(a),n=ft(c).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function Br(e){return'href="'+xi(e)+'"'}function $o(e){return'link[rel="stylesheet"]['+e+"]"}function Uv(e){return S({},e,{"data-precedence":e.precedence,precedence:null})}function Sy(e,n,a,s){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Xe]!==!0){s.loading=1;return}}else n=e.createElement("link"),n[Xe]=!0,n.onload=n.onerror=_t.bind(null,n),Fn(n,"link",a),Pe(n),e.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function zr(e){return'[src="'+xi(e)+'"]'}function el(e){return"script[async]"+e}function Ov(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=e.querySelector('style[data-href~="'+xi(a.href)+'"]');if(s)return n.instance=s,Pe(s),s;var c=S({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(e.ownerDocument||e).createElement("style"),Pe(s),Fn(s,"style",c),Pc(s,a.precedence,e),n.instance=s;case"stylesheet":c=Br(a.href);var u=e.querySelector($o(c));if(u)return n.state.loading|=4,n.instance=u,Pe(u),u;s=Uv(a),(c=Ri.get(c))&&Zd(s,c),u=(e.ownerDocument||e).createElement("link"),Pe(u);var p=u;return p._p=new Promise(function(A,z){p.onload=A,p.onerror=z}),Fn(u,"link",s),n.state.loading|=4,Pc(u,a.precedence,e),n.instance=u;case"script":return u=zr(a.src),(c=e.querySelector(el(u)))?(n.instance=c,Pe(c),c):(s=a,(c=Ri.get(u))&&(s=S({},a),Kd(s,c)),e=e.ownerDocument||e,c=e.createElement("script"),Pe(c),Fn(c,"link",s),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Pc(s,a.precedence,e));return n.instance}function Pc(e,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=s.length?s[s.length-1]:null,u=c,p=0;p<s.length;p++){var A=s[p];if(A.dataset.precedence===n)u=A;else if(u!==c)break}u?u.parentNode.insertBefore(e,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Zd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Kd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Ic=null;function Pv(e,n,a){if(Ic===null){var s=new Map,c=Ic=new Map;c.set(a,s)}else c=Ic,s=c.get(a),s||(s=new Map,c.set(a,s));if(s.has(e))return s;for(s.set(e,null),a=a.getElementsByTagName(e),c=0;c<a.length;c++){var u=a[c];if(!(u[Ce]||u[Mn]||e==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var p=u.getAttribute(n)||"";p=e+p;var A=s.get(p);A?A.push(u):s.set(p,[u])}}return s}function Qd(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function My(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Iv(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Fv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Bv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function zv(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=Bv(n),e.suspenseyImages.push(n)),e=Ty.bind(e),n.decode().then(e,e))}function yy(e,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Br(s.href),u=n.querySelector($o(c));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=tl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=u,Pe(u);return}u=n.ownerDocument||n,s=Uv(s),(c=Ri.get(c))&&Zd(s,c),u=u.createElement("link"),Pe(u);var p=u;p._p=new Promise(function(A,z){p.onload=A,p.onerror=z}),Fn(u,"link",s),a.instance=u}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=tl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Fc=0;function Ey(e,n){return e.stylesheets&&e.count===0&&zc(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var s=setTimeout(function(){if(e.stylesheets&&zc(e,e.stylesheets),e.unsuspend){var u=e.unsuspend;e.unsuspend=null,u()}},6e4+n);0<e.imgBytes&&Fc===0&&(Fc=62500*GM());var c=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&zc(e,e.stylesheets),e.unsuspend)){var u=e.unsuspend;e.unsuspend=null,u()}},(e.imgBytes>Fc?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(s),clearTimeout(c)}}:null}function Hv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)zc(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function tl(){this.count--,Hv(this)}function Ty(){this.imgCount--,Hv(this)}var Bc=null;function zc(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Bc=new Map,n.forEach(by,e),Bc=null,tl.call(e))}function by(e,n){if(!(n.state.loading&4)){var a=Bc.get(e);if(a)var s=a.get(null);else{a=new Map,Bc.set(e,a);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<c.length;u++){var p=c[u];(p.nodeName==="LINK"||p.getAttribute("media")!=="not all")&&(a.set(p.dataset.precedence,p),s=p)}s&&a.set(null,s)}c=n.instance,p=c.getAttribute("data-precedence"),u=a.get(p)||s,u===s&&a.set(null,c),a.set(p,c),this.count++,s=tl.bind(this),c.addEventListener("load",s),c.addEventListener("error",s),u?u.parentNode.insertBefore(c,u.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var Hr={$$typeof:le,Provider:null,Consumer:null,_currentValue:St,_currentValue2:St,_threadCount:0};function Ay(e,n,a,s,c,u,p,A,z){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=tr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=tr(0),this.hiddenUpdates=tr(null),this.identifierPrefix=s,this.onUncaughtError=c,this.onCaughtError=u,this.onRecoverableError=p,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function Gv(e,n,a,s,c,u,p,A,z,J,ce,_e){return e=new Ay(e,n,a,p,z,J,ce,_e,A),n=1,u===!0&&(n|=24),u=Jn(3,null,null,n),e.current=u,u.stateNode=e,n=df(),n.refCount++,e.pooledCache=n,n.refCount++,u.memoizedState={element:s,isDehydrated:a,cache:n},gf(u),e}function Vv(e){return e?(e=dr,e):dr}function kv(e,n,a,s,c,u){c=Vv(c),s.context===null?s.context=c:s.pendingContext=c,s=Ya(n),s.payload={element:a},u=u===void 0?null:u,u!==null&&(s.callback=u),a=ja(e,s,n),a!==null&&(ni(a,e,n),Lo(a,e,n))}function Xv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Jd(e,n){Xv(e,n),(e=e.alternate)&&Xv(e,n)}function Wv(e){if(e.tag===13||e.tag===31){var n=As(e,67108864);n!==null&&ni(n,e,67108864),Jd(e,67108864)}}function qv(e){if(e.tag===13||e.tag===31){var n=di();n=mo(n);var a=As(e,n);a!==null&&ni(a,e,n),Jd(e,n)}}var Gr=!0;function Ry(e,n,a,s){var c=ye.T;ye.T=null;var u=Ge.p;try{Ge.p=2,$d(e,n,a,s)}finally{Ge.p=u,ye.T=c}}function Cy(e,n,a,s){var c=ye.T;ye.T=null;var u=Ge.p;try{Ge.p=8,$d(e,n,a,s)}finally{Ge.p=u,ye.T=c}}function $d(e,n,a,s){if(Gr){var c=eh(s);if(c===null)Od(e,n,s,Hc,a),jv(e,s);else if(Ny(c,e,n,a,s))s.stopPropagation();else if(jv(e,s),n&4&&-1<wy.indexOf(e)){for(;c!==null;){var u=Ye(c);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var p=Di(u.pendingLanes);if(p!==0){var A=u;for(A.pendingLanes|=2,A.entangledLanes|=2;p;){var z=1<<31-We(p);A.entanglements[1]|=z,p&=~z}na(u),(It&6)===0&&(bc=he()+500,jo(0))}}break;case 31:case 13:A=As(u,2),A!==null&&ni(A,u,2),Cc(),Jd(u,2)}if(u=eh(s),u===null&&Od(e,n,s,Hc,a),u===c)break;c=u}c!==null&&s.stopPropagation()}else Od(e,n,s,null,a)}}function eh(e){return e=Bu(e),th(e)}var Hc=null;function th(e){if(Hc=null,e=Fe(e),e!==null){var n=f(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=d(n),e!==null)return e;e=null}else if(a===31){if(e=h(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Hc=e,null}function Yv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ge()){case De:return 2;case H:return 8;case me:case pe:return 32;case Le:return 268435456;default:return 32}default:return 32}}var nh=!1,rs=null,os=null,ls=null,nl=new Map,il=new Map,cs=[],wy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function jv(e,n){switch(e){case"focusin":case"focusout":rs=null;break;case"dragenter":case"dragleave":os=null;break;case"mouseover":case"mouseout":ls=null;break;case"pointerover":case"pointerout":nl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":il.delete(n.pointerId)}}function al(e,n,a,s,c,u){return e===null||e.nativeEvent!==u?(e={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:u,targetContainers:[c]},n!==null&&(n=Ye(n),n!==null&&Wv(n)),e):(e.eventSystemFlags|=s,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function Ny(e,n,a,s,c){switch(n){case"focusin":return rs=al(rs,e,n,a,s,c),!0;case"dragenter":return os=al(os,e,n,a,s,c),!0;case"mouseover":return ls=al(ls,e,n,a,s,c),!0;case"pointerover":var u=c.pointerId;return nl.set(u,al(nl.get(u)||null,e,n,a,s,c)),!0;case"gotpointercapture":return u=c.pointerId,il.set(u,al(il.get(u)||null,e,n,a,s,c)),!0}return!1}function Zv(e){var n=Fe(e.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){e.blockedOn=n,Al(e.priority,function(){qv(a)});return}}else if(n===31){if(n=h(a),n!==null){e.blockedOn=n,Al(e.priority,function(){qv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Gc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=eh(e.nativeEvent);if(a===null){a=e.nativeEvent;var s=new a.constructor(a.type,a);Fu=s,a.target.dispatchEvent(s),Fu=null}else return n=Ye(a),n!==null&&Wv(n),e.blockedOn=a,!1;n.shift()}return!0}function Kv(e,n,a){Gc(e)&&a.delete(n)}function Dy(){nh=!1,rs!==null&&Gc(rs)&&(rs=null),os!==null&&Gc(os)&&(os=null),ls!==null&&Gc(ls)&&(ls=null),nl.forEach(Kv),il.forEach(Kv)}function Vc(e,n){e.blockedOn===n&&(e.blockedOn=null,nh||(nh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Dy)))}var kc=null;function Qv(e){kc!==e&&(kc=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){kc===e&&(kc=null);for(var n=0;n<e.length;n+=3){var a=e[n],s=e[n+1],c=e[n+2];if(typeof s!="function"){if(th(s||a)===null)continue;break}var u=Ye(a);u!==null&&(e.splice(n,3),n-=3,Ff(u,{pending:!0,data:c,method:a.method,action:s},s,c))}}))}function Vr(e){function n(z){return Vc(z,e)}rs!==null&&Vc(rs,e),os!==null&&Vc(os,e),ls!==null&&Vc(ls,e),nl.forEach(n),il.forEach(n);for(var a=0;a<cs.length;a++){var s=cs[a];s.blockedOn===e&&(s.blockedOn=null)}for(;0<cs.length&&(a=cs[0],a.blockedOn===null);)Zv(a),a.blockedOn===null&&cs.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var c=a[s],u=a[s+1],p=c[Ln]||null;if(typeof u=="function")p||Qv(a);else if(p){var A=null;if(u&&u.hasAttribute("formAction")){if(c=u,p=u[Ln]||null)A=p.formAction;else if(th(c)!==null)continue}else A=p.action;typeof A=="function"?a[s+1]=A:(a.splice(s,3),s-=3),Qv(a)}}}function Jv(){function e(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(p){return c=p})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,c=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function ih(e){this._internalRoot=e}Xc.prototype.render=ih.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=di();kv(a,s,e,n,null,null)},Xc.prototype.unmount=ih.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;kv(e.current,2,null,e,null,null),Cc(),n[N]=null}};function Xc(e){this._internalRoot=e}Xc.prototype.unstable_scheduleHydration=function(e){if(e){var n=go();e={blockedOn:null,target:e,priority:n};for(var a=0;a<cs.length&&n!==0&&n<cs[a].priority;a++);cs.splice(a,0,e),a===0&&Zv(e)}};var $v=t.version;if($v!=="19.3.1")throw Error(r(527,$v,"19.3.1"));Ge.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=g(n),e=e!==null?x(e):null,e=e===null?null:e.stateNode,e};var Ly={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ye,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wc.isDisabled&&Wc.supportsFiber)try{Ke=Wc.inject(Ly),$e=Wc}catch{}}return rl.createRoot=function(e,n){if(!l(e))throw Error(r(299));var a=!1,s="",c=Vg,u=kg,p=Xg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(p=n.onRecoverableError)),n=Gv(e,1,!1,null,null,a,s,null,c,u,p,Jv),e[N]=n.current,Ud(e),new ih(n)},rl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(r(299));var s=!1,c="",u=Vg,p=kg,A=Xg,z=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(p=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=Gv(e,1,!0,n,a??null,s,c,z,u,p,A,Jv),n.context=Vv(null),a=n.current,s=di(),s=mo(s),c=Ya(s),c.callback=null,ja(a,c,s),a=s,n.current.lanes=a,Fa(n,a),na(n),e[N]=n.current,Ud(e),new Xc(n)},rl.version="19.3.1",rl}var c_;function Xy(){if(c_)return rh.exports;c_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),rh.exports=ky(),rh.exports}var Wy=Xy();const qy=["top","about","work","experience","skills","achievements","contact"];function Yy(){const[o,t]=Dt.useState({progress:0,activeSection:"about",scrolled:!1});return Dt.useEffect(()=>{let i=0;const r=()=>{i=0;const f=window.scrollY||window.pageYOffset||0,d=document.documentElement.scrollHeight-window.innerHeight,h=d>0?Math.min(1,Math.max(0,f/d)):0;document.documentElement.style.setProperty("--scroll-p",h.toFixed(4));let m="about";const g=f+window.innerHeight*.34;for(const x of qy){const v=document.getElementById(x);v&&v.offsetTop<=g&&(m=x)}t(x=>{const v=f>24;return Math.abs(x.progress-h)<.002&&x.activeSection===m&&x.scrolled===v?x:{progress:h,activeSection:m==="top"?"about":m,scrolled:v}})},l=()=>{i||(i=window.requestAnimationFrame(r))};return r(),window.addEventListener("scroll",l,{passive:!0}),window.addEventListener("resize",l,{passive:!0}),()=>{window.removeEventListener("scroll",l),window.removeEventListener("resize",l),i&&window.cancelAnimationFrame(i)}},[]),o}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Np="187",jy=0,u_=1,Zy=2,gu=1,Ky=2,dl=3,Zs=0,ai=1,La=2,no=0,ml=1,f_=2,d_=3,h_=4,Qy=5,to=100,Jy=101,$y=102,eE=103,tE=104,nE=200,iE=201,aE=202,sE=203,fx=204,dx=205,rE=206,oE=207,lE=208,cE=209,uE=210,fE=211,dE=212,hE=213,pE=214,zh=0,Hh=1,Gh=2,gl=3,Vh=4,kh=5,Xh=6,Wh=7,hx=0,mE=1,gE=2,Oa=0,px=1,mx=2,gx=3,vx=4,_x=5,xx=6,Sx=7,Mx=300,ao=301,vl=302,uh=303,fh=304,qh=1e3,Ua=1001,Yh=1002,zn=1003,vE=1004,qc=1005,ii=1006,dh=1007,_s=1008,gi=1009,yx=1010,Ex=1011,_l=1012,Dp=1013,ua=1014,ra=1015,fa=1016,Lp=1017,Up=1018,so=1020,Tx=35902,bx=35899,Ax=1021,Rx=1022,oa=1023,Ss=1026,xs=1027,Cx=1028,Op=1029,Ks=1030,Pp=1031,Ip=1033,vu=33776,_u=33777,xu=33778,Su=33779,jh=35840,Zh=35841,Kh=35842,Qh=35843,Jh=36196,$h=37492,ep=37496,tp=37488,np=37489,Eu=37490,ip=37491,ap=37808,sp=37809,rp=37810,op=37811,lp=37812,cp=37813,up=37814,fp=37815,dp=37816,hp=37817,pp=37818,mp=37819,gp=37820,vp=37821,_p=36492,xp=36494,Sp=36495,Mp=36283,yp=36284,Tu=36285,Ep=36286,_E=3200,Tp=0,xE=1,vs="",wi="srgb",bu="srgb-linear",Au="linear",Wt="srgb",hh=7680,SE=519,ME=512,yE=513,EE=514,wx=515,TE=516,bE=517,Nx=518,Dx=519,AE=35044,p_="300 es",ki=2e3,xl=2001;function RE(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Ru(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function CE(){const o=Ru("canvas");return o.style.display="block",o}const m_={};function g_(...o){const t="THREE."+o.shift();console.log(t,...o)}function Lx(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function ot(...o){o=Lx(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function Ft(...o){o=Lx(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function Mu(...o){const t=o.join(" ");t in m_||(m_[t]=!0,ot(...o))}function wE(o,t,i){return new Promise(function(r,l){function f(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}const NE={[zh]:zh,[Gh]:Xh,[Vh]:Vh,[gl]:kh,[Hh]:Hh,[Xh]:Gh,[Wh]:Wh,[kh]:gl};class Js{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(i)===-1&&r[t].push(i)}hasEventListener(t,i){const r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(i)!==-1}removeEventListener(t,i){const r=this._listeners;if(r===void 0)return;const l=r[t];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const r=i[t.type];if(r!==void 0){t.target=this;const l=r.slice(0);for(let f=0,d=l.length;f<d;f++)l[f].call(this,t);t.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ph=Math.PI/180,bp=180/Math.PI;function Ml(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Vn[o&255]+Vn[o>>8&255]+Vn[o>>16&255]+Vn[o>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[i&63|128]+Vn[i>>8&255]+"-"+Vn[i>>16&255]+Vn[i>>24&255]+Vn[r&255]+Vn[r>>8&255]+Vn[r>>16&255]+Vn[r>>24&255]).toLowerCase()}function Ct(o,t,i){return Math.max(t,Math.min(i,o))}function DE(o,t){return(o%t+t)%t}function mh(o,t,i){return(1-i)*o+i*t}function LE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Fp(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function UE(o,t){if(t.constructor===Float32Array)return o;const i=Fp(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function OE(o,t){if(t.constructor===Float32Array)return o;const i=Fp(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const jp=class jp{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,r=this.y,l=t.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Ct(this.x,t.x,i.x),this.y=Ct(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Ct(this.x,t,i),this.y=Ct(this.y,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ct(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Ct(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const r=Math.cos(i),l=Math.sin(i),f=this.x-t.x,d=this.y-t.y;return this.x=f*r-d*l+t.x,this.y=f*l+d*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jp.prototype.isVector2=!0;let Et=jp;class lo{constructor(t=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=r,this._w=l}static slerpFlat(t,i,r,l,f,d,h){let m=r[l+0],g=r[l+1],x=r[l+2],v=r[l+3],_=f[d+0],T=f[d+1],R=f[d+2],U=f[d+3];if(v!==U||m!==_||g!==T||x!==R){let M=m*_+g*T+x*R+v*U;M<0&&(_=-_,T=-T,R=-R,U=-U,M=-M);let y=1-h;if(M<.9995){const C=Math.acos(M),O=Math.sin(C);y=Math.sin(y*C)/O,h=Math.sin(h*C)/O,m=m*y+_*h,g=g*y+T*h,x=x*y+R*h,v=v*y+U*h}else{m=m*y+_*h,g=g*y+T*h,x=x*y+R*h,v=v*y+U*h;const C=1/Math.sqrt(m*m+g*g+x*x+v*v);m*=C,g*=C,x*=C,v*=C}}t[i]=m,t[i+1]=g,t[i+2]=x,t[i+3]=v}static multiplyQuaternionsFlat(t,i,r,l,f,d){const h=r[l],m=r[l+1],g=r[l+2],x=r[l+3],v=f[d],_=f[d+1],T=f[d+2],R=f[d+3];return t[i]=h*R+x*v+m*T-g*_,t[i+1]=m*R+x*_+g*v-h*T,t[i+2]=g*R+x*T+h*_-m*v,t[i+3]=x*R-h*v-m*_-g*T,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,r,l){return this._x=t,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const r=t._x,l=t._y,f=t._z,d=t._order,h=Math.cos,m=Math.sin,g=h(r/2),x=h(l/2),v=h(f/2),_=m(r/2),T=m(l/2),R=m(f/2);switch(d){case"XYZ":this._x=_*x*v+g*T*R,this._y=g*T*v-_*x*R,this._z=g*x*R+_*T*v,this._w=g*x*v-_*T*R;break;case"YXZ":this._x=_*x*v+g*T*R,this._y=g*T*v-_*x*R,this._z=g*x*R-_*T*v,this._w=g*x*v+_*T*R;break;case"ZXY":this._x=_*x*v-g*T*R,this._y=g*T*v+_*x*R,this._z=g*x*R+_*T*v,this._w=g*x*v-_*T*R;break;case"ZYX":this._x=_*x*v-g*T*R,this._y=g*T*v+_*x*R,this._z=g*x*R-_*T*v,this._w=g*x*v+_*T*R;break;case"YZX":this._x=_*x*v+g*T*R,this._y=g*T*v+_*x*R,this._z=g*x*R-_*T*v,this._w=g*x*v-_*T*R;break;case"XZY":this._x=_*x*v-g*T*R,this._y=g*T*v-_*x*R,this._z=g*x*R+_*T*v,this._w=g*x*v+_*T*R;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const r=i/2,l=Math.sin(r);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,r=i[0],l=i[4],f=i[8],d=i[1],h=i[5],m=i[9],g=i[2],x=i[6],v=i[10],_=r+h+v;if(_>0){const T=.5/Math.sqrt(_+1);this._w=.25/T,this._x=(x-m)*T,this._y=(f-g)*T,this._z=(d-l)*T}else if(r>h&&r>v){const T=2*Math.sqrt(1+r-h-v);this._w=(x-m)/T,this._x=.25*T,this._y=(l+d)/T,this._z=(f+g)/T}else if(h>v){const T=2*Math.sqrt(1+h-r-v);this._w=(f-g)/T,this._x=(l+d)/T,this._y=.25*T,this._z=(m+x)/T}else{const T=2*Math.sqrt(1+v-r-h);this._w=(d-l)/T,this._x=(f+g)/T,this._y=(m+x)/T,this._z=.25*T}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let r=t.dot(i)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ct(this.dot(t),-1,1)))}rotateTowards(t,i){const r=this.angleTo(t);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const r=t._x,l=t._y,f=t._z,d=t._w,h=i._x,m=i._y,g=i._z,x=i._w;return this._x=r*x+d*h+l*g-f*m,this._y=l*x+d*m+f*h-r*g,this._z=f*x+d*g+r*m-l*h,this._w=d*x-r*h-l*m-f*g,this._onChangeCallback(),this}slerp(t,i){let r=t._x,l=t._y,f=t._z,d=t._w,h=this.dot(t);h<0&&(r=-r,l=-l,f=-f,d=-d,h=-h);let m=1-i;if(h<.9995){const g=Math.acos(h),x=Math.sin(g);m=Math.sin(m*g)/x,i=Math.sin(i*g)/x,this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+f*i,this._w=this._w*m+d*i,this._onChangeCallback()}else this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+f*i,this._w=this._w*m+d*i,this.normalize();return this}slerpQuaternions(t,i,r){return this.copy(t).slerp(i,r)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(l*Math.sin(t),l*Math.cos(t),f*Math.sin(i),f*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Zp=class Zp{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(v_.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(v_.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,r=this.y,l=this.z,f=t.elements;return this.x=f[0]*i+f[3]*r+f[6]*l,this.y=f[1]*i+f[4]*r+f[7]*l,this.z=f[2]*i+f[5]*r+f[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,f=t.elements,d=1/(f[3]*i+f[7]*r+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*l+f[12])*d,this.y=(f[1]*i+f[5]*r+f[9]*l+f[13])*d,this.z=(f[2]*i+f[6]*r+f[10]*l+f[14])*d,this}applyQuaternion(t){const i=this.x,r=this.y,l=this.z,f=t.x,d=t.y,h=t.z,m=t.w,g=2*(d*l-h*r),x=2*(h*i-f*l),v=2*(f*r-d*i);return this.x=i+m*g+d*v-h*x,this.y=r+m*x+h*g-f*v,this.z=l+m*v+f*x-d*g,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,r=this.y,l=this.z,f=t.elements;return this.x=f[0]*i+f[4]*r+f[8]*l,this.y=f[1]*i+f[5]*r+f[9]*l,this.z=f[2]*i+f[6]*r+f[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Ct(this.x,t.x,i.x),this.y=Ct(this.y,t.y,i.y),this.z=Ct(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Ct(this.x,t,i),this.y=Ct(this.y,t,i),this.z=Ct(this.z,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ct(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const r=t.x,l=t.y,f=t.z,d=i.x,h=i.y,m=i.z;return this.x=l*m-f*h,this.y=f*d-r*m,this.z=r*h-l*d,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return gh.copy(this).projectOnVector(t),this.sub(gh)}reflect(t){return this.sub(gh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Ct(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y,l=this.z-t.z;return i*i+r*r+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){const l=Math.sin(i)*t;return this.x=l*Math.sin(r),this.y=Math.cos(i)*t,this.z=l*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zp.prototype.isVector3=!0;let se=Zp;const gh=new se,v_=new lo,Kp=class Kp{constructor(t,i,r,l,f,d,h,m,g){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,l,f,d,h,m,g)}set(t,i,r,l,f,d,h,m,g){const x=this.elements;return x[0]=t,x[1]=l,x[2]=h,x[3]=i,x[4]=f,x[5]=m,x[6]=r,x[7]=d,x[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,f=this.elements,d=r[0],h=r[3],m=r[6],g=r[1],x=r[4],v=r[7],_=r[2],T=r[5],R=r[8],U=l[0],M=l[3],y=l[6],C=l[1],O=l[4],D=l[7],F=l[2],P=l[5],S=l[8];return f[0]=d*U+h*C+m*F,f[3]=d*M+h*O+m*P,f[6]=d*y+h*D+m*S,f[1]=g*U+x*C+v*F,f[4]=g*M+x*O+v*P,f[7]=g*y+x*D+v*S,f[2]=_*U+T*C+R*F,f[5]=_*M+T*O+R*P,f[8]=_*y+T*D+R*S,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[1],l=t[2],f=t[3],d=t[4],h=t[5],m=t[6],g=t[7],x=t[8];return i*d*x-i*h*g-r*f*x+r*h*m+l*f*g-l*d*m}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],f=t[3],d=t[4],h=t[5],m=t[6],g=t[7],x=t[8],v=x*d-h*g,_=h*m-x*f,T=g*f-d*m,R=i*v+r*_+l*T;if(R===0)return this.set(0,0,0,0,0,0,0,0,0);const U=1/R;return t[0]=v*U,t[1]=(l*g-x*r)*U,t[2]=(h*r-l*d)*U,t[3]=_*U,t[4]=(x*i-l*m)*U,t[5]=(l*f-h*i)*U,t[6]=T*U,t[7]=(r*m-g*i)*U,t[8]=(d*i-r*f)*U,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,l,f,d,h){const m=Math.cos(f),g=Math.sin(f);return this.set(r*m,r*g,-r*(m*d+g*h)+d+t,-l*g,l*m,-l*(-g*d+m*h)+h+i,0,0,1),this}scale(t,i){return Mu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vh.makeScale(t,i)),this}rotate(t){return Mu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vh.makeRotation(-t)),this}translate(t,i){return Mu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vh.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Kp.prototype.isMatrix3=!0;let ct=Kp;const vh=new ct,__=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),x_=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function PE(){const o={enabled:!0,workingColorSpace:bu,spaces:{},convert:function(l,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===Wt&&(l.r=Pa(l.r),l.g=Pa(l.g),l.b=Pa(l.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Wt&&(l.r=io(l.r),l.g=io(l.g),l.b=io(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===vs?Au:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,d){return l.copy(this.spaces[d].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[bu]:{primaries:t,whitePoint:r,transfer:Au,toXYZ:__,fromXYZ:x_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:wi},outputColorSpaceConfig:{drawingBufferColorSpace:wi}},[wi]:{primaries:t,whitePoint:r,transfer:Wt,toXYZ:__,fromXYZ:x_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:wi}}}),o}const Rt=PE();function Pa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function io(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let kr;class IE{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{kr===void 0&&(kr=Ru("canvas")),kr.width=t.width,kr.height=t.height;const l=kr.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),r=kr}return r.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Ru("canvas");i.width=t.width,i.height=t.height;const r=i.getContext("2d");r.drawImage(t,0,0,t.width,t.height);const l=r.getImageData(0,0,t.width,t.height),f=l.data;for(let d=0;d<f.length;d++)f[d]=Pa(f[d]/255)*255;return r.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Pa(i[r]/255)*255):i[r]=Pa(i[r]);return{data:i,width:t.width,height:t.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let FE=0;class Bp{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:FE++}),this.uuid=Ml(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?f.push(_h(l[d].image)):f.push(_h(l[d]))}else f=_h(l);r.url=f}return i||(t.images[this.uuid]=r),r}}function _h(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?IE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}let BE=0;const xh=new se;class Kn extends Js{constructor(t=Kn.DEFAULT_IMAGE,i=Kn.DEFAULT_MAPPING,r=Ua,l=Ua,f=ii,d=_s,h=oa,m=gi,g=Kn.DEFAULT_ANISOTROPY,x=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:BE++}),this.uuid=Ml(),this.name="",this.source=new Bp(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=f,this.minFilter=d,this.anisotropy=g,this.format=h,this.internalFormat=null,this.type=m,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xh).x}get height(){return this.source.getSize(xh).y}get depth(){return this.source.getSize(xh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const r=t[i];if(r===void 0){ot(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ot(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mx)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qh:t.x=t.x-Math.floor(t.x);break;case Ua:t.x=t.x<0?0:1;break;case Yh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qh:t.y=t.y-Math.floor(t.y);break;case Ua:t.y=t.y<0?0:1;break;case Yh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=Mx;Kn.DEFAULT_ANISOTROPY=1;const Qp=class Qp{constructor(t=0,i=0,r=0,l=1){this.x=t,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,l){return this.x=t,this.y=i,this.z=r,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,f=this.w,d=t.elements;return this.x=d[0]*i+d[4]*r+d[8]*l+d[12]*f,this.y=d[1]*i+d[5]*r+d[9]*l+d[13]*f,this.z=d[2]*i+d[6]*r+d[10]*l+d[14]*f,this.w=d[3]*i+d[7]*r+d[11]*l+d[15]*f,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,l,f;const m=t.elements,g=m[0],x=m[4],v=m[8],_=m[1],T=m[5],R=m[9],U=m[2],M=m[6],y=m[10];if(Math.abs(x-_)<.01&&Math.abs(v-U)<.01&&Math.abs(R-M)<.01){if(Math.abs(x+_)<.1&&Math.abs(v+U)<.1&&Math.abs(R+M)<.1&&Math.abs(g+T+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(g+1)/2,D=(T+1)/2,F=(y+1)/2,P=(x+_)/4,S=(v+U)/4,w=(R+M)/4;return O>D&&O>F?O<.01?(r=0,l=.707106781,f=.707106781):(r=Math.sqrt(O),l=P/r,f=S/r):D>F?D<.01?(r=.707106781,l=0,f=.707106781):(l=Math.sqrt(D),r=P/l,f=w/l):F<.01?(r=.707106781,l=.707106781,f=0):(f=Math.sqrt(F),r=S/f,l=w/f),this.set(r,l,f,i),this}let C=Math.sqrt((M-R)*(M-R)+(v-U)*(v-U)+(_-x)*(_-x));return Math.abs(C)<.001&&(C=1),this.x=(M-R)/C,this.y=(v-U)/C,this.z=(_-x)/C,this.w=Math.acos((g+T+y-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Ct(this.x,t.x,i.x),this.y=Ct(this.y,t.y,i.y),this.z=Ct(this.z,t.z,i.z),this.w=Ct(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Ct(this.x,t,i),this.y=Ct(this.y,t,i),this.z=Ct(this.z,t,i),this.w=Ct(this.w,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ct(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qp.prototype.isVector4=!0;let on=Qp;class zE extends Js{constructor(t=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=r.depth,this.scissor=new on(0,0,t,i),this.scissorTest=!1,this.viewport=new on(0,0,t,i),this.textures=[];const l=r.count;for(let f=0;f<l;f++)this.textures[f]=new Kn({width:t,height:i,depth:r.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,r=1){if(this.width!==t||this.height!==i||this.depth!==r){this.width=t,this.height=i,this.depth=r;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new Bp(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class la extends zE{constructor(t=1,i=1,r={}){super(t,i,r),this.isWebGLRenderTarget=!0}}class Ux extends Kn{constructor(t=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=zn,this.minFilter=zn,this.wrapR=Ua,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class HE extends Kn{constructor(t=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=zn,this.minFilter=zn,this.wrapR=Ua,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const wu=class wu{constructor(t,i,r,l,f,d,h,m,g,x,v,_,T,R,U,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,l,f,d,h,m,g,x,v,_,T,R,U,M)}set(t,i,r,l,f,d,h,m,g,x,v,_,T,R,U,M){const y=this.elements;return y[0]=t,y[4]=i,y[8]=r,y[12]=l,y[1]=f,y[5]=d,y[9]=h,y[13]=m,y[2]=g,y[6]=x,y[10]=v,y[14]=_,y[3]=T,y[7]=R,y[11]=U,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wu().fromArray(this.elements)}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){const i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,r=t.elements,l=1/Xr.setFromMatrixColumn(t,0).length(),f=1/Xr.setFromMatrixColumn(t,1).length(),d=1/Xr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,r=t.x,l=t.y,f=t.z,d=Math.cos(r),h=Math.sin(r),m=Math.cos(l),g=Math.sin(l),x=Math.cos(f),v=Math.sin(f);if(t.order==="XYZ"){const _=d*x,T=d*v,R=h*x,U=h*v;i[0]=m*x,i[4]=-m*v,i[8]=g,i[1]=T+R*g,i[5]=_-U*g,i[9]=-h*m,i[2]=U-_*g,i[6]=R+T*g,i[10]=d*m}else if(t.order==="YXZ"){const _=m*x,T=m*v,R=g*x,U=g*v;i[0]=_+U*h,i[4]=R*h-T,i[8]=d*g,i[1]=d*v,i[5]=d*x,i[9]=-h,i[2]=T*h-R,i[6]=U+_*h,i[10]=d*m}else if(t.order==="ZXY"){const _=m*x,T=m*v,R=g*x,U=g*v;i[0]=_-U*h,i[4]=-d*v,i[8]=R+T*h,i[1]=T+R*h,i[5]=d*x,i[9]=U-_*h,i[2]=-d*g,i[6]=h,i[10]=d*m}else if(t.order==="ZYX"){const _=d*x,T=d*v,R=h*x,U=h*v;i[0]=m*x,i[4]=R*g-T,i[8]=_*g+U,i[1]=m*v,i[5]=U*g+_,i[9]=T*g-R,i[2]=-g,i[6]=h*m,i[10]=d*m}else if(t.order==="YZX"){const _=d*m,T=d*g,R=h*m,U=h*g;i[0]=m*x,i[4]=U-_*v,i[8]=R*v+T,i[1]=v,i[5]=d*x,i[9]=-h*x,i[2]=-g*x,i[6]=T*v+R,i[10]=_-U*v}else if(t.order==="XZY"){const _=d*m,T=d*g,R=h*m,U=h*g;i[0]=m*x,i[4]=-v,i[8]=g*x,i[1]=_*v+U,i[5]=d*x,i[9]=T*v-R,i[2]=R*v-T,i[6]=h*x,i[10]=U*v+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(GE,t,VE)}lookAt(t,i,r){const l=this.elements;return pi.subVectors(t,i),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),fs.crossVectors(r,pi),fs.lengthSq()===0&&(Math.abs(r.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),fs.crossVectors(r,pi)),fs.normalize(),Yc.crossVectors(pi,fs),l[0]=fs.x,l[4]=Yc.x,l[8]=pi.x,l[1]=fs.y,l[5]=Yc.y,l[9]=pi.y,l[2]=fs.z,l[6]=Yc.z,l[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,f=this.elements,d=r[0],h=r[4],m=r[8],g=r[12],x=r[1],v=r[5],_=r[9],T=r[13],R=r[2],U=r[6],M=r[10],y=r[14],C=r[3],O=r[7],D=r[11],F=r[15],P=l[0],S=l[4],w=l[8],W=l[12],B=l[1],G=l[5],K=l[9],de=l[13],X=l[2],le=l[6],j=l[10],q=l[14],$=l[3],te=l[7],ue=l[11],Se=l[15];return f[0]=d*P+h*B+m*X+g*$,f[4]=d*S+h*G+m*le+g*te,f[8]=d*w+h*K+m*j+g*ue,f[12]=d*W+h*de+m*q+g*Se,f[1]=x*P+v*B+_*X+T*$,f[5]=x*S+v*G+_*le+T*te,f[9]=x*w+v*K+_*j+T*ue,f[13]=x*W+v*de+_*q+T*Se,f[2]=R*P+U*B+M*X+y*$,f[6]=R*S+U*G+M*le+y*te,f[10]=R*w+U*K+M*j+y*ue,f[14]=R*W+U*de+M*q+y*Se,f[3]=C*P+O*B+D*X+F*$,f[7]=C*S+O*G+D*le+F*te,f[11]=C*w+O*K+D*j+F*ue,f[15]=C*W+O*de+D*q+F*Se,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[4],l=t[8],f=t[12],d=t[1],h=t[5],m=t[9],g=t[13],x=t[2],v=t[6],_=t[10],T=t[14],R=t[3],U=t[7],M=t[11],y=t[15],C=m*T-g*_,O=h*T-g*v,D=h*_-m*v,F=d*T-g*x,P=d*_-m*x,S=d*v-h*x;return i*(U*C-M*O+y*D)-r*(R*C-M*F+y*P)+l*(R*O-U*F+y*S)-f*(R*D-U*P+M*S)}determinantAffine(){const t=this.elements,i=t[0],r=t[4],l=t[8],f=t[1],d=t[5],h=t[9],m=t[2],g=t[6],x=t[10];return i*(d*x-h*g)-r*(f*x-h*m)+l*(f*g-d*m)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=r),this}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],f=t[3],d=t[4],h=t[5],m=t[6],g=t[7],x=t[8],v=t[9],_=t[10],T=t[11],R=t[12],U=t[13],M=t[14],y=t[15],C=i*h-r*d,O=i*m-l*d,D=i*g-f*d,F=r*m-l*h,P=r*g-f*h,S=l*g-f*m,w=x*U-v*R,W=x*M-_*R,B=x*y-T*R,G=v*M-_*U,K=v*y-T*U,de=_*y-T*M,X=C*de-O*K+D*G+F*B-P*W+S*w;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const le=1/X;return t[0]=(h*de-m*K+g*G)*le,t[1]=(l*K-r*de-f*G)*le,t[2]=(U*S-M*P+y*F)*le,t[3]=(_*P-v*S-T*F)*le,t[4]=(m*B-d*de-g*W)*le,t[5]=(i*de-l*B+f*W)*le,t[6]=(M*D-R*S-y*O)*le,t[7]=(x*S-_*D+T*O)*le,t[8]=(d*K-h*B+g*w)*le,t[9]=(r*B-i*K-f*w)*le,t[10]=(R*P-U*D+y*C)*le,t[11]=(v*D-x*P-T*C)*le,t[12]=(h*W-d*G-m*w)*le,t[13]=(i*G-r*W+l*w)*le,t[14]=(U*O-R*F-M*C)*le,t[15]=(x*F-v*O+_*C)*le,this}scale(t){const i=this.elements,r=t.x,l=t.y,f=t.z;return i[0]*=r,i[4]*=l,i[8]*=f,i[1]*=r,i[5]*=l,i[9]*=f,i[2]*=r,i[6]*=l,i[10]*=f,i[3]*=r,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const r=Math.cos(i),l=Math.sin(i),f=1-r,d=t.x,h=t.y,m=t.z,g=f*d,x=f*h;return this.set(g*d+r,g*h-l*m,g*m+l*h,0,g*h+l*m,x*h+r,x*m-l*d,0,g*m-l*h,x*m+l*d,f*m*m+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,l,f,d){return this.set(1,r,f,0,t,1,d,0,i,l,1,0,0,0,0,1),this}compose(t,i,r){const l=this.elements,f=i._x,d=i._y,h=i._z,m=i._w,g=f+f,x=d+d,v=h+h,_=f*g,T=f*x,R=f*v,U=d*x,M=d*v,y=h*v,C=m*g,O=m*x,D=m*v,F=r.x,P=r.y,S=r.z;return l[0]=(1-(U+y))*F,l[1]=(T+D)*F,l[2]=(R-O)*F,l[3]=0,l[4]=(T-D)*P,l[5]=(1-(_+y))*P,l[6]=(M+C)*P,l[7]=0,l[8]=(R+O)*S,l[9]=(M-C)*S,l[10]=(1-(_+U))*S,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,r){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const f=this.determinantAffine();if(f===0)return r.set(1,1,1),i.identity(),this;let d=Xr.set(l[0],l[1],l[2]).length();const h=Xr.set(l[4],l[5],l[6]).length(),m=Xr.set(l[8],l[9],l[10]).length();f<0&&(d=-d),zi.copy(this);const g=1/d,x=1/h,v=1/m;return zi.elements[0]*=g,zi.elements[1]*=g,zi.elements[2]*=g,zi.elements[4]*=x,zi.elements[5]*=x,zi.elements[6]*=x,zi.elements[8]*=v,zi.elements[9]*=v,zi.elements[10]*=v,i.setFromRotationMatrix(zi),r.x=d,r.y=h,r.z=m,this}makePerspective(t,i,r,l,f,d,h=ki,m=!1){const g=this.elements,x=2*f/(i-t),v=2*f/(r-l),_=(i+t)/(i-t),T=(r+l)/(r-l);let R,U;if(m)R=f/(d-f),U=d*f/(d-f);else if(h===ki)R=-(d+f)/(d-f),U=-2*d*f/(d-f);else if(h===xl)R=-d/(d-f),U=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return g[0]=x,g[4]=0,g[8]=_,g[12]=0,g[1]=0,g[5]=v,g[9]=T,g[13]=0,g[2]=0,g[6]=0,g[10]=R,g[14]=U,g[3]=0,g[7]=0,g[11]=-1,g[15]=0,this}makeOrthographic(t,i,r,l,f,d,h=ki,m=!1){const g=this.elements,x=2/(i-t),v=2/(r-l),_=-(i+t)/(i-t),T=-(r+l)/(r-l);let R,U;if(m)R=1/(d-f),U=d/(d-f);else if(h===ki)R=-2/(d-f),U=-(d+f)/(d-f);else if(h===xl)R=-1/(d-f),U=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return g[0]=x,g[4]=0,g[8]=0,g[12]=_,g[1]=0,g[5]=v,g[9]=0,g[13]=T,g[2]=0,g[6]=0,g[10]=R,g[14]=U,g[3]=0,g[7]=0,g[11]=0,g[15]=1,this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}};wu.prototype.isMatrix4=!0;let ln=wu;const Xr=new se,zi=new ln,GE=new se(0,0,0),VE=new se(1,1,1),fs=new se,Yc=new se,pi=new se,S_=new ln,M_=new lo;class Ms{constructor(t=0,i=0,r=0,l=Ms.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,l=this._order){return this._x=t,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){const l=t.elements,f=l[0],d=l[4],h=l[8],m=l[1],g=l[5],x=l[9],v=l[2],_=l[6],T=l[10];switch(i){case"XYZ":this._y=Math.asin(Ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-x,T),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(_,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(h,T),this._z=Math.atan2(m,g)):(this._y=Math.atan2(-v,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,T),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(m,f));break;case"ZYX":this._y=Math.asin(-Ct(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,T),this._z=Math.atan2(m,f)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(Ct(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-x,g),this._y=Math.atan2(-v,f)):(this._x=0,this._y=Math.atan2(h,T));break;case"XZY":this._z=Math.asin(-Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,g),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-x,T),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return S_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(S_,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return M_.setFromEuler(this),this.setFromQuaternion(M_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ms.DEFAULT_ORDER="XYZ";class Ox{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let kE=0;const y_=new se,Wr=new lo,Ra=new ln,jc=new se,ol=new se,XE=new se,WE=new lo,E_=new se(1,0,0),T_=new se(0,1,0),b_=new se(0,0,1),A_={type:"added"},qE={type:"removed"},qr={type:"childadded",child:null},Sh={type:"childremoved",child:null};class Xn extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kE++}),this.uuid=Ml(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xn.DEFAULT_UP.clone();const t=new se,i=new Ms,r=new lo,l=new se(1,1,1);function f(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new ln},normalMatrix:{value:new ct}}),this.matrix=new ln,this.matrixWorld=new ln,this.matrixAutoUpdate=Xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ox,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Wr.setFromAxisAngle(t,i),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(t,i){return Wr.setFromAxisAngle(t,i),this.quaternion.premultiply(Wr),this}rotateX(t){return this.rotateOnAxis(E_,t)}rotateY(t){return this.rotateOnAxis(T_,t)}rotateZ(t){return this.rotateOnAxis(b_,t)}translateOnAxis(t,i){return y_.copy(t).applyQuaternion(this.quaternion),this.position.add(y_.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(E_,t)}translateY(t){return this.translateOnAxis(T_,t)}translateZ(t){return this.translateOnAxis(b_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ra.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?jc.copy(t):jc.set(t,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),ol.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ra.lookAt(ol,jc,this.up):Ra.lookAt(jc,ol,this.up),this.quaternion.setFromRotationMatrix(Ra),l&&(Ra.extractRotation(l.matrixWorld),Wr.setFromRotationMatrix(Ra),this.quaternion.premultiply(Wr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(A_),qr.child=t,this.dispatchEvent(qr),qr.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(qE),Sh.child=t,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ra.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ra.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ra),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(A_),qr.child=t,this.dispatchEvent(qr),qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(t,i);if(d!==void 0)return d}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,t,XE),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,WE,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,r=t.y,l=t.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*r-f[8]*l,f[13]+=r-f[1]*i-f[5]*r-f[9]*l,f[14]+=l-f[2]*i-f[6]*r-f[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){const f=this.children;for(let d=0,h=f.length;d<h;d++)f[d].updateWorldMatrix(!1,!0,r)}}toJSON(t){const i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let g=0,x=m.length;g<x;g++){const v=m[g];f(t.shapes,v)}else f(t.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,g=this.material.length;m<g;m++)h.push(f(t.materials,this.material[m]));l.material=h}else l.material=f(t.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(f(t.animations,m))}}if(i){const h=d(t.geometries),m=d(t.materials),g=d(t.textures),x=d(t.images),v=d(t.shapes),_=d(t.skeletons),T=d(t.animations),R=d(t.nodes);h.length>0&&(r.geometries=h),m.length>0&&(r.materials=m),g.length>0&&(r.textures=g),x.length>0&&(r.images=x),v.length>0&&(r.shapes=v),_.length>0&&(r.skeletons=_),T.length>0&&(r.animations=T),R.length>0&&(r.nodes=R)}return r.object=l,r;function d(h){const m=[];for(const g in h){const x=h[g];delete x.metadata,m.push(x)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){const l=t.children[r];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Xn.DEFAULT_UP=new se(0,1,0);Xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class hl extends Xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const YE={type:"move"};class Mh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const r of t.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,r){let l=null,f=null,d=null;const h=this._targetRay,m=this._grip,g=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(g&&t.hand){d=!0;for(const U of t.hand.values()){const M=i.getJointPose(U,r),y=this._getHandJoint(g,U);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const x=g.joints["index-finger-tip"],v=g.joints["thumb-tip"],_=x.position.distanceTo(v.position),T=.02,R=.005;g.inputState.pinching&&_>T+R?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!g.inputState.pinching&&_<=T-R&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(f=i.getPose(t.gripSpace,r),f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,f.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(f.linearVelocity)):m.hasLinearVelocity=!1,f.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(f.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:t,target:this})));h!==null&&(l=i.getPose(t.targetRaySpace,r),l===null&&f!==null&&(l=f),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(YE)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=f!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const r=new hl;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[i.jointName]=r,t.add(r)}return t.joints[i.jointName]}}const Px={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},Zc={h:0,s:0,l:0};function yh(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class Lt{constructor(t,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,r)}set(t,i,r){if(i===void 0&&r===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=wi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Rt.colorSpaceToWorking(this,i),this}setRGB(t,i,r,l=Rt.workingColorSpace){return this.r=t,this.g=i,this.b=r,Rt.colorSpaceToWorking(this,l),this}setHSL(t,i,r,l=Rt.workingColorSpace){if(t=DE(t,1),i=Ct(i,0,1),r=Ct(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,d=2*r-f;this.r=yh(d,f,t+1/3),this.g=yh(d,f,t),this.b=yh(d,f,t-1/3)}return Rt.colorSpaceToWorking(this,l),this}setStyle(t,i=wi){function r(f){f!==void 0&&parseFloat(f)<1&&ot("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let f;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:ot("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const f=l[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=wi){const r=Px[t.toLowerCase()];return r!==void 0?this.setHex(r,i):ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pa(t.r),this.g=Pa(t.g),this.b=Pa(t.b),this}copyLinearToSRGB(t){return this.r=io(t.r),this.g=io(t.g),this.b=io(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wi){return Rt.workingToColorSpace(kn.copy(this),t),Math.round(Ct(kn.r*255,0,255))*65536+Math.round(Ct(kn.g*255,0,255))*256+Math.round(Ct(kn.b*255,0,255))}getHexString(t=wi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Rt.workingColorSpace){Rt.workingToColorSpace(kn.copy(this),i);const r=kn.r,l=kn.g,f=kn.b,d=Math.max(r,l,f),h=Math.min(r,l,f);let m,g;const x=(h+d)/2;if(h===d)m=0,g=0;else{const v=d-h;switch(g=x<=.5?v/(d+h):v/(2-d-h),d){case r:m=(l-f)/v+(l<f?6:0);break;case l:m=(f-r)/v+2;break;case f:m=(r-l)/v+4;break}m/=6}return t.h=m,t.s=g,t.l=x,t}getRGB(t,i=Rt.workingColorSpace){return Rt.workingToColorSpace(kn.copy(this),i),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t=wi){Rt.workingToColorSpace(kn.copy(this),t);const i=kn.r,r=kn.g,l=kn.b;return t!==wi?`color(${t} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(t,i,r){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+i,ds.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,r){return this.r=t.r+(i.r-t.r)*r,this.g=t.g+(i.g-t.g)*r,this.b=t.b+(i.b-t.b)*r,this}lerpHSL(t,i){this.getHSL(ds),t.getHSL(Zc);const r=mh(ds.h,Zc.h,i),l=mh(ds.s,Zc.s,i),f=mh(ds.l,Zc.l,i);return this.setHSL(r,l,f),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,r=this.g,l=this.b,f=t.elements;return this.r=f[0]*i+f[3]*r+f[6]*l,this.g=f[1]*i+f[4]*r+f[7]*l,this.b=f[2]*i+f[5]*r+f[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new Lt;Lt.NAMES=Px;class jE extends Xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ms,this.environmentIntensity=1,this.environmentRotation=new Ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Hi=new se,Ca=new se,Eh=new se,wa=new se,Yr=new se,jr=new se,R_=new se,Th=new se,bh=new se,Ah=new se,Rh=new on,Ch=new on,wh=new on;class Vi{constructor(t=new se,i=new se,r=new se){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,l){l.subVectors(r,i),Hi.subVectors(t,i),l.cross(Hi);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(t,i,r,l,f){Hi.subVectors(l,i),Ca.subVectors(r,i),Eh.subVectors(t,i);const d=Hi.dot(Hi),h=Hi.dot(Ca),m=Hi.dot(Eh),g=Ca.dot(Ca),x=Ca.dot(Eh),v=d*g-h*h;if(v===0)return f.set(0,0,0),null;const _=1/v,T=(g*m-h*x)*_,R=(d*x-h*m)*_;return f.set(1-T-R,R,T)}static containsPoint(t,i,r,l){return this.getBarycoord(t,i,r,l,wa)===null?!1:wa.x>=0&&wa.y>=0&&wa.x+wa.y<=1}static getInterpolation(t,i,r,l,f,d,h,m){return this.getBarycoord(t,i,r,l,wa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(f,wa.x),m.addScaledVector(d,wa.y),m.addScaledVector(h,wa.z),m)}static getInterpolatedAttribute(t,i,r,l,f,d){return Rh.setScalar(0),Ch.setScalar(0),wh.setScalar(0),Rh.fromBufferAttribute(t,i),Ch.fromBufferAttribute(t,r),wh.fromBufferAttribute(t,l),d.setScalar(0),d.addScaledVector(Rh,f.x),d.addScaledVector(Ch,f.y),d.addScaledVector(wh,f.z),d}static isFrontFacing(t,i,r,l){return Hi.subVectors(r,i),Ca.subVectors(t,i),Hi.cross(Ca).dot(l)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,l){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,r,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hi.subVectors(this.c,this.b),Ca.subVectors(this.a,this.b),Hi.cross(Ca).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Vi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Vi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,l,f){return Vi.getInterpolation(t,this.a,this.b,this.c,i,r,l,f)}containsPoint(t){return Vi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Vi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const r=this.a,l=this.b,f=this.c;let d,h;Yr.subVectors(l,r),jr.subVectors(f,r),Th.subVectors(t,r);const m=Yr.dot(Th),g=jr.dot(Th);if(m<=0&&g<=0)return i.copy(r);bh.subVectors(t,l);const x=Yr.dot(bh),v=jr.dot(bh);if(x>=0&&v<=x)return i.copy(l);const _=m*v-x*g;if(_<=0&&m>=0&&x<=0&&m-x>0)return d=m/(m-x),i.copy(r).addScaledVector(Yr,d);Ah.subVectors(t,f);const T=Yr.dot(Ah),R=jr.dot(Ah);if(R>=0&&T<=R)return i.copy(f);const U=T*g-m*R;if(U<=0&&g>=0&&R<=0)return h=g/(g-R),i.copy(r).addScaledVector(jr,h);const M=x*R-T*v;if(M<=0&&v-x>=0&&T-R>=0)return R_.subVectors(f,l),h=(v-x)/(v-x+(T-R)),i.copy(l).addScaledVector(R_,h);const y=1/(M+U+_);return d=U*y,h=_*y,i.copy(r).addScaledVector(Yr,d).addScaledVector(jr,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class yl{constructor(t=new se(1/0,1/0,1/0),i=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i+=3)this.expandByPoint(Gi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,r=t.count;i<r;i++)this.expandByPoint(Gi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const r=Gi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const r=t.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let d=0,h=f.count;d<h;d++)t.isMesh===!0?t.getVertexPosition(d,Gi):Gi.fromBufferAttribute(f,d),Gi.applyMatrix4(t.matrixWorld),this.expandByPoint(Gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kc.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Kc.copy(r.boundingBox)),Kc.applyMatrix4(t.matrixWorld),this.union(Kc)}const l=t.children;for(let f=0,d=l.length;f<d;f++)this.expandByObject(l[f],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gi),Gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,r;return t.normal.x>0?(i=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),i<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ll),Qc.subVectors(this.max,ll),Zr.subVectors(t.a,ll),Kr.subVectors(t.b,ll),Qr.subVectors(t.c,ll),hs.subVectors(Kr,Zr),ps.subVectors(Qr,Kr),Xs.subVectors(Zr,Qr);let i=[0,-hs.z,hs.y,0,-ps.z,ps.y,0,-Xs.z,Xs.y,hs.z,0,-hs.x,ps.z,0,-ps.x,Xs.z,0,-Xs.x,-hs.y,hs.x,0,-ps.y,ps.x,0,-Xs.y,Xs.x,0];return!Nh(i,Zr,Kr,Qr,Qc)||(i=[1,0,0,0,1,0,0,0,1],!Nh(i,Zr,Kr,Qr,Qc))?!1:(Jc.crossVectors(hs,ps),i=[Jc.x,Jc.y,Jc.z],Nh(i,Zr,Kr,Qr,Qc))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Na[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Na[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Na[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Na[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Na[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Na[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Na[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Na[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Na),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Na=[new se,new se,new se,new se,new se,new se,new se,new se],Gi=new se,Kc=new yl,Zr=new se,Kr=new se,Qr=new se,hs=new se,ps=new se,Xs=new se,ll=new se,Qc=new se,Jc=new se,Ws=new se;function Nh(o,t,i,r,l){for(let f=0,d=o.length-3;f<=d;f+=3){Ws.fromArray(o,f);const h=l.x*Math.abs(Ws.x)+l.y*Math.abs(Ws.y)+l.z*Math.abs(Ws.z),m=t.dot(Ws),g=i.dot(Ws),x=r.dot(Ws);if(Math.max(-Math.max(m,g,x),Math.min(m,g,x))>h)return!1}return!0}const Sn=new se,$c=new Et;let ZE=0;class js extends Js{constructor(t,i,r=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ZE++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=r,this.usage=AE,this.updateRanges=[],this.gpuType=ra,this.version=0,this._normalizationScale=t!==void 0?Fp(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,r){t*=this.itemSize,r*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[t+l]=i.array[r+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)$c.fromBufferAttribute(this,i),$c.applyMatrix3(t),this.setXY(i,$c.x,$c.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix3(t),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix4(t),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyNormalMatrix(t),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.transformDirection(t),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let r=this.array[t*this.itemSize+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(t,i,r){return this.normalized&&(r=this._normalize(r)),this.array[t*this.itemSize+i]=r,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,r){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=i,this.array[t+1]=r,this}setXYZ(t,i,r,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this}setXYZW(t,i,r,l,f){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),l=this._normalize(l),f=this._normalize(f)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this.array[t+3]=f,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):UE(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):OE(t,this.array)}}class Ix extends js{constructor(t,i,r){super(new Uint16Array(t),i,r)}}class Fx extends js{constructor(t,i,r){super(new Uint32Array(t),i,r)}}class mn extends js{constructor(t,i,r){super(new Float32Array(t),i,r)}}const KE=new yl,cl=new se,Dh=new se;class zp{constructor(t=new se,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const r=this.center;i!==void 0?r.copy(i):KE.setFromPoints(t).getCenter(r);let l=0;for(let f=0,d=t.length;f<d;f++)l=Math.max(l,r.distanceToSquared(t[f]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const r=this.center.distanceToSquared(t);return i.copy(t),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cl.subVectors(t,this.center);const i=cl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(cl,l/r),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cl.copy(t.center).add(Dh)),this.expandByPoint(cl.copy(t.center).sub(Dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let QE=0;const Ci=new ln,Lh=new Xn,Jr=new se,mi=new yl,ul=new yl,wn=new se;class Wi extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:QE++}),this.uuid=Ml(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(RE(t)?Fx:Ix)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new ct().getNormalMatrix(t);r.applyNormalMatrix(f),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,i,r){return Ci.makeTranslation(t,i,r),this.applyMatrix4(Ci),this}scale(t,i,r){return Ci.makeScale(t,i,r),this.applyMatrix4(Ci),this}lookAt(t){return Lh.lookAt(t),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,f=t.length;l<f;l++){const d=t[l];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new mn(r,3))}else{const r=Math.min(t.length,i.count);for(let l=0;l<r;l++){const f=t[l];i.setXYZ(l,f.x,f.y,f.z||0)}t.length>i.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yl);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,l=i.length;r<l;r++){const f=i[r];mi.setFromBufferAttribute(f),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zp);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(t){const r=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];ul.setFromBufferAttribute(h),this.morphTargetsRelative?(wn.addVectors(mi.min,ul.min),mi.expandByPoint(wn),wn.addVectors(mi.max,ul.max),mi.expandByPoint(wn)):(mi.expandByPoint(ul.min),mi.expandByPoint(ul.max))}mi.getCenter(r);let l=0;for(let f=0,d=t.count;f<d;f++)wn.fromBufferAttribute(t,f),l=Math.max(l,r.distanceToSquared(wn));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],m=this.morphTargetsRelative;for(let g=0,x=h.count;g<x;g++)wn.fromBufferAttribute(h,g),m&&(Jr.fromBufferAttribute(t,g),wn.add(Jr)),l=Math.max(l,r.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,f=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==r.count)&&(d=new js(new Float32Array(4*r.count),4),this.setAttribute("tangent",d));const h=[],m=[],g=new Uint8Array(r.count);for(let W=0;W<r.count;W++)h[W]=new se,m[W]=new se;const x=new se,v=new se,_=new se,T=new Et,R=new Et,U=new Et,M=new se,y=new se;function C(W,B,G){g[W]=g[B]=g[G]=1,x.fromBufferAttribute(r,W),v.fromBufferAttribute(r,B),_.fromBufferAttribute(r,G),T.fromBufferAttribute(f,W),R.fromBufferAttribute(f,B),U.fromBufferAttribute(f,G),v.sub(x),_.sub(x),R.sub(T),U.sub(T);const K=1/(R.x*U.y-U.x*R.y);isFinite(K)&&(M.copy(v).multiplyScalar(U.y).addScaledVector(_,-R.y).multiplyScalar(K),y.copy(_).multiplyScalar(R.x).addScaledVector(v,-U.x).multiplyScalar(K),h[W].add(M),h[B].add(M),h[G].add(M),m[W].add(y),m[B].add(y),m[G].add(y))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let W=0,B=O.length;W<B;++W){const G=O[W],K=G.start,de=G.count;for(let X=K,le=K+de;X<le;X+=3)C(t.getX(X+0),t.getX(X+1),t.getX(X+2))}const D=new se,F=new se,P=new se,S=new se;function w(W){P.fromBufferAttribute(l,W),S.copy(P);const B=h[W];D.copy(B),D.sub(P.multiplyScalar(P.dot(B))).normalize(),F.crossVectors(S,B);const K=F.dot(m[W])<0?-1:1;d.setXYZW(W,D.x,D.y,D.z,K)}for(let W=0,B=r.count;W<B;++W)g[W]&&w(W);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new js(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let _=0,T=r.count;_<T;_++)r.setXYZ(_,0,0,0);const l=new se,f=new se,d=new se,h=new se,m=new se,g=new se,x=new se,v=new se;if(t)for(let _=0,T=t.count;_<T;_+=3){const R=t.getX(_+0),U=t.getX(_+1),M=t.getX(_+2);l.fromBufferAttribute(i,R),f.fromBufferAttribute(i,U),d.fromBufferAttribute(i,M),x.subVectors(d,f),v.subVectors(l,f),x.cross(v),h.fromBufferAttribute(r,R),m.fromBufferAttribute(r,U),g.fromBufferAttribute(r,M),h.add(x),m.add(x),g.add(x),r.setXYZ(R,h.x,h.y,h.z),r.setXYZ(U,m.x,m.y,m.z),r.setXYZ(M,g.x,g.y,g.z)}else for(let _=0,T=i.count;_<T;_+=3)l.fromBufferAttribute(i,_+0),f.fromBufferAttribute(i,_+1),d.fromBufferAttribute(i,_+2),x.subVectors(d,f),v.subVectors(l,f),x.cross(v),r.setXYZ(_+0,x.x,x.y,x.z),r.setXYZ(_+1,x.x,x.y,x.z),r.setXYZ(_+2,x.x,x.y,x.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)wn.fromBufferAttribute(t,i),wn.normalize(),t.setXYZ(i,wn.x,wn.y,wn.z)}toNonIndexed(){function t(h,m){const g=h.array,x=h.itemSize,v=h.normalized,_=new g.constructor(m.length*x);let T=0,R=0;for(let U=0,M=m.length;U<M;U++){h.isInterleavedBufferAttribute?T=m[U]*h.data.stride+h.offset:T=m[U]*x;for(let y=0;y<x;y++)_[R++]=g[T++]}return new js(_,x,v)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Wi,r=this.index.array,l=this.attributes;for(const h in l){const m=l[h],g=t(m,r);i.setAttribute(h,g)}const f=this.morphAttributes;for(const h in f){const m=[],g=f[h];for(let x=0,v=g.length;x<v;x++){const _=g[x],T=t(_,r);m.push(T)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const g=d[h];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const g in m)m[g]!==void 0&&(t[g]=m[g]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const g=r[m];t.data.attributes[m]=g.toJSON(t.data)}const l={};let f=!1;for(const m in this.morphAttributes){const g=this.morphAttributes[m],x=[];for(let v=0,_=g.length;v<_;v++){const T=g[v];x.push(T.toJSON(t.data))}x.length>0&&(l[m]=x,f=!0)}f&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone());const l=t.attributes;for(const g in l){const x=l[g];this.setAttribute(g,x.clone(i))}const f=t.morphAttributes;for(const g in f){const x=[],v=f[g];for(let _=0,T=v.length;_<T;_++)x.push(v[_].clone(i));this.morphAttributes[g]=x}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let g=0,x=d.length;g<x;g++){const v=d[g];this.addGroup(v.start,v.count,v.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Uh=new se,JE=new se,$E=new ct;class gs{constructor(t=new se(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,r,l){return this.normal.set(t,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,r){const l=Uh.subVectors(r,i).cross(JE.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,r=!0){const l=t.delta(Uh),f=this.normal.dot(l);if(f===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const d=-(t.start.dot(this.normal)+this.constant)/f;return r===!0&&(d<0||d>1)?null:i.copy(t.start).addScaledVector(l,d)}intersectsLine(t){const i=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return i<0&&r>0||r<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const r=i||$E.getNormalMatrix(t),l=this.coplanarPoint(Uh).applyMatrix4(t),f=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(f),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let eT=0;class El extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eT++}),this.uuid=Ml(),this.name="",this.type="Material",this.blending=ml,this.side=Zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fx,this.blendDst=dx,this.blendEquation=to,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=gl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=SE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hh,this.stencilZFail=hh,this.stencilZPass=hh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const r=t[i];if(r===void 0){ot(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ot(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector2&&r&&r.isVector2||l&&l.isEuler&&r&&r.isEuler||l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(f){const d=[];for(const h in f){const m=f[h];delete m.metadata,d.push(m)}return d}if(i){const f=l(t.textures),d=l(t.images);f.length>0&&(r.textures=f),d.length>0&&(r.images=d)}return r}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(r=>new gs().fromJSON(r))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Et().fromArray(r)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let f=0;f!==l;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Da=new se,Oh=new se,eu=new se,tu=new se;class tT{constructor(t=new se,i=new se(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Da)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Da.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Da.copy(this.origin).addScaledVector(this.direction,i),Da.distanceToSquared(t))}distanceSqToSegment(t,i,r,l){Oh.copy(t).add(i).multiplyScalar(.5),eu.copy(i).sub(t).normalize(),tu.copy(this.origin).sub(Oh);const f=t.distanceTo(i)*.5,d=-this.direction.dot(eu),h=tu.dot(this.direction),m=-tu.dot(eu),g=tu.lengthSq(),x=Math.abs(1-d*d);let v,_,T,R;if(x>0)if(v=d*m-h,_=d*h-m,R=f*x,v>=0)if(_>=-R)if(_<=R){const U=1/x;v*=U,_*=U,T=v*(v+d*_+2*h)+_*(d*v+_+2*m)+g}else _=f,v=Math.max(0,-(d*_+h)),T=-v*v+_*(_+2*m)+g;else _=-f,v=Math.max(0,-(d*_+h)),T=-v*v+_*(_+2*m)+g;else _<=-R?(v=Math.max(0,-(-d*f+h)),_=v>0?-f:Math.min(Math.max(-f,-m),f),T=-v*v+_*(_+2*m)+g):_<=R?(v=0,_=Math.min(Math.max(-f,-m),f),T=_*(_+2*m)+g):(v=Math.max(0,-(d*f+h)),_=v>0?f:Math.min(Math.max(-f,-m),f),T=-v*v+_*(_+2*m)+g);else _=d>0?-f:f,v=Math.max(0,-(d*_+h)),T=-v*v+_*(_+2*m)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(Oh).addScaledVector(eu,_),T}intersectSphere(t,i){if(t.radius<0)return null;Da.subVectors(t.center,this.origin);const r=Da.dot(this.direction),l=Da.dot(Da)-r*r,f=t.radius*t.radius;if(l>f)return null;const d=Math.sqrt(f-l),h=r-d,m=r+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(t.normal)+t.constant)/i;return r>=0?r:null}intersectPlane(t,i){const r=this.distanceToPlane(t);return r===null?null:this.at(r,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let r,l,f,d,h,m;const g=1/this.direction.x,x=1/this.direction.y,v=1/this.direction.z,_=this.origin;return g>=0?(r=(t.min.x-_.x)*g,l=(t.max.x-_.x)*g):(r=(t.max.x-_.x)*g,l=(t.min.x-_.x)*g),x>=0?(f=(t.min.y-_.y)*x,d=(t.max.y-_.y)*x):(f=(t.max.y-_.y)*x,d=(t.min.y-_.y)*x),r>d||f>l||((f>r||isNaN(r))&&(r=f),(d<l||isNaN(l))&&(l=d),v>=0?(h=(t.min.z-_.z)*v,m=(t.max.z-_.z)*v):(h=(t.max.z-_.z)*v,m=(t.min.z-_.z)*v),r>m||h>l)||((h>r||r!==r)&&(r=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(t){return this.intersectBox(t,Da)!==null}intersectTriangle(t,i,r,l,f){const d=this.origin,h=this.direction,m=h.x,g=h.y,x=h.z,v=t.x-d.x,_=t.y-d.y,T=t.z-d.z,R=i.x-d.x,U=i.y-d.y,M=i.z-d.z,y=r.x-d.x,C=r.y-d.y,O=r.z-d.z,D=Math.abs(m),F=Math.abs(g),P=Math.abs(x);let S,w,W,B,G,K,de,X,le,j,q,$;if(D>=F&&D>=P?(W=m,K=v,le=R,$=y,m>=0?(S=g,w=x,B=_,G=T,de=U,X=M,j=C,q=O):(S=x,w=g,B=T,G=_,de=M,X=U,j=O,q=C)):F>=P?(W=g,K=_,le=U,$=C,g>=0?(S=x,w=m,B=T,G=v,de=M,X=R,j=O,q=y):(S=m,w=x,B=v,G=T,de=R,X=M,j=y,q=O)):(W=x,K=T,le=M,$=O,x>=0?(S=m,w=g,B=v,G=_,de=R,X=U,j=y,q=C):(S=g,w=m,B=_,G=v,de=U,X=R,j=C,q=y)),W===0)return null;const te=S/W,ue=w/W,Se=1/W,ke=B-te*K,et=G-ue*K,L=de-te*le,ee=X-ue*le,Me=j-te*$,Ee=q-ue*$,Te=Me*ee-Ee*L,He=ke*Ee-et*Me,tt=L*et-ee*ke;if(l){if(Te<0||He<0||tt<0)return null}else if((Te<0||He<0||tt<0)&&(Te>0||He>0||tt>0))return null;const ye=Te+He+tt;if(ye===0)return null;const Ge=Se*(Te*K+He*le+tt*$);return(ye>0?Ge<0:Ge>0)?null:this.at(Ge/ye,f)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nT extends El{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.combine=hx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const C_=new ln,qs=new tT,nu=new zp,w_=new se,iu=new se,au=new se,su=new se,Ph=new se,ru=new se,N_=new se,ou=new se;class Xi extends Xn{constructor(t=new Wi,i=new nT){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const h=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(t,i){const r=this.geometry,l=r.attributes.position,f=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(f&&h){ru.set(0,0,0);for(let m=0,g=f.length;m<g;m++){const x=h[m],v=f[m];x!==0&&(Ph.fromBufferAttribute(v,t),d?ru.addScaledVector(Ph,x):ru.addScaledVector(Ph.sub(i),x))}i.add(ru)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const r=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),nu.copy(r.boundingSphere),nu.applyMatrix4(f),qs.copy(t.ray).recast(t.near),!(nu.containsPoint(qs.origin)===!1&&(qs.intersectSphere(nu,w_)===null||qs.origin.distanceToSquared(w_)>(t.far-t.near)**2))&&(C_.copy(f).invert(),qs.copy(t.ray).applyMatrix4(C_),!(r.boundingBox!==null&&qs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,i,qs)))}_computeIntersections(t,i,r){let l;const f=this.geometry,d=this.material,h=f.index,m=f.attributes.position,g=f.attributes.uv,x=f.attributes.uv1,v=f.attributes.normal,_=f.groups,T=f.drawRange;if(h!==null)if(Array.isArray(d))for(let R=0,U=_.length;R<U;R++){const M=_[R],y=d[M.materialIndex],C=Math.max(M.start,T.start),O=Math.min(h.count,Math.min(M.start+M.count,T.start+T.count));for(let D=C,F=O;D<F;D+=3){const P=h.getX(D),S=h.getX(D+1),w=h.getX(D+2);l=lu(this,y,t,r,g,x,v,P,S,w),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const R=Math.max(0,T.start),U=Math.min(h.count,T.start+T.count);for(let M=R,y=U;M<y;M+=3){const C=h.getX(M),O=h.getX(M+1),D=h.getX(M+2);l=lu(this,d,t,r,g,x,v,C,O,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let R=0,U=_.length;R<U;R++){const M=_[R],y=d[M.materialIndex],C=Math.max(M.start,T.start),O=Math.min(m.count,Math.min(M.start+M.count,T.start+T.count));for(let D=C,F=O;D<F;D+=3){const P=D,S=D+1,w=D+2;l=lu(this,y,t,r,g,x,v,P,S,w),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const R=Math.max(0,T.start),U=Math.min(m.count,T.start+T.count);for(let M=R,y=U;M<y;M+=3){const C=M,O=M+1,D=M+2;l=lu(this,d,t,r,g,x,v,C,O,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function iT(o,t,i,r,l,f,d,h){let m;if(t.side===ai?m=r.intersectTriangle(d,f,l,!0,h):m=r.intersectTriangle(l,f,d,t.side===Zs,h),m===null)return null;ou.copy(h),ou.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(ou);return g<i.near||g>i.far?null:{distance:g,point:ou.clone(),object:o}}function lu(o,t,i,r,l,f,d,h,m,g){o.getVertexPosition(h,iu),o.getVertexPosition(m,au),o.getVertexPosition(g,su);const x=iT(o,t,i,r,iu,au,su,N_);if(x){const v=new se;Vi.getBarycoord(N_,iu,au,su,v),l&&(x.uv=Vi.getInterpolatedAttribute(l,h,m,g,v,new Et)),f&&(x.uv1=Vi.getInterpolatedAttribute(f,h,m,g,v,new Et)),d&&(x.normal=Vi.getInterpolatedAttribute(d,h,m,g,v,new se),x.normal.dot(r.direction)>0&&x.normal.multiplyScalar(-1));const _={a:h,b:m,c:g,normal:new se,materialIndex:0};Vi.getNormal(iu,au,su,_.normal),x.face=_,x.barycoord=v}return x}class aT extends Kn{constructor(t=null,i=1,r=1,l,f,d,h,m,g=zn,x=zn,v,_){super(null,d,h,m,g,x,l,f,v,_),this.isDataTexture=!0,this.image={data:t,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ys=new zp,sT=new Et(.5,.5),cu=new se;class Sl{constructor(t=new gs,i=new gs,r=new gs,l=new gs,f=new gs,d=new gs){this.planes=[t,i,r,l,f,d]}set(t,i,r,l,f,d){const h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(r),h[3].copy(l),h[4].copy(f),h[5].copy(d),this}copy(t){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,i=ki,r=!1){const l=this.planes,f=t.elements,d=f[0],h=f[1],m=f[2],g=f[3],x=f[4],v=f[5],_=f[6],T=f[7],R=f[8],U=f[9],M=f[10],y=f[11],C=f[12],O=f[13],D=f[14],F=f[15];if(l[0].setComponents(g-d,T-x,y-R,F-C).normalize(),l[1].setComponents(g+d,T+x,y+R,F+C).normalize(),l[2].setComponents(g+h,T+v,y+U,F+O).normalize(),l[3].setComponents(g-h,T-v,y-U,F-O).normalize(),r)l[4].setComponents(m,_,M,D).normalize(),l[5].setComponents(g-m,T-_,y-M,F-D).normalize();else if(l[4].setComponents(g-m,T-_,y-M,F-D).normalize(),i===ki)l[5].setComponents(g+m,T+_,y+M,F+D).normalize();else if(i===xl)l[5].setComponents(m,_,M,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ys.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(t){Ys.center.set(0,0,0);const i=sT.distanceTo(t.center);return Ys.radius=.7071067811865476+i,Ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(t){const i=this.planes,r=t.center,l=-t.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(cu.x=l.normal.x>0?t.max.x:t.min.x,cu.y=l.normal.y>0?t.max.y:t.min.y,cu.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(cu)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const D_=new ln;class Hp{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,r=this._frustums;for(let l=0;l<i.length;l++){const f=i[l];D_.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),r[l]===void 0&&(r[l]=new Sl),r[l].setFromProjectionMatrix(D_,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,r=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new Sl),i[l].copy(r[l]);return this._count=t._count,this}clone(){return new Hp().copy(this)}}class Bx extends Kn{constructor(t=[],i=ao,r,l,f,d,h,m,g,x){super(t,i,r,l,f,d,h,m,g,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ro extends Kn{constructor(t,i,r=ua,l,f,d,h=zn,m=zn,g,x=Ss,v=1){if(x!==Ss&&x!==xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:t,height:i,depth:v};super(_,l,f,d,h,m,x,r,g),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bp(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class zx extends ro{constructor(t,i=ua,r=ao,l,f,d=zn,h=zn,m,g=Ss){const x={width:t,height:t,depth:1},v=[x,x,x,x,x,x];super(t,t,i,r,l,f,d,h,m,g),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Hx extends Kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Tl extends Wi{constructor(t=1,i=1,r=1,l=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:l,heightSegments:f,depthSegments:d};const h=this;l=Math.floor(l),f=Math.floor(f),d=Math.floor(d);const m=[],g=[],x=[],v=[];let _=0,T=0;R("z","y","x",-1,-1,r,i,t,d,f,0),R("z","y","x",1,-1,r,i,-t,d,f,1),R("x","z","y",1,1,t,r,i,l,d,2),R("x","z","y",1,-1,t,r,-i,l,d,3),R("x","y","z",1,-1,t,i,r,l,f,4),R("x","y","z",-1,-1,t,i,-r,l,f,5),this.setIndex(m),this.setAttribute("position",new mn(g,3)),this.setAttribute("normal",new mn(x,3)),this.setAttribute("uv",new mn(v,2));function R(U,M,y,C,O,D,F,P,S,w,W){const B=D/S,G=F/w,K=D/2,de=F/2,X=P/2,le=S+1,j=w+1;let q=0,$=0;const te=new se;for(let ue=0;ue<j;ue++){const Se=ue*G-de;for(let ke=0;ke<le;ke++){const et=ke*B-K;te[U]=et*C,te[M]=Se*O,te[y]=X,g.push(te.x,te.y,te.z),te[U]=0,te[M]=0,te[y]=P>0?1:-1,x.push(te.x,te.y,te.z),v.push(ke/S),v.push(1-ue/w),q+=1}}for(let ue=0;ue<w;ue++)for(let Se=0;Se<S;Se++){const ke=_+Se+le*ue,et=_+Se+le*(ue+1),L=_+(Se+1)+le*(ue+1),ee=_+(Se+1)+le*ue;m.push(ke,et,ee),m.push(et,L,ee),$+=6}h.addGroup(T,$,W),T+=$,_+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tl(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Gp extends Wi{constructor(t=1,i=1,r=4,l=8,f=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:l,heightSegments:f},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),l=Math.max(3,Math.floor(l)),f=Math.max(1,Math.floor(f));const d=[],h=[],m=[],g=[],x=i/2,v=Math.PI/2*t,_=i,T=2*v+_,R=r*2+f,U=l+1,M=new se,y=new se;for(let C=0;C<=R;C++){let O=0,D=0,F=0,P=0;if(C<=r){const W=C/r,B=W*Math.PI/2;D=-x-t*Math.cos(B),F=t*Math.sin(B),P=-t*Math.cos(B),O=W*v}else if(C<=r+f){const W=(C-r)/f;D=-x+W*i,F=t,P=0,O=v+W*_}else{const W=(C-r-f)/r,B=W*Math.PI/2;D=x+t*Math.sin(B),F=t*Math.cos(B),P=t*Math.sin(B),O=v+_+W*v}const S=Math.max(0,Math.min(1,O/T));let w=0;C===0?w=.5/l:C===R&&(w=-.5/l);for(let W=0;W<=l;W++){const B=W/l,G=B*Math.PI*2,K=Math.sin(G),de=Math.cos(G);y.x=-F*de,y.y=D,y.z=F*K,h.push(y.x,y.y,y.z),M.set(-F*de,P,F*K),M.normalize(),m.push(M.x,M.y,M.z),g.push(B+w,S)}if(C>0){const W=(C-1)*U;for(let B=0;B<l;B++){const G=W+B,K=W+B+1,de=C*U+B,X=C*U+B+1;d.push(G,K,de),d.push(K,X,de)}}}this.setIndex(d),this.setAttribute("position",new mn(h,3)),this.setAttribute("normal",new mn(m,3)),this.setAttribute("uv",new mn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gp(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Nu extends Wi{constructor(t=[],i=[],r=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:l};const f=[],d=[];h(l),g(r),x(),this.setAttribute("position",new mn(f,3)),this.setAttribute("normal",new mn(f.slice(),3)),this.setAttribute("uv",new mn(d,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function h(C){const O=new se,D=new se,F=new se;for(let P=0;P<i.length;P+=3)T(i[P+0],O),T(i[P+1],D),T(i[P+2],F),m(O,D,F,C)}function m(C,O,D,F){const P=F+1,S=[];for(let w=0;w<=P;w++){S[w]=[];const W=C.clone().lerp(D,w/P),B=O.clone().lerp(D,w/P),G=P-w;for(let K=0;K<=G;K++)K===0&&w===P?S[w][K]=W:S[w][K]=W.clone().lerp(B,K/G)}for(let w=0;w<P;w++)for(let W=0;W<2*(P-w)-1;W++){const B=Math.floor(W/2);W%2===0?(_(S[w][B+1]),_(S[w+1][B]),_(S[w][B])):(_(S[w][B+1]),_(S[w+1][B+1]),_(S[w+1][B]))}}function g(C){const O=new se;for(let D=0;D<f.length;D+=3)O.x=f[D+0],O.y=f[D+1],O.z=f[D+2],O.normalize().multiplyScalar(C),f[D+0]=O.x,f[D+1]=O.y,f[D+2]=O.z}function x(){const C=new se;for(let O=0;O<f.length;O+=3){C.x=f[O+0],C.y=f[O+1],C.z=f[O+2];const D=M(C)/2/Math.PI+.5,F=y(C)/Math.PI+.5;d.push(D,1-F)}R(),v()}function v(){for(let C=0;C<d.length;C+=6){const O=d[C+0],D=d[C+2],F=d[C+4],P=Math.max(O,D,F),S=Math.min(O,D,F);P>.9&&S<.1&&(O<.2&&(d[C+0]+=1),D<.2&&(d[C+2]+=1),F<.2&&(d[C+4]+=1))}}function _(C){f.push(C.x,C.y,C.z)}function T(C,O){const D=C*3;O.x=t[D+0],O.y=t[D+1],O.z=t[D+2]}function R(){const C=new se,O=new se,D=new se,F=new se,P=new Et,S=new Et,w=new Et;for(let W=0,B=0;W<f.length;W+=9,B+=6){C.set(f[W+0],f[W+1],f[W+2]),O.set(f[W+3],f[W+4],f[W+5]),D.set(f[W+6],f[W+7],f[W+8]),P.set(d[B+0],d[B+1]),S.set(d[B+2],d[B+3]),w.set(d[B+4],d[B+5]),F.copy(C).add(O).add(D).divideScalar(3);const G=M(F);U(P,B+0,C,G),U(S,B+2,O,G),U(w,B+4,D,G)}}function U(C,O,D,F){F<0&&C.x===1&&(d[O]=C.x-1),D.x===0&&D.z===0&&(d[O]=F/2/Math.PI+.5)}function M(C){return Math.atan2(C.z,-C.x)}function y(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nu(t.vertices,t.indices,t.radius,t.detail)}}class Vp extends Nu{constructor(t=1,i=0){const r=(1+Math.sqrt(5))/2,l=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],f=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(l,f,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Vp(t.radius,t.detail)}}class kp extends Nu{constructor(t=1,i=0){const r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],l=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,l,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new kp(t.radius,t.detail)}}class Du extends Wi{constructor(t=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:l};const f=t/2,d=i/2,h=Math.floor(r),m=Math.floor(l),g=h+1,x=m+1,v=t/h,_=i/m,T=[],R=[],U=[],M=[];for(let y=0;y<x;y++){const C=y*_-d;for(let O=0;O<g;O++){const D=O*v-f;R.push(D,-C,0),U.push(0,0,1),M.push(O/h),M.push(1-y/m)}}for(let y=0;y<m;y++)for(let C=0;C<h;C++){const O=C+g*y,D=C+g*(y+1),F=C+1+g*(y+1),P=C+1+g*y;T.push(O,D,P),T.push(D,F,P)}this.setIndex(T),this.setAttribute("position",new mn(R,3)),this.setAttribute("normal",new mn(U,3)),this.setAttribute("uv",new mn(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Du(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xp extends Wi{constructor(t=1,i=.4,r=12,l=48,f=Math.PI*2,d=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:l,arc:f,thetaStart:d,thetaLength:h},r=Math.floor(r),l=Math.floor(l);const m=[],g=[],x=[],v=[],_=new se,T=new se,R=new se;for(let U=0;U<=r;U++){const M=d+U/r*h;for(let y=0;y<=l;y++){const C=y/l*f;T.x=(t+i*Math.cos(M))*Math.cos(C),T.y=(t+i*Math.cos(M))*Math.sin(C),T.z=i*Math.sin(M),g.push(T.x,T.y,T.z),_.x=t*Math.cos(C),_.y=t*Math.sin(C),R.subVectors(T,_).normalize(),x.push(R.x,R.y,R.z),v.push(y/l),v.push(U/r)}}for(let U=1;U<=r;U++)for(let M=1;M<=l;M++){const y=(l+1)*U+M-1,C=(l+1)*(U-1)+M-1,O=(l+1)*(U-1)+M,D=(l+1)*U+M;m.push(y,C,D),m.push(C,O,D)}this.setIndex(m),this.setAttribute("position",new mn(g,3)),this.setAttribute("normal",new mn(x,3)),this.setAttribute("uv",new mn(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xp(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Wp extends Wi{constructor(t=1,i=.4,r=64,l=8,f=2,d=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:i,tubularSegments:r,radialSegments:l,p:f,q:d},r=Math.floor(r),l=Math.floor(l);const h=[],m=[],g=[],x=[],v=new se,_=new se,T=new se,R=new se,U=new se,M=new se,y=new se;for(let O=0;O<=r;++O){const D=O/r*f*Math.PI*2;C(D,f,d,t,T),C(D+.01,f,d,t,R),M.subVectors(R,T),y.addVectors(R,T),U.crossVectors(M,y),y.crossVectors(U,M),U.normalize(),y.normalize();for(let F=0;F<=l;++F){const P=F/l*Math.PI*2,S=-i*Math.cos(P),w=i*Math.sin(P);v.x=T.x+(S*y.x+w*U.x),v.y=T.y+(S*y.y+w*U.y),v.z=T.z+(S*y.z+w*U.z),m.push(v.x,v.y,v.z),_.subVectors(v,T).normalize(),g.push(_.x,_.y,_.z),x.push(O/r),x.push(F/l)}}for(let O=1;O<=r;O++)for(let D=1;D<=l;D++){const F=(l+1)*(O-1)+(D-1),P=(l+1)*O+(D-1),S=(l+1)*O+D,w=(l+1)*(O-1)+D;h.push(F,P,w),h.push(P,S,w)}this.setIndex(h),this.setAttribute("position",new mn(m,3)),this.setAttribute("normal",new mn(g,3)),this.setAttribute("uv",new mn(x,2));function C(O,D,F,P,S){const w=Math.cos(O),W=Math.sin(O),B=F/D*O,G=Math.cos(B);S.x=P*(2+G)*.5*w,S.y=P*(2+G)*W*.5,S.z=P*Math.sin(B)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wp(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}function oo(o){const t={};for(const i in o){t[i]={};for(const r in o[i]){const l=o[i][r];if(L_(l))l.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=l.clone();else if(Array.isArray(l))if(L_(l[0])){const f=[];for(let d=0,h=l.length;d<h;d++)f[d]=l[d].clone();t[i][r]=f}else t[i][r]=l.slice();else t[i][r]=l}}return t}function Zn(o){const t={};for(let i=0;i<o.length;i++){const r=oo(o[i]);for(const l in r)t[l]=r[l]}return t}function L_(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function rT(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function Gx(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Rt.workingColorSpace}const oT={clone:oo,merge:Zn};var lT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qs extends El{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lT,this.fragmentShader=cT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=oo(t.uniforms),this.uniformsGroups=rT(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const r in t.uniforms){const l=t.uniforms[r];switch(this.uniforms[r]={},l.type){case"t":this.uniforms[r].value=i[l.value]||null;break;case"c":this.uniforms[r].value=new Lt().setHex(l.value);break;case"v2":this.uniforms[r].value=new Et().fromArray(l.value);break;case"v3":this.uniforms[r].value=new se().fromArray(l.value);break;case"v4":this.uniforms[r].value=new on().fromArray(l.value);break;case"m3":this.uniforms[r].value=new ct().fromArray(l.value);break;case"m4":this.uniforms[r].value=new ln().fromArray(l.value);break;default:this.uniforms[r].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const r in t.extensions)this.extensions[r]=t.extensions[r];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class uT extends Qs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class uu extends El{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tp,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class fT extends El{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_E,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class dT extends El{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class qp extends Xn{static registerNode(t){this.prototype._lightNode=t}constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=i}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}const Ih=new ln,U_=new se,O_=new se;class Vx{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new ln,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sl,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera;U_.setFromMatrixPosition(t.matrixWorld),i.position.copy(U_),O_.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(O_),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(t,i,r,l){Ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),r.setFromProjectionMatrix(Ih,t.coordinateSystem,t.reversedDepth);const f=this._frameExtents,d=l?l.z/f.x:1,h=l?l.w/f.y:1,m=l?l.x/f.x:0,g=l?l.y/f.y:0;t.coordinateSystem===xl||t.reversedDepth?i.set(.5*d,0,0,.5*d+m,0,.5*h,0,.5*h+g,0,0,1,0,0,0,0,1):i.set(.5*d,0,0,.5*d+m,0,.5*h,0,.5*h+g,0,0,.5,.5,0,0,0,1),i.multiply(Ih)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const fu=new se,du=new lo,ia=new se;class kx extends Xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ln,this.projectionMatrix=new ln,this.projectionMatrixInverse=new ln,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fu,du,ia),ia.x===1&&ia.y===1&&ia.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fu,du,ia.set(1,1,1)).invert()}updateWorldMatrix(t,i,r=!1){super.updateWorldMatrix(t,i,r),this.matrixWorld.decompose(fu,du,ia),ia.x===1&&ia.y===1&&ia.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fu,du,ia.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ms=new se,P_=new Et,I_=new Et;class Ni extends kx{constructor(t=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=bp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ph*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bp*2*Math.atan(Math.tan(ph*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,r){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,i){return this.getViewBounds(t,P_,I_),i.subVectors(I_,P_)}setViewOffset(t,i,r,l,f,d){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(ph*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,f=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,g=d.fullHeight;f+=d.offsetX*l/m,i-=d.offsetY*r/g,l*=d.width/m,r*=d.height/g}const h=this.filmOffset;h!==0&&(f+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class hT extends Vx{constructor(){super(new Ni(90,1,.5,500)),this.isPointLightShadow=!0}}class pT extends qp{constructor(t,i,r=0,l=2){super(t,i),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=l,this.shadow=new hT}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class Xx extends kx{constructor(t=-1,i=1,r=1,l=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=r,this.bottom=l,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,r,l,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=r-t,d=r+t,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,d=f+g*this.view.width,h-=x*this.view.offsetY,m=h-x*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class mT extends Vx{constructor(){super(new Xx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class F_ extends qp{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.target=new Xn,this.shadow=new mT}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}class gT extends qp{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}const $r=-90,eo=1;class Ap extends Xn{constructor(t,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ni($r,eo,t,i);l.layers=this.layers,this.add(l);const f=new Ni($r,eo,t,i);f.layers=this.layers,this.add(f);const d=new Ni($r,eo,t,i);d.layers=this.layers,this.add(d);const h=new Ni($r,eo,t,i);h.layers=this.layers,this.add(h);const m=new Ni($r,eo,t,i);m.layers=this.layers,this.add(m);const g=new Ni($r,eo,t,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[r,l,f,d,h,m]=i;for(const g of i)this.remove(g);if(t===ki)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===xl)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const g of i)this.add(g),g.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,m,g,x]=this.children,v=t.getRenderTarget(),_=t.getActiveCubeFace(),T=t.getActiveMipmapLevel(),R=t.xr.enabled;t.xr.enabled=!1;const U=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let M=!1;t.isWebGLRenderer===!0?M=t.state.buffers.depth.getReversed():M=t.reversedDepthBuffer,t.setRenderTarget(r,0,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,f),t.setRenderTarget(r,1,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(r,2,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(r,3,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),t.setRenderTarget(r,4,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,g),r.texture.mipmapsAutoUpdate=U,t.setRenderTarget(r,5,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,x),t.setRenderTarget(v,_,T),t.xr.enabled=R,r.texture.needsPMREMUpdate=!0}}class vT extends Ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class _T{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ot("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();t=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=t}return t}}function B_(o,t,i,r){const l=xT(r);switch(i){case Ax:return o*t;case Cx:return o*t/l.components*l.byteLength;case Op:return o*t/l.components*l.byteLength;case Ks:return o*t*2/l.components*l.byteLength;case Pp:return o*t*2/l.components*l.byteLength;case Rx:return o*t*3/l.components*l.byteLength;case oa:return o*t*4/l.components*l.byteLength;case Ip:return o*t*4/l.components*l.byteLength;case vu:case _u:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case xu:case Su:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Zh:case Qh:return Math.max(o,16)*Math.max(t,8)/4;case jh:case Kh:return Math.max(o,8)*Math.max(t,8)/2;case Jh:case $h:case tp:case np:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case ep:case Eu:case ip:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case ap:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case sp:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case rp:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case op:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case lp:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case cp:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case up:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case fp:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case dp:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case hp:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case pp:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case mp:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case gp:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case vp:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case _p:case xp:case Sp:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Mp:case yp:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Tu:case Ep:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function xT(o){switch(o){case gi:case yx:return{byteLength:1,components:1};case _l:case Ex:case fa:return{byteLength:2,components:1};case Lp:case Up:return{byteLength:2,components:4};case ua:case Dp:case ra:return{byteLength:4,components:1};case Tx:case bx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Np}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Np);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Wx(){let o=null,t=!1,i=null,r=null;function l(f,d){r=o.requestAnimationFrame(l),i(f,d)}return{start:function(){t!==!0&&i!==null&&o!==null&&(r=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function ST(o){const t=new WeakMap;function i(h,m){const g=h.array,x=h.usage,v=g.byteLength,_=o.createBuffer();o.bindBuffer(m,_),o.bufferData(m,g,x),h.onUploadCallback();let T;if(g instanceof Float32Array)T=o.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)T=o.HALF_FLOAT;else if(g instanceof Uint16Array)h.isFloat16BufferAttribute?T=o.HALF_FLOAT:T=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)T=o.SHORT;else if(g instanceof Uint32Array)T=o.UNSIGNED_INT;else if(g instanceof Int32Array)T=o.INT;else if(g instanceof Int8Array)T=o.BYTE;else if(g instanceof Uint8Array)T=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)T=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:_,type:T,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:v}}function r(h,m,g){const x=m.array,v=m.updateRanges;if(o.bindBuffer(g,h),v.length===0)o.bufferSubData(g,0,x);else{v.sort((T,R)=>T.start-R.start);let _=0;for(let T=1;T<v.length;T++){const R=v[_],U=v[T];U.start<=R.start+R.count+1?R.count=Math.max(R.count,U.start+U.count-R.start):(++_,v[_]=U)}v.length=_+1;for(let T=0,R=v.length;T<R;T++){const U=v[T];o.bufferSubData(g,U.start*x.BYTES_PER_ELEMENT,x,U.start,U.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=t.get(h);m&&(o.deleteBuffer(m.buffer),t.delete(h))}function d(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const x=t.get(h);(!x||x.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=t.get(h);if(g===void 0)t.set(h,i(h,m));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,h,m),g.version=h.version}}return{get:l,remove:f,update:d}}var MT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yT=`#ifdef USE_ALPHAHASH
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
#endif`,ET=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,TT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,AT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,RT=`#ifdef USE_AOMAP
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
#endif`,CT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wT=`#ifdef USE_BATCHING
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
#endif`,NT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,DT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,LT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,UT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,OT=`#ifdef USE_IRIDESCENCE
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
#endif`,PT=`#ifdef USE_BUMPMAP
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
#endif`,IT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,FT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,BT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,HT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,GT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,VT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,XT=`#define PI 3.141592653589793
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
} // validated`,WT=`vec3 transformedNormal = objectNormal;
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
#endif`,qT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,YT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ZT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,KT="gl_FragColor = linearToOutputTexel( gl_FragColor );",QT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,JT=`#ifdef USE_ENVMAP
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
#endif`,$T=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,eb=`#ifdef USE_ENVMAP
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
#endif`,tb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nb=`#ifdef USE_ENVMAP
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
#endif`,ib=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ab=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ob=`#ifdef USE_GRADIENTMAP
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
}`,lb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ub=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,db=`#ifdef USE_ENVMAP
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
#endif`,hb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vb=`PhysicalMaterial material;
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
#endif`,_b=`uniform sampler2D dfgLUT;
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
}`,xb=`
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
#endif`,Sb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Eb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ab=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nb=`#if defined( USE_POINTS_UV )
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
#endif`,Db=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ub=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ob=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ib=`#ifdef USE_MORPHTARGETS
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
#endif`,Fb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kb=`#ifdef USE_NORMALMAP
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
#endif`,Xb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$b=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s1=`float getShadowMask() {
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
}`,r1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o1=`#ifdef USE_SKINNING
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
#endif`,l1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,u1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p1=`#ifdef USE_TRANSMISSION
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
#endif`,m1=`#ifdef USE_TRANSMISSION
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const S1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M1=`uniform sampler2D t2D;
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E1=`uniform float backgroundBlurriness;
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
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`#include <common>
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
}`,R1=`#if DEPTH_PACKING == 3200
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
}`,C1=`#define DISTANCE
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
}`,w1=`#define DISTANCE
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`uniform float scale;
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
}`,U1=`uniform vec3 diffuse;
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
}`,O1=`#include <common>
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
}`,P1=`uniform vec3 diffuse;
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
}`,I1=`#define LAMBERT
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
}`,F1=`#define LAMBERT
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
}`,B1=`#define MATCAP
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
}`,z1=`#define MATCAP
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
}`,H1=`#define NORMAL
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
}`,G1=`#define NORMAL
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
}`,V1=`#define PHONG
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
}`,k1=`#define PHONG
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
}`,X1=`#define STANDARD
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
}`,W1=`#define STANDARD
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
}`,q1=`#define TOON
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
}`,Y1=`#define TOON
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
}`,j1=`uniform float size;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,Q1=`uniform vec3 color;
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
}`,J1=`uniform float rotation;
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
}`,$1=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:MT,alphahash_pars_fragment:yT,alphamap_fragment:ET,alphamap_pars_fragment:TT,alphatest_fragment:bT,alphatest_pars_fragment:AT,aomap_fragment:RT,aomap_pars_fragment:CT,batching_pars_vertex:wT,batching_vertex:NT,begin_vertex:DT,beginnormal_vertex:LT,bsdfs:UT,iridescence_fragment:OT,bumpmap_pars_fragment:PT,clipping_planes_fragment:IT,clipping_planes_pars_fragment:FT,clipping_planes_pars_vertex:BT,clipping_planes_vertex:zT,color_fragment:HT,color_pars_fragment:GT,color_pars_vertex:VT,color_vertex:kT,common:XT,defaultnormal_vertex:WT,displacementmap_pars_vertex:qT,displacementmap_vertex:YT,emissivemap_fragment:jT,emissivemap_pars_fragment:ZT,colorspace_fragment:KT,colorspace_pars_fragment:QT,envmap_fragment:JT,envmap_common_pars_fragment:$T,envmap_pars_fragment:eb,envmap_pars_vertex:tb,envmap_physical_pars_fragment:db,envmap_vertex:nb,fog_vertex:ib,fog_pars_vertex:ab,fog_fragment:sb,fog_pars_fragment:rb,gradientmap_pars_fragment:ob,lightmap_pars_fragment:lb,lights_lambert_fragment:cb,lights_lambert_pars_fragment:ub,lights_pars_begin:fb,lights_toon_fragment:hb,lights_toon_pars_fragment:pb,lights_phong_fragment:mb,lights_phong_pars_fragment:gb,lights_physical_fragment:vb,lights_physical_pars_fragment:_b,lights_fragment_begin:xb,lights_fragment_maps:Sb,lights_fragment_end:Mb,lightprobes_pars_fragment:yb,logdepthbuf_fragment:Eb,logdepthbuf_pars_fragment:Tb,logdepthbuf_pars_vertex:bb,logdepthbuf_vertex:Ab,map_fragment:Rb,map_pars_fragment:Cb,map_particle_fragment:wb,map_particle_pars_fragment:Nb,metalnessmap_fragment:Db,metalnessmap_pars_fragment:Lb,morphinstance_vertex:Ub,morphcolor_vertex:Ob,morphnormal_vertex:Pb,morphtarget_pars_vertex:Ib,morphtarget_vertex:Fb,normal_fragment_begin:Bb,normal_fragment_maps:zb,normal_pars_fragment:Hb,normal_pars_vertex:Gb,normal_vertex:Vb,normalmap_pars_fragment:kb,clearcoat_normal_fragment_begin:Xb,clearcoat_normal_fragment_maps:Wb,clearcoat_pars_fragment:qb,iridescence_pars_fragment:Yb,opaque_fragment:jb,packing:Zb,premultiplied_alpha_fragment:Kb,project_vertex:Qb,dithering_fragment:Jb,dithering_pars_fragment:$b,roughnessmap_fragment:e1,roughnessmap_pars_fragment:t1,shadowmap_pars_fragment:n1,shadowmap_pars_vertex:i1,shadowmap_vertex:a1,shadowmask_pars_fragment:s1,skinbase_vertex:r1,skinning_pars_vertex:o1,skinning_vertex:l1,skinnormal_vertex:c1,specularmap_fragment:u1,specularmap_pars_fragment:f1,tonemapping_fragment:d1,tonemapping_pars_fragment:h1,transmission_fragment:p1,transmission_pars_fragment:m1,uv_pars_fragment:g1,uv_pars_vertex:v1,uv_vertex:_1,worldpos_vertex:x1,background_vert:S1,background_frag:M1,backgroundCube_vert:y1,backgroundCube_frag:E1,cube_vert:T1,cube_frag:b1,depth_vert:A1,depth_frag:R1,distance_vert:C1,distance_frag:w1,equirect_vert:N1,equirect_frag:D1,linedashed_vert:L1,linedashed_frag:U1,meshbasic_vert:O1,meshbasic_frag:P1,meshlambert_vert:I1,meshlambert_frag:F1,meshmatcap_vert:B1,meshmatcap_frag:z1,meshnormal_vert:H1,meshnormal_frag:G1,meshphong_vert:V1,meshphong_frag:k1,meshphysical_vert:X1,meshphysical_frag:W1,meshtoon_vert:q1,meshtoon_frag:Y1,points_vert:j1,points_frag:Z1,shadow_vert:K1,shadow_frag:Q1,sprite_vert:J1,sprite_frag:$1},Ve={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},sa={basic:{uniforms:Zn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Zn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Zn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Zn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Zn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Lt(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Zn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Zn([Ve.points,Ve.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Zn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Zn([Ve.common,Ve.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Zn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Zn([Ve.sprite,Ve.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:Zn([Ve.common,Ve.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:Zn([Ve.lights,Ve.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};sa.physical={uniforms:Zn([sa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};const hu={r:0,b:0,g:0},eA=new ln,qx=new ct;qx.set(-1,0,0,0,1,0,0,0,1);function tA(o,t,i,r,l,f){const d=new Lt(0);let h=l===!0?0:1,m,g,x=null,v=0,_=null;function T(C){let O=C.isScene===!0?C.background:null;if(O&&O.isTexture){const D=C.backgroundBlurriness>0;O=t.get(O,D)}return O}function R(C){let O=!1;const D=T(C);D===null?M(d,h):D&&D.isColor&&(M(D,1),O=!0);const F=o.xr.getEnvironmentBlendMode();F==="additive"?i.buffers.color.setClear(0,0,0,1,f):F==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||O)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function U(C,O){const D=T(O);D&&D.isCubeTexture?(g===void 0&&(g=new Xi(new Tl(1,1,1),new Qs({name:"BackgroundCubeMaterial",uniforms:oo(sa.backgroundCube.uniforms),vertexShader:sa.backgroundCube.vertexShader,fragmentShader:sa.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(F,P,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(g)),g.material.uniforms.envMap.value=D,g.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(eA.makeRotationFromEuler(O.backgroundRotation)).transpose(),D.isRenderTargetTexture===!1&&g.material.uniforms.backgroundRotation.value.premultiply(qx),g.material.toneMapped=Rt.getTransfer(D.colorSpace)!==Wt,(x!==D||v!==D.version||_!==o.toneMapping)&&(g.material.needsUpdate=!0,x=D,v=D.version,_=o.toneMapping),g.layers.enableAll(),C.unshift(g,g.geometry,g.material,0,0,null)):D&&D.isTexture&&(m===void 0&&(m=new Xi(new Du(2,2),new Qs({name:"BackgroundMaterial",uniforms:oo(sa.background.uniforms),vertexShader:sa.background.vertexShader,fragmentShader:sa.background.fragmentShader,side:Zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=D,m.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,m.material.toneMapped=Rt.getTransfer(D.colorSpace)!==Wt,D.matrixAutoUpdate===!0&&D.updateMatrix(),m.material.uniforms.uvTransform.value.copy(D.matrix),(x!==D||v!==D.version||_!==o.toneMapping)&&(m.material.needsUpdate=!0,x=D,v=D.version,_=o.toneMapping),m.layers.enableAll(),C.unshift(m,m.geometry,m.material,0,0,null))}function M(C,O){C.getRGB(hu,Gx(o)),i.buffers.color.setClear(hu.r,hu.g,hu.b,O,f)}function y(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(C,O=1){d.set(C),h=O,M(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(C){h=C,M(d,h)},render:R,addToRenderList:U,dispose:y}}function nA(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=_(null);let f=l,d=!1;function h(G,K,de,X,le){let j=!1;const q=v(G,X,de,K);f!==q&&(f=q,g(f.object)),j=T(G,X,de,le),j&&R(G,X,de,le),le!==null&&t.update(le,o.ELEMENT_ARRAY_BUFFER),(j||d)&&(d=!1,D(G,K,de,X),le!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(le).buffer))}function m(){return o.createVertexArray()}function g(G){return o.bindVertexArray(G)}function x(G){return o.deleteVertexArray(G)}function v(G,K,de,X){const le=X.wireframe===!0;let j=r[K.id];j===void 0&&(j={},r[K.id]=j);const q=G.isInstancedMesh===!0?G.id:0;let $=j[q];$===void 0&&($={},j[q]=$);let te=$[de.id];te===void 0&&(te={},$[de.id]=te);let ue=te[le];return ue===void 0&&(ue=_(m()),te[le]=ue),ue}function _(G){const K=[],de=[],X=[];for(let le=0;le<i;le++)K[le]=0,de[le]=0,X[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:de,attributeDivisors:X,object:G,attributes:{},index:null}}function T(G,K,de,X){const le=f.attributes,j=K.attributes;let q=0;const $=de.getAttributes();for(const te in $)if($[te].location>=0){const Se=le[te];let ke=j[te];if(ke===void 0&&(te==="instanceMatrix"&&G.instanceMatrix&&(ke=G.instanceMatrix),te==="instanceColor"&&G.instanceColor&&(ke=G.instanceColor)),Se===void 0||Se.attribute!==ke||ke&&Se.data!==ke.data)return!0;q++}return f.attributesNum!==q||f.index!==X}function R(G,K,de,X){const le={},j=K.attributes;let q=0;const $=de.getAttributes();for(const te in $)if($[te].location>=0){let Se=j[te];Se===void 0&&(te==="instanceMatrix"&&G.instanceMatrix&&(Se=G.instanceMatrix),te==="instanceColor"&&G.instanceColor&&(Se=G.instanceColor));const ke={};ke.attribute=Se,Se&&Se.data&&(ke.data=Se.data),le[te]=ke,q++}f.attributes=le,f.attributesNum=q,f.index=X}function U(){const G=f.newAttributes;for(let K=0,de=G.length;K<de;K++)G[K]=0}function M(G){y(G,0)}function y(G,K){const de=f.newAttributes,X=f.enabledAttributes,le=f.attributeDivisors;de[G]=1,X[G]===0&&(o.enableVertexAttribArray(G),X[G]=1),le[G]!==K&&(o.vertexAttribDivisor(G,K),le[G]=K)}function C(){const G=f.newAttributes,K=f.enabledAttributes;for(let de=0,X=K.length;de<X;de++)K[de]!==G[de]&&(o.disableVertexAttribArray(de),K[de]=0)}function O(G,K,de,X,le,j,q){q===!0?o.vertexAttribIPointer(G,K,de,le,j):o.vertexAttribPointer(G,K,de,X,le,j)}function D(G,K,de,X){U();const le=X.attributes,j=de.getAttributes(),q=K.defaultAttributeValues;for(const $ in j){const te=j[$];if(te.location>=0){let ue=le[$];if(ue===void 0&&($==="instanceMatrix"&&G.instanceMatrix&&(ue=G.instanceMatrix),$==="instanceColor"&&G.instanceColor&&(ue=G.instanceColor)),ue!==void 0){const Se=ue.normalized,ke=ue.itemSize,et=t.get(ue);if(et===void 0)continue;const L=et.buffer,ee=et.type,Me=et.bytesPerElement,Ee=ee===o.INT||ee===o.UNSIGNED_INT||ue.gpuType===Dp;if(ue.isInterleavedBufferAttribute){const Te=ue.data,He=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,tt=ue.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let ye=0;ye<te.locationSize;ye++)y(te.location+ye,Te.meshPerAttribute);G.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let ye=0;ye<te.locationSize;ye++)M(te.location+ye);o.bindBuffer(o.ARRAY_BUFFER,L);for(let ye=0;ye<te.locationSize;ye++)O(te.location+ye,ke/te.locationSize,ee,Se,He*Me,(tt+ke/te.locationSize*ye)*Me,Ee)}else{if(ue.isInstancedBufferAttribute){for(let Te=0;Te<te.locationSize;Te++)y(te.location+Te,ue.meshPerAttribute);G.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Te=0;Te<te.locationSize;Te++)M(te.location+Te);o.bindBuffer(o.ARRAY_BUFFER,L);for(let Te=0;Te<te.locationSize;Te++)O(te.location+Te,ke/te.locationSize,ee,Se,ke*Me,ke/te.locationSize*Te*Me,Ee)}}else if(q!==void 0){const Se=q[$];if(Se!==void 0)switch(Se.length){case 2:o.vertexAttrib2fv(te.location,Se);break;case 3:o.vertexAttrib3fv(te.location,Se);break;case 4:o.vertexAttrib4fv(te.location,Se);break;default:o.vertexAttrib1fv(te.location,Se)}}}}C()}function F(){W();for(const G in r){const K=r[G];for(const de in K){const X=K[de];for(const le in X){const j=X[le];for(const q in j)x(j[q].object),delete j[q];delete X[le]}}delete r[G]}}function P(G){if(r[G.id]===void 0)return;const K=r[G.id];for(const de in K){const X=K[de];for(const le in X){const j=X[le];for(const q in j)x(j[q].object),delete j[q];delete X[le]}}delete r[G.id]}function S(G){for(const K in r){const de=r[K];for(const X in de){const le=de[X];if(le[G.id]===void 0)continue;const j=le[G.id];for(const q in j)x(j[q].object),delete j[q];delete le[G.id]}}}function w(G){for(const K in r){const de=r[K],X=G.isInstancedMesh===!0?G.id:0,le=de[X];if(le!==void 0){for(const j in le){const q=le[j];for(const $ in q)x(q[$].object),delete q[$];delete le[j]}delete de[X],Object.keys(de).length===0&&delete r[K]}}}function W(){B(),d=!0,f!==l&&(f=l,g(f.object))}function B(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:W,resetDefaultState:B,dispose:F,releaseStatesOfGeometry:P,releaseStatesOfObject:w,releaseStatesOfProgram:S,initAttributes:U,enableAttribute:M,disableUnusedAttributes:C}}function iA(o,t,i){let r;function l(m){r=m}function f(m,g){o.drawArrays(r,m,g),i.update(g,r,1)}function d(m,g,x){x!==0&&(o.drawArraysInstanced(r,m,g,x),i.update(g,r,x))}function h(m,g,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,g,0,x);let _=0;for(let T=0;T<x;T++)_+=g[T];i.update(_,r,1)}this.setMode=l,this.render=f,this.renderInstances=d,this.renderMultiDraw=h}function aA(o,t,i,r){let l;function f(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(S){return!(S!==oa&&r.convert(S)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(S){const w=S===fa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==gi&&S!==ra&&!w&&r.convert(S)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function m(S){if(S==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const x=m(g);x!==g&&(ot("WebGLRenderer:",g,"not supported, using",x,"instead."),g=x);const v=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),_=i.logarithmicDepthBuffer===!0&&v===!1;i.reversedDepthBuffer===!0&&v===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&v===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const T=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),U=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),C=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),F=o.getParameter(o.MAX_SAMPLES),P=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:_,reversedDepthBuffer:v,maxTextures:T,maxVertexTextures:R,maxTextureSize:U,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:C,maxVaryings:O,maxFragmentUniforms:D,maxSamples:F,samples:P}}function sA(o){const t=this;let i=null,r=0,l=!1,f=!1;const d=new gs,h=new ct,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){const T=v.length!==0||_||r!==0||l;return l=_,r=v.length,T},this.beginShadows=function(){f=!0,x(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(v,_){i=x(v,_,0)},this.setState=function(v,_,T){const R=v.clippingPlanes,U=v.clipIntersection,M=v.clipShadows,y=o.get(v);if(!l||R===null||R.length===0||f&&!M)f?x(null):g();else{const C=f?0:r,O=C*4;let D=y.clippingState||null;m.value=D,D=x(R,_,O,T);for(let F=0;F!==O;++F)D[F]=i[F];y.clippingState=D,this.numIntersection=U?this.numPlanes:0,this.numPlanes+=C}};function g(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function x(v,_,T,R){const U=v!==null?v.length:0;let M=null;if(U!==0){if(M=m.value,R!==!0||M===null){const y=T+U*4,C=_.matrixWorldInverse;h.getNormalMatrix(C),(M===null||M.length<y)&&(M=new Float32Array(y));for(let O=0,D=T;O!==U;++O,D+=4)d.copy(v[O]).applyMatrix4(C,h),d.normal.toArray(M,D),M[D+3]=d.constant}m.value=M,m.needsUpdate=!0}return t.numPlanes=U,t.numIntersection=0,M}}class Yp extends la{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const r={width:t,height:t,depth:1},l=[r,r,r,r,r,r];this.texture=new Bx(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Tl(5,5,5),f=new Qs({name:"CubemapFromEquirect",uniforms:oo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ai,blending:no});f.uniforms.tEquirect.value=i;const d=new Xi(l,f),h=i.minFilter;return i.minFilter===_s&&(i.minFilter=ii),new Ap(1,10,this).update(t,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(t,i=!0,r=!0,l=!0){const f=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(i,r,l);t.setRenderTarget(f)}}const z_=256,rA=3,oA=20,Yx=256,jx=16,lA=3,cA=new se,uA=new Lt;class Cu{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ap(1,10,null),this._boxMesh=new Xi(new Tl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,l=100,f={}){const{size:d=256,position:h=cA}=f,m=this._renderer;this._setSize(d);const g=this._allocateTarget(),x=this._getSourceTarget(!0);i>0&&(x.texture.mipmapsAutoUpdate=!1);const v=m.autoClear,_=m.autoClearColor,T=m.autoClearDepth,R=m.autoClearStencil,U=t.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,U===null&&(t.background=m.getClearColor(uA));const M=new Ap(r,l,x);return M.position.copy(h),M.update(m,t),m.autoClear=v,m.autoClearColor=_,m.autoClearDepth=T,m.autoClearStencil=R,t.background=U,i>0&&(x.texture.mipmapsAutoUpdate=!0,this._blur(g,i)),this._applyPMREM(g),g}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=V_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=G_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(z_,LE(t))}_fromTexture(t,i){t.mapping===ao||t.mapping===vl?this._setSize(t.image.length===0?z_:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const r=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(r),r}_allocateTarget(){const t=this._cubeSize,i=H_(t,!1,!1),r=Math.log2(t)-rA;for(let l=0;l<=r;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=H_(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,r){const l=this._boxMesh,f=this._cubeCamera;l.material=r,f.renderTarget=t,f.activeMipmapLevel=i;const d=t.width>>i;t.viewport.set(0,0,d,d),f.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===ao||t.mapping===vl?(this._cubemapMaterial===null&&(this._cubemapMaterial=V_()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=G_()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fA(),this._integrationMaterial=dA());const i=this._cubeSize,r=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/jx);for(let d=0;d<=r;d++){const h=Cu.lodToRoughness(d,r);if(d>r-lA)f.roughness.value=h,this._renderCube(t,d,this._integrationMaterial);else{const m=h>0?Math.log2(i)+.5*Math.log2(6/(Yx*Math.pow(h,4)))+.5:0;l.roughness.value=h,l.lodBias.value=m,this._renderCube(t,d,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=hA());const r=this._blurMaterial,l=r.uniforms,f=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=f.texture,this._renderCube(t,0,r),l.envMap.value=t.texture,this._renderCube(f,0,r)}}function H_(o,t,i){return new Yp(o,{minFilter:_s,generateMipmaps:t,type:fa,colorSpace:bu,depthBuffer:i})}function bl(o,t,i){return new Qs({name:o,uniforms:t,vertexShader:vt.cube_vert,fragmentShader:i,side:ai,blending:no,depthTest:!1,depthWrite:!1})}function fA(){return bl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yx}u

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
	`)}function dA(){return bl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jx}},`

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
	`)}function hA(){return bl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oA}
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
	`)}function G_(){return bl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function V_(){return bl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function pA(o){let t=new WeakMap,i=new WeakMap,r=null;function l(_,T=!1){return _==null?null:T?d(_):f(_)}function f(_){if(_&&_.isTexture){const T=_.mapping;if(T===uh||T===fh)if(t.has(_)){const R=t.get(_).texture;return h(R,_.mapping)}else{const R=_.image;if(R&&R.height>0){const U=new Yp(R.height);return U.fromEquirectangularTexture(o,_),t.set(_,U),_.addEventListener("dispose",g),h(U.texture,_.mapping)}else return null}}return _}function d(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const T=_.mapping,R=T===uh||T===fh,U=T===ao||T===vl;if(R||U){let M=i.get(_);const y=M!==void 0?M.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==y)return r===null&&(r=new Cu(o)),M=R?r.fromEquirectangular(_,M):r.fromCubemap(_,M),M.texture.pmremVersion=_.pmremVersion,i.set(_,M),M.texture;if(M!==void 0)return M.texture;{const C=_.image;return R&&C&&C.height>0||U&&C&&m(C)?(r===null&&(r=new Cu(o)),M=R?r.fromEquirectangular(_):r.fromCubemap(_),M.texture.pmremVersion=_.pmremVersion,i.set(_,M),_.addEventListener("dispose",x),M.texture):null}}}return _}function h(_,T){return T===uh?_.mapping=ao:T===fh&&(_.mapping=vl),_}function m(_){let T=0;const R=6;for(let U=0;U<R;U++)_[U]!==void 0&&T++;return T===R}function g(_){const T=_.target;T.removeEventListener("dispose",g);const R=t.get(T);R!==void 0&&(t.delete(T),R.dispose())}function x(_){const T=_.target;T.removeEventListener("dispose",x);const R=i.get(T);R!==void 0&&(i.delete(T),R.dispose())}function v(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:l,dispose:v}}function mA(o){const t={};function i(r){if(t[r]!==void 0)return t[r];const l=o.getExtension(r);return t[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Mu("WebGLRenderer: "+r+" extension not supported."),l}}}function gA(o,t,i,r){const l={},f=new WeakMap,d=new FinalizationRegistry(R=>delete l[R]);function h(R){m(R.target)}function m(R){R.index!==null&&t.remove(R.index);for(const M in R.attributes)t.remove(R.attributes[M]);R.removeEventListener("dispose",h),delete l[R.id],d.unregister(R);const U=f.get(R);U&&(t.remove(U),f.delete(R)),r.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0&&delete R._maxInstanceCount,i.memory.geometries--}function g(R,U){return l[U.id]!==void 0||(U.addEventListener("dispose",h),l[U.id]=new WeakRef(U),d.register(U,U.id,U),i.memory.geometries++),U}function x(R){const U=R.attributes;for(const M in U)t.update(U[M],o.ARRAY_BUFFER)}function v(R){const U=R.index,M=R.attributes.position;let y=0;if(M===void 0)return;const C=U!==null?U.array.length:M.array.length/3-1,O=M.count>=65535?Fx:Ix,D=new O(Math.ceil(C/3)*6,1),F=D.array;if(U!==null){const S=U.array;y=U.version;for(let w=0,W=0;w<C;w+=3){const B=S[w+0],G=S[w+1],K=S[w+2];F[W++]=B,F[W++]=G,F[W++]=G,F[W++]=K,F[W++]=K,F[W++]=B}}else{y=M.version;for(let S=0,w=0;S<C;S+=3){const W=S+0,B=S+1,G=S+2;F[w++]=W,F[w++]=B,F[w++]=B,F[w++]=G,F[w++]=G,F[w++]=W}}D.version=y;const P=f.get(R);P&&t.remove(P),f.set(R,D)}function _(R){const U=f.get(R);if(U){const M=R.index;M!==null&&U.version<M.version&&v(R)}else v(R);return f.get(R)}function T(){for(const R in l){const U=l[R].deref();U!==void 0&&m(U)}}return{get:g,update:x,getWireframeAttribute:_,dispose:T}}function vA(o,t,i){let r;function l(v){r=v}let f,d;function h(v){f=v.type,d=v.bytesPerElement}function m(v,_){o.drawElements(r,_,f,v*d),i.update(_,r,1)}function g(v,_,T){T!==0&&(o.drawElementsInstanced(r,_,f,v*d,T),i.update(_,r,T))}function x(v,_,T){if(T===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,_,0,f,v,0,T);let U=0;for(let M=0;M<T;M++)U+=_[M];i.update(U,r,1)}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=g,this.renderMultiDraw=x}function _A(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:Ft("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:r}}function xA(o,t,i){const r=new WeakMap,l=new on;function f(d,h,m){const g=d.morphTargetInfluences,x=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=x!==void 0?x.length:0;let _=r.get(h);if(_===void 0||_.count!==v){let B=function(){w.dispose(),r.delete(h),h.removeEventListener("dispose",B)};var T=B;_!==void 0&&_.texture.dispose();const R=h.morphAttributes.position!==void 0,U=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],C=h.morphAttributes.normal||[],O=h.morphAttributes.color||[];let D=0;R===!0&&(D=1),U===!0&&(D=2),M===!0&&(D=3);let F=h.attributes.position.count*D,P=1;F>t.maxTextureSize&&(P=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);const S=new Float32Array(F*P*4*v),w=new Ux(S,F,P,v);w.type=ra,w.needsUpdate=!0;const W=D*4;for(let G=0;G<v;G++){const K=y[G],de=C[G],X=O[G],le=F*P*4*G;for(let j=0;j<K.count;j++){const q=j*W;R===!0&&(l.fromBufferAttribute(K,j),S[le+q+0]=l.x,S[le+q+1]=l.y,S[le+q+2]=l.z,S[le+q+3]=0),U===!0&&(l.fromBufferAttribute(de,j),S[le+q+4]=l.x,S[le+q+5]=l.y,S[le+q+6]=l.z,S[le+q+7]=0),M===!0&&(l.fromBufferAttribute(X,j),S[le+q+8]=l.x,S[le+q+9]=l.y,S[le+q+10]=l.z,S[le+q+11]=X.itemSize===4?l.w:1)}}_={count:v,texture:w,size:new Et(F,P)},r.set(h,_),h.addEventListener("dispose",B)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let R=0;for(let M=0;M<g.length;M++)R+=g[M];const U=h.morphTargetsRelative?1:1-R;m.getUniforms().setValue(o,"morphTargetBaseInfluence",U),m.getUniforms().setValue(o,"morphTargetInfluences",g)}m.getUniforms().setValue(o,"morphTargetsTexture",_.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:f}}function SA(o,t,i,r,l){let f=new WeakMap;function d(g){const x=l.render.frame,v=g.geometry,_=t.get(g,v);if(f.get(_)!==x&&(t.update(_),f.set(_,x)),g.isInstancedMesh&&(g.hasEventListener("dispose",m)===!1&&g.addEventListener("dispose",m),f.get(g)!==x&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),f.set(g,x))),g.isSkinnedMesh){const T=g.skeleton;f.get(T)!==x&&(T.update(),f.set(T,x))}return _}function h(){f=new WeakMap}function m(g){const x=g.target;x.removeEventListener("dispose",m),r.releaseStatesOfObject(x),i.remove(x.instanceMatrix),x.instanceColor!==null&&i.remove(x.instanceColor)}return{update:d,dispose:h}}const MA={[px]:"LINEAR_TONE_MAPPING",[mx]:"REINHARD_TONE_MAPPING",[gx]:"CINEON_TONE_MAPPING",[vx]:"ACES_FILMIC_TONE_MAPPING",[xx]:"AGX_TONE_MAPPING",[Sx]:"NEUTRAL_TONE_MAPPING",[_x]:"CUSTOM_TONE_MAPPING"};function yA(o,t,i,r,l,f){const d=new la(t,i,{type:o,depthBuffer:l,stencilBuffer:f,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,m=null,g=null;const x=new Wi;x.setAttribute("position",new mn([-1,3,0,-1,-1,0,3,-1,0],3)),x.setAttribute("uv",new mn([0,2,0,0,2,0],2));const v=new uT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new Xi(x,v),T=new Xx(-1,1,1,-1,0,1);let R=null,U=null,M=!1,y,C=null,O=[],D=!1;this.setSize=function(F,P){d.setSize(F,P),h!==null&&h.setSize(F,P),m!==null&&m.setSize(F,P);for(let S=0;S<O.length;S++){const w=O[S];w.setSize&&w.setSize(F,P)}},this.setEffects=function(F){O=F,D=O.length>0&&O[0].isRenderPass===!0;const P=d.width,S=d.height;O.length>0&&h===null&&(h=new la(P,S,{type:fa,depthBuffer:!1,stencilBuffer:!1}),m=new la(P,S,{type:fa,depthBuffer:!1,stencilBuffer:!1}));const w=l===!0&&O.some(W=>W.needsDepthTexture===!0);w!==(d.depthTexture!==null)&&(w===!0&&g===null&&(g=new ro(P,S),f===!0&&(g.format=xs,g.type=so)),d.dispose(),d.depthTexture=w?g:null,d.resolveDepthBuffer=w,d.storeMultisampledDepthBuffer=w);for(let W=0;W<O.length;W++){const B=O[W];B.setSize&&B.setSize(P,S),w&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(g)}},this.begin=function(F,P){if(M||F.toneMapping===Oa&&O.length===0)return!1;if(C=P,P!==null){const S=P.width,w=P.height;(d.width!==S||d.height!==w)&&this.setSize(S,w)}return D===!1&&F.setRenderTarget(d),y=F.toneMapping,F.toneMapping=Oa,!0},this.hasRenderPass=function(){return D},this.end=function(F,P){F.toneMapping=y,M=!0;let S=d,w=h;for(let W=0;W<O.length;W++){const B=O[W];B.enabled!==!1&&(B.render(F,w,S,P),B.needsSwap!==!1&&(S=w,w=w===h?m:h))}if(R!==F.outputColorSpace||U!==F.toneMapping){R=F.outputColorSpace,U=F.toneMapping,v.defines={},Rt.getTransfer(R)===Wt&&(v.defines.SRGB_TRANSFER="");const W=MA[U];W&&(v.defines[W]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=S.texture,F.setRenderTarget(C),F.render(_,T),C=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),m!==null&&m.dispose(),x.dispose(),v.dispose()}}const Zx=new Kn,Kx=new ro(1,1),Qx=new zx(1),Jx=new Ux,$x=new HE,eS=new Bx,k_=[],X_=[],W_=new Float32Array(16),q_=new Float32Array(9),Y_=new Float32Array(4);function co(o,t,i){const r=o[0];if(r<=0||r>0)return o;const l=t*i;let f=k_[l];if(f===void 0&&(f=new Float32Array(l),k_[l]=f),t!==0){r.toArray(f,0);for(let d=1,h=0;d!==t;++d)h+=i,o[d].toArray(f,h)}return f}function En(o,t){if(o.length!==t.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==t[i])return!1;return!0}function Tn(o,t){for(let i=0,r=t.length;i<r;i++)o[i]=t[i]}function Lu(o,t){let i=X_[t];i===void 0&&(i=new Int32Array(t),X_[t]=i);for(let r=0;r!==t;++r)i[r]=o.allocateTextureUnit();return i}function EA(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function TA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(En(i,t))return;o.uniform2fv(this.addr,t),Tn(i,t)}}function bA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(En(i,t))return;o.uniform3fv(this.addr,t),Tn(i,t)}}function AA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(En(i,t))return;o.uniform4fv(this.addr,t),Tn(i,t)}}function RA(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(En(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),Tn(i,t)}else{if(En(i,r))return;Y_.set(r),o.uniformMatrix2fv(this.addr,!1,Y_),Tn(i,r)}}function CA(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(En(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),Tn(i,t)}else{if(En(i,r))return;q_.set(r),o.uniformMatrix3fv(this.addr,!1,q_),Tn(i,r)}}function wA(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(En(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),Tn(i,t)}else{if(En(i,r))return;W_.set(r),o.uniformMatrix4fv(this.addr,!1,W_),Tn(i,r)}}function NA(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function DA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(En(i,t))return;o.uniform2iv(this.addr,t),Tn(i,t)}}function LA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(En(i,t))return;o.uniform3iv(this.addr,t),Tn(i,t)}}function UA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(En(i,t))return;o.uniform4iv(this.addr,t),Tn(i,t)}}function OA(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function PA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(En(i,t))return;o.uniform2uiv(this.addr,t),Tn(i,t)}}function IA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(En(i,t))return;o.uniform3uiv(this.addr,t),Tn(i,t)}}function FA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(En(i,t))return;o.uniform4uiv(this.addr,t),Tn(i,t)}}function Uu(o){return o.version===0&&(o.compareFunction=Dx,o.needsUpdate=!0),o}function BA(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?f=Uu(Kx):f=Zx,i.setTexture2D(t||f,l)}function zA(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(t||$x,l)}function HA(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=Uu(Qx):f=eS,i.setTextureCube(t||f,l)}function GA(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(t||Jx,l)}function VA(o){switch(o){case 5126:return EA;case 35664:return TA;case 35665:return bA;case 35666:return AA;case 35674:return RA;case 35675:return CA;case 35676:return wA;case 5124:case 35670:return NA;case 35667:case 35671:return DA;case 35668:case 35672:return LA;case 35669:case 35673:return UA;case 5125:return OA;case 36294:return PA;case 36295:return IA;case 36296:return FA;case 35678:case 36198:case 36298:case 36306:case 35682:return BA;case 35679:case 36299:case 36307:return zA;case 35680:case 36300:case 36308:case 36293:return HA;case 36289:case 36303:case 36311:case 36292:return GA}}function kA(o,t){o.uniform1fv(this.addr,t)}function XA(o,t){const i=co(t,this.size,2);o.uniform2fv(this.addr,i)}function WA(o,t){const i=co(t,this.size,3);o.uniform3fv(this.addr,i)}function qA(o,t){const i=co(t,this.size,4);o.uniform4fv(this.addr,i)}function YA(o,t){const i=co(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function jA(o,t){const i=co(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function ZA(o,t){const i=co(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function KA(o,t){o.uniform1iv(this.addr,t)}function QA(o,t){o.uniform2iv(this.addr,t)}function JA(o,t){o.uniform3iv(this.addr,t)}function $A(o,t){o.uniform4iv(this.addr,t)}function eR(o,t){o.uniform1uiv(this.addr,t)}function tR(o,t){o.uniform2uiv(this.addr,t)}function nR(o,t){o.uniform3uiv(this.addr,t)}function iR(o,t){o.uniform4uiv(this.addr,t)}function aR(o,t,i){const r=this.cache,l=t.length,f=Lu(i,l);En(r,f)||(o.uniform1iv(this.addr,f),Tn(r,f));let d;this.type===o.SAMPLER_2D_SHADOW?d=Uu(Kx):d=Zx;for(let h=0;h!==l;++h)i.setTexture2D(t[h]||d,f[h])}function sR(o,t,i){const r=this.cache,l=t.length,f=Lu(i,l);En(r,f)||(o.uniform1iv(this.addr,f),Tn(r,f));for(let d=0;d!==l;++d)i.setTexture3D(t[d]||$x,f[d])}function rR(o,t,i){const r=this.cache,l=t.length,f=Lu(i,l);En(r,f)||(o.uniform1iv(this.addr,f),Tn(r,f));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=Uu(Qx):d=eS;for(let h=0;h!==l;++h)i.setTextureCube(t[h]||d,f[h])}function oR(o,t,i){const r=this.cache,l=t.length,f=Lu(i,l);En(r,f)||(o.uniform1iv(this.addr,f),Tn(r,f));for(let d=0;d!==l;++d)i.setTexture2DArray(t[d]||Jx,f[d])}function lR(o){switch(o){case 5126:return kA;case 35664:return XA;case 35665:return WA;case 35666:return qA;case 35674:return YA;case 35675:return jA;case 35676:return ZA;case 5124:case 35670:return KA;case 35667:case 35671:return QA;case 35668:case 35672:return JA;case 35669:case 35673:return $A;case 5125:return eR;case 36294:return tR;case 36295:return nR;case 36296:return iR;case 35678:case 36198:case 36298:case 36306:case 35682:return aR;case 35679:case 36299:case 36307:return sR;case 35680:case 36300:case 36308:case 36293:return rR;case 36289:case 36303:case 36311:case 36292:return oR}}class cR{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.setValue=VA(i.type)}}class uR{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=lR(i.type)}}class fR{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,r){const l=this.seq;for(let f=0,d=l.length;f!==d;++f){const h=l[f];h.setValue(t,i[h.id],r)}}}const Fh=/(\w+)(\])?(\[|\.)?/g;function j_(o,t){o.seq.push(t),o.map[t.id]=t}function dR(o,t,i){const r=o.name,l=r.length;for(Fh.lastIndex=0;;){const f=Fh.exec(r),d=Fh.lastIndex;let h=f[1];const m=f[2]==="]",g=f[3];if(m&&(h=h|0),g===void 0||g==="["&&d+2===l){j_(i,g===void 0?new cR(h,o,t):new uR(h,o,t));break}else{let v=i.map[h];v===void 0&&(v=new fR(h),j_(i,v)),i=v}}}class yu{constructor(t,i){this.seq=[],this.map={};const r=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let d=0;d<r;++d){const h=t.getActiveUniform(i,d),m=t.getUniformLocation(i,h.name);dR(h,m,this)}const l=[],f=[];for(const d of this.seq)d.type===t.SAMPLER_2D_SHADOW||d.type===t.SAMPLER_CUBE_SHADOW||d.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(d):f.push(d);l.length>0&&(this.seq=l.concat(f))}setValue(t,i,r,l){const f=this.map[i];f!==void 0&&f.setValue(t,r,l)}setOptional(t,i,r){const l=i[r];l!==void 0&&this.setValue(t,r,l)}static upload(t,i,r,l){for(let f=0,d=i.length;f!==d;++f){const h=i[f],m=r[h.id];m.needsUpdate!==!1&&h.setValue(t,m.value,l)}}static seqWithValue(t,i){const r=[];for(let l=0,f=t.length;l!==f;++l){const d=t[l];d.id in i&&r.push(d)}return r}}function Z_(o,t,i){const r=o.createShader(t);return o.shaderSource(r,i),o.compileShader(r),r}const hR=37297;let pR=0;function mR(o,t){const i=o.split(`
`),r=[],l=Math.max(t-6,0),f=Math.min(t+6,i.length);for(let d=l;d<f;d++){const h=d+1;r.push(`${h===t?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}const K_=new ct;function gR(o){Rt._getMatrix(K_,Rt.workingColorSpace,o);const t=`mat3( ${K_.elements.map(i=>i.toFixed(4))} )`;switch(Rt.getTransfer(o)){case Au:return[t,"LinearTransferOETF"];case Wt:return[t,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Q_(o,t,i){const r=o.getShaderParameter(t,o.COMPILE_STATUS),f=(o.getShaderInfoLog(t)||"").trim();if(r&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+mR(o.getShaderSource(t),h)}else return f}function vR(o,t){const i=gR(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const _R={[px]:"Linear",[mx]:"Reinhard",[gx]:"Cineon",[vx]:"ACESFilmic",[xx]:"AgX",[Sx]:"Neutral",[_x]:"Custom"};function xR(o,t){const i=_R[t];return i===void 0?(ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const pu=new se;function SR(){Rt.getLuminanceCoefficients(pu);const o=pu.x.toFixed(4),t=pu.y.toFixed(4),i=pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pl).join(`
`)}function yR(o){const t=[];for(const i in o){const r=o[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function ER(o,t){const i={},r=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const f=o.getActiveAttrib(t,l),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(t,d),locationSize:h}}return i}function pl(o){return o!==""}function J_(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $_(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const TR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rp(o){return o.replace(TR,bR)}function bR(o,t){const i=vt[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Rp(i)}const AR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ex(o){return o.replace(AR,RR)}function RR(o,t,i,r){let l="";for(let f=parseInt(t);f<parseInt(i);f++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function tx(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const CR={[gu]:"SHADOWMAP_TYPE_PCF",[dl]:"SHADOWMAP_TYPE_VSM"};function wR(o){return CR[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const NR={[vl]:"ENVMAP_MODE_REFRACTION"};function DR(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":NR[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const LR={[hx]:"ENVMAP_BLENDING_MULTIPLY",[mE]:"ENVMAP_BLENDING_MIX",[gE]:"ENVMAP_BLENDING_ADD"};function UR(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":LR[o.combine]||"ENVMAP_BLENDING_NONE"}function OR(o,t,i,r){const l=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=wR(i),g=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",x=DR(i),v=UR(i),_=MR(i),T=yR(f),R=l.createProgram();let U,M,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(U=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(pl).join(`
`),U.length>0&&(U+=`
`),M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(pl).join(`
`),M.length>0&&(M+=`
`)):(U=[tx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+x:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pl).join(`
`),M=[tx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+x:"",i.envMap?"#define "+v:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Oa?"#define TONE_MAPPING":"",i.toneMapping!==Oa?vt.tonemapping_pars_fragment:"",i.toneMapping!==Oa?xR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,vR("linearToOutputTexel",i.outputColorSpace),SR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(pl).join(`
`)),d=Rp(d),d=J_(d,i),d=$_(d,i),h=Rp(h),h=J_(h,i),h=$_(h,i),d=ex(d),h=ex(h),i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,U=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+U,M=["#define varying in",i.glslVersion===p_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===p_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const C=y+U+d,O=y+M+h,D=Z_(l,l.VERTEX_SHADER,C),F=Z_(l,l.FRAGMENT_SHADER,O);l.attachShader(R,D),l.attachShader(R,F),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function P(B){if(o.debug.checkShaderErrors){const G=l.getProgramInfoLog(R)||"",K=l.getShaderInfoLog(D)||"",de=l.getShaderInfoLog(F)||"",X=G.trim(),le=K.trim(),j=de.trim();let q=!0,$=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(q=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,R,D,F);else{const te=Q_(l,D,"vertex"),ue=Q_(l,F,"fragment");Ft("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+X+`
`+te+`
`+ue)}else X!==""?ot("WebGLProgram: Program Info Log:",X):(le===""||j==="")&&($=!1);$&&(B.diagnostics={runnable:q,programLog:X,vertexShader:{log:le,prefix:U},fragmentShader:{log:j,prefix:M}})}l.deleteShader(D),l.deleteShader(F),S=new yu(l,R),w=ER(l,R)}let S;this.getUniforms=function(){return S===void 0&&P(this),S};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let W=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=l.getProgramParameter(R,hR)),W},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=pR++,this.cacheKey=t,this.usedTimes=1,this.program=R,this.vertexShader=D,this.fragmentShader=F,this}let PR=0;class IR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,r){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(r)===!1&&(l.add(r),r.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let r=i.get(t);return r===void 0&&(r=new Set,i.set(t,r)),r}_getShaderStage(t){const i=this.shaderCache;let r=i.get(t);return r===void 0&&(r=new FR(t),i.set(t,r)),r}}class FR{constructor(t){this.id=PR++,this.code=t,this.usedTimes=0}}function BR(o){return o===Ks||o===Eu||o===Tu}function zR(o,t,i,r,l,f){const d=new Ox,h=new IR,m=new Set,g=[],x=new Map,v=r.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(S){return m.add(S),S===0?"uv":`uv${S}`}function R(S,w,W,B,G,K){const de=B.fog,X=G.geometry,le=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?B.environment:null,j=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,q=t.get(S.envMap||le,j),$=_[S.type];let te=r.precision;S.precision!==null&&(te=r.getMaxPrecision(S.precision),te!==S.precision&&ot("WebGLProgram.getParameters:",S.precision,"not supported, using",te,"instead."));const ue=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Se=ue!==void 0?ue.length:0;let ke=0;X.morphAttributes.position!==void 0&&(ke=1),X.morphAttributes.normal!==void 0&&(ke=2),X.morphAttributes.color!==void 0&&(ke=3);let et,L,ee,Me;if($){const ze=sa[$];et=ze.vertexShader,L=ze.fragmentShader}else{et=S.vertexShader,L=S.fragmentShader;const ze=h.getVertexShaderStage(S),Ot=h.getFragmentShaderStage(S);h.update(S,ze,Ot),ee=ze.id,Me=Ot.id}const Ee=o.getRenderTarget(),Te=o.state.buffers.depth.getReversed(),He=G.isInstancedMesh===!0,tt=G.isBatchedMesh===!0,ye=!!S.map,Ge=!!S.matcap,St=!!q,gt=St&&q.isPMREMTexture===!0,$t=!!S.aoMap,Bt=!!S.lightMap,Ut=!!S.bumpMap&&S.wireframe===!1,nt=!!S.normalMap,dn=!!S.displacementMap,en=!!S.emissiveMap,hn=!!S.metalnessMap,Nn=!!S.roughnessMap,Dn=S.anisotropy>0,Y=S.clearcoat>0,Hn=S.diffuseRoughness>0,Ht=S.dispersion>0,qt=S.retroreflectivity>0,Ie=S.iridescence>0,Yt=S.sheen>0,Je=S.transmission>0,st=Dn&&!!S.anisotropyMap,I=Y&&!!S.clearcoatMap,b=Y&&!!S.clearcoatNormalMap,ie=Y&&!!S.clearcoatRoughnessMap,Ae=Hn&&!!S.diffuseRoughnessMap,xe=Ie&&!!S.iridescenceMap,Ne=Ie&&!!S.iridescenceThicknessMap,Oe=Yt&&!!S.sheenColorMap,he=Yt&&!!S.sheenRoughnessMap,ge=!!S.specularMap,De=!!S.specularColorMap,H=!!S.specularIntensityMap,me=Je&&!!S.transmissionMap,pe=Je&&!!S.thicknessMap,Le=!!S.gradientMap,Re=!!S.alphaMap,Ue=S.alphaTest>0,Ke=!!S.alphaHash,$e=!!S.extensions;let be=Oa;S.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(be=o.toneMapping);const We=gt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,ut={shaderID:$,shaderType:S.type,shaderName:S.name,vertexShader:et,fragmentShader:L,defines:S.defines,customVertexShaderID:ee,customFragmentShaderID:Me,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:te,batching:tt,batchingColor:tt&&G._colorsTexture!==null,instancing:He,instancingColor:He&&G.instanceColor!==null,instancingMorph:He&&G.morphTexture!==null,outputColorSpace:Ee===null?o.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:ye,matcap:Ge,envMap:St,envMapMode:St&&q.mapping,envMapPMREM:gt,envMapMaxLod:gt?We.length-1:null,envMapSize:gt?We[0].width:null,aoMap:$t,lightMap:Bt,bumpMap:Ut,normalMap:nt,displacementMap:dn,emissiveMap:en,normalMapObjectSpace:nt&&S.normalMapType===xE,normalMapTangentSpace:nt&&S.normalMapType===Tp,packedNormalMap:nt&&S.normalMapType===Tp&&BR(S.normalMap.format),metalnessMap:hn,roughnessMap:Nn,anisotropy:Dn,anisotropyMap:st,clearcoat:Y,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:ie,diffuseRoughness:Hn,diffuseRoughnessMap:Ae,dispersion:Ht,retroreflection:qt,iridescence:Ie,iridescenceMap:xe,iridescenceThicknessMap:Ne,sheen:Yt,sheenColorMap:Oe,sheenRoughnessMap:he,specularMap:ge,specularColorMap:De,specularIntensityMap:H,transmission:Je,transmissionMap:me,thicknessMap:pe,gradientMap:Le,opaque:S.transparent===!1&&S.blending===ml&&S.alphaToCoverage===!1,alphaMap:Re,alphaTest:Ue,alphaHash:Ke,combine:S.combine,mapUv:ye&&T(S.map.channel),aoMapUv:$t&&T(S.aoMap.channel),lightMapUv:Bt&&T(S.lightMap.channel),bumpMapUv:Ut&&T(S.bumpMap.channel),normalMapUv:nt&&T(S.normalMap.channel),displacementMapUv:dn&&T(S.displacementMap.channel),emissiveMapUv:en&&T(S.emissiveMap.channel),metalnessMapUv:hn&&T(S.metalnessMap.channel),roughnessMapUv:Nn&&T(S.roughnessMap.channel),anisotropyMapUv:st&&T(S.anisotropyMap.channel),clearcoatMapUv:I&&T(S.clearcoatMap.channel),clearcoatNormalMapUv:b&&T(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&T(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&T(S.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&T(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&T(S.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&T(S.sheenColorMap.channel),sheenRoughnessMapUv:he&&T(S.sheenRoughnessMap.channel),specularMapUv:ge&&T(S.specularMap.channel),specularColorMapUv:De&&T(S.specularColorMap.channel),specularIntensityMapUv:H&&T(S.specularIntensityMap.channel),transmissionMapUv:me&&T(S.transmissionMap.channel),thicknessMapUv:pe&&T(S.thicknessMap.channel),alphaMapUv:Re&&T(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(nt||Dn),vertexNormals:!!X.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!X.attributes.uv&&(ye||Re),fog:!!de,useFog:S.fog===!0,fogExp2:!!de&&de.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||X.attributes.normal===void 0&&nt===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Te,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:ke,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:K.filter(ze=>ze.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:S.dithering,shadowMapEnabled:o.shadowMap.enabled&&W.length>0,shadowMapType:o.shadowMap.type,toneMapping:be,decodeVideoTexture:ye&&S.map.isVideoTexture===!0&&Rt.getTransfer(S.map.colorSpace)===Wt,decodeVideoTextureEmissive:en&&S.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(S.emissiveMap.colorSpace)===Wt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===La,flipSided:S.side===ai,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:$e&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&S.extensions.multiDraw===!0||tt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ut.vertexUv1s=m.has(1),ut.vertexUv2s=m.has(2),ut.vertexUv3s=m.has(3),m.clear(),ut}function U(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const W in S.defines)w.push(W),w.push(S.defines[W]);return S.isRawShaderMaterial===!1&&(M(w,S),y(w,S),w.push(o.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function M(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapPMREM),S.push(w.envMapMaxLod),S.push(w.envMapSize),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.diffuseRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.numSunLights),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numSunLightShadows),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.numLightProbeGrids),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function y(S,w){d.disableAll(),w.instancing&&d.enable(0),w.instancingColor&&d.enable(1),w.instancingMorph&&d.enable(2),w.matcap&&d.enable(3),w.envMap&&d.enable(4),w.normalMapObjectSpace&&d.enable(5),w.normalMapTangentSpace&&d.enable(6),w.clearcoat&&d.enable(7),w.iridescence&&d.enable(8),w.alphaTest&&d.enable(9),w.vertexColors&&d.enable(10),w.vertexAlphas&&d.enable(11),w.vertexUv1s&&d.enable(12),w.vertexUv2s&&d.enable(13),w.vertexUv3s&&d.enable(14),w.vertexTangents&&d.enable(15),w.anisotropy&&d.enable(16),w.alphaHash&&d.enable(17),w.batching&&d.enable(18),w.dispersion&&d.enable(19),w.retroreflection&&d.enable(24),w.diffuseRoughness&&d.enable(25),w.batchingColor&&d.enable(20),w.gradientMap&&d.enable(21),w.packedNormalMap&&d.enable(22),w.vertexNormals&&d.enable(23),S.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reversedDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),w.numLightProbeGrids>0&&d.enable(22),w.hasPositionAttribute&&d.enable(23),S.push(d.mask)}function C(S){const w=_[S.type];let W;if(w){const B=sa[w];W=oT.clone(B.uniforms)}else W=S.uniforms;return W}function O(S,w){let W=x.get(w);return W!==void 0?++W.usedTimes:(W=new OR(o,w,S,l),g.push(W),x.set(w,W)),W}function D(S){if(--S.usedTimes===0){const w=g.indexOf(S);g[w]=g[g.length-1],g.pop(),x.delete(S.cacheKey),S.destroy()}}function F(S){h.remove(S)}function P(){h.dispose()}return{getParameters:R,getProgramCacheKey:U,getUniforms:C,acquireProgram:O,releaseProgram:D,releaseShaderCache:F,programs:g,dispose:P}}function HR(){let o=new WeakMap;function t(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function r(d){o.delete(d)}function l(d,h,m){o.get(d)[h]=m}function f(){o=new WeakMap}return{has:t,get:i,remove:r,update:l,dispose:f}}function GR(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function nx(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function ix(){const o=[];let t=0;const i=[],r=[],l=[];function f(){t=0,i.length=0,r.length=0,l.length=0}function d(_){let T=0;return _.isInstancedMesh&&(T+=2),_.isSkinnedMesh&&(T+=1),T}function h(_,T,R,U,M,y){let C=o[t];return C===void 0?(C={id:_.id,object:_,geometry:T,material:R,materialVariant:d(_),groupOrder:U,renderOrder:_.renderOrder,z:M,group:y},o[t]=C):(C.id=_.id,C.object=_,C.geometry=T,C.material=R,C.materialVariant=d(_),C.groupOrder=U,C.renderOrder=_.renderOrder,C.z=M,C.group=y),t++,C}function m(_,T,R,U,M,y,C){C.reversedDepth===!0&&(M=-M);const O=h(_,T,R,U,M,y);R.transmission>0?r.push(O):R.transparent===!0?l.push(O):i.push(O)}function g(_,T,R,U,M,y){const C=h(_,T,R,U,M,y);R.transmission>0?r.unshift(C):R.transparent===!0?l.unshift(C):i.unshift(C)}function x(_,T){i.length>1&&i.sort(_||GR),r.length>1&&r.sort(T||nx),l.length>1&&l.sort(T||nx)}function v(){for(let _=t,T=o.length;_<T;_++){const R=o[_];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:i,transmissive:r,transparent:l,init:f,push:m,unshift:g,finish:v,sort:x}}function VR(){let o=new WeakMap;function t(r,l){const f=o.get(r);let d;return f===void 0?(d=new ix,o.set(r,[d])):l>=f.length?(d=new ix,f.push(d)):d=f[l],d}function i(){o=new WeakMap}return{get:t,dispose:i}}function kR(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new se,color:new Lt};break;case"SpotLight":i={position:new se,direction:new se,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new se,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new se,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":i={color:new Lt,position:new se,halfWidth:new se,halfHeight:new se};break}return o[t.id]=i,i}}}function XR(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let WR=0;function qR(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function YR(o){const t=new kR,i=XR(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new se);const l=new se,f=new ln,d=new ln;function h(g){let x=0,v=0,_=0;for(let K=0;K<9;K++)r.probe[K].set(0,0,0);let T=0,R=0,U=0,M=0,y=0,C=0,O=0,D=0,F=0,P=0,S=0,w=0,W=0,B=0;g.sort(qR);for(let K=0,de=g.length;K<de;K++){const X=g[K],le=X.color,j=X.intensity,q=X.distance;let $=null;if(X.shadow&&X.shadow.map&&(X.shadow.map.texture.format===Ks?$=X.shadow.map.texture:$=X.shadow.map.depthTexture||X.shadow.map.texture),X.isAmbientLight)x+=le.r*j,v+=le.g*j,_+=le.b*j;else if(X.isLightProbe){for(let te=0;te<9;te++)r.probe[te].addScaledVector(X.sh.coefficients[te],j);B++}else if(X.isSunLight){const te=t.get(X);if(te.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const ue=X.shadow,Se=i.get(X);Se.shadowIntensity=ue.intensity,Se.shadowBias=ue.bias,Se.shadowNormalBias=ue.normalBias,Se.shadowRadius=ue.radius,Se.shadowMapSize.copy(ue.mapSize).multiply(ue.getFrameExtents()),r.sunShadow[R]=Se,r.sunShadowMap[R]=$;const ke=ue.getViewportCount();for(let et=0;et<ke;et++)r.sunShadowMatrix[U+et]=ue.getMatrix(et),r.sunShadowCascade[U+et]=ue._cascadeData[et];U+=ke,R++}r.sun[T]=te,T++}else if(X.isDirectionalLight){const te=t.get(X);if(te.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const ue=X.shadow,Se=i.get(X);Se.shadowIntensity=ue.intensity,Se.shadowBias=ue.bias,Se.shadowNormalBias=ue.normalBias,Se.shadowRadius=ue.radius,Se.shadowMapSize=ue.mapSize,r.directionalShadow[M]=Se,r.directionalShadowMap[M]=$,r.directionalShadowMatrix[M]=X.shadow.matrix,F++}r.directional[M]=te,M++}else if(X.isSpotLight){const te=t.get(X);te.position.setFromMatrixPosition(X.matrixWorld),te.color.copy(le).multiplyScalar(j),te.distance=q,te.coneCos=Math.cos(X.angle),te.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),te.decay=X.decay,r.spot[C]=te;const ue=X.shadow;if(X.map&&(r.spotLightMap[w]=X.map,w++,ue.updateMatrices(X),X.castShadow&&W++),r.spotLightMatrix[C]=ue.matrix,X.castShadow){const Se=i.get(X);Se.shadowIntensity=ue.intensity,Se.shadowBias=ue.bias,Se.shadowNormalBias=ue.normalBias,Se.shadowRadius=ue.radius,Se.shadowMapSize=ue.mapSize,r.spotShadow[C]=Se,r.spotShadowMap[C]=$,S++}C++}else if(X.isRectAreaLight){const te=t.get(X);te.color.copy(le).multiplyScalar(j),te.halfWidth.set(X.width*.5,0,0),te.halfHeight.set(0,X.height*.5,0),r.rectArea[O]=te,O++}else if(X.isPointLight){const te=t.get(X);if(te.color.copy(X.color).multiplyScalar(X.intensity),te.distance=X.distance,te.decay=X.decay,X.castShadow){const ue=X.shadow,Se=i.get(X);Se.shadowIntensity=ue.intensity,Se.shadowBias=ue.bias,Se.shadowNormalBias=ue.normalBias,Se.shadowRadius=ue.radius,Se.shadowMapSize=ue.mapSize,Se.shadowCameraNear=ue.camera.near,Se.shadowCameraFar=ue.camera.far,r.pointShadow[y]=Se,r.pointShadowMap[y]=$,r.pointShadowMatrix[y]=X.shadow.matrix,P++}r.point[y]=te,y++}else if(X.isHemisphereLight){const te=t.get(X);te.skyColor.copy(X.color).multiplyScalar(j),te.groundColor.copy(X.groundColor).multiplyScalar(j),r.hemi[D]=te,D++}}O>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ve.LTC_FLOAT_1,r.rectAreaLTC2=Ve.LTC_FLOAT_2):(r.rectAreaLTC1=Ve.LTC_HALF_1,r.rectAreaLTC2=Ve.LTC_HALF_2)),r.ambient[0]=x,r.ambient[1]=v,r.ambient[2]=_;const G=r.hash;(G.sunLength!==T||G.directionalLength!==M||G.pointLength!==y||G.spotLength!==C||G.rectAreaLength!==O||G.hemiLength!==D||G.numSunShadows!==R||G.numDirectionalShadows!==F||G.numPointShadows!==P||G.numSpotShadows!==S||G.numSpotMaps!==w||G.numLightProbes!==B)&&(r.sun.length=T,r.directional.length=M,r.spot.length=C,r.rectArea.length=O,r.point.length=y,r.hemi.length=D,r.sunShadow.length=R,r.sunShadowMap.length=R,r.sunShadowMatrix.length=U,r.sunShadowCascade.length=U,r.directionalShadow.length=F,r.directionalShadowMap.length=F,r.directionalShadowMatrix.length=F,r.pointShadow.length=P,r.pointShadowMap.length=P,r.pointShadowMatrix.length=P,r.spotShadow.length=S,r.spotShadowMap.length=S,r.spotLightMatrix.length=S+w-W,r.spotLightMap.length=w,r.numSpotLightShadowsWithMaps=W,r.numLightProbes=B,G.sunLength=T,G.directionalLength=M,G.pointLength=y,G.spotLength=C,G.rectAreaLength=O,G.hemiLength=D,G.numSunShadows=R,G.numDirectionalShadows=F,G.numPointShadows=P,G.numSpotShadows=S,G.numSpotMaps=w,G.numLightProbes=B,r.version=WR++)}function m(g,x){let v=0,_=0,T=0,R=0,U=0,M=0;const y=x.matrixWorldInverse;for(let C=0,O=g.length;C<O;C++){const D=g[C];if(D.isSunLight){const F=r.sun[v];F.direction.setFromMatrixPosition(D.matrixWorld),F.direction.transformDirection(y),v++}else if(D.isDirectionalLight){const F=r.directional[_];F.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),F.direction.sub(l),F.direction.transformDirection(y),_++}else if(D.isSpotLight){const F=r.spot[R];F.position.setFromMatrixPosition(D.matrixWorld),F.position.applyMatrix4(y),F.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),F.direction.sub(l),F.direction.transformDirection(y),R++}else if(D.isRectAreaLight){const F=r.rectArea[U];F.position.setFromMatrixPosition(D.matrixWorld),F.position.applyMatrix4(y),d.identity(),f.copy(D.matrixWorld),f.premultiply(y),d.extractRotation(f),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),F.halfWidth.applyMatrix4(d),F.halfHeight.applyMatrix4(d),U++}else if(D.isPointLight){const F=r.point[T];F.position.setFromMatrixPosition(D.matrixWorld),F.position.applyMatrix4(y),T++}else if(D.isHemisphereLight){const F=r.hemi[M];F.direction.setFromMatrixPosition(D.matrixWorld),F.direction.transformDirection(y),M++}}}return{setup:h,setupView:m,state:r}}function ax(o){const t=new YR(o),i=[],r=[],l=[];function f(v){x.camera=v,i.length=0,r.length=0,l.length=0}function d(v){v.isLightProbeGrid?l.push(v):i.push(v)}function h(v){r.push(v)}function m(){t.setup(i),l.sort((v,_)=>v.priority-_.priority||v.id-_.id)}function g(v){t.setupView(i,v)}const x={lightsArray:i,shadowsArray:r,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:x,setupLights:m,setupLightsView:g,pushLight:d,pushShadow:h}}function jR(o){let t=new WeakMap;function i(l,f=0){const d=t.get(l);let h;return d===void 0?(h=new ax(o),t.set(l,[h])):f>=d.length?(h=new ax(o),d.push(h)):h=d[f],h}function r(){t=new WeakMap}return{get:i,dispose:r}}const ZR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KR=`uniform sampler2D shadow_pass;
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
}`,QR=[new se(1,0,0),new se(-1,0,0),new se(0,1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1)],JR=[new se(0,-1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1),new se(0,-1,0),new se(0,-1,0)],sx=new ln,fl=new se,Bh=new se;function $R(o,t,i){let r=new Sl;const l=new Et,f=new Et,d=new on,h=new fT,m=new dT,g={},x=i.maxTextureSize,v={[Zs]:ai,[ai]:Zs,[La]:La},_=new Qs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:ZR,fragmentShader:KR}),T=_.clone();T.defines.HORIZONTAL_PASS=1;const R=new Wi;R.setAttribute("position",new js(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const U=new Xi(R,_),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gu;let y=this.type;this.render=function(P,S,w){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||P.length===0)return;this.type===Ky&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gu);const W=o.getRenderTarget(),B=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),K=o.state;K.setBlending(no),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const de=y!==this.type;de&&S.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(le=>le.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,le=P.length;X<le;X++){const j=P[X],q=j.shadow;if(q===void 0){ot("WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;l.copy(q.mapSize);const $=q.getFrameExtents();l.multiply($),f.copy(q.mapSize),(l.x>x||l.y>x)&&(l.x>x&&(f.x=Math.floor(x/$.x),l.x=f.x*$.x,q.mapSize.x=f.x),l.y>x&&(f.y=Math.floor(x/$.y),l.y=f.y*$.y,q.mapSize.y=f.y));const te=o.state.buffers.depth.getReversed();if(q.camera._reversedDepth=te,q.map===null||de===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===dl){if(j.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new la(l.x,l.y,{format:Ks,type:fa,minFilter:ii,magFilter:ii,generateMipmaps:!1}),q.map.texture.name=j.name+".shadowMap",q.map.depthTexture=new ro(l.x,l.y,ra),q.map.depthTexture.name=j.name+".shadowMapDepth",q.map.depthTexture.format=Ss,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=zn,q.map.depthTexture.magFilter=zn}else j.isPointLight?(q.map=new Yp(l.x),q.map.depthTexture=new zx(l.x,ua)):(q.map=new la(l.x,l.y),q.map.depthTexture=new ro(l.x,l.y,ua)),q.map.depthTexture.name=j.name+".shadowMap",q.map.depthTexture.format=Ss,this.type===gu?(q.map.depthTexture.compareFunction=te?Nx:wx,q.map.depthTexture.minFilter=ii,q.map.depthTexture.magFilter=ii):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=zn,q.map.depthTexture.magFilter=zn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==l.x||q.map.height!==l.y)&&q.map.setSize(l.x,l.y);const ue=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();j.isPointLight!==!0&&q.updateMatrices(j,w);const Se=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:w.layers;for(let ke=0;ke<ue;ke++){const et=q.getCamera(ke);if(j.isPointLight){const L=q.camera,ee=q.matrix,Me=j.distance||L.far;Me!==L.far&&(L.far=Me,L.updateProjectionMatrix()),fl.setFromMatrixPosition(j.matrixWorld),L.position.copy(fl),Bh.copy(L.position),Bh.add(QR[ke]),L.up.copy(JR[ke]),L.lookAt(Bh),L.updateMatrixWorld(),ee.makeTranslation(-fl.x,-fl.y,-fl.z),sx.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),q._frustum.setFromProjectionMatrix(sx,L.coordinateSystem,L.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)o.setRenderTarget(q.map,ke),o.clear();else{ke===0&&(o.setRenderTarget(q.map),o.clear());const L=q.getViewport(ke);d.set(f.x*L.x,f.y*L.y,f.x*L.z,f.y*L.w),K.viewport(d)}r=q.getFrustum(ke),D(S,w,et,j,Se,this.type)}q.isPointLightShadow!==!0&&this.type===dl&&C(q,w),q.needsUpdate=!1}y=this.type,M.needsUpdate=!1,o.setRenderTarget(W,B,G)};function C(P,S){const w=t.update(U);_.defines.VSM_SAMPLES!==P.blurSamples&&(_.defines.VSM_SAMPLES=P.blurSamples,T.defines.VSM_SAMPLES=P.blurSamples,_.needsUpdate=!0,T.needsUpdate=!0),P.mapPass===null?P.mapPass=new la(l.x,l.y,{format:Ks,type:fa}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),_.uniforms.shadow_pass.value=P.map.depthTexture,_.uniforms.resolution.value.set(P.map.width,P.map.height),_.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(S,null,w,_,U,null),T.uniforms.shadow_pass.value=P.mapPass.texture,T.uniforms.resolution.value.set(P.map.width,P.map.height),T.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(S,null,w,T,U,null)}function O(P,S,w,W){let B=null;const G=w.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(G!==void 0)B=G;else if(B=w.isPointLight===!0?m:h,o.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const K=B.uuid,de=S.uuid;let X=g[K];X===void 0&&(X={},g[K]=X);let le=X[de];le===void 0&&(le=B.clone(),X[de]=le,S.addEventListener("dispose",F)),B=le}if(B.visible=S.visible,B.wireframe=S.wireframe,W===dl?B.side=S.shadowSide!==null?S.shadowSide:S.side:B.side=S.shadowSide!==null?S.shadowSide:v[S.side],B.alphaMap=S.alphaMap,B.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,B.map=S.map,B.clipShadows=S.clipShadows,B.clippingPlanes=S.clippingPlanes,B.clipIntersection=S.clipIntersection,B.displacementMap=S.displacementMap,B.displacementScale=S.displacementScale,B.displacementBias=S.displacementBias,B.wireframeLinewidth=S.wireframeLinewidth,B.linewidth=S.linewidth,w.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const K=o.properties.get(B);K.light=w}return B}function D(P,S,w,W,B,G){if(P.visible===!1)return;if(P.layers.test(B)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&G===dl)&&(!P.frustumCulled||P.intersectsFrustum(r))){P.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,P.matrixWorld);const X=t.update(P),le=P.material;if(Array.isArray(le)){const j=X.groups;for(let q=0,$=j.length;q<$;q++){const te=j[q],ue=le[te.materialIndex];if(ue&&ue.visible){const Se=O(P,ue,W,G);P.onBeforeShadow(o,P,S,w,X,Se,te),o.renderBufferDirect(w,null,X,Se,P,te),P.onAfterShadow(o,P,S,w,X,Se,te)}}}else if(le.visible){const j=O(P,le,W,G);P.onBeforeShadow(o,P,S,w,X,j,null),o.renderBufferDirect(w,null,X,j,P,null),P.onAfterShadow(o,P,S,w,X,j,null)}}const de=P.children;for(let X=0,le=de.length;X<le;X++)D(de[X],S,w,W,B,G)}function F(P){P.target.removeEventListener("dispose",F);for(const w in g){const W=g[w],B=P.target.uuid;B in W&&(W[B].dispose(),delete W[B])}}}function eC(o,t){function i(){let H=!1;const me=new on;let pe=null;const Le=new on(0,0,0,0);return{setMask:function(Re){pe!==Re&&!H&&(o.colorMask(Re,Re,Re,Re),pe=Re)},setLocked:function(Re){H=Re},setClear:function(Re,Ue,Ke,$e,be){be===!0&&(Re*=$e,Ue*=$e,Ke*=$e),me.set(Re,Ue,Ke,$e),Le.equals(me)===!1&&(o.clearColor(Re,Ue,Ke,$e),Le.copy(me))},reset:function(){H=!1,pe=null,Le.set(-1,0,0,0)}}}function r(){let H=!1,me=!1,pe=null,Le=null,Re=null;return{setReversed:function(Ue){if(me!==Ue){const Ke=t.get("EXT_clip_control");Ue?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),me=Ue;const $e=Re;Re=null,this.setClear($e)}},getReversed:function(){return me},setTest:function(Ue){Ue?Te(o.DEPTH_TEST):He(o.DEPTH_TEST)},setMask:function(Ue){pe!==Ue&&!H&&(o.depthMask(Ue),pe=Ue)},setFunc:function(Ue){if(me&&(Ue=NE[Ue]),Le!==Ue){switch(Ue){case zh:o.depthFunc(o.NEVER);break;case Hh:o.depthFunc(o.ALWAYS);break;case Gh:o.depthFunc(o.LESS);break;case gl:o.depthFunc(o.LEQUAL);break;case Vh:o.depthFunc(o.EQUAL);break;case kh:o.depthFunc(o.GEQUAL);break;case Xh:o.depthFunc(o.GREATER);break;case Wh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Le=Ue}},setLocked:function(Ue){H=Ue},setClear:function(Ue){Re!==Ue&&(Re=Ue,me&&(Ue=1-Ue),o.clearDepth(Ue))},reset:function(){H=!1,pe=null,Le=null,Re=null,me=!1}}}function l(){let H=!1,me=null,pe=null,Le=null,Re=null,Ue=null,Ke=null,$e=null,be=null;return{setTest:function(We){H||(We?Te(o.STENCIL_TEST):He(o.STENCIL_TEST))},setMask:function(We){me!==We&&!H&&(o.stencilMask(We),me=We)},setFunc:function(We,ut,ze){(pe!==We||Le!==ut||Re!==ze)&&(o.stencilFunc(We,ut,ze),pe=We,Le=ut,Re=ze)},setOp:function(We,ut,ze){(Ue!==We||Ke!==ut||$e!==ze)&&(o.stencilOp(We,ut,ze),Ue=We,Ke=ut,$e=ze)},setLocked:function(We){H=We},setClear:function(We){be!==We&&(o.clearStencil(We),be=We)},reset:function(){H=!1,me=null,pe=null,Le=null,Re=null,Ue=null,Ke=null,$e=null,be=null}}}const f=new i,d=new r,h=new l;let m={};const g=new WeakMap;let x={},v={},_={},T=new WeakMap,R=[],U=null,M=!1,y=null,C=null,O=null,D=null,F=null,P=null,S=null,w=new Lt(0,0,0),W=0,B=!1,G=null,K=null,de=null,X=null,le=null;const j=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,$=0;const te=o.getParameter(o.VERSION);te.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(te)[1]),q=$>=1):te.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),q=$>=2);let ue=null,Se={};const ke=o.getParameter(o.SCISSOR_BOX),et=o.getParameter(o.VIEWPORT),L=new on().fromArray(ke),ee=new on().fromArray(et);function Me(H,me,pe,Le){const Re=new Uint8Array(4),Ue=o.createTexture();o.bindTexture(H,Ue),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Ke=0;Ke<pe;Ke++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(me,0,o.RGBA,1,1,Le,0,o.RGBA,o.UNSIGNED_BYTE,Re):o.texImage2D(me+Ke,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Re);return Ue}const Ee={};Ee[o.TEXTURE_2D]=Me(o.TEXTURE_2D,o.TEXTURE_2D,1),Ee[o.TEXTURE_CUBE_MAP]=Me(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[o.TEXTURE_2D_ARRAY]=Me(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Ee[o.TEXTURE_3D]=Me(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),Te(o.DEPTH_TEST),d.setFunc(gl),Ut(!1),nt(u_),Te(o.CULL_FACE),$t(no);function Te(H){x[H]!==!0&&(o.enable(H),x[H]=!0)}function He(H){x[H]!==!1&&(o.disable(H),x[H]=!1)}function tt(H,me){return _[H]!==me?(o.bindFramebuffer(H,me),_[H]=me,H===o.DRAW_FRAMEBUFFER&&(_[o.FRAMEBUFFER]=me),H===o.FRAMEBUFFER&&(_[o.DRAW_FRAMEBUFFER]=me),!0):!1}function ye(H,me){let pe=R,Le=!1;if(H){pe=T.get(me),pe===void 0&&(pe=[],T.set(me,pe));const Re=H.textures;if(pe.length!==Re.length||pe[0]!==o.COLOR_ATTACHMENT0){for(let Ue=0,Ke=Re.length;Ue<Ke;Ue++)pe[Ue]=o.COLOR_ATTACHMENT0+Ue;pe.length=Re.length,Le=!0}}else pe[0]!==o.BACK&&(pe[0]=o.BACK,Le=!0);Le&&o.drawBuffers(pe)}function Ge(H){return U!==H?(o.useProgram(H),U=H,!0):!1}const St={[to]:o.FUNC_ADD,[Jy]:o.FUNC_SUBTRACT,[$y]:o.FUNC_REVERSE_SUBTRACT};St[eE]=o.MIN,St[tE]=o.MAX;const gt={[nE]:o.ZERO,[iE]:o.ONE,[aE]:o.SRC_COLOR,[fx]:o.SRC_ALPHA,[uE]:o.SRC_ALPHA_SATURATE,[lE]:o.DST_COLOR,[rE]:o.DST_ALPHA,[sE]:o.ONE_MINUS_SRC_COLOR,[dx]:o.ONE_MINUS_SRC_ALPHA,[cE]:o.ONE_MINUS_DST_COLOR,[oE]:o.ONE_MINUS_DST_ALPHA,[fE]:o.CONSTANT_COLOR,[dE]:o.ONE_MINUS_CONSTANT_COLOR,[hE]:o.CONSTANT_ALPHA,[pE]:o.ONE_MINUS_CONSTANT_ALPHA};function $t(H,me,pe,Le,Re,Ue,Ke,$e,be,We){if(H===no){M===!0&&(He(o.BLEND),M=!1);return}if(M===!1&&(Te(o.BLEND),M=!0),H!==Qy){if(H!==y||We!==B){if((C!==to||F!==to)&&(o.blendEquation(o.FUNC_ADD),C=to,F=to),We)switch(H){case ml:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case f_:o.blendFunc(o.ONE,o.ONE);break;case d_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case h_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Ft("WebGLState: Invalid blending: ",H);break}else switch(H){case ml:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case f_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case d_:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case h_:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",H);break}O=null,D=null,P=null,S=null,w.set(0,0,0),W=0,y=H,B=We}return}Re=Re||me,Ue=Ue||pe,Ke=Ke||Le,(me!==C||Re!==F)&&(o.blendEquationSeparate(St[me],St[Re]),C=me,F=Re),(pe!==O||Le!==D||Ue!==P||Ke!==S)&&(o.blendFuncSeparate(gt[pe],gt[Le],gt[Ue],gt[Ke]),O=pe,D=Le,P=Ue,S=Ke),($e.equals(w)===!1||be!==W)&&(o.blendColor($e.r,$e.g,$e.b,be),w.copy($e),W=be),y=H,B=!1}function Bt(H,me){H.side===La?He(o.CULL_FACE):Te(o.CULL_FACE);let pe=H.side===ai;me&&(pe=!pe),Ut(pe),H.blending===ml&&H.transparent===!1?$t(no):$t(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),d.setFunc(H.depthFunc),d.setTest(H.depthTest),d.setMask(H.depthWrite),f.setMask(H.colorWrite);const Le=H.stencilWrite;h.setTest(Le),Le&&(h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),en(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Te(o.SAMPLE_ALPHA_TO_COVERAGE):He(o.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(H){G!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),G=H)}function nt(H){H!==jy?(Te(o.CULL_FACE),H!==K&&(H===u_?o.cullFace(o.BACK):H===Zy?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):He(o.CULL_FACE),K=H}function dn(H){H!==de&&(q&&o.lineWidth(H),de=H)}function en(H,me,pe){H?(Te(o.POLYGON_OFFSET_FILL),(X!==me||le!==pe)&&(X=me,le=pe,d.getReversed()&&(me=-me,pe=-pe),o.polygonOffset(me,pe))):He(o.POLYGON_OFFSET_FILL)}function hn(H){H?Te(o.SCISSOR_TEST):He(o.SCISSOR_TEST)}function Nn(H){H===void 0&&(H=o.TEXTURE0+j-1),ue!==H&&(o.activeTexture(H),ue=H)}function Dn(H,me,pe){pe===void 0&&(ue===null?pe=o.TEXTURE0+j-1:pe=ue);let Le=Se[pe];Le===void 0&&(Le={type:void 0,texture:void 0},Se[pe]=Le),(Le.type!==H||Le.texture!==me)&&(ue!==pe&&(o.activeTexture(pe),ue=pe),o.bindTexture(H,me||Ee[H]),Le.type=H,Le.texture=me)}function Y(){const H=Se[ue];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Hn(){try{o.compressedTexImage2D(...arguments)}catch(H){Ft("WebGLState:",H)}}function Ht(){try{o.compressedTexImage3D(...arguments)}catch(H){Ft("WebGLState:",H)}}function qt(){try{o.texSubImage2D(...arguments)}catch(H){Ft("WebGLState:",H)}}function Ie(){try{o.texSubImage3D(...arguments)}catch(H){Ft("WebGLState:",H)}}function Yt(){try{o.compressedTexSubImage2D(...arguments)}catch(H){Ft("WebGLState:",H)}}function Je(){try{o.compressedTexSubImage3D(...arguments)}catch(H){Ft("WebGLState:",H)}}function st(){try{o.texStorage2D(...arguments)}catch(H){Ft("WebGLState:",H)}}function I(){try{o.texStorage3D(...arguments)}catch(H){Ft("WebGLState:",H)}}function b(){try{o.texImage2D(...arguments)}catch(H){Ft("WebGLState:",H)}}function ie(){try{o.texImage3D(...arguments)}catch(H){Ft("WebGLState:",H)}}function Ae(H){return v[H]!==void 0?v[H]:o.getParameter(H)}function xe(H,me){v[H]!==me&&(o.pixelStorei(H,me),v[H]=me)}function Ne(H){L.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),L.copy(H))}function Oe(H){ee.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),ee.copy(H))}function he(H,me){let pe=g.get(me);pe===void 0&&(pe=new WeakMap,g.set(me,pe));let Le=pe.get(H);Le===void 0&&(Le=o.getUniformBlockIndex(me,H.name),o.uniformBlockBinding(me,Le,Le),pe.set(H,Le))}function ge(H,me,pe){const Re=g.get(me).get(H);m[Re]!==pe&&(o.bindBufferBase(o.UNIFORM_BUFFER,Re,pe),m[Re]=pe)}function De(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),x={},v={},ue=null,Se={},_={},m={},T=new WeakMap,R=[],U=null,M=!1,y=null,C=null,O=null,D=null,F=null,P=null,S=null,w=new Lt(0,0,0),W=0,B=!1,G=null,K=null,de=null,X=null,le=null,L.set(0,0,o.canvas.width,o.canvas.height),ee.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:Te,disable:He,bindFramebuffer:tt,drawBuffers:ye,useProgram:Ge,setBlending:$t,setMaterial:Bt,setFlipSided:Ut,setCullFace:nt,setLineWidth:dn,setPolygonOffset:en,setScissorTest:hn,activeTexture:Nn,bindTexture:Dn,unbindTexture:Y,compressedTexImage2D:Hn,compressedTexImage3D:Ht,texImage2D:b,texImage3D:ie,pixelStorei:xe,getParameter:Ae,updateUBOMapping:he,uniformBlockBinding:ge,texStorage2D:st,texStorage3D:I,texSubImage2D:qt,texSubImage3D:Ie,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Je,scissor:Ne,viewport:Oe,reset:De}}function tC(o,t,i,r,l,f,d){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Et,x=new WeakMap,v=new Set;let _;const T=new WeakMap,R=new Set,U=new FinalizationRegistry(I=>R.delete(I));let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(I,b){return M?new OffscreenCanvas(I,b):Ru("canvas")}function C(I,b,ie){let Ae=1;const xe=st(I);if((xe.width>ie||xe.height>ie)&&(Ae=ie/Math.max(xe.width,xe.height)),Ae<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Ne=Math.floor(Ae*xe.width),Oe=Math.floor(Ae*xe.height);_===void 0&&(_=y(Ne,Oe));const he=b?y(Ne,Oe):_;return he.width=Ne,he.height=Oe,he.getContext("2d").drawImage(I,0,0,Ne,Oe),ot("WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+Ne+"x"+Oe+")."),he}else return"data"in I&&ot("WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),I;return I}function O(I){return I.generateMipmaps}function D(I){o.generateMipmap(I)}function F(I){return I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?o.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(I,b,ie,Ae,xe,Ne=!1){if(I!==null){if(o[I]!==void 0)return o[I];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Oe;Ae&&(Oe=t.get("EXT_texture_norm16"),Oe||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=b;if(b===o.RED&&(ie===o.FLOAT&&(he=o.R32F),ie===o.HALF_FLOAT&&(he=o.R16F),ie===o.UNSIGNED_BYTE&&(he=o.R8),ie===o.UNSIGNED_SHORT&&Oe&&(he=Oe.R16_EXT),ie===o.SHORT&&Oe&&(he=Oe.R16_SNORM_EXT)),b===o.RED_INTEGER&&(ie===o.UNSIGNED_BYTE&&(he=o.R8UI),ie===o.UNSIGNED_SHORT&&(he=o.R16UI),ie===o.UNSIGNED_INT&&(he=o.R32UI),ie===o.BYTE&&(he=o.R8I),ie===o.SHORT&&(he=o.R16I),ie===o.INT&&(he=o.R32I)),b===o.RG&&(ie===o.FLOAT&&(he=o.RG32F),ie===o.HALF_FLOAT&&(he=o.RG16F),ie===o.UNSIGNED_BYTE&&(he=o.RG8),ie===o.UNSIGNED_SHORT&&Oe&&(he=Oe.RG16_EXT),ie===o.SHORT&&Oe&&(he=Oe.RG16_SNORM_EXT)),b===o.RG_INTEGER&&(ie===o.UNSIGNED_BYTE&&(he=o.RG8UI),ie===o.UNSIGNED_SHORT&&(he=o.RG16UI),ie===o.UNSIGNED_INT&&(he=o.RG32UI),ie===o.BYTE&&(he=o.RG8I),ie===o.SHORT&&(he=o.RG16I),ie===o.INT&&(he=o.RG32I)),b===o.RGB_INTEGER&&(ie===o.UNSIGNED_BYTE&&(he=o.RGB8UI),ie===o.UNSIGNED_SHORT&&(he=o.RGB16UI),ie===o.UNSIGNED_INT&&(he=o.RGB32UI),ie===o.BYTE&&(he=o.RGB8I),ie===o.SHORT&&(he=o.RGB16I),ie===o.INT&&(he=o.RGB32I)),b===o.RGBA_INTEGER&&(ie===o.UNSIGNED_BYTE&&(he=o.RGBA8UI),ie===o.UNSIGNED_SHORT&&(he=o.RGBA16UI),ie===o.UNSIGNED_INT&&(he=o.RGBA32UI),ie===o.BYTE&&(he=o.RGBA8I),ie===o.SHORT&&(he=o.RGBA16I),ie===o.INT&&(he=o.RGBA32I)),b===o.RGB&&(ie===o.UNSIGNED_SHORT&&Oe&&(he=Oe.RGB16_EXT),ie===o.SHORT&&Oe&&(he=Oe.RGB16_SNORM_EXT),ie===o.UNSIGNED_INT_5_9_9_9_REV&&(he=o.RGB9_E5),ie===o.UNSIGNED_INT_10F_11F_11F_REV&&(he=o.R11F_G11F_B10F)),b===o.RGBA){const ge=Ne?Au:Rt.getTransfer(xe);ie===o.FLOAT&&(he=o.RGBA32F),ie===o.HALF_FLOAT&&(he=o.RGBA16F),ie===o.UNSIGNED_BYTE&&(he=ge===Wt?o.SRGB8_ALPHA8:o.RGBA8),ie===o.UNSIGNED_SHORT&&Oe&&(he=Oe.RGBA16_EXT),ie===o.SHORT&&Oe&&(he=Oe.RGBA16_SNORM_EXT),ie===o.UNSIGNED_SHORT_4_4_4_4&&(he=o.RGBA4),ie===o.UNSIGNED_SHORT_5_5_5_1&&(he=o.RGB5_A1)}return(he===o.R16F||he===o.R32F||he===o.RG16F||he===o.RG32F||he===o.RGBA16F||he===o.RGBA32F)&&t.get("EXT_color_buffer_float"),he}function S(I,b){let ie;return I?b===null||b===ua||b===so?ie=o.DEPTH24_STENCIL8:b===ra?ie=o.DEPTH32F_STENCIL8:b===_l&&(ie=o.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ua||b===so?ie=o.DEPTH_COMPONENT24:b===ra?ie=o.DEPTH_COMPONENT32F:b===_l&&(ie=o.DEPTH_COMPONENT16),ie}function w(I,b){return O(I)===!0||I.isFramebufferTexture&&I.minFilter!==zn&&I.minFilter!==ii?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function W(I){const b=new WeakRef(I);r.get(I).__ref=b,R.add(b),U.register(I,b,b)}function B(I){const b=r.get(I).__ref;b!==void 0&&(R.delete(b),U.unregister(b))}function G(I){de(I.target)}function K(I){X(I.target)}function de(I){I.removeEventListener("dispose",G),B(I),j(I),I.isVideoTexture&&x.delete(I),I.isHTMLTexture&&v.delete(I)}function X(I){I.removeEventListener("dispose",K),B(I),$(I)}function le(){for(const I of R){const b=I.deref();b!==void 0&&(b.isRenderTarget===!0?X(b):de(b))}R.clear(),v.clear()}function j(I){const b=r.get(I);if(b.__webglInit===void 0)return;const ie=I.source,Ae=T.get(ie);if(Ae){const xe=Ae[b.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&q(I),Object.keys(Ae).length===0&&T.delete(ie)}r.remove(I)}function q(I){const b=r.get(I);o.deleteTexture(b.__webglTexture);const ie=I.source,Ae=T.get(ie);delete Ae[b.__cacheKey],d.memory.textures--}function $(I){const b=r.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();const ie=I.depthTexture;if(ie&&ie.renderTarget===I&&de(ie),I.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(b.__webglFramebuffer[xe]))for(let Ne=0;Ne<b.__webglFramebuffer[xe].length;Ne++)o.deleteFramebuffer(b.__webglFramebuffer[xe][Ne]);else o.deleteFramebuffer(b.__webglFramebuffer[xe]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[xe])}else{if(Array.isArray(b.__webglFramebuffer))for(let xe=0;xe<b.__webglFramebuffer.length;xe++)o.deleteFramebuffer(b.__webglFramebuffer[xe]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let xe=0;xe<b.__webglColorRenderbuffer.length;xe++)b.__webglColorRenderbuffer[xe]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[xe]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const Ae=I.textures;for(let xe=0,Ne=Ae.length;xe<Ne;xe++){const Oe=r.get(Ae[xe]);Oe.__webglTexture&&(o.deleteTexture(Oe.__webglTexture),d.memory.textures--),r.remove(Ae[xe])}r.remove(I)}let te=0;function ue(){te=0}function Se(){return te}function ke(I){te=I}function et(){const I=te;return I>=l.maxTextures&&ot("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+l.maxTextures),te+=1,I}function L(I){const b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function ee(I,b){const ie=r.get(I);if(I.isVideoTexture&&Yt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&ie.__version!==I.version){const Ae=I.image;if(Ae===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(ie,I,b);return}}else I.isExternalTexture&&(ie.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,ie.__webglTexture,o.TEXTURE0+b)}function Me(I,b){const ie=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ie.__version!==I.version){Bt(ie,I,b);return}else I.isExternalTexture&&(ie.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,ie.__webglTexture,o.TEXTURE0+b)}function Ee(I,b){const ie=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ie.__version!==I.version){Bt(ie,I,b);return}i.bindTexture(o.TEXTURE_3D,ie.__webglTexture,o.TEXTURE0+b)}function Te(I,b){const ie=r.get(I);if(I.version>0&&ie.__version!==I.version){Ut(ie,I,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ie.__webglTexture,o.TEXTURE0+b)}const He={[qh]:o.REPEAT,[Ua]:o.CLAMP_TO_EDGE,[Yh]:o.MIRRORED_REPEAT},tt={[zn]:o.NEAREST,[vE]:o.NEAREST_MIPMAP_NEAREST,[qc]:o.NEAREST_MIPMAP_LINEAR,[ii]:o.LINEAR,[dh]:o.LINEAR_MIPMAP_NEAREST,[_s]:o.LINEAR_MIPMAP_LINEAR},ye={[ME]:o.NEVER,[Dx]:o.ALWAYS,[yE]:o.LESS,[wx]:o.LEQUAL,[EE]:o.EQUAL,[Nx]:o.GEQUAL,[TE]:o.GREATER,[bE]:o.NOTEQUAL};function Ge(I,b){if(b.type===ra&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ii||b.magFilter===dh||b.magFilter===qc||b.magFilter===_s||b.minFilter===ii||b.minFilter===dh||b.minFilter===qc||b.minFilter===_s)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(I,o.TEXTURE_WRAP_S,He[b.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,He[b.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,He[b.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,tt[b.magFilter]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,tt[b.minFilter]),b.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,ye[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===zn||b.minFilter!==qc&&b.minFilter!==_s||b.type===ra&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const ie=t.get("EXT_texture_filter_anisotropic");o.texParameterf(I,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function St(I,b){let ie=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",G),W(b));const Ae=b.source;let xe=T.get(Ae);xe===void 0&&(xe={},T.set(Ae,xe));const Ne=L(b);if(Ne!==I.__cacheKey){xe[Ne]===void 0&&(xe[Ne]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,ie=!0),xe[Ne].usedTimes++;const Oe=xe[I.__cacheKey];Oe!==void 0&&(xe[I.__cacheKey].usedTimes--,Oe.usedTimes===0&&q(b)),I.__cacheKey=Ne,I.__webglTexture=xe[Ne].texture}return ie}function gt(I,b,ie){return Math.floor(Math.floor(I/ie)/b)}function $t(I,b,ie,Ae){const Ne=I.updateRanges;if(Ne.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,b.width,b.height,ie,Ae,b.data);else{Ne.sort((H,me)=>H.start-me.start);let Oe=0;for(let H=1;H<Ne.length;H++){const me=Ne[Oe],pe=Ne[H],Le=me.start+me.count,Re=gt(pe.start,b.width,4),Ue=gt(me.start,b.width,4);pe.start<=Le+1&&Re===Ue&&gt(pe.start+pe.count-1,b.width,4)===Re?me.count=Math.max(me.count,pe.start+pe.count-me.start):(++Oe,Ne[Oe]=pe)}Ne.length=Oe+1;const he=i.getParameter(o.UNPACK_ROW_LENGTH),ge=i.getParameter(o.UNPACK_SKIP_PIXELS),De=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,b.width);for(let H=0,me=Ne.length;H<me;H++){const pe=Ne[H],Le=Math.floor(pe.start/4),Re=Math.ceil(pe.count/4),Ue=Le%b.width,Ke=Math.floor(Le/b.width),$e=Re,be=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(o.UNPACK_SKIP_ROWS,Ke),i.texSubImage2D(o.TEXTURE_2D,0,Ue,Ke,$e,be,ie,Ae,b.data)}I.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,he),i.pixelStorei(o.UNPACK_SKIP_PIXELS,ge),i.pixelStorei(o.UNPACK_SKIP_ROWS,De)}}function Bt(I,b,ie){let Ae=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Ae=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Ae=o.TEXTURE_3D);const xe=St(I,b),Ne=b.source;i.bindTexture(Ae,I.__webglTexture,o.TEXTURE0+ie);const Oe=r.get(Ne);if(Ne.version!==Oe.__version||xe===!0){if(i.activeTexture(o.TEXTURE0+ie),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const be=Rt.getPrimaries(Rt.workingColorSpace),We=b.colorSpace===vs?null:Rt.getPrimaries(b.colorSpace),ut=b.colorSpace===vs||be===We?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}i.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment);let ge=C(b.image,!1,l.maxTextureSize);ge=Je(b,ge);const De=f.convert(b.format,b.colorSpace),H=f.convert(b.type);let me=P(b.internalFormat,De,H,b.normalized,b.colorSpace,b.isVideoTexture);Ge(Ae,b);let pe;const Le=b.mipmaps,Re=b.isVideoTexture!==!0,Ue=Oe.__version===void 0||xe===!0,Ke=Ne.dataReady,$e=w(b,ge);if(b.isDepthTexture)me=S(b.format===xs,b.type),Ue&&(Re?i.texStorage2D(o.TEXTURE_2D,1,me,ge.width,ge.height):i.texImage2D(o.TEXTURE_2D,0,me,ge.width,ge.height,0,De,H,null));else if(b.isDataTexture)if(Le.length>0){Re&&Ue&&i.texStorage2D(o.TEXTURE_2D,$e,me,Le[0].width,Le[0].height);for(let be=0,We=Le.length;be<We;be++)pe=Le[be],Re?Ke&&i.texSubImage2D(o.TEXTURE_2D,be,0,0,pe.width,pe.height,De,H,pe.data):i.texImage2D(o.TEXTURE_2D,be,me,pe.width,pe.height,0,De,H,pe.data);b.generateMipmaps=!1}else Re?(Ue&&i.texStorage2D(o.TEXTURE_2D,$e,me,ge.width,ge.height),Ke&&$t(b,ge,De,H)):i.texImage2D(o.TEXTURE_2D,0,me,ge.width,ge.height,0,De,H,ge.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Re&&Ue&&i.texStorage3D(o.TEXTURE_2D_ARRAY,$e,me,Le[0].width,Le[0].height,ge.depth);for(let be=0,We=Le.length;be<We;be++)if(pe=Le[be],b.format!==oa)if(De!==null)if(Re){if(Ke)if(b.layerUpdates.size>0){const ut=B_(pe.width,pe.height,b.format,b.type);for(const ze of b.layerUpdates){const Ot=pe.data.subarray(ze*ut/pe.data.BYTES_PER_ELEMENT,(ze+1)*ut/pe.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,be,0,0,ze,pe.width,pe.height,1,De,Ot)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,be,0,0,0,pe.width,pe.height,ge.depth,De,pe.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,be,me,pe.width,pe.height,ge.depth,0,pe.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?Ke&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,be,0,0,0,pe.width,pe.height,ge.depth,De,H,pe.data):i.texImage3D(o.TEXTURE_2D_ARRAY,be,me,pe.width,pe.height,ge.depth,0,De,H,pe.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Re&&Ue&&i.texStorage2D(o.TEXTURE_2D,$e,me,Le[0].width,Le[0].height);for(let be=0,We=Le.length;be<We;be++)pe=Le[be],b.format!==oa?De!==null?Re?Ke&&i.compressedTexSubImage2D(o.TEXTURE_2D,be,0,0,pe.width,pe.height,De,pe.data):i.compressedTexImage2D(o.TEXTURE_2D,be,me,pe.width,pe.height,0,pe.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?Ke&&i.texSubImage2D(o.TEXTURE_2D,be,0,0,pe.width,pe.height,De,H,pe.data):i.texImage2D(o.TEXTURE_2D,be,me,pe.width,pe.height,0,De,H,pe.data)}else if(b.isDataArrayTexture)if(Re){if(Ue&&i.texStorage3D(o.TEXTURE_2D_ARRAY,$e,me,ge.width,ge.height,ge.depth),Ke)if(b.layerUpdates.size>0){const be=B_(ge.width,ge.height,b.format,b.type);for(const We of b.layerUpdates){const ut=ge.data.subarray(We*be/ge.data.BYTES_PER_ELEMENT,(We+1)*be/ge.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,We,ge.width,ge.height,1,De,H,ut)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,De,H,ge.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,me,ge.width,ge.height,ge.depth,0,De,H,ge.data);else if(b.isData3DTexture)Re?(Ue&&i.texStorage3D(o.TEXTURE_3D,$e,me,ge.width,ge.height,ge.depth),Ke&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,De,H,ge.data)):i.texImage3D(o.TEXTURE_3D,0,me,ge.width,ge.height,ge.depth,0,De,H,ge.data);else if(b.isFramebufferTexture){if(Ue)if(Re)i.texStorage2D(o.TEXTURE_2D,$e,me,ge.width,ge.height);else{let be=ge.width,We=ge.height;for(let ut=0;ut<$e;ut++)i.texImage2D(o.TEXTURE_2D,ut,me,be,We,0,De,H,null),be>>=1,We>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in o){const be=o.canvas;if(be.hasAttribute("layoutsubtree")||be.setAttribute("layoutsubtree","true"),ge.parentNode!==be){be.appendChild(ge),v.add(b),be.onpaint=We=>{const ut=We.changedElements;for(const ze of v)ut.includes(ze.image)&&(ze.needsUpdate=!0)},be.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,ge);else{const ut=o.RGBA,ze=o.RGBA,Ot=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,ut,ze,Ot,ge)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Re&&Ue){const be=st(Le[0]);i.texStorage2D(o.TEXTURE_2D,$e,me,be.width,be.height)}for(let be=0,We=Le.length;be<We;be++)pe=Le[be],Re?Ke&&i.texSubImage2D(o.TEXTURE_2D,be,0,0,De,H,pe):i.texImage2D(o.TEXTURE_2D,be,me,De,H,pe);b.generateMipmaps=!1}else if(Re){if(Ue){const be=st(ge);i.texStorage2D(o.TEXTURE_2D,$e,me,be.width,be.height)}Ke&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,De,H,ge)}else i.texImage2D(o.TEXTURE_2D,0,me,De,H,ge);O(b)&&b.mipmapsAutoUpdate===!0&&D(Ae),Oe.__version=Ne.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Ut(I,b,ie){if(b.image.length!==6)return;const Ae=St(I,b),xe=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+ie);const Ne=r.get(xe);if(xe.version!==Ne.__version||Ae===!0){i.activeTexture(o.TEXTURE0+ie);const Oe=Rt.getPrimaries(Rt.workingColorSpace),he=b.colorSpace===vs?null:Rt.getPrimaries(b.colorSpace),ge=b.colorSpace===vs||Oe===he?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const De=b.isCompressedTexture||b.image[0].isCompressedTexture,H=b.image[0]&&b.image[0].isDataTexture,me=[];for(let ze=0;ze<6;ze++)!De&&!H?me[ze]=C(b.image[ze],!0,l.maxCubemapSize):me[ze]=H?b.image[ze].image:b.image[ze],me[ze]=Je(b,me[ze]);const pe=me[0],Le=f.convert(b.format,b.colorSpace),Re=f.convert(b.type);let Ue=P(b.internalFormat,Le,Re,b.normalized,b.colorSpace);const Ke=b.isVideoTexture!==!0,$e=Ne.__version===void 0||Ae===!0,be=xe.dataReady;let We=w(b,pe);Ge(o.TEXTURE_CUBE_MAP,b);let ut;if(b.isDepthTexture){if(Ue=S(b.format===xs,b.type),$e)if(Ke)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Ue,pe.width,pe.height);else for(let ze=0;ze<6;ze++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Ue,pe.width,pe.height,0,Le,Re,null)}else if(De){Ke&&$e&&i.texStorage2D(o.TEXTURE_CUBE_MAP,We,Ue,pe.width,pe.height);for(let ze=0;ze<6;ze++){ut=me[ze].mipmaps;for(let Ot=0;Ot<ut.length;Ot++){const nn=ut[Ot];b.format!==oa?Le!==null?Ke?be&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ot,0,0,nn.width,nn.height,Le,nn.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ot,Ue,nn.width,nn.height,0,nn.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?be&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ot,0,0,nn.width,nn.height,Le,Re,nn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ot,Ue,nn.width,nn.height,0,Le,Re,nn.data)}}}else{if(ut=b.mipmaps,Ke&&$e){ut.length>0&&We++;const ze=st(me[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,We,Ue,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(H){Ke?be&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,me[ze].width,me[ze].height,Le,Re,me[ze].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Ue,me[ze].width,me[ze].height,0,Le,Re,me[ze].data);for(let Ot=0;Ot<ut.length;Ot++){const si=ut[Ot].image[ze].image;Ke?be&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ot+1,0,0,si.width,si.height,Le,Re,si.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ot+1,Ue,si.width,si.height,0,Le,Re,si.data)}}else{Ke?be&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,Le,Re,me[ze]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Ue,Le,Re,me[ze]);for(let Ot=0;Ot<ut.length;Ot++){const nn=ut[Ot];Ke?be&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ot+1,0,0,Le,Re,nn.image[ze]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ot+1,Ue,Le,Re,nn.image[ze])}}}O(b)&&b.mipmapsAutoUpdate===!0&&D(o.TEXTURE_CUBE_MAP),Ne.__version=xe.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function nt(I,b,ie,Ae,xe,Ne){const Oe=f.convert(ie.format,ie.colorSpace),he=f.convert(ie.type),ge=P(ie.internalFormat,Oe,he,ie.normalized,ie.colorSpace),De=r.get(b),H=r.get(ie);if(H.__renderTarget=b,!De.__hasExternalTextures){const me=Math.max(1,b.width>>Ne),pe=Math.max(1,b.height>>Ne);xe===o.TEXTURE_3D||xe===o.TEXTURE_2D_ARRAY?i.texImage3D(xe,Ne,ge,me,pe,b.depth,0,Oe,he,null):i.texImage2D(xe,Ne,ge,me,pe,0,Oe,he,null)}i.bindFramebuffer(o.FRAMEBUFFER,I),Ie(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ae,xe,H.__webglTexture,0,qt(b)):(xe===o.TEXTURE_2D||xe>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Ae,xe,H.__webglTexture,Ne),i.bindFramebuffer(o.FRAMEBUFFER,null)}function dn(I,b,ie){if(o.bindRenderbuffer(o.RENDERBUFFER,I),b.depthBuffer){const Ae=b.depthTexture,xe=Ae&&Ae.isDepthTexture?Ae.type:null,Ne=S(b.stencilBuffer,xe),Oe=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Ie(b)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,qt(b),Ne,b.width,b.height):ie?o.renderbufferStorageMultisample(o.RENDERBUFFER,qt(b),Ne,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Ne,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Oe,o.RENDERBUFFER,I)}else{const Ae=b.textures;for(let xe=0;xe<Ae.length;xe++){const Ne=Ae[xe],Oe=f.convert(Ne.format,Ne.colorSpace),he=f.convert(Ne.type),ge=P(Ne.internalFormat,Oe,he,Ne.normalized,Ne.colorSpace);Ie(b)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,qt(b),ge,b.width,b.height):ie?o.renderbufferStorageMultisample(o.RENDERBUFFER,qt(b),ge,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,ge,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function en(I,b,ie){const Ae=b.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const xe=r.get(b.depthTexture);xe.__renderTarget=b;const Ne=Ae?b.depthTexture.image[0]:b.depthTexture.image;(!xe.__webglTexture||Ne.width!==b.width||Ne.height!==b.height)&&(Ne.width=b.width,Ne.height=b.height,b.depthTexture.needsUpdate=!0),Ae?Te(b.depthTexture,0):ee(b.depthTexture,0);const Oe=xe.__webglTexture,he=qt(b),ge=Ae?o.TEXTURE_CUBE_MAP_POSITIVE_X+ie:o.TEXTURE_2D,De=b.depthTexture.format===xs?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ss)Ie(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,De,ge,Oe,0,he):o.framebufferTexture2D(o.FRAMEBUFFER,De,ge,Oe,0);else if(b.depthTexture.format===xs)Ie(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,De,ge,Oe,0,he):o.framebufferTexture2D(o.FRAMEBUFFER,De,ge,Oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(I){const b=r.get(I),ie=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){const Ae=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Ae){const xe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Ae.removeEventListener("dispose",xe)};Ae.addEventListener("dispose",xe),b.__depthDisposeCallback=xe}b.__boundDepthTexture=Ae}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(ie)for(let Ae=0;Ae<6;Ae++)en(b.__webglFramebuffer[Ae],I,Ae);else I.texture.mipmaps.length>0?en(b.__webglFramebuffer[0],I,0):en(b.__webglFramebuffer,I,0);else if(ie){b.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[Ae]),b.__webglDepthbuffer[Ae]===void 0)b.__webglDepthbuffer[Ae]=o.createRenderbuffer(),dn(b.__webglDepthbuffer[Ae],I,!1);else{const xe=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ne=b.__webglDepthbuffer[Ae];o.bindRenderbuffer(o.RENDERBUFFER,Ne),o.framebufferRenderbuffer(o.FRAMEBUFFER,xe,o.RENDERBUFFER,Ne)}}else if(I.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),dn(b.__webglDepthbuffer,I,!1);else{const xe=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ne=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Ne),o.framebufferRenderbuffer(o.FRAMEBUFFER,xe,o.RENDERBUFFER,Ne)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Nn(I,b,ie){const Ae=r.get(I);b!==void 0&&nt(Ae.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ie!==void 0&&hn(I)}function Dn(I){const b=I.texture,ie=r.get(I),Ae=r.get(b);I.addEventListener("dispose",K),W(I);const xe=I.textures,Ne=I.isWebGLCubeRenderTarget===!0,Oe=xe.length>1;if(Oe||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=o.createTexture()),Ae.__version=b.version,d.memory.textures++),Ne){ie.__webglFramebuffer=[];for(let he=0;he<6;he++)if(b.mipmaps.length>0){ie.__webglFramebuffer[he]=[];for(let ge=0;ge<b.mipmaps.length;ge++)ie.__webglFramebuffer[he][ge]=o.createFramebuffer()}else ie.__webglFramebuffer[he]=o.createFramebuffer()}else{if(b.mipmaps.length>0){ie.__webglFramebuffer=[];for(let he=0;he<b.mipmaps.length;he++)ie.__webglFramebuffer[he]=o.createFramebuffer()}else ie.__webglFramebuffer=o.createFramebuffer();if(Oe)for(let he=0,ge=xe.length;he<ge;he++){const De=r.get(xe[he]);De.__webglTexture===void 0&&(De.__webglTexture=o.createTexture(),d.memory.textures++)}if(I.samples>0&&Ie(I)===!1){ie.__webglMultisampledFramebuffer=o.createFramebuffer(),ie.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let he=0;he<xe.length;he++){const ge=xe[he];ie.__webglColorRenderbuffer[he]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ie.__webglColorRenderbuffer[he]);const De=f.convert(ge.format,ge.colorSpace),H=f.convert(ge.type),me=P(ge.internalFormat,De,H,ge.normalized,ge.colorSpace,I.isXRRenderTarget===!0),pe=qt(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,pe,me,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+he,o.RENDERBUFFER,ie.__webglColorRenderbuffer[he])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&(ie.__webglDepthRenderbuffer=o.createRenderbuffer(),dn(ie.__webglDepthRenderbuffer,I,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Ne){i.bindTexture(o.TEXTURE_CUBE_MAP,Ae.__webglTexture),Ge(o.TEXTURE_CUBE_MAP,b);for(let he=0;he<6;he++)if(b.mipmaps.length>0)for(let ge=0;ge<b.mipmaps.length;ge++)nt(ie.__webglFramebuffer[he][ge],I,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+he,ge);else nt(ie.__webglFramebuffer[he],I,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);O(b)?D(o.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),i.unbindTexture()}else if(Oe){for(let he=0,ge=xe.length;he<ge;he++){const De=xe[he],H=r.get(De);let me=o.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(me=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(me,H.__webglTexture),Ge(me,De),nt(ie.__webglFramebuffer,I,De,o.COLOR_ATTACHMENT0+he,me,0),O(De)&&D(me)}i.unbindTexture()}else{let he=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(he=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(he,Ae.__webglTexture),Ge(he,b),b.mipmaps.length>0)for(let ge=0;ge<b.mipmaps.length;ge++)nt(ie.__webglFramebuffer[ge],I,b,o.COLOR_ATTACHMENT0,he,ge);else nt(ie.__webglFramebuffer,I,b,o.COLOR_ATTACHMENT0,he,0);O(b)?D(he):b.mipmaps.length>0&&o.texParameteri(he,o.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),i.unbindTexture()}I.depthBuffer&&hn(I)}function Y(I){const b=I.textures;for(let ie=0,Ae=b.length;ie<Ae;ie++){const xe=b[ie];if(O(xe)&&xe.mipmapsAutoUpdate===!0){const Ne=F(I),Oe=r.get(xe).__webglTexture;i.bindTexture(Ne,Oe),D(Ne),i.unbindTexture()}}}const Hn=[];function Ht(I){if(I.samples>0){if(Ie(I)===!1){const b=I.textures,ie=I.width,Ae=I.height;let xe=o.COLOR_BUFFER_BIT;const Ne=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Oe=r.get(I),he=b.length>1;if(he)for(let De=0;De<b.length;De++)i.bindFramebuffer(o.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+De,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Oe.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+De,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let De=0;De<b.length;De++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(xe|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(xe|=o.STENCIL_BUFFER_BIT)),he){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Oe.__webglColorRenderbuffer[De]);const H=r.get(b[De]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,H,0)}o.blitFramebuffer(0,0,ie,Ae,0,0,ie,Ae,xe,o.NEAREST),m===!0&&(Hn.length=0,Hn.push(o.COLOR_ATTACHMENT0+De),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Hn.push(Ne),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Hn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),he)for(let De=0;De<b.length;De++){i.bindFramebuffer(o.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+De,o.RENDERBUFFER,Oe.__webglColorRenderbuffer[De]);const H=r.get(b[De]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Oe.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+De,o.TEXTURE_2D,H,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&m){const b=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function qt(I){return Math.min(l.maxSamples,I.samples)}function Ie(I){const b=r.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Yt(I){const b=d.render.frame;x.get(I)!==b&&(x.set(I,b),I.update())}function Je(I,b){const ie=I.colorSpace,Ae=I.format,xe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ie!==bu&&ie!==vs&&(Rt.getTransfer(ie)===Wt?(Ae!==oa||xe!==gi)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",ie)),b}function st(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(g.width=I.naturalWidth||I.width,g.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(g.width=I.displayWidth,g.height=I.displayHeight):(g.width=I.width,g.height=I.height),g}this.allocateTextureUnit=et,this.resetTextureUnits=ue,this.getTextureUnits=Se,this.setTextureUnits=ke,this.setTexture2D=ee,this.setTexture2DArray=Me,this.setTexture3D=Ee,this.setTextureCube=Te,this.rebindTextures=Nn,this.setupRenderTarget=Dn,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Ie,this.dispose=le}function nC(o,t){function i(r,l=vs){let f;const d=Rt.getTransfer(l);if(r===gi)return o.UNSIGNED_BYTE;if(r===Lp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Up)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Tx)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===bx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===yx)return o.BYTE;if(r===Ex)return o.SHORT;if(r===_l)return o.UNSIGNED_SHORT;if(r===Dp)return o.INT;if(r===ua)return o.UNSIGNED_INT;if(r===ra)return o.FLOAT;if(r===fa)return o.HALF_FLOAT;if(r===Ax)return o.ALPHA;if(r===Rx)return o.RGB;if(r===oa)return o.RGBA;if(r===Ss)return o.DEPTH_COMPONENT;if(r===xs)return o.DEPTH_STENCIL;if(r===Cx)return o.RED;if(r===Op)return o.RED_INTEGER;if(r===Ks)return o.RG;if(r===Pp)return o.RG_INTEGER;if(r===Ip)return o.RGBA_INTEGER;if(r===vu||r===_u||r===xu||r===Su)if(d===Wt)if(f=t.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===vu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===_u)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===xu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Su)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=t.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===vu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===_u)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===xu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Su)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===jh||r===Zh||r===Kh||r===Qh)if(f=t.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===jh)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Zh)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Kh)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Qh)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Jh||r===$h||r===ep||r===tp||r===np||r===Eu||r===ip)if(f=t.get("WEBGL_compressed_texture_etc"),f!==null){if(r===Jh||r===$h)return d===Wt?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===ep)return d===Wt?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(r===tp)return f.COMPRESSED_R11_EAC;if(r===np)return f.COMPRESSED_SIGNED_R11_EAC;if(r===Eu)return f.COMPRESSED_RG11_EAC;if(r===ip)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===ap||r===sp||r===rp||r===op||r===lp||r===cp||r===up||r===fp||r===dp||r===hp||r===pp||r===mp||r===gp||r===vp)if(f=t.get("WEBGL_compressed_texture_astc"),f!==null){if(r===ap)return d===Wt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===sp)return d===Wt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===rp)return d===Wt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===op)return d===Wt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===lp)return d===Wt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===cp)return d===Wt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===up)return d===Wt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===fp)return d===Wt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===dp)return d===Wt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===hp)return d===Wt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===pp)return d===Wt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===mp)return d===Wt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===gp)return d===Wt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===vp)return d===Wt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===_p||r===xp||r===Sp)if(f=t.get("EXT_texture_compression_bptc"),f!==null){if(r===_p)return d===Wt?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===xp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Sp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Mp||r===yp||r===Tu||r===Ep)if(f=t.get("EXT_texture_compression_rgtc"),f!==null){if(r===Mp)return f.COMPRESSED_RED_RGTC1_EXT;if(r===yp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Tu)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ep)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===so?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const iC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aC=`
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

}`;class sC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const r=new Hx(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,r=new Qs({vertexShader:iC,fragmentShader:aC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Xi(new Du(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rC extends Js{constructor(t,i){super();const r=this;let l=null,f=1,d=null,h="local-floor",m=1,g=null,x=null,v=null,_=null,T=null,R=null;const U=typeof XRWebGLBinding<"u",M=new sC,y={},C=i.getContextAttributes();let O=null,D=null;const F=[],P=[],S=new Et;let w=null,W=null;const B=new Ni;B.viewport=new on;const G=new Ni;G.viewport=new on;const K=[B,G],de=new vT;let X=null,le=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let ee=F[L];return ee===void 0&&(ee=new Mh,F[L]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(L){let ee=F[L];return ee===void 0&&(ee=new Mh,F[L]=ee),ee.getGripSpace()},this.getHand=function(L){let ee=F[L];return ee===void 0&&(ee=new Mh,F[L]=ee),ee.getHandSpace()};function j(L){const ee=P.indexOf(L.inputSource);if(ee===-1)return;const Me=F[ee];Me!==void 0&&(Me.update(L.inputSource,L.frame,g||d),Me.dispatchEvent({type:L.type,data:L.inputSource}))}function q(){l.removeEventListener("select",j),l.removeEventListener("selectstart",j),l.removeEventListener("selectend",j),l.removeEventListener("squeeze",j),l.removeEventListener("squeezestart",j),l.removeEventListener("squeezeend",j),l.removeEventListener("end",q),l.removeEventListener("inputsourceschange",$);for(let L=0;L<F.length;L++){const ee=P[L];ee!==null&&(P[L]=null,F[L].disconnect(ee))}X=null,le=null,M.reset();for(const L in y)delete y[L];if(t.setRenderTarget(O),T=null,_=null,v=null,l=null,D=null,et.stop(),r.isPresenting=!1,t.setPixelRatio(w),t.setSize(S.width,S.height,!1),W!==null){const L=W.camera;L.fov=W.fov,L.zoom=W.zoom,L.updateProjectionMatrix(),W=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){f=L,r.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){h=L,r.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(L){g=L},this.getBaseLayer=function(){return _!==null?_:T},this.getBinding=function(){return v===null&&U&&(v=new XRWebGLBinding(l,i)),v},this.getFrame=function(){return R},this.getSession=function(){return l},this.setSession=async function(L){if(l=L,l!==null){if(O=t.getRenderTarget(),l.addEventListener("select",j),l.addEventListener("selectstart",j),l.addEventListener("selectend",j),l.addEventListener("squeeze",j),l.addEventListener("squeezestart",j),l.addEventListener("squeezeend",j),l.addEventListener("end",q),l.addEventListener("inputsourceschange",$),C.xrCompatible!==!0&&await i.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(S),U&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ee=null,Te=null;C.depth&&(Te=C.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Me=C.stencil?xs:Ss,Ee=C.stencil?so:ua);const He={colorFormat:i.RGBA8,depthFormat:Te,scaleFactor:f};v=this.getBinding(),_=v.createProjectionLayer(He),l.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),D=new la(_.textureWidth,_.textureHeight,{format:oa,type:gi,depthTexture:new ro(_.textureWidth,_.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const Me={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:f};T=new XRWebGLLayer(l,i,Me),l.updateRenderState({baseLayer:T}),t.setPixelRatio(1),t.setSize(T.framebufferWidth,T.framebufferHeight,!1),D=new la(T.framebufferWidth,T.framebufferHeight,{format:oa,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:T.ignoreDepthValues===!1,resolveStencilBuffer:T.ignoreDepthValues===!1,storeMultisampledDepthBuffer:T.ignoreDepthValues===!1,storeMultisampledStencilBuffer:T.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(m),g=null,d=await l.requestReferenceSpace(h),et.setContext(l),et.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function $(L){for(let ee=0;ee<L.removed.length;ee++){const Me=L.removed[ee],Ee=P.indexOf(Me);Ee>=0&&(P[Ee]=null,F[Ee].disconnect(Me))}for(let ee=0;ee<L.added.length;ee++){const Me=L.added[ee];let Ee=P.indexOf(Me);if(Ee===-1){for(let He=0;He<F.length;He++)if(He>=P.length){P.push(Me),Ee=He;break}else if(P[He]===null){P[He]=Me,Ee=He;break}if(Ee===-1)break}const Te=F[Ee];Te&&Te.connect(Me)}}function te(L,ee){ee===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(ee.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(l===null)return;let ee=L.near,Me=L.far;M.texture!==null&&(M.depthNear>0&&(ee=M.depthNear),M.depthFar>0&&(Me=M.depthFar)),de.near=G.near=B.near=ee,de.far=G.far=B.far=Me,(X!==de.near||le!==de.far)&&(l.updateRenderState({depthNear:de.near,depthFar:de.far}),X=de.near,le=de.far),de.layers.mask=L.layers.mask|6,B.layers.mask=de.layers.mask&-5,G.layers.mask=de.layers.mask&-3;const Ee=L.parent,Te=de.cameras;te(de,Ee);for(let He=0;He<Te.length;He++)te(Te[He],Ee);de.projectionMatrix.copy(B.projectionMatrix),de.projectionMatrixInverse.copy(B.projectionMatrixInverse),W===null&&L.isPerspectiveCamera&&(W={camera:L,fov:L.fov,zoom:L.zoom}),ue(L,de,Ee)};function ue(L,ee,Me){Me===null?L.matrix.copy(ee.matrixWorld):(L.matrix.copy(Me.matrixWorld),L.matrix.invert(),L.matrix.multiply(ee.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(ee.projectionMatrix),L.projectionMatrixInverse.copy(ee.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=bp*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return de},this.getFoveation=function(){if(!(_===null&&T===null))return m},this.setFoveation=function(L){m=L,_!==null&&(_.fixedFoveation=L),T!==null&&T.fixedFoveation!==void 0&&(T.fixedFoveation=L)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(de)},this.getCameraTexture=function(L){return y[L]};let Se=null;function ke(L,ee){if(x=ee.getViewerPose(g||d),R=ee,x!==null){const Me=x.views;T!==null&&(t.setRenderTargetFramebuffer(D,T.framebuffer),t.setRenderTarget(D));let Ee=!1;Me.length!==de.cameras.length&&(de.cameras.length=0,Ee=!0);for(let ye=0;ye<Me.length;ye++){const Ge=Me[ye];let St=null;if(T!==null)St=T.getViewport(Ge);else{const $t=v.getViewSubImage(_,Ge);St=$t.viewport,ye===0&&(t.setRenderTargetTextures(D,$t.colorTexture,$t.depthStencilTexture),t.setRenderTarget(D))}let gt=K[ye];gt===void 0&&(gt=new Ni,gt.layers.enable(ye),gt.viewport=new on,K[ye]=gt),gt.matrix.fromArray(Ge.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Ge.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(St.x,St.y,St.width,St.height),ye===0&&(de.matrix.copy(gt.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale)),Ee===!0&&de.cameras.push(gt)}const Te=l.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&U){v=r.getBinding();const ye=v.getDepthInformation(Me[0]);ye&&ye.isValid&&ye.texture&&M.init(ye,l.renderState)}if(Te&&Te.includes("camera-access")&&U){t.state.unbindTexture(),v=r.getBinding();for(let ye=0;ye<Me.length;ye++){const Ge=Me[ye].camera;if(Ge){let St=y[Ge];St||(St=new Hx,y[Ge]=St);const gt=v.getCameraImage(Ge);St.sourceTexture=gt}}}}for(let Me=0;Me<F.length;Me++){const Ee=P[Me],Te=F[Me];Ee!==null&&Te!==void 0&&Te.update(Ee,ee,g||d)}Se&&Se(L,ee),ee.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ee}),R=null}const et=new Wx;et.setAnimationLoop(ke),this.setAnimationLoop=function(L){Se=L},this.dispose=function(){}}}const oC=new ln,tS=new ct;tS.set(-1,0,0,0,1,0,0,0,1);function lC(o,t){function i(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function r(M,y){y.color.getRGB(M.fogColor.value,Gx(o)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function l(M,y,C,O,D){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?f(M,y):y.isMeshLambertMaterial?(f(M,y),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(f(M,y),v(M,y)):y.isMeshPhongMaterial?(f(M,y),x(M,y),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(f(M,y),_(M,y),y.isMeshPhysicalMaterial&&T(M,y,D)):y.isMeshMatcapMaterial?(f(M,y),R(M,y)):y.isMeshDepthMaterial?f(M,y):y.isMeshDistanceMaterial?(f(M,y),U(M,y)):y.isMeshNormalMaterial?f(M,y):y.isLineBasicMaterial?(d(M,y),y.isLineDashedMaterial&&h(M,y)):y.isPointsMaterial?m(M,y,C,O):y.isSpriteMaterial?g(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,i(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===ai&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,i(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===ai&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,i(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,i(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const C=t.get(y),O=C.envMap,D=C.envMapRotation;O&&(M.envMap.value=O,M.envMapRotation.value.setFromMatrix4(oC.makeRotationFromEuler(D)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(tS),M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,M.aoMapTransform))}function d(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform))}function h(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function m(M,y,C,O){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*C,M.scale.value=O*.5,y.map&&(M.map.value=y.map,i(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function g(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function x(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function v(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function _(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function T(M,y,C){M.ior.value=y.ior,y.diffuseRoughness>0&&(M.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=y.diffuseRoughnessMap,i(y.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ai&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.retroreflectivity>0&&(M.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=C.texture,M.transmissionSamplerSize.value.set(C.width,C.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,M.specularIntensityMapTransform))}function R(M,y){y.matcap&&(M.matcap.value=y.matcap)}function U(M,y){const C=t.get(y).light;M.referencePosition.value.setFromMatrixPosition(C.matrixWorld),M.nearDistance.value=C.shadow.camera.near,M.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function cC(o,t,i,r){let l={},f={};function d(C,O){const D=O.program;r.uniformBlockBinding(C,D,l[C.id])}function h(C,O){let D=l[C.id];D===void 0&&(R(C),D=m(C),l[C.id]=D,C.addEventListener("dispose",M));const F=O.program;r.updateUBOMapping(C,F);const P=t.render.frame;f[C.id]!==P&&(g(C),f[C.id]=P)}function m(C){const O=o.createBuffer(),D=C.__size,F=C.usage;return o.bindBuffer(o.UNIFORM_BUFFER,O),o.bufferData(o.UNIFORM_BUFFER,D,F),o.bindBuffer(o.UNIFORM_BUFFER,null),O}function g(C){const O=l[C.id],D=C.uniforms,F=C.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let P=0,S=D.length;P<S;P++){const w=D[P];if(Array.isArray(w))for(let W=0,B=w.length;W<B;W++)x(w[W],P,W,F);else x(w,P,0,F)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function x(C,O,D,F){if(_(C,O,D,F)===!0){const P=C.__offset,S=C.value;if(Array.isArray(S)){let w=0;for(let W=0;W<S.length;W++){const B=S[W],G=U(B,!0);v(B,C.__data,w),w+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else v(S,C.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,P,C.__data)}}function v(C,O,D){typeof C=="number"||typeof C=="boolean"?O[D]=C:C.isMatrix3?(O[D]=C.elements[0],O[D+1]=C.elements[1],O[D+2]=C.elements[2],O[D+3]=0,O[D+4]=C.elements[3],O[D+5]=C.elements[4],O[D+6]=C.elements[5],O[D+7]=0,O[D+8]=C.elements[6],O[D+9]=C.elements[7],O[D+10]=C.elements[8],O[D+11]=0):ArrayBuffer.isView(C)?O.set(C.subarray(0,O.length-D),D):C.toArray(O,D)}function _(C,O,D,F){const P=C.value,S=O+"_"+D;if(Array.isArray(P)){F[S]===void 0&&(F[S]=[]);const w=F[S];let W=!1;for(let B=0;B<P.length;B++)T(P[B],w,B)===!0&&(W=!0);return W}return T(P,F,S)}function T(C,O,D){if(O[D]===void 0)return typeof C=="number"||typeof C=="boolean"?O[D]=C:ArrayBuffer.isView(C)?O[D]=C.slice():O[D]=C.clone(),!0;{const F=O[D];if(typeof C=="number"||typeof C=="boolean"){if(F!==C)return O[D]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(F.equals(C)===!1)return F.copy(C),!0}}return!1}function R(C){const O=C.uniforms;let D=0;const F=16;for(let S=0,w=O.length;S<w;S++){const W=Array.isArray(O[S])?O[S]:[O[S]];for(let B=0,G=W.length;B<G;B++){const K=W[B],de=Array.isArray(K.value)?K.value:[K.value],X=Array.isArray(O[S])||Array.isArray(K.value);let le=D;for(let q=0,$=de.length;q<$;q++){const te=de[q],ue=U(te,X),Se=D%F,ke=Se%ue.boundary,et=Se+ke;D+=ke,et!==0&&F-et<ue.storage&&(D+=F-et),q===0&&(le=D),D+=ue.storage}const j=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new j((D-le)/Float32Array.BYTES_PER_ELEMENT),K.__offset=le}}const P=D%F;return P>0&&(D+=F-P),C.__size=D,C.__cache={},this}function U(C,O){const D={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(D.boundary=4,D.storage=4):C.isVector2?(D.boundary=8,D.storage=8):C.isVector3||C.isColor?(D.boundary=16,D.storage=12):C.isVector4?(D.boundary=16,D.storage=16):C.isMatrix3?(D.boundary=16,D.storage=48):C.isMatrix4?(D.boundary=16,D.storage=64):C.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(D.boundary=16,D.storage=C.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",C),O===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function M(C){const O=C.target;O.removeEventListener("dispose",M),o.deleteBuffer(l[O.id]),delete l[O.id],delete f[O.id]}function y(){for(const C in l)o.deleteBuffer(l[C]);l={},f={}}return{bind:d,update:h,dispose:y}}const uC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let aa=null;function fC(){return aa===null&&(aa=new aT(uC,16,16,Ks,fa),aa.name="DFG_LUT",aa.minFilter=ii,aa.magFilter=ii,aa.wrapS=Ua,aa.wrapT=Ua,aa.generateMipmaps=!1,aa.needsUpdate=!0),aa}class dC{constructor(t={}){const{canvas:i=CE(),context:r=null,depth:l=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:g=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:_=!1,outputBufferType:T=gi}=t;this.isWebGLRenderer=!0;let R;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=r.getContextAttributes().alpha}else R=d;const U=T,M=new Set([Ip,Pp,Op]),y=new Set([gi,ua,_l,so,Lp,Up]),C=new Uint32Array(4),O=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]};let F=null,P=null;const S=[],w=[];let W=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let G=!1,K=null,de=null,X=null,le=null;this._outputColorSpace=wi;let j=0,q=0,$=null,te=-1,ue=null;const Se=new on,ke=new on;let et=null;const L=new Lt(0);let ee=0,Me=i.width,Ee=i.height,Te=1,He=null,tt=null;const ye=new on(0,0,Me,Ee),Ge=new on(0,0,Me,Ee);let St=!1;const gt=new Sl,$t=new Hp;let Bt=!1,Ut=!1;const nt=new ln,dn=new se,en=new on,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nn=!1;function Dn(){return $===null?Te:1}let Y=r;function Hn(N,V){return i.getContext(N,V)}let Ht,qt,Ie,Yt,Je,st,I,b,ie,Ae,xe,Ne,Oe,he,ge,De,H,me,pe,Le,Re,Ue,Ke;try{const N={alpha:!0,depth:l,stencil:f,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:g,powerPreference:x,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Np}`),i.addEventListener("webglcontextlost",We,!1),i.addEventListener("webglcontextrestored",ut,!1),i.addEventListener("webglcontextcreationerror",ze,!1),Y===null){const V="webgl2";if(Y=Hn(V,N),Y===null)throw Hn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(N){throw i.removeEventListener("webglcontextlost",We,!1),i.removeEventListener("webglcontextrestored",ut,!1),i.removeEventListener("webglcontextcreationerror",ze,!1),Ft("WebGLRenderer: "+N.message),N}function $e(){Ht=new mA(Y),Ht.init(),Re=new nC(Y,Ht),qt=new aA(Y,Ht,t,Re),Ie=new eC(Y,Ht),qt.reversedDepthBuffer&&_&&Ie.buffers.depth.setReversed(!0),de=Y.createFramebuffer(),X=Y.createFramebuffer(),le=Y.createFramebuffer(),Yt=new _A(Y),Je=new HR,st=new tC(Y,Ht,Ie,Je,qt,Re,Yt),I=new pA(B),b=new ST(Y),Ue=new nA(Y,b),ie=new gA(Y,b,Yt,Ue),Ae=new SA(Y,ie,b,Ue,Yt),me=new xA(Y,qt,st),ge=new sA(Je),xe=new zR(B,I,Ht,qt,Ue,ge),Ne=new lC(B,Je),Oe=new VR,he=new jR(Ht),H=new tA(B,I,Ie,Ae,R,m),De=new $R(B,Ae,qt),Ke=new cC(Y,Yt,qt,Ie),pe=new iA(Y,Ht,Yt),Le=new vA(Y,Ht,Yt),Yt.programs=xe.programs,B.capabilities=qt,B.extensions=Ht,B.properties=Je,B.renderLists=Oe,B.shadowMap=De,B.state=Ie,B.info=Yt}U!==gi&&(W=new yA(U,i.width,i.height,h,l,f));const be=new rC(B,Y);this.xr=be,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const N=Ht.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=Ht.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(N){N!==void 0&&(Te=N,this.setSize(Me,Ee,!1))},this.getSize=function(N){return N.set(Me,Ee)},this.setSize=function(N,V,fe=!0){if(be.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=N,Ee=V,i.width=Math.floor(N*Te),i.height=Math.floor(V*Te),fe===!0&&(i.style.width=N+"px",i.style.height=V+"px"),W!==null&&W.setSize(i.width,i.height),this.setViewport(0,0,N,V)},this.getDrawingBufferSize=function(N){return N.set(Me*Te,Ee*Te).floor()},this.setDrawingBufferSize=function(N,V,fe){Me=N,Ee=V,Te=fe,i.width=Math.floor(N*fe),i.height=Math.floor(V*fe),this.setViewport(0,0,N,V)},this.setEffects=function(N){if(U===gi){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let V=0;V<N.length;V++)if(N[V].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(Se)},this.getViewport=function(N){return N.copy(ye)},this.setViewport=function(N,V,fe,ae){N.isVector4?ye.set(N.x,N.y,N.z,N.w):ye.set(N,V,fe,ae),Ie.viewport(Se.copy(ye).multiplyScalar(Dn()).round())},this.getScissor=function(N){return N.copy(Ge)},this.setScissor=function(N,V,fe,ae){N.isVector4?Ge.set(N.x,N.y,N.z,N.w):Ge.set(N,V,fe,ae),Ie.scissor(ke.copy(Ge).multiplyScalar(Dn()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(N){Ie.setScissorTest(St=N)},this.setOpaqueSort=function(N){He=N},this.setTransparentSort=function(N){tt=N},this.getClearColor=function(N){return N.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(N=!0,V=!0,fe=!0){let ae=0;if(N){let re=!1;if($!==null){const Ce=$.texture.format;re=M.has(Ce)}if(re){const Ce=$.texture.type,Xe=y.has(Ce),we=H.getClearColor(),Fe=H.getClearAlpha(),Ye=we.r,it=we.g,ft=we.b;Xe?(C[0]=Ye,C[1]=it,C[2]=ft,C[3]=Fe,Y.clearBufferuiv(Y.COLOR,0,C)):(O[0]=Ye,O[1]=it,O[2]=ft,O[3]=Fe,Y.clearBufferiv(Y.COLOR,0,O))}else ae|=Y.COLOR_BUFFER_BIT}V&&(ae|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(ae|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&Y.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),K=N},this.dispose=function(){i.removeEventListener("webglcontextlost",We,!1),i.removeEventListener("webglcontextrestored",ut,!1),i.removeEventListener("webglcontextcreationerror",ze,!1),H.dispose(),Oe.dispose(),he.dispose(),st.dispose(),Je.dispose(),I.dispose(),Ae.dispose(),ie.dispose(),Ue.dispose(),Ke.dispose(),xe.dispose(),be.dispose(),be.removeEventListener("sessionstart",Ia),be.removeEventListener("sessionend",fo),da.stop()};function We(N){N.preventDefault(),g_("WebGLRenderer: Context Lost."),G=!0}function ut(){g_("WebGLRenderer: Context Restored."),G=!1;const N=Yt.autoReset,V=De.enabled,fe=De.autoUpdate,ae=De.needsUpdate,re=De.type;$e(),Yt.autoReset=N,De.enabled=V,De.autoUpdate=fe,De.needsUpdate=ae,De.type=re}function ze(N){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Ot(N){const V=N.target;V.removeEventListener("dispose",Ot),nn(V)}function nn(N){si(N),Je.remove(N)}function si(N){const V=Je.get(N).programs;V!==void 0&&(V.forEach(function(fe){xe.releaseProgram(fe)}),N.isShaderMaterial&&xe.releaseShaderCache(N))}this.renderBufferDirect=function(N,V,fe,ae,re,Ce){V===null&&(V=hn);const Xe=re.isMesh&&re.matrixWorld.determinantAffine()<0,we=Al(N,V,fe,ae,re);Ie.setMaterial(ae,Xe);let Fe=fe.index,Ye=1;if(ae.wireframe===!0){if(Fe=ie.getWireframeAttribute(fe),Fe===void 0)return;Ye=2}const it=fe.drawRange,ft=fe.attributes.position;let Pe=it.start*Ye,_t=(it.start+it.count)*Ye;Ce!==null&&(Pe=Math.max(Pe,Ce.start*Ye),_t=Math.min(_t,(Ce.start+Ce.count)*Ye)),Fe!==null?(Pe=Math.max(Pe,0),_t=Math.min(_t,Fe.count)):ft!=null&&(Pe=Math.max(Pe,0),_t=Math.min(_t,ft.count));const an=_t-Pe;if(an<0||an===1/0)return;Ue.setup(re,ae,we,fe,Fe);let Gt,At=pe;if(Fe!==null&&(Gt=b.get(Fe),At=Le,At.setIndex(Gt)),re.isMesh)ae.wireframe===!0?(Ie.setLineWidth(ae.wireframeLinewidth*Dn()),At.setMode(Y.LINES)):At.setMode(Y.TRIANGLES);else if(re.isLine){let sn=ae.linewidth;sn===void 0&&(sn=1),Ie.setLineWidth(sn*Dn()),re.isLineSegments?At.setMode(Y.LINES):re.isLineLoop?At.setMode(Y.LINE_LOOP):At.setMode(Y.LINE_STRIP)}else re.isPoints?At.setMode(Y.POINTS):re.isSprite&&At.setMode(Y.TRIANGLES);if(re.isBatchedMesh)if(Ht.get("WEBGL_multi_draw"))At.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{const sn=re._multiDrawStarts,je=re._multiDrawCounts,bn=re._multiDrawCount,wt=Fe?b.get(Fe).bytesPerElement:1,ha=Je.get(ae).currentProgram.getUniforms();for(let rt=0;rt<bn;rt++)ha.setValue(Y,"_gl_DrawID",rt),At.render(sn[rt]/wt,je[rt])}else if(re.isInstancedMesh)At.renderInstances(Pe,an,re.count);else if(fe.isInstancedBufferGeometry){const sn=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,je=Math.min(fe.instanceCount,sn);At.renderInstances(Pe,an,je)}else At.render(Pe,an)};function ys(N,V,fe,ae){K!==null&&N.isNodeMaterial&&K.setObject(ae,N),Bt===!0&&ge.setState(N,fe,!1),N.transparent===!0&&N.side===La&&N.forceSinglePass===!1?(N.side=ai,N.needsUpdate=!0,Ba(N,V,ae),N.side=Zs,N.needsUpdate=!0,Ba(N,V,ae),N.side=La):Ba(N,V,ae)}this.compile=function(N,V,fe=null){fe===null&&(fe=N),K!==null&&K.renderStart(N,V,fe),P=he.get(fe),P.init(V),w.push(P),fe.traverseVisible(function(re){re.isLight&&re.layers.test(V.layers)&&(P.pushLight(re),re.castShadow&&P.pushShadow(re))}),N!==fe&&N.traverseVisible(function(re){re.isLight&&re.layers.test(V.layers)&&(P.pushLight(re),re.castShadow&&P.pushShadow(re))}),P.setupLights(),K!==null&&K.updateLights(P.state.lightsArray),Ut=this.localClippingEnabled,Bt=ge.init(this.clippingPlanes,Ut),Bt===!0&&ge.setGlobalState(this.clippingPlanes,V),K!==null&&De.render(P.state.shadowsArray,fe,V);const ae=new Set;return N.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;const Ce=re.material;if(Ce)if(Array.isArray(Ce))for(let Xe=0;Xe<Ce.length;Xe++){const we=Ce[Xe];ys(we,fe,V,re),ae.add(we)}else ys(Ce,fe,V,re),ae.add(Ce)}),P=w.pop(),K!==null&&K.renderEnd(),ae},this.compileAsync=function(N,V,fe=null){const ae=this.compile(N,V,fe);return new Promise(re=>{function Ce(){if(ae.forEach(function(Xe){const Fe=Je.get(Xe).currentProgram;(Fe===void 0||Fe.isReady())&&ae.delete(Xe)}),ae.size===0){re(N);return}setTimeout(Ce,10)}Ht.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Di=null;function $s(N){Di&&Di(N)}function Ia(){da.stop()}function fo(){da.start()}const da=new Wx;da.setAnimationLoop($s),typeof self<"u"&&da.setContext(self),this.setAnimationLoop=function(N){Di=N,be.setAnimationLoop(N),N===null?da.stop():da.start()},be.addEventListener("sessionstart",Ia),be.addEventListener("sessionend",fo),this.render=function(N,V){if(V!==void 0&&V.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;K!==null&&K.renderStart(N,V);const fe=be.enabled===!0&&be.isPresenting===!0,ae=W!==null&&($===null||fe)&&W.begin(B,$);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(V),V=be.getCamera()),N.isScene===!0&&N.onBeforeRender(B,N,V,$),P=he.get(N,w.length),P.init(V),P.state.textureUnits=st.getTextureUnits(),w.push(P),nt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?$t.setFromArrayCamera(V):gt.setFromProjectionMatrix(nt,ki,V.reversedDepth),Ut=this.localClippingEnabled,Bt=ge.init(this.clippingPlanes,Ut),F=Oe.get(N,S.length),F.init(),S.push(F),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){const Xe=B.xr.getDepthSensingMesh();Xe!==null&&er(Xe,V,-1/0,B.sortObjects)}er(N,V,0,B.sortObjects),F.finish(),K!==null&&K.updateLights(P.state.lightsArray),B.sortObjects===!0&&F.sort(He,tt),Nn=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Nn&&H.addToRenderList(F,N),this.info.autoReset===!0&&this.info.reset(),Bt===!0&&ge.beginShadows();const re=P.state.shadowsArray;if(De.render(re,N,V),Bt===!0&&ge.endShadows(),(ae&&W.hasRenderPass())===!1){const Xe=F.opaque,we=F.transmissive;if(P.setupLights(),V.isArrayCamera){const Fe=V.cameras;if(we.length>0)for(let Ye=0,it=Fe.length;Ye<it;Ye++){const ft=Fe[Ye];Fa(Xe,we,N,ft)}Nn&&H.render(N);for(let Ye=0,it=Fe.length;Ye<it;Ye++){const ft=Fe[Ye];tr(F,N,ft,ft.viewport)}}else we.length>0&&Fa(Xe,we,N,V),Nn&&H.render(N),tr(F,N,V)}$!==null&&q===0&&(st.updateMultisampleRenderTarget($),st.updateRenderTargetMipmap($)),ae&&W.end(B),N.isScene===!0&&N.onAfterRender(B,N,V),Ue.resetDefaultState(),te=-1,ue=null,w.pop(),w.length>0?(P=w[w.length-1],st.setTextureUnits(P.state.textureUnits),Bt===!0&&ge.setGlobalState(B.clippingPlanes,P.state.camera)):P=null,S.pop(),S.length>0?F=S[S.length-1]:F=null,K!==null&&K.renderEnd()};function er(N,V,fe,ae){if(N.visible===!1)return;if(N.layers.test(V.layers)){if(N.isGroup)fe=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(V);else if(N.isLight)P.pushLight(N),N.castShadow&&P.pushShadow(N);else if(N.isSprite){const Xe=V.isArrayCamera?$t:gt;if(!N.frustumCulled||N.intersectsFrustum(Xe)){ae&&en.setFromMatrixPosition(N.matrixWorld).applyMatrix4(nt);const we=Ae.update(N),Fe=N.material;Fe.visible&&F.push(N,we,Fe,fe,en.z,null,V)}}else if(N.isMesh||N.isLine||N.isPoints){const Xe=V.isArrayCamera?$t:gt;if(!N.frustumCulled||N.intersectsFrustum(Xe)){const we=Ae.update(N),Fe=N.material;if(ae&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),en.copy(N.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),en.copy(we.boundingSphere.center)),en.applyMatrix4(N.matrixWorld).applyMatrix4(nt)),Array.isArray(Fe)){const Ye=we.groups;for(let it=0,ft=Ye.length;it<ft;it++){const Pe=Ye[it],_t=Fe[Pe.materialIndex];_t&&_t.visible&&F.push(N,we,_t,fe,en.z,Pe,V)}}else Fe.visible&&F.push(N,we,Fe,fe,en.z,null,V)}}}const Ce=N.children;for(let Xe=0,we=Ce.length;Xe<we;Xe++)er(Ce[Xe],V,fe,ae)}function tr(N,V,fe,ae){const{opaque:re,transmissive:Ce,transparent:Xe}=N;P.setupLightsView(fe),Bt===!0&&ge.setGlobalState(B.clippingPlanes,fe),ae&&Ie.viewport(Se.copy(ae)),re.length>0&&nr(re,V,fe),Ce.length>0&&nr(Ce,V,fe),Xe.length>0&&nr(Xe,V,fe),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Fa(N,V,fe,ae){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[ae.id]===void 0){const Pe=Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[ae.id]=new la(1,1,{generateMipmaps:!0,type:Pe?fa:gi,minFilter:_s,samples:Math.max(4,qt.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}const Ce=P.state.transmissionRenderTarget[ae.id],Xe=ae.viewport||Se;Ce.setSize(Xe.z*B.transmissionResolutionScale,Xe.w*B.transmissionResolutionScale);const we=B.getRenderTarget(),Fe=B.getActiveCubeFace(),Ye=B.getActiveMipmapLevel();B.setRenderTarget(Ce),B.getClearColor(L),ee=B.getClearAlpha(),ee<1&&B.setClearColor(16777215,.5),B.clear(),Nn&&H.render(fe);const it=B.toneMapping;B.toneMapping=Oa;const ft=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),P.setupLightsView(ae),Bt===!0&&ge.setGlobalState(B.clippingPlanes,ae),nr(N,fe,ae),st.updateMultisampleRenderTarget(Ce),st.updateRenderTargetMipmap(Ce),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let _t=0,an=V.length;_t<an;_t++){const Gt=V[_t],{object:At,geometry:sn,material:je,group:bn}=Gt;if(je.side===La&&At.layers.test(ae.layers)){const wt=je.side;je.side=ai,je.needsUpdate=!0,ho(At,fe,ae,sn,je,bn),je.side=wt,je.needsUpdate=!0,Pe=!0}}Pe===!0&&(st.updateMultisampleRenderTarget(Ce),st.updateRenderTargetMipmap(Ce))}B.setRenderTarget(we,Fe,Ye),B.setClearColor(L,ee),ft!==void 0&&(ae.viewport=ft),B.toneMapping=it}function nr(N,V,fe){const ae=V.isScene===!0?V.overrideMaterial:null;for(let re=0,Ce=N.length;re<Ce;re++){const Xe=N[re],{object:we,geometry:Fe,group:Ye}=Xe;let it=Xe.material;it.allowOverride===!0&&ae!==null&&(it=ae),we.layers.test(fe.layers)&&ho(we,V,fe,Fe,it,Ye)}}function ho(N,V,fe,ae,re,Ce){K!==null&&re.isNodeMaterial&&K.setObject(N,re),N.onBeforeRender(B,V,fe,ae,re,Ce),N.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),re.onBeforeRender(B,V,fe,ae,N,Ce),re.transparent===!0&&re.side===La&&re.forceSinglePass===!1?(re.side=ai,re.needsUpdate=!0,B.renderBufferDirect(fe,V,ae,re,N,Ce),re.side=Zs,re.needsUpdate=!0,B.renderBufferDirect(fe,V,ae,re,N,Ce),re.side=La):B.renderBufferDirect(fe,V,ae,re,N,Ce),N.onAfterRender(B,V,fe,ae,re,Ce)}function po(N){let V=0;for(const fe of N)fe.texture!==null&&V++;return V}function Ba(N,V,fe){V.isScene!==!0&&(V=hn);const ae=Je.get(N),re=P.state.lights,Ce=P.state.shadowsArray,Xe=re.state.version,we=xe.getParameters(N,re.state,Ce,V,fe,P.state.lightProbeGridArray),Fe=xe.getProgramCacheKey(we);let Ye=ae.programs;ae.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?V.environment:null,ae.fog=V.fog;const it=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;ae.envMap=I.get(N.envMap||ae.environment,it),ae.envMapRotation=ae.environment!==null&&N.envMap===null?V.environmentRotation:N.envMapRotation,Ye===void 0&&(N.addEventListener("dispose",Ot),Ye=new Map,ae.programs=Ye,ae.programVariants=new Map);let ft=Ye.get(Fe);if(ft!==void 0){if(ae.currentProgram===ft&&ae.lightsStateVersion===Xe)return go(N,we),ft}else we.uniforms=xe.getUniforms(N),K!==null&&N.isNodeMaterial&&K.build(N,fe,we),N.onBeforeCompile(we,B),ft=xe.acquireProgram(we,Fe),Ye.set(Fe,ft),ae.uniforms=we.uniforms;const Pe=ae.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Pe.clippingPlanes=ge.uniform),go(N,we),ae.needsLights=Mn(N),ae.lightsStateVersion=Xe,ae.needsLights&&(Pe.ambientLightColor.value=re.state.ambient,Pe.lightProbe.value=re.state.probe,Pe.sunLights.value=re.state.sun,Pe.sunLightShadows.value=re.state.sunShadow,Pe.directionalLights.value=re.state.directional,Pe.directionalLightShadows.value=re.state.directionalShadow,Pe.spotLights.value=re.state.spot,Pe.spotLightShadows.value=re.state.spotShadow,Pe.rectAreaLights.value=re.state.rectArea,Pe.ltc_1.value=re.state.rectAreaLTC1,Pe.ltc_2.value=re.state.rectAreaLTC2,Pe.pointLights.value=re.state.point,Pe.pointLightShadows.value=re.state.pointShadow,Pe.hemisphereLights.value=re.state.hemi,Pe.sunShadowMatrix.value=re.state.sunShadowMatrix,Pe.sunShadowCascade.value=re.state.sunShadowCascade,Pe.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Pe.spotLightMatrix.value=re.state.spotLightMatrix,Pe.spotLightMap.value=re.state.spotLightMap,Pe.pointShadowMatrix.value=re.state.pointShadowMatrix),ae.numLightProbeGrids=po(P.state.lightProbeGridArray),ae.currentProgram=ft,ae.uniformsList=null,ft}function mo(N,V,fe,ae,re){const Ce=Je.get(N),Xe=Ce.currentProgram.id+","+ae+","+re;let we=Ce.programVariants.get(Xe);return we===void 0?(we=Ba(N,V,fe),Ce.programVariants.set(Xe,we)):(Ce.currentProgram=we,Ce.uniformsList=null,Ce.outputColorSpace=ae,Ce.toneMapping=re),we}function ir(N){if(N.uniformsList===null){const V=N.currentProgram.getUniforms();N.uniformsList=yu.seqWithValue(V.seq,N.uniforms)}return N.uniformsList}function go(N,V){const fe=Je.get(N);fe.outputColorSpace=V.outputColorSpace,fe.batching=V.batching,fe.batchingColor=V.batchingColor,fe.instancing=V.instancing,fe.instancingColor=V.instancingColor,fe.instancingMorph=V.instancingMorph,fe.skinning=V.skinning,fe.morphTargets=V.morphTargets,fe.morphNormals=V.morphNormals,fe.morphColors=V.morphColors,fe.morphTargetsCount=V.morphTargetsCount,fe.numClippingPlanes=V.numClippingPlanes,fe.numIntersection=V.numClipIntersection,fe.vertexAlphas=V.vertexAlphas,fe.vertexTangents=V.vertexTangents,fe.toneMapping=V.toneMapping}function Al(N,V,fe,ae,re){V.isScene!==!0&&(V=hn),st.resetTextureUnits();const Ce=V.fog,Xe=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?V.environment:null,we=$===null?B.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Rt.workingColorSpace,Fe=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,Ye=I.get(ae.envMap||Xe,Fe),it=ae.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,ft=!!fe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Pe=!!fe.morphAttributes.position,_t=!!fe.morphAttributes.normal,an=!!fe.morphAttributes.color;let Gt=Oa;ae.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Gt=B.toneMapping);const At=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,sn=At!==void 0?At.length:0,je=Je.get(ae),bn=P.state.lights;if(Bt===!0&&(Ut===!0||N!==ue)){const Jt=N===ue&&ae.id===te;ge.setState(ae,N,Jt)}let wt=!1,ha=!1;ae.version===je.__version?je.needsLights&&je.lightsStateVersion!==bn.state.version||re.isBatchedMesh&&je.batching===!1||!re.isBatchedMesh&&je.batching===!0||re.isBatchedMesh&&je.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&je.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&je.instancing===!1||!re.isInstancedMesh&&je.instancing===!0||re.isSkinnedMesh&&je.skinning===!1||!re.isSkinnedMesh&&je.skinning===!0||re.isInstancedMesh&&je.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&je.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&je.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&je.instancingMorph===!1&&re.morphTexture!==null||je.envMap!==Ye||ae.fog===!0&&je.fog!==Ce||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==ge.numPlanes||je.numIntersection!==ge.numIntersection)||je.vertexAlphas!==it||je.vertexTangents!==ft||je.morphTargets!==Pe||je.morphNormals!==_t||je.morphColors!==an||je.morphTargetsCount!==sn||je.numLightProbeGrids!==po(P.state.lightProbeGridArray)?wt=!0:(je.outputColorSpace!==we||je.toneMapping!==Gt)&&(ha=!0):(wt=!0,je.__version=ae.version);let rt=je.currentProgram;(wt===!0||ha===!0)&&(rt=ha===!0?mo(ae,V,re,we,Gt):Ba(ae,V,re),K&&ae.isNodeMaterial&&K.onUpdateProgram(ae,rt,je));let Es=!1,ri=!1,vi=!1;const dt=rt.getUniforms(),Pt=je.uniforms;if(Ie.useProgram(rt.program)&&(Es=!0,ri=!0,vi=!0),ae.id!==te&&(te=ae.id,ri=!0),Es||ue!==N){Ie.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),dt.setValue(Y,"projectionMatrix",N.projectionMatrix),dt.setValue(Y,"viewMatrix",N.matrixWorldInverse);const cn=dt.map.cameraPosition;cn!==void 0&&cn.setValue(Y,dn.setFromMatrixPosition(N.matrixWorld)),qt.logarithmicDepthBuffer&&dt.setValue(Y,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&dt.setValue(Y,"isOrthographic",N.isOrthographicCamera===!0),ue!==N&&(ue=N,ri=!0,vi=!0)}if(je.needsLights&&(bn.state.sunShadowMap.length>0&&dt.setValue(Y,"sunShadowMap",bn.state.sunShadowMap,st),bn.state.directionalShadowMap.length>0&&dt.setValue(Y,"directionalShadowMap",bn.state.directionalShadowMap,st),bn.state.spotShadowMap.length>0&&dt.setValue(Y,"spotShadowMap",bn.state.spotShadowMap,st),bn.state.pointShadowMap.length>0&&dt.setValue(Y,"pointShadowMap",bn.state.pointShadowMap,st)),re.isSkinnedMesh){dt.setOptional(Y,re,"bindMatrix"),dt.setOptional(Y,re,"bindMatrixInverse");const Jt=re.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),dt.setValue(Y,"boneTexture",Jt.boneTexture,st))}re.isBatchedMesh&&(dt.setOptional(Y,re,"batchingTexture"),dt.setValue(Y,"batchingTexture",re._matricesTexture,st),dt.setOptional(Y,re,"batchingIdTexture"),dt.setValue(Y,"batchingIdTexture",re._indirectTexture,st),dt.setOptional(Y,re,"batchingColorTexture"),re._colorsTexture!==null&&dt.setValue(Y,"batchingColorTexture",re._colorsTexture,st));const Qn=fe.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&me.update(re,fe,rt),(ri||je.receiveShadow!==re.receiveShadow)&&(je.receiveShadow=re.receiveShadow,dt.setValue(Y,"receiveShadow",re.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&V.environment!==null&&(Pt.envMapIntensity.value=V.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=fC()),ri){if(dt.setValue(Y,"toneMappingExposure",B.toneMappingExposure),je.needsLights&&Li(Pt,vi),Ce&&ae.fog===!0&&Ne.refreshFogUniforms(Pt,Ce),Ne.refreshMaterialUniforms(Pt,ae,Te,Ee,P.state.transmissionRenderTarget[N.id]),je.needsLights&&je.numLightProbeGrids>0){const Jt=D;let cn=0;for(const _i of P.state.lightProbeGridArray)_i.texture!==null&&(Jt.textures[cn]=_i.texture,Jt.min[cn]=_i.boundingBox.min,Jt.max[cn]=_i.boundingBox.max,Jt.resolution[cn]=_i.resolution,cn++);for(const _i in Jt)Jt[_i].length=cn;Pt.probesSH.value=Jt.textures,Pt.probesMin.value=Jt.min,Pt.probesMax.value=Jt.max,Pt.probesResolution.value=Jt.resolution}yu.upload(Y,ir(je),Pt,st)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(yu.upload(Y,ir(je),Pt,st),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&dt.setValue(Y,"center",re.center),dt.setValue(Y,"modelViewMatrix",re.modelViewMatrix),dt.setValue(Y,"normalMatrix",re.normalMatrix),dt.setValue(Y,"modelMatrix",re.matrixWorld),ae.uniformsGroups!==void 0){const Jt=ae.uniformsGroups;for(let cn=0,_i=Jt.length;cn<_i;cn++){const Rl=Jt[cn];Ke.update(Rl,rt),Ke.bind(Rl,rt)}}return rt}function Li(N,V){N.ambientLightColor.needsUpdate=V,N.lightProbe.needsUpdate=V,N.sunLights.needsUpdate=V,N.sunLightShadows.needsUpdate=V,N.directionalLights.needsUpdate=V,N.directionalLightShadows.needsUpdate=V,N.pointLights.needsUpdate=V,N.pointLightShadows.needsUpdate=V,N.spotLights.needsUpdate=V,N.spotLightShadows.needsUpdate=V,N.rectAreaLights.needsUpdate=V,N.hemisphereLights.needsUpdate=V}function Mn(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(N,V,fe){const ae=Je.get(N);ae.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),Je.get(N.texture).__webglTexture=V,Je.get(N.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:fe,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,V){const fe=Je.get(N);fe.__webglFramebuffer=V,fe.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(N,V=0,fe=0){$=N,j=V,q=fe;let ae=null,re=!1,Ce=!1;if(N){const we=Je.get(N);if(we.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(Y.FRAMEBUFFER,we.__webglFramebuffer),Se.copy(N.viewport),ke.copy(N.scissor),et=N.scissorTest,Ie.viewport(Se),Ie.scissor(ke),Ie.setScissorTest(et),te=-1;return}else if(we.__webglFramebuffer===void 0)st.setupRenderTarget(N);else if(we.__hasExternalTextures)st.rebindTextures(N,Je.get(N.texture).__webglTexture,Je.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const it=N.depthTexture;if(we.__boundDepthTexture!==it){if(it!==null&&Je.has(it)&&(N.width!==it.image.width||N.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(N)}}const Fe=N.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ce=!0);const Ye=Je.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Ye[V])?ae=Ye[V][fe]:ae=Ye[V],re=!0):N.samples>0&&st.useMultisampledRTT(N)===!1?ae=Je.get(N).__webglMultisampledFramebuffer:Array.isArray(Ye)?ae=Ye[fe]:ae=Ye,Se.copy(N.viewport),ke.copy(N.scissor),et=N.scissorTest}else Se.copy(ye).multiplyScalar(Te).floor(),ke.copy(Ge).multiplyScalar(Te).floor(),et=St;if(fe!==0&&(ae=de),Ie.bindFramebuffer(Y.FRAMEBUFFER,ae)&&Ie.drawBuffers(N,ae),Ie.viewport(Se),Ie.scissor(ke),Ie.setScissorTest(et),re){const we=Je.get(N.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+V,we.__webglTexture,fe)}else if(Ce){const we=V;for(let Fe=0;Fe<N.textures.length;Fe++){const Ye=Je.get(N.textures[Fe]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Fe,Ye.__webglTexture,fe,we)}}else if(N!==null&&fe!==0){const we=Je.get(N.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,we.__webglTexture,fe)}te=-1};function Ln(N){const V=Je.get(N);return(V.__readFormat!==N.format||V.__readType!==N.type)&&(V.__readFormat=N.format,V.__readType=N.type,V.__formatReadable=qt.textureFormatReadable(N.format),V.__typeReadable=qt.textureTypeReadable(N.type)),V}this.readRenderTargetPixels=function(N,V,fe,ae,re,Ce,Xe,we=0){if(!(N&&N.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Je.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Xe!==void 0&&(Fe=Fe[Xe],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){Ie.bindFramebuffer(Y.FRAMEBUFFER,Fe);try{const Ye=N.textures[we],it=Ye.format,ft=Ye.type;N.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+we);const Pe=Ln(Ye);if(Pe.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=N.width-ae&&fe>=0&&fe<=N.height-re&&Y.readPixels(V,fe,ae,re,Re.convert(it),Re.convert(ft),Ce)}finally{const Ye=$!==null?Je.get($).__webglFramebuffer:null;Ie.bindFramebuffer(Y.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(N,V,fe,ae,re,Ce,Xe,we=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Je.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Xe!==void 0&&(Fe=Fe[Xe],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(V>=0&&V<=N.width-ae&&fe>=0&&fe<=N.height-re){Ie.bindFramebuffer(Y.FRAMEBUFFER,Fe);const Ye=N.textures[we],it=Ye.format,ft=Ye.type;N.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+we);const Pe=Ln(Ye);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _t=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,_t),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ce.byteLength,Y.STREAM_READ),Y.readPixels(V,fe,ae,re,Re.convert(it),Re.convert(ft),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);const an=$!==null?Je.get($).__webglFramebuffer:null;Ie.bindFramebuffer(Y.FRAMEBUFFER,an);const Gt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await wE(Y,Gt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,_t),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ce),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(_t),Y.deleteSync(Gt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,V=null,fe=0){const ae=Math.pow(2,-fe),re=Math.floor(N.image.width*ae),Ce=Math.floor(N.image.height*ae),Xe=V!==null?V.x:0,we=V!==null?V.y:0;st.setTexture2D(N,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,fe,0,0,Xe,we,re,Ce),Ie.unbindTexture()},this.copyTextureToTexture=function(N,V,fe=null,ae=null,re=0,Ce=0){let Xe,we,Fe,Ye,it,ft,Pe,_t,an;const Gt=N.isCompressedTexture?N.mipmaps[Ce]:N.image;if(fe!==null)Xe=fe.max.x-fe.min.x,we=fe.max.y-fe.min.y,Fe=fe.isBox3?fe.max.z-fe.min.z:1,Ye=fe.min.x,it=fe.min.y,ft=fe.isBox3?fe.min.z:0;else{const dt=Math.pow(2,-re);Xe=Math.floor(Gt.width*dt),we=Math.floor(Gt.height*dt),N.isDataArrayTexture?Fe=Gt.depth:N.isData3DTexture?Fe=Math.floor(Gt.depth*dt):Fe=1,Ye=0,it=0,ft=0}ae!==null?(Pe=ae.x,_t=ae.y,an=ae.z):(Pe=0,_t=0,an=0);const At=Re.convert(V.format),sn=Re.convert(V.type);let je;V.isData3DTexture?(st.setTexture3D(V,0),je=Y.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(st.setTexture2DArray(V,0),je=Y.TEXTURE_2D_ARRAY):(st.setTexture2D(V,0),je=Y.TEXTURE_2D),Ie.activeTexture(Y.TEXTURE0),Ie.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,V.flipY),Ie.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Ie.pixelStorei(Y.UNPACK_ALIGNMENT,V.unpackAlignment);const bn=Ie.getParameter(Y.UNPACK_ROW_LENGTH),wt=Ie.getParameter(Y.UNPACK_IMAGE_HEIGHT),ha=Ie.getParameter(Y.UNPACK_SKIP_PIXELS),rt=Ie.getParameter(Y.UNPACK_SKIP_ROWS),Es=Ie.getParameter(Y.UNPACK_SKIP_IMAGES);Ie.pixelStorei(Y.UNPACK_ROW_LENGTH,Gt.width),Ie.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Gt.height),Ie.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ye),Ie.pixelStorei(Y.UNPACK_SKIP_ROWS,it),Ie.pixelStorei(Y.UNPACK_SKIP_IMAGES,ft);const ri=N.isDataArrayTexture||N.isData3DTexture,vi=V.isDataArrayTexture||V.isData3DTexture;if(N.isDepthTexture){const dt=Je.get(N),Pt=Je.get(V),Qn=Je.get(dt.__renderTarget),Jt=Je.get(Pt.__renderTarget);Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,Qn.__webglFramebuffer),Ie.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let cn=0;cn<Fe;cn++)ri&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Je.get(N).__webglTexture,re,ft+cn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Je.get(V).__webglTexture,Ce,an+cn)),Y.blitFramebuffer(Ye,it,Ye+Xe,it+we,Pe,_t,Pe+Xe,_t+we,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(re!==0||N.isRenderTargetTexture||Je.has(N)){const dt=Je.get(N),Pt=Je.get(V);Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,X),Ie.bindFramebuffer(Y.DRAW_FRAMEBUFFER,le);for(let Qn=0;Qn<Fe;Qn++)ri?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,dt.__webglTexture,re,ft+Qn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,dt.__webglTexture,re),vi?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Pt.__webglTexture,Ce,an+Qn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Pt.__webglTexture,Ce),re!==0?Y.blitFramebuffer(Ye,it,Ye+Xe,it+we,Pe,_t,Pe+Xe,_t+we,Y.COLOR_BUFFER_BIT,Y.NEAREST):vi?Y.copyTexSubImage3D(je,Ce,Pe,_t,an+Qn,Ye,it,Xe,we):Y.copyTexSubImage2D(je,Ce,Pe,_t,Ye,it,Xe,we);Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else vi?N.isDataTexture||N.isData3DTexture?Y.texSubImage3D(je,Ce,Pe,_t,an,Xe,we,Fe,At,sn,Gt.data):V.isCompressedArrayTexture?Y.compressedTexSubImage3D(je,Ce,Pe,_t,an,Xe,we,Fe,At,Gt.data):Y.texSubImage3D(je,Ce,Pe,_t,an,Xe,we,Fe,At,sn,Gt):N.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ce,Pe,_t,Xe,we,At,sn,Gt.data):N.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ce,Pe,_t,Gt.width,Gt.height,At,Gt.data):Y.texSubImage2D(Y.TEXTURE_2D,Ce,Pe,_t,Xe,we,At,sn,Gt);Ie.pixelStorei(Y.UNPACK_ROW_LENGTH,bn),Ie.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,wt),Ie.pixelStorei(Y.UNPACK_SKIP_PIXELS,ha),Ie.pixelStorei(Y.UNPACK_SKIP_ROWS,rt),Ie.pixelStorei(Y.UNPACK_SKIP_IMAGES,Es),Ce===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&Y.generateMipmap(je),Ie.unbindTexture()},this.initRenderTarget=function(N){Je.get(N).__webglFramebuffer===void 0&&st.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?st.setTextureCube(N,0):N.isData3DTexture?st.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?st.setTexture2DArray(N,0):st.setTexture2D(N,0),Ie.unbindTexture()},this.resetState=function(){j=0,q=0,$=null,Ie.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(t),i.unpackColorSpace=Rt._getUnpackColorSpace()}}function hC(){const o=Dt.useRef(null);return Dt.useEffect(()=>{const t=o.current;if(!t||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let r;try{r=new dC({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return}r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.setSize(window.innerWidth,window.innerHeight),r.setClearColor(0,0),t.appendChild(r.domElement);const l=new jE,f=new Ni(42,window.innerWidth/window.innerHeight,.1,100);f.position.set(0,0,14);const d=new gT(16775920,1.35);l.add(d);const h=new F_(16777215,1.9);h.position.set(8,10,10),l.add(h);const m=new F_(1789439,1.15);m.position.set(-9,-4,6),l.add(m);const g=new pT(16040980,1.1,30);g.position.set(4,-6,8),l.add(g);const x=new hl;l.add(x);const v=new uu({color:1789439,roughness:.28,metalness:.18,transparent:!0,opacity:.16}),_=new Xi(new Wp(1.55,.42,120,20),v);_.position.set(5.4,2.1,-3.5),x.add(_);const T=new uu({color:13082960,roughness:.24,metalness:.65,transparent:!0,opacity:.28}),R=new Xi(new Xp(2.35,.075,24,96),T);R.position.set(-5.6,-1.8,-4.2),R.rotation.set(.7,.4,.2),x.add(R);const U=new uu({color:16040980,roughness:.22,metalness:.12,transparent:!0,opacity:.24}),M=new Xi(new kp(.85,0),U);M.position.set(-4.8,3.3,-2.5),x.add(M);const y=[],C=new Vp(.42,1),O=new Gp(.22,.72,8,16),D=[1789439,13082960,16040980,8162552];[{x:6.2,y:-3.1,z:-2.8,geo:C,scale:1.05,speed:.6},{x:-6.5,y:.6,z:-3.2,geo:O,scale:.95,speed:.45},{x:2.2,y:4.1,z:-5,geo:C,scale:.8,speed:.75},{x:-1.8,y:-4.1,z:-4.4,geo:O,scale:.85,speed:.52}].forEach(($,te)=>{const ue=new uu({color:D[te%D.length],roughness:.3,metalness:.25,transparent:!0,opacity:.22}),Se=new Xi($.geo,ue);Se.position.set($.x,$.y,$.z),Se.scale.setScalar($.scale),x.add(Se),y.push({mesh:Se,basePos:$,phase:te*1.4})});let P=0,S=0,w=0,W=0,B=0,G=0,K=0;const de=$=>{P=($.clientX/window.innerWidth-.5)*2,S=($.clientY/window.innerHeight-.5)*2},X=()=>{const $=document.documentElement.scrollHeight-window.innerHeight;G=$>0?window.scrollY/$:0},le=()=>{f.aspect=window.innerWidth/window.innerHeight,f.updateProjectionMatrix(),r.setSize(window.innerWidth,window.innerHeight)};window.addEventListener("pointermove",de,{passive:!0}),window.addEventListener("scroll",X,{passive:!0}),window.addEventListener("resize",le),X();const j=new _T,q=()=>{K=window.requestAnimationFrame(q);const $=j.getElapsedTime();w+=(P-w)*.05,W+=(S-W)*.05,B+=(G-B)*.08,f.position.x=w*.65,f.position.y=-W*.45-B*1.6,f.lookAt(0,-B*1.1,0),_.rotation.x=$*.18+B*Math.PI*1.3,_.rotation.y=$*.24+w*.35,_.position.y=2.1-B*3.8+Math.sin($*.7)*.22,R.rotation.x=.7+B*Math.PI*.9+W*.25,R.rotation.y=.4+$*.2,R.position.y=-1.8+B*2.6+Math.cos($*.6)*.2,M.rotation.x=$*.35+B*2.4,M.rotation.z=$*.28,M.position.y=3.3-B*5.2+Math.sin($*.9+1)*.25,y.forEach(({mesh:te,basePos:ue,phase:Se})=>{te.rotation.x=$*ue.speed+B*2.2,te.rotation.y=$*ue.speed*.8,te.position.y=ue.y+Math.sin($*.85+Se)*.28-B*(Se%2===0?1.8:-1.5)}),r.render(l,f)};return q(),()=>{window.cancelAnimationFrame(K),window.removeEventListener("pointermove",de),window.removeEventListener("scroll",X),window.removeEventListener("resize",le),l.traverse($=>{$.geometry&&$.geometry.dispose(),$.material&&(Array.isArray($.material)?$.material.forEach(te=>te.dispose()):$.material.dispose())}),r.dispose(),r.domElement&&r.domElement.parentNode===t&&t.removeChild(r.domElement)}},[]),E.jsx("div",{ref:o,className:"scene-3d-backdrop","aria-hidden":"true"})}const mt={eyebrow:"HELLO, I'M",firstName:"SY",lastName:"RACKDY.",fullName:"Sy Rackdy",role:"Content Creator & Digital Marketer",tagline:"Turning creative ideas into content that connects, engages and inspires.",location:"Phnom Penh, Cambodia",email:"syrackdy@gmail.com",phone:"+855 95 626 280",cvUrl:"/images/CV/Sy_Rackdy_CV.pdf",heroImage:"/images/hero-selfie.png",avatarIcon:"/images/Icon_logo.png",navLinks:[{label:"About",href:"#about",id:"about"},{label:"Work",href:"#work",id:"work"},{label:"Experience",href:"#experience",id:"experience"},{label:"Skills",href:"#skills",id:"skills"}],heroStats:[{value:"6+",label:"Months of experience",icon:"briefcase"},{value:"98K",label:"Highest video views",icon:"eye"},{value:"02",label:"Social platforms",sublabel:"(TikTok & Facebook)",icon:"platforms"}],aboutParagraphs:["I'm Sy Rackdy, a Content Creator and Digital Marketer based in Phnom Penh, Cambodia, with over 6 months of hands-on experience in social media content creation.","I specialize in content planning, scriptwriting, short-form video production, video editing, and visual design for TikTok and Facebook.","I'm passionate about transforming creative ideas into engaging content that connects with audiences and supports brand growth."],workFilters:["All","Video","Design","Campaign"],selectedWorks:[{id:"edu-content",title:"Educational Content",subtitle:"UX/UI, Design, AI, Tips, etc.",category:"Video",badge:"98K",imageSrc:"/images/image-d-4.jpg",imageAlt:"Digital marketing analytics and brand growth visual showcase",accent:"cobalt",summary:"Short-form educational reels crafted with strong 3-second Khmer hooks, clear visual pacing, and actionable takeaways for students and aspiring designers.",deliverables:["Khmer Script","On-Camera Host","CapCut Motion Edit"]},{id:"promo-campaign",title:"Promotional Campaign",subtitle:"Course & Class Announcement",category:"Campaign",badge:"Promo",imageSrc:"/images/image-d-3.jpg",imageAlt:"Digital marketing strategy and creative campaign visual",accent:"blue-card",summary:"End-to-end course launch assets pairing high-contrast announcement visuals with short-form teaser reels across TikTok and Facebook.",deliverables:["Campaign Plan","Launch Visuals","CTA Copywriting"]},{id:"entertainment-skit",title:"Entertainment Content",subtitle:"Workplace & Relatable Skits",category:"Video",badge:"Creative",imageSrc:"/images/hero-selfie.png",imageAlt:"Sy Rackdy creating social media smartphone content",isCutoutPortrait:!0,accent:"warm",summary:"Relatable workplace and student-life skits scripted and coordinated with teammates to drive organic shares and community engagement.",deliverables:["Storyboarding","Shoot Coordination","Sound & Pacing"]},{id:"graphic-design",title:"Graphic Design",subtitle:"Social Media Poster & Announcement",category:"Design",badge:"Design",imageSrc:"/images/image-d-2.jpg",imageAlt:"Professional graphic design poster artwork",accent:"yellow",summary:"Clean, scroll-stopping social posters and announcement layouts created in Canva and Adobe Photoshop for consistent brand identity.",deliverables:["Canva & Photoshop","Poster Series","Typography Hierarchy"]},{id:"content-planning",title:"Content Planning",subtitle:"Weekly & Monthly Content Plan",category:"Campaign",badge:"Plan",isCalendarPreview:!0,accent:"emerald",summary:"Structured weekly and monthly content calendars balancing educational, tips-sharing, prompt, and promotional formats with clear posting statuses.",deliverables:["Google Sheets","Content Pillars","Publishing Schedule"]},{id:"video-editing",title:"Video Editing",subtitle:"Cut · Motion · Subtitle · Sound",category:"Video",badge:"Edit",imageSrc:"/images/image-d-1.jpg",imageAlt:"Content creator desk setup with DSLR camera, microphone, and laptop editing timeline",accent:"dark",summary:"Dynamic vertical video editing combining rhythmic cuts, animated Khmer/English subtitles, b-roll overlays, and SFX timing.",deliverables:["CapCut","Clipchamp","DaVinci (Basic)"]}],motionReels:[{id:"reel-1",title:"Educational Reel",subtitle:"UX/UI & Branding Tips · 98K Views",category:"Video Reel",videoSrc:"/images/video1.mp4",summary:"Short-form educational reel crafted with a strong opening hook, clear visual contrast, and crisp subtitle pacing for TikTok and Facebook.",deliverables:["Khmer Script","On-Camera Host","CapCut Edit"]},{id:"reel-2",title:"Course Announcement",subtitle:"Future.bit Academy Promo",category:"Video Reel",videoSrc:"/images/video2.mp4",summary:"Promotional announcement reel highlighting course benefits and clear calls to action for prospective students.",deliverables:["Campaign Hook","Motion Captions","CTA Copy"]},{id:"reel-3",title:"Workplace Skit",subtitle:"Relatable Entertainment Content",category:"Video Reel",videoSrc:"/images/video3.mp4",summary:"Lighthearted team skit designed to boost organic shares, relatability, and brand personality on social media.",deliverables:["Storyboarding","Team Shoot","Sound Timing"]},{id:"reel-4",title:"Design Tips & Q&A",subtitle:"Student & Creator Insights",category:"Video Reel",videoSrc:"/images/video4.mp4",summary:"Community Q&A and practical design tips presented with clean framing and fast-paced visual cutaways.",deliverables:["Q&A Script","Vertical Framing","Visual Callouts"]},{id:"reel-5",title:"IT & Career Reel",subtitle:"Cut · Motion · Subtitle · Sound",category:"Video Reel",videoSrc:"/images/video5.mp4",summary:"Dynamic vertical edit combining rhythmic cuts, animated subtitles, and engaging storytelling for social feeds.",deliverables:["CapCut","Subtitle Motion","Audio Mixing"]}],experiences:[{organization:"Future.bit Academy",shortBadge:"future.bit",role:"Content Creator & Digital Marketing",duration:"6+ months",period:"Jul – Present · 2026",highlights:["Developed weekly and monthly social media content plans across educational, branding, Q&A, and promotional pillars.","Researched content trends and generated creative video concepts tailored for TikTok and Facebook.","Wrote Khmer scripts and captions including opening hooks, key messages, and calls to action.","Created storyboards, shot plans, moodboards, and coordinated video production with the team.","Presented on-camera and edited short-form vertical videos in CapCut.","Designed promotional posters and social media graphics in Canva and Adobe Photoshop.","Managed content scheduling, publishing, and production task tracking."]}],education:[{institution:"BELTEI International University",degrees:[{title:"Associate Degree",detail:"Information Technology & Science · 2024 – 2026"},{title:"Bachelor's Degree",detail:"Ongoing"}]},{institution:"Samdech Techo Hun Sen Soung High School",degrees:[{title:"High School Diploma",detail:"Completed 2024"}]}],toolsStrip:[{name:"CapCut",abbr:"CC",color:"#111111",bg:"#F4F4F5"},{name:"Photoshop",abbr:"Ps",color:"#31A8FF",bg:"#001E36"},{name:"Canva",abbr:"Canva",color:"#FFFFFF",bg:"#00C4CC"},{name:"DaVinci",abbr:"DR",color:"#F4C414",bg:"#1E293B"},{name:"Google Sheets",abbr:"Sheets",color:"#FFFFFF",bg:"#0F9D58"},{name:"AI Tools",abbr:"AI",color:"#111111",bg:"#E6F4EA"}],skillGroups:[{category:"Content Creation",icon:"pen",items:["Scriptwriting","Storytelling","Storyboarding","On-camera"]},{category:"Digital Marketing",icon:"chart",items:["Content Strategy","Trend Research","Campaign Planning"]},{category:"Video Editing",icon:"video",items:["CapCut","Clipchamp","DaVinci (Basic)"]},{category:"Graphic Design",icon:"palette",items:["Canva","Photoshop"]},{category:"Social Media",icon:"share",items:["TikTok","Facebook"]},{category:"Productivity",icon:"grid",items:["Google Sheets","Content Calendar","AI Tools"]}],workflowCards:[{title:"Studio & Creator Setup",subtitle:"DSLR camera, wireless mic, lighting & smartphone rig",tag:"Production",imageSrc:"/images/image-d-1.jpg",imageAlt:"Content creator desk with DSLR camera, wireless microphone, and editing laptop"},{title:"Visual Design & Strategy",subtitle:"Brand graphics, campaign messaging & audience growth",tag:"Creative & Growth",imageSrc:"/images/image-d-2.jpg",imageAlt:"Graphic design studio showcase poster"},{title:"Content Plan Checklist",subtitle:"Idea → Script → Shoot → Edit → Publish",tag:"Workflow",isChecklist:!0}],achievements:[{target:98,suffix:"K",label:"Highest video views",icon:"trophy"},{target:116,suffix:"+",label:"TikTok followers (Early stage)",icon:"trend"},{target:50,suffix:"+",label:"Videos produced (Educational, Promo, Entertainment)",icon:"play"}],contentCalendar:[{day:"Mon",type:"Educational",topic:"Good vs Bad UX/UI Design",format:"Reel",status:"Posted"},{day:"Tue",type:"Tips Sharing",topic:"4 Tips Poster Design Professional",format:"Image",status:"Posted"},{day:"Wed",type:"Prompt Sharing",topic:"3 Prompts for Content Calendar",format:"Image",status:"Posted"}]};function pC({activeSection:o,progress:t,scrolled:i,onOpenContact:r}){return E.jsxs("header",{className:`site-header anim-header ${i?"is-scrolled":""}`,children:[E.jsx("div",{className:"scroll-progress-bar",style:{transform:`scaleX(${t})`},"aria-hidden":"true"}),E.jsxs("div",{className:"container header-inner",children:[E.jsx("a",{href:"#top",className:"brand-mark anim-nav-item",style:{"--delay":"0ms"},"aria-label":"Sy Rackdy home",children:"SR"}),E.jsxs("nav",{className:"site-nav","aria-label":"Primary navigation",children:[E.jsx("ul",{className:"nav-list",children:mt.navLinks.map((l,f)=>{const d=o===l.id;return E.jsx("li",{className:"anim-nav-item",style:{"--delay":`${70+f*55}ms`},children:E.jsx("a",{href:l.href,className:`nav-link ${d?"is-active":""}`,"aria-current":d?"location":void 0,children:l.label})},l.href)})}),E.jsx("button",{type:"button",onClick:r,className:"btn-contact anim-nav-item",style:{"--delay":"260ms"},"aria-label":`Contact ${mt.fullName}`,children:"Contact"})]})]})]})}function ca({children:o,className:t="",style:i,maxTilt:r=8,liftPx:l=6,glare:f=!0,onClick:d,role:h,tabIndex:m,onKeyDown:g,"aria-label":x}){const v=Dt.useRef(null),_=Dt.useRef(null),[T,R]=Dt.useState(!1);Dt.useEffect(()=>{const y=window.matchMedia("(hover: hover) and (pointer: fine)"),C=window.matchMedia("(prefers-reduced-motion: reduce)"),O=()=>R(y.matches&&!C.matches);return O(),y.addEventListener("change",O),C.addEventListener("change",O),()=>{y.removeEventListener("change",O),C.removeEventListener("change",O)}},[]);const U=y=>{if(!T||!v.current)return;const C=v.current.getBoundingClientRect(),O=(y.clientX-C.left)/C.width,D=(y.clientY-C.top)/C.height,F=(O-.5)*2,P=(D-.5)*2,S=(F*r).toFixed(2),w=(-P*r).toFixed(2);v.current.style.transform=`perspective(950px) rotateX(${w}deg) rotateY(${S}deg) translate3d(0, -${l}px, 12px)`,f&&_.current&&(_.current.style.opacity="1",_.current.style.background=`radial-gradient(circle at ${(O*100).toFixed(1)}% ${(D*100).toFixed(1)}%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.08) 45%, transparent 72%)`)},M=()=>{v.current&&(v.current.style.transform="",f&&_.current&&(_.current.style.opacity="0"))};return E.jsxs("div",{ref:v,className:`tilt-3d-card ${t}`.trim(),style:i,onPointerMove:U,onPointerLeave:M,onClick:d,role:h,tabIndex:m,onKeyDown:g,"aria-label":x,children:[o,f&&E.jsx("span",{ref:_,className:"tilt-3d-glare","aria-hidden":"true"})]})}const Cp=1100,rx=-48,ox=-26,mC=0,lx=44,cx=68,ux=5.5;function mu(o){return(Cp-o)/Cp}function gC({type:o}){return o==="briefcase"?E.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",children:[E.jsx("rect",{x:"3",y:"7",width:"18",height:"13",rx:"2.5"}),E.jsx("path",{d:"M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}),E.jsx("path",{d:"M3 13h18"})]}):o==="eye"?E.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",children:[E.jsx("path",{d:"M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z"}),E.jsx("circle",{cx:"12",cy:"12",r:"3"})]}):E.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",children:[E.jsx("polygon",{points:"12 3 21 8 12 13 3 8 12 3"}),E.jsx("polyline",{points:"3 12.5 12 17.5 21 12.5"}),E.jsx("polyline",{points:"3 17 12 22 21 17"})]})}function vC({onOpenCv:o}){const t=Dt.useRef(null),i=Dt.useRef(null),r=Dt.useRef(null),l=Dt.useRef(null),f=Dt.useRef(null),d=Dt.useRef(null),h=Dt.useRef(null),[m,g]=Dt.useState(!1);return Dt.useEffect(()=>{const x=window.matchMedia("(hover: hover) and (pointer: fine)"),v=window.matchMedia("(prefers-reduced-motion: reduce)"),_=()=>{g(x.matches&&!v.matches)};return _(),x.addEventListener("change",_),v.addEventListener("change",_),()=>{x.removeEventListener("change",_),v.removeEventListener("change",_)}},[]),Dt.useEffect(()=>{const x=i.current,v=r.current,_=l.current,T=f.current,R=d.current,U=h.current;if(!x||!v||!_||!T||!R||!U)return;const M=(G,K)=>{const de=G*ux,X=-K*ux;x.style.transform=`perspective(${Cp}px) rotateX(${X.toFixed(3)}deg) rotateY(${de.toFixed(3)}deg)`,v.style.transform=`translate3d(${(G*-6).toFixed(2)}px, ${(K*-6).toFixed(2)}px, ${rx}px) scale(${mu(rx).toFixed(5)})`,_.style.transform=`translate3d(${(G*3).toFixed(2)}px, ${(K*3).toFixed(2)}px, ${ox}px) scale(${mu(ox).toFixed(5)})`,T.style.transform=`translate3d(${(G*7).toFixed(2)}px, ${(K*7).toFixed(2)}px, ${mC}px)`,R.style.transform=`translate3d(${(G*13).toFixed(2)}px, ${(K*13).toFixed(2)}px, ${lx}px) scale(${mu(lx).toFixed(5)})`,U.style.transform=`translate3d(${(G*18).toFixed(2)}px, ${(K*18).toFixed(2)}px, ${cx}px) scale(${mu(cx).toFixed(5)})`};if(!m){M(0,0);return}let y=0,C=0,O=0,D=0,F=0;const P=()=>{O+=(y-O)*.1,D+=(C-D)*.1,M(O,D),Math.abs(y-O)>.001||Math.abs(C-D)>.001?F=window.requestAnimationFrame(P):(O=y,D=C,M(O,D),F=0)},S=()=>{F||(F=window.requestAnimationFrame(P))},w=t.current,W=G=>{if(!w)return;const K=w.getBoundingClientRect(),de=((G.clientX-K.left)/K.width-.5)*2,X=((G.clientY-K.top)/K.height-.5)*2;y=Math.max(-1,Math.min(1,de)),C=Math.max(-1,Math.min(1,X)),S()},B=()=>{y=0,C=0,S()};return w==null||w.addEventListener("pointermove",W),w==null||w.addEventListener("pointerleave",B),M(0,0),()=>{w==null||w.removeEventListener("pointermove",W),w==null||w.removeEventListener("pointerleave",B),F&&window.cancelAnimationFrame(F)}},[m]),E.jsx("section",{id:"top",ref:t,className:"hero-section","aria-label":"Hero introduction",children:E.jsxs("div",{className:"container",children:[E.jsxs("div",{className:"hero-grid",children:[E.jsxs("div",{className:"hero-copy",children:[E.jsx("span",{className:"hero-eyebrow-pill anim-hero-fade",style:{"--delay":"30ms"},children:mt.eyebrow}),E.jsxs("h1",{className:"hero-title",children:[E.jsx("span",{className:"hero-title-mask",children:E.jsx("span",{className:"hero-title-line anim-hero-line",style:{"--delay":"80ms"},children:mt.firstName})}),E.jsx("span",{className:"hero-title-mask",children:E.jsx("span",{className:"hero-title-line anim-hero-line",style:{"--delay":"170ms"},children:mt.lastName})})]}),E.jsxs("div",{className:"hero-meta anim-hero-fade",style:{"--delay":"260ms"},children:[E.jsx("p",{className:"hero-role",children:mt.role}),E.jsx("p",{className:"hero-tagline",children:mt.tagline})]}),E.jsxs("div",{className:"hero-cta-row anim-hero-fade",style:{"--delay":"350ms"},children:[E.jsxs("a",{href:"#work",className:"btn-primary-pill",children:["View my work ",E.jsx("span",{className:"btn-arrow","aria-hidden":"true",children:"↗"})]}),E.jsxs("button",{type:"button",onClick:o,className:"btn-outline-pill",children:["Download CV ",E.jsx("span",{className:"btn-arrow-down","aria-hidden":"true",children:"↓"})]})]})]}),E.jsx("div",{className:"hero-visual-wrap anim-hero-stage",children:E.jsxs("div",{ref:i,className:"portrait-3d-stage",children:[E.jsxs("div",{ref:r,className:"layer-cobalt-backdrop","aria-hidden":"true",children:[E.jsx("div",{className:"cobalt-blob-shape"}),E.jsxs("svg",{className:"hero-doodle-rays",viewBox:"0 0 120 120",fill:"none",children:[E.jsx("path",{d:"M22 46 L10 34",stroke:"#1B4DFF",strokeWidth:"4",strokeLinecap:"round"}),E.jsx("path",{d:"M40 24 L38 8",stroke:"#1B4DFF",strokeWidth:"4",strokeLinecap:"round"}),E.jsx("path",{d:"M62 28 L76 16",stroke:"#1B4DFF",strokeWidth:"4",strokeLinecap:"round"})]})]}),E.jsx("div",{ref:l,className:"layer-gold-arc","aria-hidden":"true",children:E.jsx("svg",{viewBox:"0 0 540 680",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:"gold-arc-svg",children:E.jsx("path",{d:"M 118 598 C 36 472, 34 252, 134 128 C 232 6, 424 -4, 536 96",pathLength:"100",stroke:"#C7A150",strokeWidth:"2.8",strokeLinecap:"round",className:"gold-arc-path"})})}),E.jsx("div",{ref:f,className:"layer-portrait",children:E.jsx("img",{src:mt.heroImage,alt:"Sy Rackdy taking a mirror selfie wearing round glasses and holding a gold smartphone",width:"435",height:"595",className:"portrait-img anim-portrait-in",decoding:"async",fetchPriority:"high"})}),E.jsxs("div",{ref:d,className:"layer-collage","aria-hidden":"true",children:[E.jsx("div",{className:"glasses-slice-clip anim-slice-in",children:E.jsx("img",{src:mt.heroImage,alt:"",width:"435",height:"595",className:"portrait-img portrait-img-gray"})}),E.jsxs("svg",{viewBox:"0 0 435 595",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:"slice-edge-svg anim-slice-in",children:[E.jsx("line",{x1:"78.3",y1:"155.9",x2:"365.4",y2:"55.9",stroke:"#F4C414",strokeWidth:"2.4"}),E.jsx("line",{x1:"78.3",y1:"188.6",x2:"365.4",y2:"88.7",stroke:"#F4C414",strokeWidth:"2.4"})]}),E.jsx("span",{className:"slice-cobalt slice-cobalt-left anim-cobalt-in"}),E.jsx("span",{className:"slice-cobalt slice-cobalt-right anim-cobalt-in"})]}),E.jsxs("div",{ref:h,className:"layer-floating-badges","aria-hidden":"true",children:[E.jsxs("div",{className:"floating-badge-card floating-badge-views",children:[E.jsx("span",{className:"floating-dot"}),E.jsx("span",{children:"98K Views"})]}),E.jsxs("div",{className:"floating-badge-card floating-badge-avatar",children:[E.jsx("img",{src:mt.avatarIcon,alt:"",width:"38",height:"38"}),E.jsx("span",{children:"TikTok · FB"})]})]})]})})]}),E.jsx("div",{className:"hero-stats-bar anim-hero-fade",style:{"--delay":"440ms"},children:mt.heroStats.map(x=>E.jsxs(ca,{className:"hero-stat-item",maxTilt:6,liftPx:4,children:[E.jsx("span",{className:"hero-stat-icon","aria-hidden":"true",children:E.jsx(gC,{type:x.icon})}),E.jsxs("div",{className:"hero-stat-copy",children:[E.jsx("strong",{className:"hero-stat-value",children:x.value}),E.jsxs("span",{className:"hero-stat-label",children:[x.label,x.sublabel&&E.jsxs("small",{children:[" ",x.sublabel]})]})]})]},x.label))})]})})}function uo(o={threshold:.14,rootMargin:"0px 0px -40px 0px"}){const t=Dt.useRef(null),[i,r]=Dt.useState(()=>typeof window>"u"?!0:window.matchMedia("(prefers-reduced-motion: reduce)").matches);return Dt.useEffect(()=>{if(i)return;const l=t.current;if(!l||typeof window.IntersectionObserver>"u"){r(!0);return}const f=new IntersectionObserver(d=>{for(const h of d)h.isIntersecting&&(r(!0),f.unobserve(h.target))},o);return f.observe(l),()=>f.disconnect()},[i,o.rootMargin,o.threshold]),[t,i]}function _C(){const[o,t]=uo();return E.jsx("section",{id:"about",ref:o,className:`section section-bordered reveal-group ${t?"is-visible":""}`,"aria-labelledby":"about-heading",children:E.jsxs("div",{className:"container",children:[E.jsxs("div",{className:"section-header-row reveal-item",style:{"--delay":"0ms"},children:[E.jsxs("div",{className:"heading-with-doodle",children:[E.jsx("h2",{id:"about-heading",className:"section-display-title",children:"ABOUT ME"}),E.jsx("svg",{className:"cobalt-underline-svg",viewBox:"0 0 210 18",fill:"none","aria-hidden":"true",children:E.jsx("path",{d:"M4 11 C 58 4, 140 3, 204 9",pathLength:"100",stroke:"#1B4DFF",strokeWidth:"4.5",strokeLinecap:"round",className:"underline-draw-path"})})]}),E.jsxs("svg",{className:"doodle-sparks",viewBox:"0 0 64 64",fill:"none","aria-hidden":"true",children:[E.jsx("path",{d:"M18 28 L8 16",stroke:"#1B4DFF",strokeWidth:"3",strokeLinecap:"round"}),E.jsx("path",{d:"M34 20 L34 6",stroke:"#1B4DFF",strokeWidth:"3",strokeLinecap:"round"}),E.jsx("path",{d:"M48 28 L58 18",stroke:"#1B4DFF",strokeWidth:"3",strokeLinecap:"round"})]})]}),E.jsxs("div",{className:"about-split-layout",children:[E.jsx("div",{className:"reveal-item",style:{"--delay":"90ms"},children:E.jsxs(ca,{className:"about-photo-card",maxTilt:9,liftPx:8,children:[E.jsx("div",{className:"about-photo-backdrop","aria-hidden":"true"}),E.jsx("img",{src:mt.heroImage,alt:"Portrait of Sy Rackdy",className:"about-photo-img",loading:"lazy"}),E.jsxs("div",{className:"about-sticker-chip","aria-hidden":"true",children:[E.jsx("img",{src:mt.avatarIcon,alt:"",width:"34",height:"34"}),E.jsx("span",{children:"Phnom Penh, KH"})]})]})}),E.jsxs("div",{className:"about-story-col reveal-item",style:{"--delay":"180ms"},children:[mt.aboutParagraphs.map((i,r)=>E.jsx("p",{className:r===0?"about-lead-para":"about-body-para",children:r===0?E.jsxs(E.Fragment,{children:["I'm ",E.jsx("strong",{children:"Sy Rackdy"}),", a Content Creator and Digital Marketer based in Phnom Penh, Cambodia, with over 6 months of hands-on experience in social media content creation."]}):i},r)),E.jsxs("div",{className:"about-highlights-pills",children:[E.jsx("span",{className:"about-pill",children:"Khmer · Native"}),E.jsx("span",{className:"about-pill",children:"English · Intermediate"}),E.jsx("span",{className:"about-pill",children:"TikTok & Facebook"})]})]})]})]})})}function xC(){const[o,t]=uo(),[i,r]=Dt.useState("All"),[l,f]=Dt.useState(null),d=i==="All"?mt.selectedWorks:mt.selectedWorks.filter(h=>h.category===i);return Dt.useEffect(()=>{if(!l)return;const h=m=>{m.key==="Escape"&&f(null)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[l]),E.jsxs("section",{id:"work",ref:o,className:`section section-bordered reveal-group ${t?"is-visible":""}`,"aria-labelledby":"works-heading",children:[E.jsxs("div",{className:"container",children:[E.jsxs("div",{className:"works-header-bar reveal-item",style:{"--delay":"0ms"},children:[E.jsxs("div",{className:"heading-with-doodle",children:[E.jsx("h2",{id:"works-heading",className:"section-display-title",children:"SELECTED WORKS"}),E.jsx("svg",{className:"cobalt-underline-svg",viewBox:"0 0 260 18",fill:"none","aria-hidden":"true",children:E.jsx("path",{d:"M4 11 C 74 4, 178 4, 254 10",pathLength:"100",stroke:"#1B4DFF",strokeWidth:"4.5",strokeLinecap:"round",className:"underline-draw-path"})})]}),E.jsx("div",{className:"works-filter-group",role:"tablist","aria-label":"Filter selected works",children:mt.workFilters.map(h=>E.jsx("button",{type:"button",role:"tab","aria-selected":i===h,onClick:()=>r(h),className:`filter-pill ${i===h?"is-active":""}`,children:h},h))})]}),E.jsx("div",{className:"works-grid",children:d.map((h,m)=>E.jsx("div",{className:"reveal-item",style:{"--delay":`${75+m*75}ms`},children:E.jsxs(ca,{className:`work-card work-card--${h.accent}`,maxTilt:8,liftPx:8,role:"button",tabIndex:0,"aria-label":`Open details for ${h.title}`,onClick:()=>f(h),onKeyDown:g=>{(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),f(h))},children:[E.jsxs("div",{className:`work-thumb-wrap ${h.isCutoutPortrait?"work-thumb-wrap--portrait":""}`,children:[h.isCalendarPreview?E.jsxs("div",{className:"work-calendar-mock","aria-hidden":"true",children:[E.jsxs("div",{className:"work-cal-head",children:[E.jsx("span",{className:"cal-dot green"}),E.jsx("span",{children:"Future.bit Content Plan"})]}),E.jsx("div",{className:"work-cal-rows",children:mt.contentCalendar.map(g=>E.jsxs("div",{className:"work-cal-row",children:[E.jsx("span",{className:"cal-day",children:g.day}),E.jsx("span",{className:"cal-topic",children:g.topic}),E.jsxs("span",{className:"cal-status",children:["✓ ",g.status]})]},g.day))})]}):E.jsx("img",{className:`work-img-thumb ${h.isCutoutPortrait?"work-img-thumb--cutout":""}`,src:h.imageSrc,alt:h.imageAlt||h.title,loading:"lazy"}),E.jsx("span",{className:"work-badge-pill",children:h.badge==="98K"?"★ 98K Views":h.badge}),E.jsx("span",{className:"work-open-hint","aria-hidden":"true",children:"Preview ↗"})]}),E.jsxs("div",{className:"work-card-body",children:[E.jsxs("div",{className:"work-card-top",children:[E.jsx("h3",{className:"work-card-title",children:h.title}),E.jsx("span",{className:"work-category-chip",children:h.category})]}),E.jsxs("p",{className:"work-card-sub",children:["(",h.subtitle,")"]})]})]})},h.id))}),E.jsxs("div",{className:"reel-strip-wrap reveal-item",style:{"--delay":"260ms"},children:[E.jsxs("div",{className:"reel-strip-label",children:[E.jsx("span",{className:"reel-pulse-dot","aria-hidden":"true"}),E.jsx("span",{children:"Motion Reels Showcase · Hover to pause, click any video to watch"})]}),E.jsx("div",{className:"poster-stage poster-marquee",children:E.jsx("div",{className:"poster-track",children:[0,1].map(h=>E.jsx("div",{className:"poster-group","aria-hidden":h===1?!0:void 0,children:mt.motionReels.map(m=>E.jsxs("button",{type:"button",className:"poster-card-btn poster-card-btn--reel",onClick:()=>f(m),tabIndex:h===1?-1:0,"aria-label":`Watch ${m.title}`,children:[E.jsx("video",{className:"poster-card poster-card--reel",src:m.videoSrc,autoPlay:!0,muted:!0,loop:!0,playsInline:!0,preload:"metadata"}),E.jsxs("span",{className:"poster-card-caption",children:["▶ ",m.title]})]},`${h}-${m.id}`))},h))})})]})]}),l&&E.jsx("div",{className:"modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"work-modal-title",onClick:h=>{h.target===h.currentTarget&&f(null)},children:E.jsxs("div",{className:"modal-panel modal-panel--work",children:[E.jsxs("div",{className:"modal-header",children:[E.jsxs("div",{children:[E.jsx("span",{className:"work-category-chip",children:l.category}),E.jsx("h3",{id:"work-modal-title",className:"modal-title",children:l.title})]}),E.jsx("button",{type:"button",className:"modal-close-btn",onClick:()=>f(null),"aria-label":"Close preview",children:"✕"})]}),E.jsxs("div",{className:"work-modal-content",children:[E.jsx("div",{className:"work-modal-media",children:l.videoSrc?E.jsx("video",{src:l.videoSrc,controls:!0,autoPlay:!0,playsInline:!0,className:"work-modal-video"}):l.imageSrc?E.jsx("div",{className:`work-modal-img-frame ${l.isCutoutPortrait?"work-modal-img-frame--portrait":""}`,children:E.jsx("img",{src:l.imageSrc,alt:l.imageAlt||l.title,className:"work-modal-img"})}):E.jsxs("div",{className:"work-calendar-mock work-calendar-mock--lg",children:[E.jsxs("div",{className:"work-cal-head",children:[E.jsx("span",{className:"cal-dot green"}),E.jsx("span",{children:"Future.bit Academy — Weekly Content Calendar"})]}),E.jsx("div",{className:"work-cal-rows",children:mt.contentCalendar.map(h=>E.jsxs("div",{className:"work-cal-row",children:[E.jsx("span",{className:"cal-day",children:h.day}),E.jsx("span",{className:"cal-type",children:h.type}),E.jsx("span",{className:"cal-topic",children:h.topic}),E.jsx("span",{className:"cal-format",children:h.format}),E.jsxs("span",{className:"cal-status",children:["✓ ",h.status]})]},h.day))})]})}),E.jsxs("div",{className:"work-modal-details",children:[E.jsx("p",{className:"work-modal-sub",children:l.subtitle}),E.jsx("p",{className:"work-modal-summary",children:l.summary}),E.jsx("div",{className:"work-modal-tags",children:l.deliverables.map(h=>E.jsx("span",{className:"skill-tag",children:h},h))})]})]})]})})]})}function SC(){const[o,t]=uo();return E.jsx("section",{id:"experience",ref:o,className:`section section-bordered reveal-group ${t?"is-visible":""}`,"aria-labelledby":"experience-heading",children:E.jsxs("div",{className:"container",children:[E.jsxs("div",{className:"section-header-row reveal-item",style:{"--delay":"0ms"},children:[E.jsxs("div",{className:"heading-with-doodle",children:[E.jsx("h2",{id:"experience-heading",className:"section-display-title",children:"EXPERIENCE & EDUCATION"}),E.jsx("svg",{className:"cobalt-underline-svg",viewBox:"0 0 320 18",fill:"none","aria-hidden":"true",children:E.jsx("path",{d:"M4 11 C 92 4, 224 4, 314 10",pathLength:"100",stroke:"#1B4DFF",strokeWidth:"4.5",strokeLinecap:"round",className:"underline-draw-path"})})]}),E.jsxs("svg",{className:"doodle-sparks",viewBox:"0 0 64 64",fill:"none","aria-hidden":"true",children:[E.jsx("path",{d:"M18 28 L8 16",stroke:"#1B4DFF",strokeWidth:"3",strokeLinecap:"round"}),E.jsx("path",{d:"M34 20 L34 6",stroke:"#1B4DFF",strokeWidth:"3",strokeLinecap:"round"}),E.jsx("path",{d:"M48 28 L58 18",stroke:"#1B4DFF",strokeWidth:"3",strokeLinecap:"round"})]})]}),E.jsxs("div",{className:"experience-stack",children:[mt.experiences.map((i,r)=>E.jsx("div",{className:"reveal-item",style:{"--delay":`${80+r*90}ms`},children:E.jsxs(ca,{className:"experience-feature-card",maxTilt:4.5,liftPx:5,children:[E.jsx("div",{className:"exp-card-top",children:E.jsxs("div",{className:"exp-brand-lockup",children:[E.jsxs("div",{className:"exp-brand-badge","aria-hidden":"true",children:[E.jsx("span",{className:"exp-brand-main",children:i.shortBadge}),E.jsx("span",{className:"exp-brand-sub",children:"Academy"})]}),E.jsxs("div",{children:[E.jsx("h3",{className:"experience-role",children:i.role}),E.jsxs("div",{className:"exp-org-row",children:[E.jsx("span",{className:"experience-org",children:i.organization}),E.jsx("span",{className:"duration-pill",children:i.duration})]}),E.jsx("p",{className:"exp-period",children:i.period})]})]})}),E.jsx("ul",{className:"experience-points",children:i.highlights.map(l=>E.jsx("li",{children:l},l))})]})},`${i.role}-${r}`)),E.jsx("div",{className:"education-grid",children:mt.education.map((i,r)=>E.jsx("div",{className:"reveal-item",style:{"--delay":`${180+r*80}ms`},children:E.jsxs(ca,{className:"education-card",maxTilt:5,liftPx:5,children:[E.jsxs("div",{className:"edu-header",children:[E.jsx("span",{className:"edu-cap-icon","aria-hidden":"true",children:E.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",children:[E.jsx("path",{d:"M22 10 12 5 2 10l10 5 10-5Z"}),E.jsx("path",{d:"M6 12.5V17c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4.5"})]})}),E.jsx("h3",{className:"experience-role",children:i.institution})]}),E.jsx("div",{className:"edu-degrees-list",children:i.degrees.map(l=>E.jsxs("div",{className:"edu-degree-row",children:[E.jsx("span",{className:"edu-degree-title",children:l.title}),E.jsx("span",{className:"edu-degree-sep","aria-hidden":"true",children:"|"}),E.jsx("span",{className:"edu-degree-detail",children:l.detail})]},l.title))})]})},i.institution))}),E.jsxs("div",{className:"tools-strip-card reveal-item",style:{"--delay":"280ms"},children:[E.jsx("h3",{className:"tools-strip-title",children:"TOOLS I USE"}),E.jsx("div",{className:"tools-strip-logos",children:mt.toolsStrip.map(i=>E.jsxs("div",{className:"tool-logo-chip",title:i.name,children:[E.jsx("span",{className:"tool-badge-square",style:{backgroundColor:i.bg,color:i.color},children:i.abbr}),E.jsx("span",{className:"tool-badge-name",children:i.name})]},i.name))})]})]})]})})}function MC({type:o}){switch(o){case"pen":return E.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",children:[E.jsx("path",{d:"M12 20h9"}),E.jsx("path",{d:"M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"})]});case"chart":return E.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",children:[E.jsx("path",{d:"M3 20h18"}),E.jsx("path",{d:"M7 16v-4"}),E.jsx("path",{d:"M12 16V8"}),E.jsx("path",{d:"M17 16V4"})]});case"video":return E.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",children:[E.jsx("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2.5"}),E.jsx("path",{d:"m16 10 6-3v10l-6-3Z"})]});case"palette":return E.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",children:[E.jsx("circle",{cx:"13.5",cy:"6.5",r:".8",fill:"currentColor"}),E.jsx("circle",{cx:"17.5",cy:"10.5",r:".8",fill:"currentColor"}),E.jsx("circle",{cx:"8.5",cy:"7.5",r:".8",fill:"currentColor"}),E.jsx("circle",{cx:"6.5",cy:"12.5",r:".8",fill:"currentColor"}),E.jsx("path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.6 0-.4-.1-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.6-10-8.6Z"})]});case"share":return E.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",children:[E.jsx("circle",{cx:"12",cy:"8",r:"4"}),E.jsx("path",{d:"M4 20c0-3.3 3.6-5.5 8-5.5s8 2.2 8 5.5"})]});default:return E.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",children:[E.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),E.jsx("path",{d:"M3 10h18"}),E.jsx("path",{d:"M10 4v16"})]})}}function yC(){const[o,t]=uo();return E.jsx("section",{id:"skills",ref:o,className:`section section-bordered reveal-group ${t?"is-visible":""}`,"aria-labelledby":"skills-heading",children:E.jsxs("div",{className:"container",children:[E.jsx("div",{className:"section-header-row reveal-item",style:{"--delay":"0ms"},children:E.jsxs("div",{className:"heading-with-doodle",children:[E.jsx("h2",{id:"skills-heading",className:"section-display-title",children:"SKILLS & TOOLS"}),E.jsx("svg",{className:"cobalt-underline-svg",viewBox:"0 0 240 18",fill:"none","aria-hidden":"true",children:E.jsx("path",{d:"M4 11 C 72 4, 168 4, 234 10",pathLength:"100",stroke:"#1B4DFF",strokeWidth:"4.5",strokeLinecap:"round",className:"underline-draw-path"})})]})}),E.jsx("div",{className:"skills-rows",children:mt.skillGroups.map((i,r)=>E.jsxs("div",{className:"skill-row reveal-item",style:{"--delay":`${80+r*75}ms`},children:[E.jsxs("div",{className:"skill-category-badge",children:[E.jsx("span",{className:"skill-cat-icon","aria-hidden":"true",children:E.jsx(MC,{type:i.icon})}),E.jsx("h3",{className:"skill-row-title",children:i.category})]}),E.jsx("ul",{className:"skill-tag-list",children:i.items.map((l,f)=>E.jsx("li",{className:"skill-tag",style:{"--tag-delay":`${130+r*75+f*45}ms`},children:l},l))})]},i.category))}),E.jsx("div",{className:"workflow-strip-grid",children:mt.workflowCards.map((i,r)=>E.jsx("div",{className:"reveal-item",style:{"--delay":`${240+r*80}ms`},children:E.jsxs(ca,{className:`workflow-card ${i.isChecklist?"workflow-card--checklist":""}`,maxTilt:7,liftPx:6,children:[i.isChecklist?E.jsxs("div",{className:"workflow-checklist-mock",children:[E.jsx("p",{className:"checklist-head",children:"Content Plan"}),E.jsxs("ul",{children:[E.jsx("li",{children:"☑ Idea"}),E.jsx("li",{children:"☑ Script"}),E.jsx("li",{children:"☑ Shoot"}),E.jsx("li",{children:"☑ Edit"}),E.jsx("li",{children:"☑ Publish"})]})]}):E.jsx("div",{className:"workflow-media-wrap",children:E.jsx("img",{className:"workflow-img",src:i.imageSrc,alt:i.imageAlt||i.title,loading:"lazy"})}),E.jsxs("div",{className:"workflow-card-footer",children:[E.jsx("span",{className:"workflow-tag",children:i.tag}),E.jsx("h4",{className:"workflow-title",children:i.title}),E.jsx("p",{className:"workflow-sub",children:i.subtitle})]})]})},i.title))})]})})}function EC({target:o,suffix:t,active:i}){const[r,l]=Dt.useState(0);return Dt.useEffect(()=>{if(!i)return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){l(o);return}let d=0;const h=1100,m=performance.now(),g=x=>{const v=Math.min(1,(x-m)/h),_=1-Math.pow(1-v,3);l(Math.round(_*o)),v<1&&(d=window.requestAnimationFrame(g))};return d=window.requestAnimationFrame(g),()=>window.cancelAnimationFrame(d)},[i,o]),E.jsxs("span",{children:[r,t]})}function TC({type:o}){return o==="trophy"?E.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",children:[E.jsx("path",{d:"M6 9H4a2 2 0 0 1-2-2V5h4"}),E.jsx("path",{d:"M18 9h2a2 2 0 0 0 2-2V5h-4"}),E.jsx("path",{d:"M6 5h12v6a6 6 0 0 1-12 0V5Z"}),E.jsx("path",{d:"M12 17v4"}),E.jsx("path",{d:"M8 21h8"})]}):o==="trend"?E.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",children:[E.jsx("path",{d:"M3 17l6-6 4 4 8-8"}),E.jsx("path",{d:"M17 7h4v4"})]}):E.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",children:[E.jsx("circle",{cx:"12",cy:"12",r:"9.5"}),E.jsx("polygon",{points:"10 8.5 16 12 10 15.5 10 8.5",fill:"currentColor",stroke:"none"})]})}function bC(){const[o,t]=uo();return E.jsx("section",{id:"achievements",ref:o,className:`section section-bordered reveal-group ${t?"is-visible":""}`,"aria-labelledby":"achievements-heading",children:E.jsxs("div",{className:"container",children:[E.jsxs("div",{className:"section-header-row reveal-item",style:{"--delay":"0ms"},children:[E.jsxs("div",{className:"heading-with-doodle",children:[E.jsx("h2",{id:"achievements-heading",className:"section-display-title",children:"ACHIEVEMENTS"}),E.jsx("svg",{className:"cobalt-underline-svg",viewBox:"0 0 220 18",fill:"none","aria-hidden":"true",children:E.jsx("path",{d:"M4 11 C 68 4, 154 4, 214 10",pathLength:"100",stroke:"#1B4DFF",strokeWidth:"4.5",strokeLinecap:"round",className:"underline-draw-path"})})]}),E.jsxs("svg",{className:"doodle-sparks",viewBox:"0 0 64 64",fill:"none","aria-hidden":"true",children:[E.jsx("path",{d:"M18 28 L8 16",stroke:"#1B4DFF",strokeWidth:"3",strokeLinecap:"round"}),E.jsx("path",{d:"M34 20 L34 6",stroke:"#1B4DFF",strokeWidth:"3",strokeLinecap:"round"}),E.jsx("path",{d:"M48 28 L58 18",stroke:"#1B4DFF",strokeWidth:"3",strokeLinecap:"round"})]})]}),E.jsx("div",{className:"achievements-grid",children:mt.achievements.map((i,r)=>E.jsx("div",{className:"reveal-item",style:{"--delay":`${80+r*80}ms`},children:E.jsxs(ca,{className:"achievement-card",maxTilt:8,liftPx:7,children:[E.jsxs("div",{className:"achievement-top",children:[E.jsx("span",{className:"achievement-icon","aria-hidden":"true",children:E.jsx(TC,{type:i.icon})}),E.jsx("strong",{className:"achievement-number",children:E.jsx(EC,{target:i.target,suffix:i.suffix,active:t})})]}),E.jsx("p",{className:"achievement-label",children:i.label})]})},i.label))}),E.jsxs("div",{className:"planning-showcase reveal-item",style:{"--delay":"240ms"},children:[E.jsx("h3",{className:"planning-subheading",children:"CONTENT PLANNING EXAMPLE"}),E.jsxs("div",{className:"planning-split",children:[E.jsxs(ca,{className:"calendar-table-card",maxTilt:3.5,liftPx:4,children:[E.jsxs("div",{className:"calendar-sheet-bar",children:[E.jsx("span",{className:"sheet-badge","aria-hidden":"true",children:"Sheets"}),E.jsx("strong",{children:"Future.bit Academy — Content Calendar"})]}),E.jsx("div",{className:"calendar-table-wrap",children:E.jsxs("table",{className:"calendar-table",children:[E.jsx("thead",{children:E.jsxs("tr",{children:[E.jsx("th",{children:"Day"}),E.jsx("th",{children:"Content Type"}),E.jsx("th",{children:"Topic"}),E.jsx("th",{children:"Format"}),E.jsx("th",{children:"Status"})]})}),E.jsx("tbody",{children:mt.contentCalendar.map(i=>E.jsxs("tr",{children:[E.jsx("td",{className:"td-bold",children:i.day}),E.jsx("td",{children:i.type}),E.jsx("td",{children:i.topic}),E.jsx("td",{children:i.format}),E.jsx("td",{children:E.jsxs("span",{className:"status-posted-pill",children:["✓ ",i.status]})})]},i.day))})]})})]}),E.jsx(ca,{className:"storyboard-3d-card",maxTilt:11,liftPx:10,children:E.jsxs("div",{className:"storyboard-sheet",children:[E.jsx("span",{className:"storyboard-title",children:"Storyboard"}),E.jsxs("div",{className:"storyboard-frames",children:[E.jsxs("div",{className:"sb-frame",children:[E.jsx("span",{className:"sb-frame-num",children:"01 Hook"}),E.jsx("div",{className:"sb-sketch sb-sketch--talk"})]}),E.jsxs("div",{className:"sb-frame",children:[E.jsx("span",{className:"sb-frame-num",children:"02 Demo"}),E.jsx("div",{className:"sb-sketch sb-sketch--ui"})]}),E.jsxs("div",{className:"sb-frame",children:[E.jsx("span",{className:"sb-frame-num",children:"03 Tip"}),E.jsx("div",{className:"sb-sketch sb-sketch--note"})]}),E.jsxs("div",{className:"sb-frame",children:[E.jsx("span",{className:"sb-frame-num",children:"04 CTA"}),E.jsx("div",{className:"sb-sketch sb-sketch--cta"})]})]})]})})]})]})]})})}function AC({onOpenContact:o,onOpenCv:t}){const[i,r]=uo(),[l,f]=Dt.useState(!1),d=async()=>{try{await navigator.clipboard.writeText(mt.email),f(!0),setTimeout(()=>f(!1),2e3)}catch{}};return E.jsxs("footer",{id:"contact",ref:i,className:`site-footer section-bordered reveal-group ${r?"is-visible":""}`,"aria-label":"Contact footer",children:[E.jsxs("div",{className:"container footer-grid",children:[E.jsxs("div",{className:"footer-left reveal-item",style:{"--delay":"0ms"},children:[E.jsxs("div",{className:"heading-with-doodle",children:[E.jsxs("h2",{className:"footer-display-title",children:["LET'S",E.jsx("br",{}),"WORK TOGETHER"]}),E.jsx("svg",{className:"cobalt-underline-svg",viewBox:"0 0 240 18",fill:"none","aria-hidden":"true",children:E.jsx("path",{d:"M4 11 C 78 4, 174 4, 234 10",pathLength:"100",stroke:"#1B4DFF",strokeWidth:"4.5",strokeLinecap:"round",className:"underline-draw-path"})})]}),E.jsxs("p",{className:"footer-sub",children:[mt.fullName," · ",mt.role]})]}),E.jsx("div",{className:"footer-right reveal-item",style:{"--delay":"120ms"},children:E.jsxs(ca,{className:"footer-contact-card",maxTilt:5,liftPx:5,children:[E.jsxs("div",{className:"contact-info-list",children:[E.jsxs("div",{className:"contact-info-row",children:[E.jsx("span",{className:"contact-icon","aria-hidden":"true",children:"✉"}),E.jsx("a",{href:`mailto:${mt.email}`,className:"contact-link-text",children:mt.email}),E.jsx("button",{type:"button",onClick:d,className:"copy-mini-btn","aria-label":"Copy email address",children:l?"Copied!":"Copy"})]}),E.jsxs("div",{className:"contact-info-row",children:[E.jsx("span",{className:"contact-icon","aria-hidden":"true",children:"📞"}),E.jsx("a",{href:`tel:${mt.phone.replace(/\s+/g,"")}`,className:"contact-link-text",children:mt.phone})]}),E.jsxs("div",{className:"contact-info-row",children:[E.jsx("span",{className:"contact-icon","aria-hidden":"true",children:"📍"}),E.jsx("span",{className:"contact-link-text",children:mt.location})]})]}),E.jsxs("div",{className:"footer-cta-row",children:[E.jsxs("button",{type:"button",onClick:o,className:"btn-primary-pill",children:["Contact Me ",E.jsx("span",{className:"btn-arrow","aria-hidden":"true",children:"↗"})]}),E.jsxs("button",{type:"button",onClick:t,className:"btn-outline-pill",children:["View CV ",E.jsx("span",{className:"btn-arrow-down","aria-hidden":"true",children:"↓"})]})]})]})})]}),E.jsxs("div",{className:"container footer-bottom-bar",children:[E.jsxs("span",{children:["© ",new Date().getFullYear()," ",mt.fullName]}),E.jsx("span",{children:"Built with Node.js, React & Three.js 3D"})]})]})}function RC({open:o,onClose:t}){return Dt.useEffect(()=>{if(!o)return;const i=r=>{r.key==="Escape"&&t()};return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[o,t]),o?E.jsx("div",{className:"modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"cv-modal-title",onClick:i=>{i.target===i.currentTarget&&t()},children:E.jsxs("div",{className:"modal-panel modal-panel--cv",children:[E.jsxs("div",{className:"modal-header",children:[E.jsxs("div",{children:[E.jsx("span",{className:"work-category-chip",children:"Curriculum Vitae"}),E.jsxs("h3",{id:"cv-modal-title",className:"modal-title",children:[mt.fullName," — CV"]})]}),E.jsxs("div",{className:"modal-header-actions",children:[E.jsx("a",{href:mt.cvUrl,download:"Sy_Rackdy_CV.pdf",className:"btn-primary-pill btn-sm",children:"Download PDF ↓"}),E.jsx("button",{type:"button",className:"modal-close-btn",onClick:t,"aria-label":"Close CV preview",children:"✕"})]})]}),E.jsx("iframe",{src:mt.cvUrl,title:"Sy Rackdy CV Preview",className:"cv-pdf-frame"})]})}):null}function CC({open:o,onClose:t}){const[i,r]=Dt.useState({name:"",email:"",topic:"Content Creation / Reel Collaboration",message:""}),[l,f]=Dt.useState({state:"idle",text:""});if(Dt.useEffect(()=>{if(!o)return;const h=m=>{m.key==="Escape"&&t()};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[o,t]),!o)return null;const d=async h=>{h.preventDefault(),f({state:"submitting",text:"Sending message..."});try{if((await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(i)})).ok){f({state:"success",text:`Thank you ${i.name}! Your inquiry has been received.`}),r({name:"",email:"",topic:"Content Creation / Reel Collaboration",message:""});return}throw new Error("Server unavailable")}catch{const m=encodeURIComponent(`[Portfolio] ${i.topic} — ${i.name}`),g=encodeURIComponent(`Name: ${i.name}
Email: ${i.email}

${i.message}`);window.location.href=`mailto:${mt.email}?subject=${m}&body=${g}`,f({state:"success",text:`Opening your email client to send directly to ${mt.email}.`})}};return E.jsx("div",{className:"modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"contact-modal-title",onClick:h=>{h.target===h.currentTarget&&t()},children:E.jsxs("div",{className:"modal-panel modal-panel--contact",children:[E.jsxs("div",{className:"modal-header",children:[E.jsxs("div",{children:[E.jsx("span",{className:"work-category-chip",children:"Get In Touch"}),E.jsx("h3",{id:"contact-modal-title",className:"modal-title",children:"Let's Work Together"})]}),E.jsx("button",{type:"button",className:"modal-close-btn",onClick:t,"aria-label":"Close contact dialog",children:"✕"})]}),E.jsxs("form",{onSubmit:d,className:"contact-form",children:[E.jsxs("label",{className:"form-field",children:[E.jsx("span",{children:"Your Name"}),E.jsx("input",{type:"text",required:!0,placeholder:"e.g. Sokha",value:i.name,onChange:h=>r(m=>({...m,name:h.target.value}))})]}),E.jsxs("label",{className:"form-field",children:[E.jsx("span",{children:"Email Address"}),E.jsx("input",{type:"email",required:!0,placeholder:"you@example.com",value:i.email,onChange:h=>r(m=>({...m,email:h.target.value}))})]}),E.jsxs("label",{className:"form-field",children:[E.jsx("span",{children:"Collaboration Topic"}),E.jsxs("select",{value:i.topic,onChange:h=>r(m=>({...m,topic:h.target.value})),children:[E.jsx("option",{children:"Content Creation / Reel Collaboration"}),E.jsx("option",{children:"Digital Marketing Campaign"}),E.jsx("option",{children:"Social Media Graphic Design"}),E.jsx("option",{children:"Full-Time / Part-Time Role"})]})]}),E.jsxs("label",{className:"form-field",children:[E.jsx("span",{children:"Message"}),E.jsx("textarea",{rows:"4",required:!0,placeholder:"Tell Rackdy about your project or campaign...",value:i.message,onChange:h=>r(m=>({...m,message:h.target.value}))})]}),l.text&&E.jsx("p",{className:`form-status form-status--${l.state}`,role:"status",children:l.text}),E.jsxs("div",{className:"form-actions",children:[E.jsx("a",{href:`mailto:${mt.email}`,className:"btn-outline-pill",children:"Email Directly"}),E.jsx("button",{type:"submit",className:"btn-primary-pill",disabled:l.state==="submitting",children:l.state==="submitting"?"Sending...":"Send Message ↗"})]})]})]})})}function wC(){const{progress:o,activeSection:t,scrolled:i}=Yy(),[r,l]=Dt.useState(!1),[f,d]=Dt.useState(!1);return E.jsxs("div",{className:"page-shell",children:[E.jsx(hC,{}),E.jsx("a",{href:"#main-content",className:"skip-link",children:"Skip to content"}),E.jsx(pC,{activeSection:t,progress:o,scrolled:i,onOpenContact:()=>d(!0)}),E.jsxs("main",{id:"main-content",className:"main-content-layer",children:[E.jsx(vC,{onOpenCv:()=>l(!0)}),E.jsx(_C,{}),E.jsx(xC,{}),E.jsx(SC,{}),E.jsx(yC,{}),E.jsx(bC,{})]}),E.jsx(AC,{onOpenContact:()=>d(!0),onOpenCv:()=>l(!0)}),E.jsx(RC,{open:r,onClose:()=>l(!1)}),E.jsx(CC,{open:f,onClose:()=>d(!1)})]})}Wy.createRoot(document.getElementById("root")).render(E.jsx(By.StrictMode,{children:E.jsx(wC,{})}));
