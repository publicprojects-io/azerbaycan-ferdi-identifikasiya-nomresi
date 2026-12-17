/**
 * @file azerbaycan_ferdi_identifikasiya_nomresi.h
 * @brief Validate the Personal Identification Number (FIN) of Azerbaijan (Fərdi İdentifikasiya
 *     Nömrəsi (FİN)).
 *
 * Seven digits and upper-case letters that never change. The letter O is never used (only the digit
 * 0). The number encodes nothing about the holder and no check character is published.
 *
 * Seven digits and upper-case letters, the personal identification number (FIN) printed on the
 * identity card. It never contains the letter O (only the digit 0), encodes nothing about the
 * holder and has no published check character.
 *
 * The rules are tried in order and the first one broken is reported:
 *
 * - AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_CHARACTERS: a character outside the identifier's
 *   alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
 * - AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_LENGTH: too few or too many characters once separators
 *   are removed.
 * - AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_STRUCTURE: a rule of the scheme is broken, such as an
 *   unassigned prefix, a reserved block, a region code that does not exist, or a serial that is
 *   never issued.
 *
 * Nothing is repaired: a value is never trimmed to length, padded, re-cased or guessed. A value
 * that passes is well formed; it does not prove that the identifier was issued.
 *
 * Strings are NUL-terminated and read as bytes (UTF-8), exactly as the Rust crate reads its
 * &str. Every function is total: it returns for any string of any length and any bytes, never
 * reads or writes out of bounds, and keeps no state, so it is safe to call from any thread.
 *
 * This library is the C twin of the Rust crate azerbaycan-ferdi-identifikasiya-nomresi: same rules,
 * same error kinds, same worked examples. The contract is in spec/index.md.
 */
#ifndef AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_H
#define AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_H

#include <stdbool.h>
#include <stddef.h>

