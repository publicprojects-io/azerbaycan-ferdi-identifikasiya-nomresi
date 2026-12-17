# azerbaycan-ferdi-identifikasiya-nomresi-with-php

Validate the **Personal Identification Number (FIN)** of **Azerbaijan** — Fərdi İdentifikasiya Nömrəsi (FİN) (Azərbaycan) — in PHP.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The PHP twin of the Rust crate [`azerbaycan-ferdi-identifikasiya-nomresi`](https://github.com/publicprojects-io/azerbaycan-ferdi-identifikasiya-nomresi/tree/main/implementations/rust): same rules, same results.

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
composer require publicprojects/azerbaycan-ferdi-identifikasiya-nomresi-with-php
```

The package needs PHP 8.1 or later and no extension beyond the core. Its namespace is `PublicProjects\AzerbaycanFerdiIdentifikasiyaNomresi`, so it can be used alongside the other identifier packages of this family.

## Quick start

```php
use PublicProjects\AzerbaycanFerdiIdentifikasiyaNomresi\AzerbaycanFerdiIdentifikasiyaNomresi;

// A well-formed value passes.
AzerbaycanFerdiIdentifikasiyaNomresi::validate('5VBK5VR'); // null
AzerbaycanFerdiIdentifikasiyaNomresi::isValid('5VBK5VR'); // true

// A malformed value fails with the rule it broke.
AzerbaycanFerdiIdentifikasiyaNomresi::validate('§VBK5VR'); // ErrorKind::Characters
```

## Tutorial

### 1. Validate what the user typed

```php
use PublicProjects\AzerbaycanFerdiIdentifikasiyaNomresi\AzerbaycanFerdiIdentifikasiyaNomresi;

$typed = '5VBK5VR';
if (AzerbaycanFerdiIdentifikasiyaNomresi::validate($typed) === null) {
    // Accept the value.
    echo "accepted\n";
}

// Prints:
// accepted
```

### 2. Tell the user what is wrong

```php
use PublicProjects\AzerbaycanFerdiIdentifikasiyaNomresi\AzerbaycanFerdiIdentifikasiyaNomresi;
use PublicProjects\AzerbaycanFerdiIdentifikasiyaNomresi\ErrorKind;

$message = fn (ErrorKind $error): string => match ($error) {
    ErrorKind::Characters => 'This number contains characters that are not allowed.',
    ErrorKind::Length => 'This number has the wrong number of characters.',
    ErrorKind::Checksum => 'This number looks mistyped: its check digit does not match.',
    ErrorKind::Date => 'The date of birth in this number is not a real date.',
    ErrorKind::Structure => 'This number does not follow the issuing rules.',
};

$error = AzerbaycanFerdiIdentifikasiyaNomresi::validate('§VBK5VR');
if ($error !== null) {
    echo $message($error), "\n";
}

// Prints:
// This number contains characters that are not allowed.
```

### 3. Keep the validated value

```php
use PublicProjects\AzerbaycanFerdiIdentifikasiyaNomresi\AzerbaycanFerdiIdentifikasiyaNomresi;

$id = AzerbaycanFerdiIdentifikasiyaNomresi::parse('5VBK5VR');
echo $id, "\n";
echo 'stored ', strlen($id->value()), " characters\n";

// Prints:
// 5VBK5VR
// stored 7 characters
```

### 4. Normalize before storing

```php
use PublicProjects\AzerbaycanFerdiIdentifikasiyaNomresi\AzerbaycanFerdiIdentifikasiyaNomresi;

echo AzerbaycanFerdiIdentifikasiyaNomresi::compact('5VBK5VR'), "\n";

// Prints:
// 5VBK5VR
```

### 5. Check many values at once

```php
use PublicProjects\AzerbaycanFerdiIdentifikasiyaNomresi\AzerbaycanFerdiIdentifikasiyaNomresi;

$inputs = ['5VBK5VR', '§VBK5VR', ''];
$accepted = array_values(array_filter($inputs, AzerbaycanFerdiIdentifikasiyaNomresi::isValid(...)));
$problems = count($inputs) - count($accepted);
echo count($accepted), ' ', $problems, "\n";

// Prints:
// 1 2
```

### 6. Catch an invalid value

```php
use PublicProjects\AzerbaycanFerdiIdentifikasiyaNomresi\AzerbaycanFerdiIdentifikasiyaNomresi;
use PublicProjects\AzerbaycanFerdiIdentifikasiyaNomresi\IdentifierException;

try {
    AzerbaycanFerdiIdentifikasiyaNomresi::parse('§VBK5VR');
} catch (IdentifierException $e) {
    echo $e->kind()->name, "\n";
    echo $e->getMessage(), "\n";
}
echo AzerbaycanFerdiIdentifikasiyaNomresi::tryParse('§VBK5VR') === null ? 'null' : 'parsed', "\n";

// Prints:
// Characters
// characters that cannot appear in this identifier
// null
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `5VBK5VR` | `null` |
| `5VBK5V` | `ErrorKind::Length` |
| `5VBK5VO` | `ErrorKind::Structure` |
| `5VBK5V0` | `null` |
| `§VBK5VR` | `ErrorKind::Characters` |

## Format

Seven digits and upper-case letters that never change. The letter O is never used (only the digit 0). The number encodes nothing about the holder and no check character is published.

## Validation rules

Seven digits and upper-case letters, the personal identification number (FIN) printed on the identity card. It never contains the letter O (only the digit 0), encodes nothing about the holder and has no published check character.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `ErrorKind::Characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§VBK5VR` |
| `ErrorKind::Length` | too few or too many characters once separators are removed | `5VBK5V` |
| `ErrorKind::Structure` | a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued | `5VBK5VO` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `AzerbaycanFerdiIdentifikasiyaNomresi::validate(string $value): ?ErrorKind` | Check a value; on failure, name the rule it broke. |
| `AzerbaycanFerdiIdentifikasiyaNomresi::isValid(string $value): bool` | Check a value when only yes or no matters. |
| `AzerbaycanFerdiIdentifikasiyaNomresi::compact(string $value): string` | The normalized form that is validated and stored. |
| `AzerbaycanFerdiIdentifikasiyaNomresi` | A validated value: `parse` (throws), `tryParse` (returns `null`), `value`, `__toString`, `equals`, `jsonSerialize`. |
| `ErrorKind` | A string-backed enum: `Characters`, `Length`, `Checksum`, `Date`, `Structure`; `description()` gives a fixed description. |
| `IdentifierException` | Thrown by `parse`; `kind()` names the rule. Extends `InvalidArgumentException`. |

Every method takes a `string` under `declare(strict_types=1)`; a non-string is a `TypeError`, not invalid data. Full documentation is in the PHPDoc comments.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the PHPDoc and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** `declare(strict_types=1)` in every file; checked by PHPStan at its highest level; the class is final and immutable.
- **Bytes, like Rust.** PHP strings are bytes, as Rust's are, so the validator reads them byte by byte with ASCII-only tests; no `mbstring` needed.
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
composer install
vendor/bin/phpunit   # unit tests, worked examples and the README examples
```

## References

- [Azerbaijani identity card](https://en.wikipedia.org/wiki/Azerbaijani_identity_card)
- [Specification](spec/index.md)
- Lily Design System `azerbaycan-ferdi-identifikasiya-nomresi-input` and `azerbaycan-ferdi-identifikasiya-nomresi-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
