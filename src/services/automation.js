const headers = {
  'Content-Type': 'application/json',
};

async function callDirectAi(payload) {
  const apiUrl = import.meta.env.VITE_AI_API_URL;
  const apiKey = import.meta.env.VITE_AI_API_KEY;

  if (!apiUrl || !apiKey) {
    return { skipped: true };
  }

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      ...headers,
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: import.meta.env.VITE_GROQ_MODEL || 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: 'You summarize academic notices into exactly 3 crisp bullet points.',
        },
        {
          role: 'user',
          content: payload.text,
        },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`AI request failed with status ${response.status}`);
  }

  const data = await response.json();
  return {
    summary: data.choices?.[0]?.message?.content || '',
  };
}

async function postToWebhook(url, payload) {
  if (!url || url.includes('your-n8n-domain')) {
    return { skipped: true };
  }

  const response = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Webhook failed with status ${response.status}`);
  }

  return response.json().catch(() => ({}));
}

export function triggerTaskAutomation(payload) {
  const webhookUrl = import.meta.env.VITE_N8N_TASK_WEBHOOK_URL;
  if (!webhookUrl || webhookUrl.includes('your-n8n-domain')) {
    return Promise.resolve({ skipped: true, reason: 'missing-webhook' });
  }

  if (!webhookUrl.includes('campusflow/task')) {
    return Promise.resolve({
      skipped: true,
      reason: 'invalid-task-webhook',
      message: 'Current n8n URL is not the CampusFlow task webhook. Use the production URL from the Task Webhook node.',
    });
  }

  return postToWebhook(webhookUrl, payload);
}

export function triggerNotesAutomation(payload) {
  return postToWebhook(import.meta.env.VITE_N8N_NOTES_WEBHOOK_URL, payload);
}

export function triggerAiAutomation(payload) {
  const webhookUrl = import.meta.env.VITE_N8N_AI_WEBHOOK_URL;
  if (!webhookUrl || webhookUrl.includes('your-n8n-domain')) {
    return callDirectAi(payload);
  }
  return postToWebhook(webhookUrl, payload);
}
