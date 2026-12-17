// ==== azerbaycan-ferdi-identifikasiya-nomresi
/// The longest compact form a valid value can have.
const max_compact_length: usize = 7;

fn validateCompact(s: []const u8) ?ErrorKind {
    // Only digits and upper-case letters may appear.
    if (!isUpperAlnum(s)) return .characters;
    // A FIN is exactly seven characters.
    if (s.len != 7) return .length;
    // The letter O is never issued, to avoid confusion with the digit 0: Structure.
    if (std.mem.indexOfScalar(u8, s, 'O') != null) return .structure;
    return null;
}
// TESTS
test "covers_worked_cases" {
    try expect("5VBK5V", .length);
    try expect("5VBK5VO", .structure);
    try expect("5VBK5V0", null);
}
