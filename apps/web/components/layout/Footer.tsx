import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-blush-100 bg-white/50">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h3 className="font-display text-xl font-bold text-cocoa">My Phẩm</h3>
            <p className="mt-2 text-sm text-cocoa/70">
              Cửa hàng mỹ phẩm uy tín với flash sale hàng ngày
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-cocoa">Sản phẩm</h4>
            <ul className="mt-2 space-y-1 text-sm text-cocoa/70">
              <li>
                <Link href="/catalog?category=serum">Serum</Link>
              </li>
              <li>
                <Link href="/catalog?category=mask">Mask</Link>
              </li>
              <li>
                <Link href="/catalog?category=kem-duong">Kem dưỡng</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-cocoa">Hỗ trợ</h4>
            <ul className="mt-2 space-y-1 text-sm text-cocoa/70">
              <li>
                <Link href="/account">Tài khoản</Link>
              </li>
              <li>
                <Link href="/cart">Giỏ hàng</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-cocoa">Liên hệ</h4>
            <p className="mt-2 text-sm text-cocoa/70">
              Email: support@mypham.com
              <br />
              Hotline: 1900-xxxx
            </p>
          </div>
        </div>
        <div className="mt-8 border-t border-blush-100 pt-8 text-center text-sm text-cocoa/60">
          © 2024 My Phẩm. All rights reserved.
        </div>
      </div>
    </footer>
  );
}



