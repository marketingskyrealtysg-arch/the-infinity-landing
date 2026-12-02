(function () {
  var cfg = window.SITE_CONFIG || {};
  var form = document.getElementById("dang-ky");
  var status = document.getElementById("form-status");
  var btn = document.getElementById("submit-btn");

  if (cfg.HOTLINE) {
    document.getElementById("contact-line").textContent = "Hoặc gọi/Zalo: " + cfg.HOTLINE;
  }

  function say(msg, kind) {
    status.textContent = msg;
    status.className = "status " + (kind || "");
  }

  var params = new URLSearchParams(location.search);
  var utm = {};
  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"].forEach(function (k) {
    if (params.get(k)) utm[k] = params.get(k);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form);
    if (d.get("website")) return; // honeypot

    var name = (d.get("name") || "").trim();
    var phone = (d.get("phone") || "").replace(/[\s.\-()]/g, "");
    form.querySelectorAll(".invalid").forEach(function (n) { n.classList.remove("invalid"); });

    if (name.length < 2) { form.name.classList.add("invalid"); return say("Vui lòng nhập họ tên.", "err"); }
    if (!/^(\+?84|0)\d{9}$/.test(phone)) { form.phone.classList.add("invalid"); return say("Số điện thoại chưa đúng (ví dụ 0901234567).", "err"); }
    if (!form.consent.checked) return say("Vui lòng đồng ý để được liên hệ.", "err");
    if (!cfg.FORM_ENDPOINT) return say("Form chưa được cấu hình nơi nhận. Vui lòng liên hệ quản trị trang.", "err");

    var body = new URLSearchParams();
    body.set("name", name);
    body.set("phone", phone);
    body.set("budget", d.get("budget") || "");
    body.set("purpose", d.get("purpose") || "");
    body.set("note", (d.get("note") || "").trim());
    body.set("page", location.href.split("?")[0]);
    body.set("utm", JSON.stringify(utm));

    btn.disabled = true;
    say("Đang gửi...");

    // Apps Script không trả CORS, dùng no-cors: gửi được nhưng không đọc được phản hồi.
    fetch(cfg.FORM_ENDPOINT, { method: "POST", mode: "no-cors", body: body })
      .then(function () {
        form.reset();
        say("Đã nhận thông tin. Đội kinh doanh sẽ liên hệ bạn sớm.", "ok");
      })
      .catch(function () {
        say("Chưa gửi được, vui lòng kiểm tra mạng và thử lại.", "err");
      })
      .finally(function () { btn.disabled = false; });
  });
})();
