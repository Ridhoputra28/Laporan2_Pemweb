
function toggleContent(element) {
    const content = element.nextElementSibling;
    const konfirmasi = confirm("Apakah Anda ingin menyembunyikan teks di bawahnya?");
    if (konfirmasi) {
        content.style.display = (content.style.display === "none") ? "block" : "none";
    }
}


const tombol = document.getElementById("modeButton");
tombol.addEventListener("click", function() {
    document.body.classList.toggle("berantakan");
    if (document.body.classList.contains("berantakan")) {
        tombol.textContent = "Ubah ke Mode Rapi";
    } else {
        tombol.textContent = "Ubah ke Mode Berantakan";
    }
});
