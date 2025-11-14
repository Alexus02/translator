import { useCallback } from 'react';

export const useTextToSpeech = () => {
    const speak = useCallback((text, language = 'en') => {
        if (!window.speechSynthesis) {
            alert('Text-to-speech not supported in your browser');
            return;
        }


        speechSynthesis.cancel();

   
        const languageMap = {
            'en': 'en-US',
            'fr': 'fr-FR',
            'es': 'es-ES'
        };

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = languageMap[language] || 'en-US';
        
    
        utterance.rate = 0.8; 
        utterance.pitch = 1;
        utterance.volume = 1;

        speechSynthesis.speak(utterance);
    }, []);

    const stopSpeaking = useCallback(() => {
        speechSynthesis.cancel();
    }, []);

    return { speak, stopSpeaking };
};