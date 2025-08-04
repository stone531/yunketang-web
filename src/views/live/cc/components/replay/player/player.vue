<template>
  <div class="player">
    <div class="live-player" id="playbackPlayer">
      <div class="video-tip">
        <span class="video-tip-text">视频正在加载中...</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      HDScene: window.replayHDScene
    }
  },
  mounted() {
    this.init()
  },
  methods: {
    init() {
      this.config()
    },
    config() {
      //隐藏播放器控制器
      this.HDScene.isShowControl(false)
    }
  }
}
</script>

<style lang="scss">
@import './player.scss';
</style>
