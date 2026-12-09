import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import { siteConfig } from "@/lib/config";

export function SessionReminderEmail({
  fullName,
  cohortName,
  startsAt,
  mode,
  locationOrLink,
}: {
  fullName: string;
  cohortName: string;
  startsAt: string;
  mode: string;
  locationOrLink: string;
}) {
  return (
    <Html>
      <Head />
      <Preview>Reminder: {cohortName} session tomorrow</Preview>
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
              {siteConfig.orgShort} Session Reminder
            </Text>
          </Section>
          <Section style={{ padding: "32px" }}>
            <Heading style={{ color: "#17202A", fontSize: "22px", margin: "0 0 12px 0" }}>
              See you soon, {fullName}
            </Heading>
            <Text style={{ color: "#17202A", fontSize: "15px", lineHeight: "1.65", margin: "0" }}>
              Your <strong>{cohortName}</strong> session ({mode === "remote" ? "Remote" : "In person"}) is scheduled for <strong>{startsAt}</strong>.
              <br />
              Location / link: {locationOrLink}
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
