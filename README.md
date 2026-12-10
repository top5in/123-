# Ежедневник

Мобильное приложение-планировщик с календарём, локальным хранением дел и напоминаниями.

## Запуск

Требуются Node.js 22 и pnpm 9.12.0. Установите зависимости и запустите приложение на Android:

```bash
pnpm install --no-frozen-lockfile
pnpm android
```

`pnpm android` сначала выполняет unit-тесты, затем запускает приложение через Expo на эмуляторе или подключённом устройстве. Для веб-версии используйте `pnpm dev:metro`.

## Проверки

```bash
pnpm test
pnpm check
pnpm lint
```

## Документация

Исходники Sphinx находятся в папке `docs/`. Собранная HTML-версия лежит в `docs/_build/html/`.


Чтобы пересобрать HTML после изменения исходников документации:

```bash
python -m pip install -r docs/requirements.txt
python -m sphinx -b html docs docs/_build/html
```

[Открыть сайт документации](https://8765-imypdttperng85h4rvnxi-443b59ca.us5.manus.computer/)
