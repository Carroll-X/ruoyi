-- Anime.js 菜单图标修复脚本
-- 用途：更新现有菜单的图标为系统可用的 SVG 图标名
-- 执行前请确认菜单 ID 3000-3097 存在

-- 3090: Animatable - video-play → eye
UPDATE sys_menu SET icon = 'eye' WHERE menu_id = '3090';

-- 3091: Layout布局 - grid → list
UPDATE sys_menu SET icon = 'list' WHERE menu_id = '3091';

-- 3092: Scope作用域 - full-screen → fullscreen
UPDATE sys_menu SET icon = 'fullscreen' WHERE menu_id = '3092';

-- 3093: Events事件 - notification → bell
UPDATE sys_menu SET icon = 'bell' WHERE menu_id = '3093';

-- 3095: Engine引擎 - cpu → monitor
UPDATE sys_menu SET icon = 'monitor' WHERE menu_id = '3095';

-- 3096: Adapters适配器 - share → people
UPDATE sys_menu SET icon = 'people' WHERE menu_id = '3096';

-- 为 3097 FPS帧率 添加图标
UPDATE sys_menu SET icon = 'dashboard' WHERE menu_id = '3097';

-- 为 3000 父菜单添加图标
UPDATE sys_menu SET icon = 'edit' WHERE menu_id = '3000';
