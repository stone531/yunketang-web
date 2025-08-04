/*
 * 人脸识别
 */

export default {
  namespaced: true,
  state: {
    visible: false // 窗口
  },
  getters: {
    getVisible(state) {
      return state.visible
    }
  },
  mutations: {
    inVisible(state, visible) {
      state.visible = visible
    }
  },
  actions: {
    setVisible({ commit }, visible) {
      commit('inVisible', visible)
    }
  }
}
