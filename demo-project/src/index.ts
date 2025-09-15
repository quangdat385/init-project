import express, { Request, Response } from 'express';
import path from 'path';
import { generateQRCode } from 'src/tests/qrcode';
import { testFileSystem } from '~/tests/file';
const app = express();
const port = 3000;
// testStringSearch();
// testRegex();
// testStringFunctions();
testFileSystem();
generateQRCode();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/static', express.static(path.join(__dirname, 'public')));
app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
})
