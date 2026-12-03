"use client";
import { CopilotChat, CopilotChatConfigurationProvider, CopilotThreadsDrawer, useAgentContext, useComponent } from "@copilotkit/react-core/v2";
import { z } from "zod";
const setup = { name: "CopilotKit demo", framework: "Built-in CopilotKit agent", frontend: "Next.js", model: "OpenAI", capabilities: "Chat, persistent conversations, and generative UI" };
const setupSchema = z.object({ name: z.string(), framework: z.string(), frontend: z.string(), model: z.string(), capabilities: z.string() });
function SetupCard(props: Partial<z.infer<typeof setupSchema>>) {
  return <section className="setup-card" aria-label="Setup overview">
    <span className="eyebrow">YOUR SETUP</span><h2>{props.name ?? "Loading setup…"}</h2>
    <dl>{(["framework", "frontend", "model", "capabilities"] as const).map(key => <div key={key}><dt>{key}</dt><dd>{props[key] ?? "…"}</dd></div>)}</dl>
  </section>;
}
export default function Page() {
  useAgentContext({ description: "The actual configuration of this demo app", value: setup });
  useComponent({ name: "show_setup", description: "Display the app setup as a card, using only the shared app configuration.", parameters: setupSchema, render: SetupCard });
  return <CopilotChatConfigurationProvider><div className="workspace">
    <CopilotThreadsDrawer />
    <main className="main-panel">
      <header className="app-header"><div><span className="eyebrow">COPILOTKIT · NEXT.JS</span><h1>Your AI workspace</h1></div><span className="demo-badge">Local demo</span></header>
      <div className="welcome"><h2>A conversation is a good place to start.</h2><p>Ask a question, explore an idea, or try <strong>“Show my setup”</strong> to render a card in the chat.</p></div>
      <div className="chat-panel"><CopilotChat /></div>
    </main>
  </div></CopilotChatConfigurationProvider>;
}
