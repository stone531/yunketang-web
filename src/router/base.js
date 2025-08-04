/**
 * 错误页面
 */
const errorPage = [
  {
    path: '*',
    component: () => import('@/views/public/404')
  }
]

// 重新组织后导出
export default [...errorPage]
