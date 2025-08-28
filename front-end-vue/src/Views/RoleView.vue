<template>
  <DashboardView>
    <div class="container mt-5">
      <div class="d-flex justify-content-between mb-3">
        <h3>Roles</h3>
        <router-link class="btn btn-success" to="/role/create">Add Role</router-link>
      </div>

      <table class="table table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th class="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="role in roles" :key="role.id">
            <td>{{ role.name }}</td>
            <td>{{ role.description }}</td>
            <td class="text-end">
              <router-link :to="`/role/edit/${role.id}`" class="btn btn-sm btn-primary me-2">Edit</router-link>
              <button @click="removeRole(role.id!)" class="btn btn-sm btn-danger">Delete</button>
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
import { RoleService, Role } from '../api/role.ts';
import DashboardView from './DashboardView.vue';

export default defineComponent({
  components: { DashboardView },
  setup() {
    const roles = ref<Role[]>([]);
    const loading = ref(false);
    const error = ref('');

    const fetchRoles = async () => {
      loading.value = true;
      try {
        const res = await RoleService.getAll();
        roles.value = res.data.data;
      } catch {
        error.value = 'Failed to fetch roles.';
      } finally {
        loading.value = false;
      }
    };

    const removeRole = async (id: number) => {
      if (!confirm('Are you sure you want to delete this role?')) return;
      try {
        await RoleService.delete(id);
        roles.value = roles.value.filter(r => r.id !== id);
      } catch {
        alert('Failed to delete role.');
      }
    };

    onMounted(fetchRoles);

    return { roles, loading, error, removeRole };
  },
});
</script>
