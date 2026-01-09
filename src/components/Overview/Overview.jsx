import { overviewData } from "@/utils/utils";
import Image from "next/image";

export default function Overview() {
  return (
    <div className="wrapper py-16 px-4 md:px-8 lg:px-16" id="service">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {overviewData.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center space-y-6 text-center"
          >
            <h5 className="text-gray-800 uppercase font-semibold text-lg sm:text-xl">
              {item.title}
            </h5>
            <div className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 relative">
              <Image
                className="rounded-full object-cover"
                src={item.imgSrc}
                alt={item.title}
                fill
              />
            </div>
            <p className="text-sm text-left px-8 md:px-0 text-gray-500 leading-6 sm:leading-8">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
