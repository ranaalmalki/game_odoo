/* ========================================
   Game Engine - Core Logic
   ======================================== */

class GameEngine {
    constructor() {
        this.currentGame = null;
        this.currentTopic = null;
        this.currentGameType = null;
        this.questions = [];
        this.currentIndex = 0;
        this.score = 0;
        this.maxScore = 0;
        this.answers = [];
        this.startTime = null;
    }

    /**
     * Start a new game
     */
    startGame(topic, gameType, questions) {
        this.currentTopic = topic;
        this.currentGameType = gameType;
        this.questions = this.shuffleArray([...questions]);
        this.currentIndex = 0;
        this.score = 0;
        this.maxScore = 0;
        this.answers = [];
        this.startTime = Date.now();

        this.updateProgress();
        this.showQuestion();
    }

    /**
     * Show current question
     */
    showQuestion() {
        if (this.currentIndex >= this.questions.length) {
            this.endGame();
            return;
        }

        const question = this.questions[this.currentIndex];
        const container = document.getElementById('gameContent');

        if (this.currentGame && typeof this.currentGame.render === 'function') {
            this.currentGame.render(container, question, this.currentIndex, this.questions.length);
        }

        this.updateProgress();
    }

    /**
     * Record answer and move to next
     */
    recordAnswer(isCorrect, points, details) {
        this.answers.push({
            questionIndex: this.currentIndex,
            question: this.questions[this.currentIndex],
            isCorrect,
            points,
            details
        });

        this.score += points;
        this.maxScore += (details && details.maxPoints) || 1;

        this.updateScoreDisplay();
    }

    /**
     * Move to next question
     */
    nextQuestion() {
        this.currentIndex++;
        this.showQuestion();
    }

    /**
     * Update progress bar
     */
    updateProgress() {
        const total = this.questions.length;
        const current = this.currentIndex + 1;
        const pct = (this.currentIndex / total) * 100;

        const fill = document.getElementById('progressFill');
        const text = document.getElementById('progressText');

        if (fill) fill.style.width = pct + '%';
        if (text) text.textContent = `${current} / ${total}`;
    }

    /**
     * Update score display
     */
    updateScoreDisplay() {
        const scoreEl = document.querySelector('#gameScore .score-value');
        if (scoreEl) {
            scoreEl.textContent = this.score;
        }

        // Show floating points animation
        this.showPointsPopup(this.answers[this.answers.length - 1].points);
    }

    /**
     * Show floating points animation
     */
    showPointsPopup(points) {
        if (points <= 0) return;
        const popup = document.createElement('div');
        popup.className = 'points-popup';
        popup.textContent = `+${points} ⭐`;
        document.body.appendChild(popup);
        setTimeout(() => popup.remove(), 1500);
    }

    /**
     * End the game and show results
     */
    endGame() {
        const elapsed = Date.now() - this.startTime;
        const correctCount = this.answers.filter(a => a.isCorrect).length;
        const totalCount = this.questions.length;
        const percentage = Math.round((correctCount / totalCount) * 100);

        // Determine grade
        let grade, gradeEmoji, gradeMsg;
        if (percentage >= 90) {
            grade = 'excellent';
            gradeEmoji = '🏆';
            gradeMsg = 'ممتاز! أداء رائع!';
        } else if (percentage >= 70) {
            grade = 'good';
            gradeEmoji = '🎉';
            gradeMsg = 'جيد جداً! استمر!';
        } else if (percentage >= 50) {
            grade = 'okay';
            gradeEmoji = '💪';
            gradeMsg = 'جيد، يمكنك التحسن أكثر!';
        } else {
            grade = 'review';
            gradeEmoji = '📚';
            gradeMsg = 'يحتاج مراجعة - لا تقلق، المحاولة مرة أخرى ستحسن نتيجتك!';
        }

        // Identify strengths and weaknesses
        const strengths = [];
        const weaknesses = [];

        this.answers.forEach(a => {
            const q = a.question;
            const concept = q.concept || q.text || '';
            if (a.isCorrect) {
                strengths.push(concept);
            } else {
                weaknesses.push(concept);
            }
        });

        // Save progress
        this.saveProgress({
            topic: this.currentTopic,
            gameType: this.currentGameType,
            score: this.score,
            maxScore: this.maxScore,
            correctCount,
            totalCount,
            percentage,
            grade,
            elapsed,
            date: new Date().toISOString()
        });

        // Record for spaced repetition
        if (typeof spacedRepetition !== 'undefined') {
            spacedRepetition.recordStudy(this.currentTopic);
        }

        // Show results
        this.renderResults({
            gradeEmoji,
            gradeMsg,
            grade,
            correctCount,
            totalCount,
            percentage,
            score: this.score,
            elapsed,
            strengths: strengths.slice(0, 5),
            weaknesses: weaknesses.slice(0, 5)
        });
    }

