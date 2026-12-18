// Общие константы приложения: имя cookie, таймаут и сообщения об ошибках доступа.
/** Имя cookie, в которой хранится идентификатор сессии приложения. */
export const COOKIE_NAME = "app_session_id";
/** Продолжительность одного года в миллисекундах (365 дней). */
export const ONE_YEAR_MS = 1000 * 60 * 60 * 24 * 365;
/** Таймаут HTTP-запроса Axios в миллисекундах. */
export const AXIOS_TIMEOUT_MS = 30_000;
/** Сообщение об ошибке для неавторизованного пользователя. */
export const UNAUTHED_ERR_MSG = "Please login (10001)";
/** Сообщение об ошибке при отсутствии административных прав. */
export const NOT_ADMIN_ERR_MSG = "You do not have required permission (10002)";
