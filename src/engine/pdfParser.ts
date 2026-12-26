/**
 * Client-side PDF & plain-text extraction.
 * Dynamically imports pdfjs-dist so initial page load stays blazing fast!
 */
export async function extractTextFromFile(file: File): Promise<string> {
  const name = file.name.toLowerCase();

  if (name.endsWith('.txt') || name.endsWith('.md') || file.type === 'text/plain') {
    const text = await file.text();
    if (!text.trim()) {
      throw new Error('This text file appears to be empty.');
    }
    return text.trim();
  }

  if (name.endsWith('.pdf') || file.type === 'application/pdf') {
    const pdfjsLib = await import('pdfjs-dist');
    const workerModule = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
    pdfjsLib.GlobalWorkerOptions.workerSrc = workerModule.default;

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const pages: string[] = [];

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const pageText = content.items
        .map((item) => ('str' in item ? item.str : ''))
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();
      if (pageText) {
        pages.push(pageText);
      }
    }

    const combined = pages.join('\n\n').trim();
    if (!combined || combined.length < 40) {
      throw new Error(
        'Could not extract selectable text from this PDF (it may be a scanned image). Try pasting the contract text instead.'
      );
    }
    return combined;
  }

  throw new Error('Unsupported file format. Please upload a .pdf, .txt, or .md file.');
}
