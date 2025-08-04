const state = {
  key: ''
}

const mutations = {
  SET_PALY_KEY: (state, key) => {
    state.key = key
  },
  SET_PALY_DEFAULT: state => {
    state.key = ''
  }
}

export default {
  namespaced: true,
  state,
  mutations
}
