import type { PlasmoCSConfig } from "plasmo"

export const config: PlasmoCSConfig = {
  matches: ["<all_urls>"] // Run on all websites
}

// Listen for text selection
document.addEventListener("mouseup", () => {
  const selectedText = window.getSelection()?.toString().trim()

  if (selectedText && selectedText.length > 0) {
    // Send selected text to background script
    chrome.runtime.sendMessage({
      type: "TEXT_SELECTED",
      text: selectedText,
      url: window.location.href,
      timestamp: Date.now()
    })
  }
})

// Also listen for keyboard selection (Ctrl+A, etc.)
document.addEventListener("keyup", (event) => {
  if (event.ctrlKey || event.metaKey) {
    const selectedText = window.getSelection()?.toString().trim()

    if (selectedText && selectedText.length > 0) {
      chrome.runtime.sendMessage({
        type: "TEXT_SELECTED",
        text: selectedText,
        url: window.location.href,
        timestamp: Date.now()
      })
    }
  }
})

// Listen for messages from background script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "SHOW_FLOATING_POPUP") {
    showFloatingPopup(message.selectedText)
  }
})

// Create floating popup
function showFloatingPopup(selectedText: string) {
  // Remove existing popup if any
  const existingPopup = document.getElementById("context-learner-popup")
  if (existingPopup) {
    existingPopup.remove()
  }

  // Create popup element
  const popup = document.createElement("div")
  popup.id = "context-learner-popup"
  popup.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 400px;
    max-height: 500px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    z-index: 10000;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    overflow-y: auto;
  `

  popup.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
      <h2 style="margin: 0; font-size: 20px;">Context Learner</h2>
      <button id="close-popup" style="background: none; border: none; color: white; font-size: 20px; cursor: pointer;">×</button>
    </div>
    
    <div style="margin-bottom: 16px;">
      <label style="display: block; margin-bottom: 8px; font-weight: 600;">Selected Text:</label>
      <textarea 
        id="selected-text" 
        style="width: 100%; padding: 12px; border: 2px solid rgba(255, 255, 255, 0.2); border-radius: 8px; background: rgba(255, 255, 255, 0.1); color: white; font-size: 14px; resize: vertical; min-height: 60px;"
        placeholder="No text selected"
      >${selectedText || ""}</textarea>
    </div>
    
    <button 
      id="translate-btn" 
      style="width: 100%; padding: 12px; background: linear-gradient(45deg, #ff6b6b, #ee5a24); color: white; border: none; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer; margin-bottom: 16px;"
    >
      Get Translation
    </button>
    
    <div id="results" style="display: none;">
      <div style="background: rgba(255, 255, 255, 0.1); border-radius: 8px; padding: 16px; margin-bottom: 16px;">
        <h3 style="margin: 0 0 12px 0; font-size: 16px;">Translation</h3>
        <p id="translation-text" style="margin: 0; font-size: 18px; font-weight: 500;"></p>
      </div>
      
      <div style="display: flex; gap: 12px;">
        <button style="flex: 1; padding: 10px; border: 2px solid rgba(255, 255, 255, 0.3); border-radius: 6px; background: rgba(255, 255, 255, 0.1); color: white; font-size: 14px; cursor: pointer;">
          💾 Save to Flashcards
        </button>
        <button style="flex: 1; padding: 10px; border: 2px solid rgba(255, 255, 255, 0.3); border-radius: 6px; background: rgba(255, 255, 255, 0.1); color: white; font-size: 14px; cursor: pointer;">
          📤 Export CSV
        </button>
      </div>
    </div>
  `

  // Add event listeners
  const closeBtn = popup.querySelector("#close-popup")
  const translateBtn = popup.querySelector("#translate-btn")
  const results = popup.querySelector("#results")
  const translationText = popup.querySelector("#translation-text")

  closeBtn.addEventListener("click", () => {
    popup.remove()
  })

  translateBtn.addEventListener("click", () => {
    const text = (popup.querySelector("#selected-text") as HTMLTextAreaElement).value
    if (text.trim()) {
      // Simulate translation
      translationText.textContent = `Translation of: "${text}"`;
      (results as HTMLElement).style.display = "block"
    }
  })

  // Close popup when clicking outside
  popup.addEventListener("click", (e) => {
    if (e.target === popup) {
      popup.remove()
    }
  })

  // Add to page
  document.body.appendChild(popup)

  // Focus the textarea
  const textarea = popup.querySelector("#selected-text") as HTMLTextAreaElement
  textarea.focus()
  textarea.select()
}