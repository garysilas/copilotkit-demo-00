import { BuiltInAgent, CopilotKitIntelligence, CopilotRuntime, createCopilotRuntimeHandler } from "@copilotkit/runtime/v2";
const agent = new BuiltInAgent({
  model: process.env.COPILOTKIT_AGENT_MODEL ?? "openai:gpt-5.4-mini",
  prompt: "You are a helpful assistant in a local CopilotKit demo. When asked to show the app setup, call show_setup with every field from the shared app configuration. Never invent app configuration. If no configuration was shared, say the page sent none. If the request names an app not present in context, say what is missing and name the app that was shared. Answer other questions normally.",
});
const intelligence = new CopilotKitIntelligence({
  apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
  getLearningContainerId: () => "copilot-kit-demo-00",
});
const copilotRuntime = new CopilotRuntime({
  agents: { default: agent }, intelligence,
  // Local single-user demo only. Replace with verified application identity before deployment.
  identifyUser: async () => ({ id: "local-demo-user", name: "Local demo user" }),
});
const handler = createCopilotRuntimeHandler({ runtime: copilotRuntime, basePath: "/api/copilotkit" });
export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
