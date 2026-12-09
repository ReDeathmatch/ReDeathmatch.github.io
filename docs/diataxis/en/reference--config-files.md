Paths below are relative to the server's game directory (for example `cstrike/`). ReDeathmatch gets the AMX Mod X config root with `get_configsdir`; the tables show the normal layout.

## Automatic mode configuration

| Order | File for `de_dust2` |
| --- | --- |
| 1 | `addons/amxmodx/configs/redm/extraconfigs/de_dust2.json` |
| 2 | `addons/amxmodx/configs/redm/extraconfigs/prefix_de.json` |
| 3 | `addons/amxmodx/configs/redm/gamemode_deathmatch.json` |

The [lookup][lookup] selects the first **existing** file. Files do not merge. A malformed selected file triggers a [parse error][parse], not a search for the next candidate. Plugins can override the computed default and prefix filenames through the API. See [configuration structure](/customizing/) for fields.

## Other files

| Path | Purpose |
| --- | --- |
| `addons/amxmodx/configs/plugins-redm.ini` | AMX Mod X list for the core and spawn add-on. |
| `addons/amxmodx/data/redm/<map>.spawns.json` | Preset spawn points, separate from the mode configuration. |
| `addons/amxmodx/data/redm/converted/<map>.spawns.json` | Converter output; not the active preset until moved. |

[lookup]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_config.inc#L31-L90
[parse]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_config.inc#L100-L117
