"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

const counties = ["Miami-Dade", "Broward", "Palm Beach"] as const;
const projects = ["Impact Windows", "Sliding Doors", "Full Home"] as const;

export default function InstantEstimateBar() {
  const router = useRouter();
  const [county, setCounty] = useState("");
  const [project, setProject] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (county) params.set("county", county);
    if (project) params.set("project", project);
    const query = params.toString();
    router.push(query ? `/get-estimate/?${query}` : "/get-estimate/");
  }

  return (
    <form
      onSubmit={onSubmit}
      className="grid overflow-hidden border border-[#E1D8C9] bg-white lg:grid-cols-[minmax(16rem,1.1fr)_1fr_1fr_auto]"
    >
      <div className="bg-[#07384D] px-5 py-4 text-white lg:px-6 lg:py-5">
        <p className="font-display text-xl font-semibold">Instant estimate</p>
        <p className="mt-1 text-sm text-[#F4D9C8]">
          Free in-home visit · (754) 600-4876
        </p>
      </div>
      <label className="flex flex-col justify-center border-t border-[#E1D8C9] px-5 py-3 lg:border-l lg:border-t-0">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4D616B]">County</span>
        <select
          value={county}
          onChange={(e) => setCounty(e.target.value)}
          className="mt-1 min-h-11 bg-transparent text-[15px] text-[#10242E] outline-none"
          aria-label="County"
        >
          <option value="">Select county</option>
          {counties.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col justify-center border-t border-[#E1D8C9] px-5 py-3 lg:border-l lg:border-t-0">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4D616B]">Project type</span>
        <select
          value={project}
          onChange={(e) => setProject(e.target.value)}
          className="mt-1 min-h-11 bg-transparent text-[15px] text-[#10242E] outline-none"
          aria-label="Project type"
        >
          <option value="">Select project</option>
          {projects.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className="btn-terra min-h-14 w-full px-6 text-sm lg:min-h-full">
        Get Free Estimate →
      </button>
    </form>
  );
}
