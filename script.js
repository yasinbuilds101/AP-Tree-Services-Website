/* AP Tree Services — site behaviour
   Vanilla JS, no dependencies. Progressive enhancement only:
   the page is fully readable with scripts disabled. */
(function () {
  "use strict";

  /* ---------- Header state ---------- */
  var head = document.querySelector(".site-head");
  var onScroll = function () {
    head.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var closeNav = function () {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    };
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        toggle.focus();
      }
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("is-open") && !e.target.closest(".site-head")) closeNav();
    });
  }

  /* ---------- Scrollspy ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-head__link"));
  var spy = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navLinks.forEach(function (link) {
          if (link.getAttribute("href") === "#" + id) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  ["services", "domestic", "commercial", "work", "coverage", "contact"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) spy.observe(el);
  });

  /* ---------- Reveal on scroll ---------- */
  var revealables = [];
  document.querySelectorAll("main > section").forEach(function (section) {
    if (section.classList.contains("hero")) return;
    var container = section.querySelector(".container");
    if (!container) return;
    Array.prototype.forEach.call(container.children, function (child, i) {
      if (child.tagName === "STYLE") return;
      child.classList.add("reveal");
      child.style.setProperty("--d", Math.min(i, 3) * 90 + "ms");
      revealables.push(child);
    });
  });
  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealables.forEach(function (el) { revealObserver.observe(el); });

  /* ---------- Service index preview (signature move) ---------- */
  var preview = document.getElementById("index-preview");
  var list = document.getElementById("index-list");
  if (preview && list) {
    var files = {
      felling: "assets/felling.jpg",
      crown: "assets/crown.jpg",
      hedge: "assets/hedge.jpg",
      stump: "assets/stump.jpg",
      clearance: "assets/clearance.jpg",
      planting: "assets/planting.jpg",
      domestic: "assets/domestic.jpg"
    };
    /* Build a stacked crossfade inside the preview circle */
    var layers = {};
    Object.keys(files).forEach(function (key) {
      var img = document.createElement("img");
      img.src = files[key];
      img.alt = "";
      img.loading = "lazy";
      preview.appendChild(img);
      layers[key] = img;
    });
    var show = function (key) {
      Object.keys(layers).forEach(function (k) {
        layers[k].classList.toggle("is-active", k === key);
      });
    };
    var rows = Array.prototype.slice.call(list.querySelectorAll(".index__item"));
    var activeRow = rows[0];
    var first = rows.find(function (r) { return r.getAttribute("data-img") === "crown"; }) || rows[0];
    show(first ? first.getAttribute("data-img") : "crown");
    rows.forEach(function (row) {
      var activate = function () {
        activeRow = row;
        show(row.getAttribute("data-img"));
      };
      row.tabIndex = 0;
      row.addEventListener("mouseenter", activate);
      row.addEventListener("focus", activate);
      row.addEventListener("touchstart", activate, { passive: true });
    });
  }

  /* ---------- Coverage checker ---------- */
  var BASE = { lat: 52.3486, lon: -1.5803 }; /* Kenilworth */
  var TOWNS = {
    "kenilworth": [52.349, -1.580], "warwick": [52.283, -1.585],
    "leamington spa": [52.287, -1.536], "leamington": [52.287, -1.536],
    "royal leamington spa": [52.287, -1.536], "stratford-upon-avon": [52.191, -1.703],
    "stratford upon avon": [52.191, -1.703], "stratford": [52.191, -1.703],
    "balsall common": [52.387, -1.641], "coventry": [52.407, -1.510],
    "solihull": [52.412, -1.778], "birmingham": [52.480, -1.903],
    "rugby": [52.371, -1.265], "nuneaton": [52.523, -1.465],
    "bedworth": [52.481, -1.470], "hinckley": [52.542, -1.372],
    "lutterworth": [52.456, -1.203], "daventry": [52.248, -1.165],
    "banbury": [52.061, -1.342], "shipston on stour": [52.096, -1.623],
    "henley in arden": [52.292, -1.781], "knowle": [52.387, -1.734],
    "dorridge": [52.390, -1.752], "redditch": [52.307, -1.945],
    "alcester": [52.215, -1.870], "whitnash": [52.272, -1.530],
    "berkswell": [52.380, -1.660], "hampton in arden": [52.428, -1.701],
    "barford": [52.232, -1.597], "wellesbourne": [52.192, -1.598],
    "bidford on avon": [52.168, -1.849], "southam": [52.227, -1.385],
    "kineton": [52.249, -1.519], "harbury": [52.245, -1.466],
    "gaydon": [52.192, -1.448], "lapworth": [52.363, -1.660],
    "hatton": [52.332, -1.668], "bubbenhall": [52.351, -1.431],
    "binley woods": [52.400, -1.429], "wolston": [52.372, -1.376],
    "brandon": [52.374, -1.359], "ryton on dunsmore": [52.357, -1.339],
    "princethorpe": [52.312, -1.424], "leek wootton": [52.328, -1.594],
    "baginton": [52.363, -1.494], "stoneleigh": [52.369, -1.551],
    "charlecote": [52.197, -1.603], "wasperton": [52.230, -1.606],
    "hatton park": [52.332, -1.610], "meriden": [52.434, -1.683],
    "packwood": [52.366, -1.700], "dorridge ": [52.390, -1.752],
    "olton": [52.447, -1.787], "shirley": [52.415, -1.829],
    "chelmsley wood": [52.481, -1.731], "marston green": [52.459, -1.723],
    "stallings island": [52.390, -1.747],
    "bromsgrove": [52.335, -2.058], "worcester": [52.192, -2.220],
    "northampton": [52.238, -0.898], "leicester": [52.636, -1.132],
    "milton keynes": [52.040, -0.759], "oxford": [51.752, -1.258],
    "peterborough": [52.573, -0.245], "nottingham": [52.954, -1.149]
  };
  var POSTCODES = {
    "cv8": [52.34, -1.58], "cv31": [52.29, -1.54], "cv32": [52.29, -1.54],
    "cv33": [52.28, -1.53], "cv34": [52.28, -1.59], "cv35": [52.19, -1.68],
    "cv36": [52.10, -1.63], "cv37": [52.19, -1.70], "cv47": [52.23, -1.39],
    "cv21": [52.37, -1.26], "cv22": [52.36, -1.27], "cv23": [52.36, -1.33],
    "cv7": [52.40, -1.67], "cv12": [52.48, -1.47], "cv13": [52.53, -1.52],
    "cv10": [52.52, -1.47], "cv11": [52.51, -1.46], "cv6": [52.45, -1.49],
    "cv5": [52.41, -1.55], "cv4": [52.40, -1.56], "cv3": [52.39, -1.47],
    "cv2": [52.41, -1.45], "cv1": [52.40, -1.50],
    "b93": [52.39, -1.74], "b94": [52.37, -1.70], "b90": [52.41, -1.83],
    "b91": [52.41, -1.78], "b92": [52.42, -1.76], "b95": [52.29, -1.78],
    "b96": [52.25, -1.79], "b80": [52.27, -1.90], "b49": [52.21, -1.87],
    "b50": [52.17, -1.85], "b48": [52.37, -1.97], "b37": [52.48, -1.73],
    "b36": [52.46, -1.72], "wr11": [52.09, -1.94], "wr12": [52.04, -1.85],
    "wr9": [52.27, -2.16], "wr10": [52.11, -2.10], "wr15": [52.30, -2.61]
  };
  function miles(lat1, lon1, lat2, lon2) {
    var rad = Math.PI / 180;
    var dLat = (lat2 - lat1) * rad;
    var dLon = (lon2 - lon1) * rad;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * rad) * Math.cos(lat2 * rad) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 3959 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }
  var checker = document.getElementById("coverage-checker");
  if (checker) {
    var input = document.getElementById("checker-input");
    var result = document.getElementById("checker-result");
    var pretty = function (name) {
      return name.replace(/\b\w/g, function (c) { return c.toUpperCase(); });
    };
    checker.addEventListener("submit", function (e) {
      e.preventDefault();
      var raw = input.value.trim().toLowerCase();
      var verdict = "";
      if (!raw) {
        verdict = "Type a town or postcode and we will check the distance from Kenilworth.";
      } else {
        var coords = null;
        var label = "";
        var townKey = raw.replace(/[\s,]+/g, " ").replace(/^nr |^near /, "").trim();
        if (TOWNS[townKey]) {
          coords = TOWNS[townKey];
          label = pretty(townKey);
        } else {
          var flat = townKey.replace(/[^a-z0-9]/g, "");
          Object.keys(TOWNS).some(function (key) {
            if (key.replace(/[^a-z0-9]/g, "") === flat) {
              coords = TOWNS[key]; label = pretty(key); return true;
            }
            return false;
          });
        }
        if (!coords) {
          var pc = raw.replace(/\s+/g, "").match(/^([a-z]{1,2}\d[a-z0-9]?)/);
          if (pc && POSTCODES[pc[1]]) {
            coords = POSTCODES[pc[1]];
            label = pc[1].toUpperCase();
          }
        }
        if (coords) {
          var d = Math.round(miles(BASE.lat, BASE.lon, coords[0], coords[1]));
          if (d <= 25) {
            verdict = "<strong>Yes.</strong> " + label + " is about " + d + " miles from our Kenilworth base, well within our 25-mile domestic area. <strong><a href=\"#contact\">Ask for a free quote.</a></strong>";
          } else {
            verdict = "<strong>" + label + " is about " + d + " miles from Kenilworth</strong>, outside our usual domestic area, but commercial work is UK-wide, so <strong><a href=\"#contact\">still get in touch</a></strong>.";
          }
        } else {
          verdict = "We couldn't place <strong>" + input.value.trim().replace(/</g, "&lt;") + "</strong>; try a nearby town or postcode, or <a href=\"tel:07969146309\">call 07969 146309</a>.";
        }
      }
      result.innerHTML = verdict;
    });
    Array.prototype.forEach.call(
      checker.querySelectorAll(".checker__chip"),
      function (chip) {
        chip.addEventListener("click", function () {
          input.value = chip.textContent.trim();
          checker.requestSubmit ? checker.requestSubmit() : checker.dispatchEvent(new Event("submit"));
        });
      }
    );
  }

  /* ---------- Quote form (opens the visitor's email app) ---------- */
  var form = document.getElementById("quote-form");
  if (form) {
    var error = document.getElementById("form-error");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var phone = form.phone.value.trim();
      var place = form.place.value.trim();
      var job = form.job.value.trim();
      if (!name || !phone || !job) {
        error.textContent = "Please add your name, a phone number and a few words about the job.";
        return;
      }
      error.textContent = "";
      var subject = "Quote request - " + name + (place ? " (" + place + ")" : "");
      var body =
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        (place ? "Location: " + place + "\n" : "") +
        "The job: " + job;
      var href = "mailto:info@aptreesurgeons.co.uk" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      window.location.href = href;
      error.textContent = "Opening your email app with the details filled in; or call 07969 146309.";
    });
  }

  /* ---------- Year stamp ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
