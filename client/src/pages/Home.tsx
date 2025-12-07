import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronRight, Zap, BarChart3, Users, Cpu } from "lucide-react";
import { proposalData } from "@/data/proposal";
import { AppendixText } from "@/components/AppendixText";

/**
 * 首页 - 展示方案的核心价值和亮点
 * 设计理念：科技感 + 商务专业
 */
export default function Home() {
  const highlights = [
    {
      icon: Cpu,
      title: "AI驱动",
      description: "采用先进的AI原生驱动技术，赋能企业智能决策"
    },
    {
      icon: BarChart3,
      title: "全价值链",
      description: "覆盖工艺-计划-采购-生产-仓储-质量-成本-核算全流程"
    },
    {
      icon: Users,
      title: "专业团队",
      description: "100+名ERP顾问，数百个成功案例"
    },
    {
      icon: Zap,
      title: "快速上线",
      description: "远程实施，2-4个月快速部署"
    }
  ];

  const stats = [
    {
      value: "100+",
      label: "专业顾问团队"
    },
    {
      value: "13+",
      label: "行业覆盖"
    },
    {
      value: "数百家",
      label: "成功案例"
    },
    {
      value: "944,000",
      label: "优惠价格（元）"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero 区 */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-20 md:py-32">
        {/* 背景装饰 */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* 左侧文本 */}
            <div className="animate-slideInLeft">
              <div className="inline-block mb-4 px-4 py-2 bg-blue-500/20 text-blue-200 rounded-full text-sm font-semibold">
                🚀 AI驱动的数字化转型
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                AI ERP / MES<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200">
                  一体化解决方案
                </span>
              </h1>
              <p className="text-lg text-blue-100 mb-8 leading-relaxed">
                森储科技为您提供企业全价值链的AI原生智能业财平台，帮助企业实现AI智能化转型，大幅提升运营效率。
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/proposal" className="btn-primary w-full sm:w-auto inline-flex items-center justify-center">
                  查看方案详情
                  <ChevronRight className="ml-2 w-4 h-4" />
                </Link>
                <Link href="/contact" className="btn-secondary w-full sm:w-auto inline-flex items-center justify-center">
                  联系我们
                </Link>
              </div>
            </div>

            {/* 右侧统计卡片 */}
            <div className="animate-slideInRight">
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/15 transition-all duration-300"
                  >
                    <div className="text-3xl font-bold text-blue-300 mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-blue-100">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 核心亮点 */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="section-title">为什么选择森储科技</h2>
            <p className="section-subtitle">
              我们提供业界领先的ERP/MES解决方案，帮助企业实现数字化转型
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="feature-card group"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${idx * 0.1}s both`
                  }}
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 方案概览 */}
      <section className="py-20 md:py-28 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="section-title">完整的解决方案</h2>
            <p className="section-subtitle">
              涵盖ERP、MES、AI Agent等全套系统
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* ERP */}
            <div className="card-premium p-8 hover:border-primary/50 transition-all">
              <div className="w-14 h-14 rounded-lg bg-blue-100 flex items-center justify-center mb-6">
                <BarChart3 className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">AI ERP</h3>
              <p className="text-muted-foreground mb-6">
                涵盖财务会计、管理会计、销售与分销、物资采购与仓储、生产计划与执行等核心模块
              </p>
              <div className="text-3xl font-bold text-primary mb-2">
                ¥{(proposalData.pricing.items[0].discounted / 10000).toFixed(1)}万+
              </div>
              <p className="text-sm text-muted-foreground">
                <AppendixText 
                  text={proposalData.pricing.items[0].remark}
                  excelPath="/docs/开创AI ERP MES项目报价方案-森储V1.2.xlsx"
                />
              </p>
            </div>

            {/* MES */}
            <div className="card-premium p-8 hover:border-primary/50 transition-all">
              <div className="w-14 h-14 rounded-lg bg-purple-100 flex items-center justify-center mb-6">
                <Cpu className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">MES</h3>
              <p className="text-muted-foreground mb-6">
                包含车间计划、工单执行、质量检验、数字大屏等模块，实现生产全流程数字化
              </p>
              <div className="text-3xl font-bold text-primary mb-2">
                ¥{(proposalData.software.slice(1).reduce((sum, item) => sum + item.discounted, 0) / 10000).toFixed(1)}万+
              </div>
              <p className="text-sm text-muted-foreground">
                多个模块组合
              </p>
            </div>

            {/* AI Agent */}
            <div className="card-premium p-8 hover:border-primary/50 transition-all">
              <div className="w-14 h-14 rounded-lg bg-green-100 flex items-center justify-center mb-6">
                <Zap className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">AI Agent</h3>
              <p className="text-muted-foreground mb-6">
                5大智能体（SD、MM、FI、CO、WM），通过自然语言实现智能查询和决策支持
              </p>
              <div className="text-3xl font-bold text-primary mb-2">
                ¥{(proposalData.pricing.items[1].discounted / 10000).toFixed(1)}万+
              </div>
              <p className="text-sm text-muted-foreground">
                <AppendixText 
                  text={proposalData.pricing.items[1].remark}
                  excelPath="/docs/开创AI ERP MES项目报价方案-森储V1.2.xlsx"
                />
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 成功案例 */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="section-title">成功案例</h2>
            <p className="section-subtitle">
              已为数百家企业提供专业的数字化转型服务
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {proposalData.company.successCases.map((company, idx) => (
              <div
                key={idx}
                className="p-4 rounded-lg bg-card border border-border text-center hover:border-primary/50 transition-all"
              >
                <p className="font-semibold text-foreground text-sm">
                  {company}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA 区 */}
      <section className="py-20 md:py-28 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            准备好开始您的数字化转型了吗？
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            联系我们的专业团队，了解如何通过AI ERP/MES解决方案提升您的企业竞争力
          </p>
          <Link href="/contact" className="btn-primary inline-flex items-center justify-center">
            立即联系我们
            <ChevronRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
