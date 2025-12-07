# AI ERP/MES 项目报价方案 - 网站项目

## 📋 项目概述

本项目是一个基于 **React 19 + Vite + Tailwind CSS 4** 构建的现代化展示型网站，用于展示森储科技的 AI ERP/MES 项目报价方案。

### 🎯 核心特性

- **现代化设计**：采用深蓝色科技风格，营造专业、高档的视觉效果
- **完整的方案展示**：包含方案详情、产品模块、AI Agent、公司介绍等全面内容
- **响应式布局**：完美适配桌面、平板、手机等各种设备
- **高性能**：使用 Vite 实现快速构建和开发体验
- **可访问性**：遵循 WCAG 标准，确保所有用户都能访问

## 📁 项目结构

```
ai-erp-mes-proposal/
├── client/                          # 前端应用
│   ├── public/                      # 静态资源
│   │   └── images/                  # 图片资源
│   ├── src/
│   │   ├── components/              # 可复用组件
│   │   │   ├── Navigation.tsx       # 导航栏
│   │   │   ├── Footer.tsx           # 页脚
│   │   │   └── ErrorBoundary.tsx    # 错误边界
│   │   ├── pages/                   # 页面组件
│   │   │   ├── Home.tsx             # 首页
│   │   │   ├── Proposal.tsx         # 方案详情
│   │   │   ├── Modules.tsx          # 产品模块
│   │   │   ├── Agents.tsx           # AI Agent
│   │   │   ├── About.tsx            # 关于我们
│   │   │   ├── Contact.tsx          # 联系我们
│   │   │   └── NotFound.tsx         # 404 页面
│   │   ├── data/                    # 数据文件
│   │   │   └── proposal.ts          # 方案数据
│   │   ├── lib/                     # 工具函数
│   │   │   └── navigation.ts        # 导航配置
│   │   ├── contexts/                # React Context
│   │   │   └── ThemeContext.tsx     # 主题上下文
│   │   ├── App.tsx                  # 应用入口
│   │   ├── main.tsx                 # React 入口
│   │   └── index.css                # 全局样式
│   ├── index.html                   # HTML 模板
│   └── tsconfig.json                # TypeScript 配置
├── server/                          # 服务器（生产环境）
│   └── index.ts                     # Express 服务器
├── package.json                     # 项目依赖
├── vite.config.ts                   # Vite 配置
├── tailwind.config.ts               # Tailwind 配置
└── tsconfig.json                    # TypeScript 配置
```

## 🚀 快速开始

### 安装依赖

```bash
cd ai-erp-mes-proposal
pnpm install
```

### 开发模式

```bash
pnpm dev
```

访问 `http://localhost:3000` 查看网站。

### 生产构建

```bash
pnpm build
```

### 预览生产构建

```bash
pnpm preview
```

## 📄 页面说明

### 1. 首页 (Home.tsx)
- **Hero 区**：展示方案的核心价值和品牌信息
- **核心亮点**：AI驱动、全价值链、专业团队、快速上线
- **方案概览**：ERP、MES、AI Agent 三大产品的简要介绍
- **成功案例**：展示已服务的知名企业
- **CTA 区**：引导用户进一步了解或联系

### 2. 方案详情 (Proposal.tsx)
- **总体报价**：原价、优惠金额、优惠后价格
- **费用构成**：详细的费用表格
- **付款方式**：三阶段付款流程说明
- **重要说明**：税率、周期、实施方式等关键信息
- **实施周期**：ERP 和 MES 的实施时间和团队配置

### 3. 产品模块 (Modules.tsx)
- **ERP 模块**：主数据管理、财务会计、管理会计、销售与分销
- **MES 模块**：车间计划、工单执行、质量检验、数字大屏
- **软件费用明细**：详细的费用表格
- **核心特点**：AI原生驱动、全价值链覆盖、高度集成等

### 4. AI Agent (Agents.tsx)
- **5大智能体**：SD、MM、FI、CO、WM Agent 的详细功能
- **部署方式**：云端 SaaS 和本地部署两种选择
- **价格总览**：Agent 的年度服务费用
- **实施说明**：周期、服务内容、后续支持

### 5. 关于我们 (About.tsx)
- **公司介绍**：森储科技的专业背景和团队规模
- **核心价值**：专业卓越、团队强大、技术领先、行业覆盖
- **公司愿景**：AI 驱动的数字化转型理念
- **成功案例**：已服务的知名企业列表
- **服务特点**：专业化、标准化的服务模式
- **技术优势**：AI 原生驱动、全价值链覆盖、高度集成

### 6. 联系我们 (Contact.tsx)
- **联系方式**：电话、邮箱、联系人信息
- **联系表单**：收集用户的咨询信息
- **快速响应**：24小时内回复承诺
- **常见问题**：解答用户的常见疑问

## 🎨 设计系统

