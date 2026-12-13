
// Select the navigation menu
const navbar = document.getElementById("navbar");

// Select the menu button
const menuToggle = document.getElementById("menu-toggle");

// Open and close the mobile menu
menuToggle.addEventListener("click", function() {

    navbar.classList.toggle("active");

    const isOpen = navbar.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Close menu after clicking a navigation link
navbar.querySelectorAll("a").forEach(function(link) {

    link.addEventListener("click", function() {
        navbar.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menuToggle.textContent = "☰";
    });

});

// Automatically update the copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();

console.log("Emmanuel Oltetia website is running!");
