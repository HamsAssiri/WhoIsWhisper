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
        lastModal = { pageUrl, title, headerClass };   // remembered for the language switch
        fetch(LANG === "en" ? "en/" + pageUrl : pageUrl)
            .then(response => {
                if (!response.ok) throw new Error("تعذر تحميل الصفحة");
                return response.text();
            })
            .then(data => {
                modalBody.innerHTML = data;
                drawJourney(modalBody);
                modalTitle.textContent = LANG === "en" ? EN.windows[pageUrl] : title;
                // header color depending on the card color
                modalHeader.className = "modal-header " + headerClass;
                modal.style.display = "flex";
                requestAnimationFrame(updateScrollHints);

                //for the email
                fillEmail(modalBody);
                monoEmoji(modalBody);
                modalBody.scrollTop = 0;
            })
            .catch(error => {
                console.error("خطأ:", error);
            });
    }

    window.openModalWithPage = openModalWithPage;   // the language switch uses it too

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

    // experience
    const expCard = document.getElementById("exp-card");
    if (expCard) {
        expCard.addEventListener("click", () => {
            openModalWithPage("experience.html", "خبرات وحركات", "exp-header-theme");
        });
    }

        // works
    const worksCard = document.getElementById("works-card");
    if (worksCard) {
        worksCard.addEventListener("click", () => {
            worksHistory.length = 0;
            openModalWithPage("works.html", "أعمال واشياء", "works-header-theme");
        });
    }

});

