export default ({ http }) => ({
  
  // 证书查询
  getCert(query, response, error) {
    return http.post(`/course/base/verification/cert`, query, response, error)
  },

  // 证书详情
  getCertDetail(query, response, error) {
    return http.get('/course/base/verification/cert/detail', query, response)
  }
})
