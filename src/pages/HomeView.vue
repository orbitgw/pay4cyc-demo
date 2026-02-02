<script setup>
    import HomeCover from '../components/HomeCover.vue';
    import { ref } from 'vue';
    import { useRouter } from 'vue-router';
    const router = useRouter();

    const bikes = ref();
    const brands = ref();

    fetch("/static/bikes/index.json")
    .then((response) => response.json())
    .then((data) => {
        bikes.value = data.bikes;
    });

    fetch("/static/brands/index.json")
    .then((response) => response.json())
    .then((data) => {
        brands.value = data.brands;
    });

    function goBikeList() {
        window.scrollTo({ top: 0});
        router.push({path:'/bikes'})
    }
</script>

<template>
    <div class="section section-cover">
        <HomeCover/>
    </div>
    <div class="section section-primary">
        <div>
            <h2 style="text-align: center;width: 100%;padding: 20px 0;position: relative;top:0px;margin: 0px;">公路车</h2>
            <div class="bike-preview-container" >
                <div v-for="bike in bikes" class="card" style="width: 18rem;">
                    <RouterLink :to="'/buy/'+bike.id" class="link-without-underline">
                        <img :src="'/static/bikes/'+bike.id+'.jpg'" :alt="bike.name" class="card-img-top card-img" />
                        <div class="card-body">
                            <span class="card-text">{{ bike.name }}</span>
                        </div>
                    </RouterLink>
                </div>
            </div>
            <button class="btn btn-primary" style="display: block; margin: 0 auto; margin-bottom: 40px;position: relative;top:20px;" @click="goBikeList">查看更多</button>
        </div>
        <div>
            <h2 style="text-align: center;width: 100%;padding: 20px 0;position: relative;top:0px;margin: 0px;">合作品牌</h2>
            <div class="brands-container">
                <div v-for="brand in brands">
                    <img :src="'/static/brands/'+brand+'.png'" :alt="brand" style="height: 20px;" />
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.section{
    position: sticky;
    width: 100%;
    min-height: calc(100vh - 64px);
    top: 64px;
    background-color: #eee;
}
.section-cover{
    height: calc(100vh - 64px);
}
.section-primary{
    height: auto;
}
.bike-preview-container{
    position: relative;
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 16px;
}
.card-img{
    height: 180px;
    object-fit: cover;
}
.brands-container{
    position: relative;
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 32px;
    padding: 20px 0;
}
.card:hover{
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    transform: translateY(-4px);
    transition: all 0.3s ease;
}
</style>