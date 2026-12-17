// ==== azerbaycan-ferdi-identifikasiya-nomresi
private static E? ValidateCompact(string s)
{
    // Only digits and upper-case letters may appear.
    if (!IsUpperAlnum(s))
    {
        return E.Characters;
    }
    // A FIN is exactly seven characters.
    if (s.Length != 7)
    {
        return E.Length;
    }
    // The letter O is never issued, to avoid confusion with the digit 0: Structure.
    return s.Contains('O') ? E.Structure : null;
}
// TESTS
/// <summary>Covers worked cases.</summary>
[Fact]
public void CoversWorkedCases()
{
    Assert.Equal(E.Length, Id.Validate("5VBK5V"));
    Assert.Equal(E.Structure, Id.Validate("5VBK5VO"));
    Assert.Null(Id.Validate("5VBK5V0"));
}
