Пути указаны относительно каталога игры на сервере, например `cstrike/`. ReDeathmatch получает корень конфигов AMX Mod X через `get_configsdir`; здесь показана стандартная структура.

## Автоматический выбор конфига режима

| Очерёдность | Файл для `de_dust2` |
| --- | --- |
| 1 | `addons/amxmodx/configs/redm/extraconfigs/de_dust2.json` |
| 2 | `addons/amxmodx/configs/redm/extraconfigs/prefix_de.json` |
| 3 | `addons/amxmodx/configs/redm/gamemode_deathmatch.json` |

[Поиск][lookup] выбирает первый **существующий** файл. Содержимое разных файлов не объединяется. Если выбранный файл не разбирается, возникает [ошибка JSON][parse], а поиск не возобновляется со следующего файла. Плагины могут переопределять вычисляемые имена общего файла и файла префикса через API. Поля описаны в [структуре конфигурации](/ru/customizing/).

## Другие файлы

| Путь | Назначение |
| --- | --- |
| `addons/amxmodx/configs/plugins-redm.ini` | Список плагинов ядра и модуля точек для AMX Mod X. |
| `addons/amxmodx/data/redm/<карта>.spawns.json` | Готовые точки возрождения, отдельные от конфига режима. |
| `addons/amxmodx/data/redm/converted/<карта>.spawns.json` | Результат конвертации. Не станет активным пресетом, пока файл не перенесут. |

[lookup]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_config.inc#L31-L90
[parse]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_config.inc#L100-L117
