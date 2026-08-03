/* ===========================================
   GAUTAM KUMAR PORTFOLIO
   script.js - Part 1
=========================================== */

// =========================
// Typing Animation
// =========================

const typing = document.getElementById("typing");

const words = [
    "Web Developer",
    "Frontend Developer",
    "Java Programmer",
    "CSE Student"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect(){

    if(!typing) return;

    const currentWord = words[wordIndex];

    if(!deleting){

        typing.textContent =
        currentWord.substring(0,charIndex++);

        if(charIndex > currentWord.length){

            deleting = true;

            setTimeout(typeEffect,1200);

            return;

        }

    }

    else{

        typing.textContent =
        currentWord.substring(0,charIndex--);

        if(charIndex < 0){

            deleting = false;

            wordIndex++;

            if(wordIndex >= words.length){

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect,deleting ? 60 : 120);

}

typeEffect();


// =========================
// Active Navbar
// =========================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop =
        section.offsetTop - 150;

        if(pageYOffset >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")
        === "#" + current){

            link.classList.add("active");

        }

    });

});


// =========================
// Smooth Scroll
// =========================

navLinks.forEach(link=>{

    link.addEventListener("click",function(e){

        e.preventDefault();

        const target =
        document.querySelector(
        this.getAttribute("href"));

        target.scrollIntoView({

            behavior:"smooth"

        });

    });

});


// =========================
// Header Shadow
// =========================

const header =
document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 80){

        header.style.boxShadow =
        "0 5px 20px rgba(0,0,0,.35)";

    }

    else{

        header.style.boxShadow = "none";

    }

});
/* ===========================================
   script.js - Part 2
=========================================== */

// =========================
// Dark / Light Mode
// =========================

const themeBtn = document.querySelector(".theme-btn");

if(themeBtn){

    themeBtn.addEventListener("click",()=>{

        document.body.classList.toggle("light-mode");

        const icon = themeBtn.querySelector("i");

        if(document.body.classList.contains("light-mode")){

            icon.classList.remove("fa-moon");
            icon.classList.add("fa-sun");

        }else{

            icon.classList.remove("fa-sun");
            icon.classList.add("fa-moon");

        }

    });

}


// =========================
// Back To Top Button
// =========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


// =========================
// Scroll Reveal Animation
// =========================

const revealElements =
document.querySelectorAll(

".skill-card, .project-card, .service-card, .certificate-card, .timeline-box"

);

function reveal(){

    revealElements.forEach(item=>{

        const top = item.getBoundingClientRect().top;

        const height = window.innerHeight;

        if(top < height - 120){

            item.classList.add("show");

        }

    });

}

window.addEventListener("scroll",reveal);

reveal();


// =========================
// Contact Form
// =========================

const form =
document.querySelector("form");

if(form){

form.addEventListener("submit",function(e){

    e.preventDefault();

    const inputs =
    form.querySelectorAll("input, textarea");

    let valid = true;

    inputs.forEach(input=>{

        if(input.value.trim()===""){

            valid = false;

            input.style.border =
            "2px solid red";

        }

        else{

            input.style.border =
            "2px solid #00abf0";

        }

    });

    if(valid){

        alert("Thank You! Your message has been sent.");

        form.reset();

    }

});

}


// =========================
// Loader
// =========================

window.addEventListener("load",()=>{

    const loader =
    document.querySelector(".loader");

    if(loader){

        loader.classList.add("hide");

    }

});


// =========================
// Console Message
// =========================

console.log("Welcome to Gautam Kumar Portfolio");

console.log("Designed with HTML, CSS & JavaScript");
