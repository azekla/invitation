(function () {
  if (document.querySelector('.waq-music-toggle')) return;

  var startAt = 90;
  var audio = document.createElement('audio');
  audio.src = 'music.mp3';
  audio.loop = true;
  audio.preload = 'auto';

  var button = document.createElement('button');
  button.type = 'button';
  button.className = 'waq-music-toggle';
  button.innerHTML = '<span>♪</span><b>Музыка</b>';

  function updateButton(isPlaying) {
    if (isPlaying) {
      button.classList.add('is-playing');
      button.innerHTML = '<span>Ⅱ</span><b>Пауза</b>';
    } else {
      button.classList.remove('is-playing');
      button.innerHTML = '<span>♪</span><b>Музыка</b>';
    }
  }

  function setStartTime() {
    if (audio.currentTime < startAt || audio.currentTime < 1) {
      try {
        audio.currentTime = startAt;
      } catch (error) {}
    }
  }

  function playMusic() {
    setStartTime();
    return audio.play().then(function () {
      updateButton(true);
    });
  }

  function enableOnFirstInteraction() {
    function start() {
      playMusic().catch(function () {});
      document.removeEventListener('click', start, true);
      document.removeEventListener('touchstart', start, true);
      document.removeEventListener('scroll', start, true);
    }

    document.addEventListener('click', start, true);
    document.addEventListener('touchstart', start, true);
    document.addEventListener('scroll', start, true);
  }

  audio.addEventListener('loadedmetadata', setStartTime);

  button.addEventListener('click', function () {
    if (audio.paused) {
      playMusic().catch(function () {});
    } else {
      audio.pause();
      updateButton(false);
    }
  });

  document.body.appendChild(audio);
  document.body.appendChild(button);

  playMusic().catch(enableOnFirstInteraction);
})();
