export async function sendToBlackboxAI(messages: {role: 'user' | 'assistant', content: string}[], apiKey: string) {
  const response = await fetch('https://api.blackbox.ai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'mixtral-8x7b-32768', // or 'deepseek-r1-distill-llama-70b' etc, free tier models
      messages: [
        { role: 'system', content: 'You are a helpful study assistant for high school students. Provide concise, educational responses with quizzes, summaries, explanations. Use **bold** for emphasis. Keep answers accurate and encouraging.' },
        ...messages,
      ],
      temperature: 0.7,
      max_tokens: 1000,
    }),
  });

  if (!response.ok) throw new Error(`Blackbox API error: ${response.status}`);

  const data = await response.json();
  return data.choices[0].message.content;
}

