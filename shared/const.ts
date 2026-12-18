// Константы, общие для клиентского и серверного кода: cookie, таймаут и сообщения доступа.
/**
 * Публичная константа `COOKIE_NAME` предоставляет общее значение конфигурации или данных.
 */
export const COOKIE_NAME = "app_session_id";
/**
 * Публичная константа `ONE_YEAR_MS` предоставляет общее значение конфигурации или данных.
 */
export const ONE_YEAR_MS = 1000 * 60 * 60 * 24 * 365;
/**
 * Публичная константа `AXIOS_TIMEOUT_MS` предоставляет общее значение конфигурации или данных.
 */
export const AXIOS_TIMEOUT_MS = 30_000;
/**
 * Публичная константа `UNAUTHED_ERR_MSG` предоставляет общее значение конфигурации или данных.
 */
export const UNAUTHED_ERR_MSG = "Please login (10001)";
/**
 * Публичная константа `NOT_ADMIN_ERR_MSG` предоставляет общее значение конфигурации или данных.
 */
export const NOT_ADMIN_ERR_MSG = "You do not have required permission (10002)";
