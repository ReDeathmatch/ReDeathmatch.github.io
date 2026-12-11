На закрытом сервере с AMX Mod X 1.10 добавьте `redm.inc` из проекта в каталог include компилятора. ReDeathmatch должен быть установлен и стоять раньше тестового аддона. Команда только читает состояние. В указанной ревизии ReDeathmatch регистрирует натив `redm_get_round_mode_id()`, но не объявляет его в `redm.inc`, поэтому в примере есть явное объявление. В другой сборке этот натив может быть недоступен.

```cpp
#include <amxmodx>
#include <redm>

native redm_get_round_mode_id();

public stock const PluginName[] = "ReDM mode check";
public stock const PluginVersion[] = "1.0";
public stock const PluginAuthor[] = "ReDeathmatch docs";
public stock const PluginURL[] = "https://redeathmatch.github.io/ru/tutorials/read-active-round-mode/";
public stock const PluginDescription[] = "Print ReDeathmatch activation state and selected mode index.";

public plugin_init()
{
    register_srvcmd("redm_probe_mode", "CommandProbeMode");
}

public CommandProbeMode()
{
    new mode = redm_get_round_mode_id();
    server_print("[ReDM probe] active=%d mode=%d", redm_is_active(), mode);
    return PLUGIN_HANDLED;
}
```

Скомпилируйте аддон, положите `.amxx` в `addons/amxmodx/plugins/`, добавьте его после ReDeathmatch в существующий список плагинов и смените карту. Убедитесь через `amxx plugins`, что оба работают. Выполните `redm_probe_mode` в серверной консоли, а не в чате. В базовом режиме ожидайте флаг `1` и индекс `-1`. Если включена [последовательная ротация](/ru/guides/rotate-round-modes/), повторите после завершения и рестарта раунда: индекс первой выбранной записи равен `0`. API также может вернуть принудительно выбранный индекс, поэтому по индексу нельзя заключить, что отложенное изменение уже применилось. Если это важно, проверьте фактические CVar или экипировку.

Если аддон сообщает о неизвестном нативе, проверьте наличие и версию самого ReDeathmatch, а не только include, использованного при сборке. После упражнения удалите аддон из списка. [Регистрация натива](https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_api.inc#L9-L20) · [Как возвращается индекс](https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_round_modes.inc#L260-L277).
