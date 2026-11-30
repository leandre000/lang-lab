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

interface ApplicantConfirmationEmailProps {
  fullName: string;
  university: string;
}

export function ApplicantConfirmationEmail({
  fullName,
  university,
}: ApplicantConfirmationEmailProps) {
  const firstName = fullName.trim().split(/\s+/)[0] || fullName;

  return (
    <Html>
      <Head />
      <Preview>
        We received your {siteConfig.orgName} application, {firstName}.
      </Preview>
      <Body style={bodyStyle}>
        <Container style={containerStyle}>
          <Section style={gradientHeaderStyle}>
            <Text style={wordmarkStyle}>{siteConfig.orgName}</Text>
          </Section>

          <Section style={contentStyle}>
            <Heading style={headingStyle}>
              Thank you for applying, {firstName}.
            </Heading>

            <Text style={paragraphStyle}>
              We have received your application from {university} for the first{" "}
              {siteConfig.orgName} cohort. Thank you for sharing what you are working on.
            </Text>

            <Section style={calloutStyle}>
              <Text style={calloutTitleStyle}>What happens next</Text>
              <Text style={calloutTextStyle}>
                1. Our team reads every application carefully to understand where you are in your thesis.
                {"\n"}2. We will follow up directly by email or WhatsApp with cohort details and next steps.
                {"\n"}3. Remote and face-to-face support days are shared once your cohort is confirmed.
              </Text>
            </Section>

            <Text style={paragraphStyle}>
              In the meantime, keep holding onto the questions that matter most in your research. We look forward to reading your work.
            </Text>

            <Hr style={hrStyle} />

            <Text style={signoffStyle}>
              Warmly,
              <br />
              The {siteConfig.orgName} Team
              <br />
              <span style={{ color: "#5B6B7B", fontSize: "13px" }}>
                {siteConfig.tagline}
              </span>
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
  padding: "24px 32px",
};

const wordmarkStyle = {
  fontFamily: "Georgia, 'Times New Roman', serif",
  fontSize: "20px",
  fontWeight: "700",
  color: "#FFFFFF",
  margin: "0",
  letterSpacing: "-0.01em",
};

const contentStyle = {
  padding: "32px",
};

const headingStyle = {
  fontFamily: "Georgia, 'Times New Roman', serif",
  fontSize: "26px",
  lineHeight: "1.2",
  color: "#0B2239",
  margin: "0 0 16px 0",
};

const paragraphStyle = {
  fontSize: "15px",
  lineHeight: "1.65",
  color: "#0B2239",
  margin: "0 0 18px 0",
};

const calloutStyle = {
  backgroundColor: "#FAF8F3",
  border: "1px solid #E6E1D6",
  borderRadius: "14px",
  padding: "18px 20px",
  margin: "20px 0",
};

const calloutTitleStyle = {
  fontSize: "13px",
  fontWeight: "700",
  textTransform: "uppercase" as const,
  letterSpacing: "0.06em",
  color: "#0085A8",
  margin: "0 0 8px 0",
};

const calloutTextStyle = {
  fontSize: "14px",
  lineHeight: "1.7",
  color: "#0B2239",
  margin: "0",
  whiteSpace: "pre-line" as const,
};

const hrStyle = {
  borderColor: "#E6E1D6",
  margin: "24px 0 18px 0",
};

const signoffStyle = {
  fontSize: "14px",
  lineHeight: "1.6",
  color: "#0B2239",
  margin: "0",
};
