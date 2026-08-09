# YouTube Time Savings

A Chrome extension that shows a playback speed adjusted timer next to YouTube's native video timer.

## What it does

YouTube's timer always shows real elapsed/total time, regardless of playback speed. This extension adds a second timer next to it showing what those numbers actually mean at your current speed.

Example, a 60 minute video played at 2x:

```
0:19 / 16:31 [0:09 / 8:15 @ 2x]
```

## Screenshots

### Normal speed (1x)
![1x speed](screenshots/1x.png)

### High speed extremes (via Video Speed Controller)

Works with any playbackRate, not just YouTube's built-in options. Tested down to 0.07x and up to 16x using the [Video Speed Controller](https://chromewebstore.google.com/detail/video-speed-controller/nffaoalbilbmmfgbnbgppjihopabppdk) extension.

![0.07x speed](screenshots/1.5x.png)
![16x speed](screenshots/16x.png)

## Install

1. Clone or download this repo.
2. Go to `chrome://extensions`.
3. Enable Developer mode (top right).
4. Click "Load unpacked".
5. Select the project folder.

## How it works

The extension reads `currentTime`, `duration`, and `playbackRate` directly from YouTube's HTML5 `<video>` element, not from YouTube's UI. This means it correctly picks up custom playback speeds like 16x or 0.07x, even though YouTube itself doesn't offer those natively.

```
adjustedElapsed = currentTime / playbackRate
adjustedDuration = duration / playbackRate
```

The adjusted timer is inserted directly into YouTube's own timer element (`.ytp-time-contents`), right after the native duration, and updates live on `timeupdate`, `ratechange`, `seeking`, `seeked`, `play`, and `pause`. It also re-attaches automatically when navigating between videos without a full page reload (YouTube's SPA behavior).

## Limitations

- Duration display on live streams can behave differently since YouTube's own native timer format changes for live content as well as doesnt show elapsed time unless hovered on the play bar.
- No settings, no popup, intentionally minimal.