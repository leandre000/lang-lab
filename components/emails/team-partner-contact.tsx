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
import type { ContactFormValues } from "@/lib/validators/contact";

interface TeamPartnerContactEmailProps {
  data: ContactFormValues;
}

export function TeamPartnerContactEmail({ data }: TeamPartnerContactEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>
        Partner inquiry from {data.name} ({data.organisation})
      </Preview>
      <Body style={bodyStyle}>
        <Container style={containerStyle}>
          <Section style={headerBarStyle} />
          <Heading style={headingStyle}>
            New Partner Inquiry — {siteConfig.orgName}
          </Heading>
          <Text style={metaStyle}>
            <strong>From:</strong> {data.name} ({data.organisation})
            <br />
            <strong>Email:</strong> {data.email}
          </Text>
          <Hr style={hrStyle} />
          <Text style={messageStyle}>{data.message}</Text>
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
  borderRadius: "16px",
  maxWidth: "560px",
  margin: "0 auto",
  padding: "32px",
};

const headerBarStyle = {
  height: "6px",
  borderRadius: "999px",
  background: "linear-gradient(90deg, #3DBA8A 0%, #00A88F 33%, #0085A8 66%, #0070C0 100%)",
  marginBottom: "24px",
};

const headingStyle = {
  fontFamily: "Georgia, 'Times New Roman', serif",
  fontSize: "22px",
  color: "#0B2239",
  margin: "0 0 12px 0",
};

const metaStyle = {
  fontSize: "14px",
  lineHeight: "1.65",
  color: "#5B6B7B",
  margin: "0",
};

const hrStyle = {
  borderColor: "#E6E1D6",
  margin: "18px 0",
};

const messageStyle = {
  fontSize: "15px",
  lineHeight: "1.65",
  color: "#0B2239",
  whiteSpace: "pre-wrap" as const,
  margin: "0",
};
