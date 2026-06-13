export const config = {
  matcher: '/(.*)', // すべてのページ（今回はindex.htmlのみ）に適用
};

export default function middleware(request) {
  const authHeader = request.headers.get('authorization');

  if (authHeader) {
    const basicAuth = authHeader.split(' ')[1];
    const [user, password] = atob(basicAuth).split(':');

    // ▼ ここで販売用のIDとパスワードを設定します ▼
    const VALID_USER = 'buyer';         // 購入者用ID
    const VALID_PASS = 'commentiq2026'; // 購入者用パスワード

    if (user === VALID_USER && password === VALID_PASS) {
      // 認証成功：ページを表示
      return new Response(null, {
        headers: { 'x-middleware-next': '1' }
      });
    }
  }

  // 認証失敗・未入力時：入力ダイアログを表示
  return new Response('認証が必要です。noteの有料エリアに記載されているIDとパスワードを入力してください。', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="CommentIQ Pro"',
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}