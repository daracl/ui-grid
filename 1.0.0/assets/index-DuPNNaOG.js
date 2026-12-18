var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function ee(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var x=ee.prototype=new b;x.constructor=ee,_(x,y.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function te(){}var C={H:null,A:null,T:null,S:null},ne=Object.prototype.hasOwnProperty;function w(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function T(e,t){return w(e.type,t,e.props)}function re(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ie(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ae=/\/+/g;function oe(e,t){return typeof e==`object`&&e&&e.key!=null?ie(``+e.key):t.toString(36)}function se(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(te,te):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ce(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ce(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+oe(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(ae,`$&/`)+`/`),ce(o,r,i,``,function(e){return e})):o!=null&&(re(o)&&(o=T(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ae,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+oe(a,u),c+=ce(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+oe(a,u++),c+=ce(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ce(se(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function le(e,t,n){if(e==null)return e;var r=[],i=0;return ce(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ue(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var de=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function fe(e){var t=C.T,n={};n.types=t===null?null:t.types,C.T=n;try{var r=e(),i=C.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(te,de)}catch(e){de(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),C.T=t}}function pe(e){var t=C.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else fe(pe.bind(null,e))}var me={map:le,forEach:function(e,t,n){le(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return le(e,function(){t++}),t},toArray:function(e){return le(e,function(e){return e})||[]},only:function(e){if(!re(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=me,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=ee,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return C.H.useMemoCache(e)}},e.addTransitionType=pe,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ne.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return w(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ne.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return w(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=re,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ue}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=fe,e.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},e.use=function(e){return C.H.use(e)},e.useActionState=function(e,t,n){return C.H.useActionState(e,t,n)},e.useCallback=function(e,t){return C.H.useCallback(e,t)},e.useContext=function(e){return C.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return C.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return C.H.useEffect(e,t)},e.useEffectEvent=function(e){return C.H.useEffectEvent(e)},e.useId=function(){return C.H.useId()},e.useImperativeHandle=function(e,t,n){return C.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return C.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return C.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return C.H.useMemo(e,t)},e.useOptimistic=function(e,t){return C.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return C.H.useReducer(e,t,n)},e.useRef=function(e){return C.H.useRef(e)},e.useState=function(e){return C.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return C.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return C.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),f=o(((e,t)=>{t.exports=d()})),p=c(u(),1),m=f(),h=(0,p.createContext)(null),g=`ui-grid-docs-theme`,_=`data-daracl-theme`;function v(){try{let e=window.localStorage.getItem(g);if(e===`light`||e===`dark`)return e}catch{}return window.matchMedia?.(`(prefers-color-scheme: dark)`).matches?`dark`:`light`}function y({children:e}){let[t,n]=(0,p.useState)(`light`),[r,i]=(0,p.useState)(!1);return(0,p.useEffect)(()=>{n(v()),i(!0)},[]),(0,p.useEffect)(()=>{if(r){document.documentElement.classList.toggle(`dark`,t===`dark`),document.documentElement.setAttribute(_,t);try{window.localStorage.setItem(g,t)}catch{}}},[t,r]),(0,m.jsx)(h.Provider,{value:{theme:t,toggle:()=>n(e=>e===`dark`?`light`:`dark`)},children:e})}function b(){let e=(0,p.useContext)(h);if(!e)throw Error(`useTheme must be used within ThemeProvider`);return e}var ee=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,x=/^[\\/]{2}/;function S(e,t){return t+e.replace(/\\/g,`/`)}var te=`popstate`;function C(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function ne(e={}){function t(e,t){let n=t.state?.masked,{pathname:r,search:i,hash:a}=n||e.location;return ae(``,{pathname:r,search:i,hash:a},t.state&&t.state.usr||null,t.state&&t.state.key||`default`,n?{pathname:e.location.pathname,search:e.location.search,hash:e.location.hash}:void 0)}function n(e,t){return typeof t==`string`?t:oe(t)}return ce(t,n,null,e)}function w(e,t){if(e===!1||e==null)throw Error(t)}function T(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function re(){return Math.random().toString(36).substring(2,10)}function ie(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function ae(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?se(t):t,state:n,key:t&&t.key||r||re(),mask:i}}function oe({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function se(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function ce(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=C(e)?e:ae(h.location,e,t);n&&n(r,e),l=u()+1;let d=ie(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=C(e)?e:ae(h.location,e,t);n&&n(r,e),l=u();let i=ie(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return le(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(te,d),c=e,()=>{i.removeEventListener(te,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function le(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),w(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:oe(t);return i=i.replace(/ $/,`%20`),!n&&x.test(i)&&(i=r+i),new URL(i,r)}var ue=new URL(`http://localhost`);function de(e){if(e.createURL)return e.createURL(`/`);try{return new URL(e.createHref(`/`),ue)}catch{return ue}}function fe(e,t){return e.origin===t.origin&&(e.origin!==`null`||e.protocol===t.protocol&&e.host===t.host)}function pe(e,t){if(e.startsWith(`//`))return!0;let n=t.protocol.toLowerCase();return e.toLowerCase().startsWith(n)?t.host===``||e.slice(n.length).startsWith(`//`):!1}function me(e){let t=e.replace(/[\t\n\r]/g,``),n=0;for(;t.charCodeAt(n)<=32;)n++;if(t=t.slice(n),!ee.test(t))return;let r;try{r=new URL(e,ue)}catch{return}if(!pe(e,r))throw Error(`External navigation is not allowed`)}function he(e,t,n,r){let i=null;try{i=e==null?null:new URL(e,n)}catch{}let a=new URL(t,n),o=i!=null&&!fe(i,n),s=!fe(a,n);if(r===`reject`){if(o||s)throw Error(`External navigation is not allowed`)}else if(s&&(i==null||!pe(e,i)||!fe(i,a)))throw Error(`External navigation is not allowed`)}function ge(e,t,n=`/`){return _e(e,t,n,!1)}function _e(e,t,n,r,i){let a=Pe((typeof t==`string`?se(t):t).pathname||`/`,n);if(a==null)return null;let o=i??ve(e),s=null,c=Ne(a);for(let e=0;s==null&&e<o.length;++e)s=Oe(o[e],c,r);return s}function ve(e){let t=ye(e);return xe(t),t}function ye(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;w(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=He([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(w(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),ye(e.children,t,u,l,o)),(e.path!=null||e.index)&&t.push({path:l,score:De(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=Me(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of be(e.path))a(e,t,!0,n)}),t}function be(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=be(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function xe(e){e.sort((e,t)=>e.score===t.score?O(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var Se=/^:[\w-]+$/,E=3,D=2,Ce=1,we=10,Te=-2,Ee=e=>e===`*`;function De(e,t){let n=e.split(`/`),r=n.length;return n.some(Ee)&&(r+=Te),t&&(r+=D),n.filter(e=>!Ee(e)).reduce((e,t)=>e+(Se.test(t)?E:t===``?Ce:we),r)}function O(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function Oe(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?je(u,l,s.matcher,s.compiledParams):Ae(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=Ae({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:He([a,d.pathname]),pathnameBase:We(He([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=He([a,d.pathnameBase]))}return o}var ke=12;function Ae(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let{path:n}=e,r=0;for(let e=n.indexOf(`?`);e!==-1;e=n.indexOf(`?`,e+1))if(++r>ke)throw Error(`Path pattern ${JSON.stringify(n)} exceeds the limit of ${ke} optional segments.`);let[i,a]=Me(n,e.caseSensitive,e.end);return je(e,t,i,a)}function je(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=Ue(a,1),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=Ue(a.slice(0,a.length-e.length),1)}let i=s[r];return e[t]=n&&!i?void 0:(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function Me(e,t=!1,n=!0){T(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function Ne(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return T(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Pe(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function Fe(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?se(e):e,a;return n?(n=Ve(n),a=n.startsWith(`/`)||n.startsWith(`\\`)?Ie(n.substring(1),`/`):Ie(n,t)):a=t,{pathname:a,search:Ge(r),hash:Ke(i)}}function Ie(e,t){let n=Ue(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Le(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Re(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function ze(e){let t=Re(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function Be(e,t,n,r=!1){let i;typeof e==`string`?i=se(e):(i={...e},w(!i.pathname||!i.pathname.includes(`?`),Le(`?`,`pathname`,`search`,i)),w(!i.pathname||!i.pathname.includes(`#`),Le(`#`,`pathname`,`hash`,i)),w(!i.search||!i.search.includes(`#`),Le(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Fe(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var Ve=e=>e.replace(/[\\/]{2,}/g,`/`),He=e=>Ve(e.join(`/`));function Ue(e,t=0){let n=e.length;for(;n>t&&e.charCodeAt(n-1)===47;)n--;return n===e.length?e:e.slice(0,n)}var We=e=>Ue(e).replace(/^\/*/,`/`),Ge=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,Ke=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,qe=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Je(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function Ye(e){return He(e.map(e=>e.route.path).filter(Boolean))||`/`}var Xe=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Ze(e,t){let n=e;if(typeof n!=`string`||!ee.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(Xe)try{let e=new URL(window.location.href),r=x.test(n)?new URL(S(n,e.protocol)):new URL(n),a=Pe(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{T(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var Qe=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(Qe);var $e=[`GET`,...Qe];new Set($e);var et=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function tt(e){try{return et.includes(new URL(e).protocol)}catch{return!1}}var nt=p.createContext(null);nt.displayName=`DataRouter`;var rt=p.createContext(null);rt.displayName=`DataRouterState`;var it=p.createContext(!1);function at(){return p.useContext(it)}var ot=p.createContext({isTransitioning:!1});ot.displayName=`ViewTransition`;var st=p.createContext(new Map);st.displayName=`Fetchers`;var ct=p.createContext(null);ct.displayName=`Await`;var lt=p.createContext(null);lt.displayName=`Navigation`;var ut=p.createContext(null);ut.displayName=`Location`;var dt=p.createContext({outlet:null,matches:[],isDataRoute:!1});dt.displayName=`Route`;var ft=p.createContext(null);ft.displayName=`RouteError`;var pt=`REACT_ROUTER_ERROR`,mt=`REDIRECT`,ht=`ROUTE_ERROR_RESPONSE`;function gt(e){if(e.startsWith(`${pt}:${mt}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function _t(e){if(e.startsWith(`${pt}:${ht}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new qe(t.status,t.statusText,t.data)}catch{}}function vt(e,{relative:t}={}){w(yt(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=p.useContext(lt),{hash:i,pathname:a,search:o}=Ot(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:He([n,a])),r.createHref({pathname:s,search:o,hash:i})}function yt(){return p.useContext(ut)!=null}function bt(){return w(yt(),`useLocation() may be used only in the context of a <Router> component.`),p.useContext(ut).location}var xt=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function St(e){p.useContext(lt).static||p.useLayoutEffect(e)}function Ct(){let{isDataRoute:e}=p.useContext(dt);return e?Gt():wt()}function wt(){w(yt(),`useNavigate() may be used only in the context of a <Router> component.`);let e=p.useContext(nt),{basename:t,navigator:n}=p.useContext(lt),{matches:r}=p.useContext(dt),{pathname:i}=bt(),a=JSON.stringify(ze(r)),o=p.useRef(!1);return St(()=>{o.current=!0}),p.useCallback((r,s={})=>{if(T(o.current,xt),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=Be(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:He([t,c.pathname])),he(typeof r==`string`?r:oe(r),n.createHref(c),de(n),`reject`),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}var Tt=p.createContext(null);function Et(e){let t=p.useContext(dt).outlet;return p.useMemo(()=>t&&p.createElement(Tt.Provider,{value:e},t),[t,e])}function Dt(){let{matches:e}=p.useContext(dt);return e[e.length-1]?.params??{}}function Ot(e,{relative:t}={}){let{matches:n}=p.useContext(dt),{pathname:r}=bt(),i=JSON.stringify(ze(n));return p.useMemo(()=>Be(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function kt(e,t){return At(e,t)}function At(e,t,n){w(yt(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=p.useContext(lt),{matches:i}=p.useContext(dt),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;qt(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=bt(),d;if(t){let e=typeof t==`string`?se(t):t;w(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,m=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);m=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let h=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):ge(e,{pathname:m});T(l||h!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),T(h==null||h[h.length-1].route.element!==void 0||h[h.length-1].route.Component!==void 0||h[h.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let g=Lt(h&&h.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:He([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:He([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&g?p.createElement(ut.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},g):g}function jt(){let e=Wt(),t=Je(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=p.createElement(p.Fragment,null,p.createElement(`p`,null,`💿 Hey developer 👋`),p.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,p.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,p.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),p.createElement(p.Fragment,null,p.createElement(`h2`,null,`Unexpected Application Error!`),p.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?p.createElement(`pre`,{style:i},n):null,o)}var Mt=p.createElement(jt,null),Nt=class extends p.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=_t(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:p.createElement(dt.Provider,{value:this.props.routeContext},p.createElement(ft.Provider,{value:e,children:this.props.component}));return this.context?p.createElement(Ft,{error:e},t):t}};Nt.contextType=it;var Pt=new WeakMap;function Ft({children:e,error:t}){let{basename:n,navigator:r}=p.useContext(lt);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=gt(t.digest);if(e){let i=Pt.get(t);if(i)throw i;let a=Ze(e.location,n),o=a.absoluteURL||a.to;if(he(e.location,o,de(r),`allow-explicit`),tt(o))throw Error(`Invalid redirect location`);if(Xe&&!Pt.get(t)){if(a.isExternal||e.reloadDocument)window.location.href=o;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(a.to,{replace:e.replace}));throw Pt.set(t,n),n}}return p.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${o}`})}}return e}function It({routeContext:e,match:t,children:n}){let r=p.useContext(nt);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),p.createElement(dt.Provider,{value:e},n)}function Lt(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);w(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:Ye(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,m=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||Mt,o&&(s<0&&c===0?(qt(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,m=null):s===c&&(d=!0,m=n.route.hydrateFallbackElement||null)));let h=t.concat(i.slice(0,c+1)),g=()=>{let t;return t=u?f:d?m:n.route.Component?p.createElement(n.route.Component,null):n.route.element?n.route.element:e,p.createElement(It,{match:n,routeContext:{outlet:e,matches:h,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?p.createElement(Nt,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:g(),routeContext:{outlet:null,matches:h,isDataRoute:!0},onError:l}):g()},null)}function Rt(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function zt(e){let t=p.useContext(nt);return w(t,Rt(e)),t}function Bt(e){let t=p.useContext(rt);return w(t,Rt(e)),t}function Vt(e){let t=p.useContext(dt);return w(t,Rt(e)),t}function Ht(e){let t=Vt(e),n=t.matches[t.matches.length-1];return w(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Ut(){return Ht(`useRouteId`)}function Wt(){let e=p.useContext(ft),t=Bt(`useRouteError`),n=Ht(`useRouteError`);return e===void 0?t.errors?.[n]:e}function Gt(){let{router:e}=zt(`useNavigate`),t=Ht(`useNavigate`),n=p.useRef(!1);return St(()=>{n.current=!0}),p.useCallback(async(r,i={})=>{T(n.current,xt),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Kt={};function qt(e,t,n){!t&&!Kt[e]&&(Kt[e]=!0,T(!1,n))}p.memo(Jt);function Jt({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return At(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function Yt({to:e,replace:t,state:n,relative:r}){w(yt(),`<Navigate> may be used only in the context of a <Router> component.`);let{static:i,navigator:a}=p.useContext(lt);T(!i,`<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.`);let{matches:o}=p.useContext(dt),{pathname:s}=bt(),c=Ct(),l=Be(e,ze(o),s,r===`path`);he(typeof e==`string`?e:oe(e),a.createHref(l),de(a),`reject`);let u=JSON.stringify(l);return p.useEffect(()=>{c(JSON.parse(u),{replace:t,state:n,relative:r})},[c,u,r,t,n]),null}function Xt(e){return Et(e.context)}function k(e){w(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function Zt({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){w(!yt(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=p.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=se(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:m=`default`,mask:h}=n,g=p.useMemo(()=>{let e=Pe(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:m,mask:h},navigationType:r}},[s,l,u,d,f,m,r,h]);return T(g!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),g==null?null:p.createElement(lt.Provider,{value:c},p.createElement(ut.Provider,{children:t,value:g}))}function Qt({children:e,location:t}){return kt(A(e),t)}p.Component;function A(e,t=[]){let n=[];return p.Children.forEach(e,(e,r)=>{if(!p.isValidElement(e))return;let i=[...t,r];if(e.type===p.Fragment){n.push.apply(n,A(e.props.children,i));return}w(e.type===k,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),w(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=A(e.props.children,i)),n.push(a)}),n}var $t=`get`,en=`application/x-www-form-urlencoded`;function tn(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function nn(e){return tn(e)&&e.tagName.toLowerCase()===`button`}function rn(e){return tn(e)&&e.tagName.toLowerCase()===`form`}function an(e){return tn(e)&&e.tagName.toLowerCase()===`input`}function on(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function sn(e,t){return e.button===0&&(!t||t===`_self`)&&!on(e)}var cn=null;function ln(){if(cn===null)try{new FormData(document.createElement(`form`),0),cn=!1}catch{cn=!0}return cn}var un=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function dn(e){return e!=null&&!un.has(e)?(T(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${en}"`),null):e}function fn(e,t){let n,r,i,a,o;if(rn(e)){let o=e.getAttribute(`action`);r=o?Pe(o,t):null,n=e.getAttribute(`method`)||$t,i=dn(e.getAttribute(`enctype`))||en,a=new FormData(e)}else if(nn(e)||an(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?Pe(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||$t,i=dn(e.getAttribute(`formenctype`))||dn(o.getAttribute(`enctype`))||en,a=new FormData(o,e),!ln()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(tn(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=$t,r=null,i=en,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);function pn(e,t){if(e===!1||e==null)throw Error(t)}function mn(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return i.pathname=n?i.pathname.endsWith(`/`)?`${i.pathname}_.${r}`:`${i.pathname}.${r}`:i.pathname===`/`?`_root.${r}`:t&&Pe(i.pathname,t)===`/`?`${Ue(t)}/_root.${r}`:`${Ue(i.pathname)}.${r}`,i}async function hn(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function gn(e){return e!=null&&typeof e.page==`string`}function _n(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function vn(e,t,n){return Cn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await hn(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(_n).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function yn(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function bn(e,t,{includeHydrateFallback:n}={}){return xn(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function xn(e){return[...new Set(e)]}function Sn(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function Cn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!gn(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(Sn(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function wn(){let e=p.useContext(nt);return pn(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function Tn(){let e=p.useContext(rt);return pn(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var En=p.createContext(void 0);En.displayName=`FrameworkContext`;function Dn(){let e=p.useContext(En);return pn(e,`You must render this element inside a <HydratedRouter> element`),e}function On(e,t){let n=p.useContext(En),[r,i]=p.useState(!1),[a,o]=p.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=p.useRef(null);p.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),p.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let m=()=>{i(!0)},h=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:kn(s,m),onBlur:kn(c,h),onMouseEnter:kn(l,m),onMouseLeave:kn(u,h),onTouchStart:kn(d,m)}]:[a,f,{}]:[!1,f,{}]}function kn(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function An({page:e,...t}){let n=at(),{nonce:r}=Dn(),{router:i}=wn(),a=p.useMemo(()=>ge(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?p.createElement(Mn,{page:e,matches:a,...t}):p.createElement(Nn,{page:e,matches:a,...t})):null}function jn(e){let{manifest:t,routeModules:n}=Dn(),[r,i]=p.useState([]);return p.useEffect(()=>{let r=!1;return vn(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function Mn({page:e,matches:t,...n}){let r=bt(),{future:i}=Dn(),{basename:a}=wn(),o=p.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=mn(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return p.createElement(p.Fragment,null,o.map(e=>p.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function Nn({page:e,matches:t,...n}){let r=bt(),{future:i,manifest:a,routeModules:o}=Dn(),{basename:s}=wn(),{loaderData:c,matches:l}=Tn(),u=p.useMemo(()=>yn(e,t,l,a,r,`data`),[e,t,l,a,r]),d=p.useMemo(()=>yn(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=p.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];t&&t.hasLoader&&(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=mn(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),m=p.useMemo(()=>bn(d,a),[d,a]),h=jn(d);return p.createElement(p.Fragment,null,f.map(e=>p.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),m.map(e=>p.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),h.map(({key:e,link:t})=>p.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function Pn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}p.Component;var Fn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{Fn&&(window.__reactRouterVersion=`7.18.7`)}catch{}function In({basename:e,children:t,useTransitions:n,window:r}){let i=p.useRef();i.current??=ne({window:r,v5Compat:!0});let a=i.current,[o,s]=p.useState({action:a.action,location:a.location}),c=p.useCallback(e=>{n===!1?s(e):p.startTransition(()=>s(e))},[n]);return p.useLayoutEffect(()=>a.listen(c),[a,c]),p.createElement(Zt,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}var Ln=p.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...m},h){let{basename:g,navigator:_,useTransitions:v}=p.useContext(lt),y=typeof l==`string`&&ee.test(l),b=Ze(l,g);l=b.to;let x=vt(l,{relative:r}),S=bt(),te=null;if(o){let e=Be(o,[],S.mask?S.mask.pathname:`/`,!0);g!==`/`&&(e.pathname=e.pathname===`/`?g:He([g,e.pathname])),te=_.createHref(e)}let[C,ne,w]=On(n,m),T=Hn(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:v});function re(t){e&&e(t),t.defaultPrevented||T(t)}let ie=!(b.isExternal||i),ae=(ie?te:void 0)||b.absoluteURL||x;me(ae);let oe=p.createElement(`a`,{...m,...w,href:ae,onClick:ie?re:e,ref:Pn(h,ne),target:c,"data-discover":!y&&t===`render`?`true`:void 0});return C&&!y?p.createElement(p.Fragment,null,oe,p.createElement(An,{page:x})):oe});Ln.displayName=`Link`;var Rn=p.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=Ot(a,{relative:c.relative}),d=bt(),f=p.useContext(rt),{navigator:m,basename:h}=p.useContext(lt),g=f!=null&&qn(u)&&o===!0,_=m.encodeLocation?m.encodeLocation(u).pathname:u.pathname,v=d.pathname,y=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(v=v.toLowerCase(),y=y?y.toLowerCase():null,_=_.toLowerCase()),y&&h&&(y=Pe(y,h)||y);let b=_!==`/`&&_.endsWith(`/`)?_.length-1:_.length,ee=v===_||!r&&v.startsWith(_)&&v.charAt(b)===`/`,x=y!=null&&(y===_||!r&&y.startsWith(_)&&y.charAt(_.length)===`/`),S={isActive:ee,isPending:x,isTransitioning:g},te=ee?e:void 0,C;C=typeof n==`function`?n(S):[n,ee?`active`:null,x?`pending`:null,g?`transitioning`:null].filter(Boolean).join(` `);let ne=typeof i==`function`?i(S):i;return p.createElement(Ln,{...c,"aria-current":te,className:C,ref:l,style:ne,to:a,viewTransition:o},typeof s==`function`?s(S):s)});Rn.displayName=`NavLink`;var zn=p.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=$t,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...m},h)=>{let{useTransitions:g}=p.useContext(lt),_=Gn(),v=Kn(s,{relative:l}),y=o.toLowerCase()===`get`?`get`:`post`,b=typeof s==`string`&&ee.test(s);return p.createElement(`form`,{ref:h,method:y,action:v,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,m=()=>_(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});g&&n!==!1?p.startTransition(()=>m()):m()},...m,"data-discover":!b&&e===`render`?`true`:void 0})});zn.displayName=`Form`;function Bn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Vn(e){let t=p.useContext(nt);return w(t,Bn(e)),t}function Hn(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=Ct(),d=bt(),f=Ot(e,{relative:o});return p.useCallback(m=>{if(sn(m,t)){m.preventDefault();let t=n===void 0?oe(d)===oe(f):n,h=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?p.startTransition(()=>h()):h()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}var Un=0,Wn=()=>`__${String(++Un)}__`;function Gn(){let{router:e}=Vn(`useSubmit`),{basename:t}=p.useContext(lt),n=Ut(),r=e.fetch,i=e.navigate;return p.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=fn(e,t);if(a.navigate===!1){let e=a.fetcherKey||Wn();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function Kn(e,{relative:t}={}){let{basename:n}=p.useContext(lt),r=p.useContext(dt);w(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...Ot(e||`.`,{relative:t})},o=bt();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:He([n,a.pathname]));let s=oe(a);return me(s),s}function qn(e,{relative:t}={}){let n=p.useContext(ot);w(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Vn(`useViewTransitionState`),i=Ot(e,{relative:t});if(!n.isTransitioning)return!1;let a=Pe(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=Pe(n.nextLocation.pathname,r)||n.nextLocation.pathname;return Ae(i.pathname,o)!=null||Ae(i.pathname,a)!=null}var Jn=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),Yn=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=Jn()})),Xn=[{code:`en`,name:`English`},{code:`ko`,name:`한국어`}];function Zn(e){return Xn.some(t=>t.code===e)}function Qn(e){let t=e.replace(/\/+$/,``)||`/`,[,n=``,...r]=t.split(`/`);return n!==`en`&&Zn(n)?{locale:n,path:r.length?`/${r.join(`/`)}`:`/`}:{locale:`en`,path:t}}function $n(e,t){let n=e.match(/^([^?#]*)(.*)$/),r=n?.[1]??e,i=n?.[2]??``,a=Qn(r).path;return t===`en`?`${a}${i}`:`${a===`/`?`/${t}`:`/${t}${a}`}${i}`}var er=(0,p.createContext)(null),tr=`ui-grid-docs-lang`;function nr({children:e}){let{pathname:t,search:n,hash:r}=bt(),i=Ct(),{locale:a,path:o}=Qn(t);(0,p.useEffect)(()=>{document.documentElement.lang=a},[a]);let s=(0,p.useCallback)(e=>{try{window.localStorage.setItem(tr,e)}catch{}e!==a&&i(`${$n(o,e)}${n}${r}`)},[a,o,n,r,i]),c=(0,p.useMemo)(()=>({lang:a,setLang:s}),[a,s]);return(0,m.jsx)(er.Provider,{value:c,children:e})}function rr(){let e=(0,p.useContext)(er);if(!e)throw Error(`useLanguage must be used within LanguageProvider`);return e}function j(){let{lang:e}=rr();return t=>t[e]??t.en}function ir(){let{lang:e}=rr();return t=>$n(t,e)}var ar=(0,p.createContext)(`/`);function or({value:e,children:t}){return(0,m.jsx)(ar.Provider,{value:e,children:t})}function sr({children:e}){let[t,n]=(0,p.useState)(()=>window.__APP_BASE__||`/`);return(0,p.useEffect)(()=>{n(window.__APP_ROOT__||window.__APP_BASE__||`/`)},[]),(0,m.jsx)(or,{value:t,children:e})}function cr(){return(window.__APP_ROOT__||new URL(window.__APP_BASE__||`/`,window.location.href).pathname).replace(/\/+$/,``)||void 0}function lr(){return(0,p.useContext)(ar)}function ur(){let e=lr();return t=>`${e}${t}`}var dr=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,x||(x=!0,T());else{var t=n(l);t!==null&&ae(ee,t.startTime-e)}}}var x=!1,S=-1,te=5,C=-1;function ne(){return g?!0:!(e.unstable_now()-C<te)}function w(){if(g=!1,x){var t=e.unstable_now();C=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(S),S=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ne());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ae(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?T():x=!1}}}var T;if(typeof y==`function`)T=function(){y(w)};else if(typeof MessageChannel<`u`){var re=new MessageChannel,ie=re.port2;re.port1.onmessage=w,T=function(){ie.postMessage(null)}}else T=function(){_(w,0)};function ae(t,n){S=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):te=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(S),S=-1):h=!0,ae(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,x||(x=!0,T()))),r},e.unstable_shouldYield=ne,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),fr=o(((e,t)=>{t.exports=dr()})),pr=o((e=>{var t=fr(),n=u(),r=Yn();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function f(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=f(e),t!==null)return t;e=e.sibling}return null}function p(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&p(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function m(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function h(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function g(e){var t=[null,null],n=m(e);return n===null||_(t,e,n.child,{foundSelf:!1}),t}function _(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&_(e,t,n.child,r))return!0;n=n.sibling}return!1}function v(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var y=null,b=null;function ee(e,t,n){return e===n||e===t&&(y=e,!0)}function x(e,t,n){return e===n?(b=e,!1):e===t&&(b!==null&&(y=e),!0)}function S(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function te(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var C=Object.assign,ne=Symbol.for(`react.element`),w=Symbol.for(`react.transitional.element`),T=Symbol.for(`react.portal`),re=Symbol.for(`react.fragment`),ie=Symbol.for(`react.strict_mode`),ae=Symbol.for(`react.profiler`),oe=Symbol.for(`react.consumer`),se=Symbol.for(`react.context`),ce=Symbol.for(`react.forward_ref`),le=Symbol.for(`react.suspense`),ue=Symbol.for(`react.suspense_list`),de=Symbol.for(`react.memo`),fe=Symbol.for(`react.lazy`),pe=Symbol.for(`react.activity`),me=Symbol.for(`react.legacy_hidden`),he=Symbol.for(`react.memo_cache_sentinel`),ge=Symbol.for(`react.view_transition`),_e=Symbol.for(`react.recoverable`),ve=Symbol.iterator;function ye(e){return typeof e!=`object`||!e?null:(e=ve&&e[ve]||e[`@@iterator`],typeof e==`function`?e:null)}var be=Symbol.for(`react.client.reference`);function xe(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===be?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case re:return`Fragment`;case ae:return`Profiler`;case ie:return`StrictMode`;case le:return`Suspense`;case ue:return`SuspenseList`;case pe:return`Activity`;case ge:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case T:return`Portal`;case se:return e.displayName||`Context`;case oe:return(e._context.displayName||`Context`)+`.Consumer`;case ce:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case de:return t=e.displayName||null,t===null?xe(e.type)||`Memo`:t;case fe:t=e._payload,e=e._init;try{return xe(e(t))}catch{}}return null}var Se=Array.isArray,E=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,D=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ce={pending:!1,data:null,method:null,action:null},we=[],Te=-1;function Ee(e){return{current:e}}function De(e){0>Te||(e.current=we[Te],we[Te]=null,Te--)}function O(e,t){Te++,we[Te]=e.current,e.current=t}var Oe=Ee(null),ke=Ee(null),Ae=Ee(null),je=Ee(null);function Me(e,t){switch(O(Ae,t),O(ke,e),O(Oe,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}De(Oe),O(Oe,e)}function Ne(){De(Oe),De(ke),De(Ae)}function Pe(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,O(je,e)),t=Oe.current;var n=dp(t,e.type);t!==n&&(O(ke,e),O(Oe,n))}function Fe(e){ke.current===e&&(De(Oe),De(ke)),je.current===e&&(De(je),sh._currentValue=Ce)}var Ie,Le;function Re(e){if(Ie===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ie=t&&t[1]||``,Le=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ie+e+Le}var ze=!1;function Be(e,t){if(!e||ze)return``;ze=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{ze=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Re(n):``}function Ve(e,t){switch(e.tag){case 26:case 27:case 5:return Re(e.type);case 16:return Re(`Lazy`);case 13:return e.child!==t&&t!==null?Re(`Suspense Fallback`):Re(`Suspense`);case 19:return Re(`SuspenseList`);case 0:case 15:return Be(e.type,!1);case 11:return Be(e.type.render,!1);case 1:return Be(e.type,!0);case 31:return Re(`Activity`);case 30:return Re(`ViewTransition`);default:return``}}function He(e){try{var t=``,n=null;do t+=Ve(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ue=Object.prototype.hasOwnProperty,We=t.unstable_scheduleCallback,Ge=t.unstable_cancelCallback,Ke=t.unstable_shouldYield,qe=t.unstable_requestPaint,Je=t.unstable_now,Ye=t.unstable_getCurrentPriorityLevel,Xe=t.unstable_ImmediatePriority,Ze=t.unstable_UserBlockingPriority,Qe=t.unstable_NormalPriority,$e=t.unstable_LowPriority,et=t.unstable_IdlePriority,tt=t.log,nt=t.unstable_setDisableYieldValue,rt=null,it=null;function at(e){if(typeof tt==`function`&&nt(e),it&&typeof it.setStrictMode==`function`)try{it.setStrictMode(rt,e)}catch{}}var ot=Math.clz32?Math.clz32:lt,st=Math.log,ct=Math.LN2;function lt(e){return e>>>=0,e===0?32:31-(st(e)/ct|0)|0}var ut=256,dt=262144,ft=4194304;function pt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function mt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=pt(n))):i=pt(o):i=pt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=pt(n))):i=pt(o)):i=pt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function ht(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function gt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-ot(n),i=1<<r;t|=e[r],n&=~i}return t}function _t(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function vt(){var e=ft;return ft<<=1,!(ft&62914560)&&(ft=4194304),e}function yt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function bt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function xt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-ot(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&St(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function St(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-ot(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function Ct(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ot(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function wt(e,t){var n=t&-t;return n=n&42?1:Tt(n),(n&(e.suspendedLanes|t))===0?n:0}function Tt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function Et(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function Dt(){var e=D.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function Ot(e,t){var n=D.p;try{return D.p=e,t()}finally{D.p=n}}var kt=Math.random().toString(36).slice(2),At=`__reactFiber$`+kt,jt=`__reactProps$`+kt,Mt=`__reactContainer$`+kt,Nt=`__reactEvents$`+kt,Pt=`__reactListeners$`+kt,Ft=`__reactHandles$`+kt,It=`__reactResources$`+kt,Lt=`__reactMarker$`+kt,Rt=`__reactLoad$`+kt;function zt(e){delete e[At],delete e[jt],delete e[Pt],delete e[Ft]}function Bt(e){var t;if(t=e[At])return t;for(var n=e.parentNode;n;){if(t=n[Mt]||n[At]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[At])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Vt(e){if(e=e[At]||e[Mt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ht(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Ut(e){var t=e[It];return t||=e[It]={hoistableStyles:new Map,hoistableScripts:new Map}}function Wt(e){e[Lt]=!0}function Gt(e){e[Rt]=void 0}var Kt=new Set,qt={};function Jt(e,t){Yt(e,t),Yt(e+`Capture`,t)}function Yt(e,t){for(qt[e]=t,e=0;e<t.length;e++)Kt.add(t[e])}var Xt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),k={},Zt={};function Qt(e){return Ue.call(Zt,e)?!0:Ue.call(k,e)?!1:Xt.test(e)?Zt[e]=!0:(k[e]=!0,!1)}var A=!1;function $t(){var e=A;return A=!1,e}function en(e,t,n){if(Qt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function tn(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function nn(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function rn(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function an(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function on(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function sn(e){if(!e._valueTracker){var t=an(e)?`checked`:`value`;e._valueTracker=on(e,t,``+e[t])}}function cn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=an(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var ln=/[\n"\\]/g;function un(e){return e.replace(ln,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function dn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+rn(t)):e.value!==``+rn(t)&&(e.value=``+rn(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):pn(e,rn(n)):o===`number`&&e.value==t?pn(e,rn(e.value)):pn(e,rn(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+rn(s):e.removeAttribute(`name`)}function fn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){sn(e);return}n=n==null?``:``+rn(n),t=t==null?n:``+rn(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),sn(e)}function pn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function mn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+rn(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function hn(e,t,n){t!=null&&(t=``+rn(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+rn(n)}function gn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(Se(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=rn(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),sn(e)}function _n(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var vn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function yn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||vn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function bn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,A=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(yn(e,a,r),A=!0)}else for(var o in t)t.hasOwnProperty(o)&&yn(e,o,t[o])}function xn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Sn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Cn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function wn(e){return Cn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Tn(){}var En=null;function Dn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var On=null,kn=null;function An(e){var t=Vt(e);if(t&&(e=t.stateNode)){var n=e[jt]||null;switch(e=t.stateNode,t.type){case`input`:if(dn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+un(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[jt]||null;if(!a)throw Error(i(90));dn(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&cn(r)}break;case`textarea`:hn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&mn(e,!!n.multiple,t,!1)}}}var jn=!1;function Mn(e,t,n){if(jn)return e(t,n);jn=!0;try{return e(t)}finally{if(jn=!1,(On!==null||kn!==null)&&(zd(),On&&(t=On,e=kn,kn=On=null,An(t),e)))for(t=0;t<e.length;t++)An(e[t])}}function Nn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[jt]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var Pn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Fn=!1;if(Pn)try{var In={};Object.defineProperty(In,"passive",{get:function(){Fn=!0}}),window.addEventListener(`test`,In,In),window.removeEventListener(`test`,In,In)}catch{Fn=!1}var Ln=null,Rn=null,zn=null;function Bn(){if(zn)return zn;var e,t=Rn,n=t.length,r,i=`value`in Ln?Ln.value:Ln.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return zn=i.slice(e,1<r?1-r:void 0)}function Vn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Hn(){return!0}function Un(){return!1}function Wn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Hn:Un,this.isPropagationStopped=Un,this}return C(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Hn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Hn)},persist:function(){},isPersistent:Hn}),t}var Gn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Kn=Wn(Gn),qn=C({},Gn,{view:0,detail:0}),Jn=Wn(qn),Xn,Zn,Qn,$n=C({},qn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:lr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Qn&&(Qn&&e.type===`mousemove`?(Xn=e.screenX-Qn.screenX,Zn=e.screenY-Qn.screenY):Zn=Xn=0,Qn=e),Xn)},movementY:function(e){return`movementY`in e?e.movementY:Zn}}),er=Wn($n),tr=Wn(C({},$n,{dataTransfer:0})),nr=Wn(C({},qn,{relatedTarget:0})),rr=Wn(C({},Gn,{animationName:0,elapsedTime:0,pseudoElement:0})),j=Wn(C({},Gn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),ir=Wn(C({},Gn,{data:0})),ar={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},or={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},sr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function cr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=sr[e])?!!t[e]:!1}function lr(){return cr}var ur=Wn(C({},qn,{key:function(e){if(e.key){var t=ar[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Vn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?or[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:lr,charCode:function(e){return e.type===`keypress`?Vn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Vn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),dr=Wn(C({},$n,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),pr=Wn(C({},Gn,{submitter:0})),mr=Wn(C({},qn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:lr})),hr=Wn(C({},Gn,{propertyName:0,elapsedTime:0,pseudoElement:0})),gr=Wn(C({},$n,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),M=Wn(C({},Gn,{newState:0,oldState:0,source:0})),_r=[9,13,27,32],vr=Pn&&`CompositionEvent`in window,yr=null;Pn&&`documentMode`in document&&(yr=document.documentMode);var br=Pn&&`TextEvent`in window&&!yr,xr=Pn&&(!vr||yr&&8<yr&&11>=yr),Sr=` `,Cr=!1;function wr(e,t){switch(e){case`keyup`:return _r.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Tr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Er=!1;function Dr(e,t){switch(e){case`compositionend`:return Tr(t);case`keypress`:return t.which===32?(Cr=!0,Sr):null;case`textInput`:return e=t.data,e===Sr&&Cr?null:e;default:return null}}function Or(e,t){if(Er)return e===`compositionend`||!vr&&wr(e,t)?(e=Bn(),zn=Rn=Ln=null,Er=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return xr&&t.locale!==`ko`?null:t.data;default:return null}}var kr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ar(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!kr[e.type]:t===`textarea`}function jr(e,t,n,r){On?kn?kn.push(r):kn=[r]:On=r,t=Jf(t,`onChange`),0<t.length&&(n=new Kn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Mr=null,Nr=null;function Pr(e){Vf(e,0)}function Fr(e){if(cn(Ht(e)))return e}function Ir(e,t){if(e===`change`)return t}var Lr=!1;if(Pn){var Rr;if(Pn){var zr=`oninput`in document;if(!zr){var Br=document.createElement(`div`);Br.setAttribute(`oninput`,`return;`),zr=typeof Br.oninput==`function`}Rr=zr}else Rr=!1;Lr=Rr&&(!document.documentMode||9<document.documentMode)}function Vr(){Mr&&(Mr.detachEvent(`onpropertychange`,Hr),Nr=Mr=null)}function Hr(e){if(e.propertyName===`value`&&Fr(Nr)){var t=[];jr(t,Nr,e,Dn(e)),Mn(Pr,t)}}function Ur(e,t,n){e===`focusin`?(Vr(),Mr=t,Nr=n,Mr.attachEvent(`onpropertychange`,Hr)):e===`focusout`&&Vr()}function Wr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Fr(Nr)}function Gr(e,t){if(e===`click`)return Fr(t)}function Kr(e,t){if(e===`input`||e===`change`)return Fr(t)}function qr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Jr=typeof Object.is==`function`?Object.is:qr;function Yr(e,t){if(Jr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ue.call(t,i)||!Jr(e[i],t[i]))return!1}return!0}function Xr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Zr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Qr(e,t){var n=Zr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Zr(n)}}function $r(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?$r(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ei(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Xr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Xr(e.document)}return t}function ti(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ni=Pn&&`documentMode`in document&&11>=document.documentMode,ri=null,ii=null,ai=null,oi=!1;function si(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;oi||ri==null||ri!==Xr(r)||(r=ri,`selectionStart`in r&&ti(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ai&&Yr(ai,r)||(ai=r,r=Jf(ii,`onSelect`),0<r.length&&(t=new Kn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ri)))}function ci(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var li={animationend:ci(`Animation`,`AnimationEnd`),animationiteration:ci(`Animation`,`AnimationIteration`),animationstart:ci(`Animation`,`AnimationStart`),transitionrun:ci(`Transition`,`TransitionRun`),transitionstart:ci(`Transition`,`TransitionStart`),transitioncancel:ci(`Transition`,`TransitionCancel`),transitionend:ci(`Transition`,`TransitionEnd`)},ui={},di={};Pn&&(di=document.createElement(`div`).style,`AnimationEvent`in window||(delete li.animationend.animation,delete li.animationiteration.animation,delete li.animationstart.animation),`TransitionEvent`in window||delete li.transitionend.transition);function fi(e){if(ui[e])return ui[e];if(!li[e])return e;var t=li[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in di)return ui[e]=t[n];return e}var pi=fi(`animationend`),mi=fi(`animationiteration`),hi=fi(`animationstart`),gi=fi(`transitionrun`),_i=fi(`transitionstart`),vi=fi(`transitioncancel`),yi=fi(`transitionend`),bi=new Map,N=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);N.push(`scrollEnd`);function xi(e,t){bi.set(e,t),Jt(t,[e])}var Si=0;function Ci(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=Si++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function wi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Ti(e,t){return e=wi(e),t=wi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Ei=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Di=[],P=0,Oi=0;function ki(){for(var e=P,t=Oi=P=0;t<e;){var n=Di[t];Di[t++]=null;var r=Di[t];Di[t++]=null;var i=Di[t];Di[t++]=null;var a=Di[t];if(Di[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Ni(n,i,a)}}function Ai(e,t,n,r){Di[P++]=e,Di[P++]=t,Di[P++]=n,Di[P++]=r,Oi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function ji(e,t,n,r){return Ai(e,t,n,r),Pi(e)}function Mi(e,t){return Ai(e,null,null,t),Pi(e)}function Ni(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-ot(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Pi(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Fi={};function Ii(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Li(e,t,n,r){return new Ii(e,t,n,r)}function Ri(e){return e=e.prototype,!(!e||!e.isReactComponent)}function zi(e,t){var n=e.alternate;return n===null?(n=Li(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Bi(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Vi(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Ri(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,Oe.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case pe:return e=Li(31,n,t,a),e.elementType=pe,e.lanes=o,e;case re:return Hi(n.children,a,o,t);case ie:s=8,a|=24;break;case ae:return e=Li(12,n,t,a|2),e.elementType=ae,e.lanes=o,e;case le:return e=Li(13,n,t,a),e.elementType=le,e.lanes=o,e;case ue:return e=Li(19,n,t,a),e.elementType=ue,e.lanes=o,e;case me:case ge:return e=a|32,e=Li(30,n,t,e),e.elementType=ge,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case se:s=10;break e;case oe:s=9;break e;case ce:s=11;break e;case de:s=14;break e;case fe:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Li(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Hi(e,t,n,r){return e=Li(7,e,r,t),e.lanes=n,e}function Ui(e,t,n){return e=Li(6,e,null,t),e.lanes=n,e}function Wi(e){var t=Li(18,null,null,0);return t.stateNode=e,t}function Gi(e,t,n){return t=Li(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ki=new WeakMap;function qi(e,t){if(typeof e==`object`&&e){var n=Ki.get(e);return n===void 0?(t={value:e,source:t,stack:He(t)},Ki.set(e,t),t):n}return{value:e,source:t,stack:He(t)}}var Ji=[],Yi=0,Xi=null,F=0,Zi=[],Qi=0,$i=null,ea=1,ta=``;function na(e,t){Ji[Yi++]=F,Ji[Yi++]=Xi,Xi=e,F=t}function ra(e,t,n){Zi[Qi++]=ea,Zi[Qi++]=ta,Zi[Qi++]=$i,$i=e;var r=ea;e=ta;var i=32-ot(r)-1;r&=~(1<<i),n+=1;var a=32-ot(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,ea=1<<32-ot(t)+i|n<<i|r,ta=a+e}else ea=1<<a|n<<i|r,ta=e}function ia(e){e.return!==null&&(na(e,1),ra(e,1,0))}function aa(e){for(;e===Xi;)Xi=Ji[--Yi],Ji[Yi]=null,F=Ji[--Yi],Ji[Yi]=null;for(;e===$i;)$i=Zi[--Qi],Zi[Qi]=null,ta=Zi[--Qi],Zi[Qi]=null,ea=Zi[--Qi],Zi[Qi]=null}function oa(e,t){Zi[Qi++]=ea,Zi[Qi++]=ta,Zi[Qi++]=$i,ea=t.id,ta=t.overflow,$i=e}var sa=null,I=null,L=!1,ca=null,la=!1,ua=Error(i(519));function da(e){throw _a(qi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ua}function fa(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[At]=e,t[jt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),fn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),gn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=Tn),t=!0):t=!1,t||da(e,!0)}function pa(e){for(sa=e.return;sa;)switch(sa.tag){case 5:case 31:case 13:la=!1;return;case 27:case 3:la=!0;return;default:sa=sa.return}}function ma(e){if(e!==sa)return!1;if(!L)return pa(e),L=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&I&&da(e),pa(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));I=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));I=dm(e)}else t===27?(t=I,Sp(e.type)?(e=um,um=null,I=e):I=t):I=sa?lm(e.stateNode.nextSibling):null;return!0}function ha(){I=sa=null,L=!1}function ga(){var e=ca;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),ca=null),e}function _a(e){ca===null?ca=[e]:ca.push(e)}var va=Ee(null),ya=null,ba=null;function xa(e,t,n){O(va,t._currentValue),t._currentValue=n}function Sa(e){e._currentValue=va.current,De(va)}function Ca(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function wa(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Ca(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Ca(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),Ca(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Ta(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Jr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===je.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&wa(t,e,n,r),t.flags|=262144,e!==null}function Ea(e){for(e=e.firstContext;e!==null;){if(!Jr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Da(e){ya=e,ba=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Oa(e){return Aa(ya,e)}function ka(e,t){return ya===null&&Da(e),Aa(e,t)}function Aa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ba===null){if(e===null)throw Error(i(308));ba=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ba=ba.next=t;return n}var ja=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Ma=t.unstable_scheduleCallback,Na=t.unstable_NormalPriority,Pa={$$typeof:se,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Fa(){return{controller:new ja,data:new Map,refCount:0}}function Ia(e){e.refCount--,e.refCount===0&&Ma(Na,function(){e.controller.abort()})}function La(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Ra=null;function za(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ba=null,Va=0,Ha=0,Ua=null;function Wa(e,t){if(Ba===null){var n=Ba=[];Va=0,Ha=Pf(),Ua={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Va++,t.then(Ga,Ga),t}function Ga(){if(--Va===0&&(Ra=null,Ba!==null)){Ua!==null&&(Ua.status=`fulfilled`);var e=Ba;Ba=null,Ha=0,Ua=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ka(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var qa=E.S;E.S=function(e,t){if(gd=Je(),typeof t==`object`&&t&&typeof t.then==`function`&&Wa(e,t),Ra!==null)for(var n=bf;n!==null;)La(n,Ra),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)La(r,n),r=r.next;if(Ha!==0){r=Ra,r===null&&(r=Ra=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}qa!==null&&qa(e,t)};var Ja=Ee(null);function Ya(){var e=Ja.current;return e===null?G.pooledCache:e}function Xa(e,t){t===null?O(Ja,Ja.current):O(Ja,t.pool)}function Za(){var e=Ya();return e===null?null:{parent:Pa._currentValue,pool:e}}var Qa=Error(i(460)),$a=Error(i(474)),eo=Error(i(542)),to={then:function(){}};function no(e){return e=e.status,e===`fulfilled`||e===`rejected`}function ro(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Tn,Tn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,so(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(Tn,Tn);else{if(e=G,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,so(e),e}throw ao=t,Qa}}function io(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(ao=e,Qa):e}}var ao=null;function oo(){if(ao===null)throw Error(i(459));var e=ao;return ao=null,e}function so(e){if(e===Qa||e===eo)throw Error(i(483))}var co=null,lo=0;function uo(e){var t=lo;return lo+=1,co===null&&(co=[]),ro(co,e,t)}function fo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function po(e,t){throw t.$$typeof===ne?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function mo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=zi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Ui(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===re?(e=d(e,t,n.props.children,r,n.key),fo(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===fe&&io(i)===t.type)?(t=a(t,n.props),fo(t,n),t.return=e,t):(t=Vi(n.type,n.key,n.props,null,e.mode,r),fo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Gi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Hi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Ui(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case w:return n=Vi(t.type,t.key,t.props,null,e.mode,n),fo(n,t),n.return=e,n;case T:return t=Gi(t,e.mode,n),t.return=e,t;case fe:return t=io(t),f(e,t,n)}if(Se(t)||ye(t))return t=Hi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,uo(t),n);if(t.$$typeof===se)return f(e,ka(e,t),n);po(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case w:return n.key===i?l(e,t,n,r):null;case T:return n.key===i?u(e,t,n,r):null;case fe:return n=io(n),p(e,t,n,r)}if(Se(n)||ye(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,uo(n),r);if(n.$$typeof===se)return p(e,t,ka(e,n),r);po(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case w:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case T:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case fe:return r=io(r),m(e,t,n,r,i)}if(Se(r)||ye(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,uo(r),i);if(r.$$typeof===se)return m(e,t,n,ka(t,r),i);po(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),L&&na(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return L&&na(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),L&&na(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),L&&na(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return L&&na(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),L&&na(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===re&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case w:e:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===re){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),fo(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===fe&&io(l)===r.type){n(e,r.sibling),c=a(r,o.props),fo(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===re?(c=Hi(o.props.children,e.mode,c,o.key),fo(c,o),c.return=e,e=c):(c=Vi(o.type,o.key,o.props,null,e.mode,c),fo(c,o),c.return=e,e=c)}return s(e);case T:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Gi(o,e.mode,c),c.return=e,e=c}return s(e);case fe:return o=io(o),_(e,r,o,c)}if(Se(o))return h(e,r,o,c);if(ye(o)){if(l=ye(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,uo(o),c);if(o.$$typeof===se)return _(e,r,ka(e,o),c);po(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Ui(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{lo=0;var i=_(e,t,n,r);return co=null,i}catch(t){if(t===Qa||t===eo)throw t;var a=Li(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var ho=mo(!0),go=mo(!1),_o=!1;function vo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function yo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function bo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function xo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Pi(e),Ni(e,null,n),t}return Ai(e,r,t,n),Pi(e)}function So(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Ct(e,n)}}function Co(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var wo=!1;function To(){if(wo){var e=Ua;if(e!==null)throw e}}function Eo(e,t,n,r){wo=!1;var i=e.updateQueue;_o=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===Ha&&(wo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=C({},d,f);break e;case 2:_o=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function Do(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Oo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Do(n[e],t)}var ko=Ee(null),Ao=Ee(0);function jo(e,t){e=od,O(Ao,e),O(ko,t),od=e|t.baseLanes}function Mo(){O(Ao,od),O(ko,ko.current)}function No(){od=Ao.current,De(ko),De(Ao)}var Po=Ee(null),Fo=null;function Io(e){var t=e.alternate;O(Vo,Vo.current&1),O(Po,e),Fo===null&&(t===null||ko.current!==null||t.memoizedState!==null)&&(Fo=e)}function Lo(e){O(Vo,Vo.current),O(Po,e),Fo===null&&(Fo=e)}function Ro(e){e.tag===22?(O(Vo,Vo.current),O(Po,e),Fo===null&&(Fo=e)):zo()}function zo(){O(Vo,Vo.current),O(Po,Po.current)}function Bo(e){De(Po),Fo===e&&(Fo=null),De(Vo)}var Vo=Ee(0);function Ho(e,t){O(Po,Po.current),O(Vo,t)}function Uo(e){De(Vo),De(Po),Fo===e&&(Fo=null)}function Wo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Go=0,R=null,z=null,Ko=null,qo=!1,Jo=!1,Yo=!1,Xo=0,Zo=0,Qo=null,$o=0;function B(){throw Error(i(321))}function es(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Jr(e[n],t[n]))return!1;return!0}function ts(e,t,n,r,i,a){return Go=a,R=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,E.H=e===null||e.memoizedState===null?vc:yc,Yo=!1,a=n(r,i),Yo=!1,Jo&&(a=rs(t,n,r,i)),ns(e),a}function ns(e){E.H=_c;var t=z!==null&&z.next!==null;if(Go=0,Ko=z=R=null,qo=!1,Zo=0,Qo=null,t)throw Error(i(300));e===null||Ic||(e=e.dependencies,e!==null&&Ea(e)&&(Ic=!0))}function rs(e,t,n,r){R=e;var a=0;do{if(Jo&&(Qo=null),Zo=0,Jo=!1,25<=a)throw Error(i(301));if(a+=1,Ko=z=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}E.H=bc,o=t(n,r)}while(Jo);return o}function is(){var e=E.H,t=e.useState()[0];return t=typeof t.then==`function`?ds(t):t,e=e.useState()[0],(z===null?null:z.memoizedState)!==e&&(R.flags|=1024),t}function as(){var e=Xo!==0;return Xo=0,e}function os(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ss(e){if(qo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}qo=!1}Go=0,Ko=z=R=null,Jo=!1,Zo=Xo=0,Qo=null}function cs(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ko===null?R.memoizedState=Ko=e:Ko=Ko.next=e,Ko}function ls(){if(z===null){var e=R.alternate;e=e===null?null:e.memoizedState}else e=z.next;var t=Ko===null?R.memoizedState:Ko.next;if(t!==null)Ko=t,z=e;else{if(e===null)throw R.alternate===null?Error(i(467)):Error(i(310));z=e,e={memoizedState:z.memoizedState,baseState:z.baseState,baseQueue:z.baseQueue,queue:z.queue,next:null},Ko===null?R.memoizedState=Ko=e:Ko=Ko.next=e}return Ko}function us(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ds(e){var t=Zo;return Zo+=1,Qo===null&&(Qo=[]),e=ro(Qo,e,t),t=R,(Ko===null?t.memoizedState:Ko.next)===null&&(t=t.alternate,E.H=t===null||t.memoizedState===null?vc:yc),e}function fs(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return ds(e);if(e.$$typeof===_e)return;if(e.$$typeof===se)return Oa(e)}throw Error(i(438,String(e)))}function ps(e){var t=null,n=R.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=R.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=us(),R.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=he;return t.index++,n}function ms(e,t){return typeof t==`function`?t(e):t}function hs(e){return gs(ls(),z,e)}function gs(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Go&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ha&&(d=!0);else if((Go&p)===p){u=u.next,p===Ha&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,R.lanes|=p,sd|=p;f=u.action,Yo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,R.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Jr(o,e.memoizedState)&&(Ic=!0,d&&(n=Ua,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function _s(e){var t=ls(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Jr(o,t.memoizedState)||(Ic=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function vs(e,t,n){var r=R,a=ls(),o=L;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Jr((z||a).memoizedState,n);if(s&&(a.memoizedState=n,Ic=!0),a=a.queue,Us(xs.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Ko!==null&&!!(Ko.memoizedState.tag&1),Rs(e?9:8,{destroy:void 0},bs.bind(null,r,a,n,t),null),e){if(r.flags|=2048,G===null)throw Error(i(349));o||Go&127||ys(r,t,n)}return n}function ys(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=R.updateQueue,t===null?(t=us(),R.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function bs(e,t,n,r){t.value=n,t.getSnapshot=r,Ss(t)&&Cs(e)}function xs(e,t,n){return n(function(){Ss(t)&&Cs(e)})}function Ss(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Jr(e,n)}catch{return!0}}function Cs(e){var t=Mi(e,2);t!==null&&Pd(t,e,2)}function ws(e){var t=cs();if(typeof e==`function`){var n=e;if(e=n(),Yo){at(!0);try{n()}finally{at(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ms,lastRenderedState:e},t}function Ts(e,t,n,r){return e.baseState=n,gs(e,z,typeof r==`function`?r:ms)}function Es(e,t,n,r,a){if(mc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};E.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Ds(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Ds(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=E.T,o={};o.types=a===null?null:a.types,E.T=o;try{var s=n(i,r),c=E.S;c!==null&&c(o,s),Os(e,t,s)}catch(n){As(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),E.T=a}}else try{a=n(i,r),Os(e,t,a)}catch(n){As(e,t,n)}}function Os(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){ks(e,t,n)},function(n){return As(e,t,n)}):ks(e,t,n)}function ks(e,t,n){t.status=`fulfilled`,t.value=n,js(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Ds(e,n)))}function As(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,js(t),t=t.next;while(t!==r)}e.action=null}function js(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ms(e,t){return t}function Ns(e,t){if(L){var n=G.formState;if(n!==null){e:{var r=R;if(L){if(I){t:{for(var i=I,a=la;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){I=lm(i.nextSibling),r=i.data===`F!`;break e}}da(r)}r=!1}r&&(t=n[0])}}return n=cs(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ms,lastRenderedState:t},n.queue=r,n=dc.bind(null,R,r),r.dispatch=n,r=ws(!1),a=pc.bind(null,R,!1,r.queue),r=cs(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Es.bind(null,R,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ps(e){return Fs(ls(),z,e)}function Fs(e,t,n){if(t=gs(e,t,Ms)[0],e=hs(ms)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=ds(t)}catch(e){throw e===Qa?eo:e}else r=t;t=ls();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(R.flags|=2048,Rs(9,{destroy:void 0},Is.bind(null,i,n),null)),[r,a,e]}function Is(e,t){e.action=t}function Ls(e){var t=ls(),n=z;if(n!==null)return Fs(t,n,e);ls(),t=t.memoizedState,n=ls();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Rs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=R.updateQueue,t===null&&(t=us(),R.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function zs(){return ls().memoizedState}function Bs(e,t,n,r){var i=cs();R.flags|=e,i.memoizedState=Rs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Vs(e,t,n,r){var i=ls();r=r===void 0?null:r;var a=i.memoizedState.inst;z!==null&&r!==null&&es(r,z.memoizedState.deps)?i.memoizedState=Rs(t,a,n,r):(R.flags|=e,i.memoizedState=Rs(1|t,a,n,r))}function Hs(e,t){Bs(8390656,8,e,t)}function Us(e,t){Vs(2048,8,e,t)}function Ws(e){R.flags|=4;var t=R.updateQueue;if(t===null)t=us(),R.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Gs(e){var t=ls().memoizedState;return Ws({ref:t,nextImpl:e}),function(){if(W&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Ks(e,t){return Vs(4,2,e,t)}function qs(e,t){return Vs(4,4,e,t)}function Js(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ys(e,t,n){n=n==null?null:n.concat([e]),Vs(4,4,Js.bind(null,t,e),n)}function Xs(){}function Zs(e,t){var n=ls();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&es(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Qs(e,t){var n=ls();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&es(t,r[1]))return r[0];if(r=e(),Yo){at(!0);try{e()}finally{at(!1)}}return n.memoizedState=[r,t],r}function $s(e,t,n){return n===void 0||Go&0x40000000&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),R.lanes|=e,sd|=e,n)}function ec(e,t,n,r){return Jr(n,t)?n:ko.current===null?!(Go&106)||Go&0x40000000&&!(q&261930)?(Ic=!0,e.memoizedState=n):(e=Md(),R.lanes|=e,sd|=e,t):(e=$s(e,n,r),Jr(e,t)||(Ic=!0),e)}function tc(e,t,n,r,i){var a=D.p;D.p=a!==0&&8>a?a:8;var o=E.T,s={};s.types=o===null?null:o.types,E.T=s,pc(e,!1,t,n);try{var c=i(),l=E.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?fc(e,t,Ka(c,r),jd(e)):fc(e,t,r,jd(e))}catch(n){fc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{D.p=a,o!==null&&s.types!==null&&(o.types=s.types),E.T=o}}function nc(){}function rc(e,t,n,r){if(e.tag!==5)throw Error(i(476));tc(e,ic(e).queue,t,Ce,n===null?nc:function(){return ac(e),n(r)})}function ic(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ce,baseState:Ce,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ms,lastRenderedState:Ce},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ms,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ac(e){var t=ic(e);t.next===null&&(t=e.alternate.memoizedState),fc(e,t.next.queue,{},jd())}function oc(){return Oa(sh)}function sc(){return ls().memoizedState}function cc(){return ls().memoizedState}function lc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=bo(n);var r=xo(t,e,n);r!==null&&(Pd(r,t,n),So(r,t,n)),t={cache:Fa()},e.payload=t;return}t=t.return}}function uc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},mc(e)?hc(t,n):(n=ji(e,t,n,r),n!==null&&(Pd(n,e,r),gc(n,t,r)))}function dc(e,t,n){fc(e,t,n,jd())}function fc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(mc(e))hc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Jr(s,o))return Ai(e,t,i,0),G===null&&ki(),!1}catch{}if(n=ji(e,t,i,r),n!==null)return Pd(n,e,r),gc(n,t,r),!0}return!1}function pc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},mc(e)){if(t)throw Error(i(479))}else t=ji(e,n,r,2),t!==null&&Pd(t,e,2)}function mc(e){var t=e.alternate;return e===R||t!==null&&t===R}function hc(e,t){Jo=qo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function gc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Ct(e,n)}}var _c={readContext:Oa,use:fs,useCallback:B,useContext:B,useEffect:B,useImperativeHandle:B,useLayoutEffect:B,useInsertionEffect:B,useMemo:B,useReducer:B,useRef:B,useState:B,useDebugValue:B,useDeferredValue:B,useTransition:B,useSyncExternalStore:B,useId:B,useHostTransitionStatus:B,useFormState:B,useActionState:B,useOptimistic:B,useMemoCache:B,useCacheRefresh:B,useEffectEvent:B},vc={readContext:Oa,use:fs,useCallback:function(e,t){return cs().memoizedState=[e,t===void 0?null:t],e},useContext:Oa,useEffect:Hs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Bs(4194308,4,Js.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Bs(4194308,4,e,t)},useInsertionEffect:function(e,t){Bs(4,2,e,t)},useMemo:function(e,t){var n=cs();t=t===void 0?null:t;var r=e();if(Yo){at(!0);try{e()}finally{at(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=cs();if(n!==void 0){var i=n(t);if(Yo){at(!0);try{n(t)}finally{at(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=uc.bind(null,R,e),[r.memoizedState,e]},useRef:function(e){var t=cs();return e={current:e},t.memoizedState=e},useState:function(e){e=ws(e);var t=e.queue,n=dc.bind(null,R,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Xs,useDeferredValue:function(e,t){return $s(cs(),e,t)},useTransition:function(){var e=ws(!1);return e=tc.bind(null,R,e.queue,!0,!1),cs().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=R,a=cs();if(L){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),G===null)throw Error(i(349));q&127||ys(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Hs(xs.bind(null,r,o,e),[e]),r.flags|=2048,Rs(9,{destroy:void 0},bs.bind(null,r,o,n,t),null),n},useId:function(){var e=cs(),t=G.identifierPrefix;if(L){var n=ta,r=ea;n=(r&~(1<<32-ot(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Xo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=$o++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:oc,useFormState:Ns,useActionState:Ns,useOptimistic:function(e){var t=cs();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=pc.bind(null,R,!0,n),n.dispatch=t,[e,t]},useMemoCache:ps,useCacheRefresh:function(){return cs().memoizedState=lc.bind(null,R)},useEffectEvent:function(e){var t=cs(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},yc={readContext:Oa,use:fs,useCallback:Zs,useContext:Oa,useEffect:Us,useImperativeHandle:Ys,useInsertionEffect:Ks,useLayoutEffect:qs,useMemo:Qs,useReducer:hs,useRef:zs,useState:function(){return hs(ms)},useDebugValue:Xs,useDeferredValue:function(e,t){return ec(ls(),z.memoizedState,e,t)},useTransition:function(){var e=hs(ms)[0],t=ls().memoizedState;return[typeof e==`boolean`?e:ds(e),t]},useSyncExternalStore:vs,useId:sc,useHostTransitionStatus:oc,useFormState:Ps,useActionState:Ps,useOptimistic:function(e,t){return Ts(ls(),z,e,t)},useMemoCache:ps,useCacheRefresh:cc,useEffectEvent:Gs},bc={readContext:Oa,use:fs,useCallback:Zs,useContext:Oa,useEffect:Us,useImperativeHandle:Ys,useInsertionEffect:Ks,useLayoutEffect:qs,useMemo:Qs,useReducer:_s,useRef:zs,useState:function(){return _s(ms)},useDebugValue:Xs,useDeferredValue:function(e,t){var n=ls();return z===null?$s(n,e,t):ec(n,z.memoizedState,e,t)},useTransition:function(){var e=_s(ms)[0],t=ls().memoizedState;return[typeof e==`boolean`?e:ds(e),t]},useSyncExternalStore:vs,useId:sc,useHostTransitionStatus:oc,useFormState:Ls,useActionState:Ls,useOptimistic:function(e,t){var n=ls();return z===null?(n.baseState=e,[e,n.queue.dispatch]):Ts(n,z,e,t)},useMemoCache:ps,useCacheRefresh:cc,useEffectEvent:Gs};function xc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:C({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Sc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=bo(r);i.payload=t,n!=null&&(i.callback=n),t=xo(e,i,r),t!==null&&(Pd(t,e,r),So(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=bo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=xo(e,i,r),t!==null&&(Pd(t,e,r),So(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=bo(n);r.tag=2,t!=null&&(r.callback=t),t=xo(e,r,n),t!==null&&(Pd(t,e,n),So(t,e,n))}};function Cc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Yr(n,r)||!Yr(i,a):!0}function wc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Sc.enqueueReplaceState(t,t.state,null)}function Tc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=C({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Ec(e){Ei(e)}function Dc(e){console.error(e)}function Oc(e){Ei(e)}function kc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Ac(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function jc(e,t,n){return n=bo(n),n.tag=3,n.payload={element:null},n.callback=function(){kc(e,t)},n}function Mc(e){return e=bo(e),e.tag=3,e}function Nc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Ac(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Ac(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Pc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Ta(t,n,a,!0),n=Po.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Fo===null?Kd():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===to?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===to?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(L)return t=Po.current,t===null?(r!==ua&&(t=Error(i(423),{cause:r}),_a(qi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=qi(r,n),a=jc(e.stateNode,r,a),Co(e,a),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==ua&&(e=Error(i(422),{cause:r}),_a(qi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=qi(o,n),fd===null?fd=[o]:fd.push(o),Y!==4&&(Y=2),t===null)return!0;r=qi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=jc(n.stateNode,r,e),Co(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(yd===null||!yd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Mc(a),Nc(a,e,n,r),Co(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Fc=Error(i(461)),Ic=!1;function Lc(e,t,n,r){t.child=e===null?go(t,null,n,r):ho(t,e.child,n,r)}function Rc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Da(t),r=ts(e,t,n,o,a,i),s=as(),e!==null&&!Ic?(os(e,t,i),fl(e,t,i)):(L&&s&&ia(t),t.flags|=1,Lc(e,t,r,i),t.child)}function zc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Ri(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Bc(e,t,a,r,i)):(e=Vi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!pl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Yr:n,n(o,r)&&e.ref===t.ref)return fl(e,t,i)}return t.flags|=1,e=zi(a,r),e.ref=t.ref,e.return=t,t.child=e}function Bc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Yr(a,r)&&e.ref===t.ref){if(Ic=!1,t.pendingProps=r=a,pl(e,i))e.flags&131072&&(Ic=!0);else return t.lanes=e.lanes,fl(e,t,i)}}return Jc(e,t,n,r,i)}function Vc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Uc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Xa(t,a===null?null:a.cachePool),a===null?Mo():jo(t,a),Ro(t);else return r=t.lanes=536870912,Uc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Xa(t,null),Mo(),zo()):(Xa(t,a.cachePool),jo(t,a),zo(),t.memoizedState=null);return Lc(e,t,i,n),t.child}function Hc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Uc(e,t,n,r,i){var a=Ya();return a=a===null?null:{parent:Pa._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Xa(t,null),Mo(),Ro(t),e!==null&&Ta(e,t,r,!0),t.childLanes=i,null}function Wc(e,t){return t=rl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Gc(e,t,n){return ho(t,e.child,null,n),e=Wc(t,t.pendingProps),e.flags|=2,Bo(t),t.memoizedState=null,e}function Kc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(L){if(r.mode===`hidden`)return e=Wc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Hc(null,e);if(Lo(t),(e=I)?(e=am(e,la),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:$i===null?null:{id:ea,overflow:ta},retryLane:536870912,hydrationErrors:null},n=Wi(e),n.return=t,t.child=n,sa=t,I=null)):e=null,e===null)throw da(t);return t.lanes=536870912,null}return Wc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Lo(t),a){if(t.flags&256)t.flags&=-257,t=Gc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Ic||Ta(e,t,n,!1),a=(n&e.childLanes)!==0,Ic||a){if(ko.current===null){if(r=G,r!==null&&(s=wt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Mi(e,s),Pd(r,e,s),Fc;Kd()}t=Gc(e,t,n)}else e=o.treeContext,I=lm(s.nextSibling),sa=t,L=!0,ca=null,la=!1,e!==null&&oa(t,e),t=Wc(t,r),t.flags|=0x8001000;return t}return e=zi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function qc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Jc(e,t,n,r,i){return Da(t),n=ts(e,t,n,r,void 0,i),r=as(),e!==null&&!Ic?(os(e,t,i),fl(e,t,i)):(L&&r&&ia(t),t.flags|=1,Lc(e,t,n,i),t.child)}function Yc(e,t,n,r,i,a){return Da(t),t.updateQueue=null,n=rs(t,r,n,i),ns(e),r=as(),e!==null&&!Ic?(os(e,t,a),fl(e,t,a)):(L&&r&&ia(t),t.flags|=1,Lc(e,t,n,a),t.child)}function Xc(e,t,n,r,i){if(Da(t),t.stateNode===null){var a=Fi,o=n.contextType;typeof o==`object`&&o&&(a=Oa(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Sc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},vo(t),o=n.contextType,a.context=typeof o==`object`&&o?Oa(o):Fi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(xc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Sc.enqueueReplaceState(a,a.state,null),Eo(t,r,a,i),To(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Tc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Fi,typeof u==`object`&&u&&(o=Oa(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&wc(t,a,r,o),_o=!1;var f=t.memoizedState;a.state=f,Eo(t,r,a,i),To(),l=t.memoizedState,s||f!==l||_o?(typeof d==`function`&&(xc(t,n,d,r),l=t.memoizedState),(c=_o||Cc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,yo(e,t),o=t.memoizedProps,u=Tc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Fi,typeof l==`object`&&l&&(c=Oa(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&wc(t,a,r,c),_o=!1,f=t.memoizedState,a.state=f,Eo(t,r,a,i),To();var p=t.memoizedState;o!==d||f!==p||_o||e!==null&&e.dependencies!==null&&Ea(e.dependencies)?(typeof s==`function`&&(xc(t,n,s,r),p=t.memoizedState),(u=_o||Cc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Ea(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,qc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=ho(t,e.child,null,i),t.child=ho(t,null,n,i)):Lc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=fl(e,t,i),e}function Zc(e,t,n,r){return ha(),t.flags|=256,Lc(e,t,n,r),t.child}var Qc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $c(e){return{baseLanes:e,cachePool:Za()}}function el(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function tl(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Vo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(L){if(i?Io(t):zo(),(e=I)?(e=am(e,la),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:$i===null?null:{id:ea,overflow:ta},retryLane:536870912,hydrationErrors:null},n=Wi(e),n.return=t,t.child=n,sa=t,I=null)):e=null,e===null)throw da(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(zo(),i=t.mode,a=rl({mode:`hidden`,children:a},i),r=Hi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=$c(n),r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(null,r)):(Io(t),nl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return al(e,t,a,o,r,c,s,n)}return i?(zo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=zi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Hi(i,a,n,null),i.flags|=2):i=zi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Hc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=$c(n):(a=i.cachePool,a===null?a=Za():(s=Pa._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(e.child,r)):(Io(t),n=e.child,e=n.sibling,n=zi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function nl(e,t){return t=rl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function rl(e,t){return e=Li(22,e,null,t),e.lanes=0,e}function il(e,t,n){return ho(t,e.child,null,n),e=nl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function al(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(Io(t),t.flags&=-257,il(e,t,c)):t.memoizedState===null?(zo(),o=a.fallback,s=t.mode,a=rl({mode:`visible`,children:a.children},s),o=Hi(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,ho(t,e.child,null,c),a=t.child,a.memoizedState=$c(c),a.childLanes=el(e,r,c),t.memoizedState=Qc,Hc(null,a)):(zo(),t.child=e.child,t.flags|=128,null);if(Io(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,_a({value:a,source:null,stack:null})),il(e,t,c)}if(Ic||Ta(e,t,c,!1),r=(c&e.childLanes)!==0,Ic||r){if(ko.current!==null)return il(e,t,c);if(r=G,r!==null&&(a=wt(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Mi(e,a),Pd(r,e,a),Fc;return om(o)||Kd(),il(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,I=lm(o.nextSibling),sa=t,L=!0,ca=null,la=!1,e!==null&&oa(t,e),t=nl(t,a.children),t.flags|=0x8001000,t)}function ol(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ca(e.return,t,n)}function sl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Wo(n)===null&&(t=e),e=e.sibling}return t}function cl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function ll(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ul(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Vo.current;if(t.flags&128)return Ho(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Ho(t,o),i===`backwards`&&e!==null?(ll(e),Lc(e,t,r,n),ll(e)):Lc(e,t,r,n),r=L?F:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ol(e,n,t);else if(e.tag===19)ol(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,ll(t)),cl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Wo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}cl(t,!0,n,null,a,r);break;case`together`:cl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),cl(t,!1,i,n,a,r)}return t.child}function dl(e,t,n){var r=t.pendingProps;return xa(t,t.type,r.value),Lc(e,t,r.children,n),t.child}function fl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Ta(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=zi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=zi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function pl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Ea(e)))}function ml(e,t,n){switch(t.tag){case 3:Me(t,t.stateNode.containerInfo),xa(t,Pa,e.memoizedState.cache),ha();break;case 27:case 5:Pe(t);break;case 4:Me(t,t.stateNode.containerInfo);break;case 10:xa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Lo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Io(t),t.flags|=128,null;r=Ta(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?tl(e,t,n):(Io(t),e=fl(e,t,n),e===null?null:e.sibling)}Io(t);break;case 19:if(t.flags&128)return ul(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Ta(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ul(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Ho(t,Vo.current),r)break;return null;case 22:return t.lanes=0,Vc(e,t,n,t.pendingProps);case 24:xa(t,Pa,e.memoizedState.cache)}return fl(e,t,n)}function hl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Ic=!0;else{if(!pl(e,n)&&!(t.flags&128))return Ic=!1,ml(e,t,n);Ic=!!(e.flags&131072)}}else Ic=!1,L&&t.flags&1048576&&ra(t,F,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=io(t.elementType),t.type=e,typeof e==`function`)Ri(e)?(r=Tc(e,r),t.tag=1,t=Xc(null,t,e,r,n)):(t.tag=0,t=Jc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===ce){t.tag=11,t=Rc(null,t,e,r,n);break e}if(a===de){t.tag=14,t=zc(null,t,e,r,n);break e}if(a===se){t.tag=10,t.type=e,t=dl(null,t,n);break e}}throw t=xe(e)||e,Error(i(306,t,``))}}return t;case 0:return Jc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Tc(r,t.pendingProps),Xc(e,t,r,a,n);case 3:e:{if(Me(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,yo(e,t),Eo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,xa(t,Pa,r),r!==o.cache&&wa(t,[Pa],n,!0),To(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Zc(e,t,r,n);break e}if(r!==a){a=qi(Error(i(424)),t),_a(a),t=Zc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,I=lm(e.firstChild),sa=t,L=!0,ca=null,la=!0,n=go(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(ha(),r===a){t=fl(e,t,n);break e}Lc(e,t,r,n)}t=t.child}return t;case 26:return qc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:L||(t.stateNode=fp(t.type,t.pendingProps,Ae.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Pe(t),e===null&&L&&(r=t.stateNode=hm(t.type,t.pendingProps,Ae.current),sa=t,la=!0,a=I,Sp(t.type)?(um=a,I=lm(r.firstChild)):I=a),Lc(e,t,t.pendingProps.children,n),qc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&L&&((a=r=I)&&(r=rm(r,t.type,t.pendingProps,la),r===null?a=!1:(t.stateNode=r,sa=t,I=lm(r.firstChild),la=!1,a=!0)),a||da(t)),Pe(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=ts(e,t,is,null,null,n),sh._currentValue=a),qc(e,t),Lc(e,t,r,n),t.child;case 6:return e===null&&L&&((e=n=I)&&(n=im(n,t.pendingProps,la),n===null?e=!1:(t.stateNode=n,sa=t,I=null,e=!0)),e||da(t)),null;case 13:return tl(e,t,n);case 4:return Me(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=ho(t,null,r,n):Lc(e,t,r,n),t.child;case 11:return Rc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,qc(e,t),Lc(e,t,r,n),t.child;case 8:case 12:return Lc(e,t,t.pendingProps.children,n),t.child;case 10:return dl(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,Da(t),a=Oa(a),r=r(a),t.flags|=1,Lc(e,t,r,n),t.child;case 14:return zc(e,t,t.type,t.pendingProps,n);case 15:return Bc(e,t,t.type,t.pendingProps,n);case 19:return ul(e,t,n);case 31:return Kc(e,t,n);case 22:return Vc(e,t,n,t.pendingProps);case 24:return Da(t),r=Oa(Pa),e===null?(a=Ya(),a===null&&(a=G,o=Fa(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},vo(t),xa(t,Pa,a)):((e.lanes&n)!==0&&(yo(e,t),Eo(t,null,null,n),To()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,xa(t,Pa,r),r!==a.cache&&wa(t,[Pa],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),xa(t,Pa,r))),Lc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:L&&ia(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:qc(e,t),Lc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function gl(e){e.flags|=4}function _l(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw ao=to,$a}}else e.flags&=-16777217}function vl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw ao=to,$a}}function yl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:vt(),e.lanes|=t,dd|=t)}function bl(e,t){if(!L)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function V(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function xl(e,t,n){var r=t.pendingProps;switch(aa(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return V(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Sa(Pa),Ne(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ma(t)?gl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ga())),V(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(gl(t),o===null?(V(t),_l(t,a,null,r,n)):(V(t),vl(t,o))):o?o===e.memoizedState?(V(t),t.flags&=-16777217):(gl(t),V(t),vl(t,o)):(e=e.memoizedProps,e!==r&&gl(t),V(t),_l(t,a,e,r,n)),null;case 27:if(Fe(t),n=Ae.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return V(t),t.subtreeFlags&=-33554433,null}e=Oe.current,ma(t)?fa(t,e):(e=hm(a,r,n),t.stateNode=e,gl(t))}return V(t),t.subtreeFlags&=-33554433,null;case 5:if(Fe(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return V(t),t.subtreeFlags&=-33554433,null}if(o=Oe.current,ma(t))fa(t,o);else{var s=lp(Ae.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[At]=t,o[jt]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&gl(t)}}return V(t),t.subtreeFlags&=-33554433,_l(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Ae.current,ma(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=sa,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[At]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||da(t,!0)}else e=lp(e).createTextNode(r),e[At]=t,t.stateNode=e}return V(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ma(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[At]=t}else ha(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),e=!1}else n=ga(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Bo(t),t):(Bo(t),null);if(t.flags&128)throw Error(i(558))}return V(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=ma(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[At]=t}else ha(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),a=!1}else a=ga(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Bo(t),t):(Bo(t),null)}return Bo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),yl(t,t.updateQueue),V(t),null);case 4:return Ne(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,V(t),null;case 10:return Sa(t.type),V(t),null;case 19:if(Uo(t),r=t.memoizedState,r===null)return V(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)bl(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Wo(e),o!==null){for(t.flags|=128,bl(r,!1),e=o.updateQueue,t.updateQueue=e,yl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Bi(n,e),n=n.sibling;return Ho(t,Vo.current&1|2),L&&na(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Je()>_d&&(t.flags|=128,a=!0,bl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Wo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,yl(t,e),bl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!L)return V(t),null}else 2*Je()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,a=!0,bl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Je(),e.sibling=null,o=Vo.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||L?Ho(t,o):(n=o,O(Po,t),O(Vo,n),Fo===null&&(Fo=t)),L&&na(t,r.treeForkCount),e}return V(t),null;case 22:case 23:return Bo(t),No(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(V(t),t.subtreeFlags&6&&(t.flags|=8192)):V(t),n=t.updateQueue,n!==null&&yl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&De(Ja),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Sa(Pa),V(t),null;case 25:return null;case 30:return t.flags|=33554432,V(t),null}throw Error(i(156,t.tag))}function Sl(e,t){switch(aa(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Sa(Pa),Ne(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Fe(t),null;case 31:if(t.memoizedState!==null){if(Bo(t),t.alternate===null)throw Error(i(340));ha()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Bo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));ha()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Uo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ne(),null;case 10:return Sa(t.type),null;case 22:case 23:return Bo(t),No(),e!==null&&De(Ja),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Sa(Pa),null;default:return null}}function Cl(e,t){switch(aa(t),t.tag){case 3:Sa(Pa),Ne();break;case 26:case 27:case 5:Fe(t);break;case 4:Ne();break;case 31:t.memoizedState!==null&&Bo(t);break;case 13:Bo(t);break;case 19:Uo(t);break;case 10:Sa(t.type);break;case 22:case 23:Bo(t),No(),e!==null&&De(Ja);break;case 24:Sa(Pa)}}function wl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Tl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function El(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Oo(t,n)}catch(t){Z(e,e.return,t)}}}function Dl(e,t,n){n.props=Tc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Ol(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Ci(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);p(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function kl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Al(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function jl(e){for(var t=e.return;t!==null&&(Pl(t)&&em(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Ml(e){for(var t=e.return;t!==null&&(Pl(t)&&tm(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Nl(e){return e.tag===5||e.tag===3||e.tag===27}function Pl(e){return e&&e.tag===7&&e.stateNode!==null}function Fl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Il(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[jt]=t}catch(t){Z(e,e.return,t)}}function Ll(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Rl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ll(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Tn)),Al(e,r),A=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Al(e,r),A=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Bl(e,t,n,r),e=e.sibling;e!==null;)Bl(e,t,n,r),e=e.sibling}function Vl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[At]=e,t[jt]=n}catch(t){Z(e,e.return,t)}}var Hl=!1,Ul=null;function Wl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Hl=!0)}var Gl=null;function Kl(){var e=Gl;return Gl=null,e}var ql=0;function Jl(e,t,n,r,i){return ql=0,Yl(e.child,t,n,r,i)}function Yl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Hl=!0,Tp(o,ql===0?t:t+`_`+ql,n),ql++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Yl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Xl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Xl(e.child,t),e=e.sibling}function Zl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Zl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=Ti(t.default,t.share),t!==`none`&&(Jl(e,n,t,null,!1)||Xl(e.child,!1))}e=e.sibling}}function Ql(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Ci(r,n),a=Ti(r.default,n.paired?r.share:r.enter);a===`none`?Zl(e):Jl(e,i,a,null,!1)?(Zl(e),n.paired||t||Nd(e,r.onEnter)):Xl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ql(e,t),e=e.sibling;else Zl(e)}function $l(e){if(Ul!==null&&Ul.size!==0){var t=Ul;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Ti(n.default,n.share);if(a!==`none`&&(Jl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Xl(e.child,!1)),t.delete(r),t.size===0)break}}}$l(e)}e=e.sibling}}}function eu(e){if(e.tag===30){var t=e.memoizedProps,n=Ci(t,e.stateNode),r=Ul===null?void 0:Ul.get(n),i=Ti(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Jl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Ul.delete(n),Nd(e,t.onShare)):Xl(e.child,!1)),Ul!==null&&$l(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e),e=e.sibling;else Ul!==null&&$l(e)}function tu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ci(t,e.stateNode);t=Ti(t.default,t.update),e.flags&=-5,t!==`none`&&Jl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&tu(e);e=e.sibling}}function nu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Xl(e.child,!1))}nu(e)}e=e.sibling}}function ru(e){if(e.tag===30)e.stateNode.paired=null,Xl(e.child,!1),nu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ru(e),e=e.sibling;else nu(e)}function iu(e){for(e=e.child;e!==null;)e.tag===30?Xl(e.child,!1):e.subtreeFlags&33554432&&iu(e),e=e.sibling}function au(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&ql<a.length){var l=a[ql],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,ql===0?n:n+`_`+ql,i),s&&e.flags&4||(Gl===null&&(Gl=[]),Gl.push(c,ql===0?r:r+`_`+ql,t.memoizedProps)),ql++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:au(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ou(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Ci(n,r),a=Ti(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;ql=0,i=au(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&ou(e,t);e=e.sibling}}var su=!1,H=!1,cu=!1,lu=!1,uu=typeof WeakSet==`function`?WeakSet:Set,du=null,fu=!1,pu=!1,mu=!1,hu=!1;function gu(e,t,n){if(e=e.containerInfo,sp=gh,e=ei(e),ti(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,du=t,t=n?9270:1024;du!==null;){if(e=du,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&eu(r[a]);if(e.alternate===null&&e.flags&2)n&&Wl(e),_u(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&eu(r),_u(n);continue}if(r!==null&&r.memoizedState!==null){n&&Wl(e),_u(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,du=r):(n&&tu(e),_u(n))}}Ul=null}function _u(e){for(;du!==null;){var t=du,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=Tc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Ci(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=Ti(a.default,a.update),a!==`none`&&Jl(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,du=r;break}du=t.return}}function vu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Lu(e,n),r&4&&wl(5,n);break;case 1:if(Lu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Tc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&El(n),r&512&&Ol(n,n.return);break;case 3:if(Lu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{Oo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Vl(n);case 26:case 5:Lu(e,n),t===null&&r&4&&Fl(n),r&512&&Ol(n,n.return);break;case 12:Lu(e,n);break;case 31:Lu(e,n),r&4&&Eu(e,n);break;case 13:Lu(e,n),r&4&&Du(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||su,!r){var a=t!==null&&t.memoizedState!==null||H;t=su,i=H,su=r,(H=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),zu(e,n,r)):Lu(e,n),su=t,H=i}break;case 30:Lu(e,n),r&512&&Ol(n,n.return);break;case 7:r&512&&Ol(n,n.return);default:Lu(e,n)}}function yu(e,t){for(e=e.child;e!==null;)bu(e,t),e=e.sibling}function bu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}xu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,A=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&yu(e,t);break;default:yu(e,t)}}function xu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:bu(n,r);break e;case 22:n.memoizedState===null&&xu(n,r);break e;default:xu(n,r)}}e=e.sibling}}function Su(e){var t=e.alternate;t!==null&&(e.alternate=null,Su(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&zt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,Cu=!1;function wu(e,t,n){for(n=n.child;n!==null;)Tu(e,t,n),n=n.sibling}function Tu(e,t,n){if(it&&typeof it.onCommitFiberUnmount==`function`)try{it.onCommitFiberUnmount(rt,n)}catch{}switch(n.tag){case 26:H||kl(n,t),wu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!H&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:H||kl(n,t),Ml(n);var r=U,i=Cu;Sp(n.type)&&(U=n.stateNode,Cu=!1),wu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),U=r,Cu=i;break;case 5:H||kl(n,t),Ml(n);case 6:if(n.tag===6&&Ml(n),r=U,i=Cu,U=null,wu(e,t,n),U=r,Cu=i,U!==null){if(Cu)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),A=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),A=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(Cu?(e=U,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(U,n.stateNode));break;case 4:r=U,i=Cu,U=n.stateNode.containerInfo,Cu=!0,wu(e,t,n),U=r,Cu=i;break;case 0:case 11:case 14:case 15:Tl(2,n,t),H||Tl(4,n,t),wu(e,t,n);break;case 1:H||(kl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Dl(n,t,r)),wu(e,t,n);break;case 21:wu(e,t,n);break;case 22:H=(r=H)||n.memoizedState!==null,wu(e,t,n),H=r;break;case 30:kl(n,t),wu(e,t,n);break;case 7:H||kl(n,t),wu(e,t,n);break;default:wu(e,t,n)}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Du(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Ou(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new uu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new uu),t;default:throw Error(i(435,e.tag))}}function ku(e,t){var n=Ou(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Au(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){U=l.stateNode,Cu=!1;break e}break;case 5:U=l.stateNode,Cu=!1;break e;case 3:case 4:U=l.stateNode.containerInfo,Cu=!0;break e}l=l.return}if(U===null)throw Error(i(160));Tu(s,c,o),U=null,Cu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Mu(t,e,n),t=t.sibling}var ju=null;function Mu(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Au(t,e,n),Nu(e),a&4&&(Tl(3,e,e.return),wl(3,e),Tl(5,e,e.return));break;case 1:Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),a&64&&su&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=ju,Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(su)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Lt]||r[At]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[At]=e,Wt(r),t=r;break e;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[At]=e,Wt(r),t=r}e.stateNode=t}}else su||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Il(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||H||t.parentNode.removeChild(t)):a.count--,n===null?su||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),r!==null&&a&4&&Il(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=cu,cu=!1,Au(t,e,n),cu=o,Nu(e),a&512&&(H||r===null||kl(r,r.return)),e.flags&32){t=e.stateNode;try{_n(t,``),A=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Il(e,t,r===null?t:r.memoizedProps)),a&1024&&(lu=!0);break;case 6:if(Au(t,e,n),Nu(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,A=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(A=!1,Wm=null,o=ju,ju=bm(t.containerInfo),Au(t,e,n),ju=o,Nu(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}lu&&(lu=!1,Pu(e)),A=!1;break;case 4:a=cu,cu=su,r=$t(),o=ju,ju=bm(e.stateNode.containerInfo),Au(t,e,n),Nu(e),ju=o,A&&pu&&(mu=!0),A=r,cu=a;break;case 12:Au(t,e,n),Nu(e);break;case 31:Au(t,e,n),Nu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 13:Au(t,e,n),Nu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Je()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=su,l=H,u=cu;su=c||o,cu=u||o,H=l||s,Au(t,e,n),H=l,cu=u,su=c,Nu(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||su||H||(t=s||H,n=su,r=H,su=o||su,H=t,Ru(e,2),su=n,H=r),!o&&cu||yu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ku(e,n))));break;case 19:Au(t,e,n),Nu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 30:a&512&&(H||r===null||kl(r,r.return)),a=$t(),o=pu,s=(n&335544064)===n,c=e.memoizedProps,pu=s&&Ti(c.default,c.update)!==`none`,Au(t,e,n),Nu(e),s&&r!==null&&A&&(e.flags|=4),pu=o,A=a;break;case 21:break;case 7:a&512&&(H||r===null||kl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Au(t,e,n),Nu(e)}}function Nu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Ll(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Pl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Nl(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Bl(e,Rl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(_n(l,``),n.flags&=-33),Bl(e,Rl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;zl(e,Rl(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Pu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Pu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Fu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Iu(t,e),t=t.sibling;else ou(t,!1)}function Iu(e,t){var n=e.alternate;if(n===null)Ql(e,!1);else switch(e.tag){case 3:if(hu=fu=!1,Kl(),Fu(t,e),!fu&&!mu){if(e=Gl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),hu=!0}Gl=null;break;case 5:Fu(t,e);break;case 4:r=fu,fu=!1,Fu(t,e),fu&&(mu=!0),fu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Fu(t,e):Ql(e,!1));break;case 30:r=fu,i=Kl(),fu=!1,Fu(t,e),fu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Ci(a,o),o=Ci(n.memoizedProps,o);var s=Ti(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,ql=0,t=au(e,n,t,o,s,a,!0),ql!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Gl=i):i!==null&&(i.push.apply(i,Gl),Gl=i),fu=e.flags&32?!0:r;break;default:Fu(t,e)}}function Lu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)vu(e,t.alternate,t),t=t.sibling}function Ru(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Tl(4,n,n.return),Ru(n,r);break;case 1:kl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Dl(n,n.return,i),Ru(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:kl(n,n.return),n.tag!==5&&n.tag!==27||Ml(n),Ru(n,r);break;case 6:Ml(n);break;case 26:kl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||H||i.parentNode.removeChild(i),Ru(n,r);break;case 22:n.memoizedState===null&&Ru(n,r);break;case 30:kl(n,n.return),Ru(n,r);break;case 7:kl(n,n.return);default:Ru(n,r)}e=e.sibling}}function zu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:zu(i,a,n),wl(4,a);break;case 1:if(zu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Do(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&El(a),Ol(a,a.return);break;case 27:n&2&&Vl(a);case 5:a.tag!==5&&a.tag!==27||jl(a),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 6:jl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||su||Km(bm(c.ownerDocument),a.type,c),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 12:zu(i,a,n);break;case 31:zu(i,a,n),s&&o&4&&Eu(i,a);break;case 13:zu(i,a,n),s&&o&4&&Du(i,a);break;case 22:a.memoizedState===null&&zu(i,a,n),Ol(a,a.return);break;case 30:zu(i,a,n),Ol(a,a.return);break;case 7:Ol(a,a.return);default:zu(i,a,n)}t=t.sibling}}function Bu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ia(n))}function Vu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ia(e))}function Hu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Uu(e,t,n,r),t=t.sibling;else i&&iu(t)}function Uu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ru(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Hu(e,t,n,r),a&2048&&wl(9,t);break;case 1:Hu(e,t,n,r);break;case 3:Hu(e,t,n,r),i&&hu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Ia(a)));break;case 12:if(a&2048){Hu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Hu(e,t,n,r);break;case 31:case 13:Hu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ru(t),o._visibility&2?Hu(e,t,n,r):(o._visibility|=2,Wu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ru(s),o._visibility&2?Hu(e,t,n,r):Gu(e,t)),a&2048&&Bu(s,t);break;case 24:Hu(e,t,n,r),a&2048&&Vu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Xl(a.child,!0),Xl(t.child,!0))),Hu(e,t,n,r);break;default:Hu(e,t,n,r)}}function Wu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Wu(a,o,s,c,i),wl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Wu(a,o,s,c,i)):u._visibility&2?Wu(a,o,s,c,i):Gu(a,o),i&&l&2048&&Bu(o.alternate,o);break;case 24:Wu(a,o,s,c,i),i&&l&2048&&Vu(o.alternate,o);break;default:Wu(a,o,s,c,i)}t=t.sibling}}function Gu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Gu(n,r),i&2048&&Bu(r.alternate,r);break;case 24:Gu(n,r),i&2048&&Vu(r.alternate,r);break;default:Gu(n,r)}t=t.sibling}}var Ku=8192;function qu(e,t,n){if(e.subtreeFlags&Ku)for(e=e.child;e!==null;)Ju(e,t,n),e=e.sibling}function Ju(e,t,n){switch(e.tag){case 26:qu(e,t,n),e.flags&Ku&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ju,e.memoizedState,e.memoizedProps));break;case 5:qu(e,t,n),e.flags&Ku&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ju;ju=bm(e.stateNode.containerInfo),qu(e,t,n),ju=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ku,Ku=16777216,qu(e,t,n),Ku=r):qu(e,t,n));break;case 30:if((e.flags&Ku)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Ul===null&&(Ul=new Map),Ul.set(r,i)}qu(e,t,n);break;default:qu(e,t,n)}}function Yu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Zu(e),e=e.sibling}function Zu(e){switch(e.tag){case 0:case 11:case 15:Xu(e),e.flags&2048&&Tl(9,e,e.return);break;case 3:case 12:Xu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Qu(e)):Xu(e);break;default:Xu(e)}}function Qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Tl(8,t,t.return),Qu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Qu(t));break;default:Qu(t)}e=e.sibling}}function $u(e,t){for(;du!==null;){var n=du;switch(n.tag){case 0:case 11:case 15:Tl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ia(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,du=r;else for(n=e;du!==null;){r=du;var i=r.sibling,a=r.return;if(Su(r),r===n){du=null;break}if(i!==null){i.return=a,du=i;break}du=a}}}var ed={getCacheForType:function(e){var t=Oa(Pa),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Oa(Pa).controller.signal}},td=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,nd=null,rd=!1,id=!1,ad=!1,od=0,Y=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return W&2&&q!==0?q&-q:E.T===null?Dt():Pf()}function Md(){if(ud===0){if(!(q&536870912)||L){var e=dt;dt<<=1,!(dt&3932160)&&(dt=262144),ud=e}else ud=536870912}return e=Po.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(Ci(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,q,ud,!1)),bt(e,n),W&2&&e===G||(e===G&&(!(W&2)&&(cd|=n),Y===4&&Rd(e,q,ud,!1)),Ef(e))}function Fd(e,t,n){if(W&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||ht(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){id&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n))a=qd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(ad&&!l){c.errorRecoveryDisabledLanes|=o,cd|=o,a=4;break e}o=pd,pd=a,o!==null&&(pd===null?pd=o:pd.push.apply(pd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!rd);break e;case 2:pd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=hd+300-Je(),10<a)){if(Rd(r,t,ud,!rd),mt(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,rd,o,`Throttled`,-0,0),a);break e}Id(r,n,pd,vd,md,t,ud,cd,dd,rd,o,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Tn},Ul=null,Ju(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Je():(a&4194048)===a?gd-Je():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Jr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=gt(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-ot(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&St(e,n,t)}function zd(){return W&6?!0:(Df(0,!1),!1)}function Bd(){if(K!==null){if(J===0)var e=K.return;else e=K,ba=ya=null,ss(e),co=null,lo=0,e=K;for(;e!==null;)Cl(e.alternate,e),e=e.return;K=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),G=e,K=n=zi(e.current,null),q=t,J=0,nd=null,rd=!1,id=ht(e,t),ad=!1,dd=ud=ld=cd=sd=Y=0,pd=fd=null,md=!1,od=gt(e,t),ki(),n}function Hd(e,t){R=null,E.H=_c,t===Qa||t===eo?(t=oo(),J=3):t===$a?(t=oo(),J=4):J=t===Fc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,nd=t,K===null&&(Y=1,kc(e,qi(t,e.current)))}function Ud(){var e=Po.current;return e===null?!0:(q&4194048)===q?Fo===null:(q&62914560)===q||q&536870912?e===Fo:!1}function Wd(){var e=E.H;return E.H=_c,e===null?_c:e}function Gd(){var e=E.A;return E.A=ed,e}function Kd(){Y=4,rd||(q&4194048)!==q&&Po.current!==null||(id=!0),!(sd&0x7ffffff)&&!(cd&0x7ffffff)||G===null||Rd(G,q,ud,!1)}function qd(e,t,n){var r=W;W|=2;var i=Wd(),a=Gd();(G!==e||q!==t)&&(vd=null,Vd(e,t)),t=!1;var o=Y;e:do try{if(J!==0&&K!==null){var s=K,c=nd;switch(J){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:Po.current===null&&(t=!0);var l=J;if(J=0,nd=null,$d(e,s,c,l),n&&id){o=0;break e}break;default:l=J,J=0,nd=null,$d(e,s,c,l)}}Jd(),o=Y;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,ba=ya=null,W=r,E.H=i,E.A=a,K===null&&(G=null,q=0,ki()),o}function Jd(){for(;K!==null;)Zd(K)}function Yd(e,t){var n=W;W|=2;var r=Wd(),a=Gd();G!==e||q!==t?(vd=null,_d=Je()+500,Vd(e,t)):id=ht(e,t);e:do try{if(J!==0&&K!==null){t=K;var o=nd;t:switch(J){case 1:J=0,nd=null,$d(e,t,o,1);break;case 2:case 9:if(no(o)){J=0,nd=null,Qd(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),Ef(e)},o.then(t,t);break e;case 3:J=7;break e;case 4:J=5;break e;case 7:no(o)?(J=0,nd=null,Qd(t)):(J=0,nd=null,$d(e,t,o,7));break;case 5:var s=null;switch(K.tag){case 26:s=K.memoizedState;case 5:case 27:var c=K;if(s?Ym(s):c.stateNode.complete){J=0,nd=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,ef(u))}break t}}J=0,nd=null,$d(e,t,o,5);break;case 6:J=0,nd=null,$d(e,t,o,6);break;case 8:Bd(),Y=6;break e;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return ba=ya=null,E.H=r,E.A=a,W=n,K===null?(G=null,q=0,ki(),Y):0}function Xd(){for(;K!==null&&!Ke();)Zd(K)}function Zd(e){var t=hl(e.alternate,e,od);e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Yc(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=Yc(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:ss(t);var r=t;r===sa&&(L?(pa(r),r.tag===5&&r.stateNode!=null&&(I=r.stateNode)):(pa(r),L=!0));default:Cl(n,t),t=K=Bi(t,od),t=hl(n,t,od)}e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function $d(e,t,n,r){ba=ya=null,ss(t),co=null,lo=0;var i=t.return;try{if(Pc(e,i,t,n,q)){Y=1,kc(e,qi(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,kc(e,qi(n,e.current)),K=null;return}t.flags&32768?(L||r===1?e=!0:id||q&536870912?e=!1:(rd=e=!0,(r===2||r===9||r===3||r===6)&&(r=Po.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,rd);return}e=t.return;var n=xl(t.alternate,t,od);if(n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function tf(e,t){do{var n=Sl(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(W&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===G&&(K=G=null,q=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Oi,xt(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=za(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(Qe,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Hl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=E.T,E.T=null,i=D.p,D.p=2,a=W,W|=4;try{gu(e,t,n)}finally{W=a,D.p=i,E.T=r}}X=1,Hl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){X!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){X===3&&(X=0,Iu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=E.T,E.T=null;var i=D.p;D.p=2;var a=W;W|=4;try{pu=mu=!1,Mu(t,e,n),n=cp;var o=ei(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&$r(s.ownerDocument.documentElement,s)){if(c!==null&&ti(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Qr(s,h),v=Qr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{W=a,D.p=i,E.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=E.T,E.T=null;var r=D.p;D.p=2;var i=W;W|=4;try{vu(e,t.alternate,t)}finally{W=i,D.p=r,E.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,qe();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),Et(r),n=n.stateNode,it&&typeof it.onCommitFiberRoot==`function`)try{it.onCommitFiberRoot(rt,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=E.T,a=D.p,D.p=2,E.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{E.T=n,D.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ia(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=Et(Sd),r=E.T,a=D.p;try{D.p=32>n?32:n,E.T=null,n=wd,wd=null;var o=bd,s=Sd;if(X=0,xd=bd=null,Sd=0,W&6)throw Error(i(331));var c=W;if(W|=4,Zu(o.current),Uu(o,o.current,s,n),W=c,Df(0,!1),it&&typeof it.onPostCommitFiberRoot==`function`)try{it.onPostCommitFiberRoot(rt,o)}catch{}return!0}finally{D.p=a,E.T=r,uf(e,t)}}function pf(e,t,n){t=qi(n,t),t=jc(e.stateNode,t,2),e=xo(e,t,2),e!==null&&(bt(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=qi(n,e),n=Mc(2),r=xo(t,n,2),r!==null&&(Nc(n,r,t,e),bt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new td;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(ad=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>Je()-hd?W&2?ld|=n:Vd(e,0):ld|=n,dd===q&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=vt()),e=Mi(e,t),e!==null&&(bt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return We(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-ot(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=q,a=mt(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||ht(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Je(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-ot(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=_t(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=mt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ge(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||ht(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ge(r),Et(n)){case 2:case 8:n=Ze;break;case 32:n=Qe;break;case 268435456:n=et;break;default:n=Qe}return r=jf.bind(null,e),n=We(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ge(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=q;return r=mt(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Je()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){W&6?We(Xe,Of):kf()})}function Pf(){if(Tf===0){var e=Ha;e===0&&(e=ut,ut<<=1,!(ut&261888)&&(ut=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:wn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[jt]||null).action),o=r.submitter;o&&(t=(t=o[jt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Kn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);rc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),rc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<N.length;Lf++){var Rf=N[Lf];xi(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}xi(pi,`onAnimationEnd`),xi(mi,`onAnimationIteration`),xi(hi,`onAnimationStart`),xi(`dblclick`,`onDoubleClick`),xi(`focusin`,`onFocus`),xi(`focusout`,`onBlur`),xi(gi,`onTransitionRun`),xi(_i,`onTransitionStart`),xi(vi,`onTransitionCancel`),xi(yi,`onTransitionEnd`),Yt(`onMouseEnter`,[`mouseout`,`mouseover`]),Yt(`onMouseLeave`,[`mouseout`,`mouseover`]),Yt(`onPointerEnter`,[`pointerout`,`pointerover`]),Yt(`onPointerLeave`,[`pointerout`,`pointerover`]),Jt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Jt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Jt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Jt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Jt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Jt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Ei(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Ei(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Nt];n===void 0&&(n=t[Nt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Kt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Fn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Bt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue e}c=c.parentNode}}r=r.return}Mn(function(){var r=a,i=Dn(n),s=[];e:{var c=bi.get(e);if(c!==void 0){var l=Kn,u=e;switch(e){case`keypress`:if(Vn(n)===0)break e;case`keydown`:case`keyup`:l=ur;break;case`focusin`:u=`focus`,l=nr;break;case`focusout`:u=`blur`,l=nr;break;case`beforeblur`:case`afterblur`:l=nr;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=er;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=tr;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=mr;break;case pi:case mi:case hi:l=rr;break;case yi:l=hr;break;case`scroll`:case`scrollend`:l=Jn;break;case`wheel`:l=gr;break;case`copy`:case`cut`:case`paste`:l=j;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=dr;break;case`submit`:l=pr;break;case`toggle`:case`beforetoggle`:l=M}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Nn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==En&&(u=n.relatedTarget||n.fromElement)&&(Bt(u)||u[Mt]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Bt(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=er,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=dr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Ht(c),h=l==null?u:Ht(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Bt(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?te(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}e:{if(c=r?Ht(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Ir;else if(Ar(c)){if(Lr)_=Kr;else{_=Wr;var v=Ur}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&xn(r.elementType)&&(_=Ir):_=Gr;if(_&&=_(e,r)){jr(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?Ht(r):window,e){case`focusin`:(Ar(v)||v.contentEditable===`true`)&&(ri=v,ii=r,ai=null);break;case`focusout`:ai=ii=ri=null;break;case`mousedown`:oi=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:oi=!1,si(s,n,i);break;case`selectionchange`:if(ni)break;case`keydown`:case`keyup`:si(s,n,i)}var y;if(vr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else Er?wr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(xr&&n.locale!==`ko`&&(Er||b!==`onCompositionStart`?b===`onCompositionEnd`&&Er&&(y=Bn()):(Ln=i,Rn=`value`in Ln?Ln.value:Ln.textContent,Er=!0)),v=Jf(r,b),0<v.length&&(b=new ir(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=Tr(n),y!==null&&(b.data=y)))),(y=br?Dr(e,n):Or(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new ir(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Nn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Nn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Nn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Nn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||_n(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&_n(e,``+r);else return;break;case`className`:tn(e,`class`,r);break;case`tabIndex`:tn(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:tn(e,n,r);break;case`style`:bn(e,r,o);return;case`data`:if(t!==`object`){tn(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=wn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=wn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Tn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=wn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),en(e,`popover`,r);break;case`xlinkActuate`:nn(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:nn(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:nn(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:nn(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:nn(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:nn(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:nn(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:nn(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:nn(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:en(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=Sn.get(n)||n,en(e,n,r);else return}A=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:bn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)_n(e,r);else if(typeof r==`number`||typeof r==`bigint`)_n(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=Tn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!qt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[jt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}A=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):en(e,n,r)}return}A=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}fn(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&mn(e,!!r,n,!0):mn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}gn(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(xn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(A=!0),o=m;break;case`name`:m!==f&&(A=!0),a=m;break;case`checked`:m!==f&&(A=!0),u=m;break;case`defaultChecked`:m!==f&&(A=!0),d=m;break;case`value`:m!==f&&(A=!0),s=m;break;case`defaultValue`:m!==f&&(A=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}dn(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(A=!0),p=o;break;case`defaultValue`:o!==l&&(A=!0),c=o;break;case`multiple`:o!==l&&(A=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?mn(e,!!n,n?[]:``,!1):mn(e,!!n,t,!0)):mn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(A=!0),p=a;break;case`defaultValue`:a!==o&&(A=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}hn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(A=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(xn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[At]=r,n[jt]=t,np(n,e,t),Wt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Lt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:C({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),p(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return v(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),p(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return v(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=m(this._fragmentFiber);if(t===null)return!0;t=v(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){p(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=v(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];p(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=m(this._fragmentFiber);e!==null&&(e=v(e),e=lp(e).activeElement,e!==null&&p(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=v(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),p(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=v(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),p(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=v(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return p(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=v(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=m(this._fragmentFiber);return t===null?this:v(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=m(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];p(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=v(t);if(n.length===0){if(n=r,h(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=g(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=v(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=v(n[0]),i=v(n[n.length-1]);var a=h(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Bt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=m(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=te(n,a,S),t===null?t=!1:(p(t,!0,ee,a,n),a=y,y=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=te(r,a,S),t===null?t=!1:(p(t,!0,x,a,r),a=y,b=y=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];p(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=g(this._fragmentFiber);if(r=n?r[1]||r[0]||m(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=v(r),Zp(e,n);return}if(r=v(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=v(a),Zp(a,n)):v(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=v(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),zt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Lt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===Tn&&(e.onclick=null),zt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);zt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=D.d;D.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Vt(e);t!==null&&t.tag===5&&t.type===`form`?ac(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=un(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Wt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+un(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+un(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+un(n.imageSizes)+`"]`)):i+=`[href="`+un(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=C({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Rt]=!0,o.onload=o.onerror=function(){Gt(o)}),Wt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+un(r)+`"][href="`+un(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=C({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Wt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Ut(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=C({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Wt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Ut(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=C({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Wt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Ut(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=C({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Wt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=Ae.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Ut(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Ut(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Ut(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+un(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return C({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Rt]){r.loading=1;return}}else t=e.createElement(`link`),t[Rt]=!0,t.onload=t.onerror=Gt.bind(null,t),np(t,`link`,n),Wt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+un(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+un(n.href)+`"]`);if(r)return t.instance=r,Wt(r),r;var a=C({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Wt(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,Wt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),Wt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,Wt(a),a):(r=n,(a=vm.get(o))&&(r=C({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Wt(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Lt]||a[At]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Wt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Wt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:se,Provider:null,Consumer:null,_currentValue:Ce,_currentValue2:Ce,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=yt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=yt(0),this.hiddenUpdates=yt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Li(3,null,null,t),e.current=a,a.stateNode=e,t=Fa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},vo(a),e}function uh(e){return e?e=Fi:Fi}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=bo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=xo(e,r,t),n!==null&&(Pd(n,e,t),So(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Mi(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=Tt(t);var n=Mi(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=E.T;E.T=null;var a=D.p;try{D.p=2,yh(e,t,n,r)}finally{D.p=a,E.T=i}}function vh(e,t,n,r){var i=E.T;E.T=null;var a=D.p;try{D.p=8,yh(e,t,n,r)}finally{D.p=a,E.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Vt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=pt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-ot(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(W&6)&&(_d=Je()+500,Df(0,!1))}}break;case 31:case 13:s=Mi(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=Dn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Bt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ye()){case Xe:return 2;case Ze:return 8;case Qe:case $e:return 32;case et:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Vt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Bt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,Ot(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,Ot(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);En=r,n.target.dispatchEvent(r),En=null}else return t=Vt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Vt(n);a!==null&&(e.splice(t,3),t-=3,rc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[jt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[jt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Mt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Dt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));D.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:f(e),e=e===null?null:e.stateNode};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:E,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{rt=Jh.inject(qh),it=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Ec,s=Dc,c=Oc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[Mt]=t.current,Wf(e),new Wh(t)},e.hydrateRoot=function(e,t,n){if(!a(e))throw Error(i(299));var r=!1,o=``,s=Ec,c=Dc,l=Oc,u=null;return n!=null&&(!0===n.unstable_strictMode&&(r=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(u=n.formState)),t=lh(e,1,!0,t,n??null,r,o,u,s,c,l,Uh),t.context=uh(null),n=t.current,r=jd(),r=Tt(r),o=bo(r),o.callback=null,xo(n,o,r),n=r,t.current.lanes=n,bt(t,n),Ef(t),e[Mt]=t.current,Wf(e),new Gh(t)}})),mr=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=pr()}))();function hr(e,t){if(t.startsWith(`#`))return t;let n=t.indexOf(`#`),r=n>=0?t.slice(n):``,i=(n>=0?t.slice(0,n):t).replace(/^\/+|\/+$/g,``);return i?`${e}${i}/${r}`:`${e}${r}`}function gr(e){let t=ir();return e.startsWith(`#`)?e:t(e)}var M=(0,p.forwardRef)(function({to:e,onClick:t,...n},r){let i=lr(),a=gr(e),o=Hn(a);return(0,m.jsx)(`a`,{...n,ref:r,href:hr(i,a),onClick:e=>{t?.(e),e.defaultPrevented||o(e)}})}),_r=(0,p.forwardRef)(function({to:e,className:t,...n},r){let i=bt(),a=Ae({path:Ot(gr(e)).pathname,end:!0},i.pathname)!==null;return(0,m.jsx)(M,{...n,ref:r,to:e,"aria-current":a?`page`:void 0,className:typeof t==`function`?t({isActive:a}):t})});function vr({onOpenSearch:e,onToggleSidebar:t}){let{theme:n,toggle:r}=b(),{lang:i,setLang:a}=rr(),o=j(),s=ur();return(0,m.jsxs)(`header`,{className:`sticky top-0 z-40 flex h-14 items-center gap-1 border-b border-[var(--border)] bg-[var(--bg)]/90 px-4 backdrop-blur`,children:[(0,m.jsx)(`button`,{type:`button`,onClick:t,className:`rounded-md p-1.5 text-[var(--fg-muted)] hover:bg-[var(--bg-inset)] lg:hidden`,"aria-label":o({en:`Toggle navigation`,ko:`메뉴 열기/닫기`}),children:(0,m.jsx)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,children:(0,m.jsx)(`path`,{d:`M4 6h16M4 12h16M4 18h16`,strokeLinecap:`round`})})}),(0,m.jsxs)(`div`,{className:`flex shrink-0 items-center gap-1`,children:[(0,m.jsxs)(M,{to:`/`,className:`flex items-center gap-1 font-semibold text-[var(--fg)]`,children:[(0,m.jsx)(`img`,{src:s(`logo.png`),alt:``,width:32,height:32,className:`h-8 w-8 shrink-0 object-contain`}),(0,m.jsx)(`span`,{children:`Dara Grid`})]}),(0,m.jsxs)(`span`,{className:`shrink-0 whitespace-nowrap rounded-full border border-[var(--border)] px-2 py-0.5 text-xs font-medium text-[var(--fg-muted)]`,title:`@daracl/grid v1.0.0`,children:[`v.`,`1.0.0`]})]}),(0,m.jsxs)(`button`,{type:`button`,onClick:e,className:`flex flex-1 max-w-sm items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 text-left text-sm text-[var(--fg-muted)] hover:border-[var(--brand)]/50`,children:[(0,m.jsxs)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,className:`shrink-0`,children:[(0,m.jsx)(`circle`,{cx:`11`,cy:`11`,r:`7`}),(0,m.jsx)(`path`,{d:`m21 21-4.3-4.3`,strokeLinecap:`round`})]}),(0,m.jsx)(`span`,{className:`hidden sm:inline`,children:o({en:`Search documentation...`,ko:`문서 검색...`})}),(0,m.jsx)(`span`,{className:`sm:hidden`,children:o({en:`Search...`,ko:`검색...`})}),(0,m.jsx)(`kbd`,{className:`ml-auto hidden rounded border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 text-[10px] text-[var(--fg-muted)] sm:block`,children:`Ctrl K`})]}),(0,m.jsxs)(`div`,{className:`ml-auto flex items-center gap-1`,children:[(0,m.jsx)(`a`,{href:`https://github.com/daracl/ui-grid`,target:`_blank`,rel:`noreferrer`,className:`rounded-md p-2 text-[var(--fg-muted)] hover:bg-[var(--bg-inset)] hover:text-[var(--fg)]`,"aria-label":o({en:`GitHub repository`,ko:`GitHub 저장소`}),children:(0,m.jsx)(`svg`,{width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`currentColor`,children:(0,m.jsx)(`path`,{d:`M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-1.94c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.67 0-1.25.44-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.08 0 4.4-2.7 5.38-5.26 5.66.41.36.78 1.06.78 2.14v3.17c0 .3.2.66.79.55A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z`})})}),(0,m.jsx)(`select`,{value:i,onChange:e=>a(e.target.value),"aria-label":o({en:`Language`,ko:`언어`}),className:`cursor-pointer rounded-md border-0 bg-transparent px-1.5 py-1.5 text-xs font-semibold text-[var(--fg-muted)] hover:bg-[var(--bg-inset)] hover:text-[var(--fg)] focus:outline-none`,children:Xn.map(e=>(0,m.jsx)(`option`,{value:e.code,children:e.code.toUpperCase()},e.code))}),(0,m.jsx)(`button`,{type:`button`,onClick:r,"aria-label":o({en:`Toggle dark mode`,ko:`다크 모드 전환`}),className:`rounded-md p-2 text-[var(--fg-muted)] hover:bg-[var(--bg-inset)] hover:text-[var(--fg)]`,children:n===`dark`?(0,m.jsxs)(`svg`,{width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,children:[(0,m.jsx)(`circle`,{cx:`12`,cy:`12`,r:`4`}),(0,m.jsx)(`path`,{strokeLinecap:`round`,d:`M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4`})]}):(0,m.jsx)(`svg`,{width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`currentColor`,children:(0,m.jsx)(`path`,{d:`M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z`})})})]})]})}var yr=[{slug:`data-source-options`,title:`DataSourceOptions`,group:`core`,summary:`Remote HTTP or function-based data loading, persistence, server paging and infinite scrolling. Configure this as GridOptions.dataSource. HTTP load defaults to GET; save/remove default to POST. Local data remains the default when dataSource is omitted.`,sourceFile:`src/types/DataSource.d.ts`,typeSignature:`interface DataSourceOptions {
  load?: HttpEndpoint | LoadFunction;
  save?: HttpEndpoint | SaveFunction;
  remove?: HttpEndpoint | RemoveFunction;

  baseUrl?: string;
  headers?: HttpHeaders | (() => HttpHeaders | Promise<HttpHeaders>);
  credentials?: RequestCredentials;
  timeout?: number;
  fetchMode?: 'fetch' | 'xhr';
  autoLoad?: boolean;
  toolbarParams?: boolean;
  loader?: false | DataSourceLoader;
  request?: (request: HttpRequest) => Promise<unknown>;

  requestMap?: (data: any, operation: DataSourceOperation) => unknown;
  responseFilter?: (response: any, operation: DataSourceOperation, info: ResponseInfo) => unknown | Promise<unknown>;
  errorFilter?: (error: DataSourceError, operation: DataSourceOperation, info: ErrorInfo) => unknown | Promise<unknown>;
  responseMap?: (response: any, operation: DataSourceOperation) => unknown;

  paging?: {
    mode: 'local' | 'server' | 'infinite';
    pageSize?: number;
    threshold?: number;
  };
  sorting?: { mode: 'local' | 'server' };
  filtering?: { mode: 'local' | 'server' };

  events?: DataSourceEvents;
}`,properties:[{name:`load`,type:`HttpEndpoint | LoadFunction`,required:!1,description:`HTTP endpoint or async function returning { items, total? }. Function endpoints receive params and AbortSignal.`},{name:`save`,type:`HttpEndpoint | SaveFunction`,required:!1,description:`HTTP endpoint or async function receiving { created, updated, deleted }. Return idMap for assigned IDs and failed for rows that must retain changes. Requires soft deletion.`},{name:`remove`,type:`HttpEndpoint | RemoveFunction`,required:!1,description:`HTTP endpoint or async function receiving { deleted }.`},{name:`baseUrl`,type:`string`,required:!1,description:`Common prefix for relative endpoint URLs.`},{name:`headers`,type:`HttpHeaders | (() => HttpHeaders | Promise<HttpHeaders>)`,required:!1,description:`Common headers, or a function evaluated for each request (may return a Promise).`},{name:`credentials`,type:`RequestCredentials`,required:!1,description:`Request credentials policy.`},{name:`timeout`,type:`number`,required:!1,description:`HTTP request timeout in milliseconds.`},{name:`fetchMode`,type:`'fetch' | 'xhr'`,required:!1,description:`Core Ajax transport: fetch or xhr.`},{name:`autoLoad`,type:`boolean`,required:!1,description:`Automatically loads after grid creation. Requires load; defaults to false. Failures raise loadError.`},{name:`toolbarParams`,type:`boolean`,required:!1,description:`Includes toolbar values in load/searchRemote conditions. Explicit conditions take precedence. Defaults to true.`},{name:`loader`,type:`false | DataSourceLoader`,required:!1,description:`false disables the core Ajax loader. Otherwise configure container (default: grid element), options and operations (default: ['load']).`},{name:`request`,type:`(request: HttpRequest) => Promise<unknown>`,required:!1,description:`Custom HTTP transport resolving the response body instead of core Ajax.`},{name:`requestMap`,type:`(data: any, operation: DataSourceOperation) => unknown`,required:!1,description:`Maps outgoing query parameters or save/remove request bodies.`},{name:`responseFilter`,type:`(response: any, operation: DataSourceOperation, info: ResponseInfo) => unknown | Promise<unknown>`,required:!1,description:`Checks and unwraps HTTP responses before responseMap. Without errorFilter, also receives HTTP errors with info.ok=false for compatibility. Returning a value recovers that error; throwing rejects. Network errors, timeouts and aborts do not invoke this filter.`},{name:`errorFilter`,type:`(error: DataSourceError, operation: DataSourceOperation, info: ErrorInfo) => unknown | Promise<unknown>`,required:!1,description:`Handles HTTP, NETWORK and TIMEOUT errors, excluding ABORT. Returning a value recovers via responseMap without responseFilter or error events. Throwing rejects; ordinary errors retain the original code/status. Takes precedence over responseFilter for HTTP errors.`},{name:`responseMap`,type:`(response: any, operation: DataSourceOperation) => unknown`,required:!1,description:`Maps HTTP responses to LoadResult or SaveResult.`},{name:`paging.mode`,type:`'local' | 'server' | 'infinite'`,required:!0,description:`local, server or infinite. Server and infinite modes support list grids only. Server mode requires footer.enabled and footer.paging.enabled. Infinite mode appends pages without page controls; search, sort and reload restart at page one. Successful save/remove reloads when no pending changes remain.`},{name:`paging.pageSize`,type:`number`,required:!1,description:`Number of rows requested per page. Requests include page and pageSize. In infinite mode total determines the end; without total, a short page marks the end.`},{name:`paging.threshold`,type:`number`,required:!1,description:`Infinite mode: fetch the next page within this many rows of the end. Defaults to 5. Failed end-of-list requests can be retried by scrolling after one second.`},{name:`sorting.mode`,type:`'local' | 'server'`,required:!0,description:`local (default) or server. Server mode sends ordered SortParam[] as sort and restarts at page one. Header sorting overrides an explicit sort condition. Not supported for tree/group grids.`},{name:`filtering.mode`,type:`'local' | 'server'`,required:!0,description:`Only local is supported. Selecting server throws an error.`},{name:`events`,type:`DataSourceEvents`,required:!1,description:`beforeLoad/beforeSave/beforeRemove may return false (or resolve false) to cancel. Completion: load/save/remove; failures: loadError/saveError/removeError; loading state: loadingChange. Events include grid and operation.`}]},{slug:`grid-options`,title:`GridOptions`,group:`core`,summary:"The full option object passed to `new DaraGrid(element, options)` / `DaraGrid.create(element, options)`. Every other option interface below is a sub-property of GridOptions.",sourceFile:`src/types/GridOptions.d.ts, src/defaultGridOption.ts`,typeSignature:`interface GridOptions {
  rowIdField?: string;
  theme?: ThemeType;                 // 'light' | 'dark'
  height: 'auto' | number;
  width: 'auto' | number;
  windowResizeDelay: number;
  fixedLeftIndex: number;
  fixedRightIndex: number;
  style: BodyStyle;                  // 'default' | 'striped' | 'borderless' | 'rows' | 'cells' | 'stripedRows' | 'stripedCells'
  enabledWidthFixed: boolean;
  useDefaultFormatter: boolean;
  selectionMode: SelectionMode;      // 'row' | 'cell' | 'multiRow' | 'multiCell' | 'none'
  hoverMode?: HoverMode;             // 'row' | 'cell' | 'none'
  deleteMode?: DeleteMode;           // 'soft' | 'hard'
  enabledTooltip: boolean;
  addLimitRow: number;
  valueFilter: boolean | OptionCallback;
  dataTypeFormatter: { money: ValueFormatter; number: ValueFormatter };
  editable: boolean;
  header: HeaderOptions;
  search: SearchOptions;
  toolbar: ToolbarOptions;
  aside: AsideOptions;
  body: BodyOptions;
  scroll: ScrollOptions;
  paging?: PagingParam;
  footer: FooterOptions;
  i18n: any;
  operators: any;
  fields: FieldItem[];
  items: any[];
  summary?: SummaryOptions;
  contextMenu?: ContextMenuOptions;
  tree?: TreeOptions;
  title?: string;
  pdfFontUrl?: string;
  dataSource?: DataSourceOptions;
  groupingFields?: string[];
  rowSpanFields?: string[];
  groupSummaryFields?: SummaryItem[];
  showGroupSummary?: boolean;
  showGrandSummary?: boolean;
}`,properties:[{name:`title`,type:`string`,required:!1,description:`Grid title used for export file names.`},{name:`pdfFontUrl`,type:`string`,required:!1,description:`PDF font URL, resolved relative to the page. Defaults to the bundled NotoSansKR font.`},{name:`dataSource`,type:`DataSourceOptions`,required:!1,description:`Remote loading, saving and deletion settings. See DataSourceOptions.`,related:[{label:`DataSourceOptions`,href:`/api/data-source-options`}]},{name:`groupingFields`,type:`string[]`,required:!1,description:`Fields for nested body groups, ordered from outermost to innermost.`},{name:`rowSpanFields`,type:`string[]`,required:!1,description:`Fields for vertically merging consecutive equal values, ordered by nested merge level.`},{name:`groupSummaryFields`,type:`SummaryItem[]`,required:!1,description:`Group subtotal and grand-total definitions. Expressions support sum, avg, count, min, max or a callback receiving source rows.`},{name:`showGroupSummary`,type:`boolean`,required:!1,description:`Whether to show group subtotals. Defaults to true.`},{name:`showGrandSummary`,type:`boolean`,required:!1,description:`Whether to show the grand total. Defaults to true.`},{name:`rowIdField`,type:`string`,required:!1,default:`''`,description:`Field name that uniquely identifies each row. Used by row-id based APIs such as getItemById, selectRowById, addItems(position).`},{name:`theme`,type:`'light' | 'dark'`,required:!1,default:`undefined (follows the data-daracl-theme attribute, otherwise 'light')`,description:`Grid color theme. Leave it unset to follow the page: the grid uses the closest ancestor's data-daracl-theme="light|dark" attribute (e.g. on <html>) and falls back to 'light'. Set it to pin this grid to one theme.`,related:[{label:`setTheme()`,href:`/api/grid-instance#setTheme`}]},{name:`height`,type:`'auto' | number`,required:!0,default:`'auto'`,description:`Grid height in pixels, or 'auto' to size to content.`},{name:`width`,type:`'auto' | number`,required:!0,default:`'auto'`,description:`Grid width in pixels, or 'auto' to fill the container.`},{name:`windowResizeDelay`,type:`number`,required:!0,default:`50`,description:`Debounce delay (ms) applied to the window resize handler.`},{name:`fixedLeftIndex`,type:`number`,required:!0,default:`-1`,description:`Index of the last column fixed to the left. -1 disables left fixed columns.`},{name:`fixedRightIndex`,type:`number`,required:!0,default:`-1`,description:`Index of the first column fixed to the right. -1 disables right fixed columns.`},{name:`style`,type:`BodyStyle`,required:!0,default:`'default'`,description:`Body style preset: 'default' | 'striped' | 'borderless' | 'rows' | 'cells' | 'stripedRows' | 'stripedCells'.`,related:[{label:`setStyle()`,href:`/api/grid-instance#setStyle`}]},{name:`enabledWidthFixed`,type:`boolean`,required:!0,default:`false`,description:`Whether column widths are treated as fixed (not auto-distributed).`},{name:`useDefaultFormatter`,type:`boolean`,required:!0,default:`true`,description:`Whether the built-in data-type formatters (money/number) are applied automatically.`},{name:`selectionMode`,type:`SelectionMode`,required:!0,default:`'row'`,description:`Selection behavior: 'row' | 'cell' | 'multiRow' | 'multiCell' | 'none'.`,related:[{label:`Selection guide`,href:`/guide/selection`}]},{name:`hoverMode`,type:`HoverMode`,required:!1,default:`derived from selectionMode ('row' for row-based modes, otherwise 'cell')`,description:`Hover highlight behavior: 'row' | 'cell' | 'none'.`},{name:`deleteMode`,type:`'soft' | 'hard'`,required:!1,default:`'hard'`,description:`Whether deleted rows are removed immediately (hard) or flagged and kept for undo/CUD tracking (soft).`},{name:`enabledTooltip`,type:`boolean`,required:!0,default:`false`,description:`Grid-wide cell tooltip flag (per-field counterpart: field.tooltip). Declared in the options, but not yet read by the current renderers.`},{name:`addLimitRow`,type:`number`,required:!0,default:`-1`,description:`Maximum number of rows kept when adding new rows. -1 means unlimited.`},{name:`valueFilter`,type:`boolean | OptionCallback`,required:!0,default:`false`,description:`Enables (or supplies) a value-filter callback applied to cell values before display.`},{name:`dataTypeFormatter.money`,type:`ValueFormatter`,required:!0,default:`{ prefix: '$', suffix: '원', fixed: 0 }`,description:`Default formatter used by the built-in money data type.`,related:[{label:`ValueFormatter`,href:`/api/value-formatter`}]},{name:`dataTypeFormatter.number`,type:`ValueFormatter`,required:!0,default:`{ prefix: '', suffix: '', fixed: 0 }`,description:`Default formatter used by the built-in number data type.`,related:[{label:`ValueFormatter`,href:`/api/value-formatter`}]},{name:`editable`,type:`boolean`,required:!0,default:`false`,description:`Enables cell editing grid-wide.`,related:[{label:`Editing guide`,href:`/guide/editing`}]},{name:`header`,type:`HeaderOptions`,required:!0,description:`Header area configuration.`,related:[{label:`HeaderOptions`,href:`/api/header-options`}]},{name:`search`,type:`SearchOptions`,required:!0,description:`Search/filter panel configuration.`,related:[{label:`SearchOptions`,href:`/api/search-options`}]},{name:`toolbar`,type:`ToolbarOptions`,required:!0,description:`Toolbar configuration.`,related:[{label:`ToolbarOptions`,href:`/api/toolbar-options`}]},{name:`aside`,type:`AsideOptions`,required:!0,description:`Left-side auxiliary columns: line number, row checkbox, modify-info.`,related:[{label:`AsideOptions`,href:`/api/aside-options`}]},{name:`body`,type:`BodyOptions`,required:!0,description:`Body cell/row behavior and row-move configuration.`,related:[{label:`BodyOptions`,href:`/api/body-options`}]},{name:`scroll`,type:`ScrollOptions`,required:!0,description:`Vertical/horizontal scroll configuration.`,related:[{label:`ScrollOptions`,href:`/api/scroll-options`}]},{name:`paging`,type:`PagingParam`,required:!1,description:`Client-side paging state (totalCount, page, pageSize, unitPage).`,related:[{label:`PagingParam`,href:`/api/paging-param`}]},{name:`footer`,type:`FooterOptions`,required:!0,description:`Footer configuration (paging display, selection summary).`,related:[{label:`FooterOptions`,href:`/api/footer-options`}]},{name:`i18n`,type:`any`,required:!0,description:`Localized UI strings (search label, empty-state text, etc).`},{name:`operators`,type:`any`,required:!0,default:`{}`,description:`User-defined condition operators.`},{name:`fields`,type:`FieldItem[]`,required:!0,default:`[]`,description:`Column definitions.`,related:[{label:`GridField (FieldItem)`,href:`/api/field-item`}]},{name:`items`,type:`any[]`,required:!0,default:`[]`,description:`Row data.`,related:[{label:`Data guide`,href:`/guide/data`}]},{name:`summary`,type:`SummaryOptions`,required:!1,description:`Summary row(s) configuration.`,related:[{label:`SummaryOptions`,href:`/api/summary-options`}]},{name:`contextMenu`,type:`ContextMenuOptions`,required:!1,description:`Right-click context menu configuration.`,related:[{label:`ContextMenuOptions`,href:`/api/context-menu-options`}]},{name:`tree`,type:`TreeOptions`,required:!1,default:`undefined (list mode)`,description:`Enables tree mode when set.`,related:[{label:`TreeOptions`,href:`/api/tree-options`}]}],usageExample:`import { DaraGrid } from '@daracl/grid';
import type { GridOptions } from '@daracl/grid';
import '@daracl/grid/style/daracl.grid.css';

const grid = DaraGrid.create(document.getElementById('grid')!, {
  height: 400,
  editable: true,
  selectionMode: 'multiCell',
  theme: 'light',
  style: 'striped',
  fields: [
    { name: 'name', label: 'Name', width: 100 },
    { name: 'age', label: 'Age', width: 60, align: 'right', renderer: { type: 'number' } },
  ],
  items: [
    { name: 'John', age: 20 },
    { name: 'Jane', age: 25 },
  ],
} as GridOptions);`},{slug:`field-item`,title:`GridField (FieldItem)`,group:`field`,summary:`Defines a single column: label, width, alignment, view/edit renderer and behavior. Passed as GridOptions.fields.`,sourceFile:`src/types/GridField.d.ts, src/defaultGridOption.ts (DEFAULT_FIELD_INFO)`,typeSignature:`interface FieldItem {
  name: string;
  label: string;
  getValue?: OptionCallback;
  width: number;
  colspan: number;
  rowspan: number;
  hidden: boolean;
  editable: boolean;
  sort: boolean;
  align: TextAlignType;              // 'left' | 'center' | 'right'
  whiteSpace?: WhiteSpaceType;        // 'pre' | 'wrap' | 'line' | 'normal'
  renderer: ViewRendererInfo;
  editRenderer: EditRendererInfo;
  displayFormat?: DisplayFormatOptions;
  defaultValue: string;
  cellClassName?: OptionCallback | string;
  tooltip?: { enabled: boolean; content?: OptionCallback };
  headerHelp: string | OptionCallback | undefined;
  children?: FieldItem[];
  // Internal, computed at runtime — do not set these yourself:
  // $renderer, $editRenderer, $colspan, $rowspan, $depth, $isLeaf,
  // $childLength, $resizeIdx, $width, $alignStyle, $isAside, $panel, $uid, $colSeq, $enabledHelp
}`,properties:[{name:`name`,type:`string`,required:!0,description:`Data field key — matched against each row object property.`},{name:`label`,type:`string`,required:!0,description:`Header text displayed for this column.`},{name:`getValue`,type:`OptionCallback`,required:!1,description:"Callback to compute the displayed value instead of reading `row[name]` directly."},{name:`width`,type:`number`,required:!0,default:`0`,description:`Column width in pixels.`},{name:`colspan`,type:`number`,required:!0,default:`0`,description:"Header colspan, used for multi-row/grouped headers via `children`."},{name:`rowspan`,type:`number`,required:!0,default:`0`,description:`Header rowspan, used for multi-row/grouped headers.`},{name:`hidden`,type:`boolean`,required:!0,default:`false`,description:`Hides the column from view.`},{name:`editable`,type:`boolean`,required:!0,default:`true`,description:"Whether this column can be edited when the grid-level `editable` option is on."},{name:`sort`,type:`boolean`,required:!0,default:`false`,description:`Enables header sorting for this column.`,related:[{label:`Sorting guide`,href:`/guide/sorting`}]},{name:`align`,type:`'left' | 'center' | 'right'`,required:!0,default:`'center'`,description:`Text alignment of cell values.`},{name:`whiteSpace`,type:`'pre' | 'wrap' | 'line' | 'normal'`,required:!1,description:`CSS white-space behavior for cell content, e.g. 'pre' preserves newlines in multi-line labels.`},{name:`renderer`,type:`ViewRendererInfo`,required:!0,default:`{ type: 'text' }`,description:`View (read) renderer configuration.`,related:[{label:`RendererInfo`,href:`/api/renderer-info`}]},{name:`editRenderer`,type:`EditRendererInfo`,required:!0,default:`{ type: 'text', trueValue: true, falseValue: false, showLabel: false }`,description:`Edit-mode renderer configuration.`,related:[{label:`RendererInfo`,href:`/api/renderer-info`},{label:`Editing guide`,href:`/guide/editing`}]},{name:`displayFormat`,type:`DisplayFormatOptions`,required:!1,description:`Value display formatting, e.g. { type: 'number', format: '0,0' }.`},{name:`defaultValue`,type:`string`,required:!0,default:`''`,description:`Default value used when a new row is added.`},{name:`cellClassName`,type:`OptionCallback | string`,required:!1,description:"Extra CSS class applied to each cell, as a static string or a `(value, rowInfo) => string` callback."},{name:`tooltip.enabled`,type:`boolean`,required:!1,default:`false`,description:`Per-column tooltip flag. Declared in the type and defaults, but not yet read by the current renderers (no cell tooltip is shown).`},{name:`tooltip.content`,type:`OptionCallback`,required:!1,description:`Per-column tooltip content callback. Declared in the type, but not yet read by the current renderers.`},{name:`headerHelp`,type:`string | OptionCallback`,required:!1,description:`Header help-button content (shown when header.help.enabled is true).`},{name:`children`,type:`FieldItem[]`,required:!1,description:`Sub-columns for a multi-row (grouped) header.`,related:[{label:`Columns guide`,href:`/guide/columns`}]}],usageExample:`fields: [
  { name: 'name', label: 'Name', width: 120 },
  { name: 'age', label: 'Age', width: 80, align: 'right', renderer: { type: 'number' } },
  {
    name: 'position',
    label: 'Position',
    width: 140,
    editRenderer: {
      type: 'dropdown',
      listItem: {
        labelField: 'label',
        valueField: 'value',
        list: [
          { label: 'Developer', value: 'dev' },
          { label: 'Designer', value: 'design' },
        ],
      },
    },
  },
]`},{slug:`header-options`,title:`HeaderOptions`,group:`core`,summary:`Controls the header row: visibility, height, sorting, column resize, select-all, help button and column drag.`,sourceFile:`src/types/GridOptions.d.ts, src/defaultGridOption.ts`,typeSignature:`interface HeaderOptions {
  view: boolean;
  height: number | number[];
  sort: SortOption;
  resize: HeaderResize;
  enabledAllColumnSelection: boolean;
  enabledScroll: boolean;
  enabledViewAllLabel: boolean;
  help: {
    enabled: boolean;
    content: string | OptionCallback;
    click?: OptionCallback;
    showDelay: number;
  };
  drag: {
    enabled?: boolean;
    dropSelector?: string;
    dropCallback?: boolean | OptionCallback;
  };
}`,properties:[{name:`view`,type:`boolean`,required:!0,default:`true`,description:`Whether the header row is rendered at all.`},{name:`height`,type:`number | number[]`,required:!0,default:`28`,description:`Header height in pixels. An array sets per-row heights for multi-row headers.`},{name:`sort`,type:`SortOption`,required:!0,description:`Sorting behavior.`,related:[{label:`SortOption`,href:`/api/sort-option`},{label:`Sorting guide`,href:`/guide/sorting`}]},{name:`resize`,type:`HeaderResize`,required:!0,description:`Column resize behavior.`,related:[{label:`HeaderResize`,href:`/api/header-resize`}]},{name:`enabledAllColumnSelection`,type:`boolean`,required:!0,default:`true`,description:`Enables the select-all checkbox/behavior in the header.`},{name:`enabledScroll`,type:`boolean`,required:!0,default:`true`,description:`Allows the mouse wheel to scroll the grid horizontally while hovering the header.`},{name:`enabledViewAllLabel`,type:`boolean`,required:!0,default:`false`,description:`Forces every header label to remain fully visible (no truncation).`},{name:`help.enabled`,type:`boolean`,required:!0,default:`false`,description:"Shows a help button on headers that define `field.headerHelp`."},{name:`help.content`,type:`string | OptionCallback`,required:!0,default:`''`,description:`Default help content shown when a field does not provide its own headerHelp.`},{name:`help.click`,type:`OptionCallback`,required:!1,description:`Callback invoked when a header help button is clicked.`},{name:`help.showDelay`,type:`number`,required:!0,default:`300`,description:`Delay (ms) before the help tooltip is shown.`},{name:`drag.enabled`,type:`boolean`,required:!1,default:`false`,description:`Enables dragging header columns.`},{name:`drag.dropSelector`,type:`string`,required:!1,default:`''`,description:`CSS selector restricting valid drop targets for header drag.`},{name:`drag.dropCallback`,type:`boolean | OptionCallback`,required:!1,default:`(colItem) => true`,description:`Callback invoked before a header drop is applied; returning false cancels it.`}],usageExample:`header: {
  sort: { enabled: true },
  resize: { enabled: true, minWidth: 40 },
  enabledAllColumnSelection: true,
}`},{slug:`sort-option`,title:`SortOption`,group:`core`,summary:`Sub-option of HeaderOptions.sort controlling header sort behavior.`,sourceFile:`src/types/GridOptions.d.ts, src/defaultGridOption.ts, src/view/main/header/Header.ts`,typeSignature:`type SortOption = {
  enabled: boolean;
  nullsLast: boolean;
  customSorting?: OptionCallback;
};`,properties:[{name:`enabled`,type:`boolean`,required:!0,default:`true`,description:`Enables sortable-header behavior grid-wide.`},{name:`nullsLast`,type:`boolean`,required:!0,default:`false`,description:`Keeps null/undefined values at the end of the sort order regardless of direction.`},{name:`customSorting`,type:`OptionCallback`,required:!1,description:`Custom comparator used instead of the built-in sort logic.`}],usageExample:`header: {
  sort: { enabled: true, nullsLast: true },
}`},{slug:`header-resize`,title:`HeaderResize`,group:`core`,summary:`Sub-option of HeaderOptions.resize controlling column resize behavior.`,sourceFile:`src/types/GridOptions.d.ts, src/defaultGridOption.ts`,typeSignature:`interface HeaderResize {
  enabled: boolean;
  update: boolean | OptionCallback;
  minWidth: number;
  maxWidth: number;
}`,properties:[{name:`enabled`,type:`boolean`,required:!0,default:`true`,description:`Enables dragging a column border to resize it.`},{name:`update`,type:`boolean | OptionCallback`,required:!0,default:`false`,description:`Callback (or boolean flag) invoked when a resize finishes.`},{name:`minWidth`,type:`number`,required:!0,default:`10`,description:`Minimum column width in pixels.`},{name:`maxWidth`,type:`number`,required:!0,default:`1500`,description:`Maximum column width in pixels.`}],usageExample:`header: {
  resize: { enabled: true, minWidth: 40, maxWidth: 400 },
}`},{slug:`search-options`,title:`SearchOptions`,group:`core`,summary:`Configures the grid's built-in search/filter panel (GridOptions.search). This is the grid's only text-filtering feature — there is no separate column-filter API in the current source.`,sourceFile:`src/types/GridOptions.d.ts, src/defaultGridOption.ts`,typeSignature:`interface SearchOptions {
  enabled?: boolean;
  matchWholeRegex?: RegExp;
  hideNonMatched?: boolean;
  mode?: 'simple' | 'full';
  enabledColumnFix?: boolean;
  click?: boolean | OptionCallback;
  onlyCloseButton?: boolean;
  useRememberValue?: boolean;
  width?: number;
  height?: number;
  callback?: boolean | OptionCallback;
  rememberValue?: { field?: string; keyword?: string };
}`,properties:[{name:`enabled`,type:`boolean`,required:!1,default:`false`,description:`Enables the search panel.`},{name:`matchWholeRegex`,type:`RegExp`,required:!1,description:`Regular expression used to test whether the search term matches a whole word/token.`},{name:`hideNonMatched`,type:`boolean`,required:!1,default:`false`,description:`Hides rows that do not match the current search instead of just highlighting matches.`},{name:`mode`,type:`'simple' | 'full'`,required:!1,default:`'simple'`,description:`Search UI mode — a compact bar (simple) or an expanded panel with more options (full).`},{name:`enabledColumnFix`,type:`boolean`,required:!1,description:`Enables restricting search to a fixed set of columns.`},{name:`click`,type:`boolean | OptionCallback`,required:!1,default:`false`,description:`When set, search execution is handled entirely by this callback instead of the built-in logic.`},{name:`onlyCloseButton`,type:`boolean`,required:!1,default:`false`,description:`Restricts closing the search panel to its close button only.`},{name:`useRememberValue`,type:`boolean`,required:!1,default:`false`,description:`Persists the last search field/keyword in local storage.`},{name:`width`,type:`number`,required:!1,default:`250`,description:`Search panel width in pixels.`},{name:`height`,type:`number`,required:!1,default:`30`,description:`Search panel height in pixels.`},{name:`callback`,type:`boolean | OptionCallback`,required:!1,default:`false`,description:`Invoked with the search result after a search runs.`},{name:`rememberValue.field`,type:`string`,required:!1,default:`''`,description:`Initial / persisted search field.`},{name:`rememberValue.keyword`,type:`string`,required:!1,default:`''`,description:`Initial / persisted search keyword.`}],usageExample:`search: {
  enabled: true,
  mode: 'simple',
  width: 320,
  useRememberValue: true,
}`},{slug:`toolbar-options`,title:`ToolbarOptions`,group:`core`,summary:`Configures the toolbar area above the grid, laid out as rows of left/right item groups.`,sourceFile:`src/types/GridOptions.d.ts, src/types/Toolbar.d.ts, src/defaultGridOption.ts`,typeSignature:`interface ToolbarOptions {
  // remote object: trigger?, debounce? (300ms with change, otherwise 0), discardChanges? (false)
  enabled: boolean;
  arrowEnabled?: boolean;
  scrollbarEnabled?: boolean;
  height: number;
  defaultValues?: Record<string, any>;
  items: ToolbarLayout[][];
}

interface ToolbarLayout {
  position: HorizontalRegion;      // 'left' | 'center' | 'right'
  children: ToolbarFieldItem[];
  height?: number;
  width?: number;
}

interface ToolbarFieldItem {
  name: string;
  label?: string;
  width: string | number;
  placeholder?: string;
  defaultValue?: any;
  gap?: number | number[];
  divider?: true;
  rendererClassName?: OptionCallback | string;
  renderer: EditRendererInfo;
  change?: OptionCallback;
  click?: OptionCallback;
  search?: OptionCallback;
  condition?: { visible?: boolean | OptionCallback; disabled?: boolean | OptionCallback };
  remote?: boolean | ToolbarRemoteOptions;
}`,properties:[{name:`remote`,type:`boolean | ToolbarRemoteOptions`,required:!1,description:`Automatically calls searchRemote from toolbar search actions. true uses trigger: ['search']; use { trigger: ['search', 'change'] } to include condition changes. debounce defaults to 300ms with change, otherwise 0. discardChanges defaults to false; unsaved changes reject with UNSAVED_CHANGES. A field search callback returning false cancels automatic loading. Requires dataSource.load.`},{name:`enabled`,type:`boolean`,required:!0,default:`false`,description:`Whether the toolbar is rendered.`},{name:`arrowEnabled`,type:`boolean`,required:!1,default:`false`,description:`Shows arrow buttons to scroll the toolbar horizontally.`},{name:`scrollbarEnabled`,type:`boolean`,required:!1,default:`false`,description:`Shows a horizontal scrollbar on the toolbar when its content overflows.`},{name:`height`,type:`number`,required:!0,default:`35`,description:`Toolbar height in pixels.`},{name:`defaultValues`,type:`Record<string, any>`,required:!1,description:"Initial values keyed by each toolbar item `name`, used on first render.",related:[{label:`setToolbarValues()`,href:`/api/grid-instance#setToolbarValues`}]},{name:`items`,type:`ToolbarLayout[][]`,required:!0,default:`[]`,description:`Toolbar rows; each row is an array of ToolbarLayout groups (position + children).`},{name:`item.name`,type:`string`,required:!0,description:`ToolbarFieldItem — key used to read/write this item's value via getToolbarValues/setToolbarValues.`},{name:`item.renderer`,type:`EditRendererInfo | string`,required:!0,description:`ToolbarFieldItem — renderer type, e.g. 'button' | 'text' | 'number' | 'dropdown' | 'choice' | 'date' | 'switch' | 'search' | 'html' | 'link' | 'hidden' | 'custom'.`},{name:`item.label`,type:`string`,required:!1,description:`ToolbarFieldItem — label text shown next to the control (not shown for label/button renderers).`},{name:`item.width`,type:`string | number`,required:!0,description:`ToolbarFieldItem — control width; a number is treated as px, a string as a CSS length.`},{name:`item.placeholder`,type:`string`,required:!1,description:`ToolbarFieldItem — placeholder text for input-type controls.`},{name:`item.defaultValue`,type:`any`,required:!1,description:"ToolbarFieldItem — initial value of the control. For html/link renderers it can also be a callback `(field) => ...`."},{name:`item.gap`,type:`number | number[]`,required:!1,description:"ToolbarFieldItem — spacing around the item in px: a number or `[after]` sets the space after it, `[before, after]` sets both."},{name:`item.divider`,type:`true`,required:!1,description:`ToolbarFieldItem — declared in the type, but not read by the current toolbar renderer.`},{name:`item.rendererClassName`,type:`OptionCallback | string`,required:!1,description:`ToolbarFieldItem — extra CSS class for the control element, as a string or callback.`},{name:`item.change`,type:`OptionCallback`,required:!1,description:"ToolbarFieldItem — called with `{ field, value, values }` when the item value changes."},{name:`item.click`,type:`OptionCallback`,required:!1,description:"ToolbarFieldItem — called with `{ evt, field, element }` when a button-like item is clicked."},{name:`item.search`,type:`OptionCallback`,required:!1,description:"ToolbarFieldItem — called with `{ evt, field, values }` when Enter is pressed in a text input."},{name:`item.condition.visible`,type:`boolean | OptionCallback`,required:!1,description:"ToolbarFieldItem — controls whether the item is visible, evaluated against `{ field, values }`."},{name:`item.condition.disabled`,type:`boolean | OptionCallback`,required:!1,description:"ToolbarFieldItem — controls whether the item is disabled, evaluated against `{ field, values }`."}],usageExample:`toolbar: {
  enabled: true,
  height: 40,
  defaultValues: { mode: 'cell' },
  items: [
    [
      {
        position: 'left',
        children: [
          {
            label: 'Selection mode',
            name: 'mode',
            renderer: {
              type: 'choice',
              listItem: {
                multiple: false,
                list: [
                  { label: 'row', value: 'row' },
                  { label: 'cell', value: 'cell' },
                ],
              },
            },
            change: (info) => grid.setToolbarValues({ mode: info.value }),
          },
        ],
      },
    ],
  ],
}`},{slug:`aside-options`,title:`AsideOptions`,group:`core`,summary:`Configures the auxiliary columns rendered to the left of the data columns: line number, row checkbox, modify-info.`,sourceFile:`src/types/GridOptions.d.ts, src/defaultGridOption.ts`,typeSignature:`interface AsideOptions {
  lineNumber: { enabled?: boolean; label?: string; width?: number; order?: number };
  rowCheckbox: {
    enabled: boolean;
    width?: number;
    order?: number;
    click?: OptionCallback;
    checkOnRowSelect?: boolean;
    allowMultiSelect?: boolean;
  };
  modifyInfo: { enabled?: boolean; label?: string; order?: number; width?: number };
}`,properties:[{name:`lineNumber.enabled`,type:`boolean`,required:!1,default:`true`,description:`Shows the row-number column.`},{name:`lineNumber.label`,type:`string`,required:!1,default:`''`,description:`Header label of the line-number column.`},{name:`lineNumber.width`,type:`number`,required:!1,default:`40`,description:`Line-number column width.`},{name:`lineNumber.order`,type:`number`,required:!1,default:`0`,description:`Display order relative to the other aside columns.`},{name:`rowCheckbox.enabled`,type:`boolean`,required:!0,default:`false`,description:`Shows a checkbox column for row selection.`,related:[{label:`Selection guide`,href:`/guide/selection`}]},{name:`rowCheckbox.width`,type:`number`,required:!1,default:`27`,description:`Checkbox column width.`},{name:`rowCheckbox.order`,type:`number`,required:!1,default:`1`,description:`Display order relative to the other aside columns.`},{name:`rowCheckbox.click`,type:`OptionCallback`,required:!1,description:`Called on checkbox click with the row info; returning false prevents the check.`},{name:`rowCheckbox.checkOnRowSelect`,type:`boolean`,required:!1,default:`false`,description:`Also checks the checkbox automatically when the row itself is selected.`},{name:`rowCheckbox.allowMultiSelect`,type:`boolean`,required:!1,default:`true`,description:`Allows multiple rows to be checked at once.`},{name:`modifyInfo.enabled`,type:`boolean`,required:!1,default:`false`,description:`Shows a column marking each row as created/modified/deleted.`},{name:`modifyInfo.label`,type:`string`,required:!1,default:`''`,description:`Header label of the modify-info column.`},{name:`modifyInfo.order`,type:`number`,required:!1,default:`3`,description:`Display order relative to the other aside columns.`},{name:`modifyInfo.width`,type:`number`,required:!1,default:`20`,description:`Modify-info column width.`}],usageExample:`aside: {
  lineNumber: { enabled: true },
  rowCheckbox: { enabled: true, checkOnRowSelect: true },
}`},{slug:`body-options`,title:`BodyOptions`,group:`core`,summary:`Configures body cell/row event handlers, row height and behavior, and row-move (drag & drop).`,sourceFile:`src/types/GridOptions.d.ts, src/defaultGridOption.ts`,typeSignature:`interface BodyOptions {
  cellDblClick?: OptionCallback;
  cellClick?: OptionCallback;
  disableKeydown?: boolean;
  keyNavHandler?: OptionCallback;
  pasteBefore?: OptionCallback;
  pasteAfter?: OptionCallback;
  rowMove?: RowMoveOptions;
  row: {
    height: number;
    addStyle: boolean | OptionCallback;
    dblClick: boolean | OptionCallback;
  };
}`,properties:[{name:`cellDblClick`,type:`OptionCallback`,required:!1,description:`Called when a cell is double-clicked.`},{name:`cellClick`,type:`OptionCallback`,required:!1,description:`Called when a cell is clicked.`},{name:`disableKeydown`,type:`boolean`,required:!1,description:`Disables the grid's built-in keydown handling.`},{name:`keyNavHandler`,type:`OptionCallback`,required:!1,description:`Custom handler for arrow-key / keyboard navigation.`},{name:`pasteBefore`,type:`OptionCallback`,required:!1,description:`Called before a clipboard paste is applied; can cancel or transform the paste.`},{name:`pasteAfter`,type:`OptionCallback`,required:!1,description:`Called after a clipboard paste has been applied.`},{name:`rowMove`,type:`RowMoveOptions`,required:!1,description:`Row drag & drop reordering configuration.`,related:[{label:`RowMoveOptions`,href:`/api/row-move-options`},{label:`Row Move guide`,href:`/guide/row-move`}]},{name:`row.height`,type:`number`,required:!0,default:`26`,description:`Row height in pixels.`},{name:`row.addStyle`,type:`boolean | OptionCallback`,required:!0,default:`false`,description:"Per-row extra CSS class, as a flag or `(rowInfo) => string` callback."},{name:`row.dblClick`,type:`boolean | OptionCallback`,required:!0,default:`false`,description:`Enables (or handles) row double-click.`}],usageExample:`body: {
  row: { height: 32 },
  cellClick: (info) => console.log('cell click', info),
}`},{slug:`scroll-options`,title:`ScrollOptions`,group:`core`,summary:`Configures vertical and horizontal scrolling behavior.`,sourceFile:`src/types/GridOptions.d.ts, src/defaultGridOption.ts`,typeSignature:`interface ScrollOptions {
  enabledWheelInContainer?: boolean;
  width: number;
  vertical: {
    enabled: boolean;
    speed: number;
    onUpdate?: OptionCallback;
    enabledTooltip: boolean;
  };
  horizontal: {
    enabled: boolean;
    speed: number;
    enabledWheel: boolean;
    onUpdate: OptionCallback | boolean;
  };
}`,properties:[{name:`enabledWheelInContainer`,type:`boolean`,required:!1,default:`false`,description:`Keeps wheel-scroll events from propagating outside the grid container.`},{name:`width`,type:`number`,required:!0,default:`12`,description:`Scrollbar thickness in pixels.`},{name:`vertical.enabled`,type:`boolean`,required:!0,default:`true`,description:`Enables vertical scrolling.`},{name:`vertical.speed`,type:`number`,required:!0,default:`3`,description:`Rows scrolled per wheel tick.`},{name:`vertical.onUpdate`,type:`OptionCallback`,required:!1,default:`() => true`,description:`Called when the vertical scroll position changes.`},{name:`vertical.enabledTooltip`,type:`boolean`,required:!0,default:`false`,description:`Shows a tooltip with the current row count while scrolling.`},{name:`horizontal.enabled`,type:`boolean`,required:!0,default:`true`,description:`Enables horizontal scrolling.`},{name:`horizontal.speed`,type:`number`,required:!0,default:`1`,description:`Scroll speed multiplier for horizontal scroll.`},{name:`horizontal.enabledWheel`,type:`boolean`,required:!0,default:`false`,description:`Allows the mouse wheel to scroll horizontally.`},{name:`horizontal.onUpdate`,type:`OptionCallback | boolean`,required:!0,default:`false`,description:`Called when the horizontal scroll position changes.`}],usageExample:`scroll: {
  vertical: { enabled: true, speed: 3 },
  horizontal: { enabled: true, enabledWheel: true },
}`},{slug:`footer-options`,title:`FooterOptions`,group:`core`,summary:`Configures the footer bar: paging display and selection summary.`,sourceFile:`src/types/GridOptions.d.ts, src/defaultGridOption.ts`,typeSignature:`interface FooterOptions {
  enabled?: boolean;
  height?: number;
  paging?: {
    enabled?: boolean;
    position?: HorizontalRegion;
    formatPosition?: HorizontalRegion;
    format?: string | OptionCallback;
    callback?: OptionCallback;
  };
  selection?: {
    position?: HorizontalRegion;
    format: string | OptionCallback;
    showSummary?: boolean;
  };
}`,properties:[{name:`enabled`,type:`boolean`,required:!1,default:`false`,description:`Whether the footer bar is rendered.`},{name:`height`,type:`number`,required:!1,default:`35`,description:`Footer height in pixels.`},{name:`paging.enabled`,type:`boolean`,required:!1,default:`false`,description:`Shows paging info/controls in the footer.`,related:[{label:`Paging guide`,href:`/guide/paging`}]},{name:`paging.position`,type:`'left' | 'center' | 'right'`,required:!1,default:`'center'`,description:`Horizontal position of the paging control.`},{name:`paging.formatPosition`,type:`'left' | 'center' | 'right'`,required:!1,default:`'right'`,description:`Horizontal position of the formatted page-range text.`},{name:`paging.format`,type:`string | OptionCallback`,required:!1,default:`'{{start}} - {{end}} of {{total}}'`,description:`Template (or callback) for the page-range text.`},{name:`paging.callback`,type:`OptionCallback`,required:!1,description:`Called when the current page changes.`},{name:`selection.position`,type:`'left' | 'center' | 'right'`,required:!1,default:`'left'`,description:`Horizontal position of the selection-summary text.`},{name:`selection.format`,type:`string | OptionCallback`,required:!0,default:`'Count : {{count}} {{if(enabledSummary)}} Avg : {{avg}} Min : {{min}} Max : {{max}} Sum : {{sum}}{{/if}}'`,description:`Template (or callback) for the selection-summary text.`},{name:`selection.showSummary`,type:`boolean`,required:!1,description:`Toggles numeric summary (avg/min/max/sum) in the selection text.`}],usageExample:`footer: {
  enabled: true,
  height: 36,
  paging: { enabled: true, position: 'center', format: '{{start}} - {{end}} of {{total}}' },
  selection: { position: 'left', format: 'Count : {{count}}', showSummary: true },
}`},{slug:`paging-param`,title:`PagingParam`,group:`core`,summary:`Client-side paging state passed as GridOptions.paging and read/updated via DaraGrid#setPaging.`,sourceFile:`src/types/GridOptions.d.ts, src/defaultGridOption.ts`,typeSignature:`interface PagingParam {
  totalCount: number;
  page: number;
  pageSize: number;
  unitPage: number;
}`,properties:[{name:`totalCount`,type:`number`,required:!0,default:`0`,description:`Total number of rows across all pages.`},{name:`page`,type:`number`,required:!0,default:`1`,description:`Current page number (1-based).`},{name:`pageSize`,type:`number`,required:!0,default:`10`,description:`Rows displayed per page.`},{name:`unitPage`,type:`number`,required:!0,default:`5`,description:`Number of page-number buttons shown per page-group.`}],usageExample:`paging: {
  pageSize: 10,
  page: 1,
}`},{slug:`value-formatter`,title:`ValueFormatter`,group:`core`,summary:`Used by GridOptions.dataTypeFormatter (money / number) to format numeric values.`,sourceFile:`src/types/GridOptions.d.ts, src/defaultGridOption.ts`,typeSignature:`interface ValueFormatter {
  prefix: string;
  suffix: string;
  fixed: number;
  formatter?: OptionCallback;
}`,properties:[{name:`prefix`,type:`string`,required:!0,description:`Text prepended to the formatted value, e.g. "$".`},{name:`suffix`,type:`string`,required:!0,description:`Text appended to the formatted value.`},{name:`fixed`,type:`number`,required:!0,description:`Number of decimal places.`},{name:`formatter`,type:`OptionCallback`,required:!1,description:`Custom formatter overriding prefix/suffix/fixed.`}],usageExample:`dataTypeFormatter: {
  money: { prefix: '$', suffix: '', fixed: 0 },
  number: { prefix: '', suffix: '', fixed: 0 },
}`},{slug:`row-move-options`,title:`RowMoveOptions`,group:`core`,summary:`Configures row drag & drop reordering, including tree re-parenting. Set as GridOptions.body.rowMove.`,sourceFile:`src/types/GridOptions.d.ts, src/defaultGridOption.ts`,typeSignature:`interface RowMoveOptions {
  enabled: boolean;
  enabledDragHandle?: boolean;
  dragHandle?: string;
  draggable?: (rowData: any, rowIndex: number) => boolean;
  allowChangeParent?: boolean;
  dragStart?: (params: { moveItems: any[] }) => boolean | void;
  dragOver?: (params: RowMoveEventParams) => boolean | void;
  drop?: (params: RowMoveEventParams) => boolean | void;
  dragEnd?: (params: RowMoveEventParams) => boolean | void;
  dragTemplate?: OptionCallback;
}

interface RowMoveEventParams {
  moveItems: any[];
  dropItemIdx: number;
  position: 'before' | 'after' | 'inside';
}`,properties:[{name:`enabled`,type:`boolean`,required:!0,default:`false`,description:`Enables row drag & drop.`},{name:`enabledDragHandle`,type:`boolean`,required:!1,description:`Restricts dragging to a handle element rather than the whole row.`},{name:`dragHandle`,type:`string`,required:!1,description:`Field name whose cell acts as the drag handle.`},{name:`draggable`,type:`(rowData: any, rowIndex: number) => boolean`,required:!1,description:`Dynamically controls whether a given row can be dragged.`},{name:`allowChangeParent`,type:`boolean`,required:!1,default:`false`,description:`In tree mode, allows a dragged row to be dropped under a different parent.`,related:[{label:`Tree Grid guide`,href:`/guide/tree-grid`}]},{name:`dragStart`,type:`(params: { moveItems: any[] }) => boolean | void`,required:!1,description:"Called when a drag begins. `params.moveItems` is the array of rows being dragged. Returning false cancels the drag."},{name:`dragOver`,type:`(params: RowMoveEventParams) => boolean | void`,required:!1,description:"Called while dragging over a potential drop target. `params.dropItemIdx` is the row index under the pointer, `params.position` is before/after/inside. Returning false disallows dropping there."},{name:`drop`,type:`(params: RowMoveEventParams) => boolean | void`,required:!1,description:`Called when the drop occurs. Returning false cancels the drop and the row(s) return to their original position.`},{name:`dragEnd`,type:`(params: RowMoveEventParams) => boolean | void`,required:!1,description:`Called after the drag ends, regardless of whether the drop succeeded.`},{name:`dragTemplate`,type:`OptionCallback`,required:!1,description:`Renders custom HTML/content for the drag ghost element.`}],usageExample:`body: {
  rowMove: {
    enabled: true,
    dragHandle: 'name',
    dragOver: ({ dropItemIdx, position }) => {
      // return false to forbid dropping at this position
    },
    drop: ({ moveItems, dropItemIdx, position }) => {
      console.log('dropped', moveItems, dropItemIdx, position);
    },
  },
}`},{slug:`tree-options`,title:`TreeOptions`,group:`core`,summary:`Enables and configures tree mode. Set as GridOptions.tree; omit entirely for list mode.`,sourceFile:`src/types/GridOptions.d.ts, src/service/TreeDataManager.ts`,typeSignature:`interface TreeOptions {
  idField: string;
  parentIdField: string;
  childrenField?: string;
  expandDepth?: number;
  defaultExpandedIds?: RowId[];
  isFlatData?: boolean;
  treeNodeIconClass?: OptionCallback;
  hasChildrenField?: string;
  lazyLoad?: (item: any, signal: AbortSignal) => Promise<any[]>;
}`,properties:[{name:`idField`,type:`string`,required:!0,default:`'id' (runtime fallback in TreeDataManager)`,description:`Field that uniquely identifies each row.`},{name:`parentIdField`,type:`string`,required:!0,default:`'pid' (runtime fallback in TreeDataManager)`,description:`Field referencing the parent row's id. Root rows typically use null/undefined/0.`},{name:`childrenField`,type:`string`,required:!1,default:`'children'`,description:`Field holding the array of child rows when data is already nested.`},{name:`expandDepth`,type:`number`,required:!1,description:`Depth automatically expanded on first render (0 = only root nodes).`},{name:`defaultExpandedIds`,type:`RowId[]`,required:!1,description:`Specific row ids to expand initially, independent of expandDepth.`},{name:`isFlatData`,type:`boolean`,required:!1,description:`Set true when items are a flat array with idField/parentIdField instead of nested children arrays; the grid builds the tree structure for you.`},{name:`treeNodeIconClass`,type:`OptionCallback`,required:!1,description:`Returns a CSS class applied to a node's icon, based on node state (leaf/expanded/depth/etc).`},{name:`hasChildrenField`,type:`string`,required:!1,default:`'hasChildren'`,description:`With lazyLoad, marks rows that have unloaded children as expandable even when children is empty.`},{name:`lazyLoad`,type:`(item: any, signal: AbortSignal) => Promise<any[]>`,required:!1,description:`Loads children on first expansion. Loaded rows have read status; a rejected request can be retried. setItems() and destroy() abort pending requests.`,related:[{label:`Lazy tree example`,href:`/examples/uitest-treeLazyLoad`}]}],usageExample:`tree: {
  idField: 'id',
  parentIdField: 'parentId',
  expandDepth: 1,
  defaultExpandedIds: ['1', '1-1'],
  treeNodeIconClass: (item) => (item.$isLeaf ? 'dg-file' : 'dg-folder'),
}`},{slug:`summary-options`,title:`SummaryOptions`,group:`core`,summary:`Configures one or more summary rows shown above/below the body. Set as GridOptions.summary.`,sourceFile:`src/types/Summary.d.ts, src/defaultGridOption.ts`,typeSignature:`interface SummaryOptions {
  height: number | number[];
  position: VerticalPosition;   // 'top' | 'bottom'
  items: SummaryItem[][];
}

interface SummaryItem extends FieldItem {
  expression: string | OptionCallback;
  displayFormat?: DisplayFormatOptions;
}`,properties:[{name:`item.name`,type:`string`,required:!1,description:`Legacy summary column name. field takes precedence.`},{name:`item.field`,type:`string`,required:!1,description:`Column where the aggregate is displayed.`},{name:`height`,type:`number | number[]`,required:!0,default:`28`,description:`Summary row height, or per-row heights when multiple summary rows are configured.`},{name:`position`,type:`'top' | 'bottom'`,required:!0,default:`'bottom'`,description:`Whether the summary row(s) render above or below the body.`},{name:`items`,type:`SummaryItem[][]`,required:!0,default:`[]`,description:"Each inner array is one summary row of SummaryItem cells (extends FieldItem with `expression`)."},{name:`item.expression`,type:`string | OptionCallback`,required:!0,description:`SummaryItem — aggregation applied to the matching column's values, e.g. 'sum' | 'average' | 'count', or a custom callback.`},{name:`item.displayFormat`,type:`DisplayFormatOptions`,required:!1,description:`SummaryItem — formatting applied to the computed value.`}],usageExample:`summary: {
  position: 'bottom',
  height: 28,
  items: [
    [
      { name: 'name', label: 'Total' },
      { name: 'salary', expression: 'sum', displayFormat: { type: 'number', format: '0,0' } },
    ],
  ],
}`},{slug:`context-menu-options`,title:`ContextMenuOptions`,group:`core`,summary:`Configures the right-click context menu. Set as GridOptions.contextMenu (not set by default).`,sourceFile:`src/types/ContenxtMenu.d.ts`,typeSignature:`interface ContextMenuOptions {
  beforeActivate: OptionCallback;
  disableItem: OptionCallback;
  callback: OptionCallback;
  items: ContextMenuItem[];
  enabledHeader: boolean;
}

interface ContextMenuItem {
  header?: string;
  key?: string;
  disabled?: boolean;
  hotkey?: string;
  label: string;
  checkbox?: boolean;
  callback?: OptionCallback;
  itemClass?: string | OptionCallback;
  divider?: boolean;
  children?: ContextMenuItem[];
}`,properties:[{name:`item.exportOptions`,type:`ExportFileOptions`,required:!1,description:`Per-format file options for built-in export menu actions.`},{name:`beforeActivate`,type:`OptionCallback`,required:!0,description:`Called before the menu opens; can be used to adjust items dynamically.`},{name:`disableItem`,type:`OptionCallback`,required:!0,description:`Called to determine which items should be disabled when the menu opens.`},{name:`callback`,type:`OptionCallback`,required:!0,description:`Called with the clicked item when a menu item is selected.`},{name:`items`,type:`ContextMenuItem[]`,required:!0,description:`Menu item tree.`},{name:`enabledHeader`,type:`boolean`,required:!0,description:`Enables the context menu on the header row as well as the body.`},{name:`item.label`,type:`string`,required:!0,description:`ContextMenuItem — text shown for the item.`},{name:`item.key`,type:`string`,required:!1,description:`ContextMenuItem — identifier passed back in callbacks.`},{name:`item.hotkey`,type:`string`,required:!1,description:`ContextMenuItem — hotkey hint text displayed next to the label.`},{name:`item.checkbox`,type:`boolean`,required:!1,description:`ContextMenuItem — renders the item as a checkbox toggle.`},{name:`item.disabled`,type:`boolean`,required:!1,description:`ContextMenuItem — renders the item in the disabled state.`},{name:`item.callback`,type:`OptionCallback`,required:!1,description:"ContextMenuItem — called as `(item, result)` when this item is clicked, in addition to ContextMenuOptions.callback."},{name:`item.itemClass`,type:`string | OptionCallback`,required:!1,description:"ContextMenuItem — extra CSS class for the item, as a string or `({ item }) => string` callback."},{name:`item.header`,type:`string`,required:!1,description:`ContextMenuItem — declared in the type, but not read by the current context menu renderer (use changeContextMenuHeader() for the header label).`},{name:`item.divider`,type:`boolean`,required:!1,description:`ContextMenuItem — renders a separator line instead of a clickable item.`},{name:`item.children`,type:`ContextMenuItem[]`,required:!1,description:`ContextMenuItem — nested submenu items.`}],usageExample:`contextMenu: {
  enabledHeader: false,
  items: [
    { key: 'copy', label: 'Copy' },
    { divider: true },
    { key: 'delete', label: 'Delete row' },
  ],
  callback: (item) => console.log('menu click', item.key),
}`},{slug:`renderer-info`,title:`RendererInfo (View / Edit)`,group:`renderer`,summary:"Base shape for field.renderer (view) and field.editRenderer (edit), plus the concrete `type` values registered in constantRenders.ts.",sourceFile:`src/types/RendererInfo.d.ts, src/constantRenders.ts, src/constantStyles.ts`,typeSignature:`interface RendererInfo {
  type: string;
  variant?: string;
  click?: OptionCallback;
}

interface ViewRendererInfo extends RendererInfo {
  tooltip?: string;
  refValue?: OptionCallback | any;
  rule?: { minLength: number; maxLength: number; minimum: number; maximum: number };
}

interface EditRendererInfo extends RendererInfo {
  cases?: Array<{ condition: (info: { item: any; field: FieldItem }) => boolean; renderer: EditRendererInfo }>;
  fallback?: EditRendererInfo;
  customOptions?: any;
  required?: boolean;
  regexpType?: RegexpType;          // 'email' | 'url' | 'alpha' | 'alpha-num'
  rule?: {
    minLength: number; maxLength: number;
    minimum: number; exclusiveMinimum: boolean;
    maximum: number; exclusiveMaximum: boolean;
  };
  different?: { field: string; message: string };
  identical?: { field: string; message: string };
  defaultValue?: string;
  listItem?: ValuesInfo;
  validator?: OptionCallback;
  change?: OptionCallback;
  trueValue?: string | boolean;
  falseValue?: string | boolean;
  showLabel?: boolean;
  iconStyle?: string;
  icon?: string;
  downloadLabel?: string;
  exportOptions?: ExportFileOptions;
}`,properties:[{name:`downloadLabel`,type:`string`,required:!1,description:`Download button label for the exportFile toolbar renderer.`},{name:`exportOptions`,type:`ExportFileOptions`,required:!1,description:`Per-format file options for the exportFile toolbar renderer.`},{name:`type`,type:`string`,required:!0,description:`Renderer type key. View: 'text' | 'number' | 'password' | 'dropdown' | 'bar' | 'button' | 'html' | 'image' | 'link' | 'sparkline' | 'sparklineBar' | 'tree' | 'custom'. Edit: 'text' | 'number' | 'password' | 'textarea' | 'dropdown' | 'checkbox' | 'switch' | 'range' | 'date' | 'dependent' | 'custom'.`},{name:`cases`,type:`Array<{ condition: ({ item, field }) => boolean; renderer: EditRendererInfo }>`,required:!1,description:`Edit dependent renderer: tests conditions in order against the current row and column; the first match chooses its editor. Nested dependent, checkbox, switch, range and custom editors are unsupported.`,related:[{label:`Dependent renderer example`,href:`/examples/uitest-dependentRenderer`}]},{name:`fallback`,type:`EditRendererInfo`,required:!1,default:`{ type: 'text' }`,description:`Edit dependent renderer: editor used when no case matches.`},{name:`variant`,type:`string`,required:!1,description:`Predefined style variant for renderers that support it. Currently only 'switch' does, with 'box' | 'round' (see constantStyles.ts RENDERER_VARIANTS).`},{name:`click`,type:`OptionCallback`,required:!1,description:`Click handler for clickable renderers (e.g. button, link).`},{name:`listItem`,type:`ValuesInfo`,required:!1,description:`Option list for dropdown/choice-style renderers: { labelField, valueField, list, multiple, orientation, includeAllOption }.`},{name:`refValue`,type:`OptionCallback | any`,required:!1,description:"View — reference data used by view renderers (bar, button, dropdown, html, image, link, sparkline) to resolve what to display. A function is called as `(field, value, rowItem)`, a string is used as `{ label }`, and an object is looked up by the cell value (`refValue[value]`)."},{name:`tooltip`,type:`string`,required:!1,description:`View — tooltip text. Declared in the type, but not yet read by the current renderers.`},{name:`trueValue`,type:`string | boolean`,required:!1,default:`true`,description:`Edit — value written back when a checkbox/switch is on.`},{name:`falseValue`,type:`string | boolean`,required:!1,default:`false`,description:`Edit — value written back when a checkbox/switch is off.`},{name:`showLabel`,type:`boolean`,required:!1,default:`false`,description:`Shows the on/off label text inside switch-style renderers.`},{name:`change`,type:`OptionCallback`,required:!1,description:"Edit — called with `{ field, evt, item, value }` when the edited value changes; returning false cancels the change."},{name:`validator`,type:`OptionCallback`,required:!1,description:`Custom validation function for edit renderers.`},{name:`required`,type:`boolean`,required:!1,description:`Marks the edit renderer as required for validation.`},{name:`regexpType`,type:`'email' | 'url' | 'alpha' | 'alpha-num'`,required:!1,description:`Built-in regex validation preset.`},{name:`rule.minLength`,type:`number`,required:!1,description:`Edit — minimum string length checked on validation.`},{name:`rule.maxLength`,type:`number`,required:!1,description:`Edit — maximum string length checked on validation.`},{name:`rule.minimum`,type:`number`,required:!1,description:`Minimum numeric value. Edit: checked on validation and set as the number input's min. View: lower bound of the 'bar' renderer (default 0).`},{name:`rule.maximum`,type:`number`,required:!1,description:`Maximum numeric value. Edit: checked on validation and set as the number input's max. View: upper bound of the 'bar' renderer (default 100).`},{name:`rule.exclusiveMinimum`,type:`boolean`,required:!1,description:`Edit — when true, the value must be strictly greater than rule.minimum.`},{name:`rule.exclusiveMaximum`,type:`boolean`,required:!1,description:`Edit — when true, the value must be strictly less than rule.maximum.`},{name:`different.field`,type:`string`,required:!1,description:`Edit — name of another field in the same row; validation fails when this cell's value equals that field's value.`},{name:`different.message`,type:`string`,required:!1,description:"Edit — validation message used when the `different` check fails."},{name:`identical.field`,type:`string`,required:!1,description:`Edit — name of another field in the same row to compare this cell's value against.`},{name:`identical.message`,type:`string`,required:!1,description:"Edit — validation message used when the `identical` check fails."},{name:`defaultValue`,type:`string`,required:!1,description:`Edit — declared in the type; the built-in renderers read field.defaultValue instead.`},{name:`customOptions`,type:`any`,required:!1,description:`Edit — free-form options passed through for custom edit renderers. Not read by the built-in renderers.`},{name:`icon`,type:`string`,required:!1,description:`Icon name from the built-in icon set, used by toolbar button renderers.`},{name:`iconStyle`,type:`string`,required:!1,description:"CSS class for a toolbar button icon, used when `icon` is not set."}],usageExample:`{
  name: 'active',
  label: 'Active',
  renderer: { type: 'switch' },
  editRenderer: { type: 'switch', variant: 'round', trueValue: true, falseValue: false },
}`},{slug:`grid-instance`,title:`DaraGrid (instance API)`,group:`instance`,summary:"Public methods available on a DaraGrid instance created via `DaraGrid.create(element, options)` or `new DaraGrid(element, options)`.",sourceFile:`src/DaraGrid.ts`,typeSignature:`class DaraGrid {
  static VERSION: string;
  constructor(gridElement: HTMLElement, options: GridOptions, message?: Message);
  static create(gridElement: HTMLElement, options: GridOptions, message?: Message): DaraGrid;
  static instance(eleOrId: HTMLElement | string): DaraGrid | null;
  static message(message: Message): void;
  static setDefaultOptions(options: GridOptions): void;
  static setIcons(icons: any): void;
  static extractRowId(item: Record<string, unknown> | null | undefined): RowId | undefined;
  extractRowId(item: Record<string, unknown> | null | undefined): RowId | undefined;

  getOptions(): GridOptions;
  instanceId(): string;
  getFields(): FieldItem[];
  getItems(): any[];
  hideLayer(): void;
  setFocusOut(): void;
  getToolbarValues(): any;
  setToolbarValues(values: any): void;
  getItemsByIndexs(indexs: number[]): any[];
  selectRowById(rowId: RowId, opts: RowSelectOptions): void;
  getItemById(rowId: RowId): any;
  getItemsByIds(rowIds: RowId[]): any[];
  setPaging(paging: PagingInfo): void;
  setItems(items: any[]): void;
  updateItems(items: Record<string, any>[]): number;
  clearItems(): void;
  addItems(items: any[], addOpts?: AddRowOptions): void;
  createItem(item: any, addOpts?: AddRowOptions): void;
  removeItems(ids: any[]): void;
  setSize(width: number, height: number): void;
  getSelection(numberFieldSummary?: boolean): any;
  getSelectedRows(): any[];
  getSelectedRowIds(): RowId[];
  getCheckedItems(names?: string | string[]): any;
  getCheckedIds(): any[];
  getCheckedItemByName(name: string): any[];
  setAllCheckedItems(checked: boolean): void;
  setCheckedItemByValue(name: string, values: any): void;
  addCheckedItemByValue(name: string, values: any): void;
  unCheckedItemByValue(name: string, values: any): void;
  getChangedItems(): any[];
  setTheme(themeName?: ThemeType | ''): void;
  setStyle(styleName: BodyStyle): void;
  getGridHeight(): number;
  copyData(): void;
  changeContextMenuHeader(label: string): void;
  expandAll(): void;
  collapseAll(): void;
  search(searchText: string, opts: SearchMode): any;
  destroy(): void;
  getAllItems: () => Record<string, any>[];
  exportPdf: (options: PdfExportOptions = {}) => Promise<Blob>;
  exportCsv: (options: CsvExportOptions = {}) => Promise<Blob>;
  exportJson: (options: JsonExportOptions = {}) => Promise<Blob>;
  exportExcel: (options: ExcelExportOptions = {}) => Promise<Blob>;
  load: (params?: RemoteParams, options?: LoadOptions) => Promise<LoadResult | null>;
  searchRemote: (params: RemoteParams, options?: LoadOptions) => Promise<LoadResult | null>;
  loadMore: () => Promise<LoadResult | null>;
  reload: (options?: LoadOptions) => Promise<LoadResult | null>;
  save: () => Promise<SaveSummary | null>;
  removeRemote: (options?: RemoveOptions) => Promise<RemoveSummary | null>;
}`,properties:[{name:`getAllItems`,type:`() => Record<string, any>[]`,required:!0,description:`Returns all source rows, including rows outside the current view.`},{name:`exportPdf`,type:`(options: PdfExportOptions = {}) => Promise<Blob>`,required:!0,description:`Exports grid data as PDF and returns a Promise<Blob>. Options control the exported data and download.`},{name:`exportCsv`,type:`(options: CsvExportOptions = {}) => Promise<Blob>`,required:!0,description:`Exports grid data as CSV and returns a Promise<Blob>. Options control the exported data and download.`},{name:`exportJson`,type:`(options: JsonExportOptions = {}) => Promise<Blob>`,required:!0,description:`Exports grid data as JSON and returns a Promise<Blob>. Options control the exported data and download.`},{name:`exportExcel`,type:`(options: ExcelExportOptions = {}) => Promise<Blob>`,required:!0,description:`Exports grid data as XLSX and returns a Promise<Blob>. Options control the exported data and download.`},{name:`load`,type:`(params?: RemoteParams, options?: LoadOptions) => Promise<LoadResult | null>`,required:!0,description:`Loads remote rows. Omitted params reuse the last conditions. Unsaved changes reject with UNSAVED_CHANGES unless discardChanges is true. Cancellation or a superseding load returns null.`},{name:`searchRemote`,type:`(params: RemoteParams, options?: LoadOptions) => Promise<LoadResult | null>`,required:!0,description:`Loads remote rows with new search conditions, starting from the first page.`},{name:`loadMore`,type:`() => Promise<LoadResult | null>`,required:!0,description:`Loads the next infinite-scroll page. Returns null when already loading, at the end, canceled, or outside infinite mode.`},{name:`reload`,type:`(options?: LoadOptions) => Promise<LoadResult | null>`,required:!0,description:`Repeats the last query and page. Infinite mode reloads from the first page.`},{name:`save`,type:`() => Promise<SaveSummary | null>`,required:!0,description:`Saves created, updated and deleted rows. Successful rows are committed and undo/redo history is cleared; failed rows retain changes.`},{name:`removeRemote`,type:`(options?: RemoveOptions) => Promise<RemoveSummary | null>`,required:!0,description:`Deletes selected rows or rowIds remotely. Unsaved new rows are discarded locally without a request.`},{name:`create`,type:`static (element, options, message?) => DaraGrid`,required:!0,description:"Creates and returns a new grid instance mounted in `element`."},{name:`instance`,type:`static (elementOrId) => DaraGrid | null`,required:!0,description:`Looks up a previously created grid instance by its container element or instance id.`},{name:`message`,type:`static (message: Message) => void`,required:!0,description:`Sets the global i18n message dictionary used by every grid instance.`},{name:`setDefaultOptions`,type:`static (options: GridOptions) => void`,required:!0,description:"Deep-merges `options` into the global default options. Applies to every grid created afterwards; options passed to create() still take precedence.",related:[{label:`GridOptions`,href:`/api/grid-options`}]},{name:`setIcons`,type:`static (icons: any) => void`,required:!0,description:`Overrides the built-in icon set (e.g. toolbar button icons) used by every grid instance.`},{name:`getOptions`,type:`() => GridOptions`,required:!0,description:`Returns the fully-merged GridOptions currently in effect.`},{name:`instanceId`,type:`() => string`,required:!0,description:`Returns this grid instance's unique id, used by DaraGrid.instance() to look it up again.`},{name:`getFields`,type:`() => FieldItem[]`,required:!0,description:`Returns the current column (FieldItem) definitions.`},{name:`getItems`,type:`() => any[]`,required:!0,description:`Returns all row data currently in the grid.`},{name:`setItems`,type:`(items: any[]) => void`,required:!0,description:`Replaces all row data.`},{name:`updateItems`,type:`(items: Record<string, any>[]) => number`,required:!0,description:`Updates existing rows by rowIdField with only the supplied fields and returns the count of changed rows. Requires rowIdField; duplicate or missing row IDs and internal fields cause an error. Does not mark rows edited or add undo history.`},{name:`extractRowId`,type:`static/instance (item: Record<string, unknown> | null | undefined) => RowId | undefined`,required:!0,description:`Returns the grid internal row ID from a row object, or undefined when absent. Does not read the user data id field.`},{name:`clearItems`,type:`() => void`,required:!0,description:`Removes all rows.`},{name:`addItems`,type:`(items: any[], addOpts?: AddRowOptions) => void`,required:!0,description:"Adds rows. `addOpts` = { rowId?, position?: 'before' | 'after' | 'inside' } to target a specific existing row (e.g. for tree insertion)."},{name:`createItem`,type:`(item: any, addOpts?: AddRowOptions) => void`,required:!0,description:`Adds a single new row, same positioning semantics as addItems.`},{name:`removeItems`,type:`(ids: any[]) => void`,required:!0,description:`Removes rows by their row-id values.`},{name:`getChangedItems`,type:`() => any[]`,required:!0,description:`Returns only rows with a pending create/update/delete state.`},{name:`setPaging`,type:`(paging: PagingInfo) => void`,required:!0,description:`Updates the paging state used by the footer/paging UI.`,related:[{label:`PagingParam`,href:`/api/paging-param`}]},{name:`getItemById`,type:`(rowId: RowId) => any`,required:!0,description:`Looks up a row by its row id.`},{name:`getItemsByIds`,type:`(rowIds: RowId[]) => any[]`,required:!0,description:`Looks up rows by row id.`},{name:`getItemsByIndexs`,type:`(indexs: number[]) => any[]`,required:!0,description:`Looks up row data by view-row index.`},{name:`selectRowById`,type:`(rowId: RowId, opts: RowSelectOptions) => void`,required:!0,description:"Programmatically selects a row by id; `opts.scrollIntoView` controls auto-scroll."},{name:`getSelection`,type:`(numberFieldSummary?: boolean) => any`,required:!0,description:`Returns the current selection data (and optional numeric-field summary) based on selectionMode.`,related:[{label:`Selection guide`,href:`/guide/selection`}]},{name:`getSelectedRows`,type:`() => any[]`,required:!0,description:`Returns the currently selected row objects.`},{name:`getSelectedRowIds`,type:`() => RowId[]`,required:!0,description:`Returns the currently selected row ids.`},{name:`getCheckedItems`,type:`(names?: string | string[]) => any`,required:!0,description:`Returns checked-row data, optionally limited to given field names.`},{name:`getCheckedIds`,type:`() => any[]`,required:!0,description:`Returns checked-row ids.`},{name:`getCheckedItemByName`,type:`(name: string) => any[]`,required:!0,description:`Returns the given field's value for every currently checked row, e.g. name: 'id' returns the checked rows' ids.`},{name:`setAllCheckedItems`,type:`(checked: boolean) => void`,required:!0,description:`Checks or unchecks every row.`},{name:`setCheckedItemByValue`,type:`(name: string, values: any) => void`,required:!0,description:"Sets the checked state for rows whose `name` field matches `values`."},{name:`addCheckedItemByValue`,type:`(name: string, values: any) => void`,required:!0,description:"Adds to the checked state for rows whose `name` field matches `values`."},{name:`unCheckedItemByValue`,type:`(name: string, values: any) => void`,required:!0,description:"Clears the checked state for rows whose `name` field matches `values`."},{name:`setTheme`,type:`(themeName?: ThemeType | '') => void`,required:!0,description:`Switches the grid theme ('light' | 'dark') at runtime. Call it with no argument to clear the per-grid theme and follow the data-daracl-theme attribute again.`},{name:`setStyle`,type:`(styleName: BodyStyle) => void`,required:!0,description:`Switches the body style preset at runtime.`},{name:`setSize`,type:`(width: number, height: number) => void`,required:!0,description:`Resizes the grid programmatically.`},{name:`expandAll`,type:`() => void`,required:!0,description:`Expands every tree node (tree mode only).`,related:[{label:`Tree Grid guide`,href:`/guide/tree-grid`}]},{name:`collapseAll`,type:`() => void`,required:!0,description:`Collapses every tree node (tree mode only).`,related:[{label:`Tree Grid guide`,href:`/guide/tree-grid`}]},{name:`search`,type:`(searchText: string, opts: SearchMode) => any`,required:!0,description:`Runs a search programmatically with the same options shape as SearchOptions.`},{name:`copyData`,type:`() => void`,required:!0,description:`Copies the current selection to the clipboard.`},{name:`changeContextMenuHeader`,type:`(label: string) => void`,required:!0,description:`Updates the context menu header label at runtime.`,related:[{label:`ContextMenuOptions`,href:`/api/context-menu-options`}]},{name:`getToolbarValues`,type:`() => any`,required:!0,description:`Reads the current toolbar item values.`},{name:`setToolbarValues`,type:`(values: any) => void`,required:!0,description:`Writes toolbar item values.`},{name:`getGridHeight`,type:`() => number`,required:!0,description:`Returns the grid's current rendered height in pixels.`},{name:`hideLayer`,type:`() => void`,required:!0,description:`Closes any open floating layer (dropdown/popup/etc).`},{name:`setFocusOut`,type:`() => void`,required:!0,description:`Runs the grid's focus-out handling (e.g. closing open layers) as if the grid had lost focus.`},{name:`destroy`,type:`() => void`,required:!0,description:`Tears down the grid instance and its DOM/listeners.`}],usageExample:`const grid = DaraGrid.create(el, options);

grid.setItems(newItems);
const selected = grid.getSelectedRows();
grid.setTheme('dark');
grid.destroy();`}],br=Object.fromEntries(yr.map(e=>[e.slug,e])),xr=[{name:`id`,label:`ID`,width:60,align:`center`},{name:`name`,label:`Name`,width:120},{name:`position`,label:`Position`,width:160},{name:`department`,label:`Department`,width:130},{name:`email`,label:`Email`,width:200},{name:`age`,label:`Age`,width:70,align:`right`},{name:`salary`,label:`Salary`,width:110,align:`right`},{name:`joinDate`,label:`Join Date`,width:110}],Sr=[{id:1,name:`John Carter`,position:`Frontend Engineer`,department:`Platform`,email:`john.carter@example.com`,age:34,salary:82e3,joinDate:`2019-03-14`,active:!0},{id:2,name:`Emma Wilson`,position:`UX Designer`,department:`Design`,email:`emma.wilson@example.com`,age:29,salary:71e3,joinDate:`2021-07-01`,active:!0},{id:3,name:`Michael Lee`,position:`Backend Engineer`,department:`Platform`,email:`michael.lee@example.com`,age:41,salary:98e3,joinDate:`2016-11-20`,active:!0},{id:4,name:`Sophia Park`,position:`Product Manager`,department:`Product`,email:`sophia.park@example.com`,age:37,salary:105e3,joinDate:`2018-01-09`,active:!0},{id:5,name:`David Kim`,position:`Mobile Engineer`,department:`Platform`,email:`david.kim@example.com`,age:33,salary:87e3,joinDate:`2020-05-18`,active:!1},{id:6,name:`Olivia Chen`,position:`QA Engineer`,department:`Quality`,email:`olivia.chen@example.com`,age:27,salary:65e3,joinDate:`2022-02-28`,active:!0},{id:7,name:`James Song`,position:`Fullstack Engineer`,department:`Platform`,email:`james.song@example.com`,age:35,salary:93e3,joinDate:`2017-09-05`,active:!0},{id:8,name:`Grace Bae`,position:`Product Manager`,department:`Product`,email:`grace.bae@example.com`,age:31,salary:99e3,joinDate:`2019-12-02`,active:!0},{id:9,name:`Daniel Han`,position:`Data Engineer`,department:`Data`,email:`daniel.han@example.com`,age:39,salary:101e3,joinDate:`2015-06-30`,active:!0},{id:10,name:`Ava Jung`,position:`Designer`,department:`Design`,email:`ava.jung@example.com`,age:26,salary:62e3,joinDate:`2023-01-16`,active:!0},{id:11,name:`Ethan Yoon`,position:`DevOps Engineer`,department:`Platform`,email:`ethan.yoon@example.com`,age:36,salary:96e3,joinDate:`2018-08-22`,active:!1},{id:12,name:`Mia Cho`,position:`Data Analyst`,department:`Data`,email:`mia.cho@example.com`,age:28,salary:68e3,joinDate:`2021-10-11`,active:!0}],Cr=[`John`,`Emma`,`Michael`,`Sophia`,`David`,`Olivia`,`James`,`Grace`,`Daniel`,`Ava`,`Ethan`,`Mia`,`Lucas`,`Chloe`,`Henry`,`Isabella`,`Noah`,`Amelia`,`Leo`,`Charlotte`],wr=[`Carter`,`Wilson`,`Lee`,`Park`,`Kim`,`Chen`,`Song`,`Bae`],Tr=Array.from({length:160},(e,t)=>{let n=Sr[t%Sr.length],r=Cr[t%Cr.length],i=wr[Math.floor(t/Cr.length)],a=t*7%12;return{...n,id:t+1,name:r+` `+i,email:r.toLowerCase()+`.`+i.toLowerCase()+`@example.com`,age:25+a+t%9,salary:n.salary+a*2400+t%7*500,joinDate:2025-a+`-`+String(1+t*5%12).padStart(2,`0`)+`-`+String(1+t*3%28).padStart(2,`0`),active:t%17!=0}}),Er=[{name:`id`,label:`ID`,width:80},{name:`name`,label:`Name`,width:160},{name:`age`,label:`Age`,width:100}],Dr=Tr.map(({id:e,name:t,age:n})=>({id:e,name:t,age:n})),Or=[`Platform`,`Design`,`Product`,`Quality`,`Data`].flatMap((e,t)=>{let n=String(t+1);return[{id:n,parentId:null,name:e,type:`folder`},...[`Planning`,`Operations`].flatMap((e,r)=>{let i=n+`-`+(r+1);return[{id:i,parentId:n,name:e,type:`folder`},...Array.from({length:12},(e,n)=>({id:i+`-`+(n+1),parentId:i,name:`2026-`+String(n+1).padStart(2,`0`)+`-`+(r?`monthly-report`:`budget-review`)+`.xlsx`,type:`file`,size:24+(t*31+r*17+n*13)%480+` KB`}))]})]}),kr=Or.filter(e=>e.parentId===null).map(e=>({...e,children:Or.filter(t=>t.parentId===e.id).map(e=>({...e,children:Or.filter(t=>t.parentId===e.id).map(e=>({...e}))}))})),Ar=new URL(`NotoSansKR-Regular-CGmCQiV6.ttf`,import.meta.url).href,jr=[{slug:`uitest-asideRowCheck`,title:`행 체크박스`,file:`asideRowCheck.html`,files:[`asideRowCheck.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/asideRowCheck.js`,`asset/pages/asideRowCheck.js`],initialSource:{file:`asset/pages/asideRowCheck.js`,code:`var gridObj;

function loadGrid(initFlag) {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem, message) {
  gridObj = Daracl.grid.create(
    element,
    {
      editable: true,
      style: 'striped',
      selectionMode: 'multiRow', // row , cell , multiRow , multiCell	// 선택 방법.
      theme: G_GRID_THEME,
      aside: {
        lineNumber: { enabled: true },
        rowCheckbox: {
          enabled: true,
          width: 27,
          checkOnRowSelect: true,
        },
        modifyInfo: { enabled: true },
      },
      fields: colItem,
      items: aaa,
    },
    message,
  );
}
`}},{slug:`uitest-builder-builder`,title:`그리드 빌더`,file:`builder/builder.html`,files:[`builder/builder.html`,`builder/builder.js`,`data/builder/index.js`,`data/builder/products.json`,`data/builder/employees.json`,`data/builder/settings.json`],initialSource:{file:`builder/builder.js`,code:`import { datasets, settings } from '../data/builder/index.js';
import { BODY_STYLE } from '/src/constantStyles.ts';
import { DaraGrid } from '/src/index.ts';

const $ = (id) => document.getElementById(id);
let grid;
let timer;
let generated = '';
let availableFields = [];
$('preset').replaceChildren(...settings.types.map((type) => new Option(type.label, type.value)));
$('dataset').replaceChildren(...datasets.map((data) => new Option(data.label, data.id)));
$('bodyStyle').replaceChildren(...Object.keys(BODY_STYLE).map((style) => new Option(style, style)));

function syncFieldChoices(fields) {
  const leaves = [];
  function collect(list) {
    if (!Array.isArray(list)) return;
    for (const field of list) {
      if (!field || typeof field !== 'object') continue;
      if (field.children?.length) collect(field.children);
      else if (typeof field.name === 'string' && field.name.trim() && !leaves.some((item) => item.name === field.name))
        leaves.push(field);
    }
  }
  collect(fields);
  for (const [id, fallback] of [
    ['groupField', 'category'],
    ['sumField', 'amount'],
  ]) {
    const select = $(id);
    const previous = select.value;
    select.replaceChildren(
      ...leaves.map((field) => new Option(\`\${field.label ?? field.name} (\${field.name})\`, field.name)),
    );
    const preferred = leaves.some((field) => field.name === previous) ? previous : fallback;
    if (leaves.some((field) => field.name === preferred)) select.value = preferred;
    select.disabled = leaves.length === 0;
  }
}

function syncColumnChoices(fields) {
  availableFields = fields;
  $('columns').replaceChildren(...fields.map((field) => new Option(field.label ?? field.name, field.name, true, true)));
}

function sample(type) {
  const data = datasets.find((item) => item.id === $('dataset').value) ?? datasets[0];
  const fields = JSON.parse(JSON.stringify(data.fields));
  let items = JSON.parse(JSON.stringify(data.items));
  if (type === 'tree') {
    fields.find((field) => field.name === data.treeField).renderer = { type: 'tree' };
    const groups = new Map();
    for (const item of items) {
      const key = item[data.groupField];
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    }
    items = [...groups].map(([label, children], index) => ({
      id: \`parent-\${index}\`,
      [data.groupField]: label,
      [data.treeField]: label,
      children,
    }));
  }
  if (type === 'chart')
    fields.find((field) => field.name === data.chartField).renderer = { type: 'bar', rule: { ...settings.chart } };
  $('fields').value = JSON.stringify(fields, null, 2);
  $('items').value = JSON.stringify(items, null, 2);
  syncFieldChoices(fields);
  syncColumnChoices(fields);
  $('groupField').value = data.groupField;
  $('sumField').value = data.sumField;
}

function number(id) {
  const input = $(id);
  if (!input.checkValidity() || input.value === '')
    throw new Error(\`\${input.parentElement.firstChild.textContent.trim()} 값을 확인하세요.\`);
  return Number(input.value);
}

function options() {
  const fields = JSON.parse($('fields').value);
  const items = JSON.parse($('items').value);
  if (!Array.isArray(fields) || fields.length === 0) throw new Error('fields는 컬럼이 하나 이상인 배열이어야 합니다.');
  const names = new Set();
  function validateFields(list) {
    list.forEach((field) => {
      if (!field || typeof field !== 'object' || Array.isArray(field)) throw new Error('각 컬럼은 객체여야 합니다.');
      if (field.children?.length) return validateFields(field.children);
      if (typeof field.name !== 'string' || !field.name.trim() || names.has(field.name))
        throw new Error('컬럼 name은 비어 있지 않은 고유 문자열이어야 합니다.');
      names.add(field.name);
    });
  }
  validateFields(fields);
  syncFieldChoices(fields);
  function validateItems(list) {
    if (!Array.isArray(list) || list.some((item) => !item || typeof item !== 'object' || Array.isArray(item)))
      throw new Error('items는 행 객체의 배열이어야 합니다.');
    for (const item of list) if (item.children != null) validateItems(item.children);
  }
  validateItems(items);
  const type = $('preset').value;
  const groupField = $('groupField').value.trim();
  const sumField = $('sumField').value.trim();
  if (['group', 'rowspan'].includes(type) && !names.has(groupField))
    throw new Error('그룹 / 병합 필드는 fields에 존재해야 합니다.');
  if (type === 'group' && !names.has(sumField)) throw new Error('합계 필드는 fields에 존재해야 합니다.');
  const fixed = number('fixed');
  if (fixed > names.size) throw new Error('고정 열 수는 전체 컬럼 수 이하여야 합니다.');
  const paging = $('paging').checked;
  const result = {
    theme: $('theme').value,
    style: $('bodyStyle').value,
    height: number('height'),
    editable: $('editable').checked,
    fixedLeftIndex: fixed,
    header: { view: $('header').checked },
    body: { row: { height: number('rowHeight') } },
    aside: { lineNumber: { enabled: $('lineNumber').checked }, rowCheckbox: { enabled: $('checkbox').checked } },
    footer: { enabled: paging, paging: { enabled: paging } },
    paging: { page: 1, pageSize: number('pageSize') },
    fields,
    items,
  };
  if (type === 'group') {
    result.groupingFields = [groupField];
    result.groupSummaryFields = [{ field: sumField, expression: $('summaryExpression').value }];
    result.showGroupSummary = $('showGroupSummary').checked;
    result.showGrandSummary = $('showGrandSummary').checked;
  }
  if (type === 'rowspan') result.rowSpanFields = [groupField];
  if (type === 'tree') result.tree = { ...settings.tree };
  return result;
}

function apply() {
  clearTimeout(timer);
  try {
    const value = options();
    const code = JSON.stringify(value, null, 2);
    // 생성에 성공한 새 인스턴스로 교체하여 잘못된 설정 입력 시 기존 미리보기를 유지한다.
    const host = document.createElement('div');
    host.style.width = '100%';
    $('preview').appendChild(host);
    let next;
    try {
      next = DaraGrid.create(host, value);
    } catch (error) {
      DaraGrid.instance(host)?.destroy();
      host.remove();
      throw error;
    }
    grid?.destroy();
    for (const child of [...$('preview').children]) if (child !== host) child.remove();
    grid = next;
    generated = code;
    $('code').textContent = generated;
    $('error').textContent = '';
    $('status').textContent = \`\${$('preset').selectedOptions[0].textContent} · \${
      value.fields.length
    }개 컬럼 · 적용 완료\`;
    $('expand').hidden = $('collapse').hidden = $('preset').value !== 'tree';
  } catch (error) {
    $('error').textContent = \`적용 실패: \${error.message}\`;
  }
}

$('options').addEventListener('submit', (event) => {
  event.preventDefault();
  apply();
});
$('options').addEventListener('input', (event) => {
  if (['preset', 'dataset', 'columns'].includes(event.target.id)) return;
  if (event.target.id === 'fields') {
    try {
      const fields = JSON.parse($('fields').value);
      if (Array.isArray(fields)) {
        syncFieldChoices(fields);
        syncColumnChoices(fields);
      }
    } catch {
      /* 편집 중인 불완전한 JSON은 적용 시 오류로 표시한다. */
    }
  }
  clearTimeout(timer);
  if ($('auto').checked) timer = setTimeout(apply, 400);
});
$('preset').addEventListener('change', () => {
  sample($('preset').value);
  if ($('auto').checked) apply();
});
$('dataset').addEventListener('change', () => {
  sample($('preset').value);
  if ($('auto').checked) apply();
});
$('columns').addEventListener('change', () => {
  const selected = new Set([...$('columns').selectedOptions].map((option) => option.value));
  const fields = availableFields.filter((field) => selected.has(field.name));
  $('fields').value = JSON.stringify(fields, null, 2);
  syncFieldChoices(fields);
  if ($('auto').checked) apply();
});
$('reset').addEventListener('click', () => {
  HTMLFormElement.prototype.reset.call($('options'));
  sample('list');
  apply();
});
$('expand').addEventListener('click', () => grid?.expandAll());
$('collapse').addEventListener('click', () => grid?.collapseAll());
const exportMethods = { excel: 'exportExcel', csv: 'exportCsv', json: 'exportJson', pdf: 'exportPdf' };
const exportButtons = [...document.querySelectorAll('[data-export]')];
for (const button of exportButtons) {
  button.addEventListener('click', async () => {
    if (!grid) return;
    const type = button.dataset.export;
    const label = button.textContent;
    exportButtons.forEach((item) => {
      item.disabled = true;
    });
    $('exportStatus').textContent = \`\${label} 파일 생성 중…\`;
    try {
      await grid[exportMethods[type]]({ fileName: \`grid-preview.\${type === 'excel' ? 'xlsx' : type}\` });
      $('exportStatus').textContent = \`\${label} 다운로드 완료\`;
    } catch (error) {
      $('exportStatus').textContent = \`다운로드 실패: \${error.message}\`;
    } finally {
      exportButtons.forEach((item) => {
        item.disabled = false;
      });
    }
  });
}
$('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(generated);
    $('status').textContent = '옵션 JSON을 복사했습니다.';
  } catch {
    $('status').textContent = '복사할 수 없습니다. 아래 옵션을 직접 선택해 복사하세요.';
  }
});
window.addEventListener('pagehide', () => {
  clearTimeout(timer);
  grid?.destroy();
});
sample('list');
apply();
`}},{slug:`uitest-context-export-file`,title:`컨텍스트 메뉴 파일 다운로드`,file:`context-export-file.html`,files:[`context-export-file.html`,`data/businessFixtures.js`,`asset/pages/context-export-file.js`,`data/examples/excel-export-group.js`,`data/examples/context-export-file.js`],initialSource:{file:`asset/pages/context-export-file.js`,code:`import { DaraGrid } from '/src/index.ts';
import { createExampleFields1, createExampleItems2 } from '../../data/examples/excel-export-group.js';
import { contextItems } from '../../data/examples/context-export-file.js';

DaraGrid.create(document.getElementById('sample'), {
  title: '지역별 매출',
  selectionMode: 'multiCell',
  contextMenu: { items: contextItems },
  groupingFields: ['region', 'category'],
  groupSummaryFields: [{ field: 'quantity', expression: 'sum' }, { field: 'amount', expression: 'sum' }],
  fields: createExampleFields1(),
  items: createExampleItems2(),
});
`}},{slug:`uitest-contextmenu`,title:`컨텍스트 메뉴`,file:`contextmenu.html`,files:[`contextmenu.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/contextmenu.js`,`asset/pages/contextmenu.js`],initialSource:{file:`asset/pages/contextmenu.js`,code:`var gridObj;

function fn_init(initFlag) {
  const jsonInfo = getItem(4, 100, 20);

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  fn_init(true);
});

function gridDraw(element, aaa, colItem) {
  gridObj = Daracl.grid.create(element, {
    selectionMode: 'multiCell', // row , cell , multiRow , multiCell	// 선택 방법.
    theme: G_GRID_THEME,
    height: 480,
    aside: {
      lineNumber: { enabled: true },
    },
    scroll: {
      vertical: {
        enable1: false,
        onUpdate: function (item) {
          // 스크롤 업데이트.
          //console.log(item);
          //return true;
        },
      },
      horizontal: {
        enabledWheel: true,
      },
    },

    fields: colItem,
    items: aaa,

    contextMenu: {
      enabledHeader: true,
      beforeActivate: function (info) {
        const field = info.field;
        const item = info.item;
        if (item) {
          gridObj.changeContextMenuHeader(item[field.name]);
        }
      },
      callback: function (item, checkValue) {
        console.log(item.key, item, checkValue);

        if (item.key == 'copy') {
          gridObj.copyData();
        }
      },
      items: [
        { key: 'refresh', label: '새로고침' },
        {
          divider: true,
        },
        {
          key: 'copy',
          hotkey: 'Ctrl+C',
        },
        {
          key: 'sql_create',
          label: 'sql생성',
          disabled: true,
          children: [
            { key: 'selectStar', label: 'select *' },
            { key: 'select', label: 'select column' },
            { key: 'insert', label: 'insert' },
            { key: 'update', label: 'update' },
            { key: 'delete', label: 'delete' },
            { key: 'drop', label: 'drop' },
          ],
        },
        {
          key: 'exportFile',
          children: [
            { key: 'excel' },
            { key: 'csv' },
            { key: 'pdf' },
            { key: 'json' },
          ],
        },
        {
          key: 'create_ddl',
          label: 'DDL 보기',
          hotkey: 'Ctrl+shift+C',
        },
        {
          key: 'mybatis-sql_create',
          label: 'mybatis Sql생성',
          children: [
            { key: 'mybatis_insert', label: 'insert', mode: 'insert', param_yn: 'Y' },
            { key: 'mybatis_update', label: 'update', mode: 'update', param_yn: 'Y' },
            { key: 'mybatis_delete', label: 'delete', mode: 'delete', param_yn: 'Y' },
          ],
        },
        {
          key: 'export',
          label: '내보내기',
          children: [
            { key: 'export_data', label: '데이타 내보내기' },
            { key: 'export_column', label: '컬럼정보 내보내기' },
          ],
        },
      ],
    },
  });
}
`}},{slug:`uitest-crudRow`,title:`행 추가·수정·삭제`,file:`crudRow.html`,files:[`crudRow.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/crudRow.js`,`asset/pages/crudRow.js`],initialSource:{file:`asset/pages/crudRow.js`,code:`var gridObj;

function loadGrid(initFlag) {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem, message) {
  gridObj = Daracl.grid.create(element, {
    style: 'striped',
    selectionMode: 'multiCell', // row , cell , multiRow , multiCell	// 선택 방법.
    theme: G_GRID_THEME,
    editable: true,
    deleteMode: 'soft',
    aside: {
      lineNumber: { enabled: true },
      rowCheckbox: {
        enabled: true,
        width: 27,
      },
      modifyInfo: { enabled: true },
    },
    fields: colItem,
    items: aaa,
    toolbar: {
      enabled: true,
      height: 40,
      items: [
        [
          {
            position: 'left',
            children: [
              {
                renderer: { type: 'button', icon: 'add' },
                label: '행 추가',
                click(info) {
                  gridObj.createItem({});
                },
              },
              {
                renderer: { type: 'button', icon: 'delete' },
                label: '선택 행 삭제',
                click(info) {
                  gridObj.removeItems(gridObj.getSelectedRowIds());
                },
              },
              {
                renderer: { type: 'button', icon: 'delete' },
                label: '체크된 행 삭제',
                click(info) {
                  gridObj.removeItems(gridObj.getCheckedIds());
                },
              },
            ],
          },
        ],
      ],
    },
  });
}
`}},{slug:`uitest-csv-export`,title:`CSV 내보내기`,file:`csv-export.html`,files:[`csv-export.html`,`data/businessFixtures.js`,`asset/pages/csv-export.js`,`data/examples/csv-export.js`],initialSource:{file:`asset/pages/csv-export.js`,code:`import { fields, createCsvExampleItems } from '../../data/examples/csv-export.js';

import { DaraGrid } from '/src/index.ts';
let grid;
const type = document.getElementById('type');

function create() {
  grid?.destroy();
  const items = createCsvExampleItems();
  const options = { fields: fields.map((field) => ({ ...field })), items };
  if (type.value === 'list') {
    options.footer = { enabled: true, paging: { enabled: true } };
    options.paging = { page: 1, pageSize: 5 };
  } else if (type.value === 'group') {
    options.groupingFields = ['category'];
    options.groupSummaryFields = [{ field: 'amount', expression: 'sum' }];
  } else if (type.value === 'rowspan') {
    options.rowSpanFields = ['category'];
  } else if (type.value === 'chart') {
    options.fields[2].renderer = { type: 'bar', rule: { minimum: 0, maximum: 12000 } };
  } else if (type.value === 'tree') {
    options.tree = { idField: 'id', childrenField: 'children' };
    options.fields[1].renderer = { type: 'tree' };
    options.items = [{ ...items[0], children: items.slice(1) }];
  }
  grid = DaraGrid.create(document.getElementById('sample'), options);
  document.getElementById('status').textContent = '';
}
type.addEventListener('change', create);
document.getElementById('export').addEventListener('click', async (event) => {
  event.target.disabled = true;
  try {
    await grid.exportCsv({
      fileName: \`\${type.value}.csv\`,
      visibleOnly: document.getElementById('visible').checked,
      selectedOnly: document.getElementById('selected').checked,
      includeHiddenColumns: document.getElementById('hidden').checked,
      useFormatter: document.getElementById('formatted').checked,
    });
    document.getElementById('status').textContent = '다운로드 완료';
  } catch (error) {
    document.getElementById('status').textContent = \`실패: \${error.message}\`;
  } finally {
    event.target.disabled = false;
  }
});
create();
`}},{slug:`uitest-demo`,title:`그리드 종합 데모`,file:`demo.html`,files:[`demo.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/examples/demo.js`,`asset/pages/demo.js`,`data/examples/demo-2.js`,`asset/pages/demo-2.js`],initialSource:{file:`asset/pages/demo.js`,code:`var gridObj;

const THEME_KEY = 'grid-theme';
const theme = localStorage.getItem(THEME_KEY);

if (theme) setMainTheme(theme);

function setMainTheme(theme, persist = false) {
  const bodyElement = document.body;

  if (gridObj) gridObj.setTheme(theme);

  bodyElement.setAttribute('data-daracl-theme', theme);

  if (persist) {
    localStorage.setItem(THEME_KEY, theme);
  }
}

function fn_button() {
  const themeElement = document.getElementById('theme');

  themeElement.addEventListener('change', (e) => {
    const value = themeElement.value;

    if (value) {
      setMainTheme(value, true);
    }
  });
}

function loadGrid(initFlag) {
  const themeElement = document.getElementById('theme');

  if (themeElement) themeElement.value = theme ?? 'light';

  if (initFlag) {
    const dgGridSampleConfig = localStorage.getItem('dgGridSampleConfig');

    if (dgGridSampleConfig) {
      try {
        const cfg = JSON.parse(dgGridSampleConfig);

        document.getElementById('dataType').value = cfg.itemType;
        document.getElementById('itemCount').value = cfg.itemCount;
        document.getElementById('cellCount').value = cfg.cellCount;
      } catch (e) {
        console.log('dgGridSampleConfig : ', dgGridSampleConfig, e);
      }
    }
  }

  const itemType = document.getElementById('dataType').value;
  const itemCount = parseInt(document.getElementById('itemCount').value, 10);
  const cellCount = parseInt(document.getElementById('cellCount').value, 10);

  localStorage.setItem('dgGridSampleConfig', JSON.stringify({ itemType, itemCount, cellCount }));

  const jsonInfo = getItem(itemType, itemCount, cellCount);

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);

  /*
    gridDraw(document.getElementById('sample2'), item.aaa, item.colItem, {
      'asdf': ''
      , "no.data": '데이타 없음'
      //,empty: function (){ return '데이타 없음'}

    });
    */
}

document.addEventListener('DOMContentLoaded', function () {
  Daracl.grid.message({ 'no.data': '데이터가 없습니다.', 'select.all': 'ALL' });
  fn_button();
  loadGrid(true);
});

function gridDraw(element, aaa, colItem, message) {
  gridObj = Daracl.grid.create(
    element,
    {
      editable: false,
      style: 'striped',
      selectionMode: 'multiCell', // row , cell , multiRow , multiCell	// 선택 방법.
      enabledWidthFixed: false,
      enabledTooltip: true, // tooltip flag
      theme: G_GRID_THEME,
      fixedLeftIndex: 0,
      fixedRightIndex: 0,
      height: 'auto',
      aside: {
        lineNumber: { enabled: true },
        rowCheckbox: {
          enabled: true,
          //, allowMultiSelect: false
        },
        modifyInfo: { enabled: true },
      },

      header: {
        view: true,
        enabledViewAllLabel: true,
        //, heights: [20, 50, 50]
        sort: {
          //정렬 활성화 여부
          enabled: true,
          // null value 를 항상 끝으로 유지 할지 여부
          //nullsLast: true,
          // custom sorting function
          //,customSorting: ()=>{console.log(arguments)}
        },
        //,height :30
        resize: {
          enabled: true,
          update: function (item) {
            //console.log(item);
          },
          minWidth: 10,
          maxWidth: 1000,
        },
        help: {
          enabled: true, // header help btn 활성 여부.
          tootip: (field) => {
            return 'test';
          },
          click: (clickInfo) => {
            // click event
            console.log('clickInfo : ', clickInfo);
          },
        },
        drag: {
          enabled: true,
          dropSelector: '#dropTextArea',
          dropCallback: (data) => {},
        },
      },
      summary: {
        position: 'top',
        height: [30, 40],
        items: [
          [
            { name: 'name', label: '합계' },
            { name: 'age', expression: 'sum' },
            {
              name: 'salary',
              expression: 'sum',
              displayFormat: {
                type: 'number',
                format: '₩ 0,0 원',
              },
            },
          ],
          [
            { name: 'name', label: '평균' },
            {
              name: 'age',
              expression: 'avg',
              displayFormat: {
                type: 'number',
                format: '0,0.00',
              },
            },
            {
              name: 'salary',
              expression: 'avg',
              displayFormat: {
                type: 'number',
                format: '0,0',
              },
            },
          ],
        ],
      },
      search: {
        enabled: true,
        enabledColumnFix: true,
        click: false,
        mode: 'simple', //'full'
        width: 700,
        height: 250,
        onlyCloseButton: true,
        useRememberValue: true,
        callback: (data) => {
          //console.log(data)
        },
        rememberValue: { field: '$all', val: 'asdf' },
      },
      toolbar: {
        enabled: false,

        items: [
          {
            search: true,
            callback: (keyword) => {},
          },

          {
            divider: true,
          },
          {
            key: 'test',
            renderType: 'dropdown',
            style: {
              valueWidth: '200px',
            },
            listItem: {
              list: [
                { label: 'asdf', value: 1 },
                { label: 'asdf2', value: 2 },
                { label: 'asdf3', value: 3 },
              ],
            },
            change: (aa) => {
              console.log(aa);
            },
          },
          {
            key: 'test22',
            renderType: 'text',
            style: {
              valueWidth: '150px',
            },
            change: (aa) => {
              console.log(aa);
            },
          },
          {
            label: 'button',
            renderType: 'button',
            click: (aa) => {
              console.log(aa);
            },
          },
        ],
      },
      scroll: {
        width: 12,
        vertical: {
          enabled: true,
          onUpdate: function (item) {
            // 스크롤 업데이트.
            //console.log(item);
            //return true;
          },
        },
        horizontal: {
          enabled: true,
          enabledWheel: true,
        },
      },
      footer: {
        enabled: true,

        height: 35,
        paging: {
          enabled1: true,
          /**
           * 위치 값
           */
          position: 'center',
          formatPosition: 'right',
          /**
           * 페이지 메시지 포멧
           */
          format: '{{start}} - {{end}} of {{total}}',

          // 페이지 콜백
          callback1: function (arg) {
            console.log(arg);
            //gridObj.setItems(aaa);
          },
        },

        selection: {
          position: 'left',
          format:
            'Count : {{count}} {{if(enabledSummary)}} Avg : {{avg}} Min : {{min}} Max : {{max}} Sum : {{sum}}{{/if}}',
        },
      },
      // , paging: {
      //   totalCount: 10000
      //   , page: 500
      //   , pageSize: 10
      //   , unitPage: 10
      // }
      fields: colItem,
      items: aaa,
      body: {
        cellDblClick: function (itemInfo) {
          //console.log('cellDblClick', itemInfo)
        },
        cellClick: function (itemInfo) {
          //console.log('cellClick', itemInfo)
        },
        // 방향키 컨트롤 .
        keyNavHandler: function (moveInfo) {
          console.log('moveInfo : ', moveInfo);
        },
        pasteBefore: function (a) {
          console.log('pasteBefore', a);
          return a;
        },
        pasteAfter: function (a) {
          console.log('pasteAfter', a);
        },
        row: {
          //height: 30,
        },
      },

      contextMenu: {
        enabledHeader: true,
        beforeActivate: function (info) {
          const field = info.field;
          const item = info.item;
          if (item) {
            gridObj.changeContextMenuHeader(item[field.name]);
          }
        },
        callback: function (item) {
          console.log(item.key, item);

          if (item.key == 'copy') {
            gridObj.copyData();
          }
        },
        items: [
          { key: 'refresh', label: '새로고침' },
          {
            divider: true,
          },
          {
            key: 'copy',
            label: '복사',
            hotkey: 'Ctrl+C',
            callback: function (item) {
              console.log('direct copy callback : ', item.key, item);

              if (item.key == 'copy') {
                gridObj.copyData();
              }
            },
          },
          {
            key: 'sql_create',
            label: 'sql생성',
            disabled: true,
            children: [
              { key: 'selectStar', label: 'select *' },
              { key: 'select', label: 'select column' },
              { key: 'insert', label: 'insert' },
              { key: 'update', label: 'update' },
              { key: 'delete', label: 'delete' },
              { key: 'drop', label: 'drop' },
            ],
          },
          {
            key: 'download',
            label: 'download',
            children: [
              { checkbox: true, label: 'selet data', key: 'sqlGridResultSelect' },
              { divider: true },
              { key: 'download_excel', label: 'EXCEL' },
              { key: 'download_csv', label: 'CSV' },
              { key: 'download_xml', label: 'XML' },
              { key: 'download_json', label: 'json' },
            ],
          },
          {
            key: 'create_ddl',
            label: 'DDL 보기',
            hotkey: 'Ctrl+shift+C',
          },
          {
            key: 'mybatis-sql_create',
            label: 'mybatis Sql생성',
            children: [
              { key: 'mybatis_insert', label: 'insert', mode: 'insert', param_yn: 'Y' },
              { key: 'mybatis_update', label: 'update', mode: 'update', param_yn: 'Y' },
              { key: 'mybatis_delete', label: 'delete', mode: 'delete', param_yn: 'Y' },
            ],
          },
          {
            key: 'export',
            label: '내보내기',
            children: [
              { key: 'export_data', label: '데이타 내보내기' },
              { key: 'export_column', label: '컬럼정보 내보내기' },
            ],
          },
        ],
      },
    },
    message,
  );
}

function getRandomFloatFromInput(a, b) {
  const min = Math.min(a, b);
  const max = Math.max(a, b);
  return Math.floor(Math.random() * (max - min) + min);
}
`}},{slug:`uitest-dependentRenderer`,title:`조건별 편집 렌더러`,file:`dependentRenderer.html`,files:[`dependentRenderer.html`],initialSource:{file:`dependentRenderer.html`,code:`﻿<!doctype html>
<html lang="ko">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>조건별 편집 렌더러</title>
    <link rel="stylesheet" href="./asset/examples.css" />
  </head>
  <body class="example-page">
    <header class="page-header"><h1>조건별 편집 렌더러</h1></header>
    <p>종류를 변경한 뒤 값을 편집하세요. 기존 값은 유지되며, 알 수 없는 종류는 text를 사용합니다.</p>
    <p>종류와 값을 함께 붙여넣거나 Undo/Redo 후 다시 편집해 조건을 확인할 수 있습니다.</p>
    <div id="sample"></div>
    <script type="module">
      import { DaraGrid } from '/src/index.ts';
      DaraGrid.create(document.getElementById('sample'), {
        width: 'auto', height: 400, editable: true, rowIdField: 'id',
        fields: [
          { name: 'kind', label: '종류', width: 180, editRenderer: { type: 'text' } },
          { name: 'value', label: '값', width: 300, editRenderer: {
            type: 'dependent',
            cases: [
              { condition: ({ item }) => item.kind === 'number', renderer: { type: 'number', required: true } },
              { condition: ({ item }) => item.kind === 'date', renderer: { type: 'date' } },
              { condition: ({ item }) => item.kind === 'textarea', renderer: { type: 'textarea' } },
              { condition: ({ item }) => item.kind === 'dropdown', renderer: {
                type: 'dropdown', listItem: { list: [{ value: 'A', label: 'A' }, { value: 'B', label: 'B' }] },
              } },
            ],
            fallback: { type: 'text' },
          } },
        ],
        items: [
          { id: 1, kind: 'number', value: '10' },
          { id: 2, kind: 'date', value: '2026-12-04' },
          { id: 3, kind: 'textarea', value: '여러 줄 입력' },
          { id: 4, kind: 'dropdown', value: 'A' },
          { id: 5, kind: 'text', value: '문자 입력' },
        ],
      });
    <\/script>
  </body>
</html>
`}},{slug:`uitest-edit`,title:`셀 편집`,file:`edit.html`,files:[`edit.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/dropdown.js`,`data/employee2.js`,`data/examples/edit.js`,`asset/pages/edit.js`],initialSource:{file:`asset/pages/edit.js`,code:`var gridObj;

GRID_EMPLOYEE_DATA.forEach((emp) => {
  if (!emp.food) {
    const foods = foodMap[emp.country];

    if (foods) {
      emp.food = getRandomFoods(foods);
    } else {
      emp.food = [];
    }
  }
});

function loadGrid(initFlag) {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem, message) {
  gridObj = Daracl.grid.create(element, {
    editable: true,
    style: 'striped',
    deleteMode: 'soft',
    selectionMode: 'multiCell', // row , cell , multiRow , multiCell	// 선택 방법.
    enabledTooltip: true, // tooltip flag
    theme: G_GRID_THEME,
    height: 480,
    aside: {
      lineNumber: { enabled: true },
      rowCheckbox: {
        enabled: true,
        width: 27,
      },
      modifyInfo: { enabled: true },
    },
    scroll: {
      horizontal: {
        enabledWheel: true,
      },
    },
    fields: colItem,
    items: aaa,
    body: {
      row: {
        height: 50,
      },
    },
    toolbar: {
      enabled: true,
      height: 40,
      items: [
        [
          {
            position: 'left',
            children: [
              {
                renderer: { type: 'button', icon: 'add' },
                label: '행 추가',
                click(info) {
                  gridObj.createItem({});
                },
              },
              {
                renderer: { type: 'button', icon: 'delete' },
                label: '선택 행 삭제',
                click(info) {
                  gridObj.removeItems(gridObj.getSelectedRowIds());
                },
              },
              {
                renderer: { type: 'button', icon: 'delete' },
                label: '체크된 행 삭제',
                click(info) {
                  gridObj.removeItems(gridObj.getCheckedIds());
                },
              },
            ],
          },
        ],
      ],
    },
  });
}
`}},{slug:`uitest-event`,title:`그리드 이벤트`,file:`event.html`,files:[`event.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/event.js`,`asset/pages/event.js`],initialSource:{file:`asset/pages/event.js`,code:`var gridObj;
function loadGrid(initFlag) {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem, message) {
  gridObj = Daracl.grid.create(
    element,
    {
      style: 'striped',
      selectionMode: 'multiRow', // row , cell , multiRow , multiCell	// 선택 방법.
      fields: colItem,
      items: aaa,
      body: {
        cellClick1: (item) => {
          console.log('cellClick : ', item);
        },
      },
    },
    message,
  );
}
`}},{slug:`uitest-excel-export-chart`,title:`차트 엑셀 내보내기`,file:`excel-export-chart.html`,files:[`excel-export-chart.html`,`data/businessFixtures.js`,`asset/pages/excel-export-chart.js`,`data/examples/excel-export-chart.js`,`asset/excelExportExample.js`],initialSource:{file:`asset/pages/excel-export-chart.js`,code:`import { createExampleFields1, createExampleItems2 } from '../../data/examples/excel-export-chart.js';

import { DaraGrid } from '/src/index.ts';
import { initExcelExample } from '../excelExportExample.js';
const grid = DaraGrid.create(document.getElementById('sample'), {
  fields: createExampleFields1(),
  items: createExampleItems2(),
});
initExcelExample(grid, { fileName: 'chart-data.xlsx', sheetName: '차트 데이터' });
`}},{slug:`uitest-excel-export-group`,title:`그룹·합계 엑셀 내보내기`,file:`excel-export-group.html`,files:[`excel-export-group.html`,`data/businessFixtures.js`,`asset/pages/excel-export-group.js`,`data/examples/excel-export-group.js`,`asset/excelExportExample.js`],initialSource:{file:`asset/pages/excel-export-group.js`,code:`import {
  regions,
  categories,
  createExampleFields1,
  createExampleItems2,
} from '../../data/examples/excel-export-group.js';

import { DaraGrid } from '/src/index.ts';
import { initExcelExample } from '../excelExportExample.js';

const grid = DaraGrid.create(document.getElementById('sample'), {
  groupingFields: ['region', 'category'],
  groupSummaryFields: [{ field: 'quantity', expression: 'sum' }, { field: 'amount', expression: 'sum' }],
  showGroupSummary: true,
  showGrandSummary: true,
  header: { height: [32, 30, 30] },
  fields: createExampleFields1(),
  items: createExampleItems2(),
});
initExcelExample(grid, { fileName: 'grouped-sales.xlsx', sheetName: '지역별 매출' });
`}},{slug:`uitest-excel-export-tree`,title:`트리 엑셀 내보내기`,file:`excel-export-tree.html`,files:[`excel-export-tree.html`,`data/businessFixtures.js`,`asset/pages/excel-export-tree.js`,`data/examples/excel-export-tree.js`,`asset/excelExportExample.js`],initialSource:{file:`asset/pages/excel-export-tree.js`,code:`import { createExampleFields1, createExampleItems2 } from '../../data/examples/excel-export-tree.js';

import { DaraGrid } from '/src/index.ts';
import { initExcelExample } from '../excelExportExample.js';
const grid = DaraGrid.create(document.getElementById('sample'), {
  tree: { idField: 'id', parentIdField: 'parentId', childrenField: 'children' },
  fields: createExampleFields1(),
  items: createExampleItems2(),
});
grid.expandAll();
document.getElementById('expand').addEventListener('click', () => grid.expandAll());
document.getElementById('collapse').addEventListener('click', () => grid.collapseAll());
const exportOptions = {
  fileName: 'organization-tree.xlsx',
  sheetName: '조직도',
  autoFilter: true,
  includeCollapsed: true,
};
document.getElementById('visibleOnly').addEventListener('change', (event) => {
  exportOptions.includeCollapsed = !event.target.checked;
});
initExcelExample(grid, exportOptions);
`}},{slug:`uitest-excel-export`,title:`엑셀 내보내기`,file:`excel-export.html`,files:[`excel-export.html`,`data/businessFixtures.js`,`asset/pages/excel-export.js`,`data/examples/excel-export.js`,`asset/excelExportExample.js`],initialSource:{file:`asset/pages/excel-export.js`,code:`import { createExampleFields1, createExampleItems2 } from '../../data/examples/excel-export.js';

import { DaraGrid } from '/src/index.ts';
import { initExcelExample } from '../excelExportExample.js';
const grid = DaraGrid.create(document.getElementById('sample'), {
  width: 900,
  height: 360,
  rowSpanFields: ['category'],
  fields: createExampleFields1(),
  items: createExampleItems2(),
});
initExcelExample(grid, { fileName: 'products.xlsx', sheetName: '상품' });
`}},{slug:`uitest-fixedColumn`,title:`고정 컬럼`,file:`fixedColumn.html`,files:[`fixedColumn.html`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/fixedColumn.js`,`asset/pages/fixedColumn.js`],initialSource:{file:`asset/pages/fixedColumn.js`,code:`var gridObjs = {};

function loadGrid() {
  fixedColumnExamples.forEach(function (example) {
    const jsonInfo = getItem();

    gridObjs[example.id] = gridDraw(document.getElementById(example.id), jsonInfo.items, jsonInfo.fields, example.options);
  });
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid();
});

function gridDraw(element, items, fields, exampleOptions) {
  return Daracl.grid.create(element, {
    style: 'striped',
    selectionMode: 'multiCell',
    theme: G_GRID_THEME,
    aside: {
      lineNumber: { enabled: true },
    },
    scroll: {
      horizontal: {
        enabledWheel: true,
      },
    },
    fields: fields,
    items: items,
    ...exampleOptions,
  });
}
`}},{slug:`uitest-gridStyle`,title:`그리드 스타일`,file:`gridStyle.html`,files:[`gridStyle.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/gridStyle.js`,`asset/pages/gridStyle.js`],initialSource:{file:`asset/pages/gridStyle.js`,code:`var gridObj;
var gridStyleMode = 'default';

function loadGrid() {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid();
});

function gridDraw(element, aaa, colItem) {
  gridObj = Daracl.grid.create(element, {
    style: gridStyleMode,
    selectionMode: 'multiCell',
    enabledWidthFixed: false,
    enabledTooltip: true, // tooltip flag
    theme: G_GRID_THEME,
    aside: {
      lineNumber: { enabled: true },
    },

    scroll: {
      vertical: {
        enable: true,
      },
      horizontal: {
        enable: false,
      },
    },
    fields: colItem,
    items: aaa,

    toolbar: {
      enabled: true,
      height: 40,
      defaultValues: {
        mode: gridStyleMode,
        theme: 'light',
      },
      items: [
        [
          {
            position: 'left',
            children: [
              {
                label: 'Theme',
                name: 'theme',
                gap: [10, 20],
                width: 200,
                renderer: {
                  type: 'choice',
                  listItem: {
                    multiple: false,
                    list: [
                      { label: '다크', value: 'dark' },
                      { label: '라이트', value: 'light' },
                    ],
                  },
                },
                change: (info) => {
                  gridObj.setTheme(info.value);
                },
              },
            ],
          },
          {
            position: 'right',
            children: [
              {
                defaultValue: {
                  href: 'hover.html',
                  label: 'hover 바로가기',
                  target: '_blank',
                },

                renderer: {
                  type: 'link',
                },
                change: (info) => {
                  gridObj.setTheme(info.value);
                },
              },
            ],
          },
        ],
        [
          {
            position: 'left',
            children: [
              {
                label: '선택모드',
                name: 'mode',
                width: 650,
                gap: [10, 20],

                renderer: {
                  type: 'choice',
                  listItem: {
                    multiple: false,
                    list: [
                      { label: 'default', value: 'default' },
                      { label: 'striped', value: 'striped' },
                      { label: 'borderless', value: 'borderless' },
                      { label: 'rows', value: 'rows' },
                      { label: 'stripedRows', value: 'stripedRows' },
                      { label: 'cells', value: 'cells' },
                      { label: 'stripedCells', value: 'stripedCells' },
                    ],
                  },
                },

                change: (info) => {
                  gridStyleMode = info.value;
                  gridObj.setStyle(gridStyleMode);
                },
              },
            ],
          },
        ],
      ],
    },
  });
}
`}},{slug:`uitest-group-rowspan-summary`,title:`그룹 셀 병합 + 합계`,file:`group-rowspan-summary.html`,files:[`group-rowspan-summary.html`,`asset/pages/group-rowspan-summary.js`,`data/examples/group-rowspan.js`],initialSource:{file:`asset/pages/group-rowspan-summary.js`,code:`import { items, createExampleFields1 } from '../../data/examples/group-rowspan.js';

import { DaraGrid } from '/src/index.ts';

// partNo·partName 단계마다 소계 행을 만들고, 두 컬럼은 셀 병합으로 표시한다.
// partNo 병합 셀은 partName 소계 행까지 이어지고 'P-xxx 합계' 행에서 끊긴다.
const grid = DaraGrid.create(document.getElementById('sample'), {
  groupingFields: ['partNo', 'partName'],
  rowSpanFields: ['partNo', 'partName'],
  groupSummaryFields: [{ field: 'quantity', expression: 'sum' }],
  showGroupSummary: true,
  showGrandSummary: true,
  selectionMode: 'multiCell',
  fields: createExampleFields1(),
  items,
});

// 파일 다운로드: Excel·PDF는 화면처럼 소계와 셀 병합(Excel)을 포함하고, CSV·JSON은 원본 데이터 행만 내보낸다.
const exporters = {
  excel: () => grid.exportExcel({ fileName: 'group-rowspan-summary.xlsx', sheetName: '부품별 수량' }),
  pdf: () =>
    grid.exportPdf({
      fileName: 'group-rowspan-summary.pdf',
      title: 'Quantity by part',
      author: 'Dara Grid UI test',
      orientation: 'landscape',
    }),
  csv: () => grid.exportCsv({ fileName: 'group-rowspan-summary.csv' }),
  json: () => grid.exportJson({ fileName: 'group-rowspan-summary.json' }),
};

const status = document.getElementById('export-status');

document.querySelectorAll('[data-export]').forEach((button) => {
  button.addEventListener('click', async () => {
    const type = button.dataset.export;
    button.disabled = true;
    status.textContent = \` \${type.toUpperCase()} 파일 생성 중...\`;
    try {
      await exporters[type]();
      status.textContent = \` \${type.toUpperCase()} 다운로드 완료\`;
    } catch (error) {
      status.textContent = \` \${type.toUpperCase()} 내보내기 실패: \${error.message}\`;
      console.error(error);
    } finally {
      button.disabled = false;
    }
  });
});
`}},{slug:`uitest-group-rowspan`,title:`그룹 셀 병합`,file:`group-rowspan.html`,files:[`group-rowspan.html`,`data/businessFixtures.js`,`asset/pages/group-rowspan.js`,`data/examples/group-rowspan.js`],initialSource:{file:`asset/pages/group-rowspan.js`,code:`import { partNames, descriptions, items, createExampleFields1 } from '../../data/examples/group-rowspan.js';

import { DaraGrid } from '/src/index.ts';

DaraGrid.create(document.getElementById('sample'), {
  rowSpanFields: ['partNo', 'partName'],
  selectionMode: 'multiCell',
  fields: createExampleFields1(),
  items,
});
`}},{slug:`uitest-grouping`,title:`그룹 및 합계`,file:`grouping.html`,files:[`grouping.html`,`data/businessFixtures.js`,`asset/pages/grouping.js`,`data/examples/grouping.js`],initialSource:{file:`asset/pages/grouping.js`,code:`import { countries, products, names, items, createExampleFields1 } from '../../data/examples/grouping.js';

import { DaraGrid } from '/src/index.ts';

DaraGrid.create(document.getElementById('sample'), {
  groupingFields: ['country', 'product', 'name'],
  selectionMode: 'multiCell',
  groupSummaryFields: [{ field: 'quantity', expression: 'sum' }, { field: 'amount', expression: 'avg' }],
  showGroupSummary: true,
  showGrandSummary: false,
  fields: createExampleFields1(),
  items,
});
`}},{slug:`uitest-headerHelp`,title:`헤더 도움말`,file:`headerHelp.html`,files:[`headerHelp.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/headerHelp.js`,`asset/pages/headerHelp.js`],initialSource:{file:`asset/pages/headerHelp.js`,code:`var gridObj;

function loadGrid(initFlag) {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem) {
  gridObj = Daracl.grid.create(element, {
    style: 'striped',
    selectionMode: 'multiCell', // row , cell , multiRow , multiCell	// 선택 방법.
    enabledTooltip: true, // tooltip flag
    theme: G_GRID_THEME,
    aside: {
      lineNumber: { enabled: true },
    },

    fields: colItem,
    items: aaa,
    header: {
      view: true,
      help: {
        enabled: true, // header help btn 활성 여부.
        content(fieldInfo) {
          const field = fieldInfo.field;
          return field.label;
        },
        click: (clickInfo) => {
          // click event
          console.log('clickInfo : ', clickInfo);
        },
      },
    },
  });
}
`}},{slug:`uitest-headerHidden`,title:`헤더 숨기기`,file:`headerHidden.html`,files:[`headerHidden.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/headerHidden.js`,`asset/pages/headerHidden.js`],initialSource:{file:`asset/pages/headerHidden.js`,code:`var gridObj;

function loadGrid(initFlag) {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem) {
  gridObj = Daracl.grid.create(element, {
    theme: G_GRID_THEME,
    height: 335,
    aside: {
      lineNumber: { enabled: true },
    },
    fields: colItem,
    items: aaa,
    header: {
      view: false,
    },
  });
}
`}},{slug:`uitest-headerSort`,title:`데이터 정렬`,file:`headerSort.html`,files:[`headerSort.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/headerSort.js`,`asset/pages/headerSort.js`],initialSource:{file:`asset/pages/headerSort.js`,code:`var gridObj;

function loadGrid(initFlag) {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem, message) {
  gridObj = Daracl.grid.create(element, {
    theme: G_GRID_THEME,
    header: {
      sort: {
        enabled: false,
      },
    },
    fields: colItem,
    items: aaa,
  });
}
`}},{slug:`uitest-hover`,title:`마우스 오버 스타일`,file:`hover.html`,files:[`hover.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/hover.js`,`asset/pages/hover.js`],initialSource:{file:`asset/pages/hover.js`,code:`var gridObj;

function loadGrid(theme, hoverMode) {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields, theme, hoverMode);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(G_GRID_THEME, 'cell');
});

let toolbarSelectionMode = 'cell';
function gridDraw(element, items, fields, theme, selectMode) {
  gridObj = Daracl.grid.create(element, {
    hoverMode: selectMode,
    theme: theme,
    fields: fields,
    items: items,
    toolbar: {
      enabled: true,
      height: 40,
      defaultValues: {
        mode: toolbarSelectionMode,
      },
      items: [
        [
          {
            position: 'left',
            children: [
              {
                label: '선택모드',
                name: 'mode',
                gap: [10, 20],

                renderer: {
                  type: 'choice',
                  listItem: {
                    multiple: false,
                    list: [
                      { label: '셀(cell)', value: 'cell' },
                      { label: '로우(row)', value: 'row' },
                      { label: 'None(none)', value: 'none' },
                    ],
                  },
                },

                change: (info) => {
                  toolbarSelectionMode = info.value;
                  loadGrid(theme, info.value);
                },
              },
            ],
          },
        ],
      ],
    },
  });
}
`}},{slug:`uitest-keydown`,title:`키보드 조작`,file:`keydown.html`,files:[`keydown.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/keydown.js`,`asset/pages/keydown.js`],initialSource:{file:`asset/pages/keydown.js`,code:`var gridObj;
function loadGrid(initFlag) {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem, message) {
  gridObj = Daracl.grid.create(
    element,
    {
      style: 'striped',
      selectionMode: 'multiRow', // row , cell , multiRow , multiCell	// 선택 방법.
      fields: colItem,
      items: aaa,
      body: {
        //disableKeydown: true, // 키 이벤트 비활성화
        // 방향키 컨트롤 .
        keyNavHandler: function (moveInfo) {
          console.log(moveInfo);
        },
        pasteBefore: function (a) {
          console.log('pasteBefore', a);
          return a;
        },
        pasteAfter: function (a) {
          console.log('pasteAfter', a);
        },
      },
    },
    message,
  );
}
`}},{slug:`uitest-moveRow`,title:`행 이동`,file:`moveRow.html`,files:[`moveRow.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/moveRow.js`,`asset/pages/moveRow.js`],initialSource:{file:`asset/pages/moveRow.js`,code:`var gridObj;

function loadGrid(initFlag) {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem, message) {
  Daracl.grid.setDefaultOptions({
    body: {
      row: {
        height: 50,
      },
    },
  });
  gridObj = Daracl.grid.create(element, {
    style: 'striped',
    selectionMode: 'row', // row , cell , multiRow , multiCell	// 선택 방법.
    theme: G_GRID_THEME,
    aside: {
      lineNumber: { enabled: true },
    },
    fields: colItem,
    items: aaa,
    body: {
      rowMove: {
        enabled: true,
        dragHandle: 'name',
        // drag 시작 콜백
        dragStart(itemInfo) {
          console.log('dragStart', itemInfo);
        },
        draggable(itemInfo) {
          console.log('draggable', itemInfo);
        }, // 기본 모든 row drag 가능
        // drag 중 위치 변경 콜백
        dragOver(dragInfo) {
          const { dropItemIdx, moveItems, position } = dragInfo;
          console.log('dragOver', position, dropItemIdx, moveItems);

          const moveIdx = dropItemIdx + (position == 'after' ? 1 : 0);
          if (moveIdx == 3) {
            return false; // drop 금지
          }
        },
        // drop 완료 콜백
        drop(itemInfo) {
          console.log('drop', itemInfo);
        },
        // drag 종료 콜백
        dragEnd(itemInfo) {
          console.log('dragEnd', itemInfo);
        },
        dragTemplate1(itemInfo) {
          const moveItem = itemInfo.moveItems[0];
          const info = moveItem.item;
          console.log(moveItem);
          return \`\${info.name} / \${info.age} / \${info.email} \`;
        },
      },
    },
  });
}
`}},{slug:`uitest-moveRowMultiCell`,title:`여러 셀 선택 및 행 이동`,file:`moveRowMultiCell.html`,files:[`moveRowMultiCell.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/moveRowMultiCell.js`,`asset/pages/moveRowMultiCell.js`],initialSource:{file:`asset/pages/moveRowMultiCell.js`,code:`var gridObj;

function loadGrid(initFlag) {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem, message) {
  gridObj = Daracl.grid.create(element, {
    style: 'striped',
    selectionMode: 'multiRow', // row , cell , multiRow , multiCell	// 선택 방법.
    theme: G_GRID_THEME,
    aside: {
      lineNumber: { enabled: true },
      modifyInfo: { enabled: true },
    },
    fields: colItem,
    items: aaa,
    body: {
      rowMove: {
        enabled: true,
        dragHandle: 'email',
        // drag 시작 콜백
        dragStart(itemInfo) {
          console.log('dragStart', itemInfo);
        },
        draggable(itemInfo) {
          console.log('draggable', itemInfo);
        }, // 기본 모든 row drag 가능
        // drag 중 위치 변경 콜백
        dragOver(dragInfo) {
          const { dropItemIdx, moveItems, position } = dragInfo;
          console.log('dragOver', position, dropItemIdx, moveItems);

          const moveIdx = dropItemIdx + (position == 'after' ? 1 : 0);
          if (moveIdx == 3) {
            return false; // drop 금지
          }
        },
        // drop 완료 콜백
        drop(itemInfo) {
          console.log('drop', itemInfo);
        },
        // drag 종료 콜백
        dragEnd(itemInfo) {
          console.log('dragEnd', itemInfo);
        },
        dragTemplate(itemInfo) {
          const moveItems = itemInfo.moveItems;
          const moveItem = moveItems[0];
          const info = moveItem.item;
          console.log(moveItem);
          return \`\${moveItem.name} / \${moveItem.age} / \${moveItem.email} 외 \${moveItems.length - 1}건\`;
        },
      },
    },
  });
}
`}},{slug:`uitest-moveRowTree`,title:`트리 행 이동`,file:`moveRowTree.html`,files:[`moveRowTree.html`,`data/sampleConfig.js`,`data/tree.js`,`data/examples/moveRowTree.js`,`asset/pages/moveRowTree.js`],initialSource:{file:`asset/pages/moveRowTree.js`,code:`var gridObjs = {};

function loadGrid() {
  moveRowTreeExamples.forEach(function (example) {
    const jsonInfo = getItem();

    gridObjs[example.id] = gridDraw(document.getElementById(example.id), jsonInfo.items, jsonInfo.fields, example);
  });
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid();
});

function gridDraw(element, items, fields, example) {
  return Daracl.grid.create(element, {
    selectionMode: 'multiRow',
    theme: G_GRID_THEME,
    aside: {
      lineNumber: { enabled: true },
    },
    tree: {
      expandDepth: 2,
    },
    fields: fields,
    items: items,
    body: {
      rowMove: {
        enabled: true,
        // 트리 컬럼(이름)이나 aside 드래그 핸들을 잡고 옮긴다
        dragHandle: 'name',
        allowChangeParent: example.allowChangeParent,
        // 드래그 중 위치가 바뀔 때마다 호출된다. position 은 before / after / inside
        dragOver(dragInfo) {
          console.log(example.id, 'dragOver', dragInfo.position, dragInfo.dropItemIdx);
        },
        drop(dragInfo) {
          console.log(example.id, 'drop', dragInfo.position, dragInfo.dropItemIdx, dragInfo.moveItems);
        },
        // 드롭이 취소돼도 호출된다
        dragEnd(dragInfo) {
          console.log(example.id, 'dragEnd', dragInfo.position, dragInfo.dropItemIdx);
        },
      },
    },
  });
}
`}},{slug:`uitest-multipleGrid`,title:`다중 그리드`,file:`multipleGrid.html`,files:[`multipleGrid.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/multipleGrid.js`,`asset/pages/multipleGrid.js`],initialSource:{file:`asset/pages/multipleGrid.js`,code:`function loadGrid(initFlag) {
  if (initFlag) {
    const dgGridSampleConfig = localStorage.getItem('dgGridSampleConfig');

    if (dgGridSampleConfig) {
      try {
        const cfg = JSON.parse(dgGridSampleConfig);

        document.getElementById('dataType').value = cfg.itemType;
        document.getElementById('itemCount').value = cfg.itemCount;
        document.getElementById('cellCount').value = cfg.cellCount;
      } catch (e) {
        console.log('dgGridSampleConfig : ', dgGridSampleConfig, e);
      }
    }
  }

  const itemType = document.getElementById('dataType').value;
  const itemCount = parseInt(document.getElementById('itemCount').value, 10);
  const cellCount = parseInt(document.getElementById('cellCount').value, 10);

  localStorage.setItem('dgGridSampleConfig', JSON.stringify({ itemType, itemCount, cellCount }));

  const jsonInfo = getItem(itemType, itemCount, cellCount);

  gridDraw(document.getElementById('sample'), initFlag ? jsonInfo.items : [], jsonInfo.fields, 'auto', 'default');
  gridDraw(document.getElementById('sample2'), jsonInfo.items, jsonInfo.fields, 'auto', 'striped');
  gridDraw(document.getElementById('sample3'), jsonInfo.items, jsonInfo.fields, 800, 'borderless');
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem, width, styleClass) {
  try {
    Daracl.grid.instance(element)?.destroy();
  } catch (e) {
    console.log(e);
  }

  const gridObj = Daracl.grid.create(element, {
    style: styleClass,
    selectionMode: 'multiCell', // row , cell , multiRow , multiCell	// 선택 방법.
    width: width,
    height: 205,
    search: {
      enabled: true,
      mode: 'simple', //'full'
    },

    fields: colItem,
    items: aaa,
  });
}

function getRandomFloatFromInput(a, b) {
  const min = Math.min(a, b);
  const max = Math.max(a, b);
  return Math.floor(Math.random() * (max - min) + min);
}
`}},{slug:`uitest-paging`,title:`페이징`,file:`paging.html`,files:[`paging.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/paging.js`,`asset/pages/paging.js`],initialSource:{file:`asset/pages/paging.js`,code:`var gridObj;

function loadGrid(initFlag) {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem) {
  gridObj = Daracl.grid.create(element, {
    style: 'striped',
    selectionMode: 'multiCell',
    theme: G_GRID_THEME,
    height: 324,
    aside: {
      lineNumber: { enabled: true },
    },
    fields: colItem,
    items: aaa,
    paging: {
      pageSize: 10,
      page: 1,
    },
    footer: {
      enabled: true,

      height: 35,
      paging: {
        enabled: true,

        /**
         * 위치 값
         */
        position: 'center',
        formatPosition: 'right',
        /**
         * 페이지 메시지 포멧
         */
        format: '{{start}} - {{end}} of {{total}}',

        // 페이지 콜백
        callback1: function (arg) {
          console.log(arg);
          //gridObj.setItems(aaa);
        },
      },
    },
  });
}
`}},{slug:`uitest-pdf-export-chart`,title:`차트 PDF 내보내기`,file:`pdf-export-chart.html`,files:[`pdf-export-chart.html`,`data/businessFixtures.js`,`asset/pages/pdf-export-chart.js`,`data/examples/pdf-export-chart.js`],initialSource:{file:`asset/pages/pdf-export-chart.js`,code:`import { items, createExampleFields1 } from '../../data/examples/pdf-export-chart.js';

import { DaraGrid } from '/src/index.ts';

const grid = DaraGrid.create(document.getElementById('sample'), {
  fields: createExampleFields1(),
  items,
});

document.getElementById('export-pdf').addEventListener('click', async () => {
  const status = document.getElementById('export-status');
  status.textContent = ' Creating PDF...';
  try {
    await grid.exportPdf({
      fileName: 'chart-grid.pdf',
      title: 'Product revenue and weekly trend',
      author: 'Dara Grid UI test',
      orientation: 'landscape',
    });
    status.textContent = ' PDF downloaded.';
  } catch (error) {
    status.textContent = \` PDF export failed: \${error.message}\`;
    console.error(error);
  }
});
`}},{slug:`uitest-pdf-export-group`,title:`그룹 PDF 내보내기`,file:`pdf-export-group.html`,files:[`pdf-export-group.html`,`data/businessFixtures.js`,`asset/pages/pdf-export-group.js`,`data/examples/pdf-export-group.js`],initialSource:{file:`asset/pages/pdf-export-group.js`,code:`import { items, createExampleFields1 } from '../../data/examples/pdf-export-group.js';

import { DaraGrid } from '/src/index.ts';

const grid = DaraGrid.create(document.getElementById('sample'), {
  groupingFields: ['country', 'category'],
  groupSummaryFields: [{ field: 'quantity', expression: 'sum' }, { field: 'amount', expression: 'sum' }, { field: 'cost', expression: 'sum' }, { field: 'profit', expression: 'sum' }],
  header: { height: [32, 30, 30] },
  showGroupSummary: true,
  showGrandSummary: true,
  fields: createExampleFields1(),
  items,
});

document.getElementById('export-pdf').addEventListener('click', async () => {
  const status = document.getElementById('export-status');
  status.textContent = ' Creating PDF...';
  try {
    await grid.exportPdf({
      fileName: 'grouped-grid.pdf',
      title: 'Sales by country and category',
      author: 'Dara Grid UI test',
      orientation: 'landscape',
    });
    status.textContent = ' PDF downloaded.';
  } catch (error) {
    status.textContent = \` PDF export failed: \${error.message}\`;
    console.error(error);
  }
});
`}},{slug:`uitest-pdf-export-simple`,title:`기본 그리드 PDF 내보내기`,file:`pdf-export-simple.html`,files:[`pdf-export-simple.html`,`data/businessFixtures.js`,`asset/pages/pdf-export-simple.js`,`data/examples/pdf-export-simple.js`],initialSource:{file:`asset/pages/pdf-export-simple.js`,code:`import { items, createExampleFields1 } from '../../data/examples/pdf-export-simple.js';

import { DaraGrid } from '/src/index.ts';

const grid = DaraGrid.create(document.getElementById('sample'), {
  fields: createExampleFields1(),
  items,
});

document.getElementById('export-pdf').addEventListener('click', async () => {
  const status = document.getElementById('export-status');
  status.textContent = ' Creating PDF...';
  try {
    await grid.exportPdf({
      fileName: 'simple-grid.pdf',
      title: 'Employee directory',
      author: 'Dara Grid UI test',
      orientation: 'landscape',
    });
    status.textContent = ' PDF downloaded.';
  } catch (error) {
    status.textContent = \` PDF export failed: \${error.message}\`;
    console.error(error);
  }
});
`}},{slug:`uitest-remote`,title:`서버 연동 (dataSource)`,file:`remote.html`,files:[`remote.html`,`data/sampleConfig.js`,`asset/pages/remote.js`],initialSource:{file:`asset/pages/remote.js`,code:`// 실제 HTTP 요청 예제. vite dev 서버의 목 API(uitest/mockApi.mjs, 데이터: uitest/data/users.json)를
// 코어 Ajax로 호출한다. 브라우저 Network 탭에서 요청·응답을 확인할 수 있다.
//
// 툴바의 검색어(Enter·검색 버튼)와 상태 선택은 toolbar.remote 설정으로 searchRemote가 자동 실행되며,
// 툴바 값(status, name)이 조회 조건으로 함께 전달된다.
const log = (text) => (document.getElementById('log').textContent = text);

document.addEventListener('DOMContentLoaded', function () {
  const run = (promise) => promise.catch((error) => log(error.code + ': ' + error.message));
  let grid;

  grid = Daracl.grid.create(document.getElementById('sample'), {
    theme: typeof G_GRID_THEME !== 'undefined' ? G_GRID_THEME : undefined,
    editable: true,
    rowIdField: 'id',
    selectionMode: 'multiRow',
    header: { sort: { enabled: true } }, // 헤더 클릭 정렬: dataSource.sorting.mode 'server'이면 서버가 정렬한다.
    aside: { lineNumber: { enabled: true }, rowCheckbox: { enabled: true, width: 27 }, modifyInfo: { enabled: true } },
    fields: [
      { name: 'id', label: 'ID', width: 80 },
      { name: 'name', label: '이름', width: 160, editRenderer: { type: 'text' } },
      { name: 'email', label: '이메일', width: 220 },
      { name: 'status', label: '상태', width: 100, editRenderer: { type: 'text' } },
      { name: 'joinedAt', label: '가입일', width: 120 },
    ],
    toolbar: {
      enabled: true,
      height: 40,
      // 검색어 Enter·검색 버튼, 상태 변경 시 툴바 값으로 searchRemote 자동 실행
      remote: { trigger: ['search', 'change'], debounce: 0 },
      items: [
        [
          {
            position: 'left',
            children: [
              {
                label: '상태',
                name: 'status',
                width: 120,
                renderer: {
                  type: 'dropdown',
                  listItem: {
                    list: [
                      { label: '전체', value: '' },
                      { label: 'ACTIVE', value: 'ACTIVE' },
                      { label: 'STOP', value: 'STOP' },
                      { label: 'WAIT', value: 'WAIT' },
                    ],
                  },
                },
                defaultValue: '',
              },
              { name: 'name', renderer: 'search', placeholder: '이름 검색', width: 200 },
            ],
          },
          {
            position: 'right',
            children: [
              {
                label: '행 추가',
                renderer: { type: 'button' },
                click: () => grid.createItem({ id: 'tmp-' + Date.now(), name: '', status: 'ACTIVE' }),
              },
              {
                label: '선택 행 삭제(soft)',
                renderer: { type: 'button' },
                click: () => grid.removeItems(grid.getSelectedRowIds()),
              },
              {
                label: '저장',
                renderer: { type: 'button' },
                click: () => run(grid.save().then(() => grid.reload())),
              },
              {
                label: '서버 삭제',
                renderer: { type: 'button' },
                click: () => run(grid.removeRemote()),
              },
              {
                label: '변경 버리고 재조회',
                renderer: { type: 'button' },
                click: () => run(grid.reload({ discardChanges: true })),
              },
            ],
          },
        ],
      ],
    },
    footer: { enabled: true, paging: { enabled: true } },
    dataSource: {
      autoLoad: true, // 생성 직후 첫 조회(툴바 값 사용)
      paging: { mode: 'server', pageSize: 10 },
      sorting: { mode: 'server' }, // 정렬 클릭 시 sort=[{ field, order }]를 조회 조건에 담아 1페이지부터 다시 조회
      // 드롭다운 툴바 값은 배열(예: ['ACTIVE'])로 반환되므로 서버가 기대하는 문자열로 변환한다.
      // sort는 { field, order } 배열이므로 서버가 파싱하는 'field:order,...' 문자열로 바꾼다.
      requestMap: (data) =>
        Object.fromEntries(
          Object.entries(data).map(([key, value]) => {
            if (key === 'sort') return [key, value.map((item) => item.field + ':' + item.order).join(',')];
            return [key, Array.isArray(value) ? value.join(',') : value];
          }),
        ),
      load: { url: '/uitest/api/users', method: 'GET' }, // page, pageSize, 툴바 값(status, name)이 쿼리 스트링으로 전달
      save: { url: '/uitest/api/users/save', method: 'POST' }, // { created, updated, deleted } JSON 본문
      remove: { url: '/uitest/api/users/remove', method: 'POST' }, // { deleted } JSON 본문
      events: {
        loadingChange: ({ loading, operation }) => loading && log(operation + ' ...'), // 완료 메시지는 load/save/remove 이벤트가 표시
        load: ({ total }) => log('조회 완료 (전체 ' + total + '건)'),
        save: ({ summary }) => log('저장: ' + JSON.stringify(summary)),
        remove: ({ summary }) => log('삭제: ' + JSON.stringify(summary)),
        loadError: ({ error }) => log(error.code === 'UNSAVED_CHANGES' ? '저장하지 않은 변경이 있습니다. 저장하거나 변경을 버리고 재조회하세요.' : '조회 실패: ' + error.code),
        saveError: ({ error }) => log('저장 실패: ' + error.code),
        removeError: ({ error }) => log('삭제 실패: ' + error.code),
      },
    },
  });

});
`}},{slug:`uitest-remoteInfinite`,title:`서버 연동 - 무한 스크롤 (infinite paging)`,file:`remoteInfinite.html`,files:[`remoteInfinite.html`,`data/sampleConfig.js`,`asset/pages/remoteInfinite.js`],initialSource:{file:`asset/pages/remoteInfinite.js`,code:`document.addEventListener('DOMContentLoaded', function () {
  const logElement = document.getElementById('log');
  const log = (message) => {
    logElement.textContent = message;
  };

  // 페이징 UI 없이 스크롤이 끝에 가까워지면 다음 페이지를 조회해 이어 붙인다.
  // 조회 중에는 기존 로더(dataSource.loader)가 그리드 위에 표시된다.
  Daracl.grid.create(document.getElementById('sample'), {
    theme: typeof G_GRID_THEME !== 'undefined' ? G_GRID_THEME : undefined,
    rowIdField: 'id',
    aside: { lineNumber: { enabled: true } },
    header: { sort: { enabled: true } },
    fields: [
      { name: 'id', label: 'ID', width: 80 },
      { name: 'name', label: '이름', width: 160 },
      { name: 'email', label: '이메일', width: 220 },
      { name: 'status', label: '상태', width: 100 },
      { name: 'joinedAt', label: '가입일', width: 120 },
    ],
    dataSource: {
      autoLoad: true,
      paging: { mode: 'infinite', pageSize: 20, threshold: 5 }, // 마지막 5행 이내로 스크롤하면 다음 페이지 조회
      sorting: { mode: 'server' }, // 정렬하면 1페이지부터 다시 조회
      requestMap: (data) => {
        const { sort, ...rest } = data;
        return sort ? { ...rest, sort: sort.map((item) => item.field + ':' + item.order).join(',') } : rest;
      },
      load: { url: '/uitest/api/users', method: 'GET' },
      events: {
        load: ({ params, items, total }) =>
          log('page ' + params.page + ' 조회 (' + items.length + '건, 전체 ' + total + '건)'),
        loadError: ({ error }) => log('조회 실패: ' + error.code),
      },
    },
  });
});
`}},{slug:`uitest-renderer`,title:`셀 렌더러`,file:`renderer.html`,files:[`renderer.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/examples/renderer.js`,`asset/pages/renderer.js`],initialSource:{file:`asset/pages/renderer.js`,code:`var gridObj;

function loadGrid(initFlag) {
  const jsonInfo = getItem(1, 500, 20);

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem, message) {
  gridObj = Daracl.grid.create(element, {
    style: 'striped',
    selectionMode: 'multiCell', // row , cell , multiRow , multiCell	// 선택 방법.
    theme: G_GRID_THEME,
    header: {
      enabledViewAllLabel: true,
    },
    aside: {
      lineNumber: { enabled: true },
    },

    scroll: {
      vertical: {
        enable1: false,
        onUpdate: function (item) {
          // 스크롤 업데이트.
          //console.log(item);
          //return true;
        },
      },
      horizontal: {
        enabledWheel: true,
      },
    },

    fields: colItem,
    items: aaa,
    body: {
      row: {
        height: 50,
      },
    },
  });
}
`}},{slug:`uitest-scrollbar`,title:`스크롤바`,file:`scrollbar.html`,files:[`scrollbar.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/scrollbar.js`,`asset/pages/scrollbar.js`],initialSource:{file:`asset/pages/scrollbar.js`,code:`var gridObj;
// 스크롤 설정 정보

function loadGrid(initFlag) {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem, message) {
  gridObj = Daracl.grid.create(element, {
    fields: colItem,
    items: aaa,
    scroll: {
      vertical: {
        enabled: scrollOpts.vertical,
      },
      horizontal: {
        enabled: scrollOpts.horizontal,
      },
    },
    toolbar: {
      enabled: true,
      height: 40,
      defaultValues: {
        scroll: Object.entries(scrollOpts)
          .filter(([, value]) => value === false)
          .map(([key]) => key)
          .join(','),
      },
      items: [
        [
          {
            position: 'left',
            children: [
              {
                label: '스크롤 비활성',
                name: 'scroll',
                gap: [10, 20],
                width: 200,
                renderer: {
                  type: 'choice',
                  listItem: {
                    list: [
                      { label: '세로', value: 'vertical' },
                      { label: '가로', value: 'horizontal' },
                    ],
                  },
                },
                change: (info) => {
                  console.log(info.value);

                  // scroll 설정
                  const values = info.value;
                  scrollOpts.vertical = !values.includes('vertical');
                  scrollOpts.horizontal = !values.includes('horizontal');

                  loadGrid();
                },
              },
            ],
          },
        ],
      ],
    },
  });
}
`}},{slug:`uitest-search`,title:`데이터 검색`,file:`search.html`,files:[`search.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/search.js`,`asset/pages/search.js`],initialSource:{file:`asset/pages/search.js`,code:`var gridObj;

function loadGrid(initFlag) {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem, message) {
  gridObj = Daracl.grid.create(element, {
    style: 'striped',
    selectionMode: 'multiCell', // row , cell , multiRow , multiCell	// 선택 방법.
    theme: G_GRID_THEME,
    search: {
      enabled: true,
      hideNonMatched: true,
      enabledColumnFix: true,
      click: false,
      mode: 'simple', //'full'
      width: 700,
      height: 250,
      onlyCloseButton: true,
      useRememberValue: true,
      callback: (data) => {
        //console.log(data)
      },
      rememberValue: { field: '$all', val: 'asdf' },
    },
    fields: colItem,
    items: aaa,
  });
}
`}},{slug:`uitest-selection`,title:`행·셀 선택`,file:`selection.html`,files:[`selection.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/selection.js`,`asset/pages/selection.js`],initialSource:{file:`asset/pages/selection.js`,code:`var gridObj;

function loadGrid(theme, selectMode) {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields, theme, selectMode);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(G_GRID_THEME, 'cell');
});

let toolbarSelectionMode = 'cell';
function gridDraw(element, items, fields, theme, selectMode) {
  gridObj = Daracl.grid.create(element, {
    selectionMode: selectMode, // row, cell, multiRow, multiCell, none// 선택 방법.
    theme: theme,
    aside: {
      lineNumber: { enabled: true },
      rowCheckbox: {
        enabled: true,
        checkOnRowSelect: true,
        width: 27,
        //, allowMultiSelect: false
      },
    },
    fields: fields,
    items: items,
    toolbar: {
      enabled: true,
      height: 40,
      defaultValues: {
        mode: toolbarSelectionMode,
      },
      items: [
        [
          {
            position: 'left',
            children: [
              {
                label: '선택모드',
                name: 'mode',
                //width: 150,
                gap: [10, 20],

                renderer: {
                  type: 'choice',
                  listItem: {
                    multiple: false,
                    list: [
                      { label: '셀(cell)', value: 'cell' },
                      { label: '로우(row)', value: 'row' },
                      { label: '다중 셀(multiCell)', value: 'multiCell' },
                      { label: '다중 로우(multiRow)', value: 'multiRow' },
                      { label: 'None(none)', value: 'none' },
                    ],
                  },
                },

                change: (info) => {
                  toolbarSelectionMode = info.value;
                  loadGrid(theme, info.value);
                },
              },
            ],
          },
        ],
      ],
    },
  });
}
`}},{slug:`uitest-summary`,title:`선택 영역 요약`,file:`summary.html`,files:[`summary.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/summary.js`,`asset/pages/summary.js`],initialSource:{file:`asset/pages/summary.js`,code:`var gridObj;

function fn_init(initFlag) {
  const jsonInfo = getItem(4, 100, 20);

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  fn_init(true);
});

function gridDraw(element, aaa, colItem) {
  gridObj = Daracl.grid.create(element, {
    style: 'striped',
    selectionMode: 'multiCell', // row , cell , multiRow , multiCell	// 선택 방법.
    theme: G_GRID_THEME,
    aside: {
      lineNumber: { enabled: true },
    },

    summary: {
      position: 'top',
      height: [50, 40],
      items: [
        [
          { name: 'name', label: '합계\\n합계\\n합계', whiteSpace: 'pre' },
          { name: 'age', expression: 'sum' },
          {
            name: 'birth',
            rowspan: 2,
            colspan: 2,

            expression: 'count',
          },
          {
            name: 'salary',
            colspan: 2,
            align: 'center',
            cellClassName: function (val) {
              if (val < 5000000) {
                return 'salary-5';
              } else if (val < 10000000) {
                return 'salary-10';
              } else if (val < 15000000) {
                return 'salary-15';
              } else if (val > 15000000) {
                return 'salary-up';
              }
              return '';
            },
            expression: 'sum',
            displayFormat: {
              type: 'number',
              format: '₩ 0,0 원',
            },
          },
        ],
        [
          { name: 'name', label: '평균' },
          {
            name: 'age',
            expression: 'avg',
            displayFormat: {
              type: 'number',
              format: '0,0.00',
            },
          },
          {
            name: 'salary',
            expression: 'avg',
            displayFormat: {
              type: 'number',
              format: '0,0',
            },
          },
        ],
      ],
    },

    fields: colItem,
    items: aaa,
  });
}
`}},{slug:`uitest-toolbar-export-file`,title:`툴바 파일 다운로드`,file:`toolbar-export-file.html`,files:[`toolbar-export-file.html`,`data/businessFixtures.js`,`asset/pages/toolbar-export-file.js`,`data/examples/excel-export-group.js`,`data/examples/toolbar-export-file.js`],initialSource:{file:`asset/pages/toolbar-export-file.js`,code:`import { DaraGrid } from '/src/index.ts';
import { createExampleFields1, createExampleItems2 } from '../../data/examples/excel-export-group.js';
import { exportField } from '../../data/examples/toolbar-export-file.js';

// 조회 조건(startdt, enddt, search) 확인용. 실제 조회 연동 시 info.values를 서버 요청에 사용한다.
const searchFn = (info) => {
  console.log('조회 조건', info.values);
  grid.search(info.values.search ?? '');
};

const grid = DaraGrid.create(document.getElementById('sample'), {
  toolbar: {
    enabled: true,
    items: [
      [
        {
          position: 'left',
          children: [
            { name: 'startdt', label: '시작일', width: 150, renderer: { type: 'date' } },
            { name: 'enddt', label: '종료일', width: 150, renderer: { type: 'date' } },
            {
              name: 'search',
              label: '사용자 ID',
              renderer: 'search',
              placeholder: '검색어',
              width: 200,
              search: searchFn,
            },
          ],
        },
        { position: 'right', children: [exportField] },
      ],
      // 2번째 행: left, center, right 배치 확인용
      [
        { position: 'left', children: [{ renderer: { type: 'button' }, label: 'Left', click: (info) => console.log('left', info) }] },
        { position: 'center', children: [{ renderer: { type: 'button' }, label: 'Center', click: (info) => console.log('center', info) }] },
        { position: 'right', children: [{ renderer: { type: 'button' }, label: 'Right', click: (info) => console.log('right', info) }] },
      ],
    ],
  },
  groupingFields: ['region', 'category'],
  groupSummaryFields: [
    { field: 'quantity', expression: 'sum' },
    { field: 'amount', expression: 'sum' },
  ],
  fields: createExampleFields1(),
  items: createExampleItems2(),
});
`}},{slug:`uitest-toolbar`,title:`도구 모음`,file:`toolbar.html`,files:[`toolbar.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/toolbar.js`,`asset/pages/toolbar.js`],initialSource:{file:`asset/pages/toolbar.js`,code:`var gridObj;

function loadGrid(initFlag) {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem, message) {
  gridObj = Daracl.grid.create(element, {
    style: 'striped',
    selectionMode: 'multiCell', // row , cell , multiRow , multiCell	// 선택 방법.
    theme: G_GRID_THEME,

    toolbar: {
      enabled: true,
      //scrollbarEnabled: true,
      //arrowEnabled: true,
      defaultValues: {
        mode: 'N',
        choice: '대리',
        choice1: '대리',
        theme: 'dark',
        dropdown: '대리',
        step: '설계',
      },
      items: [
        [
          {
            position: 'left',
            children: [
              {
                label: 'Theme',
                name: 'theme',
                width: 200,
                renderer: {
                  type: 'dropdown',
                  required: true,
                  listItem: {
                    list: [
                      { label: '다크', value: 'dark' },
                      { label: '라이트', value: 'light' },
                    ],
                  },
                },
                change: (info) => {
                  gridObj.setTheme(info.value);
                },
              },
              {
                label: 'Category',
                name: 'dropdown',
                width: 150,
                renderer: {
                  type: 'dropdown',
                  listItem: {
                    includeAllOption: true,
                    multiple: true,
                    list: ['대리', '과장', '부장'],
                  },
                },
                change: (info) => {},
              },
              {
                label: '단계',
                name: 'step',
                width: 150,
                renderer: {
                  type: 'dropdown',
                  listItem: {
                    multiple: true,
                    list: ['설계', '개발', '운영'],
                  },
                },
                change: (info) => {},
              },
            ],
          },

          {
            position: 'right',
            children: [
              {
                name: 'search',
                width: 200,
                renderer: 'search',
                label: '검색',
                search(info) {
                  console.log(info);
                },
              },
            ],
          },
        ],
        [
          {
            position: 'left',
            children: [
              {
                label: '숫자',
                name: 'number',
                width: 200,
                renderer: 'number',
              },
              {
                label: '달력',
                name: 'date',
                width: 200,
                renderer: 'date',
              },
              {
                label: '사용여부',
                name: 'switch',
                width: 90,
                gap: [10, 20],
                defaultValue: true,
                renderer: {
                  type: 'switch',
                },

                change: (info) => {
                  console.log(info, info.value);
                },
              },
              {
                label: 'on/off',
                name: 'switchonoff',
                width: 90,
                gap: [10, 20],
                defaultValue: 'ON',
                renderer: {
                  type: 'switch',
                  variant: 'box',
                  trueValue: 'ON',
                  falseValue: 'OFF',
                  showLabel: true,
                },

                change: (info) => {
                  console.log(info, info.value);
                },
              },

              {
                width: 100,
                defaultValue() {
                  return '<div style="border:1px solid #dddddd;" onclick="alert(1)">test</div>';
                },
                renderer: 'html',
              },
            ],
          },
        ],
        [
          {
            position: 'left',
            children: [
              {
                label: '체크',
                name: 'choice',
                //width: 150,
                gap: [10, 20],
                renderer: {
                  type: 'choice',

                  listItem: {
                    labelOnly: false,
                    list: ['대리', '과장', '부장'],
                  },
                },

                change: (info) => {
                  console.log(info, info.value);
                },
              },

              {
                label: '라디오 초이스',
                name: 'choice1',
                //width: 150,
                gap: [10, 20],

                renderer: {
                  type: 'choice',
                  listItem: {
                    multiple: false,
                    labelOnly: false,
                    list: ['대리', '과장', '부장'],
                  },
                },

                change: (info) => {
                  console.log(info, info.value);
                },
              },
            ],
          },
        ],
        [
          {
            position: 'left',
            height: 50,
            children: [
              {
                renderer: 'hidden',
                name: 'mode',
              },
              {
                renderer: { type: 'button', icon: 'add' },
                label: '추가',
                click(info) {
                  console.log('추가 클릭');
                  gridObj.setToolbarValues({ mode: 'N' });
                },
                condition: {
                  visible(toolbarInfo) {
                    console.log('visible ', toolbarInfo);
                    const field = toolbarInfo.field;
                    const values = toolbarInfo.values;
                    return values['theme'] == 'light';
                  },
                },
              },
              {
                renderer: { type: 'button', icon: 'edit' },
                rendererClassName: 'dg-primary',
                label: '편집',
                click(info) {
                  console.log(info);
                },
                condition: {
                  disabled(toolbarInfo) {
                    const field = toolbarInfo.field;
                    const values = toolbarInfo.values;

                    return values['theme'] == 'light';
                  },
                },
              },
              {
                renderer: { type: 'button', icon: 'mapping' },
                rendererClassName: 'dg-secondary',
                label: '맵핑',
                click(info) {
                  console.log(info);
                },
              },
              {
                renderer: { type: 'button', icon: 'preview' },
                rendererClassName: 'dg-info',
                label: '미리보기',
                click(info) {
                  console.log(info);
                },
              },
              {
                renderer: { type: 'button', icon: 'permission' },
                rendererClassName: 'dg-success',
                label: '권한',

                click(info) {
                  console.log(info);
                },
              },
              {
                renderer: { type: 'button', icon: 'parameter' },
                rendererClassName: 'dg-warning',
                label: 'parameter',
                click(info) {
                  console.log(info);
                },
              },
              {
                renderer: { type: 'button', icon: 'start' },
                rendererClassName: 'dg-danger',
                label: 'Start',
                click(info) {
                  console.log(info);
                },
              },
              {
                renderer: { type: 'button', icon: 'stop' },
                label: 'Stop',
                click(info) {
                  console.log(info);
                },
              },
              {
                renderer: { type: 'button', icon: 'pause' },
                label: 'Pause',
                click(info) {
                  console.log(info);
                },
              },

              {
                renderer: { type: 'button', icon: 'restart' },
                label: 'Restart',
                click(info) {
                  console.log(info);
                },
              },
              {
                renderer: { type: 'button', icon: 'terminate' },
                label: 'Terminate',
                click(info) {
                  console.log(info);
                },
              },

              {
                renderer: { type: 'button', icon: 'delete' },
                label: '삭제',
                click(info) {
                  console.log(info);
                },
              },
              {
                renderer: { type: 'button', icon: 'save' },
                label: '저장',
                click(info) {
                  console.log(info);
                },
              },
              {
                renderer: { type: 'button', icon: 'copy' },
                label: '복사',
                click(info) {
                  console.log(info);
                },
              },
              {
                renderer: { type: 'button', icon: 'move' },
                label: '이동',
                click(info) {
                  console.log(info);
                },
              },
              {
                renderer: { type: 'button', icon: 'upload' },
                label: '업로드',
                click(info) {
                  console.log(info);
                },
              },
              {
                renderer: { type: 'button', icon: 'download' },
                label: '다운로드',
                click(info) {
                  console.log(info);
                },
              },
              {
                renderer: { type: 'button', icon: 'refresh' },
                label: '새로고침',
                click(info) {
                  console.log(info);
                },
              },
              {
                renderer: { type: 'button', icon: 'search' },
                //label: '검색',
                click(info) {
                  console.log(info);
                },
              },
              {
                renderer: { type: 'button', icon: 'cut' },
                //label: '잘라내기',
                click(info) {
                  console.log(info);
                },
              },

              ,
            ],
          },
        ],
      ],
    },
    fields: colItem,
    items: aaa,
  });
}
`}},{slug:`uitest-toolbarSearch`,title:`도구 모음 검색`,file:`toolbarSearch.html`,files:[`toolbarSearch.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/employee.js`,`data/examples/toolbarSearch.js`,`asset/pages/toolbarSearch.js`],initialSource:{file:`asset/pages/toolbarSearch.js`,code:`var gridObj;

function loadGrid(initFlag) {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem, message) {
  const searchFn = (info) => {
    const result = gridObj.search(info.values.searchValue);

    console.log('result : ', result);

    document.getElementById('searchData').innerHTML = result.matchIndex + '/' + result.count;
    // toolbar setValue 처리 할것.
  };

  gridObj = Daracl.grid.create(element, {
    style: 'striped',
    selectionMode: 'multiCell', // row , cell , multiRow , multiCell	// 선택 방법.
    theme: G_GRID_THEME,
    toolbar: {
      enabled: true,
      arrowEnabled: true,
      height: 40,
      items: [
        [
          {
            position: 'left',
            children: [
              {
                label: 'Theme',
                name: 'theme',
                width: 200,
                renderer: {
                  type: 'dropdown',
                  listItem: {
                    list: [
                      { label: '다크', value: 'dark' },
                      { label: '라이트', value: 'light' },
                    ],
                  },
                },

                defaultValue: 'light',

                change: (info) => {
                  console.log(info, info.value);

                  gridObj.setTheme(info.value);
                },
              },
            ],
          },
        ],
        [
          {
            position: 'left',
            children: [
              {
                label: '검색 결과',
                rendererClassName: 'search-result',
                renderer: {
                  type: 'label',
                },
              },
              {
                renderer: {
                  type: 'html',
                },

                defaultValue() {
                  return '<span id="searchData">0/0</span>';
                },
              },
            ],
          },
          {
            position: 'right',
            children: [
              {
                name: 'searchValue',
                renderer: 'search',
                placeholder: '검색어',
                width: 200,
                search: searchFn,
              },
              {
                renderer: { type: 'button', icon: 'mapping' },
                label: '맵핑',
                click(info) {
                  console.log(info);
                },
              },
            ],
          },
        ],
      ],
    },
    fields: colItem,
    items: aaa,
  });
}
`}},{slug:`uitest-tooltip`,title:`셀 툴팁`,file:`tooltip.html`,files:[`tooltip.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/examples/tooltip.js`,`asset/pages/tooltip.js`],initialSource:{file:`asset/pages/tooltip.js`,code:`var gridObj;

function loadGrid(initFlag) {
  const jsonInfo = getItem(1, 500, 20);

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem, message) {
  gridObj = Daracl.grid.create(element, {
    style: 'striped',
    selectionMode: 'multiCell', // row , cell , multiRow , multiCell	// 선택 방법.
    theme: G_GRID_THEME,
    enabledTooltip: true,
    header: {
      enabledViewAllLabel: true,
    },
    aside: {
      lineNumber: { enabled: true },
    },

    scroll: {
      vertical: {
        enable1: false,
        onUpdate: function (item) {
          // 스크롤 업데이트.
          //console.log(item);
          //return true;
        },
      },
      horizontal: {
        enabledWheel: true,
      },
    },

    fields: colItem,
    items: aaa,
    body: {
      row: {
        height: 50,
      },
    },
  });
}
`}},{slug:`uitest-transformContainer`,title:`transform 컨테이너 포커스 검증`,file:`transformContainer.html`,files:[`transformContainer.html`],initialSource:{file:`transformContainer.html`,code:`﻿<!doctype html>
<html lang="ko">
<head><meta charset="utf-8"><title>상위 스크롤 유지 검증</title></head>
<body>
<h1>transform 컨테이너 포커스 검증</h1>
<p>아래로 스크롤하여 셀을 클릭하세요. 읽기 전용 문자 입력, 한글 편집, 방향키, 복사·붙여넣기, 메뉴 종료 후 상위 스크롤 위치를 확인하세요.</p>
<div id="container" style="height:450px;overflow-y:auto;transform:translateY(-30px);margin-top:60px;border:1px solid">
<div style="height:1200px">아래로 스크롤</div><div id="grid"></div><div style="height:400px"></div>
</div>
<script type="module">
import { DaraGrid } from '/src/index.ts';
const extraFields = Array.from({ length: 27 }, (_, index) => ({
  name: \`field\${index + 4}\`,
  label: \`필드 \${index + 4}\`,
  width: 140,
  editRenderer: { type: 'text' },
}));
DaraGrid.create(document.getElementById('grid'), {
  width: 'auto', height: 300, editable: true, rowIdField: 'id', selectionMode: 'multiCell',
  fields: [
    { name: 'id', width: 100, editable: false },
    { name: 'name', width: 180, editRenderer: { type: 'text' } },
    { name: 'choice', width: 180, editRenderer: { type: 'dropdown', listItem: { list: ['A', 'B'] } } },
    ...extraFields,
  ],
  items: Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    name: \`항목 \${i + 1}\`,
    choice: 'A',
    ...Object.fromEntries(extraFields.map((field) => [field.name, \`\${field.label} / 행 \${i + 1}\`])),
  })),
});
<\/script>
</body></html>
`}},{slug:`uitest-tree`,title:`계층형 트리`,file:`tree.html`,files:[`tree.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/tree.js`,`data/examples/tree.js`,`asset/pages/tree.js`],initialSource:{file:`asset/pages/tree.js`,code:`var gridObj;
function loadGrid(initFlag) {
  let jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem) {
  gridObj = Daracl.grid.create(element, {
    selectionMode: 'cell', // row , cell , multiRow , multiCell	// 선택 방법.
    tree: {
      expandDepth: 0,
      defaultExpandedIds: ['1-1'],
      treeNodeIconClass(item, value) {
        if ((item.id || '').startsWith('1-1')) {
          return item._dg$depth === 2 ? 'dg-file-type1' : 'dg-folder-type1';
        } else if ((item.id || '').startsWith('1-2')) {
          return item._dg$depth === 2 ? 'dg-file-type2' : 'dg-folder-type2';
        } else {
          return '';
        }
      },
    },
    search: {
      enabled: true,
      //hideNonMatched: true,
      enabledColumnFix: true,
      click: false,
      mode: 'simple', //'full'
      width: 700,
      height: 250,
      onlyCloseButton: true,
      useRememberValue: true,
      callback: (data) => {
        //console.log(data)
      },
      rememberValue: { field: '$all', val: 'asdf' },
    },
    fields: colItem,
    items: aaa,
    toolbar: {
      enabled: true,
      height: 40,
      items: [
        [
          {
            position: 'left',
            children: [
              {
                label: '전체열기',
                renderer: {
                  type: 'button',
                },
                click: (info) => {
                  gridObj.expandAll();
                },
              },
              {
                label: '전체닫기',
                renderer: {
                  type: 'button',
                },
                click: (info) => {
                  gridObj.collapseAll();
                },
              },
            ],
          },
        ],
      ],
    },
  });
}
`}},{slug:`uitest-treeFlatData`,title:`평탄 데이터 트리`,file:`treeFlatData.html`,files:[`treeFlatData.html`,`data/businessFixtures.js`,`data/sampleConfig.js`,`data/treeflat.js`,`data/examples/treeFlatData.js`,`asset/pages/treeFlatData.js`],initialSource:{file:`asset/pages/treeFlatData.js`,code:`var gridObj;
function loadGrid(initFlag) {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem) {
  gridObj = Daracl.grid.create(element, {
    selectionMode: 'cell', // row , cell , multiRow , multiCell	// 선택 방법.
    tree: {
      isFlatData: true,
      expandDepth: 2,
      //defaultExpandedIds: ['1-1'],
    },
    search: {
      enabled: true,
      enabledColumnFix: true,
      click: false,
      mode: 'simple', //'full'
      width: 700,
      height: 250,
      onlyCloseButton: true,
      useRememberValue: true,
      callback: (data) => {
        //console.log(data)
      },
      rememberValue: { field: '$all', val: 'asdf' },
    },
    fields: colItem,
    items: aaa,
  });
}
`}},{slug:`uitest-treeLazyLoad`,title:`트리 지연 로딩`,file:`treeLazyLoad.html`,files:[`treeLazyLoad.html`,`data/examples/treeLazyLoad.js`,`asset/pages/treeLazyLoad.js`],initialSource:{file:`asset/pages/treeLazyLoad.js`,code:`var gridObj;

function writeTreeLazyLog(message) {
  const logElement = document.getElementById('lazyLog');
  const time = new Date().toLocaleTimeString();
  logElement.textContent = \`[\${time}] \${message}\\n\` + logElement.textContent;
}

document.addEventListener('DOMContentLoaded', function () {
  gridObj = Daracl.grid.create(document.getElementById('sample'), {
    selectionMode: 'cell',
    tree: {
      idField: 'id',
      hasChildrenField: 'hasChildren',
      // 폴더를 처음 펼칠 때만 호출된다. 반환한 행들이 해당 노드의 자식으로 추가된다.
      lazyLoad: (item, signal) => {
        writeTreeLazyLog(\`요청: \${item.name} (\${item.id})\`);
        return fetchTreeLazyChildren(item, signal).then(
          (children) => {
            writeTreeLazyLog(\`응답: \${item.name} → \${children.length}건\`);
            return children;
          },
          (error) => {
            if (error.name === 'AbortError') {
              writeTreeLazyLog(\`취소: \${item.name} (setItems로 요청이 abort 됨)\`);
            } else {
              writeTreeLazyLog(\`실패: \${item.name} → \${error.message} (다시 펼치면 재시도)\`);
            }
            throw error;
          },
        );
      },
    },
    fields: getTreeLazyFields(),
    items: getTreeLazyRootItems(),
    toolbar: {
      enabled: true,
      height: 40,
      items: [
        [
          {
            position: 'left',
            children: [
              {
                label: '다시 조회(setItems)',
                renderer: { type: 'button' },
                click: () => {
                  // 진행 중인 지연 로딩 요청은 abort 되고 늦게 온 응답은 무시된다.
                  gridObj.setItems(getTreeLazyRootItems());
                  writeTreeLazyLog('setItems: 최상위 노드 다시 조회');
                },
              },
              {
                label: '전체열기',
                renderer: { type: 'button' },
                click: () => gridObj.expandAll(),
              },
              {
                label: '전체닫기',
                renderer: { type: 'button' },
                click: () => gridObj.collapseAll(),
              },
              {
                label: '변경 행 확인',
                renderer: { type: 'button' },
                click: () => {
                  // 지연 로딩으로 추가된 행은 조회(R) 상태라 변경 행에 포함되지 않는다.
                  writeTreeLazyLog(\`변경 행: \${gridObj.getChangedItems().length}건 / 로드된 행: \${gridObj.getAllItems().length}건\`);
                },
              },
            ],
          },
        ],
      ],
    },
  });
});
`}}],Mr={"dependentRenderer.html":[`Conditional Cell Editors`,`Choose a number, date, textarea or dropdown editor from another value in the same row. Change the kind and edit the value to see the dependent renderer select an editor.`,`같은 행의 종류 값에 따라 숫자·날짜·여러 줄·드롭다운 편집기를 선택합니다. 종류를 바꾼 뒤 값을 편집해 조건별 렌더러의 동작을 확인할 수 있습니다.`],"group-rowspan-summary.html":[`Grouped and Merged Export`,`Group and merge part rows, show quantity subtotals, and export the result to Excel, PDF, CSV or JSON. Compare formatted exports with source-row formats.`,`부품 행을 그룹화·병합하고 수량 소계와 총계를 표시합니다. Excel·PDF의 화면형 결과와 CSV·JSON의 원본 행 내보내기를 비교할 수 있습니다.`],"transformContainer.html":[`Focus Inside a Transformed Container`,`Check cell focus, keyboard navigation and editing in a grid inside a scrolled transformed container.`,`스크롤과 transform이 적용된 상위 컨테이너 안에서 셀 포커스, 키보드 이동, 편집 동작을 확인합니다.`],"treeLazyLoad.html":[`Lazy Loading Tree Nodes`,`Load child rows when a tree node is first expanded. Try reloading root rows while a request is pending and inspect cancellation and change tracking.`,`트리 노드를 처음 펼칠 때 자식 행을 불러옵니다. 요청 중 최상위 행을 다시 조회해 취소 동작과 변경 행 추적을 확인할 수 있습니다.`],"remote.html":[`Remote Data Loading and Saving`,`Load, search, sort, save and delete rows through dataSource and toolbar.remote. This static demo uses in-memory sample requests; the original HTTP example requires the ui-grid development server.`,`dataSource와 toolbar.remote로 조회·검색·정렬·저장·삭제하는 예제입니다. 정적 화면은 메모리 목 요청을 사용하며 원본 HTTP 예제는 ui-grid 개발 서버에서 실행합니다.`],"remoteInfinite.html":[`Remote Infinite Scrolling`,`Append remote pages near the scroll boundary and restart from page one when sorting. This static demo uses in-memory sample requests; the original HTTP example requires the ui-grid development server.`,`스크롤 끝에서 다음 페이지를 이어 붙이고 정렬 시 첫 페이지부터 재조회합니다. 정적 화면은 메모리 목 요청을 사용하며 원본 HTTP 예제는 ui-grid 개발 서버에서 실행합니다.`],"toolbar-export-file.html":[`Toolbar File Downloads`,`Choose Excel, CSV, JSON or PDF in the grid toolbar, then download the selected format. Inspect the exportFile renderer and per-format file settings.`,`그리드 툴바에서 Excel·CSV·JSON·PDF 형식을 선택한 뒤 다운로드하는 예제입니다. exportFile 렌더러와 형식별 파일 설정을 확인할 수 있습니다.`],"context-export-file.html":[`Context Menu File Downloads`,`Download Excel, CSV, JSON or PDF through the grid context menu. Inspect built-in export actions, submenu keys and title-based file names.`,`컨텍스트 메뉴에서 Excel·CSV·JSON·PDF 형식을 선택해 파일을 다운로드하는 예제입니다. 내장 내보내기 동작과 하위 메뉴 키, 제목 기반 파일명을 확인할 수 있습니다.`],"asideRowCheck.html":[`Row Checkboxes`,`Add row checkboxes to a JavaScript data grid and inspect checked rows. Compare checkbox selection with row selection using the live example and source code.`,`JavaScript 데이터 그리드에 행 체크박스를 추가하고 체크된 행을 확인하는 예제입니다. 행 선택과 체크박스 선택의 동작을 실행 화면과 소스 코드로 비교할 수 있습니다.`],"builder/builder.html":[`Grid Options Builder`,`Configure a data grid visually with list, grouping, tree, row span and chart presets. Apply options, inspect generated configuration and try data exports.`,`목록·그룹 합계·트리·셀 병합·차트 프리셋으로 그리드를 설정하는 옵션 빌더입니다. 옵션 변경을 미리보기에 적용하고 생성된 설정과 데이터 내보내기를 확인할 수 있습니다.`],"contextmenu.html":[`Grid Context Menu`,`Configure a data grid context menu with custom actions. Inspect menu options and event callbacks in the runnable JavaScript example.`,`그리드의 컨텍스트 메뉴와 사용자 정의 동작을 설정하는 예제입니다. 메뉴 옵션과 이벤트 콜백을 실제 화면 및 JavaScript 코드로 확인할 수 있습니다.`],"crudRow.html":[`Add, Edit and Delete Grid Rows`,`Add, update and delete data grid rows through the instance API. Follow row changes in the live grid and inspect the associated JavaScript handlers.`,`인스턴스 API로 데이터 행을 추가·수정·삭제하는 예제입니다. 그리드의 데이터 변경 결과와 각 동작을 처리하는 JavaScript 핸들러를 확인할 수 있습니다.`],"csv-export.html":[`CSV Export`,`Export list, grouped, merged, chart and tree grid data to CSV. Compare all rows, visible rows, selected rows, hidden columns and formatted values.`,`목록·그룹·셀 병합·차트·트리 데이터를 CSV로 내보내는 예제입니다. 전체 행·표시 행·선택 행과 숨김 열 포함 및 표시 포맷 옵션을 비교할 수 있습니다.`],"demo.html":[`Interactive Data Grid Demo`,`Explore the Dara Grid demo with adjustable row counts, column counts, header layouts and themes. Inspect the grid configuration and sample business data.`,`행 수·컬럼 수·다단 헤더·테마를 바꿔보는 Dara Grid 종합 데모입니다. 실제 업무 형태의 예제 데이터와 그리드 구성 코드를 함께 확인할 수 있습니다.`],"edit.html":[`Cell Editing`,`Try inline cell editing with field-specific editors in Dara Grid. Inspect editable column settings, data and editing callbacks.`,`필드별 편집기를 사용한 인라인 셀 편집 예제입니다. 편집 가능한 컬럼 설정과 예제 데이터, 편집 동작을 처리하는 코드를 확인할 수 있습니다.`],"event.html":[`Grid Events`,`Inspect data grid event callbacks while interacting with rows and cells. Review JavaScript event handlers alongside the live example.`,`행과 셀을 조작하면서 그리드 이벤트 콜백을 확인하는 예제입니다. 실행 화면과 이벤트 핸들러 코드를 함께 살펴볼 수 있습니다.`],"excel-export.html":[`Excel Export and Merged Cells`,`Download an XLSX file from a data grid, including merged cells. Inspect the export options, column definitions and sample data.`,`그리드 데이터를 셀 병합과 함께 Excel XLSX 파일로 다운로드하는 예제입니다. 내보내기 옵션과 컬럼 정의, 예제 데이터를 확인할 수 있습니다.`],"excel-export-chart.html":[`Excel Chart Export`,`Export grid cells containing charts to Excel XLSX. Compare the live chart display with the exported workbook and review export settings.`,`차트가 표시된 그리드 셀을 Excel XLSX로 내보내는 예제입니다. 화면의 차트와 내보내기 결과를 비교하고 관련 설정 코드를 확인할 수 있습니다.`],"excel-export-group.html":[`Grouped Data Excel Export`,`Export grouped sales data with three-level headers to Excel. Inspect transaction and sales columns, regional subtotals and grand totals in the XLSX workbook.`,`거래 정보·판매 실적의 3단 헤더와 그룹 합계를 Excel로 내보내는 예제입니다. 지역·분류별 소계와 수량·금액 총계, XLSX 다운로드를 확인할 수 있습니다.`],"excel-export-tree.html":[`Tree Data Excel Export`,`Export hierarchical grid data to an Excel workbook. Inspect tree options, parent-child sample data and the XLSX export handler.`,`계층형 트리 그리드 데이터를 Excel 통합 문서로 내보내는 예제입니다. 트리 옵션과 부모·자식 데이터, XLSX 내보내기 핸들러를 확인할 수 있습니다.`],"gridStyle.html":[`Data Grid Styles`,`Compare grid styling options and custom cell appearance. Review the JavaScript configuration used to apply styles to business data.`,`그리드 스타일과 셀 표시 방식을 비교하는 예제입니다. 업무 데이터에 스타일을 적용하는 JavaScript 설정을 확인할 수 있습니다.`],"group-rowspan.html":[`Group Row Span Example`,`Merge consecutive matching part numbers and part names with rowSpanFields. Browse 100 detail rows without adding group header rows.`,`rowSpanFields로 연속된 동일 부품 번호와 부품명 셀을 병합하는 예제입니다. 그룹 헤더를 추가하지 않고 부품 상세 데이터 100건을 스크롤하며 확인할 수 있습니다.`],"grouping.html":[`Grouping and Totals`,`Group data grid rows by multiple fields and display subtotals and a grand total. Inspect groupingFields and summary configuration.`,`여러 필드를 기준으로 데이터 행을 그룹화하고 소계·총계를 표시하는 예제입니다. groupingFields와 합계 설정을 실행 화면 및 코드로 확인할 수 있습니다.`],"headerHelp.html":[`Column Header Help`,`Add help information to data grid column headers. Inspect header configuration and try contextual help in the runnable example.`,`컬럼 헤더에 도움말을 추가하는 예제입니다. 헤더 설정과 상황에 맞는 안내 표시를 실제 그리드에서 확인할 수 있습니다.`],"headerHidden.html":[`Show and Hide Columns`,`Control column visibility in Dara Grid. Compare the displayed fields and inspect the configuration used to hide grid columns.`,`Dara Grid 컬럼의 표시·숨김을 설정하는 예제입니다. 화면에 나타나는 필드와 컬럼을 숨기는 구성 코드를 비교할 수 있습니다.`],"headerSort.html":[`Column Header Sorting`,`Sort data by clicking grid column headers. Inspect sort configuration and compare row order in the live example.`,`컬럼 헤더를 클릭해 데이터 정렬을 확인하는 예제입니다. 정렬 설정 코드와 실제 그리드의 행 순서 변화를 비교할 수 있습니다.`],"hover.html":[`Row and Cell Hover`,`Explore row and cell hover behavior in a data grid. Inspect hover options and compare pointer feedback in the preview.`,`그리드 행·셀의 마우스 호버 동작을 확인하는 예제입니다. 호버 옵션과 포인터 이동에 따른 화면 반응을 비교할 수 있습니다.`],"keydown.html":[`Grid Keyboard Navigation`,`Navigate grid cells with the keyboard. Inspect key handling and selection behavior in the JavaScript data grid example.`,`키보드로 그리드 셀을 탐색하는 예제입니다. 키 입력 처리와 셀 선택 동작을 실행 화면 및 JavaScript 코드로 확인할 수 있습니다.`],"moveRow.html":[`Drag and Drop Rows`,`Reorder data grid rows with drag and drop. Inspect row move options and the JavaScript callbacks used during a move.`,`드래그 앤 드롭으로 그리드 행 순서를 바꾸는 예제입니다. 행 이동 옵션과 이동 과정에서 실행되는 JavaScript 콜백을 확인할 수 있습니다.`],"moveRowMultiCell.html":[`Row Moving with Multiple Cell Selection`,`Combine multi-cell selection with drag-and-drop row movement. Inspect how selection and row move options work together.`,`다중 셀 선택과 드래그 행 이동을 함께 사용하는 예제입니다. 선택 옵션과 행 이동 설정이 함께 동작하는 방식을 확인할 수 있습니다.`],"multipleGrid.html":[`Multiple Independent Grids`,`Render multiple Dara Grid instances on one page. Compare independent data, column definitions and grid interactions.`,`한 화면에 여러 Dara Grid 인스턴스를 구성하는 예제입니다. 각 그리드의 독립적인 데이터·컬럼 정의·사용자 동작을 확인할 수 있습니다.`],"paging.html":[`Client-Side Paging`,`Browse grid data with client-side paging and page controls. Inspect page size and footer paging configuration.`,`클라이언트 사이드 페이징으로 그리드 데이터를 탐색하는 예제입니다. 페이지 크기와 푸터 페이징 설정 코드를 확인할 수 있습니다.`],"pdf-export-simple.html":[`Data Grid PDF Export`,`Download a basic data grid as PDF with visible columns and the current data view. Inspect PDF export settings and the download handler.`,`기본 데이터 그리드의 표시 컬럼과 현재 데이터 뷰를 PDF로 다운로드하는 예제입니다. PDF 내보내기 설정과 다운로드 핸들러를 확인할 수 있습니다.`],"pdf-export-group.html":[`Grouped Data PDF Export`,`Export grouped sales data to PDF with three-level transaction and sales headers. Inspect country and category subtotals and totals for quantity, revenue, cost and profit.`,`거래 정보·판매 실적을 3단 헤더로 표시하고 PDF로 내보내는 예제입니다. 국가·상품 분류별 소계와 수량·매출액·원가·이익의 총계를 확인할 수 있습니다.`],"pdf-export-chart.html":[`Grid Charts in PDF`,`Export data grid charts to PDF. Compare chart cells in the preview and inspect the PDF download configuration.`,`그리드의 차트 셀을 PDF로 내보내는 예제입니다. 화면의 차트 표시와 PDF 다운로드 설정을 함께 확인할 수 있습니다.`],"renderer.html":[`Grid Cell Renderers`,`Explore cell renderers for displaying data in Dara Grid. Inspect renderer definitions and the data supplied to each column.`,`Dara Grid의 셀 렌더러 표시 방식을 확인하는 예제입니다. 렌더러 정의와 각 컬럼에 전달되는 데이터를 살펴볼 수 있습니다.`],"scrollbar.html":[`Grid Scrollbar Options`,`Configure grid scrollbars and explore virtual scrolling. Inspect scrolling options while navigating rows and columns.`,`그리드 스크롤바 옵션과 가상 스크롤을 확인하는 예제입니다. 행·컬럼을 탐색하면서 스크롤 설정을 비교할 수 있습니다.`],"search.html":[`Search Grid Data`,`Find matching values in data grid rows and cells. Inspect search options and JavaScript handlers in the live grid example.`,`그리드 행·셀 데이터에서 일치하는 값을 검색하는 예제입니다. 검색 옵션과 JavaScript 핸들러를 실제 화면에서 확인할 수 있습니다.`],"selection.html":[`Row and Cell Selection`,`Compare row, cell and multi-selection modes in Dara Grid. Inspect selectionMode and related selection options.`,`Dara Grid의 행·셀·다중 선택 모드를 비교하는 예제입니다. selectionMode와 관련 선택 옵션을 실행 화면 및 소스에서 확인할 수 있습니다.`],"summary.html":[`Grid Selection Summary`,`Display summary information for grid data and selections. Inspect summary configuration and observe updates while selecting cells.`,`그리드 데이터와 선택 영역의 요약 정보를 표시하는 예제입니다. 요약 설정과 셀 선택에 따른 표시 변화를 확인할 수 있습니다.`],"toolbar.html":[`Custom Grid Toolbar`,`Build a data grid toolbar with interactive controls and actions. Inspect toolbar items, renderers and event callbacks.`,`대화형 컨트롤과 동작을 담은 그리드 툴바 예제입니다. 툴바 항목·렌더러·이벤트 콜백을 구성하는 코드를 확인할 수 있습니다.`],"toolbarSearch.html":[`Search from the Grid Toolbar`,`Add search controls to a data grid toolbar. Inspect how toolbar input and search actions connect to grid data.`,`그리드 툴바에 검색 컨트롤을 추가하는 예제입니다. 툴바 입력과 검색 동작을 데이터에 연결하는 코드를 확인할 수 있습니다.`],"tooltip.html":[`Grid Cell Tooltips`,`Show tooltips for grid cells and inspect tooltip configuration. Try the preview and review the source used to display contextual information.`,`그리드 셀에 툴팁을 표시하는 예제입니다. 실행 화면에서 안내 내용을 확인하고 툴팁을 구성하는 소스 코드를 살펴볼 수 있습니다.`],"tree.html":[`Nested Tree Grid`,`Render nested parent-child data in a tree grid. Expand and collapse branches and inspect tree column and hierarchy options.`,`중첩된 부모·자식 데이터를 트리 그리드에 표시하는 예제입니다. 노드 펼치기·접기와 트리 컬럼·계층 구성 옵션을 확인할 수 있습니다.`],"treeFlatData.html":[`Tree Grid from Flat Data`,`Build a tree grid from flat rows with parent identifiers. Inspect idField, parentIdField and flat-data tree configuration.`,`부모 식별자가 있는 평면 데이터로 트리 그리드를 구성하는 예제입니다. idField·parentIdField와 평면 데이터 트리 옵션을 확인할 수 있습니다.`]};function Nr(e,t){let n=Mr[e];return{title:{en:n?.[0]??t,ko:t},description:{en:n?.[1]??`Explore ${t} with a runnable Dara Grid example and its JavaScript source and data.`,ko:n?.[2]??`${t}의 실행 화면과 JavaScript 소스, 예제 데이터를 확인할 수 있습니다.`}}}var Pr=[{name:`id`,label:`ID`,width:60,align:`center`},{name:`name`,label:`Name`,width:140},{name:`position`,label:`Position`,width:180},{name:`department`,label:`Department`,width:140}],Fr=Tr,Ir=[{name:`id`,label:`ID`,width:60,align:`center`},{name:`name`,label:`Name`,width:140},{name:`position`,label:`Position`,width:180},{name:`department`,label:`Department`,width:140}],Lr=[{name:`name`,label:`Name`,width:140},{name:`age`,label:`Age`,width:80,align:`right`,editRenderer:{type:`number`}},{name:`department`,label:`Department`,width:160,editRenderer:{type:`dropdown`,listItem:{labelField:`label`,valueField:`value`,list:[{label:`Platform`,value:`Platform`},{label:`Design`,value:`Design`},{label:`Product`,value:`Product`},{label:`Quality`,value:`Quality`},{label:`Data`,value:`Data`}]}}},{name:`active`,label:`Active`,width:90,align:`center`,renderer:{type:`switch`},editRenderer:{type:`switch`}}],Rr=Tr,zr=[{name:`name`,label:`Name`,width:140},{name:`age`,label:`Age`,width:80,align:`right`},{name:`salary`,label:`Salary`,width:120,align:`right`,displayFormat:{type:`number`,format:`0,0`}}],Br=Tr,Vr=[{name:`id`,label:`ID`,width:60,align:`center`},{name:`name`,label:`Name`,width:160},{name:`department`,label:`Department`,width:160}],Hr=Tr,Ur=[{name:`name`,label:`Name`,width:140},{name:`department`,label:`Department`,width:140},{name:`salary`,label:`Salary`,width:120,align:`right`,displayFormat:{type:`number`,format:`0,0`}}],Wr=Tr,Gr=[{name:`name`,label:`Name`,width:220,renderer:{type:`tree`}},{name:`type`,label:`Type`,width:90},{name:`size`,label:`Size`,width:90,align:`right`}],Kr=Or,qr=[{name:`name`,label:`Name`,width:160},{name:`department`,label:`Department`,width:160}],Jr=Tr,Yr=[`Bracket`,`Fastener`,`Panel`,`Cover`,`Connector`],Xr=[`Front`,`Rear`,`Left`,`Right`,`Center`],Zr=Array.from({length:100},(e,t)=>{let n=Math.floor(t/25),r=Math.floor(t%25/5);return{id:t+1,partNo:`P-${100+n*100}`,partName:Yr[r],description:`${Xr[t%Xr.length]} ${Yr[r].toLowerCase()}`,quantity:(t%8+1)*(n+1)}}),Qr=[{name:`partNo`,label:`Part No.`,width:160},{name:`partName`,label:`Part Name`,width:220},{name:`description`,label:`Description`,width:300},{name:`quantity`,label:`Quantity`,width:120,align:`right`}],$r=[...jr.map(e=>({slug:e.slug,title:Nr(e.file,e.title).title.en,category:`UI Tests`,description:Nr(e.file,e.title).description.en,sourceExample:{file:e.file,files:e.files,initialSource:e.initialSource},relatedApi:[],buildOptions:()=>({}),code:()=>({ts:``,js:``})})),{slug:`group-rowspan`,title:`Group Row Span`,category:`Basic`,description:`100 part detail rows from group-rowspan.html. Merge consecutive equal part numbers and part names with rowSpanFields, without adding group header rows. Select cells and scroll to inspect merged boundaries.`,relatedApi:[{label:`GridOptions`,href:`/api/grid-options`}],height:420,buildOptions:()=>({height:420,rowSpanFields:[`partNo`,`partName`],selectionMode:`multiCell`,fields:Qr,items:Zr.map(e=>({...e}))}),code:()=>{let e=`const partNames = ['Bracket', 'Fastener', 'Panel', 'Cover', 'Connector'];
const descriptions = ['Front', 'Rear', 'Left', 'Right', 'Center'];
const items = Array.from({ length: 100 }, (_, index) => {
  const partIndex = Math.floor(index / 25);
  const nameIndex = Math.floor((index % 25) / 5);
  return {
    id: index + 1,
    partNo: \`P-\${100 + partIndex * 100}\`,
    partName: partNames[nameIndex],
    description: \`\${descriptions[index % descriptions.length]} \${partNames[nameIndex].toLowerCase()}\`,
    quantity: ((index % 8) + 1) * (partIndex + 1),
  };
});

const grid = DaraGrid.create(document.getElementById('grid'), {
  height: 420,
  rowSpanFields: ['partNo', 'partName'],
  selectionMode: 'multiCell',
  fields: ${JSON.stringify(Qr,null,2)},
  items,
});`;return{ts:`import { DaraGrid } from '@daracl/grid';

${e}`,js:e.replace(`DaraGrid.create`,`Daracl.grid.create`)}}},{slug:`large-data`,title:`Large Dataset (10K / 100K / 1M)`,category:`Basic`,description:`Generate 10,000, 100,000 or 1,000,000 realistic orders in a Worker and load every row into one grid. Browse the entire dataset with virtual scrolling and no paging.`,relatedApi:[{label:`Data guide`,href:`/guide/data`}],buildOptions:()=>({}),code:()=>{let e=`// Generate in a Worker and receive bounded batches to keep transfer work small.
const worker = new Worker(new URL('./largeData.worker.ts', import.meta.url), { type: 'module' });
const rows = [];
worker.onmessage = ({ data }) => {
  if (data.type !== 'batch') return;
  for (const row of data.rows) rows.push(row);
  if (rows.length < data.total) {
    setTimeout(() => worker.postMessage({ type: 'continue' }), 0);
  } else {
    worker.terminate();
    grid.setItems(rows); // ALL rows; no paging options
  }
};
// Run from a dataset-size button (also 10_000 / 100_000):
function generateOrders() {
  worker.postMessage({ type: 'generate', count: 1_000_000 });
}
// Cancel or release memory when leaving the page:
function dispose() {
  worker.terminate();
}`;return{ts:e,js:e.replace(`largeData.worker.ts`,`largeData.worker.js`)}}},{slug:`grouping`,title:`Grouping & PDF Export`,category:`Footer`,description:`160 fictional employee records grouped by department, with salary subtotals and a grand total. Select grouped rows and export the displayed grid to PDF.`,relatedApi:[{label:`GridOptions`,href:`/api/grid-options`}],height:420,buildOptions:(e,t)=>({height:420,selectionMode:`multiRow`,groupingFields:[`department`],groupSummaryFields:[{field:`salary`,expression:`sum`}],showGroupSummary:!0,showGrandSummary:!0,fields:[{name:`department`,label:`Department`,width:140},{name:`name`,label:`Employee`,width:160},{name:`position`,label:`Position`,width:180},{name:`salary`,label:`Annual Salary (USD)`,width:170,align:`right`,renderer:{type:`number`}},{name:`joinDate`,label:`Join Date`,width:120}],items:Tr.map(e=>({...e})),toolbar:{enabled:!0,items:[[{position:`left`,children:[{label:`Export PDF`,renderer:{type:`button`},click:async()=>{let e=t.current;if(e)try{let t=await fetch(Ar);if(!t.ok)throw Error(`Unable to load PDF font`);await e.exportPdf({fileName:`employee-departments.pdf`,title:`Employee salary by department`,orientation:`landscape`,customFont:{name:`NotoSansKR`,data:await t.arrayBuffer()}})}catch(e){window.alert(e instanceof Error?e.message:`PDF export failed`)}}}]}]]}}),code:()=>{let e=`// fields: department, name, position, salary (number renderer), joinDate
// items: 160 fictional employee records; use your own employee data here.
const grid = DaraGrid.create(el, {
  height: 420,
  selectionMode: 'multiRow',
  groupingFields: ['department'],
  groupSummaryFields: [{ field: 'salary', expression: 'sum' }],
  showGroupSummary: true,
  showGrandSummary: true,
  fields,
  items,
});

// Call from an export button. PDF code loads on the first export.
await grid.exportPdf({
  fileName: 'employee-departments.pdf',
  title: 'Employee salary by department',
  orientation: 'landscape',
  // For custom font hosting, fetch a TTF file and provide:
  // customFont: { name: 'NotoSansKR', data: await response.arrayBuffer() },
});`;return{ts:e,js:e.replace(`DaraGrid.create`,`Daracl.grid.create`)}}},{slug:`basic`,title:`Basic Grid`,category:`Basic`,description:"The smallest working grid: a set of column definitions (`fields`) and row data (`items`).",relatedApi:[{label:`GridOptions`,href:`/api/grid-options`},{label:`GridField`,href:`/api/field-item`}],buildOptions:()=>({height:280,fields:Pr,items:Fr}),code:()=>({ts:`import { DaraGrid } from '@daracl/grid';
import '@daracl/grid/style/daracl.grid.css';

const grid = DaraGrid.create(document.getElementById('grid')!, {
  height: 280,
  fields: ${JSON.stringify(Pr,null,2)},
  items: ${JSON.stringify(Fr,null,2)},
});`,js:`const grid = Daracl.grid.create(document.getElementById('grid'), {
  height: 280,
  fields: ${JSON.stringify(Pr,null,2)},
  items: ${JSON.stringify(Fr,null,2)},
});`})},{slug:`selection`,title:`Selection`,category:`Selection`,description:`GridOptions.selectionMode controls how cells/rows can be selected. Switch modes below to see the difference.`,relatedApi:[{label:`GridOptions.selectionMode`,href:`/api/grid-options#selectionMode`},{label:`Selection guide`,href:`/guide/selection`}],controls:[{key:`selectionMode`,label:`Selection Mode`,type:`select`,default:`multiRow`,choices:[{label:`none`,value:`none`},{label:`row`,value:`row`},{label:`multiRow`,value:`multiRow`},{label:`cell`,value:`cell`},{label:`multiCell`,value:`multiCell`}]}],buildOptions:e=>({height:280,selectionMode:e.selectionMode,aside:{lineNumber:{enabled:!0}},fields:Ir,items:Fr}),code:e=>({ts:`const grid = DaraGrid.create(el, {
  selectionMode: '${e.selectionMode}', // 'none' | 'row' | 'multiRow' | 'cell' | 'multiCell'
  aside: { lineNumber: { enabled: true } },
  fields: ${JSON.stringify(Ir,null,2)},
  items,
});

const selected = grid.getSelectedRows();`,js:`const grid = Daracl.grid.create(el, {
  selectionMode: '${e.selectionMode}',
  aside: { lineNumber: { enabled: true } },
  fields: ${JSON.stringify(Ir,null,2)},
  items,
});`})},{slug:`editing`,title:`Editing`,category:`Editing`,description:`GridOptions.editable turns on inline cell editing. Each field chooses its own editRenderer (number, dropdown, switch, …).`,relatedApi:[{label:`GridOptions.editable`,href:`/api/grid-options#editable`},{label:`RendererInfo`,href:`/api/renderer-info`},{label:`Editing guide`,href:`/guide/editing`}],controls:[{key:`editable`,label:`Editable`,type:`boolean`,default:!0}],buildOptions:e=>({height:260,editable:e.editable,selectionMode:`cell`,fields:Lr,items:Rr}),code:e=>({ts:`const grid = DaraGrid.create(el, {
  editable: ${e.editable},
  selectionMode: 'cell',
  fields: [
    { name: 'name', label: 'Name', width: 140 },
    { name: 'age', label: 'Age', width: 80, editRenderer: { type: 'number' } },
    {
      name: 'department',
      label: 'Department',
      width: 160,
      editRenderer: {
        type: 'dropdown',
        listItem: {
          labelField: 'label',
          valueField: 'value',
          list: [
            { label: 'Platform', value: 'Platform' },
            { label: 'Design', value: 'Design' },
          ],
        },
      },
    },
    { name: 'active', label: 'Active', width: 90, renderer: { type: 'switch' }, editRenderer: { type: 'switch' } },
  ],
  items,
});`,js:`const grid = Daracl.grid.create(el, {
  editable: ${e.editable},
  selectionMode: 'cell',
  fields: [ /* ...same as TypeScript... */ ],
  items,
});`})},{slug:`sorting`,title:`Sorting`,category:`Sorting`,description:`header.sort.enabled turns sortable-header behavior on for every column grid-wide. A column can also opt in on its own with field.sort: true, independent of this switch.`,relatedApi:[{label:`SortOption`,href:`/api/sort-option`},{label:`Sorting guide`,href:`/guide/sorting`}],controls:[{key:`enabled`,label:`header.sort.enabled`,type:`boolean`,default:!0},{key:`nullsLast`,label:`header.sort.nullsLast`,type:`boolean`,default:!1}],buildOptions:e=>({height:260,header:{sort:{enabled:e.enabled,nullsLast:e.nullsLast}},fields:zr,items:Br}),code:e=>({ts:`const grid = DaraGrid.create(el, {
  header: {
    sort: { enabled: ${e.enabled}, nullsLast: ${e.nullsLast} },
  },
  fields: [
    { name: 'name', label: 'Name', width: 140 },
    { name: 'age', label: 'Age', width: 80 },
    { name: 'salary', label: 'Salary', width: 120, displayFormat: { type: 'number', format: '0,0' } },
  ],
  items,
});`,js:`const grid = Daracl.grid.create(el, {
  header: { sort: { enabled: ${e.enabled}, nullsLast: ${e.nullsLast} } },
  fields: [ /* no field.sort needed — header.sort.enabled covers every column */ ],
  items,
});`})},{slug:`paging`,title:`Paging`,category:`Paging`,description:`GridOptions.paging holds the client-side paging state; footer.paging renders the page range text in the footer bar.`,relatedApi:[{label:`PagingParam`,href:`/api/paging-param`},{label:`FooterOptions.paging`,href:`/api/footer-options#paging`},{label:`Paging guide`,href:`/guide/paging`}],controls:[{key:`pageSize`,label:`pageSize`,type:`select`,default:`5`,choices:[{label:`5`,value:`5`},{label:`10`,value:`10`},{label:`20`,value:`20`}]}],buildOptions:e=>({height:320,aside:{lineNumber:{enabled:!0}},fields:Vr,items:Hr,paging:{pageSize:Number(e.pageSize),page:1},footer:{enabled:!0,height:35,paging:{enabled:!0,position:`center`,formatPosition:`right`,format:`{{start}} - {{end}} of {{total}}`}}}),code:e=>({ts:`const grid = DaraGrid.create(el, {
  fields,
  items, // 24 rows
  paging: { pageSize: ${e.pageSize}, page: 1 },
  footer: {
    enabled: true,
    paging: { enabled: true, position: 'center', formatPosition: 'right', format: '{{start}} - {{end}} of {{total}}' },
  },
});`,js:`const grid = Daracl.grid.create(el, {
  fields,
  items,
  paging: { pageSize: ${e.pageSize}, page: 1 },
  footer: {
    enabled: true,
    paging: { enabled: true, position: 'center', formatPosition: 'right', format: '{{start}} - {{end}} of {{total}}' },
  },
});`})},{slug:`footer`,title:`Footer`,category:`Footer`,description:`FooterOptions combines a paging indicator and a selection summary in the same bar. Try selecting cells to see the summary update.`,relatedApi:[{label:`FooterOptions`,href:`/api/footer-options`},{label:`Footer guide`,href:`/guide/footer`}],controls:[{key:`showPaging`,label:`footer.paging.enabled`,type:`boolean`,default:!0},{key:`showSummary`,label:`footer.selection.showSummary`,type:`boolean`,default:!0}],buildOptions:e=>({height:280,selectionMode:`multiCell`,fields:Ur,items:Wr,footer:{enabled:!0,height:35,paging:{enabled:e.showPaging,position:`center`,format:`{{start}} - {{end}} of {{total}}`},selection:{position:`left`,format:`Count : {{count}} {{if(enabledSummary)}} Sum : {{sum}}{{/if}}`,showSummary:e.showSummary}}}),code:e=>({ts:`const grid = DaraGrid.create(el, {
  selectionMode: 'multiCell',
  fields,
  items,
  footer: {
    enabled: true,
    paging: { enabled: ${e.showPaging}, position: 'center', format: '{{start}} - {{end}} of {{total}}' },
    selection: {
      position: 'left',
      format: 'Count : {{count}} {{if(enabledSummary)}} Sum : {{sum}}{{/if}}',
      showSummary: ${e.showSummary},
    },
  },
});`,js:`const grid = Daracl.grid.create(el, {
  selectionMode: 'multiCell',
  fields,
  items,
  footer: {
    enabled: true,
    paging: { enabled: ${e.showPaging}, position: 'center', format: '{{start}} - {{end}} of {{total}}' },
    selection: { position: 'left', format: 'Count : {{count}}', showSummary: ${e.showSummary} },
  },
});`})},{slug:`toolbar`,title:`Toolbar`,category:`Toolbar`,description:`ToolbarOptions.items lays out rows of left/right item groups above the grid — buttons, dropdowns, text, search and more.`,relatedApi:[{label:`ToolbarOptions`,href:`/api/toolbar-options`},{label:`Toolbar guide`,href:`/guide/toolbar`}],buildOptions:()=>({height:280,fields:Pr,items:Fr,toolbar:{enabled:!0,height:44,defaultValues:{department:``},items:[[{position:`left`,children:[{label:`Department`,name:`department`,width:160,renderer:{type:`dropdown`,listItem:{includeAllOption:!0,list:[`Platform`,`Design`,`Product`,`Quality`]}},change:e=>console.log(`department change`,e.value)}]},{position:`right`,children:[{name:`search`,label:`Search`,width:200,renderer:`search`,search:e=>console.log(`search`,e)}]}]]}}),code:()=>({ts:`const grid = DaraGrid.create(el, {
  fields,
  items,
  toolbar: {
    enabled: true,
    height: 44,
    defaultValues: { department: '' },
    items: [
      [
        {
          position: 'left',
          children: [
            {
              label: 'Department',
              name: 'department',
              width: 160,
              renderer: {
                type: 'dropdown',
                listItem: { includeAllOption: true, list: ['Platform', 'Design', 'Product', 'Quality'] },
              },
              change: (info) => console.log('department change', info.value),
            },
          ],
        },
        {
          position: 'right',
          children: [
            { name: 'search', label: 'Search', width: 200, renderer: 'search', search: (info) => console.log('search', info) },
          ],
        },
      ],
    ],
  },
});`,js:`const grid = Daracl.grid.create(el, {
  fields,
  items,
  toolbar: {
    enabled: true,
    height: 44,
    items: [
      [
        { position: 'left', children: [ /* dropdown item */ ] },
        { position: 'right', children: [ /* search item */ ] },
      ],
    ],
  },
});`})},{slug:`tree`,title:`Tree Grid`,category:`Tree`,description:`GridOptions.tree turns the grid into a tree grid. This example uses flat rows (id/parentId) with isFlatData: true, plus expandDepth and defaultExpandedIds.`,relatedApi:[{label:`TreeOptions`,href:`/api/tree-options`},{label:`Tree Grid guide`,href:`/guide/tree-grid`}],buildOptions:(e,t)=>({height:320,selectionMode:`row`,tree:{idField:`id`,parentIdField:`parentId`,isFlatData:!0,expandDepth:1,defaultExpandedIds:[`1-1`]},fields:Gr,items:Kr,toolbar:{enabled:!0,height:40,items:[[{position:`left`,children:[{label:`Expand All`,renderer:{type:`button`},click:()=>t.current?.expandAll()},{label:`Collapse All`,renderer:{type:`button`},click:()=>t.current?.collapseAll()}]}]]}}),code:()=>({ts:`const grid = DaraGrid.create(el, {
  selectionMode: 'row',
  tree: {
    idField: 'id',
    parentIdField: 'parentId',
    isFlatData: true,   // rows are flat, grid builds the tree from id/parentId
    expandDepth: 1,
    defaultExpandedIds: ['1-1'],
  },
  fields: [
    { name: 'name', label: 'Name', width: 220, renderer: { type: 'tree' } },
    { name: 'type', label: 'Type', width: 90 },
    { name: 'size', label: 'Size', width: 90, align: 'right' },
  ],
  items: ${JSON.stringify(Kr,null,2)},
  toolbar: {
    enabled: true,
    items: [[{
      position: 'left',
      children: [
        { label: 'Expand All', renderer: { type: 'button' }, click: () => grid.expandAll() },
        { label: 'Collapse All', renderer: { type: 'button' }, click: () => grid.collapseAll() },
      ],
    }]],
  },
});`,js:`const grid = Daracl.grid.create(el, {
  selectionMode: 'row',
  tree: { idField: 'id', parentIdField: 'parentId', isFlatData: true, expandDepth: 1 },
  fields: [ { name: 'name', label: 'Name', renderer: { type: 'tree' } }, /* ... */ ],
  items: ${JSON.stringify(Kr,null,2)},
});`})},{slug:`row-move`,title:`Row Move`,category:`Row Move`,description:`body.rowMove enables drag & drop row reordering. dragStart / dragOver / drop / dragEnd each receive the rows being moved and the drop position.`,relatedApi:[{label:`RowMoveOptions`,href:`/api/row-move-options`},{label:`Row Move guide`,href:`/guide/row-move`}],buildOptions:()=>({height:260,selectionMode:`row`,fields:qr,items:Jr,body:{rowMove:{enabled:!0,dragHandle:`name`,dragStart:e=>console.log(`dragStart`,e.moveItems),dragOver:e=>console.log(`dragOver`,e),drop:e=>console.log(`drop`,e),dragEnd:e=>console.log(`dragEnd`,e)}}}),code:()=>({ts:`const grid = DaraGrid.create(el, {
  selectionMode: 'row',
  fields,
  items,
  body: {
    rowMove: {
      enabled: true,
      dragHandle: 'name', // drag starts only from the "name" cell
      dragStart: ({ moveItems }) => console.log('dragStart', moveItems),
      dragOver: ({ moveItems, dropItemIdx, position }) => console.log('dragOver', position, dropItemIdx),
      drop: ({ moveItems, dropItemIdx, position }) => console.log('drop', position, dropItemIdx),
      dragEnd: ({ moveItems, dropItemIdx, position }) => console.log('dragEnd', position, dropItemIdx),
    },
  },
});`,js:`const grid = Daracl.grid.create(el, {
  selectionMode: 'row',
  fields,
  items,
  body: {
    rowMove: {
      enabled: true,
      dragHandle: 'name',
      drop: (params) => console.log('drop', params),
    },
  },
});`})}],ei=Object.fromEntries($r.map(e=>[e.slug,e])),ti=[{title:{en:`Introduction`,ko:`소개`},items:[{label:{en:`Overview`,ko:`개요`},href:`/introduction/overview`},{label:{en:`Features`,ko:`기능`},href:`/introduction/features`},{label:{en:`Installation`,ko:`설치`},href:`/introduction/installation`},{label:{en:`Quick Start`,ko:`빠른 시작`},href:`/introduction/quick-start`}]},{title:{en:`Guide`,ko:`가이드`},items:[{label:{en:`Basic Grid`,ko:`기본 그리드`},href:`/guide/basic-grid`},{label:{en:`Columns`,ko:`컬럼`},href:`/guide/columns`},{label:{en:`Data`,ko:`데이터`},href:`/guide/data`},{label:{en:`Selection`,ko:`선택`},href:`/guide/selection`},{label:{en:`Editing`,ko:`편집`},href:`/guide/editing`},{label:{en:`Sorting`,ko:`정렬`},href:`/guide/sorting`},{label:{en:`Filtering`,ko:`검색/필터`},href:`/guide/filtering`},{label:{en:`Paging`,ko:`페이징`},href:`/guide/paging`},{label:{en:`Footer`,ko:`푸터`},href:`/guide/footer`},{label:{en:`Toolbar`,ko:`툴바`},href:`/guide/toolbar`},{label:{en:`Tree Grid`,ko:`트리 그리드`},href:`/guide/tree-grid`},{label:{en:`Row Move`,ko:`행 이동`},href:`/guide/row-move`},{label:{en:`Context Menu`,ko:`컨텍스트 메뉴`},href:`/guide/context-menu`},{label:{en:`Events`,ko:`이벤트`},href:`/guide/events`}]},{title:{en:`API Reference`,ko:`API 레퍼런스`},items:[{label:{en:`GridOptions`},href:`/api/grid-options`},{label:{en:`DataSourceOptions`},href:`/api/data-source-options`},{label:{en:`GridField (FieldItem)`},href:`/api/field-item`},{label:{en:`HeaderOptions`},href:`/api/header-options`},{label:{en:`SortOption`},href:`/api/sort-option`},{label:{en:`HeaderResize`},href:`/api/header-resize`},{label:{en:`SearchOptions`},href:`/api/search-options`},{label:{en:`ToolbarOptions`},href:`/api/toolbar-options`},{label:{en:`AsideOptions`},href:`/api/aside-options`},{label:{en:`BodyOptions`},href:`/api/body-options`},{label:{en:`ScrollOptions`},href:`/api/scroll-options`},{label:{en:`FooterOptions`},href:`/api/footer-options`},{label:{en:`PagingParam`},href:`/api/paging-param`},{label:{en:`ValueFormatter`},href:`/api/value-formatter`},{label:{en:`RowMoveOptions`},href:`/api/row-move-options`},{label:{en:`TreeOptions`},href:`/api/tree-options`},{label:{en:`SummaryOptions`},href:`/api/summary-options`},{label:{en:`ContextMenuOptions`},href:`/api/context-menu-options`},{label:{en:`RendererInfo`},href:`/api/renderer-info`},{label:{en:`DaraGrid (instance API)`,ko:`DaraGrid (인스턴스 API)`},href:`/api/grid-instance`}]},{title:{en:`Examples`,ko:`예제`},items:[{label:{en:`Basic`,ko:`기본`},href:`/examples/basic`},{label:{en:`Group Row Span`,ko:`그룹 셀 병합`},href:`/examples/group-rowspan`},{label:{en:`Large Dataset (10K–1M)`,ko:`대용량 (1만·10만·100만)`},href:`/examples/large-data`},{label:{en:`Grouping & PDF`,ko:`그룹 합계 및 PDF`},href:`/examples/grouping`},{label:{en:`Selection`,ko:`선택`},href:`/examples/selection`},{label:{en:`Editing`,ko:`편집`},href:`/examples/editing`},{label:{en:`Sorting`,ko:`정렬`},href:`/examples/sorting`},{label:{en:`Paging`,ko:`페이징`},href:`/examples/paging`},{label:{en:`Footer`,ko:`푸터`},href:`/examples/footer`},{label:{en:`Toolbar`,ko:`툴바`},href:`/examples/toolbar`},{label:{en:`Tree`,ko:`트리`},href:`/examples/tree`},{label:{en:`Row Move`,ko:`행 이동`},href:`/examples/row-move`},...jr.map(e=>({label:Nr(e.file,e.title).title,href:`/examples/${e.slug}`}))]}],ni={ko:{"data-source-options":{summary:`GridOptions.dataSource에 지정하는 서버 조회·저장·삭제, 서버 페이징 및 무한 스크롤 설정입니다. HTTP 조회는 GET, 저장·삭제는 POST가 기본입니다. 생략하면 로컬 데이터를 사용합니다.`,properties:{load:`HTTP 주소 또는 조회 함수입니다. 함수는 조건과 AbortSignal을 받고 { items, total? }을 반환합니다.`,save:`HTTP 주소 또는 저장 함수입니다. { created, updated, deleted }를 받고 신규 ID의 idMap과 실패 행 ID의 failed를 반환할 수 있습니다. soft 삭제 방식이 필요합니다.`,remove:`HTTP 주소 또는 삭제 함수입니다. { deleted }를 받습니다.`,baseUrl:`상대 URL 앞에 붙는 공통 주소`,headers:`공통 헤더. 함수이면 요청마다 호출하므로 인증 토큰 갱신에 사용할 수 있다.`,credentials:`HTTP 요청의 자격 증명 전송 정책입니다.`,timeout:`HTTP 요청 제한 시간(ms)입니다.`,fetchMode:`코어 Ajax 전송 방식`,autoLoad:`그리드 생성 직후 load()를 자동 실행한다. 툴바 사용 여부와 무관하며 dataSource.load가 필요하다. 조회 조건은 툴바 값(툴바가 있을 때)만 사용하고, 실패는 loadError 이벤트로 알린다.`,toolbarParams:`load()·searchRemote() 호출 시 툴바 필드 값을 조회 조건에 포함한다. 같은 이름의 명시 조건이 우선한다.`,loader:`HTTP 요청 중 코어 Ajax 로더 표시 설정. false이면 표시하지 않는다.`,request:`코어 Ajax 대신 사용할 HTTP 전송 함수. 응답 본문(JSON)을 resolve한다.`,requestMap:`HTTP 요청 데이터 변환. 반환값이 조회 쿼리 또는 저장·삭제 본문이 된다.`,responseFilter:"HTTP 응답 검사·정리. responseMap보다 먼저 호출되며 반환값이 responseMap(없으면 검증)에 전달된다. - 성공 응답: 응답 봉투(`{ code, message, data }`) 검사·해제 등에 사용한다. - 상태 코드 오류(2xx 외: 401/403/404/500 등): errorFilter가 없을 때만(호환용, errorFilter 사용 권장) `info.ok`가 false로 호출되며 `response`는 응답 본문(JSON이면 파싱한 값)이다. 값을 반환하면 오류가 복구되어 정상 응답처럼 이어지고(예: 404 → `{ items: [] }`), 던지면 그 오류가 전달되며, `info.error`를 던지면 기본 HTTP 오류가 그대로 전달된다. responseFilter가 없으면 기본적으로 HTTP 오류로 reject된다. - 연결 실패·timeout·취소는 응답이 없으므로 호출하지 않는다. 던진 오류는(DataSourceError가 아니면 INVALID_RESPONSE로 변환되어) loadError/saveError/removeError 이벤트와 reject로 전달된다. HTTP 설정에만 적용된다.",errorFilter:"HTTP 오류 처리. 상태 코드 오류(HTTP)와 연결 실패(NETWORK)·timeout(TIMEOUT)에서 호출되며 취소(ABORT)는 호출하지 않는다. - 값을 반환하면 오류가 복구되어 정상 응답처럼 responseMap(없으면 검증)으로 이어진다(responseFilter는 호출하지 않는다). - 던진 오류는 그대로 전달되고, DataSourceError가 아니면 원래 오류의 code·status를 유지한 채 메시지만 바뀐다. `error`를 그대로 던지면 기본 동작과 같다. - 복구하면 loadError/saveError/removeError 이벤트는 발생하지 않는다. - errorFilter가 없으면 상태 코드 오류는 responseFilter(`info.ok === false`)로 전달된다(호환용). HTTP 설정에만 적용된다.",responseMap:`HTTP 응답 변환. load는 LoadResult, save는 SaveResult를 반환해야 한다.`,"paging.mode":`local·server·infinite 페이징 방식입니다. 서버·무한 스크롤은 목록 모드만 지원합니다. server는 footer.enabled와 footer.paging.enabled가 필요합니다. infinite는 페이지 버튼 없이 이어 붙이며 검색·정렬·재조회 시 첫 페이지부터 조회합니다. 저장·삭제 성공 후 미저장 변경이 없으면 재조회합니다.`,"paging.pageSize":`페이지당 요청 건수입니다. page·pageSize를 전송하며 무한 스크롤은 total 또는 요청보다 적은 응답 건수로 끝을 판단합니다.`,"paging.threshold":`infinite: 화면 끝에서 이 행 수 이내로 스크롤하면 다음 페이지를 조회한다. @default 5`,"sorting.mode":`기본 local 또는 server입니다. 서버 정렬은 헤더 순서대로 sort 배열을 보내고 첫 페이지부터 조회합니다. 명시 조건의 sort보다 헤더 정렬이 우선하며 트리·그룹에서는 사용할 수 없습니다.`,"filtering.mode":`local만 지원하며 server를 지정하면 오류가 발생합니다.`,events:`beforeLoad·beforeSave·beforeRemove에서 false 또는 Promise<false>를 반환하면 취소합니다. 완료는 load·save·remove, 오류는 loadError·saveError·removeError, 로딩 상태는 loadingChange로 알립니다. 공통으로 grid와 operation을 제공합니다.`}},"grid-options":{summary:"`new DaraGrid(element, options)` / `DaraGrid.create(element, options)`에 전달하는 전체 옵션 객체입니다. 아래의 다른 옵션 인터페이스는 모두 GridOptions의 하위 속성입니다.",properties:{title:`내보내기 파일명에 사용하는 그리드 제목입니다.`,pdfFontUrl:`페이지 기준 PDF 글꼴 URL입니다. 생략하면 번들의 NotoSansKR 글꼴을 사용합니다.`,dataSource:`서버 조회·저장·삭제 설정입니다. DataSourceOptions를 참고하세요.`,groupingFields:`바깥 그룹부터 안쪽 그룹 순서로 지정하는 본문 그룹 필드입니다.`,rowSpanFields:`연속된 동일 값을 세로 병합할 필드입니다. 배열 순서가 병합 계층을 결정합니다.`,groupSummaryFields:`그룹 소계·총계 정의입니다. sum·avg·count·min·max 또는 원본 행 배열을 받는 콜백으로 집계합니다.`,showGroupSummary:`그룹 소계 표시 여부입니다. 기본값은 true입니다.`,showGrandSummary:`전체 총계 표시 여부입니다. 기본값은 true입니다.`,rowIdField:`각 행을 고유하게 식별하는 필드명입니다. getItemById, selectRowById, addItems(position)처럼 row-id 기반 API에서 사용됩니다.`,theme:`그리드 색상 테마입니다. 지정하지 않으면 페이지를 따라갑니다. 가장 가까운 상위 요소(예: <html>)의 data-daracl-theme="light|dark" 속성을 사용하고, 속성이 없으면 'light'입니다. 값을 지정하면 그 그리드만 해당 테마로 고정됩니다.`,height:`그리드 높이(px)이며, 콘텐츠 크기에 맞추려면 'auto'를 사용합니다.`,width:`그리드 너비(px)이며, 컨테이너를 채우려면 'auto'를 사용합니다.`,windowResizeDelay:`window resize 핸들러에 적용되는 디바운스 지연 시간(ms)입니다.`,fixedLeftIndex:`왼쪽에 고정할 마지막 컬럼의 인덱스입니다. -1이면 왼쪽 고정 컬럼을 사용하지 않습니다.`,fixedRightIndex:`오른쪽에 고정할 첫 컬럼의 인덱스입니다. -1이면 오른쪽 고정 컬럼을 사용하지 않습니다.`,style:`본문(body) 스타일 프리셋: 'default' | 'striped' | 'borderless' | 'rows' | 'cells' | 'stripedRows' | 'stripedCells'.`,enabledWidthFixed:`컬럼 너비를 고정 값으로 취급할지(자동으로 재분배하지 않을지) 여부입니다.`,useDefaultFormatter:`내장 데이터 타입 포맷터(money/number)를 자동으로 적용할지 여부입니다.`,selectionMode:`선택 동작입니다: 'row' | 'cell' | 'multiRow' | 'multiCell' | 'none'.`,hoverMode:`호버 강조 동작입니다: 'row' | 'cell' | 'none'.`,deleteMode:`즉시 제거(hard) 또는 삭제 추적(soft) 방식입니다. dataSource.save 사용 시 기본값은 soft이며 hard는 허용하지 않습니다.`,enabledTooltip:`그리드 전체 셀 툴팁 플래그입니다(필드별 설정은 field.tooltip). 옵션에는 선언되어 있지만 현재 렌더러에서는 아직 사용하지 않습니다.`,addLimitRow:`행 추가 시 유지할 최대 행 개수입니다. -1이면 제한이 없습니다.`,valueFilter:`표시 전에 셀 값에 적용되는 value-filter 콜백을 활성화(또는 지정)합니다.`,"dataTypeFormatter.money":`내장 money 데이터 타입이 사용하는 기본 포맷터입니다.`,"dataTypeFormatter.number":`내장 number 데이터 타입이 사용하는 기본 포맷터입니다.`,editable:`그리드 전체에서 셀 편집을 활성화합니다.`,header:`헤더 영역 설정입니다.`,search:`검색/필터 패널 설정입니다.`,toolbar:`툴바 설정입니다.`,aside:`왼쪽 보조 컬럼(라인 번호, 행 체크박스, 수정 정보) 설정입니다.`,body:`본문 셀/행 동작 및 행 이동(rowMove) 설정입니다.`,scroll:`세로/가로 스크롤 설정입니다.`,paging:`클라이언트 사이드 페이징 상태(totalCount, page, pageSize, unitPage)입니다.`,footer:`푸터 설정(페이징 표시, 선택 요약)입니다.`,i18n:`지역화된 UI 문자열(검색 라벨, 데이터 없음 텍스트 등)입니다.`,operators:`사용자 정의 조건 연산자입니다.`,fields:`컬럼 정의 목록입니다.`,items:`행 데이터입니다.`,summary:`요약 행(들) 설정입니다.`,contextMenu:`우클릭 컨텍스트 메뉴 설정입니다.`,tree:`설정하면 트리 모드를 활성화합니다.`}},"field-item":{summary:`하나의 컬럼을 정의합니다: 라벨, 너비, 정렬, 보기/편집 렌더러 및 동작. GridOptions.fields로 전달합니다.`,properties:{name:`각 행 객체의 속성과 매칭되는 데이터 필드 키입니다.`,label:`이 컬럼에 표시되는 헤더 텍스트입니다.`,getValue:`row[name]을 그대로 읽는 대신 표시할 값을 계산하는 콜백입니다.`,width:`컬럼 너비(px)입니다.`,colspan:"`children`을 이용한 다단(그룹) 헤더에 사용되는 헤더 colspan입니다.",rowspan:`다단(그룹) 헤더에 사용되는 헤더 rowspan입니다.`,hidden:`컬럼을 화면에서 숨깁니다.`,editable:"그리드 레벨 `editable` 옵션이 켜져 있을 때 이 컬럼을 편집할 수 있는지 여부입니다.",sort:`이 컬럼에 대해 헤더 정렬을 활성화합니다.`,align:`셀 값의 텍스트 정렬입니다.`,whiteSpace:`셀 내용의 CSS white-space 동작입니다. 예를 들어 'pre'는 여러 줄 라벨의 줄바꿈을 그대로 유지합니다.`,renderer:`보기(읽기) 렌더러 설정입니다.`,editRenderer:`편집 모드 렌더러 설정입니다.`,displayFormat:`값 표시 포맷입니다. 예: { type: 'number', format: '0,0' }.`,defaultValue:`새 행 추가 시 사용되는 기본값입니다.`,cellClassName:"각 셀에 적용되는 추가 CSS 클래스이며, 정적 문자열 또는 `(value, rowInfo) => string` 콜백입니다.","tooltip.enabled":`컬럼별 툴팁 플래그입니다. 타입과 기본값에는 선언되어 있지만 현재 렌더러에서는 아직 사용하지 않습니다(셀 툴팁이 표시되지 않음).`,"tooltip.content":`컬럼별 툴팁 내용 콜백입니다. 타입에는 선언되어 있지만 현재 렌더러에서는 아직 사용하지 않습니다.`,headerHelp:`헤더 도움말 버튼 내용입니다(header.help.enabled가 true일 때 표시).`,children:`다단(그룹) 헤더를 위한 하위 컬럼입니다.`}},"header-options":{summary:`헤더 행을 제어합니다: 표시 여부, 높이, 정렬, 컬럼 리사이즈, 전체 선택, 도움말 버튼, 컬럼 드래그.`,properties:{view:`헤더 행을 아예 렌더링할지 여부입니다.`,height:`헤더 높이(px)입니다. 배열을 주면 다단 헤더의 각 행 높이를 지정합니다.`,sort:`정렬 동작입니다.`,resize:`컬럼 리사이즈 동작입니다.`,enabledAllColumnSelection:`헤더의 전체 선택 체크박스/동작을 활성화합니다.`,enabledScroll:`헤더 위에서 마우스 휠로 가로 스크롤을 이동할 수 있게 합니다.`,enabledViewAllLabel:`모든 헤더 라벨이 잘리지 않고 항상 완전히 보이도록 강제합니다.`,"help.enabled":"`field.headerHelp`가 정의된 헤더에 도움말 버튼을 표시합니다.","help.content":`필드가 자체 headerHelp를 제공하지 않을 때 표시되는 기본 도움말 내용입니다.`,"help.click":`헤더 도움말 버튼 클릭 시 호출되는 콜백입니다.`,"help.showDelay":`도움말 툴팁이 표시되기까지의 지연 시간(ms)입니다.`,"drag.enabled":`헤더 컬럼 드래그를 활성화합니다.`,"drag.dropSelector":`헤더 드래그의 유효한 드롭 대상을 제한하는 CSS 선택자입니다.`,"drag.dropCallback":`헤더 드롭이 적용되기 전에 호출되는 콜백입니다. false를 반환하면 취소됩니다.`}},"sort-option":{summary:`HeaderOptions.sort의 하위 옵션으로, 헤더 정렬 동작을 제어합니다.`,properties:{enabled:`그리드 전체에서 정렬 가능한 헤더 동작을 켭니다.`,nullsLast:`정렬 방향과 무관하게 null/undefined 값을 항상 마지막에 유지합니다.`,customSorting:`내장 정렬 로직 대신 사용할 커스텀 비교 함수입니다.`}},"header-resize":{summary:`HeaderOptions.resize의 하위 옵션으로, 컬럼 리사이즈 동작을 제어합니다.`,properties:{enabled:`컬럼 경계를 드래그하여 리사이즈할 수 있게 합니다.`,update:`리사이즈가 끝났을 때 호출되는 콜백(또는 boolean 플래그)입니다.`,minWidth:`컬럼 최소 너비(px)입니다.`,maxWidth:`컬럼 최대 너비(px)입니다.`}},"search-options":{summary:`그리드에 내장된 검색/필터 패널(GridOptions.search)을 설정합니다. 이는 그리드의 유일한 텍스트 필터링 기능이며, 현재 소스에는 별도의 컬럼 필터 API가 없습니다.`,properties:{enabled:`검색 패널을 활성화합니다.`,matchWholeRegex:`검색어가 단어/토큰 전체와 일치하는지 검사하는 정규식입니다.`,hideNonMatched:`일치 항목만 강조하는 대신, 검색과 일치하지 않는 행을 아예 숨깁니다.`,mode:`검색 UI 모드입니다 — 간단한 바(simple) 또는 더 많은 옵션을 가진 확장 패널(full).`,enabledColumnFix:`검색 대상을 고정된 컬럼 집합으로 제한하는 기능을 활성화합니다.`,click:`설정하면 내장 로직 대신 이 콜백이 검색 실행을 전담합니다.`,onlyCloseButton:`검색 패널을 닫기 버튼으로만 닫을 수 있도록 제한합니다.`,useRememberValue:`마지막 검색 필드/검색어를 로컬 스토리지에 저장합니다.`,width:`검색 패널 너비(px)입니다.`,height:`검색 패널 높이(px)입니다.`,callback:`검색 실행 후 결과와 함께 호출됩니다.`,"rememberValue.field":`초기값 또는 저장된 검색 필드입니다.`,"rememberValue.keyword":`초기값 또는 저장된 검색어입니다.`}},"toolbar-options":{summary:`그리드 위에 표시되는 툴바 영역을 좌/우 아이템 그룹의 행들로 구성합니다.`,properties:{remote:`툴바 검색 시 searchRemote를 자동 호출합니다. true는 trigger: ['search']이며 조건 변경도 조회하려면 change를 추가합니다. 필드 search 콜백이 false를 반환하면 자동 조회하지 않습니다. dataSource.load가 필요합니다.`,enabled:`툴바를 렌더링할지 여부입니다.`,arrowEnabled:`툴바를 가로로 스크롤하는 화살표 버튼을 표시합니다.`,scrollbarEnabled:`툴바 내용이 넘칠 때 가로 스크롤바를 표시합니다.`,height:`툴바 높이(px)입니다.`,defaultValues:"각 툴바 아이템의 `name`을 키로 하는 초기값이며, 처음 렌더링될 때 사용됩니다.",items:`툴바 행 목록입니다. 각 행은 ToolbarLayout 그룹(position + children)의 배열입니다.`,"item.name":`ToolbarFieldItem — getToolbarValues/setToolbarValues로 이 아이템의 값을 읽고 쓸 때 사용하는 키입니다.`,"item.renderer":`ToolbarFieldItem — 렌더러 타입입니다. 예: 'button' | 'text' | 'number' | 'dropdown' | 'choice' | 'date' | 'switch' | 'search' | 'html' | 'link' | 'hidden' | 'custom'.`,"item.label":`ToolbarFieldItem — 컨트롤 옆에 표시되는 라벨 텍스트입니다(label/button 렌더러에서는 표시되지 않음).`,"item.width":`ToolbarFieldItem — 컨트롤 너비입니다. 숫자는 px, 문자열은 CSS 길이로 처리됩니다.`,"item.placeholder":`ToolbarFieldItem — 입력형 컨트롤의 placeholder 텍스트입니다.`,"item.defaultValue":"ToolbarFieldItem — 컨트롤의 초기값입니다. html/link 렌더러에서는 `(field) => ...` 콜백도 사용할 수 있습니다.","item.gap":"ToolbarFieldItem — 아이템 주변 간격(px)입니다. 숫자 또는 `[after]`는 뒤쪽 간격, `[before, after]`는 앞뒤 간격을 지정합니다.","item.divider":`ToolbarFieldItem — 타입에는 선언되어 있지만 현재 툴바 렌더러에서는 사용하지 않습니다.`,"item.rendererClassName":`ToolbarFieldItem — 컨트롤 엘리먼트에 추가할 CSS 클래스이며, 문자열 또는 콜백으로 지정합니다.`,"item.change":"ToolbarFieldItem — 아이템 값이 변경될 때 `{ field, value, values }`와 함께 호출됩니다.","item.click":"ToolbarFieldItem — 버튼류 아이템이 클릭될 때 `{ evt, field, element }`와 함께 호출됩니다.","item.search":"ToolbarFieldItem — 텍스트 입력에서 Enter를 누르면 `{ evt, field, values }`와 함께 호출됩니다.","item.condition.visible":"ToolbarFieldItem — `{ field, values }`를 기준으로 평가되어 아이템의 표시 여부를 제어합니다.","item.condition.disabled":"ToolbarFieldItem — `{ field, values }`를 기준으로 평가되어 아이템의 비활성화 여부를 제어합니다."}},"aside-options":{summary:`데이터 컬럼 왼쪽에 렌더링되는 보조 컬럼(라인 번호, 행 체크박스, 수정 정보)을 설정합니다.`,properties:{"lineNumber.enabled":`행 번호 컬럼을 표시합니다.`,"lineNumber.label":`라인 번호 컬럼의 헤더 라벨입니다.`,"lineNumber.width":`라인 번호 컬럼 너비입니다.`,"lineNumber.order":`다른 aside 컬럼들과 비교한 표시 순서입니다.`,"rowCheckbox.enabled":`행 선택을 위한 체크박스 컬럼을 표시합니다.`,"rowCheckbox.width":`체크박스 컬럼 너비입니다.`,"rowCheckbox.order":`다른 aside 컬럼들과 비교한 표시 순서입니다.`,"rowCheckbox.click":`체크박스 클릭 시 행 정보와 함께 호출됩니다. false를 반환하면 체크되지 않습니다.`,"rowCheckbox.checkOnRowSelect":`행 자체가 선택될 때 체크박스도 자동으로 체크합니다.`,"rowCheckbox.allowMultiSelect":`여러 행을 동시에 체크할 수 있게 합니다.`,"modifyInfo.enabled":`각 행을 생성/수정/삭제로 표시하는 컬럼을 표시합니다.`,"modifyInfo.label":`수정 정보 컬럼의 헤더 라벨입니다.`,"modifyInfo.order":`다른 aside 컬럼들과 비교한 표시 순서입니다.`,"modifyInfo.width":`수정 정보 컬럼 너비입니다.`}},"body-options":{summary:`본문 셀/행 이벤트 핸들러, 행 높이 및 동작, 행 이동(드래그 앤 드롭)을 설정합니다.`,properties:{cellDblClick:`셀을 더블클릭했을 때 호출됩니다.`,cellClick:`셀을 클릭했을 때 호출됩니다.`,disableKeydown:`그리드에 내장된 keydown 처리를 비활성화합니다.`,keyNavHandler:`방향키/키보드 탐색을 위한 커스텀 핸들러입니다.`,pasteBefore:`클립보드 붙여넣기가 적용되기 전에 호출되며, 붙여넣기를 취소하거나 값을 변형할 수 있습니다.`,pasteAfter:`클립보드 붙여넣기가 적용된 후 호출됩니다.`,rowMove:`행 드래그 앤 드롭 재정렬 설정입니다.`,"row.height":`행 높이(px)입니다.`,"row.addStyle":"행별 추가 CSS 클래스이며, 플래그 또는 `(rowInfo) => string` 콜백입니다.","row.dblClick":`행 더블클릭을 활성화(또는 처리)합니다.`}},"scroll-options":{summary:`세로 및 가로 스크롤 동작을 설정합니다.`,properties:{enabledWheelInContainer:`휠 스크롤 이벤트가 그리드 컨테이너 밖으로 전파되지 않도록 합니다.`,width:`스크롤바 두께(px)입니다.`,"vertical.enabled":`세로 스크롤을 활성화합니다.`,"vertical.speed":`휠 한 틱당 스크롤되는 행 수입니다.`,"vertical.onUpdate":`세로 스크롤 위치가 변경될 때 호출됩니다.`,"vertical.enabledTooltip":`스크롤 중 현재 행 개수를 보여주는 툴팁을 표시합니다.`,"horizontal.enabled":`가로 스크롤을 활성화합니다.`,"horizontal.speed":`가로 스크롤 속도 배수입니다.`,"horizontal.enabledWheel":`마우스 휠로 가로 스크롤을 이동할 수 있게 합니다.`,"horizontal.onUpdate":`가로 스크롤 위치가 변경될 때 호출됩니다.`}},"footer-options":{summary:`푸터 바를 설정합니다: 페이징 표시와 선택 요약.`,properties:{enabled:`푸터 바를 렌더링할지 여부입니다.`,height:`푸터 높이(px)입니다.`,"paging.enabled":`푸터에 페이징 정보/컨트롤을 표시합니다.`,"paging.position":`페이징 컨트롤의 가로 위치입니다.`,"paging.formatPosition":`포맷된 페이지 범위 텍스트의 가로 위치입니다.`,"paging.format":`페이지 범위 텍스트에 사용되는 템플릿(또는 콜백)입니다.`,"paging.callback":`현재 페이지가 바뀔 때 호출됩니다.`,"selection.position":`선택 요약 텍스트의 가로 위치입니다.`,"selection.format":`선택 요약 텍스트에 사용되는 템플릿(또는 콜백)입니다.`,"selection.showSummary":`선택 텍스트에 숫자 요약(avg/min/max/sum)을 표시할지 여부입니다.`}},"paging-param":{summary:`GridOptions.paging으로 전달되고 DaraGrid#setPaging으로 읽고 갱신하는 클라이언트 사이드 페이징 상태입니다.`,properties:{totalCount:`전체 페이지에 걸친 전체 행 수입니다.`,page:`현재 페이지 번호(1부터 시작)입니다.`,pageSize:`페이지당 표시되는 행 수입니다.`,unitPage:`페이지 그룹당 표시되는 페이지 번호 버튼 개수입니다.`}},"value-formatter":{summary:`GridOptions.dataTypeFormatter(money / number)가 숫자 값을 포맷할 때 사용합니다.`,properties:{prefix:`포맷된 값 앞에 붙는 텍스트입니다. 예: "$".`,suffix:`포맷된 값 뒤에 붙는 텍스트입니다.`,fixed:`소수점 자리수입니다.`,formatter:`prefix/suffix/fixed 대신 사용할 커스텀 포맷터입니다.`}},"row-move-options":{summary:`트리 재부모화를 포함한 행 드래그 앤 드롭 재정렬을 설정합니다. GridOptions.body.rowMove로 설정합니다.`,properties:{enabled:`행 드래그 앤 드롭을 활성화합니다.`,enabledDragHandle:`행 전체가 아니라 핸들 엘리먼트에서만 드래그를 시작하도록 제한합니다.`,dragHandle:`드래그 핸들 역할을 하는 셀의 필드명입니다.`,draggable:`주어진 행을 드래그할 수 있는지 동적으로 제어합니다.`,allowChangeParent:`트리 모드에서 드래그한 행을 다른 부모 아래로 드롭할 수 있게 허용합니다.`,dragStart:"드래그가 시작될 때 호출됩니다. `params.moveItems`는 드래그 중인 행 배열입니다. false를 반환하면 드래그가 취소됩니다.",dragOver:"드롭 가능한 대상 위로 드래그 중일 때 호출됩니다. `params.dropItemIdx`는 포인터 아래의 행 인덱스, `params.position`은 before/after/inside입니다. false를 반환하면 해당 위치로의 드롭이 금지됩니다.",drop:`드롭이 발생했을 때 호출됩니다. false를 반환하면 드롭이 취소되고 행이 원래 위치로 돌아갑니다.`,dragEnd:`드롭 성공 여부와 관계없이 드래그가 끝난 후 호출됩니다.`,dragTemplate:`드래그 고스트 엘리먼트에 커스텀 HTML/콘텐츠를 렌더링합니다.`}},"tree-options":{summary:`트리 모드를 활성화하고 설정합니다. GridOptions.tree로 설정하며, 생략하면 목록형으로 동작합니다.`,properties:{hasChildrenField:`지연 로딩 시 아직 불러오지 않은 자식 노드의 존재 여부를 나타내는 필드명입니다. 기본값은 hasChildren입니다.`,lazyLoad:`폴더를 처음 펼칠 때 자식 행을 비동기로 불러옵니다. 실패하면 다시 시도할 수 있으며 setItems() 또는 destroy() 시 진행 중인 요청을 취소합니다.`,idField:`각 행을 고유하게 식별하는 필드입니다.`,parentIdField:`부모 행의 id를 참조하는 필드입니다. 루트 행은 보통 null/undefined/0을 사용합니다.`,childrenField:`데이터가 이미 중첩되어 있을 때 자식 행 배열이 담기는 필드입니다.`,expandDepth:`처음 렌더링될 때 자동으로 펼쳐지는 깊이입니다(0 = 루트 노드만).`,defaultExpandedIds:`expandDepth와 무관하게 초기에 펼칠 특정 행 id들입니다.`,isFlatData:`items가 중첩된 children 배열이 아니라 idField/parentIdField를 가진 평면 배열일 때 true로 설정합니다 — 그리드가 트리 구조를 만들어 줍니다.`,treeNodeIconClass:`노드 상태(leaf/expanded/depth 등)를 기준으로 노드 아이콘에 적용할 CSS 클래스를 반환합니다.`}},"summary-options":{summary:`본문 위/아래에 표시되는 하나 이상의 요약 행을 설정합니다. GridOptions.summary로 설정합니다.`,properties:{"item.name":`기존 요약 컬럼명입니다. field가 있으면 field가 우선합니다.`,"item.field":`집계 결과를 표시할 컬럼명입니다.`,height:`요약 행 높이이며, 요약 행이 여러 개일 때는 행별 높이입니다.`,position:`요약 행(들)이 본문 위에 표시될지 아래에 표시될지입니다.`,items:"각 내부 배열이 하나의 요약 행(SummaryItem 셀 배열, FieldItem을 확장하고 `expression`을 추가)입니다.","item.expression":`SummaryItem — 해당 컬럼 값에 적용되는 집계입니다. 예: 'sum' | 'average' | 'count', 또는 커스텀 콜백.`,"item.displayFormat":`SummaryItem — 계산된 값에 적용되는 포맷입니다.`}},"context-menu-options":{summary:`우클릭 컨텍스트 메뉴를 설정합니다. GridOptions.contextMenu로 설정하며 기본값은 없습니다.`,properties:{"item.exportOptions":`내장 내보내기 메뉴 동작의 형식별 파일 옵션입니다.`,beforeActivate:`메뉴가 열리기 전에 호출되며, 아이템을 동적으로 조정하는 데 사용할 수 있습니다.`,disableItem:`메뉴가 열릴 때 어떤 아이템을 비활성화할지 결정하기 위해 호출됩니다.`,callback:`메뉴 아이템이 선택되었을 때 클릭된 아이템과 함께 호출됩니다.`,items:`메뉴 아이템 트리입니다.`,enabledHeader:`본문뿐 아니라 헤더 행에서도 컨텍스트 메뉴를 활성화합니다.`,"item.label":`ContextMenuItem — 아이템에 표시되는 텍스트입니다.`,"item.key":`ContextMenuItem — 콜백으로 다시 전달되는 식별자입니다.`,"item.hotkey":`ContextMenuItem — 라벨 옆에 표시되는 단축키 힌트 텍스트입니다.`,"item.checkbox":`ContextMenuItem — 아이템을 체크박스 토글로 렌더링합니다.`,"item.disabled":`ContextMenuItem — 아이템을 비활성화 상태로 렌더링합니다.`,"item.callback":"ContextMenuItem — 이 아이템이 클릭되면 ContextMenuOptions.callback과 별도로 `(item, result)`로 호출됩니다.","item.itemClass":"ContextMenuItem — 아이템에 추가할 CSS 클래스이며, 문자열 또는 `({ item }) => string` 콜백으로 지정합니다.","item.header":`ContextMenuItem — 타입에는 선언되어 있지만 현재 컨텍스트 메뉴 렌더러에서는 사용하지 않습니다(헤더 라벨은 changeContextMenuHeader()로 변경).`,"item.divider":`ContextMenuItem — 클릭 가능한 아이템 대신 구분선을 렌더링합니다.`,"item.children":`ContextMenuItem — 중첩된 하위 메뉴 아이템입니다.`}},"renderer-info":{summary:"field.renderer(보기)와 field.editRenderer(편집)의 기본 형태이며, constantRenders.ts에 등록된 구체적인 `type` 값들을 포함합니다.",properties:{cases:`dependent 편집 렌더러의 조건을 순서대로 검사해 첫 번째로 일치한 편집기를 선택합니다. 중첩 dependent, checkbox, switch, range, custom 편집기는 지원하지 않습니다.`,fallback:`dependent 편집 렌더러에서 일치하는 조건이 없을 때 사용할 편집기입니다. 기본값은 text입니다.`,downloadLabel:`exportFile 툴바 렌더러의 다운로드 버튼 문구입니다.`,exportOptions:`exportFile 툴바 렌더러의 형식별 파일 옵션입니다.`,type:`렌더러 타입 키입니다. View: 'text' | 'number' | 'password' | 'dropdown' | 'bar' | 'button' | 'html' | 'image' | 'link' | 'sparkline' | 'sparklineBar' | 'tree' | 'custom'. Edit: 'text' | 'number' | 'password' | 'textarea' | 'dropdown' | 'checkbox' | 'switch' | 'range' | 'date' | 'dependent' | 'custom'.`,variant:`이를 지원하는 렌더러를 위한 미리 정의된 스타일 변형입니다. 현재는 'switch'만 지원하며 'box' | 'round'가 있습니다(constantStyles.ts의 RENDERER_VARIANTS 참고).`,click:`클릭 가능한 렌더러(예: button, link)를 위한 클릭 핸들러입니다.`,listItem:`dropdown/choice 계열 렌더러를 위한 옵션 목록입니다: { labelField, valueField, list, multiple, orientation, includeAllOption }.`,refValue:"View — 보기 렌더러(bar, button, dropdown, html, image, link, sparkline)가 표시할 내용을 결정할 때 쓰는 참조 데이터입니다. 함수는 `(field, value, rowItem)`로 호출되고, 문자열은 `{ label }`로 사용되며, 객체는 셀 값으로 조회합니다(`refValue[value]`).",tooltip:`View — 툴팁 텍스트입니다. 타입에는 선언되어 있지만 현재 렌더러에서는 아직 사용하지 않습니다.`,trueValue:`Edit — checkbox/switch가 켜졌을 때 기록되는 값입니다.`,falseValue:`Edit — checkbox/switch가 꺼졌을 때 기록되는 값입니다.`,showLabel:`switch 계열 렌더러 안에 on/off 라벨 텍스트를 표시합니다.`,change:"Edit — 편집 값이 변경될 때 `{ field, evt, item, value }`와 함께 호출되며, false를 반환하면 변경이 취소됩니다.",validator:`편집 렌더러를 위한 커스텀 유효성 검증 함수입니다.`,required:`편집 렌더러를 유효성 검증에서 필수로 표시합니다.`,regexpType:`내장 정규식 유효성 검증 프리셋입니다.`,"rule.minLength":`Edit — 유효성 검증 시 확인하는 최소 문자열 길이입니다.`,"rule.maxLength":`Edit — 유효성 검증 시 확인하는 최대 문자열 길이입니다.`,"rule.minimum":`최소 숫자 값입니다. Edit: 유효성 검증에 사용되고 number 입력의 min으로 설정됩니다. View: 'bar' 렌더러의 하한값입니다(기본 0).`,"rule.maximum":`최대 숫자 값입니다. Edit: 유효성 검증에 사용되고 number 입력의 max로 설정됩니다. View: 'bar' 렌더러의 상한값입니다(기본 100).`,"rule.exclusiveMinimum":`Edit — true이면 값이 rule.minimum보다 커야 합니다(같으면 실패).`,"rule.exclusiveMaximum":`Edit — true이면 값이 rule.maximum보다 작아야 합니다(같으면 실패).`,"different.field":`Edit — 같은 행의 다른 필드명입니다. 이 셀 값이 해당 필드 값과 같으면 유효성 검증에 실패합니다.`,"different.message":"Edit — `different` 검사가 실패했을 때 사용하는 메시지입니다.","identical.field":`Edit — 이 셀 값과 비교할 같은 행의 다른 필드명입니다.`,"identical.message":"Edit — `identical` 검사가 실패했을 때 사용하는 메시지입니다.",defaultValue:`Edit — 타입에는 선언되어 있지만, 내장 렌더러는 대신 field.defaultValue를 사용합니다.`,customOptions:`Edit — 커스텀 편집 렌더러에 그대로 전달되는 자유 형식 옵션입니다. 내장 렌더러에서는 사용하지 않습니다.`,icon:`내장 아이콘 세트의 아이콘 이름이며, 툴바 버튼 렌더러에서 사용합니다.`,iconStyle:"툴바 버튼 아이콘의 CSS 클래스이며, `icon`이 없을 때 사용합니다."}},"grid-instance":{summary:"`DaraGrid.create(element, options)` 또는 `new DaraGrid(element, options)`로 생성한 DaraGrid 인스턴스에서 사용할 수 있는 공개 메소드입니다.",properties:{updateItems:`rowIdField로 기존 행을 찾아 전달한 필드만 갱신하고 변경된 행 수를 반환합니다. 편집 상태와 실행 취소 이력은 바꾸지 않습니다.`,extractRowId:`행 객체의 그리드 내부 ID를 반환합니다. 사용자 데이터의 id 필드는 읽지 않습니다.`,getAllItems:`현재 표시 범위 밖의 행을 포함한 전체 원본 행을 반환합니다.`,exportPdf:`그리드를 PDF로 내보내고 Promise<Blob>을 반환합니다. 옵션으로 내보낼 데이터와 다운로드를 제어합니다.`,exportCsv:`그리드를 CSV로 내보내고 Promise<Blob>을 반환합니다. 옵션으로 내보낼 데이터와 다운로드를 제어합니다.`,exportJson:`그리드를 JSON로 내보내고 Promise<Blob>을 반환합니다. 옵션으로 내보낼 데이터와 다운로드를 제어합니다.`,exportExcel:`그리드를 XLSX로 내보내고 Promise<Blob>을 반환합니다. 옵션으로 내보낼 데이터와 다운로드를 제어합니다.`,load:`서버 데이터를 조회합니다. 조건 생략 시 마지막 조건을 사용합니다. 미저장 변경이 있으면 UNSAVED_CHANGES로 거부하며 discardChanges: true로 버릴 수 있습니다. 취소되거나 새 조회로 대체되면 null을 반환합니다.`,searchRemote:`새 검색 조건으로 서버를 조회하며 첫 페이지부터 시작합니다.`,loadMore:`무한 스크롤의 다음 페이지를 조회합니다. 조회 중·마지막 페이지·취소·다른 페이징 모드에서는 null을 반환합니다.`,reload:`마지막 조건과 페이지로 재조회합니다. 무한 스크롤은 첫 페이지부터 다시 조회합니다.`,save:`추가·수정·삭제 행을 저장합니다. 성공한 행은 변경을 확정하고 실행 취소 이력을 초기화하며 실패 행은 변경 상태를 유지합니다.`,removeRemote:`선택 행 또는 rowIds를 서버에서 삭제합니다. 미저장 신규 행은 요청 없이 로컬에서 제거합니다.`,create:"`element`에 마운트된 새 그리드 인스턴스를 생성하여 반환합니다.",instance:`컨테이너 엘리먼트 또는 인스턴스 id로 이전에 생성된 그리드 인스턴스를 찾습니다.`,message:`모든 그리드 인스턴스가 사용하는 전역 i18n 메시지 사전을 설정합니다.`,setDefaultOptions:"`options`를 전역 기본 옵션에 깊은 병합합니다. 이후 생성되는 모든 그리드에 적용되며, create()에 전달한 옵션이 여전히 우선합니다.",setIcons:`모든 그리드 인스턴스가 사용하는 내장 아이콘 세트(예: 툴바 버튼 아이콘)를 덮어씁니다.`,getOptions:`현재 적용 중인, 완전히 병합된 GridOptions를 반환합니다.`,instanceId:`DaraGrid.instance()로 다시 조회할 때 사용하는, 이 그리드 인스턴스의 고유 id를 반환합니다.`,getFields:`현재 컬럼(FieldItem) 정의를 반환합니다.`,getItems:`그리드에 있는 전체 행 데이터를 반환합니다.`,setItems:`전체 행 데이터를 교체합니다.`,clearItems:`모든 행을 제거합니다.`,addItems:"행을 추가합니다. `addOpts` = { rowId?, position?: 'before' | 'after' | 'inside' }로 기존의 특정 행을 기준으로 삼을 수 있습니다(예: 트리 삽입).",createItem:`addItems와 동일한 위치 지정 방식으로 새 행 하나를 추가합니다.`,removeItems:`row-id 값으로 행을 제거합니다.`,getChangedItems:`생성/수정/삭제 상태가 대기 중인 행만 반환합니다.`,setPaging:`푸터/페이징 UI가 사용하는 페이징 상태를 갱신합니다.`,getItemById:`row id로 행을 조회합니다.`,getItemsByIds:`row id들로 행들을 조회합니다.`,getItemsByIndexs:`화면상 행 인덱스로 행 데이터를 조회합니다.`,selectRowById:"행 id로 행을 프로그래밍 방식으로 선택합니다. `opts.scrollIntoView`로 자동 스크롤 여부를 제어합니다.",getSelection:`selectionMode에 따른 현재 선택 데이터(및 선택적 숫자 필드 요약)를 반환합니다.`,getSelectedRows:`현재 선택된 행 객체들을 반환합니다.`,getSelectedRowIds:`현재 선택된 행 id들을 반환합니다.`,getCheckedItems:`체크된 행 데이터를 반환하며, 필요하면 주어진 필드명으로 제한할 수 있습니다.`,getCheckedIds:`체크된 행 id들을 반환합니다.`,getCheckedItemByName:`현재 체크된 모든 행에서 지정한 필드의 값을 반환합니다. 예: name이 'id'이면 체크된 행들의 id를 반환합니다.`,setAllCheckedItems:`모든 행을 체크하거나 체크 해제합니다.`,setCheckedItemByValue:"`name` 필드가 `values`와 일치하는 행의 체크 상태를 설정합니다.",addCheckedItemByValue:"`name` 필드가 `values`와 일치하는 행의 체크 상태를 추가합니다.",unCheckedItemByValue:"`name` 필드가 `values`와 일치하는 행의 체크 상태를 해제합니다.",setTheme:`런타임에 그리드 테마('light' | 'dark')를 전환합니다. 인자 없이 호출하면 그리드별 테마 지정을 해제하고 다시 data-daracl-theme 속성을 따릅니다.`,setStyle:`런타임에 body 스타일 프리셋을 전환합니다.`,setSize:`그리드 크기를 프로그래밍 방식으로 조정합니다.`,expandAll:`모든 트리 노드를 펼칩니다(트리 모드에서만).`,collapseAll:`모든 트리 노드를 접습니다(트리 모드에서만).`,search:`SearchOptions와 동일한 형태의 옵션으로 프로그래밍 방식으로 검색을 실행합니다.`,copyData:`현재 선택 영역을 클립보드로 복사합니다.`,changeContextMenuHeader:`런타임에 컨텍스트 메뉴 헤더 라벨을 갱신합니다.`,getToolbarValues:`현재 툴바 아이템 값을 읽습니다.`,setToolbarValues:`툴바 아이템 값을 씁니다.`,getGridHeight:`그리드의 현재 렌더링된 높이(px)를 반환합니다.`,hideLayer:`열려 있는 플로팅 레이어(드롭다운/팝업 등)를 닫습니다.`,setFocusOut:`그리드가 포커스를 잃었을 때와 동일한 focusout 처리(예: 열린 레이어 닫기)를 실행합니다.`,destroy:`그리드 인스턴스와 그 DOM/리스너를 정리합니다.`}}}};function ri(e,t){let n=ni[t]?.[e.slug];return n?{...e,summary:n.summary??e.summary,properties:e.properties.map(e=>({...e,description:n.properties?.[e.name]??e.description}))}:e}var ii={ko:{"group-rowspan":{description:`group-rowspan.html과 동일한 부품 상세 데이터 100건입니다. rowSpanFields로 연속된 동일 부품 번호·부품명 셀을 그룹 헤더 없이 병합합니다. 셀 선택과 스크롤로 병합 경계를 확인할 수 있습니다.`},"large-data":{description:`실제 주문 형태의 가상 데이터 1만·10만·100만 건을 Web Worker에서 생성하고 전체 행을 그리드에 적용합니다. 페이징 없이 가상 스크롤로 모든 데이터를 탐색할 수 있습니다.`},grouping:{description:`가상 직원 160건을 부서별로 묶어 연봉 소계와 총계를 표시합니다. 그룹 행 선택과 PDF 내보내기를 확인할 수 있습니다.`},basic:{description:"가장 작은 형태로 동작하는 그리드입니다: 컬럼 정의 목록(`fields`)과 행 데이터(`items`)만 있으면 됩니다."},selection:{description:`GridOptions.selectionMode는 셀/행을 어떻게 선택할지 제어합니다. 아래에서 모드를 바꿔가며 차이를 확인해 보세요.`},editing:{description:`GridOptions.editable는 인라인 셀 편집을 켭니다. 각 필드는 자신만의 editRenderer(number, dropdown, switch 등)를 선택할 수 있습니다.`},sorting:{description:`header.sort.enabled는 그리드 전체 모든 컬럼에서 정렬 가능한 헤더 동작을 켭니다. 컬럼이 이 스위치와 별개로 field.sort: true를 설정해서 개별적으로 opt-in할 수도 있습니다.`},paging:{description:`GridOptions.paging은 클라이언트 사이드 페이징 상태를 담고, footer.paging은 푸터 바에 페이지 범위 텍스트를 렌더링합니다.`},footer:{description:`FooterOptions는 페이징 표시와 선택 요약을 같은 바에 함께 보여줍니다. 셀을 선택해서 요약이 갱신되는지 확인해 보세요.`},toolbar:{description:`ToolbarOptions.items는 그리드 위에 좌/우 아이템 그룹의 행들을 배치합니다 — 버튼, 드롭다운, 텍스트, 검색 등.`},tree:{description:`GridOptions.tree는 그리드를 트리 그리드로 전환합니다. 이 예제는 isFlatData: true와 함께 평면 행(id/parentId), expandDepth, defaultExpandedIds를 사용합니다.`},"row-move":{description:`body.rowMove는 드래그 앤 드롭 행 재정렬을 활성화합니다. dragStart / dragOver / drop / dragEnd는 각각 이동 중인 행과 드롭 위치를 전달받습니다.`}}};function ai(e,t){if(e.sourceExample){let n=jr.find(t=>t.slug===e.slug),r=Nr(e.sourceExample.file,n?.title??e.title);return{...e,title:r.title[t],description:r.description[t]}}let n=ii[t]?.[e.slug];return n?{...e,description:n.description??e.description}:e}function oi(e){return e.split(/[.[]/)[0].trim().replace(/[^a-zA-Z0-9_-]+/g,`-`).replace(/^-+|-+$/g,``)||`field`}function si(e,t){return e[t]??e.en}function ci(e){let t=[];for(let n of ti)if(si(n.title,`en`)!==`API Reference`&&si(n.title,`en`)!==`Examples`)for(let r of n.items)t.push({title:si(r.label,e),description:si(n.title,e),href:r.href,group:si(n.title,e)});return t}function li(e){let t=[],n=e===`ko`?`API 레퍼런스`:`API Reference`;for(let r of yr){let i=ri(r,e);t.push({title:i.title,description:i.summary,href:`/api/${i.slug}`,group:n});for(let e of i.properties)t.push({title:`${i.title} · ${e.name}`,description:e.description,href:`/api/${i.slug}#${oi(e.name)}`,group:n,keywords:e.type})}return t}function ui(e){let t=e===`ko`?`예제`:`Examples`,n=e===`ko`?` 예제`:` example`;return $r.map(r=>{let i=ai(r,e);return{title:`${i.title}${n}`,description:i.description,href:`/examples/${i.slug}`,group:t}})}function di(e){return[...ci(e),...li(e),...ui(e)]}function fi(e,t,n=20){let r=e.trim().toLowerCase();return r?di(t).map(e=>{let t=`${e.title} ${e.description} ${e.keywords??``}`.toLowerCase(),n=e.title.toLowerCase().includes(r),i=t.includes(r);return!n&&!i?null:{entry:e,score:n?2:1}}).filter(e=>e!==null).sort((e,t)=>t.score-e.score).slice(0,n).map(e=>e.entry):[]}function pi({open:e,onClose:t}){let[n,r]=(0,p.useState)(``),[i,a]=(0,p.useState)(0),o=(0,p.useRef)(null),s=Ct(),{lang:c}=rr(),l=ir(),u=j(),d=(0,p.useMemo)(()=>fi(n,c),[n,c]);(0,p.useEffect)(()=>{e&&(r(``),a(0),requestAnimationFrame(()=>o.current?.focus()))},[e]),(0,p.useEffect)(()=>{a(0)},[n]);let f=e=>{s(l(e.href)),t()};return e?(0,m.jsx)(`div`,{className:`fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 pt-[12vh] backdrop-blur-sm`,onClick:t,role:`presentation`,children:(0,m.jsxs)(`div`,{className:`w-full max-w-xl overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)] shadow-2xl`,onClick:e=>e.stopPropagation(),role:`dialog`,"aria-modal":`true`,"aria-label":u({en:`Search documentation`,ko:`문서 검색`}),children:[(0,m.jsx)(`input`,{ref:o,value:n,onChange:e=>r(e.target.value),onKeyDown:e=>{e.key===`Escape`&&t(),e.key===`ArrowDown`&&(e.preventDefault(),a(e=>Math.min(e+1,d.length-1))),e.key===`ArrowUp`&&(e.preventDefault(),a(e=>Math.max(e-1,0))),e.key===`Enter`&&d[i]&&f(d[i])},placeholder:u({en:`Search documentation... (selectionMode, FooterOptions, toolbar, tree, rowMove)`,ko:`문서 검색... (selectionMode, FooterOptions, toolbar, tree, rowMove)`}),className:`w-full border-b border-[var(--border)] bg-transparent px-4 py-3.5 text-sm text-[var(--fg)] outline-none placeholder:text-[var(--fg-muted)]`}),(0,m.jsxs)(`div`,{className:`thin-scroll max-h-80 overflow-y-auto p-2`,children:[n&&d.length===0&&(0,m.jsx)(`div`,{className:`px-3 py-6 text-center text-sm text-[var(--fg-muted)]`,children:u({en:`No results for “${n}”.`,ko:`“${n}”에 대한 검색 결과가 없습니다.`})}),d.map((e,t)=>(0,m.jsxs)(`button`,{type:`button`,onMouseEnter:()=>a(t),onClick:()=>f(e),className:`block w-full rounded-lg px-3 py-2 text-left ${t===i?`bg-[var(--brand)]/10`:``}`,children:[(0,m.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,m.jsx)(`span`,{className:`text-sm font-medium text-[var(--fg)]`,children:e.title}),(0,m.jsx)(`span`,{className:`shrink-0 text-[11px] text-[var(--fg-muted)]`,children:e.group})]}),(0,m.jsx)(`div`,{className:`truncate text-xs text-[var(--fg-muted)]`,children:e.description})]},`${e.href}-${e.title}`)),!n&&(0,m.jsx)(`div`,{className:`px-3 py-6 text-center text-sm text-[var(--fg-muted)]`,children:u({en:`Type to search guides, API reference and examples.`,ko:`가이드, API 레퍼런스, 예제를 검색해 보세요.`})})]})]})}):null}function mi(e){let[,t]=e.split(`/`);return`/${t}`}function hi({onNavigate:e,className:t=``}){let n=j(),r=bt(),i=ti.find(e=>Qn(r.pathname).path.startsWith(mi(e.items[0]?.href??`/`)))??ti[0];return(0,m.jsx)(`nav`,{className:`thin-scroll overflow-y-auto px-4 py-6 ${t}`,"aria-label":n(i.title),children:(0,m.jsx)(`ul`,{className:`space-y-0.5 text-sm`,children:i.items.map(t=>(0,m.jsx)(`li`,{children:(0,m.jsx)(_r,{to:t.href,onClick:e,className:({isActive:e})=>`block rounded-md px-2 py-1.5 transition-colors ${e?`bg-[var(--brand)]/10 font-medium text-[var(--brand)]`:`text-[var(--fg-muted)] hover:bg-[var(--bg-inset)] hover:text-[var(--fg)]`}`,children:n(t.label)})},t.href))})})}function gi(e){let[,t]=e.split(`/`);return`/${t}`}function _i(){let e=bt(),t=j();return(0,m.jsx)(`nav`,{className:`sticky top-14 z-30 flex h-11 items-center gap-1 overflow-x-auto border-b border-[var(--border)] bg-[var(--bg)]/90 px-4 backdrop-blur thin-scroll sm:px-8 lg:px-10`,children:ti.map(n=>{let r=n.items[0]?.href??`/`,i=gi(r),a=Qn(e.pathname).path.startsWith(i);return(0,m.jsx)(M,{to:r,className:`shrink-0 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition-colors ${a?`border-[var(--brand)] text-[var(--brand)]`:`border-transparent text-[var(--fg-muted)] hover:text-[var(--fg)]`}`,children:t(n.title)},i)})})}function vi(){let[e,t]=(0,p.useState)(!1),[n,r]=(0,p.useState)(!1),i=bt();return(0,p.useEffect)(()=>{if(t(!1),i.hash){let e=document.getElementById(i.hash.slice(1));if(e){requestAnimationFrame(()=>e.scrollIntoView({block:`start`}));return}}window.scrollTo({top:0})},[i.pathname,i.hash]),(0,p.useEffect)(()=>{let e=e=>{(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()===`k`&&(e.preventDefault(),r(!0))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[]),(0,m.jsxs)(`div`,{className:`min-h-screen bg-[var(--bg)] text-[var(--fg)]`,children:[(0,m.jsx)(vr,{onOpenSearch:()=>r(!0),onToggleSidebar:()=>t(e=>!e)}),(0,m.jsx)(_i,{}),(0,m.jsxs)(`div`,{className:`mx-auto flex max-w-[1400px]`,children:[(0,m.jsx)(`aside`,{className:`hidden w-64 shrink-0 border-r border-[var(--border)] lg:block`,children:(0,m.jsx)(`div`,{className:`sticky top-[6.25rem] h-[calc(100vh-6.25rem)]`,children:(0,m.jsx)(hi,{className:`h-full`})})}),e&&(0,m.jsxs)(`div`,{className:`fixed inset-0 z-30 lg:hidden`,children:[(0,m.jsx)(`div`,{className:`absolute inset-0 bg-black/40`,onClick:()=>t(!1)}),(0,m.jsx)(`div`,{className:`absolute inset-y-0 left-0 w-72 border-r border-[var(--border)] bg-[var(--bg)]`,children:(0,m.jsx)(hi,{className:`h-full`,onNavigate:()=>t(!1)})})]}),(0,m.jsx)(`main`,{className:`min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-10`,children:(0,m.jsx)(`div`,{className:`mx-auto max-w-3xl`,children:(0,m.jsx)(Xt,{})})})]}),(0,m.jsx)(pi,{open:n,onClose:()=>r(!1)})]})}typeof window<`u`&&(window.Prism={manual:!0});var yi=c(o(((e,t)=>{var n=function(e){var t=/(?:^|\s)lang(?:uage)?-([\w-]+)(?=\s|$)/i,n=0,r={},i={manual:e.Prism&&e.Prism.manual,disableWorkerMessageHandler:e.Prism&&e.Prism.disableWorkerMessageHandler,util:{encode:function e(t){return t instanceof a?new a(t.type,e(t.content),t.alias):Array.isArray(t)?t.map(e):t.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/\u00a0/g,` `)},type:function(e){return Object.prototype.toString.call(e).slice(8,-1)},objId:function(e){return e.__id||Object.defineProperty(e,"__id",{value:++n}),e.__id},clone:function e(t,n){n||={};var r,a;switch(i.util.type(t)){case`Object`:if(a=i.util.objId(t),n[a])return n[a];for(var o in r={},n[a]=r,t)t.hasOwnProperty(o)&&(r[o]=e(t[o],n));return r;case`Array`:return a=i.util.objId(t),n[a]?n[a]:(r=[],n[a]=r,t.forEach(function(t,i){r[i]=e(t,n)}),r);default:return t}},getLanguage:function(e){for(;e;){var n=t.exec(e.className);if(n)return n[1].toLowerCase();e=e.parentElement}return`none`},setLanguage:function(e,n){e.className=e.className.replace(RegExp(t,`gi`),``),e.classList.add(`language-`+n)},currentScript:function(){if(typeof document>`u`)return null;if(document.currentScript&&document.currentScript.tagName===`SCRIPT`)return document.currentScript;try{throw Error()}catch(r){var e=(/at [^(\r\n]*\((.*):[^:]+:[^:]+\)$/i.exec(r.stack)||[])[1];if(e){var t=document.getElementsByTagName(`script`);for(var n in t)if(t[n].src==e)return t[n]}return null}},isActive:function(e,t,n){for(var r=`no-`+t;e;){var i=e.classList;if(i.contains(t))return!0;if(i.contains(r))return!1;e=e.parentElement}return!!n}},languages:{plain:r,plaintext:r,text:r,txt:r,extend:function(e,t){var n=i.util.clone(i.languages[e]);for(var r in t)n[r]=t[r];return n},insertBefore:function(e,t,n,r){r||=i.languages;var a=r[e],o={};for(var s in a)if(a.hasOwnProperty(s)){if(s==t)for(var c in n)n.hasOwnProperty(c)&&(o[c]=n[c]);n.hasOwnProperty(s)||(o[s]=a[s])}var l=r[e];return r[e]=o,i.languages.DFS(i.languages,function(t,n){n===l&&t!=e&&(this[t]=o)}),o},DFS:function e(t,n,r,a){a||={};var o=i.util.objId;for(var s in t)if(t.hasOwnProperty(s)){n.call(t,s,t[s],r||s);var c=t[s],l=i.util.type(c);l===`Object`&&!a[o(c)]?(a[o(c)]=!0,e(c,n,null,a)):l===`Array`&&!a[o(c)]&&(a[o(c)]=!0,e(c,n,s,a))}}},plugins:{},highlightAll:function(e,t){i.highlightAllUnder(document,e,t)},highlightAllUnder:function(e,t,n){var r={callback:n,container:e,selector:`code[class*="language-"], [class*="language-"] code, code[class*="lang-"], [class*="lang-"] code`};i.hooks.run(`before-highlightall`,r),r.elements=Array.prototype.slice.apply(r.container.querySelectorAll(r.selector)),i.hooks.run(`before-all-elements-highlight`,r);for(var a=0,o;o=r.elements[a++];)i.highlightElement(o,t===!0,r.callback)},highlightElement:function(t,n,r){var a=i.util.getLanguage(t),o=i.languages[a];i.util.setLanguage(t,a);var s=t.parentElement;s&&s.nodeName.toLowerCase()===`pre`&&i.util.setLanguage(s,a);var c={element:t,language:a,grammar:o,code:t.textContent};function l(e){c.highlightedCode=e,i.hooks.run(`before-insert`,c),c.element.innerHTML=c.highlightedCode,i.hooks.run(`after-highlight`,c),i.hooks.run(`complete`,c),r&&r.call(c.element)}if(i.hooks.run(`before-sanity-check`,c),s=c.element.parentElement,s&&s.nodeName.toLowerCase()===`pre`&&!s.hasAttribute(`tabindex`)&&s.setAttribute(`tabindex`,`0`),!c.code)i.hooks.run(`complete`,c),r&&r.call(c.element);else if(i.hooks.run(`before-highlight`,c),!c.grammar)l(i.util.encode(c.code));else if(n&&e.Worker){var u=new Worker(i.filename);u.onmessage=function(e){l(e.data)},u.postMessage(JSON.stringify({language:c.language,code:c.code,immediateClose:!0}))}else l(i.highlight(c.code,c.grammar,c.language))},highlight:function(e,t,n){var r={code:e,grammar:t,language:n};if(i.hooks.run(`before-tokenize`,r),!r.grammar)throw Error(`The language "`+r.language+`" has no grammar.`);return r.tokens=i.tokenize(r.code,r.grammar),i.hooks.run(`after-tokenize`,r),a.stringify(i.util.encode(r.tokens),r.language)},tokenize:function(e,t){var n=t.rest;if(n){for(var r in n)t[r]=n[r];delete t.rest}var i=new c;return l(i,i.head,e),s(e,i,t,i.head,0),d(i)},hooks:{all:{},add:function(e,t){var n=i.hooks.all;n[e]=n[e]||[],n[e].push(t)},run:function(e,t){var n=i.hooks.all[e];if(n&&n.length)for(var r=0,a;a=n[r++];)a(t)}},Token:a};e.Prism=i;function a(e,t,n,r){this.type=e,this.content=t,this.alias=n,this.length=(r||``).length|0}a.stringify=function e(t,n){if(typeof t==`string`)return t;if(Array.isArray(t)){var r=``;return t.forEach(function(t){r+=e(t,n)}),r}var a={type:t.type,content:e(t.content,n),tag:`span`,classes:[`token`,t.type],attributes:{},language:n},o=t.alias;o&&(Array.isArray(o)?Array.prototype.push.apply(a.classes,o):a.classes.push(o)),i.hooks.run(`wrap`,a);var s=``;for(var c in a.attributes)s+=` `+c+`="`+(a.attributes[c]||``).replace(/"/g,`&quot;`)+`"`;return`<`+a.tag+` class="`+a.classes.join(` `)+`"`+s+`>`+a.content+`</`+a.tag+`>`};function o(e,t,n,r){e.lastIndex=t;var i=e.exec(n);if(i&&r&&i[1]){var a=i[1].length;i.index+=a,i[0]=i[0].slice(a)}return i}function s(e,t,n,r,c,d){for(var f in n)if(n.hasOwnProperty(f)&&n[f]){var p=n[f];p=Array.isArray(p)?p:[p];for(var m=0;m<p.length;++m){if(d&&d.cause==f+`,`+m)return;var h=p[m],g=h.inside,_=!!h.lookbehind,v=!!h.greedy,y=h.alias;if(v&&!h.pattern.global){var b=h.pattern.toString().match(/[imsuy]*$/)[0];h.pattern=RegExp(h.pattern.source,b+`g`)}for(var ee=h.pattern||h,x=r.next,S=c;x!==t.tail&&!(d&&S>=d.reach);S+=x.value.length,x=x.next){var te=x.value;if(t.length>e.length)return;if(!(te instanceof a)){var C=1,ne;if(v){if(ne=o(ee,S,e,_),!ne||ne.index>=e.length)break;var w=ne.index,T=ne.index+ne[0].length,re=S;for(re+=x.value.length;w>=re;)x=x.next,re+=x.value.length;if(re-=x.value.length,S=re,x.value instanceof a)continue;for(var ie=x;ie!==t.tail&&(re<T||typeof ie.value==`string`);ie=ie.next)C++,re+=ie.value.length;C--,te=e.slice(S,re),ne.index-=S}else if(ne=o(ee,0,te,_),!ne)continue;var w=ne.index,ae=ne[0],oe=te.slice(0,w),se=te.slice(w+ae.length),ce=S+te.length;d&&ce>d.reach&&(d.reach=ce);var le=x.prev;oe&&(le=l(t,le,oe),S+=oe.length),u(t,le,C);var ue=new a(f,g?i.tokenize(ae,g):ae,y,ae);if(x=l(t,le,ue),se&&l(t,x,se),C>1){var de={cause:f+`,`+m,reach:ce};s(e,t,n,x.prev,S,de),d&&de.reach>d.reach&&(d.reach=de.reach)}}}}}}function c(){var e={value:null,prev:null,next:null},t={value:null,prev:e,next:null};e.next=t,this.head=e,this.tail=t,this.length=0}function l(e,t,n){var r=t.next,i={value:n,prev:t,next:r};return t.next=i,r.prev=i,e.length++,i}function u(e,t,n){for(var r=t.next,i=0;i<n&&r!==e.tail;i++)r=r.next;t.next=r,r.prev=t,e.length-=i}function d(e){for(var t=[],n=e.head.next;n!==e.tail;)t.push(n.value),n=n.next;return t}if(!e.document)return e.addEventListener&&(i.disableWorkerMessageHandler||e.addEventListener(`message`,function(t){var n=JSON.parse(t.data),r=n.language,a=n.code,o=n.immediateClose;e.postMessage(i.highlight(a,i.languages[r],r)),o&&e.close()},!1)),i;var f=i.util.currentScript();f&&(i.filename=f.src,f.hasAttribute(`data-manual`)&&(i.manual=!0));function p(){i.manual||i.highlightAll()}if(!i.manual){var m=document.readyState;m===`loading`||m===`interactive`&&f&&f.defer?document.addEventListener(`DOMContentLoaded`,p):window.requestAnimationFrame?window.requestAnimationFrame(p):window.setTimeout(p,16)}return i}(typeof window<`u`?window:typeof WorkerGlobalScope<`u`&&self instanceof WorkerGlobalScope?self:{});t!==void 0&&t.exports&&(t.exports=n),typeof global<`u`&&(global.Prism=n),n.languages.markup={comment:{pattern:/<!--(?:(?!<!--)[\s\S])*?-->/,greedy:!0},prolog:{pattern:/<\?[\s\S]+?\?>/,greedy:!0},doctype:{pattern:/<!DOCTYPE(?:[^>"'[\]]|"[^"]*"|'[^']*')+(?:\[(?:[^<"'\]]|"[^"]*"|'[^']*'|<(?!!--)|<!--(?:[^-]|-(?!->))*-->)*\]\s*)?>/i,greedy:!0,inside:{"internal-subset":{pattern:/(^[^\[]*\[)[\s\S]+(?=\]>$)/,lookbehind:!0,greedy:!0,inside:null},string:{pattern:/"[^"]*"|'[^']*'/,greedy:!0},punctuation:/^<!|>$|[[\]]/,"doctype-tag":/^DOCTYPE/i,name:/[^\s<>'"]+/}},cdata:{pattern:/<!\[CDATA\[[\s\S]*?\]\]>/i,greedy:!0},tag:{pattern:/<\/?(?!\d)[^\s>\/=$<%]+(?:\s(?:\s*[^\s>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))|(?=[\s/>])))+)?\s*\/?>/,greedy:!0,inside:{tag:{pattern:/^<\/?[^\s>\/]+/,inside:{punctuation:/^<\/?/,namespace:/^[^\s>\/:]+:/}},"special-attr":[],"attr-value":{pattern:/=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+)/,inside:{punctuation:[{pattern:/^=/,alias:`attr-equals`},{pattern:/^(\s*)["']|["']$/,lookbehind:!0}]}},punctuation:/\/?>/,"attr-name":{pattern:/[^\s>\/]+/,inside:{namespace:/^[^\s>\/:]+:/}}}},entity:[{pattern:/&[\da-z]{1,8};/i,alias:`named-entity`},/&#x?[\da-f]{1,8};/i]},n.languages.markup.tag.inside[`attr-value`].inside.entity=n.languages.markup.entity,n.languages.markup.doctype.inside[`internal-subset`].inside=n.languages.markup,n.hooks.add(`wrap`,function(e){e.type===`entity`&&(e.attributes.title=e.content.replace(/&amp;/,`&`))}),Object.defineProperty(n.languages.markup.tag,"addInlined",{value:function(e,t){var r={};r[`language-`+t]={pattern:/(^<!\[CDATA\[)[\s\S]+?(?=\]\]>$)/i,lookbehind:!0,inside:n.languages[t]},r.cdata=/^<!\[CDATA\[|\]\]>$/i;var i={"included-cdata":{pattern:/<!\[CDATA\[[\s\S]*?\]\]>/i,inside:r}};i[`language-`+t]={pattern:/[\s\S]+/,inside:n.languages[t]};var a={};a[e]={pattern:RegExp(`(<__[^>]*>)(?:<!\\[CDATA\\[(?:[^\\]]|\\](?!\\]>))*\\]\\]>|(?!<!\\[CDATA\\[)[\\s\\S])*?(?=<\\/__>)`.replace(/__/g,function(){return e}),`i`),lookbehind:!0,greedy:!0,inside:i},n.languages.insertBefore(`markup`,`cdata`,a)}}),Object.defineProperty(n.languages.markup.tag,"addAttribute",{value:function(e,t){n.languages.markup.tag.inside[`special-attr`].push({pattern:RegExp(`(^|["'\\s])(?:`+e+`)\\s*=\\s*(?:"[^"]*"|'[^']*'|[^\\s'">=]+(?=[\\s>]))`,`i`),lookbehind:!0,inside:{"attr-name":/^[^\s=]+/,"attr-value":{pattern:/=[\s\S]+/,inside:{value:{pattern:/(^=\s*(["']|(?!["'])))\S[\s\S]*(?=\2$)/,lookbehind:!0,alias:[t,`language-`+t],inside:n.languages[t]},punctuation:[{pattern:/^=/,alias:`attr-equals`},/"|'/]}}}})}}),n.languages.html=n.languages.markup,n.languages.mathml=n.languages.markup,n.languages.svg=n.languages.markup,n.languages.xml=n.languages.extend(`markup`,{}),n.languages.ssml=n.languages.xml,n.languages.atom=n.languages.xml,n.languages.rss=n.languages.xml,(function(e){var t=/(?:"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n])*')/;e.languages.css={comment:/\/\*[\s\S]*?\*\//,atrule:{pattern:RegExp(`@[\\w-](?:[^;{\\s"']|\\s+(?!\\s)|`+t.source+`)*?(?:;|(?=\\s*\\{))`),inside:{rule:/^@[\w-]+/,"selector-function-argument":{pattern:/(\bselector\s*\(\s*(?![\s)]))(?:[^()\s]|\s+(?![\s)])|\((?:[^()]|\([^()]*\))*\))+(?=\s*\))/,lookbehind:!0,alias:`selector`},keyword:{pattern:/(^|[^\w-])(?:and|not|only|or)(?![\w-])/,lookbehind:!0}}},url:{pattern:RegExp(`\\burl\\((?:`+t.source+`|(?:[^\\\\\\r\\n()"']|\\\\[\\s\\S])*)\\)`,`i`),greedy:!0,inside:{function:/^url/i,punctuation:/^\(|\)$/,string:{pattern:RegExp(`^`+t.source+`$`),alias:`url`}}},selector:{pattern:RegExp(`(^|[{}\\s])[^{}\\s](?:[^{};"'\\s]|\\s+(?![\\s{])|`+t.source+`)*(?=\\s*\\{)`),lookbehind:!0},string:{pattern:t,greedy:!0},property:{pattern:/(^|[^-\w\xA0-\uFFFF])(?!\s)[-_a-z\xA0-\uFFFF](?:(?!\s)[-\w\xA0-\uFFFF])*(?=\s*:)/i,lookbehind:!0},important:/!important\b/i,function:{pattern:/(^|[^-a-z0-9])[-a-z0-9]+(?=\()/i,lookbehind:!0},punctuation:/[(){};:,]/},e.languages.css.atrule.inside.rest=e.languages.css;var n=e.languages.markup;n&&(n.tag.addInlined(`style`,`css`),n.tag.addAttribute(`style`,`css`))})(n),n.languages.clike={comment:[{pattern:/(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/,lookbehind:!0,greedy:!0},{pattern:/(^|[^\\:])\/\/.*/,lookbehind:!0,greedy:!0}],string:{pattern:/(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,greedy:!0},"class-name":{pattern:/(\b(?:class|extends|implements|instanceof|interface|new|trait)\s+|\bcatch\s+\()[\w.\\]+/i,lookbehind:!0,inside:{punctuation:/[.\\]/}},keyword:/\b(?:break|catch|continue|do|else|finally|for|function|if|in|instanceof|new|null|return|throw|try|while)\b/,boolean:/\b(?:false|true)\b/,function:/\b\w+(?=\()/,number:/\b0x[\da-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i,operator:/[<>]=?|[!=]=?=?|--?|\+\+?|&&?|\|\|?|[?*/~^%]/,punctuation:/[{}[\];(),.:]/},n.languages.javascript=n.languages.extend(`clike`,{"class-name":[n.languages.clike[`class-name`],{pattern:/(^|[^$\w\xA0-\uFFFF])(?!\s)[_$A-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\.(?:constructor|prototype))/,lookbehind:!0}],keyword:[{pattern:/((?:^|\})\s*)catch\b/,lookbehind:!0},{pattern:/(^|[^.]|\.\.\.\s*)\b(?:as|assert(?=\s*\{)|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally(?=\s*(?:\{|$))|for|from(?=\s*(?:['"]|$))|function|(?:get|set)(?=\s*(?:[#\[$\w\xA0-\uFFFF]|$))|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/,lookbehind:!0}],function:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/,number:{pattern:RegExp(`(^|[^\\w$])(?:NaN|Infinity|0[bB][01]+(?:_[01]+)*n?|0[oO][0-7]+(?:_[0-7]+)*n?|0[xX][\\dA-Fa-f]+(?:_[\\dA-Fa-f]+)*n?|\\d+(?:_\\d+)*n|(?:\\d+(?:_\\d+)*(?:\\.(?:\\d+(?:_\\d+)*)?)?|\\.\\d+(?:_\\d+)*)(?:[Ee][+-]?\\d+(?:_\\d+)*)?)(?![\\w$])`),lookbehind:!0},operator:/--|\+\+|\*\*=?|=>|&&=?|\|\|=?|[!=]==|<<=?|>>>?=?|[-+*/%&|^!=<>]=?|\.{3}|\?\?=?|\?\.?|[~:]/}),n.languages.javascript[`class-name`][0].pattern=/(\b(?:class|extends|implements|instanceof|interface|new)\s+)[\w.\\]+/,n.languages.insertBefore(`javascript`,`keyword`,{regex:{pattern:RegExp(`((?:^|[^$\\w\\xA0-\\uFFFF."'\\])\\s]|\\b(?:return|yield))\\s*)\\/(?:(?:\\[(?:[^\\]\\\\\\r\\n]|\\\\.)*\\]|\\\\.|[^/\\\\\\[\\r\\n])+\\/[dgimyus]{0,7}|(?:\\[(?:[^[\\]\\\\\\r\\n]|\\\\.|\\[(?:[^[\\]\\\\\\r\\n]|\\\\.|\\[(?:[^[\\]\\\\\\r\\n]|\\\\.)*\\])*\\])*\\]|\\\\.|[^/\\\\\\[\\r\\n])+\\/[dgimyus]{0,7}v[dgimyus]{0,7})(?=(?:\\s|\\/\\*(?:[^*]|\\*(?!\\/))*\\*\\/)*(?:$|[\\r\\n,.;:})\\]]|\\/\\/))`),lookbehind:!0,greedy:!0,inside:{"regex-source":{pattern:/^(\/)[\s\S]+(?=\/[a-z]*$)/,lookbehind:!0,alias:`language-regex`,inside:n.languages.regex},"regex-delimiter":/^\/|\/$/,"regex-flags":/^[a-z]+$/}},"function-variable":{pattern:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)\s*=>))/,alias:`function`},parameter:[{pattern:/(function(?:\s+(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)?\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\))/,lookbehind:!0,inside:n.languages.javascript},{pattern:/(^|[^$\w\xA0-\uFFFF])(?!\s)[_$a-z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*=>)/i,lookbehind:!0,inside:n.languages.javascript},{pattern:/(\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*=>)/,lookbehind:!0,inside:n.languages.javascript},{pattern:/((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*)\(\s*|\]\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*\{)/,lookbehind:!0,inside:n.languages.javascript}],constant:/\b[A-Z](?:[A-Z_]|\dx?)*\b/}),n.languages.insertBefore(`javascript`,`string`,{hashbang:{pattern:/^#!.*/,greedy:!0,alias:`comment`},"template-string":{pattern:/`(?:\\[\s\S]|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}|(?!\$\{)[^\\`])*`/,greedy:!0,inside:{"template-punctuation":{pattern:/^`|`$/,alias:`string`},interpolation:{pattern:/((?:^|[^\\])(?:\\{2})*)\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}/,lookbehind:!0,inside:{"interpolation-punctuation":{pattern:/^\$\{|\}$/,alias:`punctuation`},rest:n.languages.javascript}},string:/[\s\S]+/}},"string-property":{pattern:/((?:^|[,{])[ \t]*)(["'])(?:\\(?:\r\n|[\s\S])|(?!\2)[^\\\r\n])*\2(?=\s*:)/m,lookbehind:!0,greedy:!0,alias:`property`}}),n.languages.insertBefore(`javascript`,`operator`,{"literal-property":{pattern:/((?:^|[,{])[ \t]*)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*:)/m,lookbehind:!0,alias:`property`}}),n.languages.markup&&(n.languages.markup.tag.addInlined(`script`,`javascript`),n.languages.markup.tag.addAttribute(`on(?:abort|blur|change|click|composition(?:end|start|update)|dblclick|error|focus(?:in|out)?|key(?:down|up)|load|mouse(?:down|enter|leave|move|out|over|up)|reset|resize|scroll|select|slotchange|submit|unload|wheel)`,`javascript`)),n.languages.js=n.languages.javascript,(function(){if(n===void 0||typeof document>`u`)return;Element.prototype.matches||(Element.prototype.matches=Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector);var e=`Loading…`,t=function(e,t){return`✖ Error `+e+` while fetching file: `+t},r=`✖ Error: File does not exist or is empty`,i={js:`javascript`,py:`python`,rb:`ruby`,ps1:`powershell`,psm1:`powershell`,sh:`bash`,bat:`batch`,h:`c`,tex:`latex`},a=`data-src-status`,o=`loading`,s=`loaded`,c=`failed`,l=`pre[data-src]:not([`+a+`="`+s+`"]):not([`+a+`="`+o+`"])`;function u(e,n,i){var a=new XMLHttpRequest;a.open(`GET`,e,!0),a.onreadystatechange=function(){a.readyState==4&&(a.status<400&&a.responseText?n(a.responseText):a.status>=400?i(t(a.status,a.statusText)):i(r))},a.send(null)}function d(e){var t=/^\s*(\d+)\s*(?:(,)\s*(?:(\d+)\s*)?)?$/.exec(e||``);if(t){var n=Number(t[1]),r=t[2],i=t[3];return r?i?[n,Number(i)]:[n,void 0]:[n,n]}}n.hooks.add(`before-highlightall`,function(e){e.selector+=`, `+l}),n.hooks.add(`before-sanity-check`,function(t){var r=t.element;if(r.matches(l)){t.code=``,r.setAttribute(a,o);var f=r.appendChild(document.createElement(`CODE`));f.textContent=e;var p=r.getAttribute(`data-src`),m=t.language;if(m===`none`){var h=(/\.(\w+)$/.exec(p)||[,`none`])[1];m=i[h]||h}n.util.setLanguage(f,m),n.util.setLanguage(r,m);var g=n.plugins.autoloader;g&&g.loadLanguages(m),u(p,function(e){r.setAttribute(a,s);var t=d(r.getAttribute(`data-range`));if(t){var i=e.split(/\r\n?|\n/g),o=t[0],c=t[1]==null?i.length:t[1];o<0&&(o+=i.length),o=Math.max(0,Math.min(o-1,i.length)),c<0&&(c+=i.length),c=Math.max(0,Math.min(c,i.length)),e=i.slice(o,c).join(`
`),r.hasAttribute(`data-start`)||r.setAttribute(`data-start`,String(o+1))}f.textContent=e,n.highlightElement(f)},function(e){r.setAttribute(a,c),f.textContent=e})}}),n.plugins.fileHighlight={highlight:function(e){for(var t=(e||document).querySelectorAll(l),r=0,i;i=t[r++];)n.highlightElement(i)}};var f=!1;n.fileHighlight=function(){f||=(console.warn("Prism.fileHighlight is deprecated. Use `Prism.plugins.fileHighlight.highlight` instead."),!0),n.plugins.fileHighlight.highlight.apply(this,arguments)}})()}))(),1);(function(e){e.languages.typescript=e.languages.extend(`javascript`,{"class-name":{pattern:/(\b(?:class|extends|implements|instanceof|interface|new|type)\s+)(?!keyof\b)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?:\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>)?/,lookbehind:!0,greedy:!0,inside:null},builtin:/\b(?:Array|Function|Promise|any|boolean|console|never|number|string|symbol|unknown)\b/}),e.languages.typescript.keyword.push(/\b(?:abstract|declare|is|keyof|readonly|require)\b/,/\b(?:asserts|infer|interface|module|namespace|type)\b(?=\s*(?:[{_$a-zA-Z\xA0-\uFFFF]|$))/,/\btype\b(?=\s*(?:[\{*]|$))/),delete e.languages.typescript.parameter,delete e.languages.typescript[`literal-property`];var t=e.languages.extend(`typescript`,{});delete t[`class-name`],e.languages.typescript[`class-name`].inside=t,e.languages.insertBefore(`typescript`,`function`,{decorator:{pattern:/@[$\w\xA0-\uFFFF]+/,inside:{at:{pattern:/^@/,alias:`operator`},function:/^[\s\S]+/}},"generic-function":{pattern:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>(?=\s*\()/,greedy:!0,inside:{function:/^#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*/,generic:{pattern:/<[\s\S]+/,alias:`class-name`,inside:t}}}}),e.languages.ts=e.languages.typescript})(Prism),(function(e){var t=e.util.clone(e.languages.javascript),n=`(?:\\s|\\/\\/.*(?!.)|\\/\\*(?:[^*]|\\*(?!\\/))\\*\\/)`,r=`(?:\\{(?:\\{(?:\\{[^{}]*\\}|[^{}])*\\}|[^{}])*\\})`,i=`(?:\\{<S>*\\.{3}(?:[^{}]|<BRACES>)*\\})`;function a(e,t){return e=e.replace(/<S>/g,function(){return n}).replace(/<BRACES>/g,function(){return r}).replace(/<SPREAD>/g,function(){return i}),RegExp(e,t)}i=a(i).source,e.languages.jsx=e.languages.extend(`markup`,t),e.languages.jsx.tag.pattern=a(`<\\/?(?:[\\w.:-]+(?:<S>+(?:[\\w.:$-]+(?:=(?:"(?:\\\\[\\s\\S]|[^\\\\"])*"|'(?:\\\\[\\s\\S]|[^\\\\'])*'|[^\\s{'"/>=]+|<BRACES>))?|<SPREAD>))*<S>*\\/?)?>`),e.languages.jsx.tag.inside.tag.pattern=/^<\/?[^\s>\/]*/,e.languages.jsx.tag.inside[`attr-value`].pattern=/=(?!\{)(?:"(?:\\[\s\S]|[^\\"])*"|'(?:\\[\s\S]|[^\\'])*'|[^\s'">]+)/,e.languages.jsx.tag.inside.tag.inside[`class-name`]=/^[A-Z]\w*(?:\.[A-Z]\w*)*$/,e.languages.jsx.tag.inside.comment=t.comment,e.languages.insertBefore(`inside`,`attr-name`,{spread:{pattern:a(`<SPREAD>`),inside:e.languages.jsx}},e.languages.jsx.tag),e.languages.insertBefore(`inside`,`special-attr`,{script:{pattern:a(`=<BRACES>`),alias:`language-javascript`,inside:{"script-punctuation":{pattern:/^=(?=\{)/,alias:`punctuation`},rest:e.languages.jsx}}},e.languages.jsx.tag);var o=function(e){return e?typeof e==`string`?e:typeof e.content==`string`?e.content:e.content.map(o).join(``):``},s=function(t){for(var n=[],r=0;r<t.length;r++){var i=t[r],a=!1;if(typeof i!=`string`&&(i.type===`tag`&&i.content[0]&&i.content[0].type===`tag`?i.content[0].content[0].content===`</`?n.length>0&&n[n.length-1].tagName===o(i.content[0].content[1])&&n.pop():i.content[i.content.length-1].content===`/>`||n.push({tagName:o(i.content[0].content[1]),openedBraces:0}):n.length>0&&i.type===`punctuation`&&i.content===`{`?n[n.length-1].openedBraces++:n.length>0&&n[n.length-1].openedBraces>0&&i.type===`punctuation`&&i.content===`}`?n[n.length-1].openedBraces--:a=!0),(a||typeof i==`string`)&&n.length>0&&n[n.length-1].openedBraces===0){var c=o(i);r<t.length-1&&(typeof t[r+1]==`string`||t[r+1].type===`plain-text`)&&(c+=o(t[r+1]),t.splice(r+1,1)),r>0&&(typeof t[r-1]==`string`||t[r-1].type===`plain-text`)&&(c=o(t[r-1])+c,t.splice(r-1,1),r--),t[r]=new e.Token(`plain-text`,c,null,c)}i.content&&typeof i.content!=`string`&&s(i.content)}};e.hooks.add(`after-tokenize`,function(e){(e.language===`jsx`||e.language===`tsx`)&&s(e.tokens)})})(Prism),(function(e){var t=e.util.clone(e.languages.typescript);e.languages.tsx=e.languages.extend(`jsx`,t),delete e.languages.tsx.parameter,delete e.languages.tsx[`literal-property`];var n=e.languages.tsx.tag;n.pattern=RegExp(`(^|[^\\w$]|(?=<\\/))(?:`+n.pattern.source+`)`,n.pattern.flags),n.lookbehind=!0})(Prism),(function(e){var t=`\\b(?:BASH|BASHOPTS|BASH_ALIASES|BASH_ARGC|BASH_ARGV|BASH_CMDS|BASH_COMPLETION_COMPAT_DIR|BASH_LINENO|BASH_REMATCH|BASH_SOURCE|BASH_VERSINFO|BASH_VERSION|COLORTERM|COLUMNS|COMP_WORDBREAKS|DBUS_SESSION_BUS_ADDRESS|DEFAULTS_PATH|DESKTOP_SESSION|DIRSTACK|DISPLAY|EUID|GDMSESSION|GDM_LANG|GNOME_KEYRING_CONTROL|GNOME_KEYRING_PID|GPG_AGENT_INFO|GROUPS|HISTCONTROL|HISTFILE|HISTFILESIZE|HISTSIZE|HOME|HOSTNAME|HOSTTYPE|IFS|INSTANCE|JOB|LANG|LANGUAGE|LC_ADDRESS|LC_ALL|LC_IDENTIFICATION|LC_MEASUREMENT|LC_MONETARY|LC_NAME|LC_NUMERIC|LC_PAPER|LC_TELEPHONE|LC_TIME|LESSCLOSE|LESSOPEN|LINES|LOGNAME|LS_COLORS|MACHTYPE|MAILCHECK|MANDATORY_PATH|NO_AT_BRIDGE|OLDPWD|OPTERR|OPTIND|ORBIT_SOCKETDIR|OSTYPE|PAPERSIZE|PATH|PIPESTATUS|PPID|PS1|PS2|PS3|PS4|PWD|RANDOM|REPLY|SECONDS|SELINUX_INIT|SESSION|SESSIONTYPE|SESSION_MANAGER|SHELL|SHELLOPTS|SHLVL|SSH_AUTH_SOCK|TERM|UID|UPSTART_EVENTS|UPSTART_INSTANCE|UPSTART_JOB|UPSTART_SESSION|USER|WINDOWID|XAUTHORITY|XDG_CONFIG_DIRS|XDG_CURRENT_DESKTOP|XDG_DATA_DIRS|XDG_GREETER_DATA_DIR|XDG_MENU_PREFIX|XDG_RUNTIME_DIR|XDG_SEAT|XDG_SEAT_PATH|XDG_SESSION_DESKTOP|XDG_SESSION_ID|XDG_SESSION_PATH|XDG_SESSION_TYPE|XDG_VTNR|XMODIFIERS)\\b`,n={pattern:/(^(["']?)\w+\2)[ \t]+\S.*/,lookbehind:!0,alias:`punctuation`,inside:null},r={bash:n,environment:{pattern:RegExp(`\\$`+t),alias:`constant`},variable:[{pattern:/\$?\(\([\s\S]+?\)\)/,greedy:!0,inside:{variable:[{pattern:/(^\$\(\([\s\S]+)\)\)/,lookbehind:!0},/^\$\(\(/],number:/\b0x[\dA-Fa-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:[Ee]-?\d+)?/,operator:/--|\+\+|\*\*=?|<<=?|>>=?|&&|\|\||[=!+\-*/%<>^&|]=?|[?~:]/,punctuation:/\(\(?|\)\)?|,|;/}},{pattern:/\$\((?:\([^)]+\)|[^()])+\)|`[^`]+`/,greedy:!0,inside:{variable:/^\$\(|^`|\)$|`$/}},{pattern:/\$\{[^}]+\}/,greedy:!0,inside:{operator:/:[-=?+]?|[!\/]|##?|%%?|\^\^?|,,?/,punctuation:/[\[\]]/,environment:{pattern:RegExp(`(\\{)`+t),lookbehind:!0,alias:`constant`}}},/\$(?:\w+|[#?*!@$])/],entity:/\\(?:[abceEfnrtv\\"]|O?[0-7]{1,3}|U[0-9a-fA-F]{8}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{1,2})/};e.languages.bash={shebang:{pattern:/^#!\s*\/.*/,alias:`important`},comment:{pattern:/(^|[^"{\\$])#.*/,lookbehind:!0},"function-name":[{pattern:/(\bfunction\s+)[\w-]+(?=(?:\s*\(?:\s*\))?\s*\{)/,lookbehind:!0,alias:`function`},{pattern:/\b[\w-]+(?=\s*\(\s*\)\s*\{)/,alias:`function`}],"for-or-select":{pattern:/(\b(?:for|select)\s+)\w+(?=\s+in\s)/,alias:`variable`,lookbehind:!0},"assign-left":{pattern:/(^|[\s;|&]|[<>]\()\w+(?:\.\w+)*(?=\+?=)/,inside:{environment:{pattern:RegExp(`(^|[\\s;|&]|[<>]\\()`+t),lookbehind:!0,alias:`constant`}},alias:`variable`,lookbehind:!0},parameter:{pattern:/(^|\s)-{1,2}(?:\w+:[+-]?)?\w+(?:\.\w+)*(?=[=\s]|$)/,alias:`variable`,lookbehind:!0},string:[{pattern:/((?:^|[^<])<<-?\s*)(\w+)\s[\s\S]*?(?:\r?\n|\r)\2/,lookbehind:!0,greedy:!0,inside:r},{pattern:/((?:^|[^<])<<-?\s*)(["'])(\w+)\2\s[\s\S]*?(?:\r?\n|\r)\3/,lookbehind:!0,greedy:!0,inside:{bash:n}},{pattern:/(^|[^\\](?:\\\\)*)"(?:\\[\s\S]|\$\([^)]+\)|\$(?!\()|`[^`]+`|[^"\\`$])*"/,lookbehind:!0,greedy:!0,inside:r},{pattern:/(^|[^$\\])'[^']*'/,lookbehind:!0,greedy:!0},{pattern:/\$'(?:[^'\\]|\\[\s\S])*'/,greedy:!0,inside:{entity:r.entity}}],environment:{pattern:RegExp(`\\$?`+t),alias:`constant`},variable:r.variable,function:{pattern:/(^|[\s;|&]|[<>]\()(?:add|apropos|apt|apt-cache|apt-get|aptitude|aspell|automysqlbackup|awk|basename|bash|bc|bconsole|bg|bzip2|cal|cargo|cat|cfdisk|chgrp|chkconfig|chmod|chown|chroot|cksum|clear|cmp|column|comm|composer|cp|cron|crontab|csplit|curl|cut|date|dc|dd|ddrescue|debootstrap|df|diff|diff3|dig|dir|dircolors|dirname|dirs|dmesg|docker|docker-compose|du|egrep|eject|env|ethtool|expand|expect|expr|fdformat|fdisk|fg|fgrep|file|find|fmt|fold|format|free|fsck|ftp|fuser|gawk|git|gparted|grep|groupadd|groupdel|groupmod|groups|grub-mkconfig|gzip|halt|head|hg|history|host|hostname|htop|iconv|id|ifconfig|ifdown|ifup|import|install|ip|java|jobs|join|kill|killall|less|link|ln|locate|logname|logrotate|look|lpc|lpr|lprint|lprintd|lprintq|lprm|ls|lsof|lynx|make|man|mc|mdadm|mkconfig|mkdir|mke2fs|mkfifo|mkfs|mkisofs|mknod|mkswap|mmv|more|most|mount|mtools|mtr|mutt|mv|nano|nc|netstat|nice|nl|node|nohup|notify-send|npm|nslookup|op|open|parted|passwd|paste|pathchk|ping|pkill|pnpm|podman|podman-compose|popd|pr|printcap|printenv|ps|pushd|pv|quota|quotacheck|quotactl|ram|rar|rcp|reboot|remsync|rename|renice|rev|rm|rmdir|rpm|rsync|scp|screen|sdiff|sed|sendmail|seq|service|sftp|sh|shellcheck|shuf|shutdown|sleep|slocate|sort|split|ssh|stat|strace|su|sudo|sum|suspend|swapon|sync|sysctl|tac|tail|tar|tee|time|timeout|top|touch|tr|traceroute|tsort|tty|umount|uname|unexpand|uniq|units|unrar|unshar|unzip|update-grub|uptime|useradd|userdel|usermod|users|uudecode|uuencode|v|vcpkg|vdir|vi|vim|virsh|vmstat|wait|watch|wc|wget|whereis|which|who|whoami|write|xargs|xdg-open|yarn|yes|zenity|zip|zsh|zypper)(?=$|[)\s;|&])/,lookbehind:!0},keyword:{pattern:/(^|[\s;|&]|[<>]\()(?:case|do|done|elif|else|esac|fi|for|function|if|in|select|then|until|while)(?=$|[)\s;|&])/,lookbehind:!0},builtin:{pattern:/(^|[\s;|&]|[<>]\()(?:\.|:|alias|bind|break|builtin|caller|cd|command|continue|declare|echo|enable|eval|exec|exit|export|getopts|hash|help|let|local|logout|mapfile|printf|pwd|read|readarray|readonly|return|set|shift|shopt|source|test|times|trap|type|typeset|ulimit|umask|unalias|unset)(?=$|[)\s;|&])/,lookbehind:!0,alias:`class-name`},boolean:{pattern:/(^|[\s;|&]|[<>]\()(?:false|true)(?=$|[)\s;|&])/,lookbehind:!0},"file-descriptor":{pattern:/\B&\d\b/,alias:`important`},operator:{pattern:/\d?<>|>\||\+=|=[=~]?|!=?|<<[<-]?|[&\d]?>>|\d[<>]&?|[<>][&=]?|&[>&]?|\|[&|]?/,inside:{"file-descriptor":{pattern:/^\d/,alias:`important`}}},punctuation:/\$?\(\(?|\)\)?|\.\.|[{}[\];\\]/,number:{pattern:/(^|\s)(?:[1-9]\d*|0)(?:[.,]\d+)?\b/,lookbehind:!0}},n.inside=e.languages.bash;for(var i=[`comment`,`function-name`,`for-or-select`,`assign-left`,`parameter`,`string`,`environment`,`function`,`keyword`,`builtin`,`boolean`,`file-descriptor`,`operator`,`punctuation`,`number`],a=r.variable[1].inside,o=0;o<i.length;o++)a[i[o]]=e.languages.bash[i[o]];e.languages.sh=e.languages.bash,e.languages.shell=e.languages.bash})(Prism),Prism.languages.json={property:{pattern:/(^|[^\\])"(?:\\.|[^\\"\r\n])*"(?=\s*:)/,lookbehind:!0,greedy:!0},string:{pattern:/(^|[^\\])"(?:\\.|[^\\"\r\n])*"(?!\s*:)/,lookbehind:!0,greedy:!0},comment:{pattern:/\/\/.*|\/\*[\s\S]*?(?:\*\/|$)/,greedy:!0},number:/-?\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b/i,punctuation:/[{}[\],]/,operator:/:/,boolean:/\b(?:false|true)\b/,null:{pattern:/\bnull\b/,alias:`keyword`}},Prism.languages.webmanifest=Prism.languages.json;var bi={ts:`typescript`,tsx:`tsx`,js:`javascript`,jsx:`jsx`,html:`markup`,bash:`bash`,markup:`markup`,json:`json`};function N({code:e,lang:t=`ts`,filename:n,className:r=``}){let i=(0,p.useRef)(null),[a,o]=(0,p.useState)(!1),s=j();return(0,p.useEffect)(()=>{i.current&&yi.default.highlightElement(i.current)},[e,t]),(0,m.jsxs)(`div`,{className:`overflow-hidden rounded-lg border border-[var(--border)] ${r}`,children:[n&&(0,m.jsx)(`div`,{className:`flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-inset)] px-4 py-1.5 text-xs text-[var(--fg-muted)]`,children:(0,m.jsx)(`span`,{children:n})}),(0,m.jsxs)(`div`,{className:`relative group`,children:[(0,m.jsx)(`button`,{type:`button`,onClick:async()=>{try{await navigator.clipboard.writeText(e.trim()),o(!0),window.setTimeout(()=>o(!1),1500)}catch{}},"aria-label":s({en:`Copy code`,ko:`코드 복사`}),className:`absolute right-2 top-2 z-10 rounded-md border border-white/10 bg-white/10 px-2 py-1 text-xs font-medium text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 focus-visible:opacity-100 hover:bg-white/20`,children:s(a?{en:`Copied!`,ko:`복사됨!`}:{en:`Copy`,ko:`복사`})}),(0,m.jsx)(`pre`,{className:`thin-scroll overflow-x-auto p-4 !bg-[var(--code-bg)]`,children:(0,m.jsx)(`code`,{ref:i,className:`language-${bi[t]}`,children:e.trim()})})]})]})}var xi=`modulepreload`,Si=function(e,t){return new URL(e,t).href},Ci={},wi={},Ti=function(e){return e.pathname.endsWith(`.css`)},Ei=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Di=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Si(t,n);let r=s(t),i=Ti(r);return Ei(Ci,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?wi[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:xi,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete wi[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(wi[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function P({options:e,height:t=320,className:n=``,onReady:r,deps:i=[]}){let a=(0,p.useRef)(null),o=typeof e==`function`,s=JSON.stringify(o?i:e);return(0,p.useEffect)(()=>{if(!a.current)return;let t=!1,n=null;return Di(async()=>{let{DaraGrid:e}=await import(`./.grid-build-DTtuqjLA.js`);return{DaraGrid:e}},[],import.meta.url).then(({DaraGrid:i})=>{let s=a.current;if(t||!s)return;let c={current:null},l=o?e(c):e;n=i.create(s,l),c.current=n,r?.(n)}),()=>{t=!0,n?.destroy()}},[s]),(0,m.jsx)(`div`,{className:`rounded-lg bg-[var(--bg)] ${n}`,children:(0,m.jsx)(`div`,{ref:a,style:{height:t}})})}var Oi=`https://daracl.github.io/ui-grid/latest`,ki=`Dara Grid`,Ai=`${Oi}/logo.png`,ji={en:{title:`Dara Grid — Framework-agnostic TypeScript Data Grid`,description:`Documentation and live examples for @daracl/grid — a framework-agnostic TypeScript data grid with list and tree data, inline editing, selection, paging, toolbar and context menu.`},ko:{title:`Dara Grid — 프레임워크 독립 TypeScript 데이터 그리드`,description:`@daracl/grid 문서와 라이브 예제입니다. 목록/트리 데이터, 인라인 편집, 선택, 페이징, 툴바, 컨텍스트 메뉴를 지원하는 프레임워크 독립 TypeScript 데이터 그리드입니다.`}},Mi=e=>ji[e]??ji.en;function Ni(e){return`${Oi}${e.replace(/\/+$/,``)}/`}function Pi(e){return Xn.map(({code:t})=>({locale:t,url:Ni($n(e,t))}))}function Fi(e){return e.title?`${e.title} | ${ki}`:Mi(e.locale).title}var Ii={en:`en_US`,ko:`ko_KR`},Li=e=>Ii[e]??e;function Ri(e){let t=Fi(e),n=Ni(e.path),r=Qn(e.path).path,i=r===`/`,a=Pi(r),o=[{tag:`title`,text:t},{tag:`meta`,attrs:{name:`description`,content:e.description}},{tag:`meta`,attrs:{name:`robots`,content:e.noindex?`noindex, nofollow`:`index, follow`}},{tag:`link`,attrs:{rel:`canonical`,href:n}},...e.noindex?[]:[...a.map(e=>({tag:`link`,attrs:{rel:`alternate`,hreflang:e.locale,href:e.url}})),{tag:`link`,attrs:{rel:`alternate`,hreflang:`x-default`,href:a.find(e=>e.locale===`en`)?.url??n}}],{tag:`meta`,attrs:{property:`og:type`,content:i?`website`:`article`}},{tag:`meta`,attrs:{property:`og:site_name`,content:ki}},{tag:`meta`,attrs:{property:`og:title`,content:t}},{tag:`meta`,attrs:{property:`og:description`,content:e.description}},{tag:`meta`,attrs:{property:`og:url`,content:n}},{tag:`meta`,attrs:{property:`og:image`,content:Ai}},{tag:`meta`,attrs:{property:`og:locale`,content:Li(e.locale)}},...Xn.filter(t=>t.code!==e.locale).map(e=>({tag:`meta`,attrs:{property:`og:locale:alternate`,content:Li(e.code)}})),{tag:`meta`,attrs:{name:`twitter:card`,content:`summary`}},{tag:`meta`,attrs:{name:`twitter:title`,content:t}},{tag:`meta`,attrs:{name:`twitter:description`,content:e.description}},{tag:`meta`,attrs:{name:`twitter:image`,content:Ai}}];if(!e.noindex){let t=[];i?t.push({"@type":`WebSite`,name:ki,url:n,description:e.description,inLanguage:e.locale}):t.push({"@type":`TechArticle`,headline:e.title,description:e.description,url:n,image:Ai,inLanguage:e.locale,isPartOf:{"@type":`WebSite`,name:ki,url:`${Oi}/`}}),e.breadcrumbs&&e.breadcrumbs.length>0&&t.push({"@type":`BreadcrumbList`,itemListElement:e.breadcrumbs.map((e,t)=>({"@type":`ListItem`,position:t+1,name:e.name,item:Ni(e.path)}))}),o.push({tag:`script`,attrs:{type:`application/ld+json`},text:JSON.stringify({"@context":`https://schema.org`,"@graph":t})})}return o}function zi(e){document.head.querySelectorAll(`[data-seo]`).forEach(e=>e.remove());for(let t of e){let e=document.createElement(t.tag);for(let[n,r]of Object.entries(t.attrs??{}))e.setAttribute(n,r);t.text&&(e.textContent=t.text),e.setAttribute(`data-seo`,``),document.head.appendChild(e)}}var Bi=(0,p.createContext)(null);function Vi({title:e=``,description:t,noindex:n}){let r=j(),{lang:i}=rr(),{pathname:a}=bt(),o=(0,p.useContext)(Bi),s=a.replace(/\/+$/,``)||`/`,c={title:e,description:t?.trim()||Mi(i).description,path:s,noindex:n,breadcrumbs:Hi(s,e,r),locale:i};o&&(o.current=c);let l=JSON.stringify(c);return(0,p.useEffect)(()=>{zi(Ri(c))},[l]),null}function Hi(e,t,n){let{locale:r,path:i}=Qn(e);if(i===`/`||!t)return;let a=[{name:`Dara Grid`,path:$n(`/`,r)}],o=ti.find(e=>e.items.some(e=>e.href===i));return o&&a.push({name:n(o.title),path:$n(i.startsWith(`/examples/`)?`/examples`:o.items[0].href,r)}),a.push({name:t,path:e}),a}var Ui=`import { DaraGrid } from '@daracl/grid';
import '@daracl/grid/style/daracl.grid.css';

const grid = DaraGrid.create(document.getElementById('grid'), {
  fields: [
    { name: 'id', label: 'ID' },
    { name: 'name', label: 'Name' },
    { name: 'age', label: 'Age' },
  ],
  items: [
    { id: 1, name: 'John', age: 20 },
    { id: 2, name: 'Jane', age: 25 },
  ],
});`,Wi=[{en:{title:`Framework-free`,desc:`Pure TypeScript, no React/Vue/Angular dependency — drop it into any stack.`},ko:{title:`프레임워크 독립`,desc:`순수 TypeScript로 만들어져 React/Vue/Angular 의존성이 없습니다 — 어떤 스택에도 바로 사용할 수 있습니다.`}},{en:{title:`List & Tree data`,desc:`The same grid renders flat lists or hierarchical tree data via GridOptions.tree.`},ko:{title:`목록형 & 트리형 데이터`,desc:`같은 그리드가 GridOptions.tree 설정만으로 평면 목록과 계층형 트리 데이터를 모두 렌더링합니다.`}},{en:{title:`Inline editing`,desc:`Cell/row editing with per-column renderers and validation rules.`},ko:{title:`인라인 편집`,desc:`컬럼별 렌더러와 유효성 검증 규칙을 갖춘 셀/행 편집 기능입니다.`}},{en:{title:`Selection & paging`,desc:`row/cell/multiRow/multiCell selection, client-side paging, summary rows.`},ko:{title:`선택 & 페이징`,desc:`row/cell/multiRow/multiCell 선택, 클라이언트 사이드 페이징, 요약 행을 지원합니다.`}},{en:{title:`Toolbar & context menu`,desc:`Configurable toolbar items and a right-click context menu.`},ko:{title:`툴바 & 컨텍스트 메뉴`,desc:`자유롭게 구성할 수 있는 툴바 아이템과 우클릭 컨텍스트 메뉴를 제공합니다.`}},{en:{title:`Light / dark themes`,desc:`Built-in 'light' and 'dark' themes plus striped/borderless/etc body styles.`},ko:{title:`라이트 / 다크 테마`,desc:`내장된 'light'/'dark' 테마와 striped/borderless 등 다양한 body 스타일을 지원합니다.`}}];function Gi(){let e=j(),{lang:t}=rr();return(0,m.jsxs)(`div`,{children:[(0,m.jsx)(Vi,{}),(0,m.jsxs)(`div`,{className:`py-10 text-center sm:py-16`,children:[(0,m.jsx)(`h1`,{className:`text-4xl font-bold tracking-tight sm:text-5xl`,children:`Dara Grid`}),(0,m.jsx)(`p`,{className:`mx-auto mt-4 max-w-xl text-lg text-[var(--fg-muted)]`,children:e({en:`A framework-agnostic TypeScript data grid. List and tree data, inline editing, selection, paging, toolbar, and more — no framework required.`,ko:`프레임워크에 종속되지 않는 TypeScript 데이터 그리드입니다. 목록/트리 데이터, 인라인 편집, 선택, 페이징, 툴바 등을 프레임워크 없이 사용할 수 있습니다.`})}),(0,m.jsxs)(`div`,{className:`mt-6 flex justify-center gap-3`,children:[(0,m.jsx)(M,{to:`/introduction/quick-start`,className:`rounded-md bg-[var(--brand)] px-4 py-2 text-sm font-medium text-[var(--brand-fg)] hover:opacity-90`,children:e({en:`Quick Start`,ko:`빠른 시작`})}),(0,m.jsx)(M,{to:`/api/grid-options`,className:`rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium hover:bg-[var(--bg-subtle)]`,children:e({en:`API Reference`,ko:`API 레퍼런스`})})]})]}),(0,m.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 lg:grid-cols-2`,children:[(0,m.jsx)(P,{options:{height:220,fields:Er,items:Dr},height:220}),(0,m.jsx)(N,{code:Ui,lang:`ts`,filename:`quick-start.ts`})]}),(0,m.jsx)(`div`,{className:`mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3`,children:Wi.map(e=>{let n=t===`ko`?e.ko:e.en;return(0,m.jsxs)(`div`,{className:`rounded-lg border border-[var(--border)] p-4`,children:[(0,m.jsx)(`div`,{className:`font-semibold text-[var(--fg)]`,children:n.title}),(0,m.jsx)(`p`,{className:`mt-1 text-sm text-[var(--fg-muted)]`,children:n.desc})]},e.en.title)})})]})}function Ki(){let e=j();return(0,m.jsxs)(`div`,{className:`py-20 text-center`,children:[(0,m.jsx)(Vi,{title:`Page not found`,noindex:!0}),(0,m.jsx)(`div`,{className:`text-sm font-medium text-[var(--brand)]`,children:`404`}),(0,m.jsx)(`h1`,{className:`mt-2 text-2xl font-bold`,children:e({en:`Page not found`,ko:`페이지를 찾을 수 없습니다`})}),(0,m.jsx)(`p`,{className:`mt-2 text-[var(--fg-muted)]`,children:e({en:`The page you're looking for doesn't exist.`,ko:`찾으시는 페이지가 존재하지 않습니다.`})}),(0,m.jsx)(M,{to:`/`,className:`mt-6 inline-block rounded-md bg-[var(--brand)] px-4 py-2 text-sm font-medium text-[var(--brand-fg)]`,children:e({en:`Back to home`,ko:`홈으로 돌아가기`})})]})}function qi(e){return e.split(/[.[]/)[0]}function Ji({prop:e,compact:t}){let n=j();return(0,m.jsxs)(`div`,{className:t?`border-t border-[var(--border)] pt-3 first:border-0 first:pt-0`:``,children:[(0,m.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,m.jsx)(`code`,{className:`rounded bg-[var(--bg-inset)] px-1.5 py-0.5 text-[13px] font-semibold text-[var(--fg)]`,children:t&&e.name.slice(e.name.indexOf(`.`)+1||e.name.indexOf(`[`))||e.name}),(0,m.jsx)(`span`,{className:`rounded-full bg-[var(--bg-inset)] px-2 py-0.5 text-[11px] font-mono text-[var(--fg-muted)]`,children:e.type}),(0,m.jsx)(`span`,{className:`rounded-full px-2 py-0.5 text-[11px] font-medium ${e.required?`bg-red-500/10 text-red-500`:`bg-emerald-500/10 text-emerald-600 dark:text-emerald-400`}`,children:e.required?n({en:`required`,ko:`필수`}):n({en:`optional`,ko:`선택`})}),e.default&&(0,m.jsxs)(`span`,{className:`text-[11px] text-[var(--fg-muted)]`,children:[n({en:`default:`,ko:`기본값:`}),` `,(0,m.jsx)(`code`,{className:`font-mono`,children:e.default})]})]}),(0,m.jsx)(`p`,{className:`mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]`,children:e.description}),e.related&&e.related.length>0&&(0,m.jsx)(`div`,{className:`mt-2 flex flex-wrap gap-2 text-xs`,children:e.related.map(e=>(0,m.jsxs)(M,{to:e.href,className:`rounded-full border border-[var(--border)] px-2 py-0.5 text-[var(--brand)] hover:bg-[var(--brand)]/10`,children:[e.label,` →`]},e.href))})]})}function Yi({properties:e}){let t=new Map;for(let n of e){let e=qi(n.name),r=t.get(e)??[];r.push(n),t.set(e,r)}return(0,m.jsx)(`div`,{className:`space-y-3`,children:[...t.entries()].map(([e,t])=>(0,m.jsxs)(`div`,{id:oi(e),className:`rounded-lg border border-[var(--border)] p-4`,children:[t.length>1&&(0,m.jsx)(`div`,{className:`mb-3 font-mono text-sm font-semibold text-[var(--fg)]`,children:e}),(0,m.jsx)(`div`,{className:`space-y-3`,children:t.map(e=>(0,m.jsx)(Ji,{prop:e,compact:t.length>1},e.name))})]},e))})}function Xi({properties:e}){let t=j();return(0,m.jsx)(`div`,{className:`thin-scroll my-4 overflow-x-auto rounded-lg border border-[var(--border)]`,children:(0,m.jsxs)(`table`,{className:`w-full min-w-[640px] border-collapse text-sm`,children:[(0,m.jsx)(`thead`,{children:(0,m.jsxs)(`tr`,{className:`border-b border-[var(--border)] bg-[var(--bg-inset)] text-left text-xs uppercase tracking-wide text-[var(--fg-muted)]`,children:[(0,m.jsx)(`th`,{className:`px-4 py-2.5 font-medium`,children:t({en:`Property`,ko:`속성`})}),(0,m.jsx)(`th`,{className:`px-4 py-2.5 font-medium`,children:t({en:`Type`,ko:`타입`})}),(0,m.jsx)(`th`,{className:`px-4 py-2.5 font-medium`,children:t({en:`Default`,ko:`기본값`})}),(0,m.jsx)(`th`,{className:`px-4 py-2.5 font-medium`,children:t({en:`Description`,ko:`설명`})})]})}),(0,m.jsx)(`tbody`,{children:e.map(e=>(0,m.jsxs)(`tr`,{className:`border-b border-[var(--border)] last:border-0 hover:bg-[var(--bg-subtle)]`,children:[(0,m.jsxs)(`td`,{className:`px-4 py-2.5 align-top font-mono text-[13px]`,children:[(0,m.jsx)(M,{to:`#${oi(e.name)}`,className:`text-[var(--brand)] hover:underline`,children:e.name}),!e.required&&(0,m.jsx)(`span`,{className:`ml-1 text-[var(--fg-muted)]`,children:`?`})]}),(0,m.jsx)(`td`,{className:`px-4 py-2.5 align-top font-mono text-[13px] text-[var(--fg-muted)]`,children:e.type}),(0,m.jsx)(`td`,{className:`px-4 py-2.5 align-top font-mono text-[13px] text-[var(--fg-muted)]`,children:e.default??`—`}),(0,m.jsx)(`td`,{className:`px-4 py-2.5 align-top text-[var(--fg)]`,children:e.description})]},e.name))})]})})}function F({eyebrow:e,title:t,description:n}){return(0,m.jsxs)(`div`,{className:`mb-8`,children:[(0,m.jsx)(Vi,{title:t,description:typeof n==`string`?n:void 0}),e&&(0,m.jsx)(`div`,{className:`mb-2 text-sm font-medium text-[var(--brand)]`,children:e}),(0,m.jsx)(`h1`,{className:`text-3xl font-bold tracking-tight text-[var(--fg)]`,children:t}),n&&(0,m.jsx)(`p`,{className:`mt-3 text-base leading-relaxed text-[var(--fg-muted)]`,children:n})]})}function Zi({section:e}){let t=j();return(0,m.jsxs)(`article`,{children:[(0,m.jsx)(F,{eyebrow:t({en:`API Reference`,ko:`API 레퍼런스`}),title:e.title,description:e.summary}),(0,m.jsxs)(`div`,{className:`mb-6 text-xs text-[var(--fg-muted)]`,children:[t({en:`Source:`,ko:`소스:`}),` `,(0,m.jsx)(`code`,{className:`rounded bg-[var(--bg-inset)] px-1.5 py-0.5`,children:e.sourceFile})]}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:t({en:`Type`,ko:`타입`})}),(0,m.jsx)(N,{code:e.typeSignature,lang:`ts`}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:t({en:`Properties`,ko:`속성`})}),(0,m.jsx)(Xi,{properties:e.properties}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:t({en:`Details`,ko:`상세`})}),(0,m.jsx)(Yi,{properties:e.properties}),e.usageExample&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:t({en:`Example`,ko:`예제`})}),(0,m.jsx)(N,{code:e.usageExample,lang:`ts`})]})]})}function Qi(){let{slug:e=``}=Dt(),{lang:t}=rr(),n=ir(),r=br[e];return r?(0,m.jsx)(Zi,{section:ri(r,t)}):(0,m.jsx)(Yt,{to:n(`/api/grid-options`),replace:!0})}function $i({ts:e,js:t}){let[n,r]=(0,p.useState)(`ts`);return(0,m.jsxs)(`div`,{className:`overflow-hidden rounded-lg border border-[var(--border)]`,children:[(0,m.jsx)(`div`,{className:`flex gap-1 border-b border-[var(--border)] bg-[var(--bg-inset)] px-2 pt-2`,children:[`ts`,`js`].map(e=>(0,m.jsx)(`button`,{type:`button`,onClick:()=>r(e),className:`rounded-t-md px-3 py-1.5 text-xs font-medium transition-colors ${n===e?`bg-[var(--bg)] text-[var(--fg)] border border-b-0 border-[var(--border)]`:`text-[var(--fg-muted)] hover:text-[var(--fg)]`}`,children:e===`ts`?`TypeScript`:`JavaScript`},e))}),(0,m.jsx)(N,{code:n===`ts`?e:t,lang:n,className:`border-0 rounded-none`})]})}var ea=[1e4,1e5,1e6],ta=[{name:`orderNo`,label:`Order No.`,width:170},{name:`customer`,label:`Customer`,width:180},{name:`product`,label:`Product`,width:190},{name:`quantity`,label:`Quantity`,width:90,align:`right`},{name:`amount`,label:`Amount (KRW)`,width:150,align:`right`,renderer:{type:`number`}},{name:`orderedAt`,label:`Order Date`,width:120},{name:`status`,label:`Status`,width:130}];function na(){let e=j(),t=(0,p.useRef)(null),n=(0,p.useRef)(null),r=(0,p.useRef)(null),i=(0,p.useRef)(0),[a,o]=(0,p.useState)(`idle`),[s,c]=(0,p.useState)(0),[l,u]=(0,p.useState)(0),[d,f]=(0,p.useState)(null),[h,g]=(0,p.useState)(null),[_,v]=(0,p.useState)(``);(0,p.useEffect)(()=>()=>{i.current++,n.current?.terminate(),r.current?.destroy()},[]);let y=()=>{i.current++,n.current?.terminate(),n.current=null,o(`idle`),c(0)},b=a=>{y(),r.current?.destroy(),r.current=null,u(0),f(null),g(null),v(``),o(`generating`);let s=i.current,l=Array(a);try{let d=new Worker(new URL(new URL(`largeData.worker-Dl-JJDBn.js`,import.meta.url).href,``+import.meta.url),{type:`module`});n.current=d,d.onerror=()=>{i.current===s&&(v(e({en:`Unable to generate data. Please try again.`,ko:`데이터 생성에 실패했습니다. 다시 시도해 주세요.`})),y())},d.onmessage=async e=>{if(i.current!==s)return;let a=e.data;if(a.type===`error`){v(a.message),y();return}for(let e=0;e<a.rows.length;e++)l[a.start+e]=a.rows[e];let p=a.start+a.rows.length;if(c(Math.round(p/a.total*100)),p<a.total)setTimeout(()=>{i.current===s&&d.postMessage({type:`continue`})},0);else{d.terminate(),n.current=null,f(a.generationMs),o(`loading`);try{let{DaraGrid:e}=await Di(async()=>{let{DaraGrid:e}=await import(`./.grid-build-DTtuqjLA.js`);return{DaraGrid:e}},[],import.meta.url);if(await new Promise(e=>requestAnimationFrame(()=>setTimeout(e,0))),i.current!==s||!t.current)return;let n=performance.now();r.current=e.create(t.current,{height:420,fields:ta,items:[],selectionMode:`row`,rowIdField:`id`}),r.current.setItems(l),l=[],requestAnimationFrame(()=>requestAnimationFrame(()=>{i.current===s&&(g(performance.now()-n),u(a.total),o(`idle`))}))}catch(e){if(i.current!==s)return;r.current?.destroy(),r.current=null,v(e instanceof Error?e.message:String(e)),y()}}},d.postMessage({type:`generate`,count:a})}catch(e){v(e instanceof Error?e.message:String(e)),y()}};return(0,m.jsxs)(`section`,{"aria-label":e({en:`Large dataset preview`,ko:`대용량 데이터 미리보기`}),children:[(0,m.jsx)(`p`,{className:`mb-4 text-sm text-[var(--fg-muted)]`,children:e({en:`All selected orders are loaded into one grid without paging. Use the scrollbar to browse the full dataset. Data is generated in a Web Worker; initial loading can take time depending on your device.`,ko:`선택한 전체 주문을 페이징 없이 하나의 그리드에 표시합니다. 스크롤로 전체 데이터를 탐색할 수 있습니다. 데이터는 Web Worker에서 생성하며, 전체 초기 로딩은 기기에 따라 시간이 걸릴 수 있습니다.`})}),(0,m.jsxs)(`div`,{className:`mb-4 flex flex-wrap gap-3`,children:[ea.map((t,n)=>(0,m.jsx)(`button`,{type:`button`,disabled:a===`loading`,className:`rounded border border-[var(--border)] px-4 py-2 hover:bg-[var(--bg-subtle)] disabled:opacity-40`,onClick:()=>b(t),children:e({en:`${t.toLocaleString(`en-US`)} rows`,ko:`${[1,10,100][n]}만 건`})},t)),a===`generating`&&(0,m.jsx)(`button`,{type:`button`,onClick:y,className:`rounded border border-[var(--border)] px-4 py-2`,children:e({en:`Cancel`,ko:`취소`})})]}),a===`generating`&&(0,m.jsx)(`progress`,{className:`mb-3 w-full`,"aria-label":e({en:`Generation progress`,ko:`생성 진행률`}),value:s,max:100}),(0,m.jsx)(`p`,{role:`status`,className:`mb-3 text-sm tabular-nums`,children:e(a===`generating`?{en:`Generating and receiving… ${s}%`,ko:`생성 및 수신 중… ${s}%`}:a===`loading`?{en:`Loading all rows into the grid…`,ko:`그리드에 전체 데이터를 적용하는 중…`}:l?{en:`${l.toLocaleString(`en-US`)} orders · No paging · Generation: ${d?.toFixed(1)} ms · Grid load: ${h?.toFixed(1)} ms`,ko:`전체 ${l.toLocaleString(`ko-KR`)}건 · 페이징 없음 · 생성: ${d?.toFixed(1)} ms · 그리드 로딩: ${h?.toFixed(1)} ms`}:{en:`Choose a dataset size to start.`,ko:`데이터 건수를 선택하면 시작합니다.`})}),_&&(0,m.jsx)(`p`,{role:`alert`,className:`mb-3 text-red-500`,children:_}),(0,m.jsx)(`div`,{ref:t,style:{height:420},className:`rounded border border-[var(--border)]`})]})}var ra={Basic:`기본`,Selection:`선택`,Editing:`편집`,Sorting:`정렬`,Paging:`페이징`,Footer:`푸터`,Toolbar:`툴바`,Tree:`트리`,"Row Move":`행 이동`};function ia({example:e,state:t,setState:n}){let r=j(),i=e.code(t);return(0,m.jsxs)(`article`,{children:[(0,m.jsx)(Vi,{title:e.title,description:e.description}),(0,m.jsx)(`div`,{className:`mb-1 text-sm font-medium text-[var(--brand)]`,children:r({en:`${e.category} Example`,ko:`${ra[e.category]??e.category} 예제`})}),(0,m.jsx)(`h1`,{className:`text-3xl font-bold tracking-tight`,children:e.title}),(0,m.jsx)(`p`,{className:`mt-3 text-base leading-relaxed text-[var(--fg-muted)]`,children:e.description}),e.relatedApi.length>0&&(0,m.jsx)(`div`,{className:`mt-3 flex flex-wrap gap-2 text-xs`,children:e.relatedApi.map(e=>(0,m.jsxs)(M,{to:e.href,className:`rounded-full border border-[var(--border)] px-2.5 py-1 text-[var(--brand)] hover:bg-[var(--brand)]/10`,children:[e.label,` →`]},e.href))}),e.controls&&e.controls.length>0&&(0,m.jsx)(`div`,{className:`mt-6 flex flex-wrap gap-6 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-4`,children:e.controls.map(e=>(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`div`,{className:`mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--fg-muted)]`,children:e.label}),e.type===`boolean`?(0,m.jsxs)(`label`,{className:`flex cursor-pointer items-center gap-2 text-sm`,children:[(0,m.jsx)(`input`,{type:`checkbox`,checked:!!t[e.key],onChange:r=>n({...t,[e.key]:r.target.checked}),className:`h-4 w-4 accent-[var(--brand)]`}),String(t[e.key])]}):(0,m.jsx)(`div`,{className:`flex flex-wrap gap-3`,children:e.choices?.map(r=>(0,m.jsxs)(`label`,{className:`flex cursor-pointer items-center gap-1.5 text-sm`,children:[(0,m.jsx)(`input`,{type:`radio`,name:e.key,value:r.value,checked:t[e.key]===r.value,onChange:()=>n({...t,[e.key]:r.value}),className:`h-3.5 w-3.5 accent-[var(--brand)]`}),r.label]},r.value))})]},e.key))}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:r({en:`Preview`,ko:`미리보기`})}),(0,m.jsx)(`a`,{href:`#source`,className:`mb-4 inline-block rounded border border-[var(--border)] px-4 py-2 text-sm text-[var(--brand)]`,children:r({en:`View source`,ko:`소스 보기`})}),e.slug===`large-data`?(0,m.jsx)(na,{}):(0,m.jsx)(P,{options:n=>e.buildOptions(t,n),deps:[t],height:e.height??300}),(0,m.jsx)(`h2`,{id:`source`,className:`mb-3 mt-8 scroll-mt-32 text-lg font-semibold`,children:r({en:`Source`,ko:`소스 코드`})}),(0,m.jsx)($i,{ts:i.ts,js:i.js})]})}function aa({example:e}){let t=e.sourceExample,n=ur(),r=j(),{lang:i}=rr(),[a,o]=(0,p.useState)(0),[s,c]=(0,p.useState)(`preview`),[l,u]=(0,p.useState)(t.initialSource.file),[d,f]=(0,p.useState)({url:``,code:``,error:``}),h=n(`uitest-source/${l}${l.endsWith(`.html`)?`.txt`:``}`),g=n(`uitest/${t.file}`),{code:_,error:v}=d.url===h?d:{code:l===t.initialSource.file?t.initialSource.code:``,error:``},y=t.files.find(e=>e.startsWith(`data/examples/`)||e.startsWith(`data/builder/`))??t.files.find(e=>e.startsWith(`data/`)&&!e.endsWith(`businessFixtures.js`)),b=$r.filter(t=>t.sourceExample&&t.slug!==e.slug).sort((t,n)=>Number(n.slug.includes(`export`)===e.slug.includes(`export`))-Number(t.slug.includes(`export`)===e.slug.includes(`export`))).slice(0,3).map(e=>ai(e,i));return(0,p.useEffect)(()=>{if(l===t.initialSource.file)return;let e=new AbortController;return fetch(h,{signal:e.signal}).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.text()}).then(e=>f({url:h,code:e,error:``})).catch(t=>{e.signal.aborted||f({url:h,code:``,error:String(t)})}),()=>e.abort()},[h,l,t.initialSource.file]),(0,m.jsxs)(`article`,{children:[(0,m.jsxs)(`nav`,{"aria-label":r({en:`Breadcrumb`,ko:`현재 위치`}),className:`mb-4 flex flex-wrap gap-2 text-sm text-[var(--fg-muted)]`,children:[(0,m.jsx)(M,{to:`/`,children:`Dara Grid`}),(0,m.jsx)(`span`,{"aria-hidden":`true`,children:`/`}),(0,m.jsx)(M,{to:`/examples`,children:r({en:`Examples`,ko:`예제`})}),(0,m.jsx)(`span`,{"aria-hidden":`true`,children:`/`}),(0,m.jsx)(`span`,{"aria-current":`page`,children:e.title})]}),(0,m.jsx)(F,{eyebrow:r({en:`UI Examples`,ko:`UI 예제`}),title:e.title,description:e.description}),(0,m.jsxs)(`nav`,{"aria-label":r({en:`On this page`,ko:`페이지 목차`}),className:`mb-6 flex flex-wrap gap-4 text-sm text-[var(--brand)]`,children:[(0,m.jsx)(`a`,{href:`#usage`,children:r({en:`Usage`,ko:`사용 방법`})}),(0,m.jsx)(`a`,{href:`#preview`,onClick:()=>c(`preview`),children:r({en:`Live example`,ko:`실행 예제`})}),(0,m.jsx)(`a`,{href:`#source`,onClick:()=>c(`source`),children:r({en:`Source code`,ko:`소스 코드`})}),(0,m.jsx)(`a`,{href:`#related`,children:r({en:`Related examples`,ko:`관련 예제`})})]}),(0,m.jsxs)(`section`,{id:`usage`,className:`mb-6 scroll-mt-32`,children:[(0,m.jsx)(`h2`,{className:`mb-3 text-lg font-semibold`,children:r({en:`How to use this example`,ko:`예제 사용 방법`})}),(0,m.jsx)(`p`,{className:`mb-3 text-sm leading-relaxed`,children:r({en:`Run the example below, inspect its grid configuration and compare the behavior with its JavaScript source. The file selector also includes HTML and sample data used by this example.`,ko:`아래 실행 화면에서 그리드 동작을 확인하고 JavaScript 설정 코드와 비교해 보세요. 소스 파일 선택 메뉴에서 이 예제에 사용된 HTML과 예제 데이터도 살펴볼 수 있습니다.`})}),(0,m.jsxs)(`p`,{className:`text-sm text-[var(--fg-muted)]`,children:[r({en:`Original example: `,ko:`원본 예제: `}),(0,m.jsxs)(`code`,{children:[`ui-grid/uitest/`,t.file]})]})]}),(0,m.jsx)(`h2`,{id:`preview`,className:`scroll-mt-32 text-lg font-semibold`,children:r({en:`Live data grid example`,ko:`그리드 실행 예제`})}),(0,m.jsxs)(`div`,{className:`my-4 flex flex-wrap items-center gap-3`,children:[(0,m.jsxs)(`div`,{className:`flex rounded-lg border border-[var(--border)] p-1`,children:[(0,m.jsx)(`button`,{type:`button`,"aria-pressed":s===`preview`,"aria-controls":`example-preview`,onClick:()=>c(`preview`),className:`rounded px-4 py-2 text-sm ${s===`preview`?`bg-[var(--brand)] text-white`:``}`,children:r({en:`Live preview`,ko:`실행 화면`})}),(0,m.jsx)(`button`,{type:`button`,"aria-pressed":s===`source`,"aria-controls":`source`,onClick:()=>c(`source`),className:`rounded px-4 py-2 text-sm ${s===`source`?`bg-[var(--brand)] text-white`:``}`,children:r({en:`View source`,ko:`소스 보기`})})]}),(0,m.jsx)(`button`,{type:`button`,onClick:()=>o(e=>e+1),className:`rounded border border-[var(--border)] px-3 py-2 text-sm`,children:r({en:`Reload preview`,ko:`미리보기 새로고침`})}),(0,m.jsx)(`a`,{href:g,target:`_blank`,rel:`noopener noreferrer`,className:`text-sm text-[var(--brand)]`,children:r({en:`Open in new tab ↗`,ko:`새 탭에서 열기 ↗`})})]}),(0,m.jsx)(`div`,{id:`example-preview`,hidden:s===`source`,children:(0,m.jsx)(`iframe`,{src:g,title:e.title,loading:`lazy`,className:`w-full rounded-lg border border-[var(--border)] bg-white`,style:{height:760}},`${g}-${a}`)}),(0,m.jsx)(`h2`,{id:`source`,className:`mb-3 mt-8 scroll-mt-32 text-lg font-semibold`,children:r({en:`HTML, behavior and data sources`,ko:`HTML · 동작 · 데이터 소스`})}),(0,m.jsx)(`div`,{className:`mb-4 flex flex-wrap gap-2`,"aria-label":r({en:`Source categories`,ko:`소스 종류`}),children:[{label:`HTML`,path:t.file},{label:`JavaScript`,path:t.initialSource.file},...y?[{label:r({en:`Sample data`,ko:`예제 데이터`}),path:y}]:[]].map(e=>(0,m.jsx)(`button`,{type:`button`,"aria-pressed":l===e.path,onClick:()=>u(e.path),className:`rounded border border-[var(--border)] px-3 py-2 text-sm ${l===e.path?`bg-[var(--brand)] text-white`:``}`,children:e.label},e.label))}),(0,m.jsxs)(`label`,{className:`mb-3 block text-sm`,children:[r({en:`Source file`,ko:`소스 파일`}),(0,m.jsx)(`select`,{value:l,onChange:e=>u(e.target.value),className:`ml-3 max-w-full rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2`,children:t.files.map(e=>(0,m.jsx)(`option`,{value:e,children:e},e))})]}),v?(0,m.jsxs)(`p`,{role:`alert`,children:[r({en:`Unable to load source: `,ko:`소스를 불러오지 못했습니다: `}),v]}):_?(0,m.jsx)(N,{code:_,filename:l,lang:l.endsWith(`.html`)?`html`:l.endsWith(`.json`)?`json`:`js`}):(0,m.jsx)(`p`,{role:`status`,children:r({en:`Loading source…`,ko:`소스 불러오는 중…`})}),(0,m.jsxs)(`section`,{id:`related`,className:`mt-8 scroll-mt-32`,children:[(0,m.jsx)(`h2`,{className:`mb-3 text-lg font-semibold`,children:r({en:`Related examples and documentation`,ko:`관련 예제와 문서`})}),(0,m.jsxs)(`ul`,{className:`list-disc space-y-2 pl-5 text-sm text-[var(--brand)]`,children:[(0,m.jsx)(`li`,{children:(0,m.jsx)(M,{to:`/guide/basic-grid`,children:r({en:`Create a basic grid`,ko:`기본 그리드 만들기`})})}),(0,m.jsx)(`li`,{children:(0,m.jsx)(M,{to:`/api/grid-options`,children:`GridOptions API`})}),b.map(e=>(0,m.jsx)(`li`,{children:(0,m.jsx)(M,{to:`/examples/${e.slug}`,children:e.title})},e.slug))]})]})]})}function oa(){let{slug:e=``}=Dt(),{lang:t}=rr(),n=ir(),r=ei[e],i=Object.fromEntries((r?.controls??[]).map(e=>[e.key,e.default])),[a,o]=(0,p.useState)(i);return r?r.sourceExample?(0,m.jsx)(aa,{example:ai(r,t)},e):(0,m.jsx)(ia,{example:ai(r,t),state:a,setState:o}):(0,m.jsx)(Yt,{to:n(`/examples/basic`),replace:!0})}var sa={"UI Tests":`UI 예제`,Basic:`기본`,Selection:`선택`,Editing:`편집`,Sorting:`정렬`,Paging:`페이징`,Footer:`푸터`,Toolbar:`툴바`,Tree:`트리`,"Row Move":`행 이동`};function I(){let{lang:e}=rr(),t=j(),[n,r]=(0,p.useState)(``),i=$r.filter(e=>`${e.title} ${e.slug} ${e.description}`.toLowerCase().includes(n.trim().toLowerCase()));return(0,m.jsxs)(`article`,{children:[(0,m.jsx)(F,{eyebrow:t({en:`Examples`,ko:`예제`}),title:t({en:`Examples`,ko:`예제`}),description:t({en:`Every example renders a real @daracl/grid instance, next to the exact code used to build it. Copy the code and drop it into your project.`,ko:`모든 예제는 이를 만드는 데 사용한 코드와 함께 실제 @daracl/grid 인스턴스를 렌더링합니다. 코드를 복사해서 바로 프로젝트에 붙여넣으세요.`})}),(0,m.jsxs)(`label`,{className:`mb-5 block text-sm`,children:[t({en:`Search examples`,ko:`예제 검색`}),(0,m.jsx)(`input`,{type:`search`,value:n,onChange:e=>r(e.target.value),placeholder:t({en:`Title or file name`,ko:`제목 또는 파일명`}),className:`mt-2 block w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2`})]}),(0,m.jsxs)(`p`,{role:`status`,className:`mb-3 text-sm text-[var(--fg-muted)]`,children:[i.length,` / `,$r.length]}),(0,m.jsx)(`div`,{className:`grid grid-cols-1 gap-4 sm:grid-cols-2`,children:i.map(t=>{let n=ai(t,e);return(0,m.jsxs)(M,{to:`/examples/${n.slug}`,className:`rounded-lg border border-[var(--border)] p-4 transition-colors hover:border-[var(--brand)]/50 hover:bg-[var(--bg-subtle)]`,children:[(0,m.jsx)(`div`,{className:`text-xs font-medium text-[var(--brand)]`,children:e===`ko`?sa[n.category]??n.category:n.category}),(0,m.jsx)(`div`,{className:`mt-1 font-semibold text-[var(--fg)]`,children:n.title}),(0,m.jsx)(`p`,{className:`mt-1.5 text-sm text-[var(--fg-muted)] line-clamp-2`,children:n.description})]},n.slug)})})]})}var L=`const grid = DaraGrid.create(el, {
  height: 320,
  // theme 은 생략하면 <html data-daracl-theme="light|dark"> 를 따른다. 특정 그리드만 고정하려면 'light' | 'dark' 지정
  style: 'default',      // 'default' | 'striped' | 'borderless' | 'rows' | 'cells' | 'stripedRows' | 'stripedCells'
  aside: {
    lineNumber: { enabled: true },
  },
  header: {
    sort: { enabled: true },
    resize: { enabled: true },
  },
  fields,
  items,
});`;function ca(){let e=j();return(0,m.jsxs)(`article`,{children:[(0,m.jsx)(F,{eyebrow:e({en:`Guide`,ko:`가이드`}),title:e({en:`Basic Grid`,ko:`기본 그리드`}),description:e({en:`A grid is created from GridOptions.fields + GridOptions.items. Everything else layers on top of that.`,ko:`그리드는 GridOptions.fields + GridOptions.items로 만들어집니다. 나머지 기능은 모두 그 위에 얹히는 옵션들입니다.`})}),(0,m.jsx)(P,{options:{height:320,aside:{lineNumber:{enabled:!0}},header:{sort:{enabled:!0},resize:{enabled:!0}},fields:xr,items:Tr},height:320}),(0,m.jsx)(`h2`,{className:`mb-3 mt-6 text-lg font-semibold`,children:e({en:`Code`,ko:`코드`})}),(0,m.jsx)(N,{code:L,lang:`ts`}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`Grid-level layout options`,ko:`그리드 레벨 레이아웃 옵션`})}),(0,m.jsxs)(`ul`,{className:`list-disc space-y-2 pl-5 text-[var(--fg)]`,children:[(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`height`}),` / `,(0,m.jsx)(`code`,{children:`width`}),` —`,` `,e({en:`pixel number or 'auto'.`,ko:`px 숫자 또는 'auto'.`})]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`theme`}),` —`,` `,e({en:`optional. When omitted the grid follows the page: set data-daracl-theme="light|dark" on <html> (or any ancestor) and every grid switches with it; without the attribute it is 'light'. Pass 'light' or 'dark' to pin one grid, or change it at runtime with grid.setTheme().`,ko:`선택 값입니다. 생략하면 페이지를 따라갑니다. <html>(또는 상위 요소)에 data-daracl-theme="light|dark" 속성을 넣으면 모든 그리드가 함께 바뀌고, 속성이 없으면 'light'입니다. 특정 그리드만 고정하려면 'light' 또는 'dark'를 지정하거나 런타임에 grid.setTheme()로 바꿀 수 있습니다.`})]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`style`}),` —`,` `,e({en:`a body style preset (default, striped, borderless, rows, cells, stripedRows, stripedCells), changeable with grid.setStyle().`,ko:`body 스타일 프리셋(default, striped, borderless, rows, cells, stripedRows, stripedCells)이며, grid.setStyle()로 바꿀 수 있습니다.`})]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`aside.lineNumber`}),` —`,` `,e({en:`the row-number column on the left. See `,ko:`왼쪽에 표시되는 행 번호 컬럼입니다. 자세히 보기: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/aside-options`,children:`AsideOptions`}),`.`]})]}),(0,m.jsxs)(`p`,{className:`mt-6 text-[var(--fg-muted)]`,children:[e({en:`Full list of top-level options: see `,ko:`전체 최상위 옵션 목록: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/grid-options`,children:`GridOptions`}),`.`]})]})}var la=[{name:`name`,label:`Employee`,width:260,rowspan:2},{label:`Contact`,colspan:2,children:[{name:`email`,label:`Email`,width:180},{name:`phone`,label:`Phone`,width:130}]}],ua=Tr,da=`fields: [
  { name: 'name', label: 'Employee', width: 260, rowspan: 2 },
  {
    label: 'Contact',
    colspan: 2,
    children: [
      { name: 'email', label: 'Email', width: 180 },
      { name: 'phone', label: 'Phone', width: 130 },
    ],
  },
],`;function fa(){let e=j();return(0,m.jsxs)(`article`,{children:[(0,m.jsx)(F,{eyebrow:e({en:`Guide`,ko:`가이드`}),title:e({en:`Columns`,ko:`컬럼`}),description:e({en:`Each entry in GridOptions.fields is a FieldItem: it controls width, alignment, rendering and, via children, multi-row grouped headers.`,ko:`GridOptions.fields의 각 항목은 FieldItem이며, 너비/정렬/렌더링과 children을 통한 다단(그룹) 헤더를 제어합니다.`})}),(0,m.jsx)(`h2`,{className:`mb-3 mt-6 text-lg font-semibold`,children:e({en:`Common properties`,ko:`공통 속성`})}),(0,m.jsxs)(`ul`,{className:`list-disc space-y-2 pl-5 text-[var(--fg)]`,children:[(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`name`}),` / `,(0,m.jsx)(`code`,{children:`label`}),` — `,e({en:`data key and header text.`,ko:`데이터 키와 헤더 텍스트입니다.`})]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`width`}),`, `,(0,m.jsx)(`code`,{children:`align`}),` (`,e({en:`'left' | 'center' | 'right'`,ko:`'left' | 'center' | 'right'`}),`), `,(0,m.jsx)(`code`,{children:`hidden`}),`.`]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`whiteSpace`}),` (`,`'pre' | 'wrap' | 'line' | 'normal'`,`) —`,` `,e({en:`controls line wrapping, e.g. multi-line labels with '\\n'.`,ko:`줄바꿈 동작을 제어합니다. 예: '\\n'이 포함된 여러 줄 라벨.`})]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`renderer`}),` / `,(0,m.jsx)(`code`,{children:`editRenderer`}),` —`,` `,e({en:`how the cell is displayed and edited. See `,ko:`셀을 어떻게 표시하고 편집할지입니다. 자세히 보기: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/renderer-info`,children:`RendererInfo`}),`.`]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`cellClassName`}),` —`,` `,e({en:`a static class or (value, rowInfo) => string callback.`,ko:`정적 클래스 또는 (value, rowInfo) => string 콜백입니다.`})]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`tooltip`}),` / `,(0,m.jsx)(`code`,{children:`headerHelp`}),` —`,` `,e({en:`per-column tooltip and header help content.`,ko:`컬럼별 툴팁과 헤더 도움말 내용입니다.`})]})]}),(0,m.jsxs)(`p`,{className:`mt-3 text-sm text-[var(--fg-muted)]`,children:[e({en:`Full property list: `,ko:`전체 속성 목록: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/field-item`,children:`GridField (FieldItem)`}),`.`]}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`Grouped (multi-row) headers`,ko:`그룹(다단) 헤더`})}),(0,m.jsx)(`p`,{className:`mb-3 text-sm text-[var(--fg-muted)]`,children:e({en:`Give a field children instead of a name to create a header group; use colspan/rowspan to control how the group and its siblings span rows.`,ko:`name 대신 children을 주면 헤더 그룹이 만들어집니다. colspan/rowspan으로 그룹과 형제 컬럼이 몇 행을 차지할지 제어합니다.`})}),(0,m.jsx)(P,{options:{height:200,fields:la,items:ua},height:200}),(0,m.jsx)(`div`,{className:`mt-3`,children:(0,m.jsx)(N,{code:da,lang:`ts`})})]})}var pa=`contextMenu: {
  enabledHeader: false,
  items: [
    { key: 'copy', label: 'Copy', hotkey: 'Ctrl+C' },
    { divider: true },
    { key: 'delete', label: 'Delete row' },
  ],
  beforeActivate: (info) => {
    // adjust items / cancel opening
  },
  disableItem: (info) => {
    // return which item keys should be disabled
  },
  callback: (item) => {
    if (item.key === 'delete') {
      // ...
    }
  },
}`;function ma(){let e=j();return(0,m.jsxs)(`article`,{children:[(0,m.jsx)(F,{eyebrow:e({en:`Guide`,ko:`가이드`}),title:e({en:`Context Menu`,ko:`컨텍스트 메뉴`}),description:e({en:`GridOptions.contextMenu adds a right-click menu on the body (and optionally the header).`,ko:`GridOptions.contextMenu는 본문(및 선택적으로 헤더)에 우클릭 메뉴를 추가합니다.`})}),(0,m.jsx)(`p`,{className:`mb-3 text-sm text-[var(--fg-muted)]`,children:e({en:`Right-click a row below to try it.`,ko:`아래 행을 우클릭해서 확인해 보세요.`})}),(0,m.jsx)(P,{options:{height:240,fields:xr,items:Tr.slice(0,5),contextMenu:{enabledHeader:!1,items:[{key:`copy`,label:`Copy`,hotkey:`Ctrl+C`},{divider:!0},{key:`delete`,label:`Delete row`}],callback:()=>void 0,beforeActivate:()=>void 0,disableItem:()=>void 0}},height:240}),(0,m.jsx)(`h2`,{className:`mb-3 mt-6 text-lg font-semibold`,children:e({en:`Code`,ko:`코드`})}),(0,m.jsx)(N,{code:pa,lang:`ts`}),(0,m.jsxs)(`p`,{className:`mt-6 text-[var(--fg-muted)]`,children:[e({en:`Full reference: `,ko:`전체 레퍼런스: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/context-menu-options`,children:`ContextMenuOptions`}),`. `,e({en:`Update the header label at runtime with `,ko:`런타임에 헤더 라벨을 바꾸려면 `}),(0,m.jsx)(`code`,{children:`grid.changeContextMenuHeader(label)`}),e({en:`.`,ko:`를 사용하세요.`})]})]})}var ha=`// read
grid.getItems();
grid.getItemById(rowId);
grid.getItemsByIds([id1, id2]);
grid.getItemsByIndexs([0, 2]);
grid.getChangedItems(); // only created/updated/deleted rows

// write
grid.setItems(newItems);
grid.clearItems();
grid.addItems(items, { rowId, position: 'before' | 'after' | 'inside' });
grid.createItem(item, { rowId, position: 'after' });
grid.removeItems([id1, id2]);`;function ga(){let e=j();return(0,m.jsxs)(`article`,{children:[(0,m.jsx)(F,{eyebrow:e({en:`Guide`,ko:`가이드`}),title:e({en:`Data`,ko:`데이터`}),description:e({en:`GridOptions.items is a plain array of row objects. rowIdField and deleteMode control how the grid identifies and tracks changes to rows.`,ko:`GridOptions.items는 행 객체의 일반 배열입니다. rowIdField와 deleteMode는 그리드가 행을 식별하고 변경 사항을 추적하는 방식을 제어합니다.`})}),(0,m.jsx)(P,{options:{height:260,fields:xr,items:Tr.slice(0,5)},height:260}),(0,m.jsx)(`h2`,{className:`mb-3 mt-6 text-lg font-semibold`,children:e({en:`Reading and writing data`,ko:`데이터 읽기/쓰기`})}),(0,m.jsx)(N,{code:ha,lang:`ts`}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`Row identity and change tracking`,ko:`행 식별과 변경 추적`})}),(0,m.jsxs)(`ul`,{className:`list-disc space-y-2 pl-5 text-[var(--fg)]`,children:[(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`rowIdField`}),` (GridOptions) —`,` `,e({en:`the field that uniquely identifies each row, used by id-based methods (getItemById, selectRowById, addItems position).`,ko:`각 행을 고유하게 식별하는 필드이며, id 기반 메소드(getItemById, selectRowById, addItems의 position)에서 사용됩니다.`})]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`deleteMode`}),` —`,` `,e({en:`'hard' removes rows immediately; 'soft' flags them as deleted instead, so getChangedItems() can still report them.`,ko:`'hard'는 행을 즉시 제거하고, 'soft'는 삭제 표시만 남겨서 getChangedItems()가 계속 확인할 수 있게 합니다.`})]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`aside.modifyInfo`}),` —`,` `,e({en:`an optional column showing each row's create/update/delete state.`,ko:`각 행의 생성/수정/삭제 상태를 보여주는 선택적 컬럼입니다.`})]})]}),(0,m.jsxs)(`p`,{className:`mt-6 text-[var(--fg-muted)]`,children:[e({en:`Full option list: see `,ko:`전체 옵션 목록: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/grid-options`,children:`GridOptions`}),` `,`· `,e({en:`Full method list: `,ko:`전체 메소드 목록: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/grid-instance`,children:`DaraGrid (instance API)`}),`.`]})]})}var _a=[{name:`name`,label:`Name`,width:140},{name:`age`,label:`Age`,width:80,editRenderer:{type:`number`}},{name:`department`,label:`Department`,width:160,renderer:{type:`dropdown`},editRenderer:{type:`dropdown`,listItem:{list:[`Platform`,`Design`,`Product`]}}},{name:`active`,label:`Active`,width:90,renderer:{type:`switch`},editRenderer:{type:`switch`}}],va=[{name:`John Carter`,age:34,department:`Platform`,active:!0},{name:`Emma Wilson`,age:29,department:`Design`,active:!0}],ya=`const grid = DaraGrid.create(el, {
  editable: true,
  fields: [
    { name: 'name', label: 'Name' },
    { name: 'age', label: 'Age', editRenderer: { type: 'number' } },
    {
      name: 'department',
      label: 'Department',
      renderer: { type: 'dropdown' },
      editRenderer: { type: 'dropdown', listItem: { list: ['Platform', 'Design', 'Product'] } },
    },
    { name: 'active', label: 'Active', renderer: { type: 'switch' }, editRenderer: { type: 'switch' } },
  ],
  items,
});`;function ba(){let e=j();return(0,m.jsxs)(`article`,{children:[(0,m.jsx)(F,{eyebrow:e({en:`Guide`,ko:`가이드`}),title:e({en:`Editing`,ko:`편집`}),description:e({en:`GridOptions.editable turns on inline editing grid-wide; each field's editRenderer decides how that column is edited.`,ko:`GridOptions.editable는 그리드 전체에서 인라인 편집을 켭니다. 각 필드의 editRenderer가 해당 컬럼을 어떻게 편집할지 결정합니다.`})}),(0,m.jsx)(P,{options:{height:200,editable:!0,selectionMode:`cell`,fields:_a,items:va},height:200}),(0,m.jsx)(`h2`,{className:`mb-3 mt-6 text-lg font-semibold`,children:e({en:`Code`,ko:`코드`})}),(0,m.jsx)(N,{code:ya,lang:`ts`}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`Validation`,ko:`유효성 검증`})}),(0,m.jsxs)(`p`,{className:`text-[var(--fg)]`,children:[(0,m.jsx)(`code`,{children:`field.editRenderer`}),` `,e({en:`also accepts validation-related properties: required, regexpType ('email' | 'url' | 'alpha' | 'alpha-num'), rule (min/max length, min/max value), different / identical (cross-field comparison), and a custom validator callback.`,ko:`다음과 같은 유효성 검증 관련 속성도 받습니다: required, regexpType('email' | 'url' | 'alpha' | 'alpha-num'), rule(최소/최대 길이, 최소/최대 값), different/identical(다른 필드와 비교), 그리고 커스텀 validator 콜백.`})]}),(0,m.jsxs)(`p`,{className:`mt-6 text-[var(--fg-muted)]`,children:[e({en:`Full renderer reference: `,ko:`전체 렌더러 레퍼런스: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/renderer-info`,children:`RendererInfo`}),` `,`· `,e({en:`try it live in the `,ko:`아래에서 직접 체험해 보세요: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/examples/editing`,children:e({en:`Editing example`,ko:`편집 예제`})}),`.`]})]})}var xa=[{title:{en:`Body`,ko:`본문(Body)`},items:[{name:`body.cellClick`,en:`Called on cell click.`,ko:`셀 클릭 시 호출됩니다.`,href:`/api/body-options`},{name:`body.cellDblClick`,en:`Called on cell double-click.`,ko:`셀 더블클릭 시 호출됩니다.`,href:`/api/body-options`},{name:`body.keyNavHandler`,en:`Custom keyboard-navigation handler.`,ko:`커스텀 키보드 탐색 핸들러입니다.`,href:`/api/body-options`},{name:`body.pasteBefore / pasteAfter`,en:`Called before/after a clipboard paste is applied.`,ko:`클립보드 붙여넣기가 적용되기 전/후에 호출됩니다.`,href:`/api/body-options`},{name:`body.row.dblClick`,en:`Row double-click.`,ko:`행 더블클릭입니다.`,href:`/api/body-options`}]},{title:{en:`Row Move`,ko:`행 이동`},items:[{name:`body.rowMove.dragStart`,en:`Drag begins; can cancel it.`,ko:`드래그가 시작될 때이며 취소할 수 있습니다.`,href:`/api/row-move-options`},{name:`body.rowMove.dragOver`,en:`Drag hovers a drop target; can disallow it.`,ko:`드래그가 드롭 대상 위를 지날 때이며 금지할 수 있습니다.`,href:`/api/row-move-options`},{name:`body.rowMove.drop`,en:`Drop occurs; can cancel it.`,ko:`드롭이 발생할 때이며 취소할 수 있습니다.`,href:`/api/row-move-options`},{name:`body.rowMove.dragEnd`,en:`Drag finished (always called).`,ko:`드래그가 끝났을 때(항상 호출됨)입니다.`,href:`/api/row-move-options`},{name:`body.rowMove.draggable`,en:`Per-row: whether it can be dragged at all.`,ko:`행별로 드래그 가능 여부를 결정합니다.`,href:`/api/row-move-options`}]},{title:{en:`Header`,ko:`헤더`},items:[{name:`header.help.click`,en:`Header help button clicked.`,ko:`헤더 도움말 버튼 클릭 시입니다.`,href:`/api/header-options`},{name:`header.drag.dropCallback`,en:`Header column drop; can cancel it.`,ko:`헤더 컬럼 드롭 시이며 취소할 수 있습니다.`,href:`/api/header-options`},{name:`header.resize.update`,en:`Fired when a column resize finishes.`,ko:`컬럼 리사이즈가 끝났을 때 발생합니다.`,href:`/api/header-resize`}]},{title:{en:`Aside`,ko:`보조 컬럼(Aside)`},items:[{name:`aside.rowCheckbox.click`,en:`Row checkbox clicked; can prevent the check.`,ko:`행 체크박스 클릭 시이며 체크를 막을 수 있습니다.`,href:`/api/aside-options`}]},{title:{en:`Toolbar`,ko:`툴바`},items:[{name:`toolbar item.change`,en:`A toolbar item's value changed.`,ko:`툴바 아이템 값이 변경되었을 때입니다.`,href:`/api/toolbar-options`},{name:`toolbar item.click`,en:`A toolbar button-like item was clicked.`,ko:`버튼류 툴바 아이템이 클릭되었을 때입니다.`,href:`/api/toolbar-options`},{name:`toolbar item.search`,en:`A toolbar search item was triggered.`,ko:`툴바 검색 아이템이 실행되었을 때입니다.`,href:`/api/toolbar-options`}]},{title:{en:`Footer & Scroll`,ko:`푸터 & 스크롤`},items:[{name:`footer.paging.callback`,en:`Current page changed.`,ko:`현재 페이지가 바뀌었을 때입니다.`,href:`/api/footer-options`},{name:`scroll.vertical.onUpdate`,en:`Vertical scroll position changed.`,ko:`세로 스크롤 위치가 바뀌었을 때입니다.`,href:`/api/scroll-options`},{name:`scroll.horizontal.onUpdate`,en:`Horizontal scroll position changed.`,ko:`가로 스크롤 위치가 바뀌었을 때입니다.`,href:`/api/scroll-options`}]},{title:{en:`Context Menu`,ko:`컨텍스트 메뉴`},items:[{name:`contextMenu.beforeActivate`,en:`Before the menu opens.`,ko:`메뉴가 열리기 전입니다.`,href:`/api/context-menu-options`},{name:`contextMenu.disableItem`,en:`Decide which items are disabled.`,ko:`어떤 아이템을 비활성화할지 결정합니다.`,href:`/api/context-menu-options`},{name:`contextMenu.callback`,en:`A menu item was selected.`,ko:`메뉴 아이템이 선택되었을 때입니다.`,href:`/api/context-menu-options`}]}];function Sa(){let e=j(),{lang:t}=rr();return(0,m.jsxs)(`article`,{children:[(0,m.jsx)(F,{eyebrow:e({en:`Guide`,ko:`가이드`}),title:e({en:`Events`,ko:`이벤트`}),description:e({en:`Dara Grid does not have a pub/sub event API — there is no grid.on(event, handler) method.`,ko:`Dara Grid에는 pub/sub 방식의 이벤트 API가 없습니다 — grid.on(event, handler) 같은 메소드는 존재하지 않습니다.`})}),(0,m.jsx)(`div`,{className:`mt-6 space-y-8`,children:xa.map(n=>(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`h2`,{className:`mb-3 text-lg font-semibold`,children:t===`ko`?n.title.ko:n.title.en}),(0,m.jsx)(`div`,{className:`divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]`,children:n.items.map(n=>(0,m.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 px-4 py-2.5`,children:[(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`code`,{className:`text-[13px] font-semibold text-[var(--fg)]`,children:n.name}),(0,m.jsx)(`p`,{className:`text-sm text-[var(--fg-muted)]`,children:t===`ko`?n.ko:n.en})]}),(0,m.jsx)(M,{to:n.href,className:`shrink-0 text-xs text-[var(--brand)] hover:underline`,children:e({en:`Reference →`,ko:`레퍼런스 →`})})]},n.name))})]},n.title.en))})]})}var Ca=`search: {
  enabled: true,
  mode: 'simple',       // 'simple' | 'full'
  hideNonMatched: false,
  useRememberValue: true,
}`;function wa(){let e=j();return(0,m.jsxs)(`article`,{children:[(0,m.jsx)(F,{eyebrow:e({en:`Guide`,ko:`가이드`}),title:e({en:`Filtering`,ko:`검색/필터`}),description:e({en:`Dara Grid's row-narrowing feature is its search panel, configured via GridOptions.search.`,ko:`Dara Grid에서 행을 줄여 보여주는 기능은 검색 패널이며, GridOptions.search로 설정합니다.`})}),(0,m.jsx)(P,{options:{height:260,search:{enabled:!0,mode:`simple`},fields:xr,items:Tr.slice(0,6)},height:260}),(0,m.jsx)(`h2`,{className:`mb-3 mt-6 text-lg font-semibold`,children:e({en:`Code`,ko:`코드`})}),(0,m.jsx)(N,{code:Ca,lang:`ts`}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`Options`,ko:`옵션`})}),(0,m.jsxs)(`ul`,{className:`list-disc space-y-2 pl-5 text-[var(--fg)]`,children:[(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`mode`}),` —`,` `,e({en:`'simple' for a compact bar, 'full' for an expanded panel.`,ko:`'simple'은 간단한 바, 'full'은 확장된 패널입니다.`})]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`hideNonMatched`}),` —`,` `,e({en:`hide non-matching rows instead of just highlighting matches.`,ko:`일치 항목만 강조하는 대신, 일치하지 않는 행을 아예 숨깁니다.`})]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`enabledColumnFix`}),` — `,e({en:`restrict the search to a fixed set of columns.`,ko:`검색 대상을 고정된 컬럼 집합으로 제한합니다.`})]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`useRememberValue`}),` —`,` `,e({en:`persist the last search field/keyword in local storage.`,ko:`마지막 검색 필드/검색어를 로컬 스토리지에 저장합니다.`})]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`grid.search(text, opts)`}),` — `,e({en:`run a search programmatically.`,ko:`프로그래밍 방식으로 검색을 실행합니다.`})]})]}),(0,m.jsxs)(`p`,{className:`mt-6 text-[var(--fg-muted)]`,children:[e({en:`Full reference: `,ko:`전체 레퍼런스: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/search-options`,children:`SearchOptions`}),`.`]})]})}var Ta=[{name:`name`,label:`Name`,width:150},{name:`salary`,label:`Salary`,width:120,align:`right`,displayFormat:{type:`number`,format:`0,0`}}],Ea=[{name:`John Carter`,salary:82e3},{name:`Emma Wilson`,salary:71e3},{name:`Michael Lee`,salary:98e3}];function Da(){let e=j();return(0,m.jsxs)(`article`,{children:[(0,m.jsx)(F,{eyebrow:e({en:`Guide`,ko:`가이드`}),title:e({en:`Footer`,ko:`푸터`}),description:e({en:`FooterOptions renders a bottom bar combining a paging indicator and a selection summary.`,ko:`FooterOptions는 페이징 표시자와 선택 요약을 함께 보여주는 하단 바를 렌더링합니다.`})}),(0,m.jsx)(`h2`,{className:`mb-3 mt-6 text-lg font-semibold`,children:e({en:`Enable / disable`,ko:`켜기 / 끄기`})}),(0,m.jsxs)(`p`,{className:`mb-3 text-sm text-[var(--fg-muted)]`,children:[(0,m.jsx)(`code`,{children:`footer.enabled`}),` `,e({en:`turns the whole bar on; it is false by default.`,ko:`전체 바를 켭니다. 기본값은 false입니다.`})]}),(0,m.jsx)(N,{lang:`ts`,code:`footer: { enabled: true, height: 35 }`}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`Paging`,ko:`페이징`})}),(0,m.jsxs)(`p`,{className:`mb-3 text-sm text-[var(--fg-muted)]`,children:[(0,m.jsx)(`code`,{children:`footer.paging`}),` `,e({en:`shows the current page range. format supports {{start}}, {{end}}, {{total}} placeholders.`,ko:`는 현재 페이지 범위를 보여줍니다. format은 {{start}}, {{end}}, {{total}} 플레이스홀더를 지원합니다.`})]}),(0,m.jsx)(N,{lang:`ts`,code:`footer: {
  enabled: true,
  paging: { enabled: true, position: 'center', format: '{{start}} - {{end}} of {{total}}' },
}`}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`Selection & selection summary`,ko:`선택 & 선택 요약`})}),(0,m.jsxs)(`p`,{className:`mb-3 text-sm text-[var(--fg-muted)]`,children:[(0,m.jsx)(`code`,{children:`footer.selection`}),` `,e({en:`shows selection info. Its default format uses {{count}}, {{avg}}, {{min}}, {{max}}, {{sum}} — the numeric ones only make sense when the selection covers numeric columns, which showSummary toggles.`,ko:`은 선택 정보를 보여줍니다. 기본 format은 {{count}}, {{avg}}, {{min}}, {{max}}, {{sum}}을 사용하며, 숫자 관련 값들은 선택 영역이 숫자 컬럼을 포함할 때만 의미가 있고, showSummary로 토글합니다.`})]}),(0,m.jsx)(P,{options:{height:220,selectionMode:`multiCell`,fields:Ta,items:Ea,footer:{enabled:!0,paging:{enabled:!1},selection:{position:`left`,format:`Count : {{count}} {{if(enabledSummary)}} Sum : {{sum}}{{/if}}`,showSummary:!0}}},height:220}),(0,m.jsx)(`div`,{className:`mt-3`,children:(0,m.jsx)(N,{lang:`ts`,code:`footer: {
  enabled: true,
  selection: {
    position: 'left',
    format: 'Count : {{count}} {{if(enabledSummary)}} Sum : {{sum}}{{/if}}',
    showSummary: true,
  },
}`})}),(0,m.jsxs)(`p`,{className:`mt-6 text-[var(--fg-muted)]`,children:[e({en:`Full reference: `,ko:`전체 레퍼런스: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/footer-options`,children:`FooterOptions`}),` `,`· `,e({en:`try it live: `,ko:`직접 체험하기: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/examples/footer`,children:e({en:`Footer example`,ko:`푸터 예제`})}),`.`]})]})}var Oa=[{name:`id`,label:`ID`,width:60,align:`center`},{name:`name`,label:`Name`,width:160}],ka=Tr,Aa=`const grid = DaraGrid.create(el, {
  fields,
  items, // full data set — paging slices it client-side
  paging: { pageSize: 6, page: 1 },
  footer: {
    enabled: true,
    paging: {
      enabled: true,
      position: 'center',
      format: '{{start}} - {{end}} of {{total}}',
    },
  },
});`;function ja(){let e=j();return(0,m.jsxs)(`article`,{children:[(0,m.jsx)(F,{eyebrow:e({en:`Guide`,ko:`가이드`}),title:e({en:`Paging`,ko:`페이징`}),description:e({en:`GridOptions.paging holds the client-side paging state (PagingParam); footer.paging renders the page indicator.`,ko:`GridOptions.paging는 클라이언트 사이드 페이징 상태(PagingParam)를 담고, footer.paging은 페이지 표시자를 렌더링합니다.`})}),(0,m.jsx)(P,{options:{height:260,fields:Oa,items:ka,paging:{pageSize:6,page:1},footer:{enabled:!0,paging:{enabled:!0,position:`center`,format:`{{start}} - {{end}} of {{total}}`}}},height:260}),(0,m.jsx)(`h2`,{className:`mb-3 mt-6 text-lg font-semibold`,children:e({en:`Code`,ko:`코드`})}),(0,m.jsx)(N,{code:Aa,lang:`ts`}),(0,m.jsxs)(`p`,{className:`mt-6 text-[var(--fg-muted)]`,children:[e({en:`Full reference: `,ko:`전체 레퍼런스: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/paging-param`,children:`PagingParam`}),` `,e({en:`and `,ko:`및 `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/footer-options`,children:`FooterOptions`}),` `,`· `,e({en:`try it live: `,ko:`직접 체험하기: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/examples/paging`,children:e({en:`Paging example`,ko:`페이징 예제`})}),`.`]})]})}var Ma=[{name:`name`,label:`Name`,width:160},{name:`department`,label:`Department`,width:160}],Na=[{name:`John Carter`,department:`Platform`},{name:`Emma Wilson`,department:`Design`},{name:`Michael Lee`,department:`Platform`},{name:`Sophia Park`,department:`Product`}],Pa=`body: {
  rowMove: {
    enabled: true,
    dragHandle: 'name',      // drag starts only from the "name" cell
    draggable: (rowData, rowIndex) => true,
    allowChangeParent: false, // tree mode: allow dropping under a different parent
    dragStart: ({ moveItems }) => {
      // return false to cancel the drag
    },
    dragOver: ({ moveItems, dropItemIdx, position }) => {
      // position: 'before' | 'after' | 'inside'
      // return false to forbid dropping here
    },
    drop: ({ moveItems, dropItemIdx, position }) => {
      // return false to cancel the drop
    },
    dragEnd: ({ moveItems, dropItemIdx, position }) => {
      // always called once the drag finishes
    },
  },
},`;function Fa(){let e=j();return(0,m.jsxs)(`article`,{children:[(0,m.jsx)(F,{eyebrow:e({en:`Guide`,ko:`가이드`}),title:e({en:`Row Move`,ko:`행 이동`}),description:e({en:`body.rowMove (RowMoveOptions) enables drag & drop row reordering, with callbacks at each stage of the drag.`,ko:`body.rowMove(RowMoveOptions)는 드래그 앤 드롭 행 재정렬을 활성화하며, 드래그의 각 단계마다 콜백을 제공합니다.`})}),(0,m.jsx)(P,{options:{height:240,selectionMode:`row`,fields:Ma,items:Na,body:{rowMove:{enabled:!0,dragHandle:`name`}}},height:240}),(0,m.jsx)(`h2`,{className:`mb-3 mt-6 text-lg font-semibold`,children:e({en:`Code`,ko:`코드`})}),(0,m.jsx)(N,{code:Pa,lang:`ts`}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`Callback parameters`,ko:`콜백 파라미터`})}),(0,m.jsxs)(`p`,{className:`text-[var(--fg)]`,children:[(0,m.jsx)(`code`,{children:`dragStart`}),` `,e({en:`receives { moveItems } — the rows being dragged. dragOver, drop and dragEnd receive a RowMoveEventParams: moveItems (rows being moved), dropItemIdx (row index under the pointer / drop target), and position ('before' | 'after' | 'inside'). Returning false from dragStart, dragOver or drop cancels that stage.`,ko:`는 { moveItems }(드래그 중인 행들)를 받습니다. dragOver, drop, dragEnd는 RowMoveEventParams를 받습니다: moveItems(이동 중인 행), dropItemIdx(포인터/드롭 대상 아래의 행 인덱스), position('before' | 'after' | 'inside'). dragStart, dragOver, drop에서 false를 반환하면 해당 단계가 취소됩니다.`})]}),(0,m.jsxs)(`p`,{className:`mt-6 text-[var(--fg-muted)]`,children:[e({en:`Full reference: `,ko:`전체 레퍼런스: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/row-move-options`,children:`RowMoveOptions`}),` `,`· `,e({en:`try it live: `,ko:`직접 체험하기: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/examples/row-move`,children:e({en:`Row Move example`,ko:`행 이동 예제`})}),`.`]})]})}var Ia=`grid.getSelection();       // selection data (+ numeric summary if requested)
grid.getSelectedRows();    // selected row objects
grid.getSelectedRowIds();  // selected row ids`;function La(){let e=j();return(0,m.jsxs)(`article`,{children:[(0,m.jsx)(F,{eyebrow:e({en:`Guide`,ko:`가이드`}),title:e({en:`Selection`,ko:`선택`}),description:e({en:`GridOptions.selectionMode controls how users select cells or rows: 'none' | 'row' | 'multiRow' | 'cell' | 'multiCell'.`,ko:`GridOptions.selectionMode는 사용자가 셀/행을 어떻게 선택할지 제어합니다: 'none' | 'row' | 'multiRow' | 'cell' | 'multiCell'.`})}),(0,m.jsx)(P,{options:{height:260,selectionMode:`multiRow`,aside:{rowCheckbox:{enabled:!0}},fields:xr,items:Tr.slice(0,6)},height:260}),(0,m.jsx)(`h2`,{className:`mb-3 mt-6 text-lg font-semibold`,children:e({en:`Reading the selection`,ko:`선택 정보 읽기`})}),(0,m.jsx)(N,{code:Ia,lang:`ts`}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`Row checkboxes`,ko:`행 체크박스`})}),(0,m.jsxs)(`p`,{className:`text-[var(--fg)]`,children:[(0,m.jsx)(`code`,{children:`aside.rowCheckbox`}),` `,e({en:`adds an independent checkbox column. checkOnRowSelect keeps it in sync with row selection, and allowMultiSelect controls whether multiple rows can be checked. See `,ko:`는 행 선택과는 별개인 체크박스 컬럼을 추가합니다. checkOnRowSelect는 이를 행 선택과 동기화하고, allowMultiSelect는 여러 행을 동시에 체크할 수 있는지를 제어합니다. 자세히 보기: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/aside-options`,children:`AsideOptions`}),`.`]}),(0,m.jsxs)(`p`,{className:`mt-6 text-[var(--fg-muted)]`,children:[e({en:`Try every mode interactively in the `,ko:`아래에서 모든 모드를 직접 눌러보며 확인해 보세요: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/examples/selection`,children:e({en:`Selection example`,ko:`선택 예제`})}),e({en:`. Full reference: `,ko:`. 전체 레퍼런스: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/grid-options#selectionMode`,children:`GridOptions.selectionMode`}),`.`]})]})}var Ra=[{name:`name`,label:`Name`,width:160,sort:!0},{name:`age`,label:`Age`,width:90,sort:!0}],za=[{name:`John Carter`,age:34},{name:`Emma Wilson`,age:29},{name:`Michael Lee`,age:41},{name:`Sophia Park`,age:37}],Ba=`fields: [
  { name: 'name', label: 'Name', sort: true },
  { name: 'age', label: 'Age', sort: true },
],
header: {
  sort: { enabled: true, nullsLast: true },
},`;function Va(){let e=j();return(0,m.jsxs)(`article`,{children:[(0,m.jsx)(F,{eyebrow:e({en:`Guide`,ko:`가이드`}),title:e({en:`Sorting`,ko:`정렬`}),description:e({en:`Mark a column sortable with field.sort: true; header.sort configures the sort behavior grid-wide.`,ko:`컬럼에 field.sort: true를 설정하면 정렬 가능해집니다. header.sort는 그리드 전체의 정렬 동작을 설정합니다.`})}),(0,m.jsx)(P,{options:{height:220,header:{sort:{enabled:!0}},fields:Ra,items:za},height:220}),(0,m.jsx)(`h2`,{className:`mb-3 mt-6 text-lg font-semibold`,children:e({en:`Code`,ko:`코드`})}),(0,m.jsx)(N,{code:Ba,lang:`ts`}),(0,m.jsxs)(`ul`,{className:`mt-6 list-disc space-y-2 pl-5 text-[var(--fg)]`,children:[(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`header.sort.enabled`}),` —`,` `,e({en:`turns sortable-header behavior on grid-wide (per-column control is field.sort). Note: because of how the header renders (confirmed from src/view/main/header/Header.ts), this is effectively an OR with field.sort, not an AND — setting it to false does not hide the sort icon for a column that has field.sort: true. To fully disable sorting on a column, set that column’s sort to false too.`,ko:`그리드 전체에서 정렬 가능한 헤더 동작을 켭니다(컬럼별 제어는 field.sort). 참고로 헤더 렌더링 방식(src/view/main/header/Header.ts에서 확인) 때문에 이 값은 field.sort와 AND가 아니라 사실상 OR로 동작합니다 — false로 꺼도 field.sort: true인 컬럼의 정렬 아이콘은 사라지지 않습니다. 특정 컬럼의 정렬을 완전히 끄려면 그 컬럼의 sort도 false로 설정해야 합니다.`})]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`header.sort.nullsLast`}),` —`,` `,e({en:`keeps null/undefined values at the end regardless of direction.`,ko:`방향과 무관하게 null/undefined 값을 항상 마지막에 유지합니다.`})]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`header.sort.customSorting`}),` —`,` `,e({en:`a custom comparator to replace the built-in sort.`,ko:`내장 정렬을 대체하는 커스텀 비교 함수입니다.`})]})]}),(0,m.jsxs)(`p`,{className:`mt-6 text-[var(--fg-muted)]`,children:[e({en:`Full reference: `,ko:`전체 레퍼런스: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/sort-option`,children:`SortOption`}),` `,`· `,e({en:`try it live: `,ko:`직접 체험하기: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/examples/sorting`,children:e({en:`Sorting example`,ko:`정렬 예제`})}),`.`]})]})}var Ha=`toolbar: {
  enabled: true,
  height: 40,
  defaultValues: { department: '' },
  items: [
    [
      {
        position: 'left',
        children: [
          {
            label: 'Department',
            name: 'department',
            width: 160,
            renderer: { type: 'dropdown', listItem: { includeAllOption: true, list: departments } },
            change: (info) => console.log(info.value),
          },
        ],
      },
      {
        position: 'right',
        children: [
          { renderer: { type: 'button', icon: 'refresh' }, label: 'Refresh', click: () => grid.setItems(items) },
        ],
      },
    ],
  ],
}`;function Ua(){let e=j();return(0,m.jsxs)(`article`,{children:[(0,m.jsx)(F,{eyebrow:e({en:`Guide`,ko:`가이드`}),title:e({en:`Toolbar`,ko:`툴바`}),description:e({en:`ToolbarOptions.items lays out one or more rows of left/right item groups above the grid.`,ko:`ToolbarOptions.items는 그리드 위에 좌/우 아이템 그룹으로 이루어진 하나 이상의 행을 배치합니다.`})}),(0,m.jsx)(P,{options:{height:240,fields:xr,items:Tr.slice(0,5),toolbar:{enabled:!0,height:44,items:[[{position:`left`,children:[{label:`Department`,name:`department`,width:160,renderer:{type:`dropdown`,listItem:{includeAllOption:!0,list:[`Platform`,`Design`,`Product`,`Quality`]}}}]},{position:`right`,children:[{renderer:{type:`button`},label:`Refresh`}]}]]}},height:240}),(0,m.jsx)(`h2`,{className:`mb-3 mt-6 text-lg font-semibold`,children:e({en:`Code`,ko:`코드`})}),(0,m.jsx)(N,{code:Ha,lang:`ts`}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`Item types`,ko:`아이템 종류`})}),(0,m.jsxs)(`p`,{className:`text-[var(--fg)]`,children:[(0,m.jsx)(`code`,{children:`ToolbarFieldItem.renderer`}),` `,e({en:`selects the control: text, number, dropdown, choice, date, switch, search, html, link, hidden, button, or custom.`,ko:`가 컨트롤 종류를 결정합니다: text, number, dropdown, choice, date, switch, search, html, link, hidden, button, custom.`})]}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`Reading and setting values`,ko:`값 읽기 / 설정하기`})}),(0,m.jsxs)(`p`,{className:`text-[var(--fg)]`,children:[(0,m.jsx)(`code`,{children:`grid.getToolbarValues()`}),` `,e({en:`reads the current values (keyed by each item's name); grid.setToolbarValues(values) writes them back. item.condition.visible / disabled can be a callback evaluated against { field, values } to show/hide or enable/disable an item dynamically.`,ko:`는 각 아이템의 name을 키로 하는 현재 값을 읽고, grid.setToolbarValues(values)는 값을 다시 씁니다. item.condition.visible / disabled는 { field, values }를 기준으로 평가되는 콜백으로 지정해 아이템을 동적으로 표시/숨김하거나 활성/비활성화할 수 있습니다.`})]}),(0,m.jsxs)(`p`,{className:`mt-6 text-[var(--fg-muted)]`,children:[e({en:`Full reference: `,ko:`전체 레퍼런스: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/toolbar-options`,children:`ToolbarOptions`}),` `,`· `,e({en:`try it live: `,ko:`직접 체험하기: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/examples/toolbar`,children:e({en:`Toolbar example`,ko:`툴바 예제`})}),`.`]})]})}var Wa=[{name:`name`,label:`Name`,width:220,renderer:{type:`tree`}},{name:`type`,label:`Type`,width:90},{name:`size`,label:`Size`,width:90,align:`right`}],Ga=kr;function Ka(){let e=j();return(0,m.jsxs)(`article`,{children:[(0,m.jsx)(F,{eyebrow:e({en:`Guide`,ko:`가이드`}),title:e({en:`Tree Grid`,ko:`트리 그리드`}),description:e({en:`Set GridOptions.tree to switch the grid into hierarchical mode. Data can be flat rows or already-nested children arrays.`,ko:`GridOptions.tree를 설정하면 그리드가 계층형 모드로 전환됩니다. 데이터는 평면 행이거나 이미 중첩된 children 배열일 수 있습니다.`})}),(0,m.jsx)(P,{options:{height:320,selectionMode:`row`,tree:{idField:`id`,parentIdField:`parentId`,isFlatData:!0,expandDepth:1,defaultExpandedIds:[`1-1`]},fields:Wa,items:Or},height:320}),(0,m.jsx)(`h2`,{className:`mb-3 mt-6 text-lg font-semibold`,children:e({en:`Flat data`,ko:`평면 데이터`})}),(0,m.jsx)(`p`,{className:`mb-3 text-sm text-[var(--fg-muted)]`,children:e({en:`Set isFlatData: true and the grid builds the hierarchy from idField / parentIdField on each row (as used in the preview above).`,ko:`isFlatData: true로 설정하면 그리드가 각 행의 idField / parentIdField를 기준으로 계층 구조를 만들어 줍니다(위 미리보기에서 사용한 방식).`})}),(0,m.jsx)(N,{lang:`ts`,code:`tree: {
  idField: 'id',
  parentIdField: 'parentId',
  isFlatData: true,
  expandDepth: 1,
  defaultExpandedIds: ['1-1'],
},
fields: [{ name: 'name', label: 'Name', renderer: { type: 'tree' } }, /* ... */],
items: [
  { id: '1', parentId: null, name: 'src', type: 'folder' },
  { id: '1-1', parentId: '1', name: 'components', type: 'folder' },
  { id: '1-1-1', parentId: '1-1', name: 'Button.tsx', type: 'file' },
],`}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`Nested (tree) data`,ko:`중첩(트리) 데이터`})}),(0,m.jsx)(`p`,{className:`mb-3 text-sm text-[var(--fg-muted)]`,children:e({en:`Without isFlatData, rows already contain their children in childrenField (default 'children').`,ko:`isFlatData를 쓰지 않으면, 행이 이미 childrenField(기본값 'children')에 자식을 담고 있는 구조입니다.`})}),(0,m.jsx)(P,{options:{height:200,tree:{idField:`id`,parentIdField:`parentId`},fields:Wa,items:Ga},height:200}),(0,m.jsx)(`div`,{className:`mt-3`,children:(0,m.jsx)(N,{lang:`ts`,code:`tree: { idField: 'id', parentIdField: 'parentId' }, // childrenField defaults to 'children'
items: [
  { id: '1', name: 'src', type: 'folder', children: [
    { id: '1-1', name: 'Button.tsx', type: 'file', size: '2.1kb' },
  ] },
  { id: '2', name: 'package.json', type: 'file', size: '1.8kb' },
],`})}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`All TreeOptions`,ko:`전체 TreeOptions`})}),(0,m.jsxs)(`ul`,{className:`list-disc space-y-2 pl-5 text-[var(--fg)]`,children:[(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`idField`}),` / `,(0,m.jsx)(`code`,{children:`parentIdField`}),` —`,` `,e({en:`the row-identity and parent-reference fields.`,ko:`행 식별 필드와 부모 참조 필드입니다.`})]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`childrenField`}),` —`,` `,e({en:`where nested children live (default 'children').`,ko:`중첩된 자식이 담기는 위치입니다(기본값 'children').`})]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`expandDepth`}),` — `,e({en:`depth auto-expanded on first render.`,ko:`처음 렌더링될 때 자동으로 펼쳐지는 깊이입니다.`})]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`defaultExpandedIds`}),` —`,` `,e({en:`specific row ids expanded initially (takes precedence over expandDepth).`,ko:`초기에 펼칠 특정 행 id들이며, expandDepth보다 우선합니다.`})]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`treeNodeIconClass`}),` — `,e({en:`returns a CSS class per node based on its state.`,ko:`노드 상태에 따라 노드별 CSS 클래스를 반환합니다.`})]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`grid.expandAll()`}),` / `,(0,m.jsx)(`code`,{children:`grid.collapseAll()`}),` —`,` `,e({en:`expand or collapse every node.`,ko:`모든 노드를 펼치거나 접습니다.`})]})]}),(0,m.jsxs)(`p`,{className:`mt-6 text-[var(--fg-muted)]`,children:[e({en:`Full reference: `,ko:`전체 레퍼런스: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/tree-options`,children:`TreeOptions`}),` `,`· `,e({en:`try it live: `,ko:`직접 체험하기: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/examples/tree`,children:e({en:`Tree example`,ko:`트리 예제`})}),`.`]})]})}var qa=[{title:{en:`Data`,ko:`데이터`},items:[{en:`List (flat) data`,ko:`목록형(평면) 데이터`},{en:`Tree data (nested or flat + idField/parentIdField)`,ko:`트리 데이터(중첩 구조 또는 idField/parentIdField를 사용한 평면 구조)`},{en:`Add / remove rows with create/update/delete state tracking`,ko:`생성/수정/삭제 상태를 추적하는 행 추가/삭제`}]},{title:{en:`Columns & Rendering`,ko:`컬럼 & 렌더링`},items:[{en:`Multi-row (grouped) headers via colspan/rowspan`,ko:`colspan/rowspan을 이용한 다단(그룹) 헤더`},{en:`Left/right fixed columns`,ko:`좌/우 고정 컬럼`},{en:`View renderers: text, number, password, dropdown, bar, button, html, image, link, sparkline, sparklineBar, tree, custom`,ko:`보기 렌더러: text, number, password, dropdown, bar, button, html, image, link, sparkline, sparklineBar, tree, custom`},{en:`Edit renderers: text, number, password, textarea, dropdown, checkbox, switch, range, date, custom`,ko:`편집 렌더러: text, number, password, textarea, dropdown, checkbox, switch, range, date, custom`}]},{title:{en:`Interaction`,ko:`상호작용`},items:[{en:`Row / cell selection — single or multi`,ko:`행/셀 선택 — 단일 또는 다중`},{en:`Inline cell/row editing with validation rules`,ko:`유효성 검증 규칙을 갖춘 인라인 셀/행 편집`},{en:`Header sort, column resize`,ko:`헤더 정렬, 컬럼 리사이즈`},{en:`Row drag & drop reordering (and tree re-parenting)`,ko:`행 드래그 앤 드롭 재정렬(및 트리 재부모화)`},{en:`Right-click context menu`,ko:`우클릭 컨텍스트 메뉴`},{en:`Copy / paste`,ko:`복사/붙여넣기`}]},{title:{en:`Layout`,ko:`레이아웃`},items:[{en:`Search / filter panel (simple or full mode)`,ko:`검색/필터 패널(simple 또는 full 모드)`},{en:`Client-side paging with footer page indicator`,ko:`푸터 페이지 표시자를 갖춘 클라이언트 사이드 페이징`},{en:`Summary row(s) with sum / average / count expressions`,ko:`sum/average/count 연산을 지원하는 요약 행`},{en:`Configurable toolbar`,ko:`자유롭게 구성 가능한 툴바`}]},{title:{en:`Theming`,ko:`테마`},items:[{en:`Light / dark themes ('light' | 'dark')`,ko:`라이트/다크 테마('light' | 'dark')`},{en:`Body style presets — default, striped, borderless, rows, cells, stripedRows, stripedCells`,ko:`body 스타일 프리셋 — default, striped, borderless, rows, cells, stripedRows, stripedCells`}]}];function Ja(){let e=j(),{lang:t}=rr();return(0,m.jsxs)(`article`,{children:[(0,m.jsx)(F,{eyebrow:e({en:`Introduction`,ko:`소개`}),title:e({en:`Features`,ko:`기능`}),description:e({en:`Everything below is backed by an option or method that exists in the current @daracl/grid source — nothing here is aspirational.`,ko:`아래 내용은 모두 현재 @daracl/grid 소스에 실제로 존재하는 옵션이나 메소드를 근거로 합니다 — 희망 사항은 없습니다.`})}),(0,m.jsx)(`div`,{className:`space-y-8`,children:qa.map(e=>(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`h2`,{className:`mb-3 text-lg font-semibold`,children:t===`ko`?e.title.ko:e.title.en}),(0,m.jsx)(`ul`,{className:`list-disc space-y-1.5 pl-5 text-[var(--fg)]`,children:e.items.map(e=>(0,m.jsx)(`li`,{children:t===`ko`?e.ko:e.en},e.en))})]},e.title.en))})]})}function Ya(){let e=j();return(0,m.jsxs)(`article`,{children:[(0,m.jsx)(F,{eyebrow:e({en:`Introduction`,ko:`소개`}),title:e({en:`Installation`,ko:`설치`}),description:e({en:`Install @daracl/grid with your package manager of choice, or load it via a script tag.`,ko:`원하는 패키지 매니저로 @daracl/grid를 설치하거나, script 태그로 바로 불러올 수 있습니다.`})}),(0,m.jsx)(`h2`,{className:`mb-3 mt-6 text-lg font-semibold`,children:e({en:`Package manager`,ko:`패키지 매니저`})}),(0,m.jsx)(N,{lang:`bash`,code:`yarn add @daracl/grid
# or
npm install @daracl/grid`}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`ESM / bundler usage`,ko:`ESM / 번들러 사용`})}),(0,m.jsx)(`p`,{className:`mb-3 text-sm text-[var(--fg-muted)]`,children:e({en:`Import DaraGrid and its stylesheet, then call DaraGrid.create() against a container element.`,ko:`DaraGrid와 스타일시트를 import한 다음, 컨테이너 엘리먼트를 대상으로 DaraGrid.create()를 호출합니다.`})}),(0,m.jsx)(N,{lang:`ts`,code:`import { DaraGrid } from '@daracl/grid';
import type { GridOptions } from '@daracl/grid';
import '@daracl/grid/style/daracl.grid.css';

const grid = DaraGrid.create(document.getElementById('grid')!, {
  fields: [{ name: 'name', label: 'Name' }],
  items: [{ name: 'John' }],
} as GridOptions);`}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`UMD / script tag`,ko:`UMD / script 태그`})}),(0,m.jsx)(`p`,{className:`mb-3 text-sm text-[var(--fg-muted)]`,children:e({en:`Without a bundler, load the UMD build and stylesheet directly; the library registers itself as window.Daracl.grid.`,ko:`번들러 없이 UMD 빌드와 스타일시트를 직접 로드할 수 있습니다. 라이브러리는 window.Daracl.grid로 자기 자신을 등록합니다.`})}),(0,m.jsx)(N,{lang:`html`,code:`<link rel="stylesheet" href="./node_modules/@daracl/grid/style/daracl.grid.min.css" />
<script src="./node_modules/@daracl/grid/dist/daracl.grid.min.umd.js"><\/script>
<script>
  const grid = Daracl.grid.create(document.getElementById('grid'), {
    fields: [{ name: 'name', label: 'Name' }],
    items: [{ name: 'John' }],
  });
<\/script>`}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`Importing the UMD build directly`,ko:`UMD 빌드를 직접 import하기`})}),(0,m.jsx)(`p`,{className:`mb-3 text-sm text-[var(--fg-muted)]`,children:e({en:`If your bundler resolves @daracl/grid/umd (mapped to dist/daracl.grid.umd.js) and you import it instead of using a plain <script> tag, import it for its side effect only — it registers window.Daracl.grid, the same global the script-tag version uses.`,ko:`번들러가 @daracl/grid/umd(dist/daracl.grid.umd.js에 매핑됨)를 해석해서 <script> 태그 대신 import로 불러온다면, side effect 목적으로만 import하세요 — window.Daracl.grid를 등록하는데, script 태그 버전과 동일한 전역 객체입니다.`})}),(0,m.jsx)(N,{lang:`js`,code:`import '@daracl/grid/umd';
import '@daracl/grid/style/daracl.grid.css';

// Registers window.Daracl.grid as a side effect — see the note below.
const grid = window.Daracl.grid.create(document.getElementById('grid'), {
  fields: [{ name: 'name', label: 'Name' }],
  items: [{ name: 'John' }],
});`}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`CDN`,ko:`CDN`})}),(0,m.jsx)(`p`,{className:`mb-3 text-sm text-[var(--fg-muted)]`,children:e({en:`No install step at all: load the published package straight from a CDN.`,ko:`설치 과정 없이, 배포된 패키지를 CDN에서 바로 불러올 수도 있습니다.`})}),(0,m.jsx)(N,{lang:`html`,filename:`jsDelivr`,code:`<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@daracl/grid/style/daracl.grid.min.css" />
<script src="https://cdn.jsdelivr.net/npm/@daracl/grid/dist/daracl.grid.min.umd.js"><\/script>
<script>
  const grid = Daracl.grid.create(document.getElementById('grid'), {
    fields: [{ name: 'name', label: 'Name' }],
    items: [{ name: 'John' }],
  });
<\/script>`}),(0,m.jsx)(`p`,{className:`mb-3 mt-4 text-sm text-[var(--fg-muted)]`,children:e({en:`Alternative: unpkg`,ko:`대안: unpkg`})}),(0,m.jsx)(N,{lang:`html`,filename:`unpkg`,code:`<link rel="stylesheet" href="https://unpkg.com/@daracl/grid/style/daracl.grid.min.css" />
<script src="https://unpkg.com/@daracl/grid/dist/daracl.grid.min.umd.js"><\/script>`}),(0,m.jsx)(`p`,{className:`mt-4 text-sm text-[var(--fg-muted)]`,children:e({en:`Both URLs above resolve to the latest published version. Pin an exact version for production use, e.g. .../@daracl/grid@0.0.7/....`,ko:`위 URL은 모두 최신 배포 버전으로 연결됩니다. 운영 환경에서는 .../@daracl/grid@0.0.7/... 처럼 정확한 버전을 고정하는 것을 권장합니다.`})}),(0,m.jsx)(`p`,{className:`mt-8 text-[var(--fg-muted)]`,children:e({en:`Next: build your first grid in the Quick Start guide.`,ko:`다음: 빠른 시작 가이드에서 첫 그리드를 만들어 보세요.`})})]})}function Xa(){let e=j();return(0,m.jsxs)(`article`,{className:`prose-doc`,children:[(0,m.jsx)(F,{eyebrow:e({en:`Introduction`,ko:`소개`}),title:e({en:`Overview`,ko:`개요`}),description:e({en:`Dara Grid (@daracl/grid) is a framework-agnostic, dependency-free TypeScript data grid library.`,ko:`Dara Grid(@daracl/grid)는 프레임워크에 종속되지 않는, 의존성 없는 TypeScript 데이터 그리드 라이브러리입니다.`})}),(0,m.jsx)(`p`,{className:`leading-relaxed text-[var(--fg)]`,children:e({en:`Dara Grid renders a data grid from two inputs: a list of column definitions (fields) and a list of row data (items). It has no runtime dependency on React, Vue or any other framework, so it can be dropped into any web project — a plain script tag, a bundler-based app, or wrapped as a component inside whatever framework you use.`,ko:`Dara Grid는 컬럼 정의 목록(fields)과 행 데이터 목록(items)이라는 두 가지 입력만으로 데이터 그리드를 렌더링합니다. React, Vue 등 어떤 프레임워크에도 런타임 의존성이 없어서, 순수 스크립트 태그부터 번들러 기반 앱, 사용 중인 프레임워크의 컴포넌트로 감싸는 형태까지 어떤 웹 프로젝트에도 바로 넣을 수 있습니다.`})}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`Core concepts`,ko:`핵심 개념`})}),(0,m.jsxs)(`ul`,{className:`list-disc space-y-2 pl-5 text-[var(--fg)]`,children:[(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`strong`,{children:`GridOptions`}),` `,e({en:`— the single object passed to DaraGrid.create(element, options) that configures everything: columns, data, selection, editing, paging, toolbar, and more. See `,ko:`— DaraGrid.create(element, options)에 전달하는 단 하나의 객체로, 컬럼·데이터·선택·편집·페이징·툴바 등 모든 것을 설정합니다. 자세히 보기: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/grid-options`,children:`GridOptions`}),`.`]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`strong`,{children:e({en:`Fields`,ko:`필드`})}),` `,e({en:`— each column is a FieldItem with a name (matching a property on your row objects) and a label. See `,ko:`— 각 컬럼은 행 객체의 속성과 매칭되는 name과 표시용 label을 가진 FieldItem입니다. 자세히 보기: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/field-item`,children:`GridField`}),`.`]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`strong`,{children:e({en:`Renderers`,ko:`렌더러`})}),` `,e({en:`— each field can use a different view renderer (how it displays) and edit renderer (how it's edited), e.g. text, number, dropdown, switch, date.`,ko:`— 각 필드는 서로 다른 보기 렌더러(어떻게 보여줄지)와 편집 렌더러(어떻게 편집할지)를 사용할 수 있습니다. 예: text, number, dropdown, switch, date.`})]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`strong`,{children:e({en:`List vs. Tree`,ko:`목록형 vs. 트리형`})}),` `,e({en:`— the grid renders flat row data by default. Setting GridOptions.tree switches it to hierarchical tree mode using the same fields/renderers.`,ko:`— 그리드는 기본적으로 평면 행 데이터를 렌더링합니다. GridOptions.tree를 설정하면 동일한 fields/렌더러를 그대로 사용하면서 계층형 트리 모드로 전환됩니다.`})]})]}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`Instance API`,ko:`인스턴스 API`})}),(0,m.jsxs)(`p`,{className:`leading-relaxed text-[var(--fg)]`,children:[e({en:`DaraGrid.create() returns an instance you keep a reference to for the lifetime of the grid — grid.setItems(), grid.getSelectedRows(), grid.setTheme(), grid.destroy(), and more. See `,ko:`DaraGrid.create()는 그리드가 존재하는 동안 계속 참조해서 쓰는 인스턴스를 반환합니다 — grid.setItems(), grid.getSelectedRows(), grid.setTheme(), grid.destroy() 등을 제공합니다. 자세히 보기: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/grid-instance`,children:`DaraGrid (instance API)`}),`.`]}),(0,m.jsxs)(`p`,{className:`mt-8 text-[var(--fg-muted)]`,children:[e({en:`Ready to try it? Continue to `,ko:`바로 시작해 볼까요? `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/introduction/installation`,children:e({en:`Installation`,ko:`설치`})}),` `,e({en:`or jump straight to the `,ko:`로 이동하거나, 바로 `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/introduction/quick-start`,children:e({en:`Quick Start`,ko:`빠른 시작`})}),e({en:`.`,ko:`으로 이동하세요.`})]})]})}var Za=`import { DaraGrid } from '@daracl/grid';
import '@daracl/grid/style/daracl.grid.css';

const grid = DaraGrid.create(document.getElementById('grid')!, {
  fields: [
    { name: 'id', label: 'ID' },
    { name: 'name', label: 'Name' },
    { name: 'age', label: 'Age' },
  ],
  items: [
    { id: 1, name: 'John', age: 20 },
    { id: 2, name: 'Jane', age: 25 },
  ],
});`,Qa=`const grid = Daracl.grid.create(document.getElementById('grid'), {
  fields: [
    { name: 'id', label: 'ID' },
    { name: 'name', label: 'Name' },
    { name: 'age', label: 'Age' },
  ],
  items: [
    { id: 1, name: 'John', age: 20 },
    { id: 2, name: 'Jane', age: 25 },
  ],
});`;function $a(){let e=j();return(0,m.jsxs)(`article`,{children:[(0,m.jsx)(F,{eyebrow:e({en:`Introduction`,ko:`소개`}),title:e({en:`Quick Start`,ko:`빠른 시작`}),description:e({en:`A grid needs just two things: fields (columns) and items (rows).`,ko:`그리드에는 딱 두 가지만 있으면 됩니다: fields(컬럼)와 items(행).`})}),(0,m.jsx)(P,{options:{height:220,fields:Er,items:Dr},height:220}),(0,m.jsx)(`h2`,{className:`mb-3 mt-6 text-lg font-semibold`,children:e({en:`The code`,ko:`코드`})}),(0,m.jsx)($i,{ts:Za,js:Qa}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`What's happening`,ko:`무슨 일이 일어나는지`})}),(0,m.jsxs)(`ul`,{className:`list-disc space-y-2 pl-5 text-[var(--fg)]`,children:[(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`fields`}),` `,e({en:`is an array of column definitions. Each needs a name matching a property on your row objects, and a label shown in the header. See `,ko:`는 컬럼 정의 배열입니다. 각 항목은 행 객체의 속성과 매칭되는 name과, 헤더에 표시되는 label이 필요합니다. 자세히 보기: `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/field-item`,children:`GridField`}),`.`]}),(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`items`}),` `,e({en:`is your row data — a plain array of objects.`,ko:`는 행 데이터로, 일반 객체 배열입니다.`})]}),(0,m.jsxs)(`li`,{children:[e({en:`Everything else (selection, editing, sorting, paging, …) is opt-in via additional `,ko:`선택, 편집, 정렬, 페이징 등 나머지 모든 기능은 추가 `}),(0,m.jsx)(M,{className:`text-[var(--brand)] hover:underline`,to:`/api/grid-options`,children:`GridOptions`}),` `,e({en:`properties.`,ko:`속성으로 선택적으로 켤 수 있습니다.`})]})]}),(0,m.jsx)(`h2`,{className:`mb-3 mt-8 text-lg font-semibold`,children:e({en:`Next steps`,ko:`다음 단계`})}),(0,m.jsxs)(`div`,{className:`grid grid-cols-1 gap-3 sm:grid-cols-2`,children:[(0,m.jsxs)(M,{to:`/guide/columns`,className:`rounded-lg border border-[var(--border)] p-4 hover:bg-[var(--bg-subtle)]`,children:[(0,m.jsx)(`div`,{className:`font-medium`,children:e({en:`Configure columns →`,ko:`컬럼 설정하기 →`})}),(0,m.jsx)(`div`,{className:`text-sm text-[var(--fg-muted)]`,children:e({en:`Width, alignment, renderers, grouped headers.`,ko:`너비, 정렬, 렌더러, 그룹 헤더.`})})]}),(0,m.jsxs)(M,{to:`/guide/selection`,className:`rounded-lg border border-[var(--border)] p-4 hover:bg-[var(--bg-subtle)]`,children:[(0,m.jsx)(`div`,{className:`font-medium`,children:e({en:`Add selection →`,ko:`선택 기능 추가하기 →`})}),(0,m.jsx)(`div`,{className:`text-sm text-[var(--fg-muted)]`,children:`row, cell, multiRow, multiCell, none.`})]}),(0,m.jsxs)(M,{to:`/guide/editing`,className:`rounded-lg border border-[var(--border)] p-4 hover:bg-[var(--bg-subtle)]`,children:[(0,m.jsx)(`div`,{className:`font-medium`,children:e({en:`Enable editing →`,ko:`편집 기능 켜기 →`})}),(0,m.jsx)(`div`,{className:`text-sm text-[var(--fg-muted)]`,children:e({en:`Inline cell editing with validation.`,ko:`유효성 검증을 갖춘 인라인 셀 편집.`})})]}),(0,m.jsxs)(M,{to:`/examples/basic`,className:`rounded-lg border border-[var(--border)] p-4 hover:bg-[var(--bg-subtle)]`,children:[(0,m.jsx)(`div`,{className:`font-medium`,children:e({en:`Browse examples →`,ko:`예제 둘러보기 →`})}),(0,m.jsx)(`div`,{className:`text-sm text-[var(--fg-muted)]`,children:e({en:`Live, copyable examples for every feature.`,ko:`모든 기능에 대한 실시간, 복사 가능한 예제.`})})]})]})]})}function eo(){let{slug:e}=Dt();return(0,m.jsx)(oa,{},e)}var to=(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(k,{index:!0,element:(0,m.jsx)(Gi,{})}),(0,m.jsx)(k,{path:`introduction/overview`,element:(0,m.jsx)(Xa,{})}),(0,m.jsx)(k,{path:`introduction/features`,element:(0,m.jsx)(Ja,{})}),(0,m.jsx)(k,{path:`introduction/installation`,element:(0,m.jsx)(Ya,{})}),(0,m.jsx)(k,{path:`introduction/quick-start`,element:(0,m.jsx)($a,{})}),(0,m.jsx)(k,{path:`guide/basic-grid`,element:(0,m.jsx)(ca,{})}),(0,m.jsx)(k,{path:`guide/columns`,element:(0,m.jsx)(fa,{})}),(0,m.jsx)(k,{path:`guide/data`,element:(0,m.jsx)(ga,{})}),(0,m.jsx)(k,{path:`guide/selection`,element:(0,m.jsx)(La,{})}),(0,m.jsx)(k,{path:`guide/editing`,element:(0,m.jsx)(ba,{})}),(0,m.jsx)(k,{path:`guide/sorting`,element:(0,m.jsx)(Va,{})}),(0,m.jsx)(k,{path:`guide/filtering`,element:(0,m.jsx)(wa,{})}),(0,m.jsx)(k,{path:`guide/paging`,element:(0,m.jsx)(ja,{})}),(0,m.jsx)(k,{path:`guide/footer`,element:(0,m.jsx)(Da,{})}),(0,m.jsx)(k,{path:`guide/toolbar`,element:(0,m.jsx)(Ua,{})}),(0,m.jsx)(k,{path:`guide/tree-grid`,element:(0,m.jsx)(Ka,{})}),(0,m.jsx)(k,{path:`guide/row-move`,element:(0,m.jsx)(Fa,{})}),(0,m.jsx)(k,{path:`guide/context-menu`,element:(0,m.jsx)(ma,{})}),(0,m.jsx)(k,{path:`guide/events`,element:(0,m.jsx)(Sa,{})}),(0,m.jsx)(k,{path:`api/:slug`,element:(0,m.jsx)(Qi,{})}),(0,m.jsx)(k,{path:`examples`,element:(0,m.jsx)(I,{})}),(0,m.jsx)(k,{path:`examples/:slug`,element:(0,m.jsx)(eo,{})}),(0,m.jsx)(k,{path:`*`,element:(0,m.jsx)(Ki,{})})]});function no(){return(0,m.jsxs)(Qt,{children:[(0,m.jsx)(k,{element:(0,m.jsx)(vi,{}),children:to}),Xn.filter(e=>e.code!==`en`).map(e=>(0,m.jsx)(k,{path:e.code,element:(0,m.jsx)(vi,{}),children:to},e.code))]})}document.querySelectorAll(`link[rel~="icon"]`).forEach(e=>e.setAttribute(`href`,e.href));var ro=document.getElementById(`root`),io=(0,m.jsx)(p.StrictMode,{children:(0,m.jsx)(sr,{children:(0,m.jsx)(In,{basename:cr(),children:(0,m.jsx)(y,{children:(0,m.jsx)(nr,{children:(0,m.jsx)(no,{})})})})})});ro.firstElementChild?(0,mr.hydrateRoot)(ro,io):(0,mr.createRoot)(ro).render(io);export{Di as t};