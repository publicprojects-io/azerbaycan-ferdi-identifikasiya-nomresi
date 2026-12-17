## Steps

The input `s` is the compact form of the value (see [Normalization](format.md#normalization)).

The FIN encodes nothing about the holder and has no published check character.

1. **Characters.** `is_upper_alnum(s)` must hold (non-empty, only ASCII digits and upper-case
   letters), else report `Characters`.
2. **Length.** `len(s)` must be 7, else report `Length` (`s` is ASCII after step 1).
3. **No letter O.** If `s` contains the letter `O` anywhere, report `Structure`.
4. Accept.

## Pseudocode

```text
function validate_compact(s):
    if not is_upper_alnum(s):
        report Characters                                      # Characters
    if len(s) != 7:
        report Length                                          # Length
    if "O" occurs in s:
        report Structure                                       # Structure
    accept
```

## Notes

- Non-ASCII input and lower-case letters fail step 1, so they are always reported as
  `Characters`; so is the empty string. Length is measured after that check, when `s` is ASCII.
- The letter `O` is never issued, to avoid confusion with the digit `0`: `5VBK5VO` is
  `Structure` and `5VBK5V0` is accepted. Every other mix of digits and upper-case letters is
  accepted.
