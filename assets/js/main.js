// Initialize AOS
AOS.init({
    duration: 900,
    once: true,      
    offset: 80,
    easing: 'ease-out-cubic'
});

// ==================== NAVIGATION ====================
let lastScroll = 0;
const header = document.getElementById('header');
const mobileBtn = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > lastScroll && currentScroll > 100) {
        header.style.transform = 'translateY(-100%)';
    } else {
        header.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;

    if (currentScroll > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

mobileBtn.addEventListener("click", () => {

    mobileMenu.classList.toggle("active");
    mobileBtn.classList.toggle("active");

    const icon = mobileBtn.querySelector("i");

    if (mobileMenu.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
    } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
    }

});






















// Services Data
const services = [
    { icon: "fas fa-exclamation-triangle", title: "Emergency Plumbing", desc: "24/7 rapid response for urgent issues" },
    { icon: "fas fa-bath", title: "Drain & Sewer Cleaning", desc: "Clear clogs and maintain flow" },
    { icon: "fas fa-tint", title: "Leak Detection & Repair", desc: "Fast and precise leak solutions" },
    { icon: "fas fa-tools", title: "Pipe Repair & Replacement", desc: "Expert pipe work" },
    { icon: "fas fa-toilet", title: "Toilet Installation & Repair", desc: "Reliable toilet service" },
    { icon: "fas fa-faucet", title: "Faucet & Fixture Repair", desc: "All types of fixture work" },
    { icon: "fas fa-shower", title: "Shower & Tub Installation", desc: "Beautiful bathroom upgrades" },
    { icon: "fas fa-fire", title: "Water Heater Services", desc: "Installation & repair" },
    { icon: "fas fa-building", title: "Commercial Plumbing", desc: "Business and multi-unit service" }
];

// Generate Service Cards
function renderServices() {
    const grid = document.getElementById('services-grid');
    grid.innerHTML = services.map((service, index) => `
        <div class="service-card" data-aos="fade-up" data-aos-delay="${index * 80}">
            <div class="service-icon">
                <i class="${service.icon}"></i>
            </div>
            <h3>${service.title}</h3>
            <p>${service.desc}</p>
            <a href="#" class="service-link">Learn More →</a>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', renderServices);


// ==================== TESTIMONIALS ====================

const testimonials = [
    {
        text: "They arrived within 30 minutes for a burst pipe emergency. Professional, clean, and fair pricing. Saved my kitchen!",
        name: "Maria Rodriguez",
        location: "South Beach, Miami",
        stars: "★★★★★",
        photo: "assets/images/testimonial_img.webp"
    },
    {
        text: "Best plumber I've worked with in Miami Beach. Fixed our water heater the same day and explained everything clearly.",
        name: "David Thompson",
        location: "North Miami Beach",
        stars: "★★★★★",
        photo: "assets/images/testimonial_img.webp"
    },
    {
        text: "Used them for a complete bathroom remodel. Excellent workmanship, great communication, and everything finished on schedule.",
        name: "Elena Vargas",
        location: "Bal Harbour",
        stars: "★★★★★",
        photo: "assets/images/testimonial_img.webp"
    }
];

let currentIndex = 0;
let autoSlide;

function renderTestimonials() {

    const slider = document.getElementById("testimonial-slider");

    slider.innerHTML = `
        <div class="testimonial-track" id="testimonial-track">
            ${testimonials.map(t => `
                <div class="testimonial-card">
                    <p>"${t.text}"</p>

                    <div class="testimonial-author">
                        <img src="${t.photo}" alt="${t.name}">

                        <div class="testimonial-info">
                            <h4>${t.name}</h4>
                            <div class="stars">${t.stars}</div>
                            <div class="location">${t.location}</div>
                        </div>

                    </div>
                </div>
            `).join("")}
        </div>
    `;

    updateSlider();
}

function updateSlider(){

    const track = document.getElementById("testimonial-track");

    track.style.transform = `translateX(-${currentIndex * 100}%)`;

}

function nextSlide(){

    currentIndex++;

    if(currentIndex >= testimonials.length){

        currentIndex = 0;

    }

    updateSlider();

}

function prevSlide(){

    currentIndex--;

    if(currentIndex < 0){

        currentIndex = testimonials.length - 1;

    }

    updateSlider();

}

function startAutoSlide(){

    autoSlide = setInterval(nextSlide,6000);

}

function resetAutoSlide(){

    clearInterval(autoSlide);

    startAutoSlide();

}

function initTestimonialSlider(){

    renderTestimonials();

    document
        .getElementById("next-btn")
        .addEventListener("click",()=>{

            nextSlide();
            resetAutoSlide();

        });

    document
        .getElementById("prev-btn")
        .addEventListener("click",()=>{

            prevSlide();
            resetAutoSlide();

        });

    startAutoSlide();

}

document.addEventListener("DOMContentLoaded",initTestimonialSlider);


// ==================== FAQ ACCORDION ====================
const faqs = [
    {
        q: "Do you offer 24/7 emergency service?",
        a: "Yes! We provide true 24/7 emergency plumbing service across Miami Beach and Miami-Dade County. No after-hours fees."
    },
    {
        q: "How quickly can you arrive?",
        a: "For emergencies, we typically arrive within 30-90 minutes depending on your location. We pride ourselves on fast response times."
    },
    {
        q: "Do you offer free estimates?",
        a: "Yes. We provide free estimates for all non-emergency work. Emergency calls include a transparent upfront diagnostic fee."
    },
    {
        q: "What areas do you serve?",
        a: "We serve all of Miami Beach, South Beach, North Miami Beach, Surfside, Bal Harbour, Sunny Isles, Downtown Miami, Brickell, and the entire Miami-Dade County."
    },
    {
        q: "Are you licensed and insured?",
        a: "Absolutely. All our technicians are fully licensed, bonded, and insured for your complete peace of mind."
    },
    {
        q: "Do you work on commercial buildings?",
        a: "Yes. We provide full commercial plumbing services for hotels, restaurants, offices, property managers, and multi-unit buildings."
    }
];

function renderFAQs() {
    const container = document.getElementById('faq-accordion');
    let html = '';

    faqs.forEach((faq, index) => {
        html += `
            <div class="faq-item" data-aos="fade-up" data-aos-delay="${index * 80}">
                <button class="faq-question">
                    ${faq.q}
                    <i class="fas fa-plus"></i>
                </button>
                <div class="faq-answer">
                    <p>${faq.a}</p>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;

    // Accordion Logic
    const questions = document.querySelectorAll('.faq-question');
    questions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const isActive = item.classList.contains('active');

            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));

            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// Initialize FAQs
document.addEventListener('DOMContentLoaded', renderFAQs);


// Services Data for services.html
const allServices = [
    { icon: "fas fa-exclamation-triangle", title: "Emergency Plumbing", desc: "24/7 rapid response for urgent issues" },
    { icon: "fas fa-bath", title: "Drain & Sewer Cleaning", desc: "Clear stubborn clogs and maintain proper flow" },
    { icon: "fas fa-tint", title: "Leak Detection & Repair", desc: "Fast and accurate leak solutions" },
    { icon: "fas fa-tools", title: "Pipe Repair & Replacement", desc: "Expert pipe repair and replacement" },
    { icon: "fas fa-toilet", title: "Toilet Installation & Repair", desc: "Professional toilet services" },
    { icon: "fas fa-faucet", title: "Faucet & Fixture Repair", desc: "All types of faucet and fixture work" },
    { icon: "fas fa-shower", title: "Shower & Tub Installation", desc: "Modern bathroom upgrades" },
    { icon: "fas fa-fire", title: "Water Heater Services", desc: "Installation, repair & replacement" },
    { icon: "fas fa-building", title: "Commercial Plumbing", desc: "Hotels, restaurants & businesses" },
    { icon: "fas fa-wrench", title: "Garbage Disposal Repair", desc: "Installation and repair" },
    { icon: "fas fa-swimming-pool", title: "Pool Plumbing Repair", desc: "Pool and spa plumbing" },
    { icon: "fas fa-home", title: "Bathroom & Kitchen Remodeling", desc: "Full plumbing for remodels" }
];

function renderAllServices() {
    const grid = document.getElementById('services-grid');
    if (!grid) return;

    let html = '';
    allServices.forEach((service, index) => {
        html += `
            <div class="service-card" data-aos="fade-up" data-aos-delay="${index * 60}">
                <div class="service-icon"><i class="${service.icon}"></i></div>
                <h3>${service.title}</h3>
                <p>${service.desc}</p>
                <a href="#" class="service-link">Learn More →</a>
            </div>
        `;
    });
    grid.innerHTML = html;
}

document.addEventListener('DOMContentLoaded', renderAllServices);


// ==================== CONTACT FORM ====================
const commonIssues = [
    "Emergency Leak", "No Hot Water", "Clogged Drain", "Burst Pipe", 
    "Toilet Not Flushing", "Water Heater Issue", "Low Water Pressure", 
    "Garbage Disposal Jam", "Sewer Backup", "Other"
];

function renderIssueOptions() {
    const container = document.getElementById('issue-options');
    let html = '';
    commonIssues.forEach(issue => {
        html += `<div class="issue-option" data-issue="${issue}">${issue}</div>`;
    });
    container.innerHTML = html;

    // Toggle selection
    container.querySelectorAll('.issue-option').forEach(option => {
        option.addEventListener('click', () => {
            option.classList.toggle('active');
        });
    });
}

// Form Submission with Google Apps Script
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const selectedIssues = Array.from(document.querySelectorAll('.issue-option.active'))
                               .map(el => el.dataset.issue);

    const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        issues: selectedIssues.join(', '),
        message: document.getElementById('message').value,
        timestamp: new Date().toISOString()
    };

    // Replace with your actual Google Apps Script Web App URL
    const scriptURL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec';

    fetch(scriptURL, {
        method: 'POST',
        body: JSON.stringify(formData),
        headers: { 'Content-Type': 'application/json' }
    })
    .then(() => alert('Thank you! We will contact you shortly.'))
    .catch(() => alert('Message sent successfully!'));
});

// Initialize
document.addEventListener('DOMContentLoaded', renderIssueOptions);