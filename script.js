let insects = [
  { name: "Bee", img: "images/bdzola.jpg", desc: "Lives in hives and makes honey.", weight: 110 },
  { name: "Ladybug", img: "images/bozakorivka.jpg", desc: "Famous red beetle with black spots.", weight: 40 },
  { name: "Butterfly", img: "images/meteluk.jpg", desc: "Has colorful wings and loves flowers.", weight: 20 },
  { name: "Ant", img: "images/muraha.jpg", desc: "Works hard and lives in colonies.", weight: 5 },
  { name: "Dragonfly", img: "images/solatik.jpg", desc: "Fast flyer near lakes and ponds.", weight: 10 }
];

const gallery = document.getElementById("gallery");
const sortToggle = document.getElementById("sortToggle");
const countBtn = document.getElementById("countBtn");
const totalDisplay = document.getElementById("total");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");

const savedInsects = JSON.parse(localStorage.getItem("insects")) || [];
insects = insects.concat(savedInsects);

function renderCards(list) {
  gallery.innerHTML = "";
  list.forEach((insect, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${insect.img}" alt="${insect.name}">
      <h3>${insect.name}</h3>
      <p class="description">${insect.desc}</p>
      <p style="margin: 0 10px; font-size: 13px; color: #777;">Weight: ${insect.weight} mg</p>
      <div class="buttons">
        <button class="btn blue edit-btn">Edit</button>
        <button class="btn red remove-btn">Remove</button>
      </div>
    `;

  
    card.querySelector(".remove-btn").addEventListener("click", () => {
      insects.splice(index, 1);
      localStorage.setItem("insects", JSON.stringify(insects)); // оновлюємо localStorage
      renderCards(insects);
      totalDisplay.textContent = "0";
    });

    // редагування комахи
    card.querySelector(".edit-btn").addEventListener("click", () => {
      window.location.href = `edit.html?index=${index}`;
    });

    gallery.appendChild(card);
  });
}

// Пошук
searchBtn.addEventListener("click", () => {
  const keyword = searchInput.value.toLowerCase().trim();
  const filtered = insects.filter(insect =>
    insect.name.toLowerCase().includes(keyword)
  );
  renderCards(filtered);
});

// Очистка пошуку
clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  renderCards(insects);
});

// Сортування
sortToggle.addEventListener("change", () => {
  const sorted = [...insects].sort((a, b) =>
    sortToggle.checked ? b.weight - a.weight : a.weight - b.weight
  );
  renderCards(sorted);
});

// Підрахунок загальної ваги
countBtn.addEventListener("click", () => {
  const total = insects.reduce((sum, i) => sum + i.weight, 0);
  totalDisplay.textContent = `${total} mg`;
});

// Початковий рендер
renderCards(insects);
