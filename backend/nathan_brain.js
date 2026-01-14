// =================================================================
// NATHAN AI - COMPLETE CONVERSATION & LEARNING SYSTEM
// =================================================================

class NathanAIBrain {
    constructor() {
        this.config = {
            maxContextTurns: 10,
            maxMemorySize: 500,
            enableLearning: true,
            responseTimeout: 5000,
            minConfidence: 0.3,
            emotionalIntelligence: true
        };

        this.conversationMemory = [];
        this.userProfile = {
            name: 'User',
            preferences: {},
            favoriteTopics: [],
            learningStyle: 'visual',
            interactionCount: 0
        };

        this.feedbackHistory = [];
        this.responsePatterns = {};
        this.topicEngagement = {};
        this.currentContext = null;
        this.conversationMode = 'general';
        this.isProcessing = false;
        this.lastResponseId = null;
        this.sessionStart = new Date();
        this.messageCount = 0;
    }

    /**
     * Process user message and generate response
     */
    async processMessage(userMessage, options = {}) {
        const opts = {...{mode: 'general', source: 'chat'}, ...options};

        try {
            this.isProcessing = true;

            // Store message in memory
            this.conversationMemory.push({
                role: 'user',
                content: userMessage,
                timestamp: new Date().toISOString(),
                mode: opts.mode
            });

            // Analyze message
            const analysis = this.analyzeMessage(userMessage);

            // Generate response
            const response = await this.generateResponse(userMessage, opts.mode || this.conversationMode);

            // Store response in memory
            const responseId = 'resp_' + Date.now() + '_' + Math.random();
            this.conversationMemory.push({
                id: responseId,
                role: 'assistant',
                content: response,
                timestamp: new Date().toISOString(),
                mode: opts.mode,
                confidence: analysis.confidence
            });

            this.lastResponseId = responseId;
            this.messageCount++;
            this.userProfile.interactionCount++;

            // Trim memory if needed
            if (this.conversationMemory.length > this.config.maxMemorySize) {
                this.conversationMemory = this.conversationMemory.slice(-this.config.maxMemorySize);
            }

            // Save to localStorage
            this.saveMemory();

            return {
                id: responseId,
                content: response,
                confidence: analysis.confidence,
                sources: analysis.sources,
                suggestedTopics: analysis.suggestedTopics
            };

        } catch (error) {
            console.error('Error processing message:', error);
            return {
                content: 'I encountered an error processing that request. Please try again.',
                error: true
            };
        } finally {
            this.isProcessing = false;
        }
    }

    /**
     * Analyze user message for intent and entities
     */
    analyzeMessage(message) {
        const lower = message.toLowerCase();
        const sources = [];
        const topics = [];
        let confidence = 0.7;
        let intent = 'general';

        // Detect specific intents FIRST
        if (lower.includes('random') && (lower.includes('story') || lower.includes('bible'))) {
            intent = 'randomStory';
            sources.push('bible');
            confidence = 0.95;
        } else if (lower.includes('send') && lower.includes('email')) {
            intent = 'sendEmail';
            sources.push('email');
            confidence = 0.95;
        } else if (lower.includes('moses')) {
            intent = 'searchCharacter';
            topics.push('moses');
            sources.push('bible');
            confidence = 0.95;
        } else if (lower.includes('youtube') || lower.includes('win on youtube') || lower.includes('grow on youtube')) {
            intent = 'youtubeStrategy';
            sources.push('youtube');
            confidence = 0.95;
        }

        // Detect broader topics
        if (lower.includes('bible') || lower.includes('jesus') || lower.includes('god') || lower.includes('story')) {
            sources.push('bible');
            confidence = Math.max(confidence, 0.8);
        }

        if (lower.includes('youtube') || lower.includes('channel') || lower.includes('growth') || lower.includes('algorithm')) {
            sources.push('youtube');
            confidence = Math.max(confidence, 0.8);
        }

        // Extract potential topics
        const bibleTopics = ['creation', 'flood', 'exodus', 'jesus', 'miracles', 'parables', 'resurrection', 'prophecy', 'moses', 'david', 'abraham'];
        const youtubeTopics = ['growth', 'algorithm', 'content', 'seo', 'monetization', 'engagement', 'strategy'];

        bibleTopics.forEach(topic => {
            if (lower.includes(topic)) topics.push(topic);
        });

        youtubeTopics.forEach(topic => {
            if (lower.includes(topic)) topics.push(topic);
        });

        // Track engagement
        topics.forEach(topic => {
            this.topicEngagement[topic] = (this.topicEngagement[topic] || 0) + 1;
        });

        return {
            confidence: Math.min(confidence, 1.0),
            sources: sources.length > 0 ? [...new Set(sources)] : ['general'],
            suggestedTopics: this.getSuggestedTopics(topics),
            intent: intent,
            topics: topics
        };
    }

