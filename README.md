# YouTube Speed Extension

A lightweight Chrome/Edge extension that lets you control YouTube playback speed without opening the extension popup every time. While watching a video, you can type a speed such as `1.5` and press `Enter` to instantly update `document.querySelector("video").playbackRate`. A small on-page message confirms the entered speed and the applied result.

---

## ⚙️ Features

- ⌨️ Direct keyboard entry on YouTube pages, such as `1.25` + `Enter`
- 💬 Small on-page toast message while entering and applying speed
- 🎛️ Popup fallback for manual speed changes from `0.1x` to `16x`
- 🛠️ Content script updates the YouTube player speed using the page video element
- 📦 Minimal dependencies and simple manifest configuration

## 📁 Project Structure

```
content.js        # Script injected into YouTube pages to handle keyboard input and update playback speed
manifest.json     # Extension metadata and permissions
popup.html        # Popup UI for manual speed entry and shortcut hint
popup.js          # Logic for sending popup speed changes to the content script
README.md         # This documentation
```

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/aayush-48/youtube_speed_extension.git
   ```

2. **Load in Chrome/Edge**
   - Open `chrome://extensions` (or `edge://extensions`).
   - Enable **Developer mode** (toggle in top right).
   - Click **Load unpacked** and select the project folder.
   - The extension icon will appear next to the address bar.

3. **Use the extension**
   - Navigate to a YouTube video.
   - Type a speed such as `1.5` while the video page is open.
   - Press `Enter` to apply it instantly.
   - You will see a small message showing the entered speed and confirmation after the change.
   - If needed, you can still click the extension icon and apply a speed manually from the popup.

## ⌨️ Keyboard Usage

- Type digits directly on the YouTube page to build a speed value
- Use `.` for decimal speeds like `1.25`
- Press `Enter` to apply the typed speed
- Press `Backspace` to remove the last typed character
- Press `Escape` to cancel the current speed entry

Examples:

- `2` + `Enter` → sets speed to `2x`
- `1.5` + `Enter` → sets speed to `1.5x`
- `0.75` + `Enter` → sets speed to `0.75x`

## 📝 Customization

- Adjust the allowed speed range by editing the limits in `content.js`.
- Change toast styling or timing in `content.js`.
- Update popup defaults or input settings in `popup.html` and `popup.js`.
- Extend support to other video sites by modifying the `content.js` selector logic.

## 🛠️ Development Notes

- The extension runs a content script (`content.js`) on YouTube player pages (`https://www.youtube.com/*`).
- `content.js` listens for keyboard input on YouTube pages and applies the speed to the `video` element.
- `popup.js` sends messages to the content script to change the `playbackRate` of the `video` element.
- Manifest v3 is used, so background scripts are service workers and no persistent scripts are required.

---

Have ideas or improvements? Open an issue or submit a pull request – contributions are welcome! 😊

---

Made with ❤️ by Aayush
