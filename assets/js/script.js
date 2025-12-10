/* ================================
   Smooth Scroll for Nav Links
================================ */
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function (event) {
        event.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));
        const offset = target.offsetTop - 70;

        window.scrollTo({
            top: offset,
            behavior: 'smooth'
        });
    });
});


/* ================================
      MENU CATEGORY FILTER
================================ */

const filterButtons = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".menu-item");

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {

        // Remove active class from all
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");

        menuItems.forEach(item => {
            if (filter === "all" || item.classList.contains(filter)) {
                item.style.display = "block";
                item.style.opacity = "1";
            } else {
                item.style.display = "none";
                item.style.opacity = "0";
            }
        });
    });
});
/* ================================
      MENU SEARCH FUNCTION
================================ */

const searchInput = document.getElementById("menuSearch");

searchInput.addEventListener("keyup", () => {
    const query = searchInput.value.toLowerCase();

    menuItems.forEach(item => {
        const text = item.innerText.toLowerCase();

        if (text.includes(query)) {
            item.style.display = "block";
            item.style.opacity = "1";
        } else {
            item.style.display = "none";
            item.style.opacity = "0";
        }
    });
});


/* =============================
   TODAY'S SPECIAL CAROUSEL
============================= */
const specialCarousel = document.querySelector('.special-carousel');
const leftBtn = document.querySelector('.left-btn');
const rightBtn = document.querySelector('.right-btn');

leftBtn.addEventListener("click", () => {
    specialCarousel.scrollBy({ left: -200, behavior: "smooth" });
});

rightBtn.addEventListener("click", () => {
    specialCarousel.scrollBy({ left: 200, behavior: "smooth" });
});


/* =============================
      DARK MODE
============================= */
const toggleBtn = document.getElementById("darkModeToggle");
const body = document.body;

// Load saved mode
if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-mode");
    toggleBtn.textContent = "☀️";
}

toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
        toggleBtn.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        toggleBtn.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }
});

/* ===============================
      DISH POPUP MODAL SCRIPT
================================ */

// Select modal components
const dishModal = document.getElementById("dishModal");
const dishImage = document.getElementById("dishImage");
const dishName = document.getElementById("dishName");
const dishDescription = document.getElementById("dishDescription");
const dishPrice = document.getElementById("dishPrice");
const dishClose = document.getElementById("dishClose");

// Select all menu cards
const dishCards = document.querySelectorAll(".menu-card");

// Add click event to each dish card
dishCards.forEach(card => {
    card.addEventListener("click", () => {
        
        const imgSrc = card.querySelector("img").src;
        const name = card.querySelector(".card-title").innerText;
        const desc = card.querySelector("p").innerText;
        const price = card.querySelector(".price").innerText;

        // Fill modal content
        dishImage.src = imgSrc;
        dishName.innerText = name;
        dishDescription.innerText = desc;
        dishPrice.innerText = price;

        // Show modal
        dishModal.style.display = "flex";
    });
});

// Close modal
dishClose.addEventListener("click", () => {
    dishModal.style.display = "none";
});

// Close when clicking outside
window.addEventListener("click", (e) => {
    if (e.target === dishModal) {
        dishModal.style.display = "none";
    }
});



/* ================================
   Bootstrap Hero Slider
   (NO extra JS needed – Bootstrap handles it)
================================ */

console.log("Bootstrap Hero Slider Loaded Successfully!");
