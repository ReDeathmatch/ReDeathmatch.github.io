On a private AMX Mod X 1.10 server, add the project's `redm.inc` to your compiler includes. Keep ReDeathmatch installed and listed before your test add-on. The exercise only reads state. The pinned provider registers `redm_get_round_mode_id()`, but its `redm.inc` does not declare it, so this example declares that native explicitly. Do not assume that another ReDeathmatch build registers it.

```cpp
#include <amxmodx>
#include <redm>

native redm_get_round_mode_id();

public stock const PluginName[] = "ReDM mode check";
public stock const PluginVersion[] = "1.0";
public stock const PluginAuthor[] = "ReDeathmatch docs";
public stock const PluginURL[] = "https://redeathmatch.github.io/tutorials/read-active-round-mode/";
public stock const PluginDescription[] = "Print ReDeathmatch activation state and selected mode index.";

public plugin_init()
{
    register_srvcmd("redm_probe_mode", "CommandProbeMode");
}

public CommandProbeMode()
{
    new mode = redm_get_round_mode_id();
    server_print("[ReDM probe] active=%d mode=%d", redm_is_active(), mode);
    return PLUGIN_HANDLED;
}
```

Compile, place the resulting `.amxx` in `addons/amxmodx/plugins/`, add it after ReDeathmatch to an existing plugin list, and change map. Run `amxx plugins` to check both are running. Run `redm_probe_mode` in the server console, not in chat. In the base mode expect an active flag of `1` and index `-1`. With [sequential rotation](/guides/rotate-round-modes/), repeat after a completed round and its restart; the first selected entry has index `0`. The API can return a forced index, so the index alone is not proof that a queued change was already applied. Compare live CVars or equipment if that distinction matters.

If the add-on reports an unknown native, check the actual ReDeathmatch provider and version, not just the include used at compile time. Remove the test plugin from the list when finished. [Native registration](https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_api.inc#L9-L20) · [Index implementation](https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_round_modes.inc#L260-L277).
