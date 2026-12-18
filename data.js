/**
 * 国兴大道写字楼市场监测工作台 — 市场报价数据文件
 * ------------------------------------------------------------------
 * 本文件由「每日自动更新」任务刷新，也可手动维护。
 * 数据来源：安居客、58同城等公开网络挂牌信息（主要为中介经纪人发布）。
 * 重要提示：以下均为【中介挂牌报价】，并非业主方官方报价。经核实，
 *           同一楼盘不同中介的报价差异很大（如全球贸易之窗中介报价
 *           从 1.99 元/㎡/天 到 3.4 元/㎡/天不等）。本数据仅供了解市场
 *           挂牌动态的参考，不能作为定价、招商或交易决策依据。
 *           官方价格请以业主方公布为准，实际成交以合同为准。
 */

// 数据批次信息
window.WORKBENCH_META = {
  version: "2026.12.18-3",
  lastUpdated: "2026-12-18",
  area: "海口市美兰区国兴大道及周边（国兴CBD）",
  sources: ["安居客", "58同城"],
  disclaimer: "以下均为【中介挂牌报价】，非业主方官方报价。经核实，同一楼盘不同中介报价差异很大（例如全球贸易之窗从1.99元/㎡/天到3.4元/㎡/天不等），个别低价房源可能是中介引流或特定条件价。本数据仅供了解市场挂牌动态参考，不能作为定价、招商或交易依据；官方价格请以业主方公布为准，实际成交以合同为准。"
};

