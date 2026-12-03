
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export const generateAIResponse = async ({
  systemPrompt,
  userPrompt,
  maxTokens = 1500
}) => {
  if (!process.env.GROQ_API_KEY) {
    throw new Error('GROQ_API_KEY is missing from environment variables.');
  }

  const response = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`
    },
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
      messages: [
        {
          role: 'system',
          content: systemPrompt
        },
        {
          role: 'user',
          content: userPrompt
        }
      ],
      max_completion_tokens: maxTokens
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error?.message || 'Groq API request failed.'
    );
  }

  return data.choices[0].message.content.trim();
};
