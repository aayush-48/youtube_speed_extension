chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "SET_SPEED") {
    const video = document.querySelector("video");
    if (video) {
      video.playbackRate = message.value;
    }
  }
});