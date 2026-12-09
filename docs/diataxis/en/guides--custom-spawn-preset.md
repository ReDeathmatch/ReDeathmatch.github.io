## When to edit points and when to write a style

**Keep the built-in `preset` style if you only need to move, add or delete points on a map.** For example, on `de_dust2` FFA, players may keep spawning near the same doors while other areas go unused. Open `redm_edit_spawns` as an administrator, edit the points, then run the command again to save the map's list to `addons/amxmodx/data/redm/de_dust2.spawns.json`. No new plugin is needed. See the [spawn editor tutorial](/tutorials/check-spawn-editor/).

**Write a style when the choice depends on who is respawning or on the current round state.** In a private drill, for example, bots should start at CT spawn while humans keep the game's normal placement. This would bunch bots together in public FFA, but it makes a drill repeatable. In ReDM 1.0.0-b11, the editor saves `group` in the map JSON, but the built-in `preset` does not use it to pick a point. Adding a group name alone cannot change that rule.

## Example: start bots at CT spawn

The addon registers `practice_ct` with [`redm_addstyle`](/reference/natives/#redm_addstyle). For a bot in FFA it finds the first open stock CT spawn (`info_player_start`), checks that a standing player fits, then sets the position and view angles. The map provides the coordinates; you do not need to hard-code them.

```cpp title="redm_practice_ct.sma"
#include <amxmodx>
#include <engine>
#include <fakemeta>
#include <json>
#include <redm>

public stock const PluginName[] = "ReDM: CT-side bot practice";
public stock const PluginVersion[] = "1.0";
public stock const PluginAuthor[] = "ReDeathmatch Docs";
public stock const PluginURL[] = "https://redeathmatch.github.io/";
public stock const PluginDescription[] = "Places training bots at free CT spawns.";

public plugin_init()
{
    redm_addstyle("practice_ct", "SpawnPracticeBot");
}

public bool:SpawnPracticeBot(const player)
{
    if (!is_user_bot(player) || !get_cvar_num("mp_freeforall"))
    {
        return false;
    }

    new spot = 0;
    new trace = create_tr2();
    new Float:origin[3], Float:angles[3];

    while ((spot = find_ent_by_class(spot, "info_player_start")) > 0)
    {
        pev(spot, pev_origin, origin);
        origin[2] += 1.0;

        engfunc(EngFunc_TraceHull, origin, origin, DONT_IGNORE_MONSTERS,
                HULL_HUMAN, player, trace);
        if (get_tr2(trace, TR_StartSolid) || get_tr2(trace, TR_AllSolid))
        {
            continue;
        }

        pev(spot, pev_angles, angles);
        engfunc(EngFunc_SetOrigin, player, origin);
        set_pev(player, pev_angles, angles);
        set_pev(player, pev_v_angle, angles);
        set_pev(player, pev_fixangle, 1);
        set_pev(player, pev_velocity, Float:{0.0, 0.0, 0.0});
        set_pev(player, pev_punchangle, Float:{0.0, 0.0, 0.0});
        free_tr2(trace);
        return true;
    }

    free_tr2(trace);
    return false;
}
```

## Install and test

1. Save the example as `redm_practice_ct.sma`. Compile it with AMX Mod X 1.10 and the ReDeathmatch includes from your installed release. Copy `redm_practice_ct.amxx` to `addons/amxmodx/plugins/` and append it to `addons/amxmodx/configs/plugins-redm.ini`. Change the map, then check `amxx list`.
2. On a test server with bots already working, run these server-console commands:

   ```text
   mp_freeforall 1
   redm_spawn_preset "practice_ct"
   ```

3. Trigger a **respawn** for a bot and a human. The bot should use an open CT point; the human should remain on the game's normal path. To test the failure path, occupy every suitable CT spawn on a small test map: the addon should defer instead of putting the bot inside another player.
4. To keep the settings for one map, put `"redm_spawn_preset": "practice_ct"` and `"mp_freeforall": "1"` in the `cvars` object of its [complete map config](/guides/change-map-config/). To restore the stock ReDM style, set `redm_spawn_preset "preset"` and revert the config entry if you changed it.

### What the callback result means

`true` means the addon has already placed the player; ReDM skips normal placement. `false` leaves the decision to ReGameDLL; it does **not** retry the built-in `preset` style. ReDM also leaves placement to the game for a just-connected client. See the [b11 spawn manager source](https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/1.0.0-b11/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_spawn_manager.inc#L39-L50) and [spawn ownership explanation](/explanation/spawn-ownership/).

The example deliberately takes the first open point and does not replicate the built-in `preset` distance or visibility checks. For a public server that needs varied respawns, start with the built-in style and the editor. The example compiled without warnings on AMX Mod X 1.10.0.5490 with the ReDM b11 includes; use the steps above to test it on your map.