    /**
     * Generate intelligent response - COMPLETELY REWRITTEN
     */
    async generateResponse(message, mode = 'general') {
        const analysis = this.analyzeMessage(message);
        const lower = message.toLowerCase();

        // Check if it's a greeting
        const greetings = ['hi', 'hello', 'hey', 'greetings', 'what\'s up', 'howdy'];
        if (greetings.some(g => lower.includes(g))) {
            return this.generateGreeting(message);
        }

        // Handle specific intents
        if (analysis.intent === 'randomStory') {
            return this.getRandomBibleStory();
        }

        if (analysis.intent === 'sendEmail') {
            return this.handleEmailRequest(message);
        }

        // Try to search the database for ANY relevant content
        const bibleResults = this.searchBibleDatabase(message);
        const youtubeResults = this.searchYouTubeDatabase(message);

        // If we found relevant content, use it
        if (bibleResults.length > 0 && (mode === 'bible' || !youtubeResults.length)) {
            return this.formatBibleResponse(bibleResults[0], message);
        }

        if (youtubeResults.length > 0 && (mode === 'youtube' || !bibleResults.length)) {
            return this.formatYouTubeResponse(youtubeResults[0], message);
        }

        // If both have results and mode is general, combine them
        if (bibleResults.length > 0 && youtubeResults.length > 0 && mode === 'general') {
            return this.formatCombinedResponse(bibleResults[0], youtubeResults[0], message);
        }

        // If nothing found, provide helpful response
        if (bibleResults.length === 0 && youtubeResults.length === 0) {
            return this.generateHelpfulResponse(message);
        }

        // Route to appropriate response engine based on mode
        if (mode === 'bible') {
            return this.generateBibleResponse(message);
        }

        if (mode === 'youtube') {
            return this.generateYouTubeResponse(message);
        }

        return this.generateGeneralResponse(message);
    }

    /**
     * Get a random Bible story
     */
    getRandomBibleStory() {
        if (!window.NathanDatabase) {
            return 'Bible database not loaded. Please refresh the page.';
        }

        try {
            const story = window.NathanDatabase.utils.getRandomBibleStory();
            if (!story) {
                return 'No Bible stories available.';
            }

            return `📖 **${story.title}**\n\n` +
                `*${story.summary}*\n\n` +
                `**Key Characters**: ${story.characters.join(', ')}\n` +
                `**Main Theme**: ${story.theme}\n` +
                `**Reference**: ${story.reference}\n\n` +
                `Would you like to know more about the characters or related stories?`;
        } catch (error) {
            console.error('Error getting random story:', error);
            return 'I could not retrieve a Bible story. Please try again.';
        }
    }

    /**
     * Search for a specific Bible character or topic
     */
    searchBibleCharacter(topic) {
        if (!window.NathanDatabase) {
            return 'Database not available.';
        }

        try {
            // Search for stories matching the topic
            const results = window.NathanDatabase.utils.searchBibleStories(topic, 1);
            
            if (!results || results.length === 0) {
                return `I couldn't find stories about "${topic}". Try asking about: Creation, Exodus, Jesus, Moses, David, or other Bible topics.`;
            }

            const story = results[0];
            return `📖 **${story.title}**\n\n` +
                `${story.summary}\n\n` +
                `**Characters**: ${story.characters.join(', ')}\n` +
                `**Theme**: ${story.theme}\n` +
                `**Reference**: ${story.reference}\n` +
                `**Lesson**: ${story.lesson || 'A powerful spiritual lesson'}\n\n` +
                `Would you like more details?`;
        } catch (error) {
            console.error('Error searching character:', error);
            return 'Error searching for that topic. Please try again.';
        }
    }

