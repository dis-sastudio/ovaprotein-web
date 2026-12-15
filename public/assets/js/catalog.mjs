// Generado por build.py desde data/catalog.json. No editar a mano.
export default {
 "_nota": "Precios en CENTAVOS de USD con IVA incluido. Edita y ejecuta `python3 build.py`. El servidor recalcula todo con este archivo. La promo 2x50 solo aplica con payMethod 'transfer' (pedido por WhatsApp); el cobro con tarjeta (PayPhone) siempre usa el precio normal. freeFrom null = sin envío gratis.",
 "currency": "USD",
 "taxRate": 0.15,
 "pricesIncludeTax": true,
 "scoop": {
  "_nota": "Porción recomendada: 4 scoops de 8 g = 32 g de polvo. proteinGrams = proteína por porción (83,07 %).",
  "grams": 32,
  "proteinGrams": 26.6,
  "scoopGrams": 8,
  "scoopsPerServing": 4
 },
 "products": [
  {
   "id": "ova-pro-500",
   "sku": "OVAPRO-500",
   "gtin": "",
   "name": "OVA PRO+ 500 g",
   "short": "Bolsa de 500 g · 15 porciones",
   "sizeGrams": 500,
   "servings": 15,
   "price": 2700,
   "compareAt": null,
   "image": "ova-pro-bolsa",
   "tag": "",
   "promo": false,
   "inStock": true
  }
 ],
 "coupons": {},
 "shipping": {
  "freeFrom": null,
  "freeExcludes": [],
  "zones": [
   {
    "id": "local",
    "label": "Quito (entrega a domicilio, 24 h)",
    "price": 200
   },
   {
    "id": "nacional",
    "label": "Otras provincias de Ecuador continental (24–72 h)",
    "price": 500
   }
  ]
 },
 "promotions": [
  {
   "id": "2x50-transferencia",
   "productId": "ova-pro-500",
   "minQty": 2,
   "perBundle": true,
   "unitPrice": 2500,
   "payMethod": "transfer",
   "label": "2 × 500 g por $50 pagando por transferencia",
   "short": "2 por $50"
  }
 ]
};
