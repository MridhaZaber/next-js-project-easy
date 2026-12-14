
import React from 'react';
import Image from 'next/image';

import Footer from '@/components/Footer/Footer';
import Menu from '@/components/Header/Menu/Menu';
import TopNav from '@/components/Header/TopNav/TopNav';
import Partner from '@/components/Partner/Partner';
import Breadcum from '@/components/Section/Breadcum';
import AboutSection from '@/components/Section/AboutSection';
import Counter from '@/components/Section/Counter';
import Service from '@/components/Service/Service';

import serviceData from '@/data/service.json';

const ServicePage = () => {
    return (
        <div className="overflow-x-hidden">

            {/* Header */}
            <header id="header">
                <TopNav />
                <Menu />
            </header>

            {/* Main Content */}
            <main className="content">

                {/* Breadcrumb */}
                <Breadcum
                    link="Service"
                    img="/images/header.webp"
                    title="Service"
                    desc="We analyze market trends, manage risks, and optimize your portfolio to maximize returns and achieve your financial goals."
                />

                {/* Service Introduction Section */}
                <div className="mt-[100px]">
                    <div className="container">
                        <div className="flex gap-8 max-lg:flex-col-reverse">

                            {/* Left Content */}
                            <div className="lg:w-1/2 flex flex-col justify-between gap-5 pr-10">
                                <div className="heading3">
                                    Lorem, ipsum dolor sit amet consectetur adipisicing.
                                    <div className="body2 text-secondary mt-6">
                                    Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                                    Debitis culpa tempora minus. Reprehenderit nesciunt ratione
                                    ipsum rem eligendi! Fugit repellat corporis totam, placeat
                                    quis animi, porro molestiae accusamus deleniti nulla
                                    perferendis voluptates eum sint! Suscipit molestiae est
                                    tempore ullam dolore doloribus nam quos cum incidunt
                                    placeat excepturi repellat, ad accusamus.
                                </div>
                                </div>

                                
                            </div>

                            {/* Right Image */}
                            <div className="lg:w-1/2">
                                <div className="bg-img w-full overflow-hidden rounded-xl">
                                    <Image
                                        width={5000}
                                        height={5000}
                                        className="w-full h-full block"
                                        src="/images/assessment.webp"
                                        alt="Service assessment"
                                    />
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Service List */}
                <Service
                    data={serviceData}
                    className="pb-10"
                />

            </main>

            {/* Partner Section */}
            <Partner className="lg:mt-[100px] sm:mt-16 mt-10" />

            {/* Footer */}
            <footer id="footer">
                <Footer />
            </footer>

        </div>
    );
};

export default ServicePage;
