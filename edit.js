const form = document.getElementById("editForm");

// отримуємо індекс комахи з URL
const params = new URLSearchParams(window.location.search);
const index = params.get("index");

// завантажуємо комахи з localStorage
const insects = JSON.parse(localStorage.getItem("insects")) || [];

//  дані комахи
if (index !== null && insects[index]) {
  document.getElementById("index").value = index;
  document.getElementById("name").value = insects[index].name;
  document.getElementById("img").value = insects[index].img;
  document.getElementById("desc").value = insects[index].desc;
  document.getElementById("weight").value = insects[index].weight;
}

// обробка submit форми
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const idx = document.getElementById("index").value;
  const name = document.getElementById("name").value.trim();
  const img = document.getElementById("img").value.trim();
  const desc = document.getElementById("desc").value.trim();
  const weight = parseInt(document.getElementById("weight").value);

  if (!name || !img || !desc || isNaN(weight) || weight <= 0) {
    alert("Please fill in all fields correctly!");
    return;
  }

  insects[idx] = { name, img, desc, weight };

  // зберігаємо оновлений масив у localStorage
  localStorage.setItem("insects", JSON.stringify(insects));

  alert("✅ Insect updated successfully!");
  window.location.href = "index.html"; 
});
