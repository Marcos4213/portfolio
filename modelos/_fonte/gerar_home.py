import os
D=os.path.dirname(os.path.abspath(__file__))
# Gera modelos/index.html a partir de home.tpl.html. Uso: python3 modelos/_fonte/gerar_home.py && node build.mjs
import json, urllib.parse
WA='5511913221587'  # o build.mjs também força o número de templates/contato.mjs
def wa(msg): return f"https://wa.me/{WA}?text="+urllib.parse.quote(msg)
NICHOS=[
 ('salao','beleza','Salão & Estética','Para salão de cor, clínica de estética e studio de unhas/cílios. Três posicionamentos, três estruturas de funil diferentes.',[
  dict(n='1',nome='Lumiê Atelier de Cor',tipo='Salão premium de loiros e cor',local='Moema · SP',mod=13,un='blocos',
   funil=['Medo','Método','Prova','Consultoria','Preço','Agenda'],tech=['Quiz do tom ideal','Antes/depois na mesma foto','Celular 3D com WhatsApp rodando','Cards que empilham no scroll'],
   apres='Salão que cobra caro por cor: abra o quiz e deixe ela ver o celular girando.',cor='#B98A4E'),
  dict(n='2',nome='Sálvia Estética Avançada',tipo='Clínica de estética com biomédica',local='Cambuí · Campinas',mod=8,un='módulos',
   funil=['Diagnóstico','Protocolo','Segurança','Agenda'],tech=['Pré-diagnóstico em 4 passos','Protocolos em trilho horizontal','Agenda de 14 dias'],
   apres='Clínica que vende confiança: comece pelo pré-diagnóstico e termine na agenda.',cor='#6E8B6B'),
  dict(n='3',nome='Cereja Studio',tipo='Studio de unhas, sobrancelha e cílios',local='Jardim · Santo André',mod=5,un='módulos',
   funil=['Livres hoje','Monte e reserve'],tech=['Horários livres calculados pela hora','Cardápio com sacola','Clube com economia calculada'],
   apres='Studio de bairro: mostre o “livres hoje” e monte a sacola com ela.',cor='#C8102E'),
 ]),
 ('otica','otica','Ótica','Para ótica boutique, ótica popular e ótica infantil/esportiva. Três posicionamentos, três estruturas de funil diferentes.',[
  dict(n='1',nome='Óptica Áurea',tipo='Boutique de grife',local='Vila Nova Conceição · SP',mod=10,un='módulos',
   funil=['Desejo','Coleções','Visagismo','Atendimento','Agenda'],tech=['Lente que desembaça com o scroll','Quiz de rosto e estilo','Coleções em trilho horizontal'],
   apres='Ótica de alto padrão: role a lente desembaçando e faça o quiz de rosto.',cor='#C8A96A'),
  dict(n='2',nome='Ótica Visão Certa',tipo='Popular com exame grátis',local='Centro · Santo André',mod=8,un='módulos',
   funil=['Oferta','Monte seu óculos','Prova','Agenda do exame'],tech=['Montador de óculos com preço ao vivo','Antes/depois da visão','Agenda do exame'],
   apres='Ótica de volume: monte um óculos com preço e parcelas na frente dela.',cor='#1747E0'),
  dict(n='3',nome='Ótica Pique',tipo='Infantil e esportiva',local='Moema · SP',mod=5,un='módulos',
   funil=['Sinais','Garantia','Agenda'],tech=['Teste dos sinais com medidor','Cena da armação que dobra e volta','Agenda por idade e período'],
   apres='Ótica infantil: faça o teste dos sinais como se fosse a mãe.',cor='#0E9F94'),
 ]),
 ('conce','concessionaria','Concessionária','Para loja de seminovos e zero-km. Loja online completa, com busca, financiamento e compra segura. O painel interno para o dono cadastrar carros, preços e ofertas vem na versão completa.',[
  dict(n='1',nome='Pátio Oeste Automóveis',tipo='Seminovos e zero-km com consultor',local='Alphaville · Barueri',mod=12,un='módulos',
   funil=['Estoque','Comparar','Simulador','Usado e test-drive','WhatsApp'],
   tech=['Busca, filtros e comparador de até 3 carros','Simulador de parcela com CET','Compra segura: CDC, LGPD e laudo','Prévia visual do painel do dono'],
   apres='Dono de loja de carro: busque um SUV, abra o simulador e mostre a mensagem pronta no WhatsApp. O painel interno aparece só como prévia — na versão completa ele cadastra os carros.',
   cor='#C4843A'),
 ]),
 ('roupas','roupas','Loja de roupa','Para boutique e loja de giro. Loja online com filtros, página de produto, sacola e pedido no WhatsApp. Dois jeitos de vender: consulta no provador e giro de balcão.',[
  dict(n='1',nome='Bruma Atelier',tipo='Boutique feminina com consulta',local='Alphaville · Barueri',mod=10,un='módulos',
   funil=['Desejo','Lookbook','Quiz','Provador','Sacola','WhatsApp'],
   tech=['Lookbook pinado no scroll','Quiz de estilo e montador de look','Loja com filtros, guia de medidas e sacola','Pedido no WhatsApp da consultora'],
   apres='Boutique: role o lookbook, monte um look e reserve no provador — o pedido abre no WhatsApp da Helena.',
   cor='#8F3D2C'),
  dict(n='2',nome='Giro',tipo='Loja de giro no centro',local='Centro · Osasco',mod=7,un='módulos',
   funil=['Oferta da semana','Chegou hoje','Sacola','WhatsApp'],
   tech=['Celular 3D com WhatsApp rodando','Countdown da promoção da semana','Guia de tamanho e entrega por CEP','Sacola com pedido pronto no zap'],
   apres='Loja de giro: mostre o que chegou hoje, meta na sacola e mande o pedido para a Tânia separar no balcão.',
   cor='#FF7A14'),
 ]),
]
import unicodedata
def dom(n): return ''.join(c for c in unicodedata.normalize('NFD',n.lower()) if c.isalnum() and ord(c)<128)
def esc(s): return s.replace('&','&amp;').replace('<','&lt;').replace('>','&gt;').replace('"','&quot;')
tabs=''; panels=''
for i,(key,slug,label,desc,ds) in enumerate(NICHOS):
  sel='true' if i==0 else 'false'
  n=len(ds)
  qtd=f'{n} demo' if n==1 else f'{n} demos'
  tabs+=f'<button class="tab" role="tab" id="t-{key}" aria-controls="p-{key}" aria-selected="{sel}" data-k="{key}">{esc(label)}<small>{qtd}</small></button>'
  cards=''
  for j,d in enumerate(ds):
    url=f'../{slug}/{d["n"]}/'
    funil=''.join(f'<li>{esc(f)}</li>' for f in d['funil'])
    tech=''.join(f'<li>{esc(t)}</li>' for t in d['tech'])
    msg=f'Oi Marcos! Vi o modelo {d["nome"]} ({label}) e quero um site assim pro meu negócio.'
    share='https://wa.me/?text='+urllib.parse.quote(f'Olha como pode ficar o site do seu negócio: https://marcos4213.github.io/portfolio/{slug}/{d["n"]}/')
    cards+=f'''
      <article class="demo rv" style="--c:{d['cor']};--d:{j*90}ms">
        <a class="shot" href="{url}" aria-label="Abrir a demo {esc(d['nome'])}">
          <span class="bar"><i></i><i></i><i></i><em>{dom(d['nome'])}.com.br</em></span>
          <img src="img/{slug}-{d['n']}.webp" width="800" height="500" alt="Primeira tela da demo {esc(d['nome'])}" loading="lazy" decoding="async">
          <span class="mods"><b>{d['mod']}</b> {d['un']}</span>
        </a>
        <div class="dbody">
          <p class="tipo"><span class="dot"></span>{esc(d['tipo'])} · {esc(d['local'])}</p>
          <h3>{esc(d['nome'])}</h3>
          <ol class="funil" aria-label="Funil">{funil}</ol>
          <ul class="tech" aria-label="Tecnologia">{tech}</ul>
          <p class="apres"><b>Como apresentar</b>{esc(d['apres'])}</p>
          <div class="acts">
            <a class="btn-open" href="{url}">Abrir demo <span aria-hidden="true">↗</span></a>
            <a class="btn-mini" href="{share}" target="_blank" rel="noopener" title="Enviar o link desta demo para a cliente">Mandar link</a>
          </div>
        </div>
      </article>'''
  hidden='' if i==0 else ' hidden'
  panels+=f'''
    <div class="panel" role="tabpanel" id="p-{key}" aria-labelledby="t-{key}"{hidden}>
      <p class="pdesc">{esc(desc)}</p>
      <div class="demos">{cards}
      </div>
    </div>'''
tpl=open(os.path.join(D,'home.tpl.html')).read()
out=tpl.replace('{{TABS}}',tabs).replace('{{PANELS}}',panels)
import re
out=re.sub(r'\{\{WA:(.*?)\}\}',lambda m: esc(wa(m.group(1))),out)
open(os.path.join(D,'..','index.html'),'w').write(out)
print(len(out))
