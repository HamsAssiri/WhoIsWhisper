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
    const modalHeader = document.getElementById("modal-header");

    const whoCard = document.getElementById("who-card");
    const findMeCard = document.getElementById("find-me-card");

    // External HTML loading
    function openModalWithPage(pageUrl, title, headerClass) {
        fetch(pageUrl)
            .then(response => {
                if (!response.ok) throw new Error("تعذر تحميل الصفحة");
                return response.text();
            })
            .then(data => {
                modalBody.innerHTML = data;
                modalTitle.textContent = title;
                
                // header color depending on the card color
                modalHeader.className = "modal-header " + headerClass;
                
                modal.style.display = "flex";
            })
            .catch(error => {
                console.error("خطأ:", error);
            });
    }

    // who
    if (whoCard) {
        whoCard.addEventListener("click", () => {
            openModalWithPage("who.html", "مين؟", "who-header");
        });
    }

    // find me
    if (findMeCard) {
        findMeCard.addEventListener("click", () => {
            openModalWithPage("find-me.html", "وين تلاقيني؟", "find-me-header-theme");
        });
    }

    // x button
    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", () => {
            modal.style.display = "none";
        });
    }
    // Clicking anywhere = exit
    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });

    //skills
    const skillsCard = document.getElementById("skills-card");
    if (skillsCard) {
        skillsCard.addEventListener("click", () => {
            openModalWithPage("skills.html", "مهاراتي", "skills-header-theme");
        });
    }
});

//find me clicks 
document.addEventListener("click", function(e) {
    const socialItem = e.target.closest(".social-item, .email-section-wrapper");
    if (socialItem) {
        const targetUrl = socialItem.getAttribute("data-url");
        const targetName = socialItem.getAttribute("data-name");
        
        const modal = document.getElementById("custom-redirect-modal");
        const msg = document.getElementById("redirect-msg");
        const confirmBtn = document.getElementById("confirm-go-btn");
        const cancelBtn = document.getElementById("cancel-go-btn");

        if (modal && msg) {
            msg.textContent = `يرغب متصفح همس بالانتقال إلى ${targetName}`;
            modal.style.display = "flex";

            // زر يلا !
            confirmBtn.onclick = function() {
                window.location.href = targetUrl;
            };

            // زر تراجع
            cancelBtn.onclick = function() {
                modal.style.display = "none";
            };
        }
    }
});

// skills tabs (delegated, because skills.html is loaded into the modal later)
document.addEventListener("click", function(e) {
    const tab = e.target.closest(".skills-tab");
    if (tab) {
        const container = tab.closest(".skills-container");
        const target = tab.getAttribute("data-tab");

        container.querySelectorAll(".skills-tab").forEach(t => t.classList.remove("active"));
        container.querySelectorAll(".skills-panel").forEach(p => p.classList.remove("active"));

        tab.classList.add("active");
        container.querySelector(`.skills-panel[data-panel="${target}"]`).classList.add("active");
    }

    // just for fun: extensions can be toggled
    const toggle = e.target.closest(".ext-toggle");
    if (toggle) {
        toggle.classList.toggle("on");
    }
});