import Image from "next/image";

type ClientLogoAsset = {
  name: string;
  src: string;
  width: number;
  height: number;
  className: string;
};

type Testimonial = {
  logo: ClientLogoAsset;
  quote: string;
  person: string;
};

const LEAD_TESTIMONIAL: Testimonial = {
  logo: {
    name: "Down the Cove",
    src: "/client-logos/down-the-cove.png",
    width: 801,
    height: 439,
    className: "opacity-60 brightness-0",
  },
  quote:
    "We worked with Shreyan and his team on the full restructure, migration and redesign of Down The Cove, moving from our old WooCommerce website to a much more modern ecommerce setup. … The new site is a big improvement: cleaner, more professional and smoother across mobile and desktop.",
  person: "Behzad",
};

const SUPPORTING_TESTIMONIALS: Testimonial[] = [
  {
    logo: {
      name: "Ballarat Box Sports",
      src: "/client-logos/ballarat-box-sports.png",
      width: 575,
      height: 800,
      className: "opacity-80 grayscale invert",
    },
    quote:
      "They were really good with the work and delivered much before the deadline. It was nice working with them",
    person: "Jasman",
  },
  {
    logo: {
      name: "CompOps",
      src: "/client-logos/compops.png",
      width: 900,
      height: 756,
      className: "opacity-50 brightness-0 grayscale",
    },
    quote:
      "Quick to grasp what I'm building, sharp instincts on the details, and the kind of person who pushes back when something can be better instead of just shipping what I asked for.",
    person: "Brock Shelton",
  },
];

const OTHER_CLIENT_LOGOS: ClientLogoAsset[] = [
  {
    name: "Go Gym",
    src: "/client-logos/go-gym.svg",
    width: 724,
    height: 405,
    className: "opacity-45 brightness-0 grayscale",
  },
  {
    name: "2X Sales",
    src: "/client-logos/2x-sales.png",
    width: 664,
    height: 144,
    className: "opacity-45 brightness-0 grayscale",
  },
  {
    name: "Thomas Bewick",
    src: "/client-logos/thomas-bewick.webp",
    width: 128,
    height: 98,
    className: "opacity-65 brightness-0 grayscale",
  },
];

function TestimonialCard({
  testimonial,
  lead = false,
}: {
  testimonial: Testimonial;
  lead?: boolean;
}) {
  const { logo, quote, person } = testimonial;

  return (
    <figure
      className={`flex flex-col rounded-2xl bg-white text-left ring-1 ring-black/6 ${
        lead ? "gap-8 p-6 sm:p-9 md:row-span-2" : "gap-5 p-6"
      }`}
    >
      <Image
        src={logo.src}
        alt=""
        width={logo.width}
        height={logo.height}
        sizes="160px"
        className={`w-auto self-start object-contain ${lead ? "h-14" : "h-10"} ${logo.className}`}
      />
      <blockquote
        className={`text-pretty text-[#252525] ${
          lead
            ? "text-xl leading-snug font-medium tracking-[-0.03em] sm:text-2xl"
            : "text-base leading-relaxed tracking-[-0.02em]"
        }`}
      >
        <p>{quote}</p>
      </blockquote>
      <figcaption className="mt-auto">
        <span className="block text-sm font-medium text-black">{person}</span>
        <span className="mt-0.5 block text-sm text-[#6C6C6C]">{logo.name}</span>
      </figcaption>
    </figure>
  );
}

export default function TrustedBy() {
  return (
    <section
      aria-labelledby="trusted-by-heading"
      className="bg-[#F6F6F6] px-5 pt-4 pb-16 sm:pt-6 sm:pb-20"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center">
        <p className="font-mono text-lg font-medium text-[#6C6C6C] uppercase sm:text-xl">
          Testimonials
        </p>
        <h2
          id="trusted-by-heading"
          className="mt-2 max-w-xl text-center text-2xl leading-[1.1] font-medium tracking-[-0.04em] text-balance sm:text-3xl"
        >
          Trusted by people building with intent.
        </h2>

        <div className="mt-8 grid w-full gap-4 sm:mt-10 md:grid-cols-[1.5fr_1fr]">
          <TestimonialCard testimonial={LEAD_TESTIMONIAL} lead />
          {SUPPORTING_TESTIMONIALS.map((testimonial) => (
            <TestimonialCard
              key={testimonial.logo.name}
              testimonial={testimonial}
            />
          ))}
        </div>

        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {OTHER_CLIENT_LOGOS.map((logo) => (
            <li key={logo.name}>
              <Image
                src={logo.src}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
                sizes="160px"
                className={`h-10 w-auto object-contain ${logo.className}`}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
