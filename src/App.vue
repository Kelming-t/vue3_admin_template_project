<template>
  <div>
    <el-button type="primary" size="default" :icon="Plus">主要按钮</el-button>
    <el-button type="success" size="default" :icon="Edit">编辑按钮</el-button>
    <el-button type="danger" size="default" :icon="Delete">删除按钮</el-button>
    <el-pagination
      v-model:current-page="currentPage4"
      v-model:page-size="pageSize4"
      :page-sizes="[100, 200, 300, 400]"
      :size="size"
      :disabled="disabled"
      :background="background"
      layout="total, sizes, prev, pager, next, jumper"
      :total="400"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Delete, Edit, Plus } from '@element-plus/icons-vue'

// 分页相关响应式变量
const currentPage4 = ref(1)
const pageSize4 = ref(100)
const size = ref('default')
const disabled = ref(false)
const background = ref(true)

// 分页事件处理函数
const handleSizeChange = (val: number) => {
  console.log(`每页 ${val} 条`)
}

const handleCurrentChange = (val: number) => {
  console.log(`当前页：${val}`)
}
</script>
<style scoped></style>
