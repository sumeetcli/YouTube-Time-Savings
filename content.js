(function() {
  console.log('YT Time Savings: Script loaded');

  var displayBoxId = 'yt-time-savings-display';
  var videoElement = null;
  var observer = null;

  function formatTime(totalSeconds) {
    if (isNaN(totalSeconds) || totalSeconds == Infinity) {
      return '0:00';
    }

    var hours = Math.floor(totalSeconds / 3600);
    var minutes = Math.floor((totalSeconds - hours * 3600) / 60);
    var seconds = Math.floor(totalSeconds % 60);

    var minutesString = minutes.toString();
    if (minutesString.length < 2 && hours > 0) minutesString = '0' + minutesString;

    var secsString = seconds.toString();
    if (secsString.length < 2) secsString = '0' + secsString;

    if (hours > 0) {
      return hours + ':' + minutesString + ':' + secsString;
    } else {
      return minutesString + ':' + secsString;
    }
  }

  function updateTimer() {
    if (videoElement == null) return;

    var rate = videoElement.playbackRate;
    var currentTime = videoElement.currentTime / rate;
    var totalTime = videoElement.duration / rate;

    var displayString = '[' + formatTime(currentTime) + ' / ' + formatTime(totalTime) + ' @ ' + rate + 'x]';

    var displayElem = document.getElementById(displayBoxId);

    if (displayElem == null) {
      var container = document.querySelector('.ytp-time-contents');
      console.log('YT Time Savings: Container found:', container);

      if (container != null) {
        displayElem = document.createElement('span');
        displayElem.id = displayBoxId;
        displayElem.style.color = '#90ee90'; // light green
        displayElem.style.marginLeft = '5px';
        container.appendChild(displayElem);
      }
    }

    if (displayElem != null) displayElem.textContent = displayString;
  }

  function attachListeners(video) {
    if (videoElement == video) {
      return;
    }

    if (videoElement != null) {
      videoElement.removeEventListener('timeupdate', updateTimer);
      videoElement.removeEventListener('ratechange', updateTimer);
      videoElement.removeEventListener('durationchange', updateTimer);
      videoElement.removeEventListener('seeking', updateTimer);
      videoElement.removeEventListener('seeked', updateTimer);
      videoElement.removeEventListener('play', updateTimer);
      videoElement.removeEventListener('pause', updateTimer);
    }

    videoElement = video;

    videoElement.addEventListener('timeupdate', updateTimer);
    videoElement.addEventListener('ratechange', updateTimer);
    videoElement.addEventListener('durationchange', updateTimer);
    videoElement.addEventListener('seeking', updateTimer);
    videoElement.addEventListener('seeked', updateTimer);
    videoElement.addEventListener('play', updateTimer);
    videoElement.addEventListener('pause', updateTimer);

    updateTimer();
  }

  function init() {
    console.log('YT Time Savings: init() called');

    var video = document.querySelector('video');
    console.log('YT Time Savings: Video element found:', video);

    if (video != null) {
      attachListeners(video);

      if (observer != null) observer.disconnect();
      observer = null;
    } else {
      if (observer == null) {
        observer = new MutationObserver(function() {
          var video = document.querySelector('video');
          if (video != null) {
            console.log('YT Time Savings: Video element found via observer:', video);
            attachListeners(video);
            observer.disconnect();
            observer = null;
          }
        });

        observer.observe(document.body, { childList: true, subtree: true });
      }
    }
  }

  init();

  document.addEventListener('yt-navigate-finish', function() {
    console.log('YT Time Savings: Navigation finished');
    setTimeout(function() {
      init();
    }, 100);
  });

  document.addEventListener('visibilitychange', function() {
    if (document.visibilityState === 'visible') init();
  });
})();
