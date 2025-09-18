// Animate progress bars
document.addEventListener("DOMContentLoaded", () => {
  const fills = document.querySelectorAll(".progress-bar .fill");
  fills.forEach(fill => {
    const value = fill.getAttribute("data-value");
    fill.style.width = value + "%";
  });

  // Meeting form submit (demo)
  const form = document.querySelector(".meeting-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Meeting request submitted successfully!");
    form.reset();
  });
});
