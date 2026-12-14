const STEPS = ['Received', 'Preparing', 'Ready', 'Completed']

function OrderStatus({ status }) {
  const normalized = status === 'Collected' ? 'Completed' : status

  if (normalized === 'Cancelled') {
    return (
      <p className="field-error" style={{ display: 'inline-block', marginTop: '0.25rem' }}>
        Status: Cancelled
      </p>
    )
  }

  const index = STEPS.indexOf(normalized)

  return (
    <ol className="status-steps" aria-label={`Status: ${normalized}`}>
      {STEPS.map((step, i) => {
        const done = i <= index
        return (
          <li
            key={step}
            className={done ? 'done' : ''}
            style={
              done
                ? {
                    backgroundColor: '#e11d48',
                    color: '#ffffff',
                    borderColor: '#e11d48',
                    fontWeight: 600,
                  }
                : undefined
            }
          >
            {step}
          </li>
        )
      })}
    </ol>
  )
}

export default OrderStatus