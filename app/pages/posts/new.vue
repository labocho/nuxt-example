<template>
  <div class="container">
    <h1>New Post</h1>
    <form action="/posts" method="post" @submit.prevent="onSubmit">
      <div>
        <label for="title">Title:</label>
        <input type="text" required v-model="title">
      </div>
      <div>
        <label for="body">Body:</label>
        <textarea id="body" name="content" required v-model="body"></textarea>
      </div>
      <button type="submit">Create Post</button>
    </form>
  </div>
</template>

<script setup>
const router = useRouter();

const title = ref('');
const body = ref('');

const onSubmit = async () => {
  await $fetch('/api/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({post: {title: title.value, body: body.value}}),
  });
  router.push({path: "/posts" });
};

</script>
