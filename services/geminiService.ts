
import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateWebsiteCode(prompt: string): Promise<string> {
  const fullPrompt = `
    You are an expert web developer. Your task is to create a complete, single-file website based on the user's prompt.
    The output must be a single, valid HTML file.
    - All CSS must be included within a <style> tag in the <head>.
    - All JavaScript must be included within a <script> tag before the closing </body> tag.
    - Do not use any external libraries or assets unless specifically asked. Use placeholder images from https://picsum.photos if needed.
    - The design should be modern, responsive, and aesthetically pleasing.
    - Pay close attention to the user's request and generate the most relevant and high-quality website possible.

    User's prompt: "${prompt}"

    Return ONLY the HTML code. Do not include any explanations or markdown formatting like \`\`\`html.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
    });
    
    // Clean up the response to ensure it's just the HTML
    let htmlCode = response.text;
    if (htmlCode.startsWith('```html')) {
        htmlCode = htmlCode.substring(7);
    }
    if (htmlCode.endsWith('```')) {
        htmlCode = htmlCode.substring(0, htmlCode.length - 3);
    }

    return htmlCode.trim();

  } catch (error) {
    console.error("Error generating website code:", error);
    throw new Error("Failed to generate website. Please try again.");
  }
}
