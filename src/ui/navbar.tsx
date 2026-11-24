'use client';
import Link from "next/link";
import { Power } from 'lucide-react';
import { PageContext } from "./providers";
import { useContext, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";


export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { toggleHandler, disableNav, toggleDisableNav } = useContext(PageContext);
  const sections = ["About", "Projects", "Timeline", "Blog"];

  useEffect(() => {
    if(pathname === "/"){
        const timeout = setTimeout(() => toggleDisableNav(false), 4000);
        return () => clearTimeout(timeout);
    }else{
        toggleDisableNav(false);
    }
  }, [pathname, toggleDisableNav]);

  return (
    <div className={`z-20 flex justify-center fixed top-0 left-0 w-full font-clean ${pathname === "/" ? "" : "bg-background border-b-[1px] border-divider"}`}>
      <div className={`hover-grow navbar-pill flex w-fit py-3 px-6 border-[1px] rounded-3xl my-5 gap-4 sm:gap-6 flex-wrap items-center justify-center text-sm
        ${disableNav ? " opacity-50 pointer-events-none " : ""}`
      }>
        <Link
          href="/"
          aria-label="Home"
          className="navbar-link rounded-full"
          onClick={() => {
            if (pathname !== "/") {
              toggleDisableNav(true);
              setTimeout(() => toggleDisableNav(false), 4000);
            }
          }}
        >
          <Power className="hover-grow" />
        </Link>
        {
          sections.map((v, index) => {
            return (
              <Link
                key={index}
                onClick={(e) => {
                  if (pathname === "/") {
                    e.preventDefault();
                    toggleHandler();
                    toggleDisableNav(true);
                    setTimeout(() => router.push(`/${v.toLowerCase()}`), 3000);
                    setTimeout(() => toggleDisableNav(false), 4000);
                  }
                }}
                aria-current={pathname.startsWith(`/${v.toLowerCase()}`) ? "page" : undefined}
                className={`hover-grow navbar-link rounded ${pathname.startsWith(`/${v.toLowerCase()}`) ? "underline underline-offset-4 decoration-current" : ""}`}
                href={`/${v.toLowerCase()}`}>{v}</Link>
            );
          })
        }
      </div>
    </div>
  );
}
