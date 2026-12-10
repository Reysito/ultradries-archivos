window.KPRECIOS=function(h,P,envio){
  var i=h.search(/packs\s*:\s*\[/);if(i<0)throw 'sin packs';
  var a=h.indexOf('[',i),d=0,b=-1;
  for(var k=a;k<h.length;k++){var ch=h[k];if(ch=="'"){k=h.indexOf("'",k+1);continue}if(ch=='[')d++;else if(ch==']'){d--;if(!d){b=k+1;break}}}
  var arr=h.slice(a,b);
  var objs=arr.split(/\n\s*(?=\{nombre:)/);
  objs=objs.map(function(o){var m=/qty:(\d+)/.exec(o);if(!m)return o;var q=+m[1],p=P[q];if(!p)return o;
    o=o.replace(/precio:'[^']*'/,"precio:'"+p.pr+"'").replace(/viejo:'[^']*'/,"viejo:'"+(p.vj||'')+"'");
    if(p.cu)o=o.replace(/uni:'[^']*'/,"uni:'<b>"+p.cu+"</b>'");
    if(q==8&&envio&&o.indexOf('Envío a todo el país')<0)o=o.replace(/bul:\[([^\]]*)\]/,function(x,y){return "bul:["+y+",'🚚 Envío a todo el país · <b>GRATIS</b>']"});
    return o});
  return h.slice(0,a)+objs.join('\n    ')+h.slice(b);
};
