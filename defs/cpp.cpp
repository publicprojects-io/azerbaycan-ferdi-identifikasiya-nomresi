// ==== azerbaycan-ferdi-identifikasiya-nomresi
inline std::optional<error_kind> validate_compact(std::string_view s) {
    // Only digits and upper-case letters may appear.
    if (!is_upper_alnum(s)) {
        return error_kind::characters;
    }
    // A FIN is exactly seven characters.
    if (s.size() != 7) {
        return error_kind::length;
    }
    // The letter O is never issued, to avoid confusion with the digit 0: Structure.
    for (std::size_t i = 0; i < s.size(); ++i) {
        if (s[i] == 'O') {
            return error_kind::structure;
        }
    }
    return std::nullopt;
}
// TESTS
void test_covers_worked_cases() {
    expect("5VBK5V", error_kind::length);
    expect("5VBK5VO", error_kind::structure);
    expect("5VBK5V0", std::nullopt);
}
