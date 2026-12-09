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

export function StatusUpdateEmail({
  fullName,
  status,
  applicationType,
}: {
  fullName: string;
  status: "accepted" | "waitlisted" | "rejected";
  applicationType: string;
}) {
  const firstName = fullName.trim().split(/\s+/)[0] || fullName;
  const headingMap = {
    accepted: `Your ${siteConfig.orgShort} application has been accepted`,
    waitlisted: `An update on your ${siteConfig.orgShort} application`,
    rejected: `An update on your ${siteConfig.orgShort} application`,
  };
  const bodyMap = {
    accepted:
      "We are glad to welcome you into the RCIL community. Our team will share your portal sign-in link and next steps shortly.",
    waitlisted:
      "Thank you for applying. Our current cohort spaces are full right now, so we have placed your application on our waitlist and will reach out as soon as space opens.",
    rejected:
      "Thank you for taking the time to apply. We are unable to offer a place in this cycle, but we appreciate your work and encourage you to stay connected with RCIL.",
  };

  return (
    <Html>
      <Head />
      <Preview>{headingMap[status]}</Preview>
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
              Hello {firstName},
            </Heading>
            <Text style={{ color: "#5B6670", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 12px 0" }}>
              Application type: {applicationType}
            </Text>
            <Text style={{ color: "#17202A", fontSize: "15px", lineHeight: "1.65", margin: "0 0 20px 0" }}>
              {bodyMap[status]}
            </Text>
            <Hr style={{ borderColor: "#E4E2DB", margin: "20px 0" }} />
            <Text style={{ color: "#17202A", fontSize: "14px", margin: "0" }}>
              Warmly,
              <br />
              The {siteConfig.orgShort} Team
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
