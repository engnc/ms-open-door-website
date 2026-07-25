import type { Database } from "./types";

export const ADMIN_EMAIL = "admin@msopendoors.com";
export const ADMIN_PASSWORD = "admin123";

export function createSeed(): Database {
  const now = Date.now();
  const daysAgo = (n: number) => new Date(now - n * 86400000).toISOString();

  return {
    members: [
      {
        id: "m-admin",
        name: "MS Open Doors Yönetimi",
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        bio: "Platform yöneticisi.",
        role: "admin",
        status: "active",
        joinedAt: daysAgo(400),
      },
      {
        id: "m-1",
        name: "Elif Kaya",
        email: "elif@example.com",
        password: "demo1234",
        bio: "8 yıldır MS ile yaşıyorum. Yoga ve resim yapıyorum.",
        role: "member",
        status: "active",
        joinedAt: daysAgo(210),
      },
      {
        id: "m-2",
        name: "Deniz Aydın",
        email: "deniz@example.com",
        password: "demo1234",
        bio: "Nöroloji hemşiresi, gönüllü moderatör.",
        role: "member",
        status: "active",
        joinedAt: daysAgo(150),
      },
      {
        id: "m-3",
        name: "Selin Toprak",
        email: "selin@example.com",
        password: "demo1234",
        bio: "Yeni teşhis oldum, çok şey öğreniyorum.",
        role: "member",
        status: "active",
        joinedAt: daysAgo(12),
      },
    ],
    posts: [
      {
        id: "p-1",
        authorId: "m-1",
        content:
          "Bugün güneşli bir yürüyüş yaptım. Küçük adımlar bazen en büyük zaferler oluyor. Bu yolda yalnız olmadığımızı hatırlamak iyi geliyor. 🌿",
        image: null,
        createdAt: daysAgo(2),
        likes: ["m-2", "m-3", "m-admin"],
        comments: [
          {
            id: "c-1",
            authorId: "m-2",
            content: "Seninle gurur duyuyorum Elif! Her adım değerli.",
            createdAt: daysAgo(2),
          },
        ],
      },
      {
        id: "p-2",
        authorId: "m-3",
        content:
          "İki hafta önce teşhis aldım ve çok korkmuştum. Bu topluluğu bulduğum için minnettarım, kendimi artık daha az yalnız hissediyorum. Deneyimlerinizi okumak bana çok güç veriyor.",
        image: null,
        createdAt: daysAgo(1),
        likes: ["m-1"],
        comments: [
          {
            id: "c-2",
            authorId: "m-1",
            content:
              "Buraya hoş geldin Selin. Sorman gereken her şeyi sorabilirsin, hepimiz buradayız.",
            createdAt: daysAgo(1),
          },
          {
            id: "c-3",
            authorId: "m-2",
            content:
              "İlk aylar zor ama alışıyorsun. Kaynaklar sayfasındaki 'yeni teşhis' rehberine göz atmanı öneririm.",
            createdAt: daysAgo(1),
          },
        ],
      },
      {
        id: "p-3",
        authorId: "m-2",
        content:
          "Hatırlatma: Bu ayki çevrimiçi buluşmamız Cuma akşamı saat 20:00'de. Yorgunluk yönetimi üzerine konuşacağız, katılımınızı bekleriz.",
        image: null,
        createdAt: daysAgo(4),
        likes: ["m-1", "m-3"],
        comments: [],
      },
    ],
    resources: [
      {
        id: "r-1",
        title: "Yeni Teşhis Aldıysanız: İlk Adımlar",
        excerpt:
          "MS teşhisi almak sarsıcı olabilir. İşte ilk haftalarda işinize yarayacak pratik bir rehber.",
        body: "MS teşhisi almak pek çok kişi için beklenmedik ve zorlayıcı bir andır. Bilmeniz gereken ilk şey: yalnız değilsiniz. Bu rehberde nörologunuzla iletişimi nasıl güçlendireceğinizi, tedavi seçeneklerini araştırırken nelere dikkat etmeniz gerektiğini ve yakınlarınıza durumu nasıl anlatabileceğinizi ele alıyoruz. Duygusal iniş çıkışlar bu sürecin doğal bir parçasıdır; kendinize zaman tanıyın.",
        tag: "Yeni Teşhis",
        image: null,
        authorId: "m-admin",
        createdAt: daysAgo(60),
      },
      {
        id: "r-2",
        title: "Yorgunlukla Baş Etme Stratejileri",
        excerpt:
          "MS'te en sık görülen belirtilerden biri olan yorgunluğu yönetmek için günlük yaşam önerileri.",
        body: "MS yorgunluğu, sıradan bir yorgunluktan farklıdır ve dinlenmekle her zaman geçmez. Enerjinizi gün içine yaymak için 'enerji zarfı' yaklaşımını deneyebilirsiniz: günün en yüksek enerjili saatlerini önemli işlere ayırın, düzenli kısa molalar verin ve sıcaktan kaçının. Ayrıca uyku düzeninize, beslenmenize ve hafif egzersize önem vermek uzun vadede fark yaratır.",
        tag: "Yaşam Kalitesi",
        image: null,
        authorId: "m-admin",
        createdAt: daysAgo(35),
      },
      {
        id: "r-3",
        title: "Yakınlarınıza MS'i Nasıl Anlatırsınız?",
        excerpt:
          "Aile ve arkadaşlarınızın MS'i anlaması, sizin için daha güçlü bir destek ağı anlamına gelir.",
        body: "Görünmeyen bir hastalıkla yaşamak, çevrenizdekilerin durumunuzu tam olarak kavramasını zorlaştırabilir. Basit ve net bir dil kullanmak, somut örnekler vermek ve onlara nasıl yardımcı olabileceklerini açıkça söylemek iletişimi kolaylaştırır. Unutmayın, eğitmek sizin sorumluluğunuz değil ama isterseniz bu kaynağı onlarla paylaşabilirsiniz.",
        tag: "Aile ve İlişkiler",
        image: null,
        authorId: "m-admin",
        createdAt: daysAgo(20),
      },
    ],
    messages: [],
    sessionMemberId: null,
  };
}
