// Fuente única de posts (recomendación/resumen incluido)
const POSTS=[
  {id:1,slug:'consejos-de-limpieza-facial',cat:'Consejos',title:'Consejos de limpieza facial',
   img:'assets/blog/limpieza-facial.jpg',
   summary:'Aprende una rutina simple de limpieza para mantener tu piel fresca y libre de impurezas.',
   content:`
     <p>Una buena <strong>limpieza facial</strong> es la base de toda rutina de cuidado. He aquí una guía rápida y efectiva para mantener tu piel fresca, equilibrada y lista para recibir tratamientos.</p>
     <h3>Pasos clave</h3>
     <ol>
       <li><strong>Desmaquillar (PM):</strong> Usa un bálsamo o aceite desmaquillante para retirar maquillaje, protector y suciedad acumulada.</li>
       <li><strong>Limpieza suave:</strong> Aplica un gel o espuma acorde a tu tipo de piel (suave para seca/sensible; seborregulador para mixta/grasa). Masajea 40–60 s y enjuaga con agua tibia.</li>
       <li><strong>Tonificar:</strong> Un tónico hidratante o calmante ayuda a equilibrar el pH y preparar la piel.</li>
       <li><strong>Exfoliación (1–2 veces/semana):</strong> Prefiere exfoliantes químicos suaves (AHA/BHA) para alisar y desobstruir poros sin fricción excesiva.</li>
     </ol>
     <h3>Consejos extra</h3>
     <ul>
       <li><strong>Temperatura del agua:</strong> Evita agua muy caliente; puede resecar e irritar.</li>
       <li><strong>Toalla limpia:</strong> Seca con toques suaves, sin frotar.</li>
       <li><strong>Constancia:</strong> Mañana y noche bastan; evita sobrelimpieza para no alterar la barrera cutánea.</li>
       <li><strong>Adaptación estacional:</strong> En climas fríos, fórmulas más cremosas; en calor, texturas ligeras.</li>
     </ul>
   `},
  {id:2,slug:'tips-de-cuidado-nocturno',cat:'Tips',title:'5 Tips de cuidado de la piel en la noche',
   img:'assets/blog/cuidado-noche.jpg',
   summary:'Optimiza tu rutina nocturna con pasos prácticos para regenerar tu piel mientras duermes.',
   content:`
     <p>Aquí tienes cinco consejos clave para el cuidado de la piel por la noche:</p>
     <ol>
       <li><strong>Limpia a fondo el rostro:</strong> Desmaquíllate y lávate la cara para eliminar suciedad, grasa y maquillaje acumulados durante el día.</li>
       <li><strong>Aplica un sérum:</strong> Utiliza un sérum con ingredientes activos específicos para potenciar la reparación de la piel mientras duermes.</li>
       <li><strong>Hidrata con una crema de noche:</strong> Elige una crema adecuada para tu tipo de piel para nutrirla y revitalizarla durante la noche.</li>
       <li><strong>No olvides los labios:</strong> Protege e hidrata con un bálsamo para mantenerlos suaves y saludables.</li>
       <li><strong>Considera una mascarilla semanal:</strong> Incorpora una mascarilla facial una o dos veces por semana para un tratamiento y nutrición extra.</li>
     </ol>
   `},
  {id:3,slug:'consejos-piel-grasa',cat:'Consejos',title:'Consejos para personas con piel grasa',
   img:'assets/blog/piel-grasa.jpg',
   summary:'Controla el brillo y equilibra tu piel con recomendaciones de productos y hábitos efectivos.',
   content:`
     <p>Para el cuidado de la <strong>piel grasa</strong>, es fundamental seguir una rutina de <strong>limpieza suave</strong> por la mañana y noche con limpiadores sin aceite, hidratar con productos <strong>no comedogénicos</strong> y usar exfoliantes con moderación. También es importante elegir cosméticos específicos para piel grasa y mantener una <strong>dieta equilibrada</strong>, evitando el exceso de productos lácteos y de alto índice glucémico.</p>
     <h3>Rutina de limpieza y cuidado</h3>
     <ul>
       <li><strong>Limpieza:</strong> Lava el rostro dos veces al día con un gel suave y adecuado para piel grasa, que elimine el exceso de sebo sin irritar ni resecar.</li>
       <li><strong>Exfoliación:</strong> Realiza una exfoliación regular pero moderada para desobstruir los poros. Evita la exfoliación excesiva que puede causar irritación.</li>
       <li><strong>Hidratación:</strong> No te saltes la hidratación. Usa cremas ligeras, no comedogénicas, sin aceites y con acabado mate.</li>
       <li><strong>Protector solar:</strong> Utiliza un protector diario de amplio espectro con textura no grasa.</li>
       <li><strong>Maquillaje:</strong> Elige bases y polvos matificantes diseñados para piel grasa que no obstruyan los poros.</li>
       <li><strong>Remedios caseros:</strong> Sé cauteloso. La clara de huevo con limón puede contraer poros, pero podría irritar pieles sensibles.</li>
     </ul>
     <h3>Alimentación</h3>
     <ul>
       <li><strong>Dieta balanceada:</strong> Prioriza frutas, verduras y agua.</li>
       <li><strong>Moderación:</strong> Limita el exceso de lácteos y alimentos con alto índice glucémico (harinas blancas y azúcares), que pueden aumentar la producción de grasa y los brotes.</li>
     </ul>
   `},
  {id:4,slug:'alimentos-para-la-piel',cat:'Información',title:'Alimentos que ayudan a mantenerte joven',
   img:'assets/blog/alimentos-joven.jpg',
   summary:'Descubre alimentos que favorecen la salud de tu piel desde adentro.',
   content:`
     <p>Para mantener una apariencia joven, consume <strong>alimentos ricos en antioxidantes</strong> como tomates, arándanos y chocolate oscuro, <strong>grasas saludables</strong> como aceite de oliva y aguacate, y <strong>proteínas</strong> como el pescado (especialmente salmón). Otros alimentos beneficiosos incluyen el brócoli, los frutos secos, el yogur, el té verde y el jengibre.</p>
     <h3>Frutas y verduras</h3>
     <ul>
       <li><strong>Tomates:</strong> Ricos en licopeno, un antioxidante que protege la piel del daño solar.</li>
       <li><strong>Arándanos y otras bayas:</strong> Repletos de antioxidantes que protegen contra los radicales libres.</li>
       <li><strong>Aguacates:</strong> Contienen grasas saludables, vitamina E y potasio, que ayudan a mantener la piel hidratada.</li>
       <li><strong>Brócoli:</strong> Aporta vitaminas A, C y K, promueve la producción de colágeno y protege la piel.</li>
       <li><strong>Espinacas:</strong> Llenas de antioxidantes, vitamina C, vitamina E y luteína, que protegen la piel del envejecimiento prematuro.</li>
       <li><strong>Jengibre:</strong> Contiene gingerol, un potente antiinflamatorio y antioxidante que ayuda a aliviar el dolor y la inflamación.</li>
       <li><strong>Uvas negras:</strong> Contienen resveratrol, con propiedades antioxidantes y antiinflamatorias que cuidan el corazón.</li>
     </ul>
     <h3>Proteínas y grasas saludables</h3>
     <ul>
       <li><strong>Pescado (salmón, sardinas):</strong> Fuente de omega‑3, esenciales para la salud de la piel.</li>
       <li><strong>Aceite de oliva:</strong> Con polifenoles antioxidantes que protegen contra el envejecimiento.</li>
       <li><strong>Frutos secos:</strong> Aportan grasas no saturadas, vitaminas, minerales y antioxidantes.</li>
     </ul>
   `}
];

