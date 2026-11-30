
// ========================================
// RETRIEVE HTML ELEMENTS
// ========================================

const filterButtons =
    document.querySelectorAll(".filter-btn");

const giftCards =
    document.querySelectorAll(".gift-card");

const giftCounter =
    document.getElementById("gift-counter");


// ========================================
// CATEGORY FILTERING FUNCTION
// ========================================

function filterGifts(selectedCategory) {

    let visibleGifts = 0;

    giftCards.forEach(card => {

        const giftCategory = card.dataset.category;

        if (
            selectedCategory === "all" ||
            giftCategory === selectedCategory
        ) {

            card.classList.remove("hidden");

            visibleGifts++;

        } else {

            card.classList.add("hidden");

        }

    });

    updateGiftCounter(visibleGifts);

}


// ========================================
// PRODUCT COUNTER FUNCTION
// ========================================

function updateGiftCounter(amount) {

    const label = amount === 1 ? "gift" : "gifts";

    giftCounter.textContent =
        `${amount} ${label} displayed`;

}


// ========================================
// CATEGORY BUTTON EVENT LISTENERS
// ========================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active styling from all buttons

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

            btn.setAttribute("aria-pressed", "false");

        });


        // Highlight selected button

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");


        // Retrieve selected category

        const selectedCategory =
            button.dataset.filter;


        // Filter product gallery

        filterGifts(selectedCategory);

    });

});


// ========================================
// INITIAL PAGE LOAD
// ========================================

filterGifts("all");
