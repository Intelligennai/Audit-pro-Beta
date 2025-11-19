import { GoogleGenAI, Type } from "@google/genai";
import { AuditFormData, AuditResult, PitchRequest, SalesSummaryRequest, Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAuditReport = async (data: AuditFormData, language: Language): Promise<AuditResult> => {
  const model = "gemini-2.5-flash";

  const langInstruction = language === 'da' ? "Output the report content strictly in Danish." : "Output the report content in English.";

  const companyNameContext = data.companyName && data.companyName.trim() !== "" 
    ? `Name: ${data.companyName}` 
    : `Name: (Not provided, please infer the likely company name from the URL)`;

  const prompt = `
    Perform a comprehensive simulated audit for the following business entity:
    ${companyNameContext}
    URL: ${data.websiteUrl}
    Type: ${data.businessType}
    Focus Area: ${data.focusArea}

    Analyze potential strengths, weaknesses, opportunities, and threats.
    
    IMPORTANT: For the "Digital Marketing" or "Online Presence" section, you MUST generate simulated quantitative data for:
    1. Social Media Followers (Facebook, LinkedIn, Instagram)
    2. Online Reputation (Google Reviews, Trustpilot scores)
    
    The output must strictly adhere to the requested JSON schema.
    ${langInstruction}
  `;

  // Define the schema for structured JSON output
  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      companyName: { type: Type.STRING, description: "The company name (inferred from URL if not explicitly provided)" },
      websiteUrl: { type: Type.STRING },
      overallScore: { type: Type.NUMBER, description: "Overall score from 0 to 100" },
      executiveSummary: { type: Type.STRING, description: `A brief paragraph summarizing the audit findings in ${language === 'da' ? 'Danish' : 'English'}.` },
      sections: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING, description: `e.g., SEO, Digital Marketing, Content, etc. in ${language === 'da' ? 'Danish' : 'English'}` },
            score: { type: Type.NUMBER, description: "Score from 0 to 100" },
            status: { type: Type.STRING, enum: ["Excellent", "Good", "Fair", "Poor"] },
            findings: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 3-5 specific observations."
            },
            recommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 3-5 actionable steps to improve."
            },
            socialStats: {
              type: Type.ARRAY,
              description: "Only populate for Digital Marketing section. Include Facebook, LinkedIn, Instagram.",
              items: {
                type: Type.OBJECT,
                properties: {
                  platform: { type: Type.STRING },
                  count: { type: Type.STRING, description: "Formatted number string, e.g. '2.339'" }
                }
              }
            },
            reputationStats: {
              type: Type.ARRAY,
              description: "Only populate for Digital Marketing section. Include Google Reviews, Trustpilot.",
              items: {
                type: Type.OBJECT,
                properties: {
                  platform: { type: Type.STRING },
                  score: { type: Type.NUMBER },
                  maxScore: { type: Type.NUMBER },
                  reviewCount: { type: Type.NUMBER }
                }
              }
            }
          },
          required: ["category", "score", "status", "findings", "recommendations"]
        }
      }
    },
    required: ["companyName", "websiteUrl", "overallScore", "executiveSummary", "sections"]
  };

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        systemInstruction: `You are a world-class digital auditor. Provide realistic, specific data. For Digital Marketing, always include social stats and reputation stats. ${langInstruction}`,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No data returned from Gemini");
    
    return JSON.parse(text) as AuditResult;
  } catch (error) {
    console.error("Audit generation failed:", error);
    throw error;
  }
};

export const generateSalesPitch = async (req: PitchRequest): Promise<string> => {
  const model = "gemini-2.5-flash";
  const langName = req.language === 'da' ? 'Danish' : 'English';
  
  const prompt = `
    Based on the following audit report, write a ${req.tone} sales pitch email or proposal introduction to the client (${req.auditResult.companyName}).
    
    The goal is to sell services that fix the issues identified in the 'Poor' or 'Fair' sections of the audit.
    
    Language: Write strictly in ${langName}.
    
    Audit Summary: ${req.auditResult.executiveSummary}
    Overall Score: ${req.auditResult.overallScore}
    Weakest Areas: ${req.auditResult.sections.filter(s => s.score < 70).map(s => s.category).join(', ')}
    
    Instructions:
    1. Keep it concise, professional, and high-converting.
    2. Use Markdown formatting.
    3. **Crucial**: Use **bold** syntax (e.g. **Value Proposition**) to highlight specific key benefit statements, metrics, or the primary call-to-action.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text || "Could not generate pitch.";
  } catch (error) {
    console.error("Pitch generation failed:", error);
    return "Error generating pitch. Please try again.";
  }
};

export const generateSalesSummary = async (req: SalesSummaryRequest): Promise<string> => {
  const model = "gemini-2.5-flash";
  const langName = req.language === 'da' ? 'Danish' : 'English';
  
  const prompt = `
    You are a Senior Sales Strategist advising a sales representative.
    
    Analyze the provided Business Audit Report and the Salesperson's Call Notes.
    Create an internal strategy memo that outlines how to close the deal.
    
    Language: Write strictly in ${langName}.
    
    --- DATA START ---
    Company: ${req.auditResult.companyName}
    Overall Score: ${req.auditResult.overallScore}
    Executive Summary: ${req.auditResult.executiveSummary}
    Weak Points: ${req.auditResult.sections.filter(s => s.score < 75).map(s => s.category + ' (' + s.score + ')').join(', ')}
    
    Salesperson's Call Notes:
    "${req.callNotes || "No specific call notes provided."}"
    --- DATA END ---
    
    Your Memo should include:
    1. **Client Reality**: Synthesize the audit data with the user's notes to describe the client's current mindset.
    2. **The Hook**: What is the single most compelling reason for them to buy right now?
    3. **Objection Handling**: Based on the call notes (if any) or the low scores, predict 2 objections and provide 1-sentence counters.
    4. **Recommended Next Step**: A specific action the salesperson should take.
    
    Format using clear Markdown with bold headers. Keep it tactical and internal-facing.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text || "Could not generate sales strategy.";
  } catch (error) {
    console.error("Sales summary generation failed:", error);
    return "Error generating sales strategy. Please try again.";
  }
};