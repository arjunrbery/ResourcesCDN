// ==UserScript==
// @name        Charity Overlay
// @namespace   faction.place.ludwig
// @description The most widely used overlay system on r/place.
// @icon        https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/icon.png
// @icon64      https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/icon64.png
// @version     0.3.6
// @author      Mikarific, Nagol12344, Big Pickle, Iceman Free, arb_dev
// @updateURL   https://raw.githubusercontent.com/arjunrbery/ResourcesCDN/refs/heads/master/tampermonkey/Ludwigcharity.pinned.user.js
// @downloadURL https://raw.githubusercontent.com/arjunrbery/ResourcesCDN/refs/heads/master/tampermonkey/Ludwigcharity.pinned.user.js
// @match       https://fast.ludwig.gg/*
// @match       https://*.fast-preview.ludwig.gg/*
// @run-at      document-idle
// @connect     *
// @allFrames   true
// @license     MIT
// @require     https://cdn.jsdelivr.net/gh/greasemonkey/gm4-polyfill@a834d46afcc7d6f6297829876423f58bb14a0d97/gm4-polyfill.js#sha256=12a8efa809b3ddb2bce9237f7c1e56497774204f40db6521739bc335fc60aa3a
// @require     https://cdn.jsdelivr.net/npm/@violentmonkey/dom@2.2.1/dist/index.js#sha256=28eecfab6ea7c3f7c2a44e6c278a2342ce87d803dbd68d68c45cd9c65530e406
// @require     https://cdn.jsdelivr.net/npm/@violentmonkey/ui@0.7.9/dist/index.js#sha256=03d0d1de92a186d562d4ea2e4289f1532d4290914d872f9d461a6dfe002bcbfc
// @require     https://cdn.jsdelivr.net/npm/@violentmonkey/dom@2.2.1/dist/solid.js#sha256=cd9a7fb3cb97fb2644ea3c84d9b4244f197aa0faafc752ad993fae13ca41bed2
// @require     https://cdn.jsdelivr.net/npm/@violentmonkey/shortcut@1.5.0/dist/index.iife.js#sha256=0370751c2d82f0ba098fc6d7b0dba443a41dd9421dc741a59eedf0070b2b39f2
// @resource    mask-1-4 https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/masks/1-4.png
// @resource    mask-1-3 https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/masks/1-3.png
// @resource    mask-1-2 https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/masks/1-2.png
// @resource    mask-2-3 https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/masks/2-3.png
// @resource    mask-3-4 https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/masks/3-4.png
// @resource    settings https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/icons/settings.svg
// @resource    close https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/icons/close.svg
// @resource    back https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/icons/back.svg
// @resource    keyboard https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/icons/keyboard.svg
// @resource    version https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/version.png
// @resource    discord https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/icons/discord.svg
// @resource    github https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/icons/github.svg
// @resource    charity-logo https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/logo.png
// @resource    faction-pride https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/factions/pride.gif
// @resource    faction-osu https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/factions/osu.png
// @grant       GM.addValueChangeListener
// @grant       GM.deleteValue
// @grant       GM.getResourceUrl
// @grant       GM.getValue
// @grant       GM.registerMenuCommand
// @grant       GM.setValue
// @grant       GM.xmlHttpRequest
// @grant       GM_addStyle
// @grant       unsafeWindow
// ==/UserScript==