### 色彩方案
- **主色**：深蓝色 (#0052cc) - 代表专业和信任
- **辅助色**：浅蓝色 (#0066ff) - 用于强调和交互
- **背景色**：白色 (#ffffff) - 清洁和现代
- **文字色**：深灰色 (#0f172a) - 高对比度和易读性

### 排版系统
- **标题字体**：Plus Jakarta Sans - 现代、大胆、有力
- **正文字体**：Noto Sans SC - 清晰、易读、专业
- **字体大小**：
  - H1: 2.25rem (36px) - 页面标题
  - H2: 1.875rem (30px) - 章节标题
  - H3: 1.5rem (24px) - 小节标题
  - Body: 1rem (16px) - 正文

### 间距系统
- 基础单位：4px
- 常用间距：4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px

### 圆角系统
- 小圆角：0.375rem (6px) - 按钮、小组件
- 中圆角：0.5rem (8px) - 卡片、输入框
- 大圆角：0.75rem (12px) - 大组件

## 🔧 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| React | 19.0.0 | UI 框架 |
| Vite | 7.1.7 | 构建工具 |
| TypeScript | 5.6.3 | 类型安全 |
| Tailwind CSS | 4.1.14 | 样式框架 |
| Wouter | 3.3.5 | 路由管理 |
| shadcn/ui | 最新 | UI 组件库 |
| Lucide React | 0.453.0 | 图标库 |
| Framer Motion | 12.23.22 | 动画库 |

## 📦 主要依赖

### 核心依赖
- `react`: React 框架
- `react-dom`: React DOM 渲染
- `vite`: 现代化构建工具
- `tailwindcss`: Utility-first CSS 框架

### UI 组件
- `@radix-ui/*`: 无样式的 UI 原语
- `shadcn/ui`: 构建在 Radix UI 之上的组件库
- `lucide-react`: 现代化图标库

### 工具库
- `wouter`: 轻量级路由库
- `framer-motion`: 动画库
- `sonner`: Toast 通知库
- `zod`: TypeScript-first schema validation

## 🎯 自定义修改指南

### 修改公司信息
编辑 `client/src/data/proposal.ts` 中的 `proposalData` 对象：

```typescript
export const proposalData = {
  company: {
    name: "您的公司名称",
    fullName: "您的公司全称",
    contact: {
      name: "联系人",
      phone: "电话号码",
      email: "邮箱地址"
    },
    // ... 其他信息
  }
}
```

### 修改颜色方案
编辑 `client/src/index.css` 中的 CSS 变量：

```css
:root {
  --primary: #0052cc;  /* 主色 */
  --accent: #0052cc;   /* 强调色 */
  /* ... 其他颜色 */
}
```

### 修改导航菜单
编辑 `client/src/lib/navigation.ts` 中的 `navigationItems` 数组：

```typescript
export const navigationItems = [
  {
    label: "首页",
    href: "/",
    id: "home"
  },
  // ... 其他菜单项
];
```

### 添加新页面
1. 在 `client/src/pages/` 创建新的页面组件
2. 在 `client/src/App.tsx` 中添加路由
3. 在 `client/src/lib/navigation.ts` 中添加导航项

## 📱 响应式设计

网站采用移动优先的响应式设计：

- **移动设备** (< 640px)：单列布局，简化导航
- **平板设备** (640px - 1024px)：两列或三列布局
- **桌面设备** (> 1024px)：完整的多列布局

## ♿ 可访问性

- 所有交互元素都支持键盘导航
- 使用语义化 HTML 标签
- 提供足够的色彩对比度
- 为图片提供 alt 文本
- 支持屏幕阅读器

## 🚀 部署

### 本地部署
```bash
pnpm build
pnpm start
```

### Docker 部署
```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY . .
RUN pnpm install
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
```

## 📝 代码规范

- 使用 TypeScript 进行类型检查
- 遵循 React Hooks 最佳实践
- 使用 Tailwind CSS 进行样式管理
- 组件名使用 PascalCase
- 文件名使用 PascalCase（组件）或 camelCase（工具函数）

## 🐛 常见问题

### Q: 如何修改网站标题？
A: 编辑 `client/index.html` 中的 `<title>` 标签。

### Q: 如何添加新的功能模块？
A: 
1. 在 `client/src/data/proposal.ts` 中添加数据
2. 创建对应的页面组件
3. 在 `App.tsx` 中添加路由
4. 在导航配置中添加菜单项

### Q: 如何自定义样式？
A: 编辑 `client/src/index.css` 中的 CSS 变量或直接使用 Tailwind CSS 类。

### Q: 如何添加图片？
A: 将图片放在 `client/public/images/` 目录中，然后在代码中引用 `/images/filename.ext`。

## 📞 技术支持

如有任何问题，请联系：
- 电话：13383710749
- 邮箱：shichao.zhang@sinocst.com

## 📄 许可证

MIT License

---

**最后更新**：2025年12月6日
**项目版本**：1.0.0
