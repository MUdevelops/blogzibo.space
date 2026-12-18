# [Blogzibo](https://blogzibo.space/)

Edit plain-text SRT and WebVTT subtitles locally in your browser. No video upload or account is needed.

![Blogzibo audio waveform and caption timing preview](../social.png)

## Test a caption workflow

1. Open the [caption checker](https://blogzibo.space/caption-checker/) and choose **Use sample**. Check the second cue for a 50 millisecond overlap.
2. Compare the [two possible timing edits](https://blogzibo.space/fix-srt-overlap/) and check reading speed again.
3. Use [subtitle sync](https://blogzibo.space/subtitle-delay/) for a track-wide shift or two-point drift correction. Use the [SRT and VTT converter](https://blogzibo.space/srt-vtt-converter/) to change formats.

If two cues merge, try this [blank-line repair example](https://blogzibo.space/srt-missing-blank-line/).

## Run locally

Serve this repository with `python -m http.server 8000` and open http://localhost:8000/. Parsing and export run in `app.js`. Files must be UTF-8 text up to 2 MB. Use a full editor for custom positioning and styling.
