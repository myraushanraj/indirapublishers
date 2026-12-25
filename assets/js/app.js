/* Indira Publishers – shared front-end script: header, catalogue helpers, enquiry popup */
(function () {
  var S = window.SITE, BOOKS = window.CATALOGUE || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function byId(id) { for (var i = 0; i < BOOKS.length; i++) if (BOOKS[i].id === id) return BOOKS[i]; return null; }
  function param(k) { var m = new RegExp("[?&]" + k + "=([^&]*)").exec(location.search); return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : ""; }

  /* ---------- WhatsApp ---------- */
  function waLink(text) { return "https://wa.me/" + S.whatsapp.replace(/\D/g, "") + (text ? "?text=" + encodeURIComponent(text) : ""); }
  var WA_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.83 9.83 0 0 1 9.88 9.89c0 5.45-4.43 9.88-9.89 9.88m8.42-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42"/></svg>';

  /* ---------- Toast ---------- */
  var toastEl, toastT;
  function toast(html) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; document.body.appendChild(toastEl); }
    toastEl.innerHTML = html; toastEl.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("show"); }, 3200);
  }

  /* ---------- Book card ---------- */
  function bookCard(b, cls) {
    return '<article class="book ' + (cls || "") + '" data-id="' + b.id + '">' +
      '<a class="pic" href="book.html?id=' + b.id + '"><img src="' + b.thumb + '" alt="Cover of ' + esc(b.title) + '" loading="lazy" width="400" height="600"></a>' +
      '<div class="body"><span class="tag">' + esc(b.collection) + ' · ' + esc(b.subject) + '</span>' +
      '<h3><a href="book.html?id=' + b.id + '">' + esc(b.title) + '</a></h3>' +
      '<span class="au">' + esc(b.author) + '</span>' +
      '<div class="aud">' + esc(b.audience) + '</div>' +
      '<div class="act"><button type="button" class="btn a" data-enquire="' + b.id + '">Enquire Now</button><a class="btn g" href="book.html?id=' + b.id + '">Details</a></div>' +
      '</div></article>';
  }

  /* ---------- Global wiring ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-enquire]"); if (!t) return;
    e.preventDefault(); openEnquiry(t.getAttribute("data-enquire"));
  });

  function fillSite() {
    $$("[data-site]").forEach(function (el) {
      var k = el.getAttribute("data-site"), v = S[k];
      if (k === "address") el.innerHTML = S.address.map(esc).join("<br>");
      else if (k === "year") el.textContent = new Date().getFullYear();
      else if (v != null) el.textContent = v;
    });
    if (S.address.length) $$("[data-address]").forEach(function (el) { el.hidden = false; });
    $$("a[data-mail]").forEach(function (a) { a.href = "mailto:" + S[a.getAttribute("data-mail")]; });
    $$("a[data-tel]").forEach(function (a) { a.href = "tel:" + S.phone.replace(/[^+\d]/g, ""); });
    var waText = window.IP.waText || "Hello, I have an enquiry for " + S.shortName + ".";
    document.body.insertAdjacentHTML("beforeend", '<a class="wafloat" data-wa aria-label="Chat with us on WhatsApp" title="Chat with us on WhatsApp">' + WA_ICON + '</a>');
    $$("a[data-wa]").forEach(function (a) { a.href = waLink(waText); a.target = "_blank"; a.rel = "noopener"; });
    var page = location.pathname.split("/").pop() || "index.html";
    $$("nav a").forEach(function (a) { if (a.getAttribute("href").split("?")[0] === page) a.classList.add("active"); });
    var nav = $("#nav"), bg = $("#burger");
    if (bg && nav) { bg.onclick = function () { nav.classList.toggle("open"); }; nav.onclick = function (e) { if (e.target.closest("a,button")) nav.classList.remove("open"); }; }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { threshold: .12 });
      $$(".rv").forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 80 + "ms"; io.observe(el); });
    } else { $$(".rv").forEach(function (el) { el.classList.add("in"); }); }
  }

  /* ---------- Enquiry popup ----------
     Any element with data-enquire opens it. The value may be a catalogue ID (IP-001), a topic, or empty. */
  var dlg, enq = {};
  function buildEnquiry() {
    dlg = document.createElement("dialog"); dlg.className = "enq"; dlg.setAttribute("aria-labelledby", "enq-t");
    var tel = S.phone.replace(/[^+\d]/g, "");
    dlg.innerHTML = '<button type="button" class="x" aria-label="Close">×</button>' +
      '<div class="info"><h3 id="enq-t">Enquire Now</h3><p>Contact us directly, or send the form and our team will reply.</p>' +
      '<dl><dt>Phone</dt><dd><a href="tel:' + tel + '">' + esc(S.phone) + '</a></dd>' +
      '<dt>E-mail</dt><dd><a href="mailto:' + esc(S.infoEmail) + '">' + esc(S.infoEmail) + '</a></dd>' +
      '<dt>WhatsApp</dt><dd><a id="enq-wa" target="_blank" rel="noopener">' + esc(S.whatsapp) + '</a></dd></dl></div>' +
      '<form novalidate><p class="about" id="enq-about"></p>' +
      '<label>Name *<input name="name" required autocomplete="name"></label>' +
      '<label>E-mail *<input name="email" type="email" required autocomplete="email"></label>' +
      '<label>Contact number *<input name="contact" type="tel" required pattern="[0-9+\\(\\)\\s\\-]{8,18}" autocomplete="tel"></label>' +
      '<label><span id="enq-cl"></span><textarea name="comment" rows="3"></textarea></label>' +
      '<p class="note" id="enq-msg" role="status" hidden></p>' +
      '<div class="send"><button class="btn a" type="submit" value="mail">Send by E-mail</button><button class="btn wa" type="submit" value="wa">Send on WhatsApp</button></div></form>';
    document.body.appendChild(dlg);
    $(".x", dlg).onclick = function () { dlg.close(); };
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    $("form", dlg).onsubmit = sendEnquiry;
  }
  function openEnquiry(ref) {
    if (!dlg) buildEnquiry();
    var b = byId(ref), f = $("form", dlg);
    enq.about = b ? b.title + " (" + b.id + ")" : (ref || "");
    $("#enq-about").textContent = enq.about ? "Enquiry about: " + enq.about : "";
    $("#enq-about").hidden = !enq.about;
    $("#enq-cl").textContent = enq.about ? "Comment (optional)" : "Comment *";
    f.elements.comment.required = !enq.about;
    $("#enq-wa").href = waLink(enq.about ? "Hello, I have an enquiry about: " + enq.about : "Hello, I have an enquiry for " + S.shortName + ".");
    $("#enq-msg").hidden = true;
    dlg.showModal(); f.elements.name.focus();
  }
  function enqMsg(text, bad) { var m = $("#enq-msg"); m.textContent = text; m.hidden = false; m.style.color = bad ? "var(--bad)" : "var(--ok)"; }
  function sendEnquiry(e) {
    e.preventDefault();
    var f = this, bad = f.querySelector(":invalid");
    if (bad) { enqMsg({ email: "Please enter a valid e-mail address.", contact: "Please enter a valid contact number." }[bad.name] || "Please complete all the fields marked *.", true); bad.focus(); return; }
    var v = function (n) { return f.elements[n].value.trim(); };
    var subject = "Website enquiry" + (enq.about ? ": " + enq.about : "") + " - " + v("name");
    var text = (enq.about ? "Enquiry about: " + enq.about + "\n" : "") + "Name: " + v("name") + "\nE-mail: " + v("email") + "\nContact: " + v("contact") + "\nComment: " + (v("comment") || "-") + "\n\n-- Sent from " + S.name + " website";
    if (e.submitter && e.submitter.value === "wa") {
      window.open(waLink(text), "_blank", "noopener");
      enqMsg("WhatsApp is opening with your enquiry. Press Send there to finish."); return;
    }
    var viaMail = function () {
      location.href = "mailto:" + S.infoEmail + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text);
      enqMsg("Your e-mail app is opening with your enquiry. Press Send there to finish. If it does not open, use WhatsApp.");
    };
    if (!S.enquiryEndpoint) { viaMail(); return; }
    fetch(S.enquiryEndpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ _subject: subject, _replyto: v("email"), name: v("name"), email: v("email"), contact: v("contact"), about: enq.about, comment: v("comment") }) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); enqMsg("Thank you. Your enquiry has been sent."); f.reset(); })
      .catch(viaMail);
  }
  /* Generic "send by e-mail" for contact / proposal forms */
  function mailForm(form, to, subject, lines) {
    var body = lines.map(function (l) { var el = form.elements[l[1]]; return l[0] + ": " + (el ? el.value.trim() : ""); }).join("\n") + "\n\n-- Sent from " + S.name + " website";
    location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  window.IP = { $: $, $$: $$, esc: esc, byId: byId, param: param, toast: toast, bookCard: bookCard, openEnquiry: openEnquiry, mailForm: mailForm, waLink: waLink, BOOKS: BOOKS };
  document.addEventListener("DOMContentLoaded", fillSite);
})();
