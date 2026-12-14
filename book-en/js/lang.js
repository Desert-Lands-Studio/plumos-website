// Language switch in the top bar: same page in the other language, or the other book's root when it has no such page.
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
  if (typeof module !== "undefined") { module.exports = { split: split, target: target }; }
  if (typeof document === "undefined") { return; }

  function init() {
    var parts = split(location.pathname);
    if (!parts) { return; }
    var bar = document.querySelector(".right-buttons");
    if (!bar || bar.querySelector(".plum-lang")) { return; }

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
        ev.preventDefault();
        var url = a.href;
        var root = parts.base + code + "/";
        try { localStorage.setItem("plum-lang", code); } catch (e) {}
        fetch(url.split("#")[0], { method: "HEAD" }).then(function (r) {
          location.href = r.ok ? url : root;
        }, function () { location.href = root; });
      });
      box.appendChild(a);
    });
    bar.insertBefore(box, bar.firstChild);
  }

  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", init); } else { init(); }
})();
