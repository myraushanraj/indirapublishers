/* Indira Publishers – shared front-end script: header, cart, catalogue helpers, checkout */
(function () {
  var S = window.SITE, BOOKS = window.CATALOGUE || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function money(n) { return S.currency + Number(n).toLocaleString("en-IN"); }
  function byId(id) { for (var i = 0; i < BOOKS.length; i++) if (BOOKS[i].id === id) return BOOKS[i]; return null; }
  function param(k) { var m = new RegExp("[?&]" + k + "=([^&]*)").exec(location.search); return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : ""; }

  /* ---------- Cart (localStorage) ---------- */
  var KEY = "ip_cart_v1";
  var Cart = {
    read: function () { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } },
    write: function (c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} updateBadge(); },
    add: function (id, qty) { var c = Cart.read(); if (!byId(id)) return; c[id] = Math.min(99, (c[id] || 0) + (qty || 1)); Cart.write(c); },
    set: function (id, qty) { var c = Cart.read(); qty = Math.max(0, Math.min(99, qty | 0)); if (qty === 0) delete c[id]; else c[id] = qty; Cart.write(c); },
    remove: function (id) { var c = Cart.read(); delete c[id]; Cart.write(c); },
    clear: function () { Cart.write({}); },
    items: function () { var c = Cart.read(), out = []; Object.keys(c).forEach(function (id) { var b = byId(id); if (b) out.push({ book: b, qty: c[id], line: b.price * c[id] }); }); return out; },
    count: function () { var c = Cart.read(), n = 0; Object.keys(c).forEach(function (k) { n += c[k]; }); return n; },
    subtotal: function () { return Cart.items().reduce(function (t, i) { return t + i.line; }, 0); },
    shipping: function () { var st = Cart.subtotal(); if (!st) return 0; return st >= S.shipping.freeAbove ? 0 : S.shipping.flat; },
    total: function () { return Cart.subtotal() + Cart.shipping(); }
  };
  function updateBadge() { $$("[data-cart-count]").forEach(function (el) { var n = Cart.count(); el.textContent = n; if (el.hasAttribute("data-hide-zero")) el.style.display = n ? "" : "none"; }); }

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
      '<div class="pr">' + money(b.price) + '<small>' + esc(b.audience) + '</small></div>' +
      '<div class="act"><button class="btn a" data-add="' + b.id + '">Add to Cart</button><a class="btn g" href="book.html?id=' + b.id + '">Details</a></div>' +
      '</div></article>';
  }

  /* ---------- Global wiring ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-add]"); if (!t) return;
    e.preventDefault();
    var id = t.getAttribute("data-add"), q = parseInt(t.getAttribute("data-qty") || ($("#qty") && $("#qty").value) || "1", 10) || 1;
    Cart.add(id, q); var b = byId(id);
    toast('Added <b>' + esc(b.title) + '</b> to your cart. <a href="cart.html">View cart →</a>');
  });

  function fillSite() {
    $$("[data-site]").forEach(function (el) {
      var k = el.getAttribute("data-site"), v = S[k];
      if (k === "address") el.innerHTML = S.address.map(esc).join("<br>");
      else if (k === "year") el.textContent = new Date().getFullYear();
      else if (v != null) el.textContent = v;
    });
    $$("a[data-mail]").forEach(function (a) { a.href = "mailto:" + S[a.getAttribute("data-mail")]; });
    $$("a[data-tel]").forEach(function (a) { a.href = "tel:" + S.phone.replace(/[^+\d]/g, ""); });
    var page = location.pathname.split("/").pop() || "index.html";
    $$("nav a").forEach(function (a) { if (a.getAttribute("href").split("?")[0] === page) a.classList.add("active"); });
    var nav = $("#nav"), bg = $("#burger");
    if (bg && nav) { bg.onclick = function () { nav.classList.toggle("open"); }; nav.onclick = function (e) { if (e.target.tagName === "A") nav.classList.remove("open"); }; }
    updateBadge();
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { threshold: .12 });
      $$(".rv").forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 80 + "ms"; io.observe(el); });
    } else { $$(".rv").forEach(function (el) { el.classList.add("in"); }); }
  }

  /* ---------- Checkout (front-end only) ---------- */
  function orderId() { var d = new Date(), p = function (n) { return (n < 10 ? "0" : "") + n; }; return S.orderPrefix + "-" + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + "-" + Math.random().toString(36).slice(2, 6).toUpperCase(); }
  function orderText(o) {
    var L = [];
    L.push("NEW ORDER  " + o.id); L.push("Placed: " + o.date); L.push("");
    L.push("CUSTOMER"); L.push("Name: " + o.name); L.push("E-mail: " + o.email); L.push("Phone: " + o.phone);
    if (o.org) L.push("Institution / Organisation: " + o.org);
    L.push("Address: " + o.address + ", " + o.city + ", " + o.state + " - " + o.pin); L.push("");
    L.push("ITEMS");
    o.items.forEach(function (i, n) { L.push((n + 1) + ". " + i.book.title + " (" + i.book.id + ") x " + i.qty + " @ " + money(i.book.price) + " = " + money(i.line)); });
    L.push(""); L.push("Subtotal: " + money(o.subtotal)); L.push("Shipping: " + (o.shipping ? money(o.shipping) : "Free")); L.push("TOTAL: " + money(o.total));
    L.push("Payment: " + o.payment); if (o.note) { L.push(""); L.push("Note: " + o.note); }
    L.push(""); L.push("-- Sent from " + S.name + " website");
    return L.join("\n");
  }
  function placeOrder(form, done) {
    var f = function (n) { return (form.elements[n] && form.elements[n].value || "").trim(); };
    var o = { id: orderId(), date: new Date().toLocaleString("en-IN"), name: f("name"), email: f("email"), phone: f("phone"), org: f("org"), address: f("address"), city: f("city"), state: f("state"), pin: f("pin"), payment: f("payment"), note: f("note"),
      items: Cart.items(), subtotal: Cart.subtotal(), shipping: Cart.shipping(), total: Cart.total() };
    o.text = orderText(o);
    var subject = "Order " + o.id + " – " + o.name + " (" + money(o.total) + ")";
    var finish = function (how) { Cart.clear(); done(o, how); };
    if (S.orderEndpoint) {
      fetch(S.orderEndpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ _subject: subject, _replyto: o.email, order_id: o.id, customer: o.name, email: o.email, phone: o.phone, total: money(o.total), order: o.text }) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); finish("sent"); })
        .catch(function () { location.href = "mailto:" + S.adminEmail + "?cc=" + encodeURIComponent(o.email) + "&subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(o.text); finish("mailto"); });
    } else {
      location.href = "mailto:" + S.adminEmail + "?cc=" + encodeURIComponent(o.email) + "&subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(o.text);
      finish("mailto");
    }
  }
  /* Generic "send by e-mail" for contact / proposal forms */
  function mailForm(form, to, subject, lines) {
    var body = lines.map(function (l) { var el = form.elements[l[1]]; return l[0] + ": " + (el ? el.value.trim() : ""); }).join("\n") + "\n\n-- Sent from " + S.name + " website";
    location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  window.IP = { $: $, $$: $$, esc: esc, money: money, byId: byId, param: param, Cart: Cart, toast: toast, bookCard: bookCard, placeOrder: placeOrder, mailForm: mailForm, BOOKS: BOOKS };
  document.addEventListener("DOMContentLoaded", fillSite);
})();
