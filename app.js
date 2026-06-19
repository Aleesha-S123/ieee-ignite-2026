// =========================================================================
// 1. Firebase Core Configuration & System Initializer
// =========================================================================
const firebaseConfig = {
  apiKey: "AIzaSyCnCposlJvJAfEJfUYtRHiNNdPGK2nIwP0",
  authDomain: "ieee-ignite.firebaseapp.com",
  projectId: "ieee-ignite",
  storageBucket: "ieee-ignite.firebasestorage.app",
  messagingSenderId: "862641412066",
  appId: "1:862641412066:web:3157f0bce8027805ee0bbb"
};

// Initialize Firebase App instance using CDN compatibility syntax
firebase.initializeApp(firebaseConfig);

// Initialize Cloud Firestore database reference
const db = firebase.firestore();

// =========================================================================
// 2. Local Dataset (Events Registry)
// =========================================================================
const eventsData = [
    { id: 1, name: "Web Development Workshop", category: "technical", desc: "Master modern frontend architectures, responsive design engineering, and deployment workflows.", date: "Oct 15", room: "Lab 3" },
    { id: 2, name: "AI & Machine Learning Session", category: "technical", desc: "Dive into regression algorithms, data feature sets, and training introductory vision networks.", date: "Oct 15", room: "MTech Block" },
    { id: 3, name: "Coding Challenge", category: "technical", desc: "Solve strict time-complexity algorithmic puzzles under competitive conditions.", date: "Oct 15", room: "CCF Lab" },
    { id: 4, name: "Resume Building", category: "professional", desc: "Transform your portfolio with metrics-driven descriptions optimized for Applicant Tracking Systems.", date: "Oct 14", room: "Lab 1" },
    { id: 5, name: "LinkedIn & Networking Workshop", category: "professional", desc: "Build a strong professional profile and learn strategic connection outreach methods.", date: "Oct 14", room: "Seminar Hall" },
    { id: 6, name: "Career Guidance Talk", category: "professional", desc: "Map out post-graduation paths across tech sectors with industry tech leads.", date: "Oct 14", room: "Seminar Hall" },
    { id: 7, name: "Tech Quiz", category: "interactive", desc: "Test your knowledge of runtime paradigms, computer hardware, and tech history in a fast-paced trivia challenge.", date: "Oct 16", room: "Seminar Hall" },
    { id: 8, name: "Innovation Pitch", category: "interactive", desc: "Pitch your minimum viable technical products directly to a mock panel of ecosystem investors.", date: "Oct 16", room: "Conf. Room" },
    { id: 9, name: "Problem-Solving Challenge", category: "interactive", desc: "Deconstruct systemic engineering problems alongside teammates using lateral systems thinking.", date: "Oct 16", room: "Main Hall" }
];

// =========================================================================
// 3. Global DOM Target Registry
// =========================================================================
const eventsGrid = document.getElementById('events-grid');
const searchInput = document.getElementById('search-input');
const filterBtns = document.querySelectorAll('.filter-btn');
const mobileMenuBtn = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const faqQuestions = document.querySelectorAll('.faq-question');
const modal = document.getElementById('register-modal');
const closeModal = document.querySelector('.close-modal');
const regForm = document.getElementById('registration-form');

let currentCategory = 'all';
let searchQuery = '';

// Initialize setup on page load
document.addEventListener('DOMContentLoaded', () => {
    renderCards();
    setupFilters();
    setupSearch();
    setupAccordion();
    setupMobileNav();
    setupScrollSpy();
    initSlideshow();
    initCountdown();
    initAboutSlider();
    initLegacyEngine();
});

