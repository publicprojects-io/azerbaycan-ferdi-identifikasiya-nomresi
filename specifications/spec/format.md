---
title: "Format: Personal Identification Number (FIN) (Azerbaijan)"
identifier: azerbaycan-ferdi-identifikasiya-nomresi
version: 0.1.1
status: accepted
---

# Format: Personal Identification Number (FIN) (Azerbaijan)

## Written format

Seven digits and upper-case letters that never change. The letter O is never used (only the digit 0). The number encodes nothing about the holder and no check character is published.

## Rules in brief

Seven digits and upper-case letters, the personal identification number (FIN) printed on the identity card. It never contains the letter O (only the digit 0), encodes nothing about the holder and has no published check character.

The rules are defined exactly, and in order, in [algorithm.md](algorithm.md).

## Normalization

`compact(value)` returns the form that is validated and stored.

The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.

Precisely: every space (U+0020), full stop `.`, hyphen-minus `-` and solidus `/` is removed, wherever it appears; every other character, including other whitespace, letters of any case and non-ASCII characters, is kept in order. See [`strip_separators`](algorithm.md#strip_separators).

`compact` is total (it returns for every string and never fails) and idempotent
(`compact(compact(x)) == compact(x)`). It decides nothing: whether the value is acceptable is
decided by `validate`, which reads `compact(value)`.

| Example | Input | `compact(input)` |
|---|---|---|
| [CV-1](test-vectors.md#cv-1) | `5VBK5VR` | `5VBK5VR` |

## Example

`5VBK5VR` is valid; its compact form is `5VBK5VR`.
