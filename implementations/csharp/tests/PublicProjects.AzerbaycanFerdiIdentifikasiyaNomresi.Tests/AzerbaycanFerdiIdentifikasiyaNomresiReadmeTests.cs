// The README's code examples, run as tests so that the README cannot drift from the code.
// Generated from the same snippets as the README.
using System.Linq;
using Xunit;

namespace PublicProjects.Tests;

public class AzerbaycanFerdiIdentifikasiyaNomresiReadmeTests
{
    /// <summary>README: 1. Validate what the user typed</summary>
    [Fact]
    public void Tutorial1()
    {
        var typed = "5VBK5VR";
        if (AzerbaycanFerdiIdentifikasiyaNomresi.Validate(typed) is null)
        {
            // Accept the value.
        }
        Assert.True(AzerbaycanFerdiIdentifikasiyaNomresi.IsValid(typed));
    }

    /// <summary>README: 2. Tell the user what is wrong</summary>
    [Fact]
    public void Tutorial2()
    {
        static string Message(AzerbaycanFerdiIdentifikasiyaNomresiError error) => error switch
        {
                AzerbaycanFerdiIdentifikasiyaNomresiError.Characters => "This number contains characters that are not allowed.",
                AzerbaycanFerdiIdentifikasiyaNomresiError.Length => "This number has the wrong number of characters.",
                AzerbaycanFerdiIdentifikasiyaNomresiError.Checksum => "This number looks mistyped: its check digit does not match.",
                AzerbaycanFerdiIdentifikasiyaNomresiError.Date => "The date of birth in this number is not a real date.",
                AzerbaycanFerdiIdentifikasiyaNomresiError.Structure => "This number does not follow the issuing rules.",
            _ => "This number is not valid.",
        };

        var error = AzerbaycanFerdiIdentifikasiyaNomresi.Validate("\u00a7VBK5VR");
        Assert.Equal("This number contains characters that are not allowed.", error is { } e ? Message(e) : "");
    }

    /// <summary>README: 3. Keep the validated value</summary>
    [Fact]
    public void Tutorial3()
    {
        static string Record(AzerbaycanFerdiIdentifikasiyaNomresi id) => $"stored {id.Value.Length} characters";

        var id = AzerbaycanFerdiIdentifikasiyaNomresi.Parse("5VBK5VR");
        Assert.Equal("5VBK5VR", id.Value);
        Assert.Equal("stored 7 characters", Record(id));
    }

    /// <summary>README: 4. Normalize before storing</summary>
    [Fact]
    public void Tutorial4()
    {
        Assert.Equal("5VBK5VR", AzerbaycanFerdiIdentifikasiyaNomresi.Compact("5VBK5VR"));
    }

    /// <summary>README: 5. Check many values at once</summary>
    [Fact]
    public void Tutorial5()
    {
        string[] inputs = ["5VBK5VR", "\u00a7VBK5VR", ""];
        var accepted = inputs.Where(AzerbaycanFerdiIdentifikasiyaNomresi.IsValid).ToArray();
        Assert.Equal(new[] { "5VBK5VR" }, accepted);

        var problems = inputs.Select(AzerbaycanFerdiIdentifikasiyaNomresi.Validate).Where(error => error is not null).ToArray();
        Assert.Equal(2, problems.Length);
    }

    /// <summary>README: 6. Catch an invalid value</summary>
    [Fact]
    public void Tutorial6()
    {
        var thrown = Assert.Throws<AzerbaycanFerdiIdentifikasiyaNomresiException>(() => AzerbaycanFerdiIdentifikasiyaNomresi.Parse("\u00a7VBK5VR"));
        Assert.Equal(AzerbaycanFerdiIdentifikasiyaNomresiError.Characters, thrown.Error);
        Assert.False(AzerbaycanFerdiIdentifikasiyaNomresi.TryParse("\u00a7VBK5VR", out _));
    }
}
