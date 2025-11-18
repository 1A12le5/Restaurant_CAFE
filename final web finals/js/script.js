// Back to Top Button
window.onscroll = function() {
    document.getElementById("backToTop").style.display = 
        (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) ? "block" : "none";
};
function backToTop() {
    window.scrollTo({top: 0, behavior: 'smooth'});
}

// Menu Filter
function filterMenu(category) {
    let items = document.querySelectorAll('.menu-item');
    items.forEach(item => {
        if (category === 'all' || item.classList.contains(category)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById('btn-' + category).classList.add('active');
}

// Reservation Form Validation
function validateReservation(e) {
    e.preventDefault();
    let name = document.getElementById('res-name').value.trim();
    let email = document.getElementById('res-email').value.trim();
    let date = document.getElementById('res-date').value;
    let time = document.getElementById('res-time').value;
    let guests = document.getElementById('res-guests').value;
    let error = '';
    if (!name) error += 'Name is required.\n';
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) error += 'Valid email is required.\n';
    if (!date) error += 'Date is required.\n';
    if (!time) error += 'Time is required.\n';
    if (!guests || guests < 1) error += 'Number of guests is required.\n';
    if (error) {
        alert(error);
    } else {
        alert('Reservation submitted! We look forward to seeing you.');
        document.getElementById('reservation-form').reset();
    }
}

// Gallery Lightbox (Simple)
function openLightbox(src) {
    let modal = document.getElementById('lightboxModal');
    document.getElementById('lightboxImg').src = src;
    modal.style.display = 'block';
}
function closeLightbox() {
    document.getElementById('lightboxModal').style.display = 'none';
}