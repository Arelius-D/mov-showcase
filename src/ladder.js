/* ═══════════════════════════════════════════════════
   mov-showcase: the Stack view

   The map says where things are. This says how far mov goes: its commands as
   a milestone track, in the order an environment meets them, and beside them
   every layer it reaches on the cloud the page shows, each with the tool it
   goes through.

   Renderer only. Every string comes from src/stack.js. Built once: the view
   is static, and cloud.js has chosen the cloud before anything is drawn.
   ═══════════════════════════════════════════════════ */

window.MOV = window.MOV || {};

(function () {
  "use strict";

  var root = null;

  function element(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function data() {
    return window.MOV.STACK && (window.MOV.STACK[window.MOV.cloud] || window.MOV.STACK.azure);
  }

  function name(entry) {
    return entry.commands.join(" · ");
  }

  function step(entry) {
    var item = element("li", "stack__step");
    item.appendChild(element("span", "stack__name", name(entry)));
    item.appendChild(element("span", "stack__summary", entry.what));
    return item;
  }

  function layer(entry) {
    var item = element("li", "stack__card");
    item.appendChild(element("span", "stack__name", entry.name));
    item.appendChild(element("span", "stack__summary", entry.what));
    item.appendChild(element("span", "stack__through", entry.through));
    return item;
  }

  function panel(title, list, modifier) {
    var section = element("section", "stack__panel" + (modifier ? " stack__panel--" + modifier : ""));
    section.appendChild(element("h3", "stack__title", title));
    section.appendChild(list);
    return section;
  }

  window.MOV.ladder = function (into) {
    var stack = data();
    if (!stack || !into) return;
    root = into;

    var track = element("ol", "stack__track");
    stack.cycle.forEach(function (entry) {
      track.appendChild(step(entry));
    });
    root.appendChild(panel("The cycle", track, "cycle"));

    var cards = element("ul", "stack__cards");
    stack.layers.forEach(function (entry) {
      cards.appendChild(layer(entry));
    });
    root.appendChild(panel("The layers", cards));

    root.appendChild(element("p", "stack__note", stack.note));
  };

  /* The Stack view's part of the page's one search, in tabs.js: every word
     typed has to appear in a step or a layer, in any order, as in Usage. */
  function hits(words, text) {
    text = text.toLowerCase();
    return words.every(function (word) {
      return text.indexOf(word) !== -1;
    });
  }

  window.MOV.find = window.MOV.find || {};
  window.MOV.find.stack = function (query) {
    var stack = data();
    if (!stack) return null;
    var words = query ? query.split(/\s+/) : [];
    var steps = stack.cycle.map(function (entry) {
      return Boolean(query) && hits(words, name(entry) + " " + entry.what);
    });
    var layers = stack.layers.map(function (entry) {
      return Boolean(query) && hits(words, entry.name + " " + entry.what + " " + entry.through);
    });

    if (root) {
      root.classList.toggle("is-filtered", Boolean(query));
      root.querySelectorAll(".stack__step").forEach(function (node, index) {
        node.classList.toggle("is-match", steps[index]);
      });
      root.querySelectorAll(".stack__card").forEach(function (node, index) {
        node.classList.toggle("is-match", layers[index]);
      });
      root.querySelectorAll(".stack__panel").forEach(function (section) {
        section.classList.toggle(
          "is-empty",
          Boolean(query) && !section.querySelector(".is-match")
        );
      });
    }

    return steps.concat(layers).filter(Boolean).length;
  };
})();