// =========================================================================
// 4. Component Rendering Logic (Events Grid with Form Hooks)
// =========================================================================
function renderCards() {
    const filteredEvents = eventsData.filter(event => {
        const matchesCategory = currentCategory === 'all' || event.category === currentCategory;
        const matchesSearch = event.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // 1. Injected Shimmer Layout State Before Rendering Final Cards
    eventsGrid.style.opacity = '0.3';
    eventsGrid.style.transform = 'translateY(8px)';
    eventsGrid.style.transition = 'none';

    setTimeout(() => {
        eventsGrid.innerHTML = filteredEvents.length ? filteredEvents.map(event => `
            <article class="event-card">
                <div class="card-content">
                    <span class="card-badge badge-${event.category}">${event.category}</span>
                    <h3 class="card-title">${event.name}</h3>
                    <p class="card-desc">${event.desc}</p>
                    <div class="card-meta">
                        <span><i class="fa-solid fa-clock"></i> ${event.date}</span>
                        <span><i class="fa-solid fa-location-dot"></i> ${event.room}</span>
                    </div>
                    <button class="btn-card-reg" onclick="openRegistrationModal(${event.id}, '${event.name}')">Register Now</button>
                </div>
            </article>
        `).join('') : `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">No matching events found.</p>`;

        // 2. Cascade Animation In
        eventsGrid.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
        eventsGrid.style.opacity = '1';
        eventsGrid.style.transform = 'translateY(0)';

        const renderedCards = eventsGrid.querySelectorAll('.event-card');
        if (renderedCards.length > 0) {
            renderedCards.forEach((card, index) => {
                card.classList.add('reveal-on-scroll', 'revealed');
                // Stagger delay based on card position in search matrix
                card.style.transitionDelay = `${index * 0.04}s`;
            });
        }
    }, 120); // Quick 120ms delay creates a subtle tech computing look
}

function setupFilters() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.getAttribute('data-filter');
            renderCards();
        });
    });
}

function setupSearch() {
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderCards();
    });
}

// =========================================================================
// 5. Navigation & UI Core Mechanisms
// =========================================================================
function setupAccordion() {
    faqQuestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const currentItem = btn.parentElement;
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== currentItem) item.classList.remove('active');
            });
            currentItem.classList.toggle('active');
        });
    });
}

function setupMobileNav() {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuBtn.classList.toggle('mobile-nav-toggle-active');
    });
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenuBtn.classList.remove('mobile-nav-toggle-active');
        });
    });
}

