/* Edit this file */
const player = document.querySelector('.player');
const video = player.querySelector('.viewer');
const progress = player.querySelector('.progress');
const progressBar = player.querySelector('.progress__filled');
const toggle = player.querySelector('.toggle');
const skipButtons = player.querySelectorAll('[data-skip]');
const ranges = player.querySelectorAll('.player__slider');

// Initial progress bar ko 0% par set karein (kyunki CSS mein default 50% hai)
progressBar.style.flexBasis = '0%';

// 1. Play / Pause toggle function
function togglePlay() {
  const method = video.paused ? 'play' : 'pause';
  video[method]();
}

// 2. Button icon update karein (► ya ❚ ❚)
function updateButton() {
  const icon = this.paused ? '►' : '❚ ❚';
  toggle.textContent = icon;
}

// 3. Skip buttons (« 10s aur 25s ») ka logic
function skip() {
  const skipTime = parseFloat(this.dataset.skip);
  const targetTime = video.currentTime + skipTime;

  if (!Number.isNaN(video.duration)) {
    video.currentTime = Math.max(0, Math.min(video.duration, targetTime));
  } else {
    video.currentTime = Math.max(0, targetTime);
  }
}

// 4. Volume aur Playback Speed sliders handle karein
function handleRangeUpdate() {
  video[this.name] = this.value;
}

// 5. Progress bar ko video time ke saath update karein
function handleProgress() {
  if (!video.duration) return;
  const percent = (video.currentTime / video.duration) * 100;
  progressBar.style.flexBasis = `${percent}%`;
}

// 6. Progress bar par click ya drag karke video seek karein
function scrub(e) {
  if (!video.duration) return;
  const scrubTime = (e.offsetX / progress.offsetWidth) * video.duration;
  video.currentTime = scrubTime;
}

// 7. Edge case: Agar download.mp4 load na ho toh error handle karein
function handleVideoError() {
  const existingError = player.querySelector('.player__error');
  if (existingError) return;

  const errorDiv = document.createElement('div');
  errorDiv.className = 'player__error';
  errorDiv.textContent = 'Error: Video failed to load.';
  errorDiv.style.cssText =
    'position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); color:#fff; background:rgba(0,0,0,0.8); padding:10px 15px; font-size:16px; border-radius:4px;';
  player.appendChild(errorDiv);
}

// Event Listeners
video.addEventListener('click', togglePlay);
video.addEventListener('play', updateButton);
video.addEventListener('pause', updateButton);
video.addEventListener('timeupdate', handleProgress);
video.addEventListener('error', handleVideoError);

toggle.addEventListener('click', togglePlay);

skipButtons.forEach((button) => button.addEventListener('click', skip));

ranges.forEach((range) => {
  range.addEventListener('change', handleRangeUpdate);
  range.addEventListener('input', handleRangeUpdate);
});

let mousedown = false;
progress.addEventListener('click', scrub);
progress.addEventListener('mousemove', (e) => mousedown && scrub(e));
progress.addEventListener('mousedown', () => (mousedown = true));
progress.addEventListener('mouseup', () => (mousedown = false));
