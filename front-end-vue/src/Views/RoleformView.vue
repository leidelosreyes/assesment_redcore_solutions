<template>
     <DashboardView>
  <div class="container mt-5" style="max-width: 500px;">
    <h3 class="mb-4">{{ isEdit ? 'Edit Role' : 'Create Role' }}</h3>
    <form @submit.prevent="saveRole">
      <div class="mb-3">
        <label class="form-label">Role Name</label>
        <input type="text" class="form-control" v-model="role.name" required>
      </div>

      <div class="mb-3">
        <label class="form-label">Description</label>
        <textarea class="form-control" v-model="role.description" rows="3" placeholder="Optional"></textarea>
      </div>

      <div class="mb-3 text-danger" v-if="error">{{ error }}</div>

      <button type="submit" class="btn btn-primary">{{ isEdit ? 'Update' : 'Create' }}</button>
    </form>
  </div>
    </DashboardView>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import api from '../api/index.ts';
import DashboardView from './DashboardView.vue';

interface Role {
  id?: number;
  name: string;
  description?: string;
}

export default defineComponent({
    components: { DashboardView },
  setup() {
    const router = useRouter();
    const route = useRoute();
    const isEdit = ref(false);
    const error = ref('');
    const role = ref<Role>({ name: '', description: '' });

    const loadRole = async (id: number) => {
      try {
        const res = await api.get(`/api/v1/role/show/${id}`);
        role.value = res.data.data;
      } catch {
        error.value = 'Failed to load role.';
      }
    };

    const saveRole = async () => {
      try {
        if (isEdit.value && route.params.id) {
          await api.put(`/api/v1/role/update/${route.params.id}`, role.value);
        } else {
          await api.post('/api/v1/role/create', role.value);
        }
        router.push('/role');
      } catch (err: any) {
        error.value = err.response?.data?.message || 'Operation failed';
      }
    };

    onMounted(() => {
      if (route.params.id) {
        isEdit.value = true;
        loadRole(Number(route.params.id));
      }
    });

    return { role, isEdit, error, saveRole };
  },
});
</script>
