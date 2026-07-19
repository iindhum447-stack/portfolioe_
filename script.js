// ======================================
// Smooth Scroll Active Link
// ======================================

// ===============================
// Mobile Menu Toggle
// ===============================


const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("show");
});

// ======================================
// Scroll Animation
// ======================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

document.querySelectorAll("section").forEach((section) => {

    section.classList.add("hidden");

    observer.observe(section);

});

// ======================================
// EmailJS
// ======================================

// Replace these with your EmailJS details

const PUBLIC_KEY = "fOk0zPd5eRsvOCNE8";

const SERVICE_ID = "service_vd2soi5";

const TEMPLATE_ID = "template_x66uvfn";

emailjs.init(PUBLIC_KEY);

const form = document.getElementById("contact-form");

const status = document.getElementById("status");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    emailjs.sendForm(

        SERVICE_ID,

        TEMPLATE_ID,

        this

    )

    .then(function () {

        status.innerHTML = "✅ Message Sent Successfully";

        status.style.color = "#00ff66";

        form.reset();

    })

    .catch(function (error) {

        status.innerHTML = "❌ Failed to Send Message";

        status.style.color = "red";

        console.log(error);

    });

});

// ======================================
// Current Year
// ======================================

const footer = document.querySelector("footer p");

const year = new Date().getFullYear();

footer.innerHTML = `© ${year} Indhu M | Software Testing Portfolio`;

// ======================================
// Typing Effect
// ======================================

const roles = [

"Software Testing Engineer",

"Manual Tester",

"Automation Tester",

"QA Engineer"

];

let roleIndex = 0;

let charIndex = 0;

const roleElement = document.querySelector(".home-text h2");

function typeRole(){

if(charIndex < roles[roleIndex].length){

roleElement.textContent += roles[roleIndex].charAt(charIndex);

charIndex++;

setTimeout(typeRole,80);

}

else{

setTimeout(eraseRole,1500);

}

}

function eraseRole(){

if(charIndex>0){

roleElement.textContent=roles[roleIndex].substring(0,charIndex-1);

charIndex--;

setTimeout(eraseRole,40);

}

else{

roleIndex++;

if(roleIndex>=roles.length){

roleIndex=0;

}

setTimeout(typeRole,300);

}

}

if(roleElement){

roleElement.textContent="";

typeRole();

}

// ======================================
// Back To Top Button
// ======================================

const topBtn=document.createElement("button");

topBtn.innerHTML="⬆";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";

topBtn.style.bottom="20px";

topBtn.style.right="20px";

topBtn.style.padding="12px 15px";

topBtn.style.border="none";

topBtn.style.borderRadius="50%";

topBtn.style.background="#00d9ff";

topBtn.style.color="#081b29";

topBtn.style.fontSize="20px";

topBtn.style.cursor="pointer";

topBtn.style.display="none";

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});