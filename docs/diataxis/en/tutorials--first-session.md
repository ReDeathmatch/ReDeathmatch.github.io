By the end of this exercise you will be able to tell the difference between “AMX Mod X loaded the files” and “Deathmatch is active and players can use it.”

## 1. Start with a clean test map

Have a working private Counter-Strike 1.6 test server that meets the [requirements](/getting-started/requirements/). [Install ReDeathmatch](/getting-started/installation/) from a release that matches your setup. Do not copy your production configs into the exercise yet. Start `de_dust2`, which has a [preset spawn file in the project][dust2].

## 2. Check both loading and activation

In the server console:

```text
amxx list
redm_status
```

Look for `ReDeathmatch.amxx` and `redm_spawns.amxx` in the plugin list. Then check whether `redm_status` says the mod is enabled; a loaded plugin is not proof that the mode is active. If it is disabled on this private test server, run `redm_enable` and check again. Run `redm` to see the loaded version. For a bad load, read the first AMX Mod X error before changing configurations.

## 3. Observe one respawn

Join a team. Open chat and type `/guns` to start equipment selection. Have another test client eliminate your player and watch for respawn. Repeat once and confirm that you do not need to wait for the next round. One normal map spawn, especially on first join, is not by itself a failure: [the spawn system can return control to the game](/explanation/spawn-ownership/).

**Done:** the console reports the mode enabled, the equipment menu opens in the client, and a player respawns after a death. If only one of these checks fails, troubleshoot that layer first. For the editor views, see [the existing spawn-system screenshots](/customizing/spawn-system/).

[dust2]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/data/redm/de_dust2.spawns.json
