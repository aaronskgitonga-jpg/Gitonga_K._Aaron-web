// ======================================
// HERO TYPING EFFECT
// ======================================

const words = [
    "ICT Student",
    "IT Technician",
    "Web Developer",
    "Computer Repair Specialist",
    "Network Support Technician",
    "1st School President",
    "Electoral Board Member"
];


const typing = document.getElementById("typing");


let wordIndex = 0;
let charIndex = 0;
let deleting = false;


function typeEffect(){

    if(!typing) return;


    const currentWord = words[wordIndex];


    if(!deleting){

        typing.textContent =
        currentWord.substring(0,charIndex + 1);

        charIndex++;

    }

    else{

        typing.textContent =
        currentWord.substring(0,charIndex - 1);

        charIndex--;

    }



    let speed = deleting ? 70 : 120;



    if(!deleting && charIndex === currentWord.length){

        speed = 2000;

        deleting = true;

    }



    else if(deleting && charIndex === 0){


        deleting = false;

        wordIndex++;


        if(wordIndex >= words.length){

            wordIndex = 0;

        }


        speed = 500;

    }


    setTimeout(typeEffect,speed);

}


document.addEventListener(
"DOMContentLoaded",
typeEffect
);





// ======================================
// ACTIVE NAVBAR LINK
// ======================================


const sections =
document.querySelectorAll("section");


const navLinks =
document.querySelectorAll(".navbar a");



window.addEventListener(
"scroll",
()=>{


let current = "";


sections.forEach(section=>{


const sectionTop =
section.offsetTop - 150;


if(window.scrollY >= sectionTop){

current =
section.getAttribute("id");

}


});



navLinks.forEach(link=>{


link.classList.remove("active");



if(
link.getAttribute("href")
===
"#"+current
){

link.classList.add("active");

}


});


});






// ======================================
// HEADER SCROLL EFFECT
// ======================================


const header =
document.querySelector(".header");



window.addEventListener(
"scroll",
()=>{


if(!header) return;



if(window.scrollY > 50){


header.style.background =
"rgba(15,23,42,0.95)";


header.style.boxShadow =
"0 10px 30px rgba(0,0,0,.2)";


}

else{


header.style.background =
"rgba(15,23,42,.7)";


header.style.boxShadow =
"none";


}


});






// ======================================
// FLOATING CARD DELAY
// ======================================


const cards =
document.querySelectorAll(".floating-card");



cards.forEach(
(card,index)=>{


card.style.animationDelay =
`${index * 0.5}s`;


});






// ======================================
// HERO IMAGE PARALLAX
// ======================================


const heroImage =
document.querySelector(".hero-image img");



document.addEventListener(
"mousemove",
(e)=>{


if(!heroImage) return;



const x =
(window.innerWidth / 2 - e.pageX) / 50;



const y =
(window.innerHeight / 2 - e.pageY) / 50;



heroImage.style.transform =
`translate(${x}px, ${y}px) scale(1.02)`;


});






// ======================================
// BUTTON HOVER EFFECT
// ======================================


const buttons =
document.querySelectorAll(
".btn, .btn-outline"
);



buttons.forEach(button=>{


button.addEventListener(
"mouseenter",
()=>{

button.style.transform =
"translateY(-5px)";

}

);



button.addEventListener(
"mouseleave",
()=>{

button.style.transform =
"translateY(0)";

}

);


});







// ======================================
// SMOOTH SCROLL
// ======================================


document.querySelectorAll(
'a[href^="#"]'
)
.forEach(anchor=>{


anchor.addEventListener(
"click",
function(e){


const target =
document.querySelector(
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