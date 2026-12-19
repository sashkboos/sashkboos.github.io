/* Two small behaviours for the page:
   1. the System / Light / Dark theme switch in the top bar
   2. the topic filter on research.html
   Without JavaScript the page still works: it follows the system theme
   and shows every paper. */

/* 1. Theme switch ---------------------------------------------------------- */

(function () {
  var root = document.documentElement;
  var group = document.querySelector(".theme");
  if (!group) return;
  var buttons = group.querySelectorAll("button");

  function apply(choice) {
    if (choice !== "light" && choice !== "dark") choice = "system";

    // "system" removes the attribute, so the CSS follows the device setting.
    if (choice === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", choice);

    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.value === choice));
    });

    // Remember the choice for the next visit.
    try {
      if (choice === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", choice);
    } catch (e) {}
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () { apply(button.value); });
  });

  apply(root.getAttribute("data-theme"));
  group.hidden = false;
})();

/* 2. Topic filter ---------------------------------------------------------- */

(function () {
  var bar = document.querySelector(".topics");
  var groups = document.querySelectorAll("#projects .group");
  if (!bar || !groups.length) return;
  var buttons = [];

  function show(selected) {
    groups.forEach(function (group) {
      group.hidden = selected !== null && group !== selected;
    });
    buttons.forEach(function (entry) {
      entry.button.setAttribute("aria-pressed", String(entry.group === selected));
    });
  }

  function addButton(label, count, group) {
    var button = document.createElement("button");
    var number = document.createElement("span");
    button.type = "button";
    button.textContent = label;
    button.setAttribute("aria-label", label + ", " + count + (count === 1 ? " paper" : " papers"));
    number.className = "count";
    number.textContent = count;
    button.appendChild(number);
    button.addEventListener("click", function () { show(group); });
    bar.appendChild(button);
    buttons.push({ button: button, group: group });
  }

  // One button for everything, then one per group marked with data-topic.
  addButton("All", document.querySelectorAll("#projects .project").length, null);
  groups.forEach(function (group) {
    if (!group.hasAttribute("data-topic")) return;
    addButton(
      group.querySelector("h3").textContent.trim(),
      group.querySelectorAll(".project").length,
      group
    );
  });

  show(null);
  bar.hidden = false;
})();
