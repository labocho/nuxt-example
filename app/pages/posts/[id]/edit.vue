<template lang="pug">
  .container
    h1 Edit Post
    form(action="#" method="post" @submit.prevent="onSubmit")
      .mb-3
        label.form-label(for="title") Title:
        input.form-control(type="text" required v-model="title")
      .mb-3
        label.form-label(for="body") Body:
        textarea.form-control(id="body" name="content" required v-model="body")
      button.btn.btn-primary(type="submit") Update Post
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
