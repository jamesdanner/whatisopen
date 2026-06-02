# WhatIsOpen.today — 产品需求文档 v2.0

> **版本**：v2.0（基于 v1.0 评审修订）
> **修订日期**：2026-05-31
> **域名**：whatisopen.today
> **核心原则**：慢而稳、渐进验证、门控止损

---

## 修订说明

v1.0 评审总评 C+，存在系统性乐观偏差：竞品分析仅 1 个（实际 8+）、收入模型高估 5-8x、零点击搜索/AI Overview 生存级威胁未被识别、路线图与节假日日历脱节。v2.0 核心修订：

1. 收入预期从 Year 1 $8K-12K 下调至 $500-1,500（三档预期）
2. 差异化收窄至 2 个核心点（数据透明 + 一页聚合）
3. 新增 AI Overview / 零点击搜索应对策略
4. 新增 Month 6 Go/No-Go 决策门
5. 补充日常营业时间流量基座
6. SEO 策略从"抢排名"转向"被 AI 引用"长尾策略
7. 完整竞品矩阵（8+ 直接竞品）

---

## 1. 产品概述

### 1.1 一句话描述

WhatIsOpen.today 是一个节假日营业状态聚合查询工具，让美国用户一次搜索就能查到所有主流品牌在某个节假日的营业状态，并标注每条数据的来源和可信度。

### 1.2 问题

每逢美国大节日（Memorial Day、Thanksgiving、Christmas 等），数千万用户会反复搜索 "is walmart open on memorial day" "is chick-fil-a open on thanksgiving" 等问题。目前信息极度分散：

- **新闻媒体汇总文章**（USA Today、CNN 等）：权威性高但覆盖 20-40 个品牌，静态不更新，不同来源信息常矛盾
- **专职站点**（HolidayShoppingHours.com 等 8+ 个）：覆盖较广但 UX 原始、数据来源不透明、无可信度标注
- **Google 生态**：零点击率 60%+，节假日数据常不更新，需逐个查询

用户需要搜索 5-10 次才能规划完一天的出行。

### 1.3 解决方案

一个页面展示所有主流品牌在特定节假日的营业状态（开门/关门/缩短营业时间），每条数据标注来源和可信度等级，用户一次访问替代多次搜索。

### 1.4 目标（三档预期）

| 场景 | Year 1 全年收入 | Year 2 全年收入 | 达到 $1,000/月的时间 |
|------|-----------------|-----------------|----------------------|
| 保守（新域名 SEO 爬坡慢） | $500-1,500 | $3,000-8,000 | Month 18-24 |
| 基准（长尾词有起色） | $1,500-3,000 | $8,000-15,000 | Month 12-18 |
| 乐观（AIO 引用 + 长尾双丰收） | $3,000-5,000 | $15,000-30,000 | Month 9-12 |

**利润率（双行标注）**：

| 计算口径 | 目标 | 说明 |
|---------|------|------|
| 不含人力成本 | >90% | 硬成本仅域名 $12/年 + Vercel $0-20/月 |
| 含人力成本（10h/周 × $30/h） | 50-70% | 更现实的利润率口径 |

**流量爬坡预期**：

| 时间节点 | 保守 | 基准 | 乐观 |
|---------|--------|------|------|
| Month 6 | 500-2,000 PV | 2,000-8,000 PV | 8,000-15,000 PV |
| Month 12 | 5,000-15,000 PV | 15,000-40,000 PV | 40,000-80,000 PV |
| Month 24 | 20,000-60,000 PV | 60,000-120,000 PV | 120,000-200,000+ PV |

### 1.5 竞争定位

WhatIsOpen.today 切入的是一个有需求但无最优解的市场。差异化定位：

1. **数据来源透明 + 版本历史** — 竞品无一做到数据溯源，建立后形成信任壁垒
2. **一页聚合仪表盘** — 竞品均为逐品牌页面，一页对比 UX 优势明显
3. **移动端优先的现代 UX** — 竞品均为旧式设计（2026 年基础要求，可被复制）

目标：成为美国用户节假日出行规划的"第一站参考工具"。

---

## 2. 目标用户

### 2.1 核心 Persona

**Persona 1：周密规划者 Patty（MVP 优先服务）**

| 维度 | 描述 |
|------|------|
| 年龄 | 30-55 岁 |
| 行为 | 节前 3-7 天搜索，一次查 5-10 个品牌 |
| 痛点 | 信息分散无法比对，不同来源数据冲突 |
| 需求 | 一页聚合 + 品类筛选 + 数据来源标注 |
| 容错 | 中等 — 数据错误会降低信任但不会立即流失 |

**Persona 2：最后一刻购物者 Larry**

| 维度 | 描述 |
|------|------|
| 年龄 | 22-38 岁 |
| 行为 | 当天搜索，极度紧迫，容错率极低 |
| 痛点 | 5-10 次搜索才能确认所有想去的店 |
| 需求 | 3 秒内看到营业状态，颜色 + 图标双重编码 |
| 容错 | 极低 — 一次白跑即永久流失 |

**Persona 3：旅途中的陌生人 Tom（v1.5/v2）**

| 维度 | 描述 |
|------|------|
| 年龄 | 25-50 岁 |
| 行为 | 不熟悉当地商家，需 "near me" + 品类 |
| 痛点 | 现有工具不支持地理感知 |
| 需求 | Near Me + 品类筛选，按距离排序 |
| 容错 | 低 — 依赖产品给出附近可用信息 |

### 2.2 被忽视的用户群体

