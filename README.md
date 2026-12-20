# Digital Asset Studio

Статичний сайт, що поєднує beauty-журнал та портфоліо веброзробки для beauty-брендів. Сторінка використовує шрифти Manrope та Playfair Display, локальні медіафайли й vanilla JavaScript без кроку збірки.

## Медіа

- Фото зберігаються в `media/` та підключаються напряму з HTML.
- Для статті «М'яка сила монохрому» використовується `media/blog-04-monochrome-portrait.jpeg`, а для редакційного банера — `media/laptop-digital-asset-studio.jpeg`.
- Фонове відео Hero: `media/digital-asset-studio.mp4`; зараз використовується MP4 з відео H.264. Відтворюється без звуку з `preload="none"` та локальним poster-фото.
- Для заміни відео збережіть його за тим самим шляхом і форматом MP4.

## Форми та контакти

Форма запиту на розробку та підписка на дайджест надсилаються через Formspree `https://formspree.io/f/mqpbqynk`. Контакти: Telegram `@aura504`, Viber `+38 (063) 280 58 29`.

## Локальний перегляд

```bash
python3 -m http.server 4173
```

Відкрийте `http://localhost:4173/`.
