
function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

document.getElementById("regForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let valid = true;

  const first = document.getElementById("first").value.trim();
  const last = document.getElementById("last").value.trim();
  const email = document.getElementById("email").value.trim();
  const prog = document.getElementById("prog").value.trim();
  const year = document.querySelector("input[name='year']:checked");
  const interests = document.getElementById("interests").value.split(",").map(i => i.trim()).filter(i => i);
  const photo = document.getElementById("photo").value.trim();

  document.querySelectorAll(".error").forEach(el => el.textContent = "");
  const live = document.getElementById("live");
  live.textContent = "";
  live.className = "message"; 

  if (!first) { document.getElementById("err-first").textContent = "Required"; valid = false; }
  if (!last) { document.getElementById("err-last").textContent = "Required"; valid = false; }
  if (!email || !validateEmail(email)) { document.getElementById("err-email").textContent = "Invalid email"; valid = false; }
  if (!prog) { document.getElementById("err-prog").textContent = "Required"; valid = false; }
  if (!year) { document.getElementById("err-year").textContent = "Select a year"; valid = false; }

  if (!valid) {
    live.textContent = "⚠ Fix errors before submitting.";
    live.classList.add("error-msg");
    return;
  }

  const data = { first, last, email, prog, year: year.value, interests, photo };
  addEntry(data);
  live.textContent = "✅ Student registered successfully!";
  live.classList.add("success");
  this.reset();

  
  document.querySelectorAll('.form-group input').forEach(input => {
      if (input.value === '') {
          input.classList.remove('has-content');
      }
  });
});


function addEntry(data) {

  const card = document.createElement("div");
  card.className = "card-person";
  card.innerHTML = `
    <img src="${data.photo || "https://placehold.co/128/6c5ce7/a29bfe/png?text=Photo"}" alt="Profile photo">
    <h3>${data.first} ${data.last}</h3>
    <p><i class="fa-solid fa-envelope"></i> ${data.email}</p>
    <div class="badge-group">
      <span class="badge"><i class="fa-solid fa-graduation-cap"></i> ${data.prog}</span> 
      <span class="badge"><i class="fa-solid fa-calendar"></i> Year ${data.year}</span>
    </div>
    <p><i class="fa-solid fa-star"></i> ${data.interests.join(", ") || "No interests"}</p>
    <button class="remove"><i class="fas fa-trash-alt"></i> Remove</button>
  `;
  document.getElementById("cards").prepend(card);

 
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${data.first} ${data.last}</td>
    <td>${data.prog}</td>
    <td>${data.year}</td>
    <td>${data.interests.join(", ") || "None"}</td>
    <td><button class="remove"><i class="fas fa-trash-alt"></i> Remove</button></td>
  `;
  document.querySelector("#summary tbody").prepend(tr);


  const remove = () => { card.remove(); tr.remove(); };
  card.querySelector(".remove").addEventListener("click", remove);
  tr.querySelector(".remove").addEventListener("click", remove);
}