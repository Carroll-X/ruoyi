-- Anime.js 示例模块菜单数据
-- 菜单 ID 从 3000 开始，避免与现有菜单 ID 冲突

-- 一级菜单：Anime.js 示例
INSERT INTO sys_menu VALUES('3000', 'Anime.js示例', '0', '5', 'animejs', null, '', '', 1, 0, 'M', '0', '0', '', 'animation', 'admin', sysdate(), '', null, 'Anime.js动画库示例目录');

-- 二级菜单：FPS 参数示例
INSERT INTO sys_menu VALUES('3001', 'FPS参数示例', '3000', '1', 'fps', 'animejs/fps/index', '', '', 1, 0, 'C', '0', '0', 'animejs:fps:list', 'video', 'admin', sysdate(), '', null, 'Anime.js Engine FPS参数示例');

-- 按钮权限
INSERT INTO sys_menu VALUES('3002', 'FPS查询', '3001', '1', '', '', '', '', 1, 0, 'F', '0', '0', 'animejs:fps:query', '#', 'admin', sysdate(), '', null, '');
INSERT INTO sys_menu VALUES('3003', 'FPS播放控制', '3001', '2', '', '', '', '', 1, 0, 'F', '0', '0', 'animejs:fps:toggle', '#', 'admin', sysdate(), '', null, '');
INSERT INTO sys_menu VALUES('3004', 'FPS设置', '3001', '3', '', '', '', '', 1, 0, 'F', '0', '0', 'animejs:fps:set', '#', 'admin', sysdate(), '', null, '');

-- 为管理员角色授权
INSERT INTO sys_role_menu VALUES('1', '3000');
INSERT INTO sys_role_menu VALUES('1', '3001');
INSERT INTO sys_role_menu VALUES('1', '3002');
INSERT INTO sys_role_menu VALUES('1', '3003');
INSERT INTO sys_role_menu VALUES('1', '3004');