using System;
using System.IO;
using System.IO.Compression;
using System.Text;

using NUnit.Framework;

using uSync.BackOffice.Services;

namespace uSync.Tests.Services;

[TestFixture]
public class SyncZipExtractorTests
{
    private string _root = null!;
    private string _target = null!;

    [SetUp]
    public void SetUp()
    {
        _root = Path.Combine(Path.GetTempPath(), "usync-zip-tests", Guid.NewGuid().ToString("N"));
        _target = Path.Combine(_root, "target");
        Directory.CreateDirectory(_target);
    }

    [TearDown]
    public void TearDown()
    {
        if (Directory.Exists(_root)) Directory.Delete(_root, true);
    }

    private static ZipArchive MakeZip(params (string Name, string Content)[] entries)
    {
        var stream = new MemoryStream();
        using (var zip = new ZipArchive(stream, ZipArchiveMode.Create, true))
        {
            foreach (var (name, content) in entries)
            {
                using var writer = new StreamWriter(zip.CreateEntry(name).Open(), Encoding.UTF8);
                writer.Write(content);
            }
        }

        stream.Seek(0, SeekOrigin.Begin);
        return new ZipArchive(stream, ZipArchiveMode.Read);
    }

    [Test]
    public void Extracts_Files_Into_Target()
    {
        using var zip = MakeZip(("ContentTypes/home.config", "<Home />"), ("v17/usync.config", "<uSync />"));

        SyncZipExtractor.Extract(zip, _target);

        Assert.That(File.ReadAllText(Path.Combine(_target, "ContentTypes", "home.config")), Does.Contain("<Home />"));
        Assert.That(File.Exists(Path.Combine(_target, "v17", "usync.config")), Is.True);
    }

    [Test]
    public void Rejects_Entry_Outside_Target()
    {
        using var zip = MakeZip(("../evil.config", "x"));

        Assert.Throws<InvalidOperationException>(() => SyncZipExtractor.Extract(zip, _target));
        Assert.That(File.Exists(Path.Combine(_root, "evil.config")), Is.False);
    }

    [Test]
    public void Rejects_Entry_In_Sibling_Folder_Sharing_Name_Prefix()
    {
        // "target" is a prefix of "targetX" - a plain StartsWith check lets this through.
        using var zip = MakeZip(("../targetX/evil.config", "x"));

        Assert.Throws<InvalidOperationException>(() => SyncZipExtractor.Extract(zip, _target));
        Assert.That(Directory.Exists(Path.Combine(_root, "targetX")), Is.False);
    }

    [Test]
    public void Rejects_Archive_That_Expands_Past_Size_Limit()
    {
        // compresses to almost nothing, expands to 1MB.
        using var zip = MakeZip(("big.config", new string('a', 1024 * 1024)));

        Assert.Throws<InvalidOperationException>(() => SyncZipExtractor.Extract(zip, _target, maxUncompressedBytes: 1024));
    }

    [Test]
    public void Rejects_Archive_With_Too_Many_Entries()
    {
        using var zip = MakeZip(("a.config", "a"), ("b.config", "b"), ("c.config", "c"));

        Assert.Throws<InvalidOperationException>(() => SyncZipExtractor.Extract(zip, _target, maxEntries: 2));
    }
}
