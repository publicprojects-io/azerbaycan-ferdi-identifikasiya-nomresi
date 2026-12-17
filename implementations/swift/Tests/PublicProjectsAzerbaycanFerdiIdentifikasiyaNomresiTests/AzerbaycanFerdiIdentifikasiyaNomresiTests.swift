import Foundation
import XCTest
import PublicProjectsAzerbaycanFerdiIdentifikasiyaNomresi

final class AzerbaycanFerdiIdentifikasiyaNomresiTests: XCTestCase {
    /// Every worked example in spec/index.md, with its documented result (nil when valid).
    let worked: [(String, ErrorKind?)] = [
        ("5VBK5VR", nil),
        ("5VBK5V", .length),
        ("5VBK5VO", .structure),
        ("5VBK5V0", nil),
        ("§VBK5VR", .characters),
    ]

    /// Asserts the result of `validate` for one value; nil means valid.
    func expect(_ value: String, _ want: ErrorKind?, file: StaticString = #filePath, line: UInt = #line) {
        XCTAssertEqual(AzerbaycanFerdiIdentifikasiyaNomresi.validate(value), want, "validate(\(value.debugDescription))", file: file, line: line)
    }

    /// Asserts that two strings have the same UTF-8 bytes (String == would allow canonical
    /// equivalents).
    func sameBytes(_ a: String, _ b: String, file: StaticString = #filePath, line: UInt = #line) {
        XCTAssertEqual(Array(a.utf8), Array(b.utf8), "\(a.debugDescription) != \(b.debugDescription)", file: file, line: line)
    }

    func testExampleIsValidAndEveryConstructorAgrees() throws {
        expect("5VBK5VR", nil)
        XCTAssertTrue(AzerbaycanFerdiIdentifikasiyaNomresi.isValid("5VBK5VR"))
        let id = try AzerbaycanFerdiIdentifikasiyaNomresi.parse("5VBK5VR")
        sameBytes(id.value, AzerbaycanFerdiIdentifikasiyaNomresi.compact("5VBK5VR"))
        sameBytes(id.value, "5VBK5VR")
        sameBytes(id.description, id.value)
        XCTAssertEqual(AzerbaycanFerdiIdentifikasiyaNomresi("5VBK5VR"), id)
        XCTAssertEqual(AzerbaycanFerdiIdentifikasiyaNomresi(id.description), id)
        XCTAssertEqual(try AzerbaycanFerdiIdentifikasiyaNomresi.parse(AzerbaycanFerdiIdentifikasiyaNomresi.compact("5VBK5VR")), id, "two spellings of one identifier differ")
        XCTAssertEqual(Set([id, try AzerbaycanFerdiIdentifikasiyaNomresi.parse(AzerbaycanFerdiIdentifikasiyaNomresi.compact("5VBK5VR"))]).count, 1)
        XCTAssertFalse(id < id)
        let data = try JSONEncoder().encode([id])
        let encoder = JSONEncoder()
        encoder.outputFormatting = .withoutEscapingSlashes
        XCTAssertEqual(String(decoding: try encoder.encode([id]), as: UTF8.self), "[\"5VBK5VR\"]")
        XCTAssertEqual(try JSONDecoder().decode([AzerbaycanFerdiIdentifikasiyaNomresi].self, from: data), [id])
        XCTAssertThrowsError(try JSONDecoder().decode([AzerbaycanFerdiIdentifikasiyaNomresi].self, from: Data("[\"§VBK5VR\"]".utf8)))
    }

    func testWorkedExamples() {
        for (value, want) in worked {
            expect(value, want)
            XCTAssertEqual(AzerbaycanFerdiIdentifikasiyaNomresi.isValid(value), want == nil, "isValid(\(value.debugDescription)) disagrees with validate")
            XCTAssertEqual(AzerbaycanFerdiIdentifikasiyaNomresi(value) == nil, want != nil)
            do {
                let id = try AzerbaycanFerdiIdentifikasiyaNomresi.parse(value)
                XCTAssertNil(want, "parse(\(value.debugDescription)) accepted")
                sameBytes(id.value, AzerbaycanFerdiIdentifikasiyaNomresi.compact(value))
            } catch {
                XCTAssertEqual(error as? ErrorKind, want, "parse(\(value.debugDescription)) threw \(error)")
            }
        }
    }

    func testCompactIsIdempotent() {
        for (value, want) in worked {
            let once = AzerbaycanFerdiIdentifikasiyaNomresi.compact(value)
            sameBytes(AzerbaycanFerdiIdentifikasiyaNomresi.compact(once), once)
            expect(once, want)
        }
    }

    func testValidationIsTotal() {
        let scalars = Array("5VBK5VR".unicodeScalars)
        let replacements: [Unicode.Scalar] = ["é", "€", "𝟘", "\u{0}", "a", "Z", "-", " ", "\u{301}"]
        for i in scalars.indices {
            for r in replacements {
                var copied = scalars
                copied[i] = r
                let value = String(String.UnicodeScalarView(copied))
                _ = AzerbaycanFerdiIdentifikasiyaNomresi.validate(value)
                _ = AzerbaycanFerdiIdentifikasiyaNomresi.compact(value)
                _ = AzerbaycanFerdiIdentifikasiyaNomresi(value)
            }
        }
        for i in 0..<max(scalars.count - 1, 0) {
            for r in ["é", "ß", "Ñ", "𝟘", "e\u{301}", "🇬🇧"] {
                let value = String(String.UnicodeScalarView(scalars[..<i])) + r + String(String.UnicodeScalarView(scalars[(i + 2)...]))
                _ = AzerbaycanFerdiIdentifikasiyaNomresi.validate(value)
            }
        }
        for n in 0..<40 {
            for c in ["0", "9", "A", "é", "€", "§"] {
                _ = AzerbaycanFerdiIdentifikasiyaNomresi.validate(String(repeating: c, count: n))
            }
        }
        // Swift strings are always valid Unicode; decoding invalid UTF-8 gives U+FFFD.
        _ = AzerbaycanFerdiIdentifikasiyaNomresi.validate(String(decoding: [0xFF, 0xFE], as: UTF8.self))
    }

    func testErrorsNameTheRuleAndNeverEchoTheInput() {
        let error = AzerbaycanFerdiIdentifikasiyaNomresi.validate("§VBK5VR")
        XCTAssertEqual(error, .characters)
        XCTAssertEqual(error?.description, "characters that cannot appear in this identifier")
        XCTAssertFalse(String(describing: error).contains("§"))
        XCTAssertEqual(ErrorKind.checksum.description, "the check digit or check letter does not match")
        XCTAssertEqual(ErrorKind.allCases.map(\.rawValue), ["Characters", "Length", "Checksum", "Date", "Structure"])
    }

    // Scheme-specific cases, ported from the Rust crate's tests.

    func testCoversWorkedCases() {
        expect("5VBK5V", .length)
        expect("5VBK5VO", .structure)
        expect("5VBK5V0", nil)
    }
}
