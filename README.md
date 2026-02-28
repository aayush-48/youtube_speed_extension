# YouTube Speed Extension

A lightweight Chrome/Edge extension that allows you to control the playback speed of YouTube videos directly from a popup interface. Built using vanilla JavaScript, HTML, and the Chrome extension APIs, this project demonstrates how to interact with webpage content and create a user-friendly browser extension.

---

## ⚙️ Features

- 🎛️ Popup with speed controls (e.g. 0.5x, 1x, 1.5x, 2x)
- 🛠️ Injects a content script (`content.js`) to manipulate the YouTube player
- 📦 Minimal dependencies and simple manifest configuration

## 📁 Project Structure

```
content.js        # Script injected into YouTube pages to update playback speed
manifest.json     # Extension metadata and permissions
popup.html        # UI presented when the extension icon is clicked
popup.js          # Logic for the popup buttons
README.md         # This documentation
```

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/youtube_speed_extension.git
   cd youtube_speed_extension
   ```

2. **Load in Chrome/Edge**
   - Open `chrome://extensions` (or `edge://extensions`).
   - Enable **Developer mode** (toggle in top right).
   - Click **Load unpacked** and select the project folder.
   - The extension icon will appear next to the address bar.

3. **Use the extension**
   - Navigate to a YouTube video.
   - Click the extension icon and choose a speed.
   - The video will immediately adjust to the selected playback rate.

## 📝 Customization

- Add new speed options by editing `popup.html` and updating `popup.js` accordingly.
- Enhance UI with CSS or additional controls.
- Extend support to other video sites by modifying the `content.js` selector logic.

## 🛠️ Development Notes

- The extension runs a content script (`content.js`) on YouTube player pages (`https://www.youtube.com/*`).
- `popup.js` sends messages to the content script to change the `playbackRate` of the `video` element.
- Manifest v3 is used, so background scripts are service workers and no persistent scripts are required.

---

Have ideas or improvements? Open an issue or submit a pull request – contributions are welcome! 😊

---

Made with ❤️ by Aayush