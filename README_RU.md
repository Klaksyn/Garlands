# [EN](README.md) | RU

# Гирлянды (Garlands)
Простые праздничные гирлянды для вашей веб-страницы.

![image garlands](tmp_img/img.png)

## Как использовать?
1. Подключите CSS и JS файлы, затем инициализируйте класс `Garlands`:

```
<link href="{{ asset('addons/garlands/garlands.css') }}" rel="stylesheet">
<script src="{{ asset('addons/garlands/Garlands.js') }}"></script>

<script>
    const garlands = new Garlands(15, 15, 25);
    garlands.show();
</script>
```

2. Передайте параметры в `new Garlands(countGarlands, startDecDay, endJanDay)`:
   - **`countGarlands`** *(число, по умолчанию: `15`)* — количество лампочек в гирлянде.
   - **`startDecDay`** *(число)* — день в декабре, с которого гирлянда показывается (например, `15`).
   - **`endJanDay`** *(число)* — день в январе, до которого гирлянда работает включительно (например, `25`).

3. Управляйте отображением в любой момент с помощью методов:
   - `garlands.show()` — показывает гирлянду (если текущая дата попадает в заданный диапазон).
   - `garlands.hide()` — убирает гирлянду со страницы.

Приятного использования!