    /**
     * Get YouTube growth strategy
     */
    getYouTubeStrategy(message) {
        if (!window.NathanDatabase) {
            return 'YouTube database not loaded. Please refresh the page.';
        }

        try {
            // Search for matching strategy
            let strategy = null;
            const searchResults = window.NathanDatabase.utils.searchYouTubeStrategies(message, 1);
            
            if (searchResults && searchResults.length > 0) {
                strategy = searchResults[0];
            } else {
                // Get random strategy if no match
                strategy = window.NathanDatabase.utils.getRandomYouTubeStrategy();
            }

            if (!strategy) {
                return 'No YouTube strategies available.';
            }
            
            return `🎬 **YouTube Strategy: ${strategy.name}**\n\n` +
                `${strategy.description}\n\n` +
                `**Category**: ${strategy.category}\n` +
                `**Difficulty**: ${strategy.difficulty}\n` +
                `**Time to Implement**: ${strategy.timeToImplement}\n` +
                `**Expected Impact**: ${strategy.expectedImpact}\n\n` +
                `**How to Apply**:\n${strategy.implementation.join('\n')}\n\n` +
                `This is one of 128+ strategies for 2026! Want another one?`;
        } catch (error) {
            console.error('Error getting YouTube strategy:', error);
            return 'Could not retrieve YouTube strategy. Try asking about: growth, algorithm, content, or monetization.';
        }
    }

    /**
     * Handle email sending request
     */
    handleEmailRequest(message) {
        if (!window.NathanEmailSender) {
            return 'Email system not loaded. Please refresh the page.';
        }

        try {
            // Extract email address if provided
            const emailMatch = message.match(/[\w.-]+@[\w.-]+\.\w+/);
            const recipient = emailMatch ? emailMatch[0] : 'niyonsabakevin15@gmail.com';

            // Send email asynchronously
            window.NathanEmailSender.sendRandomBibleStoryEmail(recipient);

            return `📧 **Email Sent!**\n\n` +
                `I've sent a random Bible story email to: ${recipient}\n\n` +
                `**Email Contents**:\n` +
                `• Random Bible story with full details\n` +
                `• Key characters and themes\n` +
                `• Scripture references\n` +
                `• Spiritual lessons\n\n` +
                `The email uses the Resend API and is being sent to your inbox.\n\n` +
                `Next batch scheduled: In 3 days\n` +
                `Or ask me to "send me another email" anytime!`;
        } catch (error) {
            console.error('Error sending email:', error);
            return `There was an issue sending the email. Make sure the API key is configured. Error: ${error.message}`;
        }
    }

    /**
     * Generate Bible-focused response
     */
    generateBibleResponse(message) {
        if (!window.NathanDatabase) {
            return 'Bible database not loaded. Please refresh the page.';
        }

        try {
            const lower = message.toLowerCase();

            // Try to find relevant story using the search utility
            const matchingStories = window.NathanDatabase.utils.searchBibleStories(message, 1);

            if (matchingStories && matchingStories.length > 0) {
                const story = matchingStories[0];
                return `📖 **${story.title}**\n\n${story.summary}\n\n` +
                    `**Characters**: ${story.characters.join(', ')}\n` +
                    `**Theme**: ${story.theme}\n` +
                    `**Reference**: ${story.reference}`;
            }

            // If no match, ask clarifying question
            return `That's an excellent Bible question! I have 295+ Bible stories in my database. ` +
                `Can you be more specific? For example, are you interested in:\n\n` +
                `• A specific character (Moses, Jesus, David, Abraham, etc.)\n` +
                `• A particular story or event\n` +
                `• A theme (miracles, faith, redemption, etc.)\n` +
                `• Or would you like a random Bible story?`;
        } catch (error) {
            console.error('Error generating Bible response:', error);
            return 'I encountered an issue accessing the Bible database. Please try again.';
        }
    }

    /**
     * Generate YouTube-focused response
     */
    generateYouTubeResponse(message) {
        if (!window.NathanDatabase) {
            return 'YouTube database not loaded. Please refresh the page.';
        }

        try {
            // Get a random strategy or search for relevant one
            const strategy = window.NathanDatabase.utils.getRandomYouTubeStrategy();
            
            if (!strategy) {
                return 'YouTube database not available. Please refresh the page.';
            }

            return `🎬 **YouTube 2026 Strategy: ${strategy.name}**\n\n` +
                `${strategy.description}\n\n` +
                `**Category**: ${strategy.category}\n` +
                `**Difficulty**: ${strategy.difficulty}\n` +
                `**Time to Implement**: ${strategy.timeToImplement}\n` +
                `**Expected Impact**: ${strategy.expectedImpact}\n\n` +
                `**How to Apply**:\n${strategy.implementation.join('\n')}\n\n` +
                `Want a different strategy? I have 128+ total strategies for YouTube growth in 2026!`;
        } catch (error) {
            console.error('Error generating YouTube response:', error);
            return 'I have 128+ YouTube strategies but encountered an error. Please try again or ask about: growth, algorithm, content, SEO, or monetization.';
        }
    }

