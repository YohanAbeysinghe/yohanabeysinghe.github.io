"use strict";

const demos = [
  {
    id: "sign", kind: "Text replacement", subject: "Whale shark sign", source: "ViTeX-Bench",
    question: "What location is written on the sign?", original: "in Oslob", edited: "in Cebu",
    note: "The place name changes while the words “Whale shark” stay in place."
  },
  {
    id: "count", kind: "Object addition", subject: "Stationary objects", source: "MVBench",
    question: "How many brown objects are stationary?", original: "One", edited: "Two",
    note: "Watch the left side of the edited clip for the extra brown object."
  },
  {
    id: "mat", kind: "Object removal", subject: "Exercise mat", source: "Video-MME-v2",
    question: "What is on the floor beneath the person?", original: "A black exercise mat", edited: "Bare floor",
    note: "The mat disappears from beneath the person’s feet in this excerpt."
  },
  {
    id: "bear", kind: "Material change", subject: "Bronze bear", source: "FiVE",
    question: "What color is the bear?", original: "Brown", edited: "Bronze",
    note: "The bear’s brown fur takes on a reflective bronze finish."
  }
];

const byId = id => document.getElementById(id);
const list = byId("demo-list");
const video = byId("demo-video");
const demoFields = {"demo-kind":"kind", "demo-source":"source", "demo-question":"question",
  "answer-original":"original", "answer-edited":"edited", "demo-note":"note"};

function selectDemo(demo) {
  video.pause();
  video.poster = "assets/" + demo.id + ".jpg";
  video.src = "assets/" + demo.id + ".mp4";
  video.setAttribute("aria-label", demo.kind + ". Original on left: " + demo.original + ". Edited on right: " + demo.edited + ".");
  for (const [id, field] of Object.entries(demoFields)) byId(id).textContent = demo[field];
  for (const choice of list.children) choice.setAttribute("aria-pressed", String(choice.dataset.demo === demo.id));
  video.load();
}

for (const demo of demos) {
  const choice = document.createElement("button");
  choice.className = "demo-choice";
  choice.type = "button";
  choice.dataset.demo = demo.id;
  choice.setAttribute("aria-controls", "demo-video demo-question");
  const thumb = document.createElement("img");
  thumb.src = "assets/" + demo.id + "-thumb.jpg";
  thumb.alt = "";
  const label = document.createElement("span");
  label.textContent = demo.kind;
  const subject = document.createElement("small");
  subject.textContent = demo.subject;
  label.append(subject);
  choice.append(thumb, label);
  choice.addEventListener("click", () => selectDemo(demo));
  list.append(choice);
}
selectDemo(demos[0]);

function attachPlayer(movie) {
  const bar = document.createElement("div");
  bar.className = "playback";
  const play = document.createElement("button");
  play.type = "button";
  const seek = document.createElement("input");
  seek.type = "range";
  seek.min = "0";
  seek.max = "100";
  seek.step = ".1";
  seek.value = "0";
  seek.setAttribute("aria-label", "Video position");
  const screen = document.createElement("button");
  screen.type = "button";
  screen.textContent = "Full screen";
  screen.className = "enlarge";
  bar.append(play, seek);
  if (movie.requestFullscreen || movie.webkitEnterFullscreen) bar.append(screen);
  movie.after(bar);
  function refresh() {
    play.textContent = movie.paused ? "▶  Play" : "Ⅱ  Pause";
    play.setAttribute("aria-label", movie.paused ? "Play comparison" : "Pause comparison");
    seek.value = movie.duration ? 100 * movie.currentTime / movie.duration : 0;
    seek.setAttribute("aria-valuetext", Math.floor(movie.currentTime || 0) + " seconds");
    seek.disabled = !Number.isFinite(movie.duration);
  }
  async function toggle() {
    if (movie.paused) {
      if (movie.ended) movie.currentTime = 0;
      try { await movie.play(); } catch { movie.controls = true; }
    } else movie.pause();
  }
  play.addEventListener("click", toggle);
  movie.addEventListener("click", () => { if (!movie.controls) toggle(); });
  movie.addEventListener("play", () => {
    document.querySelectorAll("video").forEach(other => { if (other !== movie) other.pause(); });
  });
  seek.addEventListener("input", () => { if (Number.isFinite(movie.duration)) movie.currentTime = movie.duration * seek.value / 100; });
  screen.addEventListener("click", async () => {
    try {
      movie.controls = true;
      if (movie.requestFullscreen) await movie.requestFullscreen();
      else movie.webkitEnterFullscreen();
    } catch { movie.controls = false; }
  });
  document.addEventListener("fullscreenchange", () => { movie.controls = document.fullscreenElement === movie; });
  movie.addEventListener("webkitendfullscreen", () => { movie.controls = false; });
  for (const event of ["loadedmetadata","durationchange","timeupdate","play","pause","ended","emptied"]) movie.addEventListener(event, refresh);
  movie.controls = false;
  refresh();
}
document.querySelectorAll("video").forEach(attachPlayer);

