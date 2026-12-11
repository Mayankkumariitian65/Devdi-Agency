import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, X } from 'lucide-react';
import ServiceCard from '../ServiceCard/ServiceCard';
import { servicesData } from '../../data/services';
import { useMotionPreference } from '../../hooks/useMotionPreference';
import { TextReveal } from '../MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const [selectedService, setSelectedService] = useState(null);
  const { prefersReducedMotion } = useMotionPreference();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.service-panel', {
        y: 28,
        scale: 0.9,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const featuredServices = servicesData.slice(0, 2);
  const midServices = servicesData.slice(2, 5);
  const lowerServices = servicesData.slice(5, 7);
  const supportService = servicesData[7];

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative bg-[#09071A]/80 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <TextReveal>
          <div className="max-w-2xl">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.22em] text-[#35B8FF] sm:text-sm">
              OUR SERVICES
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-[1.12] text-white sm:text-4xl lg:text-[46px]">
              DESIGNED TO <span className="devdi-gradient-text">STAND OUT.</span>
            </h2>
            <p className="mt-3.5 text-base text-[#B9B5CC] sm:text-[17px]">
              Interactive web engineering, 3D craft, brand identity, and strategic growth built for
              modern businesses.
            </p>
          </div>
        </TextReveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {featuredServices.map((srv) => (
            <ServiceCard
              key={srv.id}
              service={srv}
              variant="featured"
              className="lg:col-span-6"
              onLearnMore={setSelectedService}
            />
          ))}

          {midServices.map((srv) => (
            <ServiceCard
              key={srv.id}
              service={srv}
              className="lg:col-span-4"
              onLearnMore={setSelectedService}
            />
          ))}

          {lowerServices.map((srv) => (
            <ServiceCard
              key={srv.id}
              service={srv}
              className="lg:col-span-3"
              onLearnMore={setSelectedService}
            />
          ))}

          {supportService && (
            <ServiceCard
              service={supportService}
              variant="featured"
              className="lg:col-span-6"
              onLearnMore={setSelectedService}
            />
          )}
        </div>
      </div>

      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-detail-heading"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050414]/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="devdi-glass relative w-full max-w-lg rounded-3xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              aria-label="Close service details"
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-[#B9B5CC] hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-[#35B8FF]">
              DEVdi CAPABILITY
            </p>
            <h3 id="service-detail-heading" className="mt-2 font-display text-2xl font-bold text-white">
              {selectedService.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#B9B5CC] sm:text-base">
              {selectedService.details}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#contact"
                onClick={() => setSelectedService(null)}
                className="devdi-gradient-bg inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold text-white"
              >
                <span>Discuss This Service</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
