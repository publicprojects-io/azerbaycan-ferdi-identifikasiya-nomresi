# Personal Identification Number (FIN) (Azerbaijan)

Validate the **Personal Identification Number (FIN)** of **Azerbaijan** — Fərdi İdentifikasiya Nömrəsi (FİN) (Azərbaycan) across
15 programming languages, backed by a single language-neutral specification.

## At a glance

| | |
|---|---|
| Country | Azerbaijan (Azərbaycan), ISO 3166 code `AZ` |
| Identifier | Personal Identification Number (FIN) |
| Native name | Fərdi İdentifikasiya Nömrəsi (FİN) |
| Example | `5VBK5VR` (compact form `5VBK5VR`) |
| Check digit | none published; format rules only |
| Error kinds reported | `Characters`, `Length`, `Structure` |

Seven digits and upper-case letters that never change. The letter O is never used (only the digit 0). The number encodes nothing about the holder and no check character is published.

**Where to find it:** Printed on the identity card as "Personal No", and in the machine-readable zone of older cards and passports; asked for by e-government services (ASAN, SİMA) and courier and customs services.

## Format and validation rules

**Format:** Seven digits and upper-case letters that never change. The letter O is never used (only the digit 0). The number encodes nothing about the holder and no check character is published.

**Rules:** Seven digits and upper-case letters, the personal identification number (FIN) printed on the identity card. It never contains the letter O (only the digit 0), encodes nothing about the holder and has no published check character.

Validation is not verification: a valid value is well formed, not proof that the identifier was
issued or belongs to a particular person.

## Specification

