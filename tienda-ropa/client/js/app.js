import { api } from './services.js';

const { createApp } = Vue;

createApp({
  data(){
    return {
      products: [],
      cart: [],
      search: '',
      sort: 'name',
      selected: null,
      contact: {name:'', email:'', product:'', message:''},
      contactStatus: ''
    };
  },
  computed:{
    filteredProducts(){
      let out = this.products.filter(p => p.name.toLowerCase().includes(this.search.toLowerCase()));
      if(this.sort === 'price_asc') out.sort((a,b)=>a.price-b.price);
      else if(this.sort === 'price_desc') out.sort((a,b)=>b.price-a.price);
      else out.sort((a,b)=>a.name.localeCompare(b.name));
      return out;
    },
    cartTotal(){
      return this.cart.reduce((s,i)=>s + (i.price * i.qty), 0);
    }
  },
  methods:{
    async loadProducts(){
      try{
        this.products = await api.getProducts();
      }catch(err){
        console.error(err);
        alert('No se pudieron cargar los productos.');
      }
    },
    viewProduct(p){
      this.selected = p;
    },
    addToCart(p){
      const found = this.cart.find(i=>i.id===p.id);
      if(found) found.qty++;
      else this.cart.push({id:p.id,name:p.name,price:p.price,qty:1});
    },
    removeFromCart(index){
      this.cart.splice(index,1);
    },
    async checkout(){
      const order = {items:this.cart, total:this.cartTotal, date: new Date().toISOString()};
      const res = await api.createOrder(order);
      if(res && res.success){
        alert('Pedido realizado. ID: ' + (res.orderId||'---'));
        this.cart = [];
      } else alert('Error al procesar pedido.');
    },
    async sendContact(){
      try{
        const res = await api.sendContact(this.contact);
        if(res && res.success){
          this.contactStatus = 'Mensaje enviado. ¡Gracias!';
          this.contact = {name:'', email:'', product:'', message:''};
        } else {
          this.contactStatus = 'Hubo un error al enviar.';
        }
      }catch(e){
        console.error(e);
        this.contactStatus = 'Error de red.';
      } finally {
        setTimeout(()=> this.contactStatus='',4000);
      }
    }
  },
  mounted(){
    this.loadProducts();

    const menuToggle = document.getElementById('menuToggle');
    const mainMenu = document.getElementById('mainMenu');
    if(menuToggle){
      menuToggle.addEventListener('click', ()=>{
        const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!expanded));
        mainMenu.style.display = expanded ? 'none' : 'flex';
      });
    }
  }
}).mount('#app');
