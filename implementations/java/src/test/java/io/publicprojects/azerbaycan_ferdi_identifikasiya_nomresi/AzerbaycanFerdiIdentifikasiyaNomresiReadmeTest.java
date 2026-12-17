// The README's code examples, run as tests so that the README cannot drift from the code.
// Generated from the same snippets as the README.
package io.publicprojects.azerbaycan_ferdi_identifikasiya_nomresi;

import static org.junit.jupiter.api.Assertions.*;

import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.Test;

class AzerbaycanFerdiIdentifikasiyaNomresiReadmeTest {
    /** README: 1. Validate what the user typed */
    @Test
    void tutorial1() {
        String typed = "5VBK5VR";
        if (AzerbaycanFerdiIdentifikasiyaNomresi.validate(typed).isEmpty()) {
            // Accept the value.
        }
        assertTrue(AzerbaycanFerdiIdentifikasiyaNomresi.isValid(typed));
    }

    /** README: 2. Tell the user what is wrong */
    @Test
    void tutorial2() {
        java.util.function.Function<ErrorKind, String> message = error -> switch (error) {
                case CHARACTERS -> "This number contains characters that are not allowed.";
                case LENGTH -> "This number has the wrong number of characters.";
                case CHECKSUM -> "This number looks mistyped: its check digit does not match.";
                case DATE -> "The date of birth in this number is not a real date.";
                case STRUCTURE -> "This number does not follow the issuing rules.";
        };

        Optional<ErrorKind> error = AzerbaycanFerdiIdentifikasiyaNomresi.validate("\u00a7VBK5VR");
        assertEquals("This number contains characters that are not allowed.", error.map(message).orElse(""));
    }

    /** README: 3. Keep the validated value */
    @Test
    void tutorial3() {
        AzerbaycanFerdiIdentifikasiyaNomresi id = AzerbaycanFerdiIdentifikasiyaNomresi.parse("5VBK5VR");
        assertEquals("5VBK5VR", id.value());
        assertEquals("stored 7 characters", "stored " + id.value().length() + " characters");
    }

    /** README: 4. Normalize before storing */
    @Test
    void tutorial4() {
        assertEquals("5VBK5VR", AzerbaycanFerdiIdentifikasiyaNomresi.compact("5VBK5VR"));
    }

    /** README: 5. Check many values at once */
    @Test
    void tutorial5() {
        List<String> inputs = List.of("5VBK5VR", "\u00a7VBK5VR", "");
        List<String> accepted = inputs.stream().filter(AzerbaycanFerdiIdentifikasiyaNomresi::isValid).toList();
        assertEquals(List.of("5VBK5VR"), accepted);

        long problems = inputs.stream().map(AzerbaycanFerdiIdentifikasiyaNomresi::validate).filter(Optional::isPresent).count();
        assertEquals(2, problems);
    }

    /** README: 6. Catch an invalid value */
    @Test
    void tutorial6() {
        IdentifierException thrown = assertThrows(IdentifierException.class, () -> AzerbaycanFerdiIdentifikasiyaNomresi.parse("\u00a7VBK5VR"));
        assertEquals(ErrorKind.CHARACTERS, thrown.kind());
        assertTrue(AzerbaycanFerdiIdentifikasiyaNomresi.tryParse("\u00a7VBK5VR").isEmpty());
    }
}
