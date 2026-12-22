import { GraduationCap, Heart, Leaf, MessageCircle, Users } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import Button from '@/components/ui/Button';
import CTASection from '@/components/sections/CTASection';
import { site } from '@/data/site';

const values = [
  { Icon: Heart, title: 'Collaborative', text: 'I help you explore your experiences, understand your needs, and discover what works for you.' },
  { Icon: MessageCircle, title: 'Conversational and reflective', text: 'Sessions make room to talk openly, explore perspectives, and understand patterns.' },
  { Icon: Leaf, title: 'Adapted to you', text: 'I adapt the process to your concerns, pace, and needs; there is no single fixed approach for everyone.' },
  { Icon: Users, title: 'Without judgement', text: 'I want you to feel able to be yourself, ask questions, and take the time you need.' },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={`Meet ${site.name}`}
        intro="I’m a Psychologist, Counsellor and Career Counsellor. I offer a warm, collaborative space to understand yourself and work through different phases of life."
      />

      <section className="container-narrow py-20 lg:py-28">
        <Reveal>
          <div className="prose-well">
            <h2>About me</h2>
            <p>
              My journey into psychology wasn’t something I had completely figured out from the beginning. I chose the field without knowing exactly where it would lead me, but over time, it became one of the most meaningful parts of my life. Today, I genuinely love what I do and the opportunity it gives me to understand people and support them through different phases of life.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="bg-cream-100 py-20 lg:py-28">
        <div className="container-well">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="My belief about counselling"
                title="Understanding can be part of finding a way forward"
                intro="Counselling is not just about finding solutions to problems. It is also about understanding ourselves better, recognising our patterns, making more informed decisions and building healthier relationships."
              />
            </Reveal>
            <Reveal delay={100}>
              <div className="h-full rounded-5xl bg-sage-100 p-8 sm:p-10">
                <h2 className="text-h3">My approach</h2>
                <p className="mt-5 text-lg leading-relaxed text-ink-700">
                  I see counselling as a collaborative process. Rather than telling someone what they should do, I believe in helping them explore their experiences, understand their needs and discover what works for them.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-ink-700">
                  My approach is conversational, interactive, reflective and practical. I follow a client-centred approach, adapting the process according to the individual, their concerns, pace and needs. Some sessions may involve deeper reflection, while others may focus on understanding patterns, exploring perspectives or working towards practical changes. There isn’t one fixed approach that works for everyone.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="container-well py-20 lg:py-28">
        <SectionHeading
          eyebrow="What I want you to experience"
          title="A space where you can begin wherever you are"
          intro="You don’t have to have everything figured out before coming to counselling. We can begin wherever you are."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 70}>
              <div className="flex h-full flex-col gap-4 rounded-4xl bg-cream-100 p-7 ring-1 ring-ink-900/[0.04]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-100 text-sage-700">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-base font-medium text-ink-900">{title}</h3>
                <p className="text-sm leading-relaxed text-ink-700">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream-100 py-20 lg:py-28">
        <div className="container-well grid items-center gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <Reveal>
            <div className="flex h-full min-h-64 flex-col items-center justify-center rounded-5xl bg-sage-100 p-8 text-center">
              <GraduationCap className="h-10 w-10 text-sage-700" aria-hidden="true" />
              <p className="mt-5 font-serif text-4xl text-sage-700">2+</p>
              <p className="mt-2 text-sm uppercase tracking-wider text-ink-700">Years of counselling and psychological support experience</p>
            </div>
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Training and qualifications"
              title="My professional background"
              intro="I am a Psychologist, Counsellor and Career Counsellor."
            />
            <ul className="mt-8 flex flex-col gap-3">
              {[
                'MSc Counselling & Family Therapy',
                'MA Clinical Psychology',
                'Certified CBT & REBT Practitioner',
                'Certified Career Counsellor',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-ink-700">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sage-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTASection
        title="We can begin wherever you are"
        text="A free 15-minute introductory call is available to understand your requirements and explain the counselling process. It is not a therapy session."
      />
    </>
  );
}
