import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  KakigoriIcon,
  TokorotenIcon,
  BusshukanIcon,
  KoorimitsuIcon,
  NoshimochiIcon,
} from '@/components/ProductIllustrations';

const SEASON_MONTHS: Record<string, number[]> = {
  夏季限定: [6, 7, 8, 9],
  冬季限定: [11, 12, 1, 2, 3],
};

export default function Products() {
  const currentMonth = new Date().getMonth() + 1;
  const isAfterPriceChange = new Date() >= new Date(2026, 11, 1);

  const products = [
    {
      name: 'カステラまんじゅう',
      category: '白あんこ入り',
      description: 'カステラ生地でつくる、ふんわりとした素朴な味わいのまんじゅうです。',
      image: './images/product-castella-manju.jpg',
      price: '¥130',
    },
    {
      name: '浮粉まんじゅう',
      category: '白あんこ入り',
      description: '白あんこをたっぷり包んだ、もちもちの浮粉まんじゅう。',
      image: './images/product-fuko-manju.jpg',
      price: '¥130',
    },
    {
      name: '黒糖まんじゅう',
      category: '黒あんこ入り',
      description: '黒糖の風味豊かな生地で、黒あんこを包んだまんじゅうです。',
      image: './images/product-kokuto-manju.jpg',
      price: '¥130',
    },
    {
      name: 'らくがん',
      category: '黒あんこ入り',
      description: '黒あんこを包んだ、やさしい甘さのらくがんです。',
      image: './images/products-showcase-1.jpg',
      price: '¥130',
    },
    {
      name: 'いなかまんじゅう',
      category: '粒あんこ入り',
      description: '粒あんこをぎゅっと包んだ、昔ながらのいなかまんじゅう。',
      image: './images/product-inaka-manju.jpg',
      price: '¥130',
    },
    {
      name: 'シナモン',
      category: '白あんこ入り',
      description: 'シナモンの香りが広がる、白あんこ入りのまんじゅうです。',
      image: './images/product-shinamon.jpg',
      price: '¥130',
    },
    {
      name: '栗まんじゅう',
      category: '白あんこと栗入り',
      description: '白あんこと栗を包んだ、風味豊かなまんじゅうです。',
      image: './images/product-kuri-manju.jpg',
      price: '¥130',
    },
    {
      name: '中菓子',
      category: '高知の郷土菓子',
      description: '高知県ならではの伝統菓子。今では高知県下で、当店を含め4軒しか作れる職人がいない貴重なお菓子です。',
      image: './images/product-chugashi.jpg',
      price: '¥250',
    },
    {
      name: 'しょうが焼き',
      category: '焼き菓子',
      description: 'しょうがの風味がふんわり香る、素朴な焼き菓子です。',
      image: './images/product-shogayaki.jpg',
      price: '¥250',
    },
    {
      name: '堅パン',
      category: '焼き菓子',
      description: '昔ながらの製法でじっくり焼き上げた、素朴な堅パンです。',
      image: './images/product-katapan.jpg',
      price: '¥250',
    },
    {
      name: 'ケンピ',
      category: '小麦粉のケンピ',
      description: '昔ながらの小麦粉で作る、素朴な味わいのケンピ菓子です。',
      image: './images/product-kenpi.jpg',
      price: '¥250',
    },
    {
      name: 'かつおモナカ',
      category: 'つぶあん・こしあん・ゆずあん',
      description: '土佐かつおの形をしたモナカ。つぶあん・こしあん・ゆずあんの3種類からお選びいただけます。',
      image: './images/product-katsuo-monaka.jpg',
      price: '¥280',
    },
    {
      name: 'ドーナツ',
      category: 'プレーン・白あんこ・黒あんこ',
      description: '揚げたてのドーナツ・フライ。プレーン、白あんこ、黒あんこの3種類からお選びいただけます。',
      image: './images/product-donut.jpg',
      price: '¥130',
    },
    {
      name: '東山あん餅',
      category: '冬季限定',
      description: '高知の冬の味「東山（ひがしやま）」を練り込んだ、あん入りのお餅です。',
      image: './images/product-higashiyama-anmochi.jpg',
      price: '¥140',
    },
    {
      name: '東山のし餅',
      category: '冬季限定',
      description: '東山をたっぷり使った、1本もののし餅です。',
      image: './images/product-higashiyama-noshimochi.jpg',
      price: '¥800',
    },
    {
      name: 'あん餅（こしあん）',
      category: 'こしあん入り',
      description: 'なめらかなこしあんを包んだ、やわらかなお餅です。',
      image: './images/product-anmochi.jpg',
      price: isAfterPriceChange ? '¥140' : '¥120',
    },
    {
      name: '白のし餅',
      category: '冬季限定',
      description: 'つきたてをのばした、1本ものの白いのし餅です。',
      icon: NoshimochiIcon,
      price: '¥800',
    },
    {
      name: 'かき氷',
      category: '夏季限定',
      description: '夏季限定のかき氷。ひんやり冷たく、暑い日にぴったりです。',
      icon: KakigoriIcon,
      price: '―',
    },
    {
      name: 'ところ天',
      category: '夏季限定',
      description: '久礼名物、だしとショウガで食べるところ天。持ち帰りも店内でも。',
      icon: TokorotenIcon,
      price: '¥260〜',
    },
    {
      name: '仏手柑',
      category: '夏季限定',
      description: '珍しい仏手柑を1個から量り売り。',
      icon: BusshukanIcon,
      price: '¥30',
    },
    {
      name: '秘伝の氷みつ',
      category: '夏季限定',
      description: '数種類の味からお選びいただける、秘伝のかき氷みつです。',
      icon: KoorimitsuIcon,
      price: '¥780',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-warm-cream">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-12 md:py-20 bg-white">
          <div className="container">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-6 text-warm-brown">
              商品紹介
            </h1>
            <div className="section-divider" />
            <p className="text-center text-lg text-gray-700 max-w-2xl mx-auto">
              75年の歴史と想いが詰まった、おんちゃんの手づくりお菓子。
            </p>
            <div className="mt-8 max-w-2xl mx-auto border border-red-600 rounded-lg px-6 py-4 text-center">
              <p className="text-red-600 font-bold">価格改定のお知らせ</p>
              <p className="text-red-600 text-sm mt-2 leading-relaxed">
                物価高騰のため、2026年12月より各商品それぞれ20円値上げさせていただきます。
                <br className="hidden md:block" />
                何卒ご理解のほど、よろしくお願い申し上げます。
              </p>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-12 md:py-20 bg-warm-beige">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product, idx) => {
                const Icon = 'icon' in product ? product.icon : undefined;
                const seasonMonths = SEASON_MONTHS[product.category];
                const isLocked = seasonMonths !== undefined && !seasonMonths.includes(currentMonth);
                return (
                <div
                  key={idx}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="h-56 bg-warm-beige overflow-hidden">
                    {Icon ? (
                      <div className="w-full h-full flex items-center justify-center">
                        <Icon className="w-24 h-24" />
                      </div>
                    ) : (
                      <img
                        src={'image' in product ? product.image : undefined}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    )}
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold text-warm-accent mb-2 uppercase tracking-wide">
                      {product.category}
                    </p>
                    <h3 className="text-xl font-bold text-warm-brown mb-3">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                      {product.description}
                    </p>
                    {seasonMonths && (
                      <p className="text-red-600 text-xs font-bold mb-4">
                        ※{product.category}商品です。{isLocked && '現在の季節は販売しておりません。'}
                      </p>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold text-warm-brown">
                        {product.price}
                      </span>
                      <button
                        disabled={isLocked}
                        className={`px-4 py-2 text-sm rounded-lg transition-all duration-200 ${
                          isLocked
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'bg-warm-accent text-white hover:opacity-90'
                        }`}
                      >
                        {isLocked ? '販売休止中' : '詳細'}
                      </button>
                    </div>
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* About Products Section */}
        <section className="py-12 md:py-20 bg-white">
          <div className="container max-w-3xl">
            <h2 className="text-3xl font-bold mb-8 text-warm-brown">
              商品について
            </h2>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              <div>
                <h3 className="text-xl font-bold mb-3 text-warm-brown">
                  素材へのこだわり
                </h3>
                <p>
                  西村甘泉堂のすべてのお菓子は、厳選した素材を使って作られています。安心して食べられる、体に優しいお菓子を心がけています。
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-3 text-warm-brown">
                  手づくりへのこだわり
                </h3>
                <p>
                  すべてのお菓子が、おんちゃんの手で丁寧に作られています。機械に頼らず、昔ながらの製法を守りながら、毎日新しいお菓子を作り続けています。
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-3 text-warm-brown">
                  季節の商品
                </h3>
                <p>
                  季節ごとに、その季節ならではのお菓子をご用意しています。春は桜、夏は涼しさ、秋は紅葉、冬は雪。季節を感じるお菓子をぜひご賞味ください。
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-3 text-warm-brown">
                  ご注文・ご購入について
                </h3>
                <p>
                  店舗での直接販売の他、ご注文も承っております。詳しくはお問い合わせください。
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
