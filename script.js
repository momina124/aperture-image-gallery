const galleryGrid = document.getElementById("galleryGrid");

const searchInput = document.getElementById("searchInput");

const imageCount = document.getElementById("imageCount");

const totalImages = document.getElementById("totalImages");

const favoriteCount = document.getElementById("favoriteCount");

const noResults = document.getElementById("noResults");

const filters = document.querySelectorAll(".filter");

const themeBtn = document.getElementById("themeBtn");

const imageUpload = document.getElementById("imageUpload");


// ==================================================
// VARIABLES
// ==================================================

let currentCategory = "all";

let currentImages = [];

let currentIndex = 0;


// ==================================================
// FAVORITES
// ==================================================

let favorites =
    JSON.parse(localStorage.getItem("apertureFavorites")) || [];


// ==================================================
// GET ALL IMAGES
// ==================================================

function getItems() {

    return Array.from(
        document.querySelectorAll(".gallery-item")
    );

}


// ==================================================
// UPDATE COUNTERS
// ==================================================

function updateCounters() {

    const items = getItems();

    totalImages.textContent = items.length;

    favoriteCount.textContent = favorites.length;

}


// ==================================================
// APPLY FAVORITE STATE
// ==================================================

function applyFavorites() {

    const items = getItems();

    items.forEach(item => {

        const title = item.dataset.title;

        const button =
            item.querySelector(".like-btn");

        if (favorites.includes(title)) {

            button.classList.add("liked");

            button.textContent = "♥";

        } else {

            button.classList.remove("liked");

            button.textContent = "♡";

        }

    });

}


// ==================================================
// FILTER + SEARCH
// ==================================================

function updateGallery() {

    const items = getItems();

    const search =
        searchInput.value.toLowerCase().trim();

    let visible = 0;

    currentImages = [];


    items.forEach(item => {

        const category =
            item.dataset.category;

        const title =
            item.dataset.title.toLowerCase();


        let categoryMatch = true;


        if (currentCategory === "favorites") {

            categoryMatch =
                favorites.includes(
                    item.dataset.title
                );

        }

        else if (currentCategory !== "all") {

            categoryMatch =
                category === currentCategory;

        }


        const searchMatch =
            title.includes(search);


        if (categoryMatch && searchMatch) {

            item.style.display = "inline-block";

            visible++;

            currentImages.push(item);

        }

        else {

            item.style.display = "none";

        }

    });


    imageCount.textContent = visible;


    if (visible === 0) {

        noResults.style.display = "block";

    }

    else {

        noResults.style.display = "none";

    }

}


// ==================================================
// FILTER BUTTONS
// ==================================================

filters.forEach(button => {

    button.addEventListener(
        "click",
        function () {

            filters.forEach(btn => {

                btn.classList.remove("active");

            });


            this.classList.add("active");


            currentCategory =
                this.dataset.category;


            updateGallery();

        }
    );

});


// ==================================================
// SEARCH
// ==================================================

searchInput.addEventListener(
    "input",
    updateGallery
);


// ==================================================
// LIKE BUTTON
// ==================================================

document.addEventListener(
    "click",
    function (event) {

        const button =
            event.target.closest(".like-btn");


        if (!button) return;


        event.stopPropagation();


        const item =
            button.closest(".gallery-item");


        const title =
            item.dataset.title;


        if (favorites.includes(title)) {

            favorites =
                favorites.filter(
                    name => name !== title
                );

        }

        else {

            favorites.push(title);

        }


        localStorage.setItem(
            "apertureFavorites",
            JSON.stringify(favorites)
        );


        applyFavorites();

        updateCounters();

        updateGallery();

    }
);


// ==================================================
// LIGHTBOX
// ==================================================

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const lightboxTitle =
    document.getElementById("lightboxTitle");

const lightboxCategory =
    document.getElementById("lightboxCategory");

const closeLightbox =
    document.getElementById("closeLightbox");

const previousBtn =
    document.getElementById("previousBtn");

const nextBtn =
    document.getElementById("nextBtn");

const downloadBtn =
    document.getElementById("downloadBtn");


// ==================================================
// OPEN LIGHTBOX
// ==================================================

function openLightbox(index) {

    if (currentImages.length === 0) return;


    currentIndex = index;


    const item =
        currentImages[currentIndex];


    const image =
        item.querySelector("img");


    lightboxImage.src =
        image.src;


    lightboxImage.alt =
        item.dataset.title;


    lightboxTitle.textContent =
        item.dataset.title;


    lightboxCategory.textContent =
        item.dataset.category;


    lightbox.classList.add("show");

}


// ==================================================
// VIEW IMAGE BUTTON
// ==================================================

