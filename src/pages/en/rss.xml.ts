import type { APIRoute } from 'astro';
import { rssResponse } from '../../components/blog';

export const GET: APIRoute = ({ site }) => rssResponse('en', site);
