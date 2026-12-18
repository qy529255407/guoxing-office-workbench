/**
 * 国兴大道写字楼市场监测工作台 — 市场报价数据文件
 * ------------------------------------------------------------------
 * 本文件由「每日自动更新」任务刷新，也可手动维护。
 * 数据来源：安居客、58同城等公开网络挂牌信息（中介经纪人/业主发布）。
 *
 * 【2026-12-18 第三次核实·重要修正】
 * 用户（业主方）质疑海南大厦、互联网金融大厦租金过低，经重新逐条核实，
 * 发现此前数据存在系统性口径错误：中介挂牌标题的"X元/㎡/天"多为引流
 * 低价（折合约30元/㎡/月），而同一房源描述及整层汇总报价明显更高
 * （具体房源40~60元/㎡/月，整层汇总60~130元/㎡/月）。
 * 本次已改为按【总价÷面积】反推月单价逐条校准（最不易误读的口径），
 * 并在每条备注中同时保留"挂牌标题价""房源描述价""整层汇总价"三种口径，
 * 便于交叉比对。
 *
 * 重要提示：以下均为【中介挂牌报价】，并非业主方官方报价。挂牌价受楼层、
 * 装修、面积、免租期、是否含税/物业费等因素影响，同一楼盘差异可达数倍。
 * 本数据仅供了解市场挂牌动态参考，不能作为定价、招商或交易依据。
 * 官方价格请以业主方公布为准，实际成交以合同为准。
 */

// 数据批次信息
window.WORKBENCH_META = {
  version: "2026.12.18-4",
  lastUpdated: "2026-12-18",
  area: "海口市美兰区国兴大道及周边（国兴CBD / 大英山CBD）",
  sources: ["安居客", "58同城"],
  disclaimer: "【2026-12-18 已重新核实校准】此前误将中介挂牌标题价（X元/㎡/天，约30元/㎡/月）当作市场价，导致海南大厦等5A甲级写字楼租金被低估。本次已按【总价÷面积】逐条反推校准：国兴CBD具体房源挂牌多在30~60元/㎡/月，中介整层汇总报价约60~130元/㎡/月（海南大厦整层约90元/㎡、互联网金融大厦70~120元/㎡、全球贸易之窗100~130元/㎡）。所有价格均为【中介挂牌报价，非业主官方价】，差异大、仅供参考；实际租金以楼层、装修、面积、免租期及正式合同为准，官方价请以业主方公布为准。"
};

