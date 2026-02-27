// ==== Medical Representative Portfolio Logic ====

// 1. Wave Animation & Scroll Logic
const hero = document.querySelector('.hero');
// Note: If you use the CSS background image, this part is just for safety 
// in case you add SVG waves later.
const wavePath = document.querySelector('.wave--bottom path'); 
let ticking = false;

function updateWave() {
  if(hero && wavePath) {
    const pct = window.scrollY / (hero.offsetHeight || 1);
    // Darkening the wave color slightly on scroll
    wavePath.style.fill = `rgba(255, 76, 0, ${1 - Math.min(pct, 1)})`;
  }
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(updateWave);
    ticking = true;
  }
}, { passive: true });


// 2. Video Player Logic (Custom Play Button)
const wrapper = document.querySelector('.video-wrapper');
if (wrapper) {
    const vid = wrapper.querySelector('video');
    const overlay = wrapper.querySelector('.play-overlay');

    if(vid) vid.controls = false; // Hide default controls initially

    if(overlay && vid) {
        overlay.addEventListener('click', () => {
          overlay.style.display = 'none'; // Hide play button
          vid.controls = true; // Show system controls
          vid.play(); // Start video
        });
    }
}


// 3. Modal Logic (Meeting Scheduler)
const bookBtn = document.querySelector('.book-btn');
const modalOverlay = document.getElementById('appointment-modal');
const modalClose = document.querySelector('.modal-close');

function openModal() {
  if(modalOverlay) {
    modalOverlay.classList.add('is-open');
    document.body.style.overflow = 'hidden'; // Stop background scrolling
  }
}

function closeModal() {
  if(modalOverlay) {
    modalOverlay.classList.remove('is-open');
    document.body.style.overflow = ''; 
  }
}

// Event Listeners for Modal
if(bookBtn) bookBtn.addEventListener('click', openModal);
if(modalClose) modalClose.addEventListener('click', closeModal);
if(modalOverlay) {
    modalOverlay.addEventListener('click', e => {
      // Close if clicked outside the box
      if (e.target === modalOverlay) closeModal();
    });
}

// Form Submission Logic
const apptForm = document.getElementById('appointment-form');
if(apptForm) {
    apptForm.addEventListener('submit', e => {
      e.preventDefault();
      
      // Get values to show a personalized alert
      const docName = document.getElementById('name').value;
      const purpose = document.getElementById('treatment').value;
      
      alert(`Thank you, Dr./Mr. ${docName}.\n\nYour request for "${purpose}" has been recorded.\nParth Kadiya will visit you shortly.`);
      
      closeModal();
      apptForm.reset();
    });
}


// 4. Infinite Carousel Cloning (For smooth continuous loop)
document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector(".carousel");
  if(carousel) {
      const images = Array.from(carousel.children);
      // Clone images to ensure loop never shows blank space
      images.forEach(img => {
        const clone = img.cloneNode(true);
        carousel.appendChild(clone);
      });
  }
});


// 5. Scroll-into-view Animations (Fade Up Effect)
document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target); // Animate only once
      }
    });
  }, {
   rootMargin: '0px 0px -50px 0px', // Trigger slightly before element is fully visible
   threshold: 0.1
 });

  document.querySelectorAll('[data-animate]').forEach(el => {
    observer.observe(el);
  });
});


// 6. Smooth Scroll to Footer (Contact Button)
const contactBtn = document.querySelector('.contact-btn');
if(contactBtn) {
    contactBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const footer = document.querySelector('#site-footer');
      if(footer) {
          footer.scrollIntoView({
            behavior: 'smooth'
          });
      }
    });
}


// 7. Back to Top Button Logic
const backToTop = document.createElement('button');
backToTop.id = 'back-to-top';
backToTop.innerHTML = '<i class="fas fa-chevron-up"></i>';
document.body.append(backToTop);

window.addEventListener('scroll', () => {
  if (window.scrollY > window.innerHeight / 2) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});