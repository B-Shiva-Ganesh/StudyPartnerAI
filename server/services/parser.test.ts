import { describe, it } from "node:test";
import assert from "node:assert/strict";
import JSZip from "jszip";
import ExcelJS from "exceljs";
import { parseDocx, parsePptx, parseText, parseXlsx } from "./parser";
import { retrieveRelevantText } from "../utils/text";

describe("document parsing", () => {
  it("decodes UTF-8 and UTF-16 text files", () => {
    assert.equal(parseText(Buffer.from("\uFEFFHello, study partner", "utf8")), "Hello, study partner");
    assert.equal(parseText(Buffer.from([0xff, 0xfe, 72, 0, 105, 0])), "Hi");
  });

  it("keeps worksheet names, row boundaries, displayed values and formulas", async () => {
    const book = new ExcelJS.Workbook();
    const sheet = book.addWorksheet("Physics");
    sheet.addRows([["Term", "Meaning"], ["Energy", "Capacity to do work"], ["Total", { formula: "1+1", result: 2 }]]);
    const output = await parseXlsx(Buffer.from(await book.xlsx.writeBuffer()));
    assert.match(output, /Sheet: Physics/);
    assert.match(output, /Energy \| Capacity to do work/);
    assert.match(output, /formula: 1\+1/);
  });

  it("preserves slide labels and XML text", async () => {
    const zip = new JSZip();
    zip.file("ppt/slides/slide1.xml", `<p:sld xmlns:a="x"><a:t>Cell theory</a:t><a:t>All organisms are cellular</a:t></p:sld>`);
    assert.match(await parsePptx(await zip.generateAsync({ type: "nodebuffer" })), /Slide 1[\s\S]*Cell theory[\s\S]*All organisms/);
  });

  it("retains DOCX headings and table values", async () => {
    const zip = new JSZip();
    zip.file("word/document.xml", `<?xml version="1.0"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t>Cell theory</w:t></w:r></w:p><w:tbl><w:tr><w:tc><w:p><w:r><w:t>Cell</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>Basic unit</w:t></w:r></w:p></w:tc></w:tr></w:tbl></w:body></w:document>`);
    const output = await parseDocx(await zip.generateAsync({ type: "nodebuffer" }));
    assert.match(output, /Cell theory/);
    assert.match(output, /Cell.*Basic unit/);
  });

  it("retrieves question-relevant sections without exceeding its context budget", () => {
    const source = `--- Page 1 ---\nPhotosynthesis uses light energy.\n\n--- Page 2 ---\nMitochondria release energy from glucose.`;
    const output = retrieveRelevantText(source, "How does photosynthesis use light?");
    assert.match(output, /Page 1/);
    assert.doesNotMatch(output, /Mitochondria/);
    assert.ok(retrieveRelevantText(source, "photosynthesis", 3).length <= 3);
  });
});
