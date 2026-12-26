import Link from "next/link";
import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata = {
  ...pageMetadata({
    path: "/yerlisi-gibi-yukleyici/privacy",
    title: "Yerlisi Gibi Yukleyici privacy policy",
    description: "What Yerlisi Gibi Yukleyici reads from YouTube, where it is kept, and how to remove access.",
  }),
  robots: { index: false },
};

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link">
      {children}
    </a>
  );
}

const SECTIONS: { title: string; body: ReactNode }[] = [
  {
    title: "Who it is for",
    body: (
      <p>
        Yerlisi Gibi Yukleyici is a private tool. Mücahit Gürbüz runs it and is the only person who
        signs in. It works with one YouTube channel, Yerlisi Gibi.
      </p>
    ),
  },
  {
    title: "What it uses",
    body: (
      <p>
        The tool uses YouTube API Services. It reads the channel&apos;s name and handle, and the
        status of the videos it uploads. It sends video files, titles, descriptions, tags and
        thumbnails to YouTube, and changes a video from private to public.
      </p>
    ),
  },
  {
    title: "Where data is kept",
    body: (
      <p>
        The Google sign-in token (a refresh token) is stored on the owner&apos;s own computer or in a private cloud
        environment only the owner controls. There is no user database, no analytics and no
        advertising. This tool sets no cookies.
      </p>
    ),
  },
  {
    title: "Who sees it",
    body: (
      <p>
        Data from Google is never sold or used for advertising. Claude, an AI assistant by
        Anthropic, runs the tool for the owner. While it does an upload it works with the stored
        sign-in, the video files, and the channel details and video status described above. Nobody
        else receives the data.
      </p>
    ),
  },
  {
    title: "Google's rules",
    body: (
      <p>
        Use of information received from Google APIs follows the{" "}
        <External href="https://developers.google.com/terms/api-services-user-data-policy">
          Google API Services User Data Policy
        </External>
        , including the Limited Use requirements. The{" "}
        <External href="https://www.youtube.com/t/terms">YouTube Terms of Service</External> and the{" "}
        <External href="https://policies.google.com/privacy">Google Privacy Policy</External> also
        apply.
      </p>
    ),
  },
  {
    title: "Removing access",
    body: (
      <p>
        Access can be removed at any time in the{" "}
        <External href="https://myaccount.google.com/connections">Google account settings</External>.
        The stored token stops working, and the owner deletes it within 7 days. To ask about data or have it
        deleted, write to{" "}
        <a href={`mailto:${SITE_CONFIG.email}`} className="link">
          {SITE_CONFIG.email}
        </a>
        .
      </p>
    ),
  },
];

export default function UploaderPrivacyPage() {
  return (
    <section className="wrap pt-[clamp(28px,5vw,72px)] pb-[clamp(64px,9vw,120px)]">
      <h1 className="statement">Privacy policy</h1>
      <p className="lede mt-5">
        For{" "}
        <Link href="/yerlisi-gibi-yukleyici" className="link text-ink">
          Yerlisi Gibi Yukleyici
        </Link>
        . Last updated 26 December 2026.
      </p>
      <div className="mt-12 max-w-[62ch] space-y-9">
        {SECTIONS.map(({ title, body }) => (
          <div key={title}>
            <h2 className="item-title">{title}</h2>
            <div className="mt-2">{body}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
