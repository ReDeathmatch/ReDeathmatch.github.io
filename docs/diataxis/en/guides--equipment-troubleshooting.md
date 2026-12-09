When `/guns` is missing an item, start by checking the lists ReDeathmatch actually loaded. If the item is listed but the player spawns with something else, diagnose equipment delivery separately.

## Check the active lists

1. On a private test server, load the affected map and select the affected round mode. Check which configuration file loaded and whether it parsed successfully. The [lookup order](/reference/config-files/) explains how a map-specific file can take precedence over a prefix file or the default.
2. Run `redm_dump_equip` in the server console. An administrator with the map flag can also run it from their client console. The table shows the loaded **human-player** primary and secondary lists, not the bot lists or the inventory a player received.
3. If both columns differ from the file you expected, check the selected mode. A mode with its own `equip` object replaces the main `equip` object as a whole; the loader does not merge missing sections. For example, a mode override that contains only `secondary` leaves the human primary list empty.
4. If only one item is missing, check the server log for `LoadConfigEquip()` warnings. The loader skips an entry if ReAPI cannot resolve its weapon ID and skips duplicate strings within each list. Use a classname from the [shipped configuration][sample], such as `weapon_ak47`, rather than the label displayed in the menu.

## Run a two-item check

Back up the active configuration. In a copy of the complete file, temporarily edit only the applicable `equip` object to the following. Preserve other sections and restore the backup after testing:

```json
{
  "primary": ["weapon_ak47"],
  "secondary": ["weapon_usp"]
}
```

Reload the map, select the same mode, and run `redm_dump_equip` again. The human table should contain just the AK-47 and USP. Join as a human, type `/guns`, select both, and check inventory again after respawn. If the table is right but the menu does not open, make sure ReDeathmatch is active and `redm_equip_manager` is enabled. Try the command again with no other menu open.

## If inventory still differs

- **Only bots differ:** Inspect `botEquip.primary` and `botEquip.secondary` on the effective config; the dump does not show them. In b11, bots use the human list for a slot if their own list is empty or unavailable. Use a fresh map load for this check rather than assuming an in-place reload cleared an earlier bot list.
- **The map normally provides starting items:** The ReDM equipment manager disables the game-equipment path during its active spawn hook and may suppress the Game DLL's default loadout when ReDM has a complete selection. Map-provided items and `/guns` are not the same list. On a private server, compare with the equipment manager disabled, with all other settings unchanged. Restore the original setting after the comparison.
- **Another plugin grants items:** Compare with other loadout plugins disabled one at a time on the test server. A correct dump only confirms what ReDM loaded; it does not identify which plugin last changed inventory.

Source baseline: ReDeathmatch `1.0.0-b11`. See [equipment loading and warnings][loader], [round-mode equipment selection][mode], [spawn hooks][spawn], and [bot fallback and console dump][dump].

[sample]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/configs/redm/gamemode_deathmatch.json#L2-L42
[loader]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_equip_manager.inc#L149-L216
[mode]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_config.inc#L123-L134
[spawn]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_equip_manager.inc#L439-L501
[dump]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_equip_manager.inc#L654-L718
