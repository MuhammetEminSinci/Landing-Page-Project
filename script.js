document.addEventListener('DOMContentLoaded', () => {
    
    /* --- 1. MOBİL MENÜ KONTROLÜ --- */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    // Hamburger ikonuna tıklandığında menüyü aç/kapat
    hamburger.addEventListener('click', () => {
        // 'active' sınıfını ekleyip çıkararak CSS'teki görünümü tetikler
        navLinks.classList.toggle('active');
        
        // İkona animasyon eklemek istersen (isteğe bağlı ikon değişimi)
        hamburger.classList.toggle('toggle');
    });

    /* --- 2. MENÜ LİNKLERİNE TIKLANINCA KAPANMA --- */
    // Kullanıcı mobilde bir linke tıkladığında menü otomatik kapansın
    const navItems = document.querySelectorAll('.nav-links a');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Eğer menü açıksa kapat
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

    /* --- 3. FORM GÖNDERİMİ (SİMÜLASYON) --- */
    // Backend olmadığı için formun gönderildiğini simüle ediyoruz.
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Sayfanın yenilenmesini engelle

            // Form verilerini al (İleride backend'e göndermek için)
            const name = document.getElementById('name').value;
            
            // Kullanıcıya geri bildirim ver
            alert(`Teşekkürler Sayın ${name}, mesajınız bize ulaştı. En kısa sürede dönüş yapacağız.`);
            
            // Formu temizle
            contactForm.reset();
        });
    }

    /* --- 4. SCROLL EFEKTLERİ (OPSİYONEL) --- */
    // Sayfa aşağı kaydırıldığında navbar'a gölge ekleme
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = "0 4px 6px -1px rgba(0,0,0,0.1)";
        } else {
            navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)"; // Varsayılan gölge
        }
    });

});