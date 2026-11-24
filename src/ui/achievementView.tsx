'use client';
import { useState } from "react";
import { ExternalLink } from "lucide-react";

export default function AchievementView( 
    { title, description, achieve, date, link } :
    { title: string, description: string, achieve: string, date: string, link: string } )
{   
    const [show, setShow] = useState(false);

    function showHandler(){
        setShow(!show);
    }
    
    return (
        <div onClick={showHandler} className="bg-surface hover:bg-hover transition-all duration-300 flex flex-col cursor-pointer justify-center max-w-xl w-full h-full rounded-lg px-3 font-clean">
            <div className="px-1 py-3 grid grid-cols-auto md:grid-cols-[auto_100px_75px] gap-x-2">
                <p className="text-sm text-textlight">{title}</p>
                <p className="text-sm text-foreground">{achieve}</p>
                <div className="flex md:justify-end w-full">
                    <p className="text-sm text-muted w-fit">{date}</p>
                </div>
            </div>
            <div className={`${show ? "max-h-40 opacity-100" : "max-h-0 opacity-0"} flex justify-between transition-all duration-1000 overflow-hidden`}>
                <p className="text-xs px-1 pb-3 h-full">{description}</p>
                <a className="hover-grow mr-2 -mt-[2px]" href={link} target="_blank"><ExternalLink /></a>
            </div>
        </div>
    );
}
