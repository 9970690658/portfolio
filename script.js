// Navbar background on scroll

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "#0b1220";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.4)";
    } else {
        header.style.background = "#111827";
        header.style.boxShadow = "none";
    }

});


// Scroll reveal animation

const revealElements = document.querySelectorAll(
    ".card, .gallery img, .skill, .about, .contact"
);

function revealOnScroll() {

    revealElements.forEach((element) => {

        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// Smooth navigation

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        target.scrollIntoView({
            behavior: "smooth"
        });

    });

});

const words = [
    "Graphic Designer",
    "Social Media Designer",
    "Brand Designer",
    "Creative Designer",
    "Photoshop Expert"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const changingText = document.getElementById("changing-text");

function typeEffect(){

    const currentWord = words[wordIndex];

    if(!isDeleting){

        changingText.textContent =
        currentWord.substring(0,charIndex+1);

        charIndex++;

        if(charIndex === currentWord.length){

            isDeleting = true;

            setTimeout(typeEffect,1500);

            return;
        }

    }else{

        changingText.textContent =
        currentWord.substring(0,charIndex-1);

        charIndex--;

        if(charIndex === 0){

            isDeleting = false;

            wordIndex++;

            if(wordIndex >= words.length){

                wordIndex = 0;
            }
        }
    }

    setTimeout(typeEffect,isDeleting ? 50 : 120);
}

typeEffect();