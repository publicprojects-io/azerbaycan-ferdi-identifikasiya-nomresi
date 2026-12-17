# Spec: Personal Identification Number (FIN) (Azerbaijan) — C

- **Package**: `azerbaycan-ferdi-identifikasiya-nomresi-with-c`
- **Source**: [`src/azerbaycan_ferdi_identifikasiya_nomresi.c`](../src/azerbaycan_ferdi_identifikasiya_nomresi.c)
- **Status**: implemented
- **Twin**: the Rust crate `azerbaycan-ferdi-identifikasiya-nomresi`, whose spec has the same rules and worked examples
- **Rules source**: Lily Design System `azerbaycan-ferdi-identifikasiya-nomresi` components and validator; [Azerbaijani identity card](https://en.wikipedia.org/wiki/Azerbaijani_identity_card)

This file is the contract for the package and the source of truth. Where the code, the
Doxygen comments, the README or the tests disagree with it, this file wins: fix the other file, or
change this spec on purpose and bring the others, and the Rust twin, into line in the same change.

## Identifier

| | |
|---|---|
| Country | Azerbaijan (Azərbaycan) |
| ISO 3166 code | `AZ` |
| Identifier | Personal Identification Number (FIN) |
| Native name | Fərdi İdentifikasiya Nömrəsi (FİN) |
| Check digit | none published |

Seven digits and upper-case letters that never change. The letter O is never used (only the digit 0). The number encodes nothing about the holder and no check character is published.

Where a person finds it: Printed on the identity card as "Personal No", and in the machine-readable zone of older cards and passports; asked for by e-government services (ASAN, SİMA) and courier and customs services.

## Format

Seven digits and upper-case letters that never change. The letter O is never used (only the digit 0). The number encodes nothing about the holder and no check character is published.

## Normalization

### `size_t azerbaycan_ferdi_identifikasiya_nomresi_compact(const char *value, char *out, size_t out_size)`

- The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
- Total over strings; `NULL` compacts to the empty string; returns the full length and writes at most `out_size` bytes, NUL included.
- Idempotent: `compact(compact(x)) == compact(x)`.

| Input | `compact` |
|---|---|
| `5VBK5VR` | `5VBK5VR` |

## Contract

### `azerbaycan_ferdi_identifikasiya_nomresi_result azerbaycan_ferdi_identifikasiya_nomresi_validate(const char *value)`

- Validates the compact form; therefore validating `x` and validating `compact(x)` agree.
- Rules: Seven digits and upper-case letters, the personal identification number (FIN) printed on the identity card. It never contains the letter O (only the digit 0), encodes nothing about the holder and has no published check character.
- The rules are tried in this order and the first broken is returned:

1. `AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_CHARACTERS`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
2. `AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_LENGTH`: too few or too many characters once separators are removed.
3. `AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_STRUCTURE`: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.

- Nothing is repaired: no trimming to length, padding, re-casing or guessing.
- `AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_OK` means well formed, not issued.
- For every string, the result is the same as the Rust crate's `validate`
  (`Ok(())` ↔ `AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_OK`, `Err(Error::K)` ↔ `AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_K`).

- `azerbaycan_ferdi_identifikasiya_nomresi_validate` returns `AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_OK` (zero) or exactly one of the five error kinds; `NULL` gives `AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_CHARACTERS`.
- `azerbaycan_ferdi_identifikasiya_nomresi_is_valid(x)` is true exactly when `azerbaycan_ferdi_identifikasiya_nomresi_validate(x)` is `AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_OK`.
- `azerbaycan_ferdi_identifikasiya_nomresi_compact(x, out, size)` returns the length of the compact form and, when `out` is not `NULL` and `size` is not zero, writes as much of it as fits followed by a NUL (as `snprintf` does); `out` may be `NULL` (then nothing is written).
- `azerbaycan_ferdi_identifikasiya_nomresi_parse(x, &v)` returns what `azerbaycan_ferdi_identifikasiya_nomresi_validate(x)` returns; on `AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_OK`, `v.compact` holds the compact form, otherwise the empty string.
- `azerbaycan_ferdi_identifikasiya_nomresi_describe(k)` returns the fixed description of `k`, the same text as the Rust crate's `Display`.

### Error kinds

| Kind | Description | Reachable in this package |
|---|---|---|
| `AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_CHARACTERS` | `characters that cannot appear in this identifier` | yes |
| `AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_LENGTH` | `the wrong number of characters` | yes |
| `AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_CHECKSUM` | `the check digit or check letter does not match` | no |
| `AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_DATE` | `an embedded date that is not a real calendar date` | no |
| `AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_STRUCTURE` | `a structural rule of the scheme is broken` | yes |

No error carries any part of the input.

## Worked examples

Each row is asserted by the package's tests, and by the Rust twin's.

| Input | Result |
|---|---|
| `5VBK5VR` | `AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_OK` |
| `5VBK5V` | `AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_LENGTH` |
| `5VBK5VO` | `AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_STRUCTURE` |
| `5VBK5V0` | `AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_OK` |
| `§VBK5VR` | `AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_CHARACTERS` |

## Invariants

- Pure: no I/O, no global state, no locale; the same input always gives the same result.
- Total: no string makes validation fail with anything other than an error kind, including empty
  strings, multi-byte characters at any position and strings of any length.
- No runtime dependencies, no code shared with other packages.
- Errors never echo the input.

## Out of scope

- Whether the identifier was issued, is current, or belongs to a particular person.
- Formatting an identifier for display with separators.
- Other identifiers issued by the same authority with a different shape.

## Change workflow

A change to a rule, a signature or an error condition updates, together and in the same change:

1. this file, and the Rust twin's spec;
2. the code in `src/azerbaycan_ferdi_identifikasiya_nomresi.c`, and the Rust twin's;
3. the Doxygen comments and the README;
4. the tests, including the worked examples table above.

## References

- [Azerbaijani identity card](https://en.wikipedia.org/wiki/Azerbaijani_identity_card)
- Lily Design System `azerbaycan-ferdi-identifikasiya-nomresi-input` and `azerbaycan-ferdi-identifikasiya-nomresi-view` component documentation.
