import { messages } from "@/utils/utils";
import Image from "next/image";

export default function Message() {
  return (
    <section className="pt-16" id="message">
      {messages.map((msg, index) => (
        <div key={index} className="grid grid-cols-1 md:grid-cols-2">
          <div
            className={`w-full 
              order-1 
              ${msg.imageFirst ? "md:order-1" : "md:order-2"}
            `}
          >
            <Image
              className="w-full h-auto md:h-103 object-cover object-center"
              width={500}
              height={500}
              src={msg.imageSrc}
              alt={msg.alt}
            />
          </div>

          <div
            className={`bg-[#F5F5F5] h-80 md:h-120 flex flex-col items-center justify-center px-5 
              order-2 
              ${msg.imageFirst ? "md:order-2" : "md:order-1"}
            `}
          >
            <h5 className="text-gray-800 uppercase font-semibold text-xl">
              {msg.title}
            </h5>
            <p className="text-sm text-gray-700 leading-8 mt-5">{msg.text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
