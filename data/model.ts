/**
 * Information about available LLM models.
 */
export interface LanguageModel {
  /** Model identifier */
  id: string
  /** Human-readable model name */
  name: string
  /** Model provider (OpenAI, Anthropic, etc.) */
  provider: string
  /** Model description */
  description: string
  /** Model capabilities */
  capabilities: string[]
  /** Maximum token limit */
  max_tokens?: number
}
