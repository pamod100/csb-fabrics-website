export const shop = {
 name:'CSB Fabrics',
 formal:'CSB Cut Piece Center',
 city:'Godakawela',
 address:'Main Street, Godakawela 70160, Sri Lanka',
 phone:'076 051 7843',
 tel:'+94760517843',
 whatsapp:'https://wa.me/94760517843',
 facebook:'https://web.facebook.com/profile.php?id=100062944644181',
};
export type Unit='m'|'yd';
export type Product={id:string;name:string;category:string;color:string;pattern:string;price:number;unit:Unit;stock:number;sheet:1|2;tile:number;description:string;use:string};
export const fabrics:Product[]=[
 {id:'CTTN-DES001',name:'Blue Botanical Cotton',category:'Cotton',color:'Blue',pattern:'Printed',price:390,unit:'yd',stock:36,sheet:1,tile:0,description:'A light botanical print on an ivory base, with a soft woven cotton feel.',use:'Everyday dresses, blouses and craft projects'},
 {id:'LINN-DES002',name:'Sage Green Linen',category:'Linen',color:'Green',pattern:'Plain',price:550,unit:'yd',stock:24,sheet:1,tile:1,description:'An airy sage-toned linen with a natural, textured finish.',use:'Relaxed shirts, dresses and separates'},
 {id:'CHFN-DES003',name:'Blush Chiffon',category:'Chiffon',color:'Pink',pattern:'Plain',price:450,unit:'m',stock:18,sheet:1,tile:2,description:'Soft blush chiffon with a lightweight, flowing appearance.',use:'Layered garments, scarves and occasion wear'},
 {id:'CTTN-DES004',name:'Midnight Floral Cotton',category:'Cotton',color:'Blue',pattern:'Printed',price:420,unit:'yd',stock:32,sheet:1,tile:3,description:'A deep navy floral print with delicate neutral botanical details.',use:'Dresses, shirts and creative sewing'},
 {id:'LINN-DES005',name:'Natural Sand Linen',category:'Linen',color:'Beige',pattern:'Plain',price:590,unit:'yd',stock:20,sheet:1,tile:4,description:'Warm neutral linen with a natural woven texture and understated finish.',use:'Tops, trousers and soft furnishings'},
 {id:'SATN-DES006',name:'Emerald Satin',category:'Satin',color:'Green',pattern:'Plain',price:650,unit:'m',stock:16,sheet:1,tile:5,description:'A rich emerald satin with luminous, fluid folds.',use:'Evening wear and occasion details'},
 {id:'VISC-DES007',name:'Wildflower Viscose',category:'Viscose',color:'Orange',pattern:'Printed',price:475,unit:'yd',stock:30,sheet:2,tile:0,description:'A warm floral print with a soft, draping appearance.',use:'Flowing dresses and lightweight tops'},
 {id:'POLY-DES008',name:'Ocean Blue Polyester',category:'Polyester',color:'Blue',pattern:'Plain',price:295,unit:'m',stock:45,sheet:2,tile:1,description:'A versatile mid-blue woven fabric with a smooth look.',use:'Everyday garments and practical sewing'},
 {id:'LACE-DES009',name:'Midnight Floral Lace',category:'Lace',color:'Black',pattern:'Textured',price:680,unit:'m',stock:11,sheet:2,tile:2,description:'Delicate floral lace with an elegant dark textured design.',use:'Overlays, occasion wear and decorative details'},
 {id:'LINN-DES010',name:'Terracotta Linen',category:'Linen',color:'Orange',pattern:'Plain',price:550,unit:'yd',stock:22,sheet:2,tile:3,description:'A warm clay-toned linen with visible woven texture.',use:'Casual dresses, shirts and coordinated sets'},
 {id:'CTTN-DES011',name:'Lavender Garden Cotton',category:'Cotton',color:'Purple',pattern:'Printed',price:390,unit:'yd',stock:27,sheet:2,tile:4,description:'A delicate lavender ground with a scattered garden-inspired print.',use:'Dresses, blouses and accessories'},
 {id:'LACE-DES012',name:'Ivory Eyelet Lace',category:'Lace',color:'White',pattern:'Textured',price:590,unit:'yd',stock:9,sheet:2,tile:5,description:'An ivory textile with embroidered eyelet details.',use:'Summer garments and decorative panels'},
];
export const categories=['All fabrics','Cotton','Linen','Chiffon','Satin','Viscose','Polyester','Lace'];
export const colours=[{name:'Blue',hex:'#41638a'},{name:'Green',hex:'#719577'},{name:'Pink',hex:'#d49b9c'},{name:'Beige',hex:'#b9a48c'},{name:'Orange',hex:'#bc7550'},{name:'Purple',hex:'#a998ca'},{name:'Black',hex:'#292b29'},{name:'White',hex:'#faf9f4'}];
export const money=(value:number)=>'Rs. '+value.toLocaleString('en-LK',{maximumFractionDigits:2,minimumFractionDigits:0});
export const qtyText=(value:number)=>Number(value.toFixed(2)).toString();
export const unitName=(unit:Unit)=>unit==='m'?'metre':'yard';
export type CartLine={productId:string;qty:number};
export type Order={id:string;createdAt:string;customer:{name:string;phone:string;method:'Delivery'|'Store pickup';address:string;note:string};items:{sku:string;name:string;quantity:number;unit:Unit;unitPrice:number;total:number}[];subtotal:number;status:'Draft enquiry'};
export function orderText(order:Order){
 return 'Hello '+shop.name+'! I would like to enquire about these fabrics.\n\nReference: '+order.id+'\n'+order.items.map((x,i)=>(i+1)+'. '+x.name+' ('+x.sku+') — '+qtyText(x.quantity)+' '+x.unit+' × '+money(x.unitPrice)+' = '+money(x.total)).join('\n')+'\n\nEstimated subtotal: '+money(order.subtotal)+' (demo prices; please confirm).\nName: '+order.customer.name+'\nPhone: '+order.customer.phone+'\nFulfilment: '+order.customer.method+(order.customer.address?'\nAddress: '+order.customer.address:'')+(order.customer.note?'\nNotes: '+order.customer.note:'')+'\nPlease confirm current availability, actual prices and any delivery charges.';
}
