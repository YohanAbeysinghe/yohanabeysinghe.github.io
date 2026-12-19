'use strict';

const get = id => document.getElementById(id);
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const network = navigator.connection;
const conserve = () => motion.matches || network?.saveData;
const canPlay = document.createElement('video').canPlayType('video/mp4; codecs="avc1.64001f"');

function playLabel(button, playing, suffix = '') {
  const action = playing ? 'Pause' : 'Play';
  button.querySelector('use').setAttribute('href', playing ? '#pause' : '#play');
  button.querySelector('span').textContent = action + suffix;
  button.setAttribute('aria-label', action + (suffix || ' previews'));
}

// Only the small, eight-second excerpts may start automatically.
const previewGrid = get('previews');
const previews = [...previewGrid.querySelectorAll('video')];
const previewButton = get('preview-control');
let previewVisible = false;
let previewWanted = !conserve();

function previewFallback() {
  if (!previewGrid.isConnected) return;
  previewWanted = false;
  previews.forEach(video => video.pause());
  previewButton.hidden = true;
  const still = get('teaser').cloneNode(true);
  still.removeAttribute('id');
  still.className = 'preview-fallback';
  previewGrid.replaceWith(still);
}

function updatePreviews() {
  const playing = previewWanted && previewVisible && !document.hidden;
  playLabel(previewButton, playing);
  for (const video of previews) {
    if (!playing) {
      video.pause();
      continue;
    }
    if (!video.src) video.src = video.dataset.src;
    video.play().catch(error => {
      if (error.name === 'AbortError') return;
      if (error.name === 'NotSupportedError') return previewFallback();
      previewWanted = false;
      updatePreviews();
    });
  }
}

if (canPlay) {
  previewButton.hidden = false;
  previews.forEach(video => video.addEventListener('error', previewFallback));
  previewButton.onclick = () => {
    previewWanted = !previewWanted;
    updatePreviews();
  };
  new IntersectionObserver(([entry]) => {
    previewVisible = entry.isIntersecting;
    updatePreviews();
  }).observe(previewGrid);
  const preferencesChanged = () => {
    if (conserve()) {
      previewWanted = false;
      updatePreviews();
    }
  };
  motion.addEventListener('change', preferencesChanged);
  network?.addEventListener('change', preferencesChanged);
} else {
  previewFallback();
  get('demo-link').querySelector('span').textContent = 'Experiments';
}

const stepText = {
  0: 'The gray dots mark the initial waypoints. The star marks the goal.',
  6: 'After 6 updates, the orange path extends toward the goal. The dashed line shows the initial path.',
  14: 'After 14 updates, the model has adjusted the spacing of the final waypoints near the goal.'
};
get('updates').hidden = false;
get('updates').onchange = event => {
  const step = event.target.value;
  const image = get('refinement-image');
  image.src = image.parentElement.href = 'assets/figures/refine-' + step + '.png';
  image.alt = get('step-caption').textContent = stepText[step];
};

// The duration of each separate recording sets its own end, without retiming.
const policies = [
  ['gear', 'GEAR-Nav'], ['omni', 'OmniVLA'], ['navila', 'NaVILA'], ['tic', 'TIC-VLA']
];
const scenes = {
  1: ['Go around a chair to reach the person in orange.', 'Language instruction', 16, [32, 48.267]],
  2: ['Pass a moving person and round a table to reach the blue chair.', 'Robot-frame waypoint', 16, [29, 36.4, 31, 13.667]],
  3: ['Approach the scooter outdoors after a pedestrian passes.', 'Goal image crop', 20, [55, 85.3, 87.533, 13.133]]
};
const runs = get('runs');
const slider = get('timeline');
const toggle = get('toggle');
const time = seconds => Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
let videos = [];
let playing = false;
let generation = 0;

function setClock(position) {
  slider.value = position;
  get('clock').textContent = time(position) + ' / ' + time(+slider.max);
  slider.setAttribute('aria-valuetext', time(position) + ' of ' + time(+slider.max));
}

function pauseTrials() {
  generation++;
  playing = false;
  videos.forEach(video => video.pause());
  playLabel(toggle, false, ' all');
}

function progress() {
  if (!playing) return;
  setClock(Math.max(...videos.map(video => video.currentTime)));
  if (videos.every(video => video.ended)) pauseTrials();
}

function seek(position) {
  for (const video of videos) {
    if (!video.src) video.src = video.dataset.src;
    // Seeking beyond the end keeps the last decoded frame in view.
    video.currentTime = Math.min(position, video.duration || +video.dataset.duration);
  }
  setClock(position);
}

