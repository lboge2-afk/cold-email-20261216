// Cold Email Formula Any Sales Team Can Send
// One reusable formula, at most 1000 characters, written to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const formula = `HOW TO USE: fill each [bracket] once; reuse the answers everywhere.

SUBJECTS (pick one)
1. [Company]: [result] without [trade-off]
2. A fix for [pain] at [Company]
3. How [peer] got [result]
4. [Name], saw [trigger]
5. 12 minutes, [Name]?

Hi [Name] — saw [trigger: hiring / new location / tool switch / post]. At that stage, [role] teams usually lose [time/money] to [pain], even when the current workaround looks fine.

[Product] helps [role] get [result] by [how it works]. [peer] saw [proof: number + timeframe] doing exactly that.

Open to a 12-minute look this week? Reply "yes" for two times, or "no" and I'll close the loop.

— [Your name]

PS Not yours? Name who owns [pain] and I'll leave you alone.

FOLLOW-UP (day 3)
[Name], quick bump. If [pain] is live, reply "send" for the 3-line breakdown, no call needed. If not, "later" works — I'll check back next quarter.

BREAKUP (day 10)
Last note, [Name]: should I close the loop, or is [pain] worth one look next quarter?`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula + "\n", "utf8");
