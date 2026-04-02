<script lang="ts">
    import { defineComponent } from 'vue';
    export default defineComponent({
        name: 'RegistrationForm'
    });
</script>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import type { RegistrationData, RegistrationErrors, FormStatus } from '../types/user';

const formData = reactive<RegistrationData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
});

const formErrors = reactive<RegistrationErrors>({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
});

const submitStatus = ref<FormStatus>('idle');

const onSubmit = async () => {
    const isValid = validateForm();
    if (!isValid) {
        console.log('Failed to submit: validation errors');
        return;
    }

    submitStatus.value = 'loading';
    console.log('Data is valid, sending a request...', formData);

    try {
        await new Promise((resolve) => {
            setTimeout(() => {
                resolve('Success');
            }, 1000);
        });

        submitStatus.value = 'success';
        console.log('Successfully signed up');
    } catch (err) {
        submitStatus.value = 'error';
        console.log('Registration error: ', err);
    }
};

const validateForm = (): boolean => {
    formErrors.name = '';
    formErrors.email = '';
    formErrors.password = '';
    formErrors.confirmPassword = '';

    let isValid = true;

    if (!formData.name.trim()) {
        formErrors.name = 'Name is required';
        isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
        formErrors.email = 'Email is required';
        isValid = false;
    } else if (!emailRegex.test(formData.email)) {
        formErrors.email = 'Please enter a valid email';
        isValid = false;
    }

    if (!formData.password) {
        formErrors.password = 'Password is required';
        isValid = false;
    } else if (formData.password.length < 8) {
        formErrors.password = 'Password must be at least 8 characters';
        isValid = false;
    }

    if (!formData.confirmPassword) {
        formErrors.confirmPassword = 'Please confirm your password';
        isValid = false;
    } else if (formData.password !== formData.confirmPassword) {
        formErrors.confirmPassword = 'Passwords do not match';
        isValid = false;
    }

    return isValid;
};

const resetForm = () => {
    formData.name = '';
    formData.email = '';
    formData.password = '';
    formData.confirmPassword = '';

    formErrors.name = '';
    formErrors.email = '';
    formErrors.password = '';
    formErrors.confirmPassword = '';

    submitStatus.value = 'idle';
}
</script>

<template>
    <div class="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
        <div v-if="submitStatus === 'success'" class="text-center py-8">
            <h2 class="text-3xl font-bold text-green-600 mb-4">Success!</h2>
            <p class="text-gray-700 mb-6">You have successfully signed up.</p>

            <button
                @click="resetForm"
                class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
                Register someone else
            </button>
        </div>

        <div v-else>
            <h2 class="text-2xl font-bold mb-6 text-gray-800 text-center">Sign Up</h2>

            <div v-if="submitStatus === 'error'" class="mb-4 p-3 bg-red-100 text-red-700 rounded text-sm text-center">
                Error happened while submitting the data. Please, try again.
            </div>

            <form @submit.prevent="onSubmit" class="space-y-4">
        
                <div>
                    <label for="name" class="block text-sm font-medium text-gray-700 mb-1">
                        Name:
                    </label>
                    <input 
                        id="name" 
                        type="text" 
                        v-model="formData.name" 
                        placeholder="Enter your name"
                        class="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        :class="{ 'border-red-500': formErrors.name, 'border-gray-300': !formErrors.name }"
                        :disabled="submitStatus === 'loading'"
                    />
                    <span class="text-red-500 text-xs mt-1 block" v-if="formErrors.name">
                        {{ formErrors.name }}
                    </span>
                </div>

                <div>
                    <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
                        Email:
                    </label>
                    <input
                        id="email" 
                        type="email"
                        v-model="formData.email"
                        placeholder="Enter your email"
                        class="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        :class="{ 'border-red-500': formErrors.email, 'border-gray-300': !formErrors.email }"
                        :disabled="submitStatus === 'loading'"
                    />
                    <span class="text-red-500 text-xs mt-1 block" v-if="formErrors.email">
                        {{ formErrors.email }}
                    </span>
                </div>

                <div>
                    <label for="password" class="block text-sm font-medium text-gray-700 mb-1">
                        Password:
                    </label>
                    <input
                        id="password" 
                        type="password"
                        v-model="formData.password"
                        placeholder="Enter your password"
                        class="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        :class="{ 'border-red-500': formErrors.password, 'border-gray-300': !formErrors.password }"
                        :disabled="submitStatus === 'loading'"
                    />
                    <span class="text-red-500 text-xs mt-1 block" v-if="formErrors.password">
                        {{ formErrors.password }}
                    </span>
                </div>

                <div>
                    <label for="password" class="block text-sm font-medium text-gray-700 mb-1">
                        Confirm Password:
                    </label>
                    <input
                        id="confirmpassword" 
                        type="password"
                        v-model="formData.confirmPassword"
                        placeholder="Repeat your password"
                        class="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        :class="{ 'border-red-500': formErrors.confirmPassword, 'border-gray-300': !formErrors.confirmPassword }"
                        :disabled="submitStatus === 'loading'"
                    />
                    <span class="text-red-500 text-xs mt-1 block" v-if="formErrors.confirmPassword">
                        {{ formErrors.confirmPassword }}
                    </span>
                </div>
                
                <button 
                    type="submit" 
                    :disabled="submitStatus === 'loading'"
                    class="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                >
                    {{ submitStatus === 'loading' ? 'Submiting...' : 'Sign up' }}
                </button>

            </form>
        </div>
        
        
    </div>
</template>