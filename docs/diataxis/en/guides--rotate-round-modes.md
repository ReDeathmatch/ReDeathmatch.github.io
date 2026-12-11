Use sequential rotation for a server where players should know what comes after a pistol round. This recipe assumes a working [Team CSDM](/guides/team-csdm/) profile with rounds that can end. A never-ending FFA round will not trigger rotation simply because time has passed.

In your test copy, add these strings to the existing top-level `cvars` object, without deleting its other entries:

```json
{
  "redm_modes_switch": "sequentially",
  "redm_mode_vote_enable": "0",
  "mp_damage_headshot_only": "0"
}
```

Replace `modes` with this example:

```json
[
  {"name": "PISTOLS_ONLY_HS", "equip": {"primary": [], "secondary": ["weapon_deagle"]},
   "cvars": {"mp_damage_headshot_only": "1", "mp_t_default_weapons_primary": "", "mp_ct_default_weapons_primary": ""}},
  {"name": "ALL_WEAPONS"}
]
```

Keep the normal primary-weapon defaults in the base profile. The pistol mode replaces the entire equipment object; it does not patch the secondary list alone. Mode CVars override the base on restart, so reset every temporary CVar in the base. In this example that means both default-primary strings and the headshot setting.

Start the map normally, then allow two rounds to actually finish. After the first transition, check that `/guns` lists only the Deagle, body shots do not damage, and neither team gets a default primary. After the second, repeat the same checks with reversed expectations. Use `redm_dump_settings` and `redm_dump_equip` to check the active data. If the round never ends, review the GameDLL end conditions before debugging the menu. For rollback restore the previous profile and change map.

Use `random` only with at least two mode entries: the pinned implementation can keep rerolling indefinitely when its single candidate is already current. `sequentially` does not have this problem. [Source: next-mode selection and application](https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_round_modes.inc#L208-L257).
