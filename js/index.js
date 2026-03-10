// ── ALL GALLERY IMAGES for lightbox ──
const galleryImages = [
    { src: "images/preview.webp" },
    { src: "images/preview(1).webp" },
    { src: "images/preview(2).webp" },
    { src: "images/preview(3).webp" },
    { src: "images/preview(4).webp" },
    { src: "images/preview(5).webp" },
    { src: "images/preview(6).webp" },
    { src: "images/preview(7).webp" },
    { src: "images/preview(8).webp" }
];

let currentIndex = 0;

function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    document.getElementById('lightbox').classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeLightboxDirect() {
    document.getElementById('lightbox').classList.remove('open');
    document.body.style.overflow = '';
}
function closeLightbox(e) {
    if (e.target === document.getElementById('lightbox')) closeLightboxDirect();
}
function lightboxNav(dir) {
    currentIndex = (currentIndex + dir + galleryImages.length) % galleryImages.length;
    updateLightbox();
}
function updateLightbox() {
    const img = galleryImages[currentIndex];
    const el = document.getElementById('lightboxImg');
    el.style.opacity = '0';
    setTimeout(() => {
        el.src = img.src; el.alt = img.title;
        el.style.opacity = '1';
    }, 150);
    document.getElementById('lightboxCaption').textContent = img.tag + ' — ' + img.title;
    document.getElementById('lightboxCounter').textContent = (currentIndex + 1) + ' / ' + galleryImages.length;
}
document.addEventListener('keydown', e => {
    if (!document.getElementById('lightbox').classList.contains('open')) return;
    if (e.key === 'Escape') closeLightboxDirect();
    if (e.key === 'ArrowLeft') lightboxNav(-1);
    if (e.key === 'ArrowRight') lightboxNav(1);
});
document.getElementById('lightboxImg').style.transition = 'opacity 0.15s';

// ── GALLERY FILTERS ──
document.querySelectorAll('.gallery-filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        document.querySelectorAll('.gallery-filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const filter = this.dataset.filter;
        document.querySelectorAll('.gallery-masonry .gallery-tile').forEach(tile => {
            if (filter === 'all' || tile.dataset.category === filter) {
                tile.style.display = 'block';
                tile.style.animation = 'fadeIn 0.4s ease forwards';
            } else {
                tile.style.display = 'none';
            }
        });
        // Also show/hide featured row
        document.querySelectorAll('.gallery-featured .gallery-tile').forEach(tile => {
            if (filter === 'all' || tile.dataset.category === filter) {
                tile.style.opacity = '1'; tile.style.pointerEvents = 'auto';
            } else {
                tile.style.opacity = '0.2'; tile.style.pointerEvents = 'none';
            }
        });
    });
});

// ── SCROLL REVEAL ──
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
reveals.forEach(el => observer.observe(el));

// ── NAV ──
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
});

function openMobileNav() { document.getElementById('mobileNav').classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeMobileNav() { document.getElementById('mobileNav').classList.remove('open'); document.body.style.overflow = ''; }

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) { e.preventDefault(); window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' }); }
    });
});