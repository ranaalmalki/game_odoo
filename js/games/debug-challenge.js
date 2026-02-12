/* ========================================
   Debug Challenge Game
   ======================================== */

class DebugChallengeGame {
    constructor() {
        this.name = 'اكتشف الخطأ';
        this.nameEn = 'debug-challenge';
        this.icon = '🐛';
        this.description = 'اكتشف الأخطاء في الكود وصححها';
        this.meta = { questions: '5-7', difficulty: 'متوسط - صعب' };
        this.selectedLines = new Set();
    }

    render(container, question, index, total) {
        this.selectedLines = new Set();

        const codeHTML = question.codeLines.map((line, i) =>
            `<span class="debug-line" data-line="${i}" onclick="debugChallengeGame.toggleLine(${i})">${this.escapeHtml(line)}</span>`
        ).join('\n');

        container.innerHTML = `
            <div class="question-card">
                <div class="question-number">التحدي ${index + 1} من ${total} 🐛</div>
                <div class="question-text">${question.text}</div>
                <div class="debug-instruction">🔍 انقر على السطر/الأسطر التي تحتوي على أخطاء</div>
                <div class="debug-code"><pre>${codeHTML}</pre></div>
                ${question.needsCorrection ? `
                    <div style="margin-top:1rem;">
                        <label style="font-weight:600;display:block;margin-bottom:0.5rem;">✏️ اكتب التصحيح:</label>
                        <input class="debug-answer-input" id="debugCorrection" placeholder="اكتب الكود الصحيح هنا..." />
                    </div>
                ` : ''}
                <button class="btn btn-secondary submit-code-btn" onclick="debugChallengeGame.checkAnswer()" style="margin-top:1rem;">✓ تحقق</button>
                <div id="feedbackArea"></div>
            </div>
        `;
    }

    toggleLine(lineIndex) {
        const lineEl = document.querySelector(`.debug-line[data-line="${lineIndex}"]`);
        if (!lineEl) return;

        if (this.selectedLines.has(lineIndex)) {
            this.selectedLines.delete(lineIndex);
            lineEl.classList.remove('selected');
        } else {
            this.selectedLines.add(lineIndex);
            lineEl.classList.add('selected');
        }
    }

    checkAnswer() {
        const question = gameEngine.questions[gameEngine.currentIndex];
        const errorLines = new Set(question.errorLines);

        // Check if user found the error lines
        let correctLines = 0;
        let totalErrors = errorLines.size;

        // Highlight correct and wrong selections
        document.querySelectorAll('.debug-line').forEach((el, i) => {
            el.onclick = null;
            if (errorLines.has(i)) {
                el.classList.add('is-error');
                if (this.selectedLines.has(i)) {
                    correctLines++;
                }
            } else if (this.selectedLines.has(i)) {
                // User selected a non-error line
            } else {
                el.classList.add('is-correct');
            }
        });

        // Check correction if needed
        let correctionCorrect = true;
        if (question.needsCorrection) {
            const userCorrection = document.getElementById('debugCorrection').value.trim();
            const acceptedCorrections = Array.isArray(question.correctCode) ? question.correctCode : [question.correctCode];
            correctionCorrect = acceptedCorrections.some(c =>
                userCorrection.replace(/\s+/g, '').toLowerCase() === c.replace(/\s+/g, '').toLowerCase()
            );
        }

        const foundAllErrors = correctLines === totalErrors && this.selectedLines.size === totalErrors;
        const isCorrect = foundAllErrors && correctionCorrect;
        const points = isCorrect ? 2 : (correctLines > 0 ? 1 : 0);

        // Disable submit
        document.querySelector('.submit-code-btn').disabled = true;
        document.querySelector('.submit-code-btn').style.opacity = '0.5';

        const feedbackArea = document.getElementById('feedbackArea');
        if (isCorrect) {
            feedbackArea.innerHTML = `
                <div class="feedback-box correct">
                    <span class="feedback-icon">✅</span>
                    <span class="feedback-text">ممتاز! اكتشفت الخطأ وصححته! 🎉</span>
                    ${question.explanation ? `<div class="feedback-explanation">💡 ${question.explanation}</div>` : ''}
                </div>
                <button class="btn btn-primary next-btn" onclick="gameEngine.nextQuestion()">التالي ←</button>
            `;
        } else {
            feedbackArea.innerHTML = `
                <div class="feedback-box wrong">
                    <span class="feedback-icon">❌</span>
                    <span class="feedback-text">اكتشفت ${correctLines} من ${totalErrors} أخطاء</span>
                    <div class="feedback-explanation">
                        ✅ الكود الصحيح: <code style="background:#eee;padding:2px 6px;border-radius:3px;direction:ltr">${Array.isArray(question.correctCode) ? question.correctCode[0] : question.correctCode}</code>
                        ${question.explanation ? `<br>💡 ${question.explanation}` : ''}
                    </div>
                </div>
                <button class="btn btn-primary next-btn" onclick="gameEngine.nextQuestion()">التالي ←</button>
            `;
        }

        gameEngine.recordAnswer(isCorrect, points, { maxPoints: 2 });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

const debugChallengeGame = new DebugChallengeGame();
