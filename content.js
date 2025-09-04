(function(){
  const obs = new MutationObserver(() => {
    const video = document.querySelector('video.html5-main-video');
    if (video && !window.__voiceTranslatorReady) {
      window.__voiceTranslatorReady = true;
      injectOverlay();
      chrome.runtime.sendMessage({ type: 'YOUTUBE_READY' });
    }
  });
  obs.observe(document.documentElement, { childList: true, subtree: true });

  function injectOverlay(){
    const host = document.createElement('div');
    host.style.position = 'absolute';
    host.style.left = 0; host.style.right = 0;
    host.style.bottom = '10%';
    host.style.zIndex = 2147483647;

    const box = document.createElement('div');
    box.style.cssText = 
      max-width: 80%;
      margin: 0 auto;
      padding: 8px 14px;
      background: rgba(0,0,0,.55);
      border-radius: 10px;
      color: #fff;
      font: 600 18px/1.4 system-ui;
      text-align: center;
    ;
    box.textContent = 'Тестовый перевод работает!';

    host.appendChild(box);
    const player = document.getElementById('movie_player') || document.body;
    player.style.position = 'relative';
    player.appendChild(host);
  }
})();
