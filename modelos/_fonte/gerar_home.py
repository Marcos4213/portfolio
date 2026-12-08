import os
D=os.path.dirname(os.path.abspath(__file__))
# Gera modelos/index.html a partir de home.tpl.html. Uso: python3 modelos/_fonte/gerar_home.py && node build.mjs
import json, urllib.parse
from urllib.parse import urlparse
WA='5511913221587'  # o build.mjs também força o número de templates/contato.mjs
def wa(msg): return f"https://wa.me/{WA}?text="+urllib.parse.quote(msg)
NICHOS=[
 ('salao','beleza','Salão & Estética','Sua cliente vê os serviços, os resultados de antes e depois e os preços, escolhe o horário e manda o pedido de agendamento já escrito no seu WhatsApp. Dá para ter quiz que indica o tratamento certo e os horários livres do dia na tela.',[
  dict(n='giulina',nome='Giulina Beauty & Hair',tipo='Salão e esmalteria',local='Brascan Century Plaza · Alphaville',
   url='https://www.giulina.com.br/', host='www.giulina.com.br', img='beleza-giulina.webp', badge='no ar',
   funil=['Serviços','Reservar','WhatsApp'],
   tech=['Alongamento, esmaltação em gel, blindagem e banho de gel','Agenda online pela Trinks','Salão no Brascan Century Plaza, em Alphaville'],
   cor='#4A1F24'),
  dict(n='1',nome='Lumiê Atelier de Cor',tipo='Salão premium de loiros e cor',local='Moema · SP',mod=10,un='blocos',
   funil=['Inspiração','Método','Antes e depois','Consultoria','Agenda'],tech=['Quiz que indica o tom ideal','Antes e depois na mesma foto','Consultoria e agenda pelo WhatsApp'],cor='#B98A4E'),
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
   funil=['Livres hoje','Monte e reserve'],tech=['Horários livres do dia na tela','Cardápio de serviços com sacola','Clube com a economia calculada'],cor='#C8102E'),
 ]),
 ('otica','otica','Ótica','Vitrine de armações, óculos de sol e lentes, quiz de formato de rosto e montador de óculos com preço e parcelas. O cliente agenda o atendimento ou o exame pelo WhatsApp e chega na loja sabendo o que quer.',[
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
   funil=['Vitrine','Coleções','Visagismo','Atendimento','Agenda'],tech=['Coleções de grife em vitrine','Quiz de formato de rosto e estilo','Atendimento com hora marcada'],cor='#C8A96A'),
  dict(n='2',nome='Ótica Visão Certa',tipo='Ótica popular de bairro',local='Centro · Santo André',mod=8,un='módulos',
   funil=['Ofertas','Monte seu óculos','Resultados','Agenda'],tech=['Montador de óculos com preço e parcelas','Antes e depois da visão','Agenda do exame de vista'],cor='#1747E0'),
  dict(n='3',nome='Ótica Pique',tipo='Infantil e esportiva',local='Moema · SP',mod=5,un='módulos',
   funil=['Sinais','Garantia','Agenda'],tech=['Teste rápido dos sinais na criança','Armações resistentes em destaque','Agenda por idade e período'],cor='#0E9F94'),
 ]),
 ('conce','concessionaria','Concessionária','Estoque com busca por marca, ano e preço, comparador de carros, simulador de parcela e avaliação do usado. Cada carro tem um botão que abre o WhatsApp do vendedor com o modelo e a proposta já escritos.',[
  dict(n='1',nome='Pátio Oeste Automóveis',tipo='Seminovos e zero-km com consultor',local='Alphaville · Barueri',mod=12,un='módulos',
   funil=['Estoque','Comparar','Simulador','Usado e test-drive','WhatsApp'],
   tech=['Busca, filtros e comparador de até 3 carros','Simulador de parcela com CET','Avaliação do usado e test-drive','Compra segura: laudo, garantia e documentos'],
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
 ('roupas','roupas','Loja de roupa','Loja online com busca, filtros por tamanho e cor, página do produto com guia de medidas e sacola. O pedido fecha no seu WhatsApp, direto com você, sem marketplace no meio cobrando comissão.',[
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
  dict(n='1',nome='Bruma Atelier',tipo='Boutique feminina',local='Alphaville · Barueri',mod=6,un='módulos',
   funil=['Banner','Categorias','Filtros','Produto','Sacola','WhatsApp'],
   tech=['Banner em carrossel e categorias','Busca, filtros por tamanho, cor e preço','Página do produto com fotos, guia de medidas e relacionados','Sacola com o pedido pronto no WhatsApp'],
   cor='#8F3D2C'),
  dict(n='2',nome='Giro',tipo='Moda no centro',local='Centro · Osasco',mod=6,un='módulos',
   funil=['Banner','Categorias','Produto','Sacola','WhatsApp'],
   tech=['Banner em carrossel com promoções e novidades','Busca, categorias, filtros e ordenação','Página do produto com tamanhos, cores e relacionados','Sacola com o pedido pronto no WhatsApp'],
   cor='#FF7A14'),
 ]),
 ('assist','assistencia','Assistência técnica','Avaliações logo na abertura, simulador de orçamento por modelo e defeito, antes e depois com garantia em destaque, seminovos em 360° e loja de acessórios com carrinho. Para quem vende acessórios, uma vitrine com busca, filtro pelo modelo do celular e sacola com retirada ou motoboy. O orçamento e o pedido chegam prontos no seu WhatsApp, com o aparelho, o defeito ou os produtos já escritos.',[
  dict(n='1',nome='Núcleo Lab',tipo='Reparo avançado e microsolda',local='Centro · Osasco',mod=10,un='blocos',
   funil=['Avaliações','Orçamento','Garantia','Seminovo 360°','Loja','WhatsApp'],
   tech=['Avaliações do Google logo no começo','Simulador de orçamento por modelo e defeito','Seminovo em 360° e loja com carrinho','Antes e depois com garantia em destaque'],
   cor='#4BE3C1'),
  dict(n='2',nome='Ligado Store',tipo='Capinhas, fones e seminovos',local='Calçadão · Osasco',mod=8,un='blocos',
   funil=['Ofertas','Busca','Meu celular','Sacola','Retirada ou motoboy','WhatsApp'],
   tech=['Vitrine com busca e categorias','Filtro pelo modelo do celular do cliente','Preço no Pix e parcelamento em cada produto','Sacola com retirada ou motoboy no WhatsApp'],
   cor='#D4FF3A'),
 ]),
 ('autopecas','autopecas','Autopeças','O cliente escolhe o carro ou manda a placa e vê só a peça que serve. Freio, suspensão, óleo, bateria e iluminação, com o pedido fechado no WhatsApp. Na outra versão, acessórios, som e multimídia com instalação agendada.',[
  dict(n='1',nome='Rota Autopeças',tipo='Loja de peças para carro',local='Vila Yara · Osasco',mod=8,un='blocos',
   funil=['Carro ou placa','Categorias','Catálogo','WhatsApp'],
   tech=['Busca pela montadora, modelo, ano e motor, ou pela placa','Categorias de freio, suspensão, óleo, bateria e iluminação','Manda a foto da peça velha e o vendedor confere a aplicação'],
   cor='#F5C518'),
  dict(n='2',nome='Garagem 47',tipo='Acessórios, som e multimídia',local='Carapicuíba',mod=8,un='blocos',
   funil=['Pacotes','Produtos','Instalação','WhatsApp'],
   tech=['Pacotes de multimídia, som, LED e luz ambiente','Instalação no mesmo dia, sem cortar o chicote original','Agenda a instalação pelo WhatsApp'],
   cor='#2EE6A6'),
 ]),
 ('pintura','pintura','Pintura automotiva','Funilaria e pintura com orçamento por foto no WhatsApp, e uma versão premium de cabine, PPF e vitrificação. O cliente marca o que aconteceu, diz onde foi e manda as fotos.',[
  dict(n='1',nome='Verniz Funilaria e Pintura',tipo='Funilaria e pintura automotiva',local='Santo André',mod=8,un='blocos',
   funil=['O que aconteceu','Onde foi','Fotos','WhatsApp'],
   tech=['Orçamento por foto no WhatsApp, no mesmo dia','Marca risco, amassado, para-choque ou colisão','Atende seguradora e carro particular'],
   cor='#E4572E'),
  dict(n='2',nome='Cabine 21',tipo='Pintura automotiva, PPF e vitrificação',local='Vila Leopoldina · SP',mod=8,un='blocos',
   funil=['Serviços','Peças do carro','Cor','WhatsApp'],
   tech=['Toque nas peças do carro para montar o orçamento','Acerto de cor por espectrofotômetro','PPF, vitrificação e polimento técnico'],
   cor='#C9B48A'),
 ]),
 ('tintas','tintas','Tintas e materiais','Loja de tintas com simulador de cor na parede e calculadora de latas, e loja de materiais para casa com departamentos, lista do pedreiro e entrega na obra. O pedido chega escrito no WhatsApp.',[
  dict(n='1',nome='Cor & Casa Tintas',tipo='Loja de tintas',local='Guarulhos',mod=8,un='blocos',
   funil=['Testar cor','Calcular latas','Loja','WhatsApp'],
   tech=['Testa a cor numa parede de verdade antes de comprar','Calcula quantas latas precisa','Cor feita na hora e entrega em 24 horas'],
   cor='#C45C4A'),
  dict(n='2',nome='Bom Lar Materiais',tipo='Tintas, ferramentas e materiais',local='Diadema',mod=8,un='blocos',
   funil=['Departamentos','Ofertas','Lista','WhatsApp'],
   tech=['Pintura, ferramentas, elétrica, hidráulica e jardim','Manda a lista de material no WhatsApp','Entrega na obra no mesmo dia'],
   cor='#F5C518'),
 ]),
 ('contabilidade','contabilidade','Contabilidade','Escritório de contabilidade com pedido de proposta já escrito no WhatsApp, lista de documentos para trocar de contador e a rotina do mês explicada em linguagem simples.',[
  dict(n='1',nome='Âncora Contabilidade',tipo='Escritório de contabilidade',local='nome fictício',mod=8,un='blocos',
   funil=['Serviços','Proposta','Documentos','WhatsApp'],
   tech=['Pedido de proposta escrito no WhatsApp em poucos toques','Lista interativa para trocar de contador','Dores do dia a dia do dono logo na abertura'],
   cor='#0E3B2E'),
 ]),
 ('petshop','petshop','Pet shop','Loja online de pet shop com busca, ofertas, departamentos e compra programada, mais agendamento de banho e tosa e da clínica veterinária. O pedido e o agendamento chegam prontos no WhatsApp da loja.',[
  dict(n='1',nome='Pet Shop Copacabana',tipo='Loja online de pet shop: rações, banho e tosa e clínica veterinária',local='Copacabana · RJ',mod=8,un='blocos',
   funil=['Busca','Ofertas','Departamentos','Banho e tosa','Clínica vet','WhatsApp'],
   tech=['Rações, farmácia, areia, petiscos e brinquedos das melhores marcas','Compra programada da ração e do antipulgas','Banho e tosa e clínica veterinária com agendamento pelo WhatsApp'],
   cor='#0B3D5C'),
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
    return '<span class="mods">Modelo</span>'
  return '<span class="mods"><b>●</b> Site no ar</span>'
tabs=''; panels=''
for i,(key,slug,label,desc,ds) in enumerate(NICHOS):
  sel='true' if i==0 else 'false'
  n=len(ds)
  qtd=f'{n} site' if n==1 else f'{n} sites'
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
        <a class="shot" href="{href}"{blank} aria-label="Abrir o site {esc(d['nome'])}">
          <span class="bar"><i></i><i></i><i></i><em>{host}</em></span>
          <img src="img/{img}" width="800" height="500" alt="Primeira tela do site {esc(d['nome'])}" loading="lazy" decoding="async">
          {card_mods(d)}
        </a>
        <div class="dbody">
          <p class="tipo"><span class="dot"></span>{esc(d['tipo'])} · {esc(d['local'])}</p>
          <h3>{esc(d['nome'])}</h3>
          <ol class="funil" aria-label="Caminho do cliente">{funil}</ol>
          <ul class="tech" aria-label="Destaques">{tech}</ul>
          <div class="acts">
            <a class="btn-open" href="{href}"{blank}>Abrir site <span aria-hidden="true">↗</span></a>
            <button type="button" class="btn-mini btn-qr" data-qr-path="{href}" data-qr-name="{esc(d['nome'])}" title="Abrir este site no seu celular pelo QR code">Mostrar QR</button>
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
