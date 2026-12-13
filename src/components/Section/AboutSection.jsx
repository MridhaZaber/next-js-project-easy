import Image from 'next/image';
import React from 'react';

const AboutSection = () => {
    return (
        <div className='about-block lg:py-[100px] sm:py-16 py-10 bg-white'>
            <div className='container'>
                <div className='row flex max-lg:flex-col lg:items-center gap-y-6'>
                    <div className=' lg:w-1/2'>
                    <div className='bg-img w-full overflow-hidden rounded-3xl'>
                        <Image src='/images/assessment.webp' width={4000} height={4000} alt='' className='w-full h-full block'/>

                    </div>

                    </div>

                    <div className='lg:w-1/2 flex-col lg:pl-20'>
                    <div className='heading3'>
                        Financial Management

                    </div>
                    <div className='nav-infor mt-8'>
                        <div className='title text-secondary mt-4'>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos culpa veritatis minus maiores porro officiis maxime suscipit tenetur quod explicabo, veniam vel qui tempore minima voluptas eligendi aliquid recusandae cupiditate libero! Corporis accusantium eius dolor quidem illum est, magnam id blanditiis, et doloribus aperiam quis expedita consectetur tempora enim quibusdam.


                        </div>

                    </div>

                    <div className='button-block flex items-center gap-5 md:mt-10 mt-6 pb-2'>
                        <a href="#" className='button-main text-white bg-blue-800 hover-button-black text-button rounded-full'>Get Started</a>
                        <a href="#" className='button-main text-on-surface hover:bg-black hover:text-white hover:border-transport bg-white text-button rounded-full border-2 border-blue-800 flex items-center gap-2'>888-777-999</a>

                    </div>

                    </div>

                </div>

            </div>
            
        </div>
    );
};

export default AboutSection;