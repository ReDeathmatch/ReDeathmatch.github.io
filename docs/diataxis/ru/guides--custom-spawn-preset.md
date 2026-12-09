## Когда нужны свои точки, а когда свой стиль

**Если нужно перенести, добавить или удалить точки на одной карте, оставьте стиль `preset`.** Например, в FFA на `de_dust2` игроки появляются в одних и тех же проходах, а часть карты пустует. Откройте `redm_edit_spawns` с правами администратора, измените точки и повторите команду, чтобы сохранить набор карты в `addons/amxmodx/data/redm/de_dust2.spawns.json`. Для этого не нужно писать плагин. См. [урок по редактору](/ru/tutorials/check-spawn-editor/).

**Если место должно зависеть от того, кто возрождается или что происходит в раунде, нужен свой стиль.** Например, на закрытой тренировке боты должны начинать с базы CT, а люди сохраняют обычный спавн игры. На публичном FFA такой стиль только соберёт ботов в одном месте, а на тренировке даст повторяемое упражнение. В ReDM 1.0.0-b11 запись `group` из редактора сохраняется в JSON, но штатный `preset` её не использует. Одним названием группы изменить правило выбора не получится.

## Пример: боты начинают с базы CT

Аддон регистрирует стиль `practice_ct` через [`redm_addstyle`](/ru/reference/natives/#redm_addstyle). Для бота в FFA он берёт первую свободную штатную точку CT (`info_player_start`), проверяет, помещается ли игрок стоя, и задаёт позицию и направление взгляда. Координаты берутся из карты: вручную вносить их не нужно.

```cpp title="redm_practice_ct.sma"
#include <amxmodx>
#include <engine>
#include <fakemeta>
#include <json>
#include <redm>

public stock const PluginName[] = "ReDM: CT-side bot practice";
public stock const PluginVersion[] = "1.0";
public stock const PluginAuthor[] = "ReDeathmatch Docs";
public stock const PluginURL[] = "https://redeathmatch.github.io/";
public stock const PluginDescription[] = "Places training bots at free CT spawns.";

public plugin_init()
{
    redm_addstyle("practice_ct", "SpawnPracticeBot");
}

public bool:SpawnPracticeBot(const player)
{
    if (!is_user_bot(player) || !get_cvar_num("mp_freeforall"))
    {
        return false;
    }

    new spot = 0;
    new trace = create_tr2();
    new Float:origin[3], Float:angles[3];

    while ((spot = find_ent_by_class(spot, "info_player_start")) > 0)
    {
        pev(spot, pev_origin, origin);
        origin[2] += 1.0;

        engfunc(EngFunc_TraceHull, origin, origin, DONT_IGNORE_MONSTERS,
                HULL_HUMAN, player, trace);
        if (get_tr2(trace, TR_StartSolid) || get_tr2(trace, TR_AllSolid))
        {
            continue;
        }

        pev(spot, pev_angles, angles);
        engfunc(EngFunc_SetOrigin, player, origin);
        set_pev(player, pev_angles, angles);
        set_pev(player, pev_v_angle, angles);
        set_pev(player, pev_fixangle, 1);
        set_pev(player, pev_velocity, Float:{0.0, 0.0, 0.0});
        set_pev(player, pev_punchangle, Float:{0.0, 0.0, 0.0});
        free_tr2(trace);
        return true;
    }

    free_tr2(trace);
    return false;
}
```

## Подключить и проверить

1. Сохраните пример как `redm_practice_ct.sma`. Соберите его с AMX Mod X 1.10 и инклудами ReDeathmatch из установленного релиза. Скопируйте `redm_practice_ct.amxx` в `addons/amxmodx/plugins/` и добавьте его в конец `addons/amxmodx/configs/plugins-redm.ini`. Смените карту, затем проверьте `amxx list`.
2. На тестовом сервере, где уже работают боты, выполните в серверной консоли:

   ```text
   mp_freeforall 1
   redm_spawn_preset "practice_ct"
   ```

3. Вызовите **повторное** возрождение бота и человека. Бот должен появиться на свободной точке CT, а человек остаться на штатной логике игры. Для проверки отказа займите все подходящие CT-точки на небольшой тестовой карте: аддон должен отказаться от размещения, а не помещать бота внутрь игрока.
4. Чтобы сохранить настройку для отдельной карты, укажите `"redm_spawn_preset": "practice_ct"` и `"mp_freeforall": "1"` в объекте `cvars` её [полного конфига](/ru/guides/change-map-config/). Чтобы вернуться к штатной стратегии ReDM, задайте `redm_spawn_preset "preset"`; если изменяли конфиг, верните значение и там.

### Что означает результат колбэка

`true` означает «аддон уже разместил игрока». ReDM не запускает штатный выбор точки поверх этого размещения. `false` означает «решение остаётся за ReGameDLL», **не** «попробуй стиль `preset`». На первом спавне только что подключившегося клиента ReDM также оставляет выбор игре. См. [исходник менеджера спавна b11](https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/1.0.0-b11/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_spawn_manager.inc#L39-L50) и [разбор приоритетов](/ru/explanation/spawn-ownership/).

Пример специально берёт первую свободную точку и не повторяет проверки дистанции и видимости из `preset`. Для публичного сервера с разнообразным респавном лучше начать со штатного стиля и редактора. Пример собран без предупреждений на AMX Mod X 1.10.0.5490 с инклудами ReDM b11; игровые шаги выше нужны для проверки на вашей карте.
