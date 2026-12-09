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

export function ApplicantConfirmationEmail({
  fullName,
  formLabel,
}: {
  fullName: string;
  formLabel: string;
}) {
  const firstName = fullName.trim().split(/\s+/)[0] || fullName;

  return (
    <Html>
      <Head />
      <Preview>
        We received your {siteConfig.orgShort} submission, {firstName}.
      </Preview>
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
              {siteConfig.orgShort} — {siteConfig.orgName}
            </Text>
          </Section>

          <Section style={{ padding: "32px" }}>
            <Heading style={{ color: "#17202A", fontSize: "24px", margin: "0 0 14px 0" }}>
              Thank you, {firstName}.
            </Heading>
            <Text style={{ color: "#17202A", fontSize: "15px", lineHeight: "1.65", margin: "0 0 18px 0" }}>
              We received your <strong>{formLabel}</strong> submission.
            </Text>

            <Section
              style={{
                backgroundColor: "#FAF9F5",
                border: "1px solid #E4E2DB",
                borderRadius: "14px",
                padding: "16px 20px",
                marginBottom: "18px",
              }}
            >
              <Text style={{ color: "#117A73", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", margin: "0 0 8px 0" }}>
                What happens next
              </Text>
              <Text style={{ color: "#17202A", fontSize: "14px", lineHeight: "1.65", margin: "0" }}>
                1. Our team reviews every submission carefully.
                <br />
                2. We will follow up directly by email with next steps.
                <br />
                3. We never make promises we cannot keep—if you are invited to the portal, you will receive a sign-in link.
              </Text>
            </Section>

            <Hr style={{ borderColor: "#E4E2DB", margin: "20px 0 16px 0" }} />
            <Text style={{ color: "#17202A", fontSize: "14px", lineHeight: "1.6", margin: "0" }}>
              Warmly,
              <br />
              The {siteConfig.orgShort} Team
              <br />
              <span style={{ color: "#5B6670", fontSize: "12px" }}>{siteConfig.tagline}</span>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
