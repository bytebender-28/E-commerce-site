import { useState } from 'react'

const Contact = () => {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="bg-stone-50 text-gray-800">
      <section className="bg-gray-700 px-6 py-16 text-amber-50 sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#FF8A70]">
            Customer care
          </p>
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
            We&apos;re here to help.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-gray-200 sm:text-lg">
            Need a hand with an order, a product, or a return? Send us a message
            and tell us what you need.
          </p>
        </div>
      </section>

      <section className="px-6 py-12 sm:px-10 sm:py-16 lg:px-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.8fr)] lg:gap-16">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 sm:p-9">
            <h2 className="text-2xl font-bold">Send us a message</h2>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              Fill in the form below and include any details that will help us
              understand your question.
            </p>

            {submitted ? (
              <div
                className="mt-8 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900"
                role="status"
              >
                <h3 className="font-semibold">Thanks for reaching out!</h3>
                <p className="mt-1 text-sm leading-6">
                  This demo form isn&apos;t connected to a support inbox yet, so
                  your message hasn&apos;t been sent.
                </p>
                <button
                  className="mt-4 text-sm font-semibold underline underline-offset-4 hover:text-emerald-700"
                  onClick={() => setSubmitted(false)}
                  type="button"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium" htmlFor="contact-name">
                      Your name
                    </label>
                    <input
                      autoComplete="name"
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#FF6F50] focus:ring-2 focus:ring-[#FF6F50]/20"
                      id="contact-name"
                      name="name"
                      placeholder="Jane Smith"
                      required
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium" htmlFor="contact-email">
                      Email address
                    </label>
                    <input
                      autoComplete="email"
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#FF6F50] focus:ring-2 focus:ring-[#FF6F50]/20"
                      id="contact-email"
                      name="email"
                      placeholder="you@example.com"
                      required
                      type="email"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium" htmlFor="contact-topic">
                    What can we help with?
                  </label>
                  <select
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#FF6F50] focus:ring-2 focus:ring-[#FF6F50]/20"
                    defaultValue=""
                    id="contact-topic"
                    name="topic"
                    required
                  >
                    <option disabled value="">Choose a topic</option>
                    <option value="order">An order</option>
                    <option value="product">A product question</option>
                    <option value="return">A return or exchange</option>
                    <option value="other">Something else</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium" htmlFor="contact-order">
                    Order number <span className="font-normal text-gray-500">(optional)</span>
                  </label>
                  <input
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#FF6F50] focus:ring-2 focus:ring-[#FF6F50]/20"
                    id="contact-order"
                    name="orderNumber"
                    placeholder="e.g. #12345"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium" htmlFor="contact-message">
                    Your message
                  </label>
                  <textarea
                    className="min-h-36 w-full resize-y rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#FF6F50] focus:ring-2 focus:ring-[#FF6F50]/20"
                    id="contact-message"
                    name="message"
                    placeholder="Tell us a little more about how we can help..."
                    required
                    rows="5"
                  />
                </div>

                <button
                  className="w-full rounded-lg bg-[#FF6F50] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#e85e42] focus:outline-none focus:ring-2 focus:ring-[#FF6F50] focus:ring-offset-2 sm:w-auto"
                  type="submit"
                >
                  Send message
                </button>
              </form>
            )}
          </div>

          <aside className="space-y-5 lg:pt-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#e85e42]">
                How we can help
              </p>
              <h2 className="mt-3 text-2xl font-bold">A little more detail goes a long way.</h2>
              <p className="mt-3 leading-7 text-gray-600">
                Add your order number for order-related questions, and let us
                know which item you&apos;re asking about for product support.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <div className="flex items-start gap-4">
                <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-orange-50 text-[#e85e42]">
                  <svg fill="none" height="22" viewBox="0 0 24 24" width="22">
                    <path d="M4 6.75A1.75 1.75 0 0 1 5.75 5h12.5A1.75 1.75 0 0 1 20 6.75v10.5A1.75 1.75 0 0 1 18.25 19H5.75A1.75 1.75 0 0 1 4 17.25V6.75Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
                    <path d="m5 7 7 5.5L19 7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-semibold">Order support</h3>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Questions about tracking, delivery, or an order? Choose
                    &ldquo;An order&rdquo; and include your order number.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <div className="flex items-start gap-4">
                <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-orange-50 text-[#e85e42]">
                  <svg fill="none" height="22" viewBox="0 0 24 24" width="22">
                    <path d="M12 21s7-4.35 7-11a7 7 0 1 0-14 0c0 6.65 7 11 7 11Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
                    <circle cx="12" cy="10" r="2.25" stroke="currentColor" strokeWidth="1.7" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-semibold">Returns &amp; exchanges</h3>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Tell us which item you&apos;d like help with and whether
                    you&apos;re looking for a return or an exchange.
                  </p>
                </div>
              </div>
            </div>

            <p className="rounded-xl bg-gray-100 p-5 text-sm leading-6 text-gray-600">
              Please avoid including payment details or other sensitive
              information in your message.
            </p>
          </aside>
        </div>
      </section>
    </main>
  )
}

export default Contact
