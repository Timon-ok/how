import Image from "next/image";

interface CardProps {
  className?: string;
  img: string;
  title: string;
  subtitle?: string;
  text: string;
}

export default function Card({
  className,
  img,
  title,
  subtitle,
  text,
}: CardProps) {
  return (
    <main>
      <div
        className={`flex items-start flex-col mb-2 md:mb-10 break-inside-avoid bg-black border-[0.06rem] border-gray-800 w-45 md:w-80 h-min rounded-[24px] md:rounded-[32px] p-2.5 md:p-5 transition-all duration-300 hover:scale-102 cursor-pointer ${className}`}
      >
        <Image
          src={img}
          alt="image"
          width={300}
          height={200}
          className="w-full h-auto rounded-[14px] md:rounded-[12px]"
          quality={100}
          unoptimized
        />
        <div className="flex flex-col gap-1 pt-4 mb-4">
          <h1 className="text-xl md:text-3xl text-gray-200 font-semibold">
            {title}
          </h1>
          {subtitle && (
            <h2 className="text-lg md:text-2xl text-gray-200 font-semibold">
              {subtitle}
            </h2>
          )}
          <p className="text-xs md:text-base text-gray-300 font-medium">
            {text}
          </p>
        </div>
      </div>
    </main>
  );
}
