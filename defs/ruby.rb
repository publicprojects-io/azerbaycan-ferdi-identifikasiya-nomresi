# ==== azerbaycan-ferdi-identifikasiya-nomresi
def validate_compact(s)
  # Only digits and upper-case letters may appear.
  return :characters unless is_upper_alnum(s)
  # A FIN is exactly seven characters.
  return :length if s.length != 7

  # The letter O is never issued, to avoid confusion with the digit 0: Structure.
  s.include?("O") ? :structure : nil
end
# TESTS
def test_covers_worked_cases
  assert_kind "5VBK5V", :length
  assert_kind "5VBK5VO", :structure
  assert_kind "5VBK5V0", nil
end
