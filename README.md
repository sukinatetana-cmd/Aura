# Digital Asset Studio

Статичний сайт, що поєднує beauty-журнал та портфоліо веброзробки для beauty-брендів. Сторінка використовує шрифти Manrope та Playfair Display, локальні медіафайли й vanilla JavaScript без кроку збірки.

## Медіа

- Фото зберігаються у WebP та AVIF в `media/`; картки мають responsive-кандидати з точними intrinsic dimensions, а зображення нижче першого екрана завантажуються ліниво.
- Локальні підмножини Manrope 400/500 та Playfair Display 500 зберігаються в `media/fonts/`; ліцензії SIL OFL додаються поруч.
- Статті Beauty-журналу 07–08 зображені в `images/article-07.webp` та `images/article-08.webp`; повні тексти відкриваються в нативному HTML-діалозі без сторонніх бібліотек.
- Hero головної використовує WebP-фото `media/about-studio.webp` із пріоритетним завантаженням.
- При заміні зображень оновлюйте всі відповідні responsive-варіанти та розміри в HTML.

## Форми та контакти

Форма запиту на розробку та підписка на дайджест надсилаються через Formspree `https://formspree.io/f/mqpbqynk`. Контакти: Telegram `@aura504`, Viber `+38 (063) 280 58 29`.

## Локальний перегляд

```bash
python3 -m http.server 4173
```

Відкрийте `http://localhost:4173/`.
