const achievements = document.querySelectorAll('.achievement');
const modal = document.getElementById('achievement-modal'); // <-- added this

const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-description');
const modalIcon = document.getElementById('modal-icon');
const closeBtn = modal.querySelector('.close-btn');

// ===== ADD AUDIO =====
const visrAudio = new Audio('Assets/VISR_Sound.wav');
visrAudio.volume = 0.6;

achievements.forEach(a => {
  a.addEventListener('click', () => {
    modalTitle.textContent = a.dataset.title;
    modalDesc.textContent = a.dataset.description;
    modalIcon.src = a.dataset.icon;

    modal.classList.add('show');
    document.body.style.overflow = 'hidden';

    const modalContent = modal.querySelector('.modal-content');

    // Booting animation
    modalContent.classList.add('booting');
    setTimeout(() => {
      modalContent.classList.remove('booting');
      modalContent.classList.add('pulse'); // start pulse/glow after boot
    }, 400);

    // ===== PLAY AUDIO =====
    visrAudio.currentTime = 0;
    visrAudio.play();
  });
});

// ===== CLOSE MODAL =====
function closeModal() {
  const modalContent = modal.querySelector('.modal-content');
  modal.classList.remove('show');
  modalContent.classList.remove('pulse'); // remove pulse for next open
  document.body.style.overflow = 'auto';
}

closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

// ===== HALO 3 ODST MUSIC ON PASSWORD =====
const passwordScreen = document.getElementById('password-screen');
const passwordInput = document.getElementById('password-input');
const passwordSubmit = document.getElementById('password-submit');
const mainContent = document.getElementById('main-content');

const odstMusic = new Audio('Assets/RainODST.mp3');
odstMusic.volume = 0.8;
odstMusic.loop = true;

function unlockAccess() {
  if (passwordInput.value.trim().toLowerCase() === 'sierra117') {
    // ===== PLAY LOGIN SOUND =====
    document.getElementById('login-sound').play();
    passwordScreen.style.display = 'none';
    mainContent.style.display = 'block';
    odstMusic.play().catch(() => {
      console.log('Playback blocked until user interacts');
    });
  } else {
    alert('ACCESS DENIED. TRY AGAIN, ROOKIE.');
    passwordInput.value = '';
    passwordInput.focus();
  }
}

passwordSubmit.addEventListener('click', unlockAccess);

// allow pressing Enter to submit
passwordInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') unlockAccess();
});

// ===== TYPE SOUND EFFECT =====
const typeSound = document.getElementById('type-sound');
passwordInput.addEventListener('input', () => {
  typeSound.currentTime = 0;
  typeSound.play().catch(() => {});
});
