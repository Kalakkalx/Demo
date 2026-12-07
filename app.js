const sweets=[
['Motichoor ladoo','Saffron pearls & cardamom','Ladoos',35],
['Kaju katli','Cashew & silver leaf','Barfi & peda',45],
['Mysore pak','Golden gram flour & ghee','Classics',30],
['Rose peda','Milk fudge & rose petals','Barfi & peda',35],
['Pistachio barfi','Pistachio & slow-cooked milk','Barfi & peda',45],
['Jalebi','Crisp spirals in saffron syrup','Classics',25],
['Coconut ladoo','Soft coconut & condensed milk','Ladoos',30],
['Gulab jamun','Warm spice & rose syrup','Classics',30],
['Milk cake','Caramelised milk & cardamom','Classics',35]];
const el=id=>document.getElementById(id),dialog=document.querySelector('dialog'),status=document.querySelector('output');
let box=[],filter='All sweets',feature=0,timer;
try{const data=JSON.parse(localStorage.malliBox||'[]');if(Array.isArray(data))box=data.filter(i=>Number.isInteger(i)&&sweets[i]).slice(0,6)}catch{}
function update(){el('count').textContent=box.length;el('items').innerHTML=box.length?box.map((i,j)=>'<div class="row"><span>'+sweets[i][0]+'</span><button data-remove="'+j+'" aria-label="Remove '+sweets[i][0]+'">Remove</button></div>').join(''):'<p>Your box is empty. Pick a sweet from the counter.</p>';el('total').textContent=box.length+' / 6 pieces · ₹'+box.reduce((a,i)=>a+sweets[i][3],0);el('save').disabled=!box.length;try{localStorage.malliBox=JSON.stringify(box)}catch{}}
function render(){document.querySelector('.filters').innerHTML=['All sweets','Ladoos','Barfi & peda','Classics'].map(f=>'<button aria-pressed="'+(filter===f)+'">'+f+'</button>').join('');el('grid').innerHTML=sweets.map(([name,desc,cat,price],i)=>filter==='All sweets'||filter===cat?'<article><img loading="lazy" src="img/'+i+'.webp" alt="'+name+'"><h3>'+name+'</h3><p>'+desc+'</p><div class="cardfoot"><span>₹'+price+' / piece</span><button data-add="'+i+'" aria-label="Add '+name+' to box">+ Box</button></div></article>':'').join('')}
document.querySelector('.filters').onclick=e=>{if(e.target.matches('button')){filter=e.target.textContent;render();document.querySelector('[aria-pressed=true]').focus()}};
el('grid').onclick=e=>{if(!e.target.matches('[data-add]'))return;if(box.length>=6){dialog.showModal();return}const i=Number(e.target.dataset.add);box.push(i);update();status.textContent=sweets[i][0]+' added · '+box.length+'/6';clearTimeout(timer);timer=setTimeout(()=>status.textContent='',2200)};
el('open').onclick=()=>dialog.showModal();el('close').onclick=()=>dialog.close();
el('items').onclick=e=>{if(e.target.matches('[data-remove]')){box.splice(Number(e.target.dataset.remove),1);update()}};
el('save').onclick=()=>{const url=URL.createObjectURL(new Blob([['MALLI · HOUSE OF MITHAI','Your tasting box','',...box.map(i=>sweets[i][0]+' — ₹'+sweets[i][3]),'',el('total').textContent,'Concept by hollowboat · Demo selection'].join('\n')],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='malli-gift-box.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
el('next').onclick=()=>{feature=(feature+1)%sweets.length;el('featured').src='img/'+feature+'.webp';el('featured').alt=el('caption').textContent=sweets[feature][0]};
render();update();
