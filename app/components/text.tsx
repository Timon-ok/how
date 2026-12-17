interface TextProps {
    className?: String,
    text?: String
}

export default function Text({className, text }: TextProps){
    return(
       <div className={`text-7xl font-bold text-white mt-20 ${className}`}>{text}</div> 
    );
}