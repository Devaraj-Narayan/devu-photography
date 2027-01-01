const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
  });
}

const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('opacity-0', 'translate-y-4');
  toast.classList.add('opacity-100', 'translate-y-0');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('opacity-100', 'translate-y-0');
    toast.classList.add('opacity-0', 'translate-y-4');
  }, 2600);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
      mobileMenu.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });
});

function escapeHtml(text) {
  const d = document.createElement('div');
  d.textContent = text || '';
  return d.innerHTML;
}

// ==================== EDIT YOUR PORTFOLIO CONTENT HERE ====================
const siteState = {
  gallery: [
    // Paste your Cloudinary URLs or local paths in `image: '...'`
    { id: 'g1', title: 'Where Devotion Meets the Lens', category: 'portraits', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798627622/2024_03_04_04_39_IMG_7161.jpg' },
    { id: 'g2', title: 'Eternal Promise', category: 'pre-wedding', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798798885/4I6A6589.jpg' },
    { id: 'g3', title: 'When the Whole Stage Moved as One', category: 'events', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798628963/4I6A0180_copy.jpg' },

    { id: 'g4', title: 'The Outtake That Won', category: 'model', image: 'https://res.cloudinary.com/ecw457u0/image/upload/f_auto,q_auto/2024_02_10_13_27_IMG_5305' },
    { id: 'g5', title: 'The Legend Off-Camera', category: 'celebrity', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798629083/4I6A4237.jpg' },
    { id: 'g4', title: 'Old-School Elegance', category: 'model', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798628272/2024_07_06_11_58_IMG_3732.jpg' },

    { id: 'g6', title: 'Shot for @miticocoffeeroasters', category: 'commercial', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798789470/2024_12_27_14_19_IMG_4910.jpg' },
    { id: 'g7', title: 'Capturing the sweet details at @miticocoffeeroasters', category: 'food', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798789339/2024_12_27_12_59_IMG_4739.jpg' },
    { id: 'g14', title: 'Framed The Calm Moment', category: 'portraits', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798628385/2024_07_06_12_21_IMG_3601.jpg' },
    { id: 'g18', title: 'Shivanna in The Frame', category: 'celebrity', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798629153/4I6A4625.jpg' },
    { id: 'g4', title: 'Daylight on Urban Texture', category: 'model', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798627487/2024_02_21_23_30_IMG_6084.jpg' },

    { id: 'g8', title: 'Life in the uppper canopy.', category: 'nature', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798791082/2024_07_11_15_39_IMG_3863_1.jpg' },
    { id: 'g4', title: 'A Voice in Focus', category: 'celebrity', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798628072/2024_05_20_02_45_IMG_1035.jpg' },

    { id: 'g9', title: 'Documenting Timeless Art', category: 'portraits', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798627806/2024_03_04_04_47_IMG_7165.jpg' },
    { id: 'g10', title: 'Final Sprint', category: 'sports', image: '' },
    { id: 'g11', title: 'Close-Up on Red Bull', category: 'auto-expo', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798629198/4I6A4836.jpg' },
    { id: 'g16', title: 'A Calm Path Ahead', category: 'portraits', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798628734/4I6A8916.jpg' },
    { id: 'g17', title: 'The Story in His Hands', category: 'events', image: 'https://res.cloudinary.com/jng8rx7w/image/upload/v1798460081/photo3.jpg' },
    { id: 'g12', title: 'in soft focus.', category: 'model', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798799973/DSC02499.jpg' },

    { id: 'g12', title: 'The Pause in Monochrome', category: 'model', image: 'https://res.cloudinary.com/ecw457u0/image/upload/f_auto,q_auto/2024_02_10_13_32_IMG_5514' },
    { id: 'g15', title: 'Captured in natural light', category: 'portraits', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798628238/2024_07_05_16_40_IMG_3352.jpg' },

    { id: 'g12', title: 'Keeping it natural and unposed.', category: 'model', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798788062/DSC08548.jpg' },
    { id: 'g12', title: 'Focusing on the eyes through the chaos of curls.', category: 'model', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798788430/DSC08601.jpg' },
    { id: 'g12', title: 'Stillness in the middle of the motion.', category: 'model', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798788520/DSC08730.jpg' },
    { id: 'g12', title: 'One Quick Angle.', category: 'model', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798789088/DSC08802.jpg' },
    { id: 'g12', title: 'One Quiet Frame.', category: 'model', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798789653/DSC07147.jpg' },
    { id: 'g12', title: 'Low-Key Studio Portrait Magic. ', category: 'model', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798791369/2025_03_27_17_14_IMG_7927.jpg' },
    { id: 'g12', title: 'Bold in Black. together', category: 'model', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798788137/DSC08537.jpg' },
    
    { id: 'g12', title: 'Natural light close-up study.', category: 'model', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798788292/DSC08592.jpg' },
    { id: 'g12', title: 'Airy tones, natural warmth.', category: 'model', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798788604/DSC08654.jpg' },
    { id: 'g12', title: 'Candid street portrait session.', category: 'model', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798799360/2.jpg' },
    { id: 'g12', title: 'Urban lines.', category: 'model', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798799498/DSC00161_11111.jpg' },
    
    
    { id: 'g12', title: 'The soft light study.', category: 'model', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798801319/DSC00729.jpg' },
    { id: 'g12', title: 'Exposure set to Gold.', category: 'model', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798800185/DSC02619.jpg' },
    { id: 'g12', title: 'in soft focus.', category: 'model', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798799973/DSC02499.jpg' },
    { id: 'g12', title: 'Fading into urban colour.', category: 'model', image: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798799862/DSC02038.jpg' },
    



















  ],
  videos: [
    // 1st item = WIDE featured video
    { id: 'v1', title: 'Pre-Wedding Film — Coorg', category: 'Featured Film', duration: '04:12', file: 'https://res.cloudinary.com/jng8rx7w/video/upload/v1798818652/Rashmika_Kriti_Hor.mp4', thumb: 'https://res.cloudinary.com/jng8rx7w/image/upload/v1798819414/Screenshot_2027-01-01_213317.png', desc: 'Misty coffee estates and quiet golden-hour vows woven into a timeless short film.' },
    // 2nd & 3rd items = 2 SMALL video cards
    { id: 'v2', title: 'Commercial Brand Story', category: 'Commercial', duration: '01:58', file: 'videos/commercial-brand-story.mp4', thumb: '', desc: 'Crisp macro motion and moody studio lighting crafted for modern luxury labels.' },
    { id: 'v3', title: 'Live Event Aftermovie', category: 'Events', duration: '02:34', file: 'videos/live-event-aftermovie.mp4', thumb: '', desc: 'High-energy stage cuts, crowd euphoria, and rhythmic sound design from a live gala.' },
  ],
  drone: [
    // Paste your Drone video URL in `file: '...'` and cover image URL in `thumb: '...'`
    { id: 'd1', title: 'Coastal Cliffside Aerial', category: '4K Aerial · 120m', duration: '01:24', file: 'https://res.cloudinary.com/jng8rx7w/video/upload/v1798803106/80th_Independence_Day.mp4', thumb: 'https://res.cloudinary.com/qyx1yjux/image/upload/v1798791082/2024_07_11_15_39_IMG_3863_1.jpg', desc: 'Sweeping coastal panorama where warm golden light meets the deep ridges of the shoreline.' },
    { id: 'd2', title: 'Twilight City Skyline', category: 'Bengaluru · Dusk', duration: '01:10', file: 'videos/drone-skyline.mp4', thumb: '', desc: "Long-exposure dusk ascent capturing warm urban glow over Bengaluru's skyline." },
  ],
  settings: {
    heroHeadline: 'YOUR|STORY,|THROUGH|MY LENS',
    heroSubtitle: 'We capture the little details, genuine emotions and unforgettable moments that make your story yours.',
    profileBio1: "I’m a photographer and visual storyteller drawn to the moments, details, and emotions that make every story unique. Through photography and film, I create thoughtful, cinematic work that feels genuine and timeless. Whether I’m capturing a portrait, an event, or a brand, my goal is to create images that feel distinctly yours.",
    profileBio2: "",
    profileSpecialties: 'Photography, Videography, Cinematography, Editing',
    contactEmail: 'devuphotography07@gmail.com',
    contactPhone: '+91 9591546214',
    contactInstagram: '@i.g_dev_07',
    services: [
      { num: '01', title: 'Cinematography', desc: 'Film-style visual storytelling with dynamic framing, moody lighting, and expressive motion.' },
      { num: '02', title: 'Model / Fashion', desc: 'Editorial-inspired imagery for models, brands, creators, and personal portfolios.' },
      { num: '03', title: 'Commercials', desc: 'Polished visual campaigns crafted to showcase products, spaces, and brands with impact.' },
      { num: '04', title: 'Events', desc: 'Thoughtful coverage of celebrations, milestones, and memorable gatherings.' },
      { num: '05', title: 'Pre-wedding / Wedding', desc: 'Personal stories and heartfelt traditions, capturing every emotion from start to finish.' },
      { num: '06', title: 'Custom Shoots', desc: "Have an idea in mind? Let's bring your creative concept to life." },
    ],
  },
};

const CATEGORY_LABELS = {
  portraits: 'Portraits', 'pre-wedding': 'Pre-wedding shoots', model: 'Model shoot',
  celebrity: 'Celebrity shoot', events: 'Events', commercial: 'Commercial',
  food: 'Food', nature: 'Nature', sports: 'Sports', 'auto-expo': 'Auto Expo',
};
const GALLERY_GRADIENTS = {
  portraits: 'radial-gradient(circle at 60% 28%, #6a1d32 0%, #3A0A16 55%, #19040A 100%)',
  'pre-wedding': 'radial-gradient(circle at 35% 30%, #7a2c38 0%, #421220 55%, #1E070E 100%)',
  model: 'radial-gradient(circle at 50% 25%, #691a30 0%, #360D19 55%, #1A050B 100%)',
  celebrity: 'radial-gradient(circle at 50% 22%, #7d253b 0%, #3D0F1C 55%, #18040A 100%)',
  events: 'radial-gradient(circle at 70% 35%, #5c162a 0%, #2B0A13 60%, #160409 100%)',
  commercial: 'radial-gradient(circle at 45% 40%, #631c30 0%, #340C17 58%, #18040A 100%)',
  food: 'radial-gradient(circle at 50% 45%, #752736 0%, #3B0E1A 56%, #1B050B 100%)',
  nature: 'radial-gradient(circle at 50% 35%, #521829 0%, #2B0A13 58%, #140308 100%)',
  sports: 'radial-gradient(circle at 65% 32%, #762036 0%, #380B17 56%, #160409 100%)',
  'auto-expo': 'radial-gradient(circle at 42% 38%, #681c30 0%, #310A15 58%, #150308 100%)',
};
const MASONRY_PATTERN = ['size-portrait', 'size-tall', 'size-xtall', 'size-wide', 'size-portrait', 'size-tall'];

function openWhatsAppChat(customMessage) {
  const rawPhone = siteState.settings.contactPhone ? siteState.settings.contactPhone.replace(/\D/g, '') : '919591546214';
  const digits = rawPhone.length === 10 ? `91${rawPhone}` : rawPhone;
  const greeting = customMessage || 'Hi Devu Photography, I would love to inquire about a shoot!';
  window.open(`https://wa.me/${digits}?text=${encodeURIComponent(greeting)}`, '_blank', 'noopener,noreferrer');
}

document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const text = btn.getAttribute('data-copy') || '';
    const originalLabel = btn.getAttribute('data-label') || 'COPY';
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      btn.textContent = 'COPIED';
      showToast(`Copied: ${text}`);
    } catch (err) {
      showToast('Copy unavailable');
    }
    document.body.removeChild(textarea);
    setTimeout(() => { btn.textContent = originalLabel; }, 1600);
  });
});

const contactInquiryForm = document.getElementById('contactInquiryForm');
if (contactInquiryForm) {
  contactInquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('inquiryName').value.trim();
    const email = document.getElementById('inquiryEmail').value.trim();
    const service = document.getElementById('inquiryService').value;
    const details = document.getElementById('inquiryDetails').value.trim();
    const message = `Hi Devu Photography! I would like to inquire about a shoot.\n\nName: ${name}\nEmail: ${email}\nPackage / Service: ${service}\nProject Details: ${details}`;
    showToast('Opening WhatsApp chat...');
    openWhatsAppChat(message);
  });
}

// ==================== LIGHTBOX (FULLSCREEN + SWIPE) ====================
const filterButtons = document.querySelectorAll('#portfolioFilters .filter-btn');
const lightboxModal = document.getElementById('lightboxModal');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxStage = document.getElementById('lightboxStage');
const lightboxArt = document.getElementById('lightboxArt');
const lightboxCategory = document.getElementById('lightboxCategory');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxDesc = document.getElementById('lightboxDesc');

let lightboxItems = [];
let currentLightboxIndex = 0;

function showLightboxSlide(index) {
  if (!lightboxItems.length) return;
  currentLightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
  const card = lightboxItems[currentLightboxIndex];
  const artDiv = card.querySelector('.card-art, .drone-art');
  const imgEl = artDiv ? artDiv.querySelector('img') : null;

  if (imgEl && imgEl.getAttribute('src')) {
    lightboxArt.style.background = 'transparent';
    lightboxArt.innerHTML = `<img src="${imgEl.getAttribute('src')}" alt="${escapeHtml(card.getAttribute('data-title') || '')}" class="max-h-[82vh] max-w-full w-auto h-auto object-contain select-none rounded-sm shadow-2xl" draggable="false" />`;
  } else {
    lightboxArt.style.background = artDiv ? artDiv.style.background : '#1C050C';
    lightboxArt.innerHTML = artDiv ? artDiv.innerHTML : '';
  }

  lightboxCategory.textContent = card.getAttribute('data-category-label') || '';
  lightboxTitle.textContent = card.getAttribute('data-title') || '';
  lightboxDesc.textContent = card.getAttribute('data-desc') || '';

  const hasMultiple = lightboxItems.length > 1;
  if (lightboxCounter) lightboxCounter.textContent = `${String(currentLightboxIndex + 1).padStart(2, '0')} / ${String(lightboxItems.length).padStart(2, '0')}`;
  if (lightboxPrev) lightboxPrev.classList.toggle('hidden', !hasMultiple);
  if (lightboxNext) lightboxNext.classList.toggle('hidden', !hasMultiple);
}

function openLightbox(card, groupCards) {
  if (!lightboxModal) return;
  lightboxItems = Array.isArray(groupCards) && groupCards.length
    ? groupCards
    : Array.from(document.querySelectorAll('#portfolioGrid .portfolio-card:not(.is-hidden)'));
  const idx = lightboxItems.indexOf(card);
  currentLightboxIndex = idx >= 0 ? idx : 0;

  showLightboxSlide(currentLightboxIndex);
  lightboxModal.classList.remove('hidden');
  lightboxModal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (!lightboxModal) return;
  lightboxModal.classList.add('hidden');
  lightboxModal.classList.remove('flex');
  document.body.style.overflow = '';
}

function nextLightbox() {
  if (lightboxItems.length > 1) showLightboxSlide(currentLightboxIndex + 1);
}

function prevLightbox() {
  if (lightboxItems.length > 1) showLightboxSlide(currentLightboxIndex - 1);
}

if (lightboxPrev) lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); prevLightbox(); });
if (lightboxNext) lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); nextLightbox(); });

let swipeStartX = 0;
let swipeStartY = 0;
let isSwiping = false;

if (lightboxStage) {
  lightboxStage.addEventListener('touchstart', (e) => {
    if (!e.touches.length) return;
    swipeStartX = e.touches[0].clientX;
    swipeStartY = e.touches[0].clientY;
    isSwiping = true;
  }, { passive: true });

  lightboxStage.addEventListener('touchend', (e) => {
    if (!isSwiping || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - swipeStartX;
    const dy = e.changedTouches[0].clientY - swipeStartY;
    isSwiping = false;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) nextLightbox();
      else prevLightbox();
    }
  }, { passive: true });
}

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightboxModal) {
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal || e.target === lightboxStage || e.target === lightboxArt) closeLightbox();
  });
}

// ==================== VIDEO PREVIEW MODAL (REAL HTML5 PLAYER + FALLBACK) ====================
const videoModal = document.getElementById('videoModal');
const videoModalClose = document.getElementById('videoModalClose');
const videoModalArt = document.getElementById('videoModalArt');
const videoModalTitle = document.getElementById('videoModalTitle');
const videoModalCategory = document.getElementById('videoModalCategory');
const videoModalDesc = document.getElementById('videoModalDesc');
const videoFileHint = document.getElementById('videoFileHint');
const videoPlayStateLabel = document.getElementById('videoPlayStateLabel');
const videoPlayToggle = document.getElementById('videoPlayToggle');
const videoPlayIcon = document.getElementById('videoPlayIcon');
const videoPauseIcon = document.getElementById('videoPauseIcon');
const videoMuteToggle = document.getElementById('videoMuteToggle');
const videoVolIcon = document.getElementById('videoVolIcon');
const videoMuteIcon = document.getElementById('videoMuteIcon');
const videoProgressTrack = document.getElementById('videoProgressTrack');
const videoProgressFill = document.getElementById('videoProgressFill');
const videoTimeDisplay = document.getElementById('videoTimeDisplay');

let activeVideoEl = null;
let isVideoPlaying = false;
let isVideoMuted = false;
let videoElapsed = 0;
let videoTotalSeconds = 225;
let videoTimer = null;

function formatTime(totalSec) {
  const sec = Math.max(0, Math.floor(totalSec || 0));
  return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
}

function durationToSeconds(str) {
  const parts = String(str || '03:00').split(':').map(Number);
  return (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) ? parts[0] * 60 + parts[1] : 180;
}

function updateVideoUI() {
  const pct = videoTotalSeconds > 0 ? (videoElapsed / videoTotalSeconds) * 100 : 0;
  if (videoProgressFill) videoProgressFill.style.width = `${Math.min(100, pct)}%`;
  if (videoTimeDisplay) videoTimeDisplay.textContent = `${formatTime(videoElapsed)} / ${formatTime(videoTotalSeconds)}`;
  if (videoPlayIcon && videoPauseIcon) {
    videoPlayIcon.classList.toggle('hidden', isVideoPlaying);
    videoPauseIcon.classList.toggle('hidden', !isVideoPlaying);
  }
  if (videoPlayStateLabel) {
    videoPlayStateLabel.textContent = activeVideoEl
      ? ''
      : (isVideoPlaying ? 'Playing Offline Preview' : 'Paused · Offline Preview');
  }
}

function stopVideoTimer() { if (videoTimer) { clearInterval(videoTimer); videoTimer = null; } }

function toggleVideoPlayback(forceState) {
  isVideoPlaying = typeof forceState === 'boolean' ? forceState : !isVideoPlaying;
  stopVideoTimer();

  if (activeVideoEl) {
    if (isVideoPlaying) {
      activeVideoEl.play().catch(() => {});
    } else {
      activeVideoEl.pause();
    }
    updateVideoUI();
    return;
  }

  if (isVideoPlaying) {
    videoTimer = setInterval(() => {
      videoElapsed += 1;
      if (videoElapsed >= videoTotalSeconds) videoElapsed = 0;
      updateVideoUI();
    }, 1000);
  }
  updateVideoUI();
}

function openVideoModal(trigger) {
  if (!videoModal) return;
  const artDiv = trigger.querySelector('.reel-art, .video-art');
  const fileUrl = (trigger.getAttribute('data-file') || '').trim();
  const isPlayableUrl = /^https?:\/\//i.test(fileUrl) || /\.(mp4|webm|mov)$/i.test(fileUrl);

  if (videoModalTitle) videoModalTitle.textContent = trigger.getAttribute('data-title') || '';
  if (videoModalCategory) videoModalCategory.textContent = trigger.getAttribute('data-category') || '';
  if (videoModalDesc) videoModalDesc.textContent = trigger.getAttribute('data-desc') || '';
  if (videoFileHint) {
    videoFileHint.innerHTML = isPlayableUrl && /^https?:\/\//i.test(fileUrl)
      ? ''
      : `Drop local file at: <span class="text-beige">${escapeHtml(fileUrl || 'videos/reel.mp4')}</span>`;
  }

  activeVideoEl = null;
  videoElapsed = 0;
  videoTotalSeconds = Number(trigger.getAttribute('data-seconds')) || 180;

  if (videoModalArt) {
    if (isPlayableUrl && fileUrl) {
      videoModalArt.style.background = '#000';
      videoModalArt.innerHTML = `<video src="${escapeHtml(fileUrl)}" class="h-full w-full object-contain" playsinline preload="metadata"></video>`;
      activeVideoEl = videoModalArt.querySelector('video');
      activeVideoEl.muted = isVideoMuted;
      activeVideoEl.addEventListener('loadedmetadata', () => {
        if (activeVideoEl && !isNaN(activeVideoEl.duration) && activeVideoEl.duration > 0) {
          videoTotalSeconds = activeVideoEl.duration;
          updateVideoUI();
        }
      });
      activeVideoEl.addEventListener('timeupdate', () => {
        if (!activeVideoEl) return;
        videoElapsed = activeVideoEl.currentTime;
        updateVideoUI();
      });
      activeVideoEl.addEventListener('ended', () => {
        isVideoPlaying = false;
        videoElapsed = 0;
        updateVideoUI();
      });
    } else if (artDiv) {
      videoModalArt.style.background = artDiv.style.background;
      videoModalArt.innerHTML = artDiv.innerHTML;
    }
  }

  if (videoPlayStateLabel) {
    videoPlayStateLabel.classList.toggle('hidden', Boolean(activeVideoEl));
  }

  videoModal.classList.remove('hidden');
  videoModal.classList.add('flex');
  toggleVideoPlayback(true);
}

function closeVideoModal() {
  if (!videoModal) return;
  toggleVideoPlayback(false);
  if (activeVideoEl) {
    activeVideoEl.pause();
    activeVideoEl.removeAttribute('src');
    activeVideoEl.load();
    activeVideoEl = null;
  }
  videoModal.classList.add('hidden');
  videoModal.classList.remove('flex');
}

if (videoModalClose) videoModalClose.addEventListener('click', closeVideoModal);
if (videoModal) videoModal.addEventListener('click', (e) => { if (e.target === videoModal) closeVideoModal(); });
if (videoPlayToggle) videoPlayToggle.addEventListener('click', () => toggleVideoPlayback());
if (videoMuteToggle) {
  videoMuteToggle.addEventListener('click', () => {
    isVideoMuted = !isVideoMuted;
    if (activeVideoEl) activeVideoEl.muted = isVideoMuted;
    if (videoVolIcon && videoMuteIcon) {
      videoVolIcon.classList.toggle('hidden', isVideoMuted);
      videoMuteIcon.classList.toggle('hidden', !isVideoMuted);
    }
  });
}
if (videoProgressTrack) {
  videoProgressTrack.addEventListener('click', (e) => {
    const rect = videoProgressTrack.getBoundingClientRect();
    const targetSec = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)) * videoTotalSeconds;
    videoElapsed = activeVideoEl ? targetSec : Math.floor(targetSec);
    if (activeVideoEl) activeVideoEl.currentTime = targetSec;
    updateVideoUI();
  });
}

// ==================== HERO SLIDESHOW ====================
const slideData = [
  { num: '01 / 05', caption: 'Live Concert Frames' },
  { num: '02 / 05', caption: 'Celebrity Frames' },
  { num: '03 / 05', caption: 'Modern Bridal Frames' },
  { num: '04 / 05', caption: 'Cultural Frames' },
  { num: '05 / 05', caption: 'Moody Landscapes' },
];
const slides = document.querySelectorAll('#heroSlideshow .slide-item');
const barButtons = document.querySelectorAll('#slideBars button');
const slideCounter = document.getElementById('slideCounter');
const slideCaption = document.getElementById('slideCaption');
const slideshowContainer = document.getElementById('heroSlideshow');
const slideshowStatus = document.getElementById('slideshowStatus');
let currentSlide = 0;
let slideInterval = null;

function goToSlide(index) {
  slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
  barButtons.forEach((btn, i) => {
    const bar = btn.querySelector('span');
    if (!bar) return;
    bar.classList.toggle('bg-beige', i === index);
    bar.classList.toggle('bg-beige/30', i !== index);
  });
  if (slideCounter) slideCounter.textContent = slideData[index].num;
  if (slideCaption) slideCaption.textContent = slideData[index].caption;
  currentSlide = index;
}

function startSlideshow() {
  stopSlideshow();
  slideInterval = setInterval(() => goToSlide((currentSlide + 1) % slides.length), 2000);
  if (slideshowStatus) slideshowStatus.textContent = 'Auto · 2s';
}
function stopSlideshow() { if (slideInterval) { clearInterval(slideInterval); slideInterval = null; } }
barButtons.forEach((btn) => btn.addEventListener('click', () => { goToSlide(Number(btn.getAttribute('data-index'))); startSlideshow(); }));
if (slideshowContainer) {
  slideshowContainer.addEventListener('mouseenter', () => { stopSlideshow(); if (slideshowStatus) slideshowStatus.textContent = 'Paused'; });
  slideshowContainer.addEventListener('mouseleave', startSlideshow);
}
goToSlide(0);
startSlideshow();

// ==================== RENDER SECTIONS ====================
let activeGalleryFilter = 'all';

function renderGallerySection() {
  const grid = document.getElementById('portfolioGrid');
  if (!grid) return;
  grid.innerHTML = siteState.gallery.map((item, idx) => {
    const catLabel = CATEGORY_LABELS[item.category] || item.category;
    const grad = GALLERY_GRADIENTS[item.category] || GALLERY_GRADIENTS.portraits;
    const isHidden = activeGalleryFilter !== 'all' && item.category !== activeGalleryFilter ? 'is-hidden' : '';
    const titleHtml = item.title
      ? `<h3 class="hidden sm:block mt-0.5 font-serif text-sm italic font-normal leading-snug tracking-wide text-beige-light sm:text-base [text-shadow:0_2px_6px_rgba(0,0,0,0.9)]">${escapeHtml(item.title)}</h3>`
      : '';
    const categoryHtml = `<p class="flex items-center text-[8px] sm:text-[10px] font-medium uppercase tracking-[0.14em] sm:tracking-[0.2em] text-beige-light/90 leading-tight"><span class="gallery-cat-dash"></span>${escapeHtml(catLabel)}</p>`;

    if (item.image) {
      return `
        <button type="button" class="portfolio-card has-photo group w-full text-left focus:outline-none ${isHidden}" data-category="${escapeHtml(item.category)}" data-title="${escapeHtml(item.title || '')}" data-category-label="${escapeHtml(catLabel)}" data-desc="${escapeHtml(item.desc || '')}">
          <div class="card-art w-full" style="background: ${grad};">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title || catLabel)}" class="block w-full h-auto" onerror="this.style.display='none';" />
          </div>
          <div class="card-overlay absolute inset-0 pointer-events-none"></div>
          <div class="absolute inset-x-0 bottom-0 p-2 sm:p-5">${categoryHtml}${titleHtml}</div>
        </button>`;
    }

    const sizeClass = MASONRY_PATTERN[idx % MASONRY_PATTERN.length];
    return `
      <button type="button" class="portfolio-card ${sizeClass} group w-full text-left focus:outline-none ${isHidden}" data-category="${escapeHtml(item.category)}" data-title="${escapeHtml(item.title || '')}" data-category-label="${escapeHtml(catLabel)}" data-desc="${escapeHtml(item.desc || '')}">
        <div class="card-art absolute inset-0" style="background: ${grad};">
          <svg class="h-full w-full opacity-30" viewBox="0 0 400 500" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="200" cy="200" r="76" stroke="#EAE0CE" stroke-width="1.1"/><circle cx="200" cy="200" r="46" stroke="#EAE0CE" stroke-width="0.7" stroke-dasharray="4 6"/></svg>
        </div>
        <div class="card-overlay absolute inset-0"></div>
        <div class="absolute inset-x-0 bottom-0 p-2 sm:p-5">${categoryHtml}${titleHtml}</div>
      </button>`;
  }).join('');
  grid.querySelectorAll('.portfolio-card').forEach((card) => card.addEventListener('click', () => openLightbox(card)));
}

function renderVideographySection() {
  const featured = document.getElementById('videographyFeatured');
  const grid = document.getElementById('videographyGrid');
  if (!siteState.videos.length) return;

  // 1st video: wide banner layout
  if (featured) {
    const v = siteState.videos[0];
    const mediaHtml = v.thumb
      ? `<img src="${escapeHtml(v.thumb)}" alt="${escapeHtml(v.title || v.category)}" class="h-full w-full object-cover" onerror="this.style.display='none';" />`
      : `<svg class="h-full w-full opacity-25" viewBox="0 0 960 540" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="480" cy="270" r="110" stroke="#E8DCC8" stroke-width="1.2"/></svg>`;

    featured.innerHTML = `
      <button type="button" class="video-trigger reel-banner group block w-full text-left focus:outline-none" data-title="${escapeHtml(v.title || '')}" data-category="${escapeHtml(v.category)}" data-duration="${escapeHtml(v.duration)}" data-seconds="${durationToSeconds(v.duration)}" data-file="${escapeHtml(v.file || 'videos/reel.mp4')}" data-desc="${escapeHtml(v.desc || '')}">
        <div class="reel-art absolute inset-0" style="background: radial-gradient(circle at 65% 35%, #7c2b3c 0%, #4A0E1E 48%, #1C050C 100%);">${mediaHtml}</div>
        <div class="absolute inset-0 bg-gradient-to-t from-wine-darkest/90 via-wine-darkest/20 to-transparent"></div>
        <span class="absolute right-4 top-4 rounded-full border border-beige/40 bg-wine-darkest/75 px-3 py-1 text-[10px] tracking-[0.18em] text-beige-light backdrop-blur-sm">${escapeHtml(v.duration)}</span>
        <span class="play-circle absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-beige/70 bg-wine-darkest/55 text-beige-light backdrop-blur-sm">
          <svg class="ml-0.5 h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5.14v14l11-7-11-7z" /></svg>
        </span>
        <div class="absolute inset-x-0 bottom-0 p-5 sm:p-8">
          <p class="flex items-center text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.2em] text-beige-light/90 leading-tight"><span class="gallery-cat-dash"></span>${escapeHtml(v.category)}</p>
          <h3 class="mt-0.5 font-serif text-base italic font-normal leading-snug tracking-wide text-beige-light sm:text-xl [text-shadow:0_2px_6px_rgba(0,0,0,0.9)]">${escapeHtml(v.title)}</h3>
        </div>
      </button>`;
    featured.querySelectorAll('.video-trigger').forEach((btn) => btn.addEventListener('click', () => openVideoModal(btn)));
  }

  // Remaining 2 videos: small cards side-by-side
  if (grid) {
    grid.innerHTML = siteState.videos.slice(1, 3).map((v) => {
      const mediaHtml = v.thumb
        ? `<img src="${escapeHtml(v.thumb)}" alt="${escapeHtml(v.title || v.category)}" class="h-full w-full object-cover" onerror="this.style.display='none';" />`
        : `<svg class="h-full w-full opacity-30" viewBox="0 0 480 270" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="240" cy="135" r="64" stroke="#E8DCC8" stroke-width="1.1"/></svg>`;
      return `
        <button type="button" class="video-trigger video-card group w-full text-left focus:outline-none" data-title="${escapeHtml(v.title || '')}" data-category="${escapeHtml(v.category)}" data-duration="${escapeHtml(v.duration)}" data-seconds="${durationToSeconds(v.duration)}" data-file="${escapeHtml(v.file || 'videos/reel.mp4')}" data-desc="${escapeHtml(v.desc || '')}">
          <div class="video-thumb">
            <div class="video-art absolute inset-0" style="background: radial-gradient(circle at 60% 35%, #6e2336 0%, #3A0B18 58%, #160409 100%);">${mediaHtml}</div>
            <div class="absolute inset-0 bg-gradient-to-t from-wine-darkest/80 via-transparent to-transparent"></div>
            <span class="absolute right-3 top-3 rounded-full border border-beige/35 bg-wine-darkest/75 px-2.5 py-0.5 text-[10px] tracking-[0.18em] text-beige-light">${escapeHtml(v.duration)}</span>
            <span class="play-circle absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-beige/65 bg-wine-darkest/55 text-beige-light opacity-85 group-hover:opacity-100">
              <svg class="ml-0.5 h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5.14v14l11-7-11-7z" /></svg>
            </span>
          </div>
          <div class="mt-3.5">
            <p class="flex items-center text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.2em] text-beige-light/90 leading-tight"><span class="gallery-cat-dash"></span>${escapeHtml(v.category)}</p>
            <h3 class="mt-0.5 font-serif text-sm italic font-normal leading-snug tracking-wide text-beige-light sm:text-base [text-shadow:0_2px_6px_rgba(0,0,0,0.9)]">${escapeHtml(v.title)}</h3>
          </div>
        </button>`;
    }).join('');
    grid.querySelectorAll('.video-trigger').forEach((btn) => btn.addEventListener('click', () => openVideoModal(btn)));
  }
}

function renderDroneSection() {
  const grid = document.getElementById('droneGrid');
  if (!grid) return;
  grid.innerHTML = siteState.drone.slice(0, 2).map((d) => {
    const mediaHtml = d.thumb
      ? `<img src="${escapeHtml(d.thumb)}" alt="${escapeHtml(d.title || d.category)}" class="h-full w-full object-cover" onerror="this.style.display='none';" />`
      : `<svg class="h-full w-full opacity-30" viewBox="0 0 480 270" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="110" y="45" width="260" height="180" stroke="#E8DCC8" stroke-width="1.1"/></svg>`;
    return `
      <button type="button" class="video-trigger video-card group w-full text-left focus:outline-none" data-title="${escapeHtml(d.title || '')}" data-category="${escapeHtml(d.category)}" data-duration="${escapeHtml(d.duration)}" data-seconds="${durationToSeconds(d.duration)}" data-file="${escapeHtml(d.file || 'videos/drone.mp4')}" data-desc="${escapeHtml(d.desc || '')}">
        <div class="video-thumb">
          <div class="video-art absolute inset-0" style="background: radial-gradient(circle at 50% 50%, #6b1d33 0%, #3A0B18 60%, #170409 100%);">${mediaHtml}</div>
          <div class="absolute inset-0 bg-gradient-to-t from-wine-darkest/80 via-transparent to-transparent"></div>
          <span class="absolute right-3 top-3 rounded-full border border-beige/35 bg-wine-darkest/75 px-2.5 py-0.5 text-[10px] tracking-[0.18em] text-beige-light">${escapeHtml(d.duration)}</span>
          <span class="play-circle absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-beige/65 bg-wine-darkest/55 text-beige-light opacity-85 group-hover:opacity-100">
            <svg class="ml-0.5 h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5.14v14l11-7-11-7z" /></svg>
          </span>
        </div>
        <div class="mt-3.5">
          <p class="flex items-center text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.2em] text-beige-light/90 leading-tight"><span class="gallery-cat-dash"></span>${escapeHtml(d.category)}</p>
          <h3 class="mt-0.5 font-serif text-sm italic font-normal leading-snug tracking-wide text-beige-light sm:text-base [text-shadow:0_2px_6px_rgba(0,0,0,0.9)]">${escapeHtml(d.title)}</h3>
        </div>
      </button>`;
  }).join('');
  grid.querySelectorAll('.video-trigger').forEach((btn) => btn.addEventListener('click', () => openVideoModal(btn)));
}

function renderSiteSettings() {
  const s = siteState.settings;
  const heroHeadlineEl = document.getElementById('heroHeadlineText');
  if (heroHeadlineEl) {
    heroHeadlineEl.innerHTML = s.heroHeadline
      .split('|')
      .map((line) => escapeHtml(line).replace(/\bTHROUGH\b/g, '<span class="text-orange-400">THROUGH</span>'))
      .join('<br />');
  }
  const heroSubEl = document.getElementById('heroSubtitleText');
  if (heroSubEl) heroSubEl.textContent = s.heroSubtitle;
  const bio1El = document.getElementById('profileBio1Text');
  if (bio1El) bio1El.textContent = s.profileBio1;
  const bio2El = document.getElementById('profileBio2Text');
  if (bio2El) bio2El.textContent = s.profileBio2;
  const specEl = document.getElementById('profileSpecialtiesList');
  if (specEl) specEl.innerHTML = s.profileSpecialties.split(',').map((x) => x.trim()).filter(Boolean).map((x) => `<span>${escapeHtml(x)}</span>`).join('<span class="text-beige/35">&middot;</span>');
  const servicesGrid = document.getElementById('servicesGrid');
  const inquiryServiceSelect = document.getElementById('inquiryService');
  if (servicesGrid && Array.isArray(s.services)) {
    servicesGrid.innerHTML = s.services.map((srv, idx) => {
      const borders = ['border-b sm:border-r', 'border-b lg:border-r', 'border-b sm:border-r lg:border-r-0', 'border-b lg:border-b-0 lg:border-r', 'border-b sm:border-b-0 sm:border-r', ''][idx] || 'border-b';
      return `<div class="service-cell ${borders} p-8 sm:p-10 lg:p-12"><span class="flex items-center text-[11px] font-medium tracking-[0.26em] text-beige-light/90"><span class="gallery-cat-dash"></span>${escapeHtml(srv.num)}</span><h3 class="mt-3 font-serif text-2xl italic font-normal text-beige-light sm:text-[26px]">${escapeHtml(srv.title)}</h3><p class="mt-3 text-sm font-light leading-relaxed text-beige-muted">${escapeHtml(srv.desc)}</p></div>`;
    }).join('');
  }
  if (inquiryServiceSelect && Array.isArray(s.services)) inquiryServiceSelect.innerHTML = s.services.map((srv) => `<option value="${escapeHtml(srv.title)}">${escapeHtml(srv.title)}</option>`).join('');
  document.getElementById('contactEmailText').textContent = s.contactEmail;
  document.getElementById('contactEmailLink').href = `mailto:${s.contactEmail}`;
  document.getElementById('contactEmailCopyBtn').setAttribute('data-copy', s.contactEmail);
  document.getElementById('contactPhoneText').textContent = s.contactPhone;
  document.getElementById('contactPhoneCopyBtn').setAttribute('data-copy', s.contactPhone);
  const igHandle = s.contactInstagram.startsWith('@') ? s.contactInstagram : `@${s.contactInstagram}`;
  document.getElementById('contactInstagramText').textContent = igHandle;
  document.getElementById('contactInstagramLink').href = `https://instagram.com/${igHandle.replace(/^@/, '')}`;
  document.getElementById('contactInstagramCopyBtn').setAttribute('data-copy', igHandle);
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeGalleryFilter = btn.getAttribute('data-filter') || 'all';
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderGallerySection();
  });
});

renderGallerySection();
renderVideographySection();
renderDroneSection();
renderSiteSettings();

document.addEventListener('keydown', (e) => {
  const lightboxOpen = lightboxModal && !lightboxModal.classList.contains('hidden');
  if (e.key === 'Escape') {
    if (lightboxOpen) closeLightbox();
    if (videoModal && !videoModal.classList.contains('hidden')) closeVideoModal();
  } else if (lightboxOpen && e.key === 'ArrowRight') {
    nextLightbox();
  } else if (lightboxOpen && e.key === 'ArrowLeft') {
    prevLightbox();
  }
});
