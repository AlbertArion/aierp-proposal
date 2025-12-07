import { proposalData } from "@/data/proposal";
import { Card } from "@/components/ui/card";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { AppendixText } from "@/components/AppendixText";

/**
 * 方案详情页面 - 展示完整的报价和付款方案
 */
export default function Proposal() {
  return (
    <div className="min-h-screen bg-background">
      {/* 页面标题 */}
      <section className="bg-gradient-to-br from-slate-900 to-blue-900 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            AI ERP / MES 项目报价方案
          </h1>
          <p className="text-lg text-blue-100">
            完整的解决方案报价，包含软件费用、AI Agent费用和实施费用
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 md:py-20">
        {/* 总体报价 */}
        <section className="mb-16">
          <h2 className="section-title mb-8">总体报价</h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* 价格对比 */}
            <Card className="card-premium p-8">
              <h3 className="text-xl font-semibold mb-6 text-foreground">
                项目总价
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-border">
                  <span className="text-muted-foreground">原价</span>
                  <span className="text-2xl font-bold text-foreground">
                    ¥{(proposalData.pricing.total / 10000).toFixed(1)}万+
                  </span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-border">
                  <span className="text-muted-foreground">优惠金额</span>
                  <span className="text-2xl font-bold text-red-600">
                    -¥{((proposalData.pricing.total - proposalData.pricing.discounted) / 10000).toFixed(1)}万
                  </span>
                </div>
                <div className="flex justify-between items-center pt-4 bg-primary/5 px-4 py-3 rounded-lg">
                  <span className="font-semibold text-foreground">优惠后价格</span>
                  <span className="text-3xl font-bold text-primary">
                    ¥{(proposalData.pricing.discounted / 10000).toFixed(1)}万+
                  </span>
                </div>
              </div>
            </Card>

            {/* 费用构成 */}
            <Card className="card-premium p-8">
              <h3 className="text-xl font-semibold mb-6 text-foreground">
                费用构成
              </h3>
              <div className="space-y-3">
                {proposalData.pricing.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center">
                    <span className="text-muted-foreground">{item.name}</span>
                    <span className="font-semibold text-foreground">
                      ¥{(item.discounted / 10000).toFixed(1)}万+
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* 详细费用表 */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">
                    序号
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">
                    费用名称
                  </th>
                  <th className="text-right py-3 px-4 font-semibold text-foreground">
                    原价
                  </th>
                  <th className="text-right py-3 px-4 font-semibold text-foreground">
                    优惠后
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">
                    备注
                  </th>
                </tr>
              </thead>
              <tbody>
                {proposalData.pricing.items.map((item) => (
                  <tr key={item.id} className="border-b border-border hover:bg-card/50">
                    <td className="py-3 px-4 text-foreground">{item.id}</td>
                    <td className="py-3 px-4 text-foreground">{item.name}</td>
                    <td className="py-3 px-4 text-right text-muted-foreground">
                      ¥{(item.original / 10000).toFixed(1)}万+
                    </td>
                    <td className="py-3 px-4 text-right font-semibold text-primary">
                      ¥{(item.discounted / 10000).toFixed(1)}万+
                    </td>
                    <td className="py-3 px-4 text-muted-foreground text-xs">
                      <AppendixText 
                        text={item.remark} 
                        excelPath="/docs/开创AI ERP MES项目报价方案-森储V1.2.xlsx"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 付款方式 */}
        <section className="mb-16">
          <h2 className="section-title mb-8">付款方式</h2>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {proposalData.pricing.paymentTerms.map((term, idx) => (
              <Card key={idx} className="card-premium p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-primary">{idx + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">
                      {term.stage}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {term.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* 付款方式说明 */}
          <Card className="card-premium p-6 bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-blue-600" />
              付款方式说明
            </h3>
            <p className="text-sm text-muted-foreground">
              付款方式：电子转账
            </p>
          </Card>
        </section>

        {/* 重要说明 */}
        <section className="mb-16">
          <h2 className="section-title mb-8">重要说明</h2>

          <div className="space-y-4">
            {proposalData.pricing.notes.map((note, idx) => (
              <div key={idx} className="flex gap-4 p-4 rounded-lg bg-card border border-border">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-foreground text-sm leading-relaxed">
                  {note}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 实施周期 */}
        <section className="mb-16">
          <h2 className="section-title mb-8">实施周期</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="card-premium p-8">
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                ERP 实施
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    预计周期
                  </p>
                  <p className="text-2xl font-bold text-primary">
                    {proposalData.implementation.timeline.erp}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    实施团队
                  </p>
                  <p className="text-foreground">
                    {proposalData.implementation.teamSize.erp}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="card-premium p-8">
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                MES 实施
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    预计周期
                  </p>
                  <p className="text-2xl font-bold text-primary">
                    {proposalData.implementation.timeline.mes}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    实施团队
                  </p>
                  <p className="text-foreground">
                    {proposalData.implementation.teamSize.mes}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* 联系信息 */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-8 md:p-12 text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            有任何疑问？
          </h2>
          <div className="space-y-3">
            <p className="text-lg">
              <span className="font-semibold">联系人：</span>
              {proposalData.company.contact.name}
            </p>
            <p className="text-lg">
              <span className="font-semibold">电话：</span>
              <a
                href={`tel:${proposalData.company.contact.phone}`}
                className="hover:underline"
              >
                {proposalData.company.contact.phone}
              </a>
            </p>
            <p className="text-lg">
              <span className="font-semibold">邮箱：</span>
              <a
                href={`mailto:${proposalData.company.contact.email}`}
                className="hover:underline"
              >
                {proposalData.company.contact.email}
              </a>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
