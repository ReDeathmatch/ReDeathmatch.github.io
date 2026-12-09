Ниже пять [публичных объявлений][header]. Дополнительная регистрация не нужна: объявите соответствующий public-обработчик в своём плагине. Они зарегистрированы ядром с `ET_IGNORE`: результат обработчика не отменяет событие и не выбирает имя файла.

## `ReDM_ChangeState`

```cpp title="redm.inc"
forward ReDM_ChangeState(const bool: active)
```

До применения нового состояния. `active` означает запрошенное состояние, а не подтверждение, что настройки уже применились.

## `ReDM_InitStart`

```cpp title="redm.inc"
forward ReDM_InitStart()
```

В начале `plugin_cfg` ядра, до инициализации конфигурации, возрождений, экипировки и режимов раунда.

## `ReDM_Initialized`

```cpp title="redm.inc"
forward ReDM_Initialized()
```

После инициализации ядра и применения начального состояния.

## `ReDM_GetConfigName`

```cpp title="redm.inc"
forward ReDM_GetConfigName(config[], const len)
```

При вычислении базового имени общего конфига. Можно изменить переданный буфер: вызывающий код строит путь и добавляет `.json`. Если буфер не менять, сохраняется обычное имя.

## `ReDM_GetConfigPrefixName`

```cpp title="redm.inc"
forward ReDM_GetConfigPrefixName(config[], const len, const mapPrefix[])
```

При вычислении имени конфига по префиксу карты. `mapPrefix` только для чтения; при необходимости изменяйте только буфер `config`. Вызывающий код добавляет `.json`.

В форвардах имён используйте базовое имя без пути и расширения. Изменения буфера копируются обратно: не выходите за переданный размер. Существующий конфиг конкретной карты всё равно имеет приоритет; явное имя в `redm_reload` не проходит через автоматический поиск.

[Объявления][header] · [Вызов и копирование буферов][dispatch] · [Порядок инициализации][lifecycle] · [Порядок поиска файлов](/ru/reference/config-files/)

[header]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/include/redm.inc#L86-L116
[dispatch]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_api.inc#L176-L216
[lifecycle]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch.sma#L80-L94
