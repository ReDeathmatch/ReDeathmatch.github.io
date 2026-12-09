Все девять нативов объявлены в [`redm.inc`][header]. Подключайте его вместе с заголовками, определяющими используемые теги и константы, и загружайте подходящий `ReDeathmatch.amxx`. Поведение проверено по исходникам ревизии `ab7e43a`.

## `redm_is_active`

```cpp title="redm.inc"
native bool: redm_is_active()
```

Текущее состояние режима. Загруженное ядро не обязательно включено.

## `redm_set_active`

```cpp title="redm.inc"
native bool: redm_set_active(const bool: active)
```

Изменяет состояние и возвращает true, если оно отличалось. Если оно уже совпадает, возвращает false. Используйте натив вместо прямой записи внутренней переменной.

## `redm_get_config`

```cpp title="redm.inc"
native JSON: redm_get_config()
```

Дескриптор текущего JSON. До успешной инициализации может вернуть `Invalid_JSON`. Не освобождайте, не изменяйте и не храните дескриптор после перезагрузки конфига. Нужные данные прочитайте, пока он действителен.

## `redm_get_equip_config`

```cpp title="redm.inc"
native JSON: redm_get_equip_config()
```

Объявлен и зарегистрирован, но в этой ревизии это заглушка: всегда возвращает `Invalid_JSON`.

## `redm_spawnstyles`

```cpp title="redm.inc"
native redm_spawnstyles()
```

Количество зарегистрированных стратегий. Перебирайте после их регистрации; до первой регистрации хранилище может не существовать.

## `redm_styleinfo`

```cpp title="redm.inc"
native redm_styleinfo(const style_index, name[], const length)
```

Записывает название по индексу с нуля и возвращает длину скопированной строки. Передайте действительный индекс и максимальную длину, например `charsmax(name)`. Неверный индекс вызывает ошибку выхода за границы.

## `redm_addstyle`

```cpp title="redm.inc"
native redm_addstyle(const name[], const function[])
```

Регистрирует стратегию и возвращает дескриптор одноадресного форварда, **не индекс стратегии**. Именованный public-обработчик получает индекс игрока одной ячейкой и должен вернуть true только после размещения, иначе false для штатного пути. Имена ограничены 31 символом; отсутствие обработчика вызывает ошибку натива.

## `redm_setstyle`

```cpp title="redm.inc"
native bool: redm_setstyle(const name[])
```

Выбирает стратегию по имени, `"none"` снимает выбор. Возвращает true при выборе или сбросе, false при неизвестном имени.

## `redm_curstyle`

```cpp title="redm.inc"
native redm_curstyle()
```

Индекс выбранной стратегии с нуля либо `-1`, если она не выбрана. Это не дескриптор форварда.

[Реализация][impl] · [Стратегии и штатный путь](/ru/explanation/spawn-ownership/) · [Форварды](/ru/reference/forwards/)

[header]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/include/redm.inc#L16-L84
[impl]: https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_api.inc#L32-L174
