const modal = document.getElementById("image-modal");
const modalImg = document.getElementById("full-image");
const captionText = document.getElementById("caption");

function openModal(img) {
    modal.style.display = "block";
    modalImg.src = img.src;
    captionText.innerText = img.alt;
}

function closeModal() {
    modal.style.display = "none";
}

document.querySelector(".close-btn").onclick = closeModal;

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
});
