(function () {
  "use strict";
  var form = document.getElementById("mailing-form");
  if (!form) return;
  var status = document.getElementById("mailing-status");
  function emailOk(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = String((form.elements.email && form.elements.email.value) || "").trim();
    if (!emailOk(email)) {
      if (status) status.textContent = "Please enter a valid email address.";
      if (form.elements.email) form.elements.email.focus();
      return;
    }
    if (status) status.textContent = "Thanks — you're on the mailing list. We'll be in touch soon.";
    form.reset();
  });
})();
