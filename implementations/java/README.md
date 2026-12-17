# azerbaycan-ferdi-identifikasiya-nomresi-with-java

Validate the **Personal Identification Number (FIN)** of **Azerbaijan** — Fərdi İdentifikasiya Nömrəsi (FİN) (Azərbaycan) — in Java.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The Java twin of the Rust crate [`azerbaycan-ferdi-identifikasiya-nomresi`](https://github.com/publicprojects-io/azerbaycan-ferdi-identifikasiya-nomresi/tree/main/implementations/rust): same rules, same results.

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

Maven:

```xml
<dependency>
  <groupId>io.publicprojects</groupId>
  <artifactId>azerbaycan-ferdi-identifikasiya-nomresi-with-java</artifactId>
  <version>0.1.1</version>
</dependency>
```

Gradle:

```kotlin
implementation("io.publicprojects:azerbaycan-ferdi-identifikasiya-nomresi-with-java:0.1.1")
```

The package needs Java 17 or later. Its Java package is `io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi` (the JPMS module has the same name), so it can be used alongside the other identifier packages of this family.

## Quick start

```java
import io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi.AzerbaycanFerdiIdentifikasiyaNomresi;

// A well-formed value passes.
AzerbaycanFerdiIdentifikasiyaNomresi.validate("5VBK5VR"); // Optional.empty
AzerbaycanFerdiIdentifikasiyaNomresi.isValid("5VBK5VR"); // true

// A malformed value fails with the rule it broke.
AzerbaycanFerdiIdentifikasiyaNomresi.validate("\u00a7VBK5VR"); // Optional[CHARACTERS]
```

## Tutorial

### 1. Validate what the user typed

```java
import io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi.AzerbaycanFerdiIdentifikasiyaNomresi;
import io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi.ErrorKind;
import io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

String typed = "5VBK5VR";
if (AzerbaycanFerdiIdentifikasiyaNomresi.validate(typed).isEmpty()) {
    // Accept the value.
}
assertTrue(AzerbaycanFerdiIdentifikasiyaNomresi.isValid(typed));
```

### 2. Tell the user what is wrong

```java
import io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi.AzerbaycanFerdiIdentifikasiyaNomresi;
import io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi.ErrorKind;
import io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

java.util.function.Function<ErrorKind, String> message = error -> switch (error) {
        case CHARACTERS -> "This number contains characters that are not allowed.";
        case LENGTH -> "This number has the wrong number of characters.";
        case CHECKSUM -> "This number looks mistyped: its check digit does not match.";
        case DATE -> "The date of birth in this number is not a real date.";
        case STRUCTURE -> "This number does not follow the issuing rules.";
};

Optional<ErrorKind> error = AzerbaycanFerdiIdentifikasiyaNomresi.validate("\u00a7VBK5VR");
assertEquals("This number contains characters that are not allowed.", error.map(message).orElse(""));
```

### 3. Keep the validated value

```java
import io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi.AzerbaycanFerdiIdentifikasiyaNomresi;
import io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi.ErrorKind;
import io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

AzerbaycanFerdiIdentifikasiyaNomresi id = AzerbaycanFerdiIdentifikasiyaNomresi.parse("5VBK5VR");
assertEquals("5VBK5VR", id.value());
assertEquals("stored 7 characters", "stored " + id.value().length() + " characters");
```

### 4. Normalize before storing

```java
import io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi.AzerbaycanFerdiIdentifikasiyaNomresi;
import io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi.ErrorKind;
import io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

assertEquals("5VBK5VR", AzerbaycanFerdiIdentifikasiyaNomresi.compact("5VBK5VR"));
```

### 5. Check many values at once

```java
import io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi.AzerbaycanFerdiIdentifikasiyaNomresi;
import io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi.ErrorKind;
import io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

List<String> inputs = List.of("5VBK5VR", "\u00a7VBK5VR", "");
List<String> accepted = inputs.stream().filter(AzerbaycanFerdiIdentifikasiyaNomresi::isValid).toList();
assertEquals(List.of("5VBK5VR"), accepted);

long problems = inputs.stream().map(AzerbaycanFerdiIdentifikasiyaNomresi::validate).filter(Optional::isPresent).count();
assertEquals(2, problems);
```

### 6. Catch an invalid value

```java
import io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi.AzerbaycanFerdiIdentifikasiyaNomresi;
import io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi.ErrorKind;
import io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

IdentifierException thrown = assertThrows(IdentifierException.class, () -> AzerbaycanFerdiIdentifikasiyaNomresi.parse("\u00a7VBK5VR"));
assertEquals(ErrorKind.CHARACTERS, thrown.kind());
assertTrue(AzerbaycanFerdiIdentifikasiyaNomresi.tryParse("\u00a7VBK5VR").isEmpty());
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `5VBK5VR` | `Optional.empty()` |
| `5VBK5V` | `Optional.of(ErrorKind.LENGTH)` |
| `5VBK5VO` | `Optional.of(ErrorKind.STRUCTURE)` |
| `5VBK5V0` | `Optional.empty()` |
| `§VBK5VR` | `Optional.of(ErrorKind.CHARACTERS)` |

## Format

Seven digits and upper-case letters that never change. The letter O is never used (only the digit 0). The number encodes nothing about the holder and no check character is published.

## Validation rules

Seven digits and upper-case letters, the personal identification number (FIN) printed on the identity card. It never contains the letter O (only the digit 0), encodes nothing about the holder and has no published check character.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `ErrorKind.CHARACTERS` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§VBK5VR` |
| `ErrorKind.LENGTH` | too few or too many characters once separators are removed | `5VBK5V` |
| `ErrorKind.STRUCTURE` | a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued | `5VBK5VO` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `AzerbaycanFerdiIdentifikasiyaNomresi.validate(String) : Optional<ErrorKind>` | Check a value; on failure, name the rule it broke. |
| `AzerbaycanFerdiIdentifikasiyaNomresi.isValid(String) : boolean` | Check a value when only yes or no matters. |
| `AzerbaycanFerdiIdentifikasiyaNomresi.compact(String) : String` | The normalized form that is validated and stored. |
| `AzerbaycanFerdiIdentifikasiyaNomresi` | A validated value: `parse` (throws), `tryParse` (returns `Optional`), `value`, `toString`, `equals`, `hashCode`, `compareTo`. |
| `ErrorKind` | `CHARACTERS`, `LENGTH`, `CHECKSUM`, `DATE`, `STRUCTURE`; `description()` gives a fixed description. |
| `IdentifierException` | Thrown by `parse`; `kind()` names the rule. Extends `IllegalArgumentException`. |

A null string is a programming error, not invalid data: every method throws `NullPointerException` for it. Full documentation is in the Javadoc.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the Javadoc and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Compiled with `-Xlint:all -Werror`; the class is final and immutable.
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
mvn verify        # compile with all lint warnings as errors, then run the tests
mvn javadoc:javadoc
```

## References

- [Azerbaijani identity card](https://en.wikipedia.org/wiki/Azerbaijani_identity_card)
- [Specification](spec/index.md)
- Lily Design System `azerbaycan-ferdi-identifikasiya-nomresi-input` and `azerbaycan-ferdi-identifikasiya-nomresi-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
