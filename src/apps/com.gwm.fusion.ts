import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.gwm.fusion',
  name: '长城汽车',
  groups: [
    {
      key: 1,
      name: '功能类-点击蓝牙图标',
      desc: '进入首页后自动点击一次蓝牙状态图标, 蓝牙图标不是蓝色时才点击',
      fastQuery: true,
      actionMaximum: 1,
      resetMatch: 'app',
      activityIds: '.ui.main.MainActivity',
      rules: [
        {
          key: 0,
          matches: '[vid="fl_ble_sts"]',
          excludeMatches: '[vid="iv_control_type_blue"][visibleToUser=true]',
        },
      ],
      enable: true,
    },
    {
      key: 2,
      name: '功能类-关闭未搜索到车辆提示',
      desc: '点击蓝牙图标后未搜索到车辆的弹窗, 点击[我知道了]',
      fastQuery: true,
      resetMatch: 'app',
      rules: [
        {
          key: 0,
          anyMatches: '[vid="tv_content"][text^="未搜索到车辆"]',
          matches:
            '[vid="tv_green_bold_right"][text="我知道了"][visibleToUser=true]',
        },
      ],
      enable: true,
    },
  ],
});
