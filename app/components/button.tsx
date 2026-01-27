import { ChevronRight } from "lucide-react";

export default function ButtonSlide(){
    return(
        <button className="group flex items-center justify-center flex-row w-auto h-min rounded-[24px] md:rounded-[32px] gap-1 py-2 px-3 md:py-3 md:px-5 cursor-pointer bg-white overflow-hidden">
            <div className="font-semibold">Get Started</div>
            <ChevronRight className="w-0 opacity-0 transition-all duration-300 group-hover:w-6 group-hover:opacity-100"/> 
        </button>
    );
}