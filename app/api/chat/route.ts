import { NextRequest, NextResponse } from 'next/server';
import { spawn } from 'child_process';

export const runtime = 'nodejs';
export const maxDuration = 60; // Allow up to 60 seconds for AI response

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatRequest {
  messages: Message[];
  systemPrompt: string;
}

function buildPromptFromMessages(messages: Message[], systemPrompt: string): string {
  let prompt = systemPrompt + '\n\n';

  for (const message of messages) {
    if (message.role === 'user') {
      prompt += `Student: ${message.content}\n\n`;
    } else {
      prompt += `Tutor: ${message.content}\n\n`;
    }
  }

  prompt += 'Tutor:';

  return prompt;
}

export async function POST(request: NextRequest) {
  try {
    const body: ChatRequest = await request.json();
    const { messages, systemPrompt } = body;

    if (!messages || !systemPrompt) {
      return NextResponse.json(
        { error: 'Missing messages or systemPrompt' },
        { status: 400 }
      );
    }

    const fullPrompt = buildPromptFromMessages(messages, systemPrompt);

    return new Promise<NextResponse>((resolve) => {
      // Spawn claude with --print flag and pass prompt via stdin
      // Use --dangerously-skip-permissions to avoid hanging on permission prompts
      const claude = spawn('claude', ['--print', '--dangerously-skip-permissions'], {
        stdio: ['pipe', 'pipe', 'pipe'],
      });

      let output = '';
      let errorOutput = '';

      // Write the prompt to stdin
      claude.stdin.write(fullPrompt);
      claude.stdin.end();

      claude.stdout.on('data', (data) => {
        output += data.toString();
      });

      claude.stderr.on('data', (data) => {
        errorOutput += data.toString();
      });

      claude.on('close', (code) => {
        if (code !== 0) {
          resolve(
            NextResponse.json(
              {
                error: 'Claude CLI error',
                details: errorOutput || `Process exited with code ${code}`,
                code,
              },
              { status: 500 }
            )
          );
        } else {
          const trimmedOutput = output.trim();
          // Log the response for debugging
          console.log('=== Claude CLI Response ===');
          console.log(trimmedOutput.substring(0, 500)); // First 500 chars
          console.log('===========================');

          resolve(
            NextResponse.json({
              message: trimmedOutput,
            })
          );
        }
      });

      claude.on('error', (err) => {
        resolve(
          NextResponse.json(
            {
              error: 'Failed to spawn Claude CLI',
              details: err.message,
            },
            { status: 500 }
          )
        );
      });

      // Add timeout to prevent hanging forever
      setTimeout(() => {
        if (!claude.killed) {
          claude.kill();
          resolve(
            NextResponse.json(
              {
                error: 'Request timeout',
                details: 'Claude CLI did not respond within 55 seconds',
              },
              { status: 504 }
            )
          );
        }
      }, 55000); // 55 second timeout
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
