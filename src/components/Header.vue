<template>
  <el-row class="header">
    <el-col :span="4" class="left-container">

      <img :src="logoUrl" alt="公司 Logo" class="logo" />
      <span>MiniAdmin</span>

    </el-col>

    <el-col :span="20" class="right-container">

        <el-input v-model="inputText" style="width: 240px" placeholder="Please input" />
        <el-switch
          v-model="value"
          style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
          active-value="100"
          inactive-value="0"
        />
      <div>
        <button @click="isLoggedIn = !isLoggedIn">切换登录状态</button>

        <div v-if="isLoggedIn">
          <h2>欢迎回来！</h2>
        </div>

        <div v-else>
          <h2>请登录。</h2>
        </div>
      </div>


    </el-col>
  </el-row>
</template>
<script setup lang="ts">
  import {ref, toRefs, reactive} from 'vue'
  import { Hide, View } from '@element-plus/icons-vue'
  import logoUrl from '@/assets/logo.png'


  let inputText = ref("搜索")
  const value = ref(true)
  const isLoggedIn = ref(true)

  const state = reactive({
    circleUrl:
      'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png',
    squareUrl:
      'https://cube.elemecdn.com/9/c2/f0ee8a3c7c9638a54940382568c9dpng.png',
    sizeList: ['small', '', 'large'] as const,
  })

  const { circleUrl, squareUrl, sizeList } = toRefs(state)

</script>
<style scoped>

  .header {
    display: flex; /* 让el-col水平排列 */
    align-items: center; /* 垂直居中对齐所有el-col */
    height: 48px; /* 设置一个固定的高度 */
    width: 100%;
    border-bottom: 1px solid #ccc;
    margin-bottom: 0; /* 移除el-row默认的底部margin */
  }

  /* 确保容器内部元素能对齐，并设置背景色以便观察范围 */
  .left-container {
    height: 100%;
    display: flex; /* 启用Flex布局 */
    align-items: center; /* 垂直居中 */
    padding-left: 20px; /* 内部左侧留白 */
  }

  /* Logo 样式 */
  .left-container .logo {
    height: 80%; /* 调整Logo大小 */
    margin-right: 10px;
  }

  .right-container {
    height: 100%;
    display: flex; /* 启用Flex布局 */
    align-items: center; /* 垂直居中 */
    justify-content: flex-end; /* 内容靠右对齐 */
    padding-right: 20px; /* 内部右侧留白 */
  }

  /* 调整右侧元素之间的间距 */
  .right-container > * {
    margin-left: 15px;
  }



</style>
