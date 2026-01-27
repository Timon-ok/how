import { ChevronRight } from "lucide-react";

export default function ButtonSlide(){
    return(
        <button className="group flex items-center justify-center flex-row w-[140px] md:w-[180px] h-min rounded-[24px] md:rounded-[32px] gap-1 py-2 px-3 md:py-3 md:px-5 cursor-pointer bg-white overflow-hidden relative">
            <div className="font-semibold transition-transform duration-300 group-hover:-translate-x-3 whitespace-nowrap">Get Started</div>
            <ChevronRight className="w-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100 absolute right-3 md:right-5"/> 
        </button>
    );
}