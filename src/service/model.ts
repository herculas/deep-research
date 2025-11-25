import type { LanguageModel } from "../data/model.ts"

/**
 * Service for managing AI model configurations and capabilities.
 */
export class ModelService {
  /**
   * Map of supported AI models, keyed by model ID.
   */
  private models: Map<string, LanguageModel>

  /**
   * Initialize the model service with supported models.
   */
  constructor() {
    this.models = this.initializeModels()
  }

  /**
   * Initialize supported AI models with their configurations.
   * @returns Map of model IDs to LanguageModel objects.
   */
  private initializeModels(): Map<string, LanguageModel> {
    const modelOpenAI: LanguageModel = {
      id: "openai",
      name: "OpenAI GPT-5 (Latest)",
      provider: "OpenAI",
      description: "Latest GPT-5 model with excellent reasoning and research capabilities",
      capabilities: [
        "web_search",
        "document_analysis",
        "code_analysis",
        "multi-step_reasoning",
        "structured_output",
      ],
      max_tokens: 128000,
    }

    const modelAnthropic: LanguageModel = {
      id: "anthropic",
      name: "Claude 4 Sonnet (Latest)",
      provider: "Anthropic",
      description: "Claude 4 Sonnet - latest model with enhanced analytical and research capabilities (200k tokens)",
      capabilities: [
        "web_search",
        "document_analysis",
        "ethical_reasoning",
        "multi-step_reasoning",
        "structured_output",
      ],
      max_tokens: 200000,
    }

    const modelKimi: LanguageModel = {
      id: "kimi",
      name: "Kimi K2 0905 Preview (Latest)",
      provider: "Moonshot AI",
      description: "Kimi K2 0905 preview via Moonshot Anthropic-compatible endpoint",
      capabilities: [
        "web_search",
        "document_analysis",
        "multilingual_support",
        "multi-step_reasoning",
        "structured_output",
        "tool_calling",
        "coding_assistance",
      ],
      max_tokens: 128000,
    }

    return new Map<string, LanguageModel>([
      [modelOpenAI.id, modelOpenAI],
      [modelAnthropic.id, modelAnthropic],
      [modelKimi.id, modelKimi],
    ])
  }

  /**
   * Get list of available AI models.
   * @returns A map containing available models and corresponding metadata.
   */
  getAvailableModels(): {
    models: LanguageModel[]
    count: number
    supported_providers: string[]
  } {
    return {
      models: Array.from(this.models.values()),
      count: this.models.size,
      supported_providers: ["OpenAI", "Anthropic", "Moonshot AI"],
    }
  }

  /**
   * Get configuration for a specific model.
   * @param modelId Model identifier.
   * @returns Model configuration or undefined if not found.
   */
  getModelConfig(modelId: string): LanguageModel | undefined {
    return this.models.get(modelId)
  }

  /**
   * Validate if a model is supported.
   * @param modelId Model identifier to validate.
   * @returns True if model is supported, false otherwise.
   */
  validateModel(modelId: string): boolean {
    return this.models.has(modelId)
  }

  /**
   * Get mapping of model IDs to their LangChain model names.
   * @returns Map of model IDs to LangChain model names.
   */
  getModelProviderMapping(): Map<string, string> {
    return new Map<string, string>([
      ["openai", "gpt-5"],
      ["anthropic", "claude-sonnet-4-20250514"],
      ["kimi", "kimi-k2-0905-preview"],
    ])
  }

  /**
   * Get the environment variable name for a model's API key.
   * @param modelId Model identifier.
   * @returns Environment variable name or undefined.
   */
  getApiKeyEnvVar(modelId: string): string | undefined {
    const envVars: Record<string, string> = {
      "openai": "OPENAI_API_KEY",
      "anthropic": "ANTHROPIC_API_KEY",
      "kimi": "ANTHROPIC_API_KEY", // Kimi uses Anthropic-compatible API key
    }
    return envVars[modelId]
  }
}
