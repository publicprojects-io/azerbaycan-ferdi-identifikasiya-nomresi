// ==== azerbaycan-ferdi-identifikasiya-nomresi
private static function validateCompact(string $s): ?ErrorKind
{
    // Only digits and upper-case letters may appear.
    if (!self::isUpperAlnum($s)) {
        return ErrorKind::Characters;
    }
    // A FIN is exactly seven characters.
    if (strlen($s) !== 7) {
        return ErrorKind::Length;
    }
    // The letter O is never issued, to avoid confusion with the digit 0: Structure.
    return str_contains($s, 'O') ? ErrorKind::Structure : null;
}
// TESTS
public function testCoversWorkedCases(): void
{
    $this->expect('5VBK5V', ErrorKind::Length);
    $this->expect('5VBK5VO', ErrorKind::Structure);
    $this->expect('5VBK5V0', null);
}
