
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
import * as Icon from '@phosphor-icons/react/dist/ssr';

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
                    link="Contact"
                    img="/images/header.webp"
                    title="Contact"
                    desc="We analyze market trends, manage risks, and optimize your portfolio to maximize returns and achieve your financial goals."
                />

                <div className='form-contact lg:py-[100px] sm:py-16 py-10'>
                    <div className='container flex items-center justify-center'>
                        <div className='xm:w-5/6 w-full flex max:lg:flex-col xl:items-center gap-y-8'>

                            <div className=' xl:w-2/5'>
                                <div className='infor bg-blue-500 rounded-xl p-10'>
                                    <div className='heading5 text-white'>Get it touch</div>
                                    <div className='body3 text-white mt-2'>
                                        We will get back to you soon

                                    </div>

                                    <div className='list-social flex flex-wrap items-center gap-3 md:mt-10 mt-6'>
                                        <a className='item rounded-full w-7 h-7 flex items-center justify-center bg-white' href='https://facebook.com'>
                                            <i className='icon-facebook text-black' target='blank'></i>
                                        </a>
                                        <a className='item rounded-full w-7 h-7 flex items-center justify-center bg-white' href='https://linkedin.com'>
                                            <i className='icon-in text-black' target='blank'></i>
                                        </a>
                                        <a className='item rounded-full w-7 h-7 flex items-center justify-center bg-white' href='https://twitter.com'>
                                            <i className='icon-twitter text-black' target='blank'></i>
                                        </a>
                                        <a className='item rounded-full w-7 h-7 flex items-center justify-center bg-white' href='https://youtube.com'>
                                            <i className='icon-youtube text-black' target='blank'></i>
                                        </a>

                                    </div>


                                    <div className='list-more-infor md:mt-10 mt-6'>
                                        <div className='item flex items-center gap-3'>
                                            <div className='flex items-center justify-center w-8 h-8 bg-white rounded-fu;; flex-shrik-0'>
                                                <Icon.Clock wight='bold' className='text-blue text-2xl' />

                                            </div>
                                            <div className='line-y'></div>
                                            <div className='text-button normal-case text-white'>8AM-6PM</div>

                                        </div>
                                        <div className='item flex items-center gap-3 mt-5'>
                                            <div className='flex items-center justify-center w-8 h-8 bg-white rounded-fu;; flex-shrik-0'>
                                                <Icon.Clock wight='bold' className='text-blue text-2xl' />

                                            </div>
                                            <div className='line-y'></div>
                                            <div className='text-button normal-case text-white'>8AM-6PM</div>

                                        </div>
                                        <div className='item flex items-center gap-3 mt-5'>
                                            <div className='flex items-center justify-center w-8 h-8 bg-white rounded-fu;; flex-shrik-0'>
                                                <Icon.Clock wight='bold' className='text-blue text-2xl' />

                                            </div>
                                            <div className='line-y'></div>
                                            <div className='text-button normal-case text-white'>8AM-6PM</div>

                                        </div>
                                        <div className='item flex items-center gap-3 mt-5'>
                                            <div className='flex items-center justify-center w-8 h-8 bg-white rounded-fu;; flex-shrik-0'>
                                                <Icon.Clock wight='bold' className='text-blue text-2xl' />

                                            </div>
                                            <div className='line-y'></div>
                                            <div className='text-button normal-case text-white'>8AM-6PM</div>

                                        </div>

                                    </div>





                                </div>

                            </div>
                            <div className='w-full xl:w-3/5 xl:pl-20'>
                                <form form-block flex flex-col justify-between gap-5 >
                                    <div className='heading'>
                                        <div className='heading5'> Request a message

                                        </div>
                                        <div className='body3 text-secondary mt-2'>
                                            We will back to your within 24 hours

                                        </div>

                                    </div>

                                    <div className='grid sm:grid-cols-2 gap-5'>
                                        <div className='w-full'>
                                            <input type="text" name='name' placeholder='Name' className='w-full bg-slate-100 text-secondary caption1 px-4 py-3 rounded-lg' />

                                        </div>
                                        <div className='w-full'>
                                            <input type="text" name='submit' placeholder='Subject' className='w-full bg-slate-100 text-secondary caption1 px-4 py-3 rounded-lg' />

                                        </div>

                                        <div className='col-span-2'>
                                            <input type="text" name='email' placeholder='Email' className='w-full bg-slate-100 text-secondary caption1 px-4 py-3 rounded-lg' />

                                        </div>
                                        <div className='col-span-2 w-full'>
                                            <textarea name="message" id="" rows={4} placeholder='Your message' className='w-full bg-slate-100 text-secondary caption1 px-4 py-3 rounded-lg'>

                                            </textarea>

                                        </div>
                                        <div className='button-block'>
                                            <button className='button-main hover:border-blue-800 bg-blue-500 text-white text-button rounded-full'>
                                                Send Message
                                                
                                            </button>

                                        </div>

                                    </div>

                                </form>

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

export default ServicePage;
