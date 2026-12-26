(function () {
  var buttons = document.querySelectorAll(".filter");
  var cards = document.querySelectorAll(".card");
  var status = document.getElementById("filter-status");
  var labels = {
    all: "Showing all three collections.",
    dresses: "Showing women's unstitched dresses.",
    bedsheets: "Showing bedsheets.",
    covers: "Showing sofa covers."
  };

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.getAttribute("data-filter");
      buttons.forEach(function (item) {
        var on = item === button;
        item.classList.toggle("is-active", on);
        item.setAttribute("aria-pressed", on ? "true" : "false");
      });
      cards.forEach(function (card) {
        var match = filter === "all" || card.getAttribute("data-category") === filter;
        card.hidden = !match;
      });
      if (status) {
        status.textContent = labels[filter] || labels.all;
      }
    });
  });

  var confirmBox = document.getElementById("cod-confirm");
  var note = document.getElementById("cod-note");
  if (confirmBox && note) {
    confirmBox.addEventListener("change", function () {
      note.hidden = !confirmBox.checked;
    });
  }
})();
