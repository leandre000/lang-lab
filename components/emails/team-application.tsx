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

export function TeamApplicationEmail({
  formLabel,
  fields,
}: {
  formLabel: string;
  fields: Array<{ label: string; value: string }>;
}) {
  return (
    <Html>
      <Head />
      <Preview>
        New {siteConfig.orgShort} {formLabel}
      </Preview>
      <Body style={{ backgroundColor: "#FAF9F5", fontFamily: "Inter, sans-serif", padding: "32px 16px" }}>
        <Container
          style={{
            backgroundColor: "#FFFFFF",
            border: "1px solid #E4E2DB",
            borderRadius: "20px",
            maxWidth: "600px",
            margin: "0 auto",
            padding: "32px",
          }}
        >
          <Section style={{ height: "6px", backgroundColor: "#117A73", borderRadius: "999px", marginBottom: "20px" }} />
          <Heading style={{ color: "#17202A", fontSize: "22px", margin: "0 0 8px 0" }}>
            New {formLabel}
          </Heading>
          <Text style={{ color: "#5B6670", fontSize: "14px", margin: "0 0 16px 0" }}>
            Submitted via {siteConfig.orgShort}. Reply directly to reach the sender.
          </Text>
          <Hr style={{ borderColor: "#E4E2DB", margin: "16px 0" }} />
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              {fields.map((row) => (
                <tr key={row.label} style={{ borderBottom: "1px solid #E4E2DB" }}>
                  <td style={{ padding: "10px 12px 10px 0", fontSize: "13px", fontWeight: "600", color: "#5B6670", width: "34%", verticalAlign: "top" }}>
                    {row.label}
                  </td>
                  <td style={{ padding: "10px 0", fontSize: "14px", color: "#17202A", lineHeight: "1.5", verticalAlign: "top" }}>
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Container>
      </Body>
    </Html>
  );
}
