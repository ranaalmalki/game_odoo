/* ========================================
   Flashcards Game
   ======================================== */

class FlashcardsGame {
    constructor() {
        this.name = 'بطاقات تذكير';
        this.nameEn = 'flashcards';
        this.icon = '🃏';
        this.description = 'بطاقات سؤال وجواب لتقوية الذاكرة';
        this.meta = { questions: '8-12', difficulty: 'سهل' };
        this.isFlipped = false;
    }

    render(container, question, index, total) {
        this.isFlipped = false;

        container.innerHTML = `
            <div class="question-card" style="background:transparent;box-shadow:none;padding:0;">
                <div class="question-number" style="text-align:center;">البطاقة ${index + 1} من ${total} 🃏</div>

                <div class="flashcard" id="flashcard" onclick="flashcardsGame.flip()">
                    <div class="flashcard-inner">
                        <div class="flashcard-front">
                            <div class="flashcard-label">❓ السؤال</div>
                            <div class="flashcard-text">${question.front}</div>
                            <div class="flashcard-hint">انقر لرؤية الإجابة</div>
                        </div>
                        <div class="flashcard-back">
                            <div class="flashcard-label">✅ الإجابة</div>
                            <div class="flashcard-text">${question.back}</div>
                            ${question.extra ? `<div style="margin-top:0.5rem;font-size:0.85rem;opacity:0.8;">💡 ${question.extra}</div>` : ''}
                        </div>
                    </div>
                </div>

                <div id="flashcardControls" style="display:none;">
                    <p style="text-align:center;margin-bottom:0.75rem;color:var(--text-secondary);font-size:0.9rem;">هل كنت تعرف الإجابة؟</p>
                    <div class="flashcard-controls">
                        <button class="fc-btn knew" onclick="flashcardsGame.answer(true)">✅ كنت أعرف</button>
                        <button class="fc-btn didnt-know" onclick="flashcardsGame.answer(false)">❌ لم أكن أعرف</button>
                    </div>
                </div>
            </div>
        `;
    }

    flip() {
        if (this.isFlipped) return;
        this.isFlipped = true;

        const card = document.getElementById('flashcard');
        card.classList.add('flipped');
        card.style.cursor = 'default';

        // Show controls after flip animation
        setTimeout(() => {
            document.getElementById('flashcardControls').style.display = 'block';
        }, 600);
    }

    answer(knew) {
        const points = knew ? 1 : 0;
        gameEngine.recordAnswer(knew, points, { maxPoints: 1 });

        // Quick visual feedback
        const controls = document.getElementById('flashcardControls');
        controls.innerHTML = knew
            ? '<p style="text-align:center;color:var(--success);font-weight:700;">🎉 ممتاز!</p>'
            : '<p style="text-align:center;color:var(--danger);font-weight:700;">📝 لا بأس، ستتذكرها في المرة القادمة!</p>';

        setTimeout(() => gameEngine.nextQuestion(), 1000);
    }
}

const flashcardsGame = new FlashcardsGame();
