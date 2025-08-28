<template>
    <DashboardView>
  <div class="container mt-5">
    <h3>{{ isEdit ? 'Edit User' : 'Create User' }}</h3>

    <!-- Show global error -->
    <div v-if="error" class="alert alert-danger">
      {{ error }}
    </div>

    <form @submit.prevent="saveUser">
     <div class="mb-3">
  <label for="name" class="form-label">Name</label>
  <input v-model="user.name" type="text" id="name" class="form-control"
         :class="{ 'is-invalid': fieldErrors.name }" />
  <div v-if="fieldErrors.name" class="invalid-feedback">
    {{ fieldErrors.name }}
  </div>
</div>

<div class="mb-3">
  <label for="email" class="form-label">Email</label>
  <input v-model="user.email" type="email" id="email" class="form-control"
         :class="{ 'is-invalid': fieldErrors.email }" />
  <div v-if="fieldErrors.email" class="invalid-feedback">
    {{ fieldErrors.email }}
  </div>
</div>
      <!-- Password (only required on create) -->
      <div class="mb-3" v-if="!isEdit">
        <label for="password" class="form-label">Password</label>
        <input v-model="user.password" type="password" id="password" class="form-control" />
        <div v-if="fieldErrors.password" class="text-danger small">
          {{ fieldErrors.password }}
        </div>
      </div>

      <!-- Confirm Password (only on create) -->
      <div class="mb-3" v-if="!isEdit">
        <label for="passwordConfirmation" class="form-label">Confirm Password</label>
        <input v-model="passwordConfirmation" type="password" id="passwordConfirmation" class="form-control" />
      </div>

      <!-- Role -->
      <div class="mb-3">
        <label for="role" class="form-label">Role</label>
        <select v-model="user.role_id" id="role" class="form-select">
          <option disabled value="">Select a role</option>
          <option v-for="role in roles" :key="role.id" :value="role.id">
            {{ role.name }}
          </option>
        </select>
        <div v-if="fieldErrors.role_id" class="text-danger small">
          {{ fieldErrors.role_id }}
        </div>
      </div>

      <!-- Submit -->
      <button type="submit" class="btn btn-primary">
        {{ isEdit ? 'Update User' : 'Create User' }}
      </button>
    </form>
  </div>
    </DashboardView>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { UserService } from '@/api/user';
import { RoleService } from '@/api/role';
import type { User, Role } from '@/api/user';
import DashboardView from './DashboardView.vue';

export default defineComponent({
    components: { DashboardView },
  name: 'UserForm',
  setup() {
    const router = useRouter();
    const route = useRoute();

    const isEdit = ref(false);
    const error = ref('');
    const fieldErrors = ref<{ [key: string]: string }>({});
    const user = ref<User>({ name: '', email: '', password: '', role_id: undefined });
    const passwordConfirmation = ref('');
    const roles = ref<Role[]>([]);

    const loadUser = async (id: number) => {
      try {
        const res = await UserService.getById(id);
        user.value = res.data.data;
      } catch {
        error.value = 'Failed to load user.';
      }
    };

    const loadRoles = async () => {
      try {
        const res = await RoleService.getAll();
        roles.value = res.data.data;
      } catch {
        error.value = 'Failed to load roles.';
      }
    };

    const saveUser = async () => {
      error.value = '';
      fieldErrors.value = {};

      if (!isEdit.value && user.value.password !== passwordConfirmation.value) {
        error.value = 'Passwords do not match.';
        return;
      }

      if (!user.value.role_id) {
        error.value = 'Please select a role.';
        return;
      }

      try {
        const payload = isEdit.value
          ? user.value
          : {
              ...user.value,
              password_confirmation: passwordConfirmation.value,
              role_id: user.value.role_id,
            };

        if (isEdit.value && route.params.id) {
          await UserService.update(Number(route.params.id), payload);
        } else {
            console.log('Payload being sent:', payload);
          await UserService.create(payload);
        
        }

        router.push('/user');
      } catch (err: any) {
       if (err.response?.data?.error) {
  for (const key in err.response.data.error) {
    fieldErrors.value[key] = err.response.data.error[key][0];
  }
}
      }
    };

    onMounted(() => {
      loadRoles();
      if (route.params.id) {
        isEdit.value = true;
        loadUser(Number(route.params.id));
      }
    });

    return { user, passwordConfirmation, roles, isEdit, error, fieldErrors, saveUser };
  },
});
</script>
