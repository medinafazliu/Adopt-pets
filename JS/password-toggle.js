document.querySelectorAll(".password-toggle").forEach((button) => {
  const inputId = button.getAttribute("aria-controls");
  const passwordInput = inputId ? document.getElementById(inputId) : null;

  if (!(passwordInput instanceof HTMLInputElement)) {
    console.error("Password toggle must reference an input with aria-controls.");
    return;
  }

  const updateButton = () => {
    const isVisible = passwordInput.type === "text";
    button.textContent = isVisible ? "Hide" : "Show";
    button.setAttribute("aria-label", isVisible ? "Hide password" : "Show password");
    button.setAttribute("aria-pressed", String(isVisible));
  };

  button.addEventListener("click", () => {
    passwordInput.type = passwordInput.type === "password" ? "text" : "password";
    updateButton();
  });

  updateButton();
});