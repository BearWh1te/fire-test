document.addEventListener('DOMContentLoaded', function() {
    // Функция для случайного выбора цвета
    function getRandomColor() {
        const colors = ['#FFFF00', '#FF0000', '#FFA500']; // Желтый, красный, оранжевый
        return colors[Math.floor(Math.random() * colors.length)];
    }

    // Добавить статические звезды
    const animationWrapper = document.querySelector('.animation-wrapper');
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.position = 'absolute';
        star.style.width = (Math.random() * 2 + 1) + 'px';
        star.style.height = star.style.width;
        star.style.backgroundColor = 'white';
        star.style.borderRadius = '50%';
        star.style.left = Math.random() * 100 + 'vw';
        star.style.top = Math.random() * 100 + 'vh';
        star.style.opacity = Math.random() * 0.2 + 0.1;
        animationWrapper.appendChild(star);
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
        particle.dataset.trail = JSON.stringify([]); // Массив для trail
    });

    // Функция для анимации ветра и trail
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

            // Добавить trail
            const trail = JSON.parse(particle.dataset.trail);
            const trailElement = document.createElement('div');
            trailElement.className = 'trail';
            trailElement.style.position = 'absolute';
            trailElement.style.width = particle.style.width;
            trailElement.style.height = particle.style.height;
            trailElement.style.backgroundColor = particle.style.backgroundColor;
            trailElement.style.borderRadius = '50%';
            trailElement.style.left = particle.style.left;
            trailElement.style.top = particle.style.top;
            trailElement.style.transform = particle.style.transform;
            trailElement.style.opacity = 1;
            animationWrapper.appendChild(trailElement);
            trail.push(trailElement);

            // Ограничить trail до 5 элементов
            if (trail.length > 5) {
                const oldTrail = trail.shift();
                if (oldTrail.parentNode) {
                    oldTrail.parentNode.removeChild(oldTrail);
                }
            }

            // Анимировать trail
            trail.forEach((t, index) => {
                t.style.opacity = (5 - index) / 5;
            });

            particle.dataset.trail = JSON.stringify(trail);
        });

        requestAnimationFrame(animateWind);
    }

    // Запустить анимацию ветра
    requestAnimationFrame(animateWind);

    // Динамичный фон
    let colorIndex = 0;
    const colors = ['linear-gradient(to bottom, #000000, #000011, #000022)', 'linear-gradient(to bottom, #000000, #000015, #000030)', 'linear-gradient(to bottom, #000000, #000008, #000018)'];
    setInterval(() => {
        document.body.style.background = colors[colorIndex];
        colorIndex = (colorIndex + 1) % colors.length;
    }, 10000); // Каждые 10 секунд

    // Параллакс для звезд
    const stars = document.querySelectorAll('.star');
    setInterval(() => {
        stars.forEach(star => {
            const currentLeft = parseFloat(star.style.left);
            star.style.left = (currentLeft + 0.1) % 100 + 'vw'; // Медленное движение вправо
        });
    }, 100); // Каждые 100ms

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
