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
  const text = tone === "dark" ? "text-gray-400" : "text-gray-600";
  const link =
    tone === "dark"
      ? "text-palm-400 hover:text-palm-300"
      : "text-palm-700 hover:text-palm-800";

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
