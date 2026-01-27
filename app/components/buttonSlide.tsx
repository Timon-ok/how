import { MoveRight } from "lucide-react";

export default function ButtonSlide(){
    return(
        <button className="flex items-center justify-center flex-row w-auto h-min rounded-[24px] md:rounded-[32px] bg-white">
            <div>Get Started</div>
            <MoveRight /> 
        </button>
    );
}