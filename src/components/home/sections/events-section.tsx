import Image from "next/image";

import { AnimatedSection } from "../shared/animated-section";
import { displayTitle, lede, section, sectionInner } from "../shared/section-styles";

// Order follows the Draft 3 grid: two tall photos on top, two short wide crops below.
const eventImages = [
    {
        src: "/images/showcase/event-barista.jpg",
        alt: "Two baristas pouring drinks at the Booch and Cold Brew taps at an event",
    },
    {
        src: "/images/showcase/event-feature.jpg",
        alt: "Guests seated around a table in a bright loft with draped fabric and flower arrangements",
    },
    {
        src: "/images/showcase/event-coffee.jpg",
        alt: "A guest holding a cold drink topped with cream foam and a dusting of spice",
    },
    {
        src: "/images/showcase/event-service.jpg",
        alt: "Pastries and cookies on a draped table in a sunlit loft with white beams and hanging fabric",
    },
];

export function EventsSection() {
    return (
        <AnimatedSection
            className={`${section} block pb-4! pt-16 sm:pb-6! sm:pt-18 lg:pb-8! lg:pt-24`}
            id="events"
            aria-labelledby="events-title"
        >
            <div
                className={`${sectionInner} grid items-center gap-2 sm:gap-4 lg:grid-cols-5 lg:gap-14`}
            >
                <div className="min-w-0 lg:col-span-2">
                    <h2 className={displayTitle} id="events-title">
                        Take drink <br className="hidden lg:block" />
                        planning off <br className="hidden lg:block" />
                        your plate.
                    </h2>
                    <p className={lede}>
                        From team gatherings and corporate events to community celebrations and
                        private parties, we make serving memorable drinks feel simple.
                    </p>
                </div>
                <div
                    className="-mx-5 grid grid-cols-2 grid-rows-[15rem_8rem] gap-3 bg-mist p-3 sm:mx-0 sm:grid-rows-[18rem_9rem] md:grid-rows-[20rem_10rem] lg:col-span-3 lg:h-144 lg:grid-rows-[minmax(0,2.55fr)_minmax(0,1fr)] lg:gap-4 lg:p-4"
                    aria-label="A selection of Lai catered events"
                >
                    {eventImages.map((image) => (
                        <figure className="relative m-0 min-h-0 overflow-hidden" key={image.src}>
                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                sizes="(max-width: 900px) 50vw, (max-width: 1180px) 45vw, 22vw"
                                className="object-cover"
                            />
                        </figure>
                    ))}
                </div>
            </div>
        </AnimatedSection>
    );
}
