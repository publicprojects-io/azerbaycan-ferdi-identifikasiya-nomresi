# azerbaycan-ferdi-identifikasiya-nomresi-with-ruby

Validate the **Personal Identification Number (FIN)** of **Azerbaijan** — Fərdi İdentifikasiya Nömrəsi (FİN) (Azərbaycan) — in Ruby.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The Ruby twin of the Rust crate [`azerbaycan-ferdi-identifikasiya-nomresi`](https://github.com/publicprojects-io/azerbaycan-ferdi-identifikasiya-nomresi/tree/main/implementations/rust): same rules, same results.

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
gem install publicprojects-azerbaycan-ferdi-identifikasiya-nomresi
```

Or in a Gemfile:

```ruby
gem "publicprojects-azerbaycan-ferdi-identifikasiya-nomresi"
```

The gem needs Ruby 3.0 or later and has no dependencies. Load it with `require "publicprojects/azerbaycan_ferdi_identifikasiya_nomresi"`; everything lives in the module `PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi`, so gems of this family can be loaded together.

## Quick start

```ruby
require "publicprojects/azerbaycan_ferdi_identifikasiya_nomresi"

# A well-formed value passes.
PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi.validate("5VBK5VR") # => nil
PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi.valid?("5VBK5VR") # => true

# A malformed value fails with the rule it broke.
PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi.validate("§VBK5VR") # => :characters
```

## Tutorial

### 1. Validate what the user typed

```ruby
require "publicprojects/azerbaycan_ferdi_identifikasiya_nomresi"

typed = "5VBK5VR"
PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi.validate(typed) # => nil
PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi.valid?(typed) # => true
```

### 2. Tell the user what is wrong

```ruby
require "publicprojects/azerbaycan_ferdi_identifikasiya_nomresi"

messages = {
  characters: "This number contains characters that are not allowed.",
  length: "This number has the wrong number of characters.",
  checksum: "This number looks mistyped: its check digit does not match.",
  date: "The date of birth in this number is not a real date.",
  structure: "This number does not follow the issuing rules."
}

error = PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi.validate("§VBK5VR")
error # => :characters
messages.fetch(error) # => "This number contains characters that are not allowed."
```

### 3. Keep the validated value

```ruby
require "publicprojects/azerbaycan_ferdi_identifikasiya_nomresi"

number = PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi::Identifier.parse("5VBK5VR")
number.value # => "5VBK5VR"
number.to_s # => "5VBK5VR"
"stored #{number.value.length} characters" # => "stored 7 characters"
```

### 4. Normalize before storing

```ruby
require "publicprojects/azerbaycan_ferdi_identifikasiya_nomresi"

PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi.compact("5VBK5VR") # => "5VBK5VR"
```

### 5. Check many values at once

```ruby
require "publicprojects/azerbaycan_ferdi_identifikasiya_nomresi"

inputs = ["5VBK5VR", "§VBK5VR", ""]
inputs.select { |value| PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi.valid?(value) } # => ["5VBK5VR"]
inputs.count { |value| PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi.validate(value) } # => 2
```

### 6. Catch an invalid value

```ruby
require "publicprojects/azerbaycan_ferdi_identifikasiya_nomresi"

error =
  begin
    PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi::Identifier.parse("§VBK5VR")
  rescue PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi::Error => e
    e
  end
error.kind # => :characters
error.message # => "characters that cannot appear in this identifier"
PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi.describe(:characters) # => "characters that cannot appear in this identifier"

PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi::Identifier.try_parse("§VBK5VR") # => nil
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `5VBK5VR` | `nil` |
| `5VBK5V` | `:length` |
| `5VBK5VO` | `:structure` |
| `5VBK5V0` | `nil` |
| `§VBK5VR` | `:characters` |

## Format

Seven digits and upper-case letters that never change. The letter O is never used (only the digit 0). The number encodes nothing about the holder and no check character is published.

## Validation rules

Seven digits and upper-case letters, the personal identification number (FIN) printed on the identity card. It never contains the letter O (only the digit 0), encodes nothing about the holder and has no published check character.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `:characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§VBK5VR` |
| `:length` | too few or too many characters once separators are removed | `5VBK5V` |
| `:structure` | a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued | `5VBK5VO` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi.validate(value) -> Symbol or nil` | Check a value; on failure, name the rule it broke. |
| `PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi.valid?(value) -> true or false` | Check a value when only yes or no matters. |
| `PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi.compact(value) -> String` | The normalized form that is validated and stored. |
| `PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi.describe(kind) -> String` | A fixed description of an error kind. |
| `PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi::Identifier` | A validated, frozen value: `.parse(value)` or `.new(value)` (raise `Error`), `.try_parse(value)` (returns `nil`), `#value`, `#to_s`; `==`, `eql?`, `hash` and `<=>` use the compact form. |
| `PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi::Error` | Raised by `parse`; `#kind` names the rule (`:characters`, `:length`, `:checksum`, `:date`, `:structure`). Subclass of `ArgumentError`. |
| `PublicProjects::AzerbaycanFerdiIdentifikasiyaNomresi::KINDS` | The five error kinds, in order. |

A value that is not a `String` is a programming error, not invalid data: every function raises `TypeError` for it. Input is read as UTF-8: a string in another encoding is converted, and invalid bytes never raise (they are reported as `:characters` like any other character outside the scheme). Full documentation is in the YARD comments (`yard doc`).

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the YARD documentation comments and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Warning-free under `ruby -w`; frozen string literals; ASCII-only character tests (explicit ranges such as `[0-9]`, never `[[:digit:]]`, which accepts other scripts), as the Rust crate's byte tests.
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
rake test               # unit tests, worked examples and the README examples
ruby -wc lib/**/*.rb     # syntax and warnings
gem build *.gemspec
```

## References

- [Azerbaijani identity card](https://en.wikipedia.org/wiki/Azerbaijani_identity_card)
- [Specification](spec/index.md)
- Lily Design System `azerbaycan-ferdi-identifikasiya-nomresi-input` and `azerbaycan-ferdi-identifikasiya-nomresi-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
