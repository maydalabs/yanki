"use client";
import { useState, useRef, useEffect } from "react";
import { firms, type Firm } from "../lib/mail";
import {
  snapshot,
  stages,
  counts,
  rowsFor,
  report,
  type Stage,
  type Entry,
} from "../lib/model";
import { advice, intent, labels, stateNames, explain } from "../lib/language";
import { Mark, Logo, Poster, I } from "./art";
type Time = "prev" | "now" | "april";
type Overlay = "how" | "csv";
function State({ row, en }: { row: Entry; en: number }) {
  const v = row.account.verdict;
  return (
    <span className={"badge " + v}>
      <i />
      {stateNames[v][en]}
    </span>
  );
}
export default function Demo() {
  const [en, setLang] = useState(0),
    [when, setTime] = useState<Time>("now"),
    [stage, setStage] = useState<Stage>("mail");
  const [id, pick] = useState(12),
    [query, search] = useState(""),
    [modal, setModal] = useState<Overlay | null>(null),
    [focus, setFocus] = useState(false);
  const [started, setStarted] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null),
    video = useRef<HTMLVideoElement>(null),
    box = useRef<HTMLDivElement>(null),
    scroll = useRef<HTMLDivElement>(null),
    heading = useRef<HTMLHeadingElement>(null);
  const t = (a: string, b: string) => (en ? b : a);
  const before = when === "prev",
    april = when === "april",
    view = snapshot(before, april),
    nums = counts(view);
  const rows = rowsFor(view, stage, query);
  const row: Entry | undefined =
    rows.find((r) => r.message.id === id) ?? rows[0];
  const account = row?.account;
  const whenText = (w: Time) =>
    w === "prev"
      ? t("Son yanıttan önce", "Before last reply")
      : w === "april"
        ? t("1 Nisan", "1 April")
        : t("Şimdi", "Now");
  const clock = april
    ? t("1 Nisan · 09.00", "1 Apr · 09:00")
    : t("12 Mart · ", "12 Mar · ") + (before ? "14:19" : "14:20");
  const choose = (s: Stage, w: Time = when, firm?: Firm) => {
    const pool = snapshot(w === "prev", w === "april")[s];
    const target = pool.find((r) => r.account.firm === firm) ?? pool[0];
    if (target) pick(target.message.id);
    setStage(s);
    setTime(w);
    setFocus(false);
    search("");
    if (scroll.current) scroll.current.scrollTop = 0;
  };
  const timeline = (w: Time) => {
    choose("mail", w, w === "april" ? "forma" : "atlas");
    if (w !== "now") setFocus(true);
  };
  useEffect(() => {
    if (!scroll.current || window.matchMedia("(max-width: 760px)").matches)
      return;
    const panel = scroll.current;
    const item = panel.querySelector<HTMLButtonElement>(
      '[aria-pressed="true"]',
    );
    if (!item) return;
    const top =
      item.getBoundingClientRect().top - panel.getBoundingClientRect().top;
    if (top < 0 || top + item.offsetHeight > panel.clientHeight)
      panel.scrollTop += top - (panel.clientHeight - item.offsetHeight) / 2;
  }, [row?.message.id, stage, when]);
  function openEntry(i: number) {
    pick(i);
    setFocus(true);
    if (window.matchMedia("(max-width: 760px)").matches)
      requestAnimationFrame(() => {
        heading.current?.focus({ preventScroll: true });
        box.current?.scrollIntoView({ block: "start" });
      });
  }
  function back() {
    setFocus(false);
    requestAnimationFrame(() => {
      const b = scroll.current?.querySelector<HTMLButtonElement>(
        '[aria-pressed="true"]',
      );
      b?.focus({ preventScroll: true });
      b?.scrollIntoView({ block: "nearest" });
    });
  }
  useEffect(() => {
    document.documentElement.lang = en ? "en" : "tr";
    document.title = t(
      "Yankı · 12 Yanıt Geldi. Kaçı Gerçekten İlgilendi?",
      "Yankı · 12 Replies. How Many Interested Buyers?",
    );
  }, [en]);
  useEffect(() => {
    const d = dialog.current;
    if (modal && d) {
      if (!d.open) d.showModal();
    } else if (d?.open) d.close();
  }, [modal]);
  useEffect(() => {
    const player = video.current;
    if (!player || !started) return;
    for (const track of Array.from(player.textTracks)) {
      track.mode = en && track.language === "en" ? "showing" : "disabled";
    }
  }, [en, started]);
  const helpTitle = t("Nasıl hesapladık?", "How we count");
  const trayTitle = before
    ? t("Önceki liste", "Earlier list")
    : april
      ? t("Nisan listesi", "April list")
      : t("Bugünkü liste", "Today’s list");
  return (
    <>
      <header className="mast">
        <div className="wrap flex items-center justify-between">
          <div className="flex items-center">
            <span className="brand inline-flex items-center">
              <Mark />
              Yankı
            </span>
            <span className="by">
              {t(
                "Outfound için bağımsız çalışma",
                "Independent study for Outfound",
              )}
            </span>
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <span className="fixture">
              <span className="mobilebrand">Outfound</span>
              <i />
              {t("Kurgusal veri", "Synthetic data")}
            </span>
            <div
              className="language flex items-center"
              aria-label={t("Dil", "Language")}
            >
              {["TR", "EN"].map((l, i) => (
                <button
                  key={l}
                  lang={l.toLowerCase()}
                  onClick={() => setLang(i)}
                  aria-pressed={en === i}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>
      <main className="wrap">
        <section className="hero grid items-center">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <span />
              {t("Ev tekstili", "Home textiles")}
              <span className="slash">/</span>
              {t("Avrupa kampanyası", "European campaign")}
            </p>
            <h1>
              {t("12 yanıt geldi.", "12 replies came in.")}
              <br />
              {t("Kaçı gerçekten ", "How many ")}
              <em>{t("ilgilendi?", "real leads?")}</em>
            </h1>
            <div className="flex flex-wrap items-center gap-x-5">
              <button
                className="quiet inline-flex items-center gap-2"
                onClick={() => setModal("how")}
              >
                <I name="info" size={16} />
                {helpTitle}
              </button>
              <a
                className="quiet inline-flex items-center gap-2"
                href="https://github.com/maydalabs/yanki"
                target="_blank"
                rel="noopener noreferrer"
              >
                <I name="external" size={15} />
                {t("Kaynak kodu", "Source code")}
              </a>
            </div>
          </div>
          <div className="film-slot">
            <video
              ref={video}
              className="inline-film"
              preload="none"
              tabIndex={started ? 0 : -1}
              aria-hidden={!started}
              controls
              playsInline
              src="./film.mp4"
              aria-label={t(
                "Kurgusal kampanyanın özeti",
                "Fictional campaign overview",
              )}
            >
              <track
                default={!!en}
                kind="subtitles"
                srcLang="en"
                label="English"
                src="./en.vtt"
              />
              <track
                kind="captions"
                label="Türkçe"
                srcLang="tr"
                src="./tr.vtt"
              />
            </video>
            {!started && (
              <button
                type="button"
                className="cover"
                onClick={() => {
                  const player = video.current;
                  if (!player) return;
                  setStarted(true);
                  player.play().catch(() => {
                    /* Native controls allow manual playback. */
                  });
                  requestAnimationFrame(() =>
                    player.focus({ preventScroll: true }),
                  );
                }}
                aria-label={t(
                  "Filmi izle, 20 saniye",
                  "Watch the film, 20 seconds",
                )}
              >
                <Poster />
                <span className="watch flex items-center gap-3">
                  <span className="pbtn grid place-items-center">
                    <I name="play" size={21} />
                  </span>
                  <span>
                    {t("Filmi izle", "Watch film")}
                    <small>00:20</small>
                  </span>
                </span>
              </button>
            )}
          </div>
        </section>
        <section aria-label={t("Yanıtları incele", "Inspect replies")}>
          <div
            className="meter grid grid-cols-5"
            role="group"
            aria-label={t("Sayılara göre filtrele", "Filter by stage")}
          >
            {stages.map((s, i) => (
              <button
                key={s}
                aria-pressed={stage === s}
                onClick={() =>
                  choose(
                    s,
                    when,
                    s === "open"
                      ? "forma"
                      : s === "accounts"
                        ? "luma"
                        : undefined,
                  )
                }
                className="step"
              >
                <span className="nums">
                  <b key={nums[i]}>{nums[i]}</b>
                  <span>{labels[s][en]}</span>
                </span>
                <span aria-hidden="true" className="ticks">
                  {Array.from({ length: 12 }, (_, j) => (
                    <i key={j} className={j < nums[i] ? "on" : ""} />
                  ))}
                </span>
                {i !== 4 && (
                  <span className="to" aria-hidden="true">
                    <I name="next" size={16} />
                  </span>
                )}
              </button>
            ))}
          </div>
          <div className="tools flex items-center justify-between">
            <div className="flex items-center timebar">
              <span className="date inline-flex items-center gap-2">
                <I name="clock" />
                {clock}
              </span>
              <div
                className="times flex"
                role="group"
                aria-label={t("Zamanı değiştir", "Change time")}
              >
                {(["prev", "now", "april"] as const).map((w) => (
                  <button
                    key={w}
                    onClick={() => timeline(w)}
                    aria-pressed={when === w}
                  >
                    {whenText(w)}
                  </button>
                ))}
              </div>
            </div>
            <button
              className="export inline-flex items-center gap-2"
              onClick={() => setModal("csv")}
            >
              <I name={when === "now" ? "download" : "clock"} size={16} />
              {trayTitle} ({view.today.length})
            </button>
          </div>
          <p className="sr-only" aria-live="polite">
            {clock}.{" "}
            {nums.map((n, i) => n + " " + labels[stages[i]][en]).join(", ")}.{" "}
            {explain(stage, before, april)[en]}
          </p>
          <div
            className={"work grid " + (focus && row ? "focused" : "")}
            ref={box}
          >
            <div className="inbox">
              <div className="find flex items-center gap-2">
                <I name="search" size={18} />
                <input
                  type="search"
                  placeholder={t(
                    "Firma veya mesaj ara",
                    "Search companies or messages",
                  )}
                  aria-label={t(
                    "Firma veya mesaj ara",
                    "Search companies or messages",
                  )}
                  value={query}
                  onChange={(e) => {
                    search(e.target.value);
                    if (scroll.current) scroll.current.scrollTop = 0;
                  }}
                />
                <span className="num">{rows.length}</span>
              </div>
              <div
                className="list"
                ref={scroll}
                aria-label={t("Yanıt listesi", "Reply list")}
              >
                {rows.map((r) => {
                  const a = r.account,
                    m = r.message,
                    active = m.id === row?.message.id;
                  return (
                    <button
                      key={m.id}
                      className="entry flex items-center gap-3"
                      aria-pressed={active}
                      onClick={() => openEntry(m.id)}
                    >
                      <Logo firm={a.firm} />
                      <span className="min-w-0 grow">
                        <span className="flex items-center justify-between gap-2">
                          <strong>{firms[a.firm][0]}</strong>
                          <time>{m.time}</time>
                        </span>
                        <span className="snippet block truncate">
                          {m.copy[en]}
                        </span>
                      </span>
                    </button>
                  );
                })}
                {!rows.length && (
                  <div className="empty">
                    <p>{t("Eşleşme bulunamadı.", "No matches.")}</p>
                    <button className="quiet" onClick={() => search("")}>
                      {t("Aramayı temizle", "Clear search")}
                    </button>
                  </div>
                )}
              </div>
            </div>
            <div className="detail">
              <button className="back items-center gap-2" onClick={back}>
                <I name="back" />
                {t("Listeye dön", "Back to list")}
              </button>
              <div className="defn flex gap-2">
                <I name="layers" size={16} />
                <span>{explain(stage, before, april)[en]}</span>
              </div>
              {row && account ? (
                <article key={row.message.id + "-" + account.verdict}>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <Logo firm={account.firm} />
                      <div>
                        <h2 tabIndex={-1} ref={heading}>
                          {firms[account.firm][0]}
                        </h2>
                        <p className="city">
                          {firms[account.firm][1]} · {firms[account.firm][2]}
                        </p>
                      </div>
                    </div>
                    <State row={row} en={en} />
                  </div>
                  <ol className="thread">
                    {account.thread.map((m) => (
                      <li
                        className={
                          (m.id === row.message.id ? "chosen " : "") +
                          (m.kind === "stop" ? "red" : "")
                        }
                        key={m.id}
                      >
                        <div className="meta flex gap-2 items-center">
                          <time>{m.time}</time>
                          <i />
                          {intent[m.kind][en]}
                        </div>
                        <p>{m.copy[en]}</p>
                      </li>
                    ))}
                  </ol>
                  <div className={"verdict " + account.verdict}>
                    <div className="flex items-center gap-2">
                      <I
                        name={
                          account.verdict === "stop"
                            ? "stop"
                            : account.verdict === "today"
                              ? "check"
                              : account.verdict === "later"
                                ? "calendar"
                                : "info"
                        }
                        size={18}
                      />
                      <strong>{advice(account)[0][en]}</strong>
                    </div>
                    <p>{advice(account)[1][en]}</p>
                  </div>
                  <div className="actionline flex flex-wrap justify-between gap-2">
                    {(account.firm === "atlas" || account.firm === "forma") && (
                      <button
                        onClick={() => {
                          const w =
                            account.firm === "atlas"
                              ? before
                                ? "now"
                                : "prev"
                              : april
                                ? "now"
                                : "april";
                          timeline(w);
                          setFocus(true);
                        }}
                        className="action inline-flex items-center gap-2"
                      >
                        <I name="clock" size={16} />
                        {account.firm === "atlas"
                          ? before
                            ? t("Son yanıtı göster", "Show final reply")
                            : t("Son yanıttan önceye dön", "Rewind one minute")
                          : april
                            ? t("Mart ayına dön", "Back to March")
                            : t("1 Nisan’a git", "Jump to 1 April")}
                      </button>
                    )}
                    <button
                      className="quiet inline-flex gap-2 items-center"
                      onClick={() => {
                        const k = rows.findIndex(
                          (r) => r.message.id === row.message.id,
                        );
                        openEntry(rows[(k + 1) % rows.length].message.id);
                      }}
                      disabled={rows.length === 1}
                    >
                      {t("Sıradaki", "Next")}
                      <I name="arrow" />
                    </button>
                  </div>
                </article>
              ) : (
                <div className="empty">
                  {t(
                    "Bu adımda başka bir firma veya mesaj ara.",
                    "Try a different search in this stage.",
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap flex flex-wrap gap-4 justify-between">
        <span>
          Mehmet Emin Mayda <span> / </span>{" "}
          {t(
            "Outfound için bağımsız çalışma",
            "Independent study for Outfound",
          )}
        </span>
        <span>
          {t(
            "Kurgusal veriler · E-posta gönderilmez",
            "Synthetic data · No email is sent",
          )}
        </span>
      </footer>
      <dialog
        ref={dialog}
        onClose={() => setModal(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setModal(null);
        }}
        aria-labelledby="pop-title"
      >
        {modal && (
          <div className="inside">
            <div className="modalHead flex items-center justify-between">
              <h2 id="pop-title">{modal === "how" ? helpTitle : trayTitle}</h2>
              <button
                className="close grid place-items-center"
                aria-label={t("Kapat", "Close")}
                onClick={() => setModal(null)}
              >
                <I name="close" size={21} />
              </button>
            </div>
            {modal === "how" ? (
              <div className="how">
                <p>
                  {t(
                    "Bu örnekte ilgi, açıkça talepte bulunmuş ve sonradan vazgeçmemiş firmaların sayısı. Sipariş ya da satış tahmini değil.",
                    "Here, interest means a firm made an explicit request and has not withdrawn it. It does not predict a sale.",
                  )}
                </p>
                {stages.map((k, i) => (
                  <button
                    className="flex gap-3 items-center"
                    key={k}
                    onClick={() => {
                      choose(k);
                      setModal(null);
                    }}
                  >
                    <b>{nums[i]}</b>
                    <span>
                      <strong>{labels[k][en]}</strong>
                      {explain(k, before, april)[en]}
                    </span>
                    <I name="next" />
                  </button>
                ))}
                <p>
                  {t(
                    "Sabit örnek etiketleri ve firma kimlikleri kullandım. Tarih değişimi yalnızca takvim kuralını sınar. Gerçek bir gelen kutusu veya yapay zekâ bağlantısı yok.",
                    "The labels and company IDs are fixtures. Advancing the date tests the timing rule alone. There is no connected inbox or AI model.",
                  )}
                </p>
                <a
                  href="https://outfound.ai/tr/changelog"
                  target="_blank"
                  rel="noreferrer"
                  className="action inline-flex gap-2 items-center"
                >
                  {t(
                    "Çıkış noktası · Outfound sürüm notları",
                    "Inspiration · Outfound release notes",
                  )}
                  <I name="external" size={15} />
                </a>
              </div>
            ) : (
              <div className="how">
                <p>
                  {clock} ·{" "}
                  {when === "now"
                    ? t(
                        "Bugün incelenecek tüm firmalar. Arama ve ekran filtresi bu listeyi değiştirmez.",
                        "All firms due today. Search and stage filters do not change the export.",
                      )
                    : before
                      ? t(
                          "Geçmişteki görünüm. Atlas daha sonra iletişimi reddetti. Bu liste yalnızca karşılaştırma içindir.",
                          "Historical view. Atlas opted out later. This list is for comparison only.",
                        )
                      : t(
                          "Aynı yazışmalarla 1 Nisan’a geçtiğimizi varsayalım. Firma taleplerinin hâlâ açık olduğunu kabul ediyoruz.",
                          "Assume the same conversations remain open on 1 April, with no intervening action.",
                        )}
                </p>
                {view.today.map((r) => (
                  <button
                    key={r.account.firm}
                    className="flex gap-3 items-center"
                    onClick={() => {
                      choose("today", when, r.account.firm);
                      setFocus(true);
                      setModal(null);
                      requestAnimationFrame(() =>
                        box.current?.scrollIntoView({ block: "start" }),
                      );
                    }}
                  >
                    <Logo firm={r.account.firm} />
                    <span>
                      <strong>{firms[r.account.firm][0]}</strong>
                      {advice(r.account)[0][en]}
                    </span>
                    <I name="next" />
                  </button>
                ))}
                {when === "now" ? (
                  <a
                    className="save inline-flex items-center gap-2"
                    download={"Yanki-" + when + ".csv"}
                    href={
                      "data:text/csv;charset=utf-8," +
                      encodeURIComponent(report(!!en))
                    }
                  >
                    <I name="download" />
                    {t("CSV indir", "Download CSV")}
                  </a>
                ) : (
                  <button
                    type="button"
                    className="action flex items-center gap-2"
                    onClick={() => timeline("now")}
                  >
                    <I name="clock" />
                    {t("Bugünkü listeyi göster", "Show today’s list")}
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
