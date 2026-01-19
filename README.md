## Module Federation starter (React + TypeScript)

⚠️ Внимание: это тестовый вариант проекта — возможны неточности и требуется доработка.

Стартовый шаблон микрофронтендов на React + TypeScript с использованием Module Federation.

Проект организован как monorepo. В текущем репозитории структура выглядит так:

```
package.json
tsconfig.base.json
apps/
  host/        # основной (host) приложение
  remote/      # ленивый микрофронтенд (remote)
packages/
  shared-types/ # общий пакет с типами
```

## ⚡ Требования

- Node.js 18+
- npm 9+ или Yarn 3+

## Установка

В корне репозитория выполните установку зависимостей для всех пакетов (workspaces):

```bash
npm install
```

## Запуск в режиме разработки

1. Сначала запустите remote (по умолчанию порт 3001):

```bash
npm run dev:remote
```

2. Затем запустите host (по умолчанию порт 3000):

```bash
npm run dev:host
```

Откройте в браузере:

```
http://localhost:3000
```

Host автоматически подгрузит удалённый модуль (remote) через Module Federation.

## Особенности

- Динамическая загрузка remote-модулей через Webpack Module Federation
- Ленивые загрузки с помощью `React.lazy` и `Suspense`
- Общая типизация через `packages/shared-types`
- Monorepo (npm/yarn workspaces) для удобной разработки

## Пример использования `shared-types`

`packages/shared-types/src/AppComponent.ts`:

```ts
import React from "react";

export type AppComponent = React.ComponentType<{ title: string }>;
```

В `apps/host/src/global.d.ts` объявите модуль remote, чтобы TypeScript распознавал импорт:

```ts
declare module "remote/App" {
  import { AppComponent } from "@demo/shared-types";
  const App: AppComponent;
  export default App;
}
```

(Проверьте `paths` и имена пакетов в `tsconfig` и `package.json` — в вашем репозитории они могут отличаться.)

## Сборка для продакшена

В каждом из пакетов можно вызвать сборку:

```bash
npm run build
```

В результате remote должен сгенерировать `remoteEntry.js`, а host — подключать его динамически.

## .gitignore (пример)

```
node_modules/
dist/
*.log
```

## Советы

- Сначала запускайте remote, затем host.
- Для добавления нового remote создайте пакет в `apps/` и подключите через `ModuleFederationPlugin`.
- Расширяйте `packages/shared-types` для общих интерфейсов и типов.

Если хотите — могу дополнительно:

- проверить/подправить `package.json` и скрипты в `apps/host` и `apps/remote`;
- добавить примеры Webpack ModuleFederation конфигурации;
- или прогнать локальный запуск и проверить консоль на ошибки.