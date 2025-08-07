<template lang="pug">
  .container
    h1 New Post
    form(action="/posts" method="post" @submit.prevent="onSubmit")
      .mb-3
        label.form-label(for="title") Title:
        input.form-control(type="text" required v-model="title")
      .mb-3
        label.form-label(for="body") Body:
        textarea.form-control(id="body" name="content" required v-model="body")
      button.btn.btn-primary(type="submit") Create Post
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
