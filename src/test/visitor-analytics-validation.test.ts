import { describe, expect, it } from "vitest";
import { parseVisitorEvent } from "../../supabase/functions/track-visitor-event/validation";

const validEvent = {
  event_type: "page_view",
  page_path: "/",
  referrer_host: "example.com",
  device_category: "desktop",
  visit_id: "550e8400-e29b-41d4-a716-446655440000",
};

describe("parseVisitorEvent", () => {
  it("accepts a minimal page-view event", () => {
    expect(parseVisitorEvent(validEvent)).toEqual(validEvent);
  });

  it("rejects query strings and fragments in recorded paths", () => {
    expect(parseVisitorEvent({ ...validEvent, page_path: "/?email=private@example.com" })).toBeNull();
    expect(parseVisitorEvent({ ...validEvent, page_path: "/#contact" })).toBeNull();
  });

  it("rejects unapproved fields and malformed visit identifiers", () => {
    expect(parseVisitorEvent({ ...validEvent, email: "visitor@example.com" })).toBeNull();
    expect(parseVisitorEvent({ ...validEvent, visit_id: "not-a-uuid" })).toBeNull();
  });

  it("stores only a hostname for the referrer", () => {
    expect(parseVisitorEvent({ ...validEvent, referrer_host: "example.com/private/path" })).toBeNull();
  });
});