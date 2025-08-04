const state = {
  title: ''
}

const mutations = {
  SET_PALY_KEY: (state, key) => {
    state.title = key
  }
}

export default {
  namespaced: true,
  state,
  mutations
}
