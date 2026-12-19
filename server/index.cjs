const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { GoogleGenAI } = require('@google/genai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = [
      'application/pdf',
      'image/jpeg',
      'image/png'
    ];

    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF, JPG and PNG files are accepted.'));
    }
  }
});

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.get('/', (req, res) => {
  res.send('InvoiceGuard AI backend is running!');
});

app.post('/api/extract', upload.single('file'), async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: 'Gemini API key is not configured.'
      });
    }

    if (!req.file) {
      return res.status(400).json({
        error: 'Please upload a PDF or image.'
      });
    }

    const prompt = `
You are an invoice verification and extraction assistant.

Inspect the uploaded document carefully.

First decide whether the document is genuinely an invoice.
An invoice should contain evidence such as a supplier, invoice number,
invoice date, billed items or services, and an amount due.

Do not classify unrelated photos, identity documents, letters,
screenshots, blank pages or unrelated PDFs as invoices.

If it is NOT an invoice, return:
{
  "isInvoice": false,
  "message": "This document does not appear to be an invoice."
}

If it IS an invoice, extract the information below.
Never invent missing information. Use null when a field is absent.
Do not calculate or guess values that are not visible.

Return ONLY valid JSON in this structure:
{
  "isInvoice": true,
  "confidence": 0,
  "vendor": "",
  "invoiceNumber": "",
  "date": "",
  "dueDate": "",
  "subtotal": null,
  "tax": null,
  "total": null,
  "items": [
    {
      "description": "",
      "quantity": null,
      "price": null,
      "amount": null
    }
  ],
  "needsReview": false,
  "reviewReason": ""
}

Confidence must be between 0 and 1.
Set needsReview to true if important details are missing,
unclear, unreadable or inconsistent.
Return amounts as numbers, without currency symbols.
`;

    const result = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: [
        {
          inlineData: {
            mimeType: req.file.mimetype,
            data: req.file.buffer.toString('base64')
          }
        },
        { text: prompt }
      ]
    });

    const responseText = result.text
      .replace(/```json/gi, '')
      .replace(/```/g, '')
      .trim();

    const invoice = JSON.parse(responseText);

    if (invoice.isInvoice !== true) {
      return res.status(422).json({
        isInvoice: false,
        error: "This document doesn't appear to be an invoice. Please upload a valid invoice PDF or image and try again."
      });
    }

    if (
      typeof invoice.confidence !== 'number' ||
      invoice.confidence < 0 ||
      invoice.confidence > 1
    ) {
      invoice.needsReview = true;
      invoice.reviewReason = 'AI confidence could not be verified.';
    }

    res.json(invoice);

  } catch (error) {
    console.error('Invoice processing error:', error);

    const errorStatus = error?.status || error?.statusCode;
    let message = 'The AI service could not analyse this file. Please try again.';

    if (error instanceof SyntaxError) {
      message = 'The AI returned an unreadable response. Please try again.';
    } else if (errorStatus === 429) {
      message = 'AI service usage limit reached. Please try again later.';
    } else if (errorStatus === 401 || errorStatus === 403) {
      message = 'AI service authentication failed. Please check the API configuration.';
    } else if (errorStatus === 400) {
      message = 'The uploaded file could not be processed. Please try another PDF or image.';
    }

    res.status(500).json({ error: message });
  }
});

app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      error: 'File is too large. Please upload a file smaller than 10 MB.'
    });
  }

  res.status(400).json({
    error: err.message || 'Invalid file upload.'
  });
});

app.listen(PORT, () => {
  console.log(`InvoiceGuard AI backend running at http://localhost:${PORT}`);
});