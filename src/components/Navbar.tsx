"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { signOut, useSession } from "@/lib/auth-client";
import ThemeToggle from "@/components/ThemeToggle";

const privateLinks = [
  { href: "/create-event", label: "Create Event" },
  { href: "/manage-events", label: "Manage Events" },
  { href: "/joined-events", label: "Joined Events" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const user = session?.user;

  const eventsActive = pathname.startsWith("/events");

  // DaisyUI dropdowns stay open while focused, so drop focus after a choice.
  const closeDropdown = () =>
    (document.activeElement as HTMLElement | null)?.blur();

  async function handleLogout() {
    const { error } = await signOut();
    if (error) {
      toast.error("Could not log out. Please try again.");
      return;
    }
    toast.success("Logged out successfully");
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-base-300 bg-base-100/90 backdrop-blur">
      <div className="navbar mx-auto max-w-6xl px-2 sm:px-4">
        <div className="navbar-start">
          <div className="dropdown sm:hidden">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-square"
              aria-label="Open menu"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </div>
            <ul
              tabIndex={0}
              onClick={closeDropdown}
              className="menu dropdown-content z-10 mt-3 w-52 rounded-box bg-base-100 p-2 shadow"
            >
              <li>
                <Link href="/events" className={eventsActive ? "text-primary font-semibold" : ""}>
                  Upcoming Events
                </Link>
              </li>
            </ul>
          </div>

          <Link href="/" className="btn btn-ghost font-display text-2xl font-bold text-primary">
            Shohay
          </Link>
        </div>

        <div className="navbar-center hidden sm:flex">
          <Link
            href="/events"
            className={
              eventsActive
                ? "border-b-2 border-primary px-1 pb-1 font-semibold text-primary"
                : "border-b-2 border-transparent px-1 pb-1 font-medium text-base-content/70 hover:text-primary"
            }
          >
            Upcoming Events
          </Link>
        </div>

        <div className="navbar-end gap-1 sm:gap-2">
          <ThemeToggle />

          {isPending ? (
            <div className="skeleton h-9 w-24" />
          ) : user ? (
            <>
              <div className="dropdown dropdown-end">
                <div className="tooltip tooltip-bottom" data-tip={user.name}>
                  <div tabIndex={0} role="button" className="cursor-pointer">
                    {user.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={user.image}
                        alt={user.name}
                        className="size-10 rounded-full object-cover ring-2 ring-primary"
                      />
                    ) : (
                      <span className="flex size-10 items-center justify-center rounded-full bg-primary font-semibold text-primary-content">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                </div>
                <ul
                  tabIndex={0}
                  onClick={closeDropdown}
                  className="menu dropdown-content z-10 mt-3 w-52 rounded-box bg-base-100 p-2 shadow"
                >
                  {privateLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <button onClick={handleLogout} className="btn btn-outline btn-sm">
                Logout
              </button>
            </>
          ) : (
            <Link href="/login" className="btn btn-primary btn-sm sm:btn-md">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}