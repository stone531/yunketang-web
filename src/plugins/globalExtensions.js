/**
 * 全局注册自定义扩展
 * @param app
 */

// 动态管理HTML head信息
import VueMeta from 'vue-meta'
// 剪切板功能
import VueClipboard from 'vue-clipboard2'
// 动态改变title
import VueWechatTitle from 'vue-wechat-title'

export function setupGlobalExtensions(app) {
  app.use(VueMeta, {
    refreshOnceOnNavigation: true
  })
  app.use(VueClipboard)
  app.use(VueWechatTitle)
}
