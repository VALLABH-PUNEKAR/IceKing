// src/middleware/notification-context/slmBridge.ts
import { FormattedPromptPayload } from './types';
// Example using llama.rn; adapt to your specific Native Module bridge package
import { initLlama, LlamaContext } from 'llama.rn'; 

export class OnDeviceSLMRunner {
  private static instance: LlamaContext | null = null;

  // Initialize or retrieve active model context from native bridge
  private static async getContext(): Promise<LlamaContext> {
    if (!this.instance) {
      this.instance = await initLlama({
        model: 'file://path/to/model.gguf', // Local assets or downloaded GGUF/PTE binary
        use_mlock: true,
        n_ctx: 512, // Minimal context size for rapid generation
      });
    }
    return this.instance;
  }

  public static async executeInference(payload: FormattedPromptPayload): Promise<string> {
    const llama = await this.getContext();

    // Pass formatted system + user prompt to bridge
    const fullPrompt = `<|system|>\n${payload.systemPrompt}\n<|user|>\n${payload.userPrompt}\n<|assistant|>`;

    const result = await llama.completion({
      prompt: fullPrompt,
      n_predict: payload.maxTokens,
      temperature: payload.temperature,
      stop: ['}', '```', '<|end|>'], // Stop tokens
    });

    return result.text;
  }
}