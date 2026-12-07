using Asp.Versioning;

using Microsoft.AspNetCore.Mvc;

using Umbraco.Cms.Core;

using uSync.Backoffice.Management.Api.Models;
using uSync.Backoffice.Management.Api.Services;
using uSync.BackOffice.Services;

namespace uSync.Backoffice.Management.Api.Controllers.Actions;

[ApiVersion("1.0")]
[ApiExplorerSettings(GroupName = "Actions")]
public class uSyncActionsController : uSyncControllerBase
{
    private readonly ISyncManagementService _syncManagementService;

    public uSyncActionsController(ISyncManagementService syncManagementService)
    {
        _syncManagementService = syncManagementService;
    }

    [HttpGet("Actions")]
    [MapToApiVersion("1.0")]
    [ProducesResponseType(typeof(List<SyncActionGroup>), 200)]
    [Obsolete("This endpoint is deprecated, use ActionsBySet instead. will be removed in v18")]
    public async Task<List<SyncActionGroup>> GetActions()
    {
        return RemoveAdminOnlyButtons(await Task.FromResult(_syncManagementService.GetActions()));
    }

    [HttpGet("ActionsBySet")]
    [MapToApiVersion("1.0")]
    [ProducesResponseType(typeof(List<SyncActionGroup>), 200)]
    public async Task<List<SyncActionGroup>> GetActionsBySet(string setName)
    {
        return RemoveAdminOnlyButtons(await _syncManagementService.GetActionsAsync(setName));
    }

    /// <summary>
    ///  zip download and upload (the 'File' buttons) are admin only, so we
    ///  don't show them to users who would only get a 403 when they press them.
    /// </summary>
    /// <remarks>
    ///  matches the RequireAdminAccess policy on the Download and ProcessUpload endpoints.
    /// </remarks>
    private List<SyncActionGroup> RemoveAdminOnlyButtons(List<SyncActionGroup> groups)
    {
        if (User.IsInRole(Constants.Security.AdminGroupAlias)) return groups;

        foreach (var group in groups)
        {
            group.Buttons = RemoveFileButtons(group.Buttons);
        }

        return groups;
    }

    private static List<SyncActionButton> RemoveFileButtons(List<SyncActionButton> buttons)
        => [.. buttons
            .Where(x => x.File is false)
            .Select(x => new SyncActionButton
            {
                Key = x.Key,
                Label = x.Label,
                Look = x.Look,
                Color = x.Color,
                Force = x.Force,
                Clean = x.Clean,
                File = x.File,
                Children = RemoveFileButtons(x.Children)
            })];

    [HttpGet("GetSyncFileInfo")]
    [MapToApiVersion("1.0")]
    [ProducesResponseType(typeof(SyncFileVersionCheckResult), 200)]
    public async Task<SyncFileVersionCheckResult> GetSyncFileInfo()
        => await _syncManagementService.GetSyncFileInfo();

}
