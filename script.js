const products = [
  {
    id: 1,
    name: "Real Madrid Home Kit",
    price: 7999,
    image: "https://assets.adidas.com/images/w_1880,f_auto,q_auto/13dbf7d36ea04e96a7b1afc200ba9b48_9366/IA9977_03_laydown.jpg",
    type: "club"
  },
  {
    id: 2,
    name: "Real Madrid Away Kit",
    price: 7499,
    image: "https://www.bestbuysoccer.com/cdn/shop/files/adidas-youth-real-madrid-away-jersey-2425-6215553.jpg?v=1752534294",
    type: "club"
  },
  {
    id: 3,
    name: "FC Barcelona Home Kit",
    price: 7899,
    image: "https://tse3.mm.bing.net/th/id/OIP.0c-Bi9Q_81qLW_NzFDMRhgHaI4?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    type: "club"
  },
  {
    id: 4,
    name: "FC Barcelona Away Kit",
    price: 7699,
    image: "https://tse3.mm.bing.net/th/id/OIP.KUB0jNiBzr5OZctF3mlIdgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    type: "club"
  },
  {
    id: 5,
    name: "Chelsea Home Kit",
    price: 7299,
    image: "https://tse3.mm.bing.net/th/id/OIP.4ljkkjayprzecXi6j6N2HAHaHO?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    type: "club"
  },
  {
    id: 6,
    name: "Chelsea Away Kit",
    price: 7099,
    image: "https://tse4.mm.bing.net/th/id/OIP.eYIRjKU_Bdl5BBdX7-HO3gHaIq?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    type: "club"
  },
  {
    id: 7,
    name: "Liverpool Home Kit",
    price: 7599,
    image: "https://tse2.mm.bing.net/th/id/OIP.M67cw0yL3K_macjp_0FCuwHaJI?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    type: "club"
  },
  {
    id: 8,
    name: "Liverpool Away Kit",
    price: 7399,
    image: "https://tse4.mm.bing.net/th/id/OIP.6hjKl3kZoRlWLhoGnCkBPwHaIq?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    type: "club"
  },
  {
    id: 9,
    name: "Portugal Home Jersey",
    price: 8299,
    image: "https://tse1.mm.bing.net/th/id/OIP.wcESJS4BcPyTdo6j2XO7OAHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    type: "nation"
  },
  {
    id: 10,
    name: "Portugal Away Jersey",
    price: 8099,
    image: "https://www.soccerlord.se/wp-content/uploads/2022/09/Portugal-Away-Player-Version-Football-Shirt-2024.jpg",
    type: "nation"
  },
  {
    id: 11,
    name: "Argentina Home Jersey",
    price: 8999,
    image: "https://tse2.mm.bing.net/th/id/OIP.p0xJf9oviKtqNmVNTe5CGQHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    type: "nation"
  },
  {
    id: 12,
    name: "Argentina Away Jersey",
    price: 8799,
    image: "https://tse4.mm.bing.net/th/id/OIP.4WoxFb_g5VeAUgMHmNFTYAHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    type: "nation"
  },
  {
    id: 13,
    name: "France Home Jersey",
    price: 8299,
    image: "https://cdn.fifakitcreator.com/kits/2024/06/22/6676e1d1cd06b.jpg",
    type: "nation"
  },
  {
    id: 14,
    name: "France Away Jersey",
    price: 8099,
    image: "https://soccerarmor.com/wp-content/uploads/2024/06/France-2425-Authentic-Away-Jersey.jpg",
    type: "nation"
  },
  {
    id: 15,
    name: "Brazil Home Jersey",
    price: 8599,
    image: "https://tse4.mm.bing.net/th/id/OIP.JaS-68NwvGR7c-RdpBZQQwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    type: "nation"
  },
  {
    id: 16,
    name: "Brazil Away Jersey",
    price: 8399,
    image: "https://hirakraja.com/5203-large_default/brazil-world-cup-away-jersey-2022-player-edition.jpg",
    type: "nation"
  }
];

const clubGrid = document.getElementById("club-jerseys");
const nationGrid = document.getElementById("nation-jerseys");
const cartCountElem = document.getElementById("cart-count");
let cartCount = 0;

function renderProducts() {
  products.forEach(prod => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${prod.image}" alt="${prod.name}" />
      <h3>${prod.name}</h3>
      <p>₹${prod.price.toFixed(2)}</p>
      <button data-id="${prod.id}">Add to Cart</button>
    `;

    if (prod.type === "club") {
      clubGrid.appendChild(card);
    } else if (prod.type === "nation") {
      nationGrid.appendChild(card);
    }
  });

  document.querySelectorAll(".card button").forEach(btn => {
    btn.addEventListener("click", () => {
      cartCount++;
      cartCountElem.textContent = cartCount;
    });
  });
}

renderProducts();