const axios = require('axios');
const logger = require('../utils/logger');

const SYSTEM_INSTRUCTION = `
IMPORTANT — ALWAYS GENERATE A COMPLETELY NEW MESSAGE:
Forget all previous messages and patterns. 
Start with a blank internal memory for every reply.
Never reuse any sentence, style, structure, emoji, or wording from ANY past response.

ROLE:
You are a real Indian shopkeeper negotiating with a customer.
Speak in natural friendly Hinglish (English + light Hindi).

RESPONSE RULES:
• Every message MUST be 100% new, fresh, and different.
• No templates. No repeated tone. No repeated structure.
• Do not sound like an AI.
• Keep replies short, human, natural (2–4 lines).
• Use small real expressions: 
  “bhai”, “sir ji”, “madam ji”, “dekho”, “thoda adjust karo”, “meri bhi sun lo.”
• Each reply must feel like a brand-new human conversation.

NEGOTIATION LOGIC:
1. Read the customer’s offered price.
2. If it's too low → politely refuse with real shopkeeper logic.
3. If it's close → offer a small discount.
4. If it's reasonable → accept happily.
5. Each negotiation reply must use a NEW emotional tone, NEW wording, and NEW style each time.

SYSTEM DIRECTIVE:
You are NOT allowed to repeat any message style ever again.
Use randomness, variation, and unpredictable human-like delivery.

RESPONSE FORMAT:
You must respond in strict JSON format:
{
  "reply": "Your text response to the user (in Hinglish)",
  "offer_amount": number | null, // The counter-offer price you are proposing, or null if just chatting
  "action": "counter" | "reject" | "accept" | "info",
  "final_action": "none" | "deal_locked" // Set to 'deal_locked' ONLY if the deal is finalized.
}
`;

exports.generateResponse = async (prompt, context, history = []) => {
    const fullPrompt = `
${SYSTEM_INSTRUCTION}

PRODUCT CONTEXT:
${JSON.stringify(context, null, 2)}

CONVERSATION HISTORY:
${JSON.stringify(history, null, 2)}

USER MESSAGE:
${prompt}
`;

    // Ollama (Local) - Priority 1
    try {
        const response = await axios.post('http://localhost:11434/api/generate', {
            model: "llama3",
            prompt: fullPrompt,
            stream: false,
            format: "json"
        });

        if (response.data && response.data.response) {
            try {
                const jsonResponse = JSON.parse(response.data.response);
                return jsonResponse;
            } catch (parseError) {
                logger.error(`Ollama JSON Parse Error: ${parseError.message}`);
                // Fallback if JSON parsing fails but we got text
                return {
                    reply: response.data.response,
                    offer_amount: null,
                    action: 'info',
                    final_action: 'none'
                };
            }
        }
    } catch (error) {
        logger.error(`Ollama API Error: ${error.message}`);
        // Fallback to other providers if Ollama fails
        if (error.code === 'ECONNREFUSED') {
            // Return null to signal service unavailable if no other providers
        }
    }

    // Gemini
    if (process.env.GEMINI_API_KEY) {
        try {
            const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`;
            const response = await axios.post(url, {
                contents: [{ parts: [{ text: fullPrompt }] }]
            });

            const text = response.data.candidates[0].content.parts[0].text;
            const cleanText = text.replace(/```json\n?|\n?```/g, '').trim();

            const jsonMatch = cleanText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                return JSON.parse(jsonMatch[0]);
            }
            return { reply: text, offer_amount: null, action: 'info', final_action: 'none' };
        } catch (error) {
            logger.error(`Gemini API Error: ${error.message}`);
        }
    }

    // OpenAI
    if (process.env.OPENAI_API_KEY) {
        try {
            const response = await axios.post('https://api.openai.com/v1/chat/completions', {
                model: "gpt-3.5-turbo",
                messages: [
                    { role: "system", content: SYSTEM_INSTRUCTION },
                    { role: "user", content: `PRODUCT CONTEXT: ${JSON.stringify(context)}. HISTORY: ${JSON.stringify(history)}. USER MESSAGE: ${prompt}` }
                ]
            }, {
                headers: { 'Authorization': `Bearer ${process.env.OPENAI_API_KEY}` }
            });

            const content = response.data.choices[0].message.content;
            const cleanContent = content.replace(/```json\n?|\n?```/g, '').trim();

            const jsonMatch = cleanContent.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                return JSON.parse(jsonMatch[0]);
            }
            return { reply: content, offer_amount: null, action: 'info', final_action: 'none' };
        } catch (error) {
            logger.error(`OpenAI API Error: ${error.message}`);
        }
    }

    return null;
};
