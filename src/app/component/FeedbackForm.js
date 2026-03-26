'use client'                         // ← required in Next.js App Router

import { useRef, useState } from 'react'

// FeedbackForm component: A React component that renders a feedback form for employees.
// It collects name, employee ID, and feedback text, validates inputs, and shows a success screen upon submission.
function FeedbackForm() {
  // Refs to access input values directly from DOM elements
  const nameRef       = useRef(null)  // Reference to the name input field
  const employeeIdRef = useRef(null)  // Reference to the employee ID input field
  const feedbackRef   = useRef(null)  // Reference to the feedback textarea

  // State variables to manage component behavior
  const [submitted, setSubmitted] = useState(null)  // Holds submitted data or null if not submitted
  const [error, setError]         = useState('')    // Holds error message if validation fails

  // handleSubmit function: Validates form inputs and submits the feedback if valid.
  // Retrieves values from refs, trims whitespace, checks for required fields, and updates state accordingly.
  function handleSubmit() {
    const name       = nameRef.current.value.trim()  // Get and trim the name input value
    const employeeId = employeeIdRef.current.value.trim()  // Get and trim the employee ID input value
    const feedback   = feedbackRef.current.value.trim()  // Get and trim the feedback input value

    setError('')  // Clear any previous error messages

    // Validation checks: Ensure all required fields are filled
    if (!name)       return setError('Name is required.')
    if (!employeeId) return setError('Employee ID is required.')
    if (!feedback)   return setError('Feedback cannot be empty.')

    // If all validations pass, set the submitted state with the collected data
    setSubmitted({ name, employeeId, feedback })
  }

  // handleReset function: Resets the form to its initial state, allowing the user to submit another response.
  function handleReset() {
    setSubmitted(null)  // Clear the submitted data to show the form again
    setError('')        // Clear any error messages
  }

  // Conditional rendering: If feedback has been submitted, show the success screen instead of the form
  // ✅ Success Screen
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

  // 📋 Form Screen: Render the feedback form when no submission has been made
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

// Export the FeedbackForm component as the default export for use in other parts of the application
export default FeedbackForm