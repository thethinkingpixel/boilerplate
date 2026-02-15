import { cache } from 'react';
import { headers } from 'next/headers';
import { initTRPC, TRPCError } from '@trpc/server';
import { auth } from '@/lib/auth';

export const createTRPCContext = cache(async () => {
    /**
     * @see https://trpc.io/docs/server/context
     */
    return {
        headers: new Headers(await headers()),
    };
});

// Avoid exporting the entire t-object
// since it's not very descriptive
// For instance, the user of a t variable
// is common in i18n libraries.
const t = initTRPC.context<typeof createTRPCContext>().create({
    /**
     * @see https://trpc.io/docs/server/data-transformer
     */
    // transformer: superjson,
});

// Base router and procedure helpers
export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;
export const publicProcedure = t.procedure;

export const protectedProcedure = publicProcedure.use(async ({ ctx, next }) => {
    const session = await auth.api.getSession({
        headers: await headers(),
    });
    
    if (!session) {
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Unauthorized" });
    }

    return next({
        ctx: {
            ...ctx,
            session,
            user: session.user,
        },
    });
});