// Render de tarjetas en blog.html: convertir cards en enlaces a post.html
(function enableLinksOnBlog(){
  const grid=document.getElementById('blogList');
  if(!grid) return;
  const nodes=Array.from(grid.querySelectorAll('.blog-card'));
  nodes.forEach((card,idx)=>{
    const p=POSTS[idx%POSTS.length];
    card.style.cursor='pointer';
    card.addEventListener('click',()=>{
      location.href=`post.html?slug=${encodeURIComponent(p.slug)}`;
    });
  });
})();

// post.html: poblar contenido desde slug
(function hydratePost(){
  const params=new URLSearchParams(location.search);
  const slug=params.get('slug');
  if(!slug){ return; }
  const p=POSTS.find(x=>x.slug===slug);
  if(!p){ return; }
  document.title=`${p.title} | Piel Divina`;
  const titleEl=document.getElementById('postTitle');
  const catEl=document.getElementById('postCat');
  const dateEl=document.getElementById('postDate');
  const imgEl=document.getElementById('postImage');
  const contentEl=document.getElementById('postContent');

  if(titleEl) titleEl.textContent=p.title;
  if(catEl) catEl.textContent=p.cat;
  if(dateEl) dateEl.textContent=new Date().toLocaleDateString('es-BO',{year:'numeric',month:'long',day:'numeric'});
  if(imgEl) imgEl.src=p.img;
  if(contentEl){
    contentEl.innerHTML = p.content || `
      <p>${p.summary}</p>
      <p>Recomendaciones:</p>
      <ul>
        <li>Usa productos adecuados para tu tipo de piel.</li>
        <li>Evita tocarte el rostro con las manos sucias.</li>
        <li>Hidrata y usa protector solar todos los días.</li>
      </ul>
    `;
  }

  // compartir
  const url=encodeURIComponent(location.href);
  const text=encodeURIComponent(p.title);
  const shareFb=document.getElementById('shareFb'); if(shareFb) shareFb.href=`https://www.facebook.com/sharer/sharer.php?u=${url}`;
  const shareTw=document.getElementById('shareTw'); if(shareTw) shareTw.href=`https://twitter.com/intent/tweet?url=${url}&text=${text}`;
  const shareWa=document.getElementById('shareWa'); if(shareWa) shareWa.href=`https://wa.me/?text=${text}%20${url}`;
  const shareMail=document.getElementById('shareMail'); if(shareMail) shareMail.href=`mailto:?subject=${text}&body=${url}`;
})();
