async function ensureOffscreen() {
  const has = await chrome.offscreen.hasDocument?.();
  if (!has) {
    await chrome.offscreen.createDocument({
      url: 'offscreen.html',
      reasons: ['AUDIO_CAPTURE', 'AUDIO_PLAYBACK'],
      justification: 'Захват аудио вкладки и связь с сервером'
    });
  }
}

chrome.runtime.onMessage.addListener(async (msg, sender) => {
  if (msg?.type === 'YOUTUBE_READY') {
    await ensureOffscreen();
    const streamId = await chrome.tabCapture.getMediaStreamId({ targetTabId: sender.tab.id });
    chrome.runtime.sendMessage({ type: 'START_STREAM', streamId, tabId: sender.tab.id });
  }
});
