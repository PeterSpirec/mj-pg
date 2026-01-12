import createMiddleware from 'next-intl/middleware';
import {routing} from './app/routing';

const middleware = createMiddleware(routing);

export default middleware;

export const config = {
  // Match all pathnames except for static files
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};