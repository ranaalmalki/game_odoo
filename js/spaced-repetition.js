/* ========================================
   Spaced Repetition System
   ======================================== */

class SpacedRepetition {
    constructor() {
        this.storageKey = 'odoo_spaced_repetition';
        this.intervals = [1, 3, 7, 14, 30]; // days
    }

    /**
     * Record that a topic was studied
     */
    recordStudy(topicId) {
        const data = this.getData();
        const now = new Date();

        if (!data[topicId]) {
            data[topicId] = {
                studyCount: 0,
                intervalIndex: 0,
                reviews: []
            };
        }

        data[topicId].studyCount++;
        data[topicId].lastStudied = now.toISOString();

        // Calculate next review date
        const intervalIndex = Math.min(data[topicId].intervalIndex, this.intervals.length - 1);
        const nextReviewDate = new Date(now);
        nextReviewDate.setDate(nextReviewDate.getDate() + this.intervals[intervalIndex]);
        data[topicId].nextReview = nextReviewDate.toISOString();

        // Advance interval for next time
        if (data[topicId].intervalIndex < this.intervals.length - 1) {
            data[topicId].intervalIndex++;
        }

        data[topicId].reviews.push({
            date: now.toISOString(),
            intervalDays: this.intervals[intervalIndex]
        });

        this.saveData(data);
    }

    /**
     * Get topics due for review today
     */
    getDueReviews() {
        const data = this.getData();
        const now = new Date();
        const dueTopics = [];

        for (const [topicId, info] of Object.entries(data)) {
            if (info.nextReview) {
                const reviewDate = new Date(info.nextReview);
                if (reviewDate <= now) {
                    dueTopics.push({
                        topicId,
                        daysSinceStudy: Math.floor((now - new Date(info.lastStudied)) / (1000 * 60 * 60 * 24)),
                        studyCount: info.studyCount,
                        intervalIndex: info.intervalIndex
                    });
                }
            }
        }

        return dueTopics;
    }

    /**
     * Get study history for a topic
     */
    getTopicHistory(topicId) {
        const data = this.getData();
        return data[topicId] || null;
    }

    /**
     * Get all study data
     */
    getData() {
        return JSON.parse(localStorage.getItem(this.storageKey) || '{}');
    }

    /**
     * Save study data
     */
    saveData(data) {
        localStorage.setItem(this.storageKey, JSON.stringify(data));
    }

    /**
     * Reset a topic's interval (when performance is poor)
     */
    resetTopicInterval(topicId) {
        const data = this.getData();
        if (data[topicId]) {
            data[topicId].intervalIndex = 0;
            const now = new Date();
            const nextReviewDate = new Date(now);
            nextReviewDate.setDate(nextReviewDate.getDate() + this.intervals[0]);
            data[topicId].nextReview = nextReviewDate.toISOString();
            this.saveData(data);
        }
    }

    /**
     * Get next review schedule as human-readable text
     */
    getNextReviewText(topicId) {
        const data = this.getData();
        const info = data[topicId];
        if (!info || !info.nextReview) return null;

        const now = new Date();
        const reviewDate = new Date(info.nextReview);
        const diffDays = Math.ceil((reviewDate - now) / (1000 * 60 * 60 * 24));

        if (diffDays <= 0) return 'حان وقت المراجعة! 📢';
        if (diffDays === 1) return 'غداً';
        if (diffDays <= 7) return `بعد ${diffDays} أيام`;
        return `بعد ${diffDays} يوم`;
    }
}

const spacedRepetition = new SpacedRepetition();
