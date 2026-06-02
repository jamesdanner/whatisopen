# WhatIsOpen.today — P0 开发任务清单

> 基于 PRD v2.0 P0 需求 vs 现有代码差距分析
> 生成日期：2026-05-31
> 原则：7/4 Independence Day 窗口优先，日常营业时间用 AI 生成 + 人工抽检

---

## 📋 任务总览

| 模块 | 任务数 | 状态 |
|------|--------|------|
| A. 数据模型升级 | 4 | ⬜ |
| B. 节假日聚合页升级 | 4 | ⬜ |
| C. 品牌-节日详情页升级 | 3 | ⬜ |
| D. 日常营业时间页面 | 4 | ⬜ |
| E. 用户纠错功能 | 3 | ⬜ |
| F. SEO & Schema 优化 | 3 | ⬜ |
| G. 节假日数据填充 | 3 | ⬜ |
| H. 基础设施 | 2 | ⬜ |
| **合计** | **26** | |

---

## A. 数据模型升级

### A1. 升级 ConfidenceLevel 为 L1-L4 四级体系
- **现状**：`types.ts` 中 `ConfidenceLevel = "confirmed" | "estimated" | "unverified"`（3 级）
- **目标**：`ConfidenceLevel = "L1" | "L2" | "L3" | "L4"`
  - L1 = Officially Confirmed（品牌官网/新闻稿确认）
  - L2 = Phone Verified（电话确认）
  - L3 = User Reported（用户报告，≥3 人一致）
  - L4 = AI Estimated（基于去年数据推断）
- **文件**：`src/lib/types.ts`
- **联动**：需同步修改 `ConfidenceBadge.tsx`、`getHolidayHours.ts` 中 `generateEstimatedHours()`、所有现有 hours JSON 数据

### A2. StoreHours 类型新增字段
- **现状**：`{ storeSlug, holidaySlug, year, status, hours?, confidence, source?, note? }`
- **目标**：新增 `confidence_level` (L1-L4)、`source_url?`（来源链接）、`confirmed_at?`（确认日期 ISO）、`corrections_count`（默认 0）、`previous_year?`（去年数据引用）
- **文件**：`src/lib/types.ts`，所有 `src/data/hours/*.json`
- **注意**：保留旧的 `confidence` 字段做向后兼容，新代码统一用 `confidence_level`

### A3. 迁移现有 hours JSON 数据到新模型
- **现状**：`memorial-day-2026.json` 和 `labor-day-2026.json` 使用旧的 3 级 confidence
- **目标**：映射 `confirmed → L1`、`estimated → L4`、`unverified → L4`；补充 `confirmed_at`（统一用 "2026-05-20"）和 `corrections_count: 0`
- **文件**：`src/data/hours/memorial-day-2026.json`、`src/data/hours/labor-day-2026.json`

### A4. 更新 generateEstimatedHours 函数
- **现状**：生成 `confidence: "estimated"` 的默认数据
- **目标**：生成 `confidence_level: "L4"`、`confirmed_at: null`、`source_url: null`、`corrections_count: 0`
- **文件**：`src/lib/getHolidayHours.ts`

---

## B. 节假日聚合页升级（仪表盘化）

### B1. 新增 CredibilitySummary 组件
- **目标**：在聚合页顶部摘要区显示"本页 X% 数据已官方确认"
- **设计**：计算 L1+L2 数据占总数据比例，显示为进度条 + 文字
- **文件**：新建 `src/components/CredibilitySummary.tsx`

### B2. 升级聚合页为仪表盘模式
- **现状**：StoreTable 内部有搜索+筛选+摘要统计
- **目标**：
  - 顶部摘要区显示 🟢 Open: X / 🟡 Reduced: X / 🔴 Closed: X（已有，保留）
  - 在摘要区下方增加 CredibilitySummary 组件
  - 状态标签使用颜色编码，与 PRD 一致
- **文件**：修改 `src/app/[holiday]/page.tsx`、`src/components/StoreTable.tsx`

### B3. 品类筛选 URL 可分享
- **现状**：CategoryFilter 使用 React state，URL 不变
- **目标**：选择品类后 URL 变为 `/{holiday}?category=grocery`，刷新页面保持筛选状态
- **文件**：修改 `src/components/CategoryFilter.tsx`、`src/components/StoreTable.tsx`
- **实现**：用 `useSearchParams` + `useRouter` 替代纯 state

