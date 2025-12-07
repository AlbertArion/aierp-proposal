import { proposalData } from "@/data/proposal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { useState } from "react";

/**
 * 联系我们页面
 */
export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 这里可以添加表单提交逻辑
    console.log("Form submitted:", formData);
    alert("感谢您的留言，我们会尽快与您联系！");
    setFormData({ name: "", company: "", email: "", phone: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* 页面标题 */}
      <section className="bg-gradient-to-br from-slate-900 to-blue-900 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            联系我们
          </h1>
          <p className="text-lg text-blue-100">
            欢迎咨询，我们的专业团队随时准备为您服务
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 md:py-20">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* 联系方式 */}
          <Card className="card-premium p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-950/30 flex items-center justify-center">
                <Phone className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">电话</h3>
                <p className="text-sm text-muted-foreground">
                  {proposalData.company.contact.phone}
                </p>
              </div>
            </div>
            <a
              href={`tel:${proposalData.company.contact.phone}`}
              className="text-primary hover:underline text-sm font-semibold"
            >
              拨打电话
            </a>
          </Card>

          <Card className="card-premium p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-950/30 flex items-center justify-center">
                <Mail className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">邮箱</h3>
                <p className="text-sm text-muted-foreground">
                  {proposalData.company.contact.email}
                </p>
              </div>
            </div>
            <a
              href={`mailto:${proposalData.company.contact.email}`}
              className="text-primary hover:underline text-sm font-semibold"
            >
              发送邮件
            </a>
          </Card>

          <Card className="card-premium p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-purple-100 dark:bg-purple-950/30 flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">联系人</h3>
                <p className="text-sm text-muted-foreground">
                  {proposalData.company.contact.name}
                </p>
              </div>
            </div>
            <p className="text-primary text-sm font-semibold">
              随时准备为您服务
            </p>
          </Card>
        </div>

        {/* 联系表单和信息 */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* 表单 */}
          <div>
            <h2 className="section-title mb-8">发送消息</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  姓名 <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="请输入您的姓名"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  公司名称
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="请输入您的公司名称"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  邮箱 <span className="text-red-600">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="请输入您的邮箱"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  电话 <span className="text-red-600">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="请输入您的电话"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  消息 <span className="text-red-600">*</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  placeholder="请输入您的消息"
                ></textarea>
              </div>

              <Button type="submit" className="btn-primary w-full">
                发送消息
              </Button>
            </form>
          </div>

          {/* 信息卡片 */}
          <div className="space-y-6">
            <Card className="card-premium p-8 bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                为什么选择我们
              </h3>
              <ul className="space-y-3">
                {[
                  "100+ 名专业ERP顾问团队",
                  "数百个成功实施案例",
                  "业界领先的AI ERP / MES技术",
                  "完整的全价值链解决方案",
                  "专业的远程实施服务",
                  "长期的技术支持和优化"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-foreground">
                    <div className="w-2 h-2 rounded-full bg-green-600"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="card-premium p-8 bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-800">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                快速响应
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                我们承诺在24小时内回复您的咨询，为您提供专业的解决方案建议。
              </p>
              <div className="space-y-2 text-sm text-foreground">
                <p>
                  <span className="font-semibold">工作时间：</span>
                  周一至周五 9:00-18:00
                </p>
                <p>
                  <span className="font-semibold">响应时间：</span>
                  24小时内
                </p>
              </div>
            </Card>

            <Card className="card-premium p-8">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                常见问题
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="font-semibold text-foreground mb-1">
                    实施周期需要多长时间？
                  </p>
                  <p className="text-muted-foreground">
                    ERP实施周期约2个月，MES实施周期约4个月，具体时间根据企业规模和复杂度而定。
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1">
                    是否支持定制开发？
                  </p>
                  <p className="text-muted-foreground">
                    支持。我们可以根据企业的具体需求进行定制化开发和实施。
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1">
                    实施后是否有技术支持？
                  </p>
                  <p className="text-muted-foreground">
                    有。我们提供长期的技术支持、系统维护和功能优化服务。
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
