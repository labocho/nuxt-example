<template lang="pug">
  .container
    h1 Posts
    p
      NuxtLink(to="/posts/new" class="btn btn-primary") Create a new post
    div(v-for="post in posts" :key="post.id" class="card mb-4")
      .card-body
        h5.card-title
          NuxtLink(:to="`/posts/${post.id}`") {{ post.id }} {{ post.title }}
        p {{ post.body }}
        NuxtLink(:to="`/posts/${post.id}/edit`" class="btn btn-warning" style="margin-right: .5em") Edit
        button.btn.btn-danger(@click="deletePost(post.id)") Delete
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
