const products = [
  { id: "fc-1888", name: "flux capacitor", averagerating: 4.5 },
  { id: "fc-2050", name: "power laces", averagerating: 4.7 },
  { id: "fs-1987", name: "time circuits", averagerating: 3.5 },
  { id: "ac-2000", name: "low voltage reactor", averagerating: 3.9 },
  { id: "jj-1969", name: "warp equalizer", averagerating: 5.0 }
];

const productSelect = document.querySelector("#product");
if (productSelect) {
  products.forEach(product => {
    const option = document.createElement("option");
    option.value = product.id;
    option.textContent = product.name;
    productSelect.appendChild(option);
  });
}

// The confirmation page counts valid submitted reviews.
const counter = document.querySelector("#review-count");
if (counter) {
  const params = new URLSearchParams(window.location.search);
  const valid = products.some(product => product.id === params.get("product"))
    && ["1", "2", "3", "4", "5"].includes(params.get("rating"))
    && /^\d{4}-\d{2}-\d{2}$/.test(params.get("installation") || "");
  let count = Number(localStorage.getItem("reviewCount")) || 0;
  if (valid) {
    count += 1;
    localStorage.setItem("reviewCount", String(count));
  } else {
    document.querySelector("#confirmation-title").textContent = "No review submitted";
    document.querySelector("#confirmation-message").textContent = "Please complete the product review form.";
  }
  counter.textContent = count;
}

document.querySelector("#currentyear").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = "Last Modification: " + document.lastModified;
