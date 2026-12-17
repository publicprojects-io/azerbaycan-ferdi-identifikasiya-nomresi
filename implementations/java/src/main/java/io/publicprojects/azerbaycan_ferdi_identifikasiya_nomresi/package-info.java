/**
 * Validate the Personal Identification Number (FIN) of Azerbaijan (Fərdi İdentifikasiya Nömrəsi (FİN)).
 *
 * <p>Seven digits and upper-case letters that never change. The letter O is never used (only the digit
 * 0). The number encodes nothing about the holder and no check character is published.
 *
 * <p>Seven digits and upper-case letters, the personal identification number (FIN) printed on the
 * identity card. It never contains the letter O (only the digit 0), encodes nothing about the
 * holder and has no published check character.
 *
 * <p>The rules are tried in order and the first one broken is reported:
 *
 * <ul>
 *   <li>{@link ErrorKind#CHARACTERS}: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.</li>
 *   <li>{@link ErrorKind#LENGTH}: too few or too many characters once separators are removed.</li>
 *   <li>{@link ErrorKind#STRUCTURE}: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.</li>
 * </ul>
 *
 * <p>Nothing is repaired: a value is never trimmed to length, padded, re-cased or guessed. A
 * value that passes is well formed; it does not prove that the identifier was issued.
 *
 * <p>This package is the Java twin of the Rust crate {@code azerbaycan-ferdi-identifikasiya-nomresi}: same rules, same error
 * kinds, same worked examples. The contract is in {@code spec/index.md}.
 */
package io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi;
