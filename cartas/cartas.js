const cards = document.querySelectorAll(".letter-card");
const dialog = document.getElementById("letterDialog");
const dialogTitle = document.getElementById("dialogTitle");
const dialogMessage = document.getElementById("dialogMessage");
const closeDialog = document.getElementById("closeDialog");
const backBtn = document.getElementById("backBtn");

cards.forEach((card) => {
  card.addEventListener("click", () => {
    dialogTitle.textContent = card.dataset.title;
    dialogMessage.textContent = card.dataset.message;
    dialog.showModal();
  });
});

closeDialog.addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

backBtn.addEventListener("click", () => {
    window.location.href = "../index.html";
});
