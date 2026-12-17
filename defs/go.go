// ==== azerbaycan-ferdi-identifikasiya-nomresi
func validateCompact(s string) ErrorKind {
	// Only digits and upper-case letters may appear.
	if !isUpperAlnum(s) {
		return Characters
	}
	// A FIN is exactly seven characters.
	if len(s) != 7 {
		return Length
	}
	// The letter O is never issued, to avoid confusion with the digit 0: Structure.
	for i := 0; i < len(s); i++ {
		if s[i] == 'O' {
			return Structure
		}
	}
	return none
}
// TESTS
func TestCoversWorkedCases(t *testing.T) {
	expect(t, "5VBK5V", Length)
	expect(t, "5VBK5VO", Structure)
	expect(t, "5VBK5V0", none)
}
