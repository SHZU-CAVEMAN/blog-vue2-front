export default {
  state: {
    siteName: "",
    avatarUrl: "",
    faviconUrl: "",
    introShowAvatar: false,
    introShowText: false,
    introText: "",
    introSource: "",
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
      state.introShowAvatar = data.introShowAvatar;
      state.introShowText = data.introShowText;
      state.introText = data.introText;
      state.introSource = data.introSource;
    },
  },
};
