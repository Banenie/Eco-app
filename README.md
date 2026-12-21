Для запуска:

docker compose up


После запуска заполняем базу данных:

docker compose exec backend python -m app.seed


Остановка:

docker compose down


Остановка с очищением (удалятся данные пользователя и записи в бд):

docker compose down -v


Фронтенд работает на http://localhost:5173

