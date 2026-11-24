'use client';
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image, { StaticImageData } from "next/image";

type BlogViewProps = {
  url: string,
  title: string,
  description: string,
  date: string,
  image: StaticImageData
}

export default function BlogView({ url, title, description, date, image }: BlogViewProps) {

  // need to disable hover to remove rendering bug where border still exists after navigation
  const [hover, setHover] = useState(true);
  const router = useRouter();

  return (
    <Link
      onClick={
        (e) => {
          e.preventDefault();
          setHover(false);
          router.push(`/blog/${url}`, { scroll: true });
        }
      }
      href={`/blog/${url}`}
      className={`group flex flex-col items-center bg-surface text-foreground hover:text-foreground border-divider border-[1px] w-full transform transition duration-300 ease-in-out ${hover ? 'hover:scale-105' : 'opacity-50'}`}
    >
      <Image 
        className="object-cover h-[10rem]"
        src={image}
        alt="Photo"
        width={600}
        height={200}
        loading="eager"
      />
      <div className="w-full border-t border-divider bg-surface group-hover:bg-hover transition-colors p-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="font-bold text-textlight text-sm">{title}</p>
          <p className="shrink-0 text-muted text-sm">{date}</p>
        </div>
        <p className="mt-1 text-foreground text-xs">{description}</p>
      </div>
    </Link>
  );
}
