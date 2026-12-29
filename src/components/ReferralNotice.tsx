import Link from "next/link";
import {
  DISCLOSURE_HEADING,
  DISCLOSURE_HREF,
  DISCLOSURE_SUMMARY,
  SHORT_DISCLOSURE,
} from "@/lib/disclosure";

export default function ReferralNotice({
  tone = "dark",
}: {
  tone?: "dark" | "light";
}) {
  const text = tone === "dark" ? "text-white/70" : "text-[#4D616B]";
  const link =
    tone === "dark"
      ? "text-[#F4D9C8] hover:text-white"
      : "text-[#A9553A] hover:text-[#8F4529]";

  return (
    <div className={`text-sm leading-relaxed ${text}`}>
      <p>{SHORT_DISCLOSURE}</p>
      <p className="mt-2">
        {DISCLOSURE_SUMMARY}{" "}
        <Link href={DISCLOSURE_HREF} className={`underline underline-offset-2 ${link}`}>
          {DISCLOSURE_HEADING}
        </Link>
        .
      </p>
    </div>
  );
}
