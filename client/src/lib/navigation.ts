/**
 * 网站导航配置
 */

export const navigationItems = [
  {
    label: "首页",
    href: "/",
    id: "home"
  },
  {
    label: "方案详情",
    href: "/proposal",
    id: "proposal"
  },
  {
    label: "产品模块",
    href: "/modules",
    id: "modules"
  },
  {
    label: "AI Agent",
    href: "/agents",
    id: "agents"
  },
  {
    label: "关于我们",
    href: "/about",
    id: "about"
  },
  {
    label: "联系我们",
    href: "/contact",
    id: "contact"
  }
];

export type NavigationItem = (typeof navigationItems)[0];
