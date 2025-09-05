class ShortcodeTester {
    constructor() {
        this.inputText = document.getElementById('inputText');
        this.processedText = document.getElementById('processedText');
        this.glossesList = document.getElementById('glossesList');
        this.highlightsList = document.getElementById('highlightsList');
        this.glosses = new Map();
        this.highlights = new Map();
        this.activeGloss = null;
        this.activeHighlights = new Set();
        
        this.initializeEventListeners();
        this.initializeTabs();
    }

    initializeEventListeners() {
        // Process text when input changes
        this.inputText.addEventListener('input', () => {
            this.processText();
        });

        // Tab switching
        document.querySelectorAll('.tab-button').forEach(button => {
            button.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });
    }

    initializeTabs() {
        // Set up tab switching
        this.switchTab('glosses');
    }

    switchTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.tab-button').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(tabName).classList.add('active');
    }

    processText() {
        const text = this.inputText.value;
        this.glosses.clear();
        this.highlights.clear();
        this.activeGloss = null;
        this.activeHighlights.clear();

        // Process [latin] shortcodes
        let processedText = text.replace(/\[latin\](.*?)\[\/latin\]/g, (match, content) => {
            // Extract glossed word and gloss content
            const glossMatch = content.match(/^(.+?)\(\((.+?)\)\)$/);
            if (glossMatch) {
                const [, word, gloss] = glossMatch;
                const glossId = `gloss_${this.glosses.size + 1}`;
                this.glosses.set(glossId, { word: word.trim(), gloss: gloss.trim() });
                return `<span class="glossed-word" data-gloss-id="${glossId}">${word.trim()}</span>`;
            }
            return content;
        });

        // Process [latin-highlight] shortcodes
        processedText = processedText.replace(/\[latin-highlight\s+id=['"]([^'"]+)['"]\](.*?)\[\/latin-highlight\]/g, (match, id, content) => {
            this.highlights.set(id, content.trim());
            return `<span class="highlighted-text" data-highlight-id="${id}">${content.trim()}</span>`;
        });

        this.processedText.innerHTML = processedText;
        this.updateGlossesList();
        this.updateHighlightsList();
        this.attachGlossClickListeners();
    }

    attachGlossClickListeners() {
        document.querySelectorAll('.glossed-word').forEach(element => {
            element.addEventListener('click', (e) => {
                const glossId = e.target.dataset.glossId;
                this.highlightGloss(glossId);
            });
        });
    }

    highlightGloss(glossId) {
        // Remove previous active state
        if (this.activeGloss) {
            document.querySelector(`[data-gloss-id="${this.activeGloss}"]`).classList.remove('active');
            document.querySelector(`[data-gloss-item="${this.activeGloss}"]`).classList.remove('highlighted');
        }

        // Set new active state
        this.activeGloss = glossId;
        document.querySelector(`[data-gloss-id="${glossId}"]`).classList.add('active');
        document.querySelector(`[data-gloss-item="${glossId}"]`).classList.add('highlighted');

        // Switch to glosses tab
        this.switchTab('glosses');
    }

    updateGlossesList() {
        this.glossesList.innerHTML = '';
        
        if (this.glosses.size === 0) {
            this.glossesList.innerHTML = '<p style="color: #86868b; font-style: italic;">No glosses found. Add [latin]word((gloss))[/latin] shortcodes to see them here.</p>';
            return;
        }

        this.glosses.forEach((glossData, glossId) => {
            const glossItem = document.createElement('div');
            glossItem.className = 'gloss-item';
            glossItem.setAttribute('data-gloss-item', glossId);
            
            glossItem.innerHTML = `
                <div class="gloss-word">${glossData.word}</div>
                <div class="gloss-content">${glossData.gloss}</div>
            `;
            
            this.glossesList.appendChild(glossItem);
        });
    }

    updateHighlightsList() {
        this.highlightsList.innerHTML = '';
        
        if (this.highlights.size === 0) {
            this.highlightsList.innerHTML = '<p style="color: #86868b; font-style: italic;">No grammar highlights found. Add [latin-highlight id="highlight1"]content[/latin-highlight] shortcodes to see them here.</p>';
            return;
        }

        this.highlights.forEach((content, id) => {
            const highlightItem = document.createElement('div');
            highlightItem.className = 'highlight-item';
            
            const toggleSwitch = document.createElement('div');
            toggleSwitch.className = 'toggle-switch';
            toggleSwitch.addEventListener('click', () => {
                this.toggleHighlight(id, toggleSwitch);
            });
            
            highlightItem.innerHTML = `
                <div class="highlight-id">${id}</div>
            `;
            highlightItem.appendChild(toggleSwitch);
            
            this.highlightsList.appendChild(highlightItem);
        });
    }

    toggleHighlight(id, toggleElement) {
        const isActive = this.activeHighlights.has(id);
        
        if (isActive) {
            this.activeHighlights.delete(id);
            toggleElement.classList.remove('active');
            document.querySelectorAll(`[data-highlight-id="${id}"]`).forEach(el => {
                el.classList.remove('highlighted-text');
            });
        } else {
            this.activeHighlights.add(id);
            toggleElement.classList.add('active');
            document.querySelectorAll(`[data-highlight-id="${id}"]`).forEach(el => {
                el.classList.add('highlighted-text');
            });
        }
    }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ShortcodeTester();
});
