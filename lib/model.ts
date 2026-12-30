import { advice } from "./language.ts";
import { firms, replies, type Firm, type Reply } from "./mail.ts";
export const stages = ["mail", "signals", "accounts", "open", "today"] as const;
export type Stage = (typeof stages)[number];
export const isSignal = (r: Reply) =>
  ["price", "volume", "sample", "later"].includes(r.kind);
export type Verdict =
  | "today"
  | "later"
  | "stop"
  | "auto"
  | "reject"
  | "refer"
  | "note";
export type Account = {
  firm: Firm;
  thread: Reply[];
  signals: Reply[];
  verdict: Verdict;
  reason: Reply;
};
export type Entry = { account: Account; message: Reply };
export function evaluate(input: readonly Reply[], april = false) {
  // IDs represent source sequence and are stable across replays and repeated delivery.
  const byId = new Map<number, Reply>();
  for (const r of input) {
    const prior = byId.get(r.id);
    if (
      prior &&
      (prior.firm !== r.firm ||
        prior.kind !== r.kind ||
        prior.time !== r.time ||
        prior.copy.some((m, i) => m !== r.copy[i]))
    )
      throw new Error("Conflicting event ID");
    byId.set(r.id, r);
  }
  const ordered = [...byId.values()].sort((a, b) => a.id - b.id);
  const accounts = new Map<Firm, Account>();
  for (const msg of ordered) {
    const existing = accounts.get(msg.firm);
    const thread = [...(existing?.thread ?? []), msg];
    const signals = thread.filter(isSignal);
    const reason =
      thread.find((m) => m.kind === "stop") ??
      [...thread].reverse().find((m) => m.kind !== "auto") ??
      msg;
    const verdict: Verdict =
      reason.kind === "later" && !april
        ? "later"
        : isSignal(reason)
          ? "today"
          : (reason.kind as Verdict);
    accounts.set(msg.firm, {
      firm: msg.firm,
      thread,
      signals,
      verdict,
      reason,
    });
  }
  const mail: Entry[] = [...ordered]
    .reverse()
    .map((message) => ({ message, account: accounts.get(message.firm)! }));
  const signals = mail.filter(({ message }) => isSignal(message));
  const seen = new Set<Firm>();
  const unique = signals.filter(({ message }) => {
    if (seen.has(message.firm)) return false;
    seen.add(message.firm);
    return true;
  });
  const open = unique.filter(
    ({ account: a }) => a.verdict === "today" || a.verdict === "later",
  );
  const today = open.filter(({ account: a }) => a.verdict === "today");
  return { mail, signals, accounts: unique, open, today };
}
export type View = ReturnType<typeof evaluate>;
export function snapshot(before = false, april = false) {
  return evaluate(
    replies.filter((r) => !before || r.id !== 12),
    april,
  );
}
export function rowsFor(v: View, stage: Stage, q: string) {
  const normalize = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replaceAll("ı", "i");
  const match = normalize(q.trim());
  return v[stage].filter(({ account: a, message: m }) =>
    normalize([...firms[a.firm], ...m.copy].join(" ")).includes(match),
  );
}
export function counts(v: View) {
  return stages.map((k) => v[k].length);
}
// The export is always generated from the settled, current mailbox.
// Historical and projected views cannot bypass a newer opt-out.
export function report(en = false) {
  const view = snapshot();
  const row = (parts: string[]) =>
    parts.map((p) => '"' + p.replaceAll('"', '""') + '"').join(";");
  const labels = en
    ? ["Company", "City", "Country", "Reply", "Time", "Next step"]
    : ["Firma", "Şehir", "Ülke", "Yanıt", "Saat", "Sonraki adım"];
  const lines = view.today.map(({ account: a }) =>
    row([
      ...firms[a.firm],
      a.signals.map((m) => m.copy[+en]).join(" / "),
      a.reason.time,
      advice(a)[0][+en],
    ]),
  );
  return "\uFEFF" + [row(labels), ...lines].join("\r\n");
}
