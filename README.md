# Hugh Maxwell Dumago · AI Video Editor

Open `index.html` to preview the portfolio. It includes 17 selected Google Drive videos across five formats. Video files stream from Drive, and the site includes still frames from Google Drive as thumbnails. The contact form opens a prefilled draft in the visitor’s email app.

## Add a Google Drive video

1. Upload your video to Google Drive. Open the video file’s **Share** menu and choose **Copy link**. Use the file link, such as `https://drive.google.com/file/d/FILE_ID/view`, or its file ID.
2. In `project-data.js`, add or edit an entry and paste the link into `driveUrl`. Set `isSample` to `false`, give the project a unique `slug`, and add the title, description, category, and poster image path. Use `featured: true` to include the project in Featured. The order in this file controls the display order.
3. If the video should play for visitors who aren’t signed in, set that file’s **General access** to **Anyone with the link** and its role to **Viewer**. Do this only for work you intend to share with that audience. Test the portfolio and the **Open in Google Drive** link in a signed-out browser window.

Keep posters in `assets` and supply a description in `imageAlt`. For local MP4 or WebM files, use `videoUrl` instead of `driveUrl`. For YouTube or Vimeo, use `embedUrl`.

## GitHub

Extract this ZIP and commit the files to your repository. If you enable GitHub Pages, select the branch with `index.html` and the repository root as the source, when supported by your GitHub plan.
