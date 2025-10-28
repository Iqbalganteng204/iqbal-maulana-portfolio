document.addEventListener('DOMContentLoaded', function () {
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    // Fungsi untuk toggle menu navigasi di mobile
    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Mengganti icon dari 'bars' menjadi 'xmark' saat aktif
        const icon = mobileMenu.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Menutup menu setelah mengklik link (untuk pengalaman pengguna yang lebih baik di mobile)
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                mobileMenu.querySelector('i').classList.remove('fa-xmark');
                mobileMenu.querySelector('i').classList.add('fa-bars');
            }
        });
    });

    // Anda bisa tambahkan kodingan JavaScript lain di sini,
    // misalnya untuk animasi saat scroll (Intersection Observer)
    // atau efek mewah lainnya.
});