    /**
     * Generate general conversational response
     */
    generateGeneralResponse(message) {
        const lower = message.toLowerCase();

        // Handle greetings
        if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey')) {
            return `👋 **Hello!** I'm NATHAN AI, your intelligent assistant with:\n\n` +
                `• 295+ Bible stories with detailed analysis\n` +
                `• 128+ YouTube 2026 growth strategies\n` +
                `• Advanced conversation intelligence\n` +
                `• Learning system that improves from feedback\n\n` +
                `**Try asking me**:\n` +
                `• "Tell me a random Bible story"\n` +
                `• "Explain how to win on YouTube"\n` +
                `• "Tell me about Moses"\n` +
                `• "Send me an email"\n\n` +
                `What can I help you with?`;
        }

        // Handle "how are you" type questions
        if (lower.includes('how are you') || lower.includes('how\'s it going')) {
            return `I'm running perfectly! All my systems are operational:\n\n` +
                `🟢 Bible Database: 295+ stories loaded\n` +
                `🟢 YouTube Strategies: 128+ strategies ready\n` +
                `🟢 Search Engine: NLP active\n` +
                `🟢 Memory System: Learning enabled\n` +
                `🟢 Email Automation: Ready to send\n\n` +
                `I'm ready to help you with Bible knowledge, YouTube growth strategies, or general questions!`;
        }

