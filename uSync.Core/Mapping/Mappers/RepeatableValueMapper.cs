using Umbraco.Cms.Core;
using Umbraco.Cms.Core.Services;

using uSync.Core.Extensions;
using uSync.Core.Serialization;

namespace uSync.Core.Mapping;

/// <summary>
///  keeps the line breaks in a repeatable textstrings value as \n.
/// </summary>
/// <remarks>
///  Umbraco saves the lines joined with \n (and reads \r\n, \r or \n). Values
///  can reach the database with \r\n too (older versions of this mapper put
///  them there), so we write \n on export and on import, and the same lines
///  always give the same value whichever site or file they came from (#1345).
/// </remarks>
public class RepeatableValueMapper : SyncValueMapperBase, ISyncMapper
{
    public RepeatableValueMapper(IEntityService entityService)
        : base(entityService)
    { }

    public override string Name => "Repeatable Text Mapper";

    public override string[] Editors { get; } = [
        Constants.PropertyEditors.Aliases.MultipleTextstring
    ];

    public override async Task<string?> GetExportValueAsync(object value, string editorAlias)
    {
        var exportValue = await base.GetExportValueAsync(value, editorAlias);
        return NormaliseLineEndings(exportValue);
    }

    public override Task<string?> GetImportValueAsync(string value, string editorAlias, SyncSerializerOptions options)
    {
        return uSyncTaskHelper.FromResultOf<string?>(() =>
        {
            if (value.TryParseToJsonNode(out var json) && json != null)
            {
                if (json.TrySerializeJsonString(out var result) && result != null)
                {
                    return result;
                }
            }

            return NormaliseLineEndings(value);
        });
    }

    private static string? NormaliseLineEndings(string? value)
        => value?.Replace("\r\n", "\n").Replace('\r', '\n');
}
