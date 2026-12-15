using System;
using System.IO;
using System.IO.Compression;

namespace uSync.BackOffice.Services;

/// <summary>
///  extracts an uploaded uSync zip into a folder, refusing entries that
///  would land outside it and archives that expand past sane limits (zip bombs).
/// </summary>
internal static class SyncZipExtractor
{
    /// <summary>
    ///  most bytes the whole archive may expand to. counted from the bytes actually
    ///  written, not the sizes the archive claims, so a forged header can't get round it.
    /// </summary>
    internal const long MaxUncompressedBytes = 4L * 1024 * 1024 * 1024;

    /// <summary>
    ///  most entries an archive may hold. well above the file count of a very large site.
    /// </summary>
    internal const int MaxEntries = 500_000;

    internal static void Extract(ZipArchive zip, string target,
        long maxUncompressedBytes = MaxUncompressedBytes, int maxEntries = MaxEntries)
    {
        if (zip.Entries.Count > maxEntries)
            throw new InvalidOperationException($"Zip file contains too many entries (limit {maxEntries:N0})");

        // trailing separator, so "c:\temp\abc" doesn't also match "c:\temp\abcd\..."
        var fullTarget = Path.TrimEndingDirectorySeparator(Path.GetFullPath(target)) + Path.DirectorySeparatorChar;

        long written = 0;
        var buffer = new byte[81920];

        foreach (var entry in zip.Entries)
        {
            // things that might be folders.
            if (entry.Length == 0) continue;

            var filePath = entry.FullName
                .Replace(Path.AltDirectorySeparatorChar, Path.DirectorySeparatorChar)
                .Trim(Path.DirectorySeparatorChar);

            var destination = Path.GetFullPath(Path.Combine(fullTarget, filePath));
            if (!destination.StartsWith(fullTarget, StringComparison.Ordinal))
                throw new InvalidOperationException("Invalid file path");

            var destinationFolder = Path.GetDirectoryName(destination);
            if (destinationFolder is not null)
                Directory.CreateDirectory(destinationFolder);

            using var source = entry.Open();
            using var output = File.Create(destination);

            int read;
            while ((read = source.Read(buffer, 0, buffer.Length)) > 0)
            {
                written += read;
                if (written > maxUncompressedBytes)
                    throw new InvalidOperationException($"Zip file expands past the size limit ({maxUncompressedBytes:N0} bytes)");

                output.Write(buffer, 0, read);
            }
        }
    }
}
