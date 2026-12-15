(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.querySelectorAll("form.inquiry-form").forEach(function (form) {
    var status = form.querySelector(".form-status");
    var btn = form.querySelector("button[type=submit]");
    function show(kind, html) {
      status.hidden = false;
      status.className = "form-status " + kind;
      status.innerHTML = html;
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var f = form.elements;
      var product = f.product.value.trim();
      var payload = {
        name: f.name.value.trim(),
        company: f.company.value.trim(),
        country: f.country.value.trim(),
        email: f.email.value.trim(),
        whatsapp: f.whatsapp.value.trim(),
        product: product,
        quantity: f.quantity.value.trim(),
        message: f.message.value.trim(),
        page: form.getAttribute("data-page") || location.href,
        _subject: "New inquiry: " + product,
        _template: "table",
        _captcha: "false",
        _honey: f._honey.value,
        _replyto: f.email.value.trim()
      };
      btn.disabled = true;
      var oldLabel = btn.textContent;
      btn.textContent = "Sending...";
      status.hidden = true;
      fetch(form.getAttribute("data-endpoint"), {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (data) { return { ok: res.ok, data: data }; });
        })
        .then(function (r) {
          var success = r.ok && (r.data.success === true || r.data.success === "true");
          if (success) {
            form.reset();
            show("ok", "Thank you! Your inquiry has been sent. We will reply by email or WhatsApp with stock and quotation.");
          } else {
            throw new Error("send failed");
          }
        })
        .catch(function () {
          var mail = form.getAttribute("data-email");
          var wa = form.getAttribute("data-wa");
          show("err", "Sorry, we could not send your inquiry. Please try again, or email us directly at <a href='mailto:" + mail + "'>" + mail + "</a> or message us on <a href='https://wa.me/" + wa + "'>WhatsApp</a>.");
        })
        .then(function () {
          btn.disabled = false;
          btn.textContent = oldLabel;
        });
    });
  });
})();
