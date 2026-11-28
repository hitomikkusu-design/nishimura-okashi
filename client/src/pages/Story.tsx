import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Story() {
  return (
    <div className="min-h-screen flex flex-col bg-warm-cream">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-12 md:py-20 bg-white">
          <div className="container">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-6 text-warm-brown">
              西村のおんちゃんの物語
            </h1>
            <div className="section-divider" />
          </div>
        </section>

        {/* Story Content */}
        <section className="py-12 md:py-20 bg-white">
          <div className="container max-w-3xl">
            {/* Profile */}
            <div className="mb-12">
              <div className="bg-warm-beige rounded-lg p-8">
                <h2 className="text-2xl font-bold mb-4 text-warm-brown">
                  プロフィール
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  父が創業した西村甘泉堂を受け継ぎ、今も毎日店に立つ「西村のおんちゃん」。元コックとしてのキャリアを持ち、その経験と想いが、すべてのお菓子に詰まっています。
                </p>
              </div>
            </div>

            {/* Career Section */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-warm-brown">
                元コックから菓子職人へ
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  「西村のおんちゃん」は、もともとコックとしてのキャリアを持っていました。18歳で上京し、東京の「ホテル国際」で洋食の修行を積んだのが料理人としての始まりです。49歳のときには、六本木の「マイダイニング」で4人のコックを率いる立場にありました。その経験の中で、「食べる人の喜ぶ顔を見たい」という想いが強くなっていきました。
                </p>
                <p>
                  故郷・久礼の西村甘泉堂は、父が創業し、お菓子を作り続けてきたお店です。父が亡くなったのを機に、おんちゃんはいよいよ家業を継ぐ覚悟を決め、華やかな東京で築いてきた料理人としての立場を手放して、故郷・高知県中土佐町久礼の西村甘泉堂を受け継ぎました。
                </p>
                <p>
                  お菓子づくりは、母に一から教わりました。中でも難しかったのが、高知県ならではの「中菓子」と「浮粉まんじゅう」。作り方を習ってから自分のものにするまで、約15年かかったそうです。
                </p>
                <div className="bg-warm-beige rounded-lg px-6 py-4 text-sm">
                  <p className="font-bold text-warm-brown mb-1">中菓子</p>
                  <p>
                    高知県ならではの伝統菓子。中菓子は、今では高知県下で、当店を含め4軒しか作れる職人がいません。
                  </p>
                </div>
                <p>
                  コックとしての経験と、菓子職人としての想いが合わさることで、西村甘泉堂独特の「やさしく懐かしい、昔ながらのお菓子」が生まれました。
                </p>
              </div>
            </div>

            {/* Philosophy Section */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-warm-brown">
                「安心」へのこだわり
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  「安心して食べられるお菓子を作ること」それが、おんちゃんの人生のテーマです。
                </p>
                <p>
                  毎日、朝早くから店に立ち、一つひとつのお菓子を丁寧に作っています。素材選びから製造まで、すべてのプロセスに、おんちゃんの想いが詰まっています。
                </p>
                <p>
                  「食べる人の笑顔」それが、おんちゃんの最高の報酬です。
                </p>
              </div>
            </div>

            {/* 75 Years Section */}
            <div className="bg-warm-beige rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-6 text-warm-brown">
                75年の歴史
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  創業から75年。多くの世代に愛されてきた西村甘泉堂。その歴史の中で、おんちゃんの想いと技は、今も変わることなく、毎日のお菓子作りに込められています。
                </p>
                <p>
                  「昔ながらのお菓子」それは、単なる懐かしさではなく、父から受け継ぎ、おんちゃんが「食べる人の喜ぶ顔」を想いながら作り続けてきた、75年の想いの結晶なのです。
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
