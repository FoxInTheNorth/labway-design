/**
 * GMP车间管理系统 - 车间总览看板数据 v3
 * 2个车间、6大类设备、共60个设备、分钟级时序数据
 * 设备包含位置信息，报警区分上限/下限
 */

// 车间列表
const workshopList = [
    { id: 1, name: "原料药车间", code: "RAW" },
    { id: 2, name: "制剂车间", code: "PREP" }
];

// 设备分类（仅保留4个核心环境分类用于统计卡片）
const deviceCategories = [
    { id: "temp", name: "温度传感器", icon: "thermometer-simple", color: "#f56c6c" },
    { id: "humi", name: "湿度传感器", icon: "drop-half", color: "#409eff" },
    { id: "pres", name: "压差计", icon: "arrows-out", color: "#67c23a" },
    { id: "clean", name: "洁净度计", icon: "shield-check", color: "#e6a23c" },
    { id: "wind", name: "风速仪", icon: "wind", color: "#9b59b6" },
    { id: "other", name: "其他环境设备", icon: "circles-three", color: "#1abc9c" }
];

// 设备模板定义（含位置信息）
const deviceTemplates = {
    1: [ // 原料药车间
        // 温度传感器
        { name: "反应釜温度", category: "temp", unit: "℃", location: "原料药车间-2楼-反应区A", min: 60, max: 85, normalMin: 65, normalMax: 80 },
        { name: "干燥机温度", category: "temp", unit: "℃", location: "原料药车间-2楼-干燥间", min: 40, max: 70, normalMin: 45, normalMax: 65 },
        { name: "结晶罐温度", category: "temp", unit: "℃", location: "原料药车间-3楼-结晶区", min: 5, max: 25, normalMin: 8, normalMax: 20 },
        { name: "原料储罐温度", category: "temp", unit: "℃", location: "原料药车间-1楼-原料库", min: 15, max: 35, normalMin: 18, normalMax: 30 },
        { name: "管道温度", category: "temp", unit: "℃", location: "原料药车间-2楼-管道层", min: 20, max: 60, normalMin: 25, normalMax: 55 },
        // 湿度传感器
        { name: "原料药车间湿度", category: "humi", unit: "%", location: "原料药车间-2楼-主生产区", min: 30, max: 70, normalMin: 35, normalMax: 60 },
        { name: "干燥间湿度", category: "humi", unit: "%", location: "原料药车间-2楼-干燥间", min: 10, max: 40, normalMin: 15, normalMax: 35 },
        { name: "称量间湿度", category: "humi", unit: "%", location: "原料药车间-1楼-称量室", min: 35, max: 65, normalMin: 40, normalMax: 60 },
        { name: "结晶间湿度", category: "humi", unit: "%", location: "原料药车间-3楼-结晶区", min: 40, max: 70, normalMin: 45, normalMax: 65 },
        { name: "中间品库湿度", category: "humi", unit: "%", location: "原料药车间-1楼-中间品库", min: 30, max: 55, normalMin: 35, normalMax: 50 },
        // 压差计
        { name: "原料药车间压差", category: "pres", unit: "Pa", location: "原料药车间-2楼-主入口", min: 8, max: 18, normalMin: 10, normalMax: 15 },
        { name: "洁净走廊压差", category: "pres", unit: "Pa", location: "原料药车间-2楼-洁净走廊", min: 5, max: 15, normalMin: 8, normalMax: 12 },
        { name: "更衣室压差", category: "pres", unit: "Pa", location: "原料药车间-1楼-更衣室", min: 5, max: 12, normalMin: 6, normalMax: 10 },
        { name: "缓冲间压差", category: "pres", unit: "Pa", location: "原料药车间-2楼-缓冲间B", min: 8, max: 18, normalMin: 10, normalMax: 15 },
        { name: "物料通道压差", category: "pres", unit: "Pa", location: "原料药车间-1楼-物料通道", min: 5, max: 15, normalMin: 8, normalMax: 12 },
        // 洁净度计
        { name: "A级洁净区", category: "clean", unit: "个/m³", location: "原料药车间-2楼-A级区", min: 0, max: 4000, normalMin: 0, normalMax: 3520 },
        { name: "B级洁净区", category: "clean", unit: "个/m³", location: "原料药车间-2楼-B级区", min: 0, max: 400000, normalMin: 0, normalMax: 352000 },
        { name: "C级洁净区", category: "clean", unit: "个/m³", location: "原料药车间-3楼-C级区", min: 0, max: 4000000, normalMin: 0, normalMax: 3520000 },
        { name: "D级洁净区", category: "clean", unit: "个/m³", location: "原料药车间-1楼-D级区", min: 0, max: 40000000, normalMin: 0, normalMax: 35200000 },
        { name: "一般生产区", category: "clean", unit: "个/m³", location: "原料药车间-1楼-一般区", min: 0, max: 50000000, normalMin: 0, normalMax: 35200000 },
        // 风速仪
        { name: "送风风速", category: "wind", unit: "m/s", location: "原料药车间-2楼-送风口A", min: 0.2, max: 0.8, normalMin: 0.36, normalMax: 0.54 },
        { name: "回风风速", category: "wind", unit: "m/s", location: "原料药车间-2楼-回风口B", min: 0.2, max: 0.7, normalMin: 0.3, normalMax: 0.6 },
        { name: "排风风速", category: "wind", unit: "m/s", location: "原料药车间-3楼-排风口", min: 0.3, max: 1.0, normalMin: 0.4, normalMax: 0.8 },
        { name: "FFU风速", category: "wind", unit: "m/s", location: "原料药车间-2楼-FFU机组", min: 0.3, max: 0.6, normalMin: 0.36, normalMax: 0.54 },
        { name: "层流罩风速", category: "wind", unit: "m/s", location: "原料药车间-2楼-层流罩C", min: 0.3, max: 0.5, normalMin: 0.36, normalMax: 0.45 },
        // 其他
        { name: "照度计", category: "other", unit: "Lux", location: "原料药车间-2楼-主生产区", min: 200, max: 500, normalMin: 300, normalMax: 450 },
        { name: "噪声计", category: "other", unit: "dB", location: "原料药车间-2楼-设备间", min: 50, max: 80, normalMin: 55, normalMax: 75 },
        { name: "微压差", category: "other", unit: "Pa", location: "原料药车间-3楼-称量室", min: 0, max: 5, normalMin: 0.5, normalMax: 3 },
        { name: "露点仪", category: "other", unit: "℃", location: "原料药车间-2楼-干燥间", min: -20, max: 10, normalMin: -15, normalMax: 5 },
        { name: "CO2浓度", category: "other", unit: "ppm", location: "原料药车间-2楼-洁净区", min: 350, max: 1000, normalMin: 400, normalMax: 800 }
    ],
    2: [ // 制剂车间
        { name: "配液罐温度", category: "temp", unit: "℃", location: "制剂车间-2楼-配液间", min: 15, max: 30, normalMin: 18, normalMax: 26 },
        { name: "灭菌柜温度", category: "temp", unit: "℃", location: "制剂车间-1楼-灭菌间", min: 100, max: 135, normalMin: 115, normalMax: 125 },
        { name: "冻干机温度", category: "temp", unit: "℃", location: "制剂车间-3楼-冻干间", min: -50, max: 0, normalMin: -45, normalMax: -10 },
        { name: "包装线温度", category: "temp", unit: "℃", location: "制剂车间-1楼-包装线A", min: 18, max: 28, normalMin: 20, normalMax: 25 },
        { name: "成品库温度", category: "temp", unit: "℃", location: "制剂车间-1楼-成品库", min: 15, max: 30, normalMin: 18, normalMax: 25 },
        { name: "配液间湿度", category: "humi", unit: "%", location: "制剂车间-2楼-配液间", min: 30, max: 65, normalMin: 35, normalMax: 60 },
        { name: "灌装间湿度", category: "humi", unit: "%", location: "制剂车间-2楼-灌装间", min: 25, max: 55, normalMin: 30, normalMax: 50 },
        { name: "外包间湿度", category: "humi", unit: "%", location: "制剂车间-1楼-外包间", min: 35, max: 70, normalMin: 40, normalMax: 65 },
        { name: "内包间湿度", category: "humi", unit: "%", location: "制剂车间-2楼-内包间", min: 25, max: 50, normalMin: 30, normalMax: 45 },
        { name: "质检间湿度", category: "humi", unit: "%", location: "制剂车间-3楼-质检间", min: 30, max: 60, normalMin: 35, normalMax: 55 },
        { name: "洁净生产区压差", category: "pres", unit: "Pa", location: "制剂车间-2楼-洁净区入口", min: 8, max: 18, normalMin: 10, normalMax: 15 },
        { name: "灌装间压差", category: "pres", unit: "Pa", location: "制剂车间-2楼-灌装间入口", min: 10, max: 20, normalMin: 12, normalMax: 18 },
        { name: "气闸室压差", category: "pres", unit: "Pa", location: "制剂车间-2楼-气闸室", min: 5, max: 15, normalMin: 8, normalMax: 12 },
        { name: "人流通道压差", category: "pres", unit: "Pa", location: "制剂车间-1楼-人流通道", min: 5, max: 12, normalMin: 6, normalMax: 10 },
        { name: "物流通道压差", category: "pres", unit: "Pa", location: "制剂车间-1楼-物流通道", min: 5, max: 15, normalMin: 8, normalMax: 12 },
        { name: "A级灌装区", category: "clean", unit: "个/m³", location: "制剂车间-2楼-A级灌装区", min: 0, max: 4000, normalMin: 0, normalMax: 3520 },
        { name: "B级背景区", category: "clean", unit: "个/m³", location: "制剂车间-2楼-B级背景区", min: 0, max: 400000, normalMin: 0, normalMax: 352000 },
        { name: "C级一般区", category: "clean", unit: "个/m³", location: "制剂车间-3楼-C级区", min: 0, max: 4000000, normalMin: 0, normalMax: 3520000 },
        { name: "D级辅助区", category: "clean", unit: "个/m³", location: "制剂车间-1楼-D级区", min: 0, max: 40000000, normalMin: 0, normalMax: 35200000 },
        { name: "外包装区", category: "clean", unit: "个/m³", location: "制剂车间-1楼-外包装区", min: 0, max: 50000000, normalMin: 0, normalMax: 35200000 },
        { name: "洁净送风", category: "wind", unit: "m/s", location: "制剂车间-2楼-洁净送风口", min: 0.3, max: 0.6, normalMin: 0.36, normalMax: 0.54 },
        { name: "局部排风", category: "wind", unit: "m/s", location: "制剂车间-2楼-局部排风口", min: 0.4, max: 1.2, normalMin: 0.5, normalMax: 1.0 },
        { name: "新风送风", category: "wind", unit: "m/s", location: "制剂车间-1楼-新风机组", min: 0.2, max: 0.8, normalMin: 0.3, normalMax: 0.6 },
        { name: "回风口风速", category: "wind", unit: "m/s", location: "制剂车间-2楼-回风口A", min: 0.2, max: 0.6, normalMin: 0.3, normalMax: 0.5 },
        { name: "层流风速", category: "wind", unit: "m/s", location: "制剂车间-2楼-层流区", min: 0.36, max: 0.54, normalMin: 0.36, normalMax: 0.54 },
        { name: "生产区照度", category: "other", unit: "Lux", location: "制剂车间-2楼-主生产区", min: 200, max: 500, normalMin: 300, normalMax: 450 },
        { name: "洁净区噪声", category: "other", unit: "dB", location: "制剂车间-2楼-洁净区", min: 50, max: 75, normalMin: 55, normalMax: 70 },
        { name: "称量室微压差", category: "other", unit: "Pa", location: "制剂车间-2楼-称量室", min: 0, max: 3, normalMin: 0.5, normalMax: 2 },
        { name: "干燥间露点", category: "other", unit: "℃", location: "制剂车间-3楼-干燥间", min: -30, max: 0, normalMin: -25, normalMax: -5 },
        { name: "洁净室CO2", category: "other", unit: "ppm", location: "制剂车间-2楼-洁净区B", min: 350, max: 900, normalMin: 400, normalMax: 700 }
    ]
};

