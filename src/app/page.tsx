'use client';
import { motion } from "framer-motion";
import { useContext } from "react";
import { PageContext } from "../ui/providers";
import frontPage1 from "../assets/frontPage1.jpg";
import frontPage2 from "../assets/frontPage2.jpg";
import frontPage3 from "../assets/frontPage3.jpg";
import frontPage4 from "../assets/frontPage4.jpg";
import Image, { StaticImageData } from "next/image";
import Signature from "../ui/signature";

export default function Home() {
  const words: Array<string> = ["WELCOME", "TO ", "MY ", "WORLD"];
  const images: StaticImageData[] = [frontPage1, frontPage2, frontPage3, frontPage4];
  const { toggleAnimation } = useContext(PageContext);

  return (
    <div>
      {/* page transition animation */}
      {toggleAnimation && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-50"
          aria-hidden="true"
          transition={{ duration: 3, ease: "easeInOut" }}
          initial={{ x: "100vw" }}
          animate={{ x: "-80vw" }}
        >
          <svg
            className="block h-full w-[180vw] max-w-none"
            viewBox="0 0 1000 600"
            preserveAspectRatio="none"
          >
            <path d="M300,0 
                  C350,50 400,150 350,200 
                  C300,250 350,300 400,350 
                  C450,400 400,450 350,500 
                  C300,550 350,600 400,600 
                  L1000,600 L1000,0 Z"
              fill="var(--background)" />
          </svg>
        </motion.div>
      )}
      <div className={"flex flex-col bg-frontpage w-full h-[100dvh] items-center place-content-center font-clean"}>
        <div className="flex flex-col gap-y-4 md:gap-y-8 w-full items-center">
          {/* Framed photographs */}
          <div
            className="grid grid-cols-2 md:grid-cols-[auto_auto_auto_auto] px-10 md:px-20 md:max-[860px]:px-8 my-2 md:mt-10 gap-x-3 gap-y-3 md:gap-x-5 md:gap-y-5 place-items-center w-fit md:h-[250px] "
          >
            {
              images.map((v, index) => {
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: (index + 1) * 0.5 }}
                    className="relative grid grid-cols-1 grid-rows-1 justify-center items-center w-[124px] h-[155px] md:w-[160px] md:h-[200px] lg:w-[200px] lg:h-[250px]"
                  >
                    {/* Extend the image to the SVG rect's centerline so it overlaps the frame. */}
                    <Image className="absolute left-[3.333333%] top-[2%] w-[93.333333%] h-[96%] object-cover" src={v} alt={"frontPage" + index} width={200} height={400} priority/>
                    {/* Porcelain picture frame */}
                    <svg className="relative col-start-1 row-start-1 w-full h-full" viewBox="0 0 300 500" preserveAspectRatio="none">

                      <rect x="10" y="10" width="280" height="480" fill="none" stroke="var(--textlight)" strokeWidth="3" vectorEffect="non-scaling-stroke" rx="0" />
                    </svg>
                  </motion.div>
                )
              })
            }
          </div>
          <div className="flex flex-col w-full justify-center items-center gap-y-3">
            {/* Welcome message */}
            <div
              className="flex flex-wrap w-fit h-full col-span-6 mx-12 gap-x-3 lg:gap-x-6 justify-center"
            >
              {
                words.map((word, index) => {
                  return (
                    <motion.h1
                      key={index}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: (index + 1) * 0.5 }}
                      className="text-textlight text-4xl lg:text-5xl font-title"
                    >
                      {word}
                    </motion.h1>
                  );
                })
              }
            </div>
            <Signature />
          </div>
        </div>
      </div>
    </div>
  );
}
