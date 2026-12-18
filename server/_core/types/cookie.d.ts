/** Объявляет тип функции parse для пакета cookie, отсутствующей в используемых типах. */
declare module "cookie" {
  export function parse(str: string, options?: Record<string, unknown>): Record<string, string>;
}
