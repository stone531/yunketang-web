<template>
  <div class="player" v-loading.lock="videoLoading" element-loading-background="rgb(0, 0, 0)">
    <EduAliyunPlayer ref="player" :args="aplayer" v-if="!videoLoading"> </EduAliyunPlayer>
  </div>
</template>
<script>
// 直播视频回放播放器
import EduAliyunPlayer from '@/components/EduAliyunPlayer' // 播放器
import { mapState } from 'vuex'
const defaultProps = {
  id: 'player-con', // 播放器外层容器的dom元素ID
  source: '', // 视频播放地址URL
  vid: '', // 媒体转码服务的媒体ID
  playauth: '', // 播放凭证
  width: '100%', // 播放器宽度
  height: '486px', // 播放器高度
  cover: '', // 播放器默认封面图片
  format: 'm3u8', // 播放地址格式
  autoplay: false, // 播放器是否自动播放
  encryptType: 0, // 设置是否播放阿里云视频加密（私有加密）视频
  controlBarVisibility: 'always' // 控制面板的实现
}
export default {
  props: ['detailInfo'],
  components: {
    EduAliyunPlayer
  },
  data() {
    return {
      aplayer: defaultProps,
      videoLoading: true
    }
  },
  mounted() {
    this.handleSectionFileurl()
  },
  computed: {
    ...mapState({
      getCurrentPlayItem: state => state.course.currentPlayItem
    })
  },
  watch: {
    'getCurrentPlayItem.live_rate': {
      async handler(n, o) {
        if (n != o) {
          await this.handleSectionFileurl()
        }
      },
      deep: true
    }
  },
  methods: {
    // 获取播放地址
    handleSectionFileurl() {
      let arr = {}
      // 转成json
      if (this.getCurrentPlayItem.live_rate && this.getCurrentPlayItem.live_rate.callback_url) {
        this.getCurrentPlayItem.live_rate.callback_url.forEach(item => {
          arr[item.definition] = item.play_url
        })
        this.aplayer.source = JSON.stringify(arr)
        this.videoLoading = false
      }
    }
  },
  beforeDestroy() {
    const player = this.$refs.player
    player && player.pause()
  }
}
</script>
<style lang="scss" scoped>
.player {
  color: #fff;
  width: 864px;
  height: 100%;
  overflow: hidden;
  position: relative;
  background-color: #000;
  ::v-deep .prism-player {
    .prism-controlbar .prism-controlbar-bg {
      background: rgba(0, 0, 0, 0.3);
    }
    .prism-cc-btn,
    .prism-setting-btn {
      //字幕和设置隐藏
      display: none;
    }
    .prism-time-display {
      color: #fff;
      font-size: 14px;
    }
    .prism-liveshift-progress .prism-progress-loaded,
    .prism-progress .prism-progress-loaded {
      background: rgba(255, 255, 255, 0.8);
    }
    .prism-liveshift-progress .prism-progress-played,
    .prism-progress .prism-progress-played {
      @include edu-color-primary(background-color);
    }
    .prism-liveshift-progress,
    .prism-progress {
      background: rgba(255, 255, 255, 0.3);
    }
    .prism-liveshift-progress .prism-progress-cursor,
    .prism-progress .prism-progress-cursor {
      top: -7px;
      background: #fff;
      @include edu-color-primary(border-color);
      img {
        display: none;
      }
    }
    /* .prism-liveshift-progress .cursor-hover,
    .prism-progress .cursor-hover {
      top: -5px !important;
    } */
    .volume-icon {
      margin-right: 6px;
      line-height: 28px;
      text-align: center;
      background: none;
      font-family: 'eduline' !important;
      font-style: normal;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      &:before {
        content: '\e60e';
        font-size: 20px;
        color: #fff;
      }
      .short-horizontal,
      .long-horizontal {
        display: none;
      }
    }
    .prism-fullscreen-btn {
      background: none;
      font-family: 'eduline' !important;
      font-style: normal;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      &:before {
        content: '\edd0';
        font-size: 20px;
        color: #fff;
      }
      &:hover {
        animation: none;
      }
    }
    .prism-volume-control .volume-range {
      background: #ffffff;
    }
    .prism-volume-control .volume-cursor:hover,
    .prism-volume-control .volume-value {
      @include edu-color-primary(background-color);
    }
    .rate-list li.current,
    .quality-list li.current {
      @include edu-color-auxiliary;
    }
  }
}
</style>
