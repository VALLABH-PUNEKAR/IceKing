// src/middleware/notification-context/contextBuilder.ts
import { NotificationContextInput, FormattedPromptPayload } from './types';

export class ContextBuilder {
  public static buildPayload(input: NotificationContextInput): FormattedPromptPayload {
    // 1. Guard against missing required fields
    if (!input.scenario || !input.product || !input.category) {
      throw new Error('[ContextBuilder] Missing core required attributes.');
    }

    // 2. Optimized System Prompt for Mobile SLM (Phi-3 / Llama-3.2 / Gemma-2B)
    const systemPrompt = 
`You are an expert push notification copywriter.
Rules:
- Title must be 3-6 words.
- Body must be under 12 words.
- Output strictly in valid JSON format: {"title": "...", "body": "..."}
- No preamble, explanations, or Markdown code blocks.`;

    // 3. Dynamically append contextual attributes (Filtering out undefined optional fields)
    const contextMap: Record<string, string | boolean | undefined> = {
      'Scenario/Goal': input.scenario,
      'Product Name': input.product,
      'Category': input.category,
      'Environment Context': `${input.weather}, ${input.time_of_day} on a ${input.day_type} (${input.season})`,
      'Customer Segment': input.customer_type,        // Optional
      'User Activity': input.user_activity,          // Optional
      'Offer/Discount': input.discount,              // Optional
      'Urgency Level': input.urgency,                // Optional
      'Desired Tone': input.tone,                    // Optional
      'Include Emojis': input.emoji !== undefined ? (input.emoji ? 'Yes' : 'No') : undefined, // Optional
    };

    const activeContextLines: string[] = [];
    for (const [key, value] of Object.entries(contextMap)) {
      if (value !== undefined && value !== '') {
        activeContextLines.push(`- ${key}: ${value}`);
      }
    }

    const userPrompt = `Generate a push notification based on these exact constraints:\n\n${activeContextLines.join('\n')}\n\nJSON Output:`;

    // Lower temperature for high urgency to prevent hallucinations
    const temperature = input.urgency === 'high' ? 0.2 : 0.6;

    return {
      systemPrompt,
      userPrompt,
      temperature,
      maxTokens: 80, // Keeps generation quick on mobile hardware
    };
  }
}