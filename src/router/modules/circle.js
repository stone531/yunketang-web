import Layout from '@/layouts'
const user = [
  {
    path: '/circle',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'circle',
        component: () => import('@/views/circle/index'),
        meta: { title: '学友圈', needLogin: false }
      }
    ]
  }
]

export default user
