import { useState, createContext } from 'react'
import './App.css'
import logo from "./assets/logo.svg"
import { Source } from './Components/Source'
import { Result } from './Components/Result'

export const UserContext = createContext();

function App() {
  const [sourceLanguage, setSourceLanguage] = useState("en");
  const [resultLanguage, setResultLanguage] = useState("fr");
  const [sourceText, setSourceText] = useState("Hello, how are you?");
  const [translatedText, setTranslatedText] = useState("");

  const languageActions = {
    sourceLanguage,
    setSourceLanguage,
    resultLanguage,
    setResultLanguage,
    sourceText,
    setSourceText,
    translatedText,
    setTranslatedText
  }

  return (
    <>
      <div className='logo-holder'><img src={logo} /></div>
      <main>
        <UserContext.Provider value={languageActions}>
          <Source />
          <Result />
        </UserContext.Provider>
      </main>
    </>
  )
}

export default App;