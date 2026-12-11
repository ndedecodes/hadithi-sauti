Hadithi Sauti - website with offline support
============================================
Files: index.html (the site), sw.js (offline engine), manifest.webmanifest and icons (install on phone/laptop).

To try it on your computer, you must serve it over http, not double-click, because offline mode needs a web server:
  python3 -m http.server 8000   (inside this folder), then open http://localhost:8000
To publish: upload the whole folder to Netlify Drop, GitHub Pages or Cloudflare Pages (these use https, which offline mode requires).

Offline: after one visit online, the site, stories, pictures and fonts are saved and open without internet. A "Save to this device" button appears where the browser allows installing.
Fonts: Fredoka and Nunito load from Google Fonts on the first visit and are then kept for offline use.
(Opening index.html by double-click still shows the site, but without offline saving.)
To add recorded audio later, put the mp3 files in this folder; they will be saved the same way.

Credits: stories and illustrations from the African Storybook (Saide) via Storybooks Canada / Storybooks Kenya, licence CC BY 3.0 or CC BY-NC 3.0 as marked on each story (Tazama wanyama, Wapi paka wangu? and Hisia are non-commercial). 
