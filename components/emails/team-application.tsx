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
import type { ApplyFormValues } from "@/lib/validators/apply";

interface TeamApplicationEmailProps {
  data: ApplyFormValues;
  helpLabel: string;
}

export function TeamApplicationEmail({ data, helpLabel }: TeamApplicationEmailProps) {
  const rows = [
    { label: "Full name", value: data.fullName },
    { label: "Email", value: data.email },
    { label: "Phone / WhatsApp", value: data.phone },
    { label: "University", value: data.university },
    { label: "Faculty / Department", value: data.faculty },
    { label: "Year of study", value: data.yearOfStudy },
    { label: "Primary focus", value: helpLabel },
    { label: "Thesis topic", value: data.thesisTopic },
  ];

  return (
    <Html>
      <Head />
      <Preview>
        New cohort application from {data.fullName} ({data.university})
      </Preview>
      <Body style={bodyStyle}>
        <Container style={containerStyle}>
          <Section style={headerBarStyle} />
          <Heading style={headingStyle}>
            New {siteConfig.orgName} Application
          </Heading>
          <Text style={leadStyle}>
            A student has submitted an application for the first cohort. Reply directly to this email to reach {data.fullName}.
          </Text>
          <Hr style={hrStyle} />
          <Section>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} style={{ borderBottom: "1px solid #E6E1D6" }}>
                    <td style={cellLabelStyle}>{row.label}</td>
                    <td style={cellValueStyle}>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
  borderRadius: "16px",
  maxWidth: "600px",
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
  fontSize: "24px",
  lineHeight: "1.2",
  color: "#0B2239",
  margin: "0 0 12px 0",
};

const leadStyle = {
  fontSize: "15px",
  lineHeight: "1.6",
  color: "#5B6B7B",
  margin: "0 0 20px 0",
};

const hrStyle = {
  borderColor: "#E6E1D6",
  margin: "16px 0",
};

const cellLabelStyle = {
  padding: "12px 12px 12px 0",
  fontSize: "13px",
  fontWeight: "600",
  color: "#5B6B7B",
  width: "36%",
  verticalAlign: "top" as const,
};

const cellValueStyle = {
  padding: "12px 0",
  fontSize: "14px",
  color: "#0B2239",
  lineHeight: "1.55",
  verticalAlign: "top" as const,
};
