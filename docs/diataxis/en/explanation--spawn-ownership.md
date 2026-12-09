A loaded spawn preset does not guarantee that the next player will use a custom point. The preset supplies candidates; a spawn style must succeed at placing the player before it takes control from the game.

## Two possible owners

ReDeathmatch's add-on [registers the `preset` and `random` styles][styles]. The [core hook][hook] first checks whether the mode is active and whether the player is marked as just connected. In those cases where custom placement is skipped, or when the style reports failure, the hook lets the Game DLL choose normally. Only a successful custom placement overrides the original call.

## A point on a diagram may be unusable

The [preset candidate checks][checks] reject points for the wrong team, points with an obstructed player hull, and points too close to an opponent under the configured limits. A visible floor marker alone does not prove that the entire player can fit there.

This is why two respawns on a single map can take different paths. When testing a change, separate first join from later respawns and test both an open area and a blocked candidate. Compare [what is stored in the preset](/customizing/spawn-system/systems-compare/) with [what the editor shows](/customizing/spawn-system/).

[styles]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/redm_spawns.sma#L66-L81
[hook]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_spawn_manager.inc#L39-L83
[checks]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/redm_spawns.sma#L1010-L1061
