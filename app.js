        const ALL_QUESTIONS = [
            // --- БЛОК 1: РЕЙДИНГ ---
            { q: "Сколько ракет требуется для рейда одной каменной стены?", multi: false, options: ["2 ракеты", "4 ракеты", "8 ракет", "12 ракет"], correct: [1] },
            { q: "Сколько сишек требуется для рейда стены из МВК?", multi: false, options: ["4 сишек", "6 сишек", "8 сишек", "10 сишек"], correct: [2] },
            { q: "Сколько ракет требуется для рейда одной металлической стены?", multi: false, options: ["4 ракеты", "6 ракет", "8 ракет", "15 ракет"], correct: [2] },
            { q: "Сколько бобовок в среднем требуется для рейда деревянной двери?", multi: false, options: ["6 гранат", "13 гранат", "18 гранат", "24 гранаты"], correct: [2] },
            { q: "Сколько разрывы требуется для рейда металлической двери?", multi: false, options: ["45 патронов", "63 патрона", "110 патронов", "200 патронов"], correct: [1] },
            { q: "Сколько сачелей требуется для рейда гаражной двери?", multi: false, options: ["4 сачели", "6 сачелей", "9 сачелей", "12 сачелей"], correct: [2] },
            { q: "Сколько ракет требуется для рейда гаражной двери?", multi: false, options: ["1 ракета", "2 ракеты", "3 ракеты", "4 ракеты"], correct: [2] },
            { q: "Сколько сишек требуется для рейда двери из МВК?", multi: false, options: ["1 сишек", "2 сишек", "3 сишек", "4 сишек"], correct: [2] },
            { q: "Сколько разрывов требуется для рейда шкафа с инструментами?", multi: false, options: ["10 патронов", "20 патронов", "30 патронов", "50 патронов"], correct: [0] },
            { q: "Сколько скоростный ракет требуется для рейда автоматической турели?", multi: false, options: ["1 ракета", "2 ракеты", "3 ракеты", "6 ракет"], correct: [2] },

            // --- БЛОК 2: КРАФТ И РЕСУРСЫ ---
            { q: "Какие ресурсы необходимы для крафта сишки?", multi: true, options: ["Взрывчатое вещество", "Микросхемы", "Металлические трубы", "Ткань"], correct: [0, 1, 3] },
            { q: "Сколько всего серы потребуется для крафта 10 единиц взрывчатого вещества с учётом изготовления пороха?", multi: false, options: ["1000 серы", "1100 серы", "1400 серы", "2200 серы"], correct: [1] },
            { q: "Сколько скрапа требуется для крафта верстака 2-го уровня?", multi: false, options: ["250 скрапа", "500 скрапа", "750 скрапа", "1250 скрапа"], correct: [1] },
            { q: "Сколько скрапа требуется для крафта верстака 3-го уровня?", multi: false, options: ["750 скрапа", "1000 скрапа", "1250 скрапа", "1500 скрапа"], correct: [2] },
            { q: "Какие компоненты необходимы для крафта сачели?", multi: true, options: ["4 бобовки", "10 ткани", "1 тайник", "1 верёвка"], correct: [0, 2, 3] },
            { q: "Сколько пороха требуется для крафта одной ракеты?", multi: false, options: ["100 пороха", "150 пороха", "300 пороха", "650 пороха"], correct: [1] },
            { q: "Сколько топлива низкого качества требуется для крафта большой печи?", multi: false, options: ["50 топлива", "75 топлива", "100 топлива", "200 топлива"], correct: [1] },
            { q: "Сколько ткани необходимо для создания спального мешка?", multi: false, options: ["20 ткани", "30 ткани", "40 ткани", "50 ткани"], correct: [1] },
            { q: "Сколько МВК требуется для крафта штурмовой винтовки AK-47?", multi: false, options: ["30 МВК", "40 МВК", "50 МВК", "60 МВК"], correct: [2] },
            { q: "Какие ресурсы необходимы для крафта медицинского шприца?", multi: true, options: ["15 ткани", "10 фрагментов металла", "10 топлива низкого качества", "50 дерева"], correct: [0, 1, 2] },

            // --- БЛОК 3: МОНУМЕНТЫ И РАДИАЦИЯ ---
            { q: "Какая ключ-карта нужна для открытия главной комнаты с лутом на Малой и Большой Нефтевышках?", multi: false, options: ["Зелёная", "Синяя", "Красная", "Ключ-карта не требуется"], correct: [2] },
            { q: "Сколько времени занимает взлом чинука?", multi: false, options: ["5 минут", "10 минут", "15 минут", "20 минут"], correct: [2] },
            { q: "На каких монументах требуется минимум 25% защиты от радиации для доступа к главным зонам?", multi: true, options: ["Сфера", "Космодром — главное здание", "Водоочистные сооружения", "Супермаркет"], correct: [1, 2] },
            { q: "Сколько электрических предохранителей требуется для полного прохождения Космодрома?", multi: false, options: ["1 предохранитель", "2 предохранителя", "3 предохранителя", "Предохранители не нужны"], correct: [1] },
            { q: "Какой минимальный процент защиты от радиации необходим для безопасного исследования Сферы?", multi: false, options: ["5%", "11%", "25%", "50%"], correct: [1] },
            { q: "В каких безопасных зонах можно переработать компоненты без риска?", multi: true, options: ["Город Бандитов", "Аванпост", "Рыбацкая деревня", "Аэропорт"], correct: [0, 1] },
            { q: "Сколько тяжёлых ботов прилетает на Большую Нефтевышку после активации чинука?", multi: false, options: ["6 учёных", "8 учёных", "10 учёных", "12 учёных"], correct: [2] },
            { q: "Какой лут гарантированно находится на вершине Сферы?", multi: false, options: ["1 элитный ящик", "4 военных ящика", "Запертый ящик Чинука", "Красная ключ-карта"], correct: [1] },
            { q: "Какие карты необходимы для открытия комнаты на Электростанции?", multi: false, options: ["Только зелёная", "Зелёная и синяя", "Синяя и красная", "Только красная"], correct: [1] },
            { q: "Сколько скрапа стоит покупка миникоптера в Бандитке или на Аванпосте?", multi: false, options: ["500 скрапа", "750 скрапа", "1000 скрапа", "1250 скрапа"], correct: [1] },

            // --- БЛОК 4: ОРУЖИЕ И БОЕПРИПАСЫ ---
            { q: "Какое оружие можно скрафтить на верстаке 1-го уровня?", multi: true, options: ["Револьвер", "Двуствольное ружьё", "Томпсон", "СМГ"], correct: [0, 1] },
            { q: "Какие патроны использует LR-300?", multi: false, options: ["Пистолетные патроны", "Патроны 5.56", "Патроны 12 калибра", "Специальные патроны L96"], correct: [1] },
            { q: "Сколько патронов вмещает магазин AK-47?", multi: false, options: ["20 патронов", "24 патрона", "30 патронов", "35 патронов"], correct: [2] },
            { q: "Какое из перечисленных видов оружия нельзя скрафтить (оно только выпадает или покупается)?", multi: true, options: ["M249", "L96", "Полуавтоматическая винтовка", "Spas-12"], correct: [0, 1, 3] },
            { q: "Какой особенностью обладает скоростная ракета?", multi: false, options: ["Сбивает патрульный вертолёт за 1 попадание", "Эффективно ломает турели и технику", "Наносит максимальный урон каменным стенам", "Поджигает деревянные постройки"], correct: [1] },
            { q: "Сколько патронов вмещает магазин томика?", multi: false, options: ["20 патронов", "24 патрона", "30 патронов", "32 патрона"], correct: [0] },
            { q: "Какой прицел обычно используют для AK-47?", multi: false, options: ["Голографический", "Самодельный прицел", "Оптический прицел 8x", "Оптический прицел 16x"], correct: [0] },
            { q: "Какие патроны используются в смг?", multi: false, options: ["Патроны 5.56", "Пистолетные патроны", "Картечь 12 калибра", "Самодельные патроны"], correct: [1] },

            // --- БЛОК 5: СТРОИТЕЛЬСТВО, ЭЛЕКТРИЧЕСТВО И МЕХАНИКИ ---
            { q: "Сколько шкафов с инструментами может находиться в одном доме без разрыва фундаментов?", multi: false, options: ["Только 1 шкаф", "Не более 2 шкафов", "Не более 3 шкафов", "Неограниченное количество"], correct: [0] },
            { q: "Какую максимальную мощность на выходе выдаёт большой акум?", multi: false, options: ["50 единиц", "100 единиц", "150 единиц", "200 единиц"], correct: [1] },
            { q: "Сколько энергии потребляет одна автоматическая турель?", multi: false, options: ["5 единиц", "10 единиц", "15 единиц", "25 единиц"], correct: [1] },
            { q: "В течение какого времени после постройки блок можно полностью снести киянкой?", multi: false, options: ["5 минут", "10 минут", "15 минут", "30 минут"], correct: [1] },
            { q: "Какое максимальное количество генов может быть у одного растения в Rust?", multi: false, options: ["4 гена", "5 генов", "6 генов", "8 генов"], correct: [2] },
            { q: "Что означают зелёные гены G и Y в системе фермерства?", multi: true, options: ["G — ускоренный рост", "Y — повышенный урожай", "G — повышенный урожай", "Y — устойчивость к холоду"], correct: [0, 1] },
            { q: "Сколько скрапа стоит покупка одноместной подводной лодки в Рыбацкой деревне?", multi: false, options: ["150 скрапа", "200 скрапа", "300 скрапа", "500 скрапа"], correct: [1] },
            { q: "Сколько топлива примерно расходует миникоптер за минуту полёта?", multi: false, options: ["10 топлива", "20 топлива", "30 топлива", "50 топлива"], correct: [2] },
            { q: "Какой максимальный запас прочности (HP) у каменной стены?", multi: false, options: ["250 HP", "500 HP", "1000 HP", "2000 HP"], correct: [1] },
            { q: "Какой максимальный запас прочности (HP) у стены из МВК?", multi: false, options: ["1000 HP", "1500 HP", "2000 HP", "2500 HP"], correct: [2] },
            { q: "Как работает лечение от одного использования медицинского шприца?", multi: false, options: ["15 HP мгновенно + 20 HP постепенно", "25 HP мгновенно + 25 HP постепенно", "35 HP мгновенно + 15 HP постепенно", "50 HP мгновенно"], correct: [0] },
            { q: "Сколько игроков может одновременно использовать один спальный мешок или кровать?", multi: false, options: ["Только владелец", "До 2 игроков", "До 4 игроков", "Не ограничено"], correct: [0] }
        ];

        let activeQuestions = [];
        let userAnswers = [];
        let currentIdx = 0;
        let score = 0;
        let timerInterval = null;
        let elapsedSeconds = 0;
        const QUESTION_TIME_LIMIT = 20;
        let questionTimerInterval = null;
        let questionTimeLeft = QUESTION_TIME_LIMIT;

        function shuffleArray(arr) {
            const copy = [...arr];
            for (let i = copy.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [copy[i], copy[j]] = [copy[j], copy[i]];
            }
            return copy;
        }

        function formatTime(totalSeconds) {
            const mins = Math.floor(totalSeconds / 60);
            const secs = totalSeconds % 60;
            return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        }

        function startTimer() {
            stopTimer();
            elapsedSeconds = 0;
            const timerEl = document.getElementById('timerDisplay');
            if (timerEl) {
                timerEl.textContent = '00:00';
            }
            timerInterval = setInterval(() => {
                elapsedSeconds++;
                const el = document.getElementById('timerDisplay');
                if (el) {
                    el.textContent = formatTime(elapsedSeconds);
                }
            }, 1000);
        }

        function stopTimer() {
            if (timerInterval) {
                clearInterval(timerInterval);
                timerInterval = null;
            }
        }

        function stopQuestionTimer() {
            if (questionTimerInterval) {
                clearInterval(questionTimerInterval);
                questionTimerInterval = null;
            }
        }

        function updateQuestionTimerUI() {
            const timerWrap = document.getElementById('questionTimerWrap');
            const timerDisplay = document.getElementById('questionTimerDisplay');
            const timerBar = document.getElementById('questionTimerBar');

            timerDisplay.textContent = `${questionTimeLeft} сек`;
            const pct = (questionTimeLeft / QUESTION_TIME_LIMIT) * 100;
            timerBar.style.width = `${Math.max(0, pct)}%`;

            if (questionTimeLeft <= 5) {
                timerWrap.classList.add('timer-warning');
                timerBar.style.backgroundColor = '#ef4444';
            } else {
                timerWrap.classList.remove('timer-warning');
                timerBar.style.backgroundColor = '#38bdf8';
            }
        }

        function startQuestionTimer() {
            stopQuestionTimer();
            questionTimeLeft = QUESTION_TIME_LIMIT;

            const timerBar = document.getElementById('questionTimerBar');
            timerBar.style.transition = 'none';
            timerBar.style.width = '100%';
            timerBar.style.backgroundColor = '#38bdf8';
            void timerBar.offsetWidth;
            timerBar.style.transition = 'width 1s linear, background-color 0.2s ease';

            updateQuestionTimerUI();

            questionTimerInterval = setInterval(() => {
                questionTimeLeft--;
                if (questionTimeLeft <= 0) {
                    questionTimeLeft = 0;
                    updateQuestionTimerUI();
                    stopQuestionTimer();
                    handleTimeOut();
                } else {
                    updateQuestionTimerUI();
                }
            }, 1000);
        }

        function handleTimeOut() {
            const selection = userAnswers[currentIdx];
            if (selection && selection.length > 0) {
                submitAnswer();
                return;
            }

            userAnswers[currentIdx] = [];

            if (currentIdx < activeQuestions.length - 1) {
                currentIdx++;
                renderQuestion();
            } else {
                showResults();
            }
        }

        function startQuiz() {
            activeQuestions = shuffleArray(ALL_QUESTIONS).map(item => {
                const optionObjects = item.options.map((text, idx) => ({
                    text,
                    isCorrect: item.correct.includes(idx)
                }));
                const shuffledOptions = shuffleArray(optionObjects);
                return {
                    q: item.q,
                    multi: item.multi,
                    options: shuffledOptions.map(opt => opt.text),
                    correct: shuffledOptions
                        .map((opt, idx) => (opt.isCorrect ? idx : -1))
                        .filter(idx => idx !== -1)
                };
            });

            userAnswers = new Array(activeQuestions.length).fill(null);
            currentIdx = 0;
            score = 0;

            document.getElementById('startScreen').classList.add('hidden');
            document.getElementById('resultScreen').classList.add('hidden');
            document.getElementById('quizScreen').classList.remove('hidden');

            startTimer();
            renderQuestion();
        }

        function renderQuestion() {
            const item = activeQuestions[currentIdx];

            document.getElementById('questionCounter').textContent = `Вопрос ${currentIdx + 1} из ${activeQuestions.length}`;
            document.getElementById('scorePreview').textContent = String(score);
            document.getElementById('progressFill').style.width = `${(currentIdx / activeQuestions.length) * 100}%`;

            const qCard = document.getElementById('questionCard');
            qCard.classList.remove('fade-in');
            void qCard.offsetWidth;
            qCard.classList.add('fade-in');

            document.getElementById('questionTitle').textContent = item.q;

            const hintEl = document.getElementById('multiHint');
            const spacerEl = document.getElementById('singleSpacer');
            if (item.multi) {
                hintEl.classList.remove('hidden');
                spacerEl.classList.add('hidden');
            } else {
                hintEl.classList.add('hidden');
                spacerEl.classList.remove('hidden');
            }

            const optionsContainer = document.getElementById('optionsList');
            optionsContainer.replaceChildren();

            item.options.forEach((optText, idx) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = `option-btn w-full p-4 rounded-xl text-left text-sm sm:text-base text-gray-200 flex items-center gap-3.5 cursor-pointer${item.multi ? ' multi' : ''}`;

                const indicator = document.createElement('span');
                indicator.className = 'indicator';
                if (item.multi) {
                    const checkMark = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
                    checkMark.setAttribute('class', 'w-3 h-3 text-white hidden');
                    checkMark.setAttribute('fill', 'none');
                    checkMark.setAttribute('stroke', 'currentColor');
                    checkMark.setAttribute('stroke-width', '3');
                    checkMark.setAttribute('viewBox', '0 0 24 24');
                    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                    path.setAttribute('stroke-linecap', 'round');
                    path.setAttribute('stroke-linejoin', 'round');
                    path.setAttribute('d', 'M5 13l4 4L19 7');
                    checkMark.appendChild(path);
                    indicator.appendChild(checkMark);
                } else {
                    const dot = document.createElement('span');
                    dot.className = 'w-2 h-2 rounded-full bg-white hidden';
                    indicator.appendChild(dot);
                }

                const label = document.createElement('span');
                label.className = 'leading-snug';
                label.textContent = optText;
                btn.append(indicator, label);
                btn.addEventListener('click', () => toggleOption(idx, item.multi));
                optionsContainer.appendChild(btn);
            });

            const nextBtn = document.getElementById('nextBtn');
            nextBtn.disabled = true;
            nextBtn.textContent = currentIdx === activeQuestions.length - 1 ? 'Завершить экзамен' : 'Ответить';

            startQuestionTimer();
        }

        function toggleOption(idx, isMulti) {
            let selection = userAnswers[currentIdx] ? [...userAnswers[currentIdx]] : [];

            if (!isMulti) {
                selection = [idx];
            } else {
                const pos = selection.indexOf(idx);
                if (pos === -1) {
                    selection.push(idx);
                } else {
                    selection.splice(pos, 1);
                }
            }

            userAnswers[currentIdx] = selection;
            renderOptionStatesOnly(selection);
            document.getElementById('nextBtn').disabled = selection.length === 0;
        }

        function renderOptionStatesOnly(selection) {
            const buttons = document.querySelectorAll('#optionsList .option-btn');
            buttons.forEach((btn, idx) => {
                const isSelected = selection.includes(idx);
                btn.classList.toggle('selected', isSelected);
                const innerMark = btn.querySelector('.indicator > *');
                if (innerMark) {
                    innerMark.classList.toggle('hidden', !isSelected);
                }
            });
        }

        function submitAnswer() {
            const selection = userAnswers[currentIdx];
            if (!selection || selection.length === 0) return;

            stopQuestionTimer();

            const item = activeQuestions[currentIdx];
            const sortedChosen = [...selection].sort((a, b) => a - b);
            const sortedCorrect = [...item.correct].sort((a, b) => a - b);
            if (sortedChosen.join(',') === sortedCorrect.join(',')) {
                score++;
            }

            if (currentIdx < activeQuestions.length - 1) {
                currentIdx++;
                renderQuestion();
            } else {
                showResults();
            }
        }

        function showResults() {
            stopTimer();
            stopQuestionTimer();
            document.getElementById('quizScreen').classList.add('hidden');
            document.getElementById('resultScreen').classList.remove('hidden');

            const total = activeQuestions.length;
            const mistakes = [];

            for (let i = 0; i < total; i++) {
                const item = activeQuestions[i];
                const chosen = userAnswers[i] ? [...userAnswers[i]].sort((a, b) => a - b) : [];
                const correct = [...item.correct].sort((a, b) => a - b);

                if (chosen.join(',') !== correct.join(',')) {
                    mistakes.push({
                        num: i + 1,
                        question: item.q,
                        userAns: chosen.length > 0
                            ? chosen.map(idx => item.options[idx]).join(', ')
                            : 'Время вышло',
                        rightAns: correct.map(idx => item.options[idx]).join(', ')
                    });
                }
            }

            const percent = Math.round((score / total) * 100);
            let verdict = "Незачёт. Пора обратно на пляж с камнем и факелом.";

            if (percent >= 86) {
                verdict = "Отличный результат! Ты уверенно ориентируешься в механиках, рейдах и монументах Rust.";
            } else if (percent >= 68) {
                verdict = "Хороший результат! База крепкая, но пару механик ещё можно закрепить.";
            } else if (percent >= 48) {
                verdict = "Средний результат. Основы знакомы, но в части деталей стоит разобраться глубже.";
            }

            document.getElementById('finalCorrectCount').textContent = `${score} / ${total}`;
            document.getElementById('finalPercent').textContent = `${percent}%`;
            document.getElementById('finalTime').textContent = formatTime(elapsedSeconds);
            document.getElementById('finalVerdict').textContent = verdict;

            const toggleBtn = document.getElementById('toggleReviewBtn');
            const reviewBox = document.getElementById('reviewBox');
            reviewBox.classList.add('hidden');
            reviewBox.replaceChildren();

            if (mistakes.length > 0) {
                toggleBtn.classList.remove('hidden');
                toggleBtn.textContent = `Посмотреть разбор ошибок (${mistakes.length})`;
                mistakes.forEach(mistake => {
                    const card = document.createElement('div');
                    card.className = 'bg-[#252830] border border-[#2f323a] border-l-4 border-l-[#38bdf8] rounded-xl p-4 mb-3';

                    const number = document.createElement('div');
                    number.className = 'text-xs font-semibold text-gray-400 mb-1.5';
                    number.textContent = `Вопрос №${mistake.num}`;

                    const question = document.createElement('div');
                    question.className = 'font-semibold text-sm sm:text-base text-white mb-2';
                    question.textContent = mistake.question;

                    const userAnswer = document.createElement('div');
                    userAnswer.className = 'text-xs sm:text-sm text-gray-400 mb-1';
                    userAnswer.append('Ваш ответ: ');
                    const userAnswerText = document.createElement('span');
                    userAnswerText.className = 'text-[#f87171] font-medium';
                    userAnswerText.textContent = mistake.userAns;
                    userAnswer.appendChild(userAnswerText);

                    const correctAnswer = document.createElement('div');
                    correctAnswer.className = 'text-xs sm:text-sm text-gray-400';
                    correctAnswer.append('Правильно: ');
                    const correctAnswerText = document.createElement('span');
                    correctAnswerText.className = 'text-[#34d399] font-medium';
                    correctAnswerText.textContent = mistake.rightAns;
                    correctAnswer.appendChild(correctAnswerText);

                    card.append(number, question, userAnswer, correctAnswer);
                    reviewBox.appendChild(card);
                });
            } else {
                toggleBtn.classList.add('hidden');
            }
        }

        function toggleReview() {
            const box = document.getElementById('reviewBox');
            box.classList.toggle('hidden');
        }

        document.getElementById('startBtn').addEventListener('click', startQuiz);
        document.getElementById('nextBtn').addEventListener('click', submitAnswer);
        document.getElementById('restartBtn').addEventListener('click', startQuiz);
        document.getElementById('toggleReviewBtn').addEventListener('click', toggleReview);
