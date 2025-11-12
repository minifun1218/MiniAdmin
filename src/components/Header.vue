<template>
  <el-row class="header">
    <el-col>
      <div class="logo" />
    </el-col>
    <el-col >
      <el-input v-model="inputText" style="width: 240px" placeholder="Please input" />
    </el-col>
    <el-col >
      <el-switch
        v-model="value1"
        :active-action-icon="View"
        :inactive-action-icon="Hide"
      />
    </el-col>
    <el-col>
      <div v-if="isLogin">
        <el-avatar :size="50" :src="circleUrl" />
      </div>
      <div v-else>
        <span>登录</span>
        <span>注册</span>
      </div>
    </el-col>
  </el-row>
</template>
<script setup lang="ts">
  import {ref, toRefs, reactive} from 'vue'
  import { Hide, View } from '@element-plus/icons-vue'

  let inputText = ref("搜索")
  const value1 = ref(true)
  const isLogin = ref(true)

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
    display: flex;
    flex-direction: row;
    height: 48px;
    border-bottom: 1px solid #ccc;
  }

  .logo {
    height: 48px;
  }

</style>
