Запуск, проверки и сборка
=========================

Требования
----------

Для запуска проекта нужны Node.js 22 и pnpm 9.12.0. Версия pnpm указана в ``package.json``. Для Android-сборки на компьютере также потребуются Android SDK, JDK 17 и Android Studio. Рабочий процесс GitHub Actions использует Node.js 22 и Java 17.

Установка зависимостей
----------------------

Из корневой папки проекта выполните:

.. code-block:: console

   pnpm install --no-frozen-lockfile

Запуск приложения
-----------------

Чтобы открыть веб-версию через Expo, выполните:

.. code-block:: console

   pnpm dev:metro

Чтобы запустить Android на эмуляторе или подключённом устройстве:

.. code-block:: console

   pnpm android

Скрипт ``android`` запускает ``pnpm test`` и затем ``expo start --android``. Он открывает приложение для разработки, а не создаёт APK.

Скрипт ``pnpm dev`` одновременно запускает Metro и процесс ``dev:server``. Серверная часть не нужна для локального создания и хранения задач на главном экране.

Проверка кода и тесты
---------------------

.. code-block:: console

   pnpm test
   pnpm check
   pnpm lint

``pnpm test`` запускает Vitest. ``pnpm check`` выполняет TypeScript-проверку без генерации файлов. ``pnpm lint`` запускает Expo ESLint.

Сборка APK для Android
----------------------

В репозитории есть workflow ``Build Android APK`` в ``.github/workflows/build-android-apk.yml``. Он запускается при отправке изменений в ветку ``main`` или вручную из вкладки **Actions** на GitHub.

Чтобы запустить вручную, откройте **Actions → Build Android APK → Run workflow**. После успешной сборки скачайте artifact ``monthly-planner-release-apk``. Внутри находится ``app-release.apk``.

Локальная генерация Android-проекта выполняется командой ``npx expo prebuild --platform android``. Если проект Android уже создан, Release APK собирается из корня проекта командой:

.. code-block:: console

   cd android
   ./gradlew :app:assembleRelease --no-daemon

Сборка APK отличается от запуска ``pnpm android``: первая создаёт установочный файл, вторая запускает приложение для разработки.

Сборка этой документации
------------------------

Установите Python, создайте виртуальное окружение и поставьте Sphinx:

.. code-block:: console

   python -m venv .venv-docs
   source .venv-docs/bin/activate
   python -m pip install -r docs/requirements.txt
   python -m sphinx -b html docs docs/_build/html

В PowerShell используйте команды с путями Windows:

.. code-block:: powershell

   python -m venv .venv-docs
   .venv-docs\Scripts\Activate.ps1
   python -m pip install -r docs\requirements.txt
   python -m sphinx -b html docs docs\_build\html

Готовая главная страница будет находиться в ``docs/_build/html/index.html``.
