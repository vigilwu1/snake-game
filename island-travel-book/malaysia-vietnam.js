const reviewedOn = '2026-12-01';
const malaysiaIslands = { label: '马来西亚旅游局 · 海滨概览', url: 'https://storage.ebrochures.malaysia.travel/storage/IDB_PDF_MTG_EN.pdf#page=207' };
const malaysiaIslandSeasons = { label: '马来西亚旅游局 · 半岛海岛季节', url: 'https://www.malaysia.travel/storage/files/pdf/2026-Malaysia-Surreal-Experience.pdf#page=35' };
const terengganuIslands = { label: '马来西亚旅游局 · 登嘉楼海岛', url: 'https://www.malaysia.travel/explore/5-most-beautiful-islands-to-discover-in-terengganu' };
const vietnamCoast = { label: '越南旅游局 · 海岸与海岛', url: 'https://vietnam.travel/sites/default/files/2021-04/Coast_Islands_Vietnam.pdf' };
const vietnamWeather = { label: '越南旅游局 · 各地气候', url: 'https://vietnam.travel/things-to-do/weather-and-climate-vietnam/' };

export const malaysia = [
  {
    id: 'semporna', name: '仙本那', location: '马来西亚 · 沙巴东海岸', tagline: '玻璃海与两条跳岛线',
    months: [3, 4, 5, 6, 7, 8, 9, 10], season: '3–10 月可优先安排出海。两条线路各留一整天，具体停靠点看当天风浪。',
    styles: ['浮潜', '跳岛', '吃逛'],
    plays: [
      { title: '敦沙卡兰海洋公园', text: '选珍珠岛与周边浮潜点的拼船，登顶步道开放时可俯看火山环礁。', map: 'Bohey Dulang, Semporna, Sabah' },
      { title: '马布岛与卡帕莱', text: '从仙本那参加一日船，点位和靠岸许可先问船家。卡帕莱常是水上度假村或外围浮潜点。', map: 'Mabul Island, Semporna, Sabah' },
    ],
    itinerary: ['从斗湖机场坐接驳车到仙本那，傍晚逛码头吃海鲜。', '搭早班拼船去敦沙卡兰，天气允许时走珍珠岛步道。', '选马布岛与卡帕莱方向的拼船，看清浮潜装备和午餐是否包含。', '在镇上吃早餐，按航班时间提前预约返斗湖机场。'],
    foods: [
      { title: '蒜蓉虾与清蒸鱼', text: '在码头附近挑当日海鲜，问清称重、加工和配菜费用。' },
      { title: '海鲜汤面', text: '用一碗鱼肉面、鱼丸面或米粉当早餐，出海前吃得简单些。' },
    ],
    arrival: [
      { title: '斗湖机场 TWU 到仙本那', text: '提前约拼车、机场出租车或酒店接送，晚班机先确认接客时间。' },
      { title: '仙本那镇到周边岛屿', text: '多数一日船在镇上码头集合。水屋和岛上住宿的船班由酒店确认，回程和航班之间留缓冲。' },
    ],
    stays: [
      { title: '仙本那镇码头周边', text: '吃饭与拼船都方便，适合连续参加不同线路。', map: 'Semporna Tourist Jetty, Sabah' },
      { title: '马布岛或卡帕莱住宿', text: '适合把时间多留给近海，订前看清全餐、往返船与浮潜费用。', map: 'Mabul Island, Semporna, Sabah' },
    ],
    costs: { lodging: [420, 930], food: [240, 520], transport: [150, 370], activities: [560, 1160] },
    budgetNote: '按镇上住宿和两次拼船估算，拼船含的餐费计在体验项。接驳从斗湖机场算起。水屋住宿与诗巴丹许可、深潜另外估算。',
    sources: [
      { label: '沙巴旅游局 · 仙本那和斗湖接驳', url: 'https://sabahtourism.com/district/semporna/' },
      { label: '沙巴旅游局 · 敦沙卡兰海洋公园', url: 'https://sabahtourism.com/destination/tun-sakaran-marine-park/' },
      { label: 'PADI · 仙本那潜水季节', url: 'https://www.padi.com/diving-in/semporna/' },
    ],
    verified: reviewedOn,
  },
  {
    id: 'kota-kinabalu', name: '亚庇', location: '马来西亚 · 沙巴西海岸', tagline: '丹绒亚路日落与近海小岛',
    months: [1, 2, 3, 4, 5, 6, 7, 8], season: '年初至夏季可优先安排海滨路线。先看风浪安排跳岛，把另一天留给市区和日落。',
    styles: ['浮潜', '跳岛', '沙滩慢游', '吃逛'],
    plays: [
      { title: '丹绒亚路海滩日落', text: '日落前到海滩，沿海岸走一段再找位置看天色。', map: 'Tanjung Aru Beach, Kota Kinabalu' },
      { title: '东姑阿都拉曼海洋公园', text: '从杰塞尔顿码头搭船，第一次可以选沙比岛或马努干岛。', map: 'Jesselton Point Ferry Terminal, Kota Kinabalu' },
      { title: '加雅街与市区海滨', text: '早上在加雅街吃面，黄昏沿市区海边走走。', map: 'Gaya Street, Kota Kinabalu' },
    ],
    itinerary: ['亚庇机场进城，放下行李后沿市区海滨吃晚饭。', '从杰塞尔顿码头出发，在马努干或沙比安排一天玩水。', '加雅街吃早午餐，傍晚打车去丹绒亚路看日落。', '吃一碗鱼面或叻沙，回酒店拿行李去机场。'],
    foods: [
      { title: '生肉面', text: '现烫猪肉配面，可选汤面或干捞；加一点店家辣椒更开胃。' },
      { title: '鱼杂米粉与奶油虾', text: '早上吃鱼汤米粉，晚餐在市区海鲜店按人数点菜，海鲜先确认斤两。' },
    ],
    arrival: [
      { title: '亚庇机场 BKI 到酒店', text: '机场可搭车到市区或丹绒亚路，拖行李时直接预约接送比较省事。' },
      { title: '市区出海', text: '到 Jesselton Point 找船，核对返航时间、海洋公园费用和浮潜租具。' },
    ],
    stays: [
      { title: '加雅街至市区海滨', text: '吃饭和逛市区方便，住北侧也方便步行去码头。', map: 'Gaya Street, Kota Kinabalu' },
      { title: '丹绒亚路', text: '更适合留时间给海滩与度假酒店，进市区需要搭车。', map: 'Tanjung Aru Beach, Kota Kinabalu' },
    ],
    costs: { lodging: [380, 930], food: [220, 500], transport: [100, 300], activities: [150, 420] },
    budgetNote: '按市区住宿、一次近海跳岛和数次短程用车估算。跳岛船票与海洋公园费用计在体验项。',
    sources: [
      { label: '沙巴旅游局 · 亚庇', url: 'https://sabahtourism.com/district/kota-kinabalu/' },
      { label: '沙巴旅游局 · 近海岛屿与码头', url: 'https://sabahtourism.com/destination/tunku-abdul-rahman-park/' },
      { label: '沙巴旅游局 · 丹绒亚路海滩', url: 'https://sabahtourism.com/destination/tanjung-aru-beach/?locale=en' },
    ],
    verified: reviewedOn,
  },
  {
    id: 'langkawi', name: '兰卡威', location: '马来西亚 · 吉打州', tagline: '沙滩日落与红树林',
    months: [1, 2, 3, 4, 11, 12], season: '11–4 月可优先计划沙滩和出海，热带午后仍可能下雨。',
    styles: ['跳岛', '沙滩慢游', '吃逛'],
    plays: [
      { title: '珍南海滩', text: '下午去走沙滩，傍晚就近吃饭，水上活动可现场选。', map: 'Pantai Cenang, Langkawi' },
      { title: '吉里姆红树林', text: '约小船穿过红树林和石灰岩水道，预订时问好合乘人数和路线。', map: 'Kilim Geoforest Park, Langkawi' },
      { title: '天空缆车与天空之桥', text: '择能见度好的半天，先核对缆车和桥的运营状态。', map: 'Langkawi SkyCab, Oriental Village' },
    ],
    itinerary: ['抵达后住珍南或登加海滩，去海边等日落。', '上午搭缆车，下午去酒店沙滩或泳池。', '坐吉里姆红树林小船，再去丹绒鲁海岸散步。', '吃早餐并预留机场或码头接驳时间。'],
    foods: [
      { title: '马来烤鱼 · Ikan Bakar', text: '烤鱼配参巴、米饭和蔬菜，点单前问按条还是按重。' },
      { title: '椰浆饭与夜市小吃', text: '椰浆饭常配小鱼干、蛋和辣酱，夜市地点随星期轮换。' },
    ],
    arrival: [
      { title: '兰卡威机场 LGK 到海滩', text: '珍南和登加海滩可接网约车或出租车，旺季先确认酒店落客点。' },
      { title: '本岛交通', text: '分区游览用网约车较灵活。想串瓜镇、缆车和丹绒鲁可分天包车或租车。' },
    ],
    stays: [
      { title: '珍南／登加海滩', text: '住珍南更方便就餐，想要安静些可看相邻登加。', map: 'Pantai Tengah, Langkawi' },
      { title: '瓜镇', text: '靠近码头和市区商铺，适合安排轮渡或多吃几顿本地餐。', map: 'Kuah, Langkawi' },
    ],
    costs: { lodging: [430, 1100], food: [220, 520], transport: [130, 390], activities: [260, 750] },
    budgetNote: '以珍南普通双人房、一次红树林拼船与缆车估算。夜市、公共沙滩和步行日通常花费较少。',
    sources: [
      { label: '兰卡威发展局 · 吉里姆红树林与地质公园', url: 'https://www.lada.gov.my/en/langkawi-unesco-global-geopark/' },
      malaysiaIslands,
      malaysiaIslandSeasons,
    ],
    verified: reviewedOn,
  },
  {
    id: 'penang', name: '槟城', location: '马来西亚 · 槟城州', tagline: '乔治市小吃与北岸沙滩',
    months: [1, 2, 3, 4, 11, 12], season: '年末到次年春天可优先安排海岸路线，老城吃逛全年都能灵活排。',
    styles: ['沙滩慢游', '吃逛'],
    plays: [
      { title: '乔治市老城', text: '把壁画、骑楼和姓氏桥排成步行线，最晒的时候进咖啡店歇脚。', map: 'George Town UNESCO Historic Site, Penang' },
      { title: '峇都丁宜海滩', text: '沿北岸去海滩看日落，想住海边可以从这里往西到直落巴巷。', map: 'Batu Ferringhi Beach, Penang' },
      { title: '升旗山', text: '挑视野好的上午坐缆车上山，留些时间走观景步道。', map: 'Penang Hill Lower Station' },
    ],
    itinerary: ['从槟城机场到乔治市，傍晚吃小贩中心。', '逛老城和姓氏桥，试炒粿条、叻沙和煎蕊。', '上午去升旗山，傍晚到峇都丁宜走沙滩。', '再去一家咖啡店吃早餐，带足时间返回机场。'],
    foods: [
      { title: '炒粿条', text: '找现场大火炒的摊位，虾和豆芽搭配扁米粉。' },
      { title: '亚参叻沙与煎蕊', text: '一碗酸辣鱼汤面，再用椰奶、刨冰和香兰粉条解热。' },
    ],
    arrival: [
      { title: '槟城机场 PEN 到乔治市', text: '可搭巴士或预约汽车，带行李去峇都丁宜通常直接叫车更轻松。' },
      { title: '乔治市到北岸海滩', text: '巴士与网约车都可用。上班高峰和周末回城容易遇到拥堵。' },
    ],
    stays: [
      { title: '乔治市旧城区', text: '早餐、小吃和老街步行可达，海滩可做半日往返。', map: 'George Town, Penang' },
      { title: '峇都丁宜', text: '想推门去海边可住北岸，进老城集中安排一两次。', map: 'Batu Ferringhi, Penang' },
    ],
    costs: { lodging: [350, 900], food: [220, 460], transport: [90, 310], activities: [70, 320] },
    budgetNote: '按老城住宿、以市区小吃为主和一次缆车安排估算。海滩度假酒店及收费水上项目可另外比较。',
    sources: [
      { label: '槟城旅游局 · 槟城地图', url: 'https://www.mypenang.gov.my/uploads/downloads/Penang-Tourist-Map_EN.pdf#page=2' },
      { label: '槟城旅游局 · 街头美食', url: 'https://mypenang.gov.my/uploads/downloads/SFA_Penang-Street-Food_V04Sep24-EN.pdf#page=1' },
    ],
    verified: reviewedOn,
  },
  {
    id: 'redang', name: '热浪岛', location: '马来西亚 · 登嘉楼州', tagline: '白沙湾与拼船浮潜',
    months: [3, 4, 5, 6, 7, 8, 9, 10], season: '3–10 月是半岛东岸主要出游期。开季、收季和遇到风浪时，先核对酒店与船班。',
    styles: ['浮潜', '跳岛', '沙滩慢游'],
    plays: [
      { title: '大沙滩 Pasir Panjang', text: '海滩酒店集中，抵达当天适合看看沙滩、日落和次日船只集合点。', map: 'Pasir Panjang, Redang Island' },
      { title: '热浪岛船浮潜', text: '按酒店与船家当天安排选点，订前问清海洋公园费用、租具和往返船。', map: 'Pulau Redang Marine Park, Terengganu' },
    ],
    itinerary: ['从瓜拉登嘉楼机场接驳到酒店指定码头，搭船上岛。', '跟预约的船出海浮潜，下午回酒店看海。', '沿住处附近海湾散步，天气合适可再安排半天浮潜。', '搭回程船，留足衔接陆路接驳和航班的时间。'],
    foods: [
      { title: '海边酒店套餐餐食', text: '不少酒店包含多餐，订房先核对抵达和离开当天是否供餐。' },
      { title: '鱼肉炸饼 · Keropok Lekor', text: '在登嘉楼码头附近试鱼肉条，常配甜辣蘸酱。' },
    ],
    arrival: [
      { title: '瓜拉登嘉楼机场 TGG 到码头', text: '按酒店安排前往 Merang 或市区 Shahbandar 码头，两个码头不同。' },
      { title: '乘船到酒店', text: '订房时核对上岛和离岛的班次、下船点和往返船是否含在套餐内。' },
    ],
    stays: [
      { title: '大沙滩附近', text: '适合第一趟，海滩、出海集合点与住宿相对集中。', map: 'Pasir Panjang, Redang Island' },
      { title: 'Teluk Dalam 海湾', text: '想在酒店多待一点可以看这里，提前落实码头和用餐。', map: 'Teluk Dalam, Redang Island' },
    ],
    costs: { lodging: [630, 1700], food: [240, 580], transport: [240, 630], activities: [240, 620] },
    budgetNote: '按登嘉楼机场起算，含陆路和往返客船、一次拼船浮潜。选全餐船宿套餐时，按套餐总价替换已经包含的分项。',
    sources: [
      terengganuIslands,
      { label: '热浪岛度假村 · Merang 码头与接驳示例', url: 'https://redangholiday.com/getting-here/' },
      malaysiaIslandSeasons,
    ],
    verified: reviewedOn,
  },
  {
    id: 'perhentian', name: '停泊岛', location: '马来西亚 · 登嘉楼州', tagline: '大岛与小岛之间看珊瑚',
    months: [3, 4, 5, 6, 7, 8, 9], season: '3–9 月是主要出游期，商家开季及休季时间各异。先落实往返船和住处。',
    styles: ['浮潜', '跳岛', '沙滩慢游'],
    plays: [
      { title: '小停泊岛长滩', text: '从 Long Beach 走到 Coral Bay 看两侧海岸，沿步道来回。', map: 'Long Beach, Pulau Perhentian Kecil' },
      { title: '大小停泊岛浮潜', text: '拼船看不同的珊瑚区和海湾，停靠点以当天海况为准。', map: 'Pulau Perhentian Besar, Terengganu' },
    ],
    itinerary: ['从哥打巴鲁机场到瓜拉勿述码头，坐快船去酒店。', '参加大小停泊岛浮潜船，下午回海滩休息。', '在入住岛慢走海湾，想换岸可以约水上出租船。', '搭早些的回程船，再转车回哥打巴鲁机场。'],
    foods: [
      { title: '椰浆饭或炒饭', text: '岛上简单早餐与主食常见，早船当天可请住处准备打包。' },
      { title: '椰奶咖喱和炭烤海鲜', text: '选住宿附近的餐吧，换海湾用餐时先确认船回程。' },
    ],
    arrival: [
      { title: '哥打巴鲁机场 KBR 到瓜拉勿述', text: '陆路约车去 Kuala Besut Jetty，再换快船。末班船和天气变化都可能影响当天登岛。' },
      { title: '两座主岛之间', text: '票上要写清住宿海湾，下船点可能因潮汐变化；跨岛水上出租船先问全价。' },
    ],
    stays: [
      { title: '小停泊岛长滩或珊瑚湾', text: '长滩用餐较方便，珊瑚湾适合看日落。', map: 'Coral Bay, Pulau Perhentian Kecil' },
      { title: '大停泊岛', text: '适合安静休息，选房前确认最近餐厅和接驳点。', map: 'Pulau Perhentian Besar, Terengganu' },
    ],
    costs: { lodging: [480, 1400], food: [230, 550], transport: [220, 560], activities: [150, 420] },
    budgetNote: '当地交通含哥打巴鲁机场接驳和往返快船，活动含一次浮潜拼船；私船与高档度假村另计。',
    sources: [
      terengganuIslands,
      { label: '停泊岛度假村 · 瓜拉勿述码头与接驳示例', url: 'https://www.perhentianislandresort.my/transport/' },
      malaysiaIslandSeasons,
    ],
    verified: reviewedOn,
  },
  {
    id: 'tioman', name: '刁曼岛', location: '马来西亚 · 彭亨州', tagline: '潜水村与雨林海岸',
    months: [3, 4, 5, 6, 7, 8, 9, 10], season: '3–10 月多数住宿会营业，船受季风、潮汐和天气影响。订房前核对去回船。',
    styles: ['浮潜', '沙滩慢游'],
    plays: [
      { title: 'ABC 村海岸', text: '从 Air Batang 村出发沿海岸走，选顺脚的海滩停留。', map: 'Air Batang Village, Tioman Island' },
      { title: '朱阿拉海滩', text: '从西岸村落坐陆路接驳到东岸，留半天看沙滩和雨林。', map: 'Juara Beach, Tioman Island' },
      { title: '近海浮潜或体验潜水', text: '住处附近找正规船家或潜店按经验挑路线，新手可以先从浮潜开始。', map: 'Tekek, Tioman Island' },
    ],
    itinerary: ['从丰盛港或丹绒格莫搭船到订房村落，沿海散步。', '安排一次浮潜船或潜店体验，午后回住处休息。', '半天走东岸朱阿拉海滩，或在西岸继续看海。', '按船班离岛，给陆路接驳留时间。'],
    foods: [
      { title: '马来炒面和椰浆饭', text: '村里的小餐馆通常做简单饭面，晚餐最好先确认营业。' },
      { title: '参巴海鲜', text: '鱿鱼或虾配辣酱和白饭，怕辣点单时先说。' },
    ],
    arrival: [
      { title: '丰盛港或丹绒格莫搭船', text: '从新山或其他陆路枢纽先到 Mersing 或 Tanjung Gemok，按船票写明的码头出发。' },
      { title: '岛上接驳', text: '渡轮可停靠多个村，找酒店要对应村名。西岸到朱阿拉可请酒店安排车辆。' },
    ],
    stays: [
      { title: 'ABC 村或 Tekek', text: '适合第一次上岛和安排浮潜船，住 Tekek 便于走陆路到东岸。', map: 'Tekek, Tioman Island' },
      { title: '朱阿拉海滩', text: '适合早起看海与留整天给海滩，离西岸码头要额外接驳。', map: 'Juara Beach, Tioman Island' },
    ],
    costs: { lodging: [450, 1300], food: [210, 500], transport: [240, 580], activities: [160, 510] },
    budgetNote: '从大陆码头起算，含往返客船和岛上交通。新山到码头的城际车、深潜课程分别报价。',
    sources: [{ label: '马来西亚旅游局 · 刁曼岛和上岛路线', url: 'https://www.malaysia.travel/explore/tioman-island' }, malaysiaIslandSeasons],
    verified: reviewedOn,
  },
  {
    id: 'desaru', name: '迪沙鲁海岸', location: '马来西亚 · 柔佛州', tagline: '柔佛东岸的沙滩度假',
    months: [4, 5, 6, 7, 8, 9, 10], season: '4–10 月适合安排海岸活动。年末到次年初风浪较大，是否下水看海滩提示。',
    styles: ['沙滩慢游', '吃逛'],
    plays: [
      { title: '迪沙鲁公共海滩', text: '早起看日出，或在傍晚走海岸。住度假村也可比较各自的海滩入口。', map: 'Desaru Public Beach, Johor' },
      { title: '迪沙鲁水上乐园', text: '有孩子或喜欢水滑道可以留半天，先看开放日。', map: 'Adventure Waterpark Desaru Coast, Johor' },
      { title: '双溪令吉海鲜小镇', text: '把一顿海鲜和港边散步排在同一趟车程，周末提前订桌。', map: 'Sungai Rengit, Johor' },
    ],
    itinerary: ['从新山机场接驳到迪沙鲁，先去海滩散步。', '上午玩水上乐园，下午留给酒店休息。', '约一辆车去双溪令吉吃海鲜，回来再走海滩。', '看日出或睡个懒觉，按车程返回机场。'],
    foods: [
      { title: '双溪令吉海鲜', text: '龙虾、蟹和鱼视渔获选择，先问市价和做法。' },
      { title: '柔佛叻沙', text: '浓鱼汁加香草和辣椒，常用意面吸住汤汁。' },
    ],
    arrival: [
      { title: '士乃机场 JHB 到海岸', text: '可约酒店接送或租车。海滩一带景点分散，最好安排好返程。' },
      { title: '从新加坡接驳', text: '可走陆路或查丹那美拉到迪沙鲁的船；先确认预订日期是否有班次。' },
    ],
    stays: [
      { title: 'Desaru Coast 度假区', text: '住海滩或水上乐园旁最方便，用餐多在酒店或度假区。', map: 'Desaru Coast, Johor' },
      { title: 'Bandar Penawar', text: '镇上住宿与餐厅多，有车更便于往返海边。', map: 'Bandar Penawar, Johor' },
    ],
    costs: { lodging: [500, 1550], food: [220, 600], transport: [230, 660], activities: [100, 480] },
    budgetNote: '按两人分摊士乃机场往返车估算，住宿低端为镇上、高端为海岸普通房；跨境接驳另计。',
    sources: [
      { label: '马来西亚旅游局 · 柔佛海滩与水上乐园', url: 'https://www.malaysia.travel/index.php/explore/thrilling-outdoor-adventures-in-johor-bahru' },
      { label: '迪沙鲁海岸 · 机场、陆路与轮渡', url: 'https://www.desarucoast.com/visit' },
    ],
    verified: reviewedOn,
  },
];

