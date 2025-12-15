<template>
  <h1>这是首页</h1>
  <TodoList />
  <button @click="loading">123</button>
  <h1 @click="toggle">click</h1>
</template>
<script setup></script>
<script setup>
import TodoList from "../components/TodoList.vue";
import { useFavicon } from "../utils/hooks.ts";
import { useFullscreen } from "@vueuse/core";

let { favicon } = useFavicon();
function loading() {
  favicon.value = "/geekbang.jpg";
}
const { isFullscreen, enter, exit, toggle } = useFullscreen();
</script>
