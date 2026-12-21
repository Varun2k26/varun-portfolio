import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact-schema";

const valid = { name: "Asha", email: "asha@example.com", message: "Hello there" };

describe("contact form rules", () => {
  it("accepts a complete message and trims it", () => {
    const out = contactSchema.parse({ ...valid, name: "  Asha  " });
    expect(out.name).toBe("Asha");
    expect(out.trap).toBe("");
  });

  it("rejects a missing name", () => {
    expect(contactSchema.safeParse({ ...valid, name: "   " }).success).toBe(false);
  });

  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects an empty message and one over 2000 characters", () => {
    expect(contactSchema.safeParse({ ...valid, message: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "a".repeat(2001) }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "a".repeat(2000) }).success).toBe(true);
  });
});