// 市场报价数据
// deal: "出租" | "出售"
// unitPriceNum: 统一折算的数值，出租=元/㎡/月，出售=元/㎡（用于排序）
window.WORKBENCH_LISTINGS = [
  // ============ 出租 ============
  { id: "R001", building: "海南大厦", address: "国兴大道5号", deal: "出租", area: "749", unitPrice: "1元/㎡/天（约30元/㎡/月）", unitPriceNum: 30, total: "约2.25万元/月", decoration: "精装修·带家具", source: "58同城", date: "2026-12-14", url: "https://haikou.58.com/zhaozu/83590520599261x.shtml", note: "50层高，车位充足，可分割" },
  { id: "R002", building: "海南大厦", address: "国兴大道5号", deal: "出租", area: "整层500~2700", unitPrice: "约30~60元/㎡/月", unitPriceNum: 45, total: "约16.2万元/月(整层)", decoration: "豪华装修·带家具", source: "58同城", date: "2026-12-14", url: "https://haikou.58.com/zhaozu/83590520599261x.shtml", note: "可分租，24H空调" },
  { id: "R003", building: "海南大厦", address: "国兴大道5号", deal: "出租", area: "617", unitPrice: "约30元/㎡/月", unitPriceNum: 30, total: "1.85万元/月", decoration: "精装·8+1格局", source: "58同城", date: "2026-12-14", url: "https://haikou.58.com/zhaozu/83590520599261x.shtml", note: "全套家具" },
  { id: "R004", building: "海南大厦", address: "国兴大道5号", deal: "出租", area: "800", unitPrice: "约50元/㎡/月", unitPriceNum: 50, total: "4.03万元/月", decoration: "豪华装修·拎包", source: "58同城", date: "2026-12-14", url: "https://haikou.58.com/zhaozu/83590520599261x.shtml", note: "高层视野" },
  { id: "R005", building: "海南大厦", address: "国兴大道5号", deal: "出租", area: "640", unitPrice: "约30元/㎡/月", unitPriceNum: 30, total: "1.92万元/月", decoration: "精装·带家具", source: "58同城", date: "2026-12-14", url: "https://haikou.58.com/zhaozu/83590520599261x.shtml", note: "特价" },
  { id: "R006", building: "海南大厦", address: "国兴大道5号", deal: "出租", area: "330", unitPrice: "约30元/㎡/月", unitPriceNum: 30, total: "9900元/月", decoration: "精装·5隔间", source: "58同城", date: "2026-12-14", url: "https://haikou.58.com/zhaozu/83590520599261x.shtml", note: "日月广场旁，拎包办公" },
  { id: "R007", building: "海南大厦", address: "国兴大道5号", deal: "出租", area: "138", unitPrice: "约30元/㎡/月", unitPriceNum: 30, total: "4140元/月", decoration: "精装·带家具", source: "58同城", date: "2026-12-14", url: "https://haikou.58.com/zhaozu/83590520599261x.shtml", note: "业主直租" },
  { id: "R008", building: "互联网金融大厦", address: "国兴大道3号", deal: "出租", area: "300", unitPrice: "1.11元/㎡/天（约33元/㎡/月）", unitPriceNum: 33, total: "1万元/月", decoration: "豪华装修·全套家具", source: "58同城", date: "2026-12-12", url: "https://haikou.58.com/zhaozu/83236864490587x.shtml", note: "日月广场对面" },
  { id: "R009", building: "互联网金融大厦", address: "国兴大道3号", deal: "出租", area: "398", unitPrice: "约30元/㎡/月", unitPriceNum: 30, total: "1.19万元/月", decoration: "精装·全套家具", source: "58同城", date: "2026-12-12", url: "https://haikou.58.com/zhaozu/83236864490587x.shtml", note: "可分割，领包入住" },
  { id: "R010", building: "互联网金融大厦", address: "国兴大道3号", deal: "出租", area: "200", unitPrice: "约27.5元/㎡/月", unitPriceNum: 27.5, total: "5500元/月", decoration: "精装", source: "58同城", date: "2026-12-12", url: "https://haikou.58.com/zhaozu/83236864490587x.shtml", note: "特价" },
  { id: "R011", building: "海口雅居乐中心", address: "国兴大道（国兴CBD）", deal: "出租", area: "179", unitPrice: "1.5元/㎡/天（约45元/㎡/月）", unitPriceNum: 45, total: "8055元/月", decoration: "精装修·带家具", source: "安居客", date: "2026-10-07", url: "https://m.anjuke.com/hai/xzl/zu/6734249247/", note: "甲级，租金含发票，可分割" },
  { id: "R012", building: "海口雅居乐中心", address: "国兴大道（国兴CBD）", deal: "出租", area: "120", unitPrice: "1.3元/㎡/天（约39元/㎡/月）", unitPriceNum: 39, total: "4680元/月", decoration: "精装修", source: "58同城", date: "2026-12", url: "https://haikou.58.com/zhaozu/56056696280203x.shtml", note: "70~2000㎡可选" },
  { id: "R013", building: "国瑞大厦", address: "五指山南路6号（国兴CBD）", deal: "出租", area: "306.79", unitPrice: "1元/㎡/天（约30元/㎡/月）", unitPriceNum: 30, total: "9203.7元/月", decoration: "精装修·带家具", source: "安居客", date: "2026-07-06", url: "https://m.anjuke.com/hai/xzl/zu/7396626871/", note: "39层甲级，物业费17元/㎡/月" },
  { id: "R014", building: "国瑞大厦", address: "国兴CBD", deal: "出租", area: "334", unitPrice: "1.5元/㎡/天（约45元/㎡/月）", unitPriceNum: 45, total: "面议", decoration: "精装修·带家具", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/", note: "三面采光" },
  { id: "R015", building: "国瑞大厦", address: "国兴CBD", deal: "出租", area: "179", unitPrice: "0.96元/㎡/天（约29元/㎡/月）", unitPriceNum: 29, total: "面议", decoration: "精装修", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/", note: "免租1个月" },
  { id: "R016", building: "全球贸易之窗", address: "国兴大道（近大英山东二路）", deal: "出租", area: "107~600（多套）", unitPrice: "2.67~3.4元/㎡/天（约80~102元/㎡/月）", unitPriceNum: 91, total: "如600㎡约5.4万/月", decoration: "精装/豪装·5A甲级", source: "58同城", date: "2026-11-30", url: "https://haikou.58.com/zhaozu/85547496071517x.shtml", note: "【已核实修正】原记1.99元/㎡/天系误读：实为某房源月租1.99万元(150~331㎡)，非单价。真实挂牌：107㎡3.4元、291㎡2.67元、600㎡3元/㎡/天。业主官方报价以产权方为准。" },
  { id: "R022", building: "全球贸易之窗", address: "国兴大道（近大英山东二路）", deal: "出租", area: "4000（整层，可分割）", unitPrice: "约2元/㎡/天（约60元/㎡/月，中介挂牌）", unitPriceNum: 60, total: "24万/月", decoration: "精装修", source: "安居客", date: "2026-05-15", url: "https://m.anjuke.com/hai/xzl/zu/7420267685/", note: "【已核实】中介挂出4000㎡整层房源标称60元/㎡/月；同页面中介汇总却称'全球贸易1866㎡租金100-130元/㎡'，自相矛盾，仅供挂牌动态参考，非官方价。" },
  { id: "R017", building: "盈隆广场", address: "国兴大道", deal: "出租", area: "155", unitPrice: "1.05元/㎡/天（约31.5元/㎡/月）", unitPriceNum: 31.5, total: "面议", decoration: "精装·定制隔断", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/", note: "24H空调" },
  { id: "R018", building: "盈隆广场", address: "国兴大道（富力）", deal: "出租", area: "56", unitPrice: "1.07元/㎡/天（约32元/㎡/月）", unitPriceNum: 32, total: "面议", decoration: "精装·独立产证", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/", note: "可注册" },
  { id: "R019", building: "海阔天空国瑞城", address: "国兴大道", deal: "出租", area: "188", unitPrice: "1元/㎡/天（约30元/㎡/月）", unitPriceNum: 30, total: "面议", decoration: "豪华全新装修·全套家具", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/", note: "免租1个月，户型方正" },
  { id: "R020", building: "新海航大厦", address: "国兴", deal: "出租", area: "160", unitPrice: "1.8元/㎡/天（约54元/㎡/月）", unitPriceNum: 54, total: "面议", decoration: "全新装修·含税", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/", note: "配全新办公家具" },
  { id: "R021", building: "海航豪庭南苑(办公)", address: "国兴", deal: "出租", area: "72", unitPrice: "1.3元/㎡/天（约39元/㎡/月）", unitPriceNum: 39, total: "2500元起/月", decoration: "精装修", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/", note: "可住可办公，一房一厅" },

  // ===== 中交国际中心（出租，2026-12-18 核实新增）=====
  { id: "R023", building: "中交国际中心", address: "国兴大道（国兴CBD地标）", deal: "出租", area: "437", unitPrice: "3.5元/㎡/天（约105元/㎡/月）", unitPriceNum: 105, total: "面议", decoration: "精装修·现房", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/zujin132/", note: "央企地标甲级写字楼，精装现房随时入驻，可注册" },
  { id: "R024", building: "中交国际中心", address: "国兴大道（国兴CBD地标）", deal: "出租", area: "245", unitPrice: "3.67元/㎡/天（约110元/㎡/月）", unitPriceNum: 110, total: "面议", decoration: "简装·可注册", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/zujin132/", note: "豪华装修，带共享会议室/接待会所/员工食堂，免租1个月" },
  { id: "R025", building: "中交国际中心", address: "国兴大道（国兴CBD地标）", deal: "出租", area: "235~435（可分割）", unitPrice: "3.67元/㎡/天（约110元/㎡/月）", unitPriceNum: 110, total: "面议", decoration: "精装修·可注册", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/zujin132/", note: "配接待室/会所，正对电梯口，免租1个月" },
  { id: "R026", building: "中交国际中心", address: "国兴大道（国兴CBD地标）", deal: "出租", area: "1000", unitPrice: "2元/㎡/天（约60元/㎡/月）", unitPriceNum: 60, total: "6万元/月", decoration: "豪华装修·电梯口", source: "安居客", date: "2026-06-05", url: "https://m.anjuke.com/hai/xzl/zu/7193615882/", note: "大企总部，140~2000平可选，使用率90%；房源描述中另有300㎡报60元/㎡/月" },
  { id: "R027", building: "中交国际中心", address: "国兴大道（国兴CBD地标）", deal: "出租", area: "1100", unitPrice: "1.83元/㎡/天（约55元/㎡/月）", unitPriceNum: 55, total: "6.05万元/月", decoration: "精装修·可定制", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/7458121538/", note: "可租可售，格局方正采光通透；房源描述称租金80元/㎡/月、另有150元/㎡报价，中介报价差异大" },
  { id: "R028", building: "中交国际中心", address: "国兴大道（国兴CBD地标）", deal: "出租", area: "500", unitPrice: "1.5元/㎡/天（约45元/㎡/月）", unitPriceNum: 45, total: "2.25万元/月", decoration: "豪华装修·高区", source: "安居客", date: "2026-05-19", url: "https://m.anjuke.com/hai/xzl/zu/7400124477/", note: "高区电梯口，25元/㎡/月物业费；挂牌45元/㎡/月" },

  // ============ 出售 ============
  { id: "S001", building: "中交国际中心", address: "国兴大道（国兴地标）", deal: "出售", area: "204", unitPrice: "1.9万元/㎡", unitPriceNum: 19000, total: "387万元", decoration: "毛坯·产权可分割", source: "安居客", date: "2026-08-30", url: "https://m.anjuke.com/hai/xzl/shou/7405072317/", note: "甲级5A，44层，带租约，使用率80%" },
  { id: "S002", building: "海南大厦", address: "国兴大道5号", deal: "出售", area: "整层2700", unitPrice: "2.3~2.5万元/㎡", unitPriceNum: 24000, total: "面议", decoration: "—", source: "58同城", date: "2026", url: "https://m.58.com/haikou/zhaozu/54562716700954x.shtml", note: "整层可售，国兴CBD" },
  { id: "S003", building: "全球贸易之窗", address: "国兴CBD", deal: "出售", area: "整层2000", unitPrice: "约2.5万元/㎡", unitPriceNum: 25000, total: "面议", decoration: "—", source: "58同城", date: "2026", url: "https://m.58.com/haikou/zhaozu/54562716700954x.shtml", note: "整层可售" },
  { id: "S004", building: "国瑞大厦", address: "国兴CBD", deal: "出售", area: "整层2100", unitPrice: "1.9~2.4万元/㎡", unitPriceNum: 21500, total: "面议", decoration: "—", source: "58同城", date: "2026", url: "https://m.58.com/haikou/zhaozu/54562716700954x.shtml", note: "整层可售" },
  { id: "S005", building: "国瑞城", address: "国兴CBD", deal: "出售", area: "整层1000~1060", unitPrice: "1.7~2.0万元/㎡", unitPriceNum: 18500, total: "面议", decoration: "—", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/7181394382/", note: "整层可售" },
  { id: "S006", building: "富力首府", address: "国兴CBD", deal: "出售", area: "整层1400", unitPrice: "约2.1万元/㎡", unitPriceNum: 21000, total: "面议", decoration: "—", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/7181394382/", note: "整层可售" }
];