document.addEventListener(
    "click",
    function (event) {

        const viewButton =
            event.target.closest(".view-btn");


        if (!viewButton) return;


        event.stopPropagation();


        const item =
            viewButton.closest(".gallery-item");


        currentImages =
            getItems().filter(
                image =>
                    image.style.display !== "none"
            );


        const index =
            currentImages.indexOf(item);


        openLightbox(index);

    }
);


// ==================================================
// IMAGE CLICK
// ==================================================

document.addEventListener(
    "click",
    function (event) {

        const item =
            event.target.closest(".gallery-item");


        if (!item) return;


        if (
            event.target.closest(".like-btn") ||
            event.target.closest(".view-btn")
        ) {
            return;
        }


        currentImages =
            getItems().filter(
                image =>
                    image.style.display !== "none"
            );


        const index =
            currentImages.indexOf(item);


        openLightbox(index);

    }
);


// ==================================================
// NEXT IMAGE
// ==================================================

function nextImage() {

    if (currentImages.length === 0) return;


    currentIndex++;

    if (
        currentIndex >=
        currentImages.length
    ) {

        currentIndex = 0;

    }


    openLightbox(currentIndex);

}


nextBtn.addEventListener(
    "click",
    nextImage
);


// ==================================================
// PREVIOUS IMAGE
// ==================================================

function previousImage() {

    if (currentImages.length === 0) return;


    currentIndex--;

    if (currentIndex < 0) {

        currentIndex =
            currentImages.length - 1;

    }


    openLightbox(currentIndex);

}


previousBtn.addEventListener(
    "click",
    previousImage
);


// ==================================================
// CLOSE LIGHTBOX
// ==================================================

closeLightbox.addEventListener(
    "click",
    function () {

        lightbox.classList.remove("show");

    }
);


lightbox.addEventListener(
    "click",
    function (event) {

        if (
            event.target === lightbox
        ) {

            lightbox.classList.remove(
                "show"
            );

        }

    }
);


// ==================================================
// KEYBOARD CONTROLS
// ==================================================

document.addEventListener(
    "keydown",
    function (event) {

        if (
            !lightbox.classList.contains(
                "show"
            )
        ) {
            return;
        }


        if (event.key === "Escape") {

            lightbox.classList.remove(
                "show"
            );

        }


        if (event.key === "ArrowRight") {

            nextImage();

        }


        if (event.key === "ArrowLeft") {

            previousImage();

        }

    }
);


// ==================================================
// DOWNLOAD IMAGE
// ==================================================

downloadBtn.addEventListener(
    "click",
    function () {

        const link =
            document.createElement("a");


        link.href =
            lightboxImage.src;


        link.download =
            lightboxTitle.textContent
            + ".jpg";


        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);

    }
);


// ==================================================
// IMAGE UPLOAD
// ==================================================

imageUpload.addEventListener(
    "change",
    function () {

        const file =
            this.files[0];


        if (!file) return;


        if (!file.type.startsWith("image/")) {

            alert("Please select an image.");

            return;

        }


        const reader =
            new FileReader();


        reader.onload =
            function (event) {

                const imageURL =
                    event.target.result;


                const title =
                    file.name
                    .replace(/\.[^/.]+$/, "");


                const article =
                    document.createElement("article");


                article.className =
                    "gallery-item";


                article.dataset.category =
                    "abstract";


                article.dataset.title =
                    title;


                article.innerHTML = `

                    <img
                        src="${imageURL}"
                        alt="${title}"
                    >

                    <div class="image-overlay">

                        <div>

                            <span>Uploaded</span>

                            <h3>${title}</h3>

                        </div>

                        <div class="image-actions">

                            <button
                                class="like-btn">
                                ♡
                            </button>

                            <button
                                class="view-btn">
                                ↗
                            </button>

                        </div>

                    </div>

                `;


                galleryGrid.prepend(article);


                applyFavorites();

                updateCounters();

                updateGallery();


                alert(
                    "Image uploaded successfully!"
                );

            };


        reader.readAsDataURL(file);


        this.value = "";

    }
);


// ==================================================
// DARK MODE
// ==================================================

themeBtn.addEventListener(
    "click",
    function () {

        document.body.classList.toggle(
            "dark"
        );


        const dark =
            document.body.classList.contains(
                "dark"
            );


        themeBtn.textContent =
            dark ? "☀" : "☾";


        localStorage.setItem(
            "apertureDarkMode",
            dark
        );

    }
);


// ==================================================
// LOAD DARK MODE
// ==================================================

const savedTheme =
    localStorage.getItem(
        "apertureDarkMode"
    );


if (savedTheme === "true") {

    document.body.classList.add("dark");

    themeBtn.textContent = "☀";

}


// ==================================================
// INITIALIZE
// ==================================================

applyFavorites();

updateCounters();

updateGallery();