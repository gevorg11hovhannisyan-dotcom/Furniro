function openMenu() {
    let menu = document.getElementById("menu");
    menu.style.display = "flex";
    menu.style.transform = "scale(1)";
    menu.style.opacity = "1";
}

function closeMenu() {
    if (window.innerWidth > 900) return;
    let menu = document.getElementById("menu");
    menu.style.transform = "";
    menu.style.opacity = "";
    menu.style.display = "";
}