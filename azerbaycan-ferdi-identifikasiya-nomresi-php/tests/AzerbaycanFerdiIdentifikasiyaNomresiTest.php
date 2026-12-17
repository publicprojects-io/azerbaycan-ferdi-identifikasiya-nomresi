<?php

declare(strict_types=1);

namespace PublicProjects\AzerbaycanFerdiIdentifikasiyaNomresi\Tests;

use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use PublicProjects\AzerbaycanFerdiIdentifikasiyaNomresi\ErrorKind;
use PublicProjects\AzerbaycanFerdiIdentifikasiyaNomresi\IdentifierException;
use PublicProjects\AzerbaycanFerdiIdentifikasiyaNomresi\AzerbaycanFerdiIdentifikasiyaNomresi;

final class AzerbaycanFerdiIdentifikasiyaNomresiTest extends TestCase
{
    /**
     * Every worked example in spec/index.md, with its documented result (null when valid).
     *
     * @return list<array{string, ?ErrorKind}>
     */
    public static function worked(): array
    {
        return [
            ['5VBK5VR', null],
            ['5VBK5V', ErrorKind::Length],
            ['5VBK5VO', ErrorKind::Structure],
            ['5VBK5V0', null],
            ['§VBK5VR', ErrorKind::Characters],
        ];
    }

    /**
     * Asserts the result of validate for one value; a null expected kind means valid.
     */
    private function expect(string $value, ?ErrorKind $expected): void
    {
        self::assertSame($expected, AzerbaycanFerdiIdentifikasiyaNomresi::validate($value), $value);
    }

    public function testExampleIsValidAndEveryConstructorAgrees(): void
    {
        $this->expect('5VBK5VR', null);
        self::assertTrue(AzerbaycanFerdiIdentifikasiyaNomresi::isValid('5VBK5VR'));
        $id = AzerbaycanFerdiIdentifikasiyaNomresi::parse('5VBK5VR');
        self::assertSame(AzerbaycanFerdiIdentifikasiyaNomresi::compact('5VBK5VR'), $id->value());
        self::assertSame('5VBK5VR', $id->value());
        self::assertSame($id->value(), (string) $id);
        $again = AzerbaycanFerdiIdentifikasiyaNomresi::tryParse('5VBK5VR');
        self::assertNotNull($again);
        self::assertTrue($id->equals($again));
        self::assertTrue($id->equals(AzerbaycanFerdiIdentifikasiyaNomresi::parse(AzerbaycanFerdiIdentifikasiyaNomresi::compact('5VBK5VR'))));
        self::assertFalse($id->equals($id->value()));
        self::assertSame('"5VBK5VR"', json_encode($id, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
    }

    #[DataProvider('worked')]
    public function testWorkedExamples(string $value, ?ErrorKind $expected): void
    {
        $this->expect($value, $expected);
        self::assertSame($expected === null, AzerbaycanFerdiIdentifikasiyaNomresi::isValid($value));
        if ($expected === null) {
            self::assertSame(AzerbaycanFerdiIdentifikasiyaNomresi::compact($value), AzerbaycanFerdiIdentifikasiyaNomresi::parse($value)->value());
        } else {
            try {
                AzerbaycanFerdiIdentifikasiyaNomresi::parse($value);
                self::fail('parse accepted an invalid value');
            } catch (IdentifierException $e) {
                self::assertSame($expected, $e->kind());
            }
            self::assertNull(AzerbaycanFerdiIdentifikasiyaNomresi::tryParse($value));
        }
    }

    #[DataProvider('worked')]
    public function testCompactIsIdempotent(string $value, ?ErrorKind $expected): void
    {
        $once = AzerbaycanFerdiIdentifikasiyaNomresi::compact($value);
        self::assertSame($once, AzerbaycanFerdiIdentifikasiyaNomresi::compact($once));
        $this->expect($once, $expected);
    }

    public function testValidationIsTotal(): void
    {
        $chars = preg_split('//u', '5VBK5VR', -1, PREG_SPLIT_NO_EMPTY);
        self::assertIsArray($chars);
        $n = count($chars);
        $values = [];
        for ($i = 0; $i < $n; $i++) {
            foreach (['é', '€', '𝟘', "\0", 'a', 'Z', '-', ' '] as $replacement) {
                $copy = $chars;
                $copy[$i] = $replacement;
                $values[] = implode('', $copy);
            }
        }
        for ($i = 0; $i + 1 < $n; $i++) {
            foreach (['é', 'ß', 'Ñ', '𝟘'] as $replacement) {
                $values[] = implode('', array_slice($chars, 0, $i)) . $replacement . implode('', array_slice($chars, $i + 2));
            }
        }
        for ($k = 0; $k < 40; $k++) {
            foreach (['0', '9', 'A', 'é', '€', '§'] as $c) {
                $values[] = str_repeat($c, $k);
            }
        }
        // Invalid UTF-8 is a PHP string too.
        $values[] = "\xff\xfe";
        foreach ($values as $value) {
            $result = AzerbaycanFerdiIdentifikasiyaNomresi::validate($value);
            self::assertSame($result === null, AzerbaycanFerdiIdentifikasiyaNomresi::isValid($value));
            $once = AzerbaycanFerdiIdentifikasiyaNomresi::compact($value);
            self::assertSame($once, AzerbaycanFerdiIdentifikasiyaNomresi::compact($once));
            self::assertSame($result, AzerbaycanFerdiIdentifikasiyaNomresi::validate($once));
        }
    }

    public function testErrorsNameTheRuleAndNeverEchoTheInput(): void
    {
        $this->expect('§VBK5VR', ErrorKind::Characters);
        try {
            AzerbaycanFerdiIdentifikasiyaNomresi::parse('§VBK5VR');
            self::fail('parse accepted an invalid value');
        } catch (IdentifierException $e) {
            self::assertSame(ErrorKind::Characters, $e->kind());
            self::assertSame(ErrorKind::Characters->description(), $e->getMessage());
            self::assertStringNotContainsString('§', $e->getMessage());
        }
        self::assertSame('the check digit or check letter does not match', ErrorKind::Checksum->description());
        self::assertSame(
            [ErrorKind::Characters, ErrorKind::Length, ErrorKind::Checksum, ErrorKind::Date, ErrorKind::Structure],
            ErrorKind::cases(),
        );
        foreach (ErrorKind::cases() as $kind) {
            self::assertSame($kind->name, $kind->value);
        }
    }

    // Scheme-specific cases, ported from the Rust crate's tests.

    public function testCoversWorkedCases(): void
    {
        $this->expect('5VBK5V', ErrorKind::Length);
        $this->expect('5VBK5VO', ErrorKind::Structure);
        $this->expect('5VBK5V0', null);
    }
}
