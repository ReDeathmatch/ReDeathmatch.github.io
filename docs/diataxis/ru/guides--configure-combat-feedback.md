Для тренировочного профиля начните со звука без бонусов, затем включайте бонусы по одному. Вставьте эти настройки в существующий объект `cvars`.

```json
{
  "redm_hitsound": "1",
  "redm_fade": "0",
  "redm_healer": "0",
  "redm_healer_hs": "0",
  "redm_refill_ammo": "0"
}
```

Звук слышит атакующий человек. При подходящем попадании в голову тон выше, даже если выстрел не убил. Вспышку после убийства включает `redm_fade`, её видит человек, который убил противника; цвет и прозрачность задаются отдельно четырьмя числами в строке `redm_fade_colors`, например `"0 200 0 50"`. При лечении выбирается либо `redm_healer`, либо `redm_healer_hs`, значения не складываются. Штатная CVar `redm_refill_ammo` принимает `0` и `1`; при `1` перезаряжается текущее оружие.

На закрытом сервере возьмите двух людей в разных командах. Для чистого теста выключите бесконечный боезапас и другие автоматические пополнения. Начните с неполным здоровьем и магазином. Сравните несмертельное попадание в тело, обычное убийство и убийство в голову. Включайте по одному эффекту и следите за HUD стрелка, а не жертвы. Если урона нет, сначала проверьте игровые правила и [защиту после спавна](/ru/guides/spawn-protection/). После проверки верните прежний профиль.

[Эффекты при уроне и убийстве](https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_features.inc#L379-L421) · [Ограничения настройки боезапаса](https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch/ReDM_features.inc#L113-L122) · [Какие смерти запускают обработчик](https://github.com/ReDeathmatch/ReDeathmatch_AMXX/blob/ab7e43a4a54c876eac789ed2800802203c9fbc34/cstrike/addons/amxmodx/scripting/ReDeathmatch.sma#L152-L164).
