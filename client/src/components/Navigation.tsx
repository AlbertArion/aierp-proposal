import { Link, useLocation } from "wouter";
import { navigationItems } from "@/lib/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

/**
 * 导航栏组件
 * 修复：使用 Link 组件的 className 属性，避免嵌套 <a> 标签
 */
export default function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 cursor-pointer">
            <img 
              src="/logo_sinocst.png" 
              alt="森储科技" 
              className="w-20 h-20 md:w-24 md:h-24 object-contain"
            />
            <div className="hidden sm:block">
              <div className="text-sm font-bold text-foreground">
                森储科技
              </div>
              <div className="text-xs text-muted-foreground">
                AI ERP / MES
              </div>
            </div>
          </Link>

          {/* 桌面导航 */}
          <div className="hidden md:flex items-center gap-8">
            {navigationItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`text-sm font-medium transition-colors cursor-pointer ${
                  location === item.href
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* 移动菜单按钮 */}
          <button
            className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {/* 移动导航菜单 */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-border">
            {navigationItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`block px-4 py-2 rounded-lg transition-colors cursor-pointer ${
                  location === item.href
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-foreground hover:bg-secondary"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
