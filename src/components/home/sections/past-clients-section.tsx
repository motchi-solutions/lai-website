import Image from "next/image";

import { AnimatedSection } from "../shared/animated-section";

export function PastClientsSection() {
    return (
        <AnimatedSection
            className="pt-2 pb-16 sm:pt-4 sm:pb-20 lg:pb-24"
            aria-labelledby="partners-title"
        >
            {/* Draft 3: heading on the left, logo loop running off the right edge of the page.
                The page wrapper is max-w-7xl, so the image pulls itself out to the viewport edge. */}
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-10">
                <h2
                    className="px-5 text-3xl font-bold text-lai-blue sm:px-8 lg:shrink-0 lg:pr-0 lg:pl-12 lg:text-4xl"
                    id="partners-title"
                >
                    Our past clients
                </h2>
                <Image
                    className="-mr-[calc((100vw-100%)/2)] h-auto w-full max-w-3xl self-end lg:ml-auto lg:w-[min(62vw,60rem)] lg:max-w-none"
                    src="/images/partners/past-clients-loop.webp"
                    alt="Past clients: JAYU, University of Toronto and WeWork"
                    width={959}
                    height={359}
                    sizes="(max-width: 1024px) 100vw, 62vw"
                />
            </div>
        </AnimatedSection>
    );
}