| 群体 | 需求 | 当前阶段 |
|------|------|---------|
| 旅行者/外地人 | "near me" 搜索月 15 亿次且增长 900%；76% 的 near me 搜索者 24h 内到店 | v1.5（Near Me 功能） |
| 外卖/配送依赖者 | 假日当天不想出门，需确认哪些餐厅支持配送 | v2 |
| 老年用户 | 手机搜索能力有限，倾向打电话确认；需大字体 + 一键拨打 | v1.5（无障碍优化） |
| 零工经济从业者 | DoorDash 司机、Instacart 采购员，搜索频次远高于普通消费者 | v2 |

### 2.3 用户满意度致命风险

1. **数据不准确** → 一次白跑即失去信任，极可能负面口碑传播
2. **品牌覆盖不全** → 查不到想查的品牌 = 产品无用
3. **加盟店 vs 直营店差异** → 同一品牌不同门店营业时间不同
4. **节后信息过时** → 节日过后旧 URL 仍显示假日时间

---

## 3. 竞品分析

### 3.1 竞品全景图

#### 直接竞品（8+，专职节假日营业时间查询站）

| 竞品 | 域名 | 运营时间 | 品牌覆盖 | 月流量（估） | 核心弱点 |
|------|------|----------|----------|-------------|----------|
| Holiday Shopping Hours | holidayshoppinghours.com | 2011年至今 | 数百 + 1,381 购物中心 | ~75K | 设计老旧，PR=0，逐品牌页面 |
| Store Holiday Hours | storeholidayhours.org | 不详 | ~2,000 | 不详 | UX 原始，纯文本列表 |
| Hours Guide | hoursguide.com | 不详 | 数百 | 不详 | Cloudflare 保护，数据不透明 |
| Holidays Hours | holidayshours.com | 不详 | 30+ 首页展示 | 不详 | Joomla CMS，品牌覆盖少 |
| Holiday Hours | hours.holiday | 不详 | ~50 | 不详 | 评分缺乏区分度 |
| Holiday Hours Pro | holidayhours.pro | 不详 | ~235 | 不详 | ⚠️ 已被注入赌博垃圾链接 |
| The Holiday Hours | theholidayhours.com | 不详 | 不详 | 不详 | 电话验证模式 |
| US Holiday Shopping | usaholidayshopping.com | 2020年（最后更新） | 极少 | 极低 | 基本废弃 |

**关键发现**：最强竞品 HolidayShoppingHours.com 运营 15 年，月流量仅 ~75K。说明该赛道自然流量天花板远低于 v1.0 预期（67-100K PV）。

#### 间接竞品（节假日日历/日期查询站）

| 竞品 | 定位 | 与我们的关系 |
|------|------|-------------|
| IsItAHoliday.org | 判断今天是否为假日 + 倒计时 | 只回答"是否放假"，不涉及商家 |
| WhenIsHoliday.com | 全球假日日期查询 | 不涉及商家营业信息 |
| PublicHolidays.us | 美国公众假日日历 | 只提供日期，无商业信息 |

#### 内容/媒体竞品（季节性汇总文章）

| 来源 | 覆盖品牌数 | 更新频率 | SEO 优势 |
|------|-----------|----------|----------|
| USA Today | 20-40 | 每年重发 | DR 90+，Featured Snippet 常客 |
| Today.com (NBC) | 10-20 | 每年重发 | 高 DR，品牌信任度强 |
| ABC7 | 30-50 | 每年重发 | 本地新闻优势 |
| Fast Company | 20-30 | 每年重发 | 商业媒体权威性 |

#### 平台/搜索竞品（零点击答案 — 生存级威胁）

| 竞品 | 截流机制 | 影响程度 |
|------|----------|----------|
| Google Featured Snippet | SERP 顶部直接回答 | 🔴 极高 — 占据"位置零" |
| Google AI Overviews | AI 合成摘要直接回答 | 🔴 极高且快速增长 |
| Google Business Profile | 搜索品牌名时直接展示营业时间 | 🟡 中等 — 需逐个查询 |
| Google Knowledge Panel | 品牌搜索时右侧展示信息 | 🟡 中等 |

### 3.2 竞争格局定位图

```
                高权威性
                  ↑
   新闻媒体汇总 ●  │     ● Google AI Overviews
   (USA Today)    │     ● Google Featured Snippets
                  │
                  │  ● HoursGuide.com
                  │  ● StoreHolidayHours.org
                  │  ● HolidayShoppingHours.com
                  │
   ● Google       │
     Business     │  ★ WhatIsOpen.today 理想位置
     Profile      │    （高聚合 + 建立权威性）
                  ↓
                低权威性
  ──────────────────────────────────→
  分散查询                    一站式查询
```

### 3.3 功能对比矩阵

| 维度 | WhatIsOpen.today | HolidayShoppingHours | StoreHolidayHours | 新闻媒体 | Google 生态 |
|------|-----------------|---------------------|-------------------|---------|-----------|
| 品牌覆盖 | 50-100（精选） | 数百+购物中心 | ~2,000 | 20-50/篇 | 全覆盖(逐个) |
| 一页聚合 | ✅ 核心差异化 | ❌ 逐品牌页面 | ❌ 逐品牌页面 | ⚠️ 一页但品牌少 | ❌ 逐个查询 |
| 可信度标注 | ✅ 唯一（L1-L4） | ❌ 无 | ❌ 无 | ⚠️ 品牌背书 | ❌ 无 |
| 移动端 | ✅ 优先 | ❌ 旧式 | ❌ 原始 | ✅ 适配 | ✅ 原生 |
| 结构化数据 | ✅ FAQ + LocalBusiness | ❌ 无 | ❌ 无 | ⚠️ NewsArticle | ✅ LocalBusiness |
| 数据来源透明 | ✅ 唯一 | ❌ 不透明 | ❌ 不透明 | ⚠️ 引用发言人 | ✅ 商家直供 |

