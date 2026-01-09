import Image from "next/image";

export default function Reason() {
  return (
    <section className="pt-10 pr-5 sm:pt-28 sm:pb-16">
      <div className="wrapper relative">
        <div
          className="absolute left-8 font-bold text-white px-6 py-2 bg-[#00A0EB] shadow-md sm:left-12 -top-7.5 z-10 text-2xl sm:text-[30px]  md:text-[30px] md:px-6 md:py-2"
          style={{
            borderRight: "0.6em solid rgba(0, 0, 0, 0.2)",
            borderBottom: "1em solid transparent",
            clipPath:
              "polygon(calc(100% - 0.6em) 0, 0 0, 0 100%, calc(50% - 8px) calc(100% - 16px), calc(100% - 0.6em) 100%, calc(100% - 0.6em) 30px, 100% 30px)",
          }}
        >
          01
        </div>

        <div className="bg-white border-[3px] border-[#1da1f2] overflow-hidden shadow-md ml-5 md:ml-5">
          <div className="bg-[#1da1f2] text-white sm:py-1.25 px-5 text-center text-sm tracking-[2px] font-medium">
            REASON
          </div>

          <div className="p-5 md:p-10">
            <h2 className="text-sm lg:text-3xl font-bold text-center mb-8 text-gray-800">
              歴史と実績
            </h2>

            <div className="flex flex-col lg:flex-row items-start gap-5">
              <div className="w-full lg:w-108 shrink-0">
                <Image
                  className="w-full h-auto object-cover object-center"
                  width={500}
                  height={500}
                  src="/assets/images/reason_img.png"
                  alt="reason"
                />
              </div>

              <div className="flex-1 text-xs lg:text-base leading-relaxed text-gray-700 pt-2 lg:pl-14">
                <p className="mb-4">
                  昭和10年に長浜市で創業して以来、水まわりなどの小さいリフォームから住宅・店舗の設計施工、公共建築物等の大規模な建築まで、滋賀県に住む皆様のために多くのサポートをして参りました。
                </p>
                <p>
                  長年地元のお客様と共に歩んできた歴史と実績は、何物にも代えがたいノブワークスの財産です。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
