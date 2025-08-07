<template lang="pug">
  .container(v-if="post")
    h1 {{post.title}}
    p {{post.body}}
    NuxtLink(to="/posts") Back to index
</template>

<script setup>
const post = await useFetch(`/api/posts/${useRoute().params.id}`).data;
</script>
