/* ========================================
   Final Boss Game (Comprehensive Challenge)
   ======================================== */

class FinalBossGame {
    constructor() {
        this.name = 'التحدي النهائي';
        this.nameEn = 'final-boss';
        this.icon = '👾';
        this.description = 'تحدٍ شامل يجمع كل المفاهيم - هل أنت مستعد؟';
        this.meta = { questions: '5-8', difficulty: 'صعب جداً' };
        this.phaseIndex = 0;
    }

    render(container, question, index, total) {
        // Final boss has mixed question types
        const type = question.type || 'quiz';

        let questionHTML = '';

        switch (type) {
            case 'quiz':
                questionHTML = this.renderQuiz(question);
                break;
            case 'code':
                questionHTML = this.renderCode(question);
                break;
            case 'true-false':
                questionHTML = this.renderTrueFalse(question);
                break;
            case 'open':
                questionHTML = this.renderOpen(question);
                break;
            default:
                questionHTML = this.renderQuiz(question);
        }

        container.innerHTML = `
            <div class="boss-intro" style="margin-bottom:1rem;padding:1rem;">
                <span style="font-size:2rem;">👾</span>
                <h3 style="font-size:1rem;">التحدي النهائي - المرحلة ${index + 1}/${total}</h3>
            </div>
            <div class="question-card">
                ${questionHTML}
                <div id="feedbackArea"></div>
            </div>
        `;
    }

    renderQuiz(question) {
        const letters = ['A', 'B', 'C', 'D'];
        const optionsHTML = question.options.map((opt, i) => `
            <button class="option-btn" onclick="finalBossGame.answerQuiz(${i})" data-index="${i}">
                <span class="option-letter">${letters[i]}</span>
                <span class="option-text">${opt}</span>
            </button>
        `).join('');

        return `
            <div class="question-text">${question.text}</div>
            <div class="options-list">${optionsHTML}</div>
        `;
    }

    renderCode(question) {
        let codeHTML = '';
        question.codeLines.forEach((line, i) => {
            if (line.blank) {
                codeHTML += `<div class="code-line">${line.before}<input class="code-input" id="boss_blank_${i}" data-line="${i}" placeholder="${line.placeholder || '...'}" autocomplete="off" spellcheck="false">${line.after || ''}</div>`;
            } else {
                codeHTML += `<div class="code-line">${this.escapeHtml(line.text)}</div>`;
            }
        });

        return `
            <div class="question-text">${question.text}</div>
            <div class="code-block">${codeHTML}</div>
            <button class="btn btn-secondary submit-code-btn" onclick="finalBossGame.answerCode()">✓ تحقق</button>
        `;
    }

    renderTrueFalse(question) {
        return `
            <div class="question-text">${question.text}</div>
            <div class="tf-buttons">
                <button class="tf-btn true-btn" onclick="finalBossGame.answerTF(true)">✅ صح</button>
                <button class="tf-btn false-btn" onclick="finalBossGame.answerTF(false)">❌ خطأ</button>
            </div>
        `;
    }

    renderOpen(question) {
        return `
            <div class="question-text">${question.text}</div>
            <textarea class="scenario-textarea" id="bossOpenAnswer" placeholder="${question.placeholder || 'اكتب إجابتك هنا...'}" spellcheck="false"></textarea>
            <button class="btn btn-secondary submit-code-btn" onclick="finalBossGame.answerOpen()" style="margin-top:0.75rem;">✓ تحقق</button>
        `;
    }

    answerQuiz(selectedIndex) {
        const question = gameEngine.questions[gameEngine.currentIndex];
        const isCorrect = selectedIndex === question.correct;
        const points = isCorrect ? 3 : 0;

        const buttons = document.querySelectorAll('.option-btn');
        buttons.forEach((btn, i) => {
            btn.classList.add('disabled');
            btn.onclick = null;
            if (i === question.correct) btn.classList.add('correct');
            if (i === selectedIndex && !isCorrect) btn.classList.add('wrong');
        });

        this.showFeedback(isCorrect, points, 3, question);
        gameEngine.recordAnswer(isCorrect, points, { maxPoints: 3 });
    }

