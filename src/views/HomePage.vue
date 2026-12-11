<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { apiRequest } from '@/lib/api'

const router = useRouter()

const isSubmitting = ref(false)
const email = ref('')
const password = ref('')
const isSigningUp = ref(false)
const firstName = ref('')
const lastName = ref('')
const confirmPassword = ref('')
const formError = ref('')
const formSuccess = ref('')

async function login() {
  formError.value = ''
  formSuccess.value = ''
  isSubmitting.value = true

  try {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: {
        email: email.value.trim(),
        password: password.value,
      },
    })

    localStorage.setItem('tidyBuddyAccessToken', data.accessToken)
    localStorage.setItem('tidyBuddyRefreshToken', data.refreshToken)

    await router.push('/chooserooms')
  } catch (error) {
    formError.value = error.message || 'Login failed. Check your email and password.'
  } finally {
    isSubmitting.value = false
  }
}

async function createAccount() {
  formError.value = ''

  if (password.value !== confirmPassword.value) {
    formError.value = 'Passwords do not match.'
    return
  }

  isSubmitting.value = true

  try {
    await apiRequest('/auth/register', {
      method: 'POST',
      body: {
        email: email.value.trim(),
        password: password.value,
      },
    })

    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: {
        email: email.value.trim(),
        password: password.value,
      },
    })

    localStorage.setItem('tidyBuddyAccessToken', data.accessToken)
    localStorage.setItem('tidyBuddyRefreshToken', data.refreshToken)

    await router.push('/chooserooms')
  } catch (error) {
    formError.value = error.message || 'Account creation failed.'
  } finally {
    isSubmitting.value = false
  }
}

function showSignup() {
  formError.value = ''
  formSuccess.value = ''
  isSigningUp.value = true
}

function showLogin() {
  formError.value = ''
  formSuccess.value = ''
  isSigningUp.value = false
}
</script>

<template>
  <main class="flex min-h-dvh flex-col px-6 pt-6 pb-10">
    <header class="mt-8 flex flex-col items-center gap-4 text-center">
      <h1 class="font-['bree-serif-regular'] text-5xl font-semibold text-emerald-950">
        Tidy Buddy
      </h1>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5em"
        height="5em"
        viewBox="0 0 24 24"
      >
        <path
          d="M0 0h24v24H0z"
          fill="none"
        />
        <g
          fill="none"
          class="stroke-emerald-950"
          stroke-width="1.5"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="m21 3l-8 8.5m-3.554-.415c-2.48.952-4.463.789-6.446.003c.5 6.443 3.504 8.92 7.509 9.912c0 0 3.017-2.134 3.452-7.193c.047-.548.07-.821-.043-1.13c-.114-.309-.338-.53-.785-.973c-.736-.728-1.103-1.092-1.54-1.184c-.437-.09-1.007.128-2.147.565"
          />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M4.5 16.446S7 16.93 9.5 15"
          />
          <path d="M8.5 7.25a1.25 1.25 0 1 1-2.5 0a1.25 1.25 0 0 1 2.5 0Z" />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M11.125 4H11m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0"
          />
        </g>
      </svg>
    </header>
    <div
      v-if="!isSigningUp"
      class="flex flex-1 flex-col items-center"
    >
      <form
        class="mt-10 flex w-full max-w-md flex-col gap-4"
        @submit.prevent="login"
      >
        <p class="font-sans text-xl font-medium text-emerald-950">Log into account</p>
        <p
          v-if="formError"
          class="rounded-md border border-amber-600 bg-amber-100 px-3 py-2 font-sans text-sm text-emerald-950"
          role="alert"
        >
          {{ formError }}
        </p>
        <p
          v-if="formSuccess"
          role="status"
          class="font-sans text-emerald-950"
        >
          {{ formSuccess }}
        </p>
        <p
          v-if="formError"
          role="alert"
          class="font-sans text-red-800"
        >
          {{ formError }}
        </p>
        <input
          v-model="email"
          type="email"
          placeholder="Email"
          autocomplete="email"
          required
          class="w-full rounded-md border border-emerald-950 bg-white px-4 py-2 font-sans"
        />
        <input
          v-model="password"
          type="password"
          placeholder="Password"
          autocomplete="current-password"
          required
          minlength="8"
          class="w-full rounded-md border border-emerald-950 bg-white px-4 py-2 font-sans"
        />
        <button
          type="submit"
          :disabled="isSubmitting"
          class="rounded-2xl border border-amber-600 bg-amber-500 px-1 py-1 font-sans text-lg font-medium text-emerald-950 disabled:opacity-60"
        >
          {{ isSubmitting ? 'Logging in…' : 'Login' }}
        </button>
      </form>

      <footer class="mt-4 flex w-full max-w-md flex-col gap-3">
        <button
          type="button"
          class="rounded-2xl border border-emerald-950 px-1 py-1 font-sans text-lg font-medium text-emerald-950"
          @click="showSignup"
        >
          Create an account
        </button>
      </footer>
    </div>

    <form
      v-else
      class="mx-auto mt-10 flex w-full max-w-md flex-col gap-4"
      @submit.prevent="createAccount"
    >
      <p class="font-sans text-xl font-medium text-emerald-950">Create an account</p>
      <p
        v-if="formError"
        role="alert"
        class="font-sans text-red-800"
      >
        {{ formError }}
      </p>
      <input
        v-model="firstName"
        required
        placeholder="First Name"
        class="w-full rounded-md border border-emerald-950 bg-white px-4 py-2 font-sans"
      />
      <input
        v-model="lastName"
        required
        placeholder="Last Name"
        class="w-full rounded-md border border-emerald-950 bg-white px-4 py-2 font-sans"
      />
      <input
        v-model="email"
        placeholder="Email"
        type="email"
        required
        class="w-full rounded-md border border-emerald-950 bg-white px-4 py-2 font-sans"
      />
      <input
        v-model="password"
        type="password"
        minlength="8"
        required
        placeholder="Password"
        class="w-full rounded-md border border-emerald-950 bg-white px-4 py-2 font-sans"
      />
      <input
        v-model="confirmPassword"
        type="password"
        minlength="8"
        required
        placeholder="Confirm Password"
        class="w-full rounded-md border border-emerald-950 bg-white px-4 py-2 font-sans"
      />
      <button
        type="submit"
        class="rounded-2xl border border-amber-600 bg-amber-500 px-1 py-1 font-sans text-lg font-medium text-emerald-950"
      >
        Create account
      </button>
      <button
        type="button"
        class="rounded-2xl border border-emerald-950 px-1 py-1 font-sans text-lg font-medium text-emerald-950"
        @click="showLogin"
      >
        Already have an account? Log in
      </button>
    </form>
  </main>
</template>
