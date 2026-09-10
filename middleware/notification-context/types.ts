// src/middleware/notification-context/types.ts

export type UrgencyLevel = 'low' | 'medium' | 'high';

export interface NotificationContextInput {
  // --- REQUIRED FIELDS ---
  scenario: string;               // e.g., "cart_abandonment", "price_drop"
  product: string;                // e.g., "Noise-Canceling Headphones"
  category: string;               // e.g., "Electronics"
  time_of_day: string;            // e.g., "evening", "morning"
  day_type: string;               // e.g., "weekend", "workday"
  season: string;                 // e.g., "monsoon", "winter", "festive"
  weather: string;                // e.g., "rainy", "sunny"

  // --- OPTIONAL FIELDS ---
  discount?: string;              // e.g., "20% OFF", "Save $50"
  tone?: string;                  // e.g., "playful", "urgent", "casual"
  emoji?: boolean;                // e.g., true / false
  customer_type?: string;         // e.g., "VIP", "first_time", "inactive"
  user_activity?: string;         // e.g., "viewed item 3 times today"
  urgency?: UrgencyLevel;         // e.g., "high", "low"
}

export interface FormattedPromptPayload {
  systemPrompt: string;
  userPrompt: string;
  temperature: number;
  maxTokens: number;
}

export interface GeneratedNotification {
  title: string;
  body: string;
}