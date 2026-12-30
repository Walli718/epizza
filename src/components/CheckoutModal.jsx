import { useState, useEffect } from 'react'
import {
  X,
  CheckCircle2,
  Banknote,
  MessageCircle,
  MapPin,
  Phone,
  User,
  Sparkles,
  Loader2,
} from 'lucide-react'
import { ref, set } from 'firebase/database'
import { db } from '../firebase'
import { STORE_INFO } from '../data/epizzaMenu'

export default function CheckoutModal({
  isOpen,
  onClose,
  items,
  subtotal,
  discount,
  total,
  hasBundleDiscount,
  user,
  onOrderConfirmed,
}) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [confirmedOrder, setConfirmedOrder] = useState(null)

  useEffect(() => {
    if (isOpen) {
      setConfirmedOrder(null)
      setError('')
      if (user?.name && !user.isGuest && !name) setName(user.name)
      if (user?.phone && !user.isGuest && !phone) setPhone(user.phone)
    }
  }, [isOpen, user])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      window.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const buildWhatsAppMessage = (orderId) => {
    const lines = [
      `*New Épizza Order${orderId ? ` #${orderId}` : ''}* 🍕`,
      `------------------------`,
      ...items.map((item) => {
        const opt = item.optionLabel ? ` (${item.optionLabel})` : ''
        const extras = item.addons?.length ? ` [${item.addons.join(', ')}]` : ''
        const itemNote = item.notes ? ` — Note: "${item.notes}"` : ''
        return `• ${item.quantity}x ${item.name}${opt}${extras}${itemNote} — Rs. ${(
          item.unitPrice * item.quantity
        ).toLocaleString('en-US')}`
      }),
      `------------------------`,
      `Subtotal: Rs. ${subtotal.toLocaleString('en-US')}`,
      hasBundleDiscount
        ? `15% OFF Bundle Discount: -Rs. ${discount.toLocaleString('en-US')}`
        : null,
      `Delivery: FREE (5km radius)`,
      `*Total Bill: Rs. ${total.toLocaleString('en-US')}*`,
      `Payment: Cash on Delivery`,
      `------------------------`,
      `Name: ${name.trim() || 'Guest Customer'}`,
      `Phone: ${phone.trim() || 'Not provided'}`,
      `Address: ${address.trim() || 'Not provided'}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ].filter(Boolean)

    return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`
  }

  const handleConfirm = async (e) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError('Please enter your name, phone number, and delivery address.')
      return
    }
    setError('')
    setSubmitting(true)
    const orderId = `EP-${Math.floor(1000 + Math.random() * 9000)}`
    const orderRecord = {
      orderId,
      customer: {
        uid: user?.uid || null,
        name: name.trim(),
        phone: phone.trim(),
        email: user?.email || null,
        address: address.trim(),
      },
      notes: notes.trim() || '',
      paymentMethod: 'Cash on Delivery',
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        optionLabel: item.optionLabel || '',
        addons: item.addons || [],
        notes: item.notes || '',
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        lineTotal: item.unitPrice * item.quantity,
      })),
      subtotal,
      bundleDiscount: hasBundleDiscount ? discount : 0,
      deliveryFee: 0,
      total,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }

    // Save order to Firebase Realtime Database
    try {
      await set(ref(db, `orders/${orderId}`), orderRecord)
      if (user?.uid) {
        await set(ref(db, `users/${user.uid}/orders/${orderId}`), {
          orderId,
          total,
          status: 'pending',
          createdAt: orderRecord.createdAt,
        })
      }
    } catch {
      // Allow in-app + WhatsApp confirmation even if RTDB rules restrict writes
    }

    setConfirmedOrder({
      orderId,
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      total,
      whatsappUrl: buildWhatsAppMessage(orderId),
    })
    setSubmitting(false)
    onOrderConfirmed()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F1B18]/40 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-[#EDE6DC] shadow-[0_32px_70px_-20px_rgba(68,46,24,0.28)] animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 px-6 py-5 bg-white/95 backdrop-blur-md border-b border-[#EDE6DC] flex items-center justify-between">
          <div>
            <h2
              id="checkout-modal-title"
              className="font-editorial text-xl font-semibold text-[#1F1B18]"
            >
              {confirmedOrder ? 'Order Confirmed' : 'Complete Your Order'}
            </h2>
            <p className="text-xs text-[#645B54] mt-0.5">
              {confirmedOrder
                ? `Reference #${confirmedOrder.orderId} • Preparing fresh`
                : '5km Free Delivery • Main Peshawar Rd, Mehrabadi'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="p-2 rounded-full text-[#645B54] hover:bg-[#FAF6F0] hover:text-[#1F1B18] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedOrder ? (
          <div className="p-7 sm:p-9 text-center space-y-5">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#E8F5EF] text-[#1F6F54] flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-editorial text-2xl font-semibold text-[#1F1B18]">
                Thank you, {confirmedOrder.name.split(' ')[0]}.
              </h3>
              <p className="mt-2.5 text-sm text-[#645B54] leading-relaxed">
                Your Cash on Delivery order{' '}
                <strong className="text-[#C81E2B]">#{confirmedOrder.orderId}</strong> totaling{' '}
                <strong className="text-[#1F1B18]">
                  Rs. {confirmedOrder.total.toLocaleString('en-US')}
                </strong>{' '}
                is confirmed.
              </p>
              <p className="mt-3 px-4 py-2.5 rounded-2xl bg-[#FAF6F0] border border-[#EDE6DC] text-xs font-medium text-[#645B54]">
                {confirmedOrder.address} • {confirmedOrder.phone}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <a
                href={confirmedOrder.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-full bg-[#1F6F54] hover:bg-[#195C45] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Order Copy on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 rounded-full bg-[#FAF6F0] hover:bg-[#F4ECE1] border border-[#EDE6DC] text-[#1F1B18] font-semibold text-sm cursor-pointer transition-colors"
              >
                Back to Menu
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="p-6 sm:p-7 space-y-4">
            <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#EDE6DC] space-y-2.5">
              <div className="flex items-center justify-between text-xs font-semibold text-[#1F1B18]">
                <span>Summary ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span className="text-[#C81E2B] text-sm font-bold">
                  Rs. {total.toLocaleString('en-US')}
                </span>
              </div>
              {hasBundleDiscount && (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] text-[11px] font-semibold">
                  <Sparkles className="w-3 h-3 text-[#D97706]" />
                  <span>15% OFF applied (−Rs. {discount.toLocaleString('en-US')})</span>
                </div>
              )}
              <ul className="max-h-28 overflow-y-auto space-y-1 text-xs text-[#645B54] pt-1">
                {items.map((item) => (
                  <li key={item.cartKey} className="flex justify-between gap-2">
                    <span className="min-w-0">
                      <span className="block truncate">
                        {item.quantity}× {item.name}{' '}
                        {item.optionLabel ? `(${item.optionLabel})` : ''}
                      </span>
                      {item.addons?.length > 0 && (
                        <span className="block text-[10.5px] text-[#7C4304] truncate">
                          {item.addons.join(' • ')}
                        </span>
                      )}
                      {item.notes && (
                        <span className="block text-[10px] italic text-[#8C6A3E] truncate">
                          Note: {item.notes}
                        </span>
                      )}
                    </span>
                    <span className="font-semibold text-[#1F1B18] shrink-0">
                      Rs. {(item.unitPrice * item.quantity).toLocaleString('en-US')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {error && (
              <div className="px-4 py-2.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-medium text-[#C81E2B]">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#1F1B18] mb-1.5">Full Name *</label>
              <div className="relative">
                <User className="w-4 h-4 text-[#9C9084] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ali Hassan"
                  className="w-full h-11 pl-10 pr-4 rounded-2xl bg-[#FAF6F0] border border-[#EDE6DC] text-sm text-[#1F1B18] focus:outline-none focus:border-[#C81E2B]/55 focus:ring-3 focus:ring-[#C81E2B]/10"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F1B18] mb-1.5">
                Phone Number *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#9C9084] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 0300 1234567"
                  className="w-full h-11 pl-10 pr-4 rounded-2xl bg-[#FAF6F0] border border-[#EDE6DC] text-sm text-[#1F1B18] focus:outline-none focus:border-[#C81E2B]/55 focus:ring-3 focus:ring-[#C81E2B]/10"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F1B18] mb-1.5">
                Delivery Address *
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-[#9C9084] absolute left-3.5 top-3.5" />
                <textarea
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House / Street, Area near Mehrabadi, Rawalpindi"
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#FAF6F0] border border-[#EDE6DC] text-sm text-[#1F1B18] focus:outline-none focus:border-[#C81E2B]/55 focus:ring-3 focus:ring-[#C81E2B]/10 resize-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F1B18] mb-1.5">
                Notes for the Kitchen (Optional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Extra spicy, ring bell twice"
                className="w-full h-10 px-4 rounded-2xl bg-[#FAF6F0] border border-[#EDE6DC] text-sm text-[#1F1B18] focus:outline-none focus:border-[#C81E2B]/55 focus:ring-3 focus:ring-[#C81E2B]/10"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F1B18] mb-1.5">
                Payment Method
              </label>
              <label className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FEF3C7]/45 border border-[#D97706]/35 cursor-pointer">
                <span className="flex items-center gap-2.5 text-sm font-semibold text-[#1F1B18]">
                  <Banknote className="w-5 h-5 text-[#D97706]" />
                  Cash on Delivery (COD)
                </span>
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="accent-[#C81E2B] w-4 h-4"
                />
              </label>
            </div>

            <div className="pt-2 space-y-2.5">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-full bg-[#DC1E28] hover:bg-[#B8161F] disabled:opacity-70 text-white font-bold text-sm shadow-[0_10px_25px_rgba(220,30,40,0.3)] active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>
                  {submitting
                    ? 'Placing Order...'
                    : `Confirm Order • Rs. ${total.toLocaleString('en-US')}`}
                </span>
              </button>

              <a
                href={buildWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-full bg-[#FAF6F0] hover:bg-[#E8F5EF] border border-[#EDE6DC] hover:border-[#1F6F54]/30 text-[#1F6F54] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order on WhatsApp ({STORE_INFO.phoneDisplay})</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
