// ==== azerbaycan-ferdi-identifikasiya-nomresi
private fun validateCompact(s: String): ErrorKind? {
    // Only digits and upper-case letters may appear.
    if (!isUpperAlnum(s)) {
        return ErrorKind.CHARACTERS
    }
    // A FIN is exactly seven characters.
    if (s.length != 7) {
        return ErrorKind.LENGTH
    }
    // The letter O is never issued, to avoid confusion with the digit 0: Structure.
    return if (s.indexOf('O') >= 0) ErrorKind.STRUCTURE else null
}
// TESTS
@Test
fun coversWorkedCases() {
    expect("5VBK5V", ErrorKind.LENGTH)
    expect("5VBK5VO", ErrorKind.STRUCTURE)
    expect("5VBK5V0", null)
}
