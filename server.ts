import browserSync from 'browser-sync';
import { file, serve } from 'bun';

// 静的ファイルサーバーを起動
const server = serve({
  port: 8080,
  async fetch(req) {
    const url = new URL(req.url);
    let path = url.pathname;

    if (path === '/') {
      path = '/index.html';
    }

    const filePath = `./static${path}`;
    try {
      const targetFile = await file(filePath);
      if (await targetFile.exists()) {
        return new Response(targetFile);
      } else {
        return new Response('404 Not Found', { status: 404 });
      }
    } catch (error) {
      console.error(error);
      return new Response('500 Internal Server Error', { status: 500 });
    }
  },
});

// browser-syncを設定
browserSync.init({
  proxy: 'localhost:8080', // Bunサーバーをプロキシ
  port: 3000, // browser-syncのポート
  files: [
    './static/**/*.css', // CSSファイルの変更を監視
    './static/**/*.html', // HTMLファイルの変更を監視
    './static/**/*.js', // JSファイルの変更を監視
  ],
  notify: false, // ブラウザ通知を無効化
  open: true, // ブラウザを自動で開く
});

console.log('💻 Server is running on http://localhost:8080');
console.log('🔄 Browser-sync is running on http://localhost:3000');
