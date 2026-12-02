import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { parseVisitorEvent } from "./validation.ts";

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 2048) {
    return jsonResponse({ error: "Request is too large" }, 413);
  }

  let body: unknown;
  try {
    const rawBody = await request.text();
    if (rawBody.length > 2048) return jsonResponse({ error: "Request is too large" }, 413);
    body = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ error: "Invalid JSON body" }, 400);
  }

  const event = parseVisitorEvent(body);
  if (!event) {
    return jsonResponse({ error: "Invalid visitor event" }, 400);
  }

  const databaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!databaseUrl || !serviceRoleKey) {
    return jsonResponse({ error: "Analytics service is unavailable" }, 503);
  }

  const database = createClient(databaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { error } = await database.from("visitor_analytics").insert(event);

  if (error) {
    return jsonResponse({ error: "Analytics service is unavailable" }, 503);
  }

  return jsonResponse({ success: true }, 202);
});