const scores = {
  "Qwen3.5-9B": [
    [
      0,
      69.1,
      63.0
    ],
    [
      1,
      75.2,
      63.3
    ],
    [
      10,
      98.2,
      47.5
    ]
  ],
  "Qwen3.5-27B": [
    [
      0,
      70.9,
      65.9
    ],
    [
      1,
      75.4,
      60.7
    ],
    [
      10,
      97.1,
      39.5
    ]
  ],
  "InternVL3.5-8B": [
    [
      0,
      63.0,
      57.1
    ],
    [
      1,
      73.6,
      64.5
    ],
    [
      10,
      98.3,
      60.1
    ]
  ],
  "InternVL3.5-14B": [
    [
      0,
      64.0,
      58.9
    ],
    [
      1,
      69.7,
      56.7
    ],
    [
      10,
      98.6,
      47.0
    ]
  ],
  "InternVL3.5-38B": [
    [
      0,
      68.0,
      63.0
    ],
    [
      1,
      74.1,
      72.7
    ],
    [
      10,
      98.1,
      48.7
    ]
  ],
  "Molmo2-8B": [
    [
      0,
      67.1,
      61.0
    ],
    [
      1,
      72.2,
      56.5
    ],
    [
      10,
      97.4,
      45.9
    ]
  ]
};

const select = byId("model");
for (const name of Object.keys(scores)) select.add(new Option(name, name));

function showScores() {
  const rows = scores[select.value].map(([epoch, original, edited]) => {
    const row = document.createElement("div");
    row.className = "chart-row";
    const label = document.createElement("span");
    label.className = "epoch";
    label.textContent = epoch === 0 ? "Release" : "Epoch " + epoch;
    const lines = document.createElement("div");
    for (const [type, value] of [["Original",original],["Edited",edited]]) {
      const line = document.createElement("div");
      line.className = "bar-line " + type.toLowerCase();
      const bar = document.createElement("span");
      bar.setAttribute("aria-hidden", "true");
      bar.style.setProperty("--value", value + "%");
      const score = document.createElement("b");
      const descriptor = document.createElement("span");
      descriptor.className = "sr-only";
      descriptor.textContent = type + " clips: ";
      score.append(descriptor, value.toFixed(1) + "%");
      line.append(bar, score);
      lines.append(line);
    }
    row.append(label, lines);
    return row;
  });
  byId("chart-rows").replaceChildren(...rows);
}
select.addEventListener("change", showScores);
showScores();

byId("copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(byId("bib").textContent);
    byId("copy").textContent = "Citation copied";
    byId("copy-status").textContent = "Citation copied to clipboard.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(byId("bib"));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    byId("copy-status").textContent = "Citation selected. Use your device’s copy command.";
    byId("copy").textContent = "Citation selected";
  }
});