function setupScrollSpy() {
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        sections.forEach(section => {
            if (window.scrollY >= (section.offsetTop - 120)) {
                currentSectionId = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
}

// =========================================================================
// 6. Registration Modal Controller & Firebase Firestore Uplink
// =========================================================================
function openRegistrationModal(id, name) {
    document.getElementById('modal-event-name').innerText = name;
    document.getElementById('form-event-id').value = id;
    document.getElementById('form-event-name').value = name;
    modal.classList.add('open');
}

closeModal.addEventListener('click', () => modal.classList.remove('open'));
window.addEventListener('click', (e) => { if(e.target === modal) modal.classList.remove('open'); });

regForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = regForm.querySelector('.btn-submit');
    submitBtn.innerText = "Processing...";
    submitBtn.disabled = true;

    const payload = {
        studentName: document.getElementById('student-name').value.trim(),
        studentEmail: document.getElementById('student-email').value.trim().toLowerCase(),
        department: document.getElementById('student-dept').value,
        academicYear: document.getElementById('student-year').value,
        eventId: parseInt(document.getElementById('form-event-id').value),
        eventName: document.getElementById('form-event-name').value,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    };

    try {
        await db.collection("registrations").add(payload);
        alert(`Success! You have registered for ${payload.eventName}.`);
        regForm.reset();
        modal.classList.remove('open');
    } catch (error) {
        console.error("Firestore Transaction Exception: ", error);
        alert(`Cloud storage error: ${error.message}`);
    } finally {
        submitBtn.innerText = "Confirm & Register";
        submitBtn.disabled = false;
    }
}); // <-- Fixed missing brace and parenthesis here

// =========================================================================
// 7. Dynamic Background Slideshow Array Configuration
// =========================================================================
const legacyEventImages = [
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200", 
    "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=1200", 
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200"  
];

function initSlideshow() {
    const container = document.getElementById('slideshow');
    if (!container) return; // Guard clause in case element isn't rendered
    
    container.innerHTML = legacyEventImages.map((url, index) => `
        <img src="${url}" class="slide-img ${index === 0 ? 'active' : ''}" alt="Previous Event Context">
    `).join('');

    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide-img');

    setInterval(() => {
        if(slides.length === 0) return;
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 5000); 
}

// =========================================================================
// 8. Live Realtime Countdown Timer System
// =========================================================================
function initCountdown() {
    const eventDate = new Date("October 14, 2026 09:30:00").getTime();

    const intervalLoop = setInterval(() => {
        const now = new Date().getTime();
        const difference = eventDate - now;

        if (difference < 0) {
            clearInterval(intervalLoop);
            const countdownContainer = document.querySelector('.countdown-container');
            if (countdownContainer) countdownContainer.innerHTML = "<p>The Event is Live!</p>";
            return;
        }

        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((difference % (1000 * 60)) / 1000);

        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minsEl = document.getElementById('minutes');
        const secsEl = document.getElementById('seconds');

        if (daysEl && hoursEl && minsEl && secsEl) {
            daysEl.innerText = String(d).padStart(2, '0');
            hoursEl.innerText = String(h).padStart(2, '0');
            minsEl.innerText = String(m).padStart(2, '0');
            secsEl.innerText = String(s).padStart(2, '0');
        }
    }, 1000);
} 

// =========================================================================
// 9. About Core Team Spotlight Carousel Engine
// =========================================================================

// Data array containing profiles of team leads
const teamProfiles = [
    {
        name: "Aparna S. Kumar",
        role: "IEEE Student Branch Chair",
        quote: "Welcome to Ignite 2026! Our mission this year is to break the barrier between technical concepts and practical execution, creating a collaborative launchpad for every student at LBSITW.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400" // Replace with real square profile portrait photos
    },
    {
        name: "Devika Nair",
        role: "Technical Program Lead",
        quote: "We designed the technical tracks to push students out of their academic comfort zones. From engineering advanced web architectures to hands-on AI debugging, prepare to build software that scales.",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400"
    },
    {
        name: "Anjali Krishna",
        role: "Operations & Networks Lead",
        quote: "Ignite isn't just about parsing lines of code—it's a high-impact professional environment. We've brought together elite industry advisors and interactive pitch structures to optimize your career track.",
        image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=400"
    }
];

let currentProfileIndex = 0;

function initAboutSlider() {
    const sliderContainer = document.getElementById('about-dynamic-slider');
    const dotsContainer = document.getElementById('slider-pagination-dots');
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');

    if (!sliderContainer || !dotsContainer) return;

    // Render profile structural layouts
    sliderContainer.innerHTML = teamProfiles.map(profile => `
        <div class="profile-slide-card">
            <div class="slide-profile-image-box">
                <img src="${profile.image}" alt="${profile.name} Photo Workspace">
            </div>
            <div class="slide-profile-details">
                <span class="profile-role-tag">${profile.role}</span>
                <h3 class="profile-name-title">${profile.name}</h3>
                <p class="profile-quote-text">"${profile.quote}"</p>
            </div>
        </div>
    `).join('');

    // Generate matching indicators pagination dots
    dotsContainer.innerHTML = teamProfiles.map((_, index) => `
        <span class="dot ${index === 0 ? 'active' : ''}" onclick="moveToProfileSlide(${index})"></span>
    `).join('');

    // Button event click assignments
    prevBtn.addEventListener('click', () => {
        currentProfileIndex = (currentProfileIndex === 0) ? teamProfiles.length - 1 : currentProfileIndex - 1;
        updateSliderPosition();
    });

    nextBtn.addEventListener('click', () => {
        currentProfileIndex = (currentProfileIndex === teamProfiles.length - 1) ? 0 : currentProfileIndex + 1;
        updateSliderPosition();
    });

    // Optional: Automatic rotation interval every 8 seconds
    setInterval(() => {
        currentProfileIndex = (currentProfileIndex === teamProfiles.length - 1) ? 0 : currentProfileIndex + 1;
        updateSliderPosition();
    }, 8000);
}

function moveToProfileSlide(index) {
    currentProfileIndex = index;
    updateSliderPosition();
}

function updateSliderPosition() {
    const sliderContainer = document.getElementById('about-dynamic-slider');
    const dots = document.querySelectorAll('.slider-dots .dot');
    
    if (!sliderContainer) return;

    // Translate container layout horizontally along the matrix lane
    sliderContainer.style.transform = `translateX(-${currentProfileIndex * 100}%)`;

    // Reset pagination visual indicator state tracking
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentProfileIndex);
    });
}

// Make sure to add this call inside your existing DOMContentLoaded listener block at the top of app.js!
document.addEventListener('DOMContentLoaded', () => {
    initAboutSlider(); // Registers the new layout carousel mechanics
    // [Keep your previous initializations inside here too!]
});


// =========================================================================
// 10. Legacy Section View Management & Render Datasets
// =========================================================================

