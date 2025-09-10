/**
 * Wikipedia Search Application
 * Fetches and displays Wikipedia articles using the Wikipedia REST API
 */

class WikipediaSearch {
    constructor() {
        // Initialize DOM elements
        this.searchForm = document.getElementById('searchForm');
        this.searchInput = document.getElementById('searchInput');
        this.searchResults = document.getElementById('searchResults');
        this.loadingSection = document.getElementById('loadingSection');
        this.errorSection = document.getElementById('errorSection');
        this.noResultsSection = document.getElementById('noResultsSection');
        this.resultsSection = document.getElementById('resultsSection');
        this.welcomeSection = document.getElementById('welcomeSection');
        this.errorMessage = document.getElementById('errorMessage');

        // API configuration
        this.apiBaseUrl = 'https://en.wikipedia.org/api/rest_v1';
        this.searchApiUrl = 'https://en.wikipedia.org/w/api.php';
        
        // State management
        this.currentQuery = '';
        this.searchCache = new Map();
        this.debounceTimer = null;

        // Initialize the application
        this.init();
    }

    /**
     * Initialize event listeners and setup
     */
    init() {
        // Form submission handler
        this.searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSearch();
        });

        // Real-time search with debouncing
        this.searchInput.addEventListener('input', () => {
            this.debounceSearch();
        });

        // Clear search when input is empty
        this.searchInput.addEventListener('input', (e) => {
            if (e.target.value.trim() === '') {
                this.showWelcome();
            }
        });

        // Handle enter key for better UX
        this.searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.handleSearch();
            }
        });

        console.log('Wikipedia Search App initialized successfully');
    }

    /**
     * Debounced search to avoid too many API calls
     */
    debounceSearch() {
        clearTimeout(this.debounceTimer);
        this.debounceTimer = setTimeout(() => {
            const query = this.searchInput.value.trim();
            if (query.length >= 3 && query !== this.currentQuery) {
                this.performSearch(query);
            }
        }, 500);
    }

    /**
     * Handle form submission
     */
    handleSearch() {
        const query = this.searchInput.value.trim();
        if (query) {
            this.performSearch(query);
        }
    }

    /**
     * Perform Wikipedia search
     * @param {string} query - Search term
     */
    async performSearch(query) {
        try {
            this.currentQuery = query;
            this.showLoading();

            // Check cache first
            if (this.searchCache.has(query)) {
                const cachedResults = this.searchCache.get(query);
                this.displayResults(cachedResults, query);
                return;
            }

            // Search for articles
            const searchResults = await this.searchWikipedia(query);
            
            if (searchResults.length === 0) {
                this.showNoResults();
                return;
            }

            // Get detailed information for top results
            const detailedResults = await this.getDetailedResults(searchResults.slice(0, 10));
            
            // Cache the results
            this.searchCache.set(query, detailedResults);
            
            // Display results
            this.displayResults(detailedResults, query);

        } catch (error) {
            console.error('Search error:', error);
            this.showError('Failed to search Wikipedia. Please check your internet connection and try again.');
        }
    }

    /**
     * Search Wikipedia using the API
     * @param {string} query - Search term
     * @returns {Array} Search results
     */
    async searchWikipedia(query) {
        const searchUrl = new URL(this.searchApiUrl);
        searchUrl.searchParams.append('action', 'query');
        searchUrl.searchParams.append('format', 'json');
        searchUrl.searchParams.append('list', 'search');
        searchUrl.searchParams.append('srsearch', query);
        searchUrl.searchParams.append('srlimit', '10');
        searchUrl.searchParams.append('srprop', 'snippet|titlesnippet|size|wordcount|timestamp');
        searchUrl.searchParams.append('origin', '*');

        const response = await fetch(searchUrl);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data.query?.search || [];
    }

    /**
     * Get detailed information for search results
     * @param {Array} searchResults - Basic search results
     * @returns {Array} Detailed results with summaries
     */
    async getDetailedResults(searchResults) {
        const detailedPromises = searchResults.map(async (result) => {
            try {
                // Get page summary
                const summaryUrl = `${this.apiBaseUrl}/page/summary/${encodeURIComponent(result.title)}`;
                const summaryResponse = await fetch(summaryUrl);
                
                if (summaryResponse.ok) {
                    const summaryData = await summaryResponse.json();
                    return {
                        ...result,
                        extract: summaryData.extract || result.snippet,
                        description: summaryData.description || '',
                        thumbnail: summaryData.thumbnail,
                        pageUrl: summaryData.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(result.title)}`,
                        timestamp: result.timestamp,
                        wordcount: result.wordcount,
                        size: result.size
                    };
                }
                
                // Fallback to basic result if summary fails
                return {
                    ...result,
                    extract: this.cleanSnippet(result.snippet),
                    description: '',
                    pageUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent(result.title)}`,
                    timestamp: result.timestamp,
                    wordcount: result.wordcount,
                    size: result.size
                };
                
            } catch (error) {
                console.warn(`Failed to get summary for ${result.title}:`, error);
                return {
                    ...result,
                    extract: this.cleanSnippet(result.snippet),
                    description: '',
                    pageUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent(result.title)}`,
                    timestamp: result.timestamp,
                    wordcount: result.wordcount,
                    size: result.size
                };
            }
        });

        return Promise.all(detailedPromises);
    }

    /**
     * Clean HTML snippets from search results
     * @param {string} snippet - HTML snippet
     * @returns {string} Clean text
     */
    cleanSnippet(snippet) {
        const div = document.createElement('div');
        div.innerHTML = snippet;
        return div.textContent || div.innerText || snippet;
    }

    /**
     * Display search results
     * @param {Array} results - Search results to display
     * @param {string} query - Original search query
     */
    displayResults(results, query) {
        this.hideAllSections();
        this.resultsSection.style.display = 'block';

        // Create results header
        const resultsHeader = `
            <div class="results-header mb-4">
                <h3 class="text-primary mb-2">
                    <i class="fas fa-search me-2"></i>
                    Search Results for "${this.escapeHtml(query)}"
                </h3>
                <p class="text-muted mb-0">
                    Found ${results.length} article${results.length !== 1 ? 's' : ''} 
                    <small class="text-secondary">• Click any title to read the full Wikipedia article</small>
                </p>
            </div>
        `;

        // Create result items
        const resultItems = results.map((result, index) => {
            return this.createResultItem(result, index);
        }).join('');

        this.searchResults.innerHTML = resultsHeader + '<div class="search-results">' + resultItems + '</div>';

        // Add fade-in animation
        this.searchResults.classList.add('fade-in');
        
        // Scroll to results on mobile
        if (window.innerWidth <= 768) {
            this.resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    /**
     * Create HTML for a single result item
     * @param {Object} result - Result data
     * @param {number} index - Result index for animation delay
     * @returns {string} HTML string
     */
    createResultItem(result, index) {
        const title = this.escapeHtml(result.title);
        const description = result.description ? this.escapeHtml(result.description) : '';
        const extract = result.extract ? this.escapeHtml(result.extract) : 'No summary available.';
        const pageUrl = result.pageUrl;
        const wordCount = result.wordcount || 0;
        const lastModified = result.timestamp ? this.formatDate(result.timestamp) : '';

        return `
            <article class="result-item slide-in" style="animation-delay: ${index * 0.1}s">
                <header class="result-header">
                    <h4 class="result-title">
                        <a href="${pageUrl}" target="_blank" rel="noopener noreferrer">
                            ${title}
                        </a>
                    </h4>
                    ${description ? `<p class="result-description">${description}</p>` : ''}
                </header>
                
                <div class="result-content">
                    <p class="result-extract">${extract}</p>
                </div>
                
                <footer class="result-meta">
                    <div class="result-stats">
                        ${wordCount > 0 ? `<small class="text-muted me-3"><i class="fas fa-file-text me-1"></i>${wordCount.toLocaleString()} words</small>` : ''}
                        ${lastModified ? `<small class="text-muted"><i class="fas fa-clock me-1"></i>Updated ${lastModified}</small>` : ''}
                    </div>
                    <div class="result-actions">
                        <a href="${pageUrl}" target="_blank" rel="noopener noreferrer" class="result-link">
                            Read Full Article <i class="fas fa-external-link-alt"></i>
                        </a>
                    </div>
                </footer>
            </article>
        `;
    }

    /**
     * Format date string
     * @param {string} timestamp - ISO timestamp
     * @returns {string} Formatted date
     */
    formatDate(timestamp) {
        try {
            const date = new Date(timestamp);
            return date.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
            });
        } catch (error) {
            return '';
        }
    }

    /**
     * Show loading state
     */
    showLoading() {
        this.hideAllSections();
        this.loadingSection.classList.remove('d-none');
    }

    /**
     * Show error state
     * @param {string} message - Error message to display
     */
    showError(message) {
        this.hideAllSections();
        this.errorMessage.textContent = message;
        this.errorSection.classList.remove('d-none');
    }

    /**
     * Show no results state
     */
    showNoResults() {
        this.hideAllSections();
        this.noResultsSection.classList.remove('d-none');
    }

    /**
     * Show welcome state
     */
    showWelcome() {
        this.hideAllSections();
        this.welcomeSection.style.display = 'block';
        this.currentQuery = '';
    }

    /**
     * Hide all content sections
     */
    hideAllSections() {
        this.loadingSection.classList.add('d-none');
        this.errorSection.classList.add('d-none');
        this.noResultsSection.classList.add('d-none');
        this.resultsSection.style.display = 'none';
        this.welcomeSection.style.display = 'none';
        
        // Remove animation classes
        this.searchResults.classList.remove('fade-in');
    }

    /**
     * Escape HTML to prevent XSS
     * @param {string} text - Text to escape
     * @returns {string} Escaped text
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    /**
     * Clear search and reset to welcome state
     */
    clearSearch() {
        this.searchInput.value = '';
        this.currentQuery = '';
        this.showWelcome();
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Create global instance
    window.wikipediaSearch = new WikipediaSearch();
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Focus search with Ctrl+K or Cmd+K
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            window.wikipediaSearch.searchInput.focus();
        }
        
        // Clear search with Escape
        if (e.key === 'Escape' && document.activeElement === window.wikipediaSearch.searchInput) {
            window.wikipediaSearch.clearSearch();
        }
    });
    
    // Add helpful console message
    console.log('🚀 Wikipedia Search App loaded successfully!');
    console.log('💡 Keyboard shortcuts:');
    console.log('   • Ctrl/Cmd + K: Focus search box');
    console.log('   • Escape: Clear search (when focused)');
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WikipediaSearch;
}