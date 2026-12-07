# F1 Live Hub

Статично приложение на български за Формула 1 и Формула 2. Сезон 2027 се отваря по подразбиране. Изборът „2026 · Архив“ е наличен и за двете серии. Директен адрес за архива: `index.html?season=2026`.

## Източници и обновяване

- **F1 2027:** [официален календар и тестове](https://www.formula1.com/en/racing/2027), [спринтове от FIA](https://www.fia.com/news/2027-fia-formula-one-world-championship-calendar-announced) и [официални състави](https://www.formula1.com/en/latest/article/2027-f1-line-ups-confirmed-in-full-who-is-on-the-grid-for-next-season.4CSw0BzYUotJ459iJ8jEGX). Приложението проверява Jolpica за конкретната година на всеки пет минути. Вграденият календар се показва и при недостъпен API. Часовете на сесиите се показват при наличност.
- **F2 2027:** [обявен календар](https://www.fiaformula2.com/en/latest/article/fia-formula-2-championship-announce-2027-season-calendar.4wnKwYRPord5JXNqtqUefN) и [официален списък на отборите](https://www.fiaformula2.com/en/latest/article/eleven-teams-selected-for-the-2027-2029-fia-formula-2-seasons.3vtuYEP40EqM3rVoBurmiw). Календарът отбелязва условията за Монреал и Истанбул. Обявените състави в `season-2027.js` се поддържат по съобщенията на FIA Formula 2. Свободните места и необявените часове остават без предположения.
- **F2 класиране:** GitHub Actions проверява [класирането на пилотите](https://www.fiaformula2.com/en/standings/2027/drivers) и [отборите](https://www.fiaformula2.com/en/standings/2027/teams) на всеки шест часа. При публикувани промени обновява само `f2-2027-standings.js`. Ако източникът върне празна таблица след публикувано класиране, последното валидно копие се запазва.
- **Архив 2026:** фиксирани крайни класирания и календари. Архивът на F1 съдържа победителите във всички 23 проведени Гран при, по данни на Jolpica. Подробните класирания по състезания са достъпни от официалните страници на F1 и F2 през календара.

## Преглед

Отворете `index.html` в браузър. За локален HTTP сървър изпълнете `python3 -m http.server 8000` в папката на проекта и отворете `http://localhost:8000`. Шрифтовете, стиловете от CDN и онлайн обновяването използват интернет.
