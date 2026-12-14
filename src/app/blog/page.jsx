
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

import blogData from '@/data/blog.json';
import Link from 'next/link';
import BlogList from '@/components/Section/BlogList';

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
                    link="Blog"
                    img="/images/header.webp"
                    title="Blog"
                    
                />

                <BlogList data={blogData}/>

                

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
