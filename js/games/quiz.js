/* ========================================
   Quiz Game (Multiple Choice)
   ======================================== */

class QuizGame {
    constructor() {
        this.name = 'اختبار سريع';
        this.nameEn = 'quiz';
        this.icon = '📝';
        this.description = 'أسئلة متعددة الخيارات لاختبار فهمك';
        this.meta = { questions: '5-10', difficulty: 'متوسط' };
    }

    render(container, question, index, total) {
        const letters = ['A', 'B', 'C', 'D'];
        const optionsHTML = question.options.map((opt, i) => `
            <button class="option-btn" onclick="quizGame.answer(${i})" data-index="${i}">
                <span class="option-letter">${letters[i]}</span>
                <span class="option-text">${opt}</span>
            </button>
        `).join('');

        container.innerHTML = `
            <div class="question-card">
                <div class="question-number">السؤال ${index + 1} من ${total} 🎯</div>
                <div class="question-text">${question.text}</div>
                <div class="options-list">${optionsHTML}</div>
                <div id="feedbackArea"></div>
            </div>
        `;
    }

    answer(selectedIndex) {
        const question = gameEngine.questions[gameEngine.currentIndex];
        const correctIndex = question.correct;
        const isCorrect = selectedIndex === correctIndex;
        const points = isCorrect ? 1 : 0;

        // Disable all buttons
        const buttons = document.querySelectorAll('.option-btn');
        buttons.forEach((btn, i) => {
            btn.classList.add('disabled');
            btn.onclick = null;
            if (i === correctIndex) {
                btn.classList.add('correct');
            }
            if (i === selectedIndex && !isCorrect) {
                btn.classList.add('wrong');
            }
        });

        // Show feedback
        const feedbackArea = document.getElementById('feedbackArea');
        if (isCorrect) {
            feedbackArea.innerHTML = `
                <div class="feedback-box correct">
                    <span class="feedback-icon">✅</span>
                    <span class="feedback-text">إجابة صحيحة! أحسنت! 🎉</span>
                    ${question.explanation ? `<div class="feedback-explanation">💡 ${question.explanation}</div>` : ''}
                </div>
                <button class="btn btn-primary next-btn" onclick="gameEngine.nextQuestion()">التالي ←</button>
            `;
        } else {
            feedbackArea.innerHTML = `
                <div class="feedback-box wrong">
                    <span class="feedback-icon">❌</span>
                    <span class="feedback-text">ليست الإجابة الصحيحة</span>
                    <div class="feedback-explanation">
                        ✅ الإجابة الصحيحة: <strong>${question.options[correctIndex]}</strong>
                        ${question.explanation ? `<br>💡 ${question.explanation}` : ''}
                    </div>
                </div>
                <button class="btn btn-primary next-btn" onclick="gameEngine.nextQuestion()">التالي ←</button>
            `;
        }

        gameEngine.recordAnswer(isCorrect, points, {
            maxPoints: 1,
            selected: question.options[selectedIndex],
            correct: question.options[correctIndex]
        });
    }
}

const quizGame = new QuizGame();
