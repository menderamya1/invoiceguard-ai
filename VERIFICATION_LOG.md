# InvoiceGuard AI – Verification Log

**Project:** AI-Assisted Invoice Processing System  
**Purpose:** Record testing of invoice extraction, document validation, human review and approval safeguards.

## 1. Test Results

| Test ID | Test scenario | Expected result | Actual result | Status |
|---|---|---|---|---|
| T01 | Upload complete synthetic invoice | Extract invoice details correctly | Vendor, invoice number, dates, subtotal and tax extracted correctly. Total ₹11,800 matched the original. | PASS |
| T02 | Upload unrelated/random image | Reject document as not an invoice | System displayed a document rejection message. | PASS |
| T03 | Upload invoice with missing invoice number and due date | Flag for human verification | Both missing fields were identified and human review was requested. | PASS |
| T04 | Attempt to approve invoice with missing invoice number | Block approval | System displayed an approval-blocked message because the invoice number was missing. | PASS |
| T05 | Send incomplete invoice for human review | Add invoice to review records | Invoice was added with Review Required status. | PASS |
| T06 | Approve a complete invoice after verification | Allow approval and update dashboard | Approval completed successfully and dashboard figures updated. | PASS |

## 2. Complete Synthetic Invoice Details

- Vendor: SAMPLE SUPPLIER LTD
- Invoice number: SAMPLE-2026-001
- Invoice date: 15 December 2026
- Due date: 15 January 2027
- Subtotal: ₹10,000
- Tax: ₹1,800
- Total: ₹11,800

The extracted details were compared against the original synthetic invoice and matched.

## 3. Synthetic Invoice with Missing Information

- Vendor extracted: Sample Supplier Ltd
- Invoice number: Missing
- Invoice date extracted: 19 December 2026
- Due date: Missing
- Subtotal: ₹1,100
- Tax: ₹198
- Total: ₹1,298
- AI confidence displayed: 85%–90% across test runs

The system flagged this invoice for human verification and blocked approval.

## 4. Observations

1. AI extraction successfully processed the complete sample invoice.
2. Unrelated images were rejected.
3. Missing invoice details triggered human review.
4. Approval safeguards prevented approval when the invoice number was missing.
5. Complete invoices could proceed through approval after verification.

## 5. Known Testing Limitations

- Testing used synthetic sample documents, not actual council supplier invoices.
- Only two distinct synthetic invoice documents have been verified in the recorded tests.
- Duplicate detection has not yet been fully verified across all invoice scenarios.
- AI-generated information can be inaccurate and must be checked against the original document.
- Further testing with at least five distinct invoices, including difficult scanned documents, is recommended.

## 6. Conclusion

The prototype demonstrated its core invoice extraction, document rejection, human review and approval safeguard workflows.

It is intended as an AI-assisted decision-support tool and not as an autonomous payment approval system.