let ws;

chrome.runtime.onMessage.addListener(async (msg) => {
  if (msg?.type === 'START_STREAM') {
    // Для теста пока без реального аудио — просто подключаемся к локальному серверу (если он будет)
    ws = new WebSocket('ws://localhost:8080');
    ws.onmessage = (ev) => {
      try {
        const data = JSON.parse(ev.data);
        if (data?.type === 'partial') {
          chrome.runtime.sendMessage({ type: 'TRANSLATION_PARTIAL', text: data.text });
        }
      } catch(e) {}
    };
  }
});
