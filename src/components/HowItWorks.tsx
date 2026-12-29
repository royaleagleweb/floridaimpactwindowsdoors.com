import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Call Us",
    description:
      "Call (754) 600-4876 or fill out our online form. We'll discuss your needs and connect you with a licensed contractor in your area.",
  },
  {
    number: "02",
    title: "Free Estimate",
    description:
      "A licensed contractor visits your home, measures the openings, and provides a written estimate with product recommendations and a timeline. No pressure, no surprises.",
  },
  {
    number: "03",
    title: "Expert Installation",
    description:
      "A licensed contractor in your area handles the permits and installs your impact windows and doors.",
  },
  {
    number: "04",
    title: "Final Inspection",
    description:
      "The licensed contractor schedules the city or county inspection and walks the job with you when it is done.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="home-section bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-14 max-w-2xl">
          <h2 className="home-title text-4xl text-[#10242E] md:text-5xl">
            How a project moves
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-[#4D616B]">
            From your first call to the final inspection, we make protecting your home easy, transparent, and stress-free.
          </p>
        </div>

        <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((step) => (
            <li key={step.number} className="border-t border-[#E1D8C9] pt-6">
              <p className="font-display text-4xl italic text-[#A9553A]">{step.number}</p>
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#10242E]">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4D616B]">{step.description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <Link href="/get-estimate/" className="link-terra">
            Start with a free estimate
          </Link>
        </div>
      </div>
    </section>
  );
}
