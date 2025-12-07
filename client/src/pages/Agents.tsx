import { proposalData } from "@/data/proposal";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Cloud } from "lucide-react";

/**
 * AI Agent 页面 - 展示5大智能体的功能
 */
export default function Agents() {
  return (
    <div className="min-h-screen bg-background">
      {/* 页面标题 */}
      <section className="bg-gradient-to-br from-slate-900 to-blue-900 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            AI Agent 智能体
          </h1>
          <p className="text-lg text-blue-100">
            5大智能体，通过自然语言实现智能查询和决策支持
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 md:py-20">
        {/* 智能体总览 */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-8">
            {proposalData.agents.map((agent, idx) => (
              <Card key={idx} className="card-premium p-8 hover:border-primary/50 transition-all">
                <div className="flex items-start justify-between mb-6">
                  <h3 className="text-xl font-bold text-foreground">
                    {agent.name}
                  </h3>
                  <div className="flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-400 rounded-full text-xs font-semibold">
                    <Cloud className="w-3 h-3" />
                    {agent.deploymentMode}
                  </div>
                </div>

                {/* 功能列表 */}
                <div className="space-y-3 mb-6">
                  {agent.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* 价格 */}
                <div className="pt-6 border-t border-border">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">年度服务费</span>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">
                        ¥{(agent.discountedPrice / 10000).toFixed(1)}万+
                      </div>
                      <div className="text-xs text-muted-foreground line-through">
                        ¥{(agent.originalPrice / 10000).toFixed(1)}万+
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* 智能体说明 */}
        <section className="mb-16">
          <h2 className="section-title mb-8">智能体功能说明</h2>

          <div className="space-y-6">
            {[
              {
                name: "SD Agent - 销售与分销智能体",
                description: "通过自然语言对话方式，支持销售订单查询、ATP可用性检查、订单复制、页面智能跳转等功能，帮助销售人员快速查询订单状态和进行业务操作。"
              },
              {
                name: "MM Agent - 物料管理智能体",
                description: "支持采购订单、采购申请、收货、库存等查询，以及物料主数据查询和页面智能跳转，帮助采购和仓储人员高效管理物料。"
              },
              {
                name: "FI Agent - 财务会计智能体",
                description: "支持会计凭证、科目余额、财务报表、应收应付等查询，以及账龄分析和页面跳转，帮助财务人员快速获取财务数据和分析。"
              },
              {
                name: "CO Agent - 管理会计智能体",
                description: "支持成本中心、成本要素、内部订单、成本分析、产品成本等查询，帮助管理层进行成本控制和经营分析。"
              },
              {
                name: "WM Agent - 仓储管理智能体",
                description: "支持库存、库存移动、库存盘点、入库出库、库存预警等查询，帮助仓储人员实时掌握库存状况。"
              }
            ].map((item, idx) => (
              <Card key={idx} className="card-premium p-6">
                <h3 className="font-semibold text-foreground mb-2">
                  {item.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* 部署方式 */}
        <section className="mb-16">
          <h2 className="section-title mb-8">部署方式</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="card-premium p-8 bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
              <h3 className="text-xl font-semibold text-foreground mb-4">
                云端 SaaS 模式
              </h3>
              <p className="text-muted-foreground mb-6">
                AI Agent功能部署在云端，按年付费，适合希望降低IT投入、快速上线的企业。
              </p>
              <ul className="space-y-2 text-sm text-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  快速部署（1-2周）
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  数据云端存储
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  自动更新升级
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  按年付费
                </li>
              </ul>
            </Card>

            <Card className="card-premium p-8 bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-800">
              <h3 className="text-xl font-semibold text-foreground mb-4">
                本地部署模式
              </h3>
              <p className="text-muted-foreground mb-6">
                AI Agent功能部署在客户本地服务器，数据完全本地化，适合对数据安全要求高的企业。
              </p>
              <ul className="space-y-2 text-sm text-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  数据本地存储
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  完全控制
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  定制化部署
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  专业支持
                </li>
              </ul>
            </Card>
          </div>
        </section>

        {/* 价格总览 */}
        <section className="mb-16">
          <h2 className="section-title mb-8">AI Agent 价格总览</h2>

          <Card className="card-premium p-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  原价（5个Agent）
                </p>
                <p className="text-3xl font-bold text-foreground">
                  ¥{(proposalData.agents.reduce((sum, agent) => sum + agent.originalPrice, 0) / 10000).toFixed(1)}万+
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  优惠金额
                </p>
                <p className="text-3xl font-bold text-red-600">
                  -¥{((proposalData.agents.reduce((sum, agent) => sum + agent.originalPrice, 0) - proposalData.agents.reduce((sum, agent) => sum + agent.discountedPrice, 0)) / 10000).toFixed(1)}万+
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  优惠后价格
                </p>
                <p className="text-3xl font-bold text-primary">
                  ¥{(proposalData.agents.reduce((sum, agent) => sum + agent.discountedPrice, 0) / 10000).toFixed(1)}万+
                </p>
              </div>
            </div>
          </Card>
        </section>

        {/* 实施说明 */}
        <section>
          <h2 className="section-title mb-8">实施说明</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="card-premium p-6">
              <h3 className="font-semibold text-foreground mb-2">
                实施周期
              </h3>
              <p className="text-2xl font-bold text-primary mb-2">
                1-2周
              </p>
              <p className="text-sm text-muted-foreground">
                包含系统集成、数据配置和用户培训
              </p>
            </Card>

            <Card className="card-premium p-6">
              <h3 className="font-semibold text-foreground mb-2">
                服务内容
              </h3>
              <ul className="space-y-2 text-sm text-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  功能开发
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  系统部署
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  用户培训
                </li>
              </ul>
            </Card>

            <Card className="card-premium p-6">
              <h3 className="font-semibold text-foreground mb-2">
                后续支持
              </h3>
              <ul className="space-y-2 text-sm text-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  技术支持
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  定期维护
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  功能升级
                </li>
              </ul>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
