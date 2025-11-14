import "../styles/result.css"
import audio from "../assets/sound_max_fill.svg"
import copy from "../assets/Copy.svg"
import reverse from "../assets/Horizontal_top_left_main.svg"
import { useContext } from "react"
import { UserContext } from "../App"
import { useTextToSpeech } from "../hooks/useTextToSpeech"

export const Result = () => {
    const { 
        resultLanguage, 
        setResultLanguage, 
        translatedText 
    } = useContext(UserContext);


      const { speak } = useTextToSpeech();

    const handleSpeak = () => {
        if (translatedText.trim()) {
            speak(translatedText, resultLanguage);
        }
    }

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(translatedText);
            alert('Translation copied to clipboard!');
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
    }
        const handleSwapLanguages = () => {
        setSourceLanguage(resultLanguage);
        setResultLanguage(sourceLanguage);
    }

    
    return (
        <div className="result">
            <form>
                <div className="language">
                    <div className="cont">
                                               
                        <input type="radio" id="result-english" name="result_language" value="en" checked={resultLanguage === "en"} onChange={() => setResultLanguage("en")}/>
                        <label htmlFor="result-english">English</label>
                        
                        <input  type="radio" id="result-french" name="result_language"  value="fr" checked={resultLanguage === "fr"}  onChange={() => setResultLanguage("fr")}  />
                        <label htmlFor="result-french">French</label>
            
                        <input  type="radio"  id="result-spanish"  name="result_language"  value="es" checked={resultLanguage === "es"}  onChange={() => setResultLanguage("es")} />
                        <label htmlFor="result-spanish">Spanish</label>
                    </div>
                    <button type="button" className="swap">
                        <img src={reverse} alt="swap languages"  onClick={handleSwapLanguages}/>
                    </button>
                </div>
                
 
                <textarea 
                    value={translatedText} 
                    placeholder="Bonjour, comment vas-tu?" 
                    readOnly
                />
                
                <div className="actions">
                    <div>
                        <button type="button" className="action-button" onClick={handleSpeak}>
                            <img src={audio} alt="audio button" />
                        </button>
                        <button type="button" className="action-button" onClick={handleCopy}>
                            <img src={copy} alt="copy button" />
                        </button>
                    </div>
                    <span></span>
                </div>
            </form>
        </div>
    )
}