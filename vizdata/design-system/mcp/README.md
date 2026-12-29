# Vizdata — FigCraft MCP setup on macOS / Настройка FigCraft MCP на macOS

[English](#english) · [Русский](#русский)

## English

[Back to the design system](../README.md#english)

You need macOS, FigCraft installed at `/Applications/FigCraft.app`, the separate `figcraft-cli` utility and an MCP client that supports STDIO. The settings below are for Codex. Project paths are relative to the `vizdata/` editor folder.

**Verification status.** This configuration targets FigCraft 0.15.0. Launching the app on macOS and connecting over MCP have not been tested with this version. We have not confirmed whether release 0.15.0 includes a separate CLI archive.

### Connect FigCraft to Codex

1. **Check the app.** Make sure FigCraft is installed at `/Applications/FigCraft.app`. Save any open documents and quit the app with **⌘Q**.
2. **Install the CLI.** Check **Assets** on the [FigCraft 0.15.0 release page](https://github.com/storytold/figcraft/releases/tag/v0.15.0). If `figcraft-cli-0.15.0-macos-universal.zip` is available, extract it. Otherwise, follow the [FigCraft MCP instructions](https://github.com/storytold/figcraft/blob/main/docs/mcp.md) to find a compatible CLI build. Create `design-system/mcp/bin/` if needed, then put the `figcraft-cli` executable in that folder.
3. **Launch FigCraft.** In Finder, double-click `design-system/mcp/Start-FigCraft-MCP.command`. The script opens `design-system/dataviz-ui.figcraft` and enables local control of FigCraft on port 7979. The launch options restrict automated reads and writes to the `vizdata/` editor folder.
4. **Configure Codex.** Copy the snippet from [figcraft-config.toml](figcraft-config.toml) into `~/.codex/config.toml`, keeping your other settings. In `command`, replace the example path with the absolute path to `figcraft-cli` from step 2. If you use the settings interface, choose **STDIO** and copy `command` and `args` from the snippet, replacing the path as above.
5. **Verify the connection.** Restart Codex and return to the project. Ask the assistant to list the FigCraft MCP tools, read the open design and take a screenshot. Check that the tools are available and both operations succeed.

### Troubleshooting

- **The client asks for a URL.** Choose STDIO. Codex launches the CLI as a separate process. The CLI uses port 7979 to communicate with FigCraft. Do not enter `http://localhost:7979` in the MCP server URL field.
- **Two instances of FigCraft open.** Save your documents, close the new instance and quit the old one. Repeat step 3. Avoid force-quitting either process.
- **macOS blocks the CLI.** Use an official signed release. Keep Gatekeeper and other security protections enabled.

### Official documentation

[FigCraft MCP](https://github.com/storytold/figcraft/blob/main/docs/mcp.md) · [FigCraft control protocol](https://github.com/storytold/figcraft/blob/main/docs/control-protocol.md) · [MCP in Codex](https://developers.openai.com/codex/mcp/)

---

## Русский

[К дизайн-системе](../README.md#русский)

Для подключения нужны macOS, приложение FigCraft в `/Applications/FigCraft.app`, отдельная утилита `figcraft-cli` и клиент MCP с поддержкой STDIO. Ниже приведены настройки для Codex. Пути к файлам проекта указаны от папки редактора `vizdata/`.

**Статус проверки.** Конфигурация подготовлена для FigCraft 0.15.0. Запуск на macOS и подключение MCP с этой версией не проверены. Наличие отдельного архива CLI в выпуске 0.15.0 также не подтверждено.

### Подключение

1. **Приложение.** Убедитесь, что FigCraft установлен в `/Applications/FigCraft.app`. Сохраните открытые документы и полностью завершите приложение сочетанием **⌘Q**.
2. **Утилита CLI.** На странице [FigCraft 0.15.0](https://github.com/storytold/figcraft/releases/tag/v0.15.0) проверьте раздел **Assets**. Если доступен архив `figcraft-cli-0.15.0-macos-universal.zip`, распакуйте его. Если его нет, сверьтесь с [инструкцией FigCraft MCP](https://github.com/storytold/figcraft/blob/main/docs/mcp.md) и найдите совместимую сборку CLI. Создайте папку `design-system/mcp/bin/`, если её ещё нет, и поместите туда исполняемый файл `figcraft-cli`.
3. **Запуск.** В Finder дважды щёлкните `design-system/mcp/Start-FigCraft-MCP.command`. Скрипт открывает макет `design-system/dataviz-ui.figcraft` и включает локальное управление FigCraft на порту 7979. Параметры запуска ограничивают чтение и запись через автоматизацию папкой редактора `vizdata/`.
4. **Подключение.** Скопируйте фрагмент из [figcraft-config.toml](figcraft-config.toml) в `~/.codex/config.toml`, сохранив остальные настройки. В поле `command` замените пример на полный путь к `figcraft-cli` из шага 2. При настройке через интерфейс выберите **STDIO** и перенесите `command` и `args` из фрагмента с той же заменой пути.
5. **Проверка.** Перезапустите Codex и вернитесь к проекту. Попросите ассистента показать список инструментов FigCraft MCP, прочитать открытый макет и сделать снимок экрана. Убедитесь, что доступны инструменты и обе операции выполняются.

### Если подключение не работает

- **Клиент запрашивает URL.** Выберите STDIO. Codex запускает CLI как отдельный процесс. Порт 7979 служит для связи CLI с приложением FigCraft. Не вводите `http://localhost:7979` в поле URL сервера MCP.
- **Открылись два экземпляра FigCraft.** Сохраните документы, закройте новый экземпляр и завершите старый. Повторите запуск из шага 3. Не завершайте процессы принудительно.
- **macOS блокирует запуск CLI.** Используйте официальный подписанный выпуск. Оставьте Gatekeeper и другие средства защиты включёнными.

### Официальная документация

[FigCraft MCP](https://github.com/storytold/figcraft/blob/main/docs/mcp.md) · [Протокол управления FigCraft](https://github.com/storytold/figcraft/blob/main/docs/control-protocol.md) · [MCP в Codex](https://developers.openai.com/codex/mcp/)
