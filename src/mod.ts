import { Application, Router } from "@oak/oak"
import type { RouterContext } from "@oak/oak"

import { ModelService } from "../service/model.ts"

const app = new Application()
const router = new Router()

const modelService = new ModelService()

/**
 * Root endpoint providing basic API information.
 * @param context - The router context.
 */
const root = (context: RouterContext<string>) => {
  context.response.body = {
    message: "Deep research Agent API is running",
    version: "0.0.1",
    timestamp: new Date().toISOString(),
  }
}

/**
 * Detailed health check endpoint providing service status.
 * @param context - The router context.
 */
const healthCheck = (context: RouterContext<string>) => {
  context.response.body = {
    status: "ok",
    services: {
      research: "active",
      model: "active",
      metrics: "active",
    },
    supported_models: ["OpenAI ChatGPT", "Anthropic Claude", "Google Gemini"],
    timestamp: new Date().toISOString(),
  }
}

/**
 * List available models and their capabilities.
 * @param context - The router context.
 */
const listModels = (context: RouterContext<string>) => {
  context.response.body = modelService.getAvailableModels()
}

// GET            /research/history           research history with performance metrics
// GET            /research/comparison        performance comparison between models
// POST           /research/compare           run same research query across multiple models and compare results
// POST           /research/stream            server-sent deep research stream with real-time updates
// POST           /research/test              test endpoint for development and debugging
// DELETE         /research/history/:id       delete a specific research session by ID

router.get("/", root).head("/", root)
router.get("/health", healthCheck).head("/health", healthCheck)
router.get("/models", listModels)

app.use(router.routes())
app.use(router.allowedMethods())

app.listen({ port: 1145 })
