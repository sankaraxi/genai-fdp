import QRCode from 'qrcode';
import { qrTarget } from './config.ts';

export async function qrSvg(label = 'QR code for this website'): Promise<string> {
  const svg = await QRCode.toString(qrTarget, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#111111', light: '#ffffff' } });
  return svg.replace('<svg ', `<svg role="img" aria-label="${label}" `);
}
export async function qrPng(): Promise<Buffer> {
  return QRCode.toBuffer(qrTarget, { type: 'png', margin: 2, width: 1200, errorCorrectionLevel: 'M' });
}
export async function qrSvgFile(): Promise<string> {
  return QRCode.toString(qrTarget, { type: 'svg', margin: 2, errorCorrectionLevel: 'M' });
}
