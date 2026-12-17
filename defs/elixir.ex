# ==== azerbaycan-ferdi-identifikasiya-nomresi
defp validate_compact(s) do
  cond do
    # Only digits and upper-case letters may appear.
    not is_upper_alnum(s) -> {:error, :characters}
    # A FIN is exactly seven characters.
    byte_size(s) != 7 -> {:error, :length}
    # The letter O is never issued, to avoid confusion with the digit 0: Structure.
    String.contains?(s, "O") -> {:error, :structure}
    true -> :ok
  end
end
# TESTS
test "covers worked cases" do
  expect("5VBK5V", :length)
  expect("5VBK5VO", :structure)
  expect("5VBK5V0", :ok)
end