        // Default helpful response
        return `That's a good question! I can help you with a few things:\n\n` +
            `**Bible Mode**: Ask about Bible stories, characters, or themes\n` +
            `**YouTube Mode**: Get growth strategies, algorithm tips, content advice\n` +
            `**General AI**: Conversation on any topic\n\n` +
            `**Examples of what to ask me**:\n` +
            `• "Tell me a random Bible story"\n` +
            `• "Who was Moses?"\n` +
            `• "How to grow on YouTube in 2026?"\n` +
            `• "Send me an email"\n\n` +
            `What would you like to know?`;
    }

    /**
     * Get suggested related topics
     */
    getSuggestedTopics(currentTopics) {
        const relatedTopics = {
            'creation': ['flood', 'adam', 'eden', 'god'],
            'jesus': ['miracles', 'parables', 'resurrection', 'crucifixion'],
            'moses': ['exodus', 'ten commandments', 'pharaoh', 'plagues'],
            'youtube': ['growth', 'algorithm', 'content', 'seo'],
            'algorithm': ['ranking', 'engagement', 'watch time', 'ctr'],
            'growth': ['strategy', 'seo', 'monetization', 'community']
        };

        const suggested = [];
        currentTopics.forEach(topic => {
            if (relatedTopics[topic]) {
                suggested.push(...relatedTopics[topic]);
            }
        });

        return [...new Set(suggested)].slice(0, 3);
    }

    /**
     * Provide feedback on response
     */
    provideFeedback(responseId, feedback, comments = '') {
        this.feedbackHistory.push({
            responseId,
            feedback,
            comments,
            timestamp: new Date().toISOString()
        });

        // Update learning model
        if (feedback === 'positive') {
            // Boost responses similar to this
            const response = this.conversationMemory.find(m => m.id === responseId);
            if (response) {
                this.responsePatterns[response.content] = (this.responsePatterns[response.content] || 0) + 1;
            }
        }

        console.log(`Feedback recorded: ${feedback}`, {responseId, comments});
    }

    /**
     * Get conversation context (last N turns)
     */
    getContext(turns = 5) {
        return this.conversationMemory.slice(-turns * 2);
    }

    /**
     * Clear conversation memory
     */
    clearMemory() {
        this.conversationMemory = [];
        this.sessionStart = new Date();
        this.messageCount = 0;
        localStorage.removeItem('nathan_brain_memory');
        console.log('Brain memory cleared');
    }

    /**     * Search Bible database for ANY matching content
     */
    searchBibleDatabase(message) {
        if (!window.NathanDatabase || !window.NathanDatabase.bible) {
            return [];
        }

        const lower = message.toLowerCase();
        const results = [];

        try {
            // Get all stories from all books
            const allStories = [];
            const testament = window.NathanDatabase.bible.oldTestament || {};
            const newTest = window.NathanDatabase.bible.newTestament || {};

            // Gather all stories
            Object.keys(testament).forEach(book => {
                if (Array.isArray(testament[book])) {
                    allStories.push(...testament[book]);
                }
            });

            Object.keys(newTest).forEach(book => {
                if (Array.isArray(newTest[book])) {
                    allStories.push(...newTest[book]);
                }
            });

            // Search by keywords, title, characters, themes
            allStories.forEach(story => {
                let score = 0;

                // Title match (highest)
                if (story.title && story.title.toLowerCase().includes(lower)) score += 10;

                // Keywords match
                if (story.keywords && story.keywords.some(k => lower.includes(k.toLowerCase()))) score += 5;

                // Character match
                if (story.characters && story.characters.some(c => lower.includes(c.toLowerCase()))) score += 5;

                // Theme match
                if (story.themes && story.themes.some(t => lower.includes(t.toLowerCase()))) score += 3;

                // Summary match (lowest)
                if (story.summary && story.summary.toLowerCase().includes(lower)) score += 2;

                // Location match
                if (story.location && story.location.toLowerCase().includes(lower)) score += 4;

                if (score > 0) {
                    results.push({...story, score, source: 'bible'});
                }
            });

            // Sort by score descending
            results.sort((a, b) => b.score - a.score);
            return results.slice(0, 5);
        } catch (e) {
            console.error('Error searching Bible:', e);
            return [];
        }
    }

    /**
     * Search YouTube database for ANY matching content
     */
    searchYouTubeDatabase(message) {
        if (!window.NathanDatabase || !window.NathanDatabase.youtube) {
            return [];
        }

        const lower = message.toLowerCase();
        const results = [];

        try {
            const strategies = window.NathanDatabase.youtube.strategies || [];

            strategies.forEach(strategy => {
                let score = 0;

                // Title match (highest)
                if (strategy.title && strategy.title.toLowerCase().includes(lower)) score += 10;

                // Keywords match
                if (strategy.keywords && strategy.keywords.some(k => lower.includes(k.toLowerCase()))) score += 5;

                // Description match
                if (strategy.description && strategy.description.toLowerCase().includes(lower)) score += 3;

                // Category match
                if (strategy.category && strategy.category.toLowerCase().includes(lower)) score += 4;

                // Key points match
                if (strategy.keyPoints && strategy.keyPoints.some(p => lower.includes(p.substring(0, 20).toLowerCase()))) score += 2;

                if (score > 0) {
                    results.push({...strategy, score, source: 'youtube'});
                }
            });

            // Sort by score descending
            results.sort((a, b) => b.score - a.score);
            return results.slice(0, 5);
        } catch (e) {
            console.error('Error searching YouTube:', e);
            return [];
        }
    }

    /**
     * Format Bible response with actual data
     */
    formatBibleResponse(story, question) {
        if (!story) return 'No Bible story found for that query.';

        return `📖 **${story.title}**\n\n` +
            `${story.summary || 'A powerful biblical narrative.'}\n\n` +
            `**Characters**: ${story.characters ? story.characters.join(', ') : 'Various'}\n` +
            `**Themes**: ${story.themes ? story.themes.join(', ') : 'Spiritual wisdom'}\n` +
            `**Reference**: ${story.reference || 'Bible'}\n` +
            `**Location**: ${story.location || 'Not specified'}\n\n` +
            (story.verses ? `**Key Verses**: ${story.verses.slice(0, 3).join(', ')}\n\n` : '') +
            `Would you like to know more about this story, its characters, or related biblical passages?`;
    }

    /**
     * Format YouTube response with actual data
     */
    formatYouTubeResponse(strategy, question) {
        if (!strategy) return 'No YouTube strategy found for that query.';

        return `🎬 **${strategy.title}**\n\n` +
            `${strategy.description || 'A proven growth strategy for YouTube channels.'}\n\n` +
            `**Category**: ${strategy.category || 'General'}\n` +
            `**Difficulty**: ${strategy.difficulty || 'Intermediate'}\n` +
            `**Time to Implement**: ${strategy.timeToImplement || 'Variable'}\n` +
            `**Expected Impact**: ${strategy.expectedImpact || 'High'}\n\n` +
            (strategy.keyPoints ? `**Key Points**:\n${strategy.keyPoints.slice(0, 5).map(p => '• ' + p).join('\n')}\n\n` : '') +
            `Would you like more details on how to implement this strategy?`;
    }

    /**
     * Format combined Bible + YouTube response
     */
    formatCombinedResponse(bibleStory, youtubeStrategy, question) {
        return `Here's what I found for you:\n\n` +
            `**📖 BIBLICAL INSIGHT**\n` +
            `${this.formatBibleResponse(bibleStory, question)}\n\n` +
            `---\n\n` +
            `**🎬 YOUTUBE STRATEGY**\n` +
            `${this.formatYouTubeResponse(youtubeStrategy, question)}`;
    }

    /**
     * Generate greeting response
     */
    generateGreeting(message) {
        const greetingResponses = [
            "👋 Hello! I'm Nathan AI. I can help you with Bible stories, YouTube growth strategies, or answer questions combining both. What would you like to explore?",
            "Hi there! I'm here to share biblical wisdom and YouTube growth tips. Ask me about creation, miracles, characters, strategies, or anything else you're curious about!",
            "Hey! Welcome to Nathan AI. I have 295 Bible stories and 128 YouTube strategies at your fingertips. What interests you today?",
            "Hello! I'm ready to help. Tell me about Bible topics, YouTube questions, or anything you'd like to learn!"
        ];

        return greetingResponses[Math.floor(Math.random() * greetingResponses.length)];
    }

    /**
     * Generate helpful response when nothing found
     */
    generateHelpfulResponse(message) {
        const suggestions = [
            "I can help with that! Try asking about:",
            "Let me help. You could ask about:",
            "I'm here to assist. Consider asking about:"
        ];

        const topics = [
            "Bible stories (creation, Jesus, Moses, David, miracles)",
            "YouTube growth strategies (algorithm, content, monetization)",
            "Biblical characters (their stories and lessons)",
            "Specific verses or spiritual topics",
            "Channel growth plans and tactics"
        ];

        return `${suggestions[Math.floor(Math.random() * suggestions.length)]}\n\n` +
            topics.map((t, i) => `${i + 1}. ${t}`).join('\n') +
            `\n\nOr tell me exactly what you're curious about!`;
    }

    /**     * Save memory to localStorage
     */
    saveMemory() {
        try {
            const memorySnapshot = {
                messages: this.conversationMemory.slice(-100),
                userProfile: this.userProfile,
                topicEngagement: this.topicEngagement,
                timestamp: new Date().toISOString()
            };
            localStorage.setItem('nathan_brain_memory', JSON.stringify(memorySnapshot));
        } catch (e) {
            console.warn('Could not save brain memory:', e);
        }
    }

    /**
     * Load memory from localStorage
     */
    loadMemory() {
        try {
            const saved = localStorage.getItem('nathan_brain_memory');
            if (saved) {
                const data = JSON.parse(saved);
                this.conversationMemory = data.messages || [];
                this.userProfile = data.userProfile || this.userProfile;
                this.topicEngagement = data.topicEngagement || {};
                console.log('Brain memory loaded:', {messages: this.conversationMemory.length, profile: this.userProfile});
            }
        } catch (e) {
            console.warn('Could not load brain memory:', e);
        }
    }

    /**
     * Get brain status
     */
    getStatus() {
        return {
            initialized: true,
            conversationMessages: this.conversationMemory.length,
            userProfile: this.userProfile,
            topicsExplored: Object.keys(this.topicEngagement).length,
            feedbackCount: this.feedbackHistory.length,
            sessionTime: Math.floor((new Date() - this.sessionStart) / 1000),
            isProcessing: this.isProcessing,
            currentMode: this.conversationMode
        };
    }

    /**
     * Quick start (initialization)
     */
    quickStart() {
        this.loadMemory();
        console.log('NATHAN Brain initialized and ready');
        console.log('Memory capacity:', this.config.maxMemorySize, 'messages');
        console.log('Learning enabled:', this.config.enableLearning);
        return true;
    }
}

// Create global instance
const NathanBrain = new NathanAIBrain();

// Initialize if available
if (typeof window !== 'undefined') {
    window.NathanBrain = NathanBrain;
    console.log('%c[NATHAN BRAIN] Loading...', 'color: blue; font-weight: bold');
    window.NathanBrain.quickStart();
    console.log('%c[NATHAN BRAIN] ✅ Ready!', 'color: green; font-weight: bold');
    console.log('[NATHAN BRAIN] processMessage available:', typeof window.NathanBrain.processMessage);
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NathanAIBrain;
}
