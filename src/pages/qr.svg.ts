import type { APIRoute } from 'astro';
import { qrSvgFile } from '../lib/qr';
export const GET: APIRoute = async () => new Response(await qrSvgFile(), { headers: { 'Content-Type': 'image/svg+xml' } });
