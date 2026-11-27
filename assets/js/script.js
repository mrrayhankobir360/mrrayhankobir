// মোবাইল মেনু টগল
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// মেনু লিংকে ক্লিক করলে মোবাইল মেনু বন্ধ হওয়া
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// টাইপিং টেক্সট অ্যানিমেশন
const typingElement = document.querySelector('.typing-text');
const roles = ['Web Developer', 'Frontend Designer', 'Freelancer'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1500);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeEffect, 500);
    } else {
        setTimeout(typeEffect, isDeleting ? 60 : 120);
    }
}

document.addEventListener('DOMContentLoaded', typeEffect);

// কন্টাক্ট ফর্ম সাবমিট অ্যালার্ট
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    alert(`ধন্যবাদ ${name}! আপনার মেসেজটি সফলভাবে পাঠানো হয়েছে।`);
    contactForm.reset();
});