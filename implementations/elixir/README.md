# azerbaycan-ferdi-identifikasiya-nomresi-with-elixir

Validate the **Personal Identification Number (FIN)** of **Azerbaijan** — Fərdi İdentifikasiya Nömrəsi (FİN) (Azərbaycan) — in Elixir.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The Elixir twin of the Rust crate [`azerbaycan-ferdi-identifikasiya-nomresi`](https://github.com/publicprojects-io/azerbaycan-ferdi-identifikasiya-nomresi/tree/main/implementations/rust): same rules, same results.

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

Add the package to the dependencies in `mix.exs`:

```elixir
def deps do
  [
    {:azerbaycan_ferdi_identifikasiya_nomresi, "~> 0.1.0"}
  ]
end
```

The package needs Elixir 1.15 or later and has no dependencies. Its module is `PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi`.

## Quick start

```elixir
iex> alias PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi
iex> AzerbaycanFerdiIdentifikasiyaNomresi.validate("5VBK5VR")
:ok
iex> AzerbaycanFerdiIdentifikasiyaNomresi.valid?("5VBK5VR")
true
iex> AzerbaycanFerdiIdentifikasiyaNomresi.validate("§VBK5VR")
{:error, :characters}
```

## Tutorial

### 1. Validate what the user typed

```elixir
iex> alias PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi
iex> typed = "5VBK5VR"
iex> AzerbaycanFerdiIdentifikasiyaNomresi.validate(typed)
:ok
iex> AzerbaycanFerdiIdentifikasiyaNomresi.valid?(typed)
true
```

### 2. Tell the user what is wrong

```elixir
iex> alias PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi
iex> message = fn
...>   :ok -> nil
...>   {:error, :characters} -> "This number contains characters that are not allowed."
...>   {:error, :length} -> "This number has the wrong number of characters."
...>   {:error, :checksum} -> "This number looks mistyped: its check digit does not match."
...>   {:error, :date} -> "The date of birth in this number is not a real date."
...>   {:error, :structure} -> "This number does not follow the issuing rules."
...> end
iex> message.(AzerbaycanFerdiIdentifikasiyaNomresi.validate("§VBK5VR"))
"This number contains characters that are not allowed."
```

### 3. Keep the validated value

```elixir
iex> alias PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi
iex> {:ok, id} = AzerbaycanFerdiIdentifikasiyaNomresi.parse("5VBK5VR")
iex> to_string(id)
"5VBK5VR"
iex> byte_size(to_string(id))
7
```

### 4. Normalize before storing

```elixir
iex> alias PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi
iex> AzerbaycanFerdiIdentifikasiyaNomresi.compact("5VBK5VR")
"5VBK5VR"
```

### 5. Check many values at once

```elixir
iex> alias PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi
iex> Enum.split_with(["5VBK5VR", "§VBK5VR", ""], &AzerbaycanFerdiIdentifikasiyaNomresi.valid?/1)
{["5VBK5VR"], ["§VBK5VR", ""]}
```

### 6. Catch an invalid value

```elixir
iex> alias PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi
iex> AzerbaycanFerdiIdentifikasiyaNomresi.parse("§VBK5VR")
{:error, :characters}
iex> AzerbaycanFerdiIdentifikasiyaNomresi.parse!("§VBK5VR")
** (PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi.Error) characters that cannot appear in this identifier
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `5VBK5VR` | `:ok` |
| `5VBK5V` | `{:error, :length}` |
| `5VBK5VO` | `{:error, :structure}` |
| `5VBK5V0` | `:ok` |
| `§VBK5VR` | `{:error, :characters}` |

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
| `validate(value)` | Check a value: `:ok`, or `{:error, kind}` naming the rule it broke. |
| `valid?(value)` | Check a value when only yes or no matters. |
| `compact(value)` | The normalized form that is validated and stored. |
| `parse(value)` | `{:ok, %PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi{value: compact}}` or `{:error, kind}`. |
| `parse!(value)` | The validated `%PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi{}`, or raises `PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi.Error`. |
| `describe(kind)` | The fixed description of an error kind; it never contains any part of the input. |
| `%PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi{}` | A validated value in its compact form; `to_string/1` gives the compact form; two spellings of one identifier give equal structs. |
| `PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi.Error` | The exception raised by `parse!/1`; its `:kind` field is the rule broken. |
| kinds | `:characters`, `:length`, `:checksum`, `:date`, `:structure`. |

Every public function accepts any binary and never raises for one (except `parse!/1`, on purpose); a non-binary argument is a `FunctionClauseError`. Full documentation is in the module's `@doc` attributes (`h PublicProjects.AzerbaycanFerdiIdentifikasiyaNomresi` in IEx).

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the `@doc` documentation and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Compiles with `--warnings-as-errors` and is `mix format` clean; byte-level ASCII tests, as the Rust crate's.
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
mix test                          # unit tests, doctests, worked examples and the README examples
mix compile --warnings-as-errors
mix format --check-formatted
```

## References

- [Azerbaijani identity card](https://en.wikipedia.org/wiki/Azerbaijani_identity_card)
- [Specification](spec/index.md)
- Lily Design System `azerbaycan-ferdi-identifikasiya-nomresi-input` and `azerbaycan-ferdi-identifikasiya-nomresi-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
