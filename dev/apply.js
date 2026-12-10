/* USPK_APPLY — cambia los packs de la descripción (config udl) a Llevá 1 / Pack 3x1 / Pack semana / Pack mensual, estilo bombacha. */
window.USPK_APPLY=function(h,o,css){
  var i=h.search(/packs\s*:\s*\[/);if(i<0)throw 'sin packs';
  var a=h.indexOf('[',i),d=0,b=-1;
  for(var k=a;k<h.length;k++){var ch=h[k];if(ch=="'"){k=h.indexOf("'",k+1);continue}if(ch=='[')d++;else if(ch==']'){d--;if(!d){b=k+1;break}}}
  var old=h.slice(a,b);
  function get(q,f){var re=new RegExp("qty\\s*:\\s*"+q+"\\b");var j=old.search(re);if(j<0)return null;var st=old.lastIndexOf('{nombre',j);var seg=old.slice(st,j);var m=new RegExp(f+"\\s*:\\s*'([^']*)'").exec(seg);return m?m[1]:null}
  function cu(q){var u=get(q,'uni')||'';var m=/\$[\d.]+\s*c\/u/.exec(u.replace(/<[^>]+>/g,''));return m?m[0]:''}
  var P={};[3,5,8].forEach(function(q){P[q]={pr:get(q,'precio'),vj:get(q,'viejo'),cu:cu(q)};if(!P[q].pr)throw 'falta precio '+q});
  var G1="{ic:'📘',img:'',txt:'🎁 Guía de cuidado y lavado · GRATIS',val:'$11.990'}";
  var G2="{ic:'👜',img:'',txt:'🎁 Bolsa personalizada UltraDries · GRATIS',val:'$14.990'}";
  var AS="'💬 Asesoría por WhatsApp · <b>GRATIS</b>'",EN="'🚚 Envío a todo el país · <b>GRATIS</b>'";
  function pk(n,q,pr,vj,uni,etiq,sel,bul,reg){return "{nombre:'"+n+" <em>"+q+" "+(q==1?o.w1:o.wN)+"</em>',precio:'"+pr+"',viejo:'"+vj+"',uni:'"+uni+"',nav:'',"+(etiq?"etiq:'"+etiq+"',":"")+"qty:"+q+",sel:"+sel+",bul:["+bul.join(',')+"],regalos:["+reg.join(',')+"]}"}
  var nw='[\n    '+[
    pk('Llevá 1',1,o.p1,'',o.prueba,'',false,[],[]),
    pk('Pack 3x1',3,P[3].pr,P[3].vj,'<b>'+P[3].cu+'</b>','⭐ '+o.elegido,true,[],[G1]),
    pk('Pack semana',5,P[5].pr,P[5].vj,'<b>'+P[5].cu+'</b>','💬 Recomendado · Con asesoría',false,[AS],[G1]),
    pk('Pack mensual',8,P[8].pr,P[8].vj,'<b>'+P[8].cu+'</b>','🔥 Mejor oferta',false,o.envio?[AS,EN]:[AS],o.envio?[G1,G2]:[G1,G2])
  ].join(',\n    ')+'\n  ]';
  var n=h.slice(0,a)+nw+h.slice(b);
  if(css!==null){
    var tag='/* USPK estilos */';
    var sc='<script>'+tag+'(function(){if(document.getElementById("uspk-css"))return;var s=document.createElement("style");s.id="uspk-css";s.textContent='+JSON.stringify(css+'#udl-pk{'+o.vars+'}')+';document.head.appendChild(s)})();</script>';
    var t=n.indexOf(tag);
    if(t>-1){var s0=n.lastIndexOf('<script>',t),s1=n.indexOf('</script>',t)+9;n=n.slice(0,s0)+sc+n.slice(s1)}else n=n+'\n<p>\n'+sc+'\n</p>';
  }
  return {html:n,old:old,P:P};
};
