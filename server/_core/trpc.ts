// Создаёт базовые tRPC-процедуры и middleware для обычного пользователя и администратора.
import { NOT_ADMIN_ERR_MSG, UNAUTHED_ERR_MSG } from "../../shared/const.js";
import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import type { TrpcContext } from "./context";

const t = initTRPC.context<TrpcContext>().create({
  transformer: superjson,
});

/**
 * Публичная константа `router` предоставляет общее значение конфигурации или данных.
 */
export const router = t.router;
/**
 * Публичная константа `publicProcedure` предоставляет общее значение конфигурации или данных.
 */
export const publicProcedure = t.procedure;

const requireUser = t.middleware(async (opts) => {
  const { ctx, next } = opts;

  if (!ctx.user) {
    throw new TRPCError({ code: "UNAUTHORIZED", message: UNAUTHED_ERR_MSG });
  }

  return next({
    ctx: {
      ...ctx,
      user: ctx.user,
    },
  });
});

/**
 * Публичная константа `protectedProcedure` предоставляет общее значение конфигурации или данных.
 */
export const protectedProcedure = t.procedure.use(requireUser);

/**
 * Публичная константа `adminProcedure` предоставляет общее значение конфигурации или данных.
 */
export const adminProcedure = t.procedure.use(
  t.middleware(async (opts) => {
    const { ctx, next } = opts;

    if (!ctx.user || ctx.user.role !== "admin") {
      throw new TRPCError({ code: "FORBIDDEN", message: NOT_ADMIN_ERR_MSG });
    }

    return next({
      ctx: {
        ...ctx,
        user: ctx.user,
      },
    });
  }),
);
