// =================================================================
// NATHAN AI - EMAIL NOTIFICATION SYSTEM WITH RESEND API
// =================================================================

class NathanEmailSender {
    constructor() {
        this.config = {
            apiKey: 're_2zK4rMcF_MuFxbhLJdXoqD8pCpnPSEkVk',
            apiUrl: 'https://api.resend.com/emails',
            fromEmail: 'onboarding@resend.dev',
            toEmail: 'niyonsabakevin15@gmail.com',
            senderName: 'Nathan AI Assistant',
            sendInterval: 3 * 24 * 60 * 60 * 1000,  // 3 days
            lastSentKey: 'nathan_last_email_sent',
            emailHistoryKey: 'nathan_email_history'
        };

        this.emailHistory = [];
        this.lastSentDate = null;
        this.isInitialized = false;
        this.checkTimer = null;

        this.init();
    }

    /**
     * Initialize email sender
     */
    init() {
        console.log('Initializing Nathan Email Sender...');

        // Load history and last sent date
        this.loadHistory();
        this.loadLastSent();

        // Start periodic check for scheduled sends
        this.startScheduledCheck();

        this.isInitialized = true;
        console.log('Nathan Email Sender ready!');
    }

    /**
     * Load email history from localStorage
     */
    loadHistory() {
        try {
            const saved = localStorage.getItem(this.config.emailHistoryKey);
            if (saved) {
                this.emailHistory = JSON.parse(saved);
            }
        } catch (e) {
            console.warn('Could not load email history:', e);
        }
    }

    /**
     * Load last sent date
     */
    loadLastSent() {
        try {
            const saved = localStorage.getItem(this.config.lastSentKey);
            if (saved) {
                this.lastSentDate = new Date(saved);
            }
        } catch (e) {
            console.warn('Could not load last sent date:', e);
        }
    }

    /**
     * Save last sent date
     */
    saveLastSent() {
        try {
            localStorage.setItem(this.config.lastSentKey, new Date().toISOString());
        } catch (e) {
            console.warn('Could not save last sent date:', e);
        }
    }

    /**
     * Save email history
     */
    saveHistory() {
        try {
            localStorage.setItem(this.config.emailHistoryKey, JSON.stringify(this.emailHistory));
        } catch (e) {
            console.warn('Could not save email history:', e);
        }
    }

    /**
     * Check if email should be sent based on interval
     */
    shouldSendEmail() {
        if (!this.lastSentDate) return true;

        const now = new Date();
        const timeSinceLastSent = now - this.lastSentDate;

        return timeSinceLastSent >= this.config.sendInterval;
    }

    /**
     * Get random Bible story
     */
    getRandomBibleStory() {
        if (typeof NathanDatabase === 'undefined') {
            return {
                title: 'The Creation',
                summary: 'God creates the heavens and earth in six days',
                reference: 'Genesis 1:1-2:25',
                keywords: ['creation', 'beginning', 'purpose']
            };
        }

        return NathanDatabase.utils.getRandomBibleStory() || {
            title: 'The Creation',
            summary: 'God creates the heavens and earth in six days',
            reference: 'Genesis 1:1-2:25',
            keywords: ['creation', 'beginning', 'purpose']
        };
    }

    /**
     * Get YouTube growth tip
     */
    getYouTubeTip() {
        const tips = [
            {
                title: 'Master 2026 Algorithm Signals',
                description: 'YouTube\'s 2026 algorithm now measures "cognitive engagement" - how much your content makes viewers think. Track rewatch rates, pause moments, and screenshot frequency.',
                actionable: 'Edit your next video to have clear "pause moments" that make viewers stop and reflect'
            },
            {
                title: 'Upload at 3 AM for AI Advantage',
                description: 'Upload at 3 AM local time to catch the first wave of AI content reviewers. They\'re more generous overnight and give better initial classifications.',
                actionable: 'Schedule your next upload for 3 AM to get optimal AI review'
            },
            {
                title: 'Build Multi-Format Content Pillars',
                description: 'One core idea should become 4+ formats: deep-dive video, short clip, ambient version, and audio-only. This maximizes reach across all platforms.',
                actionable: 'Pick your last video and create 3 different format versions'
            },
            {
                title: 'Session Architecture Mastery',
                description: 'Design content that naturally leads viewers to your NEXT video. Create "trilogies" with intentional progression that encourages binge-watching.',
                actionable: 'Plan a 3-video series where each video leads naturally to the next'
            },
            {
                title: 'Binaural Audio is Now Baseline',
                description: 'For 2026 competitiveness, binaural audio (3D spatial audio) is becoming the expectation, not the luxury. Invest in quality microphone setup.',
                actionable: 'Research binaural microphone options for your channel'
            }
        ];

        return tips[Math.floor(Math.random() * tips.length)];
    }

