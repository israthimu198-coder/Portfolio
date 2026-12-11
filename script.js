

const typingText = document.getElementById("typing-text");

const roles = [
    "Digital Marketing Specialist",
    "Digital Marketer",
    "SEO Specialist",
    "Social Media Marketer",
    "YouTube SEO Expert"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;


function typeEffect() {
    if (!typingText) return;

    const currentRole = roles[roleIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentRole.substring(0, charIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentRole.length) {
        deleting = true;
        speed = 1500;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

// ABOUT SECTION COUNTER

const aboutCounters = document.querySelectorAll(".about-counter");

aboutCounters.forEach((counter) => {
    const target = Number(counter.dataset.target);

    counter.textContent = target;
});


// ABOUT SECTION VISIBILITY

const about = document.querySelector(".about");

if (about) {
    about.classList.add("show-about");
}

// SKILLS SECTION ANIMATION

const skillsSection = document.querySelector(".skills-section");

if (skillsSection) {

    const skillFills = skillsSection.querySelectorAll(".skills-fill");

    skillFills.forEach((fill) => {
        const finalWidth = fill.style.width;

        fill.dataset.finalWidth = finalWidth;
        fill.style.width = "0%";
    });

    const skillsObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                skillFills.forEach((fill, index) => {

                    setTimeout(() => {
                        fill.style.transition = "width 1.5s ease";
                        fill.style.width = fill.dataset.finalWidth;
                    }, index * 100);

                });

                skillsObserver.unobserve(skillsSection);
            }

        });

    }, {
        threshold: 0.2
    });

    skillsObserver.observe(skillsSection);
}

/* SERVICES SECTION ANIMATION */

const servicesSection = document.querySelector(".services-section");

if (servicesSection) {

    const serviceCards = servicesSection.querySelectorAll(".services-card");

    serviceCards.forEach((card) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
    });

    const servicesObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                serviceCards.forEach((card, index) => {

                    setTimeout(() => {
                        card.style.transition =
                            "opacity 0.7s ease, transform 0.7s ease";

                        card.style.opacity = "1";
                        card.style.transform = "translateY(0)";

                    }, index * 120);

                });

                servicesObserver.unobserve(servicesSection);
            }

        });

    }, {
        threshold: 0.15
    });

    servicesObserver.observe(servicesSection);
}

// EMAILJS CONTACT FORM

const contactForm = document.getElementById("contact-form");
const sendBtn = document.getElementById("send-btn");
const formStatus = document.getElementById("form-status");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        sendBtn.disabled = true;
        formStatus.textContent = "Sending your message...";

        emailjs.sendForm(
            "service_xabul88",
            "template_wlg0vyl",
            contactForm
        )

        .then(function() {

            formStatus.textContent =
                "Message sent successfully! Thank you.";

            contactForm.reset();

            sendBtn.disabled = false;

        })

        .catch(function(error) {

            formStatus.textContent =
                "Message failed! Please try again.";

            console.log("EmailJS Error:", error);

            sendBtn.disabled = false;

        });

    });

}
