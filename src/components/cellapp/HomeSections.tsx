import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

function Reveal({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={style}
      className={cn(
        "transition-all duration-700 ease-out",
        shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-accent-strong">
      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      {children}
    </p>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="font-display text-4xl text-accent-strong md:text-5xl">{value}</div>
      <div className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</div>
    </div>
  );
}

const SERVICES = [
  {
    title: "ERP Systems",
    description:
      "Automation and AI-fused systems for hospitality, education consultants, governments, engineering firms and agencies.",
  },
  {
    title: "Our Startups",
    description: "Solutions for governments — impact stories and the milestones ahead.",
  },
  {
    title: "Rakshya — CSR",
    description: "The most unique disaster-hack solution. Join the Rakshya community to contribute.",
  },
  {
    title: "Products & Services",
    description: "Choose from our products, or tell us what you're looking for.",
  },
];

const GLANCE = ["Digital Outreach", "eCommerce Solution", "Mentorship", "Business Acceleration Tools"];

const PARTNERS = ["UNDP", "Karkhana", "INSEC", "Samata Foundation"];

const TESTIMONIALS = [
  {
    name: "Kiran Timsina",
    role: "Co-Founder at Urban Girl",
    quote:
      "The best thing I've seen since the quarantine! The team built this and offered it for free to the government to use. They're not just another IT company, but one specialized in disaster management and digital governance.",
  },
  {
    name: "Pradip Pariyar",
    role: "Executive Chairperson, Samata Foundation",
    quote:
      "Samata was my only dream — to bring humanity together. The CellApp team helped me incorporate that dream with their stunning website and support.",
  },
  {
    name: "Sagun Basnet",
    role: "CEO, Hamro Hastakala",
    quote: "Thank you CellApp for an awesome website for Hamro Hastakala.",
  },
];

const POSTS = [
  "Let's Hack Corona Virus Impact!",
  "Nepal Flood Relief — 2020 | Collaborate to Impact",
  "Let's Congratulate These Entrepreneurs on Making It to the Forbes 30 Under 30 Asia List 2020",
  "1 Lakh Opportunities for a Better Nepal | Jobs, Investment, Partnership, Collaboration",
];

function AboutSection() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
      <Reveal>
        <p className="font-display text-3xl leading-snug tracking-tight text-foreground md:text-5xl">
          Cellapp is a Tech Innovation company. We develop and deliver accelerating technology to organizations and
          businesses.
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground md:text-lg">
          Our expert team has 13+ years of experience in the global information industry, and we're glad to cooperate
          with your organization.
        </p>
      </Reveal>
      <Reveal className="mt-14 flex flex-wrap items-center justify-center gap-x-14 gap-y-6">
        <Stat value="13+" label="Years of experience" />
        <Stat value="4" label="Focus areas" />
        <Stat value="Global" label="Industry reach" />
      </Reveal>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-6 py-24 text-center md:py-32">
        <Reveal>
          <Eyebrow>What we do</Eyebrow>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-foreground md:text-5xl">
            Four ways we build the future.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="h-full rounded-3xl border border-border bg-card/70 p-7 ring-soft backdrop-blur transition hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg">
                <h3 className="font-display text-xl text-foreground">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 flex flex-wrap justify-center gap-2">
          {GLANCE.map((g) => (
            <span
              key={g}
              className="rounded-full border border-border bg-background px-4 py-1.5 text-xs text-muted-foreground"
            >
              {g}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function PartnersSection() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20 text-center">
      <Reveal>
        <Eyebrow>Partnership for Innovation</Eyebrow>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {PARTNERS.map((p) => (
            <span key={p} className="font-display text-xl text-muted-foreground/80 md:text-2xl">
              {p}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section id="testimonials" className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <Reveal className="text-center">
          <Eyebrow>What they say about us</Eyebrow>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-foreground md:text-5xl">
            We love to hear from you.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} style={{ transitionDelay: `${i * 100}ms` }}>
              <figure className="flex h-full flex-col justify-between rounded-3xl border border-border bg-card/70 p-7 text-left ring-soft backdrop-blur">
                <div>
                  <span className="font-display text-3xl leading-none text-accent">&ldquo;</span>
                  <blockquote className="-mt-2 text-sm leading-relaxed text-foreground">{t.quote}</blockquote>
                </div>
                <figcaption className="mt-6 text-sm">
                  <div className="font-medium text-foreground">{t.name}</div>
                  <div className="text-muted-foreground">{t.role}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlogSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Latest from the blog</Eyebrow>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-foreground md:text-5xl">
            Notes from the team.
          </h2>
        </div>
        <Link
          to="/blog"
          className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-accent-strong hover:underline"
        >
          Visit the blog <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </Reveal>
      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {POSTS.map((title, i) => (
          <Reveal key={title} style={{ transitionDelay: `${i * 70}ms` }}>
            <Link
              to="/blog"
              className="group flex h-full flex-col justify-between gap-6 rounded-3xl border border-border bg-card/70 p-7 text-left ring-soft backdrop-blur transition hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg"
            >
              <h3 className="font-display text-lg leading-snug text-foreground">{title}</h3>
              <span className="inline-flex items-center gap-1 text-sm text-muted-foreground group-hover:text-accent-strong">
                Read more
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <span className="font-display text-xl text-foreground">CellApp</span>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">Thapathali, Kathmandu</p>
          </div>
          <div className="text-sm text-muted-foreground">
            <p>01-4102141 / 4102142</p>
            <p className="mt-1">Sun–Thu, 9 a.m.–6 p.m.</p>
            <p className="mt-1">
              <a href="mailto:business@cellapp.co" className="hover:text-accent-strong hover:underline">
                business@cellapp.co
              </a>
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <Link to="/" className="text-muted-foreground hover:text-foreground hover:underline">
              Home
            </Link>
            <Link to="/about" className="text-muted-foreground hover:text-foreground hover:underline">
              About our agency
            </Link>
            <a href="#testimonials" className="text-muted-foreground hover:text-foreground hover:underline">
              Testimonials
            </a>
            <Link to="/blog" className="text-muted-foreground hover:text-foreground hover:underline">
              Blog
            </Link>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
          Copyright © {new Date().getFullYear()} Cellapp.
        </div>
      </div>
    </footer>
  );
}

export function HomeSections() {
  return (
    <div className="relative bg-background">
      <AboutSection />
      <ServicesSection />
      <PartnersSection />
      <TestimonialsSection />
      <BlogSection />
      <SiteFooter />
    </div>
  );
}
