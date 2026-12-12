/* ═══════════════════════════════════════════════════
   mov-showcase: the Stack view

   The map says where things are. This says how far mov goes: the cycle as
   mov's own commands in the order a run takes them, then every layer it
   reaches on the cloud the page shows, each with the tool it goes through and
   the release that proved it live.

   Renderer only. Every string comes from src/stack.js. Built once: the view
   is static, and cloud.js has chosen the cloud before anything is drawn.
   ═══════════════════════════════════════════════════ */

window.MOV = window.MOV || {};

(function () {
  "use strict";

  function element(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function step(entry, index) {
    var item = element("li", "stack__step");
    var head = element("div", "stack__step-head");
    head.appendChild(element("span", "stack__step-index", String(index + 1)));
    head.appendChild(element("span", "stack__step-name", entry.step));
    item.appendChild(head);

    var commands = element("div", "stack__commands");
    entry.commands.forEach(function (command) {
      commands.appendChild(element("code", "stack__command", command));
    });
    item.appendChild(commands);
    item.appendChild(element("p", "stack__what", entry.what));
    return item;
  }

  function layer(entry) {
    var item = element("li", "stack__layer");
    var head = element("div", "stack__layer-head");
    head.appendChild(element("h3", "stack__layer-name", entry.name));
    head.appendChild(element("span", "stack__through", entry.through));
    item.appendChild(head);
    item.appendChild(element("p", "stack__what", entry.what));
    return item;
  }

  window.MOV.ladder = function (root) {
    var data = window.MOV.STACK[window.MOV.cloud] || window.MOV.STACK.azure;

    root.appendChild(element("p", "stack__lede", data.lede));

    root.appendChild(element("h2", "stack__heading", "The cycle"));
    var cycle = element("ol", "stack__cycle");
    data.cycle.forEach(function (entry, index) {
      cycle.appendChild(step(entry, index));
    });
    root.appendChild(cycle);

    root.appendChild(element("h2", "stack__heading", "The layers"));
    var layers = element("ul", "stack__layers");
    data.layers.forEach(function (entry) {
      layers.appendChild(layer(entry));
    });
    root.appendChild(layers);

    root.appendChild(element("p", "stack__note", data.note));
  };
})();
