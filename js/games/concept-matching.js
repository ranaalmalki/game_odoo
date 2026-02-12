/* ========================================
   Concept Matching Game
   ======================================== */

class ConceptMatchingGame {
    constructor() {
        this.name = 'ربط المفاهيم';
        this.nameEn = 'concept-matching';
        this.icon = '🔗';
        this.description = 'اربط كل مصطلح بوظيفته الصحيحة';
        this.meta = { questions: '5-8 أزواج', difficulty: 'سهل - متوسط' };
        this.selectedLeft = null;
        this.matchedPairs = new Set();
        this.totalPairs = 0;
        this.correctMatches = 0;
        this.attempts = 0;
    }

    render(container, question, index, total) {
        this.selectedLeft = null;
        this.matchedPairs = new Set();
        this.totalPairs = question.pairs.length;
        this.correctMatches = 0;
        this.attempts = 0;

        // Shuffle right column separately
        const shuffledRight = [...question.pairs]
            .map((p, i) => ({ ...p, originalIndex: i }))
            .sort(() => Math.random() - 0.5);

        const leftHTML = question.pairs.map((p, i) =>
            `<div class="match-item" data-side="left" data-index="${i}" onclick="conceptMatchingGame.selectItem('left', ${i})">${p.term}</div>`
        ).join('');

        const rightHTML = shuffledRight.map((p, i) =>
            `<div class="match-item" data-side="right" data-index="${p.originalIndex}" onclick="conceptMatchingGame.selectItem('right', ${p.originalIndex})">${p.definition}</div>`
        ).join('');

        container.innerHTML = `
            <div class="question-card">
                <div class="question-number">التمرين ${index + 1} من ${total} 🔗</div>
                <div class="question-text">${question.text}</div>
                <div class="matching-container">
                    <div class="matching-column">
                        <h4>📌 المصطلحات</h4>
                        ${leftHTML}
                    </div>
                    <div class="matching-column">
                        <h4>📋 الوظائف</h4>
                        ${rightHTML}
                    </div>
                </div>
                <div id="feedbackArea" style="margin-top:1rem;"></div>
            </div>
        `;
    }

    selectItem(side, index) {
        if (this.matchedPairs.has(index)) return;

        if (side === 'left') {
            // Deselect previous
            document.querySelectorAll('.match-item[data-side="left"]').forEach(el => {
                if (!el.classList.contains('matched')) {
                    el.classList.remove('selected');
                }
            });

            const el = document.querySelector(`.match-item[data-side="left"][data-index="${index}"]`);
            el.classList.add('selected');
            this.selectedLeft = index;
        } else if (side === 'right' && this.selectedLeft !== null) {
            this.attempts++;
            const leftIndex = this.selectedLeft;
            const rightIndex = index;

            const leftEl = document.querySelector(`.match-item[data-side="left"][data-index="${leftIndex}"]`);
            const rightEl = document.querySelector(`.match-item[data-side="right"][data-index="${rightIndex}"]`);

            if (leftIndex === rightIndex) {
                // Correct match
                leftEl.classList.remove('selected');
                leftEl.classList.add('matched');
                rightEl.classList.add('matched');
                this.matchedPairs.add(leftIndex);
                this.correctMatches++;
                this.selectedLeft = null;

                // Check if all matched
                if (this.matchedPairs.size === this.totalPairs) {
                    this.finishRound();
                }
            } else {
                // Wrong match
                rightEl.classList.add('wrong-match');
                setTimeout(() => {
                    rightEl.classList.remove('wrong-match');
                    leftEl.classList.remove('selected');
                }, 800);
                this.selectedLeft = null;
            }
        }
    }

    finishRound() {
        const efficiency = Math.max(0, this.totalPairs - (this.attempts - this.totalPairs));
        const points = Math.max(1, efficiency);
        const isCorrect = true; // They completed all matches

        const feedbackArea = document.getElementById('feedbackArea');
        feedbackArea.innerHTML = `
            <div class="feedback-box correct">
                <span class="feedback-icon">✅</span>
                <span class="feedback-text">ربطت كل المفاهيم بنجاح! 🎉</span>
                <div class="feedback-explanation">💡 عدد المحاولات: ${this.attempts} (الحد الأدنى: ${this.totalPairs})</div>
            </div>
            <button class="btn btn-primary next-btn" onclick="gameEngine.nextQuestion()">التالي ←</button>
        `;

        gameEngine.recordAnswer(isCorrect, points, { maxPoints: this.totalPairs });
    }
}

const conceptMatchingGame = new ConceptMatchingGame();
