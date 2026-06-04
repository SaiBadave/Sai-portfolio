document
.querySelectorAll('a[href^="#"]')
.forEach(link=>{

link.addEventListener('click',e=>{

e.preventDefault();

document.querySelector(
link.getAttribute('href')
).scrollIntoView({
behavior:'smooth'
});

});

});

const btn = document.getElementById("themeBtn");

btn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
});