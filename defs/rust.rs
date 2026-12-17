// ==== azerbaycan-ferdi-identifikasiya-nomresi
// EXAMPLE: "5VBK5VR"
/// Seven digits and upper-case letters, the personal identification number (FIN) printed on
/// the identity card. It never contains the letter O (only the digit 0), encodes nothing about
/// the holder and has no published check character.
fn validate_compact(s: &str) -> Result<(), E> {
    // Only digits and upper-case letters may appear.
    if !is_upper_alnum(s) {
        return Err(E::Characters);
    }
    // A FIN is exactly seven characters.
    if s.len() != 7 {
        return Err(E::Length);
    }
    // The letter O is never issued, to avoid confusion with the digit 0: Structure.
    if s.contains('O') { Err(E::Structure) } else { Ok(()) }
}
// TESTS
#[test]
fn covers_worked_cases() {
    assert_eq!(validate("5VBK5V"), Err(E::Length));
    assert_eq!(validate("5VBK5VO"), Err(E::Structure));
    assert_eq!(validate("5VBK5V0"), Ok(()));
}
