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

Исходники Sphinx находятся в `docs/`. HTML-сайт собирается автоматически workflow `.github/workflows/deploy-docs.yml` при отправке изменений документации в ветку `main`.

Для первой публикации загрузите workflow и папку `docs/` в GitHub. В репозитории откройте **Settings → Pages** и выберите **GitHub Actions** в качестве источника публикации. После успешного выполнения workflow сайт будет доступен по адресу ниже.

Чтобы собрать сайт локально, выполните:

```bash
python -m pip install -r docs/requirements.txt
python -m sphinx -W -b html docs docs/_build/html
```

[Открыть сайт документации](https://top5in.github.io/123-/)
