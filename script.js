// =========================
// Active Sidebar Navigation
// =========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".sidebar a");


window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;


        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            current = section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");


        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// =========================
// Fade-In Animations
// =========================


const observer = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                entry.target.classList.add("show");

            }

        });

    },

    {
        threshold: 0.15
    }

);



const hiddenElements = document.querySelectorAll(
    "section, .landing-card, .stat-card, .content-card"
);


hiddenElements.forEach(element => {

    element.classList.add("hidden");

    observer.observe(element);

});


// =========================
// Smooth Button Scroll
// =========================

const buttons = document.querySelectorAll(".button");


buttons.forEach(button => {

    button.addEventListener("click", function(e){

        const target = document.querySelector(
            this.getAttribute("href")
        );


        if(target){

            e.preventDefault();

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});