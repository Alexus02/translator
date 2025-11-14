import "../styles/source.css"
import audio from "../assets/sound_max_fill.svg"
import copy from "../assets/Copy.svg"
import translate from "../assets/Sort_alfa.svg"
import { useContext,useState } from "react"
import { UserContext } from "../App"
import { useTextToSpeech } from "../hooks/useTextToSpeech"

export const Source = () => {
    const { 
        sourceLanguage, 
        setSourceLanguage, 
        resultLanguage, 
        sourceText, 
        setSourceText, 
        setTranslatedText 
    } = useContext(UserContext);


    const { speak} = useTextToSpeech();



    const handleSpeak = () => {
        if (sourceText.trim()) {
            speak(sourceText, sourceLanguage);
        }
    }

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(sourceText);
            alert('Text copied to clipboard!');
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }}


    const runTranslation = async (e) => {
        e.preventDefault();
        
        try {
            const response = await fetch("https://api.mymemory.translated.net/get?" + new URLSearchParams({
                q: sourceText,
                langpair: `${sourceLanguage}|${resultLanguage}`
            }));

            const data = await response.json();
            console.log(data);
            
            if (data.responseData && data.responseData.translatedText) {
                setTranslatedText(data.responseData.translatedText);
            } else {
                console.error("Translation failed:", data);
            }
        } catch (error) {
            console.error("Error during translation:", error);
        }
    }

    return (
        <div className="source">
            <form onSubmit={runTranslation}> 
                <div className="languages">
                    <span>Detect Language</span>

                    <input
                        type="radio"
                        id="source-english"
                        name="source_language"
                        value="en"
                        checked={sourceLanguage === "en"}
                        onChange={() => setSourceLanguage("en")}
                    />
                    <label htmlFor="source-english">English</label>

                    <input
                        type="radio"
                        id="source-french"
                        name="source_language"
                        value="fr"
                        checked={sourceLanguage === "fr"}
                        onChange={() => setSourceLanguage("fr")}
                    />
                    <label htmlFor="source-french">French</label>

                    <input
                        type="radio"
                        id="source-spanish"
                        name="source_language"
                        value="es"
                        checked={sourceLanguage === "es"}
                        onChange={() => setSourceLanguage("es")}
                    />
                    <label htmlFor="source-spanish">Spanish</label>
                </div>
                
               
                <textarea 
                    value={sourceText}
                    onChange={(e) => setSourceText(e.target.value)}
                    placeholder="Hello, how are you?" 
                    maxLength={500} 
                />
                
                <div className="actions">
                    <div>
                        <button type="button" className="action-button"  onClick={handleSpeak}>
                            <img src={audio} alt="audio button" />
                        </button>
                        <button type="button" className="action-button" onClick={handleCopy}>
                            <img src={copy} alt="copy button" />
                        </button>
                    </div>
                    <span></span>
                    <button type="submit">
                        <img src={translate} alt="translate button" />
                        <span>Translate</span>
                    </button>
                </div>
            </form>
        </div>
    )
}