// ==UserScript==
// @name           Advent Of Code Easter eggs reveal
// @namespace      https://github.com/wimglenn/userscripts/
// @version        1.0
// @description    Reveals the Easter eggs in the prose even if you haven't completed all puzzles yet
// @author         Wim Jeantine-Glenn
// @include        https://adventofcode.com/*/day/*
// @grant          none
// @updateURL      https://github.com/wimglenn/userscripts/raw/refs/heads/main/adventofcode.com/easter-eggs.user.js
// @downloadURL    https://github.com/wimglenn/userscripts/raw/refs/heads/main/adventofcode.com/easter-eggs.user.js
// ==/UserScript==

(function () {
    'use strict';

    function addStyle() {
        const main = document.querySelector('main');
        if (!main) return;
        const style = document.createElement('style');
        style.textContent = 'article *[title]{border-bottom:1px dotted #ffff66;}';
        main.insertBefore(style, main.firstChild);
    }

    addStyle();
})();
