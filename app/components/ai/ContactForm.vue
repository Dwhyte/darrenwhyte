<script setup lang="ts">
import { site } from '~~/content/site'
const props = defineProps<{ role: string; drawer?: boolean }>()
const fields = reactive({
  name: '',
  email: '',
  company: '',
  message: props.drawer ? 'Hi Darren, I’m hiring for this role and your fit report caught my eye. ' : '',
  website: '',
  includeRole: !!props.drawer,
})
const sending = ref(false),
  sent = ref(false),
  error = ref(''),
  token = ref('')
const sitekey = useRuntimeConfig().public.turnstileSiteKey
const widget = useTemplateRef('widget')
interface Turnstile {
  render(
    el: HTMLElement,
    options: {
      sitekey: string
      action: string
      theme: string
      size: string
      callback: (value: string) => void
      'expired-callback': () => void
      'error-callback': () => void
    },
  ): string
  reset(id: string): void
  remove(id: string): void
}
const api = () => (window as Window & { turnstile?: Turnstile }).turnstile
let id: string | undefined
let loading = false
function verify() {
  if (!sitekey || loading || id) return
  function render() {
    loading = false
    if (!widget.value) return
    id = api()?.render(widget.value, {
      sitekey,
      action: 'contact',
      theme: props.drawer && !document.documentElement.classList.contains('dark') ? 'light' : 'dark',
      size: widget.value.clientWidth < 300 ? 'compact' : 'normal',
      callback: (value) => {
        token.value = value
        error.value = ''
      },
      'expired-callback': () => {
        token.value = ''
      },
      'error-callback': () => {
        token.value = ''
        error.value = 'Verification failed. Please try again.'
      },
    })
  }
  if (api()) return render()
  loading = true
  const script = document.createElement('script')
  script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
  script.async = true
  script.onload = render
  script.onerror = () => {
    loading = false
    error.value = 'Could not load verification. Please try again.'
  }
  document.head.append(script)
}
onBeforeUnmount(() => {
  if (id) api()?.remove(id)
})
async function send() {
  if (sending.value) return
  if (!sitekey) {
    error.value = 'Email delivery is not configured yet. Please reach Darren on LinkedIn.'
    return
  }
  if (!token.value) {
    verify()
    error.value = 'Please complete verification before sending.'
    return
  }
  sending.value = true
  error.value = ''
  try {
    const response = await $fetch('/api/contact', {
      method: 'POST',
      body: { ...fields, role: fields.includeRole ? props.role : undefined, turnstileToken: token.value },
    })
    sent.value = response.sent
  } catch {
    error.value = 'Your message could not be sent. Please try again or reach Darren on LinkedIn.'
    token.value = ''
    if (id) api()?.reset(id)
  } finally {
    sending.value = false
  }
}
</script>
<template>
  <div :class="drawer ? '' : 'in mt-14 border-t border-white/20 pt-8'">
    <template v-if="!drawer">
      <h3 class="mb-1.5 text-2xl font-medium tracking-[-.02em] leading-[1.2]">Contact Darren</h3>
      <p class="mb-6 text-[#A8A8A8]">Goes straight to him. No account needed.</p>
    </template>
    <p v-if="sent" role="status">Thanks. Darren will be in touch.</p>
    <form v-else :class="drawer ? 'frform' : 'section-contact'" @submit.prevent="send" @focusin="verify">
      <label
        >Name<input v-model.trim="fields.name" name="name" required maxlength="120" autocomplete="name"
      /></label>
      <label
        >Work email<input
          v-model.trim="fields.email"
          name="email"
          required
          maxlength="254"
          type="email"
          autocomplete="email"
      /></label>
      <label
        ><span>Company or role <small>(optional)</small></span
        ><input v-model.trim="fields.company" maxlength="200" name="company" autocomplete="organization"
      /></label>
      <label
        >Message<textarea
          v-model="fields.message"
          name="message"
          required
          maxlength="6000"
          :rows="drawer ? 5 : 4"
        />
      </label>
      <label class="absolute -left-[9999px]" aria-hidden="true"
        >Website<input v-model="fields.website" tabindex="-1" name="website" autocomplete="off"
      /></label>
      <label v-if="role.trim()" class="frcheck"
        ><input v-model="fields.includeRole" type="checkbox" />{{
          drawer ? 'Include the role details I entered' : 'Include the role details I entered above'
        }}</label
      >
      <div ref="widget" class="w-full empty:hidden" />
      <button
        type="submit"
        :disabled="sending"
        :class="
          drawer
            ? 'frbtn pri'
            : 'min-h-12 rounded-full bg-white px-[26px] py-3.5 text-base font-medium text-black'
        "
      >
        {{ sending ? 'Sending…' : 'Send to Darren' }}
      </button>
      <p v-if="error" class="w-full" role="alert">
        {{ error }} <a class="underline" :href="site.linkedin">LinkedIn ↗</a>
      </p>
    </form>
  </div>
</template>
<style>
.section-contact {
  display: flex;
  flex-wrap: wrap;
}
.section-contact label {
  display: flex;
  flex-direction: column;
  flex: 1 1 100%;
  font-size: 14px;
  font-weight: 500;
}
.section-contact label:nth-child(-n + 2) {
  flex-basis: 260px;
}
.section-contact small {
  font-size: inherit;
  color: #a8a8a8;
  font-weight: 400;
}
.section-contact label.frcheck {
  flex-direction: row;
  font-size: 15px;
  font-weight: 400;
}
</style>
