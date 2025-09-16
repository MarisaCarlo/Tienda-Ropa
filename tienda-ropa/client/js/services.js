export const api = {
    async getProducts(){
      const res = await fetch('/api/products');
      if(!res.ok) throw new Error('Error al obtener productos');
      return res.json();
    },
    async getProduct(id){
      const res = await fetch(`/api/products/${id}`);
      if(!res.ok) throw new Error('Error al obtener producto');
      return res.json();
    },
    async sendContact(payload){
      const res = await fetch('/api/contact',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(payload)
      });
      return res.json();
    },
    async createOrder(order){
      const res = await fetch('/api/order',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(order)
      });
      return res.json();
    }
  };
  