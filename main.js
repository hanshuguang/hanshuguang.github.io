/* Progressive enhancement only: the whole list is readable without JS. */
(function () {
  "use strict";

  var list = document.getElementById("pubs");
  if (!list) return;

  var items = Array.prototype.slice.call(list.querySelectorAll(".pub"));
  var filterBox = document.getElementById("filters");
  var chips = filterBox ? [].slice.call(filterBox.querySelectorAll(".chip")) : [];
  var query = document.getElementById("q");
  var yearSel = document.getElementById("year");
  var count = document.getElementById("count");
  var empty = document.getElementById("empty");
  var venue = "*";

  function haystack(el) {
    if (!el._text) el._text = el.textContent.toLowerCase();
    return el._text;
  }

  function apply() {
    var kw = (query && query.value ? query.value : "").trim().toLowerCase();
    var yr = yearSel ? yearSel.value : "*";
    var shown = 0;

    items.forEach(function (el) {
      var okVenue = venue === "*" || el.getAttribute("data-venue") === venue;
      var okYear = yr === "*" || el.getAttribute("data-year") === yr;
      var okKw = kw === "" || haystack(el).indexOf(kw) !== -1;
      var hit = okVenue && okYear && okKw;
      el.hidden = !hit;
      if (hit) shown++;
    });

    if (count) {
      count.textContent = shown === items.length
        ? items.length + " publications"
        : shown + " / " + items.length + " publications";
    }
    if (empty) empty.hidden = shown !== 0;
  }

  chips.forEach(function (btn) {
    btn.addEventListener("click", function () {
      venue = btn.getAttribute("data-venue") || "*";
      chips.forEach(function (b) { b.classList.toggle("is-on", b === btn); });
      apply();
    });
  });

  /* Order venue chips by publication count (desc); "All" stays first, "Other" last.
     Equal counts keep their markup order, so the no-JS fallback looks the same. */
  var tally = {};
  items.forEach(function (el) {
    var v = el.getAttribute("data-venue");
    tally[v] = (tally[v] || 0) + 1;
  });
  if (chips.length) {
    var chipRow = chips[0].parentNode;
    chips.slice().sort(function (a, b) {
      var va = a.getAttribute("data-venue"), vb = b.getAttribute("data-venue");
      if (va === "*") return -1;
      if (vb === "*") return 1;
      if (va === "Other") return 1;
      if (vb === "Other") return -1;
      return (tally[vb] || 0) - (tally[va] || 0);
    }).forEach(function (btn) { chipRow.appendChild(btn); });
  }

  if (query) query.addEventListener("input", apply);
  if (yearSel) yearSel.addEventListener("change", apply);

  var now = document.getElementById("year-now");
  if (now) now.textContent = String(new Date().getFullYear());

  apply();
})();
