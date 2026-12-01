
import Menu from "@/components/Header/Menu/Menu";
import TopNav from "@/components/Header/TopNav/TopNav";
import Slider from "../components/Slider/Slider";
import Service from "@/components/Service/Service";
import serviceData from "@/data/service.json";
import PaymentGateway from "@/components/PaymentGateway/PaymentGateway";
import { Suspense } from "react";
import CaseStudy from "../components/CaseStudy/CaseStudy";
import PaymentGateWayTwo from "@/components/PaymentGatewayTwo/PaymentGateWayTwo";
import FormRequest from "@/components/FormRequest/FormRequest";
import Testimonial from "@/components/Testimonial/Testimonial";
import Blog from "@/components/Blog/Blog";
import blogData from "@/data/blog.json";

export default function Home() {
    return (
        <div className="overflow-x-hidden">

            {/* Header */}
            <header id="header">
                <TopNav />
                <Menu />
            </header>

            {/* Main Content */}
            <main className="content">

                <Suspense
                    fallback={
                        <div
                            className="slider-block min-h-[500px] bg-slate-200 animate-pulse"
                            aria-hidden="true"
                        />
                    }
                >
                    <Slider />
                </Suspense>

                <Service data={serviceData} />

                <PaymentGateway />

                <CaseStudy />

                <PaymentGateWayTwo />

                <FormRequest />
                <Suspense
                    fallback={
                        <div
                            className="slider-block min-h-[500px] bg-slate-200 animate-pulse"
                            aria-hidden="true"
                        />
                    }
                >
                   <Testimonial/>
                </Suspense>
                
                
                <Blog data={blogData} />
            

            </main>

        </div>
    );
}