# Hugh Maxwell Dumago · AI Video Editor

This static portfolio presents 12 video edits across five formats. Each video plays through Google Drive. The contact form opens a prefilled draft in the visitor’s email app.

## Run the portfolio

Open `index.html` in a browser or serve this folder with a static web server. The three featured thumbnails are in `assets/portfolio`. The other thumbnails load from Drive, and the fonts load from Google Fonts.

## Add a video

1. In Google Drive, open the video’s **Share** menu and choose **Copy link**.
2. In `project-data.js`, add a unique `slug`, `title`, and `type`. Paste the video link into `driveUrl` and set `image` to the poster path or URL. Set `portrait: true` for a vertical video, `featured: true` to add it to the featured picker, or `showInIndex: false` to hide it from the project index.
3. Test playback using the same Google Drive access your visitors will have. Use **Open in Google Drive** to verify the file directly.
