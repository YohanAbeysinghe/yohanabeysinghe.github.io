"use strict";

const videos = document.querySelectorAll("video");
for (const video of videos) {
  // Show the whole comparison poster before the native controls take over.
  const play = document.createElement("button");
  play.type = "button";
  play.className = "poster-play";
  play.setAttribute("aria-label", "Play comparison. " + video.getAttribute("aria-label"));
  video.after(play);
  video.controls = false;

  function showControls() {
    const moveFocus = document.activeElement === play;
    video.controls = true;
    play.remove();
    if (moveFocus) video.focus({preventScroll: true});
  }

  play.addEventListener("click", () => video.play().catch(showControls));
  video.addEventListener("error", showControls, {once: true});
  video.addEventListener("play", () => {
    showControls();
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
