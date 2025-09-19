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
            `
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
            `
        },
        widget6: {
            title: 'Debug / Development Loop',
            body: `
                <p>The approach towards vibe coding is roughly trial and error-ing you're way to working code. This isn't <em>that</em> much different from certain approaches to writing software. "Test Driven Development" is a similar process used by developers: we write a test that fails, then update the code so that it passes.</p>
                <p><strong>Program → Run → Update → Run…</strong></p>
                <p>Roughly, you'll want to…</p>
                <ul>
                    <li>Describe the way you want your software to work</li>
                    <li>Run it</li>
                    <li>Describe how you want it to be changed</li>
                </ul>

                <h4 style="color: var(--burnt-sienna); margin-top: 20px;">Level 1: Use the LLM to program</h4>
                <ul>
                    <li>Describe that you want a game like Tetris</li>
                    <li>Download and open the HTML file</li>
                    <li>Oh no! The background is black, and you want it to be white. Tell the LLM to update the background, re-download the file</li>
                </ul>

                <h4 style="color: var(--burnt-sienna); margin-top: 20px;">Level 2: Debug with an LLM</h4>
                <ul>
                    <li>Describe that you want a game like Tetris</li>
                    <li>Download and open the HTML file…</li>
                    <li>Something goes wrong!
                        <ul style="margin-top: 10px;">
                            <li>Gather information about what went wrong:
                                <ul style="margin-top: 5px;">
                                    <li>What did you do to make it break</li>
                                    <li>Are there any errors showing on the screen</li>
                                    <li>Can you take a screenshot of the issue</li>
                                    <li>If you open the browser "developer tools", do you see any red text in the console?</li>
                                </ul>
                            </li>
                            <li>Collate this information and ask the LLM to solve the issue.</li>
                        </ul>
                    </li>
                </ul>

                <h4 style="color: var(--burnt-sienna); margin-top: 20px;">Level 3: Complex software with an LLM</h4>
                <ul>
                    <li>Describe that you want a game like Candy Crush. Create an in-depth description of the game</li>
                    <li>Ask the LLM to review your description, ask clarifying questions, and then produce a larger software spec.</li>
                    <li>Pass the software spec to a coding agent like Cursor, Claude Code, or Codex, and ask it to implement.</li>
                </ul>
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
    closeModal
};
