// A saved Rust/Navy/Ayu choice maps to Light/Coal, the picker only offers two themes now.
try {
  var saved = localStorage.getItem("mdbook-theme"), map = { rust: "light", navy: "coal", ayu: "coal" };
  if (saved && map[saved]) {
    localStorage.setItem("mdbook-theme", map[saved]);
    document.documentElement.classList.remove(saved);
    document.documentElement.classList.add(map[saved]);
  }
} catch (e) { /* storage unavailable */ }
// Language switch in the top bar. The text changes in place: the other language's page is fetched and swapped into
// the current one, the address is updated with the History API, the layout, theme and scroll position stay.
// Anything unexpected falls back to an ordinary page load, so the worst case is a normal link.
(function () {
  "use strict";
  var LANGS = [["ru", "RU", "Русский"], ["en", "EN", "English"]];

  // pure part, kept separate so it can be tested without a browser
  function split(pathname) {
    var m = pathname.match(/^(.*?\/)(ru|en)\/(.*)$/);
    return m ? { base: m[1], lang: m[2], rest: m[3] } : null;
  }
  function target(parts, lang) {
    return parts.base + lang + "/" + parts.rest;
  }
  function activeName(rest) {
    return rest === "" ? "introduction.html" : rest;
  }
  if (typeof module !== "undefined") { module.exports = { split: split, target: target, activeName: activeName }; }
  if (typeof document === "undefined") { return; }

  function get(url) {
    return fetch(url, { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) { throw new Error(r.status); }
      return r.text();
    });
  }

  // sidebar: the other book's chapter list, links made absolute so they work from any page depth
  function buildSidebar(base, lang, rest) {
    return get(base + lang + "/toc.html").then(function (html) {
      var doc = new DOMParser().parseFromString(html, "text/html");
      var ol = doc.querySelector("ol.chapter");
      if (!ol) { throw new Error("no toc"); }
      var active = activeName(rest).split("#")[0].split("?")[0];
      ol.querySelectorAll("a[href]").forEach(function (a) {
        var href = a.getAttribute("href");
        a.removeAttribute("target");
        a.setAttribute("href", base + lang + "/" + href);
        a.classList.toggle("active", href === active);
      });
      return ol;
    });
  }

  function swap(url, parts, code, rootFallback) {
    var pageUrl = url.split("#")[0];
    return get(pageUrl).catch(function () {
      if (!rootFallback) { throw new Error("missing"); }
      pageUrl = parts.base + code + "/";
      return get(pageUrl);
    }).then(function (html) {
      var doc = new DOMParser().parseFromString(html, "text/html");
      var content = document.querySelector("#content");
      var newContent = doc.querySelector("#content");
      var title = document.querySelector(".menu-title");
      var newTitle = doc.querySelector(".menu-title");
      var box = document.querySelector("#sidebar mdbook-sidebar-scrollbox");
      if (!content || !newContent || !title || !newTitle) { throw new Error("layout"); }
      var rest = split(pageUrl) ? split(pageUrl).rest : "";
      return buildSidebar(parts.base, code, rest).then(function (ol) {
        var scroll = window.scrollY, inner = content.scrollTop;
        content.innerHTML = newContent.innerHTML;
        title.textContent = newTitle.textContent;
        document.title = doc.title;
        document.documentElement.lang = code;
        if (box) { box.innerHTML = ""; box.appendChild(ol); }
        var hash = pageUrl === url.split("#")[0] && url.indexOf("#") >= 0 ? url.slice(url.indexOf("#")) : "";
        history.pushState({ plumLang: code }, "", pageUrl + hash);
        shown = location.pathname;
        try { localStorage.setItem("plum-lang", code); } catch (e) {}
        if (window.hljs) {
          content.querySelectorAll("pre code").forEach(function (c) { try { window.hljs.highlightElement(c); } catch (e) {} });
        }
        if (location.hash) {
          var el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
          if (el) { el.scrollIntoView(); }
        } else { window.scrollTo(0, scroll); content.scrollTop = inner; }
        render();
      });
    });
  }

  // "back to the main page" button next to the sidebar toggle
  function renderHome(parts) {
    var left = document.querySelector(".left-buttons");
    if (!left) { return; }
    var a = left.querySelector(".plum-home");
    if (!a) {
      a = document.createElement("a");
      a.className = "plum-home";
      a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 4l9 7M5.5 9.5V20h13V9.5"/></svg><span></span>';
      left.appendChild(a);
    }
    var text = parts.lang === "ru" ? "Главная" : "Home";
    a.href = parts.base;
    a.title = text;
    a.setAttribute("aria-label", text);
    a.querySelector("span").textContent = text;
    a.onclick = function () { try { localStorage.setItem("plum-lang", parts.lang); } catch (e) {} };
  }

  // contact form: nothing is sent by the site, the visitor's own mail program (or Gmail) gets a filled-in draft
  document.addEventListener("submit", function (ev) {
    var f = ev.target;
    if (!f.classList || !f.classList.contains("plum-form")) { return; }
    ev.preventDefault();
    var v = function (n) { return f.elements[n].value.trim(); };
    var to = f.getAttribute("data-to"), note = f.querySelector(".pf-note");
    var subject = "PlumOS: " + v("topic");
    var body = v("message") + "\n\n" + v("name") + "\n" + v("from");
    var how = ev.submitter ? ev.submitter.value : "mail";
    var enc = encodeURIComponent;
    if (how === "copy") {
      var draft = subject + "\n\n" + body;
      note.textContent = "";
      Promise.resolve().then(function () {
        return navigator.clipboard.writeText(draft);
      }).then(function () {
        note.textContent = f.getAttribute("data-copied");
      }).catch(function () {
        var label = document.documentElement.lang === "ru" ? "Скопируйте текст вручную" : "Copy the text manually";
        note.textContent = label;
        var field = document.createElement("textarea");
        field.readOnly = true;
        field.setAttribute("aria-label", label);
        field.value = draft;
        note.appendChild(field);
        field.focus();
        field.select();
      });
    } else if (how === "gmail") {
      window.open("https://mail.google.com/mail/?view=cm&fs=1&to=" + enc(to) + "&su=" + enc(subject) + "&body=" + enc(body), "_blank", "noopener");
    } else {
      location.href = "mailto:" + to + "?subject=" + enc(subject) + "&body=" + enc(body);
    }
  });
  // typing in the form must not trigger the book's keyboard shortcuts (arrows change the page, "s" opens search)
  document.addEventListener("keydown", function (ev) {
    if (ev.target.closest && ev.target.closest(".plum-form")) { ev.stopPropagation(); }
  }, true);

  function render() {
    var parts = split(location.pathname);
    var bar = document.querySelector(".right-buttons");
    if (!parts || !bar) { return; }
    renderHome(parts);
    var old = bar.querySelector(".plum-lang");
    if (old) { old.remove(); }

    var box = document.createElement("div");
    box.className = "plum-lang";
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Language / Язык");
    LANGS.forEach(function (l) {
      var code = l[0];
      if (code === parts.lang) {
        var cur = document.createElement("span");
        cur.className = "plum-lang-current";
        cur.textContent = l[1];
        cur.setAttribute("aria-current", "true");
        box.appendChild(cur);
        return;
      }
      var a = document.createElement("a");
      a.textContent = l[1];
      a.lang = code;
      a.title = l[2];
      a.href = target(parts, code) + location.search + location.hash;
      a.addEventListener("click", function (ev) {
        if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey || ev.button !== 0) { return; }
        ev.preventDefault();
        var fallback = a.href;
        swap(a.href, parts, code, true).catch(function () {
          try { localStorage.setItem("plum-lang", code); } catch (e) {}
          location.href = fallback;
        });
      });
      box.appendChild(a);
    });
    bar.insertBefore(box, bar.firstChild);
  }

  // back and forward: the page and the sidebar must match the address, a plain reload does that
  var shown = location.pathname;
  window.addEventListener("popstate", function () { if (location.pathname !== shown) { location.reload(); } });

  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", render); } else { render(); }
})();
