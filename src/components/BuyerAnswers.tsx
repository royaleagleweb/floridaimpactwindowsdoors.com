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
    <section className="py-16 bg-white border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-4">
        <span className="inline-block text-sm font-semibold text-palm-600 uppercase tracking-wider mb-3">
          Direct answers
        </span>
        <h2 className="text-3xl md:text-4xl font-bold font-display text-gray-900 mb-4">
          {heading}
        </h2>
        {intro ? (
          <p className="text-lg text-gray-600 leading-relaxed mb-10">{intro}</p>
        ) : null}
        <div className="space-y-8">
          {items.map((item) => (
            <div key={item.title}>
              <h3 className="text-xl font-bold font-display text-gray-900 mb-2">
                {item.title}
              </h3>
              <div className="text-gray-600 leading-relaxed">{item.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
