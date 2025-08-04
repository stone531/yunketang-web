export default ({ http }) => ({
  /**
   * @description 首页
   * @param {Object} data 携带的信息
   */
  getHomeInfo(data, response, error) {
    return http.get('/home', data, response, error)
  },
  /**
   * @description 首页-模板
   */
  getHomeTemplate(response, error) {
    return http.get('/home/template', {}, response, error)
  },
  /**
   * @description 首页-分类课程
   */
  getHomeTemplateCatecourse(data, response, error) {
    return http.get('/home/template/catecourse', data, response, error, false)
  }
})
