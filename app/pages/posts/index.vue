<template>
  <div class="container">
    <h1 class="mb-4">Posts</h1>
    <p><NuxtLink to="/posts/new" class="btn btn-primary">Create a new post</NuxtLink></p>
    <div v-for="post in posts" :key="post.id" class="card mb-4">
      <div class="card-body">
        <h5 class="card-title">
          <NuxtLink :to="`/posts/${post.id}`"> {{ post.id }} {{ post.title }}</NuxtLink>
        </h5>
        <p>{{ post.body }}</p>
        <NuxtLink :to="`/posts/${post.id}/edit`" class="btn btn-warning" style="margin-right: .5em">Edit</NuxtLink>
        <button class="btn btn-danger" @click="deletePost(post.id)">Delete</button>
      </div>
    </div>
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
