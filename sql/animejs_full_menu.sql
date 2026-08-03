-- Anime.js 完整示例菜单结构
-- 清除旧菜单数据
DELETE FROM sys_role_menu WHERE menu_id >= 3000;
DELETE FROM sys_menu WHERE menu_id >= 3000;

-- ===================== 一级菜单 =====================

-- 3000: Anime.js示例 (已存在)
-- 3010: Timer 计时器
-- 3020: Animation 动画
-- 3030: Timeline 时间轴
-- 3040: Draggable 拖拽
-- 3050: SVG 动画
-- 3060: Text 文本动画
-- 3070: Utilities 工具函数
-- 3080: Easings 缓动函数
-- 3090: Animatable 可动画对象
-- 3091: Layout 布局
-- 3092: Scope 作用域
-- 3093: Events 事件
-- 3094: WAAPI Web动画API
-- 3095: Engine 引擎
-- 3096: Adapters 适配器

-- ===================== Timer 计时器 =====================
INSERT INTO sys_menu VALUES('3010', 'Timer计时器', '3000', '2', 'timer', 'animejs/timer/index', '', '', 1, 0, 'C', '0', '0', 'animejs:timer:list', 'time', 'admin', sysdate(), '', null, 'Timer计时器示例');

-- ===================== Animation 动画 =====================
INSERT INTO sys_menu VALUES('3020', 'Animation动画', '3000', '3', 'animation', 'animejs/animation/index', '', '', 1, 0, 'C', '0', '0', 'animejs:animation:list', 'component', 'admin', sysdate(), '', null, 'Animation动画示例');

-- ===================== Timeline 时间轴 =====================
INSERT INTO sys_menu VALUES('3030', 'Timeline时间轴', '3000', '4', 'timeline', 'animejs/timeline/index', '', '', 1, 0, 'C', '0', '0', 'animejs:timeline:list', 'tree-table', 'admin', sysdate(), '', null, 'Timeline时间轴示例');

-- ===================== Draggable 拖拽 =====================
INSERT INTO sys_menu VALUES('3040', 'Draggable拖拽', '3000', '5', 'draggable', 'animejs/draggable/index', '', '', 1, 0, 'C', '0', '0', 'animejs:draggable:list', 'drag', 'admin', sysdate(), '', null, 'Draggable拖拽示例');

-- ===================== SVG 动画 =====================
INSERT INTO sys_menu VALUES('3050', 'SVG动画', '3000', '6', 'svg', 'animejs/svg/index', '', '', 1, 0, 'C', '0', '0', 'animejs:svg:list', 'chart', 'admin', sysdate(), '', null, 'SVG动画示例');

-- ===================== Text 文本动画 =====================
INSERT INTO sys_menu VALUES('3060', 'Text文本动画', '3000', '7', 'text', 'animejs/text/index', '', '', 1, 0, 'C', '0', '0', 'animejs:text:list', 'message', 'admin', sysdate(), '', null, 'Text文本动画示例');

-- ===================== Utilities 工具函数 =====================
INSERT INTO sys_menu VALUES('3070', 'Utilities工具', '3000', '8', 'utilities', 'animejs/utilities/index', '', '', 1, 0, 'C', '0', '0', 'animejs:utilities:list', 'tool', 'admin', sysdate(), '', null, 'Utilities工具函数示例');

-- ===================== Easings 缓动函数 =====================
INSERT INTO sys_menu VALUES('3080', 'Easings缓动', '3000', '9', 'easings', 'animejs/easings/index', '', '', 1, 0, 'C', '0', '0', 'animejs:easings:list', 'chart', 'admin', sysdate(), '', null, 'Easings缓动函数示例');

-- ===================== Animatable 可动画对象 =====================
INSERT INTO sys_menu VALUES('3090', 'Animatable', '3000', '10', 'animatable', 'animejs/animatable/index', '', '', 1, 0, 'C', '0', '0', 'animejs:animatable:list', 'video-play', 'admin', sysdate(), '', null, 'Animatable可动画对象示例');

-- ===================== Layout 布局 =====================
INSERT INTO sys_menu VALUES('3091', 'Layout布局', '3000', '11', 'layout', 'animejs/layout/index', '', '', 1, 0, 'C', '0', '0', 'animejs:layout:list', 'grid', 'admin', sysdate(), '', null, 'Layout布局动画示例');

-- ===================== Scope 作用域 =====================
INSERT INTO sys_menu VALUES('3092', 'Scope作用域', '3000', '12', 'scope', 'animejs/scope/index', '', '', 1, 0, 'C', '0', '0', 'animejs:scope:list', 'full-screen', 'admin', sysdate(), '', null, 'Scope作用域示例');

-- ===================== Events 事件 =====================
INSERT INTO sys_menu VALUES('3093', 'Events事件', '3000', '13', 'events', 'animejs/events/index', '', '', 1, 0, 'C', '0', '0', 'animejs:events:list', 'notification', 'admin', sysdate(), '', null, 'Events事件示例');

-- ===================== WAAPI Web动画API =====================
INSERT INTO sys_menu VALUES('3094', 'WAAPI', '3000', '14', 'waapi', 'animejs/waapi/index', '', '', 1, 0, 'C', '0', '0', 'animejs:waapi:list', 'link', 'admin', sysdate(), '', null, 'WAAPI Web动画API示例');

-- ===================== Engine 引擎 =====================
INSERT INTO sys_menu VALUES('3095', 'Engine引擎', '3000', '15', 'engine', 'animejs/engine/index', '', '', 1, 0, 'C', '0', '0', 'animejs:engine:list', 'cpu', 'admin', sysdate(), '', null, 'Engine引擎参数示例');

-- ===================== Adapters 适配器 =====================
INSERT INTO sys_menu VALUES('3096', 'Adapters适配器', '3000', '16', 'adapters', 'animejs/adapters/index', '', '', 1, 0, 'C', '0', '0', 'animejs:adapters:list', 'share', 'admin', sysdate(), '', null, 'Adapters适配器示例');

-- ===================== 授权给admin角色 =====================
INSERT INTO sys_role_menu VALUES ('1', '3010');
INSERT INTO sys_role_menu VALUES ('1', '3020');
INSERT INTO sys_role_menu VALUES ('1', '3030');
INSERT INTO sys_role_menu VALUES ('1', '3040');
INSERT INTO sys_role_menu VALUES ('1', '3050');
INSERT INTO sys_role_menu VALUES ('1', '3060');
INSERT INTO sys_role_menu VALUES ('1', '3070');
INSERT INTO sys_role_menu VALUES ('1', '3080');
INSERT INTO sys_role_menu VALUES ('1', '3090');
INSERT INTO sys_role_menu VALUES ('1', '3091');
INSERT INTO sys_role_menu VALUES ('1', '3092');
INSERT INTO sys_role_menu VALUES ('1', '3093');
INSERT INTO sys_role_menu VALUES ('1', '3094');
INSERT INTO sys_role_menu VALUES ('1', '3095');
INSERT INTO sys_role_menu VALUES ('1', '3096');