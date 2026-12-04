import Link from "next/link";
import { FacebookIcon, GithubIcon, XIcon } from "@/components/SocialIcons";

const exploreLinks = [
  { href: "/events", label: "Upcoming Events" },
  { href: "/create-event", label: "Create an Event" },
  { href: "/manage-events", label: "Manage Your Events" },
  { href: "/joined-events", label: "Events You Joined" },
];

const socials = [
  { href: "https://x.com", label: "X", Icon: XIcon },
  { href: "https://facebook.com", label: "Facebook", Icon: FacebookIcon },
  { href: "https://github.com", label: "GitHub", Icon: GithubIcon },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-neutral text-neutral-content">
      <div className="h-1 bg-linear-to-r from-primary via-secondary to-accent" />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <p className="font-display text-3xl font-bold text-secondary">Shohay</p>
          <p className="mt-3 max-w-md text-neutral-content/70">
            Neighbours helping neighbours. Find a cleanup, a plantation drive or
            a donation event near you, join in, or organise one yourself.
          </p>
          <div className="mt-5 flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex size-10 items-center justify-center rounded-full bg-neutral-content/10 transition hover:bg-secondary hover:text-secondary-content"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm text-neutral-content/70">
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-secondary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">Get involved</h3>
          <p className="mt-4 text-sm text-neutral-content/70">
            Have an idea for your neighbourhood? Start an event and let others
            join you.
          </p>
          <Link href="/create-event" className="btn btn-secondary btn-sm mt-4">
            Start an event
          </Link>
        </div>
      </div>

      <div className="border-t border-neutral-content/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-sm text-neutral-content/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Shohay. All rights reserved.</p>
          <p>Made with care in Dhaka, Bangladesh</p>
        </div>
      </div>
    </footer>
  );
}