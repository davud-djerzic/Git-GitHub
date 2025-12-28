// ===== PROJEKTI =====
const input = document.getElementById("projectInput");
const addBtn = document.getElementById("addProjectBtn");
const list = document.getElementById("projectList");


addBtn.addEventListener("click", () => {
const value = input.value.trim();
if(value === "") { alert("Unesi naziv projekta!"); return; }
const li = document.createElement("li");
li.textContent = value;
li.addEventListener("click", () => li.remove());
list.appendChild(li);
input.value = "";
});


// ===== CONTACT FORM =====
const contactForm = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");


contactForm.addEventListener("submit", (e) => {
e.preventDefault();
const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const message = document.getElementById("message").value;


formMsg.textContent = `Hvala ${name}, tvoja poruka je poslana!`;


contactForm.reset();
});


// ===== CONSOLE LEARNING =====
console.log("Portfolio JS učitan");