### 3.4 SWOT 分析

| | 有利 | 不利 |
|---|---|---|
| **内部** | S1 一页聚合体验（唯一）<br>S2 可信度标注（无人做到）<br>S3 现代 UX/移动端优先 | W1 零域名权威（DA=0）<br>W2 数据获取依赖人工<br>W3 零点击搜索生存威胁 |
| **外部** | O1 被 AI Overview 引用的品牌 CTR 反高 35%<br>O2 二线品牌长尾词蓝海<br>O3 日常营业时间流量基座 | T1 AI Overviews 快速扩张（+387% 餐饮）<br>T2 大型媒体加码（从 20→40+ 品牌）<br>T3 Google 直接集成营业状态到 Maps |

### 3.5 差异化收窄：5 个 → 2 个核心

| v1.0 差异化 | 评审结论 |
|-------------|---------|
| 覆盖 100+ 品牌 | ⚠️ 不充分 — StoreHolidayHours 覆盖 2,000 个 |
| 实时更新 | ⚠️ 部分可行 — 需明确定义频率和来源 |
| **可信度标注** | ✅ **最强差异化，无人做到** |
| **一页聚合** | ✅ **第二强差异化，唯一做到** |
| 移动端优先 | ⚠️ 基础要求，可被复制 |

**结论**：差异化收窄至"数据来源透明 + 一页聚合"两个不可复制的核心点。

---

## 4. 核心功能

### 4.1 功能需求池

#### P0 — MVP 必须（无此不发布）

| 编号 | 功能 | 验收标准 |
|------|------|----------|
| F01 | 节假日品牌营业状态查询（含来源标注 + 确认日期） | 聚合页首屏展示 ≥20 品牌，每条标注数据来源等级和确认日期 |
| F02 | 营业状态一页聚合（仪表盘模式） | 按状态/品类/字母三维度可筛选；顶部摘要区显示开门/缩短/关门数量 |
| F05 | SEO 长尾策略 | 覆盖 ≥100 个二线品牌长尾词页面 |
| F09 | 品类筛选 | 选择"药房" → 仅显示药房类品牌，URL 可分享（/memorial-day?category=pharmacy） |
| F11 | 用户纠错/报告错误 | 简短纠错表单，提交后 48h 内审核 |
| F13 | 日常营业时间页面 | 每品牌日常营业时间页，与假日页互链 |
| F14 | AI Overview 优化 | FAQ Schema + LocalBusiness Schema，验证通过率 100% |

#### P1 — MVP 后第一个迭代

| 编号 | 功能 | 理由 |
|------|------|------|
| F03 | 数据来源可信度标注强化（4 级分级 + 页面可信度摘要） | 建立信任壁垒 |
| F08 | Near Me 地理感知 | 旅行者 Persona 刚需 |
| F10 | 数据版本历史 | 信任壁垒 + SEO 长尾内容 |
| F15 | 加盟店/直营店区分 | 餐饮类品牌已知数据差异 |
| F17 | 社交分享（Open Graph 卡片） | 低成本高回报 |
| F18 | 联属营销链接 | 分散 RPM 风险 |

#### P2 — 成熟期迭代

| 编号 | 功能 | 理由 |
|------|------|------|
| F12 | 收藏品牌 + 变更通知 | 提高回访率 |
| F16 | 品牌比较模式 | 差异化但复杂度高 |
| F19 | 非零售品类覆盖 | 扩大流量面 |
| F20 | 小节日/地区性假日覆盖 | 长尾 SEO 机会 |
| F21 | 免税周末专区 | 交易型高意图搜索 |

### 4.2 节假日营业状态聚合页（MVP 核心 · 仪表盘设计）

**URL 结构**：`/{holiday-slug}`（如 `/memorial-day`、`/thanksgiving`）

**页面结构（仪表盘模式）**：

```
┌──────────────────────────────────────────┐
│  🟢 Open: 28  │  🟡 Reduced: 15  │  🔴 Closed: 7  │
│  📊 87% data officially confirmed        │
├──────────────────────────────────────────┤
│  [🔍 Search...]  [📂 Grocery ▾]  [A-Z ▾] │
├──────────────────────────────────────────┤
│  🟢 Walmart        6AM-6PM      ✅ Confirmed  │
│  🟢 CVS             8AM-9PM      ✅ Confirmed  │
│  🟡 Target          9AM-5PM      🟡 Estimated │
│  🔴 Chick-fil-A    Closed        ✅ Confirmed  │
│  ...                                              │
└──────────────────────────────────────────┘
```

**设计要点**：

1. **顶部摘要区**：一句话告知开门/缩短/关门各几家，无需滚动
2. **可信度摘要**："本页 87% 数据已官方确认" — 信任锚点
3. **颜色编码**：🟢 绿（Open）/ 🟡 黄（Reduced）/ 🔴 红（Closed），色盲友好
4. **三维度筛选**：按状态 / 品类 / 字母
5. **搜索**：即时过滤品牌名
6. **每条数据**：品牌名 + 营业时间 + 可信度徽章 + 来源链接

### 4.3 品牌-节日详情页（SEO 长尾页）

**URL 结构**：`/is-{brand-slug}-open-on-{holiday-slug}`

**页面内容**：

- **首段 50-70 字直接回答核心问题**（AI Overview 优化）：如 "Is Walmart open on Thanksgiving 2026? Yes, most Walmart stores will be open on Thanksgiving Day 2026 from 6:00 AM to 6:00 PM."
- 品牌在该节假日的详细营业信息
- 往年营业时间参考
- 品牌官方链接
- FAQ Schema（3-5 个 People Also Ask 格式问答）
- LocalBusiness Schema 结构化数据
- 同品类其他品牌营业状态推荐
- 日常营业时间页互链

