// Countdown to the EPR deadline: 31 Dec 2026 23:59 IST. Hidden after that.
(function () {
  var deadline = new Date("2026-12-31T23:59:00+05:30").getTime();
  var box = document.getElementById("countdown");
  var out = document.getElementById("days");
  if (!box || !out) return;

  function tick() {
    var ms = deadline - Date.now();
    if (ms <= 0) { box.hidden = true; return; }
    var days = Math.ceil(ms / 86400000);
    out.textContent = days + (days === 1 ? " day" : " days");
    box.hidden = false;
  }
  tick();
  setInterval(tick, 3600000);
})();

// Contact form: no backend, so build a prefilled email the visitor sends themselves.
(function () {
  var TO = "larustradeadvisory@gmail.com";
  var $ = function (id) { return document.getElementById(id); };
  var topic = $("f-topic"), status = $("status");
  if (!topic || !status) return;

  function draft() {
    var lines = [];
    if ($("f-name").value.trim()) lines.push("Name: " + $("f-name").value.trim());
    if ($("f-company").value.trim()) lines.push("Company: " + $("f-company").value.trim());
    if ($("f-msg").value.trim()) lines.push("", $("f-msg").value.trim());
    return { subject: topic.value, body: lines.join("\n") };
  }
  function say(t) { status.textContent = t; }

  $("send-gmail").addEventListener("click", function () {
    var d = draft();
    window.open("https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(TO) +
      "&su=" + encodeURIComponent(d.subject) + "&body=" + encodeURIComponent(d.body), "_blank", "noopener");
    say("A Gmail draft should have opened in a new tab. Press Send there.");
  });
  $("send-app").addEventListener("click", function () {
    var d = draft();
    window.location.href = "mailto:" + TO + "?subject=" + encodeURIComponent(d.subject) +
      "&body=" + encodeURIComponent(d.body);
    say("If nothing opened, you have no mail app set up. Use Send with Gmail or copy our address.");
  });
  $("copy-email").addEventListener("click", function () {
    var done = function () { say("Copied " + TO); };
    var fail = function () { say("Our address is " + TO); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(TO).then(done, fail);
    else fail();
  });

  // Quote buttons jump to the form with the topic preselected (mailto still works without JS).
  document.querySelectorAll('a[href^="mailto:"][href*="subject="]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      topic.value = decodeURIComponent(a.getAttribute("href").split("subject=")[1]);
      $("contact").scrollIntoView();
      $("f-name").focus({ preventScroll: true });
    });
  });
})();

// Close the mobile menu after choosing a link.
(function () {
  var toggle = document.getElementById("nav-toggle");
  if (!toggle) return;
  document.querySelectorAll(".nav a").forEach(function (a) {
    a.addEventListener("click", function () { toggle.checked = false; });
  });
})();
