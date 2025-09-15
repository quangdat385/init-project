import path from 'path';
import QRCode from 'qrcode';

async function generateQRCode() {
  const text = 'https://example.com';

  QRCode.toFile(path.resolve('src', 'public', 'qrcode.png'), text, {
    color: {
      dark: '#000',  // Màu QR
      light: '#FFF'  // Màu nền
    }
  }, function (err?: Error | null) {
    if (err) throw err;
    console.log('QR code saved to qrcode.png');
  });

}
export { generateQRCode };