<template>
  <div>
    <MyTabs :tab-list="tabList">
      <template v-slot="{ row }">
        <li
          class="item pointer"
          :class="{ active: routePath === row.path }"
          @click="handleClickMenu(row)"
        >
          {{ row.title }}
        </li>
      </template>
    </MyTabs>
    <Header
      :category="categoryList"
      :value.sync="category"
      :searchValue.sync="title"
      :type="materialType"
      @change="handleCategoryChange"
      @submit="handleSearchSubmit"
      @upload="uploadVisible = true"
      @manage="groupingVisible = true"
    ></Header>
    <el-row :gutter="16" class="picture-wrappr">
      <el-checkbox-group v-model="checkList" @change="changeCheckList">
        <el-col :span="6" v-for="(item, index) in materialList" :key="index">
          <div class="item">
            <div class="top">
              <edu-image :src="item.attach_url" fit="cover" :preview-src-list="srcList"></edu-image>
              <el-popover placement="bottom-end" trigger="hover" width="48" :visible-arrow="false">
                <div class="popover-wrapper">
                  <div class="item" @click="handleModifyFilename(item)" v-if="recycle == 0">
                    重命名
                  </div>
                  <div class="item" @click="handleMaterialDelete(item)">删除</div>
                </div>
                <span slot="reference" class="el-icon-more more"></span>
              </el-popover>
            </div>
            <div class="bottom">
              <el-checkbox :label="item.id" class="text">{{ item.filename }} </el-checkbox>
            </div>
          </div>
        </el-col>
      </el-checkbox-group>
      <edu-no-data v-if="$util.isEmpty(materialList)" marginTop="200px"></edu-no-data>
    </el-row>
    <Footer
      @handleCurrentChange="handleCurrentChange"
      :checkAll.sync="checkAll"
      :indeterminate="isIndeterminate"
      @select="handleCheckAllChange"
      @delete="handleDeleteAll"
      @move="handleMoveMaterial"
      :recycle="recycle"
      @recycle="handleRecycleChange"
    ></Footer>
    <upload-img
      v-if="uploadVisible"
      :visible.sync="uploadVisible"
      :type="materialType"
      :category="categoryList"
      @reload="handleReload(1)"
    ></upload-img>
    <modify-name v-if="nameVisible" :visible.sync="nameVisible" :data="materialData"></modify-name>
    <move-material
      v-if="moveVisible"
      :visible.sync="moveVisible"
      :type="materialType"
      :checkList="checkList"
      :category="categoryList"
      @reload="handleReload"
    ></move-material>
    <Grouping
      v-if="groupingVisible"
      :visible.sync="groupingVisible"
      :type="materialType"
      @reload="handleReload(2)"
    ></Grouping>
  </div>
</template>

