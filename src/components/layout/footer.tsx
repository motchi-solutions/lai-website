import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-ink p-8 text-center text-white">
            <p className="m-0">
                © {new Date().getFullYear()} Lai Project. Serving the Greater Toronto Area.
            </p>
            <p className="mt-2 text-sm text-white/75">
                <Link
                    className="underline decoration-white/50 underline-offset-4 transition hover:text-white"
                    href="/privacy-policy"
                >
                    Privacy policy
                </Link>
                <span aria-hidden="true"> · </span>
                Website by{" "}
                <a
                    className="underline decoration-white/50 underline-offset-4 transition hover:text-white"
                    href="https://www.motchi.ca/websites?utm_source=lai&utm_medium=referral&utm_campaign=client-footer"
                    target="_blank"
                    rel="noopener"
                >
                    Motchi Websites
                </a>
            </p>
        </footer>
    );
}
