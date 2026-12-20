import { useState } from 'react'

function CouponEntry({ onApply }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const result = onApply(code)
    if (result.ok) {
      setError('')
      return
    }
    setError(result.message)
  }

  function handleChange(event) {
    setCode(event.target.value.toUpperCase())
    setError('')
  }

  return (
    <form className="coupon-entry" onSubmit={handleSubmit} noValidate>
      <label htmlFor="coupon-code">Have a code?</label>
      <div className="coupon-entry-controls">
        <input id="coupon-code" name="coupon-code" value={code} onChange={handleChange} placeholder="ENTER CODE" autoComplete="off" aria-invalid={Boolean(error)} aria-describedby={error ? 'coupon-code-error' : undefined} />
        <button className="button button-primary" type="submit">Apply</button>
      </div>
      {error && <p className="coupon-entry-error" id="coupon-code-error" role="alert">{error}</p>}
    </form>
  )
}

export default CouponEntry