export const vietnam = [
  {
    id: 'da-nang', name: '岘港与会安', location: '越南 · 中部海岸', tagline: '城市海滩与灯笼老城',
    months: [2, 3, 4, 5, 6, 7, 8], season: '2–8 月适合把海滩和老城一起排。盛夏把步行放到早晚，秋季多雨时留替代行程。',
    styles: ['沙滩慢游', '吃逛'],
    plays: [
      { title: '美溪海滩', text: '清早或傍晚走滨海步道，玩水后到路对面找咖啡店或海鲜馆。', map: 'My Khe Beach, Da Nang' },
      { title: '山茶半岛与灵应寺', text: '留半天看海湾和山腰寺庙，优先走开放的大路和观景点。', map: 'Linh Ung Pagoda, Son Tra Peninsula, Da Nang' },
      { title: '会安古城与安邦海滩', text: '午后看安邦海岸，傍晚到会安沿秋盆河看灯笼。', map: 'Hoi An Ancient Town, Vietnam' },
    ],
    itinerary: ['岘港机场到美溪海边，散步后吃一顿海鲜。', '上午去山茶半岛，晚点回岘港逛韩江。', '拼车或包车去会安，下午安邦海滩，晚上逛老城。', '吃一碗广南面，回岘港机场。'],
    foods: [
      { title: '广南面 · Mì Quảng', text: '宽米面、鲜虾或鸡肉、少量汤汁，再配香草和米饼。' },
      { title: '会安高楼面 · Cao Lầu', text: '在老城午餐点一碗，面条较有嚼劲，常配叉烧、香草和炸脆片。' },
      { title: '鱼饼米粉 · Bún Chả Cá', text: '岘港的清爽鱼饼汤粉，适合去海滩前当早餐。' },
    ],
    arrival: [
      { title: '岘港机场 DAD 到美溪', text: '网约车或出租车可直达。住韩江边和住海边的落客点不同。' },
      { title: '岘港到会安', text: '可订拼车或往返包车。要等灯笼亮起来再回岘港，先和车家约好返程。' },
    ],
    stays: [
      { title: '岘港美溪海滩', text: '适合每天去海边，会安可做半日至一日往返。', map: 'My Khe Beach, Da Nang' },
      { title: '会安老城外缘或安邦', text: '老城外缘方便晚上散步，安邦则方便清早去海滩。', map: 'An Bang Beach, Hoi An' },
    ],
    costs: { lodging: [350, 1000], food: [190, 480], transport: [130, 440], activities: [60, 330] },
    budgetNote: '按普通房、会安一日往返及市区海岸交通估算。巴拿山主题园区等高价体验另计。',
    sources: [
      { label: '越南旅游局 · 岘港景点、吃住和气候', url: 'https://vietnam.travel/place-to-go/south-central-coast-central-highlands/da-nang/' },
      { label: '越南旅游局 · 海滨亲子行程', url: 'https://vietnam.travel/things-to-do/family-beach-itinerary/' },
      vietnamWeather,
    ],
    verified: reviewedOn,
  },
  {
    id: 'nha-trang', name: '芽庄与金兰', location: '越南 · 南中部海岸', tagline: '城市长滩与度假村',
    months: [1, 2, 3, 4, 5, 6, 7, 8], season: '1–8 月较适合海滩和出海，夏季日晒强，活动可放到早上。',
    styles: ['浮潜', '跳岛', '沙滩慢游', '吃逛'],
    plays: [
      { title: '芽庄海滩与滨海大道', text: '从沉香塔沿海往南走，白天看海，傍晚回到市区吃饭。', map: 'Tram Huong Tower, Nha Trang' },
      { title: '芽庄湾出海', text: '选含浮潜的一日船时问清实际停靠岛、水域开放和回城接送。', map: 'Nha Trang Tourist Pier, Vietnam' },
      { title: '婆那加占婆塔', text: '留半天看占婆砖塔和河口，上午通常更适合走台阶。', map: 'Po Nagar Cham Towers, Nha Trang' },
    ],
    itinerary: ['从金兰机场到芽庄海边，沿陈富路散步。', '从游客码头搭船玩芽庄湾，核对当天停靠。', '看婆那加占婆塔，下午去金兰白岱海滩或留在市区。', '吃鱼饼米粉，搭车回金兰机场。'],
    foods: [
      { title: '鱼饼米粉 · Bún Chả Cá', text: '配手打鱼饼、鱼汤和香草，海边城市的常见早餐。' },
      { title: '芽庄烤肉卷 · Nem Nướng', text: '把烤猪肉、香草和脆米纸卷在一起，蘸浓酱吃。' },
    ],
    arrival: [
      { title: '金兰机场 CXR 到酒店', text: '搭机场接驳、出租车或网约车。金兰白岱度假区和芽庄市区在不同位置。' },
      { title: '市区到码头和海滩', text: '市中心海岸可走路，出海日可选含酒店接客的团或自行打车。' },
    ],
    stays: [
      { title: '芽庄陈富路', text: '步行能到市区沙滩，餐厅和一日团多。', map: 'Tran Phu Street, Nha Trang' },
      { title: '金兰白岱海滩', text: '适合主要在度假村待着，去芽庄市区时预约车。', map: 'Bai Dai Beach, Cam Ranh, Khanh Hoa' },
    ],
    costs: { lodging: [370, 1100], food: [190, 520], transport: [150, 440], activities: [150, 530] },
    budgetNote: '按芽庄普通住宿与一次共乘海上行程估算，船上含的午餐计在体验项。大型度假村和主题乐园可另算。',
    sources: [
      { label: '越南旅游局 · 芽庄和金兰机场', url: 'https://vietnam.travel/place-to-go/south-central-coast-central-highlands/nha-trang/' },
      { label: '越南旅游局 · 芽庄湾跳岛', url: 'https://vietnam.travel/things-to-do/where-to-go-when-island-hopping-around-nha-trang/' },
    ],
    verified: reviewedOn,
  },
  {
    id: 'phu-quoc', name: '富国岛', location: '越南 · 泰国湾', tagline: '长滩落日与南部群岛',
    months: [1, 2, 3, 4, 5, 6, 10, 11, 12], season: '10 月至次年 6 月是相对晴朗的时段。7–9 月风雨较多，快船行程要留调整余地。',
    styles: ['浮潜', '跳岛', '沙滩慢游', '吃逛'],
    plays: [
      { title: '西岸长滩日落', text: '从住处选能步行到的沙滩入口，黄昏看太阳落进海里。', map: 'Long Beach, Phu Quoc' },
      { title: '安泰群岛', text: '南部码头出发拼船浮潜。先核对具体停靠岛、装备、午餐与接送。', map: 'An Thoi Port, Phu Quoc' },
      { title: '阳东夜市和本地鱼露', text: '夜市吃小吃，白天可就近看鱼露或胡椒相关的本地店。', map: 'Phu Quoc Night Market, Duong Dong' },
    ],
    itinerary: ['富国岛机场到西岸酒店，傍晚看长滩日落。', '拼船去安泰群岛浮潜，给出海留全天。', '白天随意走海边，晚上逛阳东夜市。', '上午喝杯越南咖啡，搭车去机场。'],
    foods: [
      { title: '海鲜现做米粉 · Bún Quậy', text: '鱼虾浆和现制米粉搭配，部分店可自行调青柠辣酱。' },
      { title: '烤鱿鱼和胡椒蟹', text: '夜市适合先看个头与明码标价，再选一两样。' },
    ],
    arrival: [
      { title: '富国岛机场 PQC 到酒店', text: '从机场搭网约车、出租车或酒店接驳。去南部或北部住处要留较长车程。' },
      { title: '西岸到安泰码头', text: '一日船可选含接送的选项。走大陆轮渡路线时另查当天船班与登陆码头。' },
    ],
    stays: [
      { title: '阳东或长滩北段', text: '吃饭、夜市和海滩之间比较容易兼顾。', map: 'Duong Dong, Phu Quoc' },
      { title: '安泰或南部海滩', text: '方便玩南部海岸和出海，去阳东夜市需另安排车。', map: 'An Thoi, Phu Quoc' },
    ],
    costs: { lodging: [380, 1150], food: [220, 550], transport: [130, 450], activities: [240, 660] },
    budgetNote: '以岛上机场起算，含酒店往返和一次南部拼船。选择缆车、主题乐园或私人快艇时另外核价。',
    sources: [{ label: '越南旅游局 · 富国岛', url: 'https://vietnam.travel/vi/place-to-go/mekong-delta/phu-quoc/' }, vietnamWeather],
    verified: reviewedOn,
  },
  {
    id: 'mui-ne', name: '潘切与美奈', location: '越南 · 南中部海岸', tagline: '沙丘、渔村与风筝冲浪',
    months: [1, 2, 3, 4, 11, 12], season: '11 月至次年 4 月可优先安排沙丘和海边。风筝冲浪上课以学校与当日风向为准。',
    styles: ['沙滩慢游', '冲浪', '吃逛'],
    plays: [
      { title: '白沙丘和红沙丘', text: '白沙丘适合清早看光线，红沙丘离美奈近，可留给傍晚。', map: 'White Sand Dunes, Mui Ne, Vietnam' },
      { title: '美奈渔港', text: '清晨看彩色渔船，拍照后到海边餐馆吃新鲜鱼虾。', map: 'Mui Ne Fishing Village, Vietnam' },
      { title: '咸进海岸风筝冲浪', text: '有兴趣可以预约正规学校的入门课，纯看海也可沿海岸走走。', map: 'Ham Tien Beach, Mui Ne' },
    ],
    itinerary: ['从胡志明市搭接驳车到咸进，傍晚走沙滩。', '早上看白沙丘，去渔港吃午餐，再看红沙丘日落。', '看天气选一节风筝冲浪入门或海边慢游。', '吃早饭后坐车返回胡志明市，衔接航班留余量。'],
    foods: [
      { title: '潘切鱼饼米粉', text: '用早餐摊的鱼饼汤粉开启沙丘日，也可点干拌版本。' },
      { title: '美奈渔港烤海鲜', text: '虾、鱿鱼和螺按当天市价选，问清价格与分量。' },
    ],
    arrival: [
      { title: '胡志明市到潘切／美奈', text: '大巴、小巴或包车通常更直接。若搭到潘切站的列车，继续预约汽车去海边。' },
      { title: '从海岸去白沙丘', text: '离住处通常有一段车程，先约清晨车和返回时间。' },
    ],
    stays: [
      { title: '咸进海岸', text: '适合找海边酒店、餐馆和水上课，订前核对步行海滩入口。', map: 'Ham Tien Beach, Mui Ne' },
      { title: '潘切市区', text: '方便吃本地小馆，也可集中安排一天去渔港与沙丘。', map: 'Phan Thiet, Vietnam' },
    ],
    costs: { lodging: [320, 910], food: [190, 440], transport: [230, 590], activities: [100, 420] },
    budgetNote: '按从胡志明市起的公路接驳、普通房和一趟沙丘车估算。风筝冲浪课程及越野车另计。',
    sources: [
      { label: '越南旅游局 · 美奈沙丘和水上运动', url: 'https://vietnam.travel/things-to-do/mui-ne-land-sand-dunes-and-water-sports/' },
      { label: '越南旅游局 · 美奈交通和旅行体验', url: 'https://vietnam.travel/things-to-do/wind-sand-and-sea-mui-nes-must-do-list/' },
    ],
    verified: reviewedOn,
  },
  {
    id: 'quy-nhon', name: '归仁', location: '越南 · 南中部海岸', tagline: '渔村海湾与悬崖步道',
    months: [3, 4, 5, 6, 7, 8, 9], season: '3–9 月适合把市区、渔村和海滩一起走，去奇科海滩优先挑无风浪的早上。',
    styles: ['浮潜', '沙滩慢游', '吃逛'],
    plays: [
      { title: '奇科海滩 Kỳ Co', text: '从仁里一带出发，问清上岸线路、套餐和水上活动是否开放。', map: 'Ky Co Beach, Quy Nhon' },
      { title: '风口崖 Eo Gió', text: '走临海步道看石岸和海湾，可以与奇科排在同一天。', map: 'Eo Gio, Nhon Ly, Quy Nhon' },
      { title: '归仁城市海滩', text: '傍晚沿海走，回市区吃一碗鱼饼米粉。', map: 'Quy Nhon Beach, Vietnam' },
    ],
    itinerary: ['从符吉机场到归仁市区，傍晚走城市沙滩。', '一早去仁里与奇科，下午走风口崖。', '在市区吃早餐、逛海滨，或去邻近渔村看海。', '回市区吃轻午餐，提前预约到机场的车。'],
    foods: [
      { title: '归仁鱼饼米粉', text: '清汤配鲜鱼鱼饼、米粉和香草，本地早餐店常见。' },
      { title: '跳虾煎饼 · Bánh Xèo Tôm Nhảy', text: '小张脆煎饼配虾和豆芽，裹生菜与香草一起吃。' },
    ],
    arrival: [
      { title: '符吉机场 UIH 到归仁', text: '机场接驳或预约车到市区，住宿若在渔村，提前确认更远的接送费。' },
      { title: '市区到仁里与奇科', text: '包车到仁里，再按当天海况和安排决定船或陆路接驳。' },
    ],
    stays: [
      { title: '归仁城市海滩边', text: '适合海边散步、吃饭和参加一日游。', map: 'Quy Nhon Beach, Vietnam' },
      { title: '仁里渔村', text: '离风口崖和奇科近，傍晚回市区用餐则要约车。', map: 'Nhon Ly Fishing Village, Quy Nhon' },
    ],
    costs: { lodging: [310, 900], food: [170, 410], transport: [160, 440], activities: [120, 410] },
    budgetNote: '按城市海滩普通房、机场往返和奇科一日安排估算。海滩门票或接驳按现场套餐确认。',
    sources: [
      vietnamCoast,
      { label: '越南旅游局 · 归仁沿岸景点', url: 'https://vietnam.travel/things-to-do/3-august-destinations-vietnam-great-weather-and-thrilling-experiences/' },
      { label: '越南航空 · 奇科海滩交通和季节', url: 'https://www.vietnamairlines.com/nl/en/plan-book/travel/travel-guide/ky-co-beach' },
    ],
    verified: reviewedOn,
  },
  {
    id: 'vung-tau', name: '头顿', location: '越南 · 南部海岸', tagline: '胡志明市外的海边周末',
    months: [1, 2, 3, 4, 12], season: '12 月至次年 4 月可优先安排露天路线。热门周末房价和车流都会上升。',
    styles: ['沙滩慢游', '冲浪', '吃逛'],
    plays: [
      { title: '后滩 Bãi Sau', text: '沿长海岸走走，选有指示的区域玩水。想冲浪可问当地学校当天风浪。', map: 'Back Beach, Vung Tau' },
      { title: '前滩与滨海街', text: '黄昏在前滩看船和海湾，晚饭可找沿海餐厅。', map: 'Front Beach, Vung Tau' },
      { title: '小山上的耶稣像', text: '走台阶上山，沿路俯看海角，早些出发较凉快。', map: 'Christ the King, Vung Tau' },
    ],
    itinerary: ['从胡志明市搭车去头顿，傍晚到前滩。', '上午走后滩，下午喝咖啡和吃虾饼。', '早上登小山看海角，再沿滨海路散步。', '在头顿吃午餐后返回胡志明市。'],
    foods: [
      { title: '虾米浆煎饼 · Bánh Khọt', text: '小圆煎饼顶上放虾，配香草、叶菜和鱼露。' },
      { title: '鳐鱼火锅 · Lẩu Cá Đuối', text: '适合几个人一起点一锅，搭米粉和青菜。' },
    ],
    arrival: [
      { title: '胡志明市到头顿', text: '大巴、预约小巴或包车到半岛。也可查高速客船，当天班次以承运商为准。' },
      { title: '半岛内交通', text: '前滩与后滩可叫短程车，想散步可分段走海角一带。' },
    ],
    stays: [
      { title: '后滩 Bãi Sau', text: '适合下楼就是长海滩，留意周末住宿浮动。', map: 'Back Beach, Vung Tau' },
      { title: '前滩 Bãi Trước', text: '方便看海湾、吃饭与去海边咖啡馆。', map: 'Front Beach, Vung Tau' },
    ],
    costs: { lodging: [290, 880], food: [180, 450], transport: [170, 470], activities: [30, 270] },
    budgetNote: '从胡志明市出发算往返地面接驳，城里以步行和短程叫车为主。周末住宿波动较大。',
    sources: [{ label: '越南旅游局 · 头顿海滩、景点与吃食', url: 'https://vietnam.travel/things-to-do/vung-tau-mediterranean-getaway-east-sea/' }, vietnamWeather],
    verified: reviewedOn,
  },
  {
    id: 'con-dao', name: '昆岛', location: '越南 · 南部外海', tagline: '国家公园与安静海湾',
    months: [3, 4, 5, 6, 7, 8, 9], season: '3–9 月可优先考虑海滩和自然体验。若出海，按岛上海况和国家公园安排决定。',
    styles: ['浮潜', '跳岛', '沙滩慢游'],
    plays: [
      { title: 'Đầm Trầu 海滩', text: '靠近机场一侧的小海湾，挑不赶飞机的半天看海。', map: 'Dam Trau Beach, Con Dao' },
      { title: '昆岛国家公园', text: '问公园哪些步道和海上点开放，可请导览带走森林或近岸线。', map: 'Con Dao National Park, Vietnam' },
      { title: '昆山镇与历史遗址', text: '留半天看博物馆与旧监狱遗址，之后沿海滨步道走回镇上。', map: 'Con Dao Museum, Con Son' },
    ],
    itinerary: ['抵达昆山岛，住镇上，傍晚沿海滨散步。', '天气好去 Đầm Trầu 海滩，下午回镇上吃海鲜。', '选国家公园半日路线，下午参观镇上的历史遗址。', '留时间吃早餐，再预约车去机场或码头。'],
    foods: [
      { title: '昆山镇烤鱼与蛤蜊', text: '傍晚在镇上点当日海鲜，问清称重和份量。' },
      { title: '鱼汤米粉', text: '早上吃当地汤粉，再带水去海边或步道。' },
    ],
    arrival: [
      { title: '昆岛机场 VCS 到昆山镇', text: '先查到昆岛的航段，再预订酒店接送或出租车。' },
      { title: '从大陆乘船', text: '查运营方发布的当日船班和大陆码头，到岛后从客船码头打车进镇。' },
    ],
    stays: [
      { title: '昆山镇海滨', text: '吃饭和看遗址方便，出海及林区路线可从酒店约接送。', map: 'Con Son Town, Con Dao' },
      { title: 'Đất Dốc 海岸', text: '适合以望海休息为主，先确认酒店餐厅和到镇上的接驳。', map: 'Dat Doc Beach, Con Dao' },
    ],
    costs: { lodging: [380, 1050], food: [200, 520], transport: [120, 360], activities: [100, 430] },
    budgetNote: '从昆岛机场落地起算，预留国家公园门票、导览或一项海上体验。往返昆岛的长途航班和客船另计。',
    sources: [
      { label: '越南旅游局 · 昆岛季节、海滩和交通', url: 'https://vietnam.travel/place-to-go/southeastern-vietnam/con-dao/' },
      { label: '越南旅游局 · 昆岛自然和慢旅行', url: 'https://vietnam.travel/things-to-do/con-dao-sanctuary-sea-solitude-and-slow-travel/' },
    ],
    verified: reviewedOn,
  },
  {
    id: 'ha-long', name: '下龙湾与吉婆岛', location: '越南 · 北部湾', tagline: '石灰岩海湾与游船',
    months: [4, 5, 6, 9, 10, 11], season: '4–6 月、9–11 月适合安排看海湾。游船可能因天气变化调整，早班机前别排当天返航。',
    styles: ['跳岛', '沙滩慢游', '吃逛'],
    plays: [
      { title: '下龙湾日间游船', text: '选下龙市码头路线，核对入湾门票、洞穴停靠和独木舟是否包含。', map: 'Tuan Chau International Marina, Ha Long' },
      { title: '吉婆岛与兰夏湾', text: '由吉婆镇附近码头出发看兰夏湾。适合想划皮艇或安静看石灰岩海景的人。', map: 'Ben Beo Harbour, Cat Ba Island' },
      { title: '吉婆国家公园', text: '住在吉婆时可留半天走开放步道，天气不适合登山则去海滨休息。', map: 'Cat Ba National Park, Hai Phong' },
    ],
    itinerary: ['从河内或海防出发，入住吉婆镇或下龙市。', '从住处就近选一趟兰夏湾或下龙湾游船。', '住吉婆就走国家公园，住下龙可在白斋海边和市区逛半天。', '早餐后返河内或海防，给轮渡和道路接驳留缓冲。'],
    foods: [
      { title: '炸鱿鱼饼 · Chả Mực', text: '下龙常见吃法是配糯米或越式蒸米卷。' },
      { title: '海湾炭烤海鲜', text: '挑蛤、鱿鱼或鱼问当日市价，按当地做法清蒸或炭烤。' },
    ],
    arrival: [
      { title: '河内 HAN 或海防 HPH 前往海湾', text: '去下龙市可走公路。去吉婆要另查含渡轮的联运票和报到点。' },
      { title: '核对游船码头', text: '下龙湾常从团洲或下龙市其他码头出发，吉婆通常从本别码头去兰夏湾。以预订票为准。' },
    ],
    stays: [
      { title: '下龙市白斋', text: '住宿与餐馆集中，适合选从下龙市出发的一日船。', map: 'Bai Chay, Ha Long' },
      { title: '吉婆镇', text: '适合想游兰夏湾和走岛上步道，寄存行李和码头接驳先与酒店确认。', map: 'Cat Ba Town, Hai Phong' },
    ],
    costs: { lodging: [330, 930], food: [200, 500], transport: [200, 560], activities: [280, 730] },
    budgetNote: '从河内或海防接驳起算，含一次日间游船。游船含餐、门票时不再重复加；船宿另计。',
    sources: [
      { label: '越南旅游局 · 下龙湾与吉婆岛', url: 'https://vietnam.travel/things-to-do/what-to-do-in-ha-long-bay/' },
      { label: '越南旅游局 · 吉婆岛与兰夏湾', url: 'https://vietnam.travel/things-to-do/nature-culture-and-adventure-vietnam-top-5-beach-islands/' },
      vietnamWeather,
    ],
    verified: reviewedOn,
  },
];
