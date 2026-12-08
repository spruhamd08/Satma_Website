/* The mobile menu and product photo controls are below. */

document.addEventListener("DOMContentLoaded", function () {
    const menuButton = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (menuButton !== null && navMenu !== null) {
        menuButton.addEventListener("click", function () {
            navMenu.classList.toggle("menu-open");

            if (navMenu.classList.contains("menu-open")) {
                menuButton.innerText = "Close menu";
                menuButton.setAttribute("aria-expanded", "true");
            } else {
                menuButton.innerText = "Open menu";
                menuButton.setAttribute("aria-expanded", "false");
            }
        });

        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("menu-open");
                menuButton.innerText = "Open menu";
                menuButton.setAttribute("aria-expanded", "false");
            });
        });
    }

    const productImage = document.getElementById("product-image");
    const photoCaption = document.getElementById("photo-caption");
    const previousButton = document.getElementById("previous-photo");
    const nextButton = document.getElementById("next-photo");

    if (productImage !== null && photoCaption !== null && previousButton !== null && nextButton !== null) {
        const productPhotos = [
            {
                src: "images/satma-inhaler-closeup.png",
                alt: "Close view of the Satma herbal inhaler tin among leaves"
            },
            {
                src: "images/satma-inhaler-plants.png",
                alt: "Satma herbal inhaler resting among green leaves"
            }
        ];
        let photoIndex = 0;

        function showProductPhoto() {
            productImage.setAttribute("src", productPhotos[photoIndex].src);
            productImage.setAttribute("alt", productPhotos[photoIndex].alt);
            photoCaption.innerText = `Product photo ${photoIndex + 1} of ${productPhotos.length}`;
        }

        previousButton.addEventListener("click", function () {
            photoIndex = (photoIndex - 1 + productPhotos.length) % productPhotos.length;
            showProductPhoto();
        });

        nextButton.addEventListener("click", function () {
            photoIndex = (photoIndex + 1) % productPhotos.length;
            showProductPhoto();
        });
    }
});
