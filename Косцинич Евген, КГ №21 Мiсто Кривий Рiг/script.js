document.addEventListener("DOMContentLoaded", () => {
    const images = [
        "images/maki_mak_tsvetok_128095_1920x1080.jpg",
        "images/kalina_iagody_kapli_1021451_1920x1080.jpg",
        "images/podsolnechnik-pole-s-goroy.jpg"
    ];

    let index = 0;
    const slide = document.getElementById("main-slide");

    window.changeSlide = direction => {
        if (!slide) return;
        index = (index + direction + images.length) % images.length;
        slide.style.opacity = "0";
        setTimeout(() => {
            slide.src = images[index];
            slide.style.opacity = "1";
        }, 300);
    };

    const colorInput = document.getElementById("flowerColor");
    const petals = document.querySelectorAll(".p");

    if (colorInput) {
        colorInput.addEventListener("input", e => {
            petals.forEach(p => {
                p.style.background = e.target.value;
                p.style.boxShadow = `0 0 20px ${e.target.value}`;
            });
        });
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.style.opacity = "1";
                e.target.style.transform = "translateY(0)";
            }
        });
    });

    document.querySelectorAll(".flower-card").forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";
        card.style.transition = "0.8s";
        observer.observe(card);
    });
});

document.addEventListener("DOMContentLoaded", () => {

    const flowerImages = {
        sunflower: "images/podsolnechnik-pole-s-goroy.jpg",
        poppy: "images/maki_mak_tsvetok_128095_1920x1080.jpg",
        kalyna: "images/kalina_iagody_kapli_1021451_1920x1080.jpg"
    };

    document.querySelectorAll(".flower-card").forEach(card => {
        const type = card.dataset.flower;
        const box = card.querySelector(".flower-image");

        if (flowerImages[type]) {
            const img = document.createElement("img");
            img.src = flowerImages[type];
            img.alt = type;
            box.appendChild(img);
        }

        setTimeout(() => {
            card.classList.add("show");
        }, 200);
    });

});
