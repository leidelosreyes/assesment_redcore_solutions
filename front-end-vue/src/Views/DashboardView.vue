<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-light">
    <div class="container-fluid">
      <router-link class="navbar-brand" to="/">MyApp</router-link>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav me-auto">
          <li class="nav-item">
            <router-link class="nav-link" to="/user">Users</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/role">Roles</router-link>
          </li>
        </ul>
        <span class="navbar-text me-3">
          Hello, {{ userName }}
        </span>
        <button class="btn btn-danger" @click="logout">Logout</button>
      </div>
    </div>
  </nav>
  <div>
     <!-- Page content -->
    <main>
      <slot />
    </main>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

export default defineComponent({
  name: 'Navbar',
  setup() {
    const router = useRouter();
    const userName = ref<string>('');

    onMounted(() => {
      const user = localStorage.getItem('user');
      if (user) {
        userName.value = JSON.parse(user);
      } else {
        router.push('/login');
      }
    });

    const logout = () => {
      localStorage.removeItem('user');
      localStorage.removeItem('token'); // if you store token
      router.push('/login');
    };

    return { userName, logout };
  },
});
</script>

<style scoped>
.navbar-text {
  font-weight: 500;
}
</style>
