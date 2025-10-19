import { useState, useEffect } from "react"
import { useStorage } from "@plasmohq/storage"
import "./style.css"

interface UserSettings {
  targetLanguage: string
  proficiencyLevel: string
  autoTranslate: boolean
  showExamples: boolean
  saveToFlashcards: boolean
}

const defaultSettings: UserSettings = {
  targetLanguage: "en",
  proficiencyLevel: "intermediate",
  autoTranslate: true,
  showExamples: true,
  saveToFlashcards: true
}

function IndexPopup() {
  const [selectedText, setSelectedText] = useState("")
  const [translation, setTranslation] = useState("")
  const [examples, setExamples] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)
  
  const [userSettings] = useStorage<UserSettings>("userSettings", defaultSettings)

  // Get selected text when popup opens
  useEffect(() => {
    chrome.runtime.sendMessage({ type: "GET_SELECTED_TEXT" }, (response) => {
      if (response && response.text) {
        setSelectedText(response.text)
        // Auto-translate if enabled
        if (userSettings.autoTranslate) {
          handleTranslate(response.text)
        }
      }
    })
  }, [userSettings.autoTranslate])

  const handleTranslate = async (text?: string) => {
    const textToTranslate = text || selectedText
    if (!textToTranslate.trim()) return
    
    setIsLoading(true)
    
    // Simulate API call with user settings
    setTimeout(() => {
      const targetLang = userSettings.targetLanguage
      const proficiency = userSettings.proficiencyLevel
      
      setTranslation(`Translation to ${targetLang}: "${textToTranslate}"`)
      
      if (userSettings.showExamples) {
        setExamples([
          `Example 1 (${proficiency}): "${textToTranslate}" in context`,
          `Example 2 (${proficiency}): Using "${textToTranslate}" naturally`,
          `Example 3 (${proficiency}): "${textToTranslate}" with collocations`
        ])
      }
      
      setIsLoading(false)
    }, 1000)
  }

  const handleSaveToFlashcards = () => {
    if (userSettings.saveToFlashcards) {
      console.log("Auto-saving to flashcards:", selectedText)
      // Add your save logic here
    } else {
      console.log("Manual save to flashcards:", selectedText)
    }
  }

  const getLanguageName = (code: string) => {
    const languages = {
      bn: "Bengali", en: "English", es: "Spanish", fr: "French", de: "German",
      it: "Italian", pt: "Portuguese", ru: "Russian", ja: "Japanese",
      ko: "Korean", zh: "Chinese", ar: "Arabic", hi: "Hindi",
      th: "Thai", vi: "Vietnamese", tr: "Turkish", pl: "Polish",
      nl: "Dutch", sv: "Swedish", da: "Danish", no: "Norwegian"
    }
    return languages[code] || code
  }

  const openOptionsPage = () => {
    chrome.runtime.openOptionsPage()
  }

  return (
    <div className="popup-container">
      <div className="popup-header">
        <h2>Context Learner</h2>
        <p>Translating to: <strong>{getLanguageName(userSettings.targetLanguage)}</strong></p>
        <p>Press <kbd>Ctrl+Z</kbd> to open floating popup</p>
      </div>
      
      <div className="popup-content">
        <div className="input-section">
          <label htmlFor="text-input">Selected Text:</label>
          <textarea
            id="text-input"
            className="text-input"
            placeholder="Select text on any webpage to see it here..."
            value={selectedText}
            onChange={(e) => setSelectedText(e.target.value)}
            rows={3}
          />
          <button 
            className="translate-btn"
            onClick={() => handleTranslate()}
            disabled={!selectedText.trim() || isLoading}
          >
            {isLoading ? "Translating..." : "Get Translation"}
          </button>
        </div>

        {translation && (
          <div className="results-section">
            <div className="translation-card">
              <h3>Translation</h3>
              <p className="translation-text">{translation}</p>
            </div>
            
            {examples.length > 0 && userSettings.showExamples && (
              <div className="examples-card">
                <h3>Example Sentences ({userSettings.proficiencyLevel})</h3>
                <ul className="examples-list">
                  {examples.map((example, index) => (
                    <li key={index} className="example-item">
                      {example}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="actions">
              <button className="save-btn" onClick={handleSaveToFlashcards}>
                💾 {userSettings.saveToFlashcards ? "Auto-saved" : "Save to Flashcards"}
              </button>
              <button className="export-btn">
                📤 Export CSV
              </button>
            </div>
          </div>
        )}

        <div className="quick-tips">
          <h4>💡 Settings</h4>
          <ul>
            <li>Target: <strong>{getLanguageName(userSettings.targetLanguage)}</strong></li>
            <li>Level: <strong>{userSettings.proficiencyLevel}</strong></li>
            <li>Auto-translate: <strong>{userSettings.autoTranslate ? "On" : "Off"}</strong></li>
            <li><button onClick={openOptionsPage} style={{background: 'none', border: 'none', color: '#ffd700', cursor: 'pointer', textDecoration: 'underline'}}>⚙️ Open Settings</button></li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default IndexPopup