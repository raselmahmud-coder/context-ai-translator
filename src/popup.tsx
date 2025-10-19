import { useState, useEffect } from "react"
import { useStorage } from "@plasmohq/storage"
import "./style.css"

const LANGUAGES = [
  { code: "bn", name: "Bengali", flag: "🇧🇩" },
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "es", name: "Spanish", flag: "🇪🇸" },
  { code: "fr", name: "French", flag: "🇫🇷" },
  { code: "de", name: "German", flag: "🇩🇪" },
  { code: "it", name: "Italian", flag: "🇮🇹" },
  { code: "pt", name: "Portuguese", flag: "🇵🇹" },
  { code: "ru", name: "Russian", flag: "🇷🇺" },
  { code: "ja", name: "Japanese", flag: "🇯🇵" },
  { code: "ko", name: "Korean", flag: "🇰🇷" },
  { code: "zh", name: "Chinese", flag: "🇨🇳" },
  { code: "ar", name: "Arabic", flag: "🇸🇦" },
  { code: "hi", name: "Hindi", flag: "🇮🇳" },
  { code: "th", name: "Thai", flag: "🇹🇭" },
  { code: "vi", name: "Vietnamese", flag: "🇻🇳" },
  { code: "tr", name: "Turkish", flag: "🇹🇷" },
  { code: "pl", name: "Polish", flag: "🇵🇱" },
  { code: "nl", name: "Dutch", flag: "🇳🇱" },
  { code: "sv", name: "Swedish", flag: "🇸🇪" },
  { code: "da", name: "Danish", flag: "🇩🇰" },
  { code: "no", name: "Norwegian", flag: "🇳🇴" }
]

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

function IndexOptions() {
  const [userSettings, setUserSettings] = useStorage<UserSettings>("userSettings", defaultSettings)

  const handleLanguageChange = (language: string) => {
    setUserSettings({ ...userSettings, targetLanguage: language })
  }

  const handleProficiencyChange = (level: string) => {
    setUserSettings({ ...userSettings, proficiencyLevel: level })
  }

  const handleToggleSetting = (key: keyof UserSettings) => {
    setUserSettings({ ...userSettings, [key]: !userSettings[key] })
  }

  return (
    <div className="options-container">
      <div className="options-header">
        <h1>Context Learner Settings</h1>
        <p>Customize your language learning experience</p>
      </div>

      <div className="options-content">
        {/* Language Selection */}
        <div className="settings-section">
          <h2>🌍 Target Language</h2>
          <p>Choose the language you want to translate to</p>
          <div className="language-grid">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                className={`language-option ${
                  userSettings.targetLanguage === lang.code ? "selected" : ""
                }`}
                onClick={() => handleLanguageChange(lang.code)}
              >
                <span className="flag">{lang.flag}</span>
                <span className="name">{lang.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Proficiency Level */}
        <div className="settings-section">
          <h2>📚 Proficiency Level</h2>
          <p>Adjust example complexity based on your level</p>
          <div className="proficiency-options">
            {[
              { value: "beginner", label: "Beginner", desc: "Simple examples" },
              { value: "intermediate", label: "Intermediate", desc: "Moderate complexity" },
              { value: "advanced", label: "Advanced", desc: "Complex examples" }
            ].map((level) => (
              <label key={level.value} className="proficiency-option">
                <input
                  type="radio"
                  name="proficiency"
                  value={level.value}
                  checked={userSettings.proficiencyLevel === level.value}
                  onChange={(e) => handleProficiencyChange(e.target.value)}
                />
                <div className="option-content">
                  <strong>{level.label}</strong>
                  <span>{level.desc}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Additional Settings */}
        <div className="settings-section">
          <h2>⚙️ Additional Settings</h2>
          <div className="toggle-settings">
            <label className="toggle-option">
              <input
                type="checkbox"
                checked={userSettings.autoTranslate}
                onChange={() => handleToggleSetting("autoTranslate")}
              />
              <div className="toggle-content">
                <strong>Auto-translate on selection</strong>
                <span>Automatically translate selected text</span>
              </div>
            </label>

            <label className="toggle-option">
              <input
                type="checkbox"
                checked={userSettings.showExamples}
                onChange={() => handleToggleSetting("showExamples")}
              />
              <div className="toggle-content">
                <strong>Show example sentences</strong>
                <span>Display contextual examples</span>
              </div>
            </label>

            <label className="toggle-option">
              <input
                type="checkbox"
                checked={userSettings.saveToFlashcards}
                onChange={() => handleToggleSetting("saveToFlashcards")}
              />
              <div className="toggle-content">
                <strong>Auto-save to flashcards</strong>
                <span>Automatically save translations</span>
              </div>
            </label>
          </div>
        </div>

        {/* Current Settings Summary */}
        <div className="settings-summary">
          <h3>Current Settings</h3>
          <div className="summary-grid">
            <div className="summary-item">
              <span className="label">Target Language:</span>
              <span className="value">
                {LANGUAGES.find(l => l.code === userSettings.targetLanguage)?.flag} {" "}
                {LANGUAGES.find(l => l.code === userSettings.targetLanguage)?.name}
              </span>
            </div>
            <div className="summary-item">
              <span className="label">Proficiency:</span>
              <span className="value">{userSettings.proficiencyLevel}</span>
            </div>
            <div className="summary-item">
              <span className="label">Auto-translate:</span>
              <span className="value">{userSettings.autoTranslate ? "On" : "Off"}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default IndexOptions