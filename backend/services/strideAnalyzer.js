const OpenAI = require('openai');
const fs = require('fs');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const STRIDE_PROMPT = `You are a cybersecurity expert specializing in threat modeling using the STRIDE methodology.

Start by carefully examining this software architecture diagram. Before identifying threats, observe:
- The type of architecture (e.g. microservices, monolith, serverless, IoT, data pipeline)
- The deployment environment and cloud provider (if visible)
- All components, services, and systems present
- Data flows and communication protocols between components
- Trust boundaries and network zones
- External entities (users, third-party services) interacting with the system
- Sensitive assets such as databases, secret stores, or critical services

Using everything you observe, identify concrete and realistic security threats specific to THIS architecture according to STRIDE:
- Spoofing: Identity impersonation threats against the actual external entities and services in the diagram
- Tampering: Data or process manipulation threats affecting the visible data flows and components
- Repudiation: Denial of action threats, especially involving sensitive operations or critical assets
- Information Disclosure: Unauthorized access to sensitive data stores or internal components visible in the diagram
- Denial of Service: Availability threats targeting the architecture's key services and entry points
- Elevation of Privilege: Privilege escalation paths through the identified components and trust boundaries

For each threat:
1. Reference the actual component names and data flows from the diagram
2. Explain why this specific architecture is vulnerable to this threat
3. Assign a severity level (High, Medium, Low)
4. Recommend a mitigation tailored to the technologies and patterns observed

Return your analysis in the following JSON format:
{
  "summary": "Brief overview of the observed architecture and its main security concerns",
  "architectureContext": {
    "architectureType": "identified architecture style",
    "deploymentEnvironment": "identified cloud/on-premises environment",
    "components": ["list of identified components"],
    "technologies": ["list of identified technologies and protocols"],
    "trustBoundaries": ["identified trust boundaries or network zones"],
    "externalEntities": ["external users or systems"],
    "sensitiveAssets": ["sensitive data stores or critical services"]
  },
  "threats": [
    {
      "category": "Spoofing|Tampering|Repudiation|Information Disclosure|Denial of Service|Elevation of Privilege",
      "threat": "Description of the specific threat referencing actual components from the diagram",
      "affectedComponents": ["component1", "component2"],
      "severity": "High|Medium|Low",
      "mitigation": "Recommended security control tailored to this architecture"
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
              image_url: { url: `data:${mimeType};base64,${base64Image}` }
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
      architectureContext: {},
      threats: [],
      rawResponse: analysisText
    };
  } catch (error) {
    console.error('Error analyzing diagram:', error);
    throw error;
  }
}

module.exports = { analyzeArchitectureDiagram };
