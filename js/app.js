/* ========================================
   App Controller - Main Application Logic
   ======================================== */

class App {
    constructor() {
        this.topics = [
            moduleStructureContent,
            odooArchitectureContent,
            modelsFieldsContent,
            viewsXmlContent,
            securityAccessContent,
            ormApiContent
        ];

        this.gameTypes = [
            { key: 'quiz', game: quizGame, contentKey: 'quiz' },
            { key: 'true-false', game: trueFalseGame, contentKey: 'trueFalse' },
            { key: 'code-completion', game: codeCompletionGame, contentKey: 'codeCompletion' },
            { key: 'debug-challenge', game: debugChallengeGame, contentKey: 'debugChallenge' },
            { key: 'concept-matching', game: conceptMatchingGame, contentKey: 'conceptMatching' },
            { key: 'scenario', game: scenarioGame, contentKey: 'scenario' },
            { key: 'flashcards', game: flashcardsGame, contentKey: 'flashcards' },
            { key: 'final-boss', game: finalBossGame, contentKey: 'finalBoss' }
        ];

        this.currentTopic = null;

        this.init();
    }

    init() {
        this.renderTopics();
        this.updateHeaderStats();
        this.checkReminders();
    }

    /* ---- Navigation ---- */

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        const target = document.getElementById(screenId);
        if (target) {
            target.classList.add('active');
            // Re-trigger animation
            target.style.animation = 'none';
            target.offsetHeight; // reflow
            target.style.animation = '';
        }
    }

    showHome() {
        this.showScreen('homeScreen');
        this.updateHeaderStats();
        this.checkReminders();
    }

    showGameTypes() {
        if (!this.currentTopic) return;
        this.showScreen('gameTypeScreen');
        document.getElementById('selectedTopicTitle').textContent =
            `${this.currentTopic.icon} ${this.currentTopic.title}`;
        this.renderGameTypes();
    }

    /* ---- Render Topics ---- */

    renderTopics() {
        const grid = document.getElementById('topicsGrid');
        grid.innerHTML = this.topics.map(topic => {
            const progress = this.getTopicProgress(topic.id);
            return `
                <div class="topic-card" onclick="app.selectTopic('${topic.id}')">
                    <div class="topic-icon">${topic.icon}</div>
                    <div class="topic-title">${topic.title}</div>
                    <div class="topic-desc">${topic.description}</div>
                    <div class="topic-progress">
                        <div class="mini-bar">
                            <div class="mini-fill" style="width: ${progress}%"></div>
                        </div>
                        <span>${progress}%</span>
                    </div>
                </div>
            `;
        }).join('');
    }

    /* ---- Select Topic ---- */

    selectTopic(topicId) {
        this.currentTopic = this.topics.find(t => t.id === topicId);
        if (!this.currentTopic) return;
        this.showGameTypes();
    }

    /* ---- Render Game Types ---- */

    renderGameTypes() {
        const grid = document.getElementById('gameTypesGrid');
        grid.innerHTML = this.gameTypes.map(gt => {
            const game = gt.game;
            const content = this.currentTopic[gt.contentKey];
            const hasContent = content && content.length > 0;
            const questionsCount = hasContent ? content.length : 0;

            return `
                <div class="game-type-card ${!hasContent ? 'disabled' : ''}"
                     onclick="${hasContent ? `app.startGame('${gt.key}')` : ''}"
                     style="${!hasContent ? 'opacity:0.4;cursor:default;' : ''}">
                    <div class="game-icon">${game.icon}</div>
                    <div class="game-name">${game.name}</div>
                    <div class="game-desc">${game.description}</div>
                    <div class="game-meta">
                        <span>📊 ${questionsCount} ${questionsCount === 1 ? 'سؤال' : 'أسئلة'}</span>
                        <span>📈 ${game.meta.difficulty}</span>
                    </div>
                </div>
            `;
        }).join('');
    }

    /* ---- Start Game ---- */

    startGame(gameTypeKey) {
        const gt = this.gameTypes.find(g => g.key === gameTypeKey);
        if (!gt) return;

        const content = this.currentTopic[gt.contentKey];
        if (!content || content.length === 0) return;

        // Set current game on engine
        gameEngine.currentGame = gt.game;

        // Reset score display
        document.querySelector('#gameScore .score-value').textContent = '0';

        this.showScreen('gameScreen');
        gameEngine.startGame(this.currentTopic.id, gameTypeKey, content);
    }

    /* ---- Play Again ---- */

    playAgain() {
        if (gameEngine.currentGameType && this.currentTopic) {
            this.startGame(gameEngine.currentGameType);
        }
    }

    /* ---- Confirm Exit ---- */

    confirmExit() {
        if (confirm('هل تريد الخروج من اللعبة الحالية؟')) {
            this.showGameTypes();
        }
    }

    /* ---- Topic Progress ---- */

    getTopicProgress(topicId) {
        const history = JSON.parse(localStorage.getItem('odoo_game_history') || '[]');
        const topicGames = history.filter(h => h.topic === topicId);
        if (topicGames.length === 0) return 0;

        // Calculate average percentage across all games played for this topic
        const avgPct = topicGames.reduce((sum, g) => sum + g.percentage, 0) / topicGames.length;
        return Math.round(avgPct);
    }

    /* ---- Header Stats ---- */

    updateHeaderStats() {
        const totalScore = parseInt(localStorage.getItem('odoo_total_score') || '0');
        const streak = parseInt(localStorage.getItem('odoo_streak') || '0');

        document.querySelector('#totalScore .stat-value').textContent = totalScore;
        document.querySelector('#streak .stat-value').textContent = streak;
    }

    /* ---- Reminders ---- */

    checkReminders() {
        const dueReviews = spacedRepetition.getDueReviews();
        const remindersSection = document.getElementById('reminders');
        const reminderList = document.getElementById('reminderList');

        if (dueReviews.length === 0) {
            remindersSection.style.display = 'none';
            return;
        }

        remindersSection.style.display = 'block';
        reminderList.innerHTML = dueReviews.map(review => {
            const topic = this.topics.find(t => t.id === review.topicId);
            if (!topic) return '';
            return `
                <div class="reminder-item">
                    <span class="topic-name">${topic.icon} ${topic.title}</span>
                    <span style="font-size:0.8rem;color:var(--text-light);">منذ ${review.daysSinceStudy} يوم</span>
                    <button class="review-btn" onclick="app.selectTopic('${review.topicId}')">
                        🎮 راجع الآن
                    </button>
                </div>
            `;
        }).join('');
    }
}

// Initialize app
const app = new App();
