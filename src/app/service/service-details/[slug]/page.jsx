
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
import Link from 'next/link';

const ServiceDetails = () => {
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
                    link="Our Service Details"
                    img="/images/header.webp"
                    title="Our Service Details"
                    desc="We analyze market trends, manage risks, and optimize your portfolio to maximize returns and achieve your financial goals."
                />

                <div className='content-detail-block lg:py-[100px] sm:py-16 py-10'>
                    <div className='container'>
                        <div className='flex max-xl:flex-col gap-y-8'>

                            <div className='xl:w-3/4'>
                                <div className='w-full xl:pr-[80px]'>
                                    <div className='heading3'>
                                        Lorem, ipsum.

                                    </div>

                                    <div className='bg-img mt-5 mb-5'>
                                        <Image width={5000} height={5000} className='w-full h-full rounded-xl ' src='/images/assessment.webp' />

                                    </div>

                                    <div className='body2 text-secondary mt-4'>
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit eligendi odit natus autem aperiam corrupti voluptatem possimus id in fuga. Accusantium dicta sed, doloribus temporibus repudiandae earum modi laborum ducimus dolorem eos harum aspernatur voluptas fugit ipsum in, quas repellat sit voluptate natus hic? Soluta mollitia obcaecati fugiat, veniam eos, quisquam perspiciatis qui facere unde sint autem pariatur reiciendis. Quam soluta perferendis aliquam possimus! Repellat expedita quia minima, ea dicta similique fugit a eos eum, quas, quidem placeat perferendis totam aut voluptatibus asperiores ratione numquam soluta odio excepturi velit provident! Dolor ipsam delectus quisquam sequi odit ea, quod aliquam ex.

                                    </div>

                                </div>

                            </div>

                            <div className='xl:w-1/4'>
                            <div className='more-infor rounded-xl py-8 px-8'>
                                <div className='heading5 border-0'>
                                    The best our services

                                </div>
                                <div className='body3 text-secondary mt-2'>
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, alias.

                                </div>

                                <div className='list-nav mt-4'>
                                    <Link className='nav-item rounded-lg flex-between p-12' href='/'>
                                    <div className='text-button text-secondary'>
                                        Payment solution

                                    </div>
                                    </Link>
                                    <Link className='nav-item rounded-lg flex-between p-12' href='/'>
                                    <div className='text-button text-secondary'>
                                        Payment solution

                                    </div>
                                    </Link>
                                    <Link className='nav-item rounded-lg flex-between p-12' href='/'>
                                    <div className='text-button text-secondary'>
                                        Payment solution

                                    </div>
                                    </Link>
                                    <Link className='nav-item rounded-lg flex-between p-12' href='/'>
                                    <div className='text-button text-secondary'>
                                        Payment solution

                                    </div>
                                    </Link>

                                </div>

                            </div>

                            <div className='ads-block rounded-lg md:mt-10 mt-6 relative'>
                                <div className='bg-img'>
                                    <Image width={5000} height={5000} src='/images/ads.webp'/>

                                </div>

                                <div className='text flex flex-col justify-between absolute left-0 top-0 w-full h-full p-8'>
                                    <div className='title'>
                                        <div className='heading5 text-white'>
                                            Let's Talk

                                        </div>
                                        <div className='body3 text-white mt-4'>
                                            If you have project contact us

                                        </div>

                                    </div>

                                    <div className='button-block md:mt-10 mt-6'>
                                        <Link className='button-main hover:bg-black hover:text-white inline-block bg-white text-button ' href='/contact'>
                                        Contact Us
                                        </Link>

                                    </div>



                                </div>

                            </div>

                            </div>


                        </div>

                    </div>

                </div>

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

export default ServiceDetails;
