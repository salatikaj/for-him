const container = document.getElementById('heart-container');
const totalElements = 110;

function drawHeart() {
    container.innerHTML = '';
    
    for (let i = 0; i < totalElements; i++) {
        const textNode = document.createElement('div');
        textNode.className = 'love-text';
        textNode.innerText = 'I love you';

        const t = (i / totalElements) * 2 * Math.PI;
        
        // Математика формы сердца
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

        const scale = 22; // Размер сердца
        
        // Теперь координаты считаются от центра контейнера (0,0)
        const left = x * scale; 
        const top = y * scale;

        textNode.style.left = `${left}px`;
        textNode.style.top = `${top}px`;
        
        // translate(-50%, -50%) центрирует текст фразы в вычисленной точке
        const rotation = Math.random() * 20 - 10;
        textNode.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`;
        
        // Разная задержка для анимации перелива цветов (радуги)
        textNode.style.animationDelay = `${Math.random() * 3}s`;

        container.appendChild(textNode);
    }
}

drawHeart();

// Салюты (без изменений, они работают хорошо)
function createFirework() {
    const fireworkContainer = document.body;
    const isLeft = Math.random() < 0.5;
    const startX = isLeft 
        ? Math.random() * (window.innerWidth * 0.3) 
        : window.innerWidth - (Math.random() * (window.innerWidth * 0.3));
    
    const startY = Math.random() * (window.innerHeight * 0.7);

    const colors = ['#ff3366', '#00ffff', '#ffcc00', '#33ff33', '#ffffff', '#ff00ff'];
    const color = colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'firework-particle';
        particle.style.backgroundColor = color;
        particle.style.left = `${startX}px`;
        particle.style.top = `${startY}px`;

        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * 150 + 50;

        particle.style.setProperty('--x', `${Math.cos(angle) * dist}px`);
        particle.style.setProperty('--y', `${Math.sin(angle) * dist}px`);

        fireworkContainer.appendChild(particle);
        setTimeout(() => { particle.remove(); }, 1000);
    }
}

function fireworkVolley() {
    const burstCount = 4;
    for (let i = 0; i < burstCount; i++) {
        setTimeout(createFirework, Math.random() * 600);
    }
}

setInterval(fireworkVolley, 500);

// --- КНОПКА ВНУТРИ СЕРДЦА ---
const music = document.getElementById('bg-music');
const musicBtn = document.createElement('button');

musicBtn.id = 'music-btn';
musicBtn.innerText = 'Жмякни)'; // Сделал текст короче, чтобы влезло в центр
container.appendChild(musicBtn); // Добавляем именно в container!

let isPlaying = false;

musicBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Чтобы клик по кнопке не путался с кликами по фону
    if (!isPlaying) {
        music.play();
        musicBtn.innerText = 'Антижмякни';
        isPlaying = true;
    } else {
        music.pause();
        musicBtn.innerText = 'Жмякни)';
        isPlaying = false;
    }
});

// --- МАГИЧЕСКИЙ ШЛЕЙФ ИЗ СЕРДЕЧЕК ---
document.addEventListener('mousemove', function(e) {
    // Создаем 2 сердечка на каждое микродвижение
    for (let i = 0; i < 5; i++) {
        const trace = document.createElement('div');
        trace.className = 'cursor-trace';
        
        // Случайный разброс, чтобы они не были в одну линию
        const offsetX = (Math.random() * 14) - 7;
        const offsetY = (Math.random() * 14) - 7;
        
        // Учитываем прокрутку страницы (pageX/Y)
        trace.style.left = (e.pageX + offsetX) + 'px';
        trace.style.top = (e.pageY + offsetY) + 'px';

        // Палитра случайных цветов (яркие, неоновые)
        const colors = ['#ff3366', '#ff00ff', '#00ffff', '#33ff33', '#ffffff'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        // Применяем цвет к фону и тени
        trace.style.backgroundColor = color;
        trace.style.boxShadow = `0 0 5px ${color}`;

        // Добавляем случайную задержку анимации, чтобы они исчезали несинхронно
        trace.style.animationDelay = (Math.random() * 0.2) + 's';

        document.body.appendChild(trace);

        // Удаляем через 1.2 секунды
        setTimeout(() => {
            trace.remove();
        }, 1200);
    }
});


// --- ФИНАЛЬНОЕ ПОЗДРАВЛЕНИЕ СВЕРХУ ---

function showFinalText() {
    const finalText = document.createElement('div');
    finalText.id = 'final-text';
    
    // Текст поздравления (можешь поменять на свой)
    finalText.innerHTML = 'Ты - мой идеальный тиммейт) 🎮❤️';
    
    document.body.appendChild(finalText);

    // Задержка перед появлением (например, через 3 секунды)
    setTimeout(() => {
        finalText.style.top = '50px'; // Текст плавно выезжает на 50px от верха
    }, 3000);
}

showFinalText();