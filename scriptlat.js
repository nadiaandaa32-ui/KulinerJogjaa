document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle Responsif
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    
    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
        burger.classList.toggle('toggle');
    });

    // 2. Logika Algoritma Filter Kategori Kuliner
    const filterButtons = document.querySelectorAll('.filter-btn');
    const culinaryCards = document.querySelectorAll('.culinary-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Bersihkan kelas 'active' dari semua tombol, lalu sematkan pada tombol terpilih
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            culinaryCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || filterValue === cardCategory) {
                    // Munculkan kartu yang sesuai kategori dengan halus
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    // Sembunyikan kartu yang tidak cocok kategori dengan halus
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 200);
                }
            });
        });
    });
});

