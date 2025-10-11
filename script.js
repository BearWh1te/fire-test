document.addEventListener('DOMContentLoaded', function() {
    // Функция для случайного выбора цвета
    function getRandomColor() {
        const colors = ['#FFFF00', '#FF0000', '#FFA500']; // Желтый, красный, оранжевый
        return colors[Math.floor(Math.random() * colors.length)];
    }

    // Применить случайные цвета к каждой искре и инициализировать ветер
    const particles = document.querySelectorAll('.particle');
    particles.forEach(particle => {
        const color = getRandomColor();
        particle.style.backgroundColor = color;
        particle.style.boxShadow = `0 0 8px ${color}, 0 0 12px ${color}, 0 0 16px ${color}`;
        particle.dataset.windSpeed = (Math.random() * 1.5 + 0.5).toFixed(2); // 0.5 - 2
        particle.dataset.windDirection = Math.random() > 0.5 ? 1 : -1;
        particle.dataset.xOffset = 0;
    });

    // Функция для анимации ветра
    let lastTime = 0;
    function animateWind(currentTime) {
        const deltaTime = currentTime - lastTime;
        lastTime = currentTime;

        particles.forEach(particle => {
            let xOffset = parseFloat(particle.dataset.xOffset);
            const speed = parseFloat(particle.dataset.windSpeed);
            const direction = parseInt(particle.dataset.windDirection);
            xOffset += speed * direction * (deltaTime / 16.67); // Нормализация для 60fps
            particle.dataset.xOffset = xOffset;
            particle.style.transform = `translateX(${xOffset}px)`;
        });

        requestAnimationFrame(animateWind);
    }

    // Запустить анимацию ветра
    requestAnimationFrame(animateWind);

    // Обработка кнопок покупки
    const buyButtons = document.querySelectorAll('.buy-btn');
    buyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const product = this.getAttribute('data-product');
            alert(`Товар "${product}" добавлен в корзину!`);
        });
    });

    // Обработка формы контактов
    const contactForm = document.querySelector('.contact-form form');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Спасибо за сообщение! Мы свяжемся с вами скоро.');
        this.reset();
    });
});
