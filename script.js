document.addEventListener('DOMContentLoaded', () => {
    // DOM Elemanlarını Seçme (const kullanımı)
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navList = document.querySelector('.nav-list');
    const navLinks = document.querySelectorAll('.nav-link');

    // 1. Mobil Menü Aç/Kapa Fonksiyonu
    const toggleMenu = () => {
        mobileMenuBtn.classList.toggle('active');
        navList.classList.toggle('active');
        
        // Erişilebilirlik (ARIA) güncellemesi
        const isActive = navList.classList.contains('active');
        mobileMenuBtn.setAttribute('aria-expanded', isActive);
    };

    // Event Listener Ekleme
    mobileMenuBtn.addEventListener('click', toggleMenu);

    // 2. Linke tıklandığında menüyü kapat (UX İyileştirmesi)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navList.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // 3. Scroll Efekti (Header gölgesi)
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
        } else {
            header.style.boxShadow = "none";
        }
    });

    // 4. Basit Görünme Animasyonu (Intersection Observer API - Modern Yöntem)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target); // Bir kere çalışsın
            }
        });
    }, observerOptions);

    // Animasyon uygulanacak elemanlar
    const animatedElements = document.querySelectorAll('.card, .hero-text, .about-text');
    
    // Başlangıç stillerini JS ile atayalım (CSS'i kirletmemek için)
    animatedElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
        el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
        observer.observe(el);
    });
});