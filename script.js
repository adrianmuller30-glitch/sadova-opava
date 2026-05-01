// Opravená funkce pro skoky na sekce
function scrollSection(id) {
    const target = document.getElementById(id);
    if (target) {
        window.scrollTo({
            top: target.offsetTop,
            behavior: 'smooth'
        });
    }
}

// Otevírání detailu produktu
function openModal(title, price, desc) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalPrice').innerText = price;
    document.getElementById('modalDesc').innerText = desc;
    document.getElementById('productModal').style.display = 'flex';
}

// Zavírání okna
function closeModal() {
    document.getElementById('productModal').style.display = 'none';
}

// Zavření okna kliknutím mimo obsah
window.onclick = function(event) {
    const modal = document.getElementById('productModal');
    if (event.target == modal) closeModal();
}