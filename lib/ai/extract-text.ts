import mammoth from "mammoth";
import { extractText } from "unpdf";

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

export async function extractDocumentText(file: File): Promise<{
  title: string;
  text: string;
}> {
  if (file.size > MAX_BYTES) {
    throw new Error("File exceeds the 10 MB limit.");
  }

  const name = file.name.toLowerCase();
  const buffer = Buffer.from(await file.arrayBuffer());

  if (name.endsWith(".pdf") || file.type === "application/pdf") {
    const result = await extractText(new Uint8Array(buffer), { mergePages: true });
    const text = (Array.isArray(result.text) ? result.text.join("\n") : result.text).trim();
    if (!text) {
      throw new Error("Could not extract readable text from this PDF.");
    }
    return { title: file.name, text: text.slice(0, 24_000) };
  }

  if (
    name.endsWith(".docx") ||
    file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    const result = await mammoth.extractRawText({ buffer });
    const text = result.value.trim();
    if (!text) {
      throw new Error("Could not extract readable text from this DOCX file.");
    }
    return { title: file.name, text: text.slice(0, 24_000) };
  }

  if (name.endsWith(".txt") || name.endsWith(".md") || file.type.startsWith("text/")) {
    const text = buffer.toString("utf8").trim();
    if (!text) {
      throw new Error("This text file is empty.");
    }
    return { title: file.name, text: text.slice(0, 24_000) };
  }

  throw new Error("Unsupported file type. Please upload a PDF, DOCX, or TXT file.");
}
