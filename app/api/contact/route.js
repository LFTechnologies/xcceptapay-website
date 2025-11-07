export async function POST(request) {
  const form = await request.formData();
  // In production, send to email/CRM. Here we simply log for demo purposes.
  console.log("[contact] message", Object.fromEntries(form.entries()));
  return new Response("ok", { status: 200 });
}
