const { VUE_APP_TITLE, VUE_APP_ID, VUE_APP_KEY, VUE_APP_API } = process.env
// 配置信息
const localhref = `${window.location.protocol}//${window.location.host}`
const version = '1.0.0'
const setting = {
  v: version, // 版本号
  globAppId: VUE_APP_ID, // 应用id
  globAppKey: VUE_APP_KEY, // 应用key
  globTitle: VUE_APP_TITLE, // title 前缀
  globApiUrl: VUE_APP_API, // 接口地址
  globDeviceType: 'pc', // 端别
  globLocalHost: localhref, // 当前url
  appMoneySymbol: '￥' // 人民币符号
}
export default setting
