All nine declarations below are in [`redm.inc`][header]. Include it together with the prerequisite headers for tags and constants, and use the matching `ReDeathmatch.amxx` provider. Implementation behavior is pinned to `ab7e43a`.

## `redm_is_active`

```cpp title="redm.inc"
native bool: redm_is_active()
```

Current activation state. A loaded core is not necessarily active.

## `redm_set_active`

```cpp title="redm.inc"
native bool: redm_set_active(const bool: active)
```

Changes state and returns true when requested state differs. If the requested state is already in effect, returns false. Use this native instead of forcing the backing cvar.

## `redm_get_config`

```cpp title="redm.inc"
native JSON: redm_get_config()
```

The current live JSON handle, possibly `Invalid_JSON` before successful initialization. Borrowed: do not free, mutate or store it across reload. Copy what you need while it is valid.

## `redm_get_equip_config`

```cpp title="redm.inc"
native JSON: redm_get_equip_config()
```

Declared and built, but a stub in this revision: always returns `Invalid_JSON`.

## `redm_spawnstyles`

```cpp title="redm.inc"
native redm_spawnstyles()
```

The number of registered styles. Enumerate after the providers have registered; do not assume storage exists before the first registration.

## `redm_styleinfo`

```cpp title="redm.inc"
native redm_styleinfo(const style_index, name[], const length)
```

Writes the name of a zero-based list entry into the caller's buffer and returns the copied length. Pass a valid index less than the current count and a maximum length such as `charsmax(name)`; an invalid index is an AMX bounds error.

## `redm_addstyle`

```cpp title="redm.inc"
native redm_addstyle(const name[], const function[])
```

Registers a named style and returns the one-forward handle, **not** the style index. The named public callback receives the player index as one cell; it must return true only after successful placement, false to fall back. The pinned implementation buffers both names in 32-cell arrays; keep each within 31 characters. A missing callback is an AMX native error.

## `redm_setstyle`

```cpp title="redm.inc"
native bool: redm_setstyle(const name[])
```

Selects a registered name, or clears selection with `"none"`. Returns true on selection/clear, false for an unknown name.

## `redm_curstyle`

```cpp title="redm.inc"
native redm_curstyle()
```

Zero-based index of the selected style, or `-1` when none is selected. This is not a forward handle.

[Runtime implementation][impl] · [Spawn dispatch and fallback](/explanation/spawn-ownership/) · [Lifecycle forwards](/reference/forwards/)

[header]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/include/redm.inc#L16-L84
[impl]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_api.inc#L32-L174
