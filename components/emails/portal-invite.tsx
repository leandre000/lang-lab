import {
  Body,
  Button,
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

export function PortalInviteEmail({
  fullName,
  role,
  signInUrl,
}: {
  fullName: string;
  role: string;
  signInUrl: string;
}) {
  return (
    <Html>
      <Head />
      <Preview>Your {siteConfig.orgShort} Portal invitation</Preview>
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
          <Section style={{ backgroundColor: "#117A73", padding: "24px 32px" }}>
            <Text style={{ color: "#FFFFFF", fontSize: "18px", fontWeight: "700", margin: "0" }}>
              {siteConfig.orgShort} Portal
            </Text>
          </Section>
          <Section style={{ padding: "32px" }}>
            <Heading style={{ color: "#17202A", fontSize: "24px", margin: "0 0 14px 0" }}>
              Welcome to {siteConfig.orgShort}, {fullName}
            </Heading>
            <Text style={{ color: "#17202A", fontSize: "15px", lineHeight: "1.65", margin: "0 0 22px 0" }}>
              Your portal account ({role}) is ready. Use the button below to sign in, view your sessions, and access the Companion AI workspace.
            </Text>
            <Button
              href={signInUrl}
              style={{
                backgroundColor: "#117A73",
                color: "#FFFFFF",
                borderRadius: "999px",
                padding: "12px 24px",
                fontSize: "14px",
                fontWeight: "600",
                textDecoration: "none",
              }}
            >
              Sign in to RCIL Portal
            </Button>
            <Hr style={{ borderColor: "#E4E2DB", margin: "24px 0 16px 0" }} />
            <Text style={{ color: "#5B6670", fontSize: "13px", margin: "0" }}>
              {siteConfig.tagline}
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
