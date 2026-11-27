/* Edit this file */
const player = document.querySelector('.player');
const video = player.querySelector('.viewer');
const progress = player.querySelector('.progress');
const progressBar = player.querySelector('.progress__filled');
const toggle = player.querySelector('.toggle');
const skipButtons = player.querySelectorAll('[data-skip]');
const ranges = player.querySelectorAll('.player__slider');

// 1. Play / Pause toggle function
function togglePlay() {
  if (video.paused || video.ended) {
    video.play().catch((err) => {
      handleVideoError(err);
    });
  } else {
    video.pause();
  }
}

// 2. Button icon update karein (► ya ❚ ❚)
function updateButton() {
  const icon = video.paused ? '►' : '❚ ❚';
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
  const percent = video.duration ? (video.currentTime / video.duration) * 100 : 0;
  progressBar.style.flexBasis = `${percent}%`;
  progressBar.style.width = `${percent}%`;
}

// 6. Progress bar par click ya drag karke video seek karein
function scrub(e) {
  if (!video.duration) return;
  const scrubTime = (e.offsetX / progress.offsetWidth) * video.duration;
  video.currentTime = scrubTime;
}

// 7. Robust Video Error Handling
function handleVideoError() {
  let errorMessage = 'Error: Unable to load or play the video.';

  if (video.error) {
    switch (video.error.code) {
      case video.error.MEDIA_ERR_ABORTED:
        errorMessage = 'Error: Video playback was aborted.';
        break;
      case video.error.MEDIA_ERR_NETWORK:
        errorMessage = 'Error: A network error caused the video download to fail.';
        break;
      case video.error.MEDIA_ERR_DECODE:
        errorMessage = 'Error: The video playback was aborted due to a corruption problem.';
        break;
      case video.error.MEDIA_ERR_SRC_NOT_SUPPORTED:
        errorMessage = 'Error: The video format is not supported or file is missing.';
        break;
      default:
        errorMessage = 'Error: An unknown error occurred while loading the video.';
    }
  }

  let errorDiv = player.querySelector('.player__error');
  if (!errorDiv) {
    errorDiv = document.createElement('div');
    errorDiv.className = 'player__error';
    errorDiv.setAttribute('role', 'alert');
    errorDiv.style.cssText =
      'position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); color:#fff; background:rgba(220, 53, 69, 0.9); padding:12px 18px; font-size:16px; border-radius:5px; text-align:center; z-index:10;';
    player.appendChild(errorDiv);
  }

  errorDiv.textContent = errorMessage;
}

// Event Listeners
video.addEventListener('click', togglePlay);
video.addEventListener('play', updateButton);
video.addEventListener('pause', updateButton);
video.addEventListener('timeupdate', handleProgress);
video.addEventListener('loadedmetadata', handleProgress);
video.addEventListener('error', handleVideoError);
video.addEventListener('stalled', handleVideoError);

// Agar script load hone se pehle hi video fail ho chuka ho
if (video.error || video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
  handleVideoError();
}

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