<script>
import MyTabs from '@/views/my/components/myTab.vue'
import EduNoData from '@/components/EduNoData'
import Header from './components/header.vue'
import Footer from './components/footer.vue'
import UploadImg from './components/uploadImg.vue'
import ModifyName from './components/modifyName.vue'
import MoveMaterial from './components/moveMaterial.vue'
import Grouping from './components/grouping.vue'
import { mapState } from 'vuex'
export default {
  components: {
    MyTabs,
    EduNoData,
    Header,
    Footer,
    UploadImg,
    ModifyName,
    MoveMaterial,
    Grouping
  },
  data() {
    return {
      tabList: [
        {
          path: '/my/classes/material',
          title: '图片'
        },
        {
          path: '/my/classes/material/video',
          title: '视频'
        },
        {
          path: '/my/classes/material/audio',
          title: '音频'
        },
        {
          path: '/my/classes/material/file',
          title: '文档'
        }
      ],
      categoryList: [],
      materialType: 1,
      checkList: [],
      category: 0,
      recycle: 0,
      title: '',
      uploadVisible: false,
      nameVisible: false,
      materialData: {},
      checkAll: false,
      isIndeterminate: false,
      moveVisible: false,
      groupingVisible: false,
      routePath: this.$route.path
    }
  },
  computed: {
    ...mapState('material', {
      materialList: state => state.materialList
    }),
    // 预览列表
    srcList() {
      return this.materialList.map(item => item.attach_url)
    }
  },
  methods: {
    // 分页
    handleCurrentChange() {
      let params = {
        page: this.$store.getters['paginate/page']
      }
      this.handleGetDataSucc(params)
    },
    // 获取列表数据
    getMaterialList() {
      let params = {
        page: 1
      }
      this.handleGetDataSucc(params)
    },
    handleGetDataSucc(params) {
      let count = 16
      params = {
        ...params,
        count: count,
        type: this.materialType,
        category: this.category,
        title: this.title,
        trashed: this.recycle
      }
      this.$store.dispatch('material/GET_MATERIAL_LIST', { params: params })
    },
    // 分组列表数据
    getMaterialCategoryList() {
      let params = {
        type: this.materialType,
        in: 0
      }
      this.$store.dispatch('material/GET_CATEGORY_LIST', { params: params }).then(res => {
        this.categoryList = res.data
      })
    },
    // 切换分组
    handleCategoryChange() {
      this.title = ''
      this.recycle = 0
      this.getMaterialList()
      this.removeChoose()
    },
    // 搜索
    handleSearchSubmit() {
      let params = {
        page: 1
      }
      this.handleGetDataSucc(params)
      this.removeChoose()
    },
    // 修改文件名字
    handleModifyFilename(data) {
      this.materialData = data
      this.nameVisible = true
    },
    // 单项删除
    handleMaterialDelete(item) {
      this.deleteMaterial(item.id)
    },
    // 批量删除
    handleDeleteAll() {
      if (this.checkList.length === 0) {
        this.$message.info('请选择要删除的素材')
        return
      }
      this.deleteMaterial(this.checkList)
    },
    // 素材删除
    deleteMaterial(ids) {
      let _this = this
      let txt = '确认移动到回收站吗？'
      // 已经在回收站了
      if (_this.recycle) txt = '删除后将无法找回素材，请谨慎操作'
      _this.$messageBox
        .confirm(txt)
        .then(() => {
          _this.$api.deleteUserTeacherMaterial(
            { ids: ids.toString(), trashed: this.recycle },
            res => {
              _this.$message.success(res.msg)
              _this.handleReload()
            },
            error => {
              _this.$message.error(error.msg)
            }
          )
        })
        .catch(() => {})
    },
    // 多选
    changeCheckList(checkList) {
      let checkedCount = checkList.length
      this.checkAll = checkedCount === this.materialList.length
      this.isIndeterminate = checkedCount > 0 && checkedCount < this.materialList.length
    },
    // 全选
    handleCheckAllChange(val) {
      let cityOptions = this.materialList.map(item => item.id)
      this.checkList = val ? cityOptions : []
      this.isIndeterminate = false
    },
    // 移动素材分组
    handleMoveMaterial() {
      let _this = this
      if (_this.checkList.length === 0) {
        _this.$message.info('请选择要移动的素材')
        return
      }
      _this.moveVisible = true
    },
    // 加载数据
    handleReload(type) {
      let _this = this
      // 1 上传 2 管理分组
      if (type === 1) {
        _this.getMaterialList()
        _this.getMaterialCategoryList()
      } else if (type === 2) {
        _this.getMaterialCategoryList()
      } else {
        _this.getMaterialList()
        _this.getMaterialCategoryList()
        _this.removeChoose()
      }
    },
    // 清除选择
    removeChoose() {
      let _this = this
      _this.checkList = []
      this.checkAll = false
      _this.isIndeterminate = false
    },
    // 回收站
    handleRecycleChange() {
      this.title = ''
      this.category = ''
      this.recycle = 1
      let params = {
        page: 1
      }
      this.handleGetDataSucc(params)
      this.removeChoose()
    },
    handleClickMenu(data) {
      this.$router.push({
        path: data.path
      })
    }
  },
  created() {
    this.handleReload()
  },
  destroyed() {
    this.$store.commit('paginate/SET_PAGINATE_DEFAULT')
    this.$store.commit('material/SET_MATERIAL_RESET')
  }
}
</script>

<style lang="scss">
.el-popover {
  min-width: 0;
}
.popover-wrapper {
  .item {
    padding: 5px 0;
    font-size: 12px;
    font-weight: 400;
    color: $text-color-secondary;
    text-align: center;
    cursor: pointer;
  }
}
</style>
<style lang="scss" scoped>
.picture-wrappr {
  min-height: 600px;
  .item {
    margin-top: 16px;
    background-color: #f7f7f7;
    .top {
      height: 0;
      width: 100%;
      padding-top: 112px;
      position: relative;
      .el-image {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
      }
      .more {
        position: absolute;
        top: 6px;
        right: 7px;
        padding: 0 5px;
        font-size: 14px;
        color: $text-color-import;
        background: #ffffff;
        box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.05);
        border-radius: 2px;
      }
    }
    .bottom {
      padding: 10px 6px;
      display: flex;
      align-items: center;
      ::v-deep .text {
        display: flex;
        align-items: center;
        .el-checkbox__label {
          width: 160px;
          font-size: 12px;
          font-weight: 400;
          line-height: 1;
          color: $text-color-import;
          @include ellipsis();
        }
      }
    }
  }
}
</style>
