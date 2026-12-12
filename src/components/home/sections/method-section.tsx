import Image from "next/image";

import { AnimatedSection } from "../shared/animated-section";
import { displayTitle, lede, section, sectionInner } from "../shared/section-styles";

export function MethodSection() {
    return (
        <AnimatedSection className={section} id="method" aria-labelledby="method-title">
            <div
                className={`${sectionInner} grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16`}
            >
                <Image
                    className="order-2 h-auto w-full max-w-sm justify-self-center md:max-w-md lg:order-1 lg:max-w-lg"
                    src="/images/method-drinks-v2.png"
                    alt="Three Lai drinks: a matcha latte, an iced red refresher and a cream-topped cold brew"
                    width={600}
                    height={776}
                    sizes="(max-width: 900px) 90vw, 44vw"
                />
                <div className="min-w-0 lg:order-2">
                    <h2 className={`${displayTitle} max-w-4xl`} id="method-title">
                        Original flavours your guests will notice.
                    </h2>
                    <p className={lede}>
                        Every menu is built for the occasion, then each drink is handcrafted with
                        carefully chosen ingredients and made fresh for your guests.
                    </p>
                </div>
            </div>
        </AnimatedSection>
    );
}
