# QalaQuest — 35-spa

Работа №35: React Router, localStorage и творческая функция (вариант А — фильтр по городу). Добавьте квест в избранное, смените город фильтра: общий счётчик сохраняется. Откройте «Мои планы», добавьте план, нажмите F5 на том же адресе и порте. Проверьте /weather, /plans, /missing и ширину 375 px.

## Запуск (Windows PowerShell)
Рекомендуется Node.js 24 LTS.

```powershell
node --version
npm.cmd ci
npm.cmd run dev
```

Откройте адрес Local из терминала. Для остановки Ctrl+C.

## Сборка

```powershell
npm.cmd run build
npm.cmd run preview
```

Источник живой погоды: [Open-Meteo](https://open-meteo.com/). Учебные данные вымышленные.

## Docker и GitHub Actions

Открывайте папку `qalaquest-docker`, где находятся Dockerfile и package.json.
Для контейнера нужен Docker Desktop с Linux engine (WSL 2). Node.js 24 и Nginx находятся внутри образа, отдельно для Docker-запуска их устанавливать не нужно.

```powershell
docker build -t qalaquest:local .
docker run -d --name qalaquest-local -p 127.0.0.1:8080:80 qalaquest:local
docker ps --filter name=qalaquest-local
```

Адрес: http://127.0.0.1:8080/. Остановка и удаление контейнера: `docker rm -f qalaquest-local`.

Workflow `.github/workflows/qalaquest.yml` собирает образ при push в main и pull request в main, проверяет `/`, `/plans`, `/weather`, `/demo-weather.json`. После успешного push в main сохраняет образ `qalaquest:ci` в `qalaquest.tar` и загружает артефакт `qalaquest-image`.

Полная пошаговая инструкция, включая ошибку CI, исправление и доставку образа: `ИНСТРУКЦИЯ_DOCKER_CI_CD.md`.
