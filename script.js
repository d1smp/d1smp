// ==========================
// D1SMP JavaScript
// ==========================

// Кнопка "Скопировать IP"

function copyIP(){

navigator.clipboard.writeText("d1world.play.ski");

const btn=document.querySelector(".hero-buttons button");

btn.innerHTML="✅ IP Скопирован!";

setTimeout(()=>{

btn.innerHTML="📋 Скопировать IP";

},2000);

}

// ==========================
// Анимация появления
// ==========================

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:0.15
});

document.querySelectorAll(".card,.donate,.owner,.contact").forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});

// ==========================
// Подсветка меню
// ==========================

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-140;
const height=section.clientHeight;

if(scrollY>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

// ==========================
// Плавный скролл
// ==========================

navLinks.forEach(link=>{

link.addEventListener("click",e=>{

e.preventDefault();

const target=document.querySelector(link.getAttribute("href"));

window.scrollTo({

top:target.offsetTop-90,

behavior:"smooth"

});

});

});