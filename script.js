/**
 * Portofolio Script - Ridho Nabiel Deristiawan
 * Menangani Navigasi, WA Redirect, dan Social Media Redirect
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. NAVBAR MOBILE (HAMBURGER) ---
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('is-active');
        });

        const navLinks = document.querySelectorAll('#nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('is-active');
            });
        });
    }

    // --- 2. WHATSAPP REDIRECT (BUTTON) ---
    const btnHubungi = document.querySelector('.btn-primary');
    const nomorWA = "6281234567890"; // GANTI DENGAN NOMOR WA KAMU

    if (btnHubungi) {
        btnHubungi.addEventListener('click', (e) => {
            e.preventDefault();
            const pesan = encodeURIComponent("Halo Ridho Nabiel, saya melihat portofolio kamu dan tertarik untuk berdiskusi lebih lanjut.");
            window.open(`https://wa.me/${nomorWA}?text=${pesan}`, '_blank');
        });
    }

    // --- 3. SOSIAL MEDIA REDIRECT ---
    // Mencari semua link di dalam container social-icons dan footer-social
    const socialLinks = document.querySelectorAll('.social-icons a, .footer-social a');

    socialLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Mengambil kelas ikon di dalam link untuk menentukan tujuan
            const icon = link.querySelector('i');
            let targetUrl = "";

            if (icon.classList.contains('fa-github')) {
                targetUrl = "https://github.com/username-kamu"; // GANTI URL
            } else if (icon.classList.contains('fa-linkedin')) {
                targetUrl = "https://linkedin.com/in/username-kamu"; // GANTI URL
            } else if (icon.classList.contains('fa-instagram')) {
                targetUrl = "https://instagram.com/username-kamu"; // GANTI URL
            } else if (icon.classList.contains('fa-youtube')) {
                targetUrl = "https://youtube.com/@username-kamu"; // GANTI URL
            } else if (icon.classList.contains('fa-envelope')) {
                targetUrl = "mailto:ridhonabiel@email.com";
            } else if (icon.classList.contains('fa-phone')) {
                targetUrl = `https://wa.me/${nomorWA}`;
            } else if (icon.classList.contains('fa-x-twitter')) {
                targetUrl = "https://twitter.com/username-kamu"; // GANTI URL
            }

            if (targetUrl) {
                window.open(targetUrl, '_blank');
            }
        });
    });

    // --- 4. SMOOTH SCROLL OFFSET ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            // Abaikan link jika itu tombol WA yang sudah dihandle di atas
            if (targetId !== '#' && !this.classList.contains('btn-primary')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const offset = 80;
                    const bodyRect = document.body.getBoundingClientRect().top;
                    const elementRect = targetElement.getBoundingClientRect().top;
                    const elementPosition = elementRect - bodyRect;
                    const offsetPosition = elementPosition - offset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});