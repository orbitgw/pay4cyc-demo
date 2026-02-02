<script setup>
    import HomeCover from '../components/HomeCover.vue';
    import { ref } from 'vue';
    import { useRouter } from 'vue-router'
    const bike = ref();
    const router = useRouter();

    const bike_id = router.currentRoute.value.params.id;
    console.log(bike_id);
    fetch("/static/bikes/index.json")
    .then((response) => response.json())
    .then((data) => {
        for(let i = 0; i < data.bikes.length; i++){
            if(data.bikes[i].id == bike_id){
                bike.value = data.bikes[i];
                break;
            }
        }
    });
</script>

<template>
    <div class="bike-detail-container" >
        <div class="col-md-4" style="height: 240px;">
            <img :src="'/static/bikes/'+bike.id+'.jpg'" class="bike-img" :alt="bike.name">
        </div>
        <div class="detail-body">
            <h2>{{ bike.name }}</h2>
            <p >{{ bike.price }}</p>
            <button class="btn btn-primary">购买</button>
        </div>
    </div>
</template>

<style scoped>
.bike-detail-container{
    position: relative;
    width: 95%;
    left:50%;
    transform: translateX(-50%);
    top:20px;
    padding: 32px;
    display: flex;
    height: calc(100vh - 100px);
    gap:32px;
}  
.bike-img{
    object-fit: cover;
    border: 1px solid #ddd;
    border-radius: 12px;
    height: 200px;
}
</style>