    answerTF(userAnswer) {
        const question = gameEngine.questions[gameEngine.currentIndex];
        const isCorrect = userAnswer === question.correct;
        const points = isCorrect ? 3 : 0;

        document.querySelectorAll('.tf-btn').forEach(btn => {
            btn.onclick = null;
            btn.style.pointerEvents = 'none';
        });

        if (userAnswer) {
            document.querySelector('.true-btn').classList.add(isCorrect ? 'selected-correct' : 'selected-wrong');
        } else {
            document.querySelector('.false-btn').classList.add(isCorrect ? 'selected-correct' : 'selected-wrong');
        }

        this.showFeedback(isCorrect, points, 3, question);
        gameEngine.recordAnswer(isCorrect, points, { maxPoints: 3 });
    }

    answerCode() {
        const question = gameEngine.questions[gameEngine.currentIndex];
        let allCorrect = true;
        let correctCount = 0;
        let totalBlanks = 0;

        question.codeLines.forEach((line, i) => {
            if (line.blank) {
                totalBlanks++;
                const input = document.getElementById(`boss_blank_${i}`);
                if (!input) return;
                const userAnswer = input.value.trim();
                const acceptedAnswers = Array.isArray(line.answer) ? line.answer : [line.answer];
                const isBlankCorrect = acceptedAnswers.some(a =>
                    userAnswer.toLowerCase().replace(/\s+/g, '') === a.toLowerCase().replace(/\s+/g, '')
                );
                input.disabled = true;
                if (isBlankCorrect) {
                    input.classList.add('correct');
                    correctCount++;
                } else {
                    input.classList.add('wrong');
                    allCorrect = false;
                }
            }
        });

        const btn = document.querySelector('.submit-code-btn');
        if (btn) { btn.disabled = true; btn.style.opacity = '0.5'; }

        const points = allCorrect ? 3 : correctCount;
        this.showFeedback(allCorrect, points, 3, question);
        gameEngine.recordAnswer(allCorrect, points, { maxPoints: 3 });
    }

    answerOpen() {
        const question = gameEngine.questions[gameEngine.currentIndex];
        const userAnswer = document.getElementById('bossOpenAnswer').value.trim();
        document.getElementById('bossOpenAnswer').disabled = true;

        const btn = document.querySelector('.submit-code-btn');
        if (btn) { btn.disabled = true; btn.style.opacity = '0.5'; }

        let isCorrect = false;
        if (question.keywords) {
            const matchCount = question.keywords.filter(kw =>
                userAnswer.toLowerCase().includes(kw.toLowerCase())
            ).length;
            isCorrect = matchCount >= (question.minKeywords || Math.ceil(question.keywords.length * 0.5));
        }

        const points = isCorrect ? 3 : 0;
        this.showFeedback(isCorrect, points, 3, question);
        gameEngine.recordAnswer(isCorrect, points, { maxPoints: 3 });
    }

    showFeedback(isCorrect, points, maxPoints, question) {
        const feedbackArea = document.getElementById('feedbackArea');
        feedbackArea.innerHTML = `
            <div class="feedback-box ${isCorrect ? 'correct' : 'wrong'}">
                <span class="feedback-icon">${isCorrect ? '✅' : '❌'}</span>
                <span class="feedback-text">${isCorrect ? 'إجابة صحيحة! +' + points + ' نقاط 🔥' : 'إجابة خاطئة'}</span>
                ${question.explanation ? `<div class="feedback-explanation">💡 ${question.explanation}</div>` : ''}
                ${!isCorrect && question.correctAnswer ? `<div class="feedback-explanation">✅ الإجابة الصحيحة: ${question.correctAnswer}</div>` : ''}
            </div>
            <button class="btn btn-primary next-btn" onclick="gameEngine.nextQuestion()">التالي ←</button>
        `;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

const finalBossGame = new FinalBossGame();
