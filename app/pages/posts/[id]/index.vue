<template>
  <div class="container" v-if="post">
    <h1>{{post.title}}</h1>
    <p>{{post.body}}</p>
    <NuxtLink to="/posts">Back to index</NuxtLink>
  </div>
</template>

<script setup>
const post = await useFetch(`/api/posts/${useRoute().params.id}`).data;
</script>
