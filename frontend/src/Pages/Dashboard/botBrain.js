// Cloud LLM Intent Engine
// Uses a free, keyless AI gateway (pollinations.ai) to process ANY text query.

export const getBotResponse = async (userInput, lastPrediction = null) => {
    try {
        // Construct the System Prompt
        let systemPrompt = "You are HemoBot, an AI medical assistant built directly into the HemoVision platform by an expert engineer. ";
        systemPrompt += "Your job is to answer questions about hematology, blood cells, dietary advice, and general biology. ";
        systemPrompt += "Keep your answers PRECISE, professional, yet encouraging. Maximum 3 sentences. ";
        
        // Inject context if the user has made a prediction recently
        if (lastPrediction) {
            systemPrompt += `CONTEXT: The user's most recent microscopic scan detected a ${lastPrediction}. Take this into account if they ask about their recent results or ask for dietary advice. `;
        }
        
        const finalPrompt = `${systemPrompt}\n\nUser Question: ${userInput}\n\nHemoBot Answer:`;

        // We use text.pollinations.ai as an unauthenticated LLM relay for immediate, seamless responses without requiring an OpenAI API key.
        const encodedPrompt = encodeURIComponent(finalPrompt);
        
        const response = await fetch(`https://text.pollinations.ai/${encodedPrompt}`);
        
        if (!response.ok) {
            throw new Error(`Cloud API returned status ${response.status}`);
        }

        const textResponse = await response.text();
        return textResponse.trim();

    } catch (error) {
        console.error("HemoBot API Error:", error);
        return "I apologize, my cloud connection is currently unstable. Please check your internet connection or try asking me again in a moment!";
    }
};
