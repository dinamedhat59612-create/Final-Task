document.addEventListener("DOMContentLoaded", function () {
  const welcomeBtn = document.getElementById("welcomeBtn");
  const toggleDetailsBtn = document.getElementById("toggleDetailsBtn");
  const welcomeMsg = document.getElementById("welcomeMsg");
  const extraSummary = document.getElementById("extraSummary");

  if (welcomeBtn && welcomeMsg) {
    welcomeBtn.addEventListener("click", function () {
      welcomeMsg.textContent =
        "أهلاً بكِ يا دينا (2500089) في مشروع نظم المعلومات الإدارية.";
    });
  }

  if (toggleDetailsBtn && extraSummary) {
    toggleDetailsBtn.addEventListener("click", function () {
      const isHidden =
        extraSummary.style.display === "none" ||
        extraSummary.style.display === "";
      extraSummary.style.display = isHidden ? "block" : "none";
    });
  }
});
