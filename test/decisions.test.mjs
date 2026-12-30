import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync as read } from "node:fs";
import { replies } from "../lib/mail.ts";
import { advice, intent, labels, explain } from "../lib/language.ts";
import {
  stages,
  evaluate,
  snapshot,
  counts,
  rowsFor,
  report,
} from "../lib/model.ts";
const now = snapshot(),
  previous = snapshot(true),
  april = snapshot(false, true);
const keys = (entries) => entries.map((e) => e.account.firm);
test("12 mail events → 6 requests → 5 companies → 4 interested → 3 due", () => {
  assert.deepEqual(counts(now), [12, 6, 5, 4, 3]);
  assert.equal(new Set(keys(now.mail)).size, 10);
  assert.deepEqual(keys(now.today), ["luma", "norr", "dune"]);
});
test("a repeated delivery changes no results and event order is reproducible", () => {
  assert.deepEqual(evaluate([...replies, ...replies].reverse()), now);
  assert.throws(
    () => evaluate([...replies, { ...replies[0], firm: "luma" }]),
    /Conflicting/,
  );
  assert.deepEqual(counts(evaluate([])), [0, 0, 0, 0, 0]);
});
test("both Luma requests survive as evidence but share one review", () => {
  const entries = now.signals.filter((r) => r.account.firm === "luma");
  assert.equal(entries.length, 2);
  assert.deepEqual(
    entries[0].account.thread.map((m) => m.id),
    [4, 11],
  );
  assert.equal(keys(now.today).filter((x) => x === "luma").length, 1);
});
test("the new Atlas decision retains old evidence and stops work even on the old request", () => {
  assert.deepEqual(counts(previous), [11, 6, 5, 5, 4]);
  assert(!previous.mail.some((r) => r.message.id === 12));
  assert(keys(previous.today).includes("atlas"));
  const earlier = now.signals.find((r) => r.account.firm === "atlas");
  assert.equal(earlier.message.id, 2);
  assert.equal(earlier.account.verdict, "stop");
  assert.equal(earlier.account.reason.id, 12);
  assert.equal(keys(now.open).includes("atlas"), false);
});
test("late auto-reply or additional import cannot reopen an opt-out", () => {
  for (const k of ["auto", "price"]) {
    const plus = evaluate([...replies, { ...replies[1], id: 13, kind: k }]);
    assert.equal(plus.mail[0].account.verdict, "stop");
    assert(!keys(plus.today).includes("atlas"));
  }
});
test("April review changes only due firms, keeps opt-outs", () => {
  assert.deepEqual(counts(april), [12, 6, 5, 4, 4]);
  assert.deepEqual(keys(april.today), ["luma", "forma", "norr", "dune"]);
  assert.deepEqual(keys(now.open), keys(april.open));
});
test("a receipt, referral, refusal and automatic replies add no demand", () => {
  const noise = replies.filter((m) =>
    ["auto", "note", "refer", "reject"].includes(m.kind),
  );
  assert.deepEqual(counts(evaluate(noise)), [5, 0, 0, 0, 0]);
  const auto = { ...replies[0], firm: "luma", id: 13 };
  assert.equal(evaluate([...replies, auto]).mail[0].account.verdict, "today");
});
test("Turkish and English search, empty states, and company filters", () => {
  assert.equal(rowsFor(now, "mail", "LÜTFEN").length, 1);
  assert.equal(rowsFor(now, "mail", "FİYAT").length, 3);
  assert.equal(rowsFor(now, "mail", "samples").length, 1);
  assert.equal(rowsFor(now, "mail", "zzx").length, 0);
  assert.equal(rowsFor(now, "accounts", "luma").length, 1);
  assert.deepEqual(counts(now), [12, 6, 5, 4, 3]);
});
test("CSV always reads the final current snapshot and includes both quantities", () => {
  for (const en of [false, true]) {
    const data = report(en);
    assert.equal(data.charCodeAt(0), 0xfeff);
    assert.deepEqual(
      data
        .slice(1)
        .split("\r\n")
        .slice(1)
        .map((line) => line.split('"')[1]),
      ["Luma Home", "Norr Studio", "Dune Living"],
    );
    assert(!/Atlas|Forma/.test(data));
    assert.match(data, /500.+1[.,]000/);
    assert.match(data, en ? /one quote/ : /tek teklifte/);
  }
});
test("every message and stage has a bilingual explanation", () => {
  for (const [view, prev, future] of [
    [now, false, false],
    [previous, true, false],
    [april, false, true],
  ]) {
    for (const s of stages) {
      assert(labels[s].every(Boolean));
      assert(explain(s, prev, future).every(Boolean));
      for (const r of view[s])
        assert(
          [
            ...r.message.copy,
            ...intent[r.message.kind],
            ...advice(r.account).flat(),
          ].every((v) => v?.length > 1),
        );
    }
  }
});
test("film framing agrees with the original message evidence and both caption tracks", () => {
  const src = read("motion/Yanki.c", "utf8");
  for (const m of replies.filter((m) =>
    ["atlas", "luma", "forma"].includes(m.firm),
  ))
    assert(src.includes(m.copy[0]), m.copy[0]);
  for (const lang of ["tr", "en"]) {
    const sub = read("public/" + lang + ".vtt", "utf8");
    assert(sub.startsWith("WEBVTT"));
    assert.equal(sub.match(/-->/g).length, 6);
    assert(sub.includes("00:00:19.999"));
  }
});
