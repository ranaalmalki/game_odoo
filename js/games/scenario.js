/* ========================================
   Scenario Game (Real-world Problems)
   ======================================== */

class ScenarioGame {
    constructor() {
        this.name = 'سيناريو عملي';
        this.nameEn = 'scenario';
        this.icon = '🏗️';
        this.description = 'حل مشكلة حقيقية باستخدام ما تعلمته';
        this.meta = { questions: '3-5', difficulty: 'صعب' };
    }

    render(container, question, index, total) {
        const tasksHTML = question.tasks.map((task, i) => `
            <div class="scenario-task">
                <div class="task-label">المهمة ${i + 1}: ${task.label}</div>
                <textarea class="scenario-textarea" id="task_${i}" placeholder="${task.placeholder || 'اكتب الكود هنا...'}" spellcheck="false"></textarea>
            </div>
        `).join('');

        container.innerHTML = `
            <div class="question-card">
                <div class="question-number">السيناريو ${index + 1} من ${total} 🏗️</div>
                <div class="scenario-box">
                    <div class="scenario-title">📋 ${question.title}</div>
                    <div class="scenario-desc">${question.description}</div>
                </div>
                <div class="scenario-tasks">${tasksHTML}</div>
                <button class="btn btn-secondary submit-code-btn" onclick="scenarioGame.checkAnswers()">✓ تحقق من الحل</button>
                <div id="feedbackArea"></div>
            </div>
        `;
    }

    checkAnswers() {
        const question = gameEngine.questions[gameEngine.currentIndex];
        let correctTasks = 0;
        let totalTasks = question.tasks.length;
        let feedbackDetails = [];

        question.tasks.forEach((task, i) => {
            const textarea = document.getElementById(`task_${i}`);
            const userAnswer = textarea.value.trim();
            textarea.disabled = true;

            // Check answer with accepted keywords/patterns
            let isTaskCorrect = false;
            if (task.keywords) {
                const matchCount = task.keywords.filter(kw =>
                    userAnswer.toLowerCase().includes(kw.toLowerCase())
                ).length;
                isTaskCorrect = matchCount >= task.minKeywords || matchCount >= Math.ceil(task.keywords.length * 0.6);
            }

            if (task.acceptedAnswers) {
                isTaskCorrect = task.acceptedAnswers.some(a =>
                    userAnswer.replace(/\s+/g, '').toLowerCase().includes(a.replace(/\s+/g, '').toLowerCase())
                );
            }

            if (isTaskCorrect) {
                correctTasks++;
                textarea.style.borderColor = 'var(--success)';
                feedbackDetails.push(`✅ المهمة ${i + 1}: صحيح!`);
            } else {
                textarea.style.borderColor = 'var(--danger)';
                feedbackDetails.push(`❌ المهمة ${i + 1}: الإجابة المتوقعة: <code style="background:#eee;padding:2px 6px;border-radius:3px;direction:ltr;font-size:0.85rem;">${task.sampleAnswer}</code>`);
            }
        });

        const isCorrect = correctTasks === totalTasks;
        const points = correctTasks >= totalTasks ? 5 : correctTasks * 2;

        // Disable submit
        document.querySelector('.submit-code-btn').disabled = true;
        document.querySelector('.submit-code-btn').style.opacity = '0.5';

        const feedbackArea = document.getElementById('feedbackArea');
        feedbackArea.innerHTML = `
            <div class="feedback-box ${isCorrect ? 'correct' : correctTasks > 0 ? 'partial' : 'wrong'}">
                <span class="feedback-icon">${isCorrect ? '✅' : correctTasks > 0 ? '⚠️' : '❌'}</span>
                <span class="feedback-text">${correctTasks} من ${totalTasks} مهام صحيحة ${isCorrect ? '🎉' : ''}</span>
                <div class="feedback-explanation">
                    ${feedbackDetails.join('<br>')}
                    ${question.explanation ? `<br><br>💡 ${question.explanation}` : ''}
                </div>
            </div>
            <button class="btn btn-primary next-btn" onclick="gameEngine.nextQuestion()">التالي ←</button>
        `;

        gameEngine.recordAnswer(isCorrect, points, { maxPoints: 5 });
    }
}

const scenarioGame = new ScenarioGame();
