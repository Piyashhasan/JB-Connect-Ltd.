export default function Footer() {
  return (
    <footer
      id="profile"
      className="wrapper pt-10 md:pt-20 md:pb-10 px-5 sm:px-10 lg:px-20"
    >
      <div className="grid grid-cols-1 gap-y-16 md:gap-y-0 md:grid-cols-2">
        <div className="flex items-start justify-center text-xs lg:text-base md:justify-start gap-14">
          <ul className="space-y-5 text-right text-gray-600 font-semibold">
            <li>
              <span>社名</span>
            </li>
            <li>
              <span>代表取締役</span>
            </li>
            <li>
              <span>住所</span>
            </li>
            <li>
              <span>電話番号</span>
            </li>
            <li>
              <span>設立</span>
            </li>
            <li>
              <span>資本金</span>
            </li>
            <li>
              <span>主な取引先</span>
            </li>
          </ul>
          <ul className="space-y-5 text-gray-600 font-semibold">
            <li>
              <span>Sample Company</span>
            </li>
            <li>
              <span>見本太郎</span>
            </li>
            <li>
              <span>見本県見本市仮区見本町1-3-5</span>
            </li>
            <li>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <span>01234-567-8901</span>
              </a>
            </li>
            <li>
              <span>20XX年5月5日</span>
            </li>
            <li>
              <span>1,000,000円</span>
            </li>
            <li>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <span className="text-blue-500">
                  見本商事株式会社 <br /> 株式会社年中無休商事 <br />
                  株式会社仮称
                </span>
              </a>
            </li>
          </ul>
        </div>
        <div className="h-75 md:h-full">
          <iframe
            className="w-full h-full"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.680247431879!2d90.40613627410194!3d23.794398087088176!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c72ccca98a5b%3A0xbd7af4c50649c8e3!2sJB%20Connect%20Ltd.!5e0!3m2!1sen!2sbd!4v1767975811970!5m2!1sen!2sbd"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      <div className="pt-32 pb-20 xl:pt-52 xl:pb-18">
        <p className="text-center text-xs lg:text-base font-semibold text-gray-700 leading-7">
          Copyright(c) 20XX Sample Inc. All Rights Reserved. Design by{" "}
          <a href="#" className="text-blue-600">
            http://f-tpl.com
          </a>
        </p>
      </div>
    </footer>
  );
}
