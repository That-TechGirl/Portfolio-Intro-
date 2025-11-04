const toggleBtn = document.getElementById("toggle-btn");
const body = document.body;

// Check if user had dark mode previously saved
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  toggleBtn.textContent = "Switch to Light Mode";
}

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    toggleBtn.textContent = "Switch to Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    toggleBtn.textContent = "Switch to Dark Mode";
    localStorage.setItem("theme", "light");
  }
});
