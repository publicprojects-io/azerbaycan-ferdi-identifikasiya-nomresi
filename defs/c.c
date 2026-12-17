// ==== azerbaycan-ferdi-identifikasiya-nomresi
static E validate_compact(const char *s, size_t n) {
    // Only digits and upper-case letters may appear.
    if (!is_upper_alnum(s, n)) {
        return E_CHARACTERS;
    }
    // A FIN is exactly seven characters.
    if (n != 7) {
        return E_LENGTH;
    }
    // The letter O is never issued, to avoid confusion with the digit 0: Structure.
    for (size_t i = 0; i < n; i++) {
        if (s[i] == 'O') {
            return E_STRUCTURE;
        }
    }
    return E_OK;
}
// TESTS
static void test_covers_worked_cases(void) {
    expect("5VBK5V", E_LENGTH);
    expect("5VBK5VO", E_STRUCTURE);
    expect("5VBK5V0", E_OK);
}
