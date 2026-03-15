/** 合作大学城（可扩展多个）；当前版本为「真的好吃大学城」 */
var TOWNS = [
  { id: "zhenhao", name: "真的好吃大学城" }
];

/** 大学城内的学校 */
var SCHOOLS = [
  { id: "east", name: "东区大学" },
  { id: "west", name: "西区学院" },
  { id: "south", name: "南大" },
  { id: "north", name: "北区理工" }
];

var RESTAURANTS = [
  { id: "1", name: "学府小厨", category: "中餐", mapPin: { x: 15, y: 20 }, desc: "家常炒菜、盖浇饭，出餐快价格实惠", address: "大学城东街 12 号", school: "东区大学", perCapita: "25", openTime: "10:00–21:00", tags: ["人气", "学生优惠"], rating: 4.6, image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop", dishes: ["番茄炒蛋盖饭", "鱼香肉丝", "酸辣土豆丝"] },
  { id: "2", name: "西街汉堡屋", category: "西餐", mapPin: { x: 38, y: 18 }, desc: "现做汉堡、薯条，学生套餐超值", address: "西街美食广场 2 楼", school: "西区学院", perCapita: "38", openTime: "11:00–22:00", tags: ["人气"], rating: 4.4, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop", dishes: ["经典牛肉堡", "鸡排堡", "双人套餐"] },
  { id: "3", name: "樱花食堂", category: "日料", mapPin: { x: 62, y: 28 }, desc: "日式定食、拉面，环境安静适合自习后用餐", address: "南门路 88 号", school: "南大", perCapita: "45", openTime: "11:00–21:30", tags: ["学生优惠"], rating: 4.8, image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop", dishes: ["豚骨拉面", "照烧鸡排定食", "寿司拼盘"] },
  { id: "4", name: "甜心甜品站", category: "甜品", mapPin: { x: 85, y: 22 }, desc: "奶茶、华夫饼、松饼，下午茶首选", address: "北区生活广场 1 楼", school: "北区理工", perCapita: "28", openTime: "09:00–21:00", tags: ["学生优惠"], rating: 4.5, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop", dishes: ["珍珠奶茶", "草莓松饼", "芒果班戟"] },
  { id: "5", name: "川味小馆", category: "中餐", mapPin: { x: 22, y: 48 }, desc: "麻辣香锅、酸辣粉，嗜辣同学的最爱", address: "东街与南门路交叉口", school: "东区大学", perCapita: "35", openTime: "10:30–22:00", tags: ["人气", "学生优惠"], rating: 4.7, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop", dishes: ["麻辣香锅", "酸辣粉", "口水鸡"] },
  { id: "6", name: "意式简餐", category: "西餐", mapPin: { x: 68, y: 52 }, desc: "意面、披萨、焗饭，约会聚餐都合适", address: "西街 56 号", school: "西区学院", perCapita: "52", openTime: "11:00–21:30", tags: [], rating: 4.3, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop", dishes: ["番茄肉酱意面", "玛格丽特披萨", "芝士焗饭"] },
  { id: "7", name: "黄焖鸡米饭", category: "中餐", mapPin: { x: 12, y: 55 }, desc: "黄焖鸡、排骨饭，分量足", address: "东街 5 号", school: "东区大学", perCapita: "22", openTime: "10:00–21:30", tags: ["学生优惠"], rating: 4.2, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop", dishes: ["黄焖鸡", "排骨饭"] },
  { id: "8", name: "炸鸡联盟", category: "西餐", mapPin: { x: 45, y: 38 }, desc: "炸鸡、薯条、年糕，夜宵人气王", address: "西街美食广场 1 楼", school: "西区学院", perCapita: "32", openTime: "11:00–23:00", tags: ["人气"], rating: 4.5, image: "https://images.unsplash.com/photo-1569058242567-7de4e5b4b1ac?w=400&h=300&fit=crop", dishes: ["双拼炸鸡", "芝士年糕"] },
  { id: "9", name: "韩式石锅拌饭", category: "韩餐", mapPin: { x: 78, y: 42 }, desc: "石锅拌饭、大酱汤，暖胃又实惠", address: "南门路 66 号", school: "南大", perCapita: "38", openTime: "11:00–21:00", tags: ["学生优惠"], rating: 4.4, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop", dishes: ["牛肉石锅拌饭", "大酱汤"] },
  { id: "10", name: "螺蛳粉先生", category: "中餐", mapPin: { x: 28, y: 72 }, desc: "柳州螺蛳粉、加料丰富", address: "东街南段 20 号", school: "东区大学", perCapita: "26", openTime: "10:30–21:30", tags: ["人气"], rating: 4.6, image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=300&fit=crop", dishes: ["招牌螺蛳粉", "干拌螺蛳粉"] },
  { id: "11", name: "沙县小吃", category: "中餐", mapPin: { x: 18, y: 78 }, desc: "拌面、扁肉、炖罐，经典平价", address: "东街 8 号", school: "东区大学", perCapita: "18", openTime: "07:00–22:00", tags: ["学生优惠"], rating: 4.0, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop", dishes: ["拌面", "扁肉", "炖罐"] },
  { id: "12", name: "兰州拉面", category: "中餐", mapPin: { x: 52, y: 22 }, desc: "牛肉拉面、刀削面，汤浓面劲", address: "南门路 30 号", school: "南大", perCapita: "24", openTime: "09:00–21:00", tags: [], rating: 4.3, image: "https://images.unsplash.com/photo-1569718212165-3a244699bc02?w=400&h=300&fit=crop", dishes: ["牛肉拉面", "刀削面"] },
  { id: "13", name: "茶百道", category: "甜品", mapPin: { x: 72, y: 65 }, desc: "奶茶、果茶，学生党最爱", address: "北区生活广场 2 楼", school: "北区理工", perCapita: "18", openTime: "09:30–22:00", tags: ["人气", "学生优惠"], rating: 4.7, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop", dishes: ["杨枝甘露", "豆乳玉麒麟"] },
  { id: "14", name: "麻辣烫小铺", category: "中餐", mapPin: { x: 35, y: 62 }, desc: "自选麻辣烫，按斤称重", address: "西街 22 号", school: "西区学院", perCapita: "28", openTime: "10:00–22:00", tags: ["学生优惠"], rating: 4.4, image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=300&fit=crop", dishes: ["自选麻辣烫"] },
  { id: "15", name: "烧腊饭", category: "中餐", mapPin: { x: 58, y: 75 }, desc: "叉烧、烧鸭、豉油鸡", address: "南门路 102 号", school: "南大", perCapita: "35", openTime: "11:00–20:30", tags: [], rating: 4.5, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop", dishes: ["叉烧饭", "烧鸭饭"] },
  { id: "16", name: "煎饼果子", category: "小吃", mapPin: { x: 8, y: 35 }, desc: "现摊煎饼、加蛋加肠，早餐首选", address: "东街口", school: "东区大学", perCapita: "12", openTime: "06:30–10:00", tags: ["学生优惠"], rating: 4.6, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop", dishes: ["经典煎饼", "加肠煎饼"] },
  { id: "17", name: "鸡公煲", category: "中餐", mapPin: { x: 42, y: 58 }, desc: "重庆鸡公煲，可加菜涮锅", address: "西街 40 号", school: "西区学院", perCapita: "38", openTime: "11:00–22:00", tags: ["人气"], rating: 4.5, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop", dishes: ["鸡公煲", "排骨煲"] },
  { id: "18", name: "寿司一番", category: "日料", mapPin: { x: 82, y: 55 }, desc: "寿司、刺身、手卷", address: "北区南 15 号", school: "北区理工", perCapita: "48", openTime: "11:00–21:30", tags: [], rating: 4.4, image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop", dishes: ["三文鱼寿司", "鳗鱼手卷"] },
  { id: "19", name: "牛肉面馆", category: "中餐", mapPin: { x: 25, y: 42 }, desc: "红烧牛肉面、牛杂面", address: "东街 18 号", school: "东区大学", perCapita: "28", openTime: "09:00–21:00", tags: ["学生优惠"], rating: 4.3, image: "https://images.unsplash.com/photo-1569718212165-3a244699bc02?w=400&h=300&fit=crop", dishes: ["红烧牛肉面", "牛杂面"] },
  { id: "20", name: "烤冷面", category: "小吃", mapPin: { x: 55, y: 38 }, desc: "东北烤冷面，加蛋加肠", address: "南门路 50 号", school: "南大", perCapita: "14", openTime: "10:00–21:00", tags: ["人气"], rating: 4.5, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop", dishes: ["经典烤冷面"] },
  { id: "21", name: "煲仔饭", category: "中餐", mapPin: { x: 65, y: 68 }, desc: "腊味煲仔饭、排骨煲仔饭", address: "南门路 75 号", school: "南大", perCapita: "32", openTime: "11:00–21:00", tags: [], rating: 4.6, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop", dishes: ["腊味煲仔饭", "排骨煲仔饭"] },
  { id: "22", name: "咖啡小馆", category: "甜品", mapPin: { x: 88, y: 48 }, desc: "手冲咖啡、拿铁、自习好去处", address: "北区生活广场 3 楼", school: "北区理工", perCapita: "35", openTime: "08:00–22:00", tags: ["学生优惠"], rating: 4.5, image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop", dishes: ["拿铁", "手冲"] },
  { id: "23", name: "水饺王", category: "中餐", mapPin: { x: 32, y: 28 }, desc: "手工水饺、煎饺，多种馅料", address: "东街 25 号", school: "东区大学", perCapita: "22", openTime: "10:00–21:30", tags: ["学生优惠"], rating: 4.4, image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=300&fit=crop", dishes: ["白菜猪肉饺", "三鲜饺"] },
  { id: "24", name: "烤鱼工坊", category: "中餐", mapPin: { x: 48, y: 72 }, desc: "万州烤鱼、香辣蒜香", address: "西街 70 号", school: "西区学院", perCapita: "45", openTime: "11:00–23:00", tags: ["人气"], rating: 4.6, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop", dishes: ["香辣烤鱼", "蒜香烤鱼"] },
  { id: "25", name: "轻食沙拉", category: "西餐", mapPin: { x: 75, y: 32 }, desc: "沙拉、三明治、低卡餐", address: "北区南 8 号", school: "北区理工", perCapita: "42", openTime: "10:00–20:30", tags: [], rating: 4.3, image: "https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?w=400&h=300&fit=crop", dishes: ["鸡胸沙拉", "牛油果三明治"] }
];

/** 详情页与地图弹窗用：每家餐厅 2～3 条预设评论，带 school（east/west/south/north），评分按学校差异化 */
var SEED_COMMENTS = {
  "1": [
    { nickname: "干饭人小张", text: "这家给的夯，盖浇饭量足还不贵，下课常来。", rating: 5, school: "east" },
    { nickname: "西区干饭王", text: "番茄炒蛋盖饭还行，阿姨手不抖。", rating: 4, school: "west" },
    { nickname: "南大食堂对比侠", text: "比食堂好吃，但价格略贵。", rating: 3.5, school: "south" }
  ],
  "2": [
    { nickname: "熬夜选手", text: "汉堡现做的，夜宵点一份很顶，薯条脆。", rating: 5, school: "west" },
    { nickname: "东区吃货", text: "学生套餐划算，鸡排堡料足。", rating: 4.5, school: "east" }
  ],
  "3": [
    { nickname: "自习狗", text: "拉面汤底绝了，写完论文来一碗回血。", rating: 5, school: "south" },
    { nickname: "北区日料控", text: "豚骨拉面还行，环境安静。", rating: 4, school: "north" },
    { nickname: "东区路人", text: "口味一般，价格偏贵。", rating: 3, school: "east" }
  ],
  "4": [
    { nickname: "奶茶续命", text: "松饼软乎乎的，下午茶必来，拍照也好看。", rating: 5, school: "north" },
    { nickname: "南大甜品脑袋", text: "芒果班戟不腻，华夫饼现做。", rating: 4, school: "south" }
  ],
  "5": [
    { nickname: "嗜辣星人", text: "香锅够味，本四川人认证，辣度可以选。", rating: 5, school: "east" },
    { nickname: "西区麻辣爱好者", text: "酸辣粉和口水鸡都好吃，下饭。", rating: 4.5, school: "west" },
    { nickname: "北区路人", text: "太辣了吃不惯，不嗜辣慎点。", rating: 3, school: "north" }
  ],
  "6": [
    { nickname: "约会困难户", text: "意面跟披萨都不踩雷，环境也OK。", rating: 4.5, school: "west" },
    { nickname: "南大西餐党", text: "芝士焗饭拉丝，分量够。", rating: 4, school: "south" }
  ],
  "7": [
    { nickname: "黄焖鸡党", text: "米饭可以续，干饭人狂喜，汤汁拌饭绝了。", rating: 5, school: "east" },
    { nickname: "西区东街常客", text: "排骨饭也推荐，出餐快。", rating: 4, school: "west" }
  ],
  "8": [
    { nickname: "夜猫子", text: "炸鸡配年糕，半夜馋了就来，开到挺晚。", rating: 5, school: "west" },
    { nickname: "南大炸鸡控", text: "双拼炸鸡两种口味都能吃到。", rating: 4, school: "south" }
  ],
  "9": [
    { nickname: "石锅拌饭控", text: "拌饭给的酱多，锅巴香，大酱汤暖胃。", rating: 5, school: "south" },
    { nickname: "东区韩餐爱好者", text: "牛肉石锅拌饭料足，性价比高。", rating: 4, school: "east" }
  ],
  "10": [
    { nickname: "螺蛳粉上头", text: "味儿正，加辣加酸笋yyds，越吃越上头。", rating: 5, school: "east" },
    { nickname: "西区柳州人", text: "干拌的也好吃，腐竹脆。", rating: 4.5, school: "west" }
  ],
  "11": [
    { nickname: "省钱党", text: "拌面扁肉十几块吃饱，要啥自行车。", rating: 4.5, school: "east" },
    { nickname: "北区沙县真爱", text: "炖罐很鲜，冬天来一碗。", rating: 4, school: "north" }
  ],
  "12": [
    { nickname: "面食控", text: "拉面汤浓，面劲道，刀削面也推荐。", rating: 5, school: "south" },
    { nickname: "东区牛肉面党", text: "牛肉块大，汤能喝光。", rating: 4, school: "east" }
  ],
  "13": [
    { nickname: "杨枝甘露脑", text: "茶百道这家出餐快，下课顺手买。", rating: 5, school: "north" },
    { nickname: "南大奶茶续命", text: "豆乳玉麒麟不腻，少糖刚好。", rating: 4.5, school: "south" },
    { nickname: "东区路人", text: "排队久，味道普通。", rating: 3.5, school: "east" }
  ],
  "14": [
    { nickname: "自选狂魔", text: "麻辣烫自己夹，想吃什么拿什么，按斤称。", rating: 5, school: "west" },
    { nickname: "南大麻辣烫党", text: "汤底可以选辣度，加面加粉都行。", rating: 4, school: "south" }
  ],
  "15": [
    { nickname: "烧腊爱好者", text: "叉烧不腻，配饭绝了，烧鸭皮脆。", rating: 5, school: "south" },
    { nickname: "北区港式控", text: "豉油鸡嫩，性价比可以。", rating: 4, school: "north" }
  ],
  "16": [
    { nickname: "早八人", text: "煎饼加肠加蛋，早餐顶到中午，阿姨动作快。", rating: 5, school: "east" },
    { nickname: "西区早餐党", text: "加肠加蛋才够味，路过必买。", rating: 4.5, school: "west" }
  ],
  "17": [
    { nickname: "宿舍聚餐", text: "鸡公煲加菜涮着吃，人均不贵，适合几个人。", rating: 5, school: "west" },
    { nickname: "南大煲类爱好者", text: "排骨煲也不错，越煮越入味。", rating: 4, school: "south" }
  ],
  "18": [
    { nickname: "日料控", text: "寿司新鲜，手卷料足，刺身可以试。", rating: 5, school: "north" },
    { nickname: "东区北区吃货", text: "鳗鱼手卷好吃，价格适中。", rating: 4, school: "east" }
  ],
  "19": [
    { nickname: "牛肉面党", text: "牛肉给得实在，汤能喝光，面可以加。", rating: 5, school: "east" },
    { nickname: "西区东街面馆粉", text: "牛杂面料多，辣子自己加。", rating: 4, school: "west" }
  ],
  "20": [
    { nickname: "路边摊魂", text: "烤冷面加蛋加肠，内味对了，酱足。", rating: 5, school: "south" },
    { nickname: "北区小吃控", text: "东北那味儿，当零食或加餐都行。", rating: 4.5, school: "north" }
  ],
  "21": [
    { nickname: "煲仔饭爱好者", text: "锅巴焦香，腊味下饭，分量刚好。", rating: 5, school: "south" },
    { nickname: "东区南门干饭", text: "排骨煲仔饭也推荐。", rating: 4, school: "east" }
  ],
  "22": [
    { nickname: "自习常客", text: "拿铁不贵，能坐一下午写作业，环境安静。", rating: 5, school: "north" },
    { nickname: "西区咖啡党", text: "手冲可以，适合看书。", rating: 4, school: "west" }
  ],
  "23": [
    { nickname: "饺子星人", text: "水饺皮薄馅大，煎饺更香，三鲜馅推荐。", rating: 5, school: "east" },
    { nickname: "南大东街常客", text: "白菜猪肉经典，醋和辣椒自己加。", rating: 4, school: "south" }
  ],
  "24": [
    { nickname: "烤鱼党", text: "香辣烤鱼越吃越上头，配米饭，夜宵聚餐都可。", rating: 5, school: "west" },
    { nickname: "北区西街聚餐", text: "蒜香的也不错，不能吃辣可以点。", rating: 4.5, school: "north" }
  ],
  "25": [
    { nickname: "减脂人", text: "沙拉分量够，鸡胸不柴，酱可以选。", rating: 4.5, school: "north" },
    { nickname: "南大轻食党", text: "牛油果三明治好吃，低卡饱腹。", rating: 4, school: "south" }
  ]
};

var CATEGORIES = [
  { id: "all", label: "全部", icon: "🍽️" },
  { id: "中餐", label: "中餐", icon: "🥢" },
  { id: "西餐", label: "西餐", icon: "🍔" },
  { id: "日料", label: "日料", icon: "🍣" },
  { id: "甜品", label: "甜品", icon: "🍰" },
  { id: "小吃", label: "小吃", icon: "🌮" },
  { id: "韩餐", label: "韩餐", icon: "🍲" }
];