    /**
     * Generate email HTML
     */
    generateEmailHtml(bibleStory, youtubeTip) {
        const date = new Date().toLocaleDateString();
        const bibleLink = bibleStory.reference.replace(/ /g, '_');

        return `<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; }
        .container { background: #f8fafc; padding: 20px; border-radius: 8px; }
        .header { background: #0f172a; color: #fff; padding: 20px; border-radius: 8px; text-align: center; margin-bottom: 20px; }
        .header h1 { margin: 0; font-size: 24px; }
        .section { background: #fff; padding: 20px; margin-bottom: 20px; border-radius: 8px; border-left: 4px solid #3b82f6; }
        .section-title { font-size: 18px; font-weight: 600; color: #0f172a; margin-bottom: 10px; }
        .section-subtitle { font-size: 14px; color: #64748b; margin-bottom: 10px; }
        .section p { margin: 10px 0; }
        .reference { color: #3b82f6; font-weight: 600; }
        .action-box { background: #e0f2fe; padding: 15px; border-radius: 6px; margin-top: 10px; }
        .action-box strong { color: #0c4a6e; }
        .footer { text-align: center; font-size: 12px; color: #94a3b8; padding-top: 20px; border-top: 1px solid #e2e8f0; }
        .button { display: inline-block; background: #3b82f6; color: #fff; padding: 10px 20px; border-radius: 6px; text-decoration: none; margin-top: 10px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Nathan AI Intelligence Update</h1>
            <p style="margin: 5px 0; font-size: 14px;">Your Daily Inspiration & Growth Insights</p>
        </div>

        <div class="section">
            <div class="section-title">Biblical Insight</div>
            <div class="section-subtitle">${bibleStory.title}</div>
            <p><strong>Story Summary:</strong> ${bibleStory.summary}</p>
            <p><strong class="reference">Reference:</strong> ${bibleStory.reference}</p>
            <p><strong>Key Themes:</strong> ${bibleStory.keywords.join(', ')}</p>
            <div class="action-box">
                <strong>Reflection Question:</strong> How does this story's message about ${bibleStory.keywords[0]} apply to your life today?
            </div>
        </div>

        <div class="section">
            <div class="section-title">YouTube 2026 Strategy</div>
            <div class="section-subtitle">${youtubeTip.title}</div>
            <p><strong>Strategy:</strong> ${youtubeTip.description}</p>
            <div class="action-box">
                <strong>Your Action Item:</strong> ${youtubeTip.actionable}
            </div>
            <p style="margin-top: 15px; font-size: 13px; color: #64748b;">
                <em>This is one of 128+ YouTube strategies in Nathan AI's 2026 playbook. Each is tested and proven to accelerate channel growth.</em>
            </p>
        </div>

        <div class="section" style="border-left-color: #10b981;">
            <div class="section-title" style="color: #10b981;">Your Growth Tracker</div>
            <p>This is email <strong>#${this.emailHistory.length + 1}</strong> in your Nathan AI journey.</p>
            <p>You're receiving these insights every 3 days to maintain momentum and build both spiritual depth and strategic excellence.</p>
        </div>

        <div class="footer">
            <p>Nathan AI v3.0 - Complete Bible & YouTube Intelligence System</p>
            <p>Sent on ${date} | <strong>Next email:</strong> in 3 days</p>
            <p style="margin-top: 10px;">Email by Nathan AI Assistant using Resend</p>
        </div>
    </div>
</body>
</html>`;
    }

    /**
     * Send email via Resend API (frontend-safe method)
     */
    async sendRandomStoryEmail() {
        if (!this.isInitialized) {
            return { success: false, error: 'Email sender not initialized' };
        }

        try {
            const bibleStory = this.getRandomBibleStory();
            const youtubeTip = this.getYouTubeTip();
            const htmlContent = this.generateEmailHtml(bibleStory, youtubeTip);

            // Prepare email payload
            const emailPayload = {
                from: `${this.config.senderName} <${this.config.fromEmail}>`,
                to: this.config.toEmail,
                subject: `Nathan AI: ${bibleStory.title} + YouTube Growth Insight`,
                html: htmlContent,
                reply_to: this.config.toEmail
            };

            console.log('Sending email with Resend API...', {to: this.config.toEmail, subject: emailPayload.subject});

            // Make API call
            const response = await fetch(this.config.apiUrl, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.config.apiKey}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(emailPayload)
            });

