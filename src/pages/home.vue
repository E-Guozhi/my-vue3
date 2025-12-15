<template>
  <h1>这是首页</h1>
  <TodoList />
  <button @click="loading">123</button>
</template>
<script setup></script>
<script setup>
import TodoList from "../components/TodoList.vue";
import { useFavicon } from "../utils/hooks.ts";

let { favicon } = useFavicon();
function loading() {
  favicon.value = "/geekbang.jpg";
}
</script>
