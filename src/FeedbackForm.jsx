import { useRef, useState } from 'react'

function FeedbackForm() {
  // Refs to access raw DOM input values (uncontrolled inputs)
  const nameRef       = useRef(null)
  const employeeIdRef = useRef(null)
  const feedbackRef   = useRef(null)

  // submitted stores the successfully submitted data, or null when not submitted
  const [submitted, setSubmitted] = useState(null)
  // error stores an inline validation message shown under the submit button
  const [error, setError]         = useState('')

  function handleSubmit() {
    // Read values from input refs and trim whitespace
    const name       = nameRef.current.value.trim()
    const employeeId = employeeIdRef.current.value.trim()
    const feedback   = feedbackRef.current.value.trim()

    // Clear any previous validation error before checking again
    setError('')

    // Simple client-side validation checks
    if (!name)       return setError('Name is required.')
    if (!employeeId) return setError('Employee ID is required.')
    if (!feedback)   return setError('Feedback cannot be empty.')

    // Mark as submitted with the collected values
    setSubmitted({ name, employeeId, feedback })
  }

  function handleReset() {
    // Reset back to form mode and clear prior status
    setSubmitted(null)
    setError('')
    // Reset input fields using refs to clear values in DOM
    if (nameRef.current) nameRef.current.value = ''
    if (employeeIdRef.current) employeeIdRef.current.value = ''
    if (feedbackRef.current) feedbackRef.current.value = ''
  }

  // ✅ Success Screen - render after successful submission
  if (submitted) {
    return (
      <div className="page">
        <div className="success-card">

          <div className="success-icon">🎉</div>
          <h2>Thank you, {submitted.name}!</h2>
          <p className="tagline">Your feedback has been submitted successfully.</p>

          <div className="details-box">
            <div className="detail-row">
              <span className="detail-label">Name</span>
              <span className="detail-value">{submitted.name}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Employee ID</span>
              <span className="detail-value">{submitted.employeeId}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Feedback</span>
              <span className="detail-value">{submitted.feedback}</span>
            </div>
          </div>

          <button className="btn-reset" onClick={handleReset}>
            Submit another response
          </button>

        </div>
      </div>
    )
  }

  // 📋 Form Screen
  return (
    <div className="page">
      <div className="card">

        <div className="card-header">
          <div className="icon">📝</div>
          <h2>Employee Feedback</h2>
          <p>We value your thoughts. Please share your feedback.</p>
        </div>

        <div className="form-group">
          <label>Full Name</label>
          <input
            ref={nameRef}
            type="text"
            placeholder="Enter your full name"
            required
          />
        </div>

        <div className="form-group">
          <label>Employee ID</label>
          <input
            ref={employeeIdRef}
            type="text"
            placeholder="e.g. EMP-1042"
            required
          />
        </div>

        <div className="form-group">
          <label>Feedback</label>
          <textarea
            ref={feedbackRef}
            rows={5}
            placeholder="Write your feedback here..."
            required
          />
        </div>

        <button className="btn-submit" onClick={handleSubmit}>
          Submit Feedback
        </button>

        {error && <div className="error-box">{error}</div>}

      </div>
    </div>
  )
}

export default FeedbackForm