const overlayLogo = document.getElementById('overlay-logo');
const message = document.getElementById('message');
const bgAudio = document.getElementById('birthday-audio');
const typeAudio = document.getElementById('typing-audio');

bgAudio.volume = 0.8;
typeAudio.volume = 0.4;

window.addEventListener('load', () => {
  // Fade out logo after a short delay
  setTimeout(() => overlayLogo.classList.add('fade-out'), 500);

  // Start background music
  bgAudio.play().catch(() => {
    console.log('Playback blocked until user interacts.');
  });

  // Start typing animation and sound
  setTimeout(() => {
    message.classList.add('typing');
    message.style.opacity = '1';

    // Play typing audio (short looping effect)
    typeAudio.currentTime = 0;
    typeAudio.play();

    // Stop typing audio after animation duration
    setTimeout(() => typeAudio.pause(), 8000);
  }, 1000);
});

// Optional: click anywhere to restart sequence
document.body.addEventListener('click', () => {
  bgAudio.pause();
  bgAudio.currentTime = 0;
  message.classList.remove('typing');
  message.style.width = '0';
  message.style.opacity = '0';
  overlayLogo.classList.remove('fade-out');

  setTimeout(() => {
    overlayLogo.classList.add('fade-out');
    setTimeout(() => {
      message.classList.add('typing');
      message.style.opacity = '1';
      bgAudio.play().catch(() => {});
      typeAudio.currentTime = 0;
      typeAudio.play();
      setTimeout(() => typeAudio.pause(), 8000);
    }, 500);
  }, 200);
});