### 4.4 日常营业时间页面（流量基座）

**URL 结构**：`/stores/{brand-slug}/hours`

**核心逻辑**：日常营业时间搜索量远高于节假日查询，全年稳定。用日常页"养"域名权威性，帮助节假日页排名。

**页面内容**：

- 品牌简介
- 每周营业时间表格
- 节假日提示链接（"📅 View Thanksgiving hours"）
- 附近门店搜索（Phase 2b）

**互链策略**：

- 日常页 → "📅 View [Holiday] hours"
- 节假日页 → "📅 View regular hours"
- 互链覆盖率 100%

**流量特征**：

| 页面类型 | 流量特征 | SEO 作用 |
|---------|---------|---------|
| 日常营业时间页 | 全年稳定，工作日略高 | 流量基座，帮助域名通过沙盒期 |
| 节假日聚合页 | 节日前 7 天激增，当天峰值 | 流量高峰，核心变现页面 |
| 品牌详情页 | 节日前 3-14 天渐增 | 长尾 SEO，被 AI 引用的主力页面 |

### 4.5 数据可信度体系（核心差异化）

#### 四级可信度标注

| 等级 | 标签 | 数据源 | 展示方式 |
|------|------|--------|---------|
| L1 | ✅ Officially Confirmed | 品牌官网公告 / 品牌新闻稿 | 显示来源链接 + 确认日期 |
| L2 | 🟡 Phone Verified | 致电门店确认 | 显示确认日期 + 门店电话 |
| L3 | 👤 User Reported | 用户提交纠错（≥3 人一致） | 显示报告人数 + 最新报告时间 |
| L4 | 🤖 AI Estimated | 基于去年同日数据 + 无变更公告 | 显示基准年份 + 置信度百分比 |

#### 数据质量控制流程

1. **节日前 14 天**：脚本批量检查品牌官网 hours 页面变化
2. **节日前 7 天**：人工核实 Top 20 品牌（L1 标注）
3. **节日前 3 天**：二次检查 + 新闻媒体汇总交叉验证
4. **节日当天**：开启用户纠错，收到 ≥3 份一致报告立即更新
5. **节日后 1 天**：所有 L4 数据标记"待下一年更新"

#### 自动降级机制

- 节假日前 60 天内，距确认日期 >30 天 → 降级为 L4（确保节日临近时数据新鲜度）
- 非节假日前 60 天窗口 → 不自动降级，仅标注"确认日期较早"
- 大量 👎 的条目 → 自动降级为 L4
- 两个来源矛盾 → 降级为 L4 + 标注"请致电确认"

#### 用户纠错机制

- 每条数据下方："Is this information accurate? 👍 👎"
- 👎 点击后展开纠错表单（正确状态 + 可选备注）
- 提交后进入审核队列，48 小时内处理
- 同一品牌同一节假日收到 ≥3 份独立用户一致报告 → 自动升级为 L2

### 4.6 节假日列表页（首页）

**URL 结构**：`/`

**页面内容**：

- 即将到来的节假日列表
- 每个节假日卡片：名称、日期、倒计时
- 每个卡片的营业状态预览（"X brands confirmed open"）
- 点击进入该节假日的聚合页

### 4.7 品类筛选功能

- 聚合页顶部品类标签：`[All] [Grocery] [Pharmacy] [Restaurant] [Gas] [Bank] [Home]`
- 选择品类 → 仅显示该品类品牌的营业状态
- URL 可分享：`/memorial-day?category=grocery`
- SEO 目标词："what grocery stores are open on memorial day"

---

## 5. SEO 与增长策略

### 5.1 双轨 SEO 策略

#### 轨 A：传统 SEO（长尾词 + 内容集群）

**关键词策略**：

| 关键词类型 | 示例 | 竞争难度 | 优先级 |
|-----------|------|---------|--------|
| 头部词（放弃） | "is walmart open on thanksgiving" | 🔴 极高（DR 90+ 垄断） | ❌ 不做 |
| 二线品牌长尾 | "is hobby lobby open on easter" | 🟡 中等 | ✅ P0 |
| 交易型关键词 | "what stores are open on memorial day" | 🟡 中等 | ✅ P0 |
| 日常营业时间 | "walmart hours today" | 🟢 低-中 | ✅ P0（流量基座） |
| 地区性假日 | "is costco open on cesar chavez day" | 🟢 低 | ✅ P1 |

**内容集群结构**：

```
whatisopen.today/
├── /thanksgiving/                        ← Pillar Page（聚合页）
├── /is-walmart-open-on-thanksgiving/      ← Cluster Page（品牌页）
├── /is-target-open-on-thanksgiving/       ← Cluster Page
├── ...（每个品牌一个 Cluster Page）
├── /memorial-day/                        ← 下一个 Pillar
└── /stores/walmart/hours/               ← 日常营业时间页（流量基座）
```

- Pillar Page 链接所有 Cluster Page
- Cluster Page 链接回 Pillar Page + 同品类其他 Cluster Page
- 日常营业时间页与节假日页互链

#### 轨 B：AI Overview 优化（被引用策略）

1. **首段直接回答格式**：每个品牌页面开头 50-70 字直接回答核心问题（AI 系统优先提取首段内容）
2. **FAQ Schema 全面部署**：每个品牌页包含 3-5 个 People Also Ask 格式问答
3. **SpecialAnnouncements Schema**：标注节假日特殊营业时间，帮助 Google 识别时效性内容
4. **内容更新日期标注**：帮助 AIO 判断时效性
5. **追踪 AIO 引用率**：通过 SERP 监控工具，每月迭代

