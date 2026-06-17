const text = [
"BCA Third-Year Student",
"Web Development Enthusiast",
"React.js Learner",
"AI Technology Explorer",
"Aspiring Software Developer"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

if(count === text.length){
count = 0;
}

currentText = text[count];
letter = currentText.slice(0, ++index);

document.getElementById("typing").textContent = letter;

if(letter.length === currentText.length){
count++;
index = 0;
setTimeout(type, 1500);
}
else{
setTimeout(type, 100);
}

})();

document.getElementById("year").textContent =
new Date().getFullYear();

document.getElementById("contactForm")
.addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let message = document.getElementById("message").value;

if(name === "" || email === "" || message === ""){
alert("Please fill all fields");
}
else{
alert("Message Sent Successfully!");
}
});

window.addEventListener("scroll", reveal);

function reveal(){

let reveals = document.querySelectorAll(".reveal");

for(let i=0;i<reveals.length;i++){

let windowHeight = window.innerHeight;
let elementTop = reveals[i].getBoundingClientRect().top;

if(elementTop < windowHeight - 100){
reveals[i].classList.add("active");
}
}
}

reveal();