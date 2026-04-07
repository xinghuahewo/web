import { Container } from './container';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container wide>
        <div className="site-footer-inner">
          <p>一个持续生长的中文数字花园。</p>
          <p>用 Next.js 与 MDX 构建，先让内容长出来，再慢慢打磨结构。</p>
        </div>
      </Container>
    </footer>
  );
}
