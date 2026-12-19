const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

async function generateCaption(base64ImageFile)
{
    const contents = [
        {
            inlineData: {
                mimeType:"image/jpeg",
                data: base64ImageFile,
            },
        },
        {
            text: "Caption this Image."
        }
    ];

    const interaction = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: contents,
        });

    return interaction.text;

}

module.exports = generateCaption;