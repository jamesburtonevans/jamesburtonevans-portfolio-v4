var SVG_NS = "http://www.w3.org/2000/svg";

function hashSeed(text) {
  var seed = 0;
  for (var i = 0; i < text.length; i++) {
    seed = (seed * 31 + text.charCodeAt(i)) >>> 0;
  }
  return seed;
}

function seededRandom(seed) {
  return function () {
    seed = (seed + 0x6d2b79f5) >>> 0;
    var t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildWaveform(seedText, bars, envelope, variation) {
  var random = seededRandom(hashSeed(seedText));
  var svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 " + bars + " 100");
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("aria-hidden", "true");
  for (var i = 0; i < bars; i++) {
    var half = 3 + 47 * envelope((i + 0.5) / bars) * (1 - variation + variation * random());
    var line = document.createElementNS(SVG_NS, "line");
    line.setAttribute("x1", i + 0.5);
    line.setAttribute("x2", i + 0.5);
    line.setAttribute("y1", 50 - half);
    line.setAttribute("y2", 50 + half);
    svg.appendChild(line);
  }
  return svg;
}

function loudness(seedText) {
  var random = seededRandom(hashSeed(seedText) ^ 0x9e3779b9);
  var step = 5;
  var points = [];
  for (var i = 0; i < 100 / step + 2; i++) {
    points.push(0.25 + 0.75 * Math.pow(random(), 0.8));
  }
  return function (t) {
    var position = t * (100 / step);
    var index = Math.floor(position);
    var fraction = position - index;
    var eased = fraction * fraction * (3 - 2 * fraction);
    return points[index] + (points[index + 1] - points[index]) * eased;
  };
}

function fadeEnds(envelope) {
  var edge = 0.12;
  function ease(x) {
    x = Math.min(1, x);
    return x * x * (3 - 2 * x);
  }
  return function (t) {
    return envelope(t) * ease(t / edge) * ease((1 - t) / edge);
  };
}

function formatTime(seconds) {
  if (!isFinite(seconds)) return "0:00";
  var whole = Math.floor(seconds);
  return Math.floor(whole / 60) + ":" + String(whole % 60).padStart(2, "0");
}

document.querySelectorAll("#page h1, #page h2").forEach(function (heading) {
  var align = heading.closest(".text-left") ? "left" : heading.closest(".text-right") ? "right" : "center";
  var shapes = {
    left: function (t) { return Math.pow(1 - t, 0.7); },
    right: function (t) { return Math.pow(t, 0.7); },
    center: function (t) { return Math.sin(t * Math.PI); }
  };
  var svg = buildWaveform(heading.textContent, 40, shapes[align], 0.94);
  svg.setAttribute("class", "waveform");
  heading.classList.add("has-wave");
  heading.appendChild(svg);
});

document.querySelectorAll(".project audio").forEach(function (audio) {
  var bars = 100;
  var player = document.createElement("div");
  player.className = "player";

  var toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "player-toggle";
  toggle.setAttribute("aria-label", "Play");
  var glyph = document.createElement("span");
  glyph.className = "glyph";
  toggle.append(glyph);

  var scrub = document.createElement("div");
  scrub.className = "player-scrub";
  scrub.tabIndex = 0;
  scrub.setAttribute("role", "slider");
  scrub.setAttribute("aria-label", "Seek");
  scrub.setAttribute("aria-valuemin", "0");
  scrub.setAttribute("aria-valuenow", "0");
  var src = audio.getAttribute("src");
  var lines = [];

  function mount(envelope, variation) {
    var wave = buildWaveform(src, bars, envelope, variation);
    scrub.replaceChildren(wave);
    lines = wave.querySelectorAll("line");
    render();
  }

  var time = document.createElement("span");
  time.className = "player-time";
  time.textContent = "0:00";

  var body = document.createElement("div");
  body.className = "player-body";
  var project = audio.closest(".project");
  var tracks = project.querySelectorAll("audio");
  if (audio.title) {
    var title = document.createElement("span");
    title.className = "player-title";
    var number = tracks.length > 1 ? String(Array.prototype.indexOf.call(tracks, audio) + 1).padStart(2, "0") + " - " : "";
    title.textContent = number + audio.title;
    body.append(title);
  }
  body.append(scrub);

  player.append(toggle, body, time);
  audio.removeAttribute("controls");
  audio.preload = "metadata";
  audio.hidden = true;
  audio.after(player);

  mount(fadeEnds(loudness(src)), 0.35);
  fetch(src + ".json")
    .then(function (response) { return response.ok ? response.json() : Promise.reject(); })
    .then(function (peaks) {
      mount(function (t) { return peaks[Math.min(peaks.length - 1, Math.floor(t * peaks.length))]; }, 0);
    })
    .catch(function () {});

  function render() {
    var ratio = audio.duration ? audio.currentTime / audio.duration : 0;
    var played = Math.round(ratio * bars);
    lines.forEach(function (line, index) {
      line.classList.toggle("is-played", index < played);
    });
    scrub.setAttribute("aria-valuemax", Math.floor(audio.duration || 0));
    scrub.setAttribute("aria-valuenow", Math.floor(audio.currentTime));
    time.textContent = formatTime(audio.currentTime) + (audio.duration ? " / " + formatTime(audio.duration) : "");
  }

  function seekTo(clientX) {
    var box = scrub.getBoundingClientRect();
    var ratio = Math.min(1, Math.max(0, (clientX - box.left) / box.width));
    if (audio.duration) audio.currentTime = ratio * audio.duration;
  }

  toggle.addEventListener("click", function () {
    if (audio.paused) {
      document.querySelectorAll(".project audio").forEach(function (other) {
        if (other !== audio) other.pause();
      });
      audio.play();
    } else {
      audio.pause();
    }
  });
  audio.addEventListener("play", function () {
    player.classList.add("is-playing");
    toggle.setAttribute("aria-label", "Pause");
  });
  audio.addEventListener("pause", function () {
    player.classList.remove("is-playing");
    toggle.setAttribute("aria-label", "Play");
  });
  audio.addEventListener("timeupdate", render);
  audio.addEventListener("loadedmetadata", render);
  audio.addEventListener("ended", function () {
    render();
    var next = tracks[Array.prototype.indexOf.call(tracks, audio) + 1];
    if (next) next.play();
  });

  scrub.addEventListener("pointerdown", function (event) {
    scrub.setPointerCapture(event.pointerId);
    seekTo(event.clientX);
  });
  scrub.addEventListener("pointermove", function (event) {
    if (scrub.hasPointerCapture(event.pointerId)) seekTo(event.clientX);
  });
  scrub.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") audio.currentTime += 5;
    else if (event.key === "ArrowLeft") audio.currentTime -= 5;
    else return;
    event.preventDefault();
  });
  render();
});

document.addEventListener("click", function (event) {
  var facade = event.target.closest(".video-facade");
  if (!facade) return;
  event.preventDefault();
  var frame = document.createElement("iframe");
  frame.src = "https://www.youtube-nocookie.com/embed/" + facade.dataset.video + "?autoplay=1&rel=0&playsinline=1";
  frame.title = facade.dataset.title;
  frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frame.allowFullscreen = true;
  facade.replaceWith(frame);
  frame.focus();
});
