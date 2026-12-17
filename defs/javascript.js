// ==== azerbaycan-ferdi-identifikasiya-nomresi
function validateCompact(s) {
    // Only digits and upper-case letters may appear.
    if (!isUpperAlnum(s)) return "Characters";
    // A FIN is exactly seven characters.
    if (s.length !== 7) return "Length";
    // The letter O is never issued, to avoid confusion with the digit 0: Structure.
    return s.includes("O") ? "Structure" : null;
}
// TESTS
test("covers worked cases", () => {
    assert.deepEqual(validate("5VBK5V"), { valid: false, error: "Length" });
    assert.deepEqual(validate("5VBK5VO"), { valid: false, error: "Structure" });
    assert.deepEqual(validate("5VBK5V0"), { valid: true });
});