- [Language-neutral specification](../specifications/azerbaycan-ferdi-identifikasiya-nomresi-with-specifications/spec/index.md)
- [Algorithm (pseudocode)](../specifications/azerbaycan-ferdi-identifikasiya-nomresi-with-specifications/spec/algorithm.md)
- [Test vectors (JSON)](../specifications/azerbaycan-ferdi-identifikasiya-nomresi-with-specifications/test-vectors.json)
- [Azerbaijani identity card](https://en.wikipedia.org/wiki/Azerbaijani_identity_card)

## Implementations

Every package is standalone, has zero runtime dependencies, and agrees with the Rust reference
crate on every input:

| Language | Package | Documentation | Package spec |
|---|---|---|---|
| C | [`azerbaycan-ferdi-identifikasiya-nomresi-c`](azerbaycan-ferdi-identifikasiya-nomresi-c/) | [README](azerbaycan-ferdi-identifikasiya-nomresi-c/README.md) | [spec](azerbaycan-ferdi-identifikasiya-nomresi-c/spec/index.md) |
| C++ | [`azerbaycan-ferdi-identifikasiya-nomresi-cpp`](azerbaycan-ferdi-identifikasiya-nomresi-cpp/) | [README](azerbaycan-ferdi-identifikasiya-nomresi-cpp/README.md) | [spec](azerbaycan-ferdi-identifikasiya-nomresi-cpp/spec/index.md) |
| C# | [`azerbaycan-ferdi-identifikasiya-nomresi-csharp`](azerbaycan-ferdi-identifikasiya-nomresi-csharp/) | [README](azerbaycan-ferdi-identifikasiya-nomresi-csharp/README.md) | [spec](azerbaycan-ferdi-identifikasiya-nomresi-csharp/spec/index.md) |
| Elixir | [`azerbaycan-ferdi-identifikasiya-nomresi-elixir`](azerbaycan-ferdi-identifikasiya-nomresi-elixir/) | [README](azerbaycan-ferdi-identifikasiya-nomresi-elixir/README.md) | [spec](azerbaycan-ferdi-identifikasiya-nomresi-elixir/spec/index.md) |
| Go | [`azerbaycan-ferdi-identifikasiya-nomresi-go`](azerbaycan-ferdi-identifikasiya-nomresi-go/) | [README](azerbaycan-ferdi-identifikasiya-nomresi-go/README.md) | [spec](azerbaycan-ferdi-identifikasiya-nomresi-go/spec/index.md) |
| Java | [`azerbaycan-ferdi-identifikasiya-nomresi-java`](azerbaycan-ferdi-identifikasiya-nomresi-java/) | [README](azerbaycan-ferdi-identifikasiya-nomresi-java/README.md) | [spec](azerbaycan-ferdi-identifikasiya-nomresi-java/spec/index.md) |
| JavaScript | [`azerbaycan-ferdi-identifikasiya-nomresi-javascript`](azerbaycan-ferdi-identifikasiya-nomresi-javascript/) | [README](azerbaycan-ferdi-identifikasiya-nomresi-javascript/README.md) | [spec](azerbaycan-ferdi-identifikasiya-nomresi-javascript/spec/index.md) |
| Kotlin | [`azerbaycan-ferdi-identifikasiya-nomresi-kotlin`](azerbaycan-ferdi-identifikasiya-nomresi-kotlin/) | [README](azerbaycan-ferdi-identifikasiya-nomresi-kotlin/README.md) | [spec](azerbaycan-ferdi-identifikasiya-nomresi-kotlin/spec/index.md) |
| PHP | [`azerbaycan-ferdi-identifikasiya-nomresi-php`](azerbaycan-ferdi-identifikasiya-nomresi-php/) | [README](azerbaycan-ferdi-identifikasiya-nomresi-php/README.md) | [spec](azerbaycan-ferdi-identifikasiya-nomresi-php/spec/index.md) |
| Python | [`azerbaycan-ferdi-identifikasiya-nomresi-python`](azerbaycan-ferdi-identifikasiya-nomresi-python/) | [README](azerbaycan-ferdi-identifikasiya-nomresi-python/README.md) | [spec](azerbaycan-ferdi-identifikasiya-nomresi-python/spec/index.md) |
| Ruby | [`azerbaycan-ferdi-identifikasiya-nomresi-ruby`](azerbaycan-ferdi-identifikasiya-nomresi-ruby/) | [README](azerbaycan-ferdi-identifikasiya-nomresi-ruby/README.md) | [spec](azerbaycan-ferdi-identifikasiya-nomresi-ruby/spec/index.md) |
| Rust | [`azerbaycan-ferdi-identifikasiya-nomresi-rust`](azerbaycan-ferdi-identifikasiya-nomresi-rust/) | [README](azerbaycan-ferdi-identifikasiya-nomresi-rust/README.md) | [spec](azerbaycan-ferdi-identifikasiya-nomresi-rust/spec/index.md) |
| Swift | [`azerbaycan-ferdi-identifikasiya-nomresi-swift`](azerbaycan-ferdi-identifikasiya-nomresi-swift/) | [README](azerbaycan-ferdi-identifikasiya-nomresi-swift/README.md) | [spec](azerbaycan-ferdi-identifikasiya-nomresi-swift/spec/index.md) |
| TypeScript | [`azerbaycan-ferdi-identifikasiya-nomresi-typescript`](azerbaycan-ferdi-identifikasiya-nomresi-typescript/) | [README](azerbaycan-ferdi-identifikasiya-nomresi-typescript/README.md) | [spec](azerbaycan-ferdi-identifikasiya-nomresi-typescript/spec/index.md) |
| Zig | [`azerbaycan-ferdi-identifikasiya-nomresi-zig`](azerbaycan-ferdi-identifikasiya-nomresi-zig/) | [README](azerbaycan-ferdi-identifikasiya-nomresi-zig/README.md) | [spec](azerbaycan-ferdi-identifikasiya-nomresi-zig/spec/index.md) |

## Privacy and security

A national identifier is personal data. Validate it at the point of entry, store it only where
needed, and keep it out of logs, URLs, analytics, and error messages. None of these packages log,
store, or transmit input, and their errors carry no part of the rejected value.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](../LICENSE.md).
