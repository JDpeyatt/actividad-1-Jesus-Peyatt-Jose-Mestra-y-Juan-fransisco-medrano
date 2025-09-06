const { createApp, ref, onMounted } = Vue

createApp({
    setup() {
        const posts = ref([]);
        const loading = ref(true);

        onMounted(() => {
            fetch('https://jsonplaceholder.typicode.com/posts')
                .then(res => res.json())
                .then(data => {
                    posts.value = data;
                    loading.value = false;
                })
                .catch(error => {
                    console.error('Error fetching posts:', error);
                    loading.value = false;
                });
        });

        return {
            posts,
            loading
        };
    }
}).mount('#app');