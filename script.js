// ── Video Modal Logic ──────────────────────────────────────────
function openModal(videoUrl) {
  const overlay     = document.getElementById('modal');
  const iframe      = document.getElementById('modal-iframe');
  const videoPlayer = document.getElementById('modal-video-player');
  const videoSource = document.getElementById('modal-video-source');

  // Prevent parent background layout scroll while active
  document.body.style.overflow = 'hidden';
  overlay.classList.add('open');

  // Detect if the incoming link is an external YouTube/Web link or a local asset file
  const isWebUrl = videoUrl.startsWith('http://') || videoUrl.startsWith('https://') || videoUrl.startsWith('//');

  if (isWebUrl) {
    // 1. Configure the iframe player, hide local file player
    videoPlayer.style.display = 'none';
    iframe.style.display = 'block';
    
    // Append standard parameter settings for instant play features
    iframe.src = videoUrl + '?autoplay=1&rel=0';
  } else {
    // 2. Configure native HTML5 media pipeline, clear and hide iframe targets
    iframe.style.display = 'none';
    iframe.src = '';
    
    videoPlayer.style.display = 'block';
    videoSource.src = videoUrl;
    
    // Explicit asset pipeline reload assignment
    videoPlayer.load();
    videoPlayer.play().catch(error => {
      console.log("Autoplay was managed or blocked by local browser safety settings.");
    });
  }
}

function closeModal(e) {
  // Guard clause checking trigger point origins to avoid accidental box closures
  if (e && e.type === 'click' && e.target !== document.getElementById('modal') && !e.target.classList.contains('modal-close')) {
    return;
  }

  const overlay     = document.getElementById('modal');
  const iframe      = document.getElementById('modal-iframe');
  const videoPlayer = document.getElementById('modal-video-player');

  overlay.classList.remove('open');
  document.body.style.overflow = '';

  // Clean out the elements cleanly to kill sound/streaming loops on closure
  iframe.src = '';
  iframe.style.display = 'none';
  
  videoPlayer.pause();
  videoPlayer.currentTime = 0;
  videoPlayer.style.display = 'none';
}

// Global keydown listeners for escaping interactive elements cleanly
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
  }
});

// ── Smooth nav active state ───────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          'nav__link--active',
          link.getAttribute('href') === '#' + entry.target.id
        );
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => observer.observe(s));