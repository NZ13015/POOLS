<script setup>
import { ref } from "vue"

const fullName = ref("")
const email = ref("")
const password = ref("")

function showMessage() {
  if (!fullName.value || !email.value || !password.value) {
    alert("Please fill in all fields")
    return
  }

  alert("Thank you for your information, " + fullName.value + "!")
}
fullName.value=""
email.value=""
password.value=""
</script>

<template>
  <div class="wrapper">
    <div class="center">
      <h1>Login Form</h1>

      <label>Full Names</label>
      <input v-model="fullName" type="text" placeholder="All names">

      <label>Your Email</label>
      <input v-model="email" type="email" placeholder="Your email">

      <label>Your Password</label>
      <input v-model="password" type="password" placeholder="Password">

      <button @click="showMessage">Login</button>
    </div>
  </div>
</template>

<style scoped>

.wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.center {
  width: 400px;
  padding: 30px;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 15px 35px  rgba(0,0,0,0.2);
  display: flex;
  flex-direction: column;
}

h1 {
  text-align: center;
  margin-bottom: 20px;
  font-size: 30px;
}

label {
  margin-top: 10px;
  font-weight: bold;
}

input {
  padding: 10px;
  margin-top: 5px;
  border-radius: 8px;
  border: 1px solid #ccc;
  width: 100%;
  transition: 0.3s;
}

input:focus {
  outline: none;
  border-color: #4e73df;
  box-shadow: 0 0 5px #4e73df;
}

button {
  margin-top: 20px;
  padding: 12px;
  border-radius: 8px;
  border: none;
  font-weight: bold;
  background-color: #4e73df;
  color: white;
  cursor: pointer;
  transition: 0.3s ease;
}

button:hover {
  background-color: #2e59d9;
  transform: translateY(-2px);
}

button:active {
  transform: scale(0.98);
}

/* ✅ Responsive */
@media (max-width: 500px) {
  .center {
    width: 90%;
    padding: 20px;
  }

  h1 {
    font-size: 24px;
  }
}

</style>
