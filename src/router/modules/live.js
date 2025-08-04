import LayoutLiveAgora from '@/views/live/agora'
const live = [
  {
    path: '/live/agora',
    component: LayoutLiveAgora,
    children: [
      {
        path: 'big-class',
        name: 'agora-big-class',
        component: () => import('@/views/live/agora/big-class'),
        meta: { title: '大班课', needLogin: true }
      },
      {
        path: 'small-class',
        name: 'agora-small-class',
        component: () => import('@/views/live/agora/small-class'),
        meta: { title: '小班课', needLogin: true }
      },
      {
        path: 'one-to-one',
        name: 'agora-one-to-one',
        component: () => import('@/views/live/agora/one-to-one'),
        meta: { title: '小班课', needLogin: true }
      }
    ]
  },
  {
    path: '/live/cc/big-class',
    name: 'cc-big-class',
    component: () => import('@/views/live/cc/big-class'),
    meta: { title: '大班课', needLogin: true }
  },
  {
    path: '/live/cc/replay-big',
    name: 'cc-replay-big',
    component: () => import('@/views/live/cc/replay-big'),
    meta: { title: '大班课', needLogin: true }
  },
  {
    path: '/live/cc',
    name: 'cc-live',
    component: () => import('@/views/live/cc/index'),
    meta: { title: '直播', needLogin: true }
  }
]
export default live
