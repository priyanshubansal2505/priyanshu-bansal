export type VisitorEvent = {
  event_type: "page_view" | "project_click";
  page_path: string;
  referrer_host: string | null;
  device_category: "mobile" | "tablet" | "desktop" | "unknown";
  visit_id: string;
};

const allowedKeys = new Set([
  "event_type",
  "page_path",
  "referrer_host",
  "device_category",
  "visit_id",
]);

const visitIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function isValidReferrerHost(host: string): boolean {
  if (host.length > 253 || host.includes("/") || host.includes("@")) return false;
  try {
    const parsed = new URL(`https://${host}`);
    return parsed.hostname === host.toLowerCase() && parsed.host === host.toLowerCase();
  } catch {
    return false;
  }
}

export function parseVisitorEvent(value: unknown): VisitorEvent | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;

  const body = value as Record<string, unknown>;
  if (Object.keys(body).some((key) => !allowedKeys.has(key))) return null;

  if (body.event_type !== "page_view" && body.event_type !== "project_click") return null;
  if (
    typeof body.page_path !== "string" ||
    !body.page_path.startsWith("/") ||
    body.page_path.length > 256 ||
    body.page_path.includes("?") ||
    body.page_path.includes("#") ||
    body.page_path.includes("\\")
  ) {
    return null;
  }

  if (
    body.device_category !== "mobile" &&
    body.device_category !== "tablet" &&
    body.device_category !== "desktop" &&
    body.device_category !== "unknown"
  ) {
    return null;
  }

  if (typeof body.visit_id !== "string" || !visitIdPattern.test(body.visit_id)) return null;

  let referrerHost: string | null = null;
  if (body.referrer_host !== null) {
    if (typeof body.referrer_host !== "string" || !isValidReferrerHost(body.referrer_host)) {
      return null;
    }
    referrerHost = body.referrer_host.toLowerCase();
  }

  return {
    event_type: body.event_type,
    page_path: body.page_path,
    referrer_host: referrerHost,
    device_category: body.device_category,
    visit_id: body.visit_id,
  };
}