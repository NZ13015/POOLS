<script setup>
import { ref } from "vue"

const name = ref("")
const email = ref("")
const message = ref("")
const success = ref(false)

function submitForm() {
  if (!name.value || !email.value || !message.value) {
    alert("Please fill in all fields")
    return
  }

  success.value = true

  
  name.value = ""
  email.value = ""
  message.value = ""
}
</script>

<template>
  <div class="contact-wrapper">
    <div class="contact-box">

      <h2>Contact Us</h2>
      <p class="subtitle">We would love to hear from you 💬</p>

      <div v-if="success" class="success-message">
        ✅ Your message has been sent successfully!
      </div>

      <form @submit.prevent="submitForm">
        <input v-model="name" type="text" placeholder="Your Name" />
        <input v-model="email" type="email" placeholder="Your Email" />
        <textarea v-model="message" placeholder="Your Message"></textarea>

        <button type="submit">Send Message</button>
      </form>

    </div>
  </div>
</template>

<style scoped>

.contact-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
}

.contact-box {
  width: 450px;
  max-width: 100%;
  background: white;
  padding: 40px;
  border-radius: 15px;
  box-shadow: 0 15px 35px  #4e73df;
  text-align: center;
  animation: fadeIn 0.8s ease;
}

h2 {
  margin-bottom: 10px;
  font-size: 28px;
}

.subtitle {
  margin-bottom: 20px;
  color: gray;
}

input, textarea {
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border-radius: 8px;
  border: 1px solid #ccc;
  transition: 0.3s;
  font-size: 14px;
}

textarea {
  resize: none;
  height: 120px;
}

input:focus, textarea:focus {
  outline: none;
  border-color: #4e73df;
  box-shadow: 0 0 5px #4e73df;
}

button {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: none;
  background: #4e73df;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s ease;
  margin-top: 10px;
}

button:hover {
  background: #2e59d9;
  transform: translateY(-2px);
}

.success-message {
  background: #d4edda;
  color: #155724;
  padding: 10px;
  border-radius: 8px;
  margin-bottom: 15px;
  font-size: 14px;
}

/* Animation */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive */
@media (max-width: 500px) {
  .contact-box {
    padding: 25px;
  }

  h2 {
    font-size: 22px;
  }
}

</style>
