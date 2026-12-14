/* ==========================================================================
   أكاديمية البورتونج — سكربت الموقع
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- قائمة الموبايل ---------- */
  var toggle = document.querySelector(".navtoggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") nav.classList.remove("open");
    });
  }

  /* ---------- تمييز الصفحة الحالية ---------- */
  var here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (here === "") here = "index.html";
  document.querySelectorAll(".nav a[href]").forEach(function (a) {
    var href = a.getAttribute("href").split("#")[0].toLowerCase();
    if (href && href === here) a.classList.add("on");
  });

  /* ---------- زر الرجوع لأعلى ---------- */
  var toTop = document.querySelector(".totop");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("show", window.scrollY > 700);
    }, { passive: true });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- فلتر جدول الأعطال ---------- */
  var norm = function (s) {
    return (s || "")
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "") /* تشكيل وتطويل */
      .replace(/[أإآ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[ــ]/g, "")
      .replace(/\s+/g, " ")
      .toLowerCase();
  };

  var search = document.getElementById("faultSearch");
  if (search) {
    var rows = Array.prototype.slice.call(document.querySelectorAll("[data-fault]"));
    var counter = document.getElementById("faultCount");
    var empty = document.getElementById("faultEmpty");
    var total = rows.length;

    var applyFilter = function () {
      var q = norm(search.value.trim());
      var shown = 0;
      rows.forEach(function (row) {
        var hit = !q || norm(row.textContent).indexOf(q) !== -1;
        row.classList.toggle("hidden", !hit);
        if (hit) shown++;
      });
      if (counter) {
        counter.textContent = q
          ? "ظاهر " + shown + " من " + total + " عطلًا"
          : "الإجمالي " + total + " عطلًا";
      }
      if (empty) empty.classList.toggle("hidden", shown !== 0);
    };

    search.addEventListener("input", applyFilter);
    applyFilter();

    var chips = document.querySelectorAll("[data-filter]");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        search.value = chip.getAttribute("data-filter");
        applyFilter();
        search.focus();
      });
    });
  }

  /* ---------- الاختبار ---------- */
  var quiz = document.getElementById("quiz");
  if (quiz) {
    var questions = Array.prototype.slice.call(quiz.querySelectorAll(".q"));
    var check = document.getElementById("checkQuiz");
    var reset = document.getElementById("resetQuiz");
    var result = document.getElementById("quizResult");

    var grade = function () {
      var score = 0;
      questions.forEach(function (q) {
        var correct = q.getAttribute("data-correct");
        var picked = q.querySelector("input[type=radio]:checked");
        q.classList.remove("correct", "wrong");
        q.classList.add("answered");
        if (picked && picked.value === correct) {
          q.classList.add("correct");
          score++;
        } else {
          q.classList.add("wrong");
        }
      });
      var pct = Math.round((score / questions.length) * 100);
      var msg = pct >= 90 ? "ممتاز — جاهز للميدان." :
                pct >= 70 ? "جيد — راجع الأسئلة اللي غلطت فيها." :
                pct >= 50 ? "مقبول — محتاج مراجعة للوحدات الأساسية." :
                            "راجع الكورس من الأول، وبعدها أعد الاختبار.";
      if (result) {
        result.innerHTML = "<b>نتيجتك: " + score + " / " + questions.length +
          " (" + pct + "%)</b><div>" + msg + "</div>";
        result.classList.add("show");
        result.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    };

    var ungrade = function () {
      questions.forEach(function (q) {
        q.classList.remove("correct", "wrong", "answered");
        q.querySelectorAll("input[type=radio]").forEach(function (i) { i.checked = false; });
      });
      if (result) { result.classList.remove("show"); result.innerHTML = ""; }
    };

    if (check) check.addEventListener("click", grade);
    if (reset) reset.addEventListener("click", ungrade);
  }

  /* ---------- سنة الحقوق ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
