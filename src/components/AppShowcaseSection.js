import React from 'react';
import { motion } from 'framer-motion';
import {
  Smartphone, Monitor, Tablet, Watch,
  MessageCircle, Video, Calendar, Bell,
  Users, Globe, Shield, Zap
} from 'lucide-react';
import { Reveal3D, TiltCard, ChapterHeading } from './motion-primitives';

const AppShowcaseSection = () => {
  const platforms = [
    {
      icon: Smartphone,
      name: 'Mobile Apps',
      description: 'Native iOS and Android applications with full feature parity',
      features: ['Push notifications', 'Offline sync', 'Biometric security', 'Location awareness']
    },
    {
      icon: Monitor,
      name: 'Desktop',
      description: 'Powerful desktop applications for Windows, macOS, and Linux',
      features: ['Multi-window support', 'Keyboard shortcuts', 'System integration', 'High productivity']
    },
    {
      icon: Globe,
      name: 'Web Platform',
      description: 'Full-featured web application accessible from any browser',
      features: ['No installation required', 'Cross-browser support', 'Real-time updates', 'Cloud synchronization']
    },
    {
      icon: Watch,
      name: 'Wearables',
      description: 'Smart watch integration for quick status updates and notifications',
      features: ['Quick replies', 'Status updates', 'Meeting alerts', 'Health integration']
    }
  ];

  const coreFeatures = [
    {
      icon: MessageCircle,
      title: 'Smart Messaging',
      description: 'Rich messaging with text, voice notes, files, and more. Disappearing messages, read receipts, and smart notifications keep you connected without overwhelming you.',
      benefits: ['Rich media support', 'Priority notifications', 'Read receipts', 'Disappearing messages'],
      phone: (
        <div className="flex flex-col justify-center h-full gap-2 px-2">
          {['Hey! 👋', 'Voice note 🎤 0:12', '📄 Project-brief.pdf'].map((m, i) => (
            <motion.div
              key={m}
              className={`rounded-2xl p-2 text-[10px] font-medium max-w-[85%] ${i % 2 === 0 ? 'bg-purple-600 text-white self-end rounded-br-sm' : 'bg-white border border-purple-100 text-ink-700 self-start rounded-bl-sm'}`}
              initial={{ opacity: 0, y: 14, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.35, type: 'spring', stiffness: 200 }}
            >
              {m}
            </motion.div>
          ))}
          <motion.div
            className="text-[9px] text-ink-400 self-start pl-1"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.6 }}
          >
            ✓✓ Read
          </motion.div>
        </div>
      )
    },
    {
      icon: Video,
      title: 'Seamless Video Calls',
      description: "Initiate video calls across work and personal contexts with intelligent scheduling that considers all participants' availability across their complete life schedules.",
      benefits: ['Cross-platform calling', 'Smart scheduling', 'Background blur', 'Recording capabilities'],
      phone: (
        <div className="flex flex-col items-center justify-center h-full gap-2 px-2">
          <motion.div
            className="w-full h-20 bg-gradient-to-br from-ink-800 to-ink-900 rounded-xl relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 160 }}
          >
            <motion.div
              className="absolute inset-0 flex items-center justify-center text-2xl"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              👥
            </motion.div>
            <motion.div
              className="absolute bottom-1.5 right-1.5 w-8 h-11 bg-purple-500 rounded-md border border-white/40"
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            ></motion.div>
          </motion.div>
          <motion.div
            className="flex gap-2"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9 }}
          >
            {['🎤', '📷', '🖥️', '📞'].map((b, i) => (
              <motion.div
                key={b}
                className="w-7 h-7 bg-white border border-purple-100 rounded-full flex items-center justify-center text-[11px]"
                whileHover={{ scale: 1.2, rotateY: 180 }}
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.2 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {b}
              </motion.div>
            ))}
          </motion.div>
        </div>
      )
    },
    {
      icon: Calendar,
      title: 'Unified Calendar',
      description: 'Merge work meetings, personal appointments, travel plans, and social events into one intelligent calendar that helps you balance all aspects of your life.',
      benefits: ['Multi-calendar sync', 'Travel time calculation', 'Conflict detection', 'Smart suggestions'],
      phone: (
        <div className="flex flex-col justify-center h-full gap-1.5 px-2">
          {[
            { t: '9:00', l: 'Team standup', c: 'bg-purple-600 text-white' },
            { t: '12:30', l: 'Lunch w/ Mia', c: 'bg-fuchsia-100 text-fuchsia-800' },
            { t: '15:00', l: '✈️ Flight check-in', c: 'bg-violet-100 text-violet-800' },
            { t: '19:00', l: 'Gym 🏋️', c: 'bg-purple-100 text-purple-800' },
          ].map((e, i) => (
            <motion.div
              key={e.l}
              className={`flex items-center gap-1.5 rounded-lg px-2 py-1.5 ${e.c}`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -18 : 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 + i * 0.25, duration: 0.45 }}
            >
              <span className="text-[9px] font-bold">{e.t}</span>
              <span className="text-[9px] font-medium">{e.l}</span>
            </motion.div>
          ))}
        </div>
      )
    },
    {
      icon: Bell,
      title: 'Smart Notifications',
      description: 'Receive notifications that adapt to your current context. Important work calls during personal time are handled differently than casual messages during focus hours.',
      benefits: ['Context-aware alerts', 'Do not disturb modes', 'Priority escalation', 'Custom rules'],
      phone: (
        <div className="flex flex-col justify-center h-full gap-2 px-2">
          {[
            { e: '🚨', t: 'Emergency: Mom', d: 'Breaks through DND', c: 'border-red-200 bg-red-50' },
            { e: '💬', t: 'Team chat (3)', d: 'Waits until 3 PM', c: 'border-purple-200 bg-purple-50' },
            { e: '☕', t: 'Mike nearby!', d: '200m at Starbucks', c: 'border-fuchsia-200 bg-fuchsia-50' },
          ].map((n, i) => (
            <motion.div
              key={n.t}
              className={`flex items-center gap-2 rounded-xl border p-2 ${n.c}`}
              initial={{ opacity: 0, y: -16, rotateX: -40 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.4, type: 'spring', stiffness: 180 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <span className="text-sm">{n.e}</span>
              <div>
                <div className="text-[9px] font-bold text-ink-900">{n.t}</div>
                <div className="text-[8px] text-ink-500">{n.d}</div>
              </div>
            </motion.div>
          ))}
        </div>
      )
    }
  ];

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="orb orb-violet w-[450px] h-[450px] top-1/3 -right-48 opacity-40"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <ChapterHeading
          chapter="Chapter 05 — Ecosystem"
          title="Complete Application Ecosystem"
          subtitle="Syncup works seamlessly across all your devices and platforms, ensuring your life coordination never misses a beat."
        />

        {/* Platform Support */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-14 sm:mb-20">
          {platforms.map((platform, index) => (
            <Reveal3D key={platform.name} delay={index * 0.12}>
              <TiltCard className="h-full">
                <div className="modern-card p-6 depth-shadow text-center group hover-lift h-full">
                  <div className="scene-3d mb-4">
                    <motion.div
                      className="w-16 h-16 bg-gradient-to-br from-purple-500 to-fuchsia-600 rounded-2xl flex items-center justify-center mx-auto depth-shadow"
                      animate={{ rotateY: [0, 360] }}
                      transition={{ duration: 12, repeat: Infinity, ease: 'linear', delay: index * 1.5 }}
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <platform.icon className="w-8 h-8 text-white" />
                    </motion.div>
                  </div>
                  <h3 className="text-lg font-semibold text-ink-900 mb-2 font-display">{platform.name}</h3>
                  <p className="text-ink-600 text-sm mb-4">{platform.description}</p>
                  <ul className="space-y-1">
                    {platform.features.map((feature, idx) => (
                      <li key={idx} className="text-xs text-ink-500 flex items-center justify-center">
                        <div className="w-1 h-1 bg-purple-500 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </Reveal3D>
          ))}
        </div>

        {/* Core Features Deep Dive */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-ink-900 mb-4 font-display">
              Powerful Features for Every Life Moment
            </h3>
            <p className="text-lg text-ink-600 max-w-2xl mx-auto">
              Discover how Syncup's advanced features adapt to your complete lifestyle, from professional meetings to personal adventures.
            </p>
          </div>

          <div className="space-y-12 sm:space-y-16">
            {coreFeatures.map((feature, index) => (
              <Reveal3D key={feature.title} delay={0.05}>
                <div className={`grid lg:grid-cols-2 gap-8 sm:gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                  <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                    <div className="flex items-center mb-6">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-fuchsia-600 rounded-xl flex items-center justify-center mr-4 depth-shadow">
                        <feature.icon className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="text-xl font-bold text-ink-900 font-display">{feature.title}</h4>
                    </div>
                    <p className="text-ink-600 mb-6 leading-relaxed">{feature.description}</p>
                    <div className="grid grid-cols-2 gap-3">
                      {feature.benefits.map((benefit, idx) => (
                        <motion.div
                          key={idx}
                          className="flex items-center text-sm text-ink-700"
                          initial={{ opacity: 0, x: -12 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + idx * 0.1 }}
                        >
                          <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                          {benefit}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                    <div className="scene-3d flex justify-center">
                      <motion.div
                        className="phone-frame w-[140px] h-[200px] sm:w-[170px] sm:h-[240px] relative"
                        initial={{ rotateY: -24, rotateX: 8, scale: 0.9 }}
                        whileInView={{ rotateY: [-24, 24, -24], rotateX: 8, scale: 1 }}
                        viewport={{ once: false, margin: '-60px' }}
                        transition={{
                          rotateY: { duration: 10, repeat: Infinity, ease: 'easeInOut', delay: index * 0.8 },
                          scale: { duration: 0.6 },
                        }}
                        style={{ transformStyle: 'preserve-3d' }}
                      >
                        <div className="phone-notch !h-3.5 !w-14 sm:!h-4 sm:!w-16"></div>
                        <div className="h-full bg-gradient-to-b from-purple-50 to-white pt-7 sm:pt-8 px-2 pb-2">
                          {feature.phone}
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </Reveal3D>
            ))}
          </div>
        </div>

        {/* Technical Specifications */}
        <Reveal3D>
          <div className="bg-gradient-to-br from-ink-900 to-ink-950 rounded-2xl p-6 sm:p-8 mb-12 sm:mb-16 depth-shadow-lg relative overflow-hidden">
            <div className="orb orb-purple w-[300px] h-[300px] -top-20 -right-20 opacity-30"></div>
            <div className="text-center mb-8 relative">
              <h3 className="text-2xl font-bold text-white mb-4 font-display">Built for Performance & Security</h3>
              <p className="text-purple-200">Enterprise-grade infrastructure supporting millions of life coordination moments daily</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 relative">
              {[
                { icon: Shield, grad: 'from-purple-500 to-fuchsia-600', title: 'Bank-Level Security', desc: 'End-to-end encryption, zero-knowledge architecture, and SOC 2 compliance ensure your personal and professional data stays private.' },
                { icon: Zap, grad: 'from-fuchsia-500 to-purple-700', title: 'Lightning Fast', desc: 'Sub-100ms response times globally with edge computing and intelligent caching for instant life coordination.' },
                { icon: Users, grad: 'from-violet-500 to-purple-800', title: 'Scalable Architecture', desc: 'From individual users to enterprise teams of 10,000+, Syncup scales seamlessly with your life and organization.' },
              ].map((s, i) => (
                <motion.div
                  key={s.title}
                  className="text-center"
                  initial={{ opacity: 0, y: 30, rotateX: -15 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <motion.div
                    className={`w-16 h-16 bg-gradient-to-br ${s.grad} rounded-2xl flex items-center justify-center mx-auto mb-4 depth-shadow`}
                    whileHover={{ rotateY: 180, scale: 1.1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <s.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h4 className="font-semibold text-white mb-2">{s.title}</h4>
                  <p className="text-sm text-purple-200">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal3D>

        {/* Call to Action */}
        <Reveal3D>
          <div className="bg-gradient-to-r from-purple-600 to-fuchsia-600 rounded-2xl p-6 sm:p-8 text-white depth-shadow-lg text-center">
            <h3 className="text-2xl font-bold mb-4 font-display">Ready to Experience Complete Life Synchronization?</h3>
            <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
              Join millions of users who have transformed how they coordinate their professional and personal lives with Syncup's intelligent platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="bg-white text-purple-700 px-8 py-3 rounded-full font-semibold"
                whileHover={{ scale: 1.05, rotateX: 8 }}
                whileTap={{ scale: 0.97 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                Start Free Trial
              </motion.button>
              <motion.button
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-semibold"
                whileHover={{ scale: 1.05, rotateX: 8 }}
                whileTap={{ scale: 0.97 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                Schedule Demo
              </motion.button>
            </div>
            <div className="mt-4 text-purple-200 text-sm">
              ✓ 14-day free trial  ✓ No credit card required  ✓ Full feature access  ✓ Cancel anytime
            </div>
          </div>
        </Reveal3D>
      </div>
    </section>
  );
};

export default AppShowcaseSection;