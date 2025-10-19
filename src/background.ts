// Store the latest selected text
let latestSelectedText = ""

// Listen for messages from content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "TEXT_SELECTED") {
    latestSelectedText = message.text
    console.log("Text selected:", message.text)
  }
})

// Listen for messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "GET_SELECTED_TEXT") {
    sendResponse({ text: latestSelectedText })
  }
})

// Handle keyboard shortcut
chrome.commands.onCommand.addListener((command) => {
  if (command === "open-popup") {
    // Send message to content script to show floating popup
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, {
          type: "SHOW_FLOATING_POPUP",
          selectedText: latestSelectedText
        })
      }
    })
  }
})

// Handle settings changes
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === "sync" && changes.userSettings) {
    console.log("User settings updated:", changes.userSettings.newValue)
  }
})