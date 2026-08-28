import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { Reveal3D, ChapterHeading } from './motion-primitives';

const FAQSection = () => {
  const [faqs, setFaqs] = useState([
    {
      id: 1,
      question: 'How does SyncUp protect my privacy?',
      answer: 'SyncUp operates with strict privacy controls. You can set granular permissions for who can see your status and location. All data is encrypted end-to-end, and you have complete control over what you share.'
    },
    {
      id: 2,
      question: 'Can I use Syncup for business teams?',
      answer: 'Absolutely! Syncup is designed for both personal and professional use. Teams can create shared workspaces, set business hours, and coordinate more effectively while maintaining individual privacy preferences.'
    },
    {
      id: 3,
      question: 'How accurate are the status suggestions?',
      answer: 'Our AI learns from your patterns and integrates with your calendar to provide highly accurate status suggestions. The system gets smarter over time, achieving 95%+ accuracy for regular users.'
    },
    {
      id: 4,
      question: 'Is my data secure?',
      answer: 'Yes, security is our top priority. We use enterprise-grade encryption, biometric authentication, and follow strict data protection standards. Your data is never sold or shared with third parties.'
    },
    {
      id: 5,
      question: 'How does real-time status work?',
      answer: 'Simply set your status (driving, meeting, free, etc.) and your friends see it instantly. They know when to reach you and when to wait. You can also auto-detect activities like driving for added safety.'
    }
  ]);

  const toggleFaq = (id) => {
    setFaqs(prev => prev.map(faq =>
      faq.id === id ? { ...faq, isOpen: !faq.isOpen } : faq
    ));
  };

  return (
    <section id="faq" className="section-padding bg-gradient-to-b from-purple-50/70 to-white relative overflow-hidden">
      <div className="orb orb-fuchsia w-[350px] h-[350px] bottom-0 -left-32 opacity-40"></div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <ChapterHeading
          chapter="Chapter 06 — Answers"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about Syncup"
        />

        <div className="space-y-6">
          {faqs.map((faq, idx) => (
            <Reveal3D key={faq.id} delay={idx * 0.08}>
              <motion.div
                className="bg-white rounded-2xl depth-shadow border border-purple-100 overflow-hidden"
                whileHover={{ rotateX: 2, scale: 1.01 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between text-left p-4 sm:p-6 gap-3"
                >
                  <h3 className="text-base sm:text-lg font-semibold text-ink-900">{faq.question}</h3>
                  <motion.div
                    className="ml-4 flex-shrink-0 w-8 h-8 bg-purple-50 rounded-full flex items-center justify-center"
                    animate={{ rotate: faq.isOpen ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 260 }}
                  >
                    {faq.isOpen ? (
                      <ChevronUp className="w-5 h-5 text-purple-600" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-purple-600" />
                    )}
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {faq.isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                    >
                      <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-sm sm:text-base text-ink-600 leading-relaxed border-t border-purple-50 pt-3 sm:pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </Reveal3D>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;