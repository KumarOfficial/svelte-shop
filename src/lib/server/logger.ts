type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogContext {
	requestId?: string;
	userId?: string;
	[key: string]: unknown;
}

function formatLog(level: LogLevel, message: string, context?: LogContext): string {
	const timestamp = new Date().toISOString();
	const ctx = context ? ` ${JSON.stringify(context)}` : '';
	return `[${timestamp}] [${level.toUpperCase()}] ${message}${ctx}`;
}

export const logger = {
	debug(message: string, context?: LogContext) {
		if (process.env.NODE_ENV === 'development') {
			console.debug(formatLog('debug', message, context));
		}
	},

	info(message: string, context?: LogContext) {
		console.info(formatLog('info', message, context));
	},

	warn(message: string, context?: LogContext) {
		console.warn(formatLog('warn', message, context));
	},

	error(message: string, error?: unknown, context?: LogContext) {
		const errorMessage = error instanceof Error ? error.message : String(error);
		const stack = error instanceof Error ? error.stack : undefined;
		console.error(formatLog('error', message, { ...context, error: errorMessage, stack }));
	}
};
