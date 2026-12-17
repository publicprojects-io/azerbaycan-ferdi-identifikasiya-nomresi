import { describe, expect, test } from "vitest";

import { compact, ERROR_MESSAGES, IdentifierError, isValid, validate, AzerbaycanFerdiIdentifikasiyaNomresi, type ValidationResult } from "../src/index.js";

/** Every worked example in spec/index.md, with its documented result. */
const WORKED: ReadonlyArray<readonly [string, ValidationResult]> = [
    ["5VBK5VR", { valid: true }],
    ["5VBK5V", { valid: false, error: "Length" }],
    ["5VBK5VO", { valid: false, error: "Structure" }],
    ["5VBK5V0", { valid: true }],
    ["§VBK5VR", { valid: false, error: "Characters" }],
];

describe("@publicprojects/azerbaycan-ferdi-identifikasiya-nomresi-with-typescript", () => {
    test("the documented example is valid, and every constructor agrees with validate", () => {
        expect(validate("5VBK5VR")).toEqual({ valid: true });
        expect(isValid("5VBK5VR")).toBe(true);
        const id = AzerbaycanFerdiIdentifikasiyaNomresi.parse("5VBK5VR");
        expect(id.value).toBe(compact("5VBK5VR"));
        expect(id.value).toBe("5VBK5VR");
        expect(String(id)).toBe(id.value);
        expect(JSON.parse(JSON.stringify(id))).toBe(id.value);
        expect(AzerbaycanFerdiIdentifikasiyaNomresi.tryParse("5VBK5VR")?.equals(id)).toBe(true);
        expect(id.equals(id)).toBe(true);
        expect(id.equals(AzerbaycanFerdiIdentifikasiyaNomresi.parse(compact("5VBK5VR")))).toBe(true);
        expect(id.equals(null)).toBe(false);
        expect(id.equals(undefined)).toBe(false);
        expect(id.equals(id.value)).toBe(false);
        expect(id.equals({})).toBe(false);
    });

    test.each(WORKED)("worked example %j", (value, expected) => {
        expect(validate(value)).toEqual(expected);
        expect(isValid(value)).toBe(expected.valid);
        if (expected.valid) {
            expect(AzerbaycanFerdiIdentifikasiyaNomresi.parse(value).value).toBe(compact(value));
        } else {
            expect(() => AzerbaycanFerdiIdentifikasiyaNomresi.parse(value)).toThrow(IdentifierError);
            try {
                AzerbaycanFerdiIdentifikasiyaNomresi.parse(value);
            } catch (error) {
                expect((error as IdentifierError).kind).toBe(expected.error);
            }
            expect(AzerbaycanFerdiIdentifikasiyaNomresi.tryParse(value)).toBeUndefined();
        }
    });

    test("compact is idempotent, and validating a value or its compact form agrees", () => {
        for (const [value] of WORKED) {
            const once = compact(value);
            expect(compact(once)).toBe(once);
            expect(validate(once)).toEqual(validate(value));
        }
    });

    test("validation is total: no string throws", () => {
        const example = [..."5VBK5VR"];
        for (let i = 0; i < example.length; i++) {
            for (const replacement of ["é", "€", "𝟘", "\u0000", "a", "Z", "-", " "]) {
                const chars = [...example];
                chars[i] = replacement;
                expect(() => validate(chars.join(""))).not.toThrow();
                expect(() => compact(chars.join(""))).not.toThrow();
            }
        }
        for (let i = 0; i + 1 < example.length; i++) {
            for (const replacement of ["é", "ß", "Ñ"]) {
                const chars = [...example];
                chars.splice(i, 2, replacement);
                expect(() => validate(chars.join(""))).not.toThrow();
            }
        }
        for (let n = 0; n < 40; n++) {
            for (const c of ["0", "9", "A", "é", "€", "§"]) {
                expect(() => validate(c.repeat(n))).not.toThrow();
            }
        }
        expect(() => validate("\ud800" + "5VBK5VR")).not.toThrow();
    });

    test("errors name the rule and never echo the input", () => {
        const result = validate("§VBK5VR");
        expect(result).toEqual({ valid: false, error: "Characters" });
        expect(() => AzerbaycanFerdiIdentifikasiyaNomresi.parse("§VBK5VR")).toThrow(IdentifierError);
        try {
            AzerbaycanFerdiIdentifikasiyaNomresi.parse("§VBK5VR");
        } catch (error) {
            expect(error).toBeInstanceOf(IdentifierError);
            expect((error as IdentifierError).kind).toBe("Characters");
            expect((error as IdentifierError).message).toBe(ERROR_MESSAGES.Characters);
            expect((error as IdentifierError).message).not.toContain("§");
        }
        expect(AzerbaycanFerdiIdentifikasiyaNomresi.tryParse("§VBK5VR")).toBeUndefined();
        expect(ERROR_MESSAGES.Checksum).toBe("the check digit or check letter does not match");
        expect(Object.isFrozen(ERROR_MESSAGES)).toBe(true);
    });

    test("a value that is not a string is a programming error", () => {
        expect(() => validate(42 as unknown as string)).toThrow(/^validate:/);
        expect(() => isValid(42 as unknown as string)).toThrow(/^isValid:/);
        expect(() => compact(null as unknown as string)).toThrow(/^compact:/);
        expect(() => AzerbaycanFerdiIdentifikasiyaNomresi.parse(undefined as unknown as string)).toThrow(/^AzerbaycanFerdiIdentifikasiyaNomresi\.parse:/);
        expect(() => AzerbaycanFerdiIdentifikasiyaNomresi.tryParse(undefined as unknown as string)).toThrow(/^AzerbaycanFerdiIdentifikasiyaNomresi\.tryParse:/);
    });
});

describe("@publicprojects/azerbaycan-ferdi-identifikasiya-nomresi-with-typescript: scheme-specific cases", () => {
    test("covers worked cases", () => {
        expect(validate("5VBK5V")).toEqual({ valid: false, error: "Length" });
        expect(validate("5VBK5VO")).toEqual({ valid: false, error: "Structure" });
        expect(validate("5VBK5V0")).toEqual({ valid: true });
    });
});
