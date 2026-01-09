export default function SuccessStory() {
  return (
    <section
      id="story"
      className="
        my-10
        min-h-110
        bg-[url('/assets/images/bgSec04.jpg')]
        bg-cover bg-bottom bg-no-repeat
        flex items-center
      "
    >
      <div className="wrapper w-full grid grid-cols-1 md:grid-cols-2">
        <div className="w-full p-6 space-y-6">
          <h5 className="text-white text-center uppercase font-semibold text-2xl">
            Story
          </h5>
          <p className="text-white leading-10">
            科学的研究というのが近代私学の学問的方法による研究という意義であるならば、これは史学の学徒の間に老いては一般に行われていることであるから、今更こと新しくいうには及ばないはずである。
          </p>
        </div>

        <div className="w-full p-6 space-y-6">
          <h5 className="text-white text-center uppercase font-semibold text-2xl">
            Success
          </h5>
          <p className="text-white leading-10">
            ちかごろ世間で日本歴史の科学的研究ということがしきりに叫ばれている。科学的研究というのが近代私学の学問的方法による研究という意義であるならば、これは史学の学徒の間に老いては一般に行われていることであるから、今更こと新しくいうには及ばないはずである。
          </p>
        </div>
      </div>
    </section>
  );
}
