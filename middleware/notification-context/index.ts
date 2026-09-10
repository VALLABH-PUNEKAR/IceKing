// src/middleware/notification-context/index.ts
import { NotificationContextInput, GeneratedNotification } from './types';
import { ContextBuilder } from './contextBuilder';
import { OnDeviceSLMRunner } from './slmBridge';
import { OutputSanitizer } from './outputSanitizer';

export async function generateNotificationMiddleware(
  input: NotificationContextInput
): Promise<GeneratedNotification> {
  // Step 1: Build context-aware prompt payload
  const promptPayload = ContextBuilder.buildPayload(input);

  // Step 2: Call React Native Native Bridge
  const rawSLMOutput = await OnDeviceSLMRunner.executeInference(promptPayload);

  // Step 3: Sanitize output and return typed object to Frontend
  return OutputSanitizer.process(rawSLMOutput, input);
}

export * from './types';