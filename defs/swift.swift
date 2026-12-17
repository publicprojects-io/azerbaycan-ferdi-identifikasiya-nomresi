// ==== azerbaycan-ferdi-identifikasiya-nomresi
private func validateCompact(_ s: [UInt8]) -> ErrorKind? {
    // Only digits and upper-case letters may appear.
    if !isUpperAlnum(s) {
        return .characters
    }
    // A FIN is exactly seven characters.
    if s.count != 7 {
        return .length
    }
    // The letter O is never issued, to avoid confusion with the digit 0: Structure.
    if s.contains(UInt8(ascii: "O")) {
        return .structure
    }
    return nil
}
// TESTS
func testCoversWorkedCases() {
    expect("5VBK5V", .length)
    expect("5VBK5VO", .structure)
    expect("5VBK5V0", nil)
}
