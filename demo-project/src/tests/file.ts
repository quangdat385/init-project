import fs from 'fs';
import path from 'path';


export function testFileSystem() {
  const filePath = 'src/tests/sample.json';
  const dirPath = 'src/tests';
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`Directory created at ${dirPath}`);
  }
  const content = { message: 'Hello, File System!' };
  console.log(content);
  fs.writeFileSync(filePath, JSON.stringify(content));
  console.log(`File written to ${filePath}`);
  const readContent = fs.readFileSync(filePath, 'utf-8');
  console.log(`File content: `, JSON.parse(readContent));
  // fs.unlinkSync(filePath);
  // console.log(`File ${filePath} deleted`);
}


function backupFile(src: string, destDir: string) {
  if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });
  const dest = path.join(destDir, path.basename(src));
  fs.copyFileSync(src, dest);
  console.log(`Đã sao lưu ${src} vào ${dest}`);
}

/**
 * Lọc tệp theo định dạng (đuôi file)
 */
function filterFilesByExt(dir: string, ext: string): string[] {
  return fs.readdirSync(dir)
    .filter(file => file.endsWith(ext))
    .map(file => path.join(dir, file));
}

/**
 * Thống kê dung lượng thư mục (tính tổng size các file)
 */
function getDirSize(dir: string): number {
  let total = 0;
  const files = fs.readdirSync(dir, { withFileTypes: true });
  for (const file of files) {
    const fullPath = path.join(dir, file.name);
    if (file.isDirectory()) {
      total += getDirSize(fullPath);
    } else {
      total += fs.statSync(fullPath).size;
    }
  }
  return total;
}
export { backupFile, filterFilesByExt, getDirSize };