//find me clicks 
document.addEventListener("click", function(e) {
    const emailBox = e.target.closest(".email-section-wrapper");
    if (emailBox) {
        const email = emailBox.querySelector(".email-green-card span").textContent.trim();
        navigator.clipboard.writeText(email)
            .then(() => showToast("تم نسخ الإيميل ✓"))
            .catch(() => showToast("ما قدرت أنسخه جرب انسخه يدويًا ˙◠˙"));
        return;
    }

    const socialItem = e.target.closest(".social-item");
    if (socialItem) {
        const targetUrl = socialItem.getAttribute("data-url");
        const targetName = socialItem.getAttribute("data-name");
        
        const modal = document.getElementById("custom-redirect-modal");
        const msg = document.getElementById("redirect-msg");
        const confirmBtn = document.getElementById("confirm-go-btn");
        const cancelBtn = document.getElementById("cancel-go-btn");

        if (modal && msg) {
            msg.textContent = LANG === "en"
                ? `The browser wants to take you to ${targetName}`
                : `يرغب المتصفح بالانتقال إلى ${targetName}`;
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

// experience (history) page
function filterHistory(container) {
    const activeFilter = container.querySelector(".history-filter.active").getAttribute("data-filter");
    const query = container.querySelector(".history-search-input").value.trim().toLowerCase();
    let anyVisible = false;

    container.querySelectorAll(".history-group").forEach(group => {
        let groupVisible = false;
        group.querySelectorAll(".history-item").forEach(item => {
            const typeOk = activeFilter === "all" || item.getAttribute("data-type") === activeFilter;
            const textOk = item.textContent.toLowerCase().includes(query);
            const show = typeOk && textOk;
            item.style.display = show ? "" : "none";
            if (show) groupVisible = true;
        });
        group.style.display = groupVisible ? "" : "none";
        if (groupVisible) anyVisible = true;
    });

    container.querySelector(".history-empty").style.display = anyVisible ? "none" : "block";
}

document.addEventListener("click", function(e) {
    // open / close an entry
    const row = e.target.closest(".history-row");
    if (row) {
        row.closest(".history-item").classList.toggle("open");
    }

    // filters
    const filterBtn = e.target.closest(".history-filter");
    if (filterBtn) {
        const container = filterBtn.closest(".history-container");
        container.querySelectorAll(".history-filter").forEach(b => b.classList.remove("active"));
        filterBtn.classList.add("active");
        filterHistory(container);
    }
});

// search while typing
document.addEventListener("input", function(e) {
    if (e.target.classList.contains("history-search-input")) {
        filterHistory(e.target.closest(".history-container"));
    }
});

// journey bars + durations for the history page
function arabicDuration(months) {
    const years = Math.floor(months / 12);
    const rest = months % 12;
    const y = years === 0 ? "" : years === 1 ? "سنة" : years === 2 ? "سنتين" : years <= 10 ? years + " سنوات" : years + " سنة";
    const m = rest === 0 ? "" : rest === 1 ? "شهر" : rest === 2 ? "شهرين" : rest <= 10 ? rest + " شهور" : rest + " شهر";
    return y && m ? y + " و" + m : y || m;
}

function drawJourney(root) {
    const items = root.querySelectorAll(".history-item[data-start][data-end]");
    if (items.length === 0) return;

    const toMonths = d => { const [y, m] = d.split("-").map(Number); return y * 12 + (m - 1); };
    let min = Infinity, max = -Infinity;
    items.forEach(item => {
        min = Math.min(min, toMonths(item.dataset.start));
        max = Math.max(max, toMonths(item.dataset.end));
    });
    const total = max - min + 1;

    items.forEach(item => {
        const start = toMonths(item.dataset.start);
        const end = toMonths(item.dataset.end);
        const length = end - start + 1;

        const fill = item.querySelector(".journey-fill");
        if (fill) {
            fill.style[LANG === "en" ? "left" : "right"] = ((start - min) / total * 100) + "%";
            fill.style.width = (length / total * 100) + "%";
            if (length === 1) fill.classList.add("dot");
        }

        // add "10/2023 – 06/2026 · سنتين و9 شهور" to long entries
        if (length > 1) {
            const fmt = d => d.split("-").reverse().join("/");
            const site = item.querySelector(".history-site");
            site.textContent += " · " + fmt(item.dataset.start) + " – " + fmt(item.dataset.end) + " · " + (LANG === "en" ? englishDuration(length) : arabicDuration(length));
        }
    });
}

// picture viewer
document.addEventListener("click", function(e) {
    const viewer = document.getElementById("photo-viewer");
    if (!viewer) return;

    const pic = e.target.closest(".history-gallery img, img.zoomable");
    if (pic) {
        const big = viewer.querySelector("img");
        big.src = pic.src;
        big.alt = pic.alt;
        viewer.classList.add("show");
    } else if (viewer.classList.contains("show") && (e.target === viewer || e.target.closest(".photo-close"))) {
        viewer.classList.remove("show");   // click outside the frame or on ✘
    }
});

document.addEventListener("keydown", function(e) {
    const viewer = document.getElementById("photo-viewer");
    if (e.key === "Escape" && viewer) viewer.classList.remove("show");
});

// works (bookmarks) page navigation
const worksHistory = [];

function showWorksView(container, viewName) {
    container.querySelectorAll(".works-view").forEach(v => v.classList.remove("active"));
    const view = container.querySelector(`.works-view[data-view="${viewName}"]`);
    view.classList.add("active");

    container.querySelector(".works-path").textContent = view.getAttribute("data-path");
    container.querySelector(".works-back").classList.toggle("show", viewName !== "home");
    container.scrollTop = 0;
}

document.addEventListener("click", function(e) {
    // open a folder
    const goBtn = e.target.closest("[data-go]");
    if (goBtn) {
        const container = goBtn.closest(".works-container");
        const current = container.querySelector(".works-view.active").getAttribute("data-view");
        worksHistory.push(current);
        showWorksView(container, goBtn.getAttribute("data-go"));
    }

    // back button
    const back = e.target.closest(".works-back");
    if (back) {
        const container = back.closest(".works-container");
        showWorksView(container, worksHistory.pop() || "home");
    }
});

// header extras
function showToast(message) {
    const toast = document.getElementById("toast");
    if (LANG === "en") message = EN.toasts[message.trim()] || message;
    toast.textContent = message;
    monoEmoji(toast);
    toast.classList.add("show");
    clearTimeout(toast.hideTimer);
    toast.hideTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

document.addEventListener("DOMContentLoaded", () => {

    // star: just for looks
    const starBtn = document.getElementById("star-btn");
    starBtn.addEventListener("click", () => {
        const starred = starBtn.classList.toggle("starred");
        starBtn.textContent = starred ? "★" : "☆";
        if (starred) showToast("انضفت للمفضلة ⋆˙⟡");
    });

    // share: real sharing on phones, copy link on computers
    const shareBtn = document.getElementById("share-btn");
    shareBtn.addEventListener("click", async () => {
        const shareData = {
            title: "هُنا همس",
            text: "تعرّف على همس 🫧",
            url: window.location.href
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (err) {
                // user closed the share menu: do nothing
            }
        } else {
            try {
                await navigator.clipboard.writeText(shareData.url);
                showToast("تم نسخ الرابط ✓ ");
            } catch (err) {
                showToast("ما قدرت أنسخ الرابط ˙◠˙");
            }
        }
    });
});

// back, new tab and reload
document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("info-modal");

    // back: works like a real back button inside the site
    const backBtn = document.getElementById("back-btn");
    backBtn.addEventListener("click", () => {
        const worksBack = document.querySelector(".works-back.show");

        if (modal.style.display === "flex" && worksBack) {
            worksBack.click();                 // inside a works folder: go up one level
        } else if (modal.style.display === "flex") {
            modal.style.display = "none";      // a window is open: close it
        } else {
            showToast("هذي أول صفحة! ما فيه شي ورا •ᴗ•");
            backBtn.classList.remove("shake");
            void backBtn.offsetWidth;          // restarts the animation
            backBtn.classList.add("shake");
        }
    });

    // "+": the new tab joke
    const newTabBtn = document.getElementById("new-tab-btn");
    newTabBtn.addEventListener("click", () => {
        showToast("فتحنا لك تاب جديد •ᴗ• بس ارجع لنا!");
        setTimeout(() => window.open("https://www.google.com", "_blank", "noopener"), 700);
    });

    // reload: spins, then really reloads
    const reloadBtn = document.getElementById("reload-btn");
    reloadBtn.addEventListener("click", () => {
        reloadBtn.classList.add("spinning");
        setTimeout(() => location.reload(), 600);
    });
});

// intro: typing Whisper.com, loading, then the page shows up 
document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const urlText = document.getElementById("url-text");
    const loadLine = document.getElementById("load-line");
    const fullUrl = "Whisper.com";
    const timers = [];
    let finished = false;

    function finishIntro() {
        if (finished) return;
        finished = true;
        timers.forEach(clearTimeout);

        urlText.textContent = fullUrl;
        urlText.classList.remove("typing");
        loadLine.classList.remove("loading");
        body.classList.remove("intro");

        // page parts rise one after another
        const parts = document.querySelectorAll(".hero-title, .search-box, .card-wrapper, footer");
        parts.forEach((el, i) => {
            el.style.animationDelay = (i * 0.08) + "s";
            el.classList.add("rise-in");
        });

        typeEffect();          // start the greetings in the search bar
        showDeviceNotice();
        showLangHint();
    }

    // people who prefer less motion skip the intro
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finishIntro();
        return;
    }

    // 1) type the address
    urlText.textContent = "";
    urlText.classList.add("typing");
    for (let i = 1; i <= fullUrl.length; i++) {
        timers.push(setTimeout(() => {
            urlText.textContent = fullUrl.substring(0, i);
        }, 400 + i * 90));
    }

    // 2) "enter" then loading line
    const typingEnd = 400 + fullUrl.length * 90;
    timers.push(setTimeout(() => {
        urlText.classList.remove("typing");
        loadLine.classList.add("loading");
    }, typingEnd + 250));

    // 3) show the page
    timers.push(setTimeout(finishIntro, typingEnd + 1250));

    // a click or key skips the intro
    document.addEventListener("click", finishIntro, { once: true });
    document.addEventListener("keydown", finishIntro, { once: true });
});

