"use client";
import { useRef } from "react";
import { useScroll } from "framer-motion";
import LeftSide from "@/components/Homepage/LeftSide";
import RightSideSection from "@/components/Homepage/RightSide";

export default function Home() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["end end", "start start"],
  });
  console.log("scrollYProgress", scrollYProgress);

  return (
    <div className="h-screen md:px-12 xl:px-32">
      <div className="relative grid grid-cols-1 lg:grid-cols-3 h-full pt-[64px]">
        <div className="relative w-full h-full col-span-1 px-4">
          <LeftSide />
        </div>
        <div className="w-full col-span-2 px-4 lg:px-12 xl:px-32 h-full">
          <RightSideSection />
        </div>
      </div>
    </div>
  );
}
