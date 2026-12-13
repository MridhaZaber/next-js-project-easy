import Footer from '@/components/Footer/Footer';
import Menu from '@/components/Header/Menu/Menu';
import TopNav from '@/components/Header/TopNav/TopNav';
import Partner from '@/components/Partner/Partner';
import Breadcum from '@/components/Section/Breadcum';
import React from 'react';
import { Link } from 'next/link';
import AboutSection from '@/components/Section/AboutSection';
import Counter from '@/components/Section/Counter';
import  serviceData from '@/data/service.json';
import Service from '@/components/Service/Service';


const AboutPage = () => {
    return (
        <div className="overflow-x-hidden">

            {/* Header */}
            <header id="header">
                <TopNav />
                <Menu />
            </header>
            <main className='content'>
                <Breadcum link="About Us" img="/images/header.webp" title='About Us' desc='We analyze market trends, manage risks, and optimize your portfolio to maximize returns and achieve your financial goals.'/>
                <AboutSection/>
                <Counter classname='lg:pb-[50px] sm:pb-16 pb-10'/>
                <Service data={serviceData} className='pb-10'/>

            </main>

            <Partner className='lg:mt-[100px] sm:mt-16 mt-10' />
            <footer id='footer'>
                <Footer />

            </footer>


        </div>
    );
};

export default AboutPage;