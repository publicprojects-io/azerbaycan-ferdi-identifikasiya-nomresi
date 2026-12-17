---
title: "Test vectors: Personal Identification Number (FIN) (Azerbaijan)"
identifier: azerbaycan-ferdi-identifikasiya-nomresi
version: 0.1.0
status: accepted
---

# Test vectors: Personal Identification Number (FIN) (Azerbaijan)

Every row is a test that an implementation MUST pass ([REQ-30](requirements.md#req-30),
[REQ-31](requirements.md#req-31)). The same vectors are in
[test-vectors.json](../test-vectors.json). Each comes from the reference implementation's
documentation and tests and is checked against it. Inputs are shown in backticks;
"(empty string)" is the empty string, and `\|` stands for a vertical bar.

## Worked examples

`Expected` is `Ok` (valid) or the error kind `validate(input)` reports. `Compact form` is
`compact(input)`.

| ID | Input | Expected | Compact form |
|---|---|---|---|
| <a id="tv-1"></a>TV-1 | `5VBK5VR` | `Ok` | `5VBK5VR` |
| <a id="tv-2"></a>TV-2 | `5VBK5V` | `Length` | `5VBK5V` |
| <a id="tv-3"></a>TV-3 | `5VBK5VO` | `Structure` | `5VBK5VO` |
| <a id="tv-4"></a>TV-4 | `5VBK5V0` | `Ok` | `5VBK5V0` |
| <a id="tv-5"></a>TV-5 | `§VBK5VR` | `Characters` | `§VBK5VR` |

## Compact examples

| ID | Input | `compact(input)` |
|---|---|---|
| <a id="cv-1"></a>CV-1 | `5VBK5VR` | `5VBK5VR` |
