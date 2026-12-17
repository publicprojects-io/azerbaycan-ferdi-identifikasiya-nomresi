// ==== azerbaycan-ferdi-identifikasiya-nomresi
function validateCompact(s: string): ErrorKind | null {
    // Only digits and upper-case letters may appear.
    if (!isUpperAlnum(s)) return "Characters";
    // A FIN is exactly seven characters.
    if (s.length !== 7) return "Length";
    // The letter O is never issued, to avoid confusion with the digit 0: Structure.
    return s.includes("O") ? "Structure" : null;
}
// TESTS
test("covers worked cases", () => {
    expect(validate("5VBK5V")).toEqual({ valid: false, error: "Length" });
    expect(validate("5VBK5VO")).toEqual({ valid: false, error: "Structure" });
    expect(validate("5VBK5V0")).toEqual({ valid: true });
});
