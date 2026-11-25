"use client";

import Link from "next/link";
import { useState, type ComponentType } from "react";

import { Reveal } from "@/components/reveal";
import {
  AutomationGlyph,
  BotGlyph,
  BrandGlyph,
  IllustrationGlyph,
  LogoGlyph,
  MobileGlyph,
  RevampGlyph,
  SeoGlyph,
  ShopGlyph,
  SystemGlyph,
  WebAppGlyph,
  WebsiteGlyph,
  type GlyphProps,
} from "./service-glyphs";

type Service = {
  label: string;
  Glyph: ComponentType<GlyphProps>;
  href?: string;
};

const SERVICES: Service[] = [
  { label: "Websites", Glyph: WebsiteGlyph },
  { label: "Internal Tools", Glyph: WebAppGlyph },
  { label: "Mobile Apps", Glyph: MobileGlyph },
  { label: "Brand Identity", Glyph: BrandGlyph },
  { label: "Logos", Glyph: LogoGlyph },
  { label: "Design Systems", Glyph: SystemGlyph },
  { label: "E-Commerce", Glyph: ShopGlyph },
  { label: "AI Automation", Glyph: AutomationGlyph },
  { label: "Chat Bots", Glyph: BotGlyph },
  { label: "Frontend Revamps", Glyph: RevampGlyph },
  { label: "SEO", Glyph: SeoGlyph },
  { label: "Illustrations", Glyph: IllustrationGlyph, href: "/illustrations" },
];

const TILE_CLASS =
  "group flex w-full flex-col items-center gap-3 rounded-2xl px-1 py-4 text-neutral-800 transition-colors duration-300 outline-none hover:text-[#FF4D00] focus-visible:text-[#FF4D00] focus-visible:ring-2 focus-visible:ring-[#FF6600]/40";

function ServiceTile({ label, Glyph, href }: Service) {
  const [active, setActive] = useState(false);
  const handlers = {
    onPointerEnter: () => setActive(true),
    onPointerLeave: () => setActive(false),
    onFocus: () => setActive(true),
    onBlur: () => setActive(false),
  };
  const body = (
    <>
      <Glyph active={active} />
      <span className="text-center text-sm leading-tight font-medium text-[#5A5A5A] transition-colors duration-300 group-hover:text-black group-focus-visible:text-black">
        {label}
      </span>
    </>
  );

  return href ? (
    <Link href={href} className={TILE_CLASS} {...handlers}>
      {body}
    </Link>
  ) : (
    <div className={TILE_CLASS} {...handlers}>
      {body}
    </div>
  );
}

/** Everything the studio takes on, as icons that morph on hover. */
export default function ServiceGrid() {
  return (
    <ul className="mt-8 flex w-full max-w-4xl flex-wrap justify-center gap-y-3">
      {SERVICES.map((service, idx) => (
        <li key={service.label} className="w-1/3 sm:w-1/4 md:w-1/6">
          <Reveal delay={Math.min(0.03 * idx, 0.2)}>
            <ServiceTile {...service} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
