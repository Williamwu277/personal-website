import { StaticImageData } from "next/image";
import blog1 from "../assets/blog1.jpg";

export const index: Array<{
    url: string,
    title: string,
    description: string,
    date: string,
    image: StaticImageData,
    blogImages: Record<string, StaticImageData>
}> = [
    {
        url: "blog1",
        title: "End of Year One Reflection",
        description: "Reflecting on my first year at Waterloo.",
        date: "16 Aug 2025",
        image: blog1,
        blogImages: {
            "/images/year-one.jpg": blog1
        }
    }
]
