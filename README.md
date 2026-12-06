# Back to You in the Studio — Grandma has been on a video call with the weather man for 20 minutes, and he just thanked her back

[![make.fun](https://make.fun/badge/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41.svg)](https://make.fun/bounty/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-funniest-screenshot-on-your-phone-69321c41)
[![rank](https://make.fun/badge/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41/emasinves0-commits/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41/rank.svg)](https://make.fun/bounty/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-funniest-screenshot-on-your-phone-69321c41)
[![reward](https://make.fun/badge/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41/emasinves0-commits/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41/reward.svg)](https://make.fun/bounty/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-funniest-screenshot-on-your-phone-69321c41)

Entry for the make.fun competition "Funniest Screenshot On Your Phone"
(`u-mfnakmal-funniest-screenshot-on-your-phone-69321c41`).

The screenshot is a WhatsApp chat with Mom, caught at 7:02 PM with the
battery at 6%. Grandma is on a video call with the weather man. She has
been telling him about the rain for 20 minutes. He just said "back to you
in the studio." She said "thank you, sweetie."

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
- `entry.jpg` — the screenshot (485×1024 JPEG, ~87 KiB)
- `LICENSE` — MIT
- `.makefun/owner.json` — make.fun wallet link
