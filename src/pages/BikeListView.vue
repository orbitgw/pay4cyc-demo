<script setup>
    import HomeCover from '../components/HomeCover.vue';
    import { ref } from 'vue';

    const bikes = ref();

    fetch("/static/bikes/index.json")
    .then((response) => response.json())
    .then((data) => {
        bikes.value = data.bikes;
    });
</script>

<template>
    <div class="bike-preview-container" >
        <div class="card mb-3" style="width: 100%;height: 240px;" v-for="bike in bikes">
            <RouterLink :to="'/buy/'+bike.id" class="link-without-underline">
                <div class="row g-0">
                    <div class="col-md-4" style="height: 240px;">
                        <img :src="'/static/bikes/'+bike.id+'.jpg'" class="img-fluid rounded-start card-img" :alt="bike.name">
                    </div>
                    <div class="col-md-8">
                    <div class="card-body">
                        <h5 class="card-title">{{ bike.name }}</h5>
                        <p class="card-text">{{ bike.price }}</p>
                    </div>
                    </div>
                </div>
            </RouterLink>
        </div>
    </div>
</template>

<style scoped>
.bike-preview-container{
    position: relative;
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 16px;
    padding: 20px;
}
.card-img{
    height: 236px;
    object-fit: cover;
}
.card:hover{
    border: 2px solid #007bff;
    transform: scale(102%);
    transition: all 0.3s ease;
}
</style>