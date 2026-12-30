import { type Account, type Stage, type Verdict } from "./model.ts";
import type { Intent } from "./mail.ts";
export type Pair = [string, string];
export const labels: Record<Stage, Pair> = {
  mail: ["Yanıt", "Replies"],
  signals: ["Talep", "Requests"],
  accounts: ["Tekil firma", "Unique firms"],
  open: ["İlgili firma", "Interested"],
  today: ["Bugün", "Due today"],
};
export const stateNames: Record<Verdict, Pair> = {
  today: ["Bugün dön", "Due today"],
  later: ["Nisanda dön", "In April"],
  stop: ["İletişimi kes", "Do not contact"],
  auto: ["Otomatik", "Automatic"],
  reject: ["Olumsuz", "Declined"],
  refer: ["Yönlendirme", "Referral"],
  note: ["Teyit", "Acknowledged"],
};
export const intent: Record<Intent, Pair> = {
  price: ["Fiyat talebi", "Pricing"],
  volume: ["Teklif talebi", "Quote request"],
  sample: ["Numune talebi", "Sample request"],
  later: ["İleri tarih", "Deferred"],
  stop: ["İletişim reddi", "Opt-out"],
  auto: ["Otomatik yanıt", "Auto-reply"],
  reject: ["Ürünü reddetti", "Declined"],
  refer: ["Yönlendirme", "Referral"],
  note: ["Alındı teyidi", "Acknowledgement"],
};
export function advice(a: Account): [Pair, Pair] {
  switch (a.verdict) {
    case "stop":
      return [
        ["Takibi durdur.", "Stop follow-ups."],
        [
          "Atlas önce fiyat istedi. Son mesajı bu talebin önüne geçer. Fiyat talebini kayıtta tut, firmayı takip listesinden çıkar.",
          "Atlas requested pricing, then opted out. It still counts among the five firms that made a request. It is excluded from today’s list.",
        ],
      ];
    case "later":
      return [
        ["Nisan için bir hatırlatma koy.", "Set a reminder for April."],
        [
          "Forma görüşmek istiyor ve ayı belirtiyor. İlgisi sürüyor. 1 Nisan’da konuyu yeniden değerlendir, otomatik mesaj planlama.",
          "Forma named a month for the discussion. Interest remains active. Review it on 1 April without scheduling an automatic message.",
        ],
      ];
    case "refer":
      return [
        ["Satın alma ekibinden yanıt bekle.", "Wait for the buying team."],
        [
          "Mesajın iletilmesi tek başına alım talebi sayılmaz. Yeni bir kişiye otomatik takip başlatma.",
          "Forwarding alone shows no buying intent. Don’t start a new automated sequence for another person.",
        ],
      ];
    case "auto":
      return [
        ["Yanıtı otomatik olarak işaretle.", "Mark as an automatic reply."],
        [
          "Bu mesaj alıcının kararını göstermiyor. Talep sayısını artırmaz ve tek başına takip dizisini durdurmaz.",
          "This reply says nothing about a buying decision. It adds no demand and alone does not stop a sequence.",
        ],
      ];
    case "reject":
      return [
        [
          "Bu koleksiyonu takipten çıkar.",
          "Close this collection’s follow-up.",
        ],
        [
          "Olumsuz yanıt bu koleksiyonla sınırlı. Bu kampanyada yeni bir teklif hazırlama.",
          "The buyer declined this collection. Don’t prepare another offer for this campaign.",
        ],
      ];
    case "note":
      return [
        ["Talep oluşmasını bekle.", "Wait for a specific request."],
        [
          "Alıcı kataloğu teslim aldığını doğruladı. Henüz fiyat, numune ya da görüşme istemedi.",
          "The buyer confirmed receipt. They haven’t requested pricing, a sample or a meeting.",
        ],
      ];
    case "today":
      switch (a.firm) {
        case "luma":
          return [
            [
              "İki miktarı tek teklifte karşılaştır.",
              "Compare both quantities in one quote.",
            ],
            [
              "Luma Home iki ayrı fiyat sordu. 500 ve 1.000 adet için birim fiyatı ve teslim süresini yan yana göster. İki talep, tek firma.",
              "Luma Home asked twice. Compare unit price and lead time for 500 and 1,000 pieces side by side. Two requests, one firm.",
            ],
          ];
        case "atlas":
          return [
            ["Fiyat listesini hazırla.", "Prepare the price list."],
            [
              "Bu anda elimizde yalnızca fiyat talebi var. “Şimdi”yi seçerek bir dakika sonra gelen yanıtın etkisini gör.",
              "At this point we only have a price request. Select Now to see what changes one minute later.",
            ],
          ];
        case "forma":
          return [
            [
              "Nisan görüşmesini yeniden değerlendir.",
              "Review the April conversation.",
            ],
            [
              "İstenen ay geldi. Görüşme için uygun günü teyit et. Kesinleşmiş bir randevu yok.",
              "The requested month has arrived. Confirm the preferred day. No meeting has been booked.",
            ],
          ];
        case "dune":
          return [
            ["Teslimat dahil fiyatı hazırla.", "Prepare a delivered price."],
            [
              "300 takımın birim fiyatını, Lyon’a taşıma bedelini ve teslim tarihini ayrı göster.",
              "Break out the unit price for 300 sets, shipping to Lyon and delivery date.",
            ],
          ];
        default:
          return [
            [
              "İki numunenin ayrıntılarını teyit et.",
              "Confirm the sample details.",
            ],
            [
              "Renkleri ve teslimat adresini netleştir. Numune istemek ilgiyi gösterir, sipariş henüz kesinleşmedi.",
              "Check the colours and delivery address. A sample request signals interest. It is not a confirmed order.",
            ],
          ];
      }
  }
}
export function explain(k: Stage, before: boolean, april: boolean): Pair {
  switch (k) {
    case "mail":
      return [
        "10 firmanın tüm mesajları, otomatik yanıtlar dahil.",
        "Every message from 10 firms, including auto-replies.",
      ];
    case "signals":
      return [
        "Fiyat, numune ya da teklif görüşmesi isteyen mesajlar.",
        "Messages requesting pricing, samples or a proposal discussion.",
      ];
    case "accounts":
      return [
        "Luma Home iki farklı miktar sordu. İki talep aynı firmaya ait.",
        "Luma Home asked about two quantities. Both requests belong to one firm.",
      ];
    case "open":
      return before
        ? [
            "Henüz talebini geri çeken bir firma yok.",
            "No firm has withdrawn its request yet.",
          ]
        : [
            "Atlas iletişimi kesti. Forma ise nisanda görüşmek istiyor.",
            "Atlas opted out. Forma asked to talk in April.",
          ];
    case "today":
      return april
        ? [
            "Nisan geldi. Forma yeniden listede, Atlas hâlâ hariç.",
            "It’s April. Forma is due for review. Atlas stays excluded.",
          ]
        : [
            "Forma nisanda görüşmek istediği için bugün listede yok.",
            "Forma asked to talk in April, so it stays off today’s list.",
          ];
  }
}
