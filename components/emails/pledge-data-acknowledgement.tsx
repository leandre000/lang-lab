import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import { siteConfig } from "@/lib/config";

export function PledgeDataAcknowledgementEmail({
  name,
  kind,
  summary,
}: {
  name: string;
  kind: "pledge" | "data_request";
  summary: string;
}) {
  const title =
    kind === "pledge"
      ? `Thank you for supporting ${siteConfig.orgShort}`
      : `Your Travel to Transform data request`;

  return (
    <Html>
      <Head />
      <Preview>{title}</Preview>
      <Body style={{ backgroundColor: "#FAF9F5", fontFamily: "Inter, sans-serif", padding: "32px 16px" }}>
        <Container
          style={{
            backgroundColor: "#FFFFFF",
            border: "1px solid #E4E2DB",
            borderRadius: "20px",
            maxWidth: "560px",
            margin: "0 auto",
            overflow: "hidden",
          }}
        >
          <Section style={{ backgroundColor: "#17202A", padding: "24px 32px" }}>
            <Text style={{ color: "#FAF9F5", fontSize: "18px", fontWeight: "700", margin: "0" }}>
              {siteConfig.orgShort}
            </Text>
          </Section>
          <Section style={{ padding: "32px" }}>
            <Heading style={{ color: "#17202A", fontSize: "24px", margin: "0 0 14px 0" }}>
              Thank you, {name}.
            </Heading>
            <Text style={{ color: "#17202A", fontSize: "15px", lineHeight: "1.65", margin: "0 0 16px 0" }}>
              We received your {kind === "pledge" ? "support pledge" : "data request"} ({summary}). Our team will follow up with you personally shortly.
            </Text>
            <Hr style={{ borderColor: "#E4E2DB", margin: "20px 0" }} />
            <Text style={{ color: "#5B6670", fontSize: "13px", margin: "0" }}>
              {siteConfig.orgName} — {siteConfig.tagline}
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
