
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Partner = () => {
    return (
        <div className="cta-block relative lg:h-[120px] h-[180px]">

            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    fill
                    className="object-cover"
                    src="/images/cta/bg-cta1.png"
                    alt="CTA Background"
                />
            </div>

            {/* Text and Button */}
            <div className="container relative z-10 flex items-center justify-between max-lg:flex-col max-lg:justify-center gap-6 h-full">

                <div className="heading5 max-lg:text-center text-white">
                    Looking for a first-class business consultant?
                </div>

                <Link
                    className="button-main rounded-full hover:bg-black hover:text-white bg-white text-button px-9 py-3"
                    href="/"
                >
                    Get A Contact
                </Link>

            </div>

        </div>
    );
};

export default Partner;