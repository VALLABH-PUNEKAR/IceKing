// src/middleware/notification-context/outputSanitizer.ts
import { GeneratedNotification, NotificationContextInput } from './types';

export class OutputSanitizer {
  public static process(rawOutput: string, input: NotificationContextInput): GeneratedNotification {
    try {
      // 1. Remove Markdown block markers if any exist
      let cleaned = rawOutput.replace(/```json|```/g, '').trim();

      // Ensure JSON completion if the SLM cut off early
      if (!cleaned.endsWith('}')) {
        cleaned += '}';
      }

      const parsed = JSON.parse(cleaned);

      if (parsed.title && parsed.body) {
        return {
          title: String(parsed.title).trim(),
          body: String(parsed.body).trim(),
        };
      }
      throw new Error('Incomplete JSON structure');
    } catch {
      // 2. Fallback execution if SLM fails to return valid JSON
      return {
        title: input.discount ? `${input.discount} on ${input.product}!` : `Special update on ${input.product}`,
        body: `Check out your ${input.category.toLowerCase()} favorites now.`,
      };
    }
  }
}