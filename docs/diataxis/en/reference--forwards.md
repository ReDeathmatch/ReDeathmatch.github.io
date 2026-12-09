These are the five [public declarations][header]. Register no extra hook to receive them: define the matching public callback in an add-on. The core registers them as `ET_IGNORE`; a return value does not cancel the event or pick a filename.

## `ReDM_ChangeState`

```cpp title="redm.inc"
forward ReDM_ChangeState(const bool: active)
```

Before the core applies the new state. `active` is the requested state, not a notification that gameplay settings are already applied.

## `ReDM_InitStart`

```cpp title="redm.inc"
forward ReDM_InitStart()
```

At the start of the core's `plugin_cfg`, before its config, spawn, equipment and round-mode initialization.

## `ReDM_Initialized`

```cpp title="redm.inc"
forward ReDM_Initialized()
```

After the core finishes initialization and applies its initial active state.

## `ReDM_GetConfigName`

```cpp title="redm.inc"
forward ReDM_GetConfigName(config[], const len)
```

When the automatic lookup computes the default config's base name. A callback can change the supplied buffer; the caller builds the path and appends `.json`. Leave unchanged to use the normal name.

## `ReDM_GetConfigPrefixName`

```cpp title="redm.inc"
forward ReDM_GetConfigPrefixName(config[], const len, const mapPrefix[])
```

When the lookup computes the prefix-based config. `mapPrefix` is read-only; modify only the `config` output buffer if needed. The caller appends `.json`.

For the naming callbacks, use a basename, not a path or a filename with an extension. Copy-back is enabled; stay within the buffer handed to the callback. A map-specific file still takes precedence if it exists. An explicit `redm_reload` filename does not go through the automatic naming lookup.

[Forward declarations][header] · [Dispatch and copy-back][dispatch] · [Initialization order][lifecycle] · [File lookup](/reference/config-files/)

[header]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/include/redm.inc#L86-L116
[dispatch]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_api.inc#L176-L216
[lifecycle]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch.sma#L80-L94