(function (solidJs, web, ui, shortcut) {
'use strict';

function _interopNamespaceDefault(e) {
var n = Object.create(null);
if (e) {
Object.keys(e).forEach(function (k) {
if (k !== 'default') {
var d = Object.getOwnPropertyDescriptor(e, k);
Object.defineProperty(n, k, d.get ? d : {
enumerable: true,
get: function () { return e[k]; }
});
}
});
}
n.default = e;
return Object.freeze(n);
}

var shortcut__namespace = /*#__PURE__*/_interopNamespaceDefault(shortcut);

var css_248z = "*,:after,:before{--un-rotate:0;--un-rotate-x:0;--un-rotate-y:0;--un-rotate-z:0;--un-scale-x:1;--un-scale-y:1;--un-scale-z:1;--un-skew-x:0;--un-skew-y:0;--un-translate-x:0;--un-translate-y:0;--un-translate-z:0;--un-pan-x: ;--un-pan-y: ;--un-pinch-zoom: ;--un-scroll-snap-strictness:proximity;--un-ordinal: ;--un-slashed-zero: ;--un-numeric-figure: ;--un-numeric-spacing: ;--un-numeric-fraction: ;--un-border-spacing-x:0;--un-border-spacing-y:0;--un-ring-offset-shadow:0 0 transparent;--un-ring-shadow:0 0 transparent;--un-shadow-inset: ;--un-shadow:0 0 transparent;--un-ring-inset: ;--un-ring-offset-width:0px;--un-ring-offset-color:#fff;--un-ring-width:0px;--un-ring-color:rgba(147,197,253,.5);--un-blur: ;--un-brightness: ;--un-contrast: ;--un-drop-shadow: ;--un-grayscale: ;--un-hue-rotate: ;--un-invert: ;--un-saturate: ;--un-sepia: ;--un-backdrop-blur: ;--un-backdrop-brightness: ;--un-backdrop-contrast: ;--un-backdrop-grayscale: ;--un-backdrop-hue-rotate: ;--un-backdrop-invert: ;--un-backdrop-opacity: ;--un-backdrop-saturate: ;--un-backdrop-sepia: }::backdrop{--un-rotate:0;--un-rotate-x:0;--un-rotate-y:0;--un-rotate-z:0;--un-scale-x:1;--un-scale-y:1;--un-scale-z:1;--un-skew-x:0;--un-skew-y:0;--un-translate-x:0;--un-translate-y:0;--un-translate-z:0;--un-pan-x: ;--un-pan-y: ;--un-pinch-zoom: ;--un-scroll-snap-strictness:proximity;--un-ordinal: ;--un-slashed-zero: ;--un-numeric-figure: ;--un-numeric-spacing: ;--un-numeric-fraction: ;--un-border-spacing-x:0;--un-border-spacing-y:0;--un-ring-offset-shadow:0 0 transparent;--un-ring-shadow:0 0 transparent;--un-shadow-inset: ;--un-shadow:0 0 transparent;--un-ring-inset: ;--un-ring-offset-width:0px;--un-ring-offset-color:#fff;--un-ring-width:0px;--un-ring-color:rgba(147,197,253,.5);--un-blur: ;--un-brightness: ;--un-contrast: ;--un-drop-shadow: ;--un-grayscale: ;--un-hue-rotate: ;--un-invert: ;--un-saturate: ;--un-sepia: ;--un-backdrop-blur: ;--un-backdrop-brightness: ;--un-backdrop-contrast: ;--un-backdrop-grayscale: ;--un-backdrop-hue-rotate: ;--un-backdrop-invert: ;--un-backdrop-opacity: ;--un-backdrop-saturate: ;--un-backdrop-sepia: }.charity-overlay-container{pointer-events:none!important;position:absolute!important;transform-origin:top left!important}.charity-overlay{height:100%!important;image-rendering:-moz-crisp-edges;image-rendering:-webkit-crisp-edges;image-rendering:pixelated;image-rendering:crisp-edges;pointer-events:none!important;width:100%!important}.charity-settings-icon{--un-shadow:8px 8px 0px 0px var(--un-shadow-color,rgba(0,0,0,.75))!important;--un-bg-opacity:1!important;--un-border-opacity:1!important;align-items:center!important;background-color:rgb(255 255 255/var(--un-bg-opacity))!important;border-color:rgb(0 0 0/var(--un-border-opacity))!important;border-style:solid!important;border-width:3px!important;box-shadow:var(--un-ring-offset-shadow),var(--un-ring-shadow),var(--un-shadow)!important;box-sizing:initial!important;display:flex!important;height:38px!important;justify-content:center!important;padding:0!important;position:relative!important;visibility:visible!important;width:38px!important}\n\n.charity-settings-icon:active,.charity-settings-icon:hover{--un-bg-opacity:1!important;background-color:rgb(255 255 255/var(--un-bg-opacity))!important}.charity-settings-icon:active{--un-scale-x:0.95!important;--un-scale-y:0.95!important;background-image:linear-gradient(rgba(0,0,0,.3) 0 0)!important;transform:translateX(var(--un-translate-x)) translateY(var(--un-translate-y)) translateZ(var(--un-translate-z)) rotate(var(--un-rotate)) rotateX(var(--un-rotate-x)) rotateY(var(--un-rotate-y)) rotate(var(--un-rotate-z)) skewX(var(--un-skew-x)) skewY(var(--un-skew-y)) scaleX(var(--un-scale-x)) scaleY(var(--un-scale-y)) scaleZ(var(--un-scale-z))!important}.charity-settings-icon:hover{background-image:linear-gradient(rgba(0,0,0,.2) 0 0)!important;cursor:pointer!important}.charity-settings-icon>img{margin:0!important;padding:8px!important;width:38px!important}.charity-panel{visibility:visible!important}.charity-panel-divider{--un-border-opacity:1!important;--un-border-top-opacity:var(--un-border-opacity)!important;border-top:3px solid rgb(0 0 0/var(--un-border-top-opacity))!important;height:0!important;margin:0!important;width:100%!important}.charity-outdated-panel,.charity-welcome-panel{--un-shadow:8px 8px 0px 0px var(--un-shadow-color,rgba(0,0,0,.75))!important;--un-bg-opacity:1!important;--un-text-opacity:1!important;--un-border-opacity:1!important;border-color:rgb(0 0 0/var(--un-border-opacity))!important;border-style:solid!important;border-width:3px!important;box-shadow:var(--un-ring-offset-shadow),var(--un-ring-shadow),var(--un-shadow)!important;box-sizing:initial!important;color:rgb(0 0 0/var(--un-text-opacity))!important;cursor:move!important;max-width:500px!important;padding:0!important;visibility:visible!important}.charity-outdated-panel,.charity-panel-changelog,.charity-welcome-panel{background-color:rgb(255 255 255/var(--un-bg-opacity))!important;display:flex!important;flex-direction:column!important}.charity-panel-changelog{--un-bg-opacity:1!important;align-items:center!important;justify-content:center!important;padding:21px!important;z-index:50!important}.charity-panel-changelog>h3{font-size:20px!important;margin:0!important;padding:0!important;z-index:10!important}.charity-panel-changelog>h3,.charity-panel-changelog>ul{--un-text-opacity:1!important;color:rgb(0 0 0/var(--un-text-opacity))!important;font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji!important;font-weight:600!important;line-height:24px!important}.charity-panel-changelog>ul{font-size:18px!important;margin:10px 0 0!important;width:100%!important}.charity-settings-panel{--un-bg-opacity:1!important;--un-text-opacity:1!important;--un-border-opacity:1!important;background-color:rgb(0 0 0/var(--un-bg-opacity))!important;border-color:rgb(0 0 0/var(--un-border-opacity))!important;border-style:solid!important;border-width:3px 0 3px 3px!important;box-sizing:border-box!important;color:rgb(0 0 0/var(--un-text-opacity))!important;display:flex!important;flex-direction:column!important;height:100%!important;overflow-y:auto!important;padding:0 3px 0 0!important;position:fixed!important;right:0!important;scrollbar-width:thin!important;top:0!important;visibility:visible!important;width:100%!important}\n\n@media (min-width:640px){.charity-settings-panel{width:400px!important}}.charity-settings-container{min-height:100%!important}.charity-panel-header,.charity-settings-container{--un-bg-opacity:1!important;background-color:rgb(255 255 255/var(--un-bg-opacity))!important;display:flex!important;flex-direction:column!important}.charity-panel-header{align-items:center!important;justify-content:center!important;padding:21px!important;position:sticky!important;top:0!important;z-index:50!important}.charity-panel-header>h2{--un-text-opacity:1!important;color:rgb(0 0 0/var(--un-text-opacity))!important;font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji!important;font-size:24px!important;font-weight:600!important;line-height:28px!important;margin:0!important;padding:0!important;z-index:10!important}.charity-panel-header:after{--un-gradient-from-position:0%!important;--un-gradient-from:transparent var(--un-gradient-from-position)!important;--un-gradient-to:hsla(0,0%,100%,0) var(--un-gradient-to-position)!important;--un-gradient-stops:var(--un-gradient-from),var(--un-gradient-to)!important;--un-gradient-to-position:100%!important;--un-gradient-to:rgb(255 255 255/var(--un-to-opacity,1)) var(--un-gradient-to-position)!important;--un-gradient-shape:to top!important;--un-gradient:var(--un-gradient-shape),var(--un-gradient-stops)!important;background-image:linear-gradient(var(--un-gradient))!important;content:\"\"!important;height:32px!important;opacity:0!important;pointer-events:none!important;position:absolute!important;top:100%!important;width:100%!important}.charity-panel-header.charity-panel-header-fade:after{opacity:1!important}.charity-panel-body{align-items:center!important;display:flex!important;flex-direction:column!important;flex-grow:1!important;padding-left:21px!important;padding-right:21px!important}.charity-panel-text{--un-text-opacity:1!important;color:rgb(0 0 0/var(--un-text-opacity))!important;font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji!important;font-size:14px!important;font-weight:600!important;line-height:20px!important;margin:10px 0 0!important}.charity-panel-body-setting-header{align-items:center!important;display:flex!important;gap:8px!important;justify-content:space-between!important;margin-top:5px!important;max-width:500px!important;padding:0!important;width:100%!important}.charity-panel-body-setting-header>h2{--un-text-opacity:1!important;font-size:18px!important;line-height:24px!important;margin-bottom:8px!important;margin-top:8px!important;white-space:nowrap!important}.charity-panel-body-setting-header>h2,.charity-setting-button{color:rgb(0 0 0/var(--un-text-opacity))!important;font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji!important;font-weight:600!important}.charity-setting-button{--un-bg-opacity:1!important;--un-text-opacity:1!important;--un-border-opacity:1!important;--un-shadow:0 0 var(--un-shadow-color,transparent)!important;align-items:center!important;background-color:rgb(212 215 217/var(--un-bg-opacity))!important;border-color:rgb(0 0 0/var(--un-border-opacity))!important;border-radius:0!important;border-style:solid!important;border-width:3px!important;box-shadow:var(--un-ring-offset-shadow),var(--un-ring-shadow),var(--un-shadow)!important;box-sizing:border-box!important;cursor:pointer!important;display:flex!important;font-size:14px!important;height:auto!important;line-height:20px!important;padding:9px 0 9px 13px!important;width:100%!important}\n\n.charity-setting-button:hover{background-image:linear-gradient(rgba(0,0,0,.2) 0 0)!important}.charity-setting-button:focus{outline:2px solid transparent!important;outline-offset:2px!important}\n\n.charity-setting-button:focus-visible{outline:2px solid transparent!important;outline-offset:2px!important}\n\n.charity-setting-button:hover{cursor:pointer!important}.charity-setting-button>img{height:20px!important;margin:0 8px 0 0!important;width:20px!important}.charity-setting-range{--un-shadow:0 0 var(--un-shadow-color,transparent)!important;--un-border-opacity:1!important;-webkit-appearance:none!important;appearance:none!important;border-color:rgb(0 0 0/var(--un-border-opacity))!important;border-radius:0!important;border-style:solid!important;border-width:3px!important;box-shadow:var(--un-ring-offset-shadow),var(--un-ring-shadow),var(--un-shadow)!important;box-sizing:border-box!important;cursor:pointer!important;height:32px!important;max-width:500px!important;overflow:hidden!important;padding:0!important;width:100%!important}\n\n.charity-setting-range:focus{outline:2px solid transparent!important;outline-offset:2px!important}.charity-setting-range::-webkit-slider-runnable-track{--un-bg-opacity:1!important;background-color:rgb(212 215 217/var(--un-bg-opacity))!important}.charity-setting-range::-webkit-slider-thumb{--un-shadow:-500px 0 0 500px var(--un-shadow-color,#ff4500)!important;--un-bg-opacity:1!important;--un-outline-color-opacity:1!important;-webkit-appearance:none!important;appearance:none!important;background-color:rgb(255 255 255/var(--un-bg-opacity))!important;border-radius:0!important;border-style:none!important;box-shadow:var(--un-ring-offset-shadow),var(--un-ring-shadow),var(--un-shadow)!important;box-sizing:border-box!important;height:32px!important;outline-color:rgb(0 0 0/var(--un-outline-color-opacity))!important;outline-style:solid!important;outline-width:3px!important;width:26px!important}.charity-setting-range::-moz-range-track{--un-bg-opacity:1!important;background-color:rgb(212 215 217/var(--un-bg-opacity))!important;height:32px!important}.charity-setting-range::-moz-range-thumb{--un-shadow:-500px 0 0 500px var(--un-shadow-color,#ff4500)!important;--un-bg-opacity:1!important;--un-outline-color-opacity:1!important;background-color:rgb(255 255 255/var(--un-bg-opacity))!important;border-radius:0!important;border-style:none!important;box-shadow:var(--un-ring-offset-shadow),var(--un-ring-shadow),var(--un-shadow)!important;box-sizing:border-box!important;height:32px!important;outline-color:rgb(0 0 0/var(--un-outline-color-opacity))!important;outline-style:solid!important;outline-width:3px!important;width:26px!important}.charity-setting-range::-ms-fill-lower{--un-bg-opacity:1!important;background-color:rgb(255 69 0/var(--un-bg-opacity))!important}.charity-setting-range::-ms-thumb{--un-bg-opacity:1!important;--un-outline-color-opacity:1!important;background-color:rgb(255 255 255/var(--un-bg-opacity))!important;border-radius:0!important;border-style:none!important;box-sizing:border-box!important;height:32px!important;outline-color:rgb(0 0 0/var(--un-outline-color-opacity))!important;outline-style:solid!important;outline-width:3px!important;width:26px!important}.charity-setting-range::-ms-ticks-after,.charity-setting-range::-ms-ticks-before{display:none!important}.charity-setting-range::-ms-track{--un-bg-opacity:1!important;background-color:rgb(212 215 217/var(--un-bg-opacity))!important;border-style:none!important;color:transparent!important;height:32px!important}.charity-setting-range::-ms-tooltip{display:none!important}.charity-setting-toggle{--un-shadow:inset -32px 0 0 3px #d4d7d9,inset 0 0 0 3px #d4d7d9!important;--un-bg-opacity:1!important;-webkit-appearance:none!important;appearance:none!important;background-color:rgb(0 0 0/var(--un-bg-opacity))!important;border:3px solid #000!important;border-radius:0!important;box-shadow:var(--un-ring-offset-shadow),var(--un-ring-shadow),var(--un-shadow)!important;box-sizing:border-box!important;cursor:pointer!important;height:32px!important;margin:0!important;transition-duration:.15s!important;transition-duration:.2s!important;transition-property:box-shadow!important;transition-timing-function:cubic-bezier(.4,0,.2,1)!important;transition-timing-function:cubic-bezier(0,0,.2,1)!important;width:64px!important}\n\n.charity-setting-toggle:focus{outline:2px solid transparent!important;outline-offset:2px!important}.charity-setting-toggle:checked{--un-shadow:inset 32px 0 0 3px #00cc78,inset 0 0 0 3px #00cc78!important}.charity-setting-keybind,.charity-setting-toggle:checked{box-shadow:var(--un-ring-offset-shadow),var(--un-ring-shadow),var(--un-shadow)!important}.charity-setting-keybind{--un-bg-opacity:1!important;--un-text-opacity:1!important;--un-border-opacity:1!important;--un-shadow:0 0 var(--un-shadow-color,transparent)!important;align-items:center!important;background-color:rgb(212 215 217/var(--un-bg-opacity))!important;border-color:rgb(0 0 0/var(--un-border-opacity))!important;border-radius:0!important;border-style:solid!important;border-width:3px!important;box-sizing:border-box!important;color:rgb(0 0 0/var(--un-text-opacity))!important;cursor:pointer!important;display:flex!important;font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji!important;font-size:14px!important;font-weight:600!important;height:auto!important;justify-content:center!important;line-height:20px!important;min-height:44px!important;min-width:44px!important;padding:9px 13px!important;width:auto!important}\n\n.charity-setting-keybind:hover{background-image:linear-gradient(rgba(0,0,0,.2) 0 0)!important}.charity-setting-keybind:focus{outline:2px solid transparent!important;outline-offset:2px!important}.charity-setting-keybind:hover{cursor:pointer!important}.charity-panel-back{--un-border-right-opacity:var(--un-border-opacity)!important;--un-border-opacity:1!important;--un-border-bottom-opacity:var(--un-border-opacity)!important;align-items:center!important;border-bottom:3px solid rgb(0 0 0/var(--un-border-bottom-opacity))!important;border-right:3px solid rgb(0 0 0/var(--un-border-right-opacity))!important;box-sizing:initial!important;cursor:pointer!important;display:flex!important;height:29px!important;justify-content:center!important;left:0!important;position:absolute!important;top:0!important;width:29px!important}.charity-panel-back>img{height:20px!important;margin:0!important;width:20px!important}.charity-panel-close{--un-border-left-opacity:var(--un-border-opacity)!important;--un-border-opacity:1!important;--un-border-bottom-opacity:var(--un-border-opacity)!important;align-items:center!important;border-bottom:3px solid rgb(0 0 0/var(--un-border-bottom-opacity))!important;border-left:3px solid rgb(0 0 0/var(--un-border-left-opacity))!important;box-sizing:initial!important;cursor:pointer!important;display:flex!important;height:29px!important;justify-content:center!important;position:absolute!important;right:0!important;top:0!important;width:29px!important}.charity-panel-close>img{height:20px!important;margin:0!important;width:20px!important}.charity-panel-footer{--un-bg-opacity:1!important;--un-border-opacity:1!important;--un-border-top-opacity:var(--un-border-opacity)!important;background-color:rgb(255 255 255/var(--un-bg-opacity))!important;border-top:3px solid rgb(0 0 0/var(--un-border-top-opacity))!important;bottom:0!important;box-sizing:border-box!important;left:0!important;position:sticky!important;width:100%!important}.charity-panel-footer-outdated{--un-bg-opacity:1!important;align-items:center!important;background-color:rgb(0 0 0/var(--un-bg-opacity))!important;display:flex!important;gap:3px!important}.charity-panel-footer-outdated>a,.charity-panel-footer-outdated>button{--un-text-opacity:1!important;--un-bg-opacity:1!important;background-color:rgb(255 255 255/var(--un-bg-opacity))!important;color:rgb(0 0 0/var(--un-text-opacity))!important;flex-grow:1!important;font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji!important;font-size:18px!important;font-weight:600!important;height:56px!important;line-height:24px!important;margin:0!important;padding:16px!important;text-align:center!important;text-decoration:none!important;vertical-align:bottom!important}\n\n.charity-panel-footer-outdated>a:hover,.charity-panel-footer-outdated>button:hover{--un-bg-opacity:1!important;background-color:rgb(255 255 255/var(--un-bg-opacity))!important;background-image:linear-gradient(rgba(0,0,0,.2) 0 0)!important;cursor:pointer!important}.charity-panel-footer-branding{--un-bg-opacity:1!important;--un-border-opacity:1!important;--un-border-top-opacity:var(--un-border-opacity)!important;align-items:center!important;background-color:rgb(255 153 170/var(--un-bg-opacity))!important;border-top:3px solid rgb(0 0 0/var(--un-border-top-opacity))!important;box-sizing:border-box!important;display:flex!important}.charity-panel-footer-branding>div{align-items:flex-end!important;display:flex!important;flex-grow:1!important;gap:16px!important;justify-content:center!important}.charity-panel-footer-branding>div>img{height:32px!important;margin:0!important;padding:0!important;vertical-align:bottom!important}.charity-panel-footer-branding>div>canvas,.charity-panel-footer-branding>div>img{image-rendering:-moz-crisp-edges;image-rendering:-webkit-crisp-edges;image-rendering:pixelated;image-rendering:crisp-edges;pointer-events:none!important}.charity-panel-footer-branding>div>canvas{height:16px!important}.charity-panel-footer-branding>a>img{--un-bg-opacity:1!important;--un-text-opacity:1!important;--un-border-opacity:1!important;--un-border-left-opacity:var(--un-border-opacity)!important;background-color:rgb(255 255 255/var(--un-bg-opacity))!important;border-left:3px solid rgb(0 0 0/var(--un-border-left-opacity))!important;box-sizing:initial!important;color:rgb(0 0 0/var(--un-text-opacity))!important;height:24px!important;margin:0!important;padding:16px!important;vertical-align:bottom!important}\n\n.charity-panel-footer-branding>a>img:hover{--un-bg-opacity:1!important;background-color:rgb(255 255 255/var(--un-bg-opacity))!important;background-image:linear-gradient(rgba(0,0,0,.2) 0 0)!important;cursor:pointer!important}.charity-panel-footer-credits{display:flex!important;flex-direction:column!important;padding:16px!important;text-align:center!important;white-space:nowrap!important}.charity-panel-footer-credits>span{--un-text-opacity:1!important;color:rgb(0 0 0/var(--un-text-opacity))!important;font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji!important;font-size:18px!important;font-weight:600!important;line-height:24px!important}.charity-panel-footer-credits>ul{align-self:center!important;margin:0!important;padding:0!important;text-align:left!important}.charity-panel-footer-credits>ul>li{height:24px!important;list-style-position:inside!important;list-style-type:square!important}.charity-panel-footer-credits>ul>li>span{--un-text-opacity:1!important;color:rgb(0 0 0/var(--un-text-opacity))!important;font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji!important;font-size:18px!important;font-weight:600!important;line-height:24px!important;text-decoration:none!important}\n\n.charity-panel-footer-credits>ul>li>span:hover{text-decoration:none!important}.charity-panel-footer-credits>ul>li>a{--un-text-opacity:1!important;color:rgb(0 0 0/var(--un-text-opacity))!important;font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji!important;font-size:18px!important;font-weight:600!important;height:32px!important;line-height:24px!important;margin:0!important;text-decoration:none!important;vertical-align:middle!important}\n\n.charity-panel-footer-credits>ul>li>a:hover{text-decoration:none!important}.charity-panel-footer-credits>ul>li>a>span{--un-text-opacity:1!important;color:rgb(0 0 0/var(--un-text-opacity))!important;font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji!important;font-size:18px!important;font-weight:600!important;line-height:24px!important;text-decoration-line:underline!important}.charity-panel-footer-credits>ul>li>a>img{height:32px!important;margin:0!important;vertical-align:middle!important}.charity-contact-info{pointer-events:none!important;position:absolute!important;z-index:50!important}.charity-contact-panel{--un-shadow:8px 8px 0px 0px var(--un-shadow-color,rgba(0,0,0,.75))!important;--un-bg-opacity:1!important;--un-text-opacity:1!important;--un-border-opacity:1!important;background-color:rgb(255 255 255/var(--un-bg-opacity))!important;border-color:rgb(0 0 0/var(--un-border-opacity))!important;border-style:solid!important;border-width:3px!important;box-shadow:var(--un-ring-offset-shadow),var(--un-ring-shadow),var(--un-shadow)!important;box-sizing:initial!important;color:rgb(0 0 0/var(--un-text-opacity))!important;display:flex!important;flex-direction:column!important;padding:16px!important;visibility:visible!important}.charity-contact-panel-line{color:rgb(0 0 0/var(--un-text-opacity))!important;font-size:18px!important;line-height:24px!important;margin:0!important}.charity-contact-panel-line,.charity-contact-panel-subtext{--un-text-opacity:1!important;font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji!important;font-weight:600!important;padding:0!important;white-space:nowrap!important}.charity-contact-panel-subtext{color:rgb(107 114 128/var(--un-text-opacity))!important;font-size:14px!important;line-height:20px!important;margin:5px 0 0!important;text-align:center!important}.charity-setting-text{--un-bg-opacity:1!important;--un-text-opacity:1!important;--un-border-opacity:1!important;--un-shadow:0 0 var(--un-shadow-color,transparent)!important;background-color:rgb(212 215 217/var(--un-bg-opacity))!important;border-color:rgb(0 0 0/var(--un-border-opacity))!important;border-radius:0!important;border-style:solid!important;border-width:3px!important;box-shadow:var(--un-ring-offset-shadow),var(--un-ring-shadow),var(--un-shadow)!important;box-sizing:border-box!important;color:rgb(0 0 0/var(--un-text-opacity))!important;font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji!important;font-size:14px!important;font-weight:600!important;height:auto!important;line-height:20px!important;max-width:500px!important;padding:9px 13px!important;width:100%!important}\n\n.charity-setting-text:focus{outline:2px solid transparent!important;outline-offset:2px!important}.charity-setting-inline-row{align-items:stretch!important;display:flex!important;gap:8px!important;margin-top:8px!important;max-width:500px!important;width:100%!important}.charity-setting-inline-row>.charity-setting-text{flex-grow:1!important;max-width:none!important;width:auto!important}.charity-setting-inline-row>.charity-setting-button{margin:0!important;white-space:nowrap!important;width:auto!important}";

const mask14 = GM.info.scriptHandler !== 'FireMonkey' ? GM.getResourceUrl('mask-1-4') : Promise.resolve('https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/masks/1-4.png');
const mask13 = GM.info.scriptHandler !== 'FireMonkey' ? GM.getResourceUrl('mask-1-3') : Promise.resolve('https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/masks/1-3.png');
const mask12 = GM.info.scriptHandler !== 'FireMonkey' ? GM.getResourceUrl('mask-1-2') : Promise.resolve('https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/masks/1-2.png');
const mask23 = GM.info.scriptHandler !== 'FireMonkey' ? GM.getResourceUrl('mask-2-3') : Promise.resolve('https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/masks/2-3.png');
const mask34 = GM.info.scriptHandler !== 'FireMonkey' ? GM.getResourceUrl('mask-3-4') : Promise.resolve('https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/masks/3-4.png');
const settings = GM.info.scriptHandler !== 'FireMonkey' ? GM.getResourceUrl('settings') : Promise.resolve('https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/icons/settings.svg');
const close = GM.info.scriptHandler !== 'FireMonkey' ? GM.getResourceUrl('close') : Promise.resolve('https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/icons/close.svg');
const back = GM.info.scriptHandler !== 'FireMonkey' ? GM.getResourceUrl('back') : Promise.resolve('https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/icons/back.svg');
const version = GM.info.scriptHandler !== 'FireMonkey' ? GM.getResourceUrl('version') : Promise.resolve('https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/version.png');
const keyboard = GM.info.scriptHandler !== 'FireMonkey' ? GM.getResourceUrl('keyboard') : Promise.resolve('https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/icons/keyboard.svg');
const discord = GM.info.scriptHandler !== 'FireMonkey' ? GM.getResourceUrl('discord') : Promise.resolve('https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/icons/discord.svg');
const github = GM.info.scriptHandler !== 'FireMonkey' ? GM.getResourceUrl('github') : Promise.resolve('https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/icons/github.svg');
const charityLogo = GM.info.scriptHandler !== 'FireMonkey' ? GM.getResourceUrl('charity-logo') : Promise.resolve('https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/website/static/img/logo.png');
const factionPride = GM.info.scriptHandler !== 'FireMonkey' ? GM.getResourceUrl('faction-pride') : Promise.resolve('https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/factions/pride.gif');
const factionOsu = GM.info.scriptHandler !== 'FireMonkey' ? GM.getResourceUrl('faction-osu') : Promise.resolve('https://raw.githubusercontent.com/PlaceCharity/Charity/291f4038372ca8427a3e35dbd510c46c12ea4ce7/app/userscript/assets/factions/osu.png');

function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function (n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}

function asyncAddStyleSupport() {
  return typeof GM.addStyle !== 'undefined';
}
function valueChangeListenerSupport() {
  return typeof GM.addValueChangeListener !== 'undefined';
}
function menuCommandSupport() {
  return typeof GM.registerMenuCommand !== 'undefined';
}
function windowIsEmbedded() {
  return window.top !== window.self;
}
async function sleep(ms) {
  await new Promise(resolve => setTimeout(resolve, ms));
}
function negativeSafeModulo(a, b) {
  return (a % b + b) % b;
}
function findJSONTemplateInParams(urlString) {
  const urlSearchParams = new URLSearchParams(urlString);
  return urlSearchParams.get('charity');
}
function findJSONTemplateInURL(url) {
  return findJSONTemplateInParams(url.hash.substring(1)) || findJSONTemplateInParams(url.search.substring(1));
}
function findElementOfType(element, type) {
  const rv = [];
  if (element instanceof type) {
    rv.push(element);
  }

  // find in Shadow DOM elements
  if (element instanceof HTMLElement && element.shadowRoot) {
    rv.push(...findElementOfType(element.shadowRoot, type));
  }
  // find in children
  for (let c = 0; c < element.children.length; c++) {
    rv.push(...findElementOfType(element.children[c], type));
  }
  return rv;
}
function isValidURL(url) {
  try {
    new URL(url);
    return true;
  } catch (err) {
    return false;
  }
}
function getUniqueString(string) {
  if (!isValidURL(string)) return null;
  const url = new URL(string);
  return `${url.origin}${url.pathname}`;
}
function getCacheBustString() {
  return Math.floor(Date.now() / 1000 * 60 * 2).toString(36);
}
function fetch(details) {
  return new Promise((resolve, reject) => {
    GM.xmlHttpRequest(_extends({}, details, {
      onload: response => resolve(response),
      onerror: err => reject(err),
      timeout: 10000
    }));
  });
}

let jsonTemplate;
const alreadyLoaded = [];
const templateCache = new Map();
const templateTree = new Map();
async function findTemplate() {
  let sleep$1 = 0;
  while (jsonTemplate === undefined) {
    const scriptValue = await GM.getValue('jsonTemplate', null);
    if (scriptValue === null) {
      await sleep(1000 * sleep$1);
      sleep$1++;
    } else {
      jsonTemplate = scriptValue;
      break;
    }
  }
  await GM.deleteValue('jsonTemplate');
}
async function init$6() {
  await findTemplate();
  templateTree.set(getUniqueString(jsonTemplate), new Map());
  templateLoadPromise = loadTemplateFromURL(jsonTemplate, templateTree.get(jsonTemplate)).catch(e => {
    templateLoadFailed = true;
    console.error(e);
  });
}
async function loadTemplateFromURL(jsonTemplate, templateTree, parentName = 'Unknown') {
  if (!isValidURL(jsonTemplate)) return;
  const templateURL = new URL(jsonTemplate);
  templateURL.searchParams.append('date', getCacheBustString());
  const uniqueString = getUniqueString(jsonTemplate);
  alreadyLoaded.push(uniqueString);
  let json;
  try {
    const response = await fetch({
      method: 'GET',
      url: templateURL.href
    });
    json = JSON.parse(response.responseText);
  } catch (e) {
    templateLoadFailed = true;
    return;
  }
  if (json) {
    if (json.whitelist instanceof Array) {
      for (const whitelistObject of json.whitelist) {
        var _whitelistObject$name, _whitelistObject$url;
        const whitelistName = (_whitelistObject$name = whitelistObject.name) != null ? _whitelistObject$name : 'Unknown';
        const whitelistURL = getUniqueString((_whitelistObject$url = whitelistObject.url) != null ? _whitelistObject$url : '');
        if (whitelistURL !== null) {
          templateTree.set(whitelistURL, new Map());
          if (!alreadyLoaded.includes(whitelistURL)) {
            loadTemplateFromURL(whitelistURL, templateTree.get(whitelistURL), whitelistName);
          }
        }
      }
    }
    if (json.templates instanceof Array) {
      for (let i = 0; i < json.templates.length; i++) {
        var _json$templates$i$sou, _json$faction, _json$contact, _json$templates$i$nam, _json$templates$i$sou2, _json$templates$i$fra, _json$templates$i$fra2, _json$templates$i$fra3, _ref, _ref2, _json$templates$i$sec, _ref3, _json$templates$i$sta, _json$templates$i$loo, _json$templates$i$fra4;
        if (typeof json.templates[i].x !== 'number') return;
        if (typeof json.templates[i].y !== 'number') return;
        const bitmap = await getImageFromTemplateSources((_json$templates$i$sou = json.templates[i].sources) != null ? _json$templates$i$sou : []);
        json.templates[i] = {
          faction: (_json$faction = json.faction) != null ? _json$faction : parentName,
          contact: (_json$contact = json.contact) != null ? _json$contact : 'None',
          name: (_json$templates$i$nam = json.templates[i].name) != null ? _json$templates$i$nam : 'Untitled',
          sources: (_json$templates$i$sou2 = json.templates[i].sources) != null ? _json$templates$i$sou2 : [],
          x: json.templates[i].x,
          y: json.templates[i].y,
          frameWidth: (_json$templates$i$fra = json.templates[i].frameWidth) != null ? _json$templates$i$fra : null,
          frameHeight: (_json$templates$i$fra2 = json.templates[i].frameHeight) != null ? _json$templates$i$fra2 : null,
          frameCount: (_json$templates$i$fra3 = json.templates[i].frameCount) != null ? _json$templates$i$fra3 : 1,
          secondsPerFrame: (_ref = (_ref2 = (_json$templates$i$sec = json.templates[i].secondsPerFrame) != null ? _json$templates$i$sec : json.templates[i].frameRate) != null ? _ref2 : json.templates[i].frameSpeed) != null ? _ref : Infinity,
          startTimestamp: (_ref3 = (_json$templates$i$sta = json.templates[i].startTimestamp) != null ? _json$templates$i$sta : json.templates[i].startTime) != null ? _ref3 : 0,
          looping: (_json$templates$i$loo = json.templates[i].looping) != null ? _json$templates$i$loo : ((_json$templates$i$fra4 = json.templates[i].frameCount) != null ? _json$templates$i$fra4 : 1) > 1,
          currentFrame: -1,
          bitmap: bitmap,
          image: getImageDataFromBitmap(bitmap)
        };
      }
      templateCache.set(uniqueString, json);
    }
  }
}
async function getImageFromTemplateSources(sources) {
  const requests = sources.sort(() => 0.5 - Math.random()).slice(0, 3).map(t => fetch({
    method: 'HEAD',
    url: t,
    responseType: 'blob'
  }));
  return await getImageFromTemplateSource(requests);
}
async function getImageFromTemplateSource(requests) {
  const headResponse = Promise.any(requests);
  requests.splice(requests.indexOf(headResponse));
  const headResponseHeaders = Object.fromEntries((await headResponse).responseHeaders.split('\n').map(l => [l.slice(0, l.indexOf(':')).trim().toLowerCase(), l.slice(l.indexOf(':') + 1).trim()]));
  if (parseInt(headResponseHeaders['content-length']) > 100000000) return getImageFromTemplateSource(requests);
  if (!headResponseHeaders['content-type'].startsWith('image')) return getImageFromTemplateSource(requests);
  const response = await fetch({
    method: 'GET',
    url: (await headResponse).finalUrl,
    responseType: 'blob'
  });
  if (!(response.response instanceof Blob)) return getImageFromTemplateSource(requests);
  if (!response.response.type.startsWith('image')) return getImageFromTemplateSource(requests);
  return createImageBitmap(response.response);
}
function getImageDataFromBitmap(imageBitmap) {
  const templateCanvas = document.createElement('canvas');
  templateCanvas.width = imageBitmap.width;
  templateCanvas.height = imageBitmap.height;
  const templateCtx = templateCanvas.getContext('2d');
  templateCtx.drawImage(imageBitmap, 0, 0);
  return templateCtx.getImageData(0, 0, templateCanvas.width, templateCanvas.height);
}
function getInitialTraverseQueue() {
  if (!jsonTemplate) return [];
  const jsonTemplateTree = templateTree.get(getUniqueString(jsonTemplate));
  if (!jsonTemplateTree) return [];
  return [{
    url: getUniqueString(jsonTemplate),
    tree: templateTree.get(getUniqueString(jsonTemplate))
  }];
}
function getTemplateCache() {
  return templateCache;
}

const canvasContainer = document.createElement('div');
let canvasElements = [];
let selectedCanvas;
const canvasObserver = new MutationObserver(updateOverlayStyles);
const canvas = document.createElement('canvas');
let ctx;
const selectionCanvas = document.createElement('canvas');
let selectionCtx = null;
let canvasBounds;
let scaleFactor;
let hoverPixel = null;
canvasContainer.classList.add('charity-overlay-container');
canvas.classList.add('charity-overlay');
let surface;

// Most sites draw the canvas into an element that fills its parent, so the overlay can share that
// element's coordinate space. Ludwig's place keeps the live canvas in a hidden container and paints
// a sibling snapshot until the canvas connects, so the snapshot is what has to be measured instead.
const LUDWIG_HOST$1 = /(^|\.)ludwig\.gg$/i;
function isLudwigHost() {
  return LUDWIG_HOST$1.test(window.location.hostname);
}
function isElementVisible(element) {
  const style = getComputedStyle(element);
  return style.display !== 'none' && style.visibility !== 'hidden' && element.offsetWidth > 0 && element.offsetHeight > 0;
}
function findLudwigSurface() {
  const image = document.querySelector('img[src*="canvas.png"]');
  if (image != null && image.isConnected && isElementVisible(image)) {
    // The snapshot is refreshed periodically, so keep the last known size while the new image loads.
    const previous = (surface == null ? void 0 : surface.kind) === 'image' && surface.element === image ? surface : null;
    const width = image.naturalWidth || (previous == null ? void 0 : previous.width) || 0;
    const height = image.naturalHeight || (previous == null ? void 0 : previous.height) || 0;
    if (width > 0 && height > 0) {
      return {
        kind: 'image',
        element: image,
        width,
        height,
        host: image.parentElement
      };
    }
  }
  if (selectedCanvas != null && selectedCanvas.isConnected) {
    return {
      kind: 'canvas',
      element: selectedCanvas,
      width: selectedCanvas.width,
      height: selectedCanvas.height,
      host: selectedCanvas.parentElement
    };
  }
  return null;
}
function getSurface() {
  if (isLudwigHost()) return findLudwigSurface();
  if (!selectedCanvas) return null;
  return {
    kind: 'canvas',
    element: selectedCanvas,
    width: selectedCanvas.width,
    height: selectedCanvas.height,
    host: selectedCanvas.parentElement
  };
}
function findLudwigBottomBar() {
  return document.querySelector('div.fixed.bottom-2');
}
function findLudwigMountHost() {
  var _surface$element;
  let host = (_surface$element = surface == null ? void 0 : surface.element) != null ? _surface$element : selectedCanvas;
  while (host.parentElement && host.parentElement !== document.body) {
    const parent = host.parentElement;
    // The canvas page section is the child of Ludwig's `display: contents` wrapper. Mounting
    // here keeps the overlay above the canvas but before the fixed bottom bar in tree order,
    // so the color selector and connection status stay on top of the templates.
    if (getComputedStyle(parent).display === 'contents') return host;
    host = parent;
  }
  return host;
}
function mountLudwigOverlay() {
  const host = findLudwigMountHost();
  const bottomBar = findLudwigBottomBar();
  if (bottomBar && bottomBar.parentElement === host) {
    host.insertBefore(canvasContainer, bottomBar);
  } else {
    host.appendChild(canvasContainer);
  }
  // `.charity-overlay-container` sets `position: absolute !important`, so an inline
  // `style.position = 'fixed'` would be ignored.
  canvasContainer.style.setProperty('position', 'fixed', 'important');
  canvasContainer.style.transformOrigin = 'top left';
  // Keep the overlay below the site's fixed UI (the bottom bar has `z-index: auto` and comes
  // later in the document) but above the canvas surface.
  canvasContainer.style.zIndex = '0';
}
async function findCanvases() {
  while (document.readyState !== 'complete') {
    await sleep(1000);
  }
  let sleep$1 = 0;
  while (canvasElements.length === 0) {
    if ((await GM.getValue('canvasFound', false)) && !windowIsEmbedded()) return;
    await sleep(1000 * sleep$1);
    sleep$1++;
    canvasElements = findElementOfType(document.documentElement, HTMLCanvasElement);
  }
  GM.setValue('canvasFound', true);
}
function selectBestCanvas(canvasElements) {
  if (canvasElements.length === 0) return null;
  selectedCanvas = canvasElements[0];
  let selectionChanged = false;
  let selectedBounds = selectedCanvas.getBoundingClientRect();
  for (let i = 0; i < canvasElements.length; i++) {
    const canvas = canvasElements[i];
    const attemptBounds = canvas.getBoundingClientRect();
    const selectedArea = selectedBounds.width * selectedBounds.height;
    const attemptArea = attemptBounds.width * attemptBounds.height;
    if (attemptArea > selectedArea || i === 0) {
      selectedCanvas = canvas;
      selectedBounds = attemptBounds;
      selectionChanged = true;
    }
  }
  if (selectionChanged) {
    canvasObserver.disconnect();
    canvasObserver.observe(selectedCanvas, {
      attributes: true
    });
  }
  updateOverlayStyles();
}
function updateOverlayStyles() {
  if (isLudwigHost()) {
    const nextSurface = findLudwigSurface();
    if (!nextSurface) {
      canvasContainer.style.display = 'none';
      return;
    }
    surface = nextSurface;
    canvasContainer.style.display = '';
    updateLudwigOverlayStyles();
    return;
  }
  const computedStyle = getComputedStyle(selectedCanvas);
  const selectedBounds = selectedCanvas.getBoundingClientRect();
  canvasContainer.style.width = `${selectedCanvas.width}px`;
  canvasContainer.style.height = `${selectedCanvas.height}px`;
  canvasContainer.style.left = computedStyle.left === 'auto' || computedStyle.left === '0px' ? '0px' : `${selectedBounds.x}px`;
  canvasContainer.style.top = computedStyle.top === 'auto' || computedStyle.top === '0px' ? '0px' : `${selectedBounds.y}px`;
  canvasContainer.style.zIndex = computedStyle.zIndex;
  canvasContainer.style.transform = computedStyle.transform === 'none' ? 'none' : `scale(${selectedBounds.width / selectedCanvas.width})`;
}
let lastSurfaceRefresh = 0;
const SURFACE_REFRESH_MS = 250;
function refreshLudwigSurface(now) {
  if (!surface || !surface.element.isConnected || now - lastSurfaceRefresh >= SURFACE_REFRESH_MS) {
    lastSurfaceRefresh = now;
    const nextSurface = findLudwigSurface();
    if (nextSurface) {
      surface = nextSurface;
      canvasContainer.style.display = '';
      // Svelte can recreate the page section on navigation; re-attach the overlay if needed.
      if (!canvasContainer.isConnected) mountLudwigOverlay();
    } else if (surface) {
      // The place view was navigated away from (or is between snapshots); don't leave a
      // stale overlay floating over another page.
      canvasContainer.style.display = 'none';
    }
  }
}
function updateLudwigOverlayStyles() {
  if (!surface) return;
  canvasContainer.style.width = `${surface.width}px`;
  canvasContainer.style.height = `${surface.height}px`;
  const rect = surface.element.getBoundingClientRect();
  let x = rect.x;
  let y = rect.y;
  let width = rect.width;
  let height = rect.height;
  if (surface.kind === 'image') {
    surface.element;
    const scale = Math.min(width / surface.width, height / surface.height);
    x += (width - surface.width * scale) / 2;
    y += (height - surface.height * scale) / 2;
    width = surface.width * scale;
    height = surface.height * scale;
  }
  canvasContainer.style.left = `${x}px`;
  canvasContainer.style.top = `${y}px`;
  canvasContainer.style.transform = `scale(${width / surface.width})`;
  // Below the fixed bottom bar (the color selector) and header, above the canvas.
  canvasContainer.style.zIndex = '0';
}
async function updateOverlayCanvas(dotSize = 2) {
  if (!surface) return;
  canvas.width = surface.width;
  canvas.height = surface.height;
  ctx = canvas.getContext('2d');
  selectionCanvas.width = surface.width;
  selectionCanvas.height = surface.height;
  selectionCtx = selectionCanvas.getContext('2d');
  selectionCanvas.style.maskImage = '';
  selectionCanvas.style.display = '';
  selectionCanvas.style.pointerEvents = 'none';
  const dotSizes = [0, await mask14, await mask13, await mask12, await mask23, await mask34, 1];
  if (dotSizes[dotSize] === 0) {
    canvas.style.maskImage = '';
    canvas.style.display = 'none';
    selectionCanvas.style.display = 'none';
  } else if (dotSizes[dotSize] === 1) {
    canvas.style.maskImage = '';
    canvas.style.display = '';
    selectionCanvas.style.display = '';
  } else {
    canvas.style.maskImage = `url(${dotSizes[dotSize]})`;
    canvas.style.maskSize = `1px 1px`;
    canvas.style.display = '';
    selectionCanvas.style.display = '';
  }
  canvasContainer.appendChild(canvas);
  canvasContainer.appendChild(selectionCanvas);
}
async function init$5() {
  await findCanvases();
  if (canvasElements === undefined) return;
  selectBestCanvas(canvasElements);
  if (selectedCanvas === undefined) return;
  surface = getSurface();
  if (!surface) return;
  console.log('Found Canvas:');
  console.log(surface.element);

  // Ludwig's place uses Svelte-managed DOM; appending foreign nodes inside the zoom/canvas
  // component can break reconciliation (e.g. "Connecting to canvas..." never resolves on
  // Firefox). Mount to the outer canvas page section instead, outside the pan/zoom subtree.
  if (isLudwigHost()) {
    mountLudwigOverlay();
  } else {
    surface.host.appendChild(canvasContainer);
  }
  const style = document.createElement('style');
  style.setAttribute('type', 'text/css');
  style.textContent = css_248z;
  // Keep the stylesheet next to the overlay on regular sites so it also works inside a shadow
  // root, but keep Ludwig's Svelte-managed DOM untouched.
  if (isLudwigHost()) {
    document.head.appendChild(style);
  } else {
    surface.host.appendChild(style);
  }
  window.addEventListener('resize', updateOverlayStyles);
  updateOverlayStyles();
  updateOverlayCanvas();
  draw();
}
function getSelectedOutlineColor() {
  // Ludwig: radio inputs named "color" with a background color.
  const bar = findLudwigBottomBar();
  if (bar) {
    const checked = bar.querySelector('input[type="radio"][name="color"]:checked');
    const target = checked != null ? checked : bar.querySelector('input[type="radio"]:checked');
    if (target) {
      const bg = getComputedStyle(target).backgroundColor;
      if (bg && bg !== 'transparent' && bg !== 'rgba(0, 0, 0, 0)') return bg;
    }
  }
  const generic = document.querySelector('[aria-pressed="true"][style*="background"], [aria-selected="true"][style*="background"], .selected[data-color]');
  if (generic) {
    const data = generic.getAttribute('data-color');
    if (data) return data;
    const bg = getComputedStyle(generic).backgroundColor;
    if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') return bg;
  }
  return '#ffffff';
}
function updateSelectedPixel() {
  if (!surface) {
    hoverPixel = null;
    return;
  }
  const sr = surface.element.getBoundingClientRect();
  const scaleX = sr.width / surface.width;
  const scaleY = sr.height / surface.height;
  if (!Number.isFinite(scaleX) || !Number.isFinite(scaleY) || scaleX <= 0 || scaleY <= 0) {
    hoverPixel = null;
    return;
  }

  // Ludwig: selected pixel is indicated by the selection box element.
  const boxes = Array.from(document.querySelectorAll('div.absolute.left-0.top-0.border.border-black'));
  for (const el of boxes) {
    if (el.closest('.charity-overlay-container')) continue;
    const r = el.getBoundingClientRect();
    if (r.width < scaleX * 0.5 || r.width > scaleX * 2.5) continue;
    if (r.height < scaleY * 0.5 || r.height > scaleY * 2.5) continue;
    const x = Math.round((r.left - sr.left) / scaleX);
    const y = Math.round((r.top - sr.top) / scaleY);
    if (x >= 0 && y >= 0 && x < surface.width && y < surface.height) {
      hoverPixel = {
        x,
        y
      };
      return;
    }
  }
  hoverPixel = null;
}
function drawSelectedPixelOutline() {
  if (!hoverPixel || !selectionCtx) return;
  const {
    x,
    y
  } = hoverPixel;
  const color = getSelectedOutlineColor();
  const inset = Math.min(0.12, 0.5 / Math.max(1, scaleFactor));
  const lw = Math.max(0.08, 1 / Math.max(1, scaleFactor));
  selectionCtx.save();
  selectionCtx.globalCompositeOperation = 'source-over';
  // Dark outer edge for contrast, then selected-color inner edge.
  selectionCtx.lineWidth = lw;
  selectionCtx.strokeStyle = 'rgba(0,0,0,0.95)';
  selectionCtx.strokeRect(x - inset, y - inset, 1 + inset * 2, 1 + inset * 2);
  selectionCtx.lineWidth = Math.max(0.06, lw * 0.7);
  selectionCtx.strokeStyle = color;
  selectionCtx.strokeRect(x + inset, y + inset, 1 - inset * 2, 1 - inset * 2);
  selectionCtx.restore();
}
let markedColorButton = null;
function clearColorBarMarker() {
  if (!markedColorButton) return;
  const marker = markedColorButton.querySelector('.charity-color-marker');
  marker == null || marker.remove();
  markedColorButton = null;
}
function parseRgb(str) {
  const m = str.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}
function colorDistance(a, b) {
  const dr = a[0] - b[0];
  const dg = a[1] - b[1];
  const db = a[2] - b[2];
  return dr * dr + dg * dg + db * db;
}
function updateColorBarMarker() {
  var _ref;
  clearColorBarMarker();
  if (colorMode !== 'identify') return;
  if (!hoverPixel || !ctx) return;
  const data = ctx.getImageData(hoverPixel.x, hoverPixel.y, 1, 1).data;
  if (data[3] < 10) return; // no template pixel here
  const target = [data[0], data[1], data[2]];
  const bar = findLudwigBottomBar();
  if (!bar) return;

  // Ludwig renders color swatches as <input> elements with background-color.
  const swatches = Array.from(bar.querySelectorAll('input, button, [role="button"]')).filter(el => {
    const bg = getComputedStyle(el).backgroundColor;
    if (!bg || bg === 'transparent' || bg === 'rgba(0, 0, 0, 0)') return false;
    const rgb = parseRgb(bg);
    return !!rgb;
  });
  let best = null;
  for (const el of swatches) {
    const bg = getComputedStyle(el).backgroundColor;
    const rgb = parseRgb(bg);
    if (!rgb) continue;
    const dist = colorDistance(target, rgb);
    if (!best || dist < best.dist) best = {
      el,
      dist
    };
  }
  // Only mark if it's a close match.
  if (!best || best.dist > 120) return;
  const host = (_ref = best.el.parentElement) != null ? _ref : best.el;
  const marker = document.createElement('div');
  marker.className = 'charity-color-marker';
  marker.textContent = '▼';
  marker.style.position = 'absolute';
  marker.style.top = '-14px';
  marker.style.left = '50%';
  marker.style.transform = 'translateX(-50%)';
  marker.style.fontSize = '14px';
  marker.style.lineHeight = '1';
  marker.style.color = '#fff';
  marker.style.textShadow = '0 0 2px #000, 0 0 3px #000, 0 0 5px #000';
  marker.style.pointerEvents = 'none';
  marker.style.zIndex = '999999';
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  host.appendChild(marker);
  markedColorButton = host;
}
function draw() {
  if (!surface) return;
  canvas.width = surface.width;
  canvas.height = surface.height;
  if (selectionCanvas) {
    selectionCanvas.width = surface.width;
    selectionCanvas.height = surface.height;
  }

  // Ludwig's canvas can pan/zoom at any time; follow its live screen rect every frame.
  if (isLudwigHost()) {
    refreshLudwigSurface(performance.now());
    updateLudwigOverlayStyles();
  }
  canvasBounds = canvas.getBoundingClientRect();
  scaleFactor = canvasBounds.width / canvas.width;
  const left = Math.floor(canvasBounds.x * -1 / scaleFactor) - 5;
  const top = Math.floor(canvasBounds.y * -1 / scaleFactor) - 5;
  const right = canvas.width - (left + Math.ceil(window.innerWidth / scaleFactor) + 10);
  const bottom = canvas.height - (top + Math.ceil(window.innerHeight / scaleFactor) + 10);
  const clip = `inset(${top}px ${right}px ${bottom}px ${left}px)`;
  canvas.style.clipPath = clip;
  selectionCanvas.style.clipPath = clip;
  ctx.reset();
  ctx.globalCompositeOperation = 'destination-over';
  if (selectionCtx) {
    selectionCtx.reset();
  }
  const currentSeconds = Date.now() / 1000;
  const seenList = new Set();
  const traverseQueue = getInitialTraverseQueue();
  while (traverseQueue.length > 0) {
    traverseQueue[0].tree.forEach((value, key) => {
      if (!seenList.has(key)) {
        traverseQueue.push({
          url: key,
          tree: value
        });
      } else {
        traverseQueue[0].tree.delete(key);
      }
    });
    if (!seenList.has(traverseQueue[0].url) && getTemplateCache().has(traverseQueue[0].url)) {
      const templateJson = getTemplateCache().get(traverseQueue[0].url);
      if (templateJson && templateJson.templates) {
        for (const template of templateJson.templates) {
          try {
            ctx.globalAlpha = focusAlpha(template);
            drawTemplate(template, currentSeconds);
            ctx.globalAlpha = 1;
            updateContactInfo(template, currentSeconds);
          } catch (e) {
            console.error(e);
          }
        }
      }
    }
    seenList.add(traverseQueue.shift().url);
  }
  resetContactInfo();
  previousX = currentX;
  previousY = currentY;
  currentContactInfoTemplate = null;
  if (outlineEnabled || colorMode === 'identify') updateSelectedPixel();else hoverPixel = null;
  updateColorBarMarker();
  if (outlineEnabled) drawSelectedPixelOutline();
  requestAnimationFrame(draw);
}
function getCurrentFrameIndex(template, currentSeconds) {
  if (!template.looping && template.startTimestamp + template.frameCount * template.secondsPerFrame < currentSeconds) return template.frameCount - 1;
  return negativeSafeModulo(Math.floor((currentSeconds - template.startTimestamp) / template.secondsPerFrame), template.frameCount);
}
function drawTemplate(template, currentSeconds) {
  var _ref2, _ref3, _ref4, _template$frameWidth, _template$frameHeight, _template$frameWidth2, _template$frameHeight2;
  if (!template.looping && currentSeconds > template.startTimestamp + template.secondsPerFrame * template.frameCount) return;
  if (!template.image) return;
  const frameIndex = getCurrentFrameIndex(template, currentSeconds);
  if (template.image.width === 0 || template.image.height === 0) return;
  const gridWidth = Math.round((_ref2 = template.image.width / template.frameWidth) != null ? _ref2 : template.image.width);
  const gridX = frameIndex % gridWidth;
  const gridY = Math.floor(frameIndex / gridWidth);
  ctx.drawImage(template.bitmap, (_ref3 = gridX * template.frameWidth) != null ? _ref3 : template.image.width, (_ref4 = gridY * template.frameHeight) != null ? _ref4 : template.image.height, (_template$frameWidth = template.frameWidth) != null ? _template$frameWidth : template.image.width, (_template$frameHeight = template.frameHeight) != null ? _template$frameHeight : template.image.height, template.x, template.y, (_template$frameWidth2 = template.frameWidth) != null ? _template$frameWidth2 : template.image.width, (_template$frameHeight2 = template.frameHeight) != null ? _template$frameHeight2 : template.image.height);
  template.currentFrame = frameIndex;
}
let currentX = -1;
let currentY = -1;
let previousX = -1;
let previousY = -1;
async function updateContactPosition(e) {
  if (!(await GM.getValue('contactInfo', false))) return;
  const x = Math.floor((e.clientX - canvasBounds.x) / scaleFactor);
  const y = Math.floor((e.clientY - canvasBounds.y) / scaleFactor);
  if (currentX === x && currentY === y) return;
  currentX = x;
  currentY = y;
}
let currentContactInfoTemplate = null;
const [faction$1, setFaction] = solidJs.createSignal('');
const [contact$1, setContact] = solidJs.createSignal('');
const [templateName$1, setTemplateName] = solidJs.createSignal('');
const [contactVisible, setContactVisible] = solidJs.createSignal(false);
async function updateContactInfo(template, currentSeconds) {
  var _template$frameWidth3, _template$frameHeight3, _ref5;
  if (currentX === previousX && currentY === previousY) return;
  if (currentContactInfoTemplate !== null) return;
  const x1 = template.x;
  const y1 = template.y;
  const x2 = x1 + ((_template$frameWidth3 = template.frameWidth) != null ? _template$frameWidth3 : template.image.width);
  const y2 = y1 + ((_template$frameHeight3 = template.frameHeight) != null ? _template$frameHeight3 : template.image.height);
  if (currentX < x1) return;
  if (currentY < y1) return;
  if (currentX >= x2) return;
  if (currentY >= y2) return;
  const frameIndex = getCurrentFrameIndex(template, currentSeconds);
  if (template.image.width === 0 || template.image.height === 0) return;
  const gridWidth = Math.round((_ref5 = template.image.width / template.frameWidth) != null ? _ref5 : template.image.width);
  const x = frameIndex % gridWidth * template.frameWidth + (currentX - x1);
  const y = Math.floor(frameIndex / gridWidth) * template.frameHeight + (currentY - y1);
  const alpha = template.image.data[y * (template.image.width * 4) + x * 4 + 3];
  if (alpha <= 127) return;
  currentContactInfoTemplate = template;
  setFaction(currentContactInfoTemplate.faction);
  setContact(currentContactInfoTemplate.contact);
  setTemplateName(currentContactInfoTemplate.name);
  setContactVisible(true);
}
function resetContactInfo() {
  if (currentX === previousX && currentY === previousY) return;
  if (currentContactInfoTemplate !== null) return;
  setContactVisible(false);
}
function hideOverlay() {
  canvas.style.opacity = '0%';
}
function showOverlay() {
  canvas.style.opacity = '';
}

// Color help mode: 'manual' (nothing), 'identify' (marker over the matching swatch), 'auto' (select it on click).
let colorMode = 'manual';
let outlineEnabled = true;
// Pulse: fades the template layer in and out. Animates the container so hiding the overlay still works.
const pulseStyle = document.createElement('style');
pulseStyle.textContent = '@keyframes charity-pulse{0%,100%{opacity:1}50%{opacity:.2}}.charity-overlay-container.charity-pulse{animation:charity-pulse 1.4s ease-in-out infinite}@media (prefers-reduced-motion:reduce){.charity-overlay-container.charity-pulse{animation:none}}.charity-focus-panel{cursor:default!important;width:420px!important}.charity-focus-list{display:flex!important;flex-direction:column!important;gap:8px!important;max-height:45vh!important;overflow-y:auto!important;width:100%!important;padding:0 0 18px!important}.charity-focus-panel .charity-setting-text{margin:8px 0 12px!important}.charity-toast{position:fixed;top:72px;left:50%;transform:translateX(-50%);z-index:2147483647;display:flex;align-items:center;gap:10px;padding:10px 14px;background:#fff;color:#000;border:3px solid #000;box-shadow:6px 6px 0 rgba(0,0,0,.75);font:600 16px/22px ui-sans-serif,system-ui,sans-serif;max-width:90vw}.charity-toast-swatch{width:22px;height:22px;border:2px solid #000;flex:none}.charity-toast-close{border:2px solid #000;background:#d4d7d9;font:600 14px/1 ui-sans-serif,system-ui,sans-serif;padding:3px 8px;cursor:pointer}.charity-spinner{width:18px;height:18px;border:3px solid #000;border-top-color:transparent;border-radius:50%;flex:none;animation:charity-spin .8s linear infinite}@keyframes charity-spin{to{transform:rotate(360deg)}}.charity-focus-list .charity-setting-button.charity-focus-item{flex-direction:column!important;align-items:stretch!important;gap:6px!important;padding:9px 13px!important;text-align:left!important}.charity-progress{display:flex;align-items:center;gap:8px;width:100%}.charity-progress-track{flex:1;height:10px;background:#fff;border:2px solid #000;box-sizing:content-box}.charity-progress-fill{height:100%;width:0;background:#00cc78}.charity-progress-text{font-size:13px;min-width:42px;text-align:right}';
function setPulse(on) {
  if (!pulseStyle.isConnected) document.head.appendChild(pulseStyle);
  canvasContainer.classList.toggle('charity-pulse', on);
}
// Auto select: clicking a canvas pixel selects the matching palette color. It never places a pixel.
function getTemplateColorAt(x, y) {
  const currentSeconds = Date.now() / 1000;
  const queue = getInitialTraverseQueue();
  const seen = new Set();
  while (queue.length > 0) {
    const node = queue.shift();
    if (seen.has(node.url)) continue;
    seen.add(node.url);
    node.tree.forEach((tree, url) => queue.push({ url, tree }));
    const json = getTemplateCache().get(node.url);
    if (!json || !json.templates) continue;
    // Same order as draw(): the first opaque pixel found is the one on top.
    for (const template of json.templates) {
      const image = template == null ? void 0 : template.image;
      if (!image) continue;
      if (!template.looping && currentSeconds > template.startTimestamp + template.secondsPerFrame * template.frameCount) continue;
      const width = template.frameWidth || image.width;
      const height = template.frameHeight || image.height;
      const dx = x - template.x;
      const dy = y - template.y;
      if (dx < 0 || dy < 0 || dx >= width || dy >= height) continue;
      const frame = getCurrentFrameIndex(template, currentSeconds) || 0;
      const columns = Math.max(1, Math.round(image.width / width));
      const sx = (frame % columns) * width + dx;
      const sy = Math.floor(frame / columns) * height + dy;
      if (sx >= image.width || sy >= image.height) continue;
      const i = (sy * image.width + sx) * 4;
      if (image.data[i + 3] <= 127) continue;
      return [image.data[i], image.data[i + 1], image.data[i + 2]];
    }
  }
  return null;
}
function handleSelectedColor(color) {
  let best = null;
  let bestDistance = 3 * 16 * 16; // a palette color within this distance counts as the same color
  let known = 0;
  for (const input of document.querySelectorAll('div.fixed.bottom-2 input[type="radio"][name="color"]')) {
    const rgb = (input.style.backgroundColor.match(/\d+/g) || []).map(Number);
    if (rgb.length < 3) continue;
    known++;
    const distance = (rgb[0] - color[0]) ** 2 + (rgb[1] - color[1]) ** 2 + (rgb[2] - color[2]) ** 2;
    if (distance <= bestDistance) {
      best = input;
      bestDistance = distance;
    }
  }
  if (best) {
    if (colorMode === 'auto' && !best.disabled && !best.checked) best.click();
  } else if (known > 0) {
    showOffPaletteAlert(color);
  }
}
function initAutoColor() {
  let start = null;
  window.addEventListener('pointerdown', e => {
    if (!e.isTrusted) return;
    // A second finger means pinch zoom, not a pixel selection.
    start = e.isPrimary && e.button === 0 ? { x: e.clientX, y: e.clientY } : null;
  }, true);
  window.addEventListener('pointerup', e => {
    if (!e.isTrusted) return;
    const from = start;
    start = null;
    if (!from || Math.hypot(e.clientX - from.x, e.clientY - from.y) > 5) return; // drag = pan
    if (canvas.style.opacity === '0%' || canvas.style.display === 'none') return; // overlay hidden
    const board = document.querySelector('[data-zoom-content] canvas');
    if (!board) return;
    const viewport = board.closest('[tabindex]');
    if (!viewport || !viewport.contains(e.target) || e.target.closest('button, a, input')) return;
    const rect = board.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / rect.width * board.width);
    const y = Math.floor((e.clientY - rect.top) / rect.height * board.height);
    if (x < 0 || y < 0 || x >= board.width || y >= board.height) return;
    const color = getTemplateColorAt(x, y);
    if (color) handleSelectedColor(color);
  }, true);
}

// Focus: pick one item of the main template, glide the site's view so it fits, then pulse it briefly.
let focusTarget = null;
let focusPulseStart = 0;
let focusRun = 0;
const FOCUS_GLIDE_MS = 600;
const FOCUS_PULSE_MS = 3000;
function focusAlpha(template) {
  if (template !== focusTarget || focusPulseStart === 0) return 1;
  const elapsed = performance.now() - focusPulseStart;
  if (elapsed >= FOCUS_PULSE_MS) {
    focusTarget = null;
    return 1;
  }
  return 0.575 + 0.425 * Math.cos(elapsed / 1000 * 2 * Math.PI);
}
function getTemplateBox(template) {
  return {
    w: template.frameWidth || template.image.width,
    h: template.frameHeight || template.image.height
  };
}
function getFocusItems() {
  if (!jsonTemplate) return [];
  const json = getTemplateCache().get(getUniqueString(jsonTemplate));
  const nowSeconds = Date.now() / 1000;
  const items = [];
  for (const template of json && json.templates || []) {
    if (!template || !template.image) continue;
    if (!template.looping && nowSeconds > template.startTimestamp + template.secondsPerFrame * template.frameCount) continue;
    const box = getTemplateBox(template);
    if (!box.w || !box.h) continue;
    items.push({
      template,
      name: String(template.name),
      w: box.w,
      h: box.h
    });
  }
  return items.sort((a, b) => a.name.localeCompare(b.name, undefined, {
    numeric: true
  }));
}
function getBoardGeometry() {
  if (!surface) return null;
  const rect = surface.element.getBoundingClientRect();
  let x = rect.x;
  let y = rect.y;
  let width = rect.width;
  let height = rect.height;
  if (surface.kind === 'image') {
    const scale = Math.min(width / surface.width, height / surface.height);
    x += (width - surface.width * scale) / 2;
    y += (height - surface.height * scale) / 2;
    width = surface.width * scale;
    height = surface.height * scale;
  }
  return {
    left: x,
    top: y,
    k: width / surface.width
  };
}
function getFocusArea() {
  const bar = findLudwigBottomBar();
  const bottom = bar ? Math.max(bar.getBoundingClientRect().top - 8, 100) : window.innerHeight;
  return {
    left: 0,
    top: 0,
    right: window.innerWidth,
    bottom
  };
}
function findZoomElement() {
  const content = document.querySelector('[data-zoom-content]');
  for (let el = content && content.parentElement; el && el !== document.body; el = el.parentElement) {
    const t = getComputedStyle(el).transform;
    if (t && t !== 'none') return el;
  }
  return null;
}
function pickGesturePoint(center) {
  const board = document.querySelector('[data-zoom-content] canvas');
  const viewport = board && board.closest('[tabindex]');
  if (!viewport) return null;
  for (const [dx, dy] of [[0, 0], [80, 0], [-80, 0], [0, 80], [0, -80]]) {
    const x = center.x + dx;
    const y = center.y + dy;
    const target = document.elementFromPoint(x, y);
    if (target && viewport.contains(target)) return {
      x,
      y,
      target
    };
  }
  return null;
}
function simulateWheel(target, x, y, deltaY) {
  target.dispatchEvent(new WheelEvent('wheel', {
    clientX: x,
    clientY: y,
    deltaY,
    deltaMode: 0,
    bubbles: true,
    cancelable: true,
    composed: true
  }));
}
function simulateDrag(target, x, y, dx, dy) {
  const fire = (type, px, py, buttons) => {
    target.dispatchEvent(new PointerEvent('pointer' + type, {
      pointerId: 1,
      pointerType: 'mouse',
      isPrimary: true,
      clientX: px,
      clientY: py,
      button: type === 'move' ? -1 : 0,
      buttons,
      bubbles: true,
      cancelable: true,
      composed: true
    }));
    target.dispatchEvent(new MouseEvent('mouse' + type, {
      clientX: px,
      clientY: py,
      button: 0,
      buttons,
      bubbles: true,
      cancelable: true,
      composed: true
    }));
  };
  fire('down', x, y, 1);
  const steps = 4;
  for (let i = 1; i <= steps; i++) fire('move', x + dx * i / steps, y + dy * i / steps, 1);
  fire('up', x + dx, y + dy, 0);
}
const nextFrame = () => new Promise(resolve => requestAnimationFrame(resolve));
const easeInOut = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
// Moves the view with simulated wheel and drag input, correcting from what is actually measured each frame.
async function glideSimulated(run, plan) {
  const point = pickGesturePoint(plan.center);
  const geo0 = getBoardGeometry();
  if (!point || !geo0) return 'unsupported';
  const start = {
    k: geo0.k,
    x: geo0.left + plan.cx * geo0.k,
    y: geo0.top + plan.cy * geo0.k
  };
  const t0 = performance.now();
  let gain = 0;
  let minStep = Infinity;
  let lastK = null;
  let lastDelta = 0;
  let lastPan = null;
  let zoomMisses = 0;
  let panMisses = 0;
  let worked = false;
  while (true) {
    await nextFrame();
    if (run !== focusRun) return 'cancelled';
    const elapsed = performance.now() - t0;
    const e = easeInOut(Math.min(1, elapsed / FOCUS_GLIDE_MS));
    const geo = getBoardGeometry();
    if (!geo) return 'unsupported';
    const cur = {
      x: geo.left + plan.cx * geo.k,
      y: geo.top + plan.cy * geo.k
    };
    if (lastDelta !== 0 && lastK) {
      const change = Math.log(geo.k / lastK);
      if (Math.abs(change) > 1e-4) {
        gain = change / lastDelta;
        minStep = Math.min(minStep, Math.abs(change));
        zoomMisses = 0;
        worked = true;
      } else if (++zoomMisses >= 4) return 'unsupported';
    }
    if (lastPan) {
      const moved = Math.hypot(cur.x - lastPan.x, cur.y - lastPan.y);
      if (moved < Math.hypot(lastPan.ex, lastPan.ey) * 0.2) {
        if (++panMisses >= 4) return 'unsupported';
      } else {
        panMisses = 0;
        worked = true;
      }
    }
    const kd = start.k * Math.pow(plan.kTarget / start.k, e);
    const xd = start.x + (plan.center.x - start.x) * e;
    const yd = start.y + (plan.center.y - start.y) * e;
    const needZoom = Math.log(kd / geo.k);
    const errX = xd - cur.x;
    const errY = yd - cur.y;
    const settled = Math.abs(needZoom) < 0.01 && Math.hypot(errX, errY) < 1.5;
    if (elapsed >= FOCUS_GLIDE_MS && settled) return 'ok';
    if (elapsed >= FOCUS_GLIDE_MS + 1500) return worked ? 'ok' : 'unsupported';
    lastDelta = 0;
    lastPan = null;
    lastK = geo.k;
    if (Math.abs(needZoom) > Math.max(0.004, Number.isFinite(minStep) ? minStep * 0.5 : 0)) {
      let dy = gain ? needZoom / gain : needZoom > 0 ? -40 : 40;
      dy = Math.max(-400, Math.min(400, dy));
      if (Math.abs(dy) < 1) dy = dy < 0 ? -1 : 1;
      simulateWheel(point.target, cur.x, cur.y, dy);
      lastDelta = dy;
    }
    if (Math.hypot(errX, errY) > 0.5) {
      simulateDrag(point.target, point.x, point.y, errX, errY);
      lastPan = {
        x: cur.x,
        y: cur.y,
        ex: errX,
        ey: errY
      };
    }
  }
}
// Fallback: write the view's transform ourselves. The page may not know about it until the next scroll or drag.
async function glideDirect(run, plan) {
  const el = findZoomElement();
  const geo0 = getBoardGeometry();
  if (!el || !geo0) return 'unsupported';
  const m0 = new DOMMatrix(getComputedStyle(el).transform);
  const e0 = el.getBoundingClientRect();
  const origin = {
    x: e0.left - m0.e,
    y: e0.top - m0.f
  };
  const q0 = {
    x: (geo0.left - e0.left) / m0.a,
    y: (geo0.top - e0.top) / m0.a
  };
  const start = {
    k: geo0.k,
    x: geo0.left + plan.cx * geo0.k,
    y: geo0.top + plan.cy * geo0.k
  };
  const t0 = performance.now();
  while (true) {
    await nextFrame();
    if (run !== focusRun) return 'cancelled';
    const e = easeInOut(Math.min(1, (performance.now() - t0) / FOCUS_GLIDE_MS));
    const kd = start.k * Math.pow(plan.kTarget / start.k, e);
    const left = start.x + (plan.center.x - start.x) * e - plan.cx * kd;
    const top = start.y + (plan.center.y - start.y) * e - plan.cy * kd;
    const s = m0.a * kd / geo0.k;
    el.style.transform = `matrix(${s}, 0, 0, ${s}, ${left - origin.x - s * q0.x}, ${top - origin.y - s * q0.y})`;
    if (e >= 1) return 'ok';
  }
}
async function focusOnTemplate(template) {
  const run = ++focusRun;
  focusTarget = template;
  focusPulseStart = 0;
  const box = getTemplateBox(template);
  const area = getFocusArea();
  // 10% buffer: the item fills 90% of the limiting side of the free area.
  const plan = {
    kTarget: Math.min(0.9 * (area.right - area.left) / box.w, 0.9 * (area.bottom - area.top) / box.h),
    cx: template.x + box.w / 2,
    cy: template.y + box.h / 2,
    center: {
      x: (area.left + area.right) / 2,
      y: (area.top + area.bottom) / 2
    }
  };
  let result = await glideSimulated(run, plan);
  if (result === 'unsupported') {
    console.log('[Charity] focus: the page ignored simulated input, setting the view directly');
    result = await glideDirect(run, plan);
  } else if (result === 'ok') {
    console.log('[Charity] focus: moved the view with simulated input');
  }
  if (run === focusRun && result === 'ok') focusPulseStart = performance.now();else if (run === focusRun) focusTarget = null;
}
let focusPanel = null;
let focusSearch = null;
let focusList = null;
let focusBars = new Map();
let focusProgressTimer = 0;
let focusProgressBusy = false;
let boardCache = null;
function hasAnyPixel(imageData) {
  const data = imageData.data;
  for (let i = 3; i < data.length; i += 4 * 997) if (data[i] > 0) return true;
  return false;
}
// Reads the live board colors: the real canvas first, then the site's snapshot image, then a direct download of it.
async function readBoardPixels() {
  if (!surface) return null;
  const w = surface.width;
  const h = surface.height;
  // A canvas that has drawn a cross-origin image can never be read again, so every attempt gets a fresh one.
  const freshContext = () => {
    const scratch = document.createElement('canvas');
    scratch.width = w;
    scratch.height = h;
    return scratch.getContext('2d', {
      willReadFrequently: true
    });
  };
  const sources = [];
  if (selectedCanvas && selectedCanvas.isConnected && selectedCanvas.width === w && selectedCanvas.height === h) sources.push(selectedCanvas);
  if (surface.kind === 'image' && surface.element.complete) sources.push(surface.element);
  for (const source of sources) {
    try {
      const scratchCtx = freshContext();
      scratchCtx.drawImage(source, 0, 0, w, h);
      const data = scratchCtx.getImageData(0, 0, w, h);
      if (hasAnyPixel(data)) return data;
    } catch (e) {
      // Unreadable (for example a cross-origin image); try the next source.
    }
  }
  if (surface.kind === 'image') {
    try {
      const url = surface.element.currentSrc || surface.element.src;
      if (url) {
        const response = await fetch({
          method: 'GET',
          url,
          responseType: 'blob'
        });
        if (response.response instanceof Blob) {
          const bitmap = await createImageBitmap(response.response);
          const scratchCtx = freshContext();
          scratchCtx.drawImage(bitmap, 0, 0, w, h);
          const data = scratchCtx.getImageData(0, 0, w, h);
          if (hasAnyPixel(data)) return data;
        }
      }
    } catch (e) {
      // Fall through: progress is shown as n/a.
    }
  }
  return null;
}
// For each item: how many of its visible pixels already match the board.
function computeFocusProgress(items, board) {
  const result = new Map();
  const nowSeconds = Date.now() / 1000;
  for (const item of items) {
    const t = item.template;
    const image = t.image;
    const frame = getCurrentFrameIndex(t, nowSeconds) || 0;
    const columns = Math.max(1, Math.round(image.width / item.w));
    const ox = frame % columns * item.w;
    const oy = Math.floor(frame / columns) * item.h;
    let total = 0;
    let done = 0;
    for (let dy = 0; dy < item.h; dy++) {
      const sy = oy + dy;
      if (sy >= image.height) break;
      const by = t.y + dy;
      for (let dx = 0; dx < item.w; dx++) {
        const sx = ox + dx;
        if (sx >= image.width) break;
        const i = (sy * image.width + sx) * 4;
        if (image.data[i + 3] <= 127) continue;
        total++;
        const bx = t.x + dx;
        if (bx < 0 || by < 0 || bx >= board.width || by >= board.height) continue;
        const j = (by * board.width + bx) * 4;
        const dr = image.data[i] - board.data[j];
        const dg = image.data[i + 1] - board.data[j + 1];
        const db = image.data[i + 2] - board.data[j + 2];
        if (dr * dr + dg * dg + db * db <= 48) done++;
      }
    }
    result.set(t, {
      done,
      total
    });
  }
  return result;
}
async function updateFocusProgress() {
  if (focusProgressBusy || focusBars.size === 0) return;
  focusProgressBusy = true;
  try {
    const now = performance.now();
    if (!boardCache || now - boardCache.time > 1000) {
      boardCache = {
        time: now,
        data: await readBoardPixels()
      };
    }
    const board = boardCache.data;
    const progress = board ? computeFocusProgress(Array.from(focusBars.values(), bar => bar.item), board) : null;
    for (const [template, bar] of focusBars) {
      const entry = progress && progress.get(template);
      if (!entry || entry.total === 0) {
        bar.fill.style.width = '0%';
        bar.text.textContent = 'n/a';
        bar.button.title = board ? bar.baseTitle : 'Could not read the canvas colors';
        continue;
      }
      const percent = entry.done === entry.total ? 100 : Math.floor(entry.done / entry.total * 100);
      bar.fill.style.width = percent + '%';
      bar.text.textContent = percent + '%';
      bar.button.title = `${bar.baseTitle} - ${entry.done} of ${entry.total} pixels placed`;
    }
  } finally {
    focusProgressBusy = false;
  }
}
function closeFocusPanel() {
  if (focusProgressTimer) {
    clearInterval(focusProgressTimer);
    focusProgressTimer = 0;
  }
  if (focusPanel) focusPanel.hide();
}
function renderFocusList() {
  if (!focusList) return;
  const all = getFocusItems();
  const query = focusSearch.value.trim().toLowerCase();
  const items = all.filter(item => !query || item.name.toLowerCase().includes(query));
  focusList.textContent = '';
  focusBars = new Map();
  if (items.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'charity-panel-text';
    empty.textContent = all.length ? 'No matches' : 'No template items loaded yet';
    focusList.appendChild(empty);
    return;
  }
  for (const item of items) {
    const button = document.createElement('button');
    button.className = 'charity-setting-button charity-focus-item';
    const name = document.createElement('span');
    name.textContent = item.name;
    const progress = document.createElement('div');
    progress.className = 'charity-progress';
    const track = document.createElement('div');
    track.className = 'charity-progress-track';
    const fill = document.createElement('div');
    fill.className = 'charity-progress-fill';
    track.appendChild(fill);
    const text = document.createElement('span');
    text.className = 'charity-progress-text';
    text.textContent = '...';
    progress.append(track, text);
    button.append(name, progress);
    const baseTitle = `${item.w}x${item.h} at ${item.template.x}, ${item.template.y}`;
    button.title = baseTitle;
    button.addEventListener('click', () => {
      closeFocusPanel();
      void focusOnTemplate(item.template);
    });
    focusList.appendChild(button);
    focusBars.set(item.template, {
      item,
      button,
      fill,
      text,
      baseTitle
    });
  }
  void updateFocusProgress();
}
async function openFocusPanel() {
  if (!pulseStyle.isConnected) document.head.appendChild(pulseStyle);
  if (!focusPanel) {
    const closeIcon = await close;
    if (!focusPanel) {
      const panel = ui.getPanel({
        className: 'charity-panel',
        shadow: false,
        theme: 'dark'
      });
      panel.body.classList.add('charity-outdated-panel', 'charity-focus-panel');
      const header = document.createElement('div');
      header.className = 'charity-panel-header';
      const title = document.createElement('h2');
      title.textContent = 'Focus on item';
      const closeButton = document.createElement('div');
      closeButton.className = 'charity-panel-close';
      const closeImage = document.createElement('img');
      closeImage.src = closeIcon;
      closeImage.alt = '';
      closeButton.appendChild(closeImage);
      closeButton.addEventListener('click', closeFocusPanel);
      header.append(title, closeButton);
      const body = document.createElement('div');
      body.className = 'charity-panel-body';
      focusSearch = document.createElement('input');
      focusSearch.type = 'text';
      focusSearch.className = 'charity-setting-text';
      focusSearch.placeholder = 'Search items...';
      focusSearch.addEventListener('input', renderFocusList);
      // Typing must not trigger the overlay's keyboard shortcuts or the site's.
      for (const type of ['keydown', 'keyup', 'keypress']) {
        focusSearch.addEventListener(type, e => {
          e.stopPropagation();
          if (type === 'keydown' && e.key === 'Escape') closeFocusPanel();
        });
      }
      focusList = document.createElement('div');
      focusList.className = 'charity-focus-list';
      body.append(focusSearch, focusList);
      panel.body.append(header, body);
      focusPanel = panel;
    }
  }
  focusSearch.value = '';
  boardCache = null;
  renderFocusList();
  focusPanel.show();
  document.body.appendChild(focusPanel.host);
  centerNotice(focusPanel);
  focusSearch.focus();
  if (!focusProgressTimer) focusProgressTimer = setInterval(updateFocusProgress, 2500);
}

// Small top-center messages: loading spinner, off-palette alert, load failure.
let toastEl = null;
let toastTimer = 0;
let templateLoadPromise = null;
let templateLoadFailed = false;
function hideToast() {
  if (toastTimer) {
    clearTimeout(toastTimer);
    toastTimer = 0;
  }
  if (toastEl) {
    toastEl.remove();
    toastEl = null;
  }
}
function showToast(parts, autoHideMs) {
  if (!pulseStyle.isConnected) document.head.appendChild(pulseStyle);
  hideToast();
  const el = document.createElement('div');
  el.className = 'charity-toast';
  for (const part of parts) el.appendChild(part);
  document.body.appendChild(el);
  toastEl = el;
  if (autoHideMs) toastTimer = setTimeout(hideToast, autoHideMs);
  return el;
}
function toastText(text) {
  const span = document.createElement('span');
  span.textContent = text;
  return span;
}
function toastClose() {
  const button = document.createElement('button');
  button.className = 'charity-toast-close';
  button.textContent = 'x';
  button.setAttribute('aria-label', 'Dismiss');
  button.addEventListener('click', hideToast);
  return button;
}
function showOffPaletteAlert(color) {
  const swatch = document.createElement('div');
  swatch.className = 'charity-toast-swatch';
  swatch.style.backgroundColor = `rgb(${color.join(',')})`;
  const hex = '#' + color.map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
  showToast([swatch, toastText(`Color ${hex} is not in the palette`), toastClose()], 7000);
}
// Shows a spinner from the moment a template link is detected until the template has been drawn.
async function watchTemplateLoading() {
  const spinner = document.createElement('div');
  spinner.className = 'charity-spinner';
  const el = showToast([spinner, toastText('Loading template...')], 0);
  const deadline = Date.now() + 120000;
  while (!templateLoadPromise && Date.now() < deadline) await sleep(200);
  let timedOut = !templateLoadPromise;
  if (templateLoadPromise) {
    timedOut = (await Promise.race([templateLoadPromise.then(() => false), sleep(Math.max(0, deadline - Date.now())).then(() => true)])) === true;
  }
  if (!timedOut && !templateLoadFailed) {
    await nextFrame();
    await nextFrame();
  }
  if (toastEl === el) hideToast();
  if (timedOut || templateLoadFailed) showToast([toastText('Template failed to load'), toastClose()], 8000);
}
var _tmpl$$3 = /*#__PURE__*/web.template(`<div class=charity-panel-body><div class=charity-panel-body-setting-header><h2>Show Overlay</h2><button class=charity-setting-keybind></button></div><div class=charity-panel-body-setting-header><h2>Increase Dot Size</h2><button class=charity-setting-keybind></button></div><div class=charity-panel-body-setting-header><h2>Decrease Dot Size</h2><button class=charity-setting-keybind></button></div><div class=charity-panel-body-setting-header><h2>Contact Info</h2><button class=charity-setting-keybind></button></div><div class=charity-panel-body-setting-header><h2>Open Settings</h2><button class=charity-setting-keybind>`);
const [changingKeybind, setChangingKeybind] = solidJs.createSignal('');
let showOverlayKeybind;
let setShowOverlayKeybind;
let dotSizeIncreaseKeybind;
let setDotSizeIncreaseKeybind;
let dotSizeDecreaseKeybind;
let setDotSizeDecreaseKeybind;
let contactInfoKeybind;
let setContactInfoKeybind;
let openSettingsKeybind;
let setOpenSettingsKeybind;
async function init$4() {
  [showOverlayKeybind, setShowOverlayKeybind] = solidJs.createSignal(await GM.getValue('showOverlayKeybind', {
    display: 'V',
    register: 'v'
  }));
  [dotSizeIncreaseKeybind, setDotSizeIncreaseKeybind] = solidJs.createSignal(await GM.getValue('dotSizeIncreaseKeybind', {
    display: 'PageUp',
    register: 'pageup'
  }));
  [dotSizeDecreaseKeybind, setDotSizeDecreaseKeybind] = solidJs.createSignal(await GM.getValue('dotSizeDecreaseKeybind', {
    display: 'PageDown',
    register: 'pagedown'
  }));
  [contactInfoKeybind, setContactInfoKeybind] = solidJs.createSignal(await GM.getValue('contactInfoKeybind', {
    display: 'C',
    register: 'c'
  }));
  [openSettingsKeybind, setOpenSettingsKeybind] = solidJs.createSignal(await GM.getValue('openSettingsKeybind', {
    display: 'T',
    register: 't'
  }));
}
function KeybindsBody() {
  return (() => {
    var _el$ = _tmpl$$3(),
      _el$2 = _el$.firstChild,
      _el$3 = _el$2.firstChild,
      _el$4 = _el$3.nextSibling,
      _el$5 = _el$2.nextSibling,
      _el$6 = _el$5.firstChild,
      _el$7 = _el$6.nextSibling,
      _el$8 = _el$5.nextSibling,
      _el$9 = _el$8.firstChild,
      _el$0 = _el$9.nextSibling,
      _el$1 = _el$8.nextSibling,
      _el$10 = _el$1.firstChild,
      _el$11 = _el$10.nextSibling,
      _el$12 = _el$1.nextSibling,
      _el$13 = _el$12.firstChild,
      _el$14 = _el$13.nextSibling;
    _el$4.$$focusout = resetChangingKeybind;
    _el$4.$$click = () => {
      setChangingKeybind('showOverlay');
    };
    _el$4.$$keydown = setKeybind;
    web.insert(_el$4, web.createComponent(solidJs.Show, {
      get when() {
        return changingKeybind() === 'showOverlay';
      },
      children: "..."
    }), null);
    web.insert(_el$4, web.createComponent(solidJs.Show, {
      get when() {
        return changingKeybind() !== 'showOverlay';
      },
      get children() {
        return showOverlayKeybind().display;
      }
    }), null);
    _el$7.$$focusout = resetChangingKeybind;
    _el$7.$$click = () => {
      setChangingKeybind('dotSizeIncrease');
    };
    _el$7.$$keydown = setKeybind;
    web.insert(_el$7, web.createComponent(solidJs.Show, {
      get when() {
        return changingKeybind() === 'dotSizeIncrease';
      },
      children: "..."
    }), null);
    web.insert(_el$7, web.createComponent(solidJs.Show, {
      get when() {
        return changingKeybind() !== 'dotSizeIncrease';
      },
      get children() {
        return dotSizeIncreaseKeybind().display;
      }
    }), null);
    _el$0.$$focusout = resetChangingKeybind;
    _el$0.$$click = () => {
      setChangingKeybind('dotSizeDecrease');
    };
    _el$0.$$keydown = setKeybind;
    web.insert(_el$0, web.createComponent(solidJs.Show, {
      get when() {
        return changingKeybind() === 'dotSizeDecrease';
      },
      children: "..."
    }), null);
    web.insert(_el$0, web.createComponent(solidJs.Show, {
      get when() {
        return changingKeybind() !== 'dotSizeDecrease';
      },
      get children() {
        return dotSizeDecreaseKeybind().display;
      }
    }), null);
    _el$11.$$focusout = resetChangingKeybind;
    _el$11.$$click = () => {
      setChangingKeybind('contactInfo');
    };
    _el$11.$$keydown = setKeybind;
    web.insert(_el$11, web.createComponent(solidJs.Show, {
      get when() {
        return changingKeybind() === 'contactInfo';
      },
      children: "..."
    }), null);
    web.insert(_el$11, web.createComponent(solidJs.Show, {
      get when() {
        return changingKeybind() !== 'contactInfo';
      },
      get children() {
        return contactInfoKeybind().display;
      }
    }), null);
    _el$14.$$focusout = resetChangingKeybind;
    _el$14.$$click = () => {
      setChangingKeybind('openSettings');
    };
    _el$14.$$keydown = setKeybind;
    web.insert(_el$14, web.createComponent(solidJs.Show, {
      get when() {
        return changingKeybind() === 'openSettings';
      },
      children: "..."
    }), null);
    web.insert(_el$14, web.createComponent(solidJs.Show, {
      get when() {
        return changingKeybind() !== 'openSettings';
      },
      get children() {
        return openSettingsKeybind().display;
      }
    }), null);
    return _el$;
  })();
}
function setKeybind(e) {
  if (changingKeybind() === '') return;
  e.preventDefault();
  if (!e.key || ['ctrl', 'control', 'shift', 'alt', 'meta', 'cmd'].includes(e.key.toLowerCase())) return;
  const shortcutKey = shortcut__namespace.buildKey({
    base: e.key,
    modifierState: {
      c: e.ctrlKey,
      s: e.shiftKey,
      a: e.altKey,
      m: e.metaKey
    },
    caseSensitive: false
  }).replace(/^i:/, '');
  const shortcutComponents = shortcutKey.split('-');
  let displayKey = '';
  if (shortcutComponents[0] === 'm' && shortcutComponents.length > 1) {
    displayKey += 'Meta + ';
    shortcutComponents.shift();
  }
  if (shortcutComponents[0] === 'c' && shortcutComponents.length > 1) {
    displayKey += 'Ctrl + ';
    shortcutComponents.shift();
  }
  if (shortcutComponents[0] === 's' && shortcutComponents.length > 1) {
    displayKey += 'Shift + ';
    shortcutComponents.shift();
  }
  if (shortcutComponents[0] === 'a' && shortcutComponents.length > 1) {
    displayKey += 'Alt + ';
    shortcutComponents.shift();
  }
  const keyCode = e.code.replace(/^Key|Digit/, '').charAt(0).toUpperCase() + e.code.replace(/^Key|Digit/, '').slice(1);
  displayKey += keyCode === '' ? e.key : keyCode;
  if (changingKeybind() === 'showOverlay') {
    if (e.key === 'Escape' && !e.ctrlKey && !e.shiftKey && !e.altKey && !e.metaKey) {
      setShowOverlayKeybind({
        display: 'None',
        register: ''
      });
      GM.setValue('showOverlayKeybind', showOverlayKeybind());
    } else {
      setShowOverlayKeybind({
        display: displayKey,
        register: shortcutKey
      });
      GM.setValue('showOverlayKeybind', showOverlayKeybind());
    }
  }
  if (changingKeybind() === 'dotSizeIncrease') {
    if (e.key === 'Escape' && !e.ctrlKey && !e.shiftKey && !e.altKey && !e.metaKey) {
      setDotSizeIncreaseKeybind({
        display: 'None',
        register: ''
      });
      GM.setValue('dotSizeIncreaseKeybind', dotSizeIncreaseKeybind());
    } else {
      setDotSizeIncreaseKeybind({
        display: displayKey,
        register: shortcutKey
      });
      GM.setValue('dotSizeIncreaseKeybind', dotSizeIncreaseKeybind());
    }
  }
  if (changingKeybind() === 'dotSizeDecrease') {
    if (e.key === 'Escape' && !e.ctrlKey && !e.shiftKey && !e.altKey && !e.metaKey) {
      setDotSizeDecreaseKeybind({
        display: 'None',
        register: ''
      });
      GM.setValue('dotSizeDecreaseKeybind', dotSizeDecreaseKeybind());
    } else {
      setDotSizeDecreaseKeybind({
        display: displayKey,
        register: shortcutKey
      });
      GM.setValue('dotSizeDecreaseKeybind', dotSizeDecreaseKeybind());
    }
  }
  if (changingKeybind() === 'contactInfo') {
    if (e.key === 'Escape' && !e.ctrlKey && !e.shiftKey && !e.altKey && !e.metaKey) {
      setContactInfoKeybind({
        display: 'None',
        register: ''
      });
      GM.setValue('contactInfoKeybind', contactInfoKeybind());
    } else {
      setContactInfoKeybind({
        display: displayKey,
        register: shortcutKey
      });
      GM.setValue('contactInfoKeybind', contactInfoKeybind());
    }
  }
  if (changingKeybind() === 'openSettings') {
    if (e.key === 'Escape' && !e.ctrlKey && !e.shiftKey && !e.altKey && !e.metaKey) {
      setOpenSettingsKeybind({
        display: 'None',
        register: ''
      });
      GM.setValue('openSettingsKeybind', openSettingsKeybind());
    } else {
      setOpenSettingsKeybind({
        display: displayKey,
        register: shortcutKey
      });
      GM.setValue('openSettingsKeybind', openSettingsKeybind());
    }
  }
  setChangingKeybind('');
}
function resetChangingKeybind() {
  setChangingKeybind('');
}
web.delegateEvents(["keydown", "click", "focusout"]);

var _tmpl$$2 = /*#__PURE__*/web.template(`<div><p class=charity-contact-panel-line>Artwork: </p><p class=charity-contact-panel-line>Faction: </p><p class=charity-contact-panel-line>Contact: </p><p class=charity-contact-panel-subtext>(Press [<!>] to hide)`);
const contactPanel = ui.getPanel({
  className: 'charity-contact-info',
  shadow: false,
  theme: 'dark'
});
contactPanel.body.classList.add('charity-contact-panel');
let contactPanelOpen = false;
function openContactPanel() {
  if (!contactPanelOpen) {
    contactPanel.show();
    document.body.parentElement.appendChild(contactPanel.host);
    centerContactPanel();
    contactPanelOpen = true;
  }
}
function closeContactPanel() {
  contactPanel.hide();
  contactPanelOpen = false;
}
let templateName = '';
let faction = '';
let contact = '';
solidJs.createEffect(() => {
  if (templateName === templateName$1()) return;
  if (faction === faction$1()) return;
  if (contact === contact$1()) return;
  centerContactPanel();
  templateName = templateName$1();
  faction = faction$1();
  contact = contact$1();
});
solidJs.createEffect(() => {
  if (contactVisible()) {
    contactPanel.wrapper.style.display = '';
    centerContactPanel();
  } else {
    contactPanel.wrapper.style.display = 'none';
  }
});
function centerContactPanel() {
  const {
    width
  } = contactPanel.body.getBoundingClientRect();
  const x = window.innerWidth / 2 - width / 2;
  contactPanel.wrapper.style.inset = `28px auto auto ${x}px`;
}
async function init$3() {
  function ContactPanel() {
    return (() => {
      var _el$ = _tmpl$$2(),
        _el$2 = _el$.firstChild;
        _el$2.firstChild;
        var _el$4 = _el$2.nextSibling;
        _el$4.firstChild;
        var _el$6 = _el$4.nextSibling;
        _el$6.firstChild;
        var _el$8 = _el$6.nextSibling,
        _el$9 = _el$8.firstChild,
        _el$1 = _el$9.nextSibling;
        _el$1.nextSibling;
      web.insert(_el$2, () => templateName$1(), null);
      web.insert(_el$4, () => faction$1(), null);
      web.insert(_el$6, () => contact$1(), null);
      web.insert(_el$8, () => contactInfoKeybind().display, _el$1);
      return _el$;
    })();
  }
  web.render(ContactPanel, contactPanel.body);
  document.documentElement.addEventListener('mousemove', e => {
    if (!e.isTrusted) return;
    updateContactPosition(e);
  });
}

const DEFAULT_SOUND_URL = 'https://pxls.daavko.moe/sounds/wan-wan.mp3';
const PIXEL_COUNT_SELECTORS = ['#placeable-count', '#placeableCount-cursor', '#available-pixels', '#availablePixels'];
const LUDWIG_HOST = /(^|\.)ludwig\.gg$/i;
let enabled = false;
let soundUrl = DEFAULT_SOUND_URL;
let lastCount = null;
let initialized = false;
let intervalId = null;
function parsePixelCount(text) {
  if (!text) return null;
  const normalized = text.trim();
  if (!normalized || normalized.toUpperCase() === 'N/A') return null;
  const match = normalized.match(/-?\d+/);
  if (!match) return null;
  const count = parseInt(match[0], 10);
  return Number.isFinite(count) ? count : null;
}
function getLudwigPixelCount() {
  if (!LUDWIG_HOST.test(window.location.hostname)) return null;
  const bottomBar = document.querySelector('div.fixed.bottom-2');
  if (!bottomBar) return null;
  const text = (bottomBar.innerText || '').replace(/\s+/g, ' ').trim().toLowerCase();
  if (!text) return null;
  if (text.includes('log in to place pixels') || text.includes('connecting to canvas')) return null;
  if (text.includes('free pixel ready')) return 1;
  if (text.includes('next free pixel in')) return 0;
  if (text.includes("you're banned from placing pixels") || text.includes('canvas is paused')) return 0;

  // Fallback: a "Place" action button in the bottom bar usually means a pixel is available.
  const placeButton = Array.from(bottomBar.querySelectorAll('button')).find(button => {
    var _button$textContent;
    return ((_button$textContent = button.textContent) == null ? void 0 : _button$textContent.replace(/\s+/g, ' ').trim().toLowerCase()) === 'place';
  });
  if (placeButton) return 1;
  return null;
}
function getPixelCount() {
  for (const selector of PIXEL_COUNT_SELECTORS) {
    const elements = document.querySelectorAll(selector);
    for (const element of elements) {
      const count = parsePixelCount(element.textContent);
      if (count !== null) return count;
    }
  }
  return getLudwigPixelCount();
}
async function playAudioBlob(url) {
  const response = await fetch({
    method: 'GET',
    url,
    responseType: 'blob'
  });
  const blob = response.response;
  if (!blob) throw new Error('No audio blob');
  const objectUrl = URL.createObjectURL(blob);
  try {
    const audio = new Audio(objectUrl);
    await audio.play();
    await new Promise(resolve => {
      audio.addEventListener('ended', () => resolve(), {
        once: true
      });
      audio.addEventListener('error', () => resolve(), {
        once: true
      });
    });
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
function showNotification() {
  try {
    // Prefer userscript-native notification when available.
    const gm = globalThis.GM;
    if (gm != null && gm.notification) {
      gm.notification({
        title: 'Charity Overlay',
        text: 'A pixel is available!',
        silent: true,
        timeout: 8000
      });
      return;
    }
  } catch (e) {
    // ignore
  }
  try {
    if (typeof Notification === 'undefined') return;
    if (Notification.permission !== 'granted') return;
    const n = new Notification('Charity Overlay', {
      body: 'A pixel is available!',
      silent: true
    });
    setTimeout(() => n.close(), 8000);
  } catch (e) {
    // ignore
  }
}
async function requestNotificationPermission() {
  try {
    const gm = globalThis.GM;
    if (gm != null && gm.notification) return; // no browser permission prompt needed
  } catch (e) {
    // ignore
  }
  try {
    if (typeof Notification === 'undefined') return;
    if (Notification.permission === 'default') await Notification.requestPermission();
  } catch (e) {
    // ignore
  }
}
async function playAlertSound(url = soundUrl) {
  const target = url.trim() || DEFAULT_SOUND_URL;
  // Also show a browser notification so the alert is visible when the tab is inactive.
  showNotification();
  try {
    const audio = new Audio(target);
    await audio.play();
    return;
  } catch (e) {
    // Fall back to GM.xmlHttpRequest for pages where direct audio loading is blocked.
  }
  try {
    await playAudioBlob(target);
  } catch (e) {
    console.warn('[Charity] Failed to play pixel alert sound:', e);
  }
}
function checkForRegrowth() {
  if (!enabled) return;
  const count = getPixelCount();
  if (count === null) return;
  if (!initialized) {
    lastCount = count;
    initialized = true;
    return;
  }
  if (lastCount !== null && count > lastCount) {
    void playAlertSound();
  }
  lastCount = count;
}
function setEnabled(value) {
  enabled = value;
  if (!enabled) {
    lastCount = null;
    initialized = false;
    return;
  }
  void requestNotificationPermission();
  // Re-initialize from the current count so enabling doesn't immediately alert.
  initialized = false;
  checkForRegrowth();
}
function setSoundUrl(url) {
  soundUrl = url.trim() || DEFAULT_SOUND_URL;
}
function getDefaultSoundUrl() {
  return DEFAULT_SOUND_URL;
}
const POLL_MS = 1500;
function startWorker() {
  const src = `setInterval(() => postMessage('tick'), ${POLL_MS});`;
  const make = url => {
    const worker = new Worker(url);
    worker.onmessage = () => checkForRegrowth();
    worker.onerror = () => {
      // If the worker dies, keep checking on the main thread.
      if (intervalId !== 2) {
        intervalId = 2;
        window.setInterval(checkForRegrowth, POLL_MS);
      }
    };
  };
  try {
    const url = URL.createObjectURL(new Blob([src], {
      type: 'text/javascript'
    }));
    make(url);
    return true;
  } catch (e) {
    // try data URL
  }
  try {
    make(`data:text/javascript,${encodeURIComponent(src)}`);
    return true;
  } catch (e) {
    // ignore
  }
  return false;
}
function startTicker() {
  // Background tabs throttle window timers heavily; a worker timer is more reliable.
  const ok = startWorker();
  if (!ok) {
    window.setInterval(checkForRegrowth, POLL_MS);
  }
}
function init$2() {
  if (intervalId !== null) return;
  intervalId = 1; // mark as started
  startTicker();
  // Also poll on the main thread as a fallback (helps when workers are restricted).
  window.setInterval(checkForRegrowth, POLL_MS * 2);
  document.addEventListener('visibilitychange', () => {
    checkForRegrowth();
  });
  window.addEventListener('focus', () => {
    checkForRegrowth();
  });
}

var _tmpl$$1 = /*#__PURE__*/web.template(`<img>`),
  _tmpl$2$1 = /*#__PURE__*/web.template(`<div class=charity-panel-back><img>`),
  _tmpl$3 = /*#__PURE__*/web.template(`<div class=charity-panel-body-setting-header><h2>Settings Icon</h2><input type=checkbox class=charity-setting-toggle>`),
  _tmpl$4 = /*#__PURE__*/web.template(`<div class=charity-panel-body-setting-header><h2>Alert Sound URL`),
  _tmpl$5 = /*#__PURE__*/web.template(`<div class=charity-setting-inline-row><input type=text class=charity-setting-text><button class=charity-setting-button>Test`),
  _tmpl$6 = /*#__PURE__*/web.template(`<div class=charity-panel-body><button class=charity-setting-button><img>Keybinds...</button><div class=charity-panel-body-setting-header><h2>Show Overlay</h2><input type=checkbox class=charity-setting-toggle></div><div class=charity-panel-body-setting-header><h2>Dot Size</h2><h2></h2></div><input class=charity-setting-range type=range min=0 max=6 step=1><div class=charity-panel-body-setting-header><h2>Contact Info</h2><input type=checkbox class=charity-setting-toggle></div><div class=charity-panel-body-setting-header><h2>Check For Updates</h2><input type=checkbox class=charity-setting-toggle></div><div class=charity-panel-body-setting-header><h2>Pixel Alert</h2><input type=checkbox class=charity-setting-toggle>`),
  _tmpl$7 = /*#__PURE__*/web.template(`<div class=charity-settings-container><div><h2></h2><div class=charity-panel-close><img></div></div><div class=charity-panel-footer><div class=charity-panel-footer-credits><span>Made&nbsp;with&nbsp;❤️&nbsp;by</span><ul><li><span>Mikarific&nbsp;from&nbsp;</span><a href=https://pride.place/ target=_blank><img>&nbsp;<span>r/PlacePride</span></a>.</li><li><span>April&nbsp;&&nbsp;Endu&nbsp;from&nbsp;</span><a href=https://osu.place/ target=_blank><img>&nbsp;<span>r/osuplace</span></a>.</li></ul></div><div class=charity-panel-footer-branding><div><img></div><a href=https://discord.gg/anBdazHcrH target=_blank><img></a><a href=https://github.com/PlaceCharity/Charity target=_blank><img>`);
const _tmplColorHelp = /*#__PURE__*/web.template(`<div class=charity-panel-body-setting-header><h2>Color Help</h2><select class=charity-setting-text style=width:auto><option value=manual>Manual</option><option value=identify>Identify color</option><option value=auto>Auto select`);
const _tmplFocus = /*#__PURE__*/web.template(`<button class=charity-setting-button style=margin-top:8px>Focus on item...`);
const _tmplOutline = /*#__PURE__*/web.template(`<div class=charity-panel-body-setting-header><h2>Selected Outline</h2><input type=checkbox class=charity-setting-toggle>`);
const _tmplPulse = /*#__PURE__*/web.template(`<div class=charity-panel-body-setting-header><h2>Pulse Template</h2><input type=checkbox class=charity-setting-toggle>`);
if (!windowIsEmbedded()) {
  if (menuCommandSupport()) {
    GM.registerMenuCommand('Open Settings', () => GM.setValue('openSettings', true));
  }
}
async function init$1() {
  const settingsIconResource = await settings;
  const closeIconResource = await close;
  const backIconResource = await back;
  const keyboardIconResource = await keyboard;
  const versionResource = await version;
  const discordIconResource = await discord;
  const githubIconResource = await github;
  const charityLogoResource = await charityLogo;
  const factionPrideResource = await factionPride;
  const factionOsuResource = await factionOsu;
  const [showOverlay$1, setShowOverlay] = solidJs.createSignal(await GM.getValue('showOverlay', true));
  const [dotSize, setDotSize] = solidJs.createSignal(await GM.getValue('dotSize', 2));
  const [contactInfo, setContactInfo] = solidJs.createSignal(await GM.getValue('contactInfo', false));
  const [settingsIconEnabled, setSettingsIconEnabled] = solidJs.createSignal(await GM.getValue('settingsIconEnabled', true));
  const [checkForUpdates, setCheckForUpdates] = solidJs.createSignal(await GM.getValue('checkForUpdates', true));
  const [pixelAlertEnabled, setPixelAlertEnabled] = solidJs.createSignal(await GM.getValue('pixelAlertEnabled', false));
  const [pixelAlertSoundUrl, setPixelAlertSoundUrl] = solidJs.createSignal(await GM.getValue('pixelAlertSoundUrl', getDefaultSoundUrl()));
  const [colorModeSetting, setColorModeSetting] = solidJs.createSignal(await GM.getValue('colorMode', 'manual'));
  const [outlineSetting, setOutlineSetting] = solidJs.createSignal(await GM.getValue('selectedOutline', true));
  const [pulse, setPulseSetting] = solidJs.createSignal(await GM.getValue('pulseTemplate', false));
  solidJs.createEffect(() => {
    colorMode = colorModeSetting();
  });
  solidJs.createEffect(() => {
    outlineEnabled = outlineSetting();
  });
  solidJs.createEffect(() => {
    setPulse(pulse());
  });
  solidJs.createEffect(() => {
    if (showOverlay$1()) {
      showOverlay();
    } else {
      hideOverlay();
    }
  });
  solidJs.createEffect(() => {
    updateOverlayCanvas(dotSize());
  });
  solidJs.createEffect(() => {
    if (contactInfo()) {
      openContactPanel();
    } else {
      closeContactPanel();
    }
  });
  solidJs.createEffect(() => {
    setSoundUrl(pixelAlertSoundUrl());
    setEnabled(pixelAlertEnabled());
  });
  await init$4();
  if (valueChangeListenerSupport()) {
    GM.addValueChangeListener('openSettings', (key, oldValue, newValue) => {
      if (newValue) {
        openSettings();
        GM.deleteValue('openSettings');
      }
    });
  } else {
    setInterval(async () => {
      if (await GM.getValue('openSettings')) {
        openSettings();
        GM.deleteValue('openSettings');
      }
    }, 500);
  }
  const settingsIcon = ui.getPanel({
    className: 'charity-panel',
    shadow: false,
    theme: 'dark'
  });
  settingsIcon.setMovable(true);
  settingsIcon.body.classList.add('charity-settings-icon');
  if (settingsIconEnabled()) {
    web.render(() => {
      let disableClick = false;
      return (() => {
        var _el$ = _tmpl$$1();
        _el$.$$click = () => {
          if (!disableClick) openSettings();
          disableClick = false;
        };
        _el$.$$mousemove = e => {
          if (e.buttons !== 0) disableClick = true;
        };
        web.setAttribute(_el$, "src", settingsIconResource);
        return _el$;
      })();
    }, settingsIcon.body);
    settingsIcon.show();
    settingsIcon.wrapper.style.inset = `87px auto auto ${window.innerWidth - 60}px`;
  }
  const settingsPanel = ui.getPanel({
    className: 'charity-panel',
    shadow: false,
    theme: 'dark'
  });
  settingsPanel.body.classList.add('charity-settings-panel');
  const [fadeShown, setFadeShown] = solidJs.createSignal(false);
  const [keybindPanelOpen, setKeybindPanelOpen] = solidJs.createSignal(false);
  let settingsPanelOpen = false;
  function openSettings() {
    if (!settingsPanelOpen) {
      settingsIcon.hide();
      settingsPanel.show();
      document.body.appendChild(settingsPanel.host);
      settingsPanelOpen = !settingsPanelOpen;
    }
  }
  function closeSettings() {
    settingsPanel.hide();
    if (settingsIconEnabled()) settingsIcon.show();
    settingsPanelOpen = false;
  }
  function SettingsPanel() {
    const versionCanvas = document.createElement('canvas');
    const versionCtx = versionCanvas.getContext('2d');
    const versionImage = new Image();
    versionImage.src = versionResource;
    versionImage.onload = () => {
      let versionWidth = 9;
      const versionCharacters = [...GM.info.script.version];
      for (let i = 0; i < versionCharacters.length; i++) {
        if (['.'].includes(versionCharacters[i])) versionWidth += 3;
        if (['1'].includes(versionCharacters[i])) versionWidth += 4;
        if (['7'].includes(versionCharacters[i])) versionWidth += 7;
        if (['2', '5'].includes(versionCharacters[i])) versionWidth += 8;
        if (['0', '3', '4', '6', '8', '9'].includes(versionCharacters[i])) versionWidth += 9;
      }
      versionCanvas.width = versionWidth;
      versionCanvas.height = 16;
      let versionCursor = 9;
      versionCtx.drawImage(versionImage, 0, 0, 9, 16, 0, 0, 9, 16);
      for (let i = 0; i < versionCharacters.length; i++) {
        if (versionCharacters[i] === '.') versionCtx.drawImage(versionImage, 9, 0, 3, 16, versionCursor, 0, 3, 16);
        if (versionCharacters[i] === '0') versionCtx.drawImage(versionImage, 12, 0, 9, 16, versionCursor, 0, 9, 16);
        if (versionCharacters[i] === '1') versionCtx.drawImage(versionImage, 21, 0, 4, 16, versionCursor, 0, 4, 16);
        if (versionCharacters[i] === '2') versionCtx.drawImage(versionImage, 25, 0, 8, 16, versionCursor, 0, 8, 16);
        if (versionCharacters[i] === '3') versionCtx.drawImage(versionImage, 33, 0, 9, 16, versionCursor, 0, 9, 16);
        if (versionCharacters[i] === '4') versionCtx.drawImage(versionImage, 42, 0, 9, 16, versionCursor, 0, 9, 16);
        if (versionCharacters[i] === '5') versionCtx.drawImage(versionImage, 51, 0, 8, 16, versionCursor, 0, 8, 16);
        if (versionCharacters[i] === '6') versionCtx.drawImage(versionImage, 59, 0, 9, 16, versionCursor, 0, 9, 16);
        if (versionCharacters[i] === '7') versionCtx.drawImage(versionImage, 68, 0, 7, 16, versionCursor, 0, 7, 16);
        if (versionCharacters[i] === '8') versionCtx.drawImage(versionImage, 75, 0, 9, 16, versionCursor, 0, 9, 16);
        if (versionCharacters[i] === '9') versionCtx.drawImage(versionImage, 84, 0, 9, 16, versionCursor, 0, 9, 16);
        if (['.'].includes(versionCharacters[i])) versionCursor += 3;
        if (['1'].includes(versionCharacters[i])) versionCursor += 4;
        if (['7'].includes(versionCharacters[i])) versionCursor += 7;
        if (['2', '5'].includes(versionCharacters[i])) versionCursor += 8;
        if (['0', '3', '4', '6', '8', '9'].includes(versionCharacters[i])) versionCursor += 9;
      }
    };
    return (() => {
      var _el$2 = _tmpl$7(),
        _el$3 = _el$2.firstChild,
        _el$6 = _el$3.firstChild,
        _el$7 = _el$6.nextSibling,
        _el$8 = _el$7.firstChild,
        _el$33 = _el$3.nextSibling,
        _el$34 = _el$33.firstChild,
        _el$35 = _el$34.firstChild,
        _el$36 = _el$35.nextSibling,
        _el$37 = _el$36.firstChild,
        _el$38 = _el$37.firstChild,
        _el$39 = _el$38.nextSibling,
        _el$40 = _el$39.firstChild,
        _el$41 = _el$37.nextSibling,
        _el$42 = _el$41.firstChild,
        _el$43 = _el$42.nextSibling,
        _el$44 = _el$43.firstChild,
        _el$45 = _el$34.nextSibling,
        _el$46 = _el$45.firstChild,
        _el$47 = _el$46.firstChild,
        _el$48 = _el$46.nextSibling,
        _el$49 = _el$48.firstChild,
        _el$50 = _el$48.nextSibling,
        _el$51 = _el$50.firstChild;
      web.insert(_el$3, web.createComponent(solidJs.Show, {
        get when() {
          return keybindPanelOpen();
        },
        get children() {
          var _el$4 = _tmpl$2$1(),
            _el$5 = _el$4.firstChild;
          _el$4.$$click = () => setKeybindPanelOpen(false);
          web.setAttribute(_el$5, "src", backIconResource);
          return _el$4;
        }
      }), _el$6);
      web.insert(_el$6, () => keybindPanelOpen() ? 'Keybinds' : 'Charity Settings');
      _el$7.$$click = closeSettings;
      web.setAttribute(_el$8, "src", closeIconResource);
      web.insert(_el$2, web.createComponent(solidJs.Show, {
        get when() {
          return !keybindPanelOpen();
        },
        get children() {
          var _el$9 = _tmpl$6(),
            _el$0 = _el$9.firstChild,
            _el$1 = _el$0.firstChild,
            _el$10 = _el$0.nextSibling,
            _el$11 = _el$10.firstChild,
            _el$12 = _el$11.nextSibling,
            _el$13 = _el$10.nextSibling,
            _el$14 = _el$13.firstChild,
            _el$15 = _el$14.nextSibling,
            _el$16 = _el$13.nextSibling,
            _el$17 = _el$16.nextSibling,
            _el$18 = _el$17.firstChild,
            _el$19 = _el$18.nextSibling,
            _el$23 = _el$17.nextSibling,
            _el$24 = _el$23.firstChild,
            _el$25 = _el$24.nextSibling,
            _el$26 = _el$23.nextSibling,
            _el$27 = _el$26.firstChild,
            _el$28 = _el$27.nextSibling;
          _el$0.$$click = () => {
            setKeybindPanelOpen(true);
          };
          web.setAttribute(_el$1, "src", keyboardIconResource);
          _el$12.$$click = () => {
            setShowOverlay(!showOverlay$1());
            GM.setValue('showOverlay', showOverlay$1());
          };
          web.insert(_el$15, () => ['0', '¼', '⅓', '½', '⅔', '¾', '1'][dotSize()]);
          _el$16.$$input = e => {
            setDotSize(parseInt(e.target.value));
            GM.setValue('dotSize', dotSize());
            updateOverlayCanvas(dotSize());
          };
          _el$19.$$click = () => {
            setContactInfo(!contactInfo());
            GM.setValue('contactInfo', contactInfo());
          };
          web.insert(_el$9, (() => {
            const row = _tmplColorHelp();
            const select = row.lastChild;
            select.addEventListener('change', () => {
              setColorModeSetting(select.value);
              GM.setValue('colorMode', select.value);
            });
            web.effect(() => select.value = colorModeSetting());
            return row;
          })(), _el$17);
          web.insert(_el$9, (() => {
            const row = _tmplOutline();
            const toggle = row.lastChild;
            toggle.$$click = () => {
              setOutlineSetting(!outlineSetting());
              GM.setValue('selectedOutline', outlineSetting());
            };
            web.effect(() => toggle.checked = outlineSetting());
            return row;
          })(), _el$17);
          web.insert(_el$9, (() => {
            const row = _tmplPulse();
            const toggle = row.lastChild;
            toggle.$$click = () => {
              setPulseSetting(!pulse());
              GM.setValue('pulseTemplate', pulse());
            };
            web.effect(() => toggle.checked = pulse());
            return row;
          })(), _el$17);
          web.insert(_el$9, (() => {
            const button = _tmplFocus();
            button.addEventListener('click', () => {
              closeSettings();
              void openFocusPanel();
            });
            return button;
          })(), _el$17);
          web.insert(_el$9, web.createComponent(solidJs.Show, {
            get when() {
              return menuCommandSupport();
            },
            get children() {
              var _el$20 = _tmpl$3(),
                _el$21 = _el$20.firstChild,
                _el$22 = _el$21.nextSibling;
              _el$22.$$click = () => {
                setSettingsIconEnabled(!settingsIconEnabled());
                GM.setValue('settingsIconEnabled', settingsIconEnabled());
              };
              web.effect(() => _el$22.checked = settingsIconEnabled());
              return _el$20;
            }
          }), _el$23);
          _el$25.$$click = () => {
            setCheckForUpdates(!checkForUpdates());
            GM.setValue('checkForUpdates', checkForUpdates());
          };
          _el$28.$$click = () => {
            setPixelAlertEnabled(!pixelAlertEnabled());
            GM.setValue('pixelAlertEnabled', pixelAlertEnabled());
            if (pixelAlertEnabled()) void requestNotificationPermission();
          };
          web.insert(_el$9, web.createComponent(solidJs.Show, {
            get when() {
              return pixelAlertEnabled();
            },
            get children() {
              return [_tmpl$4(), (() => {
                var _el$30 = _tmpl$5(),
                  _el$31 = _el$30.firstChild,
                  _el$32 = _el$31.nextSibling;
                _el$31.$$input = e => {
                  const value = e.currentTarget.value;
                  setPixelAlertSoundUrl(value);
                  GM.setValue('pixelAlertSoundUrl', value);
                };
                _el$32.$$click = () => {
                  void playAlertSound(pixelAlertSoundUrl());
                };
                web.effect(() => _el$31.value = pixelAlertSoundUrl());
                return _el$30;
              })()];
            }
          }), null);
          web.effect(() => _el$12.checked = showOverlay$1());
          web.effect(() => _el$16.value = dotSize());
          web.effect(() => _el$19.checked = contactInfo());
          web.effect(() => _el$25.checked = checkForUpdates());
          web.effect(() => _el$28.checked = pixelAlertEnabled());
          return _el$9;
        }
      }), _el$33);
      web.insert(_el$2, web.createComponent(solidJs.Show, {
        get when() {
          return keybindPanelOpen();
        },
        get children() {
          return web.createComponent(KeybindsBody, {});
        }
      }), _el$33);
      web.setAttribute(_el$40, "src", factionPrideResource);
      web.setAttribute(_el$44, "src", factionOsuResource);
      web.setAttribute(_el$47, "src", charityLogoResource);
      web.insert(_el$46, versionCanvas, null);
      web.setAttribute(_el$49, "src", discordIconResource);
      web.setAttribute(_el$51, "src", githubIconResource);
      web.effect(() => web.className(_el$3, `charity-panel-header ${fadeShown() ? 'charity-panel-header-fade' : ''}`));
      return _el$2;
    })();
  }
  web.render(SettingsPanel, settingsPanel.body);
  settingsPanel.body.addEventListener('scroll', () => {
    if (settingsPanel.body.scrollTop === 0) setFadeShown(false);
    if (settingsPanel.body.scrollTop !== 0) setFadeShown(true);
  });
  document.documentElement.addEventListener('keydown', e => {
    if (!e.key || ['ctrl', 'control', 'shift', 'alt', 'meta', 'cmd'].includes(e.key.toLowerCase())) return;
    const shortcutKey = shortcut__namespace.buildKey({
      base: e.key,
      modifierState: {
        c: e.ctrlKey,
        s: e.shiftKey,
        a: e.altKey,
        m: e.metaKey
      },
      caseSensitive: false
    }).replace(/^i:/, '');
    if (showOverlayKeybind().register === shortcutKey) {
      setShowOverlay(!showOverlay$1());
      GM.setValue('showOverlay', showOverlay$1());
      e.preventDefault();
    }
    if (dotSizeIncreaseKeybind().register === shortcutKey) {
      setDotSize(Math.min(dotSize() + 1, 6));
      GM.setValue('dotSize', dotSize());
      updateOverlayCanvas(dotSize());
      e.preventDefault();
    }
    if (dotSizeDecreaseKeybind().register === shortcutKey) {
      setDotSize(Math.max(dotSize() - 1, 0));
      GM.setValue('dotSize', dotSize());
      updateOverlayCanvas(dotSize());
      e.preventDefault();
    }
    if (contactInfoKeybind().register === shortcutKey) {
      setContactInfo(!contactInfo());
      GM.setValue('contactInfo', contactInfo());
      e.preventDefault();
    }
    if (openSettingsKeybind().register === shortcutKey) {
      if (settingsPanelOpen) {
        closeSettings();
      } else {
        openSettings();
      }
      e.preventDefault();
    }
  });
}
web.delegateEvents(["mousemove", "click", "input"]);

var _tmpl$ = /*#__PURE__*/web.template(`<div><div class=charity-panel-header><h2>Charity is out of date!</h2><div class=charity-panel-close><img></div><p class=charity-panel-text>You are on v<!>! The latest verion is v<!>!</p></div><hr class=charity-panel-divider><div class=charity-panel-changelog><h3>Latest Changelog</h3><ul></ul></div><div class=charity-panel-footer><div class=charity-panel-footer-outdated><button>Continue Anyways</button><a role=button>Update`),
  _tmpl$2 = /*#__PURE__*/web.template(`<li>`);
async function init() {
  const [newestVersion, setNewestVersion] = solidJs.createSignal(GM.info.script.version);
  const [changelog, setChangelog] = solidJs.createSignal([]);
  function semverCompare(current, latest) {
    if (current.startsWith(latest + '-')) return -1;
    if (latest.startsWith(current + '-')) return 1;
    return current.localeCompare(latest, undefined, {
      numeric: true,
      sensitivity: 'case',
      caseFirst: 'upper'
    }) === -1;
  }
  const closeIconResource = await close;
  const outdatedPanel = ui.getPanel({
    className: 'charity-panel',
    shadow: false,
    theme: 'dark'
  });
  outdatedPanel.setMovable(true);
  outdatedPanel.body.classList.add('charity-outdated-panel');
  web.render(OutdatedPanel, outdatedPanel.body);
  let outdatedPanelOpen = false;
  function openOutdatedPanel() {
    if (!outdatedPanelOpen) {
      outdatedPanel.show();
      document.body.appendChild(outdatedPanel.host);
      outdatedPanel.wrapper.style.inset = `0px auto auto 0px`;
      const {
        width,
        height
      } = outdatedPanel.body.getBoundingClientRect();
      const x = window.innerWidth / 2 - width / 2;
      const y = window.innerHeight / 2 - height / 2;
      outdatedPanel.wrapper.style.inset = `${y}px auto auto ${x}px`;
      outdatedPanelOpen = true;
    }
  }
  function closeOutdatedPanel() {
    outdatedPanel.hide();
    outdatedPanelOpen = false;
  }
  function OutdatedPanel() {
    return (() => {
      var _el$ = _tmpl$(),
        _el$2 = _el$.firstChild,
        _el$3 = _el$2.firstChild,
        _el$4 = _el$3.nextSibling,
        _el$5 = _el$4.firstChild,
        _el$6 = _el$4.nextSibling,
        _el$7 = _el$6.firstChild,
        _el$0 = _el$7.nextSibling,
        _el$8 = _el$0.nextSibling,
        _el$1 = _el$8.nextSibling;
        _el$1.nextSibling;
        var _el$10 = _el$2.nextSibling,
        _el$11 = _el$10.nextSibling,
        _el$12 = _el$11.firstChild,
        _el$13 = _el$12.nextSibling,
        _el$14 = _el$11.nextSibling,
        _el$15 = _el$14.firstChild,
        _el$16 = _el$15.firstChild,
        _el$17 = _el$16.nextSibling;
      _el$4.$$click = closeOutdatedPanel;
      web.setAttribute(_el$5, "src", closeIconResource);
      web.insert(_el$6, () => GM.info.script.version, _el$0);
      web.insert(_el$6, newestVersion, _el$1);
      web.insert(_el$13, web.createComponent(solidJs.For, {
        get each() {
          return changelog();
        },
        children: change => (() => {
          var _el$18 = _tmpl$2();
          web.insert(_el$18, change);
          return _el$18;
        })()
      }));
      _el$16.$$click = () => outdatedPanel.hide();
      _el$17.$$click = () => outdatedPanel.hide();
      web.effect(() => {
        var _GM$info$script$downl;
        return web.setAttribute(_el$17, "href", (_GM$info$script$downl = GM.info.script.downloadURL) != null ? _GM$info$script$downl : 'https://raw.githubusercontent.com/arjunrbery/ResourcesCDN/refs/heads/master/tampermonkey/Ludwigcharity.pinned.user.js');
      });
      return _el$;
    })();
  }
  if (await GM.getValue('checkForUpdates', true)) {
    const response = await fetch({
      method: 'GET',
      url: 'https://raw.githubusercontent.com/arjunrbery/ResourcesCDN/refs/heads/master/tampermonkey/Ludwigcharity.pinned.user.js'
    });
    if (response.status !== 200) return;
    const versionMatch = response.responseText.match(/^\/\/ @version\s+(\S+)/m);
    if (!versionMatch) return;
    const version = versionMatch[1];
    if (!semverCompare(GM.info.script.version, version)) return;
    setNewestVersion(version);
    setChangelog([]);
    openOutdatedPanel();
  }
}
web.delegateEvents(["click"]);

let noticePanel = null;
function centerNotice(panel) {
  panel.wrapper.style.inset = `0px auto auto 0px`;
  const {
    width,
    height
  } = panel.body.getBoundingClientRect();
  panel.wrapper.style.inset = `${window.innerHeight / 2 - height / 2}px auto auto ${window.innerWidth / 2 - width / 2}px`;
}
async function showNoTemplateNotice() {
  if (noticePanel) {
    noticePanel.show();
    document.body.appendChild(noticePanel.host);
    centerNotice(noticePanel);
    return;
  }
  const closeIcon = await close;
  if (noticePanel) return;
  const panel = ui.getPanel({
    className: 'charity-panel',
    shadow: false,
    theme: 'dark'
  });
  noticePanel = panel;
  panel.setMovable(true);
  panel.body.classList.add('charity-outdated-panel', 'charity-no-template-panel');
  const header = document.createElement('div');
  header.className = 'charity-panel-header';
  const title = document.createElement('h2');
  title.textContent = 'No template loaded';
  const closeButton = document.createElement('div');
  closeButton.className = 'charity-panel-close';
  const closeImage = document.createElement('img');
  closeImage.src = closeIcon;
  closeButton.appendChild(closeImage);
  const text = document.createElement('p');
  text.className = 'charity-panel-text';
  text.textContent = 'You entered the canvas without a template, so there is no overlay to show. Open the canvas from a template link that includes the charity parameter.';
  header.append(title, closeButton, text);
  const footer = document.createElement('div');
  footer.className = 'charity-panel-footer';
  const footerRow = document.createElement('div');
  footerRow.className = 'charity-panel-footer-outdated';
  const dismissButton = document.createElement('button');
  dismissButton.textContent = 'Dismiss';
  footerRow.appendChild(dismissButton);
  footer.appendChild(footerRow);
  panel.body.append(header, footer);
  const dismiss = () => panel.hide();
  closeButton.addEventListener('click', dismiss);
  dismissButton.addEventListener('click', dismiss);
  panel.show();
  document.body.appendChild(panel.host);
  centerNotice(panel);
}

function addBaseStyle() {
  if (asyncAddStyleSupport()) {
    GM.addStyle(css_248z);
  } else {
    GM_addStyle(css_248z);
  }
}
async function startApp() {
  addBaseStyle();
  // Reset GM values from top window
  if (!windowIsEmbedded()) {
    var _utils$findJSONTempla;
    GM.deleteValue('openSettings');
    GM.deleteValue('canvasFound');
    GM.setValue('jsonTemplate', (_utils$findJSONTempla = findJSONTemplateInURL(window.location)) != null ? _utils$findJSONTempla : '');
  }
  if (!windowIsEmbedded() && findJSONTemplateInURL(window.location)) void watchTemplateLoading();
  init$2();
  initAutoColor();
  await init$5();
  await init$6();
  await init$1();
  await init$3();
  await init();
}

// The site is a single-page app: "Open canvas" changes the URL without reloading, so a page-load
// match on /place never fires. Run on the whole site and watch for arriving on /place instead.
let appStarted = false;
let wasOnPlace = false;
function checkPage() {
  const onPlace = window.location.pathname.startsWith('/place');
  if (onPlace && !wasOnPlace) {
    if (!appStarted) {
      appStarted = true;
      startApp();
    }
    // No ?charity= (or #charity=) parameter: tell the user instead of silently showing nothing.
    if (!windowIsEmbedded() && !findJSONTemplateInURL(window.location)) void showNoTemplateNotice();
  } else if (!onPlace && wasOnPlace) {
    if (noticePanel) noticePanel.hide();
    hideToast();
  }
  wasOnPlace = onPlace;
}
checkPage();
setInterval(checkPage, 500);

})(VM.solid, VM.solid.web, VM, VM.shortcut);
