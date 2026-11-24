'use client';
import { usePathname } from "next/navigation";
import Image from "next/image";
import { FileUser, Github, Linkedin, Twitter } from "lucide-react";

export default function Footbar() {
  const pathname = usePathname();

  return (
    <div className={(pathname === "/" ? "" : "bg-background border-t-[1px] border-divider ") + " z-30 fixed bottom-0 left-0 w-full py-4 font-clean"}>
      {/* Footbar links */}
      <div className="flex gap-6 flex-wrap items-center justify-center text-xs">
        <a className="hover-grow text-foreground hover:text-textlight" href="https://www.linkedin.com/in/williamwu277/" target="_blank" aria-label="LinkedIn">
          <Linkedin />
        </a>
        <a className="hover-grow text-foreground hover:text-textlight" href="https://github.com/Williamwu277" target="_blank" aria-label="GitHub">
          <Github />
        </a>
        {/* CS Webring */}
        <div className="flex items-center gap-2">
          <a className="hover-grow text-foreground hover:text-textlight text-xl" href='https://cs.uwatering.com/#williamwu277.ca?nav=prev'>←</a>
          <a className="hover-grow" href='https://cs.uwatering.com/#williamwu277.ca' target='_blank'>
            <Image
              src='https://cs.uwatering.com/icon.white.svg'
              alt='CS Webring'
              width={32}
              height={32}
              unoptimized
              className="w-8 h-auto"
            />
          </a>
          <a className="hover-grow text-foreground hover:text-textlight text-xl" href='https://cs.uwatering.com/#williamwu277.ca?nav=next'>→</a>
        </div>
        <a className="hover-grow text-foreground hover:text-textlight" href="/ResumeWilliam.pdf" target="_blank" aria-label="Resume">
          <FileUser />
        </a>
        <a className="hover-grow text-foreground hover:text-textlight" href="https://x.com/cawwwie" target="_blank" aria-label="Twitter">
          <Twitter />
        </a>
      </div>
    </div>
  );
}
