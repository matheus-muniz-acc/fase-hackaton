const OpenAI = require('openai');
const fs = require('fs');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const STRIDE_PROMPT = `You are a cybersecurity expert specializing in threat modeling using the STRIDE methodology. 

Analyze this software architecture diagram and identify potential security threats according to STRIDE:
- Spoofing: Identity impersonation threats
- Tampering: Data or process manipulation threats
- Repudiation: Denial of action threats
- Information Disclosure: Unauthorized data access threats
- Denial of Service: Service availability threats
- Elevation of Privilege: Unauthorized privilege gain threats

For each threat category, provide:
1. Specific threats identified in the diagram
2. Affected components or data flows
3. Severity level (High, Medium, Low)
4. Recommended mitigations

Return your analysis in the following JSON format:
{
  "summary": "Brief overview of the architecture and main security concerns",
  "threats": [
    {
      "category": "Spoofing|Tampering|Repudiation|Information Disclosure|Denial of Service|Elevation of Privilege",
      "threat": "Description of the specific threat",
      "affectedComponents": ["component1", "component2"],
      "severity": "High|Medium|Low",
      "mitigation": "Recommended security control or mitigation"
    }
  ]
}`;

async function analyzeArchitectureDiagram(imagePath) {
  try {
    const imageBuffer = fs.readFileSync(imagePath);
    const base64Image = imageBuffer.toString('base64');
    const imageExtension = imagePath.split('.').pop().toLowerCase();
    const mimeType = imageExtension === 'png' ? 'image/png' : 'image/jpeg';

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: STRIDE_PROMPT },
            {
              type: "image_url",
              image_url: {
                url: `data:${mimeType};base64,${base64Image}`
              }
            }
          ]
        }
      ],
      max_tokens: 4096,
      temperature: 0.7
    });

    const analysisText = response.choices[0].message.content;
    
    const jsonMatch = analysisText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    return {
      summary: "Analysis completed",
      threats: [],
      rawResponse: analysisText
    };
  } catch (error) {
    console.error('Error analyzing diagram:', error);
    throw error;
  }
}

module.exports = { analyzeArchitectureDiagram };