// 判断设备状态：区分正常、超上限、低于下限、离线
function judgeDeviceStatus(value, normalMin, normalMax) {
    if (value > normalMax) return "alarm_upper";
    if (value < normalMin) return "alarm_lower";
    return "online";
}

// 生成时序数据
function generateTimeSeries(baseValue, min, max, normalMin, normalMax, anomalyRate) {
    anomalyRate = anomalyRate || 0.02;
    const points = [];
    const now = new Date();
    now.setHours(now.getHours(), 0, 0, 0);
    const startTime = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    let value = baseValue;
    for (let i = 0; i < 1440; i++) {
        const time = new Date(startTime.getTime() + i * 60 * 1000);
        const timeStr = `${String(time.getHours()).padStart(2, "0")}:${String(time.getMinutes()).padStart(2, "0")}`;

        const range = max - min;
        const step = range * 0.02;
        value += (Math.random() - 0.5) * step;

        const mid = (normalMin + normalMax) / 2;
        value += (mid - value) * 0.01;

        if (Math.random() < anomalyRate) {
            value = Math.random() < 0.5 ? min + range * 0.05 : max - range * 0.05;
        }

        value = Math.max(min, Math.min(max, value));
        points.push({ time: timeStr, value: Math.round(value * 100) / 100 });
    }
    return points;
}

