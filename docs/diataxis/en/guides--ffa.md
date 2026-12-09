Use this profile on a private ReDeathmatch server that already passes the [first-session checks](/tutorials/first-session/). Start from a complete working configuration. To limit the change to one map, follow [the map override guide](/guides/change-map-config/).

## Set free-for-all and continuous respawn

In the chosen JSON file, replace the following values inside its existing `cvars` object. This fragment is not a complete config.

```json
{
  "mp_freeforall": "1",
  "mp_forcerespawn": "0.5",
  "redm_modes_switch": "0",
  "redm_tickets": "0"
}
```

The `mp_*` keys belong to ReGameDLL_CS: enable FFA and set the automatic respawn delay in seconds. ReDeathmatch's own keys keep round-mode rotation and tickets disabled, so you are testing a stable profile without a shared respawn budget. These values match the [shipped profile][profile].

## Verify with two clients

Reload the map, check both `mp_freeforall` and `mp_forcerespawn` in the server console, and make sure `redm_status` reports enabled. Put both test clients on the **same nominal team** and wait for spawn protection to end. One client should be able to damage the other; the victim should respawn without waiting for a round. In FFA, [ReGameDLL treats other players as non-teammates][relationship], so this does **not** require turning on `mp_friendlyfire`.

If opposite teams can damage each other but the same-team test fails, check whether a map/prefix config was selected, whether another plugin changes damage, and whether `mp_freeforall` remained `1`. If players take damage but do not respawn, check the selected profile, the engine respawn delay, mode rotation and tickets separately.

[profile]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/configs/redm/gamemode_deathmatch.json#L130-L214
[relationship]: https://github.com/rehlds/ReGameDLL_CS/blob/781a68ae1c6fb652cf4fbc894970b4fb4dde19f9/regamedll/dlls/multiplay_gamerules.cpp#L4394-L4421
