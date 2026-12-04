<template>
  <div id="app" style="display: block;">
    <!-- 顶部导航栏 -->
    <navigation />
    <hr style="margin: 0;color:rgb(0, 0, 0)" />

    <a-back-top @click="click"/>
    <!-- 无 keep-alive：每次切换组件，再切回时重新创建。 -->
    <!-- keep-alive还是好，看样子还是应该把articlelist请求的数据保存在store中。 -->
    <!-- 以下：home组件 -->
    <keep-alive>
      <!-- 评论数据已统一放到 Vuex，这里不再通过 props 透传。 -->
      <router-view></router-view>
    </keep-alive>

  </div>
</template>

<script>
import navigation from './views/navigation.vue'

export default {
  name: 'App',
  components: {
    navigation,
  },
  methods:{
    click(){
      // console.log('返回顶部',e.target)
      // window.scrollTo(0,0);
    },
    // 统一评论请求入口：初始化与新增评论后都复用这个方法，避免散落的重复实现。
    fetchComments() {
      this.$api.comment.getAll()
        .then((res) => {
          // 评论数据统一写入 store，避免和 props 并存导致双数据源。
          this.$store.dispatch("setComment", res.data.data);
        })
        .catch((err) => {
          this.$message.warning("评论加载失败"+ err.message);
        });
    },
    // 事件总线回调：收到评论新增事件后刷新一次评论列表。
    handleCommentAdded() {
      this.fetchComments();
    },
    deferFetchComments() {
      // 评论不是首屏关键内容，延后到首屏绘制后请求，减少 LCP 竞争。
      const run = () => this.fetchComments();
      if (typeof window !== "undefined" && "requestIdleCallback" in window) {
        window.requestIdleCallback(run, { timeout: 1500 });
        return;
      }
      setTimeout(run, 0);
    },
    // 统一读取站点基础设置（站名 / 头像 / favicon），失败时保留代码里的默认值。
    fetchSiteSettings() {
      this.$api.setting.getPublic()
        .then((res) => {
          const data = res.data.data;
          const siteName = data.site_name;
          const avatarFileId = data.site_avatar_file_id;
          const faviconFileId = data.site_favicon_file_id;
          const toImageUrl = (fileId) => `/api/files/${fileId}`;

          this.$store.dispatch("setSite", {
            siteName,
            avatarUrl: toImageUrl(avatarFileId),
            faviconUrl: toImageUrl(faviconFileId),
            introShowAvatar: data.intro_show_avatar,
            introShowText: data.intro_show_text,
            introText: data.intro_text,
            introSource: data.intro_source,
          });

          document.title = siteName;

          let iconLink = document.querySelector('link[rel="icon"]');
          if (!iconLink) {
            iconLink = document.createElement("link");
            iconLink.rel = "icon";
            document.head.appendChild(iconLink);
          }
          iconLink.href = toImageUrl(faviconFileId);
        })
        .catch((err) => {
          console.warn("站点设置加载失败", err?.message || err);
        });
    },
  },
  created() {
    this.deferFetchComments();
    this.fetchSiteSettings();
    // 监听评论新增事件，实现“提交后仅刷新评论”而不是整页刷新。
    this.$bus.$on("commentAdded", this.handleCommentAdded);
  },
  beforeDestroy() {
    this.$bus.$off("commentAdded", this.handleCommentAdded);
  }

}
</script>

<style></style>


