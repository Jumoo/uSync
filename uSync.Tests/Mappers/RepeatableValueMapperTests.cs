using System;
using System.Linq;
using System.Threading.Tasks;

using Microsoft.Extensions.Logging.Abstractions;

using Moq;

using NUnit.Framework;

using Umbraco.Cms.Core.Models;
using Umbraco.Cms.Core.Models.Blocks;
using Umbraco.Cms.Core.Serialization;
using Umbraco.Cms.Core.Services;
using Umbraco.Cms.Core.Strings;
using Umbraco.Cms.Infrastructure.Serialization;

using uSync.Core.Cache;
using uSync.Core.Mapping;
using uSync.Core.Mapping.Mappers;
using uSync.Core.Mapping.Tracking;
using uSync.Core.Serialization;

using UmbConstants = Umbraco.Cms.Core.Constants;

namespace uSync.Tests.Mappers;

/// <summary>
///  Umbraco joins the lines of a repeatable textstrings value with \n. the same lines
///  stored with \r\n (or written to a file that way) must give the same value, or a
///  report shows a change when there isn't one (#1345).
/// </summary>
[TestFixture]
public class RepeatableValueMapperTests
{
    private const string _unixLines = "one\ntwo\nthree";
    private const string _windowsLines = "one\r\ntwo\r\nthree";

    private static readonly string _editorAlias = UmbConstants.PropertyEditors.Aliases.MultipleTextstring;

    private IJsonSerializer _jsonSerializer;
    private IContentType _elementType;
    private IPropertyType _blockListPropertyType;
    private SyncValueMapperCollection _mappers;

    private static IShortStringHelper ShortStringHelper
        => new DefaultShortStringHelper(new DefaultShortStringHelperConfig());

    [SetUp]
    public void Setup()
    {
        _jsonSerializer = new SystemTextJsonSerializer(new DefaultJsonSerializerEncoderFactory());
        _elementType = BuildElementType();
        _mappers = BuildMapperCollection(_elementType);
        _blockListPropertyType = new PropertyType(ShortStringHelper, UmbConstants.PropertyEditors.Aliases.BlockList, ValueStorageType.Ntext)
        {
            Alias = "blocks",
            Variations = ContentVariation.Nothing
        };
    }

    [TestCase(_unixLines)]
    [TestCase(_windowsLines)]
    [TestCase("one\rtwo\rthree")]
    public async Task Export_WritesUnixLineEndings(string stored)
    {
        var exported = await _mappers.GetExportValueAsync(stored, _editorAlias);
        Assert.That(exported, Is.EqualTo(_unixLines));
    }

    [TestCase(_unixLines)]
    [TestCase(_windowsLines)]
    public async Task Import_StoresUnixLineEndings(string fileValue)
    {
        var propertyType = _elementType.PropertyTypes.First(x => x.Alias == "lines");
        var imported = await _mappers.GetImportValueAsync(fileValue, propertyType, new SyncSerializerOptions());
        Assert.That(imported?.ToString(), Is.EqualTo(_unixLines));
    }

    [Test]
    public async Task BlockListExport_SameLines_SameValue_WhateverTheStoredLineEndings()
    {
        var blockKey = Guid.NewGuid();

        var fromUnix = await _mappers.GetExportValueAsync(BuildBlockValue(blockKey, _unixLines), UmbConstants.PropertyEditors.Aliases.BlockList);
        var fromWindows = await _mappers.GetExportValueAsync(BuildBlockValue(blockKey, _windowsLines), UmbConstants.PropertyEditors.Aliases.BlockList);

        Assert.That(fromWindows, Is.EqualTo(fromUnix));
    }

    [Test]
    public async Task BlockListImport_WindowsFile_StoresWhatUmbracoSaves()
    {
        var blockKey = Guid.NewGuid();
        var fileValue = BuildBlockValue(blockKey, _windowsLines);

        var imported = (await _mappers.GetImportValueAsync(fileValue, _blockListPropertyType, new SyncSerializerOptions()))?.ToString();

        Assert.That(imported, Is.EqualTo(BuildBlockValue(blockKey, _unixLines)));
    }

    private string BuildBlockValue(Guid blockKey, string lines)
    {
        var propertyType = _elementType.PropertyTypes.First(x => x.Alias == "lines");
        var blockValue = new BlockListValue([new BlockListLayoutItem(blockKey)])
        {
            ContentData = [new BlockItemData(blockKey, _elementType.Key, _elementType.Alias)
            {
                Values = [new BlockPropertyValue { Alias = "lines", Value = lines, PropertyType = propertyType }]
            }],
            Expose = [new BlockItemVariation(blockKey, null, null)]
        };

        return _jsonSerializer.Serialize(blockValue);
    }

    private static IContentType BuildElementType()
    {
        var elementType = new ContentType(ShortStringHelper, -1)
        {
            Alias = "linesBlock",
            Name = "Lines Block",
            Key = Guid.NewGuid(),
            IsElement = true
        };

        elementType.AddPropertyType(new PropertyType(ShortStringHelper, _editorAlias, ValueStorageType.Ntext)
        {
            Alias = "lines",
            Name = "Lines"
        });

        return elementType;
    }

    private static SyncValueMapperCollection BuildMapperCollection(IContentType elementType)
    {
        var contentTypeService = new Mock<IContentTypeService>();
        contentTypeService.Setup(x => x.GetAsync(elementType.Key)).ReturnsAsync(elementType);

        var entityService = Mock.Of<IEntityService>();

        BlockListMapper blockMapper = null;
        var repeatableMapper = new RepeatableValueMapper(entityService);
        var mapperCollection = new Lazy<SyncValueMapperCollection>(() => new SyncValueMapperCollection(
            new SyncEntityCache(entityService, contentTypeService.Object),
            () => [blockMapper, repeatableMapper],
            new SyncMapperTrackerCollection(() => [])));

        blockMapper = new BlockListMapper(entityService, contentTypeService.Object, mapperCollection, NullLogger<BlockListMapper>.Instance);
        return mapperCollection.Value;
    }
}
