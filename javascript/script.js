// ========== Product Data ==========
const products = [
    {id:1,name:"Men's Jacket",category:"men",price:79.99,img:"../images/men1.webp"},
    {id:2,name:"Men's Shirt",category:"men",price:49.99,img:"../images/men2.webp"},
    {id:3,name:"Men's Jeans",category:"men",price:59.99,img:"../images/men3.webp"},
    {id:4,name:"Women's Dress",category:"women",price:89.99,img:"../images/wom1.webp"},
    {id:5,name:"Women's Top",category:"women",price:39.99,img:"../images/wom2.webp"},
    {id:6,name:"Women's Skirt",category:"women",price:69.99,img:"../images/wom3.webp"},
];

// ========== DOM Elements ==========
const menContainer = document.querySelector(".menCard");
const womenContainer = document.querySelector(".WomenCard");
const searchInput = document.querySelector(".searchBar input");
const cartIcon = document.querySelector(".fa-bag-shopping");

// Cart
let cart = [];

// ========== Render Products ==========
function renderProducts() {
    menContainer.innerHTML = "";
    womenContainer.innerHTML = "";

    products.forEach((prod) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="${prod.img}" alt="${prod.name}">
            <p>${prod.name}</p>
            <p>$${prod.price}</p>
            <button>Add to Cart</button>
        `;
        // Add to respective container
        if(prod.category === "men") menContainer.appendChild(card);
        else womenContainer.appendChild(card);

        // Add to Cart functionality
        const btn = card.querySelector("button");
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            addToCart(prod);
        });

        // Click card to open in new tab (placeholder)
        card.addEventListener("click", () => {
            window.open(`https://example.com/product-${prod.id}`, "_blank");
        });
    });
}

// ========== Add to Cart ==========
function addToCart(product) {
    cart.push(product);
    alert(`${product.name} added to cart!`);
    updateCartCount();
}

// ========== Update Cart Count ==========
function updateCartCount() {
    const countBadge = document.querySelector(".cart-count");
    if(!countBadge){
        const span = document.createElement("span");
        span.className = "cart-count";
        span.style.position = "absolute";
        span.style.top = "5px";
        span.style.right = "5px";
        span.style.background = "red";
        span.style.color = "white";
        span.style.borderRadius = "50%";
        span.style.width = "18px";
        span.style.height = "18px";
        span.style.display = "flex";
        span.style.justifyContent = "center";
        span.style.alignItems = "center";
        span.style.fontSize = "12px";
        cartIcon.parentElement.appendChild(span);
    }
    document.querySelector(".cart-count").innerText = cart.length;
}

// ========== Search Functionality ==========
searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(query));
    menContainer.innerHTML = "";
    womenContainer.innerHTML = "";
    filtered.forEach((prod) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="${prod.img}" alt="${prod.name}">
            <p>${prod.name}</p>
            <p>$${prod.price}</p>
            <button>Add to Cart</button>
        `;
        if(prod.category === "men") menContainer.appendChild(card);
        else womenContainer.appendChild(card);

        const btn = card.querySelector("button");
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            addToCart(prod);
        });

        card.addEventListener("click", () => {
            window.open(`https://example.com/product-${prod.id}`, "_blank");
        });
    });
});

// ========== Slider Functionality ==========
let slideIndex = 0;
const slides = document.querySelectorAll(".slideCard");

function showSlides() {
    slides.forEach((slide, i) => {
        slide.style.opacity = "0";
        slide.style.zIndex = "0";
    });
    slideIndex++;
    if(slideIndex > slides.length) slideIndex = 1;
    slides[slideIndex-1].style.opacity = "1";
    slides[slideIndex-1].style.zIndex = "1";
}

showSlides();
setInterval(showSlides, 4000);

// ========== Blog Cards Click ==========
const blogCards = document.querySelectorAll(".blogCard, .blogCard1");
blogCards.forEach(blog => {
    const link = blog.querySelector("a");
    blog.addEventListener("click", () => {
        window.open(link.href, "_blank");
    });
});

// ========== Navbar Links Smooth Scroll ==========
const navLinks = document.querySelectorAll("nav ul li a");
navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.getAttribute("href").substring(1);
        const targetSection = document.getElementById(targetId);
        window.scrollTo({
            top: targetSection.offsetTop - 70,
            behavior: "smooth"
        });
    });
});

// ========== Initial Render ==========
renderProducts();
updateCartCount();
