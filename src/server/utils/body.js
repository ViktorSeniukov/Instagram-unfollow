export async function readJsonBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const data = Buffer.concat(chunks).toString('utf8') || '{}';
  return JSON.parse(data);
}

export async function safeReadBody(response) {
  try {
    return await response.text();
  } catch (error) {
    return 'Unable to read response body';
  }
}