// 为每个车间生成完整设备数据
function generateWorkshopDevices(workshopId) {
    const templates = deviceTemplates[workshopId];
    const devices = [];
    let deviceId = workshopId * 100;

    templates.forEach((tpl) => {
        deviceId++;
        const baseValue = (tpl.normalMin + tpl.normalMax) / 2;
        const ts = generateTimeSeries(baseValue, tpl.min, tpl.max, tpl.normalMin, tpl.normalMax);
        const latestVal = ts[ts.length - 1].value;
        const isOffline = Math.random() < 0.05;
        let status = isOffline ? "offline" : judgeDeviceStatus(latestVal, tpl.normalMin, tpl.normalMax);

        devices.push({
            id: deviceId,
            workshopId: workshopId,
            name: tpl.name,
            category: tpl.category,
            unit: tpl.unit,
            location: tpl.location,
            min: tpl.min,
            max: tpl.max,
            normalMin: tpl.normalMin,
            normalMax: tpl.normalMax,
            status: status,
            timeSeries: ts
        });
    });
    return devices;
}

// 完整数据结构
const workshopData = {
    workshops: workshopList,
    categories: deviceCategories,
    devices: {
        1: generateWorkshopDevices(1),
        2: generateWorkshopDevices(2)
    },
    alarmRecords: [
        { id: 1, workshopId: 1, deviceName: "反应釜温度", type: "温度超标", alarmType: "upper", value: 86.2, threshold: 85, time: "2025-11-11 10:30:00", status: "待处理" },
        { id: 2, workshopId: 1, deviceName: "干燥间湿度", type: "湿度超标", alarmType: "upper", value: 38.5, threshold: 35, time: "2025-11-11 09:15:00", status: "已处理" },
        { id: 3, workshopId: 2, deviceName: "灌装间压差", type: "压差偏低", alarmType: "lower", value: 9.8, threshold: 10, time: "2025-11-11 08:45:00", status: "待处理" },
        { id: 4, workshopId: 2, deviceName: "A级灌装区", type: "洁净度超标", alarmType: "upper", value: 3680, threshold: 3520, time: "2025-11-10 16:20:00", status: "已处理" },
        { id: 5, workshopId: 1, deviceName: "洁净走廊压差", type: "压差偏低", alarmType: "lower", value: 7.2, threshold: 8, time: "2025-11-10 14:10:00", status: "已处理" }
    ],
    userInfo: {
        name: "张超",
        department: "GMP车间管理部",
        role: "车间主管"
    }
};