/* =========================
   導覽列滾動效果
========================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
            "0 5px 20px rgba(0, 0, 0, 0.08)";

    } else {

        navbar.style.boxShadow = "none";

    }

});


/* =========================
   Scroll Reveal
========================= */

const cards = document.querySelectorAll(
    ".research-card, .project-card, .info-item"
);

const observer = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0)";

            }

        });

    },

    {
        threshold: 0.15
    }

);


cards.forEach(function (card) {

    card.style.opacity = "0";

    card.style.transform = "translateY(30px)";

    card.style.transition =
        "opacity 0.6s ease, transform 0.6s ease";

    observer.observe(card);

});


/* =========================
   導覽列目前所在區域
========================= */

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    let current = "";

    sections.forEach(function (section) {

        const sectionTop =
            section.offsetTop - 100;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });


    navLinks.forEach(function (link) {

        link.style.color = "";

        if (link.getAttribute("href") === "#" + current) {

            link.style.color = "#0077b6";

        }

    });

});


/* =========================
   中英文切換
========================= */

const langToggle = document.querySelector(".lang-toggle");

const translatable = document.querySelectorAll("[data-zh]");

translatable.forEach(function (element) {

    element.dataset.en = element.textContent.trim();

});

function setLanguage(lang) {

    translatable.forEach(function (element) {

        element.textContent = element.dataset[lang];

    });

    document.documentElement.lang = lang === "zh" ? "zh-TW" : "en";

    langToggle.textContent = lang === "zh" ? "EN" : "中文";

    langToggle.setAttribute(
        "aria-label",
        lang === "zh" ? "Switch to English" : "切換為中文"
    );

}

// 瀏覽器停用儲存功能時，切換仍可使用，只是不會記住選擇
function readLanguage() {

    try {
        return localStorage.getItem("lang");
    } catch (error) {
        return null;
    }

}

function saveLanguage(lang) {

    try {
        localStorage.setItem("lang", lang);
    } catch (error) {
        // 忽略
    }

}

langToggle.addEventListener("click", function () {

    const next =
        document.documentElement.lang === "zh-TW" ? "en" : "zh";

    setLanguage(next);

    saveLanguage(next);

});

if (readLanguage() === "zh") {

    setLanguage("zh");

}