    /**
     * Render results screen
     */
    renderResults(data) {
        app.showScreen('resultsScreen');

        const header = document.getElementById('resultsHeader');
        header.innerHTML = `
            <div class="result-emoji">${data.gradeEmoji}</div>
            <h2>${data.gradeMsg}</h2>
            <p class="result-subtitle">${data.percentage}% إجابات صحيحة</p>
        `;

        const minutes = Math.floor(data.elapsed / 60000);
        const seconds = Math.floor((data.elapsed % 60000) / 1000);

        const stats = document.getElementById('resultsStats');
        stats.innerHTML = `
            <div class="result-stat">
                <div class="stat-number">${data.correctCount}/${data.totalCount}</div>
                <div class="stat-label">إجابات صحيحة</div>
            </div>
            <div class="result-stat">
                <div class="stat-number">${data.score}</div>
                <div class="stat-label">النقاط</div>
            </div>
            <div class="result-stat">
                <div class="stat-number">${minutes}:${String(seconds).padStart(2, '0')}</div>
                <div class="stat-label">الوقت</div>
            </div>
        `;

        const details = document.getElementById('resultsDetails');
        let detailsHTML = '';

        if (data.strengths.length > 0) {
            detailsHTML += `
                <div class="result-section">
                    <h4>✅ نقاط القوة</h4>
                    <ul>${data.strengths.map(s => `<li>✓ ${s}</li>`).join('')}</ul>
                </div>
            `;
        }

        if (data.weaknesses.length > 0) {
            detailsHTML += `
                <div class="result-section">
                    <h4>📝 نقاط التحسين</h4>
                    <ul>${data.weaknesses.map(w => `<li>• ${w}</li>`).join('')}</ul>
                </div>
            `;
        }

        // Recommendation
        let recommendation;
        if (data.percentage >= 90) {
            recommendation = '🚀 أنت جاهز/ة للانتقال للموضوع التالي!';
        } else if (data.percentage >= 70) {
            recommendation = '💡 راجع نقاط التحسين ثم انتقل للموضوع التالي';
        } else {
            recommendation = '📖 يفضل مراجعة الموضوع والمحاولة مرة أخرى';
        }

        detailsHTML += `
            <div class="result-section">
                <h4>💡 التوصية</h4>
                <p style="font-size: 0.9rem; color: var(--text-secondary);">${recommendation}</p>
            </div>
        `;

        details.innerHTML = detailsHTML;

        // Confetti for excellent results
        if (data.percentage >= 90) {
            this.showConfetti();
        }
    }

    /**
     * Save progress to localStorage
     */
    saveProgress(data) {
        const history = JSON.parse(localStorage.getItem('odoo_game_history') || '[]');
        history.push(data);
        localStorage.setItem('odoo_game_history', JSON.stringify(history));

        // Update total score
        const totalScore = history.reduce((sum, h) => sum + h.score, 0);
        localStorage.setItem('odoo_total_score', totalScore);

        // Update streak
        this.updateStreak();
    }

    /**
     * Update daily streak
     */
    updateStreak() {
        const today = new Date().toDateString();
        const lastPlay = localStorage.getItem('odoo_last_play_date');
        let streak = parseInt(localStorage.getItem('odoo_streak') || '0');

        if (lastPlay === today) {
            // Already played today
        } else {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            if (lastPlay === yesterday.toDateString()) {
                streak++;
            } else {
                streak = 1;
            }
        }

        localStorage.setItem('odoo_last_play_date', today);
        localStorage.setItem('odoo_streak', streak);
    }

    /**
     * Show confetti effect
     */
    showConfetti() {
        const container = document.createElement('div');
        container.className = 'confetti-container';
        document.body.appendChild(container);

        const colors = ['#714B67', '#017E84', '#E8963F', '#28A745', '#FFC107', '#DC3545'];
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: absolute;
                width: ${Math.random() * 10 + 5}px;
                height: ${Math.random() * 10 + 5}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}%;
                top: -10px;
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                animation: confettiFall ${Math.random() * 2 + 2}s ease forwards;
                animation-delay: ${Math.random() * 0.5}s;
            `;
            container.appendChild(confetti);
        }

        // Add confetti animation dynamically
        if (!document.getElementById('confettiStyle')) {
            const style = document.createElement('style');
            style.id = 'confettiStyle';
            style.textContent = `
                @keyframes confettiFall {
                    0% { transform: translateY(0) rotate(0deg); opacity: 1; }
                    100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }

        setTimeout(() => container.remove(), 4000);
    }

    /**
     * Utility: Shuffle array (Fisher-Yates)
     */
    shuffleArray(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }
}

// Global instance
const gameEngine = new GameEngine();