#ifdef __cplusplus
extern "C" {
#endif

/**
 * The result of validation: AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_OK, or why the identifier
 * failed (which rule it broke).
 *
 * The error kinds are the same in every identifier library of this family, and match the Rust
 * crates' Error variants. Describe one with azerbaycan_ferdi_identifikasiya_nomresi_describe(); the
 * description never contains any part of the input, so it is safe to log.
 */
typedef enum azerbaycan_ferdi_identifikasiya_nomresi_result {
    /** Every rule passes: the value is well formed. */
    AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_OK = 0,
    /**
     * Characters: Characters that cannot appear in this identifier. For this identifier: a
     * character outside the identifier's alphabet, such as a letter where only digits belong, a
     * lower-case letter, or a symbol.
     */
    AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_CHARACTERS = 1,
    /**
     * Length: The wrong number of characters. For this identifier: too few or too many characters
     * once separators are removed.
     */
    AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_LENGTH = 2,
    /**
     * Checksum: The check digit or check letter does not match. Never reported by this identifier;
     * it exists so that every identifier package has the same error kinds.
     */
    AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_CHECKSUM = 3,
    /**
     * Date: An embedded date of birth that is not a real calendar date. Never reported by this
     * identifier; it exists so that every identifier package has the same error kinds.
     */
    AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_DATE = 4,
    /**
     * Structure: Another structural rule of the scheme (an unassigned prefix, a reserved block, an
     * impossible serial). For this identifier: a rule of the scheme is broken, such as an
     * unassigned prefix, a reserved block, a region code that does not exist, or a serial that is
     * never issued.
     */
    AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_STRUCTURE = 5,
} azerbaycan_ferdi_identifikasiya_nomresi_result;

/**
 * The size of azerbaycan_ferdi_identifikasiya_nomresi_value::compact: longer than the compact form
 * of any valid value.
 */
#define AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_VALUE_CAPACITY 64

/**
 * A Personal Identification Number (FIN) (Azerbaijan) that has passed
 * azerbaycan_ferdi_identifikasiya_nomresi_validate(), held in its compact form. Make one with
 * azerbaycan_ferdi_identifikasiya_nomresi_parse(); two spellings of one identifier give equal
 * compact strings (compare them with strcmp).
 */
typedef struct azerbaycan_ferdi_identifikasiya_nomresi_value {
    /** The compact form, NUL-terminated. */
    char compact[AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_VALUE_CAPACITY];
} azerbaycan_ferdi_identifikasiya_nomresi_value;

/**
 * Validates a Personal Identification Number (FIN) (Azerbaijan). The value is first reduced to its
 * compact form (see azerbaycan_ferdi_identifikasiya_nomresi_compact()); the rules then run in order
 * and the first one broken is returned. A passing value is well formed; it is not proof that the
 * identifier was issued.
 *
 * @param value A NUL-terminated string, read as UTF-8 bytes. NULL is rejected as
 *              AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_CHARACTERS.
 * @return AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_OK when every rule passes, otherwise the kind of
 *     the first rule broken.
 */
azerbaycan_ferdi_identifikasiya_nomresi_result azerbaycan_ferdi_identifikasiya_nomresi_validate(const char *value);

/**
 * True when azerbaycan_ferdi_identifikasiya_nomresi_validate() returns
 * AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_OK.
 *
 * @param value A NUL-terminated string, or NULL (which is not valid).
 */
bool azerbaycan_ferdi_identifikasiya_nomresi_is_valid(const char *value);

/**
 * As azerbaycan_ferdi_identifikasiya_nomresi_validate(), for a string given by its bytes and length
 * rather than NUL-terminated, so
 * it may contain NUL bytes (which no identifier allows).
 *
 * @param value  The bytes of the string; NULL is rejected as
 *               AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_CHARACTERS.
 * @param length The number of bytes.
 */
azerbaycan_ferdi_identifikasiya_nomresi_result azerbaycan_ferdi_identifikasiya_nomresi_validate_n(const char *value, size_t length);

/**
 * True when azerbaycan_ferdi_identifikasiya_nomresi_validate_n() returns
 * AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_OK.
 *
 * @param value  The bytes of the string, or NULL (which is not valid).
 * @param length The number of bytes.
 */
bool azerbaycan_ferdi_identifikasiya_nomresi_is_valid_n(const char *value, size_t length);

/**
 * Writes the form that is validated and stored. The identifier with its separators (space, dot,
 * dash, slash) removed; nothing else is touched. It never fails: validation, not normalization,
 * decides whether a value is acceptable. Applying it twice gives the same result as applying it
 * once.
 *
 * It behaves like snprintf: it returns the length of the whole compact form (without the NUL)
 * and, when out_size is not zero, writes as much of it as fits in out_size - 1 bytes followed by
 * a NUL. The result was cut short exactly when the return value is out_size or more; a cut may
 * fall inside a multi-byte character. Nothing is written when out_size is zero.
 *
 * @param value    A NUL-terminated string; NULL compacts to the empty string.
 * @param out      The buffer to write to; may be NULL (nothing is written).
 * @param out_size The size of out in bytes.
 * @return The length of the compact form, which may be more than out_size - 1.
 */
size_t azerbaycan_ferdi_identifikasiya_nomresi_compact(const char *value, char *out, size_t out_size);

/**
 * As azerbaycan_ferdi_identifikasiya_nomresi_compact(), for a string given by its bytes and length
 * rather than NUL-terminated. A NUL
 * byte in the value is kept in the compact form like any other non-separator byte, so use the
 * returned length rather than strlen on the result.
 *
 * @param value    The bytes of the string; NULL compacts to the empty string.
 * @param length   The number of bytes.
 * @param out      The buffer to write to; may be NULL (nothing is written).
 * @param out_size The size of out in bytes.
 * @return The length of the compact form, which may be more than out_size - 1.
 */
size_t azerbaycan_ferdi_identifikasiya_nomresi_compact_n(const char *value, size_t length, char *out, size_t out_size);

/**
 * Validates the value as azerbaycan_ferdi_identifikasiya_nomresi_validate() does and, when it is
 * valid, keeps its compact form.
 *
 * @param value A NUL-terminated string, or NULL (rejected as
 *              AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_CHARACTERS).
 * @param out   Receives the compact form when the result is
 *              AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_OK, and the empty string
 *              otherwise; NULL is rejected as AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_CHARACTERS.
 * @return The same result as azerbaycan_ferdi_identifikasiya_nomresi_validate().
 */
azerbaycan_ferdi_identifikasiya_nomresi_result azerbaycan_ferdi_identifikasiya_nomresi_parse(const char *value, azerbaycan_ferdi_identifikasiya_nomresi_value *out);

/**
 * A short lower-case description of a result, the same text as the Rust crate's Display for
 * the matching Error (and "valid" for AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_OK). It never
 * contains any part of the input.
 *
 * @param result A azerbaycan_ferdi_identifikasiya_nomresi_result value.
 * @return A static string; "unknown result" for a value outside the enum.
 */
const char *azerbaycan_ferdi_identifikasiya_nomresi_describe(azerbaycan_ferdi_identifikasiya_nomresi_result result);

#ifdef __cplusplus
}
#endif

#endif /* AZERBAYCAN_FERDI_IDENTIFIKASIYA_NOMRESI_H */
