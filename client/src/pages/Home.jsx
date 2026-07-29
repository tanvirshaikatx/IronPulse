import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import Stats from "../components/Stats";
import FeaturedClasses from "../components/FeaturedClasses";
import LatestPosts from "../components/LatestPosts";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/Newsletter";

export default function Home() {
    return (
        <>

            {/* Hero */}

            <div
                className="hero min-h-screen"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1800')",
                }}
            >
                <div className="hero-overlay bg-black/70"></div>

                <div className="hero-content text-center text-white">

                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: .8 }}
                        className="max-w-4xl"
                    >

                        <div className="badge badge-primary badge-lg mb-5">
                            AI Powered Fitness Platform
                        </div>

                        <h1 className="text-6xl lg:text-8xl font-black">
                            Train Smarter
                            <br />
                            Live Stronger
                        </h1>

                        <p className="py-8 text-lg opacity-90">
                            Discover world-class trainers, premium fitness classes,
                            and a supportive community—all in one place.
                        </p>

                        <div className="flex justify-center gap-4 flex-wrap">

                            <Link
                                to="/classes"
                                className="btn btn-primary btn-lg"
                            >
                                Explore Classes
                            </Link>

                            <Link
                                to="/forum"
                                className="btn btn-outline btn-lg"
                            >
                                Join Community
                            </Link>

                        </div>

                    </motion.div>

                </div>
            </div>

            <Stats />

            <div className="container mx-auto px-4 space-y-24 py-20">

                <FeaturedClasses />

                <WhyChooseUs />

                <LatestPosts />
                <Stats />

                <FeaturedClasses />

                <WhyChooseUs />

                <LatestPosts />

                <Testimonials />

                <Newsletter />

            </div>

        </>
    );
}