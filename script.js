/**
 * Vibe Coding Workshop - Navigation and Interaction Logic
 * 
 * This script handles page navigation and interactive elements
 * for the workshop companion app.
 */

// Global state
let currentPage = 0;
const totalPages = 4;

/**
 * Initialize the application when the DOM is loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

/**
 * Initialize the application with event listeners and initial state
 */
function initializeApp() {
    // Set up page indicator click handlers
    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => goToPage(index));
    });
    
    // Update navigation button states
    updateNavigationState();
    
    // Add keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);
    
    console.log('Vibe Coding Workshop app initialized!');
}

/**
 * Navigate to the next page
 */
function nextPage() {
    if (currentPage < totalPages - 1) {
        goToPage(currentPage + 1);
    }
}

/**
 * Navigate to the previous page
 */
function previousPage() {
    if (currentPage > 0) {
        goToPage(currentPage - 1);
    }
}

/**
 * Navigate to a specific page by index
 * @param {number} pageIndex - The index of the page to navigate to (0-based)
 */
function goToPage(pageIndex) {
    if (pageIndex < 0 || pageIndex >= totalPages || pageIndex === currentPage) {
        return;
    }
    
    // Hide current page
    const currentPageElement = document.querySelector('.page.active');
    if (currentPageElement) {
        currentPageElement.classList.remove('active');
    }
    
    // Show new page
    const pages = document.querySelectorAll('.page');
    if (pages[pageIndex]) {
        pages[pageIndex].classList.add('active');
    }
    
    // Update current page index
    currentPage = pageIndex;
    
    // Update navigation state
    updateNavigationState();
    updatePageIndicators();
    
    // Log page change for debugging
    console.log(`Navigated to page ${pageIndex + 1} of ${totalPages}`);
}

/**
 * Update the state of navigation buttons (enabled/disabled)
 */
function updateNavigationState() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    if (prevBtn) {
        prevBtn.disabled = currentPage === 0;
    }
    
    if (nextBtn) {
        nextBtn.disabled = currentPage === totalPages - 1;
    }
}

/**
 * Update the visual state of page indicators
 */
