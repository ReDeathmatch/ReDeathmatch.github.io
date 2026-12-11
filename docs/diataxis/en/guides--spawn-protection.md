Use a short protection window on a private test server to give freshly respawned players time to orient themselves. Test with two clients on **opposing teams** so friendly-fire rules do not mask the result. Follow the [map override guide](/guides/change-map-config/) to start from a working copy of the active configuration.

## Set the duration and the visible effect

Add or update these entries in the file's existing `cvars` object; keep the other entries:

```json
{
  "mp_respawn_immunitytime": "2.0",
  "mp_respawn_immunity_force_unset": "2",
  "mp_respawn_immunity_effects": "1",
  "redm_protection_color_t": "200 60 30 15",
  "redm_protection_color_ct": "30 110 210 15"
}
```

| What to change | Setting | What it controls |
| --- | --- | --- |
| Time after spawning | `mp_respawn_immunitytime` | Seconds of protection. A positive value enables the Game DLL's automatic spawn protection; `0` stops it being granted on new spawns. |
| End it before the timer | `mp_respawn_immunity_force_unset` | `0`: no input-based cancellation; `1`: a new movement, jump, crouch or attack input; `2`: a new primary or secondary attack input. |
| Show it to players | `mp_respawn_immunity_effects` | `1` shows effects; `0` hides them without disabling damage protection. |
| Choose the glow | `redm_protection_color_t`, `redm_protection_color_ct` | Four numbers: red, green, blue and glow amount. This is the model's glow, not a second immunity timer or model opacity. |

ReGameDLL_CS grants and removes protection. ReDeathmatch replaces the model effect with its team-colored glow while the mod is active and effects are enabled. The b11 config ships with [glow colors][default-colors] but does not set a protection duration in the default mode; check `mp_respawn_immunitytime` on your running server rather than inferring it from the glow settings.

## Verify timing and damage separately

1. Reload the test map. Check `redm_status` and the three `mp_respawn_immunity*` values in the server console.
2. Symptom too brief to see? Temporarily set the duration to `"5.0"`. Respawn one client; they should have a team-colored glow. Have the **other** client land a shot before the timer expires, then repeat after it expires. Compare the victim's health, not the visual effect alone.
3. At the next spawn, move without attacking; with the setting at `2`, movement should not cancel protection. Press primary or secondary attack to end it early, then verify that damage lands. The input, not a successful hit, is what cancels protection.
4. On another spawn, turn effects off but keep the duration positive and repeat the damage test. Restore the preferred values after the test. To roll back, restore your backup and reload the map.

If glow is missing but damage is blocked, check `mp_respawn_immunity_effects`, whether ReDeathmatch is active, and whether another plugin changes player rendering. If damage is blocked **after** expiry, verify the teams and other damage plugins. This protection covers player-sourced damage and falls in the [Game DLL's normal damage path][damage]; it is not a guarantee against every map hazard or custom damage system.

Sources: [ReGameDLL_CS grant][grant], [expiry and input checks][input], [active input flags][flags], [effect and timer updates][effects], [ReDeathmatch team glow][glow].

[default-colors]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/configs/redm/gamemode_deathmatch.json#L119-L121
[damage]: https://github.com/rehlds/ReGameDLL_CS/blob/856e0d2361cf1f07bc004ad1c7f9aa3871030d33/regamedll/dlls/player.cpp#L925-L934
[grant]: https://github.com/rehlds/ReGameDLL_CS/blob/856e0d2361cf1f07bc004ad1c7f9aa3871030d33/regamedll/dlls/multiplay_gamerules.cpp#L3846-L3857
[input]: https://github.com/rehlds/ReGameDLL_CS/blob/856e0d2361cf1f07bc004ad1c7f9aa3871030d33/regamedll/dlls/player.cpp#L5019-L5027
[flags]: https://github.com/rehlds/ReGameDLL_CS/blob/856e0d2361cf1f07bc004ad1c7f9aa3871030d33/regamedll/common/in_buttons.h#L52
[effects]: https://github.com/rehlds/ReGameDLL_CS/blob/856e0d2361cf1f07bc004ad1c7f9aa3871030d33/regamedll/dlls/player.cpp#L10880-L10932
[glow]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_features.inc#L440-L473
