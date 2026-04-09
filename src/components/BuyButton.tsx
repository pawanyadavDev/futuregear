import { useEffect, useState } from 'react'
import { createCheckoutSession, getStripeEnabled } from '@/lib/stripe'

export function BuyButton({
  productId,
  className,
}: {
  productId: number
  className?: string
}) {
  const [loading, setLoading] = useState(false)
  const [stripeEnabled, setStripeEnabled] = useState<boolean | null>(null)

  useEffect(() => {
    getStripeEnabled().then(setStripeEnabled)
  }, [])

  const handleClick = async () => {
    setLoading(true)
    try {
      const url = await createCheckoutSession({ data: productId })
      if (url) {
        window.location.href = url
      }
    } catch (error) {
      console.error('Checkout error:', error)
      setLoading(false)
    }
  }

  const baseClassName = className || 'px-6 py-2 rounded-lg border'

  if (stripeEnabled === false) {
    return (
      <button
        disabled
        className={`${baseClassName} disabled:opacity-50 disabled:cursor-not-allowed`}
        title="Checkout is not available"
      >
        Checkout Unavailable
      </button>
    )
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading || stripeEnabled === null}
      className={`${baseClassName} disabled:opacity-50 disabled:cursor-wait`}
    >
      {loading ? 'Processing...' : 'Buy Now'}
    </button>
  )
}