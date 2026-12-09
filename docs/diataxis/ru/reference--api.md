Публичный Pawn-интерфейс объявлен в [`redm.inc`][inc]. Его предоставляет **`ReDeathmatch.amxx`**. Справочник соответствует ревизии `ab7e43a`; в старых архивах набор функций может отличаться. Собирайте плагин с подходящими заголовками AMX Mod X, ReAPI, JSON и ReDeathmatch. Для загрузки ядра используйте [список плагинов релиза](/ru/customizing/plugins/).

Подключите API в Pawn-плагине:

```cpp title="plugin.sma"
#include <redm>
```

- [Нативы](/ru/reference/natives/): девять объявлений, сигнатуры, результаты и владение данными.
- [Форварды](/ru/reference/forwards/): пять объявлений, момент вызова и изменяемые буферы.

## Типы и вспомогательные объявления

| Имя | Назначение |
| --- | --- |
| `bool:` | Логический тег Pawn для состояния режима и результата обработчика возрождения. |
| `JSON:`, `Invalid_JSON` | Дескриптор JSON AMX Mod X и признак недействительного значения. Рабочий дескриптор конфига заимствован: освобождать его нельзя. |
| [`LogLevel`][log] | Уровни `Trace`, `Debug`, `Info`, `Warning`, `Error`, `Fatal` для `LogMessageEx`. Уровень Fatal вызывает `set_fail_state`. |
| [`FFADE_*`][fade] | Флаги вспомогательного стока `UTIL_ScreenFade`. |
| [`ConVar_ExtendedFlags` и `Bounds_s`][types] | Служебные флаги типа значения переменной и описание границы `b_hasBound` + `b_value`. |
| [`REDM_VERSION_*` и `REDM_VERSION`][version] | Макросы версии сборки из `redm_version.inc`. Версия заголовка компилируемого плагина не подтверждает возможности уже запущенного ядра. |

Стоки и константы включаются в исходник, а не регистрируются в рантайме. Дополнение **`redm_spawns.amxx`** [регистрирует стратегии `preset` и `random`][addon] через ядро и не публикует отдельного API нативов и форвардов. Внутренний натив `redm_get_round_mode_id` и черновой форвард `redm_config_loaded` отсутствуют в публичном заголовке; не полагайтесь на них как на поддерживаемые точки расширения.

[inc]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/include/redm.inc
[log]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/include/redm.inc#L120-L146
[fade]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/include/redm.inc#L267-L285
[types]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/include/redm.inc#L601-L629
[version]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/include/redm_version.inc
[addon]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/redm_spawns.sma#L65-L82
