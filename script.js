// =========================
// SCROLL ANIMATION
// =========================

const sections = document.querySelectorAll("section:not(.hero)");


window.addEventListener("scroll", () => {

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        const screenHeight = window.innerHeight;


        if(sectionTop < screenHeight - 100){

            section.classList.add("show");

        }

    });

});



// =========================
// COUNTER ANIMATION
// =========================

const counters = document.querySelectorAll(".counter");


const startCounter = () => {


    counters.forEach(counter => {


        counter.innerText = "0";


        const target = Number(counter.getAttribute("data-target"));


        let count = 0;


        const speed = target / 100;


        const update = () => {


            if(count < target){

                count += speed;

                counter.innerText = Math.ceil(count);


                setTimeout(update, 30);

            }

            else{

                counter.innerText = target + "+";

            }


        };


        update();


    });


};


window.addEventListener("load", startCounter);
// =========================
// MOBILE MENU
// =========================


const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector("nav ul");


menuBtn.addEventListener("click",()=>{

    navLinks.classList.toggle("active");

});
