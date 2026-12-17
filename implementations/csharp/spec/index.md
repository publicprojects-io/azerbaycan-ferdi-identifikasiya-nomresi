# Spec: Personal Identification Number (FIN) (Azerbaijan) — C#

- **Package**: `PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi`
- **Source**: [`src/PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi/AzerbaycanFerdiIdentifikasiyaNomresi.cs`](../src/PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi/AzerbaycanFerdiIdentifikasiyaNomresi.cs)
- **Status**: implemented
- **Twin**: the Rust crate `azerbaycan-ferdi-identifikasiya-nomresi`, whose spec has the same rules and worked examples
- **Rules source**: Lily Design System `azerbaycan-ferdi-identifikasiya-nomresi` components and validator; [Azerbaijani identity card](https://en.wikipedia.org/wiki/Azerbaijani_identity_card)

This file is the contract for the package and the source of truth. Where the code, the
XML documentation, the README or the tests disagree with it, this file wins: fix the other file, or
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

### `AzerbaycanFerdiIdentifikasiyaNomresi.Compact(string value) : string`

- The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
- Total over strings; throws `ArgumentNullException` only for null.
- Idempotent: `Compact(Compact(x)) == Compact(x)`.

| Input | `compact` |
|---|---|
| `5VBK5VR` | `5VBK5VR` |

## Contract

### `AzerbaycanFerdiIdentifikasiyaNomresi.Validate(string value) : AzerbaycanFerdiIdentifikasiyaNomresiError?`

- Validates the compact form; therefore validating `x` and validating `compact(x)` agree.
- Rules: Seven digits and upper-case letters, the personal identification number (FIN) printed on the identity card. It never contains the letter O (only the digit 0), encodes nothing about the holder and has no published check character.
- The rules are tried in this order and the first broken is returned:

1. `AzerbaycanFerdiIdentifikasiyaNomresiError.Characters`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
2. `AzerbaycanFerdiIdentifikasiyaNomresiError.Length`: too few or too many characters once separators are removed.
3. `AzerbaycanFerdiIdentifikasiyaNomresiError.Structure`: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.

- Nothing is repaired: no trimming to length, padding, re-casing or guessing.
- `null` means well formed, not issued.
- For every string, the result is the same as the Rust crate's `validate`
  (`Ok(())` ↔ `null`, `Err(Error::K)` ↔ `AzerbaycanFerdiIdentifikasiyaNomresiError.K`).

- `AzerbaycanFerdiIdentifikasiyaNomresi.IsValid(x)` is true exactly when `Validate(x)` is null; it is false for null.
- `AzerbaycanFerdiIdentifikasiyaNomresi.Parse(x)` throws `AzerbaycanFerdiIdentifikasiyaNomresiException` with `Error == e` exactly when `Validate(x) == e`; otherwise it holds `Compact(x)`.
- `AzerbaycanFerdiIdentifikasiyaNomresi.TryParse(x, out id)` returns false exactly when `Parse` would throw.
- `Value` and `ToString()` give the compact form; equality and hashing compare it.
- The constructor is private; `default` holds an empty string and was never validated.

### Error kinds

| Kind | Description | Reachable in this package |
|---|---|---|
| `AzerbaycanFerdiIdentifikasiyaNomresiError.Characters` | `characters that cannot appear in this identifier` | yes |
| `AzerbaycanFerdiIdentifikasiyaNomresiError.Length` | `the wrong number of characters` | yes |
| `AzerbaycanFerdiIdentifikasiyaNomresiError.Checksum` | `the check digit or check letter does not match` | no |
| `AzerbaycanFerdiIdentifikasiyaNomresiError.Date` | `an embedded date that is not a real calendar date` | no |
| `AzerbaycanFerdiIdentifikasiyaNomresiError.Structure` | `a structural rule of the scheme is broken` | yes |

No error carries any part of the input.

## Worked examples

Each row is asserted by the package's tests, and by the Rust twin's.

| Input | Result |
|---|---|
| `5VBK5VR` | `null` |
| `5VBK5V` | `AzerbaycanFerdiIdentifikasiyaNomresiError.Length` |
| `5VBK5VO` | `AzerbaycanFerdiIdentifikasiyaNomresiError.Structure` |
| `5VBK5V0` | `null` |
| `§VBK5VR` | `AzerbaycanFerdiIdentifikasiyaNomresiError.Characters` |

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
2. the code in `src/PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi/AzerbaycanFerdiIdentifikasiyaNomresi.cs`, and the Rust twin's;
3. the XML documentation and the README;
4. the tests, including the worked examples table above.

## References

- [Azerbaijani identity card](https://en.wikipedia.org/wiki/Azerbaijani_identity_card)
- Lily Design System `azerbaycan-ferdi-identifikasiya-nomresi-input` and `azerbaycan-ferdi-identifikasiya-nomresi-view` component documentation.
