import type { ErrorRequestHandler, RequestHandler } from 'express';
export const notFound: RequestHandler = (req, res) => res.status(404).json({ message: `Route not found: ${req.method} ${req.path}` });
export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => { console.error(error); res.status(500).json({ message: 'An unexpected error occurred.' }); };
