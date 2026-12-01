import { describe, expect, it } from "vitest";
import { normalizeIndianPhoneInput, validateInquiryField } from "@/components/site";

describe("inquiry form validation", () => {
  it("requires fields marked as required and trims whitespace", () => {
    expect(validateInquiryField({ name: "name", label: "Name", required: true }, "   ")).toBe(
      "Name is required.",
    );
  });

  it("validates customer names", () => {
    const field = { name: "name", label: "Name", required: true };
    expect(validateInquiryField(field, "Aditya Patil")).toBe("");
    expect(validateInquiryField(field, "A")).toContain("between 2 and 80");
    expect(validateInquiryField(field, "Aditya 123")).toContain("valid name");
  });

  it("accepts valid Indian mobile numbers and rejects invalid numbers", () => {
    const field = { name: "phone", label: "Phone", type: "tel", required: true };
    expect(validateInquiryField(field, "98765 43210")).toBe("");
    expect(validateInquiryField(field, "+91 98765-43210")).toBe("");
    expect(validateInquiryField(field, "12345")).toContain("10-digit Indian mobile");
  });

  it("restricts phone input to ten digits and normalizes pasted country codes", () => {
    expect(normalizeIndianPhoneInput("98765abc43210")).toBe("9876543210");
    expect(normalizeIndianPhoneInput("+91 98765-43210")).toBe("9876543210");
    expect(normalizeIndianPhoneInput("987654321012345")).toBe("9876543210");
  });

  it("validates optional emails only when supplied", () => {
    const field = { name: "email", label: "Email", type: "email" };
    expect(validateInquiryField(field, "")).toBe("");
    expect(validateInquiryField(field, "hello@example.com")).toBe("");
    expect(validateInquiryField(field, "hello@invalid")).toBe("Enter a valid email address.");
  });

  it("requires useful detail in mandatory text areas", () => {
    const field = {
      name: "message",
      label: "Your message",
      type: "textarea",
      required: true,
    };
    expect(validateInquiryField(field, "Need a modular kitchen")).toBe("");
    expect(validateInquiryField(field, "Too short")).toContain("at least 10 characters");
  });
});
