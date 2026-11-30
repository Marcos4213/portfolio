import os
D=os.path.dirname(os.path.abspath(__file__))
# Gera modelos/index.html a partir de home.tpl.html. Uso: python3 modelos/_fonte/gerar_home.py && node build.mjs
import json, urllib.parse
from urllib.parse import urlparse
WA='5511913221587'  # o build.mjs também força o número de templates/contato.mjs
def wa(msg): return f"https://wa.me/{WA}?text="+urllib.parse.quote(msg)
NICHOS=[
 ('salao','beleza','Salão & Estética','Para salão de cor, clínica de estética e studio de unhas/cílios. Dois modelos e sites reais de salão, clínica e tricologia no ar.',[
  dict(n='giulina',nome='Giulina Beauty & Hair',tipo='Salão e esmalteria',local='Brascan Century Plaza · Alphaville',
   url='https://www.giulina.com.br/', host='www.giulina.com.br', img='beleza-giulina.webp', badge='no ar',
   funil=['Serviços','Reservar','WhatsApp'],
   tech=['Alongamento, esmaltação em gel, blindagem e banho de gel','Agenda online pela Trinks','Salão no Brascan Century Plaza, em Alphaville'],
   cor='#4A1F24'),
  dict(n='1',nome='Lumiê Atelier de Cor',tipo='Salão premium de loiros e cor',local='Moema · SP',mod=13,un='blocos',
   funil=['Medo','Método','Prova','Consultoria','Preço','Agenda'],tech=['Quiz do tom ideal','Antes/depois na mesma foto','Celular 3D com WhatsApp rodando','Cards que empilham no scroll'],
   apres='Salão que cobra caro por cor: abra o quiz e deixe ela ver o celular girando.',cor='#B98A4E'),
  dict(n='lavie',nome='La Vie Clinic',tipo='Clínica de estética e bem-estar',local='Vila Galvão · Guarulhos',
   url='https://lavieclinic.org/', host='lavieclinic.org', img='beleza-lavie.webp', badge='no ar',
   funil=['Serviços','Resultados','Agendar'],
   tech=['Micropigmentação, sobrancelhas, unhas e capilar','Agendamento pelo WhatsApp','Endereço e como chegar em Vila Galvão'],
   cor='#9B5A4A'),
  dict(n='queda',nome='Gislaine Lopes · Atelier',tipo='Tratamento de queda · Tricho Control',local='Presencial ou online',
   url='https://ateliertricologista.site/tratamento-queda', host='ateliertricologista.site', img='beleza-queda.webp', badge='no ar',
   funil=['Sinais','Avaliação','WhatsApp'],
   tech=['Método Tricho Control','Antes e depois na página','Agendamento pelo WhatsApp','Atendimento presencial ou online'],
   cor='#B08A4A'),
  dict(n='3',nome='Cereja Studio',tipo='Studio de unhas, sobrancelha e cílios',local='Jardim · Santo André',mod=5,un='módulos',
   funil=['Livres hoje','Monte e reserve'],tech=['Horários livres calculados pela hora','Cardápio com sacola','Clube com economia calculada'],
   apres='Studio de bairro: mostre o “livres hoje” e monte a sacola com ela.',cor='#C8102E'),
 ]),
 ('otica','otica','Ótica','Para ótica boutique, ótica popular e ótica infantil/esportiva. Três modelos e sites reais de ótica no ar.',[
  dict(n='isabela',nome='Ótica Isabela Dias',tipo='Ótica online de grau, sol e lentes',local='Franca · SP',
   url='https://www.oticaisabeladias.com.br/', host='www.oticaisabeladias.com.br', img='otica-isabela.webp', badge='no ar',
   funil=['Armação','Clip-on','Óculos de sol','Lentes de contato'],
   tech=['Óculos de grau, sol, clip-on e lentes de contato','Prove o óculos online e receba em casa','Loja física em Franca, no interior de São Paulo'],
   cor='#00BBFF'),
  dict(n='optoculos',nome='Opt Óculos',tipo='Óculos de sol, de grau e lentes',local='40 lojas · SP, SC e RS',
   url='https://www.optoculos.com.br/', host='www.optoculos.com.br', img='otica-optoculos.webp', badge='no ar',
   funil=['Óculos de sol','Óculos de grau','Lentes de contato','Lojas'],
   tech=['Óculos de sol, de grau, lentes de contato e acessórios','Produtos originais na loja física ou virtual','40 lojas em São Paulo, Santa Catarina e Rio Grande do Sul'],
   cor='#43C6CC'),
  dict(n='lens',nome='Ótica Lens',tipo='Armações, óculos de sol e lentes',local='Curitiba e região · PR',
   url='https://www.oticaslens.com.br/', host='www.oticaslens.com.br', img='otica-lens.webp', badge='no ar',
   funil=['Armações','Óculos de sol','Lentes','Lojas'],
   tech=['Armações e óculos de sol de grife','Lentes Varilux e Zeiss','Lojas em Curitiba e região'],
   cor='#EABF3F'),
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
 ('conce','concessionaria','Concessionária','Para loja de seminovos e zero-km. A demo Pátio Oeste é uma loja online completa, com busca, financiamento e compra segura. Ao lado, sites reais de clientes no ar. O painel interno para o dono cadastrar carros, preços e ofertas vem na versão completa.',[
  dict(n='1',nome='Pátio Oeste Automóveis',tipo='Seminovos e zero-km com consultor',local='Alphaville · Barueri',mod=12,un='módulos',
   funil=['Estoque','Comparar','Simulador','Usado e test-drive','WhatsApp'],
   tech=['Busca, filtros e comparador de até 3 carros','Simulador de parcela com CET','Compra segura: CDC, LGPD e laudo','Prévia visual do painel do dono'],
   apres='Dono de loja de carro: busque um SUV, abra o simulador e mostre a mensagem pronta no WhatsApp. O painel interno aparece só como prévia — na versão completa ele cadastra os carros.',
   cor='#C4843A'),
  dict(n='carville',nome='Car Ville',tipo='Seminovos, 0km e blindados',local='Av. Piracema · Barueri',
   url='https://www.carville.com.br/', host='www.carville.com.br', img='concessionaria-carville.webp', badge='no ar',
   funil=['Estoque','Serviços','Financiamento','Contato'],
   tech=['Estoque de seminovos, 0km e blindados','Financiamento facilitado','Garantia de procedência'],
   cor='#1E4FC7'),
  dict(n='r10',nome='R10 Veículos',tipo='Novos, seminovos e blindados',local='Jardim Silveira · Barueri',
   url='https://r10veiculos.com.br/', host='r10veiculos.com.br', img='concessionaria-r10.webp', badge='no ar',
   funil=['Busca','Estoque','Financiamento','Venda seu veículo'],
   tech=['Busca por marca, ano e valor','Novos, seminovos e blindados','Financiamento e avaliação do usado'],
   cor='#C41E1E'),
  dict(n='flavio',nome='Flávio Automóveis',tipo='Usados e seminovos',local='Fortaleza · CE',
   url='https://flavioautomoveis.com/', host='flavioautomoveis.com', img='concessionaria-flavio.webp', badge='no ar',
   funil=['Estoque','Venda seu carro','Financie','WhatsApp'],
   tech=['Busca por marca e modelo','Duas lojas em Fortaleza','Avaliação online do usado'],
   cor='#D01010'),
 ]),
 ('roupas','roupas','Loja de roupa','Para boutique e loja de giro. Loja online com filtros, página de produto, sacola e pedido no WhatsApp. Dois jeitos de vender: consulta no provador e giro de balcão. Ao lado, sites reais de clientes no ar.',[
  dict(n='morena',nome='Morena Rosa',tipo='Marca de roupa feminina',local='Lojas em 14 estados',
   url='https://www.morenarosa.com.br/', host='www.morenarosa.com.br', img='roupas-morena.webp', badge='no ar',
   funil=['Roupas','Festa','Moda Praia','Lojas'],
   tech=['Roupas, sapatos, moda praia, fitness e acessórios','Personal shopper no site','Lojas físicas em 14 estados','Marca fundada em 1993'],
   cor='#514637'),
  dict(n='paula',nome='Loja da Paula',tipo='Skincare, maquiagem e perfumaria',local='São Paulo',
   url='https://marcos4213.github.io/loja-paula/', host='marcos4213.github.io', img='roupas-paula.webp', badge='no ar',
   funil=['Skincare','Maquiagem','Carrinho','WhatsApp'],
   tech=['Skincare, maquiagem, cabelos e perfumaria','Pedido combinado no WhatsApp','Frete para todo o Brasil','Troca em 30 dias'],
   cor='#36302E'),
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
def is_ext(d):
  u=d.get('url') or ''
  return u.startswith('http://') or u.startswith('https://')
def card_url(d, slug):
  if is_ext(d): return d['url']
  return f'../{slug}/{d["n"]}/'
def card_host(d):
  if d.get('host'): return d['host']
  if is_ext(d): return urlparse(d['url']).netloc
  return dom(d['nome'])+'.com.br'
def card_img(d, slug):
  return d.get('img') or f'{slug}-{d["n"]}.webp'
def card_mods(d):
  if 'mod' in d:
    return f'<span class="mods"><b>{d["mod"]}</b> {esc(d["un"])}</span>'
  return f'<span class="mods">{esc(d.get("badge","no ar"))}</span>'
tabs=''; panels=''
for i,(key,slug,label,desc,ds) in enumerate(NICHOS):
  sel='true' if i==0 else 'false'
  n=len(ds)
  qtd=f'{n} demo' if n==1 else f'{n} demos'
  tabs+=f'<button class="tab" role="tab" id="t-{key}" aria-controls="p-{key}" aria-selected="{sel}" data-k="{key}">{esc(label)}<small>{qtd}</small></button>'
  cards=''
  for j,d in enumerate(ds):
    url=card_url(d, slug)
    ext=is_ext(d)
    blank=' target="_blank" rel="noopener"' if ext else ''
    funil=''.join(f'<li>{esc(f)}</li>' for f in d['funil'])
    tech=''.join(f'<li>{esc(t)}</li>' for t in d['tech'])
    host=esc(card_host(d))
    img=esc(card_img(d, slug))
    href=esc(url)
    cards+=f'''
      <article class="demo rv" style="--c:{d['cor']};--d:{j*90}ms">
        <a class="shot" href="{href}"{blank} aria-label="Abrir a demo {esc(d['nome'])}">
          <span class="bar"><i></i><i></i><i></i><em>{host}</em></span>
          <img src="img/{img}" width="800" height="500" alt="Primeira tela da demo {esc(d['nome'])}" loading="lazy" decoding="async">
          {card_mods(d)}
        </a>
        <div class="dbody">
          <p class="tipo"><span class="dot"></span>{esc(d['tipo'])} · {esc(d['local'])}</p>
          <h3>{esc(d['nome'])}</h3>
          <ol class="funil" aria-label="Funil">{funil}</ol>
          <ul class="tech" aria-label="Tecnologia">{tech}</ul>
          <div class="acts">
            <a class="btn-open" href="{href}"{blank}>Abrir demo <span aria-hidden="true">↗</span></a>
            <button type="button" class="btn-mini btn-qr" data-qr-path="{href}" data-qr-name="{esc(d['nome'])}" title="Mostrar o QR code desta demo para o lead">Mostrar QR</button>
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
