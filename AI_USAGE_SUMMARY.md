# AI Usage Summary – InvoiceGuard AI

## AI tools used

- **ChatGPT:** Used for project planning, coding guidance, debugging, testing support, documentation and troubleshooting.
- **Google Gemini API:** Used by the application to extract structured invoice information from uploaded documents.

## How AI was used

1. Planned the application workflow and dashboard.
2. Developed the React frontend and Node.js/Express backend with coding assistance.
3. Integrated the Gemini API for invoice data extraction.
4. Added validation for missing information and unrelated documents.
5. Implemented human-review warnings and approval safeguards.
6. Added basic duplicate invoice checks.
7. Prepared project documentation, assumptions and verification records.

## Human verification and responsible AI

AI-generated invoice information is not guaranteed to be accurate. Users must verify extracted information against the original invoice before approval.

Incomplete or unclear invoices require human review. The application is a prototype and should not be used with real sensitive council financial data without appropriate security, privacy, audit and integration controls.

## Limitations

- Extraction may contain errors.
- Duplicate checks use in-memory application data.
- Invoice records are not permanently stored.
- The prototype does not include user authentication or a complete audit trail.

## Transparency

AI assistance was used during development. The developer remains responsible for reviewing, testing and submitting the application.