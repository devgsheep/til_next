import SearchBar from "@/components/SearchBar";
import ServerTest from "@/components/ServerTest";
import { Metadata } from "next";
import { Suspense } from "react";

// SEO 설정
export const metadata: Metadata = {
  title: "내가 만드는 쇼핑몰",
  description: "쇼핑몰 만드는 것에 대한 소개글 입니다",
  openGraph: {
    title: "상품 홍보 페이지",
    description: "상품 홍보 페이지입니다.",
    images: [{ url: "/thumbnail.png" }],
  },
};

interface LayoutProps {
  children: React.ReactNode;
}

function Layout({ children }: LayoutProps) {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <SearchBar />
      </Suspense>
      <div>{children}</div>
    </div>
  );
}

export default Layout;
