# PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi

Validate the **Personal Identification Number (FIN)** of **Azerbaijan** — Fərdi İdentifikasiya Nömrəsi (FİN) (Azərbaycan) — in C#.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The C# twin of the Rust crate [`azerbaycan-ferdi-identifikasiya-nomresi`](https://github.com/publicprojects-io/azerbaycan-ferdi-identifikasiya-nomresi/tree/main/implementations/rust): same rules, same results.

## Introduction

Seven digits and upper-case letters that never change. The letter O is never used (only the digit 0). The number encodes nothing about the holder and no check character is published.

**Where to find it:** Printed on the identity card as "Personal No", and in the machine-readable zone of older cards and passports; asked for by e-government services (ASAN, SİMA) and courier and customs services.

| | |
|---|---|
| Country | Azerbaijan (Azərbaycan), ISO 3166 code `AZ` |
| Identifier | Personal Identification Number (FIN) |
| Native name | Fərdi İdentifikasiya Nömrəsi (FİN) |
| Check digit | none published; format rules only |

People mistype identifiers. A check digit, where the scheme has one, catches most single-digit
mistakes and swapped neighbours; format and date rules catch much of the rest. Validating at
the point of entry turns a silent data-quality problem into an immediate, specific message.

Validation is not verification. A valid value is well formed; only the issuing authority can say
whether it was issued, and to whom.

## Installation

```sh
dotnet add package PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi
```

The package targets .NET 8 or later. Everything is in the `PublicProjects` namespace, under names unique to this identifier, so it can be used alongside the other identifier packages of this family.

## Quick start

```csharp
using PublicProjects;

// A well-formed value passes.
AzerbaycanFerdiIdentifikasiyaNomresi.Validate("5VBK5VR"); // null
AzerbaycanFerdiIdentifikasiyaNomresi.IsValid("5VBK5VR"); // true

// A malformed value fails with the rule it broke.
AzerbaycanFerdiIdentifikasiyaNomresi.Validate("\u00a7VBK5VR"); // AzerbaycanFerdiIdentifikasiyaNomresiError.Characters
```

## Tutorial

### 1. Validate what the user typed

```csharp
using PublicProjects;
using Xunit;

var typed = "5VBK5VR";
if (AzerbaycanFerdiIdentifikasiyaNomresi.Validate(typed) is null)
{
    // Accept the value.
}
Assert.True(AzerbaycanFerdiIdentifikasiyaNomresi.IsValid(typed));
```

### 2. Tell the user what is wrong

```csharp
using PublicProjects;
using Xunit;

static string Message(AzerbaycanFerdiIdentifikasiyaNomresiError error) => error switch
{
        AzerbaycanFerdiIdentifikasiyaNomresiError.Characters => "This number contains characters that are not allowed.",
        AzerbaycanFerdiIdentifikasiyaNomresiError.Length => "This number has the wrong number of characters.",
        AzerbaycanFerdiIdentifikasiyaNomresiError.Checksum => "This number looks mistyped: its check digit does not match.",
        AzerbaycanFerdiIdentifikasiyaNomresiError.Date => "The date of birth in this number is not a real date.",
        AzerbaycanFerdiIdentifikasiyaNomresiError.Structure => "This number does not follow the issuing rules.",
    _ => "This number is not valid.",
};

var error = AzerbaycanFerdiIdentifikasiyaNomresi.Validate("\u00a7VBK5VR");
Assert.Equal("This number contains characters that are not allowed.", error is { } e ? Message(e) : "");
```

### 3. Keep the validated value

```csharp
using PublicProjects;
using Xunit;

static string Record(AzerbaycanFerdiIdentifikasiyaNomresi id) => $"stored {id.Value.Length} characters";

var id = AzerbaycanFerdiIdentifikasiyaNomresi.Parse("5VBK5VR");
Assert.Equal("5VBK5VR", id.Value);
Assert.Equal("stored 7 characters", Record(id));
```

### 4. Normalize before storing

```csharp
using PublicProjects;
using Xunit;

Assert.Equal("5VBK5VR", AzerbaycanFerdiIdentifikasiyaNomresi.Compact("5VBK5VR"));
```

### 5. Check many values at once

```csharp
using PublicProjects;
using Xunit;

string[] inputs = ["5VBK5VR", "\u00a7VBK5VR", ""];
var accepted = inputs.Where(AzerbaycanFerdiIdentifikasiyaNomresi.IsValid).ToArray();
Assert.Equal(new[] { "5VBK5VR" }, accepted);

var problems = inputs.Select(AzerbaycanFerdiIdentifikasiyaNomresi.Validate).Where(error => error is not null).ToArray();
Assert.Equal(2, problems.Length);
```

