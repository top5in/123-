import type { CreateExpressContextOptions } from "@trpc/server/adapters/express";
import type { User } from "../../drizzle/schema";
import { sdk } from "./sdk";

/**
 * Тип `TrpcContext` задаёт форму и ограничения соответствующих данных.
 */
export type TrpcContext = {
  req: CreateExpressContextOptions["req"];
  res: CreateExpressContextOptions["res"];
  user: User | null;
};

/**
 * Документирует функцию `createContext`: выполняет операцию, обозначенную её именем.
 * @param opts Параметр функции.
 * @returns Результат выполнения функции.
 */
/**
 * Функция `createContext` выполняет операцию, определяемую её назначением.
 * @param opts Входное значение функции.
 * @returns Результат выполнения функции.
 */
export async function createContext(opts: CreateExpressContextOptions): Promise<TrpcContext> {
  let user: User | null = null;

  try {
    user = await sdk.authenticateRequest(opts.req);
  } catch (error) {
    // Authentication is optional for public procedures.
    user = null;
  }

  return {
    req: opts.req,
    res: opts.res,
    user,
  };
}
