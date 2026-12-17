// Cold Email Formula Any Sales Team Can Send
// One reusable formula, at most 1000 characters, written to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const formula = `HOW TO USE: fill each [bracket] once. Only claim the teardown if you made it (10 min: screenshot their public [process], mark 3 leaks).

SUBJECTS (pick one)
1. Made this for [Company]
2. [Name], 3 leaks in [process]
3. Your [process], annotated
4. [Company]'s [process] map
5. Leak #1 costs [amount]?

Hi [Name] — I mapped how [Company] handles [process: onboarding / follow-ups / checkout] from outside and marked 3 spots where [time/money] leaks. Notes stand alone, no pitch attached.

[Product] fixes leak #1 by [how it works]. [peer] got [proof: number + timeframe] that way, without [trade-off].

Reply "send" for the one-page teardown — no call, no deck. Reply "pass" and I delete it.

— [Your name]
PS Not yours? Name who owns [process]; I'll send it there instead.

FOLLOW-UP (day 4)
[Name], teardown's still here. "send" = yours today; "pass" = deleted, loop closed.

BREAKUP (day 10)
Last note, [Name]: send the teardown, or bin it? Either answer works.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula + "\n", "utf8");
