/* ========== 首页数据 ========== */
var PORTAL_DATA = {
    /* Hero Banner 轮播 */
    banners: [
        {
            id: 1,
            title: "淮海医学科技创新中心",
            subtitle: "集临床研究、技术创新与成果转化为一体的高端科研平台",
            image: "../../assets/背景2.png",
            link: "../about/about_v1.html?section=intro"
        },
        {
            id: 2,
            title: "细胞治疗 · 器官移植 · 肿瘤治疗",
            subtitle: "聚焦前沿医学领域，推动医学新技术从实验室走向临床应用",
            image: "../../assets/宣传1.jpg",
            link: "../research/research_v1.html?section=frontier"
        },
        {
            id: 3,
            title: "五大核心支撑体系",
            subtitle: "健康医疗大数据中心 · 科技创新与公共服务中心 · 临床研究与医学转化中心 · 生物样本中心 · 精准医学中心",
            image: "../../assets/宣传13.jpg",
            link: "../centers/centers_v1.html"
        },
        {
            id: 4,
            title: "高端科研设备共享平台",
            subtitle: "配备流式细胞仪、细胞能量代谢仪、蛋白纯化系统等大型设备，助力科研创新",
            image: "../../assets/宣传5.jpg",
            link: "../resources/resources_v1.html"
        },
        {
            id: 5,
            title: "B+A级GMP车间",
            subtitle: "建有B+A级GMP车间和临床成果转化中心，推动医学新技术从实验室走向临床应用",
            image: "../../assets/宣传14.jpg",
            link: "../centers/centers_v1.html?center=clinical"
        }
    ],

    /* 通知公告 */
    notices: [
        { id: 1, title: "关于开展2026年度科研项目申报的通知", date: "2026-05-15", category: "通知公告" },
        { id: 2, title: "GMP车间五一假期安排通知", date: "2026-04-28", category: "通知公告" },
        { id: 3, title: "中心大型仪器设备使用培训报名开启", date: "2026-04-20", category: "中心动态" },
        { id: 4, title: "关于征集2026年度科技创新项目建议的通知", date: "2026-04-15", category: "通知公告" },
        { id: 5, title: "实验室安全检查通报（第8期）", date: "2026-04-10", category: "中心动态" }
    ],

    /* 科技年鉴 - 核心数据 */
    annualStats: [
        { label: "发表论文", value: 326, unit: "篇", icon: "ph-file-text" },
        { label: "发明专利", value: 58, unit: "项", icon: "ph-seal-check" },
        { label: "科研项目", value: 89, unit: "项", icon: "ph-folder-open" },
        { label: "科研经费", value: 4200, unit: "万元", icon: "ph-currency-circle-dollar" },
        { label: "成果转化", value: 15, unit: "项", icon: "ph-arrows-clockwise" },
        { label: "研究生培养", value: 128, unit: "人", icon: "ph-graduation-cap" }
    ],

    /* 研究前沿 */
    frontiers: [
        {
            id: 1,
            title: "CAR-T细胞治疗在血液肿瘤中的临床研究进展",
            summary: "本中心联合血液科开展的CAR-T细胞治疗项目，已在急性淋巴细胞白血病治疗中取得突破性进展，完全缓解率达85%以上。",
            tag: "细胞治疗",
            date: "2026-05-10",
            image: "../../assets/前沿1.png"
        },
        {
            id: 2,
            title: "器官移植免疫耐受新策略",
            summary: "通过调控调节性T细胞功能，探索建立移植免疫耐受的新方法，为降低移植后排斥反应提供理论依据。",
            tag: "器官移植",
            date: "2026-05-05",
            image: "../../assets/前沿2.png"
        },
        {
            id: 3,
            title: "基于多组学的肿瘤精准治疗研究",
            summary: "整合基因组学、转录组学和蛋白质组学数据，构建肿瘤精准治疗决策模型，推动个体化治疗方案的制定。",
            tag: "精准医学",
            date: "2026-04-28",
            image: "../../assets/前沿3.png"
        },
        {
            id: 4,
            title: "新型纳米药物载体在肿瘤靶向治疗中的应用",
            summary: "利用纳米材料制备技术，研发具有肿瘤靶向功能的药物递送系统，提高药物疗效并降低毒副作用。",
            tag: "肿瘤治疗",
            date: "2026-04-20",
            image: "../../assets/前沿4.png"
        },
        {
            id: 5,
            title: "细胞能量代谢分析技术在肿瘤研究中的应用",
            summary: "利用高通量细胞能量代谢分析技术，揭示肿瘤细胞代谢重编程机制，为肿瘤代谢治疗提供新靶点。",
            tag: "肿瘤治疗",
            date: "2026-04-12",
            image: "../../assets/前沿5.jpg"
        }
    ],

    /* 新闻动态 */
    news: [
        {
            id: 1,
            title: "淮海医学科技创新中心获批省级重点实验室",
            summary: "近日，安徽省科技厅正式批准依托淮海医学科技创新中心建设省级重点实验室，标志着中心科研平台建设迈上新台阶。",
            date: "2026-05-12",
            image: "../../assets/新闻1.png"
        },
        {
            id: 2,
            title: "中心举办2026年学术年会",
            summary: "4月28日至29日，淮海医学科技创新中心2026年学术年会成功召开，来自苏皖鲁豫四省的200余名科研人员参会。",
            date: "2026-04-30",
            image: "../../assets/新闻2.png"
        },
        {
            id: 3,
            title: "GMP车间正式投入使用",
            summary: "中心新建的B+A级GMP车间已通过验收并正式投入使用，可满足细胞治疗产品的临床级生产需求。",
            date: "2026-04-18",
            image: "../../assets/新闻3.jpg"
        },
        {
            id: 4,
            title: "中心与复旦大学附属中山医院签署战略合作协议",
            summary: "双方将在器官移植、移植免疫等领域开展深度合作，共同推进临床研究与成果转化。",
            date: "2026-04-10",
            image: "../../assets/新闻4.png"
        },
        {
            id: 5,
            title: "国内首台高内涵亚细胞取样系统落户中心",
            summary: "该设备的引进将极大提升中心在细胞生物学领域的研究能力，为精准医学研究提供有力支撑。",
            date: "2026-03-25",
            image: "../../assets/新闻5.jpg"
        }
    ]
};