import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";

export const metadata = {
  ...pageMetadata({
    path: "/yerlisi-gibi-yukleyici",
    title: "Yerlisi Gibi Yukleyici",
    description: "A private tool that uploads our own videos to our own YouTube channel, Yerlisi Gibi.",
  }),
  robots: { index: false },
};

export default function UploaderPage() {
  return (
    <section className="wrap pt-[clamp(28px,5vw,72px)] pb-[clamp(64px,9vw,120px)]">
      <h1 className="statement">Yerlisi Gibi Yukleyici</h1>
      <p className="lede mt-5">
        A private tool that uploads our own videos to our own YouTube channel,{" "}
        <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer" className="link text-ink">
          Yerlisi Gibi
        </a>
        .
      </p>
      <div className="mt-10 max-w-[62ch] space-y-5">
        <p>
          The name means &ldquo;Yerlisi Gibi uploader&rdquo; in Turkish. The tool sends a finished
          video to YouTube with its title, description and thumbnail, then makes it public after a
          check.
        </p>
        <p>
          It is not a public product. I am the only person who signs in, and it only works with the
          Yerlisi Gibi channel. It asks Google for permission to manage that channel because
          uploading, setting a thumbnail and publishing need it.
        </p>
        <p>
          Read the{" "}
          <Link href="/yerlisi-gibi-yukleyici/privacy" className="link">
            privacy policy
          </Link>{" "}
          or write to{" "}
          <a href={`mailto:${SITE_CONFIG.email}`} className="link">
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