// 市场报价数据
// deal: "出租" | "出售"
// unitPriceNum: 统一折算的数值，出租=元/㎡/月（按总价÷面积反推），出售=元/㎡（用于排序）
window.WORKBENCH_LISTINGS = [
  // ============ 出租：海南大厦（5A甲级，国兴大道5号，50层）============
  { id: "R001", building: "海南大厦", address: "国兴大道5号", deal: "出租", area: "650", unitPrice: "约39元/㎡/月（挂牌1.3元/㎡/天）", unitPriceNum: 39, total: "2.54万元/月", decoration: "精装修·带家具·可分割", source: "安居客", date: "2026-07-24", url: "https://m.anjuke.com/hai/xzl/zu/7376825898/", note: "【已核实校准】月租2.54万÷650㎡≈39元/㎡/月；挂牌标题1.3元/㎡/天(约39元)，房源描述另称'60元/平/月'，两种口径并存。低区，共50层，物业费18元/㎡/月。" },
  { id: "R002", building: "海南大厦", address: "国兴大道5号", deal: "出租", area: "430", unitPrice: "约44元/㎡/月（挂牌1.46元/㎡/天）", unitPriceNum: 44, total: "1.89万元/月", decoration: "精装修·带办公家具", source: "安居客", date: "2026-05-29", url: "https://m.anjuke.com/hai/xzl/zu/7352085553/", note: "【已核实校准】月租1.89万÷430㎡≈44元/㎡/月；房源描述称'出租价格60元/㎡'，中介汇总整层口径90元/㎡左右。租金含发票，物业费18元/㎡/月。" },
  { id: "R003", building: "海南大厦", address: "国兴大道5号", deal: "出租", area: "670", unitPrice: "约40元/㎡/月（挂牌1.34元/㎡/天）", unitPriceNum: 40, total: "2.69万元/月", decoration: "豪华装修·带家具", source: "安居客", date: "2026-06-30", url: "https://m.anjuke.com/hai/xzl/zu/7352161368/", note: "【已核实校准】月租2.69万÷670㎡≈40元/㎡/月；高区，租金含发票，免租1个月。" },
  { id: "R004", building: "海南大厦", address: "国兴大道5号", deal: "出租", area: "668", unitPrice: "约60元/㎡/月（挂牌2元/㎡/天）", unitPriceNum: 60, total: "4.01万元/月", decoration: "精装修·带家具", source: "安居客", date: "2026-08-06", url: "https://m.anjuke.com/hai/xzl/zu/7377879983/", note: "【已核实校准】月租4.01万÷668㎡≈60元/㎡/月；房源描述另写'700㎡、11.55万元/月'(≈165元/㎡)，与平台标价严重不符，中介报价差异极大，需实地核验。" },
  { id: "R005", building: "海南大厦", address: "国兴大道5号", deal: "出租", area: "192", unitPrice: "约50元/㎡/月（挂牌1.68元/㎡/天）", unitPriceNum: 50, total: "9676.8元/月", decoration: "精装修·格局方正", source: "58同城", date: "2026-11-30", url: "https://haikou.58.com/zhaozu/88373886889947x.shtml", note: "【已核实校准】月租9676.8÷192㎡≈50元/㎡/月。该中介汇总报价：海南大厦整层2700㎡租金90元/㎡左右、售价2.6万/㎡；国瑞大厦整层90元/㎡；全球贸易之窗整层100-130元/㎡。" },
  { id: "R006", building: "海南大厦", address: "国兴大道5号", deal: "出租", area: "634", unitPrice: "约40元/㎡/月（挂牌1.33元/㎡/天）", unitPriceNum: 40, total: "2.54万元/月", decoration: "精装修·带家具", source: "58同城", date: "2026-10-26", url: "https://haikou.58.com/zhaozu/88533929815261x.shtml", note: "【已核实校准】月租2.54万÷634㎡≈40元/㎡/月；房源描述'40元/㎡/月，物业费18元/㎡/月'。中区，国企聚集。" },
  { id: "R007", building: "海南大厦", address: "国兴大道5号", deal: "出租", area: "308", unitPrice: "约30元/㎡/月（挂牌1元/㎡/天）", unitPriceNum: 30, total: "9240元/月", decoration: "豪华装修·带家具", source: "58同城", date: "2026-09-14", url: "https://m.58.com/haikou/zhaozu/87073253330906x.shtml", note: "【已核实校准】月租9240÷308㎡=30元/㎡/月；房源描述另称'55元/平/月'。此为挂牌较低价房源（可能引流或特定条件），不代表整层水平。" },

  // ============ 出租：互联网金融大厦（国兴大道3号，甲级，36层）============
  { id: "R008", building: "互联网金融大厦", address: "国兴大道3号", deal: "出租", area: "189", unitPrice: "约59元/㎡/月（挂牌1.97元/㎡/天）", unitPriceNum: 59, total: "1.12万元/月", decoration: "精装修·带家具", source: "安居客", date: "2026-07-01", url: "https://m.anjuke.com/hai/xzl/zu/7474408325/", note: "【已核实校准】月租1.12万÷189㎡≈59元/㎡/月；房源描述'59元/㎡/月，物业费16元/㎡/月'。低区，共39层。" },
  { id: "R009", building: "互联网金融大厦", address: "国兴大道3号", deal: "出租", area: "450", unitPrice: "约45元/㎡/月（挂牌1.5元/㎡/天）", unitPriceNum: 45, total: "2.03万元/月", decoration: "精装修·可分割", source: "安居客", date: "2026-08-03", url: "https://m.anjuke.com/hai/xzl/zu/7301384412/", note: "【已核实校准】月租2.03万÷450㎡≈45元/㎡/月；房源描述'45元/㎡/月，物业费16元/㎡/月'。高区。" },
  { id: "R010", building: "互联网金融大厦", address: "国兴大道3号", deal: "出租", area: "438", unitPrice: "约30元/㎡/月（挂牌1元/㎡/天）", unitPriceNum: 30, total: "1.31万元/月", decoration: "豪华装修·带家具", source: "安居客", date: "2026-09-28", url: "https://m.anjuke.com/hai/xzl/zu/7181394382/", note: "【已核实校准】月租1.31万÷438㎡≈30元/㎡/月；房源描述'30元/㎡/月'。标题标'急租'，属低价房源，不代表整层水平。" },
  { id: "R011", building: "互联网金融大厦", address: "国兴大道3号", deal: "出租", area: "308", unitPrice: "约60元/㎡/月（挂牌2元/㎡/天）", unitPriceNum: 60, total: "1.85万元/月", decoration: "精装修·带家具", source: "58同城", date: "2026-12-09", url: "https://haikou.58.com/zhaozu/54565515096965x.shtml", note: "【已核实校准】月租1.85万÷308㎡≈60元/㎡/月；房源描述另称'90元/㎡/月'，两种口径差异大。高区，物业费17元/㎡/月。" },
  { id: "R012", building: "互联网金融大厦", address: "国兴大道3号", deal: "出租", area: "316", unitPrice: "约29元/㎡/月（挂牌0.96元/㎡/天）", unitPriceNum: 29, total: "9100.8元/月", decoration: "精装修·带家具", source: "58同城", date: "2026-12-09", url: "https://haikou.58.com/zhaozu/88637818313821x.shtml", note: "【已核实校准】月租9100.8÷316㎡≈29元/㎡/月；房源描述另称'40元/㎡'。该中介汇总：大厦整层2000㎡租金60-100元/㎡、海南大厦整层60-100元/㎡、国瑞大厦60-100元/㎡。" },
  { id: "R013", building: "互联网金融大厦", address: "国兴大道3号", deal: "出租", area: "625", unitPrice: "约50元/㎡/月（挂牌1.67元/㎡/天）", unitPriceNum: 50, total: "3.13万元/月", decoration: "精装修·带家具", source: "58同城", date: "2026-11-04", url: "https://haikou.58.com/zhaozu/54565552332478x.shtml", note: "【已核实校准】月租3.13万÷625㎡≈50元/㎡/月。该中介汇总：大厦整层2000㎡租金70-120元/㎡、海南大厦80-130元/㎡、全球贸易之窗100-130元/㎡、国瑞大厦70-120元/㎡。" },
  { id: "R014", building: "互联网金融大厦", address: "国兴大道3号", deal: "出租", area: "440", unitPrice: "约45元/㎡/月（挂牌1.5元/㎡/天）", unitPriceNum: 45, total: "1.98万元/月", decoration: "豪华装修·带家具", source: "58同城", date: "2026-11-18", url: "https://haikou.58.com/zhaozu/88569855668701x.shtml", note: "【已核实校准】月租1.98万÷440㎡=45元/㎡/月；房源描述'45元/㎡'。该中介汇总：海南大厦整层40元/㎡左右、大厦50元/㎡左右（与另一中介口径差异极大，需实地核验）。" },

  // ============ 出租：国瑞大厦（甲级，39层，五指山南路6号）============
  { id: "R015", building: "国瑞大厦", address: "五指山南路6号（国兴CBD）", deal: "出租", area: "300", unitPrice: "约41元/㎡/月（挂牌1.38元/㎡/天）", unitPriceNum: 41, total: "1.24万元/月", decoration: "精装修·带家具", source: "安居客", date: "2026-08-20", url: "https://m.anjuke.com/hai/xzl/zu/6896600250/", note: "【已核实校准】月租1.24万÷300㎡≈41元/㎡/月；房源描述'55元/㎡/月，物业费17元/㎡/月'。朝南向国兴大道，物业费17元/㎡/月。" },
  { id: "R016", building: "国瑞大厦", address: "五指山南路6号（国兴CBD）", deal: "出租", area: "313", unitPrice: "约46元/㎡/月（挂牌1.53元/㎡/天）", unitPriceNum: 46, total: "1.44万元/月", decoration: "精装修·带家具", source: "安居客", date: "2026-09-07", url: "https://m.anjuke.com/hai/xzl/zu/7303298795/", note: "【已核实校准】月租1.44万÷313㎡≈46元/㎡/月；房源描述'46元/㎡/月，物业费17元/㎡/月'。中区，共39层。" },
  { id: "R017", building: "国瑞大厦", address: "大英山东三街（国兴CBD）", deal: "出租", area: "250", unitPrice: "约45元/㎡/月（挂牌1.5元/㎡/天）", unitPriceNum: 45, total: "1.13万元/月", decoration: "精装修·带全套家私", source: "58同城", date: "2026-11-24", url: "https://haikou.58.com/zhaozu/88424850265948x.shtml", note: "【已核实校准】月租1.13万÷250㎡≈45元/㎡/月。该中介汇总（起租价口径）：海南大厦60元/㎡起、国瑞大厦50元/㎡起、全球贸易之窗60元/㎡起、中交国际中心100元/㎡起。" },

  // ============ 出租：海口雅居乐中心（国兴CBD甲级）============
  { id: "R018", building: "海口雅居乐中心", address: "国兴大道（国兴CBD）", deal: "出租", area: "251", unitPrice: "约48元/㎡/月（挂牌1.6元/㎡/天）", unitPriceNum: 48, total: "1.2万元/月", decoration: "豪华装修·带家具", source: "安居客", date: "2026-08-08", url: "https://m.anjuke.com/hai/xzl/zu/7408774749/", note: "【已核实校准】月租1.2万÷251㎡≈48元/㎡/月。该中介汇总：海南大厦整层40~110元/㎡、全球贸易之窗90~110元/㎡、国瑞大厦40~80元/㎡、雅居乐中心70元/㎡起。" },
  { id: "R019", building: "海口雅居乐中心", address: "国兴大道（国兴CBD）", deal: "出租", area: "101", unitPrice: "约48元/㎡/月（挂牌1.58元/㎡/天）", unitPriceNum: 48, total: "4800元/月", decoration: "精装修·带家具", source: "安居客", date: "2026-07-22", url: "https://m.anjuke.com/hai/xzl/zu/7386067774/", note: "【已核实校准】月租4800÷101㎡≈48元/㎡/月；物业费17.92元/㎡/月。中区，可分割。" },
  { id: "R020", building: "海口雅居乐中心", address: "国兴大道（国兴CBD）", deal: "出租", area: "251", unitPrice: "约80元/㎡/月（中介描述价）", unitPriceNum: 80, total: "面议", decoration: "精装修·带家具", source: "58同城", date: "2026", url: "https://m.58.com/haikou/zhaozu/82959296647517x.shtml", note: "【已核实】房源描述'80元/㎡/月'，平台未标总价，属中介描述口径（高于其具体房源挂牌折算价48元/㎡/月），仅供参考。" },

  // ============ 出租：全球贸易之窗（5A甲级，用户所在业主方，重点核实）============
  { id: "R021", building: "全球贸易之窗", address: "国兴大道（近大英山东二路）", deal: "出租", area: "107~600（多套）", unitPrice: "2.67~3.4元/㎡/天（约80~102元/㎡/月）", unitPriceNum: 91, total: "如600㎡约5.4万/月", decoration: "精装/豪装·5A甲级", source: "58同城", date: "2026-11-30", url: "https://haikou.58.com/zhaozu/85547496071517x.shtml", note: "【已核实修正】原记'1.99元/㎡/天'系误读：实为某房源月租1.99万元(150~331㎡)，非单价。真实挂牌：107㎡3.4元、291㎡2.67元、600㎡3元/㎡/天。中介汇总整层1866㎡报100-130元/㎡。业主官方报价以产权方为准。" },
  { id: "R022", building: "全球贸易之窗", address: "国兴大道（近大英山东二路）", deal: "出租", area: "4000（整层，可分割）", unitPrice: "约60元/㎡/月（挂牌2元/㎡/天）", unitPriceNum: 60, total: "24万元/月", decoration: "精装修", source: "安居客", date: "2026-05-15", url: "https://m.anjuke.com/hai/xzl/zu/7420267685/", note: "【已核实】月租24万÷4000㎡=60元/㎡/月；同页面中介汇总却称'全球贸易1866㎡租金100-130元/㎡'，自相矛盾，大面积整租价通常较低。仅供挂牌动态参考，非官方价。" },

  // ============ 出租：盈隆广场（大英山东四路）============
  { id: "R023", building: "盈隆广场", address: "大英山东四路", deal: "出租", area: "155", unitPrice: "约31.5元/㎡/月（挂牌1.05元/㎡/天）", unitPriceNum: 31.5, total: "面议", decoration: "精装·定制隔断", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/", note: "24H空调，小面积房源，挂牌价相对较低。" },
  { id: "R024", building: "盈隆广场", address: "大英山东四路", deal: "出租", area: "56", unitPrice: "约32元/㎡/月（挂牌1.07元/㎡/天）", unitPriceNum: 32, total: "面议", decoration: "精装·独立产证", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/", note: "可注册，小面积独立产权房源。" },
  { id: "R025", building: "盈隆广场", address: "大英山东四路", deal: "出租", area: "128", unitPrice: "约39元/㎡/月（挂牌1.3元/㎡/天）", unitPriceNum: 39, total: "4992元/月", decoration: "精装修·带家具", source: "58同城", date: "2026-11-06", url: "https://haikou.58.com/zhaozu/86977085314653x.shtml", note: "【已核实】月租4992÷128㎡=39元/㎡/月；业主/物业直租，物业费10元/㎡。全新楼盘，LOW-E玻璃幕墙。" },

  // ============ 出租：海阔天空国瑞城（甲级39层）============
  { id: "R026", building: "海阔天空国瑞城", address: "国兴大道（国兴CBD）", deal: "出租", area: "334", unitPrice: "约50元/㎡/月（挂牌1.67元/㎡/天）", unitPriceNum: 50, total: "1.67万元/月", decoration: "精装修·带全套家具", source: "安居客", date: "2026-07-20", url: "https://m.anjuke.com/hai/xzl/zu/7451248545/", note: "【已核实校准】月租1.67万÷334㎡≈50元/㎡/月；房源描述'50元/㎡/月，物业费12元/㎡/月'。此前记30元/㎡/月系取低价挂牌，已修正。" },

  // ============ 出租：新海航大厦（5A甲级，鲁班奖，国兴大道7号）============
  { id: "R027", building: "新海航大厦", address: "国兴大道7号", deal: "出租", area: "1300", unitPrice: "约45元/㎡/月（挂牌1.5元/㎡/天）", unitPriceNum: 45, total: "5.85万元/月", decoration: "精装修·带家具", source: "安居客", date: "2026-08-26", url: "https://m.anjuke.com/hai/xzl/zu/6365206300/", note: "【已核实校准】月租5.85万÷1300㎡=45元/㎡/月；房源描述另称'95元/㎡/月'，同页面中区1360㎡标2.5元/㎡/天(75元/㎡)，口径差异大，需实地核验。" },
  { id: "R028", building: "新海航大厦", address: "国兴大道7号", deal: "出租", area: "1360", unitPrice: "约75元/㎡/月（挂牌2.5元/㎡/天）", unitPriceNum: 75, total: "10.2万元/月", decoration: "精装修·可定制", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/7302200662/", note: "【已核实】月租10.2万÷1360㎡=75元/㎡/月；房源描述'75元/㎡含家具、税、物业费、中央空调费'，整层2110-2874㎡报60元/㎡(含税)。5A甲级，鲁班奖地标。" },
  { id: "R029", building: "新海航大厦", address: "国兴大道7号", deal: "出租", area: "148", unitPrice: "约51元/㎡/月（挂牌1.7元/㎡/天）", unitPriceNum: 51, total: "7548元/月", decoration: "精装修·带家具", source: "安居客", date: "2026-06-04", url: "https://m.anjuke.com/hai/xzl/zu/7386697891/", note: "【已核实校准】月租7548÷148㎡≈51元/㎡/月；房源描述'1.5元/㎡/天可议，物业费17元/㎡/月'。低中区。" },
  { id: "R030", building: "新海航大厦", address: "国兴大道7号", deal: "出租", area: "210", unitPrice: "约45元/㎡/月（挂牌1.5元/㎡/天）", unitPriceNum: 45, total: "9450元/月", decoration: "精装修·带家具", source: "58同城", date: "2026-12-03", url: "https://haikou.58.com/zhaozu/88373687039836x.shtml", note: "【已核实校准】月租9450÷210㎡=45元/㎡/月；5A甲级，可整层/半层出租，物业费18元/㎡/月（含空调）。" },

  // ============ 出租：海航豪庭南苑（商住办公）============
  { id: "R031", building: "海航豪庭南苑(办公)", address: "国兴", deal: "出租", area: "72", unitPrice: "约35元/㎡/月（挂牌1.3元/㎡/天）", unitPriceNum: 35, total: "2500元起/月", decoration: "精装修", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/", note: "可住可办公，一房一厅，非纯写字楼。" },

  // ============ 出租：中交国际中心（央企地标甲级，44层，2026-12-18核实）============
  { id: "R032", building: "中交国际中心", address: "国兴大道（国兴CBD地标）", deal: "出租", area: "437", unitPrice: "3.5元/㎡/天（约105元/㎡/月）", unitPriceNum: 105, total: "面议", decoration: "精装修·现房", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/zujin132/", note: "央企地标甲级写字楼，精装现房随时入驻，可注册。中介汇总整层2240㎡租金100元/㎡起。" },
  { id: "R033", building: "中交国际中心", address: "国兴大道（国兴CBD地标）", deal: "出租", area: "245", unitPrice: "3.67元/㎡/天（约110元/㎡/月）", unitPriceNum: 110, total: "面议", decoration: "简装·可注册", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/zujin132/", note: "带共享会议室/接待会所/员工食堂，免租1个月。" },
  { id: "R034", building: "中交国际中心", address: "国兴大道（国兴CBD地标）", deal: "出租", area: "235~435（可分割）", unitPrice: "3.67元/㎡/天（约110元/㎡/月）", unitPriceNum: 110, total: "面议", decoration: "精装修·可注册", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/zujin132/", note: "配接待室/会所，正对电梯口，免租1个月。" },
  { id: "R035", building: "中交国际中心", address: "国兴大道（国兴CBD地标）", deal: "出租", area: "1000", unitPrice: "2元/㎡/天（约60元/㎡/月）", unitPriceNum: 60, total: "6万元/月", decoration: "豪华装修·电梯口", source: "安居客", date: "2026-06-05", url: "https://m.anjuke.com/hai/xzl/zu/7193615882/", note: "【已核实】月租6万÷1000㎡=60元/㎡/月；大企总部，140~2000㎡可选，使用率90%。" },
  { id: "R036", building: "中交国际中心", address: "国兴大道（国兴CBD地标）", deal: "出租", area: "1100", unitPrice: "1.83元/㎡/天（约55元/㎡/月）", unitPriceNum: 55, total: "6.05万元/月", decoration: "精装修·可定制", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/7458121538/", note: "【已核实】月租6.05万÷1100㎡=55元/㎡/月；可租可售，格局方正。房源描述称80元/㎡、另有150元/㎡报价，中介报价差异大。" },
  { id: "R037", building: "中交国际中心", address: "国兴大道（国兴CBD地标）", deal: "出租", area: "500", unitPrice: "1.5元/㎡/天（约45元/㎡/月）", unitPriceNum: 45, total: "2.25万元/月", decoration: "豪华装修·高区", source: "安居客", date: "2026-05-19", url: "https://m.anjuke.com/hai/xzl/zu/7400124477/", note: "【已核实】月租2.25万÷500㎡=45元/㎡/月；高区电梯口，物业费25元/㎡/月。大面积挂牌价较低。" },

  // ============ 出售（同步核对中介汇总售价口径）============
  { id: "S001", building: "中交国际中心", address: "国兴大道（国兴地标）", deal: "出售", area: "204", unitPrice: "1.9万元/㎡", unitPriceNum: 19000, total: "387万元", decoration: "毛坯·产权可分割", source: "安居客", date: "2026-08-30", url: "https://m.anjuke.com/hai/xzl/shou/7405072317/", note: "甲级5A，44层，带租约，使用率80%；387万÷204㎡≈1.9万/㎡，自洽。" },
  { id: "S002", building: "海南大厦", address: "国兴大道5号", deal: "出售", area: "整层2700", unitPrice: "约2.5~2.6万元/㎡", unitPriceNum: 25500, total: "面议", decoration: "—", source: "58同城", date: "2026", url: "https://haikou.58.com/zhaozu/88373886889947x.shtml", note: "【已核实校准】多家中介汇总售价：海南大厦2.5~2.6万/㎡（此前记2.3~2.5万，已上调至核实口径）。" },
  { id: "S003", building: "全球贸易之窗", address: "国兴CBD", deal: "出售", area: "整层1866~2000", unitPrice: "约2.5万元/㎡", unitPriceNum: 25000, total: "面议", decoration: "—", source: "58同城", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/7420267685/", note: "中介汇总售价25000元/㎡，整层可分割。" },
  { id: "S004", building: "国瑞大厦", address: "国兴CBD", deal: "出售", area: "整层2100", unitPrice: "约2.1~2.4万元/㎡", unitPriceNum: 22500, total: "面议", decoration: "—", source: "58同城", date: "2026", url: "https://haikou.58.com/zhaozu/88373886889947x.shtml", note: "【已核实校准】中介汇总售价2.4万/㎡、21000元/㎡不等，取区间2.1~2.4万/㎡。" },
  { id: "S005", building: "国瑞城", address: "国兴CBD", deal: "出售", area: "整层1000~1060", unitPrice: "约1.9~2.0万元/㎡", unitPriceNum: 19500, total: "面议", decoration: "—", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/7452662172/", note: "【已核实校准】中介汇总售价19000~20000元/㎡。" },
  { id: "S006", building: "富力首府", address: "国兴CBD", deal: "出售", area: "整层1400", unitPrice: "约2.1~2.3万元/㎡", unitPriceNum: 22000, total: "面议", decoration: "—", source: "安居客", date: "2026", url: "https://m.anjuke.com/hai/xzl/zu/7408774749/", note: "【已核实校准】中介汇总售价21000~23000元/㎡。" }
];
