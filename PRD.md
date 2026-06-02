# WhatIsOpen.today — 产品需求文档 (PRD)

## 1. 产品概述

### 1.1 一句话描述
WhatIsOpen.today 是一个节假日营业状态聚合查询工具，让美国用户一次搜索就能查到所有主流品牌在某個节假日的营业状态。

### 1.2 问题
每逢美国大节日（Memorial Day、Thanksgiving、Christmas 等），数千万用户会反复搜索"is walmart open on memorial day""is chick-fil-a open on thanksgiving"等问题。目前信息极度分散，用户需要搜索 5-10 次才能规划完一天的出行。

### 1.3 解决方案
一个页面展示所有主流品牌在特定节假日的营业状态（开门/关门/缩短营业时间），用户一次访问替代多次搜索。

### 1.4 目标
月均广告收入 $1,000，利润率 >95%。

---

## 2. 目标用户

| 维度 | 描述 |
|------|------|
| 地区 | 美国 |
| 语言 | 英语 |
| 行为 | 节假日前 1-7 天搜索"某店是否营业"的用户 |
| 场景 | 出行前规划、购物前确认、就餐前查营业状态 |

---

## 3. 核心功能

### 3.1 节假日营业状态聚合页（MVP 核心）

**URL 结构：**
```
/{holiday-slug}
```
示例：`/memorial-day`, `/thanksgiving`, `/christmas`

**页面内容：**
- 页面标题：`Is [Store] Open on [Holiday] [Year]? | Complete List`
- 一张表格/列表，包含 50-100 个品牌：
  - 品牌名称（含 logo）
  - 营业状态图标：✅ Open / ❌ Closed / 🟡 Reduced Hours
  - 营业时间（如适用）
  - 可信度标签：Confirmed / Estimated / Unverified
- 支持搜索/筛选品牌
- 支持分类浏览（餐饮/零售/药店/超市/银行等）

### 3.2 品牌-节日详情页（SEO 长尾页）

**URL 结构：**
```
/is-{brand-slug}-open-on-{holiday-slug}
```
示例：`/is-walmart-open-on-memorial-day`

**页面内容：**
- 该品牌在该节假日的详细营业信息
- 往年营业时间参考
- 品牌官方链接
- 相关品牌推荐（同分类的其他品牌营业状态）

### 3.3 节假日列表页

**URL 结构：**
```
/
```

**页面内容：**
- 即将到来的节假日列表
- 每个节假日的卡片：名称、日期、倒计时
- 点击进入该节假日的聚合页

### 3.4 数据可信度标注系统

每个营业状态条目携带可信度等级：

| 等级 | 标签 | 含义 | 颜色 |
|------|------|------|------|
| A | ✅ Confirmed | 品牌官网或官方渠道已确认 | 绿色 |
| B | 🟡 Estimated | 基于去年同日数据，今年无变更公告 | 黄色 |
| C | ❓ Unverified | 无可靠来源，建议致电确认 | 灰色 |

**交叉验证规则：**
- 品牌官网 + Google Business 一致 → Confirmed
- 仅一个来源 → Estimated
- 两个来源矛盾 → Unverified + 标注"请致电确认"

### 3.5 用户反馈机制

- 每个条目下方："Is this information accurate? 👍 👎"
- 反馈数据记录，用于数据纠错
- 大量 👎 的条目自动降级为 Unverified

---

## 4. SEO 策略

### 4.1 长尾页面矩阵

50 个品牌 × 8 个节日 = 400 个长尾页面

**目标关键词模式：**
- `is [brand] open on [holiday]`
- `is [brand] open on [holiday] [year]`
- `what is open on [holiday]`
- `[holiday] store hours`

### 4.2 页面 SEO 规范

- 每个页面独立 Title / Meta Description / H1
- Schema.org LocalBusiness + OpeningHoursSpecification 结构化数据
- 面包屑导航：Home > [Holiday] > [Brand]
- 内链：品牌详情页 ↔ 节假日聚合页 ↔ 分类页

### 4.3 内容要求

- 每个详情页至少 300 字原创内容（品牌简介、节假日营业惯例、出行建议等）
- FAQ 结构（People Also Ask 优化）
- 移动端优先设计（90%+ 流量来自移动搜索）

---

## 5. 覆盖的节假日（MVP 阶段 8 个）

| 优先级 | 节日 | 日期 | 流量预估 |
|--------|------|------|----------|
| P0 | Thanksgiving | 11月第4个周四 | 最高 |
| P0 | Christmas Day | 12月25日 | 最高 |
| P0 | Memorial Day | 5月最后一个周一 | 高 |
| P1 | Independence Day | 7月4日 | 高 |
| P1 | New Year's Day | 1月1日 | 高 |
| P1 | Labor Day | 9月第1个周一 | 中 |
| P2 | Easter Sunday | 浮动日期 | 中 |
| P2 | Presidents' Day | 2月第3个周一 | 中低 |