### B4. StoreRow 显示来源等级和确认日期
- **现状**：显示 ConfidenceBadge（3 级）
- **目标**：显示新的 L1-L4 徽章，L1/L2 额外显示确认日期
- **文件**：修改 `src/components/ConfidenceBadge.tsx`、`src/components/StoreRow.tsx`

---

## C. 品牌-节日详情页升级

### C1. 添加首段直接回答（AI Overview 优化）
- **现状**：页面标题为 "Is {brand} Open on {holiday} {year}?"，无首段直接回答
- **目标**：标题后立即显示 50-70 字直接回答段落
  - 示例："**Is Walmart open on Thanksgiving 2026?** Yes, most Walmart stores will be open on Thanksgiving Day 2026 from 6:00 AM to 6:00 PM. Hours may vary by location."
- **文件**：修改 `src/app/brand-holiday/[brand]/[holiday]/page.tsx`

### C2. 添加 FAQ Schema 结构化数据
- **现状**：页面有 HTML FAQ 区域，但无 FAQ Schema JSON-LD
- **目标**：在 jsonLd 中添加 `FAQPage` 类型的结构化数据，与页面 FAQ 区域内容对应
- **文件**：修改 `src/app/brand-holiday/[brand]/[holiday]/page.tsx`

### C3. 添加日常营业时间互链
- **目标**：在品牌详情页中添加"📅 View regular hours"链接，指向 `/stores/{brand}/hours`
- **前提**：D 模块完成
- **文件**：修改 `src/app/brand-holiday/[brand]/[holiday]/page.tsx`

---

## D. 日常营业时间页面（新功能）

### D1. 创建日常营业时间数据文件
- **目标**：为 Top 20 品牌创建日常营业时间 JSON
- **数据来源**：AI 生成 + 人工抽检 Top 20
- **格式**：
  ```json
  {
    "storeSlug": "walmart",
    "weeklyHours": [
      { "day": "Monday", "hours": "6:00 AM - 11:00 PM" },
      { "day": "Tuesday", "hours": "6:00 AM - 11:00 PM" },
      ...
    ],
    "source": "official",
    "sourceUrl": "https://www.walmart.com/store/finder",
    "lastVerified": "2026-05-20"
  }
  ```
- **文件**：新建 `src/data/regular/walmart.json` 等 20 个文件

### D2. 创建日常营业时间页面
- **URL**：`/stores/{brand}/hours`
- **内容**：品牌名 + 品牌简介 + 每周营业时间表格 + 节假日提示链接（"📅 View {Holiday} hours"）
- **SEO**：Title = "{Brand} Hours Today | Weekly Store Hours"，目标词 `"{brand} hours today"` `"{brand} store hours"`
- **渲染**：SSG
- **文件**：新建 `src/app/stores/[brand]/hours/page.tsx`

### D3. 创建 getRegularHours 数据查询函数
- **目标**：从 `src/data/regular/` 读取日常营业时间
- **回退**：若数据缺失，返回 null（页面显示"请访问品牌官网查询"）
- **文件**：新增函数到 `src/lib/getHolidayHours.ts` 或新建 `src/lib/getRegularHours.ts`

### D4. 在节假日聚合页添加日常页链接
- **目标**：StoreRow 中品牌名旁或详情区增加"Regular hours"链接
- **文件**：修改 `src/components/StoreRow.tsx`

---

## E. 用户纠错功能

### E1. 创建 CorrectionForm 组件
- **目标**：👎 点击后展开表单，包含：正确状态下拉（Open/Closed/Reduced）、正确时间（可选）、备注（可选）、提交按钮
- **文件**：新建 `src/components/CorrectionForm.tsx`

### E2. FeedbackButton 改造为触发纠错流程
- **现状**：👍👎 仅触发 gtag 事件
- **目标**：
  - 👍 → 仍触发 gtag 事件（保持现有行为）
  - 👎 → 展开 CorrectionForm
- **文件**：修改 `src/components/FeedbackButton.tsx`

### E3. 纠错提交后端处理
- **目标**：提交的纠错数据发送到 API route，写入 Google Sheets 或 JSON 文件（MVP 用 JSON 即可）
- **验收**：提交后 48h 内人工审核
- **文件**：新建 `src/app/api/corrections/route.ts`、`src/data/corrections.json`

---

