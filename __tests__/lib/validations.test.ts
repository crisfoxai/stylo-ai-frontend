import { describe, it, expect } from "vitest";
import { waitlistSchema, loginSchema, registerSchema } from "@/lib/validations";

describe("waitlistSchema", () => {
  it("accepts valid email", () => {
    expect(waitlistSchema.safeParse({ email: "user@test.com" }).success).toBe(true);
  });
  it("rejects invalid email", () => {
    expect(waitlistSchema.safeParse({ email: "not-email" }).success).toBe(false);
  });
  it("rejects empty email", () => {
    expect(waitlistSchema.safeParse({ email: "" }).success).toBe(false);
  });
  it("rejects short email", () => {
    expect(waitlistSchema.safeParse({ email: "a@b" }).success).toBe(false);
  });
});

describe("loginSchema", () => {
  it("accepts valid login data", () => {
    expect(loginSchema.safeParse({ email: "test@mail.com", password: "pass" }).success).toBe(true);
  });
  it("rejects missing password", () => {
    expect(loginSchema.safeParse({ email: "test@mail.com", password: "" }).success).toBe(false);
  });
  it("rejects invalid email", () => {
    expect(loginSchema.safeParse({ email: "bad", password: "pass" }).success).toBe(false);
  });
});

describe("registerSchema", () => {
  const validData = {
    email: "test@mail.com",
    password: "Password1",
    firstName: "Jane",
    lastName: "Doe",
  };

  it("accepts valid registration", () => {
    expect(registerSchema.safeParse(validData).success).toBe(true);
  });
  it("rejects short password", () => {
    expect(registerSchema.safeParse({ ...validData, password: "Ab1" }).success).toBe(false);
  });
  it("rejects password without uppercase", () => {
    expect(registerSchema.safeParse({ ...validData, password: "password1" }).success).toBe(false);
  });
  it("rejects password without number", () => {
    expect(registerSchema.safeParse({ ...validData, password: "Password" }).success).toBe(false);
  });
  it("rejects empty firstName", () => {
    expect(registerSchema.safeParse({ ...validData, firstName: "" }).success).toBe(false);
  });
  it("rejects empty lastName", () => {
    expect(registerSchema.safeParse({ ...validData, lastName: "" }).success).toBe(false);
  });
});