const legacyPhotos = [
    { url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=600", category: "ceremony" },
    { url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=600", category: "technical" },
    { url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=600", category: "workshop" },
    { url: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=600", category: "professional" },
    { url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600", category: "interactive" },
    { url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600", category: "technical" }
];

const hofData = {
    "2024": {
        summary: "5 award categories • 11 winners recognized",
        winners: [
            { id: "01", track: "Web Development Workshop", award: "Best Project", ribbon: "wp-ribbon", team: "Team ByteBlitz", members: ["Aryan Sharma", "Priya Nair"] },
            { id: "02", track: "Coding Challenge", award: "1st Place", ribbon: "gold-ribbon", team: "Team AlgoX", members: ["Karan Mehta"] },
            { id: "03", track: "AI/ML Session", award: "Best Prototype", ribbon: "proto-ribbon", team: "Team Neural", members: ["Divya Rao", "Riya Singh", "Amit Das"] },
            { id: "04", track: "Innovation Pitch", award: "Winner", ribbon: "win-ribbon", team: "Team VisionAI", members: ["Siddharth Jain", "Pooja Verma"] }
        ]
    },
    "2023": {
        summary: "4 award categories • 8 winners recognized",
        winners: [
            { id: "01", track: "Hackathon Track", award: "Grand Prize", ribbon: "gold-ribbon", team: "Team CyberPhantoms", members: ["Ananya K.", "Rahul M."] },
            { id: "02", track: "UI/UX Design Jam", award: "Most Creative", ribbon: "wp-ribbon", team: "PixelCraft", members: ["Sneha Paul"] }
        ]
    },
    "2022": {
        summary: "3 award categories • 5 winners recognized",
        winners: [
            { id: "01", track: "Data Analytics Sprint", award: "Top Analyst", ribbon: "win-ribbon", team: "DataWizards", members: ["Suresh Kumar"] }
        ]
    }
};

function initLegacyEngine() {
    // 1. Core View Switching Control System
    const btnGallery = document.getElementById('btn-show-gallery');
    const btnHof = document.getElementById('btn-show-hof');
    const viewGallery = document.getElementById('legacy-gallery-view');
    const viewHof = document.getElementById('legacy-hof-view');

    if (btnGallery && btnHof) {
        btnGallery.addEventListener('click', () => {
            btnHof.classList.remove('active');
            btnGallery.classList.add('active');
            viewHof.classList.remove('active');
            viewGallery.classList.add('active');
        });

        btnHof.addEventListener('click', () => {
            btnGallery.classList.remove('active');
            btnHof.classList.add('active');
            viewGallery.classList.remove('active');
            viewHof.classList.add('active');
        });
    }

    // 2. Photo Gallery Render & Sub-Filtering Engine
    const galleryGrid = document.getElementById('gallery-grid-target');
    const galPills = document.querySelectorAll('.gal-pill');

    function renderGallery(filter = 'all') {
        if (!galleryGrid) return;
        const targetPhotos = legacyPhotos.filter(p => filter === 'all' || p.category === filter);
        
        galleryGrid.innerHTML = targetPhotos.map(p => `
            <div class="gallery-card">
                <img src="${p.url}" alt="Ignite History Frame Asset">
                <span class="gallery-card-tag tag-${p.category}">${p.category}</span>
            </div>
        `).join('');
    }

    galPills.forEach(pill => {
        pill.addEventListener('click', (e) => {
            galPills.forEach(p => p.classList.remove('active'));
            e.target.classList.add('active');
            renderGallery(e.target.getAttribute('data-gal-filter'));
        });
    });

    // 3. Hall of Fame Render & Year Selection Engine
    const bannerTarget = document.getElementById('hof-edition-banner-target');
    const winnersGridTarget = document.getElementById('hof-winners-grid-target');
    const yearPills = document.querySelectorAll('.year-pill');

    function renderHof(year = '2024') {
        if (!bannerTarget || !winnersGridTarget) return;
        const data = hofData[year];

        // Render Top Summary Banner
        bannerTarget.innerHTML = `
            <div class="hof-banner-icon"><i class="fa-solid fa-trophy"></i></div>
            <div class="hof-banner-text">
                <span style="font-size:0.75rem; color:#ffc107; font-weight:700; letter-spacing:1px;">EDITION</span>
                <h3>IEEE IGNITE ${year}</h3>
                <p>${data.summary}</p>
            </div>
        `;

        // Render Grid Winners Cards Block
        winnersGridTarget.innerHTML = data.winners.map(w => `
            <div class="winner-award-card" data-rank="${w.id}">
                <span class="winner-track-label">${w.track}</span>
                <span class="winner-badge-pill ${w.ribbon}"><i class="fa-solid fa-award"></i> ${w.award}</span>
                <h4 class="winner-team-title">${w.team}</h4>
                <div class="winner-members-row">
                    ${w.members.map(m => `<span class="member-tag">${m}</span>`).join('')}
                </div>
            </div>
        `).join('');
    }

    yearPills.forEach(pill => {
        pill.addEventListener('click', (e) => {
            yearPills.forEach(p => p.classList.remove('active'));
            e.target.classList.add('active');
            renderHof(e.target.getAttribute('data-year'));
        });
    });

    // Launch initial sub-renders on load
    renderGallery();
    renderHof();
}

// Make sure to append initLegacyEngine() into your main DOMContentLoaded listener at the top of app.js!
document.addEventListener('DOMContentLoaded', () => {
    initLegacyEngine(); 
    // [Keep your previous system hooks here too!]
});


// =========================================================================
// 11. Dynamic Ignite Particle/Ember Background Engine (Enhanced Visibility)
// =========================================================================
function initIgniteParticles() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        section.style.position = 'relative';
        
        const particleContainer = document.createElement('div');
        particleContainer.className = 'ignite-particle-container';
        
        // Increased count to 25 particles per section for a richer animation density
        for (let i = 0; i < 25; i++) {
            const particle = document.createElement('span');
            particle.className = 'ember-particle';
            
            // Increased sizing: Random diameter between 5px and 14px
            const size = Math.random() * 9 + 5; 
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.bottom = `${Math.random() * 15 - 5}%`; 
            particle.style.animationDelay = `${Math.random() * 6}s`;
            particle.style.animationDuration = `${Math.random() * 5 + 5}s`; // 5s to 10s travel time
            
            // Randomly alternate colors (50% fiery orange-red, 50% electric neon cyan)
            if (Math.random() > 0.5) {
                particle.classList.add('ember-orange');
            } else {
                particle.classList.add('ember-cyan');
            }
            
            particleContainer.appendChild(particle);
        }
        
        section.insertBefore(particleContainer, section.firstChild);
    });
}

// Register to your existing DOMContentLoaded event listener block
document.addEventListener('DOMContentLoaded', () => {
    initIgniteParticles();
});

// =========================================================================
// 12. Native Scroll Reveal Animation Engine (Intersection Observer)
// =========================================================================
function initScrollReveal() {
    // Target the elements you want to animate on scroll
    const selectors = [
        '.section-main-title',
        '.section-title',
        '.about-feature-card',
        '.event-card',
        '.table-wrapper',
        '.faq-item',
        '.legacy-master-tabs',
        '.gallery-grid',
        '.hof-edition-banner',
        '.winner-award-card'
    ];

    // Automatically apply the hidden reveal class to all matching elements found in HTML
    selectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.classList.add('reveal-on-scroll');
        });
    });

    // Configure the observer options
    const observerOptions = {
        root: null, // Uses the browser viewport
        rootMargin: '0px',
        threshold: 0.12 // Triggers when 12% of the element enters the screen
    };

    // Intersection Observer callback logic
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the animation trigger class
                entry.target.classList.add('revealed');
                // Stop observing once revealed so animation only plays once smoothly
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Bind all target elements to the observer engine
    document.querySelectorAll('.reveal-on-scroll').forEach(element => {
        revealObserver.observe(element);
    });
}

