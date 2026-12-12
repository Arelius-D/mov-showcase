/* ═══════════════════════════════════════════════════
   mov-showcase: five views, one page

   The stack, the map, the CLI session, the TUI screens and the command
   surface are separate files with separate renderers, and this is the only thing that
   knows they all exist.
   The active view lives in the URL hash, so a link can open any of them and
   nothing needs storage.

   Standard tablist behaviour: Left, Right, Home and End move between tabs and
   activate as they go; the inactive tabs are out of the tab order so one Tab
   press leaves the bar.

   Switching to the map re-measures its arcs, because a panel that was hidden
   at load measured every object at nothing.

   One search over every view. Each view registers window.MOV.find[view], a
   function that takes the query, marks what matches in whatever of the view
   is drawn, and returns how many things in it match, counted from its data
   so a view not yet opened still has a count. The count stands beside the
   view's tab while something is typed.
   ═══════════════════════════════════════════════════ */

window.MOV = window.MOV || {};
window.MOV.find = window.MOV.find || {};

(function () {
  "use strict";

  var VIEWS = ["stack", "map", "cli", "tui", "usage"];
  var DEFAULT = "stack";

  var page, tabs, panels, counts, finder;
  var query = "";

  function search(term) {
    query = term.trim().toLowerCase();
    VIEWS.forEach(function (view) {
      var find = window.MOV.find[view];
      var found = typeof find === "function" ? find(query) : null;
      counts[view].textContent = query && typeof found === "number" ? String(found) : "";
    });
  }

  function fromHash() {
    var name = (window.location.hash || "").replace(/^#/, "");
    return VIEWS.indexOf(name) === -1 ? DEFAULT : name;
  }

  function activate(name, focusTab) {
    VIEWS.forEach(function (view) {
      var active = view === name;
      tabs[view].setAttribute("aria-selected", String(active));
      tabs[view].tabIndex = active ? 0 : -1;
      panels[view].hidden = !active;
    });
    page.dataset.view = name;

    if (window.location.hash.replace(/^#/, "") !== name) {
      /* replaceState rather than assigning the hash: no scroll jump, and the
         back button is not filled with tab switches. */
      window.history.replaceState(null, "", "#" + name);
    }

    if (focusTab) tabs[name].focus();

    /* Built once, as the Usage grid is: the stack is static. */
    if (name === "stack" && typeof window.MOV.ladder === "function") {
      window.MOV.ladder(document.getElementById("stack"));
      window.MOV.ladder = null;
    }
    if (name === "map" && typeof window.MOV.arcs === "function") {
      window.MOV.arcs();
    }
    if (name === "cli" && typeof window.MOV.terminal === "function") {
      window.MOV.terminal(document.getElementById("session"));
    }
    if (name === "tui" && typeof window.MOV.screens === "function") {
      window.MOV.screens(document.getElementById("screens"));
    }
    /* Built once. The grid is static, and rebuilding it on every visit would
       throw away an open help page. */
    if (name === "usage" && typeof window.MOV.usage === "function") {
      window.MOV.usage();
      window.MOV.usage = null;
    }

    /* A view drawn just now has not seen the query yet. */
    if (query && typeof window.MOV.find[name] === "function") {
      window.MOV.find[name](query);
    }
  }

  function keys(event) {
    var current = VIEWS.indexOf(page.dataset.view);
    var next = null;
    if (event.key === "ArrowRight") next = (current + 1) % VIEWS.length;
    if (event.key === "ArrowLeft") next = (current - 1 + VIEWS.length) % VIEWS.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = VIEWS.length - 1;
    if (next === null) return;
    event.preventDefault();
    activate(VIEWS[next], true);
  }

  window.addEventListener("DOMContentLoaded", function () {
    page = document.querySelector(".page");
    tabs = {};
    panels = {};
    counts = {};
    VIEWS.forEach(function (view) {
      tabs[view] = document.getElementById("tab-" + view);
      panels[view] = document.getElementById("view-" + view);
      counts[view] = document.getElementById("count-" + view);
      tabs[view].addEventListener("click", function () {
        activate(view, false);
      });
    });
    document.querySelector(".tabs").addEventListener("keydown", keys);

    finder = document.getElementById("search");
    finder.addEventListener("input", function () {
      search(finder.value);
    });
    /* Escape clears the field before it reaches the document listener, which
       would otherwise only ever close Usage's help page. */
    finder.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || !finder.value) return;
      event.stopPropagation();
      finder.value = "";
      search("");
    });
    window.addEventListener("hashchange", function () {
      activate(fromHash(), false);
    });
    activate(fromHash(), false);
  });
})();
