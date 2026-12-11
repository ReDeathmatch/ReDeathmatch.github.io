ReDeathmatch can both repurpose the `drop` command (normally bound to G) and block actual weapon drops. Turning off only one is not enough if you want stock drops. This changes the server command behavior, not client key bindings.

| Desired behavior | `redm_equip_menu_open_by_g` | `redm_block_drop_weapon` |
| --- | --- | --- |
| Open the equipment menu instead | `1` | `1` |
| Use G to drop normally | `0` | `0` |
| Keep `/guns`, do not let G open it or drop weapons | `0` | `1` |

Keep `"redm_equip_manager": "1"` in all three cases if you want the built-in menu. Put the corresponding string values in the profile's `cvars`. Test with an alive human holding a normal droppable rifle: open `/guns`, close it, then run `drop` directly in the client console. If console `drop` works but G does not, check that client's binding. Repeat once for each profile you support to catch mode overrides.

The shortcut stops intercepting when the equip manager is disabled; the separate drop restriction can still apply. The GameDLL may separately reject items that cannot normally be thrown. For troubleshooting what is in the menu, see [missing equipment](/guides/equipment-troubleshooting/). [Client command path](https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_equip_manager.inc#L222-L259) · [GameDLL drop hook](https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_features.inc#L475-L486).
