Change the settings for `de_dust2` without altering the default for other maps. Start on a private server and keep a copy of the active configuration.

1. Copy your working `addons/amxmodx/configs/redm/gamemode_deathmatch.json` to `addons/amxmodx/configs/redm/extraconfigs/de_dust2.json`. If an override already exists, back it up and edit that copy instead.
2. Change one setting in the clone. For a visible check, flip the existing `redm_hitsound` value if your server uses it. Leave equipment and round modes intact so they do not become extra variables in the test.
3. Load `de_dust2`. Look for `FindConfigFile: Config \`de_dust2.json\` loaded.` in the log **and** check for subsequent parse errors. The source logs the filename before JSON parsing, so the first line alone is not success.
4. Check the actual setting in the server console and, for the hit sound, with two clients on the test server. Then load a different map without an override to make sure it still uses the expected prefix or default configuration.

**Roll back:** restore the previous file, or remove only the override you added, and reload the map. This lets the normal search choose the next existing file.

Do not rely on a failed live reload to keep the previous parsed configuration. The [pinned implementation][reload] releases it before trying the new file. That revision accepts an explicit filename such as `redm_reload extraconfigs/de_dust2.json`; some builds differ, so use a controlled map change when the exact release behavior is unknown.

[reload]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_config.inc#L145-L193
