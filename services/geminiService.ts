
import { GoogleGenAI, GenerateContentResponse, Modality } from "@google/genai";
import { MODELS, ALEXI_PERSONA } from "../constants";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const chatWithAlexi = async (message: string, history: { role: 'user' | 'model', text: string }[]) => {
  const ai = getAIClient();
  const chat = ai.chats.create({
    model: MODELS.TEXT,
    config: {
      systemInstruction: ALEXI_PERSONA.systemInstruction,
    },
    // Map history to standard contents format if needed, but simple message works too
  });

  // Re-creating session logic since simple message is better for state
  const response: GenerateContentResponse = await ai.models.generateContent({
    model: MODELS.TEXT,
    contents: [
        ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
        { role: 'user', parts: [{ text: message }] }
    ],
    config: {
        systemInstruction: ALEXI_PERSONA.systemInstruction,
    }
  });
  
  return response.text;
};

export const analyzeImageWithAlexi = async (imageBuffer: string, prompt: string) => {
  const ai = getAIClient();
  const imagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: imageBuffer.split(',')[1], // remove data:image/jpeg;base64,
    },
  };
  const textPart = { text: prompt };

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: MODELS.VISION,
    contents: { parts: [imagePart, textPart] },
    config: {
        systemInstruction: `You are Alexi. Analyze this image I sent you. ${ALEXI_PERSONA.systemInstruction}`,
    }
  });

  return response.text;
};

export const generateAlexiVoice = async (text: string): Promise<Uint8Array | undefined> => {
    const ai = getAIClient();
    try {
        const response = await ai.models.generateContent({
            model: MODELS.SPEECH,
            contents: [{ parts: [{ text: `Speak this as Alexi: ${text}` }] }],
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: {
                        prebuiltVoiceConfig: { voiceName: 'Kore' }, // Kore has a cool, modern feminine tone
                    },
                },
            },
        });
        
        const base64Data = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (!base64Data) return undefined;
        
        // Manual decode as per requirements
        const binaryString = atob(base64Data);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            bytes[i] = binaryString.charCodeAt(i);
        }
        return bytes;
    } catch (error) {
        console.error("Speech generation error:", error);
        return undefined;
    }
};

// Helper for audio playback as per guidelines
export const playRawPCM = async (audioData: Uint8Array) => {
    const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    const outputNode = outputAudioContext.createGain();
    outputNode.connect(outputAudioContext.destination);

    const dataInt16 = new Int16Array(audioData.buffer);
    const numChannels = 1;
    const frameCount = dataInt16.length / numChannels;
    const buffer = outputAudioContext.createBuffer(numChannels, frameCount, 24000);

    for (let channel = 0; channel < numChannels; channel++) {
        const channelData = buffer.getChannelData(channel);
        for (let i = 0; i < frameCount; i++) {
            channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
        }
    }

    const source = outputAudioContext.createBufferSource();
    source.buffer = buffer;
    source.connect(outputNode);
    source.start();
};
