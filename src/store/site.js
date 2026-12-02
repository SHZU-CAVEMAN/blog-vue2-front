export default {
  state: {
    siteName: "",
    avatarUrl: "",
    faviconUrl: "",
  },
  actions: {
    setSite({ commit }, data) {
      commit("setSite", data);
    },
  },
  mutations: {
    setSite(state, data) {
      state.siteName = data.siteName;
      state.avatarUrl = data.avatarUrl;
      state.faviconUrl = data.faviconUrl;
    },
  },
};
