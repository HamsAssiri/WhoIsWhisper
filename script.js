// search bar greetings
const greetings = [
    "أهلاً..",        
    "Hello",       
    "안녕하세요",   
    "你好",         
    "नमस्ते",       
    "سلام",         
    "Bonjour",     
    "こんにちは",   
    "Hola"          
];

const inputElement = document.getElementById("typewriter-input");
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = greetings[wordIndex];
    if(isDeleting){
      inputElement.placeholder = currentWord.substring(0, charIndex - 1);
        charIndex--;  
    } else {
        inputElement.placeholder = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 80:150;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed=1500;
        isDeleting=true;
    } else if(isDeleting && charIndex === 0) {
        isDeleting=false;
        wordIndex=(wordIndex + 1) % greetings.length;
        typeSpeed=500;
    }
    setTimeout(typeEffect,typeSpeed);
}

document.addEventListener("DOMContentLoaded", typeEffect);

// footer date
document.addEventListener("DOMContentLoaded", () => {
    const dateElement = document.getElementById("current-date");
    const today = new Date();

    const formattedDate = today.toLocaleDateString('en-CA'); // YYYY-MM-DD
    dateElement.textContent = formattedDate;
});