### 6. Catch an invalid value

```csharp
using PublicProjects;
using Xunit;

var thrown = Assert.Throws<AzerbaycanFerdiIdentifikasiyaNomresiException>(() => AzerbaycanFerdiIdentifikasiyaNomresi.Parse("\u00a7VBK5VR"));
Assert.Equal(AzerbaycanFerdiIdentifikasiyaNomresiError.Characters, thrown.Error);
Assert.False(AzerbaycanFerdiIdentifikasiyaNomresi.TryParse("\u00a7VBK5VR", out _));
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `5VBK5VR` | `null` |
| `5VBK5V` | `AzerbaycanFerdiIdentifikasiyaNomresiError.Length` |
| `5VBK5VO` | `AzerbaycanFerdiIdentifikasiyaNomresiError.Structure` |
| `5VBK5V0` | `null` |
| `§VBK5VR` | `AzerbaycanFerdiIdentifikasiyaNomresiError.Characters` |

## Format

Seven digits and upper-case letters that never change. The letter O is never used (only the digit 0). The number encodes nothing about the holder and no check character is published.

## Validation rules

Seven digits and upper-case letters, the personal identification number (FIN) printed on the identity card. It never contains the letter O (only the digit 0), encodes nothing about the holder and has no published check character.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `AzerbaycanFerdiIdentifikasiyaNomresiError.Characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§VBK5VR` |
| `AzerbaycanFerdiIdentifikasiyaNomresiError.Length` | too few or too many characters once separators are removed | `5VBK5V` |
| `AzerbaycanFerdiIdentifikasiyaNomresiError.Structure` | a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued | `5VBK5VO` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `AzerbaycanFerdiIdentifikasiyaNomresi.Validate(string) : AzerbaycanFerdiIdentifikasiyaNomresiError?` | Check a value; on failure, name the rule it broke. |
| `AzerbaycanFerdiIdentifikasiyaNomresi.IsValid(string?) : bool` | Check a value when only yes or no matters. |
| `AzerbaycanFerdiIdentifikasiyaNomresi.Compact(string) : string` | The normalized form that is validated and stored. |
| `AzerbaycanFerdiIdentifikasiyaNomresi` | A validated value: `Parse` (throws), `TryParse`, `Value`, `ToString`, equality; implements `IParsable`. |
| `AzerbaycanFerdiIdentifikasiyaNomresiError` | `Characters`, `Length`, `Checksum`, `Date`, `Structure`. |
| `AzerbaycanFerdiIdentifikasiyaNomresi.Describe(AzerbaycanFerdiIdentifikasiyaNomresiError) : string` | A fixed description of each error kind. |
| `AzerbaycanFerdiIdentifikasiyaNomresiException` | Thrown by `Parse`; `Error` names the rule. Extends `FormatException`. |

A null string is a programming error, not invalid data: `Validate`, `Compact` and `Parse` throw `ArgumentNullException`, while `IsValid` and `TryParse` return false. Full documentation is in the XML documentation comments.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the XML documentation and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Nullable reference types, warnings as errors, and the recommended .NET analyzers; trimming- and AOT-compatible.
- **Same as Rust.** Results match the Rust crate `azerbaycan-ferdi-identifikasiya-nomresi` for every input.

## Privacy and security

A national identifier is personal data, and in many countries a sensitive one. Validate it where
it is entered; store it only where it is needed; keep it out of logs, URLs, analytics and error
messages. This package never logs, stores or transmits anything, and its errors carry no part
of the input.

## Limitations

- A valid value is well formed, not necessarily issued, current or belonging to the person who
  presents it. Only the issuing authority can confirm that.
- Only published rules are applied. This scheme publishes no check-digit algorithm, so format rules are all that can be checked.
- Rules follow the scheme as documented in the references below; issuing practice can change.

## Development

```sh
dotnet test     # unit tests, worked examples and the README examples
dotnet pack -c Release
```

## References

- [Azerbaijani identity card](https://en.wikipedia.org/wiki/Azerbaijani_identity_card)
- [Specification](spec/index.md)
- Lily Design System `azerbaycan-ferdi-identifikasiya-nomresi-input` and `azerbaycan-ferdi-identifikasiya-nomresi-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
