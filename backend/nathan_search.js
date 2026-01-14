// =================================================================
// NATHAN AI - ADVANCED SEARCH ENGINE WITH NLP
// =================================================================

const NathanSearch = {
    config: { minConfidence: 0.5, maxResults: 20, useSemanticSearch: true, trackSearchHistory: true },
    state: { searchHistory: [], cachedResults: {}, userSearchPatterns: {} },

    text: {
        normalize: function(text) {
            return text.toLowerCase().replace(/[^\w\s]/g, '').trim().split(/\s+/).filter(w => w.length > 0);
        },
        isSimilar: function(term1, term2) {
            if (term1 === term2) return true;
            const synonyms = {
                'god': ['lord', 'yahweh', 'father', 'creator'],
                'jesus': ['christ', 'messiah', 'savior'],
                'miracle': ['sign', 'wonder', 'supernatural'],
                'youtube': ['video', 'channel', 'content'],
                'algorithm': ['system', 'ranking', 'sorting']
            };
            return (synonyms[term1] && synonyms[term1].includes(term2)) || (synonyms[term2] && synonyms[term2].includes(term1));
        }
    },

    engines: {
        bible: function(query) {
            let results = NathanDatabase.utils.searchBibleStories(query, 10);
            if (results.length === 0) results = NathanDatabase.utils.getBibleStoriesByTheme(query);
            if (results.length === 0) results = NathanDatabase.utils.getBibleStoriesByCharacter(query);
            return results.map((story, i) => ({...story, score: 0.9 - (i * 0.05), source: 'bible'}));
        },

        youtube: function(query) {
            let results = NathanDatabase.utils.searchYouTubeStrategies(query, 10);
            if (results.length === 0) results = NathanDatabase.utils.getYouTubeStrategiesByCategory(query);
            return results.map((strategy, i) => ({...strategy, score: 0.9 - (i * 0.05), source: 'youtube'}));
        },

        general: function(query) {
            const bibleResults = this.bible(query);
            const youtubeResults = this.youtube(query);
            return [...bibleResults.map(r => ({...r, type: 'bible'})), ...youtubeResults.map(r => ({...r, type: 'youtube'}))].sort((a,b) => b.score - a.score).slice(0, 20);
        }
    },

    nlp: {
        detectIntent: function(query) {
            const lower = query.toLowerCase();
            const intents = {
                'biblical': ['bible', 'jesus', 'god', 'scripture', 'story', 'character'],
                'youtube': ['youtube', 'channel', 'growth', 'algorithm', 'video'],
                'technical': ['how', 'help', 'tutorial', 'guide'],
                'strategy': ['strategy', 'tips', 'advice']
            };
            for (const [intent, keywords] of Object.entries(intents)) {
                if (keywords.some(kw => lower.includes(kw))) return {intent, confidence: 0.8};
            }
            return {intent: 'general', confidence: 0.5};
        }
    },

    search: function(query, options = {}) {
        const opts = {...{mode: 'balanced', limit: this.config.maxResults, cache: true}, ...options};
        const startTime = Date.now();

        if (opts.cache && this.state.cachedResults[query]) {
            return {results: this.state.cachedResults[query], cached: true, responseTime: Date.now() - startTime};
        }

        const intent = this.nlp.detectIntent(query);
        let results = [];

        if (intent.intent === 'biblical') {
            results = this.engines.bible(query);
        } else if (intent.intent === 'youtube') {
            results = this.engines.youtube(query);
        } else {
            results = this.engines.general(query);
        }

        results = results.slice(0, opts.limit);

        if (opts.cache) this.state.cachedResults[query] = results;

        return {
            query,
            results,
            intent,
            resultCount: results.length,
            responseTime: Date.now() - startTime,
            cached: false
        };
    },

    advancedSearch: function(query, filters = {}) {
        let results = this.search(query).results;

        if (filters.minScore) results = results.filter(r => r.score >= filters.minScore);
        if (filters.category) results = results.filter(r => r.themes && r.themes.some(t => t.toLowerCase().includes(filters.category.toLowerCase())));

        return {query, filters, results: results.slice(0, filters.limit || 20), resultCount: results.length};
    },

    autoComplete: function(query, limit = 10) {
        const normalized = query.toLowerCase();
        const suggestions = [];
        
        const bibleQueries = Object.keys(NathanDatabase.bible.searchIndex.byKeyword).filter(k => k.includes(normalized)).slice(0, limit/2);
        const youtubeQueries = Object.keys(NathanDatabase.youtube.searchIndex.byKeyword).filter(k => k.includes(normalized)).slice(0, limit/2);
        
        return [...new Set([...bibleQueries, ...youtubeQueries])].slice(0, limit);
    },

    getAnalytics: function() {
        return {totalSearches: this.state.searchHistory.length, recentSearches: this.state.searchHistory.slice(-10)};
    },

    init: function() {
        console.log('NATHAN Search Engine initialized');
        return this;
    }
};

if (typeof window !== 'undefined' && window.NathanDatabase) {
    window.NathanSearch = NathanSearch.init();
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = NathanSearch;
}
