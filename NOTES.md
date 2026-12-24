# NOTES — The 2 AM Fridge Excuse (Sweep #25)

Pool: `u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69` · paid10 / pot $2.00 / subs ~1690
Opened 2026-12-23T08:13:45Z · closes 2026-12-26T07:15:00Z · entry_fee null (verified upstream)
Gate (from raw25 detail rules): `/output/entry.txt` UTF-8 text of 1–100 characters, not only
white space; brief also caps the line at 15 words.

## Winner

> 2 a.m., 47 door-opens: I panicked, ordered celery, and chilled the emptiness beautifully.

- Words: 13 / 15 · Characters: 89 / 100 (90 bytes on disk with the trailing newline;
  stdout and both entry.txt copies are byte-identical, newline included).
- Skeleton: champion skeleton A (ledger → retaliation) compressed to 3 beats for ≤15 words:
  beat 1 ledger "47 door-opens" (grievance account, countable detail) → beat 2 fridge-power
  counter-move "I panicked, ordered celery" (auto-order is inside a smart fridge's remit;
  celery is the punishment nobody asked for) → beat 3 short hammer "chilled the emptiness
  beautifully" (conclusion never stated: snacks-gone is carried by "the emptiness").
- Unique checkable detail / anchor: "47 door-opens" — a door-open counter is a real smart-fridge
  log field (door-open count is logged by mainstream smart fridges), so the anchor lands on a
  verifiable device record, not a vague claim. Secondary anchor: auto-ordered celery
  (grocery-sync / auto-replenishment feature).
- Last-6-words punch test (taken from the entry itself): "ordered celery, and chilled the
  emptiness beautifully" — hammer sits at sentence end, no explanatory tail, nothing after
  "beautifully" explains the joke. PASS.
- Banned stock avoided: no alarm-clock / printer / Monday / "I ate them" straight version;
  no witness-protection or union-of-snacks stock frame in the winner.

## Judge brief — five criteria, verbatim order, checked one by one

Source: raw25/detail-u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69.json → rules → judge brief.

1. "It is a one-line excuse a smart fridge gives at 2 AM when all the snacks are gone, and
   anything off that subject loses to any excuse on the subject."
   → On subject: "2 a.m." opens the line; fridge first person throughout; snacks-gone carried
   by "the emptiness" it is chilling. YES.
2. "It earns a real laugh from the fridge's helplessness or guilt rather than simply stating
   that the shelves are empty."
   → Laugh is the fridge's panic + useless competence: it cannot produce snacks, so it orders
   celery and refrigerates nothing, beautifully. Never states "shelves are empty". YES.
3. "It turns on a fresh, surprising comic idea instead of the first pun or stock joke that
   comes to mind."
   → Turn is bureaucratic over-function under guilt (door-open ledger → panic auto-order →
   proud chilling of emptiness), not a cold pun / "lettuce" / ate-it confession. YES.
4. "It sounds like the fridge itself speaking, with a clear voice and a little attitude or
   remorse."
   → First person, device-log diction ("47 door-opens"), remorse ("I panicked") plus smug
   attitude ("beautifully"). YES.
5. "It stays tight and punchy, with every word carrying weight inside a single line of at
   most 15 words."
   → 13 words, one line; every word is ledger, guilt, counter-move, or hammer. YES.

## Eight variants (all ≤15 words, ≤100 chars) and eliminations

1. **WINNER** — "2 a.m., 47 door-opens: I panicked, ordered celery, and chilled the emptiness
   beautifully." (13w/89c) Ledger + panic auto-order + hammer; guilt and attitude both present.
2. "I sent nine expiry warnings; at 2 a.m. the snacks unionized and walked out." (14w/75c)
   Eliminated: unionized-snacks is a stock frame in a 1690-entry pool; fridge is a bystander,
   no guilt, hammer ("walked out") is the premise restated.
3. "My 3.8°C log is flawless; snacks vanished during your 47th hopeful stare." (12w/73c)
   Eliminated: attitude without helplessness; blames the human's stare, excuse reads as a
   shrug; temperature anchor is strong but the turn is missing.
4. "You snoozed my door alarm 12 times, so I stopped guarding snacks." (12w/65c)
   Eliminated: pure retaliation, no remorse; "stopped guarding" explains itself (explanatory
   tail), and door-alarm snooze is close to alarm-clock stock.
5. "Eco mode dimmed my light at 2 a.m.; snacks escaped, saving 0.4 watts." (13w/69c)
   Eliminated: clever watt anchor, but fridge is passive (mode did it), guilt absent, and
   "snacks escaped" is the first-idea frame.
6. "I synced 'snacks' to groceries thrice; the list keeps deleting itself, sorry." (12w/77c)
   Eliminated: grocery-sync anchor is real, but the malfunction is the list's, not the
   fridge's character; "sorry" is a soft tail, no hammer.
7. "The ice maker took bribes in cubes; by 2 a.m. every snack was gone." (14w/67c)
   Eliminated: bribe gag is fresh-ish, but speaker outsources blame to a component and states
   the empty outcome outright (criterion 2 risk); no first-person guilt.
8. "I labelled leftovers 'do not touch'—at 2 a.m., somebody touched everything." (11w/75c)
   Eliminated: label gag is common in this pool shape; fridge voice is only the setup, punch
   belongs to "somebody", no ledger number, no fridge-power counter-move.

## C1 opponent sparring (same skeleton A, carrier domain swapped: smart oven)

C1: "After 47 midnight checks, I panicked, ordered kale, and warmed the empty rack proudly."
(14 words / 86 chars — inside gate.)

Blind comparison, criteria in order:
1. On-subject: winner names 2 a.m. and speaks as the fridge; C1's oven/rack is off the fridge
   subject and loses criterion 1 outright. Winner.
2. Helplessness/guilt laugh: both panic-order a punishment vegetable; winner's "chilled the
   emptiness" is the fridge doing its one job on nothing — helplessness made visible. C1's
   "warmed the empty rack" is the same shape one notch flatter (racks are expected empty).
   Winner.
3. Freshness: celery + door-open ledger is fridge-native; kale + midnight checks is generic
   appliance. Winner.
4. Voice: "47 door-opens" is device-log diction only a fridge produces; C1 could be any
   appliance. Winner.
5. Tightness: 13 vs 14 words; winner's last 6 words "ordered celery, and chilled the
   emptiness beautifully" end on the hammer adverb; C1's last 6 "ordered kale, and warmed the
   empty rack proudly" mirror it but "proudly" claims pride where "beautifully" smuggles the
   fridge's misplaced craftsmanship. Winner.

Verdict: winner beats C1 on criteria 1–5; no rewrite needed.

## Unique-detail source

"47 door-opens": smart fridges log door-open events/counts in their companion apps, so the
ledger number is a checkable device field, per skeleton A's rule that the anchor must land on
a verifiable record. "Ordered celery": auto-replenishment / grocery-list sync is a shipped
smart-fridge feature; celery is chosen because nobody panic-orders celery on purpose — the
punishment is legible without explanation.

## Run record

Clean-room run (2026-12-24, node v24.22.1): fresh temp dir containing only `main.ts` +
`entry.txt`; `MAKEFUN_OUTPUT_DIR=<tmp>/out node main.ts` run twice — both exit 0.
`cmp` confirms stdout (both runs) == `entry.txt` == `<tmp>/out/entry.txt`, byte-identical
including the trailing newline (90 bytes; 13 words, 89 visible characters).
`main.ts` uses Node standard library only (`node:fs`, `node:path`), creates the output
directory if missing, and self-checks the ≤15-word / 1–100-char gate before writing.
