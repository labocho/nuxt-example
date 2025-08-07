<template>
  <div class="container">
    <h1>Posts</h1>
    <p><NuxtLink to="/posts/new">Create a new post</NuxtLink></p>
    <section v-for="post in posts" :key="post.id">
      <h2><NuxtLink :to="`/posts/${post.id}`"> {{ post.id }} {{ post.title }}</NuxtLink></h2>
      <p>{{ post.body }}</p>
      <NuxtLink :to="`/posts/${post.id}/edit`">Edit</NuxtLink>
      <button @click="deletePost(post.id)">Delete</button>
    </section>
  </div>
</template>

<script setup>
const posts = await useFetch("/api/posts").data;
const deletePost = async (id) => {
  await $fetch(`/api/posts/${id}`, {
    method: 'DELETE',
  });
  posts.value = await $fetch("/api/posts");
};
</script>
