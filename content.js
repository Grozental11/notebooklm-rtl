/**
 * Configuration: Selectors for Chat, Notes, Artifacts (Tables/Docs) & Titles
 */
const CONFIG = {
  // Main Containers
  CONTAINERS_SELECTOR: 'section.chat-panel, chat-panel, note-editor, table-viewer, labs-tailwind-doc-viewer, .artifact-content, .artifact-viewer-container, table',
  
  // Input Elements
  INPUT_SELECTOR: '.query-box-input, .note-header__editable-title, .artifact-title, textarea, input[type="text"], artifact-content, artifact-content-scrollable, table',
  
  // Text Content Elements
  TEXT_CONTENT_SELECTOR: '.message-text-content, .paragraph, td, th, .artifact-title, artifact-content, artifact-content-scrollable, table'
};

/**
 * Check if text contains Hebrew characters
 */
function hasHebrew(text) {
  return /[\u0590-\u05FF]/.test(text);
}

/**
 * Apply RTL styling for content display
 */
function applyRtl(element) {
  if (element.getAttribute('dir') === 'rtl') return;
  
  element.setAttribute('dir', 'rtl');
  element.style.textAlign = 'right';
  element.style.direction = 'rtl';
  element.style.textAlignLast = 'right';
}

/**
 * Apply auto direction styling for inputs and editable elements
 */
function applyAutoDir(element) {
  if (element.getAttribute('dir') === 'auto') return;
  element.setAttribute('dir', 'auto');
  element.style.textAlign = 'start';
}

/**
 * Process a node and apply appropriate text direction
 * @param {HTMLElement} node - The DOM node to process
 */
function processNode(node) {
  // Handle input elements
  if (node.matches && (node.matches(CONFIG.INPUT_SELECTOR) || node.tagName === 'TEXTAREA' || node.tagName === 'INPUT')) {
    if (node.matches(CONFIG.INPUT_SELECTOR) || node.tagName === 'TEXTAREA') {
      applyAutoDir(node);
    }
    return;
  }

  // Ensure we are inside an approved container
  const container = node.closest ? node.closest(CONFIG.CONTAINERS_SELECTOR) : null;
  if (!container) return;

  // Handle text content
  if (node.nodeType === Node.ELEMENT_NODE) {
    let targets = [];
    
    // Check if the node itself is a target
    if (node.matches(CONFIG.TEXT_CONTENT_SELECTOR)) {
        targets.push(node);
    } 
    
    // Check inside the node for targets (recursively)
    // This is crucial for tables where rows (tr) are added, containing cells (td)
    const children = node.querySelectorAll(CONFIG.TEXT_CONTENT_SELECTOR);
    children.forEach(child => targets.push(child));

    // Apply RTL to targets containing Hebrew
    targets.forEach(target => {
        const text = target.value || target.innerText || target.textContent;
        // Logic: If it has Hebrew and is longer than 1 char
        if (hasHebrew(text) && text.trim().length > 1) {
            
            // If it's an input/title, use 'auto', otherwise force 'rtl'
            if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
                applyAutoDir(target);
            } else {
                applyRtl(target);
            }
        }
    });
  }
}

/**
 * Watch for dynamic changes in the DOM
 */
const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    mutation.addedNodes.forEach((node) => {
      if (node.nodeType === Node.ELEMENT_NODE) {
        processNode(node);
      }
    });
  });
});

// Start observing the document
observer.observe(document.body, { childList: true, subtree: true });

// Scan existing content
const runScan = () => {
  const selector = `${CONFIG.CONTAINERS_SELECTOR} ${CONFIG.TEXT_CONTENT_SELECTOR}, ${CONFIG.INPUT_SELECTOR}`;
  document.querySelectorAll(selector).forEach(processNode);
  document.querySelectorAll('td, th').forEach(processNode);
};

// Initial scan
runScan();

// Delayed scan for late-loading content
setTimeout(runScan, 1000);

/**
 * Periodic scan for dynamically rendered content
 * Handles virtual scrolling and late-loading components
 */
setInterval(() => {
  if (document.querySelector('table-viewer, .artifact-content')) {
    runScan();
  }
}, 2000);