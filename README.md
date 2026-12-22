# EN | [RU](README_RU.md)

# Garlands
Simple garlands for your web page

![image garlands](tmp_img/img.png)

## How to use?
1. Include the CSS and JS files, then initialize the `Garlands` class:

```
<link href="{{ asset('addons/garlands/garlands.css') }}" rel="stylesheet" >
<script src="{{ asset('addons/garlands/Garlands.js') }}"></script>

<script>
    const garlands = new Garlands(15, 15, 25);
    garlands.show();
</script>
```

2. Pass your parameters to `new Garlands(countGarlands, startDecDay, endJanDay)`:
   - **`countGarlands`** *(number, default: `15`)* — Number of garland bulbs to display.
   - **`startDecDay`** *(number)* — Day in December when the garlands turn on (e.g., `15`).
   - **`endJanDay`** *(number)* — Day in January when the garlands turn off (e.g., `25`).

3. Control visibility anytime with:
   - `garlands.show()` — Displays the garlands (if within the active date range).
   - `garlands.hide()` — Removes the garlands from the page.

Enjoy!
