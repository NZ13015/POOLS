<script setup>
import { ref, onMounted } from "vue"

const websitename = "In our app you will find everything you need about pools"


const isVisible = ref(false)

onMounted(() => {
  setTimeout(() => {
    isVisible.value = true
  }, 300)
})
</script>

<template>
  <div class="head" :class="{ show: isVisible }">
    
    <div class="header">
      <h1 class="h">{{ websitename }}</h1>

      <p>
        Our platform is a powerful, all-in-one solution designed
        to simplify the way you work, collaborate, and grow.
        Built with modern technology and an intuitive interface,
        it helps teams streamline workflows, automate repetitive
        tasks, and gain real-time insights that drive smarter decisions.
        Whether you're a startup looking to scale or an established organization
        optimizing operations, our product adapts to your needs—saving time,
        reducing costs, and boosting productivity. Secure, reliable, and easy to
        use, it’s everything you need to turn complex processes into seamless experiences.
      </p>

      <button @click="" class="btn">
        Learn More
      </button>
    </div>

    <div class="image">
      
      <img src="/public/pexels-pixabay-279707.jpg" alt="Pool Image">
    </div>

  </div>
</template>

<style scoped>

.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 50px 80px;
  gap: 40px;
  opacity: 0;
  transform: translateY(40px);
  transition: all 0.8s ease;
}

.show {
  opacity: 1;
  transform: translateY(0);
}

.h {
  font-size: 48px;
  margin-bottom: 20px;
}

p {
  font-size: 18px;
  line-height: 1.6;
  margin-bottom: 20px;
}

.image img {
  width: 950px;
  max-width: 100%;
  border-radius: 15px;
  box-shadow: 0px 5px 15px rgba(0,0,0,0.2);
  transition: transform 0.4s ease, box-shadow 0.4s ease;
}

.image img:hover {
  transform: scale(1.05);
  box-shadow: 0px 10px 25px coral;
}

.btn {
  padding: 12px 25px;
  border: none;
  background: coral;
  color: white;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  transition: 0.3s ease;
}

.btn:hover {
  background: darkorange;
}


@media (max-width: 1024px) {
  .head {
    flex-direction: column;
    text-align: center;
    padding: 40px;
  }

  .h {
    font-size: 36px;
  }

  .image img {
    width: 100%;
    margin-top: 20px;
  }
}

@media (max-width: 600px) {
  .h {
    font-size: 28px;
  }

  p {
    font-size: 16px;
  }
}

</style>
