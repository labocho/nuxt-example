<template>
  <div class="container" v-if="post">
    <h1>Edit Post</h1>
    <form action="#" method="post" @submit.prevent="onSubmit">
      <div class="mb-3">
        <label for="title" class="form-label">Title:</label>
        <input type="text" required v-model="title" class="form-control">
      </div>
      <div class="mb-3">
        <label for="body" class="form-label">Body:</label>
        <textarea id="body" name="content" required v-model="body" class="form-control"></textarea>
      </div>
      <button type="submit" class="btn btn-primary">Update Post</button>
    </form>
  </div>
</template>

<script setup>
const router = useRouter();

const title = ref("");
const body = ref("");
const post = await useFetch(`/api/posts/${useRoute().params.id}`).data;

if (post.value) {
  title.value = post.value.title;
  body.value = post.value.body;
}

watch(post, (newPost) => {
  if (newPost) {
    title.value = newPost.title;
    body.value = newPost.body;
  }
});

const onSubmit = async () => {
  await $fetch(`/api/posts/${post.value.id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({post: {title: title.value, body: body.value}}),
  });
  router.push({path: `/posts/${post.value.id}` });
};

</script>