// "best on desktop" notice
function showDeviceNotice() {
    let dismissed = false;
    try { dismissed = localStorage.getItem("deviceNoticeSeen") === "yes"; } catch (e) {}

    if (window.innerWidth >= 1024 || dismissed) return;

    const notice = document.getElementById("device-notice");
    setTimeout(() => notice.classList.add("show"), 900);

    document.getElementById("device-ok").addEventListener("click", () => {
        notice.classList.remove("show");
        try { localStorage.setItem("deviceNoticeSeen", "yes"); } catch (e) {}
    });
}

//  email: written by JavaScript so it is not in the HTML for bots 
const EMAIL_PARTS = ["hams.a.b.assiri", "hotmail.com"];

function fillEmail(root) {
    root.querySelectorAll(".email-text").forEach(el => {
        el.textContent = EMAIL_PARTS.join("@");
    });
}

// black & white emoji on every device
// wraps every emoji / symbol in <span class="emo"> that uses the "Noto Emoji" font
const EMOJI_RUN = /(?:\p{Extended_Pictographic}|[\u2190-\u21FF\u2300-\u23FF\u2600-\u27BF\u2B00-\u2BFF])[\uFE0E\uFE0F\u0308]*/gu;

function monoEmoji(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            const parent = node.parentElement;
            if (!parent || parent.closest("script, style, input, textarea, .emo")) return NodeFilter.FILTER_REJECT;
            EMOJI_RUN.lastIndex = 0;
            return EMOJI_RUN.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
    });

    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(node => {
        const frag = document.createDocumentFragment();
        let last = 0;
        node.nodeValue.replace(EMOJI_RUN, (match, offset) => {
            if (offset > last) frag.appendChild(document.createTextNode(node.nodeValue.slice(last, offset)));
            const span = document.createElement("span");
            span.className = "emo";
            span.textContent = match.replace(/\uFE0F/g, "\uFE0E");   // ask for the text style
            frag.appendChild(span);
            last = offset + match.length;
        });
        if (last < node.nodeValue.length) frag.appendChild(document.createTextNode(node.nodeValue.slice(last)));
        node.replaceWith(frag);
    });
}

