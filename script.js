(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("has-js");

  /* ---------- mobile navigation ---------- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("primaryNav");

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    var label = toggle.querySelector(".sr-only");
    if (label) label.textContent = "메뉴 열기";
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      var label = toggle.querySelector(".sr-only");
      if (label) label.textContent = open ? "메뉴 닫기" : "메뉴 열기";
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 960) closeNav();
    });
  }

  /* ---------- footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- "지금 상담 가능?" badge (Asia/Seoul) ---------- */
  var badge = document.getElementById("nowBadge");
  if (badge) {
    var DAYS = ["일", "월", "화", "수", "목", "금", "토"];
    // 운영 시간: 화~금 15:00~22:00, 토·일 10:00~22:00, 월요일 휴무
    var OPEN_MIN = { 0: 600, 2: 900, 3: 900, 4: 900, 5: 900, 6: 600 };
    var CLOSE_MIN = 1320;

    function kstParts() {
      var fmt = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Seoul",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
      });
      var out = {};
      fmt.formatToParts(new Date()).forEach(function (p) {
        if (p.type !== "literal") out[p.type] = p.value;
      });
      var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return { dow: map[out.weekday], h: parseInt(out.hour, 10), m: parseInt(out.minute, 10) };
    }

    function hhmm(min) {
      var h = Math.floor(min / 60);
      var m = min % 60;
      return (h < 10 ? "0" + h : h) + ":" + (m < 10 ? "0" + m : m);
    }

    try {
      var now = kstParts();
      var nowMin = now.h * 60 + now.m;
      var openMinToday = OPEN_MIN[now.dow];

      if (openMinToday !== undefined && nowMin >= openMinToday && nowMin < CLOSE_MIN) {
        badge.dataset.state = "open";
        badge.textContent = "지금 상담 가능 · " + hhmm(CLOSE_MIN) + "까지";
      } else {
        badge.dataset.state = "closed";
        var next = null;
        for (var i = 0; i <= 7; i++) {
          var d = (now.dow + i) % 7;
          if (OPEN_MIN[d] === undefined) continue;
          if (i === 0 && OPEN_MIN[d] <= nowMin) continue; // 오늘은 이미 지난 시간
          next = { d: d, min: OPEN_MIN[d], offset: i };
          break;
        }
        if (next) {
          var when = next.offset === 0 ? "오늘" : next.offset === 1 ? "내일" : DAYS[next.d] + "요일";
          badge.textContent = "지금은 휴무 · " + when + " " + hhmm(next.min) + " 오픈";
        } else {
          badge.textContent = "사전 예약 상담";
        }
      }
    } catch (err) {
      badge.textContent = "사전 예약 상담";
    }
  }

  /* ---------- 현수막·포스터 크게 보기 ---------- */
  var zoomLinks = document.querySelectorAll("[data-lightbox]");
  if (zoomLinks.length) {
    var box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "사진 크게 보기");
    box.innerHTML =
      '<button class="lightbox-close" type="button" aria-label="닫기">×</button><img alt="">';
    document.body.appendChild(box);

    var boxImg = box.querySelector("img");
    var closeBtn = box.querySelector(".lightbox-close");
    var lastFocus = null;

    function openBox(link) {
      var source = link.querySelector("img");
      boxImg.src = link.getAttribute("href");
      boxImg.alt = source ? source.alt : "";
      box.classList.add("is-open");
      document.body.classList.add("is-locked");
      lastFocus = document.activeElement;
      closeBtn.focus();
    }

    function closeBox() {
      box.classList.remove("is-open");
      document.body.classList.remove("is-locked");
      boxImg.removeAttribute("src");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    Array.prototype.forEach.call(zoomLinks, function (link) {
      link.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return; // 새 탭 열기는 그대로 둔다
        e.preventDefault();
        openBox(link);
      });
    });

    box.addEventListener("click", function (e) {
      if (e.target === box || e.target === closeBtn) closeBox();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && box.classList.contains("is-open")) closeBox();
    });
  }

  /* ---------- 자료실 · 관리자 업로드 모달 ---------- */
  var adminOpen = document.getElementById("adminOpen");
  var adminModal = document.getElementById("adminModal");
  if (adminOpen && adminModal) {
    var adminDialog = adminModal.querySelector(".admin-dialog");
    var adminClose = document.getElementById("adminClose");
    var adminLogin = document.getElementById("adminLogin");
    var adminGranted = document.getElementById("adminGranted");
    var adminForm = document.getElementById("adminForm");
    var adminPassword = document.getElementById("adminPassword");
    var adminError = document.getElementById("adminError");
    var adminSubmit = document.getElementById("adminSubmit");
    var adminGo = adminGranted ? adminGranted.querySelector(".admin-go") : null;
    // 입력한 비밀번호의 SHA-256 해시와 대조한다 (평문 비밀번호는 코드에 두지 않는다).
    var ADMIN_HASH = "609902f4bc8cf2fe4ddbe36c2c6bceb557be4297d74d86af889a12b939a44fed";
    var adminLastFocus = null;

    var adminReset = function () {
      adminForm.reset();
      adminError.hidden = true;
      adminError.textContent = "";
      adminPassword.classList.remove("is-invalid");
      adminPassword.removeAttribute("aria-invalid");
      adminLogin.hidden = false;
      adminGranted.hidden = true;
      adminSubmit.disabled = false;
      adminSubmit.textContent = "확인";
    };

    var adminShowError = function (message) {
      adminError.textContent = message;
      adminError.hidden = false;
      adminPassword.classList.add("is-invalid");
      adminPassword.setAttribute("aria-invalid", "true");
    };

    var adminClearError = function () {
      if (adminError.hidden) return;
      adminError.hidden = true;
      adminError.textContent = "";
      adminPassword.classList.remove("is-invalid");
      adminPassword.removeAttribute("aria-invalid");
    };

    var openAdmin = function () {
      adminReset();
      adminLastFocus = document.activeElement;
      adminModal.hidden = false;
      document.body.classList.add("is-locked");
      adminPassword.focus();
    };

    var closeAdmin = function () {
      adminModal.hidden = true;
      document.body.classList.remove("is-locked");
      adminPassword.value = "";
      if (adminLastFocus && adminLastFocus.focus) adminLastFocus.focus();
    };

    var toHex = function (buffer) {
      return Array.prototype.map.call(new Uint8Array(buffer), function (b) {
        return ("0" + b.toString(16)).slice(-2);
      }).join("");
    };

    adminOpen.addEventListener("click", openAdmin);
    adminClose.addEventListener("click", closeAdmin);

    adminModal.addEventListener("click", function (e) {
      if (e.target === adminModal) closeAdmin();
    });

    document.addEventListener("keydown", function (e) {
      if (adminModal.hidden) return;
      if (e.key === "Escape") {
        closeAdmin();
        return;
      }
      if (e.key === "Tab" && adminDialog) {
        var focusables = Array.prototype.filter.call(
          adminDialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'),
          function (el) { return !el.disabled && el.offsetParent !== null; }
        );
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    adminPassword.addEventListener("input", adminClearError);

    adminForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var value = adminPassword.value.trim();
      if (!value) {
        adminShowError("비밀번호를 입력해 주세요.");
        adminPassword.focus();
        return;
      }
      if (!window.crypto || !window.crypto.subtle || !window.TextEncoder) {
        adminShowError("보안 연결(HTTPS)에서만 확인할 수 있습니다. 케이매쓰 홈페이지 주소로 다시 열어 주세요.");
        return;
      }
      adminClearError();
      adminSubmit.disabled = true;
      adminSubmit.textContent = "확인 중…";
      window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(value))
        .then(function (buf) {
          adminSubmit.disabled = false;
          adminSubmit.textContent = "확인";
          if (toHex(buf) === ADMIN_HASH) {
            adminPassword.value = "";
            adminLogin.hidden = true;
            adminGranted.hidden = false;
            if (adminGo) adminGo.focus();
          } else {
            adminPassword.value = "";
            adminShowError("비밀번호가 올바르지 않습니다. 다시 확인해 주세요.");
            adminPassword.focus();
          }
        })
        .catch(function () {
          adminSubmit.disabled = false;
          adminSubmit.textContent = "확인";
          adminShowError("확인 중 문제가 생겼습니다. 잠시 후 다시 시도해 주세요.");
        });
    });
  }

  /* ---------- gentle reveal on scroll ---------- */
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var targets = document.querySelectorAll(
    ".sec-head, .card, .pullquote, .cur-card, .timetable-note, .person, .faculty-note, .materials-board, .visit-card, .faq-list, .poster, .brand-band"
  );

  if (!prefersReduced && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    targets.forEach(function (el, idx) {
      el.classList.add("reveal");
      el.style.transitionDelay = (idx % 4) * 70 + "ms";
      io.observe(el);
    });
  }
})();
