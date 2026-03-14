document.getElementById("speedForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const speed = Number.parseFloat(document.getElementById("speed").value);

  if (!Number.isFinite(speed) || speed <= 0) {
    return;
  }

  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  if (!tab?.id) {
    return;
  }

  await chrome.tabs.sendMessage(tab.id, {
    type: "SET_SPEED",
    value: speed
  });
});