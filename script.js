const products = [
  { name: "Laptop", price: 55000, rating: 4.5, category: "Electronics" },
  { name: "Mobile", price: 30000, rating: 4.3, category: "Electronics" },
  { name: "Headphones", price: 2000, rating: 4.1, category: "Electronics" },
  { name: "Smart Watch", price: 5000, rating: 4.0, category: "Electronics" },
  { name: "Camera", price: 45000, rating: 4.6, category: "Electronics" },

  { name: "T-Shirt", price: 800, rating: 4.0, category: "Clothing" },
  { name: "Jeans", price: 1500, rating: 4.2, category: "Clothing" },
  { name: "Jacket", price: 3000, rating: 4.4, category: "Clothing" },
  { name: "Shoes", price: 2500, rating: 4.3, category: "Clothing" },
  { name: "Cap", price: 400, rating: 3.9, category: "Clothing" },

  { name: "Novel", price: 500, rating: 4.5, category: "Books" },
  { name: "Textbook", price: 1200, rating: 4.1, category: "Books" },
  { name: "Comics", price: 300, rating: 4.0, category: "Books" },
  { name: "Biography", price: 700, rating: 4.4, category: "Books" },
  { name: "Magazine", price: 200, rating: 3.8, category: "Books" },

  { name: "Chair", price: 2500, rating: 4.2, category: "Home" },
  { name: "Table", price: 4000, rating: 4.3, category: "Home" },
  { name: "Lamp", price: 1200, rating: 4.1, category: "Home" },
  { name: "Curtains", price: 1500, rating: 4.0, category: "Home" },
  { name: "Wall Clock", price: 900, rating: 3.9, category: "Home" }
]

let filteredProducts = [...products]

function displayProducts(list) {
  const container = document.getElementById("productList")
  container.innerHTML = ""

  list.forEach(p => {
    const div = document.createElement("div")
    div.className = "product"
    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>Price: ₹${p.price}</p>
      <p>Rating: ${p.rating}</p>
      <p>Category: ${p.category}</p>
    `
    container.appendChild(div)
  })
}

function applySort() {
  const value = document.getElementById("sort").value

  if (value === "price-asc") filteredProducts.sort((a,b) => a.price - b.price)
  if (value === "price-desc") filteredProducts.sort((a,b) => b.price - a.price)
  if (value === "name-asc") filteredProducts.sort((a,b) => a.name.localeCompare(b.name))
  if (value === "name-desc") filteredProducts.sort((a,b) => b.name.localeCompare(a.name))
  if (value === "rating-asc") filteredProducts.sort((a,b) => a.rating - b.rating)
  if (value === "rating-desc") filteredProducts.sort((a,b) => b.rating - a.rating)

  displayProducts(filteredProducts)
}

function applyFilter() {
  const category = document.getElementById("filter").value

  if (category === "all") {
    filteredProducts = [...products]
  } else {
    filteredProducts = products.filter(p => p.category === category)
  }

  displayProducts(filteredProducts)
}

displayProducts(filteredProducts)
