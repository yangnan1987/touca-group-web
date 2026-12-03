"use client";

import { useState } from "react";
import { heldProperties, modelHouses } from "../data/companyProfile";

function PropertyItems({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2 text-[#E5E5E5] leading-relaxed">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A065]/80" />
          <span className="min-w-0 break-words">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function PropertyBlock({
  label,
  items,
  titleId,
  heading: Heading,
  collapsible,
}: {
  label: string;
  items: readonly string[];
  titleId: string;
  heading: "h2" | "h4";
  collapsible: boolean;
}) {
  const [open, setOpen] = useState(false);
  const panelId = `${titleId}-panel`;

  return (
    <div>
      <div className={collapsible ? "flex items-end justify-between gap-3" : undefined}>
        <div className="min-w-0">
          <p className="text-xs tracking-[0.2em] text-[#C5A065] mb-3">{label}</p>
          <Heading
            id={titleId}
            className={`text-2xl md:text-3xl font-serif font-bold ${collapsible ? "" : "mb-6"}`}
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {label}
          </Heading>
        </div>
        {collapsible && (
          <button
            type="button"
            className="mb-0.5 inline-flex min-h-11 shrink-0 items-center text-sm tracking-wide text-[#C5A065] transition-colors hover:text-[#E6C27A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A065]"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? `${label}を閉じる` : `${label}を詳しく見る`}
            onClick={() => setOpen((current) => !current)}
          >
            {open ? "閉じる ▲" : "詳しく見る ▼"}
          </button>
        )}
      </div>
      {collapsible ? (
        <div id={panelId} hidden={!open} className={open ? "mt-6" : undefined}>
          <PropertyItems items={items} />
        </div>
      ) : (
        <PropertyItems items={items} />
      )}
    </div>
  );
}

export function HeldPropertyLists({
  headingLevel = "h2",
  collapsible = false,
}: {
  headingLevel?: "h2" | "h4";
  collapsible?: boolean;
}) {
  const Heading = headingLevel;

  return (
    <>
      <section className="border-t border-[#C5A065]/15 pt-12" aria-labelledby="held-properties-title">
        <PropertyBlock
          label="保有物件"
          items={heldProperties}
          titleId="held-properties-title"
          heading={Heading}
          collapsible={collapsible}
        />
      </section>
      <section className="border-t border-[#C5A065]/15 pt-12" aria-labelledby="model-houses-title">
        <PropertyBlock
          label="モデルハウス"
          items={modelHouses}
          titleId="model-houses-title"
          heading={Heading}
          collapsible={collapsible}
        />
      </section>
    </>
  );
}
