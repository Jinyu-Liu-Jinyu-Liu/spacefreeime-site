// SpaceFree 官网唯一的开关。下载开放那天只改这一个文件。
// installerUrl 留空 = 还没开放：所有按钮跳报名页（signup/）。
// 填上安装包地址（比如 https://…/SpaceFree.pkg）= 已开放：所有按钮跳下载页，下载页自动开始下载并教用户用 Duke 邮箱激活。
window.SF_CONFIG = {
  installerUrl: "",
  version: ""          // 可选，比如 "0.7.16"，会显示在下载页
};
