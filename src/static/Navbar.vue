<script setup>

</script>
<template>
  <nav>
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/contact">Contact</RouterLink>
    <RouterLink to="/shop">Shop</RouterLink>
    <RouterLink to="/login">Login</RouterLink> 
    
  </nav>

</template>
<style scoped>
nav{
    background: linear-gradient(to left, black,rgb(85, 23, 23));
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-evenly;
    padding: 1rem;
    border-radius: 12px;
}
a{
    text-decoration: none;
    color:white;
    font-size: 1.2rem;
}
</style>

