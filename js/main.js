//hamburger menu
//find elements 
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

//listen for click on hamburger button
hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

//close menu when a nav link is clicked
navLinks.addEventListener("click", (e) => {
    //check if clicked element is <a>
    if (e.target.tagName === "A") {
        navLinks.classList.remove("open");
    }
});

//scroll fade-in animation
//select all sections to animate
const sections = document.querySelectorAll('section');

//IntersectionObserver watches elements and tell us when they enter or leave the screen
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            //start css animation
            entry.target.classList.add("visible");
        }
    });
    //tell IntersectionObserver how much element need to be visible before it trigger - 10%
}, { threshold: 0.1 });

//tell observer to watch each section
sections.forEach((section) => {
    observer.observe(section);
});