### 5.2 AI Overview / 零点击搜索应对策略（生存级）

#### 威胁量化

| 指标 | 数据 | 影响 |
|------|------|------|
| 零点击搜索占比 | 60% | "Is X open on Y?" 是最典型的零点击查询 |
| AI Overview 覆盖率 | ~18%（季度增长 18-72%） | 节假日查询高度匹配信息类查询 |
| AI Overview CTR 冲击 | 下降 34-65% | 即使排名靠前，点击也大幅缩水 |
| 餐饮 AIO 增长 | +387% | 感恩节/圣诞节查询是重点覆盖 |
| 移动端零点击率 | >75% | 移动端优先策略反而暴露在最大风险下 |

#### 应对策略 A：内容格式优化（主动被引用）

1. 每个品牌页面首段 50-70 字直接回答核心问题
2. FAQ Schema 全面部署
3. SpecialAnnouncements Schema 部署
4. 被 AI Overview 引用的品牌 CTR 反高 35% — 优化目标是"被引用"而非"不被截流"

#### 应对策略 B：多渠道流量（降低对 Google 单一来源的依赖）

1. 社交分享优化（Open Graph 卡片）："🟢 Walmart is OPEN on Thanksgiving 2026!"
2. Reddit/Discord 社区推广：r/AskAnAmerican 等节日相关讨论串
3. 直接流量：WhatIsOpen.today 域名本身有强记忆点

#### 应对策略 C：长尾词聚焦（避开头部竞争）

1. 放弃头部词（USA Today 垄断 Featured Snippet）
2. 专注二线品牌长尾词
3. 交易型关键词页面

### 5.3 结构化数据方案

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

每个品牌详情页同时嵌入 FAQ Schema：

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is Walmart open on Thanksgiving 2026?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, most Walmart stores will be open on Thanksgiving Day 2026 from 6:00 AM to 6:00 PM. Hours may vary by location."
      }
    }
  ]
}
```

---

## 6. 覆盖范围

### 6.1 覆盖的节假日（MVP 阶段 8 个）

| 优先级 | 节日 | 日期规则 | 2026 年日期 | 流量预估 | 内容上线时间 |
|--------|------|---------|------------|----------|-------------|
| P0 | Thanksgiving | 11月第4个周四 | 2026-11-26 | 最高 | 10月初（提前 8 周） |
| P0 | Christmas Day | 12月25日 | 2026-12-25 | 最高 | 10月初（提前 10 周） |
| P0 | Memorial Day | 5月最后一个周一 | 2026-05-25 | 高 | 4月中旬 |
| P1 | Independence Day | 7月4日 | 2026-07-04 | 高 | 6月中旬（提前 2-3 周） |
| P1 | New Year's Day | 1月1日 | 2027-01-01 | 高 | 12月中旬 |
| P1 | Labor Day | 9月第1个周一 | 2026-09-07 | 中 | 8月中旬 |
| P2 | Easter Sunday | 浮动日期 | 2026-04-05 | 中 | 提前 4 周 |
| P2 | Presidents' Day | 2月第3个周一 | 2026-02-16 | 中低 | 提前 3 周 |

后续可扩展：Columbus Day、MLK Day、Veterans Day、Juneteenth、Good Friday 等。

### 6.2 覆盖的品牌分类（MVP 阶段 50-100 个）

#### 超市/零售（20-30 个）

Walmart, Target, Costco, Kroger, Sam's Club, Aldi, Whole Foods, Trader Joe's, Publix, Safeway, Meijer, H-E-B, Wegmans, CVS, Walgreens, Dollar General, Dollar Tree, Five Below, HomeGoods, Marshalls

#### 家居/五金（10 个）

Home Depot, Lowe's, IKEA, Ace Hardware, Menards, Tractor Supply, Floor & Decor, Harbor Freight, Bass Pro Shops, Cabela's

#### 餐饮（15-20 个）

Chick-fil-A, McDonald's, Starbucks, Dunkin', Cracker Barrel, Olive Garden, Texas Roadhouse, Applebee's, Chili's, Waffle House, IHOP, Panera Bread, Subway, Taco Bell, Buffalo Wild Wings, Denny's, Burger King, Pizza Hut

#### 银行/金融（5-8 个）

Bank of America, Chase, Wells Fargo, Citibank, US Bank, Capital One, PNC Bank, TD Bank

#### 物流/快递（3-5 个）

USPS, UPS, FedEx, Amazon Delivery, DHL

#### 其他（5-10 个）

Planet Fitness, LA Fitness, Goodwill, Salvation Army, Barnes & Noble, Best Buy, PetSmart, Petco

---

## 7. 数据来源与更新流程

### 7.1 数据来源（优先级从高到低）

1. **品牌官网** — Store Hours / Holiday Hours 公告页（L1 来源）
2. **品牌新闻稿** — 官方新闻发布（L1 来源）
3. **Google Business Profile API** — 节假日特殊营业时间（L2 来源，需交叉验证）
4. **新闻媒体汇总** — USA Today、CNN 等的年度汇总文章，用于交叉验证
5. **电话确认** — 致电门店确认（L2 来源）
6. **用户报告** — 用户提交纠错（L3 来源，≥3 人一致可升级为 L2）
7. **历史数据** — 去年同日营业时间作为基线（L4 来源）

### 7.2 更新流程

```
节日前 14 天：
  → 脚本批量检查品牌官网 hours 页面变化
  → 拉取 Google Business API 特殊营业时间
  → 人工核实 top 20 品牌的营业状态（L1 标注）

节日前 7 天：
  → 人工核实剩余品牌的营业状态
  → 收集新闻媒体汇总做交叉验证
  → 更新数据库，标注来源等级