async function playTrials(restart = false) {
  if (restart || +slider.value >= +slider.max || videos.every(video => video.ended)) seek(0);
  const id = ++generation;
  playing = true;
  playLabel(toggle, true, ' all');
  get('playback-note').textContent = '';
  try {
    await Promise.all(videos.map(video => {
      if (!video.src) video.src = video.dataset.src;
      if (!video.ended && video.currentTime < (video.duration || Infinity)) return video.play();
    }));
  } catch (error) {
    if (generation !== id || error.name === 'AbortError') return;
    pauseTrials();
    get('playback-note').textContent = 'Playback stopped. Select Play all to resume the available trials.';
  }
}

function selectScene() {
  pauseTrials();
  videos.forEach(video => {
    video.onerror = null;
    video.removeAttribute('src');
    video.load();
  });
  const selected = get('scenes').querySelector(':checked');
  const number = selected.value;
  const [task, input, successes, durations] = scenes[number];
  const sceneName = selected.nextElementSibling.textContent;
  get('task').textContent = task;
  get('goal').textContent = 'GEAR-Nav · ' + input + ' · ' + successes + '/20 successes';
  get('playback-note').textContent = '';
  get('players').hidden = false;
  runs.replaceChildren();
  runs.dataset.count = durations.length;
  slider.max = Math.ceil(Math.max(...durations) * 10) / 10;
  setClock(0);
  videos = durations.map((duration, i) => {
    const [key, name] = policies[i];
    const path = 'assets/video/' + number + '-' + key;
    const figure = document.createElement('figure');
    const video = document.createElement('video');
    video.muted = video.playsInline = true;
    video.preload = 'none';
    video.dataset.src = path + '.mp4';
    video.dataset.duration = duration;
    video.poster = path + '.jpg';
    video.setAttribute('aria-label', name + ' trial, scene ' + sceneName);
    video.ontimeupdate = video.onended = progress;
    video.onerror = () => {
      figure.remove();
      videos = videos.filter(other => other !== video);
      runs.dataset.count = videos.length;
      if (!videos.length) {
        pauseTrials();
        get('players').hidden = true;
      } else {
        slider.max = Math.ceil(10 * Math.max(...videos.map(item => +item.dataset.duration))) / 10;
        progress();
      }
    };
    const label = document.createElement('figcaption');
    label.innerHTML = '<strong>' + name + '</strong><small>' + time(duration) + '</small>';
    figure.append(video, label);
    runs.append(figure);
    return video;
  });
}

toggle.onclick = () => playing ? pauseTrials() : playTrials();
get('replay').onclick = () => playTrials(true);
slider.oninput = () => {
  seek(+slider.value);
  // A previously ended clip needs play() again after scrubbing back into it.
  if (playing && +slider.value < +slider.max) playTrials();
};
get('scenes').onchange = selectScene;
if (canPlay) {
  get('comparison').hidden = false;
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !videos.length && !runs.dataset.count) selectScene();
    if (!entry.isIntersecting) pauseTrials();
  }).observe(get('players'));
}
document.addEventListener('visibilitychange', () => {
  updatePreviews();
  if (document.hidden) pauseTrials();
});

// The original image links also work without JavaScript.
const viewer = get('viewer');
const viewport = viewer.querySelector('.viewport');
function zoom(actual) {
  viewport.classList.toggle('actual', actual);
  get('zoom').textContent = actual ? 'Fit image' : 'Actual size';
  viewport.scrollTo(0, 0);
}
document.addEventListener('click', event => {
  const link = event.target.closest('a.enlarge');
  if (!link || !viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  pauseTrials();
  const image = viewport.querySelector('img');
  image.alt = link.querySelector('img').alt;
  image.src = link.href;
  viewer.showModal();
  zoom(innerWidth < 740);
});
get('zoom').onclick = () => zoom(!viewport.classList.contains('actual'));
viewer.onclick = event => { if (event.target === viewer) viewer.close(); };

let confirmation;
get('copy').hidden = false;
get('copy').onclick = async () => {
  const citation = get('citation');
  const status = get('copy-status');
  clearTimeout(confirmation);
  try {
    await navigator.clipboard.writeText(citation.textContent);
    status.textContent = 'Copied!';
  } catch {
    const selection = getSelection();
    selection.selectAllChildren(citation);
    if (document.execCommand('copy')) {
      selection.removeAllRanges();
      status.textContent = 'Copied!';
    } else {
      status.textContent = 'Citation selected. Use your device’s Copy command.';
    }
  }
  confirmation = setTimeout(() => { status.textContent = ''; }, 3500);
};