## F. SEO & Schema 优化

### F1. 品牌详情页补充 FAQ Schema
- 同 C2，确保每个品牌详情页的 FAQ 区域对应完整的 FAQPage JSON-LD

### F2. 聚合页补充 SpecialAnnouncements Schema
- **目标**：在节假日聚合页添加 SpecialAnnouncements 结构化数据，标注时效性
- **文件**：修改 `src/app/[holiday]/page.tsx`

### F3. 页面 meta/description 按 AI Overview 优化格式
- **目标**：
  - Title 保持 `What's Open on {Holiday} {Year}? | Complete Store Hours List`
  - Description 首句直接回答"What's open"核心问题
  - 示例："See which stores are open and closed on Memorial Day 2026. Complete list with hours for Walmart, Target, CVS, and 50+ more brands."
- **文件**：修改 `src/app/[holiday]/page.tsx` 的 `generateMetadata`

---

## G. 节假日数据填充

### G1. 创建 Independence Day 2026 营业时间数据
- **优先级**：最高（7/4 窗口需要）
- **目标**：创建 `src/data/hours/independence-day-2026.json`，覆盖全部 63 品牌
- **数据来源**：AI 生成 + 人工核验 Top 20（L1），其余 L4
- **截止**：2026-06-15

### G2. 创建 Thanksgiving 2026 营业时间数据
- **目标**：创建 `src/data/hours/thanksgiving-2026.json`
- **Phase**：Phase 2b（10 月初上线）
- **数据来源**：AI 生成基础，10 月初品牌官网公告出来后升级 L1

### G3. 创建 Christmas 2026 营业时间数据
- **目标**：创建 `src/data/hours/christmas-2026.json`
- **Phase**：Phase 2b（10 月初上线）
- **数据来源**：同 G2

---

## H. 基础设施

### H1. 配置 GA4 + GSC
- **目标**：部署后提交 sitemap.xml 到 GSC，配置 GA4 追踪代码
- **文件**：修改 `src/app/layout.tsx`（GA4 script）、创建 `public/sitemap.xml` 或 `src/app/sitemap.ts`
- **验收**：GSC 收到首次索引数据、GA4 收到首次页面浏览事件

### H2. 创建 sitemap.ts
- **目标**：使用 Next.js 动态 sitemap 生成所有页面 URL
- **文件**：新建 `src/app/sitemap.ts`
- **包含**：首页 + 所有节假日聚合页 + 所有品牌-节日详情页 + 所有日常营业时间页

---

## 🔀 建议执行顺序

按依赖关系和 7/4 窗口紧急程度排列：

```
Phase 0（当前 → 6/20，3 周）
───────────────────────────────
第 1 批：数据模型基础（A1-A4）           ← 一切的基础
第 2 批：7/4 数据（G1）                  ← 最高优先
第 3 批：聚合页升级（B1-B4）              ← 核心差异化
第 4 批：详情页升级（C1-C2）              ← AI Overview 优化
第 5 批：SEO 基础设施（F2-F3, H1-H2）    ← 上线即生效
第 6 批：7/4 页面发布 + 部署              ← 验证窗口

Phase 1（6/21 → 7/18）
───────────────────────────────
第 7 批：日常营业时间（D1-D4）            ← 流量基座
第 8 批：详情页互链（C3）                 ← 依赖 D 模块
第 9 批：用户纠错（E1-E3）               ← 数据质量闭环

Phase 2a（7/19 → 9/7）
───────────────────────────────
第 10 批：Thanksgiving/Christmas 数据（G2-G3）
第 11 批：品牌扩展至 80+
```

---

## ✅ 验收标准（整体 P0 完成定义）

- [ ] 所有营业时间数据使用 L1-L4 四级体系
- [ ] 聚合页显示可信度摘要（"本页 X% 数据已官方确认"）
- [ ] 品类筛选后 URL 可分享
- [ ] 品牌详情页首段 50-70 字直接回答
- [ ] 所有品牌详情页含 FAQ Schema + LocalBusiness Schema
- [ ] Independence Day 2026 页面已上线
- [ ] Top 20 品牌日常营业时间页面已上线
- [ ] 日常页与节假日页互链覆盖率 100%
- [ ] 用户可通过 👎 提交纠错表单
- [ ] sitemap.xml 已提交 GSC
- [ ] GA4 已配置并收到首次数据
