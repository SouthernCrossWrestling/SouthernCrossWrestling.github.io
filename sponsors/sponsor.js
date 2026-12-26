(function () {
  "use strict";
  var form = document.getElementById("mailing-form");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = String((form.elements.email && form.elements.email.value) || "").trim();
    var status = document.getElementById("mailing-status");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = "Please enter a valid email address.";
      form.elements.email.focus();
      return;
    }
    status.textContent = "Thanks. You are on the mailing list for updates from this sponsor.";
    form.reset();
  });
})();
