import React, { useState } from 'react';

export default function Support() {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    { question: "How do I secure my wallet?", answer: "Use hardware wallets for large amounts, enable 2FA, and never share your seed phrase." },
    { question: "What are the trading fees?", answer: "Our platform charges a flat 0.1% fee per trade, which can be reduced by holding our native token." },
    { question: "How to deposit fiat?", answer: "Navigate to the Wallet section, click 'Deposit', and choose 'Bank Transfer' or 'Credit Card'." },
    { question: "Is my personal data safe?", answer: "We use bank-level AES-256 encryption. Your data is never sold to third parties." }
  ];

  return (
    <div className="flex-1 overflow-x-hidden overflow-y-auto bg-surface-container relative pb-24 lg:pb-12 mt-15">
      <div className="max-w-5xl mx-auto p-4 lg:p-8 space-y-8">
        <header className="mb-8 text-center sm:text-left">
          <h1 className="text-3xl font-bold tracking-tighter text-on-surface">Help & Support</h1>
          <p className="text-on-surface-variant font-medium mt-2">Get answers or reach out to our team.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Contact Cards */}
          <div className="space-y-4 lg:col-span-1">
            <div className="bg-surface-container-low border border-outline-variant/10 p-6 rounded-2xl shadow-lg flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-4xl text-primary mb-4">chat_bubble</span>
              <h3 className="font-bold text-lg text-on-surface mb-2">Live Chat</h3>
              <p className="text-sm text-on-surface-variant mb-6">Available 24/7 for urgent matters.</p>
              <button className="w-full py-3 bg-primary text-on-primary rounded-lg font-bold shadow-md hover:opacity-90 transition-opacity">
                Start Chat
              </button>
            </div>
            <div className="bg-surface-container-low border border-outline-variant/10 p-6 rounded-2xl shadow-lg flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-4xl text-secondary mb-4">mail</span>
              <h3 className="font-bold text-lg text-on-surface mb-2">Email Support</h3>
              <p className="text-sm text-on-surface-variant mb-6">Response within 24 hours.</p>
              <button className="w-full py-3 border border-outline-variant text-on-surface rounded-lg font-bold hover:bg-surface-container transition-colors">
                support@sovereign.xyz
              </button>
            </div>
          </div>

          {/* FAQs and Contact Form */}
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-surface-container-low border border-outline-variant/10 p-6 rounded-2xl shadow-lg">
              <h2 className="text-xl font-bold mb-6 text-on-surface flex items-center">
                <span className="material-symbols-outlined mr-3 text-tertiary">quiz</span>
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="border border-outline-variant/10 rounded-xl overflow-hidden bg-surface-container-high">
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full text-left p-4 flex justify-between items-center font-medium text-on-surface hover:bg-surface-container-highest transition-colors"
                    >
                      {faq.question}
                      <span className="material-symbols-outlined text-on-surface-variant">
                        {openFaq === idx ? 'expand_less' : 'expand_more'}
                      </span>
                    </button>
                    {openFaq === idx && (
                      <div className="p-4 pt-0 text-sm text-on-surface-variant leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-surface-container-low border border-outline-variant/10 p-6 rounded-2xl shadow-lg">
              <h2 className="text-xl font-bold mb-6 text-on-surface">Send us a message</h2>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant mb-1 uppercase tracking-wider">Name</label>
                    <input type="text" className="w-full bg-surface-container-high text-on-surface border border-outline-variant/20 rounded-lg px-4 py-3 focus:outline-none focus:border-primary" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant mb-1 uppercase tracking-wider">Email</label>
                    <input type="email" className="w-full bg-surface-container-high text-on-surface border border-outline-variant/20 rounded-lg px-4 py-3 focus:outline-none focus:border-primary" placeholder="your@email.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1 uppercase tracking-wider">Subject</label>
                  <input type="text" className="w-full bg-surface-container-high text-on-surface border border-outline-variant/20 rounded-lg px-4 py-3 focus:outline-none focus:border-primary" placeholder="How can we help?" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1 uppercase tracking-wider">Message</label>
                  <textarea rows="4" className="w-full bg-surface-container-high text-on-surface border border-outline-variant/20 rounded-lg px-4 py-3 focus:outline-none focus:border-primary resize-none" placeholder="Describe your issue..."></textarea>
                </div>
                <button type="submit" className="px-8 py-3 bg-primary text-on-primary rounded-lg font-bold shadow-md hover:opacity-90 transition-opacity">
                  Submit Request
                </button>
              </form>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
