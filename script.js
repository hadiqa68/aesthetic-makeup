document.addEventListener("DOMContentLoaded", () => {
    // 1. Wishlist Heart Buttons (.heart) Toggle & Counter
    const heartButtons = document.querySelectorAll(".heart");
    const navWishlistIcon = document.querySelector('.nav-icons a[aria-label="Wishlist"]');
    let wishlist = [];

    heartButtons.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation(); // Product card click event ko rokne ke liye
            const product = btn.closest(".product");
            const title = product.querySelector("h3").textContent.trim();
            const price = product.querySelector(".price").textContent.trim();

            if (btn.textContent.trim() === "♡") {
                btn.textContent = "♥";
                btn.style.color = "#a17f5b";
                wishlist.push({ title, price });
            } else {
                btn.textContent = "♡";
                btn.style.color = "#28251f";
                wishlist = wishlist.filter((item) => item.title !== title);
            }
        });
    });

    if (navWishlistIcon) {
        navWishlistIcon.addEventListener("click", (e) => {
            e.preventDefault();
            if (wishlist.length === 0) {
                alert("♡ Your AURELLE wishlist is empty. Click the heart icon on any piece to save it!");
            } else {
                const items = wishlist.map((item, i) => `${i + 1}. ${item.title} (${item.price})`).join("\n");
                alert(`♥ Your Saved Wishlist (${wishlist.length} items):\n\n${items}`);
            }
        });
    }

    // 2. Search Icon (.nav-icons a[aria-label="Search"]) -> Live Filter Search Bar
    const searchIcon = document.querySelector('.nav-icons a[aria-label="Search"]');
    const collectionSection = document.getElementById("collection");
    const productsGrid = document.querySelector(".products");
    const productCards = document.querySelectorAll(".product");

    if (searchIcon && productsGrid) {
        const searchBar = document.createElement("div");
        searchBar.style.cssText = "display:none; margin-bottom:22px; text-align:right;";
        searchBar.innerHTML = `
            <input type="text" id="aurelleSearch" placeholder="Search collection (e.g., Dress, Knit, Shirt)..."
                   style="width:min(100%, 340px); padding:10px 14px; border:1px solid #c5b7a7; background:#faf9f6; font-size:12px; outline:none;">
        `;
        productsGrid.parentNode.insertBefore(searchBar, productsGrid);

        const searchInput = document.getElementById("aurelleSearch");

        searchIcon.addEventListener("click", (e) => {
            e.preventDefault();
            const isHidden = searchBar.style.display === "none";
            searchBar.style.display = isHidden ? "block" : "none";
            if (isHidden) {
                collectionSection.scrollIntoView({ behavior: "smooth" });
                searchInput.focus();
            }
        });

        searchInput.addEventListener("input", (e) => {
            const query = e.target.value.toLowerCase().trim();
            productCards.forEach((card) => {
                const name = card.querySelector("h3").textContent.toLowerCase();
                const price = card.querySelector(".price").textContent.toLowerCase();
                card.style.display = name.includes(query) || price.includes(query) ? "block" : "none";
            });
        });
    }

    // 3. Product Card (.product) Click -> Add to Shopping Bag & Bag Icon Summary
    const bagIcon = document.querySelector('.nav-icons a[aria-label="Shopping bag"]');
    let shoppingBag = [];

    productCards.forEach((card) => {
        card.style.cursor = "pointer";
        card.title = "Click to add to shopping bag";

        card.addEventListener("click", () => {
            const title = card.querySelector("h3").textContent.trim();
            const price = card.querySelector(".price").textContent.trim();

            shoppingBag.push({ title, price });
            alert(`🛍 "${title}" (${price}) has been added to your shopping bag.\nTotal items in bag: ${shoppingBag.length}`);
        });
    });

    if (bagIcon) {
        bagIcon.addEventListener("click", (e) => {
            e.preventDefault();
            if (shoppingBag.length === 0) {
                alert("🛍 Your AURELLE shopping bag is currently empty. Click on any item to add it!");
            } else {
                const list = shoppingBag.map((item, i) => `${i + 1}. ${item.title} — ${item.price}`).join("\n");
                const checkout = confirm(`🛍 Your Shopping Bag (${shoppingBag.length} items):\n\n${list}\n\nClick OK to place your order.`);
                if (checkout) {
                    alert("✨ Thank you for shopping with AURELLE! Your order has been confirmed.");
                    shoppingBag = [];
                }
            }
        });
    }

    // 4. Hero Side Numbers (01, 02, 03) Interactive Switcher
    const sideNumbers = document.querySelectorAll(".hero-side-text span");
    const heroImg = document.querySelector(".hero-image img");
    const heroTitle = document.querySelector(".hero-text h1");
    const heroSlides = [
        {
            img: "https://unsplash.com",
            title: "Modern<br>Femininity"
        },
        {
            img: "https://unsplash.com",
            title: "Timeless<br>Elegance"
        },
        {
            img: "https://unsplash.com",
            title: "Refined<br>Tailoring"
        }
    ];

    sideNumbers.forEach((span, idx) => {
        span.style.cursor = "pointer";
        span.addEventListener("click", () => {
            if (heroSlides[idx] && heroImg && heroTitle) {
                heroImg.src = heroSlides[idx].img;
                heroTitle.innerHTML = heroSlides[idx].title;
                sideNumbers.forEach((s) => (s.style.opacity = "0.5"));
                span.style.opacity = "1";
                span.style.fontWeight = "bold";
            }
        });
    });

    // 5. Newsletter Form (.newsletter-form) Submission
    const newsletterForm = document.querySelector(".newsletter-form");
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            if (emailInput && emailInput.value.trim()) {
                alert(`✨ Welcome to the world of AURELLE! (${emailInput.value.trim()}) has been subscribed.`);
                newsletterForm.reset();
            }
        });
    }
});
