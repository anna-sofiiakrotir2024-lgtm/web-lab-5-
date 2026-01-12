form.addEventListener("submit", (e) => { 
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const img = document.getElementById("img").value.trim();
  const desc = document.getElementById("desc").value.trim();
  const weight = parseInt(document.getElementById("weight").value);

  if (!name || !img || !desc || isNaN(weight) || weight <= 0) {
    alert("Please fill in all fields correctly!");
    return;
  }

  const newInsect = { name, img, desc, weight };

  const savedInsects = JSON.parse(localStorage.getItem("insects")) || [];
  savedInsects.push(newInsect);


  localStorage.setItem("insects", JSON.stringify(savedInsects));

  window.location.href = "index.html";
});

