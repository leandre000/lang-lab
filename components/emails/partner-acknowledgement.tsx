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

interface PartnerAcknowledgementEmailProps {
  name: string;
  organisation: string;
}

export function PartnerAcknowledgementEmail({
  name,
  organisation,
}: PartnerAcknowledgementEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Thank you for reaching out to {siteConfig.orgName}</Preview>
      <Body style={bodyStyle}>
        <Container style={containerStyle}>
          <Section style={gradientHeaderStyle}>
            <Text style={wordmarkStyle}>{siteConfig.orgName}</Text>
          </Section>
          <Section style={contentStyle}>
            <Heading style={headingStyle}>Thank you for reaching out, {name}.</Heading>
            <Text style={paragraphStyle}>
              We received your message on behalf of {organisation}. Our team appreciates your interest in supporting university writing and thinking in Rwanda, and we will reply personally soon.
            </Text>
            <Hr style={hrStyle} />
            <Text style={signoffStyle}>
              With appreciation,
              <br />
              The {siteConfig.orgName} Team
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const bodyStyle = {
  backgroundColor: "#FAF8F3",
  fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  margin: "0",
  padding: "32px 16px",
  color: "#0B2239",
};

const containerStyle = {
  backgroundColor: "#FFFFFF",
  border: "1px solid #E6E1D6",
  borderRadius: "20px",
  maxWidth: "560px",
  margin: "0 auto",
  overflow: "hidden" as const,
};

const gradientHeaderStyle = {
  background: "linear-gradient(90deg, #3DBA8A 0%, #00A88F 33%, #0085A8 66%, #0070C0 100%)",
  padding: "22px 32px",
};

const wordmarkStyle = {
  fontFamily: "Georgia, 'Times New Roman', serif",
  fontSize: "20px",
  fontWeight: "700",
  color: "#FFFFFF",
  margin: "0",
};

const contentStyle = {
  padding: "32px",
};

const headingStyle = {
  fontFamily: "Georgia, 'Times New Roman', serif",
  fontSize: "24px",
  color: "#0B2239",
  margin: "0 0 14px 0",
};

const paragraphStyle = {
  fontSize: "15px",
  lineHeight: "1.65",
  color: "#0B2239",
  margin: "0 0 20px 0",
};

const hrStyle = {
  borderColor: "#E6E1D6",
  margin: "20px 0 16px 0",
};

const signoffStyle = {
  fontSize: "14px",
  lineHeight: "1.6",
  color: "#0B2239",
  margin: "0",
};
