// ==========================================
// 1. SPRÁVA VYSOUVACÍHO MENU (DRAWER)
// ==========================================
const menuTrigger = document.getElementById("menu-trigger");
const closeDrawerBtn = document.getElementById("close-drawer");
const systemDrawer = document.getElementById("system-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");

function openDrawer() {
    systemDrawer?.classList.add("open");
    drawerBackdrop?.classList.add("active");
    menuTrigger?.classList.add("active");
}

function closeDrawer() {
    systemDrawer?.classList.remove("open");
    drawerBackdrop?.classList.remove("active");
    menuTrigger?.classList.remove("active");
}

menuTrigger?.addEventListener("click", openDrawer);
closeDrawerBtn?.addEventListener("click", closeDrawer);
drawerBackdrop?.addEventListener("click", closeDrawer);

// Zavření klávesou ESC
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
});

// ==========================================
// 2. SPRÁVA TÉMATU (DARK / LIGHT)
// ==========================================
const themeGroups = document.querySelectorAll("#theme-toggle");

// Vstříknutí CSS pravidla pro automatické přebarvení oranžových SVG na modrou ve světlém režimu
if (!document.getElementById("auto-blue-svg-style")) {
    const style = document.createElement("style");
    style.id = "auto-blue-svg-style";
    style.textContent = `
        body.light-theme img.auto-blue-svg {
            filter: hue-rotate(185deg) saturate(1.35) brightness(0.92);
        }
    `;
    document.head.appendChild(style);
}

const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (savedTheme === "light" || (!savedTheme && !prefersDark)) {
    enableLightTheme();
} else {
    disableLightTheme();
}

themeGroups.forEach(group => {
    group.querySelectorAll(".toggle-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const theme = btn.dataset.theme;
            if (theme === "light") {
                enableLightTheme();
            } else {
                disableLightTheme();
            }
        });
    });
});

function enableLightTheme() {
    document.body.classList.add("light-theme");
    localStorage.setItem("theme", "light");

    document.querySelectorAll("#theme-toggle .toggle-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.theme === "light");
    });

    updateImages(true);
}

function disableLightTheme() {
    document.body.classList.remove("light-theme");
    localStorage.setItem("theme", "dark");

    document.querySelectorAll("#theme-toggle .toggle-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.theme === "dark");
    });

    updateImages(false);
}

// Funkce pro výměnu sady obrázků (úvodní stránka i hlavičky projektů)
function updateImages(isLight) {
    document.querySelectorAll(".image, .image_grid, .header-illustration img").forEach(img => {
        const currentSrc = img.getAttribute("src");
        if (!currentSrc || !currentSrc.endsWith(".svg")) return;

        if (!img.dataset.baseSvg) {
            img.dataset.baseSvg = currentSrc.replace("_svetly.svg", ".svg");
        }

        const baseSrc = img.dataset.baseSvg;

        if (isLight) {
            const lightSrc = baseSrc.replace(".svg", "_svetly.svg");
            const tester = new Image();
            tester.onload = () => {
                img.classList.remove("auto-blue-svg");
                img.setAttribute("src", lightSrc);
            };
            tester.onerror = () => {
                img.setAttribute("src", baseSrc);
                img.classList.add("auto-blue-svg");
            };
            tester.src = lightSrc;
        } else {
            img.classList.remove("auto-blue-svg");
            img.setAttribute("src", baseSrc);
        }
    });

    document.querySelectorAll(".hero-bg").forEach(bg => {
        const style = bg.style.backgroundImage;
        if (!style) return;

        if (isLight) {
            if (!style.includes("_svetly.svg")) {
                bg.style.backgroundImage = style.replace(".svg", "_svetly.svg");
            }
        } else {
            bg.style.backgroundImage = style.replace("_svetly.svg", ".svg");
        }
    });
}

// ==========================================
// 3. SYSTEM READY LOGIKA
// ==========================================
const projectGrid = document.getElementById("project-grid");
if (projectGrid?.querySelectorAll(".card").length > 0) {
    document.body.classList.add("system-ready");
}