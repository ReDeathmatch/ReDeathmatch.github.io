Start with a **private** Condition Zero server with its bot subsystem available, or another compatible server setup with a documented bot provider. Do not assume stock CS 1.6 comes with native bots. ReDeathmatch configures encounters and equipment; it does not install a bot provider. First make sure the provider can create an ordinary bot without ReDeathmatch.

## Configure a supported Game DLL bot subsystem

Choose a working [FFA](/guides/ffa/) or [team CSDM](/guides/team-csdm/) config and add these entries to its existing `cvars` object **only when the server recognizes them**:

```json
{
  "bot_deathmatch": "1",
  "bot_defer_to_human": "0",
  "bot_join_after_player": "0",
  "bot_quota_mode": "fill",
  "bot_quota": "4"
}
```

The first four Game DLL settings match the [project's example][project]. The last is an example target, not the mod default: in ReGameDLL's [fill mode][quota], `4` targets four total humans **plus** bots combined, subject to team and slot limits. With one human, you should normally see about three bots. `bot_deathmatch` changes the supported bot subsystem's mode; it is not a spawn command. For third-party bots, use that provider's commands instead of assuming these cvars apply.

## Verify the match

Check the quota value, wait for the bot provider to populate the map, then inspect `status` and the scoreboard. Check that bots and humans can respawn. For a meaningful rules check, repeat the same-team/opposing-team damage test with two humans as described in your chosen profile; do not infer friendly-fire rules from bot AI behavior. If you want distinct bot equipment, edit `equip.botEquip.primary` and `equip.botEquip.secondary` in the same profile: [ReDeathmatch's equipment loader][equip] reads that optional object but does not create players.

If commands are missing or no bots appear, verify the provider first, then map navigation data, reserved slots and team limits. If bots appear but the wrong rules are active, check the selected map configuration and whether another plugin changed the relevant cvars.

[project]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/configs/redm/gamemode_deathmatch.json#L184-L198
[quota]: https://github.com/rehlds/ReGameDLL_CS/blob/781a68ae1c6fb652cf4fbc894970b4fb4dde19f9/dist/game.cfg#L201-L214
[equip]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_equip_manager.inc#L200-L215
