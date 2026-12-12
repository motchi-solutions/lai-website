import type { CSSProperties } from "react";

import Image from "next/image";

import { AnimatedSection } from "../shared/animated-section";

// Draft 3 artwork is 959x359. The loop is a transparent background and each logo sits on top
// as its own crisp file, so the logos stay sharp on retina screens. Positions are percentages
// of that artwork, measured from the design, so the layout scales as one piece.
const logos = [
    {
        src: "/images/partners/jayu.webp",
        alt: "JAYU",
        width: 1500,
        height: 982,
        box: { left: 14.599, top: 42.897, width: 11.575 },
    },
    {
        src: "/images/partners/university-of-toronto.svg",
        alt: "University of Toronto",
        width: 429,
        height: 159,
        box: { left: 38.425, top: 40.39, width: 21.741 },
    },
    {
        src: "/images/partners/wework.svg",
        alt: "WeWork",
        width: 804,
        height: 161,
        box: { left: 71.741, top: 46.518, width: 23.67 },
    },
] as const;

export function PastClientsSection() {
    return (
        <AnimatedSection
            className="pt-2 pb-16 sm:pt-4 sm:pb-20 lg:pb-24"
            aria-labelledby="partners-title"
        >
            {/* Heading on the left, loop running off the right edge of the page.
                The page wrapper is max-w-7xl, so the artwork pulls itself out to the viewport edge. */}
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-10">
                <h2
                    className="px-5 text-3xl font-bold text-lai-blue sm:px-8 lg:shrink-0 lg:pr-0 lg:pl-12 lg:text-4xl"
                    id="partners-title"
                >
                    Our past clients
                </h2>
                <div className="relative -mr-[calc((100vw-100%)/2)] aspect-959/359 w-full max-w-3xl self-end lg:ml-auto lg:w-[min(62vw,60rem)] lg:max-w-none">
                    <Image
                        className="object-fill"
                        src="/images/partners/clients-loop.webp"
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 100vw, 62vw"
                    />
                    {logos.map(({ box, ...logo }, index) => (
                        <Image
                            key={logo.alt}
                            className="reveal-item absolute h-auto"
                            style={
                                {
                                    left: `${box.left}%`,
                                    top: `${box.top}%`,
                                    width: `${box.width}%`,
                                    "--reveal-index": index + 1,
                                } as CSSProperties
                            }
                            src={logo.src}
                            alt={logo.alt}
                            width={logo.width}
                            height={logo.height}
                            sizes="(max-width: 1024px) 40vw, 20vw"
                        />
                    ))}
                </div>
            </div>
        </AnimatedSection>
    );
}
