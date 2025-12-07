import { proposalData } from "@/data/proposal";
import { Link } from "wouter";
import { navigationItems } from "@/lib/navigation";
import { Mail, Phone, MapPin } from "lucide-react";

/**
 * 页脚组件
 * 修复：使用 Link 组件的 className 属性，避免嵌套 <a> 标签
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-100 py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* 公司信息 */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/logo_sinocst.png" 
                alt="森储科技" 
                className="w-20 h-20 object-contain"
              />
              <div>
                <div className="font-bold text-white">森储科技</div>
                <div className="text-xs text-slate-400">AI ERP / MES</div>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              中国领先的ERP软件与技术服务提供商
            </p>
          </div>

          {/* 快速链接 */}
          <div>
            <h3 className="font-semibold text-white mb-4">快速链接</h3>
            <ul className="space-y-2">
              {navigationItems.slice(0, 3).map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-400 hover:text-blue-400 transition-colors cursor-pointer"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 产品 */}
          <div>
            <h3 className="font-semibold text-white mb-4">产品</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
                  AI ERP
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
                  MES
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
                  AI Agent
                </a>
              </li>
            </ul>
          </div>

          {/* 联系方式 */}
          <div>
            <h3 className="font-semibold text-white mb-4">联系我们</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                <a
                  href={`tel:${proposalData.company.contact.phone}`}
                  className="text-sm text-slate-400 hover:text-blue-400 transition-colors"
                >
                  {proposalData.company.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                <a
                  href={`mailto:${proposalData.company.contact.email}`}
                  className="text-sm text-slate-400 hover:text-blue-400 transition-colors"
                >
                  {proposalData.company.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-slate-400">
                  {proposalData.company.fullName}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* 分割线 */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-400">
              &copy; {currentYear} {proposalData.company.fullName}. 版权所有。
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
                隐私政策
              </a>
              <a href="#" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
                服务条款
              </a>
              <a href="#" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
                联系我们
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
