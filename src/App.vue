<template>
  <div class="bg-dark min-vh-100">
    <h1 class="text-center text-success ">To do list</h1>
    <form action="">
      <div>
        <label class="text-white" for="action">Ajouter une tache</label>
        <input class="form-control krkr" v-model="formData.tache" type="text" name="" id="">
      </div>
      <button class="btn btn-outline-success m-3" v-on:click.prevent="creationItem" >Creer une tache</button>
    </form>
    <ul>
      <li v-for="(tache,index ) in tableau" :key="index">
        <item :id="index" :tache="tache" :suppression="suppression" />
      </li>
    </ul>
  </div>
  
  
  
  
</template>
<script>
export default {
  name:'App',
  data(){
    return {
      formData :{
        tache:''
      },
      tableau:[]
    }
  },
  methods:{
    creationItem(){
      this.tableau.push(this.formData.tache)
      this.formData.tache=''
    },
    suppression(e){
      console.log(e.target.parentNode.id)
       this.tableau.splice(e.target.parentNode.id,1)
    }

  }
}

</script>
<style scoped>
ul{
  list-style: none;
}
.krkr{
  width: 50%;
}
</style>
