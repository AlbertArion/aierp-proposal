import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";

/**
 * 404 页面
 */
export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl font-bold text-primary mb-4">
            404
          </h1>
          <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-4">
            页面未找到
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            抱歉，您访问的页面不存在或已被删除
          </p>
        </div>

        <Link href="/" className="btn-primary inline-flex items-center justify-center">
          <ChevronLeft className="mr-2 w-4 h-4" />
          返回首页
        </Link>
      </div>
    </div>
  );
}
