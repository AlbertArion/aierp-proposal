import { proposalData } from "@/data/proposal";
import { Card } from "@/components/ui/card";
import { Award, Users, Zap, Globe } from "lucide-react";

/**
 * 关于我们页面 - 展示森储科技的公司信息和成功案例
 */
export default function About() {
  const values = [
    {
      icon: Award,
      title: "专业卓越",
      description: "核心团队来自SAP、AC、IBM等国际知名公司，拥有丰富的ERP实施经验"
    },
    {
      icon: Users,
      title: "团队强大",
      description: "拥有100余名ERP顾问服务团队，可为全球客户提供专业服务"
    },
    {
      icon: Zap,
      title: "技术领先",
      description: "采用最新的AI技术，提供业界领先的ERP/MES解决方案"
    },
    {
      icon: Globe,
      title: "行业覆盖",
      description: "业务涵盖10多个行业，为数百家企业提供数字化转型服务"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* 页面标题 */}
      <section className="bg-gradient-to-br from-slate-900 to-blue-900 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            关于森储科技
          </h1>
          <p className="text-lg text-blue-100">
            中国领先的ERP软件与技术服务提供商
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 md:py-20">
        {/* 公司介绍 */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title mb-6">
                谁是森储科技
              </h2>
              <p className="text-foreground leading-relaxed mb-4">
                {proposalData.company.description}
              </p>
              <p className="text-foreground leading-relaxed">
                森储科技立足商业与技术的前沿，业务涵盖10多个行业，凭借独特的业内经验与专业技能，帮助客户实现具有深远意义的变革，提高客户的绩效水平。
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "专业顾问", value: "100+" },
                { label: "成功案例", value: "数百家" },
                { label: "行业覆盖", value: "10+" },
                { label: "服务年限", value: "多年" }
              ].map((stat, idx) => (
                <Card key={idx} className="card-premium p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 核心价值 */}
        <section className="mb-16">
          <h2 className="section-title mb-8 text-center">
            我们的核心价值
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <Card key={idx} className="card-premium p-6 text-center hover:border-primary/50 transition-all">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </section>

        {/* 公司愿景 */}
        <section className="mb-16">
          <h2 className="section-title mb-8">
            我们的愿景
          </h2>

          <Card className="card-premium p-8 md:p-12 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/30 border-blue-200 dark:border-blue-800">
            <p className="text-lg text-foreground leading-relaxed mb-6">
              森储借鉴全球先进的AI ERP技术和最佳实践，实现按照先进AI原生驱动的工艺-计划-采购-生产执行-仓储物流-质量-成本-核算-利润等全制造业全价值链的协同平台。
            </p>
            <p className="text-lg text-foreground leading-relaxed mb-6">
              为企业提供一个满足现在和未来业务的、集成的AI运营管理系统，不断提高集团企业运营协同效率。
            </p>
            <p className="text-lg text-foreground leading-relaxed">
              森储将利用领先的AI技术优势和行业经验，基于ALL IN AI的C2M理念为企业量身定制从客户端到制造端的整体数字化解决方案，为企业决策提供业务全价值链数字化系统支持。
            </p>
          </Card>
        </section>

        {/* 成功案例 */}
        <section className="mb-16">
          <h2 className="section-title mb-8">
            成功案例
          </h2>

          <p className="text-lg text-muted-foreground mb-8 text-center">
            已为以下企业成功交付数百个ERP/MES项目，取得卓越的用户满意度和系统应用成效
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {proposalData.company.successCases.map((company, idx) => (
              <Card key={idx} className="card-premium p-6 text-center hover:border-primary/50 transition-all">
                <p className="font-semibold text-foreground">
                  {company}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* 服务特点 */}
        <section className="mb-16">
          <h2 className="section-title mb-8">
            我们的服务特点
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "专业化、标准化的服务模式",
                description: "建立起一整套专业化、标准化的ERP/MES系统服务模式和管理流程，确保项目质量和交付效率"
              },
              {
                title: "丰富的实施经验",
                description: "拥有一批在国内IT服务、管理和咨询方面具有丰富理论水平和实施咨询经验的专家和团队"
              },
              {
                title: "专业、快捷、安全的支持",
                description: "为企业提供专业、快捷、安全的ERP/MES咨询与技术支持服务"
              },
              {
                title: "长期合作伙伴",
                description: "致力于成为企业长期的ERP/MES服务合作伙伴，提供持续的技术支持和优化建议"
              }
            ].map((feature, idx) => (
              <Card key={idx} className="card-premium p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* 技术优势 */}
        <section>
          <h2 className="section-title mb-8">
            技术优势
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "AI 原生驱动",
                items: [
                  "智能决策支持",
                  "自动化流程",
                  "预测分析",
                  "自然语言处理"
                ]
              },
              {
                title: "全价值链覆盖",
                items: [
                  "采购管理",
                  "生产执行",
                  "销售分销",
                  "财务核算"
                ]
              },
              {
                title: "高度集成",
                items: [
                  "ERP与MES无缝集成",
                  "实时数据同步",
                  "统一数据平台",
                  "灵活的API接口"
                ]
              }
            ].map((tech, idx) => (
              <Card key={idx} className="card-premium p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  {tech.title}
                </h3>
                <ul className="space-y-2">
                  {tech.items.map((item, iIdx) => (
                    <li key={iIdx} className="flex items-center gap-2 text-sm text-foreground">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
