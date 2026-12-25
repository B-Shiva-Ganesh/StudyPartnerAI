import JSZip from "jszip";
import mammoth from "mammoth";
import ExcelJS from "exceljs";
import pdfParse from "pdf-parse";

export async function parsePptx(buffer: Buffer): Promise<string> {
  try {
    const zip = await JSZip.loadAsync(buffer);
    const slideFiles = Object.keys(zip.files).filter(name => 
      name.startsWith('ppt/slides/slide') && name.endsWith('.xml')
    );
    
    // Sort slide files numerically (e.g., slide1.xml, slide2.xml, slide10.xml)
    slideFiles.sort((a, b) => {
      const numA = parseInt(a.match(/\d+/)?. [0] || '0', 10);
      const numB = parseInt(b.match(/\d+/)?. [0] || '0', 10);
      return numA - numB;
    });

    let fullText = '';
    for (const slideFile of slideFiles) {
      const slideText = await zip.files[slideFile].async('string');
      // Matches the text container in PowerPoint XML schema
      const matches = slideText.match(/<a:t[^>]*>(.*?)<\/a:t>/g) || [];
      const extracted = matches
        .map(m => m.replace(/<[^>]+>/g, '') // remove XML tags
          .replace(/&amp;/g, '&')
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/&quot;/g, '"')
          .replace(/&apos;/g, "'")
          .trim()
        )
        .filter(Boolean);
      
      const slideNumber = slideFile.match(/\d+/)?. [0] || '0';
      if (extracted.length > 0) {
        fullText += `--- Slide ${slideNumber} ---\n` + extracted.join('\n') + '\n\n';
      }
    }
    return fullText.trim();
  } catch (error: any) {
    console.error('PPTX parsing error:', error);
    throw new Error(`Failed to parse PowerPoint presentation: ${error.message}`);
  }
}

// Custom XLSX Spreadsheet Extractor
export async function parseXlsx(buffer: Buffer): Promise<string> {
  try {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.load(buffer as any);
    let result = '';
    for (const sheet of workbook.worksheets) {
      if (sheet.rowCount) result += `--- Sheet: ${sheet.name} ---\n`;
      sheet.eachRow({ includeEmpty: false }, (row) => {
        const values = row.values as unknown[];
        const cells = values.slice(1).map((value, offset) => {
          const cell = row.getCell(offset + 1);
          if (cell.formula) return `${cell.text || String(cell.result ?? "")} [formula: ${cell.formula}]`;
          return cell.text || (value == null ? "" : String(value));
        });
        if (cells.some(Boolean)) result += `${cells.join(" | ")}\n`;
      });
      if (sheet.rowCount) result += "\n";
    }
    return result.trim();
  } catch (error: any) {
    console.error('XLSX parsing error:', error);
    throw new Error(`Failed to parse spreadsheet: ${error.message}`);
  }
}

// Custom DOCX Word Extractor
export async function parseDocx(buffer: Buffer): Promise<string> {
  try {
    const result = await mammoth.convertToHtml({ buffer });
    // Preserve headings, list boundaries and table row/column relationships in
    // a compact text representation suitable for retrieval and model context.
    return (result.value || "")
      .replace(/<h([1-6])[^>]*>(.*?)<\/h\1>/gis, (_m, level, text) => `\n${"#".repeat(Number(level))} ${text}\n`)
      .replace(/<tr[^>]*>(.*?)<\/tr>/gis, (_m, cells) => `\n| ${cells.replace(/<t[dh][^>]*>(.*?)<\/t[dh]>/gis, "$1").replace(/<[^>]+>/g, "").trim()} |`)
      .replace(/<li[^>]*>(.*?)<\/li>/gis, "\n- $1")
      .replace(/<\/p>/gi, "\n")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
      .replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
  } catch (error: any) {
    console.error('DOCX parsing error:', error);
    throw new Error(`Failed to parse Word document: ${error.message}`);
  }
}


export async function parsePdf(buffer: Buffer): Promise<string> {
  try {
    const data = await pdfParse(buffer, {
      pagerender: async (page: any) => {
        const content = await page.getTextContent();
        const lines: string[] = [];
        let currentY: number | undefined;
        for (const item of content.items as Array<{ str?: string; transform?: number[] }>) {
          if (!item.str) continue;
          const y = item.transform?.[5];
          if (currentY !== undefined && y !== undefined && Math.abs(y - currentY) > 3) lines.push("\n");
          lines.push(item.str);
          currentY = y;
        }
        return `--- Page ${page.pageIndex + 1} ---\n${lines.join("").trim()}\n`;
      },
    });
    return (data.text || "").trim();
  } catch (error: any) {
    console.error("PDF parsing error:", error);
    throw new Error(`Failed to parse PDF: ${error.message}`);
  }
}

export function parseText(buffer: Buffer): string {
  // Honor the two common Unicode BOMs; UTF-8 decoding replaces malformed
  // sequences safely rather than crashing on legacy text files.
  if (buffer.subarray(0, 2).equals(Buffer.from([0xff, 0xfe]))) return buffer.subarray(2).toString("utf16le").trim();
  if (buffer.subarray(0, 2).equals(Buffer.from([0xfe, 0xff]))) {
    const swapped = Buffer.from(buffer.subarray(2));
    for (let i = 0; i + 1 < swapped.length; i += 2) [swapped[i], swapped[i + 1]] = [swapped[i + 1], swapped[i]];
    return swapped.toString("utf16le").trim();
  }
  return buffer.toString("utf8").replace(/^\uFEFF/, "").trim();
}
