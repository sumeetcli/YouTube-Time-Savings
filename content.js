(function() {
  console.log('YT Time Savings: Script loaded');
  const DISPLAY_ID = 'yt-time-savings-display';
  let videoElement = null;
  let observer = null;

  // Format seconds into [H:]MM:SS
  function formatTime(seconds) {
    if (isNaN(seconds) || seconds === Infinity) return '0:00';
    
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    
    const parts = [];
    if (h > 0) parts.push(h);
    parts.push(h > 0 ? m.toString().padStart(2, '0') : m);
    parts.push(s.toString().padStart(2, '0'));
    
    return parts.join(':');
  }

  // Calculate and display the adjusted time
  function updateTimer() {
    if (!videoElement) return;

    const rate = videoElement.playbackRate;
    const adjustedElapsed = videoElement.currentTime / rate;
    const adjustedDuration = videoElement.duration / rate;

    const displayStr = ` [${formatTime(adjustedElapsed)} / ${formatTime(adjustedDuration)} @ ${rate}x]`;

    let displayElem = document.getElementById(DISPLAY_ID);
    if (!displayElem) {
      const container = document.querySelector('.ytp-time-contents');
      console.log('YT Time Savings: Container found:', container);
      if (container) {
        displayElem = document.createElement('span');
        displayElem.id = DISPLAY_ID;
        displayElem.style.color = '#90ee90'; // light green
        displayElem.style.marginLeft = '5px';
        container.appendChild(displayElem);
      }
    }

    if (displayElem) {
      displayElem.textContent = displayStr;
    }
  }

  // Bind events to the video element
  function attachListeners(el) {
    if (videoElement === el) return;
    
    if (videoElement) {
      videoElement.removeEventListener('timeupdate', updateTimer);
      videoElement.removeEventListener('ratechange', updateTimer);
      videoElement.removeEventListener('durationchange', updateTimer);
      videoElement.removeEventListener('seeking', updateTimer);
      videoElement.removeEventListener('seeked', updateTimer);
      videoElement.removeEventListener('play', updateTimer);
      videoElement.removeEventListener('pause', updateTimer);
    }

    videoElement = el;
    videoElement.addEventListener('timeupdate', updateTimer);
    videoElement.addEventListener('ratechange', updateTimer);
    videoElement.addEventListener('durationchange', updateTimer);
    videoElement.addEventListener('seeking', updateTimer);
    videoElement.addEventListener('seeked', updateTimer);
    videoElement.addEventListener('play', updateTimer);
    videoElement.addEventListener('pause', updateTimer);
    
    updateTimer();
  }

  // Setup extension and find the video tag
  function init() {
    console.log('YT Time Savings: init() called');
    const el = document.querySelector('video');
    console.log('YT Time Savings: Video element found:', el);
    if (el) {
      attachListeners(el);
      if (observer) {
        observer.disconnect();
        observer = null;
      }
    } else if (!observer) {
      // Use MutationObserver if video isn't in the DOM yet
      observer = new MutationObserver(() => {
        const video = document.querySelector('video');
        if (video) {
          console.log('YT Time Savings: Video element found via observer:', video);
          attachListeners(video);
          observer.disconnect();
          observer = null;
        }
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  init();

  // Re run init when YouTube navigates to a new video
  document.addEventListener('yt-navigate-finish', () => {
    console.log('YT Time Savings: Navigation finished');
    setTimeout(init, 100);
  });

  // Re run init when the tab becomes visible again
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      console.log('YT Time Savings: Tab became visible');
      init();
    }
  });
})();
