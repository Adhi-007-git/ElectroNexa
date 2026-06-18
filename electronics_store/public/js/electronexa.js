document.addEventListener("DOMContentLoaded", function () {
    console.log("ElectroNexa JS Loaded");

    const cards = document.querySelectorAll(".card, .en-card");

    cards.forEach(card => {
        card.addEventListener("mouseenter", function () {
            card.style.transform = "translateY(-6px)";
            card.style.transition = "0.3s";
        });

        card.addEventListener("mouseleave", function () {
            card.style.transform = "translateY(0)";
        });
    });
});