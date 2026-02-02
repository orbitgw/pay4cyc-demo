<script setup>
    import {ref, Transition} from 'vue'
    const show = ref(true)
    const imgArr = ref([
        {src:'/static/imgs/cover/cover1.png', title:'探索无止境'},
        {src:'/static/imgs/cover/cover2.png', title:'追寻自然之美'},
        {src:'/static/imgs/cover/cover3.png', title:'城市骑行新体验'},
    ])
    const imgIndex = ref(0)
    setInterval(() => {
        imgIndex.value = (imgIndex.value + 1) % imgArr.value.length
    },4000)

</script>

<template>
    <div class="cover-banner"> 
        <div v-for="(item, index) in imgArr" :key="item.title" class="cover-item">
            <transition name="cv">
                <div v-if="index === imgIndex" class="cover-image-bg">
                    <img :src="item.src" class="cover-image"/>
                    <span class="cover-title">{{ item.title }}</span>
                </div>
            </transition>
        </div>
    </div>
</template>

<style scoped>
.cover-banner{
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    background-color: #000;
}
.cover-item{
    position: absolute;
    top: 0;
    width: 100%;
    height: 100%;
}
.cover-title{
    position: absolute;
    right: 20px;
    bottom: 20%;
    color: #fff;
    font-size: 72px;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.7);
    font-weight: 900;
}
.cover-image{
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: -999;
    top: 0px; 
    left: 0px; 
    overflow: hidden; 
    background-position: center center; 
    background-repeat: no-repeat; 
    background-size: cover; 
    user-select: none; 
    display: block;
}

.cv-enter-active{
  transition: opacity 0.8s ease;
}

.cv-enter-from,
.cv-leave-to {
  opacity: 0.4;
}
</style>