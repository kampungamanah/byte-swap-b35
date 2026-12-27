[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2) [![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2/kampungamanah/byte-swap-b35/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2) [![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2/kampungamanah/byte-swap-b35/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2)

# Byte Swap

`main.ts` (221 bytes) reads the only file in `/input`, swaps every adjacent pair of characters on each line, and writes the result to `/output` with `.in` changed to `.out`.

One regular expression does the swap: the `u` flag makes each match a whole Unicode code point (emoji past U+FFFF stay intact), and `[^\n]` means a line feed is never swapped or crossed, so pairs restart on every line. An odd last character stays in place (abc becomes bac), and empty lines, spaces, tabs, control characters, U+2028 and U+2029, and the trailing line feed are all preserved byte for byte.

Verified: all 5 public examples byte-exact, twice; 6,224 deterministic fuzz cases against an independent code-point reference with 0 mismatches, covering empty and odd lines, blanks, controls, separators, and 1-4 byte characters; a 100,000-line input gives identical output on repeated runs.

Entries are ranked by the compressed size of every repository file, this README included, so the code is plain readable JavaScript and this file is kept short. MIT licensed; see `LICENSE`.
