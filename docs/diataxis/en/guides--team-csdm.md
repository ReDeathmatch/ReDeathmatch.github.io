This profile keeps Terrorists and Counter-Terrorists as opposing teams while letting players respawn continuously. It configures ReDeathmatch, not a second CSDM plugin. Complete the [first-session checks](/tutorials/first-session/) and use a [map override](/guides/change-map-config/) if you want to test on only one map.

In a copy of the active mode configuration, set these values inside its existing `cvars` object:

```json
{
  "mp_freeforall": "0",
  "mp_friendlyfire": "0",
  "mp_forcerespawn": "0.5",
  "redm_modes_switch": "0",
  "redm_tickets": "0"
}
```

The three `mp_*` values are Game DLL controls for player relationships, friendly fire and the respawn delay. The two `redm_*` values are mod controls; leave these at zero for continuous, repeatable tests, as in the [upstream baseline][baseline].

## Verify the teams and respawn

1. Reload the map and read the three engine cvars in the server console. Confirm that `redm_status` still reports enabled.
2. With two clients and after protection expires, first join the same team and check that a direct hit from one does not damage the other. Next move one client to the opposing team and confirm that a direct hit now damages the other player. [ReGameDLL's relationship and damage rules][damage] are what this test exercises.
3. Confirm that an eliminated player respawns on that player's team without waiting for the next round.

If teammates take damage, inspect both `mp_freeforall` and `mp_friendlyfire` after the map has loaded, then check other damage plugins. If the second test is blocked too, rule out [spawn immunity](/guides/spawn-protection/) before changing cvars. Use the existing [spawn editor and preset guide](/customizing/spawn-system/) when placing team-specific points.

[baseline]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/configs/redm/gamemode_deathmatch.json#L130-L214
[damage]: https://github.com/rehlds/ReGameDLL_CS/blob/781a68ae1c6fb652cf4fbc894970b4fb4dde19f9/regamedll/dlls/multiplay_gamerules.cpp#L3707-L3719


## Optional: limit team respawns with tickets

Use tickets if you want players to run out of respawns during a round. On a private test server, update these keys in the active configuration’s existing `cvars` object. Keep the team and respawn settings above:

```json
{
  "redm_tickets": "3",
  "redm_tickets_hud_type": "0",
  "redm_tickets_hud_update_freq": "1.0"
}
```

This gives **each** team three tickets and displays both counts without flashing. The HUD interval is in seconds; it does not affect respawn timing.

1. Reload the map and check `redm_status` and `redm_tickets` in the server console. Keep more than one live player or bot on each team so the first death does not end the round.
2. With the round active, eliminate one CT while keeping T alive. The counters should show **CT 2, T 3** after the HUD refresh, and the CT should respawn. Repeat for **CT 1, T 3**.
3. On **1 → 0** the eliminated CT stays dead. The last ticket is spent **on death**, not after a successful respawn. Living CTs stay alive, and the game still decides when the round ends.
4. Check that both counters return to **3** next round. If they reset during the test, rule out team elimination, timer expiry or a map objective ending the round.

The budget counts deaths of players on the team; the hook does not check the killer. To restore unlimited respawns, set `redm_tickets` back to `"0"` and reload the map. Changing the cvar mid-round does not clear deaths already counted. See the [ReDeathmatch b11 implementation](https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/Features/Tickets.inc#L107-L173).
