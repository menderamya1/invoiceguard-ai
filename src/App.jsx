
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [file, setFile] = useState(null)
  const [invoice, setInvoice] = useState(null)
  const [status, setStatus] = useState('')
  const [activePage, setActivePage] = useState('dashboard')

  useEffect(() => {
    const sections = ['dashboard', 'upload', 'records']

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visibleSections.length > 0) {
          setActivePage(visibleSections[0].target.id)
        }
      },
      {
        threshold: [0.2, 0.5, 0.8],
        rootMargin: '-15% 0px -35% 0px'
      }
    )

    sections.forEach(id => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const [invoices, setInvoices] = useState([])

  const handleUpload = (e) => {
    const selected = e.target.files[0]
    if (!selected) return

    const allowed = ['application/pdf', 'image/png', 'image/jpeg']

    if (!allowed.includes(selected.type)) {
      setStatus('Please upload a PDF, PNG or JPG file.')
      return
    }

    setFile(selected)
    setInvoice(null)
    setStatus('File uploaded. Ready for extraction.')
  }

  const processInvoice = async () => {
      if (!file) {
      setStatus('Please upload an invoice first.')
      return
    }

    setStatus('Checking your document with AI. Please wait...')
    setInvoice(null)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('https://invoiceguard-ai-lzm8.onrender.com/api/extract', {
        method: 'POST',
        body: formData
      })

      const data = await response.json()

      if (!response.ok || data.isInvoice !== true) {
        setInvoice(null)
        setStatus(
          "DOCUMENT REJECTED: This document is not a valid invoice. Please upload a valid supplier invoice in PDF, JPG or PNG format. Approval and human review are unavailable."
        )
        return
      }

      const extractedInvoice = {
        vendor: data.vendor || 'Not identified',
        number: data.invoiceNumber || '',
        date: data.date || '',
        dueDate: data.dueDate || '',
        subtotal: data.subtotal,
        tax: data.tax,
        total: data.total,
        items: Array.isArray(data.items)
          ? data.items.map(item => ({
              description: item.description || 'Not identified',
              quantity: item.quantity ?? 0,
              price: item.price ?? 0,
              amount: item.amount ?? 0
            }))
          : [],
        needsReview: data.needsReview,
        reviewReason: data.reviewReason || '',
        confidence: data.confidence
      }

      const duplicate = invoices.some(
        item =>
          item.number?.trim().toLowerCase() ===
          extractedInvoice.number.trim().toLowerCase() &&
          extractedInvoice.number.trim() !== ''
      )

      setInvoice({
        ...extractedInvoice,
        duplicate,
        filename: file.name
      })

      if (duplicate) {
        setStatus('Warning: Possible duplicate invoice detected. Review required.')
      } else if (data.needsReview) {
        setStatus('Invoice detected, but some details need human review.')
      } else {
        setStatus('Invoice extracted successfully. Please verify all details.')
      }

    } catch (error) {
      console.error('Upload error:', error)
      setInvoice(null)
      setStatus('Unable to connect to AI. Please try again.')
    }
  }

  const updateApproval = () => {
      if (!invoice) return

      if (!invoice.number || !invoice.number.trim()) {
        setStatus('Approval blocked: Invoice number is missing. Please verify the original document.')
        return
      }

      if (invoice.total == null || !Number.isFinite(Number(invoice.total))) {
        setStatus('Approval blocked: Invoice total is missing or invalid.')
        return
      }

      if (invoice.needsReview) {
        setStatus('Approval blocked: This invoice requires human verification first.')
        return
      }
      const alreadyExists = invoices.some(
        (item) =>
          item.number?.trim().toLowerCase() ===
          invoice.number.trim().toLowerCase()
      )

      if (alreadyExists) {
        setStatus('Duplicate invoice! This invoice is already recorded. Approval blocked.')
        return
      }

      if (invoice.duplicate) {
        setStatus('Duplicate invoice detected. Approval blocked.')
        return
      }

      const newInvoice = {
        id: Date.now(),
        vendor: invoice.vendor,
        number: invoice.number,
        amount: invoice.total,
        status: 'Approved'
      }

      setInvoices(previous => [...previous, newInvoice])
      setStatus('Invoice approved and recorded.')
  }

  const markForReview = () => {
    if (!invoice) return

    const existingInvoice = invoices.find(
      (item) =>
        item.number?.trim().toLowerCase() ===
        invoice.number?.trim().toLowerCase() &&
        invoice.number?.trim() !== ''
    )

    if (existingInvoice) {
      setInvoices(previous =>
        previous.map(item =>
          item.id === existingInvoice.id
            ? { ...item, status: 'Review Required' }
            : item
        )
      )

      setStatus('Existing invoice moved to human review.')
      return
    }

    const newInvoice = {
      id: Date.now(),
      vendor: invoice.vendor,
      number: invoice.number,
      amount: invoice.total,
      status: 'Review Required'
    }

    setInvoices(previous => [...previous, newInvoice])
    setStatus('Invoice sent for human review.')
  }

  const reviewCount = invoices.filter(
    (item) => item.status === 'Review Required'
  ).length

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">▤</div>
          <div>
            <h2>InvoiceGuard</h2>
            <span>AI INVOICE CONTROL</span>
          </div>
        </div>

        <nav>
          <a
            href="#dashboard"
            className={activePage === 'dashboard' ? 'active' : ''}
            onClick={() => setActivePage('dashboard')}
          >
            ▦ Dashboard
          </a>

          <a
            href="#upload"
            className={activePage === 'upload' ? 'active' : ''}
            onClick={() => setActivePage('upload')}
          >
            ↑ Upload Invoice
          </a>

          <a
            href="#records"
            className={activePage === 'records' ? 'active' : ''}
            onClick={() => setActivePage('records')}
          >
            ▤ Invoice Records
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="user-avatar">RC</div>
          <div>
            <strong>Accounts Clerk</strong>
            <span>City Council</span>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <span className="eyebrow">CITY COUNCIL / ACCOUNTS</span>
            <h1>Invoice Dashboard</h1>
          </div>
          <div className="top-right">
            <span className="secure">● Secure workspace</span>
            <div className="profile">RC</div>
          </div>
        </header>

        <section id="dashboard">
          <div className="welcome">
            <div>
              <h2>Good day, Accounts Team 👋</h2>
              <p>Review, verify and manage supplier invoices.</p>
            </div>
            <a href="#upload" className="primary-button">
              + Upload invoice
            </a>
          </div>

          <div className="stats">
            <div className="stat-card">
              <span>Total invoices</span>
              <h2>{invoices.length}</h2>
              <small>Recorded invoices</small>
            </div>
            <div className="stat-card">
              <span>Approved</span>
              <h2>{invoices.filter(i => i.status === 'Approved').length}</h2>
              <small>Approved records</small>
            </div>
            <div className="stat-card warning">
              <span>Needs review</span>
              <h2>{reviewCount}</h2>
              <small>Requires human attention</small>
            </div>
            <div className="stat-card">
              <span>Total recorded value</span>
              <h2>
                ₹{invoices.reduce((sum, i) => sum + i.amount, 0).toLocaleString('en-IN')}
              </h2>
              <small>Across recorded invoices</small>
            </div>
          </div>
        </section>

        <section className="workspace" id="upload">
          <div className="section-heading">
            <div>
              <span className="eyebrow">DOCUMENT PROCESSING</span>
              <h2>Upload and analyse invoice</h2>
              <p>Upload a supplier invoice to begin processing.</p>
            </div>
            <span className="ai-badge">✦ AI ASSISTED</span>
          </div>

          <div className="upload-box">
            <div className="upload-icon">↑</div>
            <h3>Upload your invoice</h3>
            <p>Choose a PDF or image file from your computer.</p>

            <label className="upload-button">
              Choose invoice
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={handleUpload}
                hidden
              />
            </label>

            <span className="file-name">
              {file ? `Selected: ${file.name}` : 'Supported formats: PDF, PNG, JPG'}
            </span>

            <button
              className="process-button"
              onClick={processInvoice}
              disabled={!file}
            >
              ✦ Extract invoice details
            </button>

            {status && <p className={`status-message ${status.toLowerCase().includes('unable') || status.toLowerCase().includes("doesn't appear") || status.toLowerCase().includes('error') || status.toLowerCase().includes('rejected') || status.toLowerCase().includes('approval blocked') ? 'error' : 'success'}`}>{status}</p>}
          </div>
        </section>

        {invoice && (
          <section className="results">
            <div className="section-heading">
              <div>
                <span className="eyebrow">EXTRACTION RESULTS</span>
                <h2>Invoice information</h2>
              </div>
              <span className="review-badge">
                {invoice.duplicate ? 'Duplicate warning' : 'Human verification required'}
              </span>
            </div>

            <div className="notice">
              ⚠ AI-assisted extraction. Please verify all details against the original invoice before approval.
              {invoice.needsReview && (
                <p>{invoice.reviewReason || 'Some details require manual verification.'}</p>
              )}
              {typeof invoice.confidence === 'number' && (
                <p>AI confidence: {Math.round(invoice.confidence * 100)}%</p>
              )}
            </div>

            {invoice.duplicate && (
              <div className="duplicate-alert">
                ⚠ Possible duplicate detected. Do not approve this invoice.
              </div>
            )}

            {invoice.needsReview && !invoice.duplicate && (
              <div className="review-alert">
                ⚠ Human verification required. Please check missing or unclear invoice details before approval.
              </div>
            )}

            <div className="details-grid">
              <div><span>Vendor</span><strong>{invoice.vendor}</strong></div>
              <div><span>Invoice number</span><strong>{invoice.number}</strong></div>
              <div><span>Invoice date</span><strong>{invoice.date}</strong></div>
              <div><span>Due date</span><strong>{invoice.dueDate}</strong></div>
              <div><span>Subtotal</span><strong>{invoice.subtotal == null ? 'Not available' : `₹${invoice.subtotal.toLocaleString('en-IN')}`}</strong></div>
              <div><span>Tax</span><strong>{invoice.tax == null ? 'Not available' : `₹${invoice.tax.toLocaleString('en-IN')}`}</strong></div>
            </div>

            <h3 className="table-title">Line items</h3>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Description</th>
                    <th>Quantity</th>
                    <th>Unit price</th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.items.map((item, index) => (
                    <tr key={index}>
                      <td>{item.description}</td>
                      <td>{item.quantity}</td>
                      <td>{item.price == null ? 'Not available' : `₹${item.price.toLocaleString('en-IN')}`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="total">
              <span>Invoice total</span>
              <strong>₹{invoice.total.toLocaleString('en-IN')}</strong>
            </div>

            <div className="actions">
              <button className="review-button" onClick={markForReview}>
                Send for review
              </button>
              <button
                className="approve-button"
                onClick={updateApproval}
                disabled={invoice.duplicate}
              >
                Approve invoice
              </button>
            </div>
          </section>
        )}

        <section className="records" id="records">
          <div className="section-heading">
            <div>
              <span className="eyebrow">RECORD MANAGEMENT</span>
              <h2>Recent invoices</h2>
            </div>
          </div>

          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Supplier</th>
                  <th>Invoice number</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((item) => (
                  <tr key={item.id}>
                    <td>{item.vendor}</td>
                    <td>{item.number}</td>
                    <td>{item.amount == null ? 'Not available' : `₹${item.amount.toLocaleString('en-IN')}`}</td>
                    <td>
                      <span className={item.status === 'Approved' ? 'approved' : 'pending'}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <footer>
          InvoiceGuard AI · Human verification before payment
        </footer>
      </main>
    </div>
  )
}

export default App
