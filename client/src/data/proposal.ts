/**
 * AI ERP/MES 项目报价方案数据
 * 数据来源：森储科技
 */

export const proposalData = {
  company: {
    name: "森储科技",
    fullName: "上海森储科技有限公司",
    contact: {
      name: "张世超",
      phone: "13383710749",
      email: "shichao.zhang@sinocst.com"
    },
    description: "森储科技是中国领先的ERP软件与技术服务提供商，是大中华地区最具实力的专业ERP咨询服务公司之一，拥有100余名的ERP顾问服务团队，可为国内及国际客户提供ERP软件和专业技术服务。",
    about: `森储提供以AI ERP为核心的数字化转型服务。森储科技核心团队来自于SAP、AC、IBM等国际知名公司；已为数百家企业提供专业的数字化转型服务，包括ERP、MOM等软件产品与服务。

森储科技立足商业与技术的前沿，业务涵盖10多个行业，凭借独特的业内经验与专业技能，帮助客户实现具有深远意义的变革，提高客户的绩效水平，其专业的服务和质量在客户中享有盛誉。

森储借鉴全球先进的AIERP技术和最佳时间，实现按照先进AI原生驱动的工艺-计划-采购-生产执行-仓储物流-质量-成本-核算-利润等全制造业全价值链的协同平台，为企业提供一个满足现在和未来业务的、集成的AI运营管理系统，不断提高集团企业运营协同效率。`,
    successCases: [
      "航天科工",
      "中船",
      "中车",
      "瑞声科技",
      "上维新材",
      "国投种业",
      "中国一拖集团",
      "郑纺机集团",
      "双瑞橡塑科技有限公司",
      "风神轮胎股份有限公司",
      "思维自动化",
      "科瑞森重工",
      "新昌电工",
      "中汽昌兴",
      "日产汽车",
      "宇通集团",
      "丹尼斯集团",
      "邵阳纺机",
      "邯郸宏大",
      "盛泰智造",
      "心连心",
      "多氟多",
      "思念",
      "卫龙",
      "瑞贝卡",
      "合晶科技",
      "九多肉多",
      "百旺",
      "庚顿",
      "普罗格智能",
      "来恩电子"
    ]
  },
  pricing: {
    total: 1580000,
    discounted: 944000,
    items: [
      {
        id: 1,
        name: "AI ERP / MES软件费用",
        original: 500000,
        discounted: 230000,
        remark: "详见 附表1《软件费用》"
      },
      {
        id: 2,
        name: "AI Agent费用",
        original: 120000,
        discounted: 90000,
        remark: "详见 附表2《AI Agent 费用》"
      },
      {
        id: 3,
        name: "实施费用（远程）",
        original: 960000,
        discounted: 624000,
        remark: "详见 附表4《实施费用》"
      }
    ],
    paymentTerms: [
      {
        stage: "预付款",
        description: "合同签订后5个工作日内支付软件费用的100%和实施费用的30%"
      },
      {
        stage: "上线款",
        description: "系统上线切换完成后的5个工作日内支付实施费用的50%"
      },
      {
        stage: "验收款",
        description: "上线运行一个月完成验收后的5个工作日内支付实施费用的20%"
      }
    ],
    notes: [
      "报价为含税价，ERP软件费税率为13%，实施费及开发费税率为6%",
      "ERP实施周期预计需要2个月，MES实施周期预计需要4个月",
      "远程实施，不提供现场服务",
      "报价不含硬件（服务器、扫码终端等）费用"
    ]
  },
  software: [
    {
      id: 1,
      name: "AI ERP（财务会计、管理会计、销售与分销、物资采购与仓储、生产计划与执行）",
      unit: "用户/年",
      quantity: 10,
      unitPrice: 20000,
      total: 200000,
      discounted: 80000
    },
    {
      id: 2,
      name: "MES/车间计划",
      unit: "用户",
      quantity: 3,
      unitPrice: 10000,
      total: 30000,
      discounted: 15000
    },
    {
      id: 3,
      name: "MES/工单执行",
      unit: "用户",
      quantity: 5,
      unitPrice: 15000,
      total: 75000,
      discounted: 37500
    },
    {
      id: 4,
      name: "MES/质量检验",
      unit: "用户",
      quantity: 5,
      unitPrice: 15000,
      total: 75000,
      discounted: 37500
    },
    {
      id: 5,
      name: "MES/数字大屏",
      unit: "张表",
      quantity: 8,
      unitPrice: 15000,
      total: 120000,
      discounted: 60000
    }
  ],
  agents: [
    {
      id: 1,
      name: "SD Agent（销售与分销智能体）",
      deploymentMode: "云端SaaS",
      originalPrice: 24000,
      discountedPrice: 18000,
      features: [
        "销售订单查询（自然语言）",
        "ATP可用性检查与自动创建交货单",
        "订单复制功能",
        "页面智能跳转",
        "销售业务数据概览"
      ]
    },
    {
      id: 2,
      name: "MM Agent（物料管理智能体）",
      deploymentMode: "云端SaaS",
      originalPrice: 24000,
      discountedPrice: 18000,
      features: [
        "采购订单查询（自然语言）",
        "采购申请查询",
        "采购收货查询",
        "库存查询",
        "物料主数据查询",
        "页面智能跳转"
      ]
    },
    {
      id: 3,
      name: "FI Agent（财务会计智能体）",
      deploymentMode: "云端SaaS",
      originalPrice: 24000,
      discountedPrice: 18000,
      features: [
        "会计凭证查询（自然语言）",
        "科目余额查询",
        "财务报表查询",
        "应收应付查询",
        "账龄分析",
        "页面智能跳转"
      ]
    },
    {
      id: 4,
      name: "CO Agent（管理会计智能体）",
      deploymentMode: "云端SaaS",
      originalPrice: 24000,
      discountedPrice: 18000,
      features: [
        "成本中心查询（自然语言）",
        "成本要素查询",
        "内部订单查询",
        "成本分析",
        "产品成本查询",
        "页面智能跳转"
      ]
    },
    {
      id: 5,
      name: "WM Agent（仓储管理智能体）",
      deploymentMode: "云端SaaS",
      originalPrice: 24000,
      discountedPrice: 18000,
      features: [
        "库存查询（自然语言）",
        "库存移动查询",
        "库存盘点查询",
        "入库出库记录查询",
        "库存预警查询",
        "页面智能跳转"
      ]
    }
  ],
  modules: [
    {
      system: "AI ERP",
      modules: [
        {
          name: "主数据管理",
          features: [
            "物料主数据",
            "客户主数据",
            "供应商主数据",
            "物料清单(BOM)",
            "工艺路线",
            "工作中心"
          ]
        },
        {
          name: "财务会计",
          features: [
            "总账科目管理",
            "汇率管理",
            "银行账户管理",
            "信用主数据管理",
            "总账管理",
            "应收账款管理",
            "应付账款管理",
            "固定资产",
            "FI Agent（财务会计智能体）"
          ]
        },
        {
          name: "管理会计",
          features: [
            "成本要素会计",
            "成本中心会计",
            "利润中心会计",
            "内部订单",
            "CO Agent（管理会计智能体）"
          ]
        },
        {
          name: "销售与分销",
          features: [
            "销售价格管理",
            "销售订单管理",
            "销售订单查询",
            "销售订单列表",
            "销售订单删除",
            "销售订单概述视图",
            "销售订单项目详情",
            "销售订单-凭证流功能"
          ]
        }
      ]
    },
    {
      system: "MES",
      modules: [
        {
          name: "车间计划",
          features: [
            "生产计划创建",
            "生产计划修改",
            "生产计划查询",
            "生产计划列表"
          ]
        },
        {
          name: "工单执行",
          features: [
            "工单创建",
            "工单执行",
            "工单追踪",
            "工单报表"
          ]
        },
        {
          name: "质量检验",
          features: [
            "检验计划",
            "检验执行",
            "检验结果",
            "不合格品处理"
          ]
        },
        {
          name: "数字大屏",
          features: [
            "生产进度监控",
            "质量监控",
            "设备监控",
            "人员效率监控"
          ]
        }
      ]
    }
  ],
  implementation: {
    timeline: {
      erp: "2个月",
      mes: "4个月"
    },
    mode: "远程实施",
    teamSize: {
      erp: "3人，2个月",
      mes: "3人，4个月"
    },
    totalManDays: 360,
    unitPrice: "3000-2500元/人天",
    totalCost: 960000,
    discount: 336000,
    finalCost: 624000
  }
};

export type ProposalData = typeof proposalData;
