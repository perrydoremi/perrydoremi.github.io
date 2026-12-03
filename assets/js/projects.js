// Project list behaviour (see _includes/project_list.liquid):
//  - the "By date / Selected" switch above the full list
//  - the Abstract / BibTeX buttons that open a panel under a project
(function () {
  document.querySelectorAll(".project-list").forEach(function (list) {
    var views = list.querySelector(".project-views");

    if (views) {
      var viewButtons = views.querySelectorAll("button");
      // The switch only works with JavaScript, so it stays hidden until here.
      views.hidden = false;

      viewButtons.forEach(function (button) {
        button.addEventListener("click", function () {
          var selectedOnly = button.dataset.view === "selected";

          viewButtons.forEach(function (other) {
            other.setAttribute("aria-pressed", String(other === button));
          });

          list.querySelectorAll(".project-entries").forEach(function (entries) {
            var visible = 0;

            Array.prototype.forEach.call(entries.children, function (entry) {
              entry.hidden = selectedOnly && !entry.hasAttribute("data-selected");
              if (!entry.hidden) {
                visible += 1;
              }
            });

            // Hide a year, heading included, when none of its projects is shown.
            entries.hidden = visible === 0;
            var heading = entries.previousElementSibling;
            if (heading && heading.classList.contains("project-year")) {
              heading.hidden = entries.hidden;
            }
          });
        });
      });
    }

    list.addEventListener("click", function (event) {
      var button = event.target.closest("button[data-panel]");
      if (!button) {
        return;
      }

      var entry = button.closest(".project-entry");
      var panel = entry.querySelector('.project-panel[data-panel="' + button.dataset.panel + '"]');
      if (!panel) {
        return;
      }

      // Open the requested panel, or close it if it is already open; only one is open per project.
      var opening = panel.hidden;
      entry.querySelectorAll(".project-panel").forEach(function (other) {
        other.hidden = true;
      });
      entry.querySelectorAll("button[data-panel]").forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
      });
      panel.hidden = !opening;
      button.setAttribute("aria-expanded", String(opening));
    });
  });
})();