后续可扩展：Columbus Day、MLK Day、Veterans Day、Juneteenth、Good Friday 等。

---

## 6. 覆盖的品牌分类（MVP 阶段 50-100 个）

### 6.1 超市/零售（20-30 个）
Walmart, Target, Costco, Kroger, Sam's Club, Aldi, Whole Foods, Trader Joe's, Publix, Safeway, Meijer, H-E-B, Wegmans, CVS, Walgreens, Dollar General, Dollar Tree, Five Below, HomeGoods, Marshalls

### 6.2 家居/五金（10 个）
Home Depot, Lowe's, IKEA, Ace Hardware, Menards, Tractor Supply, Floor & Decor, Harbor Freight, Bass Pro Shops, Cabela's

### 6.3 餐饮（15-20 个）
Chick-fil-A, McDonald's, Starbucks, Dunkin', Cracker Barrel, Olive Garden, Texas Roadhouse, Applebee's, Chili's, Waffle House, IHOP, Panera Bread, Subway, Taco Bell, Buffalo Wild Wings, Denny's, Burger King, Pizza Hut

### 6.4 银行/金融（5-8 个）
Bank of America, Chase, Wells Fargo, Citibank, US Bank, Capital One, PNC Bank, TD Bank

### 6.5 物流/快递（3-5 个）
USPS, UPS, FedEx, Amazon Delivery, DHL

### 6.6 其他（5-10 个）
Planet Fitness, LA Fitness, Goodwill, Salvation Army, The Salvation Army, Barnes & Noble, Best Buy, PetSmart, Petco

---

## 7. 数据来源与更新流程

### 7.1 数据来源（优先级从高到低）

1. **品牌官网** — Store Hours / Holiday Hours 公告页
2. **Google Business Profile API** — 节假日特殊营业时间
3. **新闻媒体汇总** — USA Today、CNN 等的年度汇总文章，用于交叉验证
4. **历史数据** — 去年同日营业时间作为基线

### 7.2 更新流程

```
节日前 14 天：
  → 脚本批量检查品牌官网 hours 页面变化
  → 拉取 Google Business API 特殊营业时间
  → 人工核实 top 20 品牌的营业状态

节日前 3 天：
  → 二次检查，核实有无临时变更
  → 收集新闻媒体汇总做交叉验证
  → 更新数据库

节日当天：
  → 开启用户反馈通道
  → 收到纠错立即更新
```

### 7.3 数据维护成本

- 首年：每个节日约 4-6 小时人工核实
- 次年起：80% 数据复用，只需 1-2 小时核实变更
- 大部分品牌节假日营业时间年复一年不变

---

## 8. 技术方案

### 8.1 技术栈

| 层级 | 选择 | 理由 |
|------|------|------|
| 框架 | Next.js 14 (App Router) | SSG/ISR、SEO 友好、部署简单 |
| 样式 | Tailwind CSS | 快速开发、移动端优先 |
| 数据 | JSON 文件 + Google Sheets | MVP 阶段无需数据库 |
| 部署 | Vercel | 免费 Hobby plan、全球 CDN |
| 域名 | whatisopen.today | 已确定 |
| 广告 | Google AdSense → Mediavine | 达到流量门槛后切换 |
| 分析 | Google Analytics + Search Console | SEO 效果追踪 |

### 8.2 项目结构

```
whatisopen/
├── src/
│   ├── app/
│   │   ├── page.tsx              # 首页（节假日列表）
│   │   ├── [holiday]/
│   │   │   ├── page.tsx          # 节假日聚合页
│   │   │   └── is-[brand]-open-on-[holiday]/
│   │   │       └── page.tsx      # 品牌-节日详情页
│   │   └── layout.tsx            # 全局布局
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── HolidayCard.tsx
│   │   ├── StoreTable.tsx
│   │   ├── StoreRow.tsx
│   │   ├── SearchBar.tsx
│   │   ├── CategoryFilter.tsx
│   │   ├── FeedbackButton.tsx
│   │   └── ConfidenceBadge.tsx
│   ├── data/
│   │   ├── holidays.json         # 节假日定义
│   │   ├── stores.json           # 品牌基础信息
│   │   └── hours/                # 营业时间数据
│   │       ├── memorial-day-2026.json
│   │       ├── thanksgiving-2026.json
│   │       └── ...
│   ├── lib/
│   │   ├── getHolidayHours.ts    # 查询营业时间逻辑
│   │   └── types.ts              # TypeScript 类型定义
│   └── styles/
│       └── globals.css
├── public/
│   ├── logos/                    # 品牌 logo
│   └── robots.txt
├── next.config.js
├── tailwind.config.js
├── package.json
└── README.md
```

