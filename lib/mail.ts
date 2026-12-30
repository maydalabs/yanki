export const firms = {
  atlas: ["Atlas", "Berlin", "DE"],
  luma: ["Luma Home", "Utrecht", "NL"],
  forma: ["Forma", "Milano", "IT"],
  norr: ["Norr Studio", "Oslo", "NO"],
  dune: ["Dune Living", "Lyon", "FR"],
  elva: ["Elva", "Brugge", "BE"],
  pine: ["Pine House", "Bristol", "GB"],
  rivo: ["Rivo", "Madrid", "ES"],
  sola: ["Sola", "Porto", "PT"],
  komo: ["Komo", "Wien", "AT"],
} as const;
export type Firm = keyof typeof firms;
export type Intent =
  | "price"
  | "sample"
  | "volume"
  | "later"
  | "auto"
  | "stop"
  | "reject"
  | "refer"
  | "note";
export type Reply = {
  id: number;
  time: string;
  firm: Firm;
  kind: Intent;
  copy: [string, string];
};
export const replies: readonly Reply[] = [
  {
    id: 1,
    time: "09:06",
    firm: "pine",
    kind: "auto",
    copy: [
      "Bu hafta ofis dışındayım. Döndüğümde yanıtlayacağım.",
      "I’m out of the office this week. I’ll respond when I return.",
    ],
  },
  {
    id: 2,
    time: "09:28",
    firm: "atlas",
    kind: "price",
    copy: [
      "Fiyat listenizi paylaşır mısınız?",
      "Could you share your price list?",
    ],
  },
  {
    id: 3,
    time: "09:44",
    firm: "komo",
    kind: "note",
    copy: [
      "Kataloğunuz elimize ulaştı, teşekkürler.",
      "We received your catalogue, thank you.",
    ],
  },
  {
    id: 4,
    time: "10:02",
    firm: "luma",
    kind: "volume",
    copy: [
      "500 adet için teklif alabilir miyiz?",
      "Could we have a quote for 500 units?",
    ],
  },
  {
    id: 5,
    time: "10:38",
    firm: "sola",
    kind: "reject",
    copy: [
      "Bu koleksiyon mağazalarımız için uygun değil.",
      "This collection isn’t right for our stores.",
    ],
  },
  {
    id: 6,
    time: "11:04",
    firm: "rivo",
    kind: "auto",
    copy: [
      "Mesajınız kaydedildi. Bu otomatik bir yanıttır.",
      "Your message has been logged. This is an automatic reply.",
    ],
  },
  {
    id: 7,
    time: "11:25",
    firm: "dune",
    kind: "price",
    copy: [
      "Lyon teslim 300 nevresim takımı için fiyat verir misiniz?",
      "Could you quote for 300 bedding sets delivered to Lyon?",
    ],
  },
  {
    id: 8,
    time: "11:51",
    firm: "elva",
    kind: "refer",
    copy: [
      "Ev tekstilini satın alma ekibimiz yönetiyor. Mesajınızı ilettim.",
      "Our buying team handles home textiles. I forwarded your message.",
    ],
  },
  {
    id: 9,
    time: "12:14",
    firm: "norr",
    kind: "sample",
    copy: [
      "Keten serisinden iki numune gönderebilir misiniz?",
      "Could you send two samples from your linen range?",
    ],
  },
  {
    id: 10,
    time: "13:07",
    firm: "forma",
    kind: "later",
    copy: [
      "Teklifinizi nisanda görüşelim.",
      "Let’s discuss your proposal in April.",
    ],
  },
  {
    id: 11,
    time: "13:39",
    firm: "luma",
    kind: "volume",
    copy: [
      "1.000 adet için de fiyat verir misiniz?",
      "Could you also quote for 1,000 units?",
    ],
  },
  {
    id: 12,
    time: "14:20",
    firm: "atlas",
    kind: "stop",
    copy: ["Lütfen bir daha yazmayın.", "Please don’t contact us again."],
  },
];
