const restaurants = [
  {
    id: 'r001', name: '潮发潮汕牛肉火锅', category: '火锅', sub: '牛肉火锅', distance: 100,
    walk: 3, rating: 4.7, price: 65, tags: ['近', '适合聊天', '评分高'], reason: '离公司最近，适合两人边吃边聊。', favorite: false
  },
  {
    id: 'r002', name: '芈重山老火锅', category: '火锅', sub: '四川火锅', distance: 450,
    walk: 8, rating: 4.6, price: 78, tags: ['重口', '氛围热闹', '适合多人'], reason: '适合今天想吃重口的人，午餐时段翻台快。', favorite: false
  },
  {
    id: 'r003', name: '一碗好面', category: '粉面', sub: '汤粉面', distance: 260,
    walk: 5, rating: 4.5, price: 32, tags: ['出餐快', '适合一人食', '预算友好'], reason: '适合午休时间紧张的新员工快速解决午餐。', favorite: true
  },
  {
    id: 'r004', name: '绿盒轻食', category: '轻食', sub: '沙拉轻食', distance: 620,
    walk: 11, rating: 4.4, price: 42, tags: ['清淡', '少油', '安静'], reason: '环境安静，适合轻聊天或自己吃。', favorite: false
  },
  {
    id: 'r005', name: '楼下咖啡简餐', category: '轻食', sub: '咖啡简餐', distance: 180,
    walk: 4, rating: 4.3, price: 48, tags: ['咖啡', '轻松', '可办公'], reason: '适合低压力聊天，离公司近。', favorite: false
  }
];

const partners = [
  {
    name: '小林', title: '产品助理', avatar: '林', want: '火锅', time: '12:00–14:00', score: 89,
    tags: ['火锅', '麻辣', 'PPT', '摄影', '轻聊天'], reason: '你们都想吃火锅，午休时间重合 90 分钟，预算相近。'
  },
  {
    name: '阿周', title: '前端工程师', avatar: '周', want: '汤粉面', time: '12:30–14:00', score: 82,
    tags: ['粉面', '不吃香菜', 'AI工具', '安静吃饭'], reason: '你们都偏好出餐快的餐厅，也都不希望午餐聊太多工作。'
  },
  {
    name: 'Mia', title: '品牌设计师', avatar: 'M', want: '咖啡简餐', time: '12:00–13:30', score: 86,
    tags: ['咖啡', '轻食', '空间设计', '可聊兴趣'], reason: '你们的兴趣标签相近，适合用设计和 AI 工具作为破冰话题。'
  }
];