// Safely register the engine to your existing DOMContentLoaded listener block
document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
});

// =========================================================================
// 13. Interactive Magnetic Button Attraction Engine
// =========================================================================
function initMagneticButtons() {
    const magneticButtons = document.querySelectorAll('.btn-primary-glow, .btn-secondary-outline, .btn-submit');
    
    magneticButtons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const position = btn.getBoundingClientRect();
            // Calculate cursor coordinates relative to button center
            const x = e.clientX - position.left - position.width / 2;
            const y = e.clientY - position.top - position.height / 2;
            
            // Push button gently toward the mouse coordinates
            btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px) scale(1.02)`;
            if(btn.classList.contains('btn-primary-glow')) {
                btn.style.boxShadow = `0 0 30px rgba(0, 181, 226, 0.8)`;
            }
        });
        
        btn.addEventListener('mouseleave', () => {
            // Reset to default coordinates smoothly
            btn.style.transform = 'translate(0px, 0px) scale(1)';
            if(btn.classList.contains('btn-primary-glow')) {
                btn.style.boxShadow = `0 0 15px rgba(0, 181, 226, 0.4)`;
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initMagneticButtons();
});



// =========================================================================
// 15. Scroll Percentage Progress Stream
// =========================================================================
function initScrollIndicator() {
    const progressIndicator = document.createElement('div');
    progressIndicator.className = 'scroll-progress-indicator';
    document.body.appendChild(progressIndicator);

    window.addEventListener('scroll', () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progressPercentage = (window.scrollY / totalHeight) * 100;
        progressIndicator.style.width = `${progressPercentage}%`;
    });
}
document.addEventListener('DOMContentLoaded', initScrollIndicator);