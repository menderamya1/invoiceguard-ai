# InvoiceGuard AI – Questions and Assumptions

## 1. Questions for the City Council Accounts Team

Before deploying InvoiceGuard AI in a real council environment, the following questions should be clarified:

1. What invoice formats and languages do suppliers commonly use?
2. Should the system support only PDF invoices, or also JPG and PNG images?
3. What is the council's official process for verifying supplier details?
4. Should duplicate detection consider only invoice numbers, or also vendor names, invoice dates and amounts?
5. Who is authorised to approve invoices?
6. What approval limits apply to different accounts staff?
7. How should invoices with missing or unclear information be handled?
8. What data protection, privacy and document retention policies must the system follow?
9. Should invoice records integrate with the council's existing finance or accounting software?
10. What audit information must be retained for each approval or rejection?

## 2. Project Assumptions

The prototype was developed using the following assumptions:

- Suppliers submit invoices in PDF, JPG or PNG formats.
- Invoice documents may be scanned, photographed or digitally generated.
- Important invoice fields include vendor name, invoice number, invoice date, due date, line items, subtotal, tax and total.
- AI extraction is used to reduce manual data entry.
- AI-generated information may contain errors and must be verified by a human.
- Invoices with missing or unclear information require human review.
- Possible duplicate invoices must be investigated before approval.
- Unrelated documents should be rejected.
- Only authorised accounts staff should make final payment approval decisions.
- The prototype uses synthetic invoice documents for testing.

## 3. Risks and Mitigation

| Risk | Proposed mitigation |
|---|---|
| Incorrect AI extraction | Compare extracted data against the original invoice |
| Missing invoice details | Flag for human verification |
| Duplicate payment | Check existing invoice records before approval |
| Unrelated document upload | Reject documents not identified as invoices |
| Unauthorised approval | Introduce authentication and role-based access |
| Sensitive financial data exposure | Use secure storage, access controls and retention policies |

## 4. Future Improvements

- Integrate a secure database for permanent invoice records.
- Implement user authentication and role-based approval.
- Improve duplicate detection using multiple invoice fields.
- Add audit logs for all approval and review actions.
- Support additional invoice languages and formats.
- Integrate with the council's accounting system.
- Conduct security, privacy and accuracy testing before production deployment.

## 5. Conclusion

InvoiceGuard AI is a prototype intended to assist accounts staff with invoice processing. It demonstrates AI-assisted extraction, document validation, duplicate checks and human review safeguards.

The system does not replace human judgement or authorised financial approval.