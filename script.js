const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu when clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


const sections = document.querySelectorAll("section");
const links = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    links.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.backdropFilter = "blur(15px)";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.15)";

    } else {

        header.style.background = "transparent";
        header.style.backdropFilter = "none";
        header.style.boxShadow = "none";

    }

});


links.forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


const hero = document.querySelector(".home");

hero.style.opacity = "0";
hero.style.transform = "translateY(40px)";

window.addEventListener("load", () => {

    setTimeout(() => {

        hero.style.transition = "all .9s ease";
        hero.style.opacity = "1";
        hero.style.transform = "translateY(0)";

    }, 200);

});


const themeBtn = document.querySelector(".theme-btn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    const icon = themeBtn.querySelector("i");

    if(document.body.classList.contains("light-mode")){

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

        localStorage.setItem("theme","light");

    }else{

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

        localStorage.setItem("theme","dark");

    }

});

// Load saved theme
if(localStorage.getItem("theme")==="light"){

    document.body.classList.add("light-mode");

    const icon=themeBtn.querySelector("i");

    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");

}


const revealItems = document.querySelectorAll(".about-container, .about-card");

const revealObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.15
});

revealItems.forEach(item=>{

    revealObserver.observe(item);

});


const skillItems = document.querySelectorAll(".skill-card, .tech-card");

const skillObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.15
});

skillItems.forEach(card=>{

    skillObserver.observe(card);

});


const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.getAttribute("data-filter");

        projectCards.forEach(card => {

            const show =
                filter === "all" ||
                card.classList.contains(filter);

            if(show){

                card.style.display = "block";

                setTimeout(() => {

                    card.classList.remove("hide");
                    card.classList.add("show");

                },50);

            }

            else{

                card.classList.remove("show");
                card.classList.add("hide");

                setTimeout(() => {

                    card.style.display = "none";

                },300);

            }

        });

    });

});


const projectObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("reveal");

        }

    });

},{
    threshold:.15
});

projectCards.forEach(card=>{

    projectObserver.observe(card);

});


projectCards.forEach(card=>{

    const image = card.querySelector("img");

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = (e.clientX - rect.left) / rect.width - .5;

        const y = (e.clientY - rect.top) / rect.height - .5;

        image.style.transform =
            `scale(1.08) translate(${x*10}px, ${y*10}px)`;

    });

    card.addEventListener("mouseleave",()=>{

        image.style.transform = "scale(1)";

    });

});


document.querySelectorAll(".project-link").forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transform="scale(1.15) rotate(-10deg)";

    });

    button.addEventListener("mouseleave",()=>{

        button.style.transform="scale(1) rotate(0deg)";

    });

});


projectCards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transition=".35s";

        card.style.transform="translateY(-10px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0)";

    });

});


const timelineItems = document.querySelectorAll(".timeline-item");

const timelineObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.2
});

timelineItems.forEach(item=>{

    timelineObserver.observe(item);

});


timelineItems.forEach(item=>{

    const card = item.querySelector(".experience-card");

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateX = ((y / rect.height) - 0.5) * -6;
        const rotateY = ((x / rect.width) - 0.5) * 6;

        card.style.transform =
        `perspective(1000px)
         rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)
         translateY(-8px)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform =
        "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";

    });

});


const timelineStars = document.querySelectorAll(".timeline-dot");

timelineStars.forEach(star=>{

    star.addEventListener("mouseenter",()=>{

        star.style.transform="scale(1.2)";

    });

    star.addEventListener("mouseleave",()=>{

        star.style.transform="scale(1)";

    });

});



window.addEventListener("load",()=>{

    timelineItems.forEach((item,index)=>{

        item.style.transitionDelay = `${index * 0.15}s`;

    });

});


/* AUTO SUPPORT*/
/*
Whenever you add a new experience:

<div class="timeline-item">
...
</div>

No changes are needed here.

The animations are applied automatically.
*/

const contactReveal = document.querySelectorAll(
".contact .section-title, .contact-info, .contact-form"
);

const contactObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.2
});

contactReveal.forEach(item=>{

    contactObserver.observe(item);

});

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 500){

        backToTop.style.opacity="1";
        backToTop.style.visibility="visible";

    }else{

        backToTop.style.opacity="0";
        backToTop.style.visibility="hidden";

    }

});

backToTop.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e){

    e.preventDefault();

    const button = document.querySelector(".send-btn");

    const originalText = button.innerHTML;

    button.disabled = true;

    button.innerHTML =
    '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

    emailjs.sendForm(

        "abuegjayvie@gmail.com",

        "template_z6bsx2k",

        "#contactForm"

    ).then(function(){

        button.innerHTML =
        '<i class="fa-solid fa-circle-check"></i> Message Sent!';

        contactForm.reset();

        setTimeout(function(){

            button.innerHTML = originalText;

            button.disabled = false;

        },2000);

    }).catch(function(error){

        console.error(error);

        button.innerHTML =
        '<i class="fa-solid fa-circle-xmark"></i> Failed';

        setTimeout(function(){

            button.innerHTML = originalText;

            button.disabled = false;

        },2000);

    });

});

const contactCards = document.querySelectorAll(".contact-card");

contactCards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width)-0.5)*8;

        const rotateX = ((y / rect.height)-0.5)*-8;

        card.style.transform =
        `perspective(800px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateX(8px)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform =
        "perspective(800px) rotateX(0) rotateY(0)";

    });

});


const inputs = document.querySelectorAll(
".contact input, .contact textarea"
);

inputs.forEach(input=>{

    input.addEventListener("focus",()=>{

        input.parentElement.style.transform="translateY(-3px)";

    });

    input.addEventListener("blur",()=>{

        input.parentElement.style.transform="translateY(0)";

    });

});

const socialIcons =
document.querySelectorAll(".social-links a");

socialIcons.forEach(icon=>{

    icon.addEventListener("click",()=>{

        icon.style.transform="scale(.9)";

        setTimeout(()=>{

            icon.style.transform="";

        },150);

    });

});