
document.addEventListener('DOMContentLoaded', () => {
  const intro = document.getElementById('intro');
  const section = document.getElementById('letterSection');

  const envelope = document.getElementById('envelope');
  const openButton = document.getElementById('openButton');
  const backButton = document.getElementById('backButton');

  const musicToggle = document.getElementById('musicToggle');
  const music = document.getElementById('bgMusic');
  const status = document.getElementById('musicStatus');

  let opened = false;

  function updateMusicButton(playing) {
    musicToggle.textContent = playing
      ? 'Ⅱ PAUSE MUSIC'
      : '♫ PLAY MUSIC';
  }

  async function startMusic() {
    music.volume = 0.65;

    try {
      await music.play();

      updateMusicButton(true);
      status.textContent = 'Now playing for you, palangga ♡';

    } catch (error) {
      updateMusicButton(false);

      status.textContent =
        'Music could not play. Check your MP3 file path ♡';
    }
  }

  function openLetter() {
    if (opened) return;

    opened = true;

    // Animate the envelope.
    envelope.classList.add('opening');

    // Start music directly from the user's click.
    startMusic();

    // Reveal the letter after the envelope animation.
    setTimeout(() => {
      intro.classList.add('hidden');
      section.classList.remove('hidden');

      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }, 650);
  }

  // Both controls open the letter.
  envelope.addEventListener('click', openLetter);
  openButton.addEventListener('click', openLetter);

  // Music controls.
  musicToggle.addEventListener('click', async () => {
    if (music.paused) {
      await startMusic();
    } else {
      music.pause();
      status.textContent = 'Music paused ♡';
      updateMusicButton(false);
    }
  });

  music.addEventListener('play', () => {
    updateMusicButton(true);
  });

  music.addEventListener('pause', () => {
    updateMusicButton(false);
  });

  music.addEventListener('error', () => {
    updateMusicButton(false);
    status.textContent =
      'Music file unavailable. Check your audio path ♡';
  });

  // Return to the envelope.
  backButton.addEventListener('click', () => {
    music.pause();
    music.currentTime = 0;

    section.classList.add('hidden');
    intro.classList.remove('hidden');

    envelope.classList.remove('opening');

    opened = false;

    status.textContent =
      'Music will start when you open the letter ♡';

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

});
