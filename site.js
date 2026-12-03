/* The pages are complete without scripts. This only keeps the footer year current. */
(function () {
    "use strict";
    var year = document.querySelector("[data-year]");
    if (year) year.textContent = String(new Date().getFullYear());
})();