### 8.3 页面渲染策略

| 页面类型 | 渲染方式 | 理由 |
|----------|----------|------|
| 首页 | SSG | 内容变化频率低 |
| 节假日聚合页 | ISR (24h) | 节日前数据可能更新 |
| 品牌详情页 | SSG | 内容稳定 |
| 搜索/筛选 | 客户端 | 交互功能 |

### 8.4 Schema.org 结构化数据

每个品牌详情页嵌入：
```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Walmart",
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "validFrom": "2026-05-25",
    "validThrough": "2026-05-25",
    "opens": "06:00",
    "closes": "18:00"
  }
}
```

---

## 9. 变现模型

### 9.1 广告收入预估

| 指标 | 数值 |
|------|------|
| 目标 RPM | $10-15 |
| 目标月收入 | $1,000 |
| 所需月 PV | ~67,000-100,000 |
| 全年目标 PV | 100-150 万 |

### 9.2 收入季节性

| 月份 | 预估收入 | 说明 |
|------|----------|------|
| 11月 | $2,000-3,000 | Thanksgiving 高峰 |
| 12月 | $2,000-3,000 | Christmas 高峰 |
| 5月 | $1,000-1,500 | Memorial Day |
| 7月 | $800-1,200 | Independence Day |
| 1月 | $500-800 | New Year's Day |
| 9月 | $500-800 | Labor Day |
| 淡季月 | $100-300 | 无大节日 |

### 9.3 广告平台路线

1. **上线初期**：Google AdSense（无流量门槛）
2. **月 PV > 50,000**：申请 Mediavine（RPM 更高，约 $15-25）
3. **月 PV > 100,000**：Mediavine 全额变现

---

## 10. 竞品分析

| 竞品 | 优势 | 弱点 | 我们的差异化 |
|------|------|------|-------------|
| 新闻媒体汇总文章 | 权威性高、SEO 强 | 覆盖 20-40 个品牌、静态不更新、信息常矛盾 | 覆盖 100+ 品牌、实时更新、可信度标注 |
| HolidayShoppingHours.com | 专注此领域 | 网站老旧、按品牌逐页查看、无移动端优化 | 一页聚合、移动端优先、搜索筛选 |
| Google Business Profile | 数据直接 | 需逐个查询、常不更新节假日时间 | 聚合查询、交叉验证 |
| Google Featured Snippet | 零点击答案 | 只答单品牌、数据可能过时 | 全品牌聚合、可信度标注 |

---

## 11. MVP 范围与里程碑

### Phase 1: MVP 验证（2 周）

**目标：** 选一个即将到来的节日，验证 SEO 能否跑通

- [ ] 项目初始化（Next.js + Tailwind）
- [ ] 数据模型定义 + 首批 50 个品牌数据收集
- [ ] 首页（节假日列表）
- [ ] 节假日聚合页（表格 + 搜索 + 筛选）
- [ ] 品牌-节日详情页（模板页）
- [ ] Schema.org 结构化数据
- [ ] 部署到 Vercel + 绑定域名
- [ ] Google Search Console 提交
- [ ] AdSense 申请

### Phase 2: 数据扩充（2-4 周）

- [ ] 品牌扩展到 100 个
- [ ] 覆盖 8 个主要节日
- [ ] 用户反馈功能上线
- [ ] Google Sheets → JSON 自动化脚本

### Phase 3: 增长优化（持续）

- [ ] 更多节日覆盖
- [ ] 更多品牌覆盖
- [ ] Mediavine 切换
- [ ] 页面加载速度优化
- [ ] 内容 SEO 深化（FAQ、博客等）

---

## 12. 风险与应对

| 风险 | 概率 | 影响 | 应对 |
|------|------|------|------|
| 数据不准确导致用户流失 | 中 | 高 | 可信度标注 + 用户反馈 + 免责声明 |
| SEO 排名上不去 | 中 | 高 | 长尾词策略 + 结构化数据 + 内容质量 |
| Google 答案框截流 | 中 | 中 | 争取成为答案框数据源 |
| 节日流量季节性波动 | 确定 | 中 | 接受波动，靠高峰月补全年目标 |
| 竞品模仿 | 低 | 中 | 数据准确度壁垒 + SEO 先发优势 |

---

*文档版本：v1.0*
*创建日期：2026-05-29*
*域名：whatisopen.today*
