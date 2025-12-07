import { proposalData } from "@/data/proposal";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2 } from "lucide-react";

/**
 * 产品模块页面 - 展示ERP和MES的详细功能模块
 */
export default function Modules() {
  return (
    <div className="min-h-screen bg-background">
      {/* 页面标题 */}
      <section className="bg-gradient-to-br from-slate-900 to-blue-900 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            产品模块
          </h1>
          <p className="text-lg text-blue-100">
            完整的功能模块覆盖，满足企业全价值链的业务需求
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 md:py-20">
        {/* 模块总览 */}
        <section className="mb-16">
          <Tabs defaultValue="erp" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-2 mb-8">
              <TabsTrigger value="erp">AI ERP</TabsTrigger>
              <TabsTrigger value="mes">MES</TabsTrigger>
            </TabsList>

            {/* ERP 模块 */}
            <TabsContent value="erp" className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                {proposalData.modules[0].modules.map((module, idx) => (
                  <Card key={idx} className="card-premium p-8 hover:border-primary/50 transition-all">
                    <h3 className="text-xl font-bold text-foreground mb-6">
                      {module.name}
                    </h3>
                    <div className="space-y-3">
                      {module.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-foreground">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>

              {/* ERP 功能说明 */}
              <Card className="card-premium p-8 bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  AI ERP 核心能力
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      财务管理
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      完整的总账、应收应付、固定资产管理，支持多币种、多公司代码，提供全面的财务报表分析。
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      供应链管理
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      从采购计划、订单管理、收货、发票到付款的完整流程，支持库存管理和物流追踪。
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      销售管理
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      销售订单、价格管理、交货、开票、收款全流程，支持多渠道销售和客户关系管理。
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      生产计划
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      需求预测、主计划、物料平衡、工艺路线管理，支持多工厂、多产品线的复杂生产场景。
                    </p>
                  </div>
                </div>
              </Card>
            </TabsContent>

            {/* MES 模块 */}
            <TabsContent value="mes" className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                {proposalData.modules[1].modules.map((module, idx) => (
                  <Card key={idx} className="card-premium p-8 hover:border-primary/50 transition-all">
                    <h3 className="text-xl font-bold text-foreground mb-6">
                      {module.name}
                    </h3>
                    <div className="space-y-3">
                      {module.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-foreground">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>

              {/* MES 功能说明 */}
              <Card className="card-premium p-8 bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-800">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  MES 核心能力
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      生产计划
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      与ERP无缝集成，实现需求驱动的生产计划，支持滚动计划和需求预测。
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      工单执行
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      实时工单管理，支持工序追踪、物料消耗记录、人员工时统计。
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      质量管理
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      全面的质量检验体系，支持进货检验、过程检验、成品检验，提供不合格品处理流程。
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      数字大屏
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      实时生产数据展示，支持自定义仪表板，提供生产、质量、设备、人员等多维度监控。
                    </p>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        {/* 软件费用明细 */}
        <section className="mb-16">
          <h2 className="section-title mb-8">软件费用明细</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">
                    序号
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">
                    软件/模块
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-foreground">
                    单位
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-foreground">
                    数量
                  </th>
                  <th className="text-right py-3 px-4 font-semibold text-foreground">
                    单价
                  </th>
                  <th className="text-right py-3 px-4 font-semibold text-foreground">
                    优惠后
                  </th>
                </tr>
              </thead>
              <tbody>
                {proposalData.software.map((item) => (
                  <tr key={item.id} className="border-b border-border hover:bg-card/50">
                    <td className="py-3 px-4 text-foreground">{item.id}</td>
                    <td className="py-3 px-4 text-foreground text-sm">
                      {item.name}
                    </td>
                    <td className="py-3 px-4 text-center text-muted-foreground">
                      {item.unit}
                    </td>
                    <td className="py-3 px-4 text-center text-foreground">
                      {item.quantity}
                    </td>
                    <td className="py-3 px-4 text-right text-muted-foreground">
                      ¥{(item.unitPrice / 10000).toFixed(1)}万+
                    </td>
                    <td className="py-3 px-4 text-right font-semibold text-primary">
                      ¥{(item.discounted / 10000).toFixed(1)}万+
                    </td>
                  </tr>
                ))}
                <tr className="border-t-2 border-border bg-primary/5">
                  <td colSpan={5} className="py-3 px-4 text-right font-semibold text-foreground">
                    合计
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-primary">
                    ¥{(proposalData.software.reduce((sum, item) => sum + item.discounted, 0) / 10000).toFixed(1)}万+
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 功能特点 */}
        <section>
          <h2 className="section-title mb-8">核心特点</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "AI 原生驱动",
                description: "采用最新的AI技术，实现智能决策和自动化流程"
              },
              {
                title: "全价值链覆盖",
                description: "从采购、生产、销售到财务的完整业务流程"
              },
              {
                title: "高度集成",
                description: "ERP与MES无缝集成，数据实时同步"
              },
              {
                title: "灵活配置",
                description: "支持多行业、多场景的灵活配置"
              },
              {
                title: "实时监控",
                description: "数字大屏提供生产全流程的实时监控"
              },
              {
                title: "云端部署",
                description: "支持本地和云端部署，满足不同需求"
              }
            ].map((feature, idx) => (
              <Card key={idx} className="card-premium p-6">
                <h3 className="font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
