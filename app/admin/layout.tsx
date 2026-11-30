import type { ReactNode } from "react";

export const metadata = {
  title: "Admin — VISTAS ACM",
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-[#020817] min-h-screen">
      {children}
    </div>
  );
}