//  scrolling: one scroll area per window, hints when there is more 
function updateScrollHints() {
    const body = document.getElementById("modal-body");
    const hint = document.getElementById("scroll-hint");
    if (!body) return;

    // vertical: the window body
    const moreBelow = body.scrollTop + body.clientHeight < body.scrollHeight - 6;
    body.classList.toggle("more-below", moreBelow);
    if (hint) hint.classList.toggle("show", moreBelow && body.scrollTop < 20);

    // sideways: tabs and picture rows (RTL: scrollLeft goes negative)
    document.querySelectorAll(".skills-tabs, .history-gallery").forEach(row => {
        const left = Math.abs(row.scrollLeft);
        row.classList.toggle("more-side", left + row.clientWidth < row.scrollWidth - 6);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector(".browser-header");
    const modal = document.getElementById("info-modal");

    // the real header height, so windows always fit under it
    const setHeaderHeight = () => {
        document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px");
        updateScrollHints();
    };
    setHeaderHeight();
    window.addEventListener("resize", setHeaderHeight);

    // emoji on the main page
    monoEmoji(document.body);

    // lock the page behind an open window
    new MutationObserver(() => {
        document.body.classList.toggle("modal-open", modal.style.display === "flex");
    }).observe(modal, { attributes: true, attributeFilter: ["style"] });

    // keep the hints updated
    document.addEventListener("scroll", updateScrollHints, true);
    document.addEventListener("click", () => setTimeout(updateScrollHints, 60));
});

// language: Arabic is always the default, English is one click away 
let LANG = "ar";
let lastModal = null;

const EN = {
    // texts on the main page (data-i18n="...")
    text: {
        hero: 'Here\'s <span class="highlight-wrapper"><span class="highlight-name">Hams</span></span>',
        who: "Who?",
        works: "Things I Made",
        exp: "Been & Done ",
        skills: "Skills",
        findme: "Find Me",
        footer: "Thanks for stopping by 🫧",
        notice: "This site was designed on a laptop screen, so it looks best on bigger screens… but it works on phones too 🫧",
        noticeOk: "Got it!",
        scrollHint: "Scroll down ⌄"
    },
    // button tooltips (data-i18n-title="...")
    titles: {
        back: "Back",
        star: "Add to favorites",
        reload: "Reload",
        share: "Share",
        newTab: "New tab",
        close: "Close"
    },
    // window titles
    windows: {
        "who.html": "Who?",
        "works.html": "Things I Made",
        "experience.html": "Been There, Done That",
        "skills.html": "Skills",
        "find-me.html": "Find Me"
    },
    // little messages: the Arabic text in showToast("...") → English
    toasts: {
        "تم نسخ الإيميل ✓": "Email copied ✓",
        "ما قدرت أنسخه جرب انسخه يدويًا ˙◠˙": "Couldn't copy it, try copying it yourself ˙◠˙",
        "انضفت للمفضلة ⋆˙⟡": "Added to favorites ⋆˙⟡",
        "تم نسخ الرابط ✓": "Link copied ✓",
        "ما قدرت أنسخ الرابط ˙◠˙": "Couldn't copy the link ˙◠˙",
        "هذي أول صفحة! ما فيه شي ورا •ᴗ•": "This is the first page! Nothing back there •ᴗ•",
        "فتحنا لك تاب جديد •ᴗ• بس ارجع لنا!": "Opened a new tab for you •ᴗ• come back though!"
    }
};

function englishDuration(months) {
    const years = Math.floor(months / 12);
    const rest = months % 12;
    const y = years ? years + (years === 1 ? " year" : " years") : "";
    const m = rest ? rest + (rest === 1 ? " month" : " months") : "";
    return y && m ? y + " " + m : y || m;
}

function setLanguage(lang) {
    LANG = lang;
    const html = document.documentElement;
    html.lang = lang;
    html.classList.toggle("lang-en", lang === "en");

    // texts
    document.querySelectorAll("[data-i18n]").forEach(el => {
        if (el.dataset.ar === undefined) el.dataset.ar = el.innerHTML;   // keep the Arabic once
        el.innerHTML = lang === "en" ? EN.text[el.dataset.i18n] : el.dataset.ar;
        monoEmoji(el);
    });

    // tooltips
    document.querySelectorAll("[data-i18n-title]").forEach(el => {
        if (el.dataset.arTitle === undefined) el.dataset.arTitle = el.title;
        el.title = lang === "en" ? EN.titles[el.dataset.i18nTitle] : el.dataset.arTitle;
    });

    // the button shows the OTHER language
    document.getElementById("lang-btn").textContent = lang === "en" ? "ع" : "EN";

    // an open window reloads in the new language
    const modal = document.getElementById("info-modal");
    if (lastModal && modal.style.display === "flex") {
        worksHistory.length = 0;
        window.openModalWithPage(lastModal.pageUrl, lastModal.title, lastModal.headerClass);
    }
}

// first-visit hint under the language button
function showLangHint() {
    let seen = false;
    try { seen = localStorage.getItem("langHintSeen") === "yes"; } catch (e) {}
    if (seen) return;

    const hint = document.getElementById("lang-hint");
    setTimeout(() => hint.classList.add("show"), 1200);
    setTimeout(hideLangHint, 9000);
}

function hideLangHint() {
    document.getElementById("lang-hint").classList.remove("show");
    try { localStorage.setItem("langHintSeen", "yes"); } catch (e) {}
}

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("lang-btn").addEventListener("click", () => {
        hideLangHint();
        setLanguage(LANG === "ar" ? "en" : "ar");
    });
    document.getElementById("lang-hint-close").addEventListener("click", hideLangHint);
});
