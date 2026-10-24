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
    "Hola",  
    "Merhaba"        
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

//Modal windows

document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("info-modal");
    const closeModalBtn = document.getElementById("close-modal-btn");
    const modalBody = document.getElementById("modal-body");
    const modalTitle = document.getElementById("modal-title");

    const whoCard = document.getElementById("who-card");

    // loading the extenral html inside the main index
    function openModalWithPage(pageUrl, title) {
        fetch(pageUrl)
            .then(response => response.text())
            .then(data => {
                modalBody.innerHTML = data; // وضع المحتوى بداخل النافذة
                modalTitle.textContent = title; // تغيير العنوان
                modal.style.display = "flex"; // إظهار النافذة
            })
            .catch(error => {
                console.error("حدث خطأ في تحميل الصفحة:", error);
            });
    }

    // who
    if (whoCard) {
        whoCard.addEventListener("click", () => {
            openModalWithPage("who.html", "مين؟");
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", () => {
            modal.style.display = "none";
        });
    }

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });
});