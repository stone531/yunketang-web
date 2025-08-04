/**
 * 全局注册自定义组件
 * @param app
 */

import EduImage from '@/components/EduImage'
import EduAvatar from '@/components/EduAvatar'

export function setupCustomComponents(app) {
  app.component('edu-image', EduImage)
  app.component('edu-avatar', EduAvatar)
}
