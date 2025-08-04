const routeName = 'verification'
const verification = [
  {
    path: '/verification/index',
    component: () => import('@/views/verification/components/index'),
    redirect: '/verification',
    name: routeName,
    children: [
      {
        path: '',
        name: routeName,
        component: () => import('@/views/verification/index'),
        meta: { title: '证书核验', key: 'verification', needLogin: false }
      },

    ]
  },
  {
    path: '/verification/cert',
    component: () => import('@/layouts'),    
    name: routeName,
    children: [
      {
        path: ':id',
        name: routeName,
        component: () => import('@/views/verification/cert'),
        meta: { title: '证书查看', key: 'verification', needLogin: false }
      },

    ]
  }
]

export default verification
