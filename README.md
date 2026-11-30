# recharts-zscore-chart

Линейный график на Next.js и Recharts, на котором выделены выбросы: точки, у которых модуль z-score больше 1. Сделан 3 мая 2025 года (по датам коммитов), автор: Олег ([Oleg4311](https://github.com/Oleg4311)), full-stack разработчик.

**Демо (Vercel):** https://recharts-zscore-chart.vercel.app

![График с выделенными точками и подсказкой](docs/screenshot.png)

*Снимок локальной production-сборки. Данные демонстрационные и записаны в коде компонента.*

## Что делает

- Рисует два ряда (`pv` и `uv`) по семи точкам.
- Для каждого ряда считает z-score: `(значение − среднее) / стандартное отклонение` (по всей совокупности, деление на `n`).
- Точки с `|z| > 1` рисует крупными, с красной обводкой.
- В подсказке показывает значение и z-score.

## Стек

Next.js 14 (Pages Router), React 18, TypeScript, Recharts 2, CSS Modules.

## Запуск

```bash
npm ci
npm run dev                  # разработка: http://localhost:3000
npm run build && npm start   # production-сборка
```

Тесты расчёта z-score (нужен Node.js 22.6 или новее, в CI используется 24):

```bash
npm test
```

## Ограничения

- Выделяются только точки, участки линий между ними не окрашиваются.
- Данные заданы в коде, загрузки своих данных нет.
- Зависимости не обновлялись: `npm audit` в ноябре 2026 года сообщает об одной критической и четырёх высоких уязвимостях, в том числе в Next.js 14.1.0.
- Копия на GitHub Pages (ветка `gh-pages`) при проверке в ноябре 2026 года не работала: файлы из каталога `_next/` отвечали ошибкой, и график не отображался. Эта ветка собрана отдельно и не обновляется из `main`.

## Что добавлено позже

В 2026 году с помощью Claude Code: расчёт вынесен в `lib/zscore.ts` и покрыт тестами, постоянный ряд даёт `z = 0` вместо `NaN`, точкам графика добавлены React-ключи, настроен CI, написано это описание. Исходное состояние отмечено тегом `original`.

## English

A Next.js + Recharts line chart (May 2025) that highlights points whose absolute z-score exceeds 1, using hard-coded sample data. Run `npm ci && npm run dev`; test with `npm test`. Dependencies are outdated and have known vulnerabilities, and the GitHub Pages copy did not render in November 2026; use the Vercel demo. Tests, CI and this README were added in 2026 with Claude Code; the original state is tagged `original`.
