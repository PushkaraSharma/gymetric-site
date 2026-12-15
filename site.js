function toggleMenu() {
  var menu = document.getElementById("mobileMenu");
  if (menu) menu.classList.toggle("open");
}

document.querySelectorAll(".faq-item button").forEach(function (button) {
  button.addEventListener("click", function () {
    var item = button.parentElement;
    var open = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach(function (other) {
      other.classList.remove("open");
      var mark = other.querySelector("button span");
      if (mark) mark.textContent = "+";
    });
    if (!open) {
      item.classList.add("open");
      button.querySelector("span").textContent = "–";
    }
  });
});

var phone = document.getElementById("includePhone");
var cards = document.querySelectorAll(".include-card");
var dotsWrap = document.getElementById("includeDots");
var dots = [];

function setActive(index) {
  cards.forEach(function (other, i) {
    other.classList.toggle("is-active", i === index);
    other.setAttribute("aria-pressed", i === index ? "true" : "false");
    if (dots[i]) dots[i].classList.toggle("is-active", i === index);
  });
  var card = cards[index];
  if (card) showImage(card.getAttribute("data-src"));
}

function showImage(src) {
  if (!phone || !src) return;
  phone.classList.add("is-fading");
  var probe = new Image();
  probe.onload = function () {
    phone.src = src;
    phone.classList.remove("is-fading");
  };
  probe.onerror = function () {
    phone.classList.remove("is-fading");
  };
  probe.src = src;
}

if (dotsWrap) {
  cards.forEach(function (card, index) {
    var dot = document.createElement("button");
    dot.type = "button";
    dot.className = "include-dot" + (index === 0 ? " is-active" : "");
    dot.setAttribute("aria-label", "Show screen " + (index + 1));
    dot.addEventListener("click", function () {
      setActive(index);
    });
    dotsWrap.appendChild(dot);
    dots.push(dot);
  });
}

cards.forEach(function (card, index) {
  card.addEventListener("click", function () {
    setActive(index);
  });
});

var obs = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.05, rootMargin: "80px 0px" }
);

document.querySelectorAll(".fade-up").forEach(function (el) {
  var rect = el.getBoundingClientRect();
  if (rect.top < window.innerHeight && rect.bottom > 0) {
    el.classList.add("visible");
  } else {
    obs.observe(el);
  }
});

// Pause looping motion scenes while they are off screen.
if ("IntersectionObserver" in window) {
  var sceneObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      entry.target.classList.toggle("is-paused", !entry.isIntersecting);
    });
  });
  document.querySelectorAll(".motion-scene").forEach(function (el) {
    sceneObs.observe(el);
  });
}
