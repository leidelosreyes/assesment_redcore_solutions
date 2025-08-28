<template>
  <div class="d-flex justify-content-center align-items-center vh-100 bg-light">
    <div class="card shadow-sm p-4" style="width: 360px; border-radius: 12px;">
      <div class="card-header text-center bg-white border-0">
        <h4>Login</h4>
      </div>
      <div class="card-body">
        <form @submit.prevent="login">
          <div class="mb-3">
            <label for="email" class="form-label">Email address</label>
            <input 
              type="email" 
              class="form-control" 
              id="email" 
              placeholder="Enter your email"
              v-model="email"
              required
            >
          </div>
          <div class="mb-3">
            <label for="password" class="form-label">Password</label>
            <input 
              type="password" 
              class="form-control" 
              id="password" 
              placeholder="Enter your password"
              v-model="password"
              required
            >
          </div>
          <div class="mb-3 text-danger" v-if="error">
            {{ error }}
          </div>
          <div class="d-grid">
            <button type="submit" class="btn btn-primary" :disabled="loading">
              <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
              {{ loading ? 'Logging in...' : 'Login' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { useRouter } from 'vue-router';
import api from '../api/index.ts';

export default defineComponent({
  setup() {
    const email = ref('');
    const password = ref('');
    const error = ref('');
    const loading = ref(false);
    const router = useRouter();

    const login = async () => {
      error.value = '';
      loading.value = true;

      try {
        const res = await api.post('/api/v1/login', {
          email: email.value,
          password: password.value,
        }, {
          headers: { 'Accept': 'application/json' }
        });

        // Save user info
        localStorage.setItem('user', JSON.stringify(res.data.data.name));

        router.push('/dashboard');
      } catch (err: any) {
        if (err.response?.data?.message) {
          error.value = err.response.data.message;
        } else {
          error.value = 'Login failed. Please try again.';
        }
      } finally {
        loading.value = false;
      }
    };

    return { email, password, error, loading, login };
  },
});
</script>

<style scoped>
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.card {
  transition: all 0.3s ease-in-out;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}
</style>
