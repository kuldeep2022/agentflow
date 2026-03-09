import Anthropic from '@anthropic-ai/sdk';
import { AGENT_CONFIGS } from '@/lib/agents';
import { AgentType } from '@/lib/types';

export const runtime = 'edge';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: Request) {
  const { agentType, prompt, context } = await req.json() as {
    agentType: AgentType;
    prompt: string;
    context?: string;
  };

  const config = AGENT_CONFIGS[agentType];
  if (!config) {
    return new Response(JSON.stringify({ error: 'Invalid agent type' }), { status: 400 });
  }

  const userMessage = context
    ? `Context from previous agents:\n\n${context}\n\n---\n\nYour task:\n${prompt}`
    : prompt;

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const response = await client.messages.create({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 1024,
          system: config.systemPrompt,
          messages: [{ role: 'user', content: userMessage }],
          stream: true,
        });

        for await (const event of response) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text: event.delta.text })}\n\n`));
          }
          if (event.type === 'message_stop') {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ done: true })}\n\n`));
          }
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ error: message })}\n\n`));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}
