/**
 * Base HTTP error class with status code.
 * Throw this from route handlers to send specific HTTP errors.
 */
/**
 * Класс `HttpError` представляет компоненту предметной области и её поведение.
 */
export class HttpError extends Error {
  constructor(
    public statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = "HttpError";
  }
}

// Convenience constructors
/**
 * Публичная константа `BadRequestError` предоставляет общее значение конфигурации или данных.
 */
export const BadRequestError = (msg: string) => new HttpError(400, msg);
/**
 * Публичная константа `UnauthorizedError` предоставляет общее значение конфигурации или данных.
 */
export const UnauthorizedError = (msg: string) => new HttpError(401, msg);
/**
 * Публичная константа `ForbiddenError` предоставляет общее значение конфигурации или данных.
 */
export const ForbiddenError = (msg: string) => new HttpError(403, msg);
/**
 * Публичная константа `NotFoundError` предоставляет общее значение конфигурации или данных.
 */
export const NotFoundError = (msg: string) => new HttpError(404, msg);
