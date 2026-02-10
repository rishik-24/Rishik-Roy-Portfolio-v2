"use client";

import Aurora from "@/components/Aurora";
import HeroSec from "@/components/sections/HeroSec";
import { motion } from "motion/react";

const page = () => {
  return (
    <>
      <div className="relative h-screen flex flex-col space-y-24 items-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className=" inset-0 -z-10 fixed">
          <Aurora
            colorStops={["#024a70", "#468faf", "#00a8e8"]}
            blend={1.5}
            amplitude={0.5}
            speed={0.4}
          />
        </motion.div>
        <main className="w-[90%] md:w-[60%] lg:w-[35%] mx-auto">
          <HeroSec />
        </main>
      </div>
    </>
  );
};

export default page;
