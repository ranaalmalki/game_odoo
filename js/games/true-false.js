/* ========================================
   True/False Game
   ======================================== */

class TrueFalseGame {
    constructor() {
        this.name = 'صح أم خطأ';
        this.nameEn = 'true-false';
        this.icon = '✅❌';
        this.description = 'حدد إذا كانت العبارة صحيحة أم خاطئة مع التصحيح';
        this.meta = { questions: '8-10', difficulty: 'سهل - متوسط' };
    }

    render(container, question, index, total) {
        container.innerHTML = `
            <div class="question-card">
                <div class="question-number">العبارة ${index + 1} من ${total} 🎯</div>
                <div class="question-text">${question.text}</div>
                <div class="tf-buttons">
                    <button class="tf-btn true-btn" onclick="trueFalseGame.answer(true)">
                        ✅ صح
                    </button>
                    <button class="tf-btn false-btn" onclick="trueFalseGame.answer(false)">
                        ❌ خطأ
                    </button>
                </div>
                <div id="feedbackArea"></div>
            </div>
        `;
    }

    answer(userAnswer) {
        const question = gameEngine.questions[gameEngine.currentIndex];
        const isCorrect = userAnswer === question.correct;
        const points = isCorrect ? 1 : 0;

        // Disable buttons and show result
        const buttons = document.querySelectorAll('.tf-btn');
        buttons.forEach(btn => {
            btn.onclick = null;
            btn.style.pointerEvents = 'none';
        });

        const trueBtn = document.querySelector('.true-btn');
        const falseBtn = document.querySelector('.false-btn');

        if (userAnswer === true) {
            trueBtn.classList.add(isCorrect ? 'selected-correct' : 'selected-wrong');
        } else {
            falseBtn.classList.add(isCorrect ? 'selected-correct' : 'selected-wrong');
        }

        const feedbackArea = document.getElementById('feedbackArea');
        if (isCorrect) {
            feedbackArea.innerHTML = `
                <div class="feedback-box correct">
                    <span class="feedback-icon">✅</span>
                    <span class="feedback-text">صحيح! أحسنت! 🎉</span>
                    ${question.explanation ? `<div class="feedback-explanation">💡 ${question.explanation}</div>` : ''}
                </div>
                <button class="btn btn-primary next-btn" onclick="gameEngine.nextQuestion()">التالي ←</button>
            `;
        } else {
            feedbackArea.innerHTML = `
                <div class="feedback-box wrong">
                    <span class="feedback-icon">❌</span>
                    <span class="feedback-text">العبارة ${question.correct ? 'صحيحة' : 'خاطئة'}</span>
                </div>
                ${question.correction ? `
                <div class="correction-box">
                    <div class="correction-title">📝 التصحيح:</div>
                    <div class="correction-text">${question.correction}</div>
                </div>
                ` : ''}
                <button class="btn btn-primary next-btn" onclick="gameEngine.nextQuestion()">التالي ←</button>
            `;
        }

        gameEngine.recordAnswer(isCorrect, points, { maxPoints: 1 });
    }
}

const trueFalseGame = new TrueFalseGame();