function updatePageIndicators() {
    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((indicator, index) => {
        if (index === currentPage) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}

/**
 * Handle keyboard navigation (arrow keys and space)
 * @param {KeyboardEvent} event - The keyboard event
 */
function handleKeyboardNavigation(event) {
    switch(event.key) {
        case 'ArrowRight':
        case ' ':
            event.preventDefault();
            nextPage();
            break;
        case 'ArrowLeft':
            event.preventDefault();
            previousPage();
            break;
        case 'Home':
            event.preventDefault();
            goToPage(0);
            break;
        case 'End':
            event.preventDefault();
            goToPage(totalPages - 1);
            break;
    }
}

/**
 * Get the current page index
 * @returns {number} The current page index (0-based)
 */
function getCurrentPage() {
    return currentPage;
}

/**
 * Get the total number of pages
 * @returns {number} The total number of pages
 */
function getTotalPages() {
    return totalPages;
}

/**
 * Check if we're on the first page
 * @returns {boolean} True if on the first page
 */
function isFirstPage() {
    return currentPage === 0;
}

/**
 * Check if we're on the last page
 * @returns {boolean} True if on the last page
 */
function isLastPage() {
    return currentPage === totalPages - 1;
}

/**
 * Open modal with widget content
 * @param {string} widgetId - The ID of the widget to display
 */
function openModal(widgetId) {
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');

    // Set content based on widget ID (placeholder content for now)
    const widgetContent = {
        widget1: {
            title: 'Languages You\'ll Encounter',
            body: `
                <div class="language-section">
                    <h4>HTML - the bones of a web page</h4>
                    <p>HTML creates the basic structure of web pages. It defines where text and images go, that there's a navigation bar above the content, etc</p>
                </div>
                <div class="language-section">
                    <h4>CSS - styles a web page</h4>
                    <p>CSS adds flesh to the bones. It adds colors, changes the shapes and sizes, and can even do simple animations. Without CSS, the web would all look like old-school wikis or Drudge Report.</p>
                </div>
                <div class="language-section">
                    <h4>Javascript - Animates a web page</h4>
                    <p>This body's gotta move! Complex web interactions (like this window opening!) are defined in javascript. It can <em>also</em> be used as a "backend" language.</p>
                </div>
                <div class="language-section">
                    <h4>Python - a programming language often used to build servers</h4>
                    <p>Adding memory to the body... Okay, the metaphor fell apart. Sometimes your app will be complex enough you need a database and a server. Other times you may be building something that just processes data and there's no UI. In these cases, often the LLM will write in Python.</p>
                </div>
            ` + createDiveDeeperWidget(`I want to learn how to evaluate and use code generated by LLMs for web development.

Context: I'm a beginner programmer using AI tools to help me code. I need to understand the web development code that LLMs generate so I can verify it's correct and modify it for my needs.

Specific learning goals:
1. Understand the three core web languages: HTML, CSS, and JavaScript, along with Python.
2. Learn how these languages work together in a web page
3. Know how to test and run code snippets locally
4. Recognize common patterns and potential issues in AI-generated web code

I learn best with:
* A simple, concrete example (like building a basic interactive button)
* Visual aides, diagrams, and interactive examples
* Interesting historical anecdotes to keep me engaged

Background: I have basic computer skills but no formal programming education.`)
        },
        widget2: {
            title: 'It\'s hard to break things',
            body: `
                <p>It's rare for a developer to screw something up beyond repair. Even in cases where everything is broken on our computer, we just delete it and retrieve a fresh version from github. (Okay, this isn't quite true… but I'm assuming most of you don't have the permissions to break our database. But this certainly applies to whatever is on your computer)</p>
                <p>This applies to you too! There's basically nothing you can do that can't be undone, so don't be precious! Feel free to try things out: edit a file; run a script; open a random program! The first important thing programmers learn is that computers are meant to be changed.</p>
            `
        },
        widget3: {
            title: 'Widget Three',
            body: '<p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>'
        },
        widget4: {
            title: 'Widget Four',
            body: '<p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>'
        },
        widget5: {
            title: 'Effective Prompting',
            body: `
                <p>It can often help to treat the LLM like a highly-skilled intern:</p>
                <ul>
                    <li>They're excited to help</li>
                    <li>They can do a lot of things</li>
                    <li>They have no context about your problem</li>
                    <li>They're so eager to help, they may try to solve a totally different problem.</li>
                </ul>
                <p><strong>So, it can help to…</strong></p>
                <ul>
                    <li><strong>Give it context</strong> - This can be describing your company or your role; giving an example of what something is like (this should look like Instagram); or first producing a picture or screenshot of what you want it to be like.</li>
                    <li><strong>Break requests into steps (problem decomposition)</strong> - You wouldn't ask the intern to solve everything at once. You'd ask them to do a part, or the simple thing, then add on to that.</li>
                    <li><strong>Ask the LLM to reset</strong> – if you get stuck in a loop where it's not being helpful, ask it to describe the problem you're approaching. You can offer feedback on that, and then ask it to fix that underlying issue.</li>
                </ul>
            ` + createDiveDeeperWidget(`I want to learn how to effectively prompt LLMs to help me create web apps. Using the following prompt as an example, I'd like you to teach me how to approach prompting; how I should structure them; how to provide the right context; and finally how to use LLMs to craft a prompt: Can you create a tetris game website?

For context, I'm a non-programmer learning how to vibe code.`)
        },
        widget6: {
            title: 'Debug / Development Loop',
            body: `
                <h4 style="color: var(--burnt-sienna); margin-bottom: 20px;">🏄 The Vibe Coding Wave</h4>

                <!-- Main Cycle Diagram -->
                <div style="display: flex; justify-content: center; margin: 20px 0;">
                    <svg width="300" height="200" viewBox="0 0 400 250" style="max-width: 100%;">
                        <!-- Prompt Box -->
                        <rect x="50" y="75" width="100" height="100" rx="12" fill="var(--ocean-teal)" stroke="var(--charcoal-brown)" stroke-width="4" />
                        <text x="100" y="130" fill="var(--cream)" font-family="Bebas Neue, sans-serif" font-size="20" font-weight="bold" text-anchor="middle">PROMPT</text>

                        <!-- Run Box -->
                        <rect x="250" y="75" width="100" height="100" rx="12" fill="var(--sunset-orange)" stroke="var(--charcoal-brown)" stroke-width="4" />
                        <text x="300" y="130" fill="var(--cream)" font-family="Bebas Neue, sans-serif" font-size="20" font-weight="bold" text-anchor="middle">RUN</text>

                        <!-- Top Arrow (curved) -->
                        <path d="M 150 100 Q 200 50, 250 100" stroke="var(--charcoal-brown)" stroke-width="3" fill="none" />
                        <polygon points="250,100 245,95 245,105" fill="var(--charcoal-brown)" />

                        <!-- Bottom Arrow (curved) -->
                        <path d="M 250 150 Q 200 200, 150 150" stroke="var(--charcoal-brown)" stroke-width="3" fill="none" />
                        <polygon points="150,150 155,155 155,145" fill="var(--charcoal-brown)" />
                    </svg>
                </div>

                <p style="text-align: center; margin-bottom: 30px;">Ride the wave: Prompt the LLM, Run the code, repeat until you catch the perfect wave! 🌊</p>

                <h4 style="color: var(--burnt-sienna); margin-top: 30px; margin-bottom: 20px;">🌴 Three Levels of Beach Mastery</h4>

                <div style="background: var(--peach-glow); border: 3px solid var(--charcoal-brown); border-radius: 10px; padding: 20px; margin-bottom: 20px; position: relative;">
                    <h5 style="color: var(--burnt-sienna); font-size: 1.3rem; margin-bottom: 15px;">🏖️ Level 1: Sandbox Mode</h5>

                    <!-- Level 1 Diagram -->
                    <div style="display: flex; justify-content: center; margin: 15px 0;">
                        <svg width="250" height="120" viewBox="0 0 300 150" style="max-width: 100%;">
                            <!-- Prompt Box -->
                            <rect x="30" y="40" width="80" height="60" rx="10" fill="var(--ocean-teal)" stroke="var(--charcoal-brown)" stroke-width="3" />
                            <text x="70" y="75" fill="var(--cream)" font-family="Work Sans, sans-serif" font-size="14" font-weight="bold" text-anchor="middle">PROMPT</text>

                            <!-- Run Box -->
                            <rect x="190" y="40" width="80" height="60" rx="10" fill="var(--sunset-orange)" stroke="var(--charcoal-brown)" stroke-width="3" />
                            <text x="230" y="75" fill="var(--cream)" font-family="Work Sans, sans-serif" font-size="14" font-weight="bold" text-anchor="middle">RUN</text>

                            <!-- Arrows -->
                            <path d="M 110 55 Q 150 30, 190 55" stroke="var(--charcoal-brown)" stroke-width="2" fill="none" />
                            <polygon points="190,55 186,52 186,58" fill="var(--charcoal-brown)" />

                            <path d="M 190 85 Q 150 110, 110 85" stroke="var(--charcoal-brown)" stroke-width="2" fill="none" />
                            <polygon points="110,85 114,88 114,82" fill="var(--charcoal-brown)" />
                        </svg>
                    </div>

                    <ul style="list-style: none; padding-left: 0;">
                        <li style="padding: 5px 0; padding-left: 25px; position: relative;">
                            <span style="position: absolute; left: 0; color: var(--burnt-sienna); font-weight: bold;">→</span>
                            Describe your idea (e.g., "Make Tetris")
                        </li>
                        <li style="padding: 5px 0; padding-left: 25px; position: relative;">
                            <span style="position: absolute; left: 0; color: var(--burnt-sienna); font-weight: bold;">→</span>
                            Download and open the HTML file
                        </li>
                        <li style="padding: 5px 0; padding-left: 25px; position: relative;">
                            <span style="position: absolute; left: 0; color: var(--burnt-sienna); font-weight: bold;">→</span>
                            Notice something wrong? Tell the LLM!
                        </li>
                        <li style="padding: 5px 0; padding-left: 25px; position: relative;">
                            <span style="position: absolute; left: 0; color: var(--burnt-sienna); font-weight: bold;">→</span>
                            Re-download and test again
                        </li>
                    </ul>
                </div>

                <div style="background: var(--ocean-teal); border: 3px solid var(--charcoal-brown); border-radius: 10px; padding: 20px; margin-bottom: 20px; position: relative;">
                    <h5 style="color: var(--cream); font-size: 1.3rem; margin-bottom: 15px;">🏄 Level 2: Surf & Debug</h5>

                    <!-- Level 2 Diagram - Debug Loop -->
                    <div style="display: flex; justify-content: center; margin: 15px 0;">
                        <svg width="280" height="180" viewBox="0 0 300 200" style="max-width: 100%;">
                            <!-- Prompt (top left) -->
                            <rect x="40" y="30" width="70" height="50" rx="10" fill="var(--ocean-teal)" stroke="var(--charcoal-brown)" stroke-width="3" />
                            <text x="75" y="60" fill="var(--cream)" font-family="Work Sans, sans-serif" font-size="12" font-weight="bold" text-anchor="middle">PROMPT</text>

                            <!-- Run (top right) -->
                            <rect x="190" y="30" width="70" height="50" rx="10" fill="var(--sunset-orange)" stroke="var(--charcoal-brown)" stroke-width="3" />
                            <text x="225" y="60" fill="var(--cream)" font-family="Work Sans, sans-serif" font-size="12" font-weight="bold" text-anchor="middle">RUN</text>

                            <!-- Prompt w/ Bug Report (bottom right) -->
                            <rect x="175" y="120" width="85" height="60" rx="10" fill="var(--burnt-sienna)" stroke="var(--charcoal-brown)" stroke-width="3" />
                            <text x="217.5" y="145" fill="var(--cream)" font-family="Work Sans, sans-serif" font-size="11" font-weight="bold" text-anchor="middle">PROMPT +</text>
                            <text x="217.5" y="165" fill="var(--cream)" font-family="Work Sans, sans-serif" font-size="11" font-weight="bold" text-anchor="middle">BUG FIX</text>

                            <!-- Run (bottom left) -->
                            <rect x="40" y="120" width="70" height="50" rx="10" fill="var(--sunset-orange)" stroke="var(--charcoal-brown)" stroke-width="3" />
                            <text x="75" y="150" fill="var(--cream)" font-family="Work Sans, sans-serif" font-size="12" font-weight="bold" text-anchor="middle">RUN</text>

                            <!-- Arrow: Prompt to Run (top) -->
                            <path d="M 110 55 Q 150 40, 190 55" stroke="var(--charcoal-brown)" stroke-width="2" fill="none" />
                            <polygon points="190,55 186,52 186,58" fill="var(--charcoal-brown)" />

                            <!-- Arrow: Run to Bug Report (right side, if error) -->
                            <path d="M 225 80 Q 245 105, 225 120" stroke="var(--burnt-sienna)" stroke-width="2" fill="none" />
                            <polygon points="225,120 228,116 222,116" fill="var(--burnt-sienna)" />
                            <text x="250" y="105" fill="var(--burnt-sienna)" font-size="11" font-weight="bold">WIPEOUT!</text>

                            <!-- Arrow: Bug Report to Run (bottom) -->
                            <path d="M 175 150 Q 142.5 165, 110 150" stroke="var(--charcoal-brown)" stroke-width="2" fill="none" />
                            <polygon points="110,150 114,153 114,147" fill="var(--charcoal-brown)" />

                            <!-- Arrow: Run back to Prompt (left side) -->
                            <path d="M 75 120 Q 55 95, 75 80" stroke="var(--charcoal-brown)" stroke-width="2" fill="none" />
                            <polygon points="75,80 72,84 78,84" fill="var(--charcoal-brown)" />
                        </svg>
                    </div>

                    <ul style="list-style: none; padding-left: 0; color: var(--cream);">
                        <li style="padding: 5px 0; padding-left: 25px; position: relative;">
                            <span style="position: absolute; left: 0; color: var(--cream); font-weight: bold;">→</span>
                            Create your initial program
                        </li>
                        <li style="padding: 5px 0; padding-left: 25px; position: relative;">
                            <span style="position: absolute; left: 0; color: var(--cream); font-weight: bold;">→</span>
                            When something breaks, gather clues:
                        </li>
                        <li style="padding: 5px 0; padding-left: 45px;">• What triggered the error?</li>
                        <li style="padding: 5px 0; padding-left: 45px;">• Screenshot the problem</li>
                        <li style="padding: 5px 0; padding-left: 45px;">• Check browser console</li>
                        <li style="padding: 5px 0; padding-left: 25px; position: relative;">
                            <span style="position: absolute; left: 0; color: var(--cream); font-weight: bold;">→</span>
                            Share findings with the LLM to fix
                        </li>
                    </ul>
                </div>

                <div style="background: var(--sage-green); border: 3px solid var(--charcoal-brown); border-radius: 10px; padding: 20px; margin-bottom: 20px; position: relative;">
                    <h5 style="color: var(--cream); font-size: 1.3rem; margin-bottom: 15px;">🚀 Level 3: Big Wave Pro</h5>

                    <!-- Level 3 Diagram -->
                    <div style="display: flex; justify-content: center; margin: 15px 0;">
                        <svg width="280" height="160" viewBox="0 0 300 180" style="max-width: 100%;">
                            <!-- Prompt for Spec -->
                            <rect x="20" y="60" width="80" height="60" rx="10" fill="var(--sage-green)" stroke="var(--charcoal-brown)" stroke-width="3" />
                            <text x="60" y="85" fill="var(--charcoal-brown)" font-family="Work Sans, sans-serif" font-size="11" font-weight="bold" text-anchor="middle">PROMPT</text>
                            <text x="60" y="105" fill="var(--charcoal-brown)" font-family="Work Sans, sans-serif" font-size="11" font-weight="bold" text-anchor="middle">FOR SPEC</text>

                            <!-- Prompt Agent -->
                            <rect x="110" y="60" width="80" height="60" rx="10" fill="var(--peach-glow)" stroke="var(--charcoal-brown)" stroke-width="3" />
                            <text x="150" y="85" fill="var(--charcoal-brown)" font-family="Work Sans, sans-serif" font-size="11" font-weight="bold" text-anchor="middle">AGENT</text>
                            <text x="150" y="105" fill="var(--charcoal-brown)" font-family="Work Sans, sans-serif" font-size="11" font-weight="bold" text-anchor="middle">+ SPEC</text>

                            <!-- Run -->
                            <rect x="200" y="60" width="80" height="60" rx="10" fill="var(--sunset-orange)" stroke="var(--charcoal-brown)" stroke-width="3" />
                            <text x="240" y="95" fill="var(--cream)" font-family="Work Sans, sans-serif" font-size="14" font-weight="bold" text-anchor="middle">RUN</text>

                            <!-- Arrows -->
                            <path d="M 100 90 L 110 90" stroke="var(--charcoal-brown)" stroke-width="2" fill="none" />
                            <polygon points="110,90 106,87 106,93" fill="var(--charcoal-brown)" />

                            <path d="M 190 90 L 200 90" stroke="var(--charcoal-brown)" stroke-width="2" fill="none" />
                            <polygon points="200,90 196,87 196,93" fill="var(--charcoal-brown)" />

                            <!-- Feedback loop -->
                            <path d="M 240 120 Q 240 140, 220 140 L 80 140 Q 60 140, 60 120" stroke="var(--charcoal-brown)" stroke-width="2" fill="none" stroke-dasharray="5,5" />
                            <polygon points="60,120 63,124 57,124" fill="var(--charcoal-brown)" />
                        </svg>
                    </div>

                    <ul style="list-style: none; padding-left: 0; color: var(--cream);">
                        <li style="padding: 5px 0; padding-left: 25px; position: relative;">
                            <span style="position: absolute; left: 0; color: var(--cream); font-weight: bold;">→</span>
                            Write detailed game description
                        </li>
                        <li style="padding: 5px 0; padding-left: 25px; position: relative;">
                            <span style="position: absolute; left: 0; color: var(--cream); font-weight: bold;">→</span>
                            LLM reviews & asks questions
                        </li>
                        <li style="padding: 5px 0; padding-left: 25px; position: relative;">
                            <span style="position: absolute; left: 0; color: var(--cream); font-weight: bold;">→</span>
                            Generate comprehensive spec
                        </li>
                        <li style="padding: 5px 0; padding-left: 25px; position: relative;">
                            <span style="position: absolute; left: 0; color: var(--cream); font-weight: bold;">→</span>
                            Use coding agents (Cursor, Claude Code)
                        </li>
                        <li style="padding: 5px 0; padding-left: 25px; position: relative;">
                            <span style="position: absolute; left: 0; color: var(--cream); font-weight: bold;">→</span>
                            Implement full application
                        </li>
                    </ul>
                </div>
            `
        },
        widget7: {
            title: 'Widget Seven',
            body: '<p>Creative flow states and how to achieve them while building digital experiences.</p>'
        },
        widget8: {
            title: 'Widget Eight',
            body: '<p>Musical inspiration and rhythm-based approaches to problem-solving in code.</p>'
        }
    };

    const content = widgetContent[widgetId] || { title: 'Widget', body: '<p>Content coming soon!</p>' };

    modalTitle.textContent = content.title;
    modalBody.innerHTML = content.body;
    modal.classList.add('active');

    console.log(`Opened modal for ${widgetId}`);
}

/**
 * Close the modal
 */
function closeModal() {
    const modal = document.getElementById('modal');
    modal.classList.remove('active');
    console.log('Modal closed');
}

/**
 * Create a dive deeper widget HTML
 * @param {string} promptText - The prompt text to copy to clipboard
 * @returns {string} HTML string for the widget
 */
function createDiveDeeperWidget(promptText) {
    // Escape the prompt text for safe embedding in HTML onclick attribute
    const escapedPrompt = promptText
        .replace(/\\/g, '\\\\')  // Escape backslashes first
        .replace(/'/g, "\\'")    // Escape single quotes
        .replace(/"/g, '\\"')    // Escape double quotes
        .replace(/\n/g, '\\n')   // Escape newlines
        .replace(/\r/g, '\\r')   // Escape carriage returns
        .replace(/\t/g, '\\t');  // Escape tabs

    return `
        <div class="dive-deeper-widget">
            <button class="dive-deeper-btn" onclick="handleDiveDeeperClick(this, '${escapedPrompt}')">
                Dive Deeper 🤿
            </button>
            <div class="llm-links">
                <a href="https://gemini.google.com" target="_blank" class="llm-link">Gemini</a>
                <a href="https://chatgpt.com" target="_blank" class="llm-link">ChatGPT</a>
                <a href="https://claude.ai" target="_blank" class="llm-link">Claude</a>
            </div>
        </div>
    `;
}

/**
 * Handle dive deeper button click
 * @param {HTMLElement} button - The button element that was clicked
 * @param {string} promptText - The prompt text to copy
 */
function handleDiveDeeperClick(button, promptText) {
    // Copy to clipboard
    copyToClipboard(promptText);

    // Update button state
    button.textContent = 'Prompt Copied! ✓';
    button.classList.add('copied');
    button.disabled = true;

    // Show LLM links
    const linksContainer = button.nextElementSibling;
    linksContainer.classList.add('show');

    // Reset after 6 seconds
    setTimeout(() => {
        button.textContent = 'Dive Deeper 🤿';
        button.classList.remove('copied');
        button.disabled = false;
        linksContainer.classList.remove('show');
    }, 6000);
}

/**
 * Copy text to clipboard
 * @param {string} text - The text to copy to clipboard
 */
function copyToClipboard(text) {
    // Modern clipboard API with fallback
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            console.log('Text copied to clipboard');
        }).catch(err => {
            console.error('Failed to copy text: ', err);
            fallbackCopyToClipboard(text);
        });
    } else {
        fallbackCopyToClipboard(text);
    }
}

/**
 * Fallback method to copy text to clipboard
 * @param {string} text - The text to copy
 */
function fallbackCopyToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.top = '0';
    textArea.style.left = '0';
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';

    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
        document.execCommand('copy');
        console.log('Text copied to clipboard (fallback)');
    } catch (err) {
        console.error('Failed to copy text (fallback): ', err);
    }

    document.body.removeChild(textArea);
}

// Close modal when clicking outside of it
document.addEventListener('click', function(event) {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        closeModal();
    }
});

// Export functions for potential external use
window.vibeWorkshop = {
    nextPage,
    previousPage,
    goToPage,
    getCurrentPage,
    getTotalPages,
    isFirstPage,
    isLastPage,
    openModal,
    closeModal,
    createDiveDeeperWidget,
    handleDiveDeeperClick,
    copyToClipboard
};
