# ==== azerbaycan-ferdi-identifikasiya-nomresi
def _validate_compact(s: str) -> ErrorKind | None:
    # Only digits and upper-case letters may appear.
    if not _is_upper_alnum(s):
        return ErrorKind.CHARACTERS
    # A FIN is exactly seven characters.
    if len(s) != 7:
        return ErrorKind.LENGTH
    # The letter O is never issued, to avoid confusion with the digit 0: Structure.
    return ErrorKind.STRUCTURE if "O" in s else None
# TESTS
def test_covers_worked_cases() -> None:
    expect("5VBK5V", ErrorKind.LENGTH)
    expect("5VBK5VO", ErrorKind.STRUCTURE)
    expect("5VBK5V0", None)
