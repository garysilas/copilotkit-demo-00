# CopilotKit demo

Run `npm run dev` and open http://localhost:3000. Ask “Show my setup” to render the registered `show_setup` component using configuration shared by the page. The drawer lists saved conversations.

The Next.js route in `app/api/copilotkit/[[...slug]]/route.ts` hosts the built-in agent and runtime. It connects to CopilotKit Intelligence for threads and assigns runs to the `copilot-kit-demo-00` learning container. The model defaults to `openai:gpt-5.4-mini`, configurable with `COPILOTKIT_AGENT_MODEL`.

## Credentials

`OPENAI_API_KEY` lives in `.env.local`. `CPK_INTELLIGENCE_API_KEY` lives in `.env`. Both stay on the server and are ignored by Git. Restart the dev server after changing either file. Never use `NEXT_PUBLIC_` for a secret.

## Checks

Run `npm run typecheck` and `npm run lint`. Run `npm run build` before deployment.

## Before deployment

This local, single-user demo uses the fixed identity `local-demo-user`. Add authentication, reject unauthenticated runtime requests, and enforce thread ownership before making the app public. See https://docs.copilotkit.ai/auth#thread-authorization. The dev server binds to 127.0.0.1.

Open Inspector in the app to inspect the default agent, AG-UI events, and saved threads. Conversations are stored by the connected CopilotKit Intelligence project.

## Verified during setup

Type checking, lint, runtime verification, a live model response, page context, the setup card, saved conversation replay, and Inspector passed. Proof artifacts are in `.copilotkit/proof/`. The production build has not been run. npm audit reported 53 advisories (25 high, 22 moderate, 6 low); review these before deployment.
