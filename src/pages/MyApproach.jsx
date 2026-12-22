import { MessageCircle, Compass, Heart } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import CTASection from '@/components/sections/CTASection';

const approach = [
  { Icon: MessageCircle, title: 'Conversational and interactive', text: 'We talk through what you are experiencing and make room for your questions and perspective.' },
  { Icon: Compass, title: 'Reflective and practical', text: 'Some sessions may focus on deeper reflection; others may explore patterns, perspectives, or practical changes.' },
  { Icon: Heart, title: 'Shaped around you', text: 'I adapt the process to your concerns, pace, and needs. There is not one fixed approach that works for everyone.' },
];

export default function MyApproach() {
  return (
    <>
      <PageHero
        eyebrow="My approach"
        title="My Approach to Counselling"
        intro="I see counselling as a collaborative process. Rather than telling someone what they should do, I help them explore their experiences, understand their needs and discover what works for them."
      />

      <section className="container-well py-20 lg:py-28">
        <SectionHeading
          title="A space to understand yourself"
          intro="Counselling can be a place to recognise patterns, make more informed decisions, and build healthier relationships. You can talk openly, take your time, ask questions, and explore things that may be difficult to put into words."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {approach.map(({ Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 80}>
              <div className="flex h-full flex-col gap-4 rounded-4xl bg-cream-100 p-8 ring-1 ring-ink-900/[0.04]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-100 text-sage-700">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-h4">{title}</h2>
                <p className="text-sm leading-relaxed text-ink-700">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-sage-100 py-20 lg:py-28">
        <div className="container-narrow text-center">
          <Reveal>
            <p className="eyebrow">What I want you to experience</p>
            <h2 className="mt-4 text-h2 text-balance">A place where you can be yourself</h2>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-ink-700">
              I want counselling to feel like a space where you can be yourself without worrying about being judged or misunderstood. You don’t have to have everything figured out before coming to counselling. We can begin wherever you are.
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="If you have questions, you can ask"
        text="A free 15-minute introductory call is available to understand your requirements and explain the counselling process. It is not a therapy session."
      />
    </>
  );
}
