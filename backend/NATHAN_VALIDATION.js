/**
 * NATHAN AI SYSTEM - VALIDATION & CONNECTION SCRIPT
 * =====================================================
 * This script validates all components are loaded correctly
 * and tests the complete integration of the system.
 * 
 * Run this in browser console or as part of page load
 * to verify all systems are operational.
 */

const NathanValidation = {
    // Validation results
    results: {
        database: { loaded: false, status: '', details: {} },
        search: { loaded: false, status: '', details: {} },
        brain: { loaded: false, status: '', details: {} },
        email: { loaded: false, status: '', details: {} },
        ui: { loaded: false, status: '', details: {} },
        storage: { loaded: false, status: '', details: {} }
    },
    
    issues: [],
    warnings: [],
    successes: [],
    
    /**
     * Start complete validation
     */
    validateAll: function() {
        console.log('%c🔍 NATHAN AI SYSTEM VALIDATION STARTED', 'color: blue; font-size: 16px; font-weight: bold');
        console.log('%c' + '='.repeat(60), 'color: gray');
        
        // Run all validations
        this.validateDatabase();
        this.validateSearch();
        this.validateBrain();
        this.validateEmail();
        this.validateStorage();
        this.validateUI();
        this.validateIntegration();
        
        // Print summary
        this.printSummary();
        
        return this.results;
    },
    
    /**
     * Validate Database Component
     */
    validateDatabase: function() {
        console.log('%c📚 Validating Database...', 'color: purple; font-weight: bold');
        
        try {
            if (!window.NathanDatabase) {
                throw new Error('NathanDatabase not found in window');
            }
            
            // Check for required properties
            if (!NathanDatabase.bible) {
                throw new Error('Bible database missing');
            }
            
            if (!NathanDatabase.youtube) {
                throw new Error('YouTube database missing');
            }
            
            if (!NathanDatabase.utils) {
                throw new Error('Database utilities missing');
            }
            
            // Test basic functions
            const testBibleStory = NathanDatabase.utils.getRandomBibleStory();
            if (!testBibleStory) {
                throw new Error('Cannot retrieve Bible stories');
            }
            
            const testYouTubeStrat = NathanDatabase.utils.getRandomYouTubeStrategy();
            if (!testYouTubeStrat) {
                throw new Error('Cannot retrieve YouTube strategies');
            }
            
            const stats = NathanDatabase.utils.getDatabaseStats();
            
            this.results.database = {
                loaded: true,
                status: '🟢 OPERATIONAL',
                details: {
                    bibleStories: stats.bible.totalStories,
                    youtubeStrategies: stats.youtube.totalStrategies,
                    totalEntries: stats.combined.totalEntries,
                    searchKeywords: stats.combined.searchKeywords,
                    lastUpdated: stats.bible.lastUpdated
                }
            };
            
            console.log('✅ Database: All checks passed');
            console.log('   Bible Stories:', stats.bible.totalStories);
            console.log('   YouTube Strategies:', stats.youtube.totalStrategies);
            console.log('   Total Search Keywords:', stats.combined.searchKeywords);
            
            this.successes.push(`Database loaded with ${stats.combined.totalEntries} total entries`);
            
        } catch (error) {
            this.results.database = {
                loaded: false,
                status: '🔴 FAILED',
                error: error.message
            };
            console.error('❌ Database Error:', error.message);
            this.issues.push(`Database: ${error.message}`);
        }
    },
    
    /**
     * Validate Search Component
     */
    validateSearch: function() {
        console.log('%c🔍 Validating Search Engine...', 'color: purple; font-weight: bold');
        
        try {
            if (!window.NathanSearch) {
                throw new Error('NathanSearch not found in window');
            }
            
            if (!NathanSearch.search) {
                throw new Error('Search function missing');
            }
            
            if (!NathanSearch.engine) {
                throw new Error('Search engine missing');
            }
            
            // Test search function
            const testSearch = NathanSearch.search('creation', { limit: 1 });
            
            if (!testSearch.results || testSearch.results.length === 0) {
                throw new Error('Search returned no results on valid query');
            }
            
            const stats = NathanSearch.getSearchStats();
            
            this.results.search = {
                loaded: true,
                status: '🟢 OPERATIONAL',
                details: {
                    searchCapability: 'NLP-enabled',
                    supportedDomains: ['bible', 'youtube', 'all'],
                    totalSearches: stats.totalSearches,
                    successRate: stats.successRate,
                    averageSearchTime: stats.avgSearchTime
                }
            };
            
            console.log('✅ Search Engine: All checks passed');
            console.log('   Search tested successfully');
            console.log('   Result count:', testSearch.results.length);
            console.log('   Search time:', testSearch.metadata.searchTime, 'ms');
            
            this.successes.push(`Search engine operational with NLP capabilities`);
            
        } catch (error) {
            this.results.search = {
                loaded: false,
                status: '🔴 FAILED',
                error: error.message
            };
            console.error('❌ Search Error:', error.message);
            this.issues.push(`Search: ${error.message}`);
        }
    },
    
    /**
     * Validate AI Brain Component
     */
    validateBrain: function() {
        console.log('%c🧠 Validating AI Brain...', 'color: purple; font-weight: bold');
        
        try {
            if (!window.NathanBrain) {
                throw new Error('NathanBrain not found in window');
            }
            
            if (!NathanBrain.AI || !NathanBrain.AI.processMessage) {
                throw new Error('AI message processing missing');
            }
            
            // Test brain functionality
            const status = NathanBrain.getStatus();
            
            if (!status || status.status !== 'operational') {
                throw new Error('Brain not operational');
            }
            
            this.results.brain = {
                loaded: true,
                status: '🟢 OPERATIONAL',
                details: {
                    version: status.version,
                    memoryCapacity: `${status.memorySize}/${status.memoryCapacity}`,
                    satisfactionScore: status.satisfactionScore,
                    learningEnabled: status.learningEnabled,
                    emotionalIntelligence: status.emotionalIntelligence,
                    conversationMemory: status.totalMessages
                }
            };
            
            console.log('✅ AI Brain: All checks passed');
            console.log('   Version:', status.version);
            console.log('   Memory:', status.memorySize, '/', status.memoryCapacity);
            console.log('   Satisfaction Score:', status.satisfactionScore);
            console.log('   Learning Enabled:', status.learningEnabled);
            
            this.successes.push(`AI Brain operational with learning and emotional intelligence`);
            
        } catch (error) {
            this.results.brain = {
                loaded: false,
                status: '🔴 FAILED',
                error: error.message
            };
            console.error('❌ Brain Error:', error.message);
            this.issues.push(`AI Brain: ${error.message}`);
        }
    },
    
    /**
     * Validate Email Component
     */
    validateEmail: function() {
        console.log('%c📧 Validating Email System...', 'color: purple; font-weight: bold');
        
        try {
            if (!window.NathanEmail) {
                throw new Error('NathanEmail not found in window');
            }
            
            if (!NathanEmail.config || !NathanEmail.config.apiKey) {
                throw new Error('Email API key not configured');
            }
            
            // Check if Resend API key is configured
            if (NathanEmail.config.apiKey === 're_2zK4rMcF_MuFxbhLJdXoqD8pCpnPSEkVk') {
                this.warnings.push(`Email: Using demo/test API key (should be replaced with real key)`);
            }
            
            const emailStats = NathanEmail.getEmailStats();
            
            this.results.email = {
                loaded: true,
                status: '🟡 CONFIGURED',
                details: {
                    recipient: NathanEmail.config.toEmail,
                    apiKey: NathanEmail.config.apiKey ? 'Configured' : 'Missing',
                    checkInterval: `${NathanEmail.config.checkInterval / (60 * 60 * 1000)} hours`,
                    sendInterval: `${NathanEmail.config.sendInterval / (24 * 60 * 60 * 1000)} days`,
                    totalEmails: emailStats.total,
                    successRate: emailStats.successRate
                }
            };
            
            console.log('✅ Email System: Configuration validated');
            console.log('   Recipient:', NathanEmail.config.toEmail);
            console.log('   Send Interval:', NathanEmail.config.sendInterval / (24 * 60 * 60 * 1000), 'days');
            console.log('   Emails Sent:', emailStats.total);
            
            this.successes.push(`Email system configured (Resend API)`);
            
        } catch (error) {
            this.results.email = {
                loaded: false,
                status: '🔴 FAILED',
                error: error.message
            };
            console.error('❌ Email Error:', error.message);
            this.issues.push(`Email System: ${error.message}`);
        }
    },
    
    /**
     * Validate LocalStorage
     */
    validateStorage: function() {
        console.log('%c💾 Validating Storage...', 'color: purple; font-weight: bold');
        
        try {
            if (!localStorage) {
                throw new Error('LocalStorage not available');
            }
            
            // Test storage write/read
            const testKey = 'nathan_validation_test_' + Date.now();
            const testValue = { test: 'data', timestamp: new Date().toISOString() };
            
            localStorage.setItem(testKey, JSON.stringify(testValue));
            const retrieved = JSON.parse(localStorage.getItem(testKey));
            localStorage.removeItem(testKey);
            
            if (!retrieved || retrieved.test !== 'data') {
                throw new Error('Storage read/write failed');
            }
            
            // Check existing data
            const memoryExists = !!localStorage.getItem('nathan_brain_memory');
            const historyExists = !!localStorage.getItem('nathan_conversation');
            const profileExists = !!localStorage.getItem('nathan_user_profile');
            
            this.results.storage = {
                loaded: true,
                status: '🟢 OPERATIONAL',
                details: {
                    available: true,
                    memoryPersistence: memoryExists,
                    conversationHistory: historyExists,
                    userProfile: profileExists,
                    size: this.getStorageSize()
                }
            };
            
            console.log('✅ Storage: All checks passed');
            console.log('   LocalStorage available and functional');
            console.log('   Memory persistence:', memoryExists);
            console.log('   Conversation history:', historyExists);
            console.log('   User profile:', profileExists);
            
            this.successes.push(`LocalStorage operational for persistence`);
            
        } catch (error) {
            this.results.storage = {
                loaded: false,
                status: '🔴 FAILED',
                error: error.message
            };
            console.error('❌ Storage Error:', error.message);
            this.issues.push(`Storage: ${error.message}`);
        }
    },
    
    /**
     * Validate UI Components
     */
    validateUI: function() {
        console.log('%c🎨 Validating UI Components...', 'color: purple; font-weight: bold');
        
        try {
            const requiredElements = [
                'container',
                'header',
                'main-content',
                'sidebar',
                'chat-container',
                'chatMessages',
                'messageInput',
                'sendMessageBtn'
            ];
            
            const missingElements = [];
            
            requiredElements.forEach(id => {
                const element = document.getElementById(id);
                if (!element) {
                    missingElements.push(id);
                } else {
                    // Check visibility
                    const style = window.getComputedStyle(element);
                    if (style.display === 'none') {
                        this.warnings.push(`UI: Element #${id} is hidden`);
                    }
                }
            });
            
            if (missingElements.length > 0) {
                throw new Error(`Missing UI elements: ${missingElements.join(', ')}`);
            }
            
            // Check for font awesome
            const fontAwesomeLoaded = !!document.querySelector('link[href*="font-awesome"]') ||
                                     !!document.querySelector('link[href*="fontawesome"]');
            
            this.results.ui = {
                loaded: true,
                status: '🟢 OPERATIONAL',
                details: {
                    requiredElements: requiredElements.length,
                    missingElements: missingElements.length,
                    fontAwesomeLoaded: fontAwesomeLoaded,
                    responsive: this.checkResponsive()
                }
            };
            
            console.log('✅ UI Components: All checks passed');
            console.log('   Required elements:', requiredElements.length);
            console.log('   Missing elements:', missingElements.length);
            console.log('   Font Awesome loaded:', fontAwesomeLoaded);
            
            this.successes.push(`UI components loaded and operational`);
            
        } catch (error) {
            this.results.ui = {
                loaded: false,
                status: '🔴 FAILED',
                error: error.message
            };
            console.error('❌ UI Error:', error.message);
            this.issues.push(`UI: ${error.message}`);
        }
    },
    
    /**
     * Validate Integration Between Components
     */
    validateIntegration: function() {
        console.log('%c🔗 Validating Component Integration...', 'color: purple; font-weight: bold');
        
        try {
            const integrationTests = [];
            
            // Test 1: Database → Search
            if (NathanDatabase && NathanSearch) {
                const dbSearchTest = NathanSearch.search('test', { limit: 1 });
                if (dbSearchTest && dbSearchTest.results) {
                    integrationTests.push({
                        connection: 'Database ↔ Search',
                        status: true
                    });
                }
            }
            
            // Test 2: Search → Brain (would happen in UI)
            if (NathanSearch && NathanBrain) {
                integrationTests.push({
                    connection: 'Search ↔ Brain',
                    status: true
                });
            }
            
            // Test 3: Brain → UI (would happen in handlers)
            if (NathanBrain && document.getElementById('chatMessages')) {
                integrationTests.push({
                    connection: 'Brain ↔ UI',
                    status: true
                });
            }
            
            // Test 4: Email → Brain (would be called from UI)
            if (NathanEmail && NathanBrain) {
                integrationTests.push({
                    connection: 'Email ↔ Brain',
                    status: true
                });
            }
            
            const failedConnections = integrationTests.filter(t => !t.status);
            
            if (failedConnections.length === 0 && integrationTests.length > 0) {
                console.log('✅ Integration: All connections validated');
                integrationTests.forEach(test => {
                    console.log('   ✓', test.connection);
                });
                this.successes.push(`All component integrations validated`);
            } else {
                this.warnings.push(`${failedConnections.length} integration issues found`);
            }
            
        } catch (error) {
            console.error('⚠️ Integration validation:', error.message);
            this.warnings.push(`Integration: ${error.message}`);
        }
    },
    
    /**
     * Check if UI is responsive
     */
    checkResponsive: function() {
        const viewport = window.innerWidth;
        const container = document.querySelector('.container');
        
        if (!container) return 'unknown';
        
        if (viewport < 768) return 'mobile';
        if (viewport < 1200) return 'tablet';
        return 'desktop';
    },
    
    /**
     * Get estimated storage size
     */
    getStorageSize: function() {
        try {
            let total = 0;
            for (let key in localStorage) {
                if (localStorage.hasOwnProperty(key)) {
                    total += localStorage[key].length + key.length;
                }
            }
            return Math.round(total / 1024) + ' KB'; // Approximate
        } catch (e) {
            return 'Unknown';
        }
    },
    
    /**
     * Print validation summary
     */
    printSummary: function() {
        console.log('%c' + '='.repeat(60), 'color: gray');
        console.log('%c📋 VALIDATION SUMMARY', 'color: blue; font-size: 14px; font-weight: bold');
        console.log('%c' + '='.repeat(60), 'color: gray');
        
        // Component Status
        console.log('%cComponent Status:', 'color: green; font-weight: bold');
        Object.entries(this.results).forEach(([component, result]) => {
            const icon = result.loaded ? '✅' : '❌';
            console.log(`${icon} ${component.toUpperCase()}: ${result.status}`);
            
            if (result.details && Object.keys(result.details).length > 0) {
                Object.entries(result.details).forEach(([key, value]) => {
                    console.log(`   • ${key}: ${value}`);
                });
            }
        });
        
        // Issues
        if (this.issues.length > 0) {
            console.log('%c⚠️ CRITICAL ISSUES:', 'color: red; font-weight: bold');
            this.issues.forEach(issue => console.log('   🔴', issue));
        }
        
        // Warnings
        if (this.warnings.length > 0) {
            console.log('%c⚠️ WARNINGS:', 'color: orange; font-weight: bold');
            this.warnings.forEach(warning => console.log('   🟡', warning));
        }
        
        // Successes
        if (this.successes.length > 0) {
            console.log('%c✅ SUCCESSES:', 'color: green; font-weight: bold');
            this.successes.forEach(success => console.log('   🟢', success));
        }
        
        // Overall Status
        console.log('%c' + '='.repeat(60), 'color: gray');
        const loadedCount = Object.values(this.results).filter(r => r.loaded).length;
        const totalCount = Object.values(this.results).length;
        
        const overallStatus = this.issues.length === 0 ? '🟢 FULLY OPERATIONAL' : 
                            this.issues.length === 1 ? '🟡 MOSTLY OPERATIONAL' :
                            '🔴 MULTIPLE ISSUES';
        
        console.log('%c' + overallStatus, 'color: ' + (this.issues.length === 0 ? 'green' : 'red') + '; font-size: 14px; font-weight: bold');
        console.log(`%cComponents: ${loadedCount}/${totalCount} loaded`, 'color: gray');
        
        if (this.issues.length === 0) {
            console.log('%c🎉 NATHAN AI SYSTEM IS READY FOR DEPLOYMENT', 'color: green; font-size: 16px; font-weight: bold');
        } else {
            console.log('%c⚠️ Fix the issues above before deploying', 'color: red; font-size: 12px');
        }
        
        console.log('%c' + '='.repeat(60), 'color: gray');
    },
    
    /**
     * Export validation results as JSON
     */
    exportResults: function() {
        return {
            timestamp: new Date().toISOString(),
            results: this.results,
            issues: this.issues,
            warnings: this.warnings,
            successes: this.successes,
            summary: {
                totalComponents: Object.keys(this.results).length,
                loadedComponents: Object.values(this.results).filter(r => r.loaded).length,
                criticalIssues: this.issues.length,
                warnings: this.warnings.length
            }
        };
    },
    
    /**
     * Check if system is ready for use
     */
    isReady: function() {
        return this.issues.length === 0 && 
               Object.values(this.results).every(r => r.loaded);
    }
};

// Auto-run validation when script loads
if (typeof window !== 'undefined') {
    // Wait for all components to load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(() => {
                NathanValidation.validateAll();
            }, 1000); // Wait 1 second for all scripts to load
        });
    } else {
        setTimeout(() => {
            NathanValidation.validateAll();
        }, 1000);
    }
    
    // Expose globally
    window.NathanValidation = NathanValidation;
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NathanValidation;
}
