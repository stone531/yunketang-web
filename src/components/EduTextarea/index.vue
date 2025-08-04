<template>
  <div class="edu-form-input">
    <el-input
      type="textarea"
      :minlength="$util.getDefValue(current_args.minlength, null)"
      :maxlength="$util.getDefValue(current_args.maxlength, null)"
      v-model="current_field"
      :placeholder="$util.getDefValue(current_args.placeholder, '')"
      :rows="$util.getDefValue(current_args.rows, null)"
      :disabled="disabledValue"
      :readonly="readonly"
      :show-word-limit="wordLimitValue"
    ></el-input>
  </div>
</template>
<script>
export default {
  props: {
    value: {
      default: ''
    },
    readonly: {
      type: Boolean,
      default: false
    },
    args: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      current_field: this.value,
      current_args: this.args
    }
  },
  computed: {
    disabledValue() {
      if (this.current_args.disabled == '1') {
        return true
      }

      return null
    },
    wordLimitValue() {
      if (this.current_args.word_limit == '1') {
        return true
      }

      return null
    }
  },
  watch: {
    current_field(value) {
      this.$emit('update:value', value)
    },
    value: {
      handler(now, old) {
        this.current_field = now
      }
    }
  }
}
</script>
<style scoped></style>