节日前 3 天：
  → 二次检查，核实有无临时变更
  → 交叉验证矛盾数据
  → 更新数据库

节日当天：
  → 开启用户反馈通道
  → 收到 ≥3 份一致纠错立即更新
  → 监控流量和用户行为

节日后 1 天：
  → 标记所有 L4 数据为"待下一年更新"
  → 分析用户反馈数据
  → 更新日常营业时间页（如有变更）
```

### 7.3 数据版本历史

- 每条营业状态数据保留完整变更记录
- 展示"上次确认时间"和"历史变更记录"
- 用户可查看往年同日的营业时间参考
- 版本历史同时是 SEO 长尾内容（"Walmart Thanksgiving hours 2024 vs 2025"）

### 7.4 数据维护成本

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
| 广告 | Google AdSense → Ezoic → Mediavine | 阶梯式变现 |
| 分析 | Google Analytics 4 + Search Console | SEO 效果追踪 |
| 监控 | GSC 月度指标追踪 | Go/No-Go 决策数据源 |

### 8.2 项目结构

```
whatisopen/
├── src/
│   ├── app/
│   │   ├── page.tsx                    # 首页（节假日列表）
│   │   ├── [holiday]/
│   │   │   └── page.tsx                # 节假日聚合页（仪表盘）
│   │   ├── is-[brand]-open-on-[holiday]/
│   │   │   └── page.tsx                # 品牌-节日详情页（长尾页）
│   │   ├── stores/[brand]/
│   │   │   └── hours/
│   │   │       └── page.tsx            # 日常营业时间页
│   │   └── layout.tsx                  # 全局布局
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── HolidayCard.tsx
│   │   ├── StatusDashboard.tsx         # 仪表盘摘要区
│   │   ├── StoreTable.tsx
│   │   ├── StoreRow.tsx
│   │   ├── SearchBar.tsx
│   │   ├── CategoryFilter.tsx
│   │   ├── ConfidenceBadge.tsx
│   │   ├── FeedbackButton.tsx
│   │   ├── CorrectionForm.tsx          # 用户纠错表单
│   │   └── CredibilitySummary.tsx      # 页面可信度摘要
│   ├── data/
│   │   ├── holidays.json               # 节假日定义
│   │   ├── stores.json                 # 品牌基础信息（含品类）
│   │   ├── categories.json             # 品类定义
│   │   └── hours/                      # 营业时间数据
│   │       ├── memorial-day-2026.json
│   │       ├── regular/                # 日常营业时间
│   │       │   ├── walmart.json
│   │       │   └── ...
│   │       └── ...
│   ├── lib/
│   │   ├── getHolidayHours.ts          # 查询营业时间逻辑
│   │   ├── getRegularHours.ts          # 查询日常营业时间
│   │   ├── generateSchema.ts           # Schema.org 生成器
│   │   └── types.ts                    # TypeScript 类型定义
│   └── styles/
│       └── globals.css
├── public/
│   ├── logos/                          # 品牌 logo
│   └── robots.txt
├── next.config.js
├── tailwind.config.js
├── package.json
└── README.md
```

### 8.3 数据模型升级

营业时间数据 JSON 结构（新增 L1-L4 可信度字段）：

```json
{
  "brand": "walmart",
  "holiday": "memorial-day",
  "year": 2026,
  "status": "open",
  "hours": "6:00 AM - 6:00 PM",
  "confidence": {
    "level": "L1",
    "label": "Officially Confirmed",
    "source_url": "https://corporate.walmart.com/news/holiday-hours",
    "confirmed_at": "2026-05-15"
  },
  "previous_year": {
    "status": "open",
    "hours": "6:00 AM - 6:00 PM"
  },
  "franchise_note": null,
  "corrections_count": 0
}
```

### 8.4 页面渲染策略

| 页面类型 | 渲染方式 | 理由 |
|----------|----------|------|
| 首页 | SSG | 内容变化频率低 |
| 节假日聚合页 | ISR (24h) | 节日前数据可能更新 |
| 品牌详情页 | SSG | 内容稳定 |
| 日常营业时间页 | SSG | 内容稳定 |
| 搜索/筛选 | 客户端 | 交互功能 |

---

## 9. 变现模型

### 9.1 收入模型（三档预期）

| 场景 | Year 1 全年收入 | Year 2 全年收入 | 假设 |
|------|-----------------|-----------------|------|
| 保守 | $500-1,500 | $3,000-8,000 | AdSense RPM $3-5，SEO 爬坡慢 |
| 基准 | $1,500-3,000 | $8,000-15,000 | AdSense RPM $5-8，长尾词有起色 |
| 乐观 | $3,000-5,000 | $15,000-30,000 | AIO 引用 + 长尾双丰收，Ezoic/Mediavine 切换 |

**行业基准来源**：AdSense RPM 信息类查询 $3-8（v1.0 假设 $10-15 无来源，高估 2-3x）

### 9.2 成本模型

| 成本项 | 月成本 | 年成本 | 说明 |
|--------|--------|--------|------|
| 域名 | $1 | $12 | whatisopen.today |
| Vercel | $0-20 | $0-240 | Hobby plan 免费，Pro $20/月 |
| 人力 | $0（自有时间）或 $1,200（10h/周 × $30/h） | $0-14,400 | 取决于是否计入 |
| **硬成本合计** | **$1-21** | **$12-252** | 不含人力 |
| **含人力合计** | **$1,201-1,221** | **$14,412-14,652** | 含人力 |

### 9.3 利润率（双行标注）

| 计算口径 | Year 1（保守） | Year 1（基准） | Year 2（基准） |
|---------|---------------|---------------|---------------|
| 不含人力 | >90% | >90% | >90% |
| 含人力 | -97% ~ -89% | -89% ~ -79% | -44% ~ +45% |

**结论**：Year 1 含人力成本为负投入期，Year 2 基准场景可转正。创业者需接受至少 18 个月的投入期。

### 9.4 收入季节性

| 月份 | 预估收入（基准） | 说明 |
|------|-----------------|------|
| 11月 | $300-600 | Thanksgiving 高峰 |
| 12月 | $300-600 | Christmas 高峰 |
| 5月 | $150-300 | Memorial Day |
| 7月 | $100-200 | Independence Day |
| 1月 | $80-150 | New Year's Day |
| 9月 | $80-150 | Labor Day |
| 淡季月 | $20-80 | 日常营业时间页维持基座流量 |

### 9.5 广告平台路线

1. **上线初期**：Google AdSense（无流量门槛，RPM $3-8）
2. **月 PV > 10K**：Ezoic（RPM 优于 AdSense 50-100%，门槛为月 PV > 10K）
3. **月 Sessions > 50K**：Mediavine（RPM $15-25，需 50K sessions/月，其中 >50% 来自美国）
4. **月 Sessions > 100K**：Mediavine 全额变现

**Mediavine 达标时间线**：预计 Month 12-18（需 50K sessions/月）

---

## 10. 路线图（节假日日历驱动）

### 关键原则

1. 节假日内容必须提前 2-4 周上线（给 Google 收录和排名爬坡的时间）
2. Month 6（2027-01）设 Go/No-Go 硬性决策门
3. 每个 Phase 有明确的交付物和验收标准
4. 7/4 窗口用于技术验证，不期望排名
5. Thanksgiving 才是 Year 1 核心验证窗口

### 修订后路线图

| 阶段 | 时间 | 关键交付物 | 节假日锚点 |
|------|------|----------|---------|
| **Phase 0** | 2026-05-30 → 06-20（3 周） | 技术基础设施；数据模型升级（L1-L4）；首批 20 品牌数据；Schema 模板；自动化脚本 | 无（基础搭建） |
| **Phase 1** | 2026-06-21 → 07-18（4 周） | MVP 上线；7/4 页面；AdSense 申请；日常营业时间页（20 品牌）；品类筛选；用户纠错 | 7/4 窗口（验证为主，不期望排名） |
| **Phase 2a** | 2026-07-19 → 09-07（7 周） | Labor Day 专题页；品牌扩展至 80；AI Overview 优化全面部署；FAQ Schema + 首段直接回答格式 | Labor Day（9/7） |
| **Phase 2b** | 2026-09-08 → 10-31（8 周） | 品牌扩展至 150；Near Me 原型（基于 IP）；收藏 + 变更通知；联属营销试点；社交分享 | Thanksgiving 内容 10/1 发布（提前 8 周） |
| **Phase 3a** | 2026-11-01 → 12-31（2 个月） | Thanksgiving/Christmas 专题页；品牌扩展至 250+；联属营销正式；外卖配送信息集成 | Thanksgiving（11/26）、Christmas（12/25） |
| **Phase 3b** | 2027-01-01 → 01-31（1 个月） | 🚨 **Go/No-Go 决策门** | Month 6 评估点 |
| **Phase 3c** | 2027-02 → 05 | Ezoic 集成；WCAG 合规；数据授权 API 试点 | 无（优化迭代） |
| **Phase 4** | 2027-06 起（条件触发） | 品牌 500+；Mediavine 切换；国际化 | 达到 50K sessions/月触发 |

### 🚨 Month 6 Go/No-Go 决策门（2027-01）

| 指标 | Go（继续投资） | No-Go（止损/转型） |
|------|---------------|-------------------|
| Google 收录页面数 | > 200 页 | < 100 页 |
| GSC 月展示次数 | > 10,000 | < 3,000 |
| 月独立访客 | > 5,000 | < 1,500 |
| 任何关键词 Top 30 | ≥ 5 个 | 0 个 |
| AdSense 月收入 | > $20 | < $5 |
| 数据准确率（抽检） | > 95% | < 90% |

**Go**：至少 4/6 项达标 → 继续 Phase 3c
**No-Go**：4/6 项未达标 → 转型（数据授权/Pivot）或止损关停
**条件 Go**：3/6 达标 → 延长观察 2 个月

---

## 11. 风险与应对（量化版）

### 11.1 风险矩阵

| 风险 | 概率 | 影响 | 缓解措施 | 触发指标 |
|------|------|------|----------|---------|
| **零点击搜索截流** | 60-70% | 🔴 致命 | 双轨 SEO（见 §5）；多渠道流量；Month 6 Go/No-Go 门 | GSC 展示次数高但 CTR <1% |
| **SEO 排名长期无法突破** | 40-55% | 🔴 致命 | 聚焦长尾词；日常营业时间基座；Month 6 决策门 | Month 6 仍无关键词进入 Top 30 |
| **数据准确性危机** | 20-30% | 🔴 高 | L1-L4 可信度体系；用户纠错；季度审计 | 用户纠错周提交 >10 条 |
| **季节性流量断崖** | 确定 | 🟡 中 | 日常营业时间基座；联属营销；非零售品类 | 节后月 PV 下降 >80% |
| **Mediavine 门槛达不到** | 30-40% | 🟡 中 | Ezoic 作为过渡；不将 Mediavine 作为核心假设 | Month 12 sessions <30K |
| **Google 算法更新冲击** | 50-60% | 🟡 中 | 内容厚度（每页 300+ 字）；不依赖 AI 生成薄内容 | 核心词排名月环比下降 >20% |
| **竞品快速复制差异化** | 10-20% | 🟡 中 | 差异化收窄至 2 个不可复制点（数据透明 + 一页聚合） | 竞品上线类似功能 |

### 11.2 关键假设

| 假设 | 依据 | 验证方式 |
|------|------|---------|
| 零点击搜索不会在 12 个月内完全消灭此类查询的点击量（仍有 30-40% 用户会点击） | 历史数据 + 用户行为惯性 | GSC CTR 数据 |
| Google 不会在 12 个月内将营业状态直接集成到 Knowledge Panel | 无相关迹象 | SERP 监控 |
| AdSense 申请可顺利通过 | 内容需达到一定质量标准 | 申请结果 |
| 品牌数据可通过人工 + 半自动方式以可接受成本获取 | 首年 4-6h/节日 | 实际操作验证 |

---

## 12. Non-goals（明确不做什么）

| Non-goal | 理由 |
|----------|------|
| ❌ 不做实时库存查询 | 超出定位，需品牌 API 集成 |
| ❌ 不做在线下单/预约 | 非核心价值，分散资源 |
| ❌ 不做非美国市场 | 加拿大/英国假日体系不同 |
| ❌ 不做用户账户系统 | MVP 用 localStorage 即可 |
| ❌ 不做 App | PWA 足够，App 获客成本远高于 SEO |
| ❌ 不做门店级数据 | 加盟店标注即可，逐门店数据量过大 |
| ❌ 不做 AI 聊天机器人 | 直接展示结果更高效 |
| ❌ 不做品牌评级/评价 | 不与 Yelp/Google Reviews 竞争 |
| ❌ 不做付费墙/订阅 | 信息类查询用户无付费意愿 |
| ❌ 不做自定义节日 | 主流联邦/州假日即可 |
| ❌ 不做覆盖量竞争 | StoreHolidayHours 覆盖 2,000 个品牌，数量不是差异化 |

---

## 13. 关键指标定义

### 13.1 北极星指标

**月有机搜索流量（GSC 点击数）** — 反映 SEO 健康度和产品价值

### 13.2 二级指标

| 指标 | 定义 | 目标（Month 6） | 目标（Month 12） |
|------|------|-----------------|------------------|
| GSC 月展示次数 | Google 搜索结果中出现的次数 | > 10,000 | > 50,000 |
| GSC 平均 CTR | 展示 → 点击的转化率 | > 2% | > 3% |
| Google 收录页面数 | site:whatisopen.today 结果数 | > 200 | > 500 |
| 关键词 Top 30 数 | 进入 Google 前 30 的关键词数 | ≥ 5 | ≥ 20 |
| 月独立访客 | GA4 月活跃用户 | > 5,000 | > 20,000 |
| 数据准确率 | 抽检品牌营业状态与实际一致的比例 | > 95% | > 97% |
| L1/L2 数据占比 | 官方确认 + 电话确认的数据比例 | > 60% | > 80% |
| 用户纠错处理率 | 48h 内处理的纠错比例 | > 90% | > 95% |
| 日常页 PV 占比 | 非节日季日常营业时间页 PV 占比 | > 30% | > 50% |
| AdSense 月收入 | 广告收入 | > $20 | > $100 |

### 13.3 季节性指标（节日窗口专项）

| 指标 | 定义 | 目标 |
|------|------|------|
| 节日前 7 天 PV 峰值 | 节日前一周的日 PV 最高值 | > 5,000（Thanksgiving） |
| 节日当天 PV | 节日当天的 PV | > 10,000（Thanksgiving） |
| 节后 PV 衰减率 | 节后一周 PV 相比节日当天的下降比例 | < 90%（日常页基座缓冲） |

---

## 14. 待确认问题

| # | 问题 | 选项 | 影响 |
|---|------|------|------|
| 1 | 人力投入水平 | 10h/周 vs 全职 | 直接影响进度和成本模型 |
| 2 | 品牌数据获取方式 | 纯人工核实 vs 混合 AI + 人工验证 | 影响数据质量和成本 |
| 3 | 7/4 窗口策略 | 仅技术验证 vs 也尝试社交/社区推广 | 影响初始流量获取方式 |
| 4 | 日常营业时间数据源 | Google Places API（有成本）vs 开放数据（质量低） | 影响数据质量和成本 |
| 5 | 联属营销时机 | Phase 3a 试点 vs 更早 | 影响 RPM 多元化时间线 |
| 6 | 数据授权可行性 | 是否有潜在 B2B 客户（如地图/本地搜索应用） | 影响长期商业模式 |

---

## 15. 行动清单

| # | 行动 | 负责方 | 时间窗 |
|---|------|--------|--------|
| 1 | ✅ 修订 PRD v2.0 | 产品负责人 | 已完成 |
| 2 | 启动 Phase 0 技术搭建 | 开发 | PRD 确认后 |
| 3 | 数据模型升级（L1-L4 字段） | 开发 | Phase 0 |
| 4 | 聚合页仪表盘设计 | 设计 + 开发 | Phase 0 |
| 5 | Schema.org 模板开发 | 开发 | Phase 0 |
| 6 | 首批 20 品牌数据收集（含来源标注） | 运营 | Phase 0 |
| 7 | 6/15 前发布 7/4 相关页面 | 开发 | 2 周内 |
| 8 | 建立 GSC/GA4 基础监控 | 开发 | Phase 0 |
| 9 | 收集首批 20 个二线长尾品牌数据 | 运营 | Phase 0 |
| 10 | AdSense 申请 | 运营 | Phase 1 |

---

*文档版本：v2.0*
*修订日期：2026-05-31*
*基于 v1.0 评审（PRD 总评 C+）全面修订*
*域名：whatisopen.today*
