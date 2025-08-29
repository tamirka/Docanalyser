
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const model = 'gemini-2.5-flash';

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        answer: {
            type: Type.STRING,
            description: "The natural language answer to the user's question, based strictly on the document content.",
        },
        references: {
            type: Type.ARRAY,
            items: {
                type: Type.STRING,
            },
            description: "An array of exact quotes from the document that support the answer.",
        },
    },
    required: ["answer", "references"],
};


export const askQuestionAboutDocument = async (
  documentContent: string,
  question: string,
  chatHistory: ChatMessage[]
): Promise<{ answer: string; references: string[] }> => {
  try {
    // We will not use the chat history for now, but it's here for future extension.
    // The prompt is self-contained for each question to ensure it's always based on the document.
    const prompt = `
      You are an expert assistant specializing in analyzing technical documents.
      Your answers MUST be based ONLY on the content of the document provided below.
      Do not use any external knowledge.
      If the answer is in the document, provide the answer and quote the exact sentence or sentences from the document that support your answer.
      Your response must be a JSON object matching the provided schema.
      If the information is not in the document, respond that you cannot find the answer in the provided text, with an empty references array.

      DOCUMENT CONTENT:
      ---
      ${documentContent}
      ---

      Based on the document provided, answer the following question: "${question}"
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      }
    });

    const jsonString = response.text;
    const parsedResponse = JSON.parse(jsonString);

    if (parsedResponse.answer && Array.isArray(parsedResponse.references)) {
      return parsedResponse;
    } else {
      throw new Error("Invalid response format from AI.");
    }

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get a response from the AI assistant.");
  }
};
