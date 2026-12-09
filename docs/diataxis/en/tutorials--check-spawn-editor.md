This exercise takes a known preset and makes its points visible, without changing your layout.

1. Complete [your first session](/tutorials/first-session/). Use a private `de_dust2` server with the shipped `addons/amxmodx/data/redm/de_dust2.spawns.json`. Back up that file before opening the editor.
2. Connect with a client authenticated as an AMX Mod X admin with map access (flag `f`). Open your **client console** and enter `redm_edit_spawns`. Compare the menu with [the first editor screenshot](/customizing/spawn-system/).
3. Use the editor to show spawn markers and compare their layout with [the second screenshot](/customizing/spawn-system/). Walk between two markers to see that these are saved locations rather than the path your player has taken. Do not select any action that adds, removes or saves points.
4. Type `redm_edit_spawns` again to leave the editor. Verify your preset file is unchanged and return to normal play.

If the command is unknown, check that `redm_spawns.amxx` loaded. If the menu opens but there are no expected points, check the map name and the JSON file's [data directory](/reference/config-files/) before changing the mode config. Seeing a marker does not guarantee that the spawn strategy will use it: [learn why](/explanation/spawn-ownership/).
