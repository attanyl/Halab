type LogContext = Record<string, unknown>;

export const logger = {
  info(message: string, context?: LogContext) {
    console.info(`[Lisan Halab] ${message}`, context ?? {});
  },
  warn(message: string, context?: LogContext) {
    console.warn(`[Lisan Halab] ${message}`, context ?? {});
  },
  error(message: string, context?: LogContext) {
    console.error(`[Lisan Halab] ${message}`, context ?? {});
  },
};
