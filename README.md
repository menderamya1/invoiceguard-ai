# React + Vite
# InvoiceGuard AI – Smart Invoice Processing System

## 1. Project Overview

InvoiceGuard AI is an AI-assisted invoice processing web application designed to help a City Council Accounts Team process supplier invoices more efficiently and safely.

The application extracts important invoice information from uploaded PDF and image files, identifies missing details, flags possible duplicates, and supports human verification before approval.

## 2. Key Features

- **Invoice Upload:** Supports PDF, JPG and PNG files.
- **AI-Powered Extraction:** Extracts vendor name, invoice number, invoice date, due date, line items, subtotal, tax and total.
- **Human Verification:** Flags invoices with missing or unclear information for manual review.
- **Duplicate Detection:** Checks invoice numbers against recorded invoices.
- **Approval Safeguards:** Blocks approval when required information is missing, human review is required, or a duplicate is detected.
- **Document Rejection:** Rejects unrelated documents that are not identified as invoices.
- **Dashboard:** Displays invoice counts, approval status and recorded invoice value.
- **Invoice Management:** Allows invoices to be approved or sent for human review.

## 3. Technologies Used

**Frontend**
- React
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- Multer
- Google Gemini API

## 4. Project Structure

```text
invoiceguard-ai/
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── index.css
├── server/
│   └── index.cjs
├── .env
├── .gitignore
├── package.json
└── README.md
```

## 5. Setup and Installation

### Prerequisites
- Node.js and npm
- Google Gemini API key

### Install dependencies

Open a terminal in the project folder and run:

```bash
npm install
```

Install backend dependencies if they are not already installed:

```bash
npm install express cors multer dotenv @google/genai
```

### Configure the API key

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_api_key_here
```

Replace the placeholder with your own API key. Never upload this key to GitHub.

### Start the backend

```bash
node server/index.cjs
```

The backend runs at:

`http://localhost:5000`

### Start the frontend

Open another terminal in the project folder and run:

```bash
npm run dev
```

Open the local Vite address shown in the terminal, usually:

`http://localhost:5173`

## 6. How It Works

1. The accounts team uploads a supplier invoice.
2. The backend sends the document for AI-assisted analysis.
3. Extracted invoice details are displayed on the dashboard.
4. The system checks for missing information and possible duplicates.
5. Invoices requiring additional checks are sent for human review.
6. Complete invoices can proceed to approval after verification.

## 7. Safety and Human Oversight

AI extraction is not treated as final payment approval.

Users must compare extracted information against the original invoice before approving it.

Invoices with missing invoice numbers, unclear information or possible duplicates should not be automatically approved.

## 8. Testing

The application was tested using sample invoices and unrelated images, including:

- Complete synthetic invoice.
- Invoice with missing invoice number and due date.
- Unrelated image.
- Repeated invoice upload.
- Successful invoice approval.
- Approval blocked for missing required information.

See the separate Verification Log for test results.

## 9. Known Limitations

- This is a prototype and does not use a production database.
- Invoice records are maintained in frontend application state and may not persist after a page refresh.
- Duplicate detection is based on the currently recorded invoice data and is not a complete financial fraud detection system.
- AI extraction may produce incorrect results and must be manually verified.
- Authentication, role-based access and audit logging are not yet implemented.
- The application has not been approved for processing real confidential council invoices.

## 10. Future Improvements

- Persistent database storage.
- Stronger duplicate detection using vendor, invoice number and amount.
- User authentication and role-based permissions.
- Audit trails for approval decisions.
- More advanced document validation.
- Secure production deployment.

## 11. Responsible AI Statement

InvoiceGuard AI is designed as a decision-support tool for accounts staff. AI-generated information should always be checked against the original document. Final financial decisions remain the responsibility of authorised human users.