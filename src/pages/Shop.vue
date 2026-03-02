<script setup>
import { ref } from "vue"

const cartCount = ref(0)

const products = ref([
  {
    id: 1,
    name: "Pool Cleaner",
    price: "$120",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952"
  },
  {
    id: 2,
    name: "Water Test Kit",
    price: "$45",
    image: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4"
  },
  {
    id: 3,
    name: "Pool Float",
    price: "$30",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
  },
  {
    id: 4,
    name: "Pool Cover",
    price: "$200",
    image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7"
  }
])

function addToCart() {
  cartCount.value++
}
</script>

<template>
  <div class="shop-container">

    <!-- HERO -->
    <section class="hero">
      <h1>Our Pool Shop</h1>
      <p>Everything you need for your perfect pool experience</p>
      <div class="cart">🛒 Cart: {{ cartCount }}</div>
    </section>

    <!-- PRODUCTS -->
    <section class="products">
      <div 
        class="card"
        v-for="product in products"
        :key="product.id"
      >
        <img :src="product.image" :alt="product.name" />
        <h3>{{ product.name }}</h3>
        <p class="price">{{ product.price }}</p>
        <button @click="addToCart">Add to Cart</button>
      </div>
    </section>

  </div>
</template>

<style scoped>

.shop-container {
  font-family: Arial, sans-serif;
}

/* HERO */
.hero {
  background: linear-gradient(to right, #0099f7, #f11712);
  color: white;
  text-align: center;
  padding: 80px 20px;
}

.hero h1 {
  font-size: 40px;
  margin-bottom: 10px;
}

.hero p {
  font-size: 18px;
  margin-bottom: 20px;
}

.cart {
  font-size: 18px;
  font-weight: bold;
  margin-top: 10px;
}

/* PRODUCTS */
.products {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
  padding: 60px 40px;
}

.card {
  background: white;
  border-radius: 15px;
  padding: 20px;
  text-align: center;
  box-shadow: 0 8px 20px rgba(0,0,0,0.1);
  transition: 0.3s ease;
}

.card:hover {
  transform: translateY(-10px);
}

.card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 10px;
}

.price {
  font-weight: bold;
  margin: 10px 0;
}

button {
  padding: 10px 20px;
  border: none;
  background: #007bff;
  color: white;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background: #0056b3;
  transform: scale(1.05);
}

/* RESPONSIVE */
@media (max-width: 1000px) {
  .products {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .products {
    grid-template-columns: 1fr;
  }

  .hero h1 {
    font-size: 28px;
  }
}

</style>


