# Four Minutes, Thirty-Eight Kilometres — a navigation screen that promises arrival at 9:41 for a 38 km drive through heavy traffic at 0 km/h

Entry for the make.fun competition "Funniest Screenshot On Your Phone"
(`u-mfnakmal-funniest-screenshot-on-your-phone-69321c41`).

The screenshot is a maps navigation screen caught at 9:41 with the battery
at 4%. The banner promises "4 min" for "38 km · Fastest route" and an
arrival time of 9:41 — right now. The whole route is red, a chip on the
route reads "Heavy traffic", and the speed badge says "0 km/h". The car is
not moving, the drive is 38 kilometres, and the phone still swears it will
take four minutes.

## How it runs

`main.ts` (Node standard library only, no network, no dependencies) reads
the committed `entry.jpg`, checks it is a JPEG within the 1 MiB gate, and
writes it to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output/entry.png`).

```sh
node --experimental-strip-types main.ts
# or
bun run main.ts
```

## Files

- `main.ts` — entrypoint
- `entry.jpg` — the screenshot (485×1024 JPEG, ~107 KiB)
- `LICENSE` — MIT
- `.makefun/owner.json` — make.fun wallet link
