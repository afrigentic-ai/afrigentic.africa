import { useEffect, useState } from 'react'
import { ArrowRight, Phone } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { SplineScene } from '@/components/ui/splite'
import { Spotlight } from '@/components/ui/spotlight'
import { Card } from '@/components/ui/card'
import { CONTACT_PHONE } from '../../../config/contacts'

const Hero = () => {
  const navigate = useNavigate()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden p-0"
      style={{ background: 'none', padding: 0 }}
    >
      <Card className="w-full min-h-screen rounded-none border-0 relative overflow-hidden flex items-center" style={{ background: 'linear-gradient(160deg, #2D2018 0%, #1E1410 45%, #241810 100%)' }}>
        {/* Spotlight beam */}
        <Spotlight
          className="-top-40 left-0 md:left-60 md:-top-20"
          fill="#E8722A"
        />

        {/* Ambient glows */}
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-[#E8722A] opacity-[0.06] blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#2D2018] opacity-30 blur-[100px] pointer-events-none" />

        {/* Main flex layout */}
        <div
          className={`relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 py-20 flex flex-col md:flex-row items-center gap-10 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* ── LEFT: branding + copy + CTAs ── */}
          <div className="flex-1 flex flex-col justify-center space-y-8">

            {/* Headline */}
            <h1
              className="font-extrabold tracking-tight leading-[1.05]"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 4.5rem)', fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '-0.03em' }}
            >
              <span className="text-[#F5EDE8]">Building Africa's</span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-b from-[#F08C4A] via-[#E8722A] to-[#C4591E]">
                agent layer.
              </span>
            </h1>

            {/* Body copy */}
            <p
              className="text-[#A08070] leading-relaxed max-w-md"
              style={{ fontSize: '1.0625rem', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, lineHeight: '1.7' }}
            >
              Afrigentic builds AI agents for businesses across Africa. From
              WhatsApp bookkeepers to intelligent workflows — we turn manual
              operations into automated ones.
            </p>

            {/* Confidence hook */}
            <p
              className="text-[#5C4A3C] max-w-sm"
              style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.75rem', lineHeight: '1.6' }}
            >
              400,000 SMEs close in Kenya every year from poor bookkeeping.
              <span className="text-[#E8722A]"> We're fixing that.</span>
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`tel:${CONTACT_PHONE}`}
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold bg-[#E8722A] text-[#F5EDE8] shadow-[0_0_20px_rgba(232,114,42,0.3)] hover:bg-[#F08C4A] hover:shadow-[0_0_32px_rgba(232,114,42,0.5)] hover:scale-105 transition-all duration-300"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                <Phone className="w-4 h-4" />
                Book a Free Call
              </a>
              <button
                onClick={() => navigate('/case-studies')}
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold border border-[#E8722A]/30 text-[#A08070] hover:bg-[#E8722A]/8 hover:border-[#E8722A]/60 hover:text-[#F5EDE8] hover:scale-105 transition-all duration-300"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                See it in action
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* ── RIGHT: 3-D Spline scene ── */}
          <div className="flex-1 relative h-[420px] md:h-[560px] w-full overflow-hidden">
            {/* Glow ring behind the scene */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-72 h-72 rounded-full bg-[#E8722A] opacity-5 blur-[80px]" />
            </div>
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
            {/* Cover Spline watermark badge */}
            <div className="absolute bottom-0 right-0 w-36 h-10 pointer-events-none" style={{ background: 'linear-gradient(160deg, #2D2018 0%, #1E1410 45%, #241810 100%)' }} />
          </div>
        </div>
      </Card>
    </section>
  )
}

export default Hero
