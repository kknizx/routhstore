const U=i=>`https://images.unsplash.com/photo-${i}?auto=format&fit=crop&w=1000&q=82`;
const SZ={feminino:['P','M','G','GG'],masculino:['P','M','G','GG'],calcados:['37','38','39','40','41','42','43'],acessorios:['Único']};
const L={feminino:'Feminino',masculino:'Masculino',calcados:'Calçados',acessorios:'Acessórios'};
const RAW=[
['vestido-signature','Vestido Signature','feminino','289,90','Novo','1539008835657-9e8e9680c956','A peça de destaque da coleção ROUTH, pensada para quem quer presença em qualquer ocasião.'],
['camisa-routh-linen','Camisa Routh Linen','masculino','199,90','Essential','1598808503746-f34c53b9323e','Uma camisa essencial, de corte limpo, para compor do trabalho ao fim de semana.'],
['bolsa-atelier','Bolsa Atelier','acessorios','249,90','Destaque','1523779917675-b6ed3a42a561','Acessório que fecha o look com acabamento e personalidade.'],
['runner-noir','Runner Noir','calcados','329,90','Limited','1542291026-7eec264c27ff','Calçado de edição limitada, escuro e versátil, com atitude no dia a dia.'],
['blusa-aura','Blusa Aura','feminino','159,90','Seleção','1551488831-00ddcb6c6bd3','Blusa leve e versátil, fácil de combinar com o restante da coleção.'],
['jaqueta-ebano','Jaqueta Ébano','masculino','379,90','Routh','1516826957135-700dedea698c','Jaqueta de presença forte, em tom escuro, para completar o visual.']];
const PRODUCTS=RAW.map(([slug,name,cat,price,tag,i,desc])=>({slug,name,cat,catLabel:L[cat],price,tag,img:U(i),desc,sizes:SZ[cat]}));
