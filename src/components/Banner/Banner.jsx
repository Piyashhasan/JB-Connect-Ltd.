import React from "react";

export default function Banner() {
  return (
    <section
      className="wrapper h-132
        bg-[url('/assets/images/mainImg.jpg')]
        bg-cover bg-center bg-no-repeat
        flex items-center justify-center
        text-center"
    >
      <div>
        <h2 className="font-pacifico text-white text-4xl sm:text-5xl px-4">
          Vestibulum mauris
        </h2>
        <p className="text-white mt-5">最新技術と自然との調和を目指す</p>
      </div>
    </section>
  );
}
