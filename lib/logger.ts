type LogFields = Record<string, unknown>;

function serializeError(error: unknown) {
	if (error instanceof Error) {
		return {
			name: error.name,
			message: error.message,
			stack: error.stack,
			cause: error.cause,
		};
	}
	return error;
}

function write(level: "info" | "warn" | "error", event: string, fields: LogFields) {
	const line = JSON.stringify({
		time: new Date().toISOString(),
		level,
		event,
		...fields,
	});
	if (level === "error") {
		console.error(line);
	} else if (level === "warn") {
		console.warn(line);
	} else {
		console.log(line);
	}
}

export function logInfo(event: string, fields: LogFields = {}) {
	write("info", event, fields);
}

export function logWarn(event: string, fields: LogFields = {}) {
	write("warn", event, fields);
}

export function logError(event: string, fields: LogFields = {}, error?: unknown) {
	write("error", event, error === undefined ? fields : { ...fields, error: serializeError(error) });
}
