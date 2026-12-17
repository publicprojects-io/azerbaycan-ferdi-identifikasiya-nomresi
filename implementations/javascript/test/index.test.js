import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { AzerbaycanFerdiIdentifikasiyaNomresi, compact, ERROR_MESSAGES, IdentifierError, isValid, validate } from "../src/index.js";

/** @typedef {import("../src/index.js").ValidationResult} ValidationResult */

/**
 * Every worked example in spec/index.md, with its documented result.
 *
 * @type {ReadonlyArray<readonly [string, ValidationResult]>}
 */
const WORKED = [
    ["5VBK5VR", { valid: true }],
    ["5VBK5V", { valid: false, error: "Length" }],
    ["5VBK5VO", { valid: false, error: "Structure" }],
    ["5VBK5V0", { valid: true }],
    ["§VBK5VR", { valid: false, error: "Characters" }],
];

describe("@publicprojects/azerbaycan-ferdi-identifikasiya-nomresi-with-javascript", () => {
    test("the documented example is valid, and every constructor agrees with validate", () => {
        assert.deepEqual(validate("5VBK5VR"), { valid: true });
        assert.equal(isValid("5VBK5VR"), true);
        const id = AzerbaycanFerdiIdentifikasiyaNomresi.parse("5VBK5VR");
        assert.equal(id.value, compact("5VBK5VR"));
        assert.equal(id.value, "5VBK5VR");
        assert.equal(String(id), id.value);
        assert.equal(JSON.parse(JSON.stringify(id)), id.value);
        assert.equal(AzerbaycanFerdiIdentifikasiyaNomresi.tryParse("5VBK5VR")?.equals(id), true);
        assert.equal(AzerbaycanFerdiIdentifikasiyaNomresi.parse(compact("5VBK5VR")).equals(id), true);
        assert.equal(id.equals(null), false);
        assert.equal(id.equals(undefined), false);
        assert.equal(id.equals(id.value), false);
        assert.equal(id.equals({}), false);
    });

    for (const [value, expected] of WORKED) {
        test(`worked example ${JSON.stringify(value)}`, () => {
            assert.deepEqual(validate(value), expected);
            assert.equal(isValid(value), expected.valid);
            if (expected.valid) {
                assert.equal(AzerbaycanFerdiIdentifikasiyaNomresi.parse(value).value, compact(value));
            } else {
                assert.throws(() => AzerbaycanFerdiIdentifikasiyaNomresi.parse(value), { name: "IdentifierError", kind: expected.error });
                assert.equal(AzerbaycanFerdiIdentifikasiyaNomresi.tryParse(value), undefined);
            }
        });
    }

    test("compact is idempotent, and validating a value or its compact form agrees", () => {
        for (const [value] of WORKED) {
            const once = compact(value);
            assert.equal(compact(once), once);
            assert.deepEqual(validate(once), validate(value));
        }
    });

    test("validation is total: no string throws", () => {
        const example = [..."5VBK5VR"];
        for (let i = 0; i < example.length; i++) {
            for (const replacement of ["é", "€", "𝟘", "\u0000", "a", "Z", "-", " "]) {
                const chars = [...example];
                chars[i] = replacement;
                assert.doesNotThrow(() => validate(chars.join("")));
                assert.doesNotThrow(() => compact(chars.join("")));
            }
        }
        for (let i = 0; i + 1 < example.length; i++) {
            for (const replacement of ["é", "ß", "Ñ", "𝟘"]) {
                const chars = [...example];
                chars.splice(i, 2, replacement);
                assert.doesNotThrow(() => validate(chars.join("")));
            }
        }
        for (let n = 0; n < 40; n++) {
            for (const c of ["0", "9", "A", "é", "€", "§"]) {
                assert.doesNotThrow(() => validate(c.repeat(n)));
            }
        }
        // A lone surrogate is a JavaScript string too.
        assert.doesNotThrow(() => validate("\ud800" + "5VBK5VR"));
    });

    test("errors name the rule and never echo the input", () => {
        assert.deepEqual(validate("§VBK5VR"), { valid: false, error: "Characters" });
        assert.throws(() => AzerbaycanFerdiIdentifikasiyaNomresi.parse("§VBK5VR"), IdentifierError);
        try {
            AzerbaycanFerdiIdentifikasiyaNomresi.parse("§VBK5VR");
            assert.fail("expected an IdentifierError");
        } catch (error) {
            assert.ok(error instanceof IdentifierError);
            assert.equal(error.kind, "Characters");
            assert.equal(error.message, ERROR_MESSAGES.Characters);
            assert.equal(error.message.includes("§"), false);
        }
        assert.equal(AzerbaycanFerdiIdentifikasiyaNomresi.tryParse("§VBK5VR"), undefined);
        assert.equal(ERROR_MESSAGES.Checksum, "the check digit or check letter does not match");
        assert.equal(Object.isFrozen(ERROR_MESSAGES), true);
    });

    test("a value that is not a string is a programming error", () => {
        // @ts-expect-error: a number is not a string.
        assert.throws(() => validate(42), { name: "TypeError", message: /^validate:/ });
        // @ts-expect-error: a number is not a string.
        assert.throws(() => isValid(42), { name: "TypeError", message: /^isValid:/ });
        // @ts-expect-error: null is not a string.
        assert.throws(() => compact(null), { name: "TypeError", message: /^compact:/ });
        // @ts-expect-error: undefined is not a string.
        assert.throws(() => AzerbaycanFerdiIdentifikasiyaNomresi.parse(undefined), { name: "TypeError", message: /^AzerbaycanFerdiIdentifikasiyaNomresi\.parse:/ });
        // @ts-expect-error: undefined is not a string.
        assert.throws(() => AzerbaycanFerdiIdentifikasiyaNomresi.tryParse(undefined), { name: "TypeError", message: /^AzerbaycanFerdiIdentifikasiyaNomresi\.tryParse:/ });
    });

    test("the constructor is private", () => {
        // @ts-expect-error: the constructor is private.
        assert.throws(() => new AzerbaycanFerdiIdentifikasiyaNomresi(Symbol("AzerbaycanFerdiIdentifikasiyaNomresi"), "5VBK5VR"), TypeError);
    });
});

describe("@publicprojects/azerbaycan-ferdi-identifikasiya-nomresi-with-javascript: scheme-specific cases", () => {
    test("covers worked cases", () => {
        assert.deepEqual(validate("5VBK5V"), { valid: false, error: "Length" });
        assert.deepEqual(validate("5VBK5VO"), { valid: false, error: "Structure" });
        assert.deepEqual(validate("5VBK5V0"), { valid: true });
    });
});
