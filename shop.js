
fetch("./data/shop.json")
  .then(response => response.json())
  .then(data => {
    console.log(data)
    console.log(data.map(abc => abc.title + abc.price))
    console.log(data.map(abc => abc.title + abc.price).join())
    console.log(data.map(abc => abc.title + abc.price).join(""))
    document.querySelector("#node_for_insert").innerHTML = data
      .map(product => `
        <li>
          <img src="${product.img}" alt="${product.title}">
          <h6 class="color">${product.title}</h6>
          <p class="margin_01rem">${product.description}. Цена ${product.price} р.</p>
          <input type="hidden" name="vendor_code" value="${product.vendor_code}">
          <p class="margin_01rem">Купить <input type="number" name="amount" value="0" min="0"></p>
        </li>
      `)
    .join("");
  })
  .catch(error => console.error("Не удалось загрузить каталог товаров:", error));