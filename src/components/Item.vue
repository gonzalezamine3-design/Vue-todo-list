<template>
    
    <div class="row m-3  p-3 gonza">
        <div class="col-md-6">
             <p class="text-success">{{ tache }}</p>

        </div>
        <div class="text-end col-md-6">
             <button class="btn text-center btn-danger" v-on:click="suppression">X</button>

        </div>
                  </div>
</template>
<script>
export default{
    name:'Item',
    props:['tache','suppression']
}
</script>
<style scoped>
button{
    width: 50px;
}
.gonza{
    border: solid 1px green;
    width:50%;
    border-radius: 10px;
}
</style>