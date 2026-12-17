---
title: "Identifier: Personal Identification Number (FIN) (Azerbaijan)"
identifier: azerbaycan-ferdi-identifikasiya-nomresi
version: 0.1.1
status: accepted
---

# Identifier: Personal Identification Number (FIN) (Azerbaijan)

| | |
|---|---|
| Country | Azerbaijan |
| Country (native) | Azərbaycan |
| ISO 3166 code | `AZ` |
| Identifier | Personal Identification Number (FIN) |
| Native name | Fərdi İdentifikasiya Nömrəsi (FİN) |
| Check digit | none published; format rules only |
| Error kinds reported | `Characters`, `Length`, `Structure` |

## Description

Seven digits and upper-case letters that never change. The letter O is never used (only the digit 0). The number encodes nothing about the holder and no check character is published.

## Where it is found

Printed on the identity card as "Personal No", and in the machine-readable zone of older cards and passports; asked for by e-government services (ASAN, SİMA) and courier and customs services.

## Validation is not verification

A value that passes `validate` is well formed. Only the issuing authority can say whether it was
issued, whether it is current, and to whom it belongs.

## References

- [Azerbaijani identity card](https://en.wikipedia.org/wiki/Azerbaijani_identity_card)
- Lily Design System `azerbaycan-ferdi-identifikasiya-nomresi-input` and `azerbaycan-ferdi-identifikasiya-nomresi-view` components, whose documented format
  and validator the family follows.
- The reference implementation, the Rust crate [`azerbaycan-ferdi-identifikasiya-nomresi`](https://github.com/publicprojects-io/azerbaycan-ferdi-identifikasiya-nomresi/tree/main/implementations/rust).
