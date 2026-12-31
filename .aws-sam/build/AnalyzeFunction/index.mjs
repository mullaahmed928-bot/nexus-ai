import {
  BedrockRuntimeClient,
  ConverseCommand
} from "@aws-sdk/client-bedrock-runtime";

const client = new BedrockRuntimeClient({
  region: process.env.AWS_REGION
});

const corsHeaders = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": process.env.ALLOWED_ORIGIN || "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "POST,OPTIONS"
};

function response(statusCode, body) {
  return {
    statusCode,
    headers: corsHeaders,
    body: JSON.stringify(body)
  };
}

function extractJson(text) {
  const cleaned = text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start >= 0 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error("Bedrock returned a response that was not valid JSON.");
  }
}

export async function handler(event) {
  if (event.httpMethod === "OPTIONS") {
    return response(200, { ok: true });
  }

  try {
    if (!event.body) {
      return response(400, { error: "Request body is required." });
    }

    const { idea, category, level } = JSON.parse(event.body);
    if (!idea || typeof idea !== "string" || !idea.trim()) {
      return response(400, { error: "Please describe your project idea." });
    }
    if (idea.trim().length > 3000) {
      return response(400, { error: "Project description must be 3000 characters or fewer." });
    }

    const prompt = `Analyze this software project idea and return ONLY a valid JSON object.

Project idea: ${idea.trim()}
Category: ${category || "Not specified"}
Builder experience: ${level || "Intermediate"}

Use this JSON shape:
{
  "problem": "Clear problem statement",
  "solution": "Practical solution summary",
  "targetUsers": ["Primary user segment"],
  "technologyStack": {
    "frontend": ["Technology"],
    "backend": ["Technology"],
    "database": ["Technology"],
    "infrastructure": ["AWS service"]
  },
  "cloudArchitecture": ["Recommended AWS service and purpose"],
  "developmentStrategy": ["Ordered implementation step"],
  "risks": ["Key risk and mitigation"],
  "mvpFeatures": ["High-value MVP feature"]
}`;

    const command = new ConverseCommand({
      modelId: process.env.BEDROCK_MODEL_ID,
      messages: [
        {
          role: "user",
          content: [{ text: prompt }]
        }
      ],
      inferenceConfig: {
        maxTokens: 2000,
        temperature: 0.3
      }
    });

    const result = await client.send(command);
    const text = result.output?.message?.content?.[0]?.text;
    if (!text) {
      throw new Error("Bedrock did not return analysis text.");
    }

    return response(200, extractJson(text));
  } catch (error) {
    console.error(error);

    if (error instanceof SyntaxError) {
      return response(400, { error: "Invalid JSON request body." });
    }

    return response(500, {
      error: "AI analysis could not be generated.",
      message: error.message
    });
  }
}
