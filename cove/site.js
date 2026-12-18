"use strict";

const videos = document.querySelectorAll("video");
for (const video of videos) {
  video.addEventListener("play", () => {
    for (const other of videos) {
      if (other !== video) other.pause();
    }
  });
}

const copy = document.getElementById("copy");
const bib = document.getElementById("bib");
const status = document.getElementById("copy-status");
copy.hidden = false;
copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(bib.textContent);
    copy.textContent = "Copied";
    status.textContent = "Citation copied to clipboard.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(bib);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copy.textContent = "Citation selected";
    status.textContent = "Use your device’s copy command.";
  }
});
