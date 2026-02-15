const URL = "./data.json";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

fetch(URL)
  .then((res) => res.json())
  .then((data) => {
    const product = data.find((item) => item.slug === id);

    if (!product) return;

    document.querySelector(".product-title").textContent = product.name;
    document.querySelector(".product-body").textContent = product.description;
    document.querySelector(".product-price").textContent = "$ " + product.price;
    document.querySelector(".overline").textContent = product.new;
    const productImg = document.querySelector(".product-image-container");
    document.querySelector(".product-feature-body").textContent =
      product.features;
    productImg.innerHTML = `
  <img style="width: 450px" src="${product.image.desktop}" alt="${product.name}">
`;
  });