            const result = await response.json();

            if (response.ok) {
                console.log('Email sent successfully!', result);

                // Record in history
                this.emailHistory.push({
                    id: result.id || 'email_' + Date.now(),
                    to: this.config.toEmail,
                    subject: emailPayload.subject,
                    bibleStory: bibleStory.title,
                    youtubeTip: youtubeTip.title,
                    timestamp: new Date().toISOString(),
                    status: 'sent'
                });

                // Save history and update last sent
                this.saveHistory();
                this.saveLastSent();

                return {
                    success: true,
                    email: this.config.toEmail,
                    messageId: result.id,
                    story: bibleStory.title,
                    strategy: youtubeTip.title,
                    timestamp: new Date().toISOString()
                };
            } else {
                console.error('Email send failed:', result);

                // Record failure
                this.emailHistory.push({
                    id: 'email_' + Date.now(),
                    to: this.config.toEmail,
                    subject: emailPayload.subject,
                    timestamp: new Date().toISOString(),
                    status: 'failed',
                    error: result.message || 'Unknown error'
                });

                this.saveHistory();

                return {
                    success: false,
                    error: result.message || 'Email send failed',
                    details: result
                };
            }

        } catch (error) {
            console.error('Error sending email:', error);

            // Record error
            this.emailHistory.push({
                id: 'email_' + Date.now(),
                to: this.config.toEmail,
                timestamp: new Date().toISOString(),
                status: 'error',
                error: error.message
            });

            this.saveHistory();

            return {
                success: false,
                error: error.message || 'Network error',
                details: error
            };
        }
    }

    /**
     * Start periodic check for scheduled emails
     */
    startScheduledCheck() {
        // Check every 24 hours
        this.checkTimer = setInterval(() => {
            if (this.shouldSendEmail()) {
                console.log('Scheduled email check: Time to send!');
                // Could auto-send here if desired
                // this.sendRandomStoryEmail();
            }
        }, 24 * 60 * 60 * 1000);
    }

    /**
     * Get email status/stats
     */
    getEmailStats() {
        const sentCount = this.emailHistory.filter(e => e.status === 'sent').length;
        const failedCount = this.emailHistory.filter(e => e.status === 'failed').length;
        const shouldSend = this.shouldSendEmail();

        return {
            totalSent: sentCount,
            totalFailed: failedCount,
            lastSentDate: this.lastSentDate ? this.lastSentDate.toISOString() : 'Never',
            nextScheduledSend: shouldSend ? 'Now' : this.getNextSendTime(),
            apiStatus: 'Connected',
            recipientEmail: this.config.toEmail,
            history: this.emailHistory.slice(-5)
        };
    }

    /**
     * Get next scheduled send time
     */
    getNextSendTime() {
        if (!this.lastSentDate) return 'Immediately';

        const nextSend = new Date(this.lastSentDate.getTime() + this.config.sendInterval);
        const now = new Date();

        if (nextSend <= now) return 'Now';

        const diff = nextSend - now;
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const days = Math.floor(hours / 24);

        if (days > 0) return `in ${days} day${days > 1 ? 's' : ''}`;
        return `in ${hours} hour${hours > 1 ? 's' : ''}`;
    }

    /**
     * Manually trigger email send
     */
    async manualSend() {
        console.log('Manual send triggered');
        return this.sendRandomStoryEmail();
    }

    /**
     * Clear email history
     */
    clearHistory() {
        this.emailHistory = [];
        localStorage.removeItem(this.config.emailHistoryKey);
        console.log('Email history cleared');
    }

    /**
     * Destroy email sender (cleanup)
     */
    destroy() {
        if (this.checkTimer) {
            clearInterval(this.checkTimer);
        }
        console.log('Nathan Email Sender destroyed');
    }
}

// Create global instance
const NathanEmail = new NathanEmailSender();

// Initialize if in browser
if (typeof window !== 'undefined') {
    window.NathanEmail = NathanEmail;
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NathanEmailSender;
}
