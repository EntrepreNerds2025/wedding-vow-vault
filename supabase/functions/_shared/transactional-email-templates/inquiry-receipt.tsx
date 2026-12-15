import * as React from "npm:react@18.3.1";
import { Body, Container, Heading, Html, Text } from "npm:@react-email/components@0.0.22";
import type { TemplateEntry } from "./registry.ts";
export const template = {
  displayName: "Dream Streams inquiry receipt",
  subject: (data: Record<string, unknown>) => "Dream Streams · We received your inquiry · " + data.ref,
  component: ({ kind }: { kind?: string }) => (
    <Html lang="en">
      <Body style={{ background: "#f7f4ef", color: "#162638", fontFamily: "Arial,sans-serif" }}>
        <Container style={{ padding: "32px" }}>
          <Heading>Thank you for reaching out.</Heading>
          <Text>
            {kind === "funeral"
              ? "I’m sorry for your loss. We’ve received your message and will be in touch to discuss how we can help your family."
              : kind === "wedding"
              ? "Congratulations on your upcoming wedding. I’ll review your request and follow up about including the people who can’t be there in person."
              : "We’ve received your request. I’ll review your event details and follow up about next steps."}
          </Text>
          <Text>
            You can reply to this email with any additional details. Your date has not yet been reserved.
          </Text>
          <Text>Rovonn Russell, Dream Streams</Text>
        </Container>
      </Body>
    </Html>
  ),
  previewData: { kind: "wedding", ref: "example" },
} satisfies TemplateEntry;
