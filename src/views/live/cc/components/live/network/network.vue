<template>
  <div class="public-layer" id="network">
    <div class="layer-title">
      <h2>选择网络</h2>
      <span class="layer-close" id="work-close"></span>
    </div>
    <div class="layer-content">
      <p>以下可以选择的网络途径:</p>
      <ul class="change-network" id="change-network">
        <li>
          <input type="radio" value="0" name="network" id="network0" checked="" /><label
            for="network0"
            >主线路</label
          >
        </li>
        <li>
          <input type="radio" value="1" name="network" id="network1" /><label for="network1"
            >备用线路</label
          >
        </li>
      </ul>
      <div class="networks btns">
        <input type="button" class="works-btn" id="btn-netsubmit" value="确定" />
        <input type="button" class="works-btn" id="btn-netcannel" value="取消" />
      </div>
    </div>
  </div>
</template>

<script>
export default {}
</script>

<style></style>
