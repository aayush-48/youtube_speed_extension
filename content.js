const SPEED_LIMITS = {
  min: 0.1,
  max: 16,
  resetDelay: 1800
};

let speedBuffer = "";
let resetTimer;
let toastElement;

function getVideo() {
  return document.querySelector("video");
}

function isEditableTarget(target) {
  if (!(target instanceof HTMLElement)) {
    return false;
  }

  return Boolean(
    target.closest("input, textarea, select, [contenteditable='true'], [role='textbox']")
  );
}

function normalizeSpeed(value) {
  return Math.min(SPEED_LIMITS.max, Math.max(SPEED_LIMITS.min, value));
}

function formatSpeed(value) {
  return Number(value).toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1");
}

function ensureToast() {
  if (toastElement?.isConnected) {
    return toastElement;
  }

  toastElement = document.createElement("div");
  toastElement.id = "yt-speed-controller-toast";
  Object.assign(toastElement.style, {
    position: "fixed",
    top: "24px",
    right: "24px",
    zIndex: "2147483647",
    padding: "10px 14px",
    borderRadius: "999px",
    background: "rgba(15, 23, 42, 0.88)",
    color: "#fff",
    fontFamily: '"Segoe UI", Arial, sans-serif',
    fontSize: "13px",
    fontWeight: "600",
    letterSpacing: "0.2px",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.25)",
    pointerEvents: "none",
    opacity: "0",
    transform: "translateY(-8px)",
    transition: "opacity 0.18s ease, transform 0.18s ease"
  });

  document.documentElement.appendChild(toastElement);
  return toastElement;
}

function showToast(message, tone = "info") {
  const toast = ensureToast();
  const backgrounds = {
    info: "rgba(15, 23, 42, 0.88)",
    success: "rgba(22, 101, 52, 0.92)",
    error: "rgba(185, 28, 28, 0.92)"
  };

  toast.textContent = message;
  toast.style.background = backgrounds[tone] || backgrounds.info;
  toast.style.opacity = "1";
  toast.style.transform = "translateY(0)";

  window.clearTimeout(toast.hideTimer);
  toast.hideTimer = window.setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(-8px)";
  }, 1400);
}

function clearSpeedBuffer() {
  speedBuffer = "";
  window.clearTimeout(resetTimer);
}

function scheduleBufferReset() {
  window.clearTimeout(resetTimer);
  resetTimer = window.setTimeout(() => {
    clearSpeedBuffer();
  }, SPEED_LIMITS.resetDelay);
}

function applySpeed(value) {
  const video = getVideo();

  if (!video) {
    showToast("No YouTube video found", "error");
    return false;
  }

  const normalizedValue = normalizeSpeed(value);
  video.playbackRate = normalizedValue;
  showToast(`Changed speed to ${formatSpeed(normalizedValue)}x`, "success");
  return true;
}

function addCharacterToBuffer(character) {
  if (character === ".") {
    if (speedBuffer.includes(".")) {
      return;
    }

    speedBuffer = speedBuffer ? `${speedBuffer}.` : "0.";
  } else {
    speedBuffer += character;
  }

  showToast(`Speed ${speedBuffer}x · press Enter`, "info");
  scheduleBufferReset();
}

function handleKeyboardShortcut(event) {
  if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey) {
    return;
  }

  if (isEditableTarget(event.target)) {
    return;
  }

  if (!getVideo()) {
    return;
  }

  const isDigit = /^\d$/.test(event.key);
  const isDecimalPoint = event.key === ".";

  if (isDigit || isDecimalPoint) {
    event.preventDefault();
    addCharacterToBuffer(event.key);
    return;
  }

  if (event.key === "Backspace" && speedBuffer) {
    event.preventDefault();
    speedBuffer = speedBuffer.slice(0, -1);

    if (speedBuffer) {
      showToast(`Speed ${speedBuffer}x · press Enter`, "info");
      scheduleBufferReset();
    } else {
      clearSpeedBuffer();
      showToast("Speed entry cleared", "info");
    }

    return;
  }

  if (event.key === "Escape" && speedBuffer) {
    event.preventDefault();
    clearSpeedBuffer();
    showToast("Speed entry cancelled", "info");
    return;
  }

  if (event.key === "Enter" && speedBuffer) {
    event.preventDefault();
    const parsedSpeed = Number.parseFloat(speedBuffer);
    clearSpeedBuffer();

    if (Number.isNaN(parsedSpeed) || parsedSpeed <= 0) {
      showToast("Enter a valid speed like 1.5", "error");
      return;
    }

    applySpeed(parsedSpeed);
  }
}

document.addEventListener("keydown", handleKeyboardShortcut, true);

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type !== "SET_SPEED") {
    return;
  }

  const value = Number.parseFloat(message.value);
  const success = Number.isFinite(value) && value > 0 ? applySpeed(value) : false;
  sendResponse({ success });
});