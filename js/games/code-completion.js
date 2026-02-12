/* ========================================
   Code Completion Game
   ======================================== */

class CodeCompletionGame {
    constructor() {
        this.name = 'أكمل الكود';
        this.nameEn = 'code-completion';
        this.icon = '💻';
        this.description = 'أكمل الأجزاء الناقصة في الكود';
        this.meta = { questions: '5-7', difficulty: 'متوسط - صعب' };
    }

    render(container, question, index, total) {
        // Build code display with blanks
        let codeHTML = '';
        question.codeLines.forEach((line, i) => {
            if (line.blank) {
                codeHTML += `<div class="code-line">${line.before}<input class="code-input" id="blank_${i}" data-line="${i}" placeholder="${line.placeholder || '...'}" autocomplete="off" spellcheck="false">${line.after || ''}</div>`;
            } else {
                codeHTML += `<div class="code-line">${this.escapeHtml(line.text)}</div>`;
            }
        });

        container.innerHTML = `
            <div class="question-card">
                <div class="question-number">التمرين ${index + 1} من ${total} 💻</div>
                <div class="question-text">${question.text}</div>
                <div class="code-block">${codeHTML}</div>
                <button class="btn btn-secondary submit-code-btn" onclick="codeCompletionGame.checkAnswers()">✓ تحقق من الإجابات</button>
                <div id="feedbackArea"></div>
            </div>
        `;

        // Focus first input
        const firstInput = container.querySelector('.code-input');
        if (firstInput) firstInput.focus();
    }

    checkAnswers() {
        const question = gameEngine.questions[gameEngine.currentIndex];
        let allCorrect = true;
        let correctCount = 0;
        let totalBlanks = 0;

        question.codeLines.forEach((line, i) => {
            if (line.blank) {
                totalBlanks++;
                const input = document.getElementById(`blank_${i}`);
                if (!input) return;

                const userAnswer = input.value.trim();
                const acceptedAnswers = Array.isArray(line.answer) ? line.answer : [line.answer];
                const isCorrect = acceptedAnswers.some(a =>
                    userAnswer.toLowerCase().replace(/\s+/g, '') === a.toLowerCase().replace(/\s+/g, '')
                );

                input.disabled = true;
                if (isCorrect) {
                    input.classList.add('correct');
                    correctCount++;
                } else {
                    input.classList.add('wrong');
                    allCorrect = false;
                }
            }
        });

        // Disable submit button
        document.querySelector('.submit-code-btn').disabled = true;
        document.querySelector('.submit-code-btn').style.opacity = '0.5';

        const points = correctCount;
        const isCorrect = allCorrect;

        const feedbackArea = document.getElementById('feedbackArea');
        if (allCorrect) {
            feedbackArea.innerHTML = `
                <div class="feedback-box correct">
                    <span class="feedback-icon">✅</span>
                    <span class="feedback-text">ممتاز! كل الإجابات صحيحة! 🎉</span>
                    ${question.explanation ? `<div class="feedback-explanation">💡 ${question.explanation}</div>` : ''}
                </div>
                <button class="btn btn-primary next-btn" onclick="gameEngine.nextQuestion()">التالي ←</button>
            `;
        } else {
            // Show correct answers
            let answersHTML = '';
            question.codeLines.forEach((line, i) => {
                if (line.blank) {
                    const input = document.getElementById(`blank_${i}`);
                    if (input && input.classList.contains('wrong')) {
                        const correctAnswer = Array.isArray(line.answer) ? line.answer[0] : line.answer;
                        answersHTML += `<li>السطر ${i + 1}: الإجابة الصحيحة هي <code style="background:#eee;padding:2px 6px;border-radius:3px;direction:ltr">${correctAnswer}</code></li>`;
                    }
                }
            });

            feedbackArea.innerHTML = `
                <div class="feedback-box ${correctCount > 0 ? 'partial' : 'wrong'}">
                    <span class="feedback-icon">${correctCount > 0 ? '⚠️' : '❌'}</span>
                    <span class="feedback-text">${correctCount} من ${totalBlanks} إجابات صحيحة</span>
                    <div class="feedback-explanation">
                        <ul style="margin-top:0.5rem;padding-right:1rem;">${answersHTML}</ul>
                        ${question.explanation ? `💡 ${question.explanation}` : ''}
                    </div>
                </div>
                <button class="btn btn-primary next-btn" onclick="gameEngine.nextQuestion()">التالي ←</button>
            `;
        }

        gameEngine.recordAnswer(isCorrect, points, { maxPoints: totalBlanks });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

const codeCompletionGame = new CodeCompletionGame();
