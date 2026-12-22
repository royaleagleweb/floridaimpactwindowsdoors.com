import type { ReactNode } from "react";

export type BuyerAnswerItem = {
  title: string;
  body: ReactNode;
};

export default function BuyerAnswers({
  heading,
  intro,
  items,
}: {
  heading: string;
  intro?: ReactNode;
  items: BuyerAnswerItem[];
}) {
  return (
    <section className="border-b border-[#E1D8C9] bg-white py-16 md:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#A9553A]">
          Direct answers
        </p>
        <h2 className="home-title mb-4 text-3xl text-[#10242E] md:text-4xl">
          {heading}
        </h2>
        {intro ? (
          <div className="mb-10 text-lg leading-relaxed text-[#4D616B]">{intro}</div>
        ) : null}
        <div className="space-y-8">
          {items.map((item) => (
            <div key={item.title} className="border-t border-[#E1D8C9] pt-6">
              <h3 className="mb-2 font-display text-xl font-semibold text-[#10242E]">
                {item.title}
              </h3>
              <div className="leading-relaxed text-[#4D616B]">{item.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
