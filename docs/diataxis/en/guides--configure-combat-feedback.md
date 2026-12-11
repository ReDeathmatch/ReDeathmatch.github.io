For a practice profile, start by enabling sound and disabling bonuses; then add one bonus at a time. The example entries below belong inside your existing `cvars` object.

```json
{
  "redm_hitsound": "1",
  "redm_fade": "0",
  "redm_healer": "0",
  "redm_healer_hs": "0",
  "redm_refill_ammo": "0"
}
```

The hit sound is for the human attacker. On qualifying hits it uses a higher pitch for a head hit, not just for a headshot kill. A kill flash, enabled by `redm_fade`, goes to the human killer; `redm_fade_colors` is a separate four-value color string such as `"0 200 0 50"`. Health restoration selects either `redm_healer` or `redm_healer_hs`; it does not add the two together. The stock CVar permits only `0` and `1` for `redm_refill_ammo`; `1` reloads the current weapon.

On a private server with two humans on opposite teams, turn off infinite ammo and other automatic refills for the test, and start with health below maximum and an incomplete magazine. Check a nonlethal body hit, a normal kill, then a headshot kill. Enable one effect at a time and watch the shooter's HUD, not the victim's. If a shot causes no damage, check rules such as friendly fire and [spawn protection](/guides/spawn-protection/) before adjusting sounds. Restore the previous profile when done.

[Damage and kill effects](https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_features.inc#L379-L421) · [Refill bounds](https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_features.inc#L113-L122) · [Which kills call the feature](https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch.sma#L152-L164).
