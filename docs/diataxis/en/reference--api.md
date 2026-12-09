The public Pawn interface is declared in [`redm.inc`][inc], and the runtime provider is **`ReDeathmatch.amxx`**. This reference matches source revision `ab7e43a`; it does not promise that older archives export the same names. Build with the matching AMX Mod X, ReAPI, JSON and ReDeathmatch include versions. Load the provider with the release's [plugin list](/customizing/plugins/).

Include the API in a Pawn add-on:

```cpp title="plugin.sma"
#include <redm>
```

- [Natives](/reference/natives/): nine declarations, signatures, returns and ownership.
- [Forwards](/reference/forwards/): five declarations, event timing and writable buffers.

## Included types and helpers

| Name | Contract |
| --- | --- |
| `bool:` | Pawn boolean tag used by activation and the custom spawn callback. |
| `JSON:`, `Invalid_JSON` | AMX Mod X JSON handle and invalid sentinel. The live config handle is borrowed, not returned to you to free. |
| [`LogLevel`][log] | `Trace`, `Debug`, `Info`, `Warning`, `Error`, `Fatal` for `LogMessageEx`. Fatal uses `set_fail_state`. |
| [`FFADE_*`][fade] | Flags for the included `UTIL_ScreenFade` stock. |
| [`ConVar_ExtendedFlags` and `Bounds_s`][types] | Helper flags for representing boolean/string/float/integer ConVar kinds, and a bound record with `b_hasBound` and `b_value`. |
| [`REDM_VERSION_*` and `REDM_VERSION`][version] | Build version macros from `redm_version.inc`; a consumer compile-time version is not a runtime capability check. |

These helpers are source-level stocks and constants, not runtime registrations. The **`redm_spawns.amxx`** add-on [registers `preset` and `random`][addon] with the core; it does not publish a separate native/forward API in this revision. Runtime-only `redm_get_round_mode_id` and the draft `redm_config_loaded` forward are not declared in the public header; do not treat them as supported extension points.

[inc]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/include/redm.inc
[log]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/include/redm.inc#L120-L146
[fade]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/include/redm.inc#L267-L285
[types]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/include/redm.inc#L601-L629
[version]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/include/redm_version.inc
[addon]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/redm_spawns.sma#L65-L82
