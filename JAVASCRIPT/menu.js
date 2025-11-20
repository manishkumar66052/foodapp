// =============================
// Menu Page Dynamic Rendering
// =============================

const menuData = [
  { name: "Cheese Pizza", category: "pizza", price: 10.99, img: "https://images.unsplash.com/photo-1591722937570-370bf646acc7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870" },
  { name: "Veggie Delight Pizza", category: "pizza", price: 12.5, img: "https://images.unsplash.com/photo-1681567604770-0dc826c870ae?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8VmVnZ2llJTIwRGVsaWdodCUyMFBpenphfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500" },
  { name: "BBQ Burger", category: "burger", price: 8.99, img: "https://plus.unsplash.com/premium_photo-1675252369719-dd52bc69c3df?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8QkJRJTIwQnVyZ2VyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500" },
  { name: "Spicy Chicken Burger", category: "burger", price: 9.49, img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8U3BpY3klMjBDaGlja2VuJTIwQnVyZ2VyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500" },
  { name: "Italian Pasta", category: "pasta", price: 9.99, img: "https://images.unsplash.com/photo-1662197480393-2a82030b7b83?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8SXRhbGlhbiUyMFBhc3RhfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500" },
  { name: "White Sauce Pasta", category: "pasta", price: 10.25, img: "https://media.istockphoto.com/id/469868673/photo/tortellini-in-alfredo-sauce.jpg?s=1024x1024&w=is&k=20&c=o1_JX9uEy867mXNqBYnJWf2S4T5LkYBBbJNf6gXXDpk=" },
  { name: "Cold Coffee", category: "drinks", price: 4.5, img: "https://www.milkmaid.in/sites/default/files/2024-05/Cold-Coffee-335x300.jpg" },
  { name: "Orange Juice", category: "drinks", price: 3.75, img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8T3JhbmdlJTIwSnVpY2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500" },
];

const menuContainer = document.getElementById("menuItems");
const searchInput = document.getElementById("searchInput");
const filterBtns = document.querySelectorAll(".filter-btn");

function displayMenu(items) {
  if (!menuContainer) return;
  menuContainer.innerHTML = "";
  items.forEach((food) => {
    menuContainer.innerHTML += `
      <div class="col-md-3 col-sm-6">
        <div class="card text-center h-100">
          <img src="${food.img}" class="card-img-top" alt="${food.name}">
          <div class="card-body">
            <h5 class="card-title">${food.name}</h5>
            <p class="text-warning fw-bold">$${food.price}</p>
            <button class="btn btn-warning btn-sm add-to-cart" data-name="${food.name}" data-price="${food.price}">
              <i class="fa-solid fa-cart-plus"></i> Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;
  });
}

// Initial load
displayMenu(menuData);

// Search filter
if (searchInput) {
  searchInput.addEventListener("keyup", (e) => {
    const searchText = e.target.value.toLowerCase();
    const filtered = menuData.filter(item => item.name.toLowerCase().includes(searchText));
    displayMenu(filtered);
  });
}

// Category filter
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");

    const category = btn.dataset.category;
    if (category === "all") {
      displayMenu(menuData);
    } else {
      const filtered = menuData.filter(item => item.category === category);
      displayMenu(filtered);
    }
  });
});
