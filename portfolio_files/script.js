// THEME TOGGLE
const themeToggleBtn = document.createElement("button");
themeToggleBtn.textContent = "🌙 Dark Mode";
themeToggleBtn.className = "btn btn-color-2";
themeToggleBtn.style.position = "fixed";
themeToggleBtn.style.bottom = "1rem";
themeToggleBtn.style.right = "1rem";
document.body.appendChild(themeToggleBtn);

themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
  if (document.body.classList.contains("dark-theme")) {
    themeToggleBtn.textContent = "☀️ Light Mode";
  } else {
    themeToggleBtn.textContent = "🌙 Dark Mode";
  }
});

const aboutSection = document.querySelector("#about .text-container");
if (aboutSection) {
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "btn btn-color-2";
  editBtn.style.marginTop = "1rem";

  aboutSection.parentElement.appendChild(editBtn);

  let editing = false;
  editBtn.addEventListener("click", () => {
    if (!editing) {
      aboutSection.contentEditable = "true";
      aboutSection.style.border = "1px dashed #4f46e5";
      editBtn.textContent = "Save";
      editing = true;
    } else {
      aboutSection.contentEditable = "false";
      aboutSection.style.border = "none";
      editBtn.textContent = "Edit";
      editing = false;
    }
  });
}
