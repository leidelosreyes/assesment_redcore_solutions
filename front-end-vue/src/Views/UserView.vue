<template>
    <DashboardView>
  <div class="container mt-5">
    <div class="d-flex justify-content-between mb-3">
      <h3>Users</h3>
      <router-link class="btn btn-success" to="/user/create">Add User</router-link>
    </div>

    <table class="table table-striped">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th class="text-end">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.name }}</td>
          <td>{{ user.email }}</td>
          <td class="text-end">
            <router-link :to="`/user/edit/${user.id}`" class="btn btn-sm btn-primary me-2">Edit</router-link>
            <button @click="removeUser(user.id!)" class="btn btn-sm btn-danger">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>

    <div v-if="loading" class="text-center mt-3">Loading...</div>
    <div v-if="error" class="text-danger mt-3">{{ error }}</div>
  </div>
</DashboardView>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue';
import { UserService, User } from '../api/user.ts';
import DashboardView from './DashboardView.vue';

export default defineComponent({
    components: { DashboardView },
  setup() {
    const users = ref<User[]>([]);
    const loading = ref(false);
    const error = ref('');

    const fetchUsers = async () => {
      loading.value = true;
      try {
        const res = await UserService.getAll();
        users.value = res.data.data;
      } catch (err: any) {
        error.value = 'Failed to fetch users.';
      } finally {
        loading.value = false;
      }
    };

    const removeUser = async (id: number) => {
      if (!confirm('Are you sure you want to delete this user?')) return;

      try {
        await UserService.delete(id);
        users.value = users.value.filter(u => u.id !== id);
      } catch {
        alert('Failed to delete user.');
      }
    };

    onMounted(fetchUsers);

    return { users, loading, error, removeUser };
  },
});
</script>
