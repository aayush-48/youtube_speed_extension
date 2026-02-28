document.getElementById("speedForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const speed = parseInt(document.getElementById("speed").value);

  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: (speed) => {
      const video = document.querySelector("video");
      if (video) {
        video.playbackRate = speed;
      }
    },
    args: [speed]
  });
});