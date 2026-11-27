 // --- ЛОГИКА КВИЗА ---
    const quizForm = document.getElementById('career-quiz');
    const questions = quizForm.querySelectorAll('.question');
    const nextBtn = document.getElementById('next-btn');
    const resultDiv = document.getElementById('quiz-result');
    
    let currentQuestionIndex = 0;
    let score = 0;

    nextBtn.addEventListener('click', () => {
        // Проверяем, выбран ли ответ
        const currentQuestion = questions[currentQuestionIndex];
        const selectedOption = currentQuestion.querySelector('input[type="radio"]:checked');

        if (!selectedOption) {
            alert("Пожалуйста, выберите вариант ответа!");
            return;
        }

        // Подсчет очков (простая логика: yes/no)
        if (selectedOption.value === 'yes' || selectedOption.value === 'no') {
            // Для вопроса 3 ответ "no" (не пугает) - хороший, для 1 и 2 "yes" - хороший.
            // Упрощенно считаем баллы
            if (currentQuestionIndex === 0 && selectedOption.value === 'yes') score++;
            if (currentQuestionIndex === 1 && selectedOption.value === 'yes') score++;
            if (currentQuestionIndex === 2 && selectedOption.value === 'no') score++;
        }

        // Переход к следующему вопросу
        questions[currentQuestionIndex].classList.remove('active');
        questions[currentQuestionIndex].classList.add('hidden');
        
        currentQuestionIndex++;

        if (currentQuestionIndex < questions.length) {
            questions[currentQuestionIndex].classList.remove('hidden');
            questions[currentQuestionIndex].classList.add('active');
            
            if (currentQuestionIndex === questions.length - 1) {
                nextBtn.textContent = "Узнать результат";
            }
        } else {
            showResult();
        }
    });

    function showResult() {
        quizForm.style.display = 'none';
        resultDiv.classList.remove('hidden');
        
        if (score >= 2) {
            resultDiv.innerHTML = "Отлично! Эта специальность идеально тебе подходит. Ждем тебя среди наших студентов!";
            resultDiv.style.color = "#28a745";
        } else {
            resultDiv.innerHTML = "Возможно, стоит рассмотреть другие направления, но попробовать всё равно можно!";
            resultDiv.style.color = "#dc3545";
        }
    }

/* ============ ИГРА 1: КАБЕЛИ ============ */
let cableSolved = false;
function checkCable(el, type) {
    if (cableSolved) return;
    const feedback = document.getElementById('cable-feedback');
    const success = document.getElementById('cable-success');
    const error = document.getElementById('cable-error');
    const errorText = document.getElementById('cable-error-text');

    success.classList.remove('show');
    error.classList.remove('show');

    if (type === 'rj45-correct') {
        cableSolved = true;
        el.classList.add('cable-correct');
        feedback.textContent = '';
        success.classList.add('show');
    } else {
        el.classList.remove('shake');
        void el.offsetWidth;
        el.classList.add('shake');
        const hints = {
            rj45: 'VGA — это видеосигнал от компьютера к монитору, сеть через него не работает.',
            rj11: 'Телефонный коннектор RJ-11 меньше и для интернета не подходит.',
            hdmi: 'HDMI передаёт картинку и звук, а не сетевой трафик.'
        };
        errorText.textContent = hints[type] || 'Неправильно, попробуй ещё раз';
        error.classList.add('show');
    }
}

/* ============ ИГРА 2: ВЕНТИЛЯТОРЫ ============ */
let fanSolved = false;
function checkFan(el) {
    if (fanSolved) return;
    const success = document.getElementById('fan-success');
    const error = document.getElementById('fan-error');

    success.classList.remove('show');
    error.classList.remove('show');

    if (el.dataset.fan === '2') {
        fanSolved = true;
        el.classList.remove('fan-wrong');
        el.classList.add('fan-correct');
        success.classList.add('show');
    } else {
        el.classList.remove('fan-wrong');
        void el.offsetWidth;
        el.classList.add('fan-wrong');
        error.classList.add('show');
    }
}

/* ============ БУРГЕР-МЕНЮ ============ */
(function () {
    const burger = document.getElementById('burgerBtn');
    const menu = document.getElementById('mobileMenu');
    if (!burger || !menu) return;
    burger.addEventListener('click', () => {
        burger.classList.toggle('open');
        menu.classList.toggle('open');
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        burger.classList.remove('open');
        menu.classList.remove('open');
    }));
})();

/* ============ ПОДСВЕТКА АКТИВНОГО ПУНКТА МЕНЮ ============ */
(function () {
    const links = document.querySelectorAll('.nav a');
    const sections = [...links].map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
    if (!sections.length) return;
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
            }
        });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(s => obs.observe(s));
})();

/* ============ ПОЯВЛЕНИЕ БЛОКОВ ПРИ СКРОЛЛЕ ============ */
(function () {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
        });
    }, { threshold: 0.15 });
    items.forEach(i => obs.observe(i));
})();

/* ============ ФОРМА ЗАПИСИ НА ДОД ============ */
(function () {
    const form = document.getElementById('signupForm');
    const msg = document.getElementById('signupSuccess');
    if (!form) return;
    form.addEventListener('submit', e => {
        e.preventDefault();
        form.classList.add('hidden');
        msg.classList.remove('hidden');
    });
})();