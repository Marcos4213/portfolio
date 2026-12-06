/* Pet Shop Copacabana — catálogo da demonstração.
   Produtos e fotos reais de marcas do mercado; preços e estoque são DE EXEMPLO (TROCAR pelo catálogo/SKU do cliente).
   Fontes das fotos: img/origens.tsv. */
export const PRODUTOS = [
{
"id": "premier-formula-adulto-pequeno",
"nome": "Ração Premier Formula Cães Adultos Raças Pequenas Frango e Mandioca",
"marca": "Premier",
"cat": "racoes",
"pet": "cao",
"fase": "adulto",
"porte": "pequeno",
"vars": [
{
"r": "1 kg",
"p": 39.9
},
{
"r": "2,5 kg",
"p": 84.9
},
{
"r": "15 kg",
"p": 259.9
},
{
"r": "20 kg",
"p": 339.9
}
],
"off": 0.15,
"rec": 1,
"fotos": [
"img/p/premier-formula-adulto-pequeno-1",
"img/p/premier-formula-adulto-pequeno-2"
],
"desc": [
"A PremieR Formula para Cães Adultos de Raças Pequenas Frango e Mandioca é uma ração Super Premium indicada para cães de pequeno porte a partir de 12 meses.",
"A composição reúne proteínas de alta qualidade e ingredientes funcionais que contribuem para a saúde intestinal, manutenção da massa muscular, melhora da pelagem e redução do odor das fezes."
],
"specs": [
[
"Marca",
"Premier"
],
[
"Porte",
"Raças Minis, Raças Pequenas"
],
[
"Tipo da Ração",
"Super Premium"
],
[
"Sabor da Ração",
"Frango, Mandioca"
],
[
"Corante",
"Sem corante"
]
]
},
{
"id": "premier-gato-castrado",
"nome": "Ração Premier Formula Gatos Castrados Frango",
"marca": "Premier",
"cat": "racoes",
"pet": "gato",
"fase": "adulto",
"vars": [
{
"r": "1,5 kg",
"p": 76.9
},
{
"r": "7,5 kg",
"p": 209.9
}
],
"top": 2,
"rec": 1,
"fotos": [
"img/p/premier-gato-castrado-1",
"img/p/premier-gato-castrado-2"
],
"desc": [
"A castração traz inúmeros benefícios, mas também exige cuidados extras com a alimentação. Pensando nisso, a Ração Premier Formula Gatos Castrados Frango é uma opção Super Premium, desenvolvida com ingredientes de alta qualidade, ideal para gatos castrados a partir dos 6 meses. Nutricionalmente completa e balanceada, fornece os nutrientes essenciais, como vitaminas e minerais, promovendo saúde e bem-estar por toda a vida."
],
"specs": [
[
"Marca",
"Premier"
],
[
"Sabor da Ração",
"Frango"
],
[
"Transgênico",
"Com transgênico"
],
[
"Corante",
"Sem corante"
],
[
"Indicação",
"Gatos castrados a partir dos 6 meses"
]
]
},
{
"id": "premier-sn-filhote-pequeno",
"nome": "Ração Premier Seleção Natural Cães Filhotes Raças Pequenas Frango",
"marca": "Premier",
"cat": "racoes",
"pet": "cao",
"fase": "filhote",
"porte": "pequeno",
"vars": [
{
"r": "1 kg",
"p": 47.9
},
{
"r": "2,5 kg",
"p": 103.9
}
],
"rec": 1,
"fotos": [
"img/p/premier-sn-filhote-pequeno-1",
"img/p/premier-sn-filhote-pequeno-2"
],
"desc": [
"A Ração Premier Cães Filhotes Seleção Natural Raças Pequenas é indicada para cães filhotes de raças pequenas desde o desmame até 1 ano de idade.",
"Desenvolvida a partir de pesquisas científicas e alta tecnologia, Premier Seleção Natural é uma linha inovadora que oferece em sua composição a exclusiva fonte de proteína Korin, complexo de 9 vegetais e ingredientes criteriosamente selecionados."
],
"specs": [
[
"Marca",
"Premier"
],
[
"Porte",
"Raças Pequenas"
],
[
"Tipo da Ração",
"Super Premium"
],
[
"Sabor da Ração",
"Frango"
],
[
"Corante",
"Sem corante"
]
]
},
{
"id": "rc-mini-adult",
"nome": "Ração Royal Canin Mini Adult Cães Adultos",
"marca": "Royal Canin",
"cat": "racoes",
"pet": "cao",
"fase": "adulto",
"porte": "pequeno",
"vars": [
{
"r": "1 kg",
"p": 57.9
},
{
"r": "2,5 kg",
"p": 107.9
},
{
"r": "7,5 kg",
"p": 274.9
}
],
"top": 1,
"rec": 1,
"fotos": [
"img/p/rc-mini-adult-1",
"img/p/rc-mini-adult-2"
],
"desc": [
"A Ração Royal Canin Mini Adult Cães Adultos é um alimento super premium completo e balanceado, formulado para atender às necessidades nutricionais dos cães adultos de porte pequeno (até 10 kg), a partir dos 10 meses até os 8 anos de idade.",
"Com teor energético adaptado, a ração ajuda a manter o peso ideal e a vitalidade dos cães de pequeno porte, que possuem metabolismo acelerado e elevadas necessidades energéticas. Além disso, contém L-carnitina, nutriente essencial que auxilia no metabolismo saudável das gorduras, contribuindo para uma boa forma física."
],
"specs": [
[
"Marca",
"Royal Canin"
],
[
"Porte",
"Raças Minis, Raças Pequenas"
],
[
"Tipo da Ração",
"Super Premium"
],
[
"Corante",
"Sem corante"
],
[
"Transgênico",
"Sem transgênico"
]
]
},
{
"id": "rc-gato-filhote-castrado",
"nome": "Ração Royal Canin Gatos Filhotes Castrados",
"marca": "Royal Canin",
"cat": "racoes",
"pet": "gato",
"fase": "filhote",
"vars": [
{
"r": "400 g",
"p": 36.9
},
{
"r": "1,5 kg",
"p": 123.9
},
{
"r": "4 kg",
"p": 225.9
}
],
"rec": 1,
"fotos": [
"img/p/rc-gato-filhote-castrado-1",
"img/p/rc-gato-filhote-castrado-2",
"img/p/rc-gato-filhote-castrado-3"
],
"desc": [
"A Ração Royal Canin Gatos Filhotes Castrados é um alimento completo super premium, indicada para gatos filhotes castrados, dos 6 a 12 meses de idade. Especialmente formulada para apoiar as necessidades nutricionais dos gatinhos castrados na \"fase de consolidação\" do seu crescimento.",
"Contém teor moderado de gordura para ajudar a reduzir o risco de aumento de peso, ao mesmo tempo que contém teores ideais de proteínas, cálcio e fósforo para um desenvolvimento saudável. A Ração para gatos filhotes castrados também possui em sua fórmula vitaminas C e E que ajudam a fortalecer o sistema imunológico dos felinos. Estes antioxidantes dietéticos demonstraram estimular um aumento mais elevado e rápido dos anticorpos após a vacinação."
],
"specs": [
[
"Marca",
"Royal Canin"
],
[
"Transgênico",
"Sem transgênico"
],
[
"Corante",
"Sem corante"
],
[
"Indicação",
"Alimentação diária para gatos filhotes castrados de 6 a 12 meses de idade"
],
[
"Tipo da Ração",
"Super Premium"
]
]
},
{
"id": "rc-indoor",
"nome": "Ração Royal Canin Indoor Gatos Adultos",
"marca": "Royal Canin",
"cat": "racoes",
"pet": "gato",
"fase": "adulto",
"vars": [
{
"r": "400 g",
"p": 33.9
},
{
"r": "1,5 kg",
"p": 116.9
}
],
"off": 0.12,
"rec": 1,
"fotos": [
"img/p/rc-indoor-1",
"img/p/rc-indoor-2",
"img/p/rc-indoor-3"
],
"desc": [
"Super premium e completa, a Ração Royal Canin Indoor Gatos Adultos é indicada para gatos adultos de interior que tendem a fazer menos exercício. Contém uma proteína que é especificamente selecionada pela sua elevada digestibilidade.",
"Esta proteína também ajuda a reduzir a quantidade de fezes, assim como reduz o odor desagradável das fezes que ocorre quando os gatos têm um trânsito intestinal mais lento devido à falta de exercício. A Ração Royal Canin para Gatos tem um teor moderado de gordura para garantir que a ingestão de calorias está alinhada com o seu nível de atividade – o teor calórico também contribui para a manutenção de um peso saudável."
],
"specs": [
[
"Marca",
"Royal Canin"
],
[
"Transgênico",
"Com transgênico"
],
[
"Corante",
"Sem corante"
],
[
"Indicação",
"Alimentação diária para gatos adultos"
],
[
"Tipo da Ração",
"Super Premium"
]
]
},
{
"id": "rc-maxi-adult",
"nome": "Ração Royal Canin Maxi Adult para Cães Adultos Porte Grande",
"marca": "Royal Canin",
"cat": "racoes",
"pet": "cao",
"fase": "adulto",
"porte": "grande",
"vars": [
{
"r": "12 kg",
"p": 296.9
}
],
"rec": 1,
"fotos": [
"img/p/rc-maxi-adult-1",
"img/p/rc-maxi-adult-2"
],
"desc": [
"A ração Royal Canin Maxi Adult é um alimento completo indicado para cães adultos de grande porte, a partir dos 15 meses e 5 anos de idade. Classificada como Super Premium, sua fórmula contém vitaminas essenciais para cães com peso entre 26 e 44 kg, garantindo uma nutrição equilibrada e de alta qualidade.",
"Desenvolvida para atender às necessidades dos cães adultos de grande porte, a Royal Canin Maxi Adult oferece diversos benefícios à saúde:"
],
"specs": [
[
"Marca",
"Royal Canin"
],
[
"Porte",
"Raças Grandes"
],
[
"Tipo da Ração",
"Super Premium"
],
[
"Corante",
"Sem corante"
],
[
"Transgênico",
"Sem transgênico"
]
]
},
{
"id": "rc-medium-adult",
"nome": "Ração Royal Canin Medium Adult para Cães Adultos Porte Médio",
"marca": "Royal Canin",
"cat": "racoes",
"pet": "cao",
"fase": "adulto",
"porte": "medio",
"vars": [
{
"r": "2,5 kg",
"p": 113.9
},
{
"r": "12 kg",
"p": 266.9
}
],
"rec": 1,
"fotos": [
"img/p/rc-medium-adult-1",
"img/p/rc-medium-adult-2"
],
"desc": [
"A Ração Royal Canin Medium Adult Cães Adultos é uma ração completa super premium indicada para cães adultos de médio porte, a partir dos 12 meses de idade. Sua fórmula exclusiva oferece todo o suporte nutricional que o seu animal de estimação precisa nessa etapa da vida.",
"A Royal Canin Medium Adult Cães Adultos contribui para a saúde do sistema digestivo e ajuda a manter uma flora intestinal saudável e equilibrada. Graças a um complexo de antioxidantes específico e à adição de prebióticos, ela ajuda a reforçar e a manter as defesas naturais."
],
"specs": [
[
"Marca",
"Royal Canin"
],
[
"Porte",
"Raças Médias"
],
[
"Tipo da Ração",
"Super Premium"
],
[
"Corante",
"Sem corante"
],
[
"Transgênico",
"Sem transgênico"
]
]
},
{
"id": "rc-sache-castrados",
"nome": "Ração Úmida Royal Canin Castrados Patê Gatos Adultos",
"marca": "Royal Canin",
"cat": "racoes",
"pet": "gato",
"fase": "adulto",
"vars": [
{
"r": "85 g",
"p": 9.9
}
],
"rec": 1,
"fotos": [
"img/p/rc-sache-castrados-1",
"img/p/rc-sache-castrados-2",
"img/p/rc-sache-castrados-3"
],
"desc": [
"A Ração Úmida Royal Canin Castrados Patê para Gatos Adultos é um alimento completo e super premium, especialmente formulado para atender às necessidades nutricionais de gatos adultos castrados. Sua textura em patê proporciona uma experiência agradável e saborosa, garantindo o bem-estar do seu pet.",
"Com teor energético controlado e níveis moderados de gordura, o sachê Royal Canin para Gatos Castrados auxilia no controle do peso, especialmente quando servido em porções diárias adequadas. Além disso, sua fórmula apresenta um equilíbrio cuidadoso de sais minerais, promovendo a saúde do sistema urinário e contribuindo para o bom funcionamento geral do organismo."
],
"specs": [
[
"Marca",
"Royal Canin"
],
[
"Corante",
"Sem corante"
],
[
"Transgênico",
"Sem transgênico"
],
[
"Tipo da Ração",
"Super Premium"
]
]
},
{
"id": "guabi-adulto-mini",
"nome": "Ração Guabi Natural Cães Adultos Raças Mini e Pequenas Frango e Arroz Integral",
"marca": "Guabi Natural",
"cat": "racoes",
"pet": "cao",
"fase": "adulto",
"porte": "pequeno",
"vars": [
{
"r": "1 kg",
"p": 51.9
},
{
"r": "2,5 kg",
"p": 104.9
},
{
"r": "10,1 kg",
"p": 264.9
},
{
"r": "20 kg",
"p": 412.9
}
],
"off": 0.14,
"rec": 1,
"fotos": [
"img/p/guabi-adulto-mini-1",
"img/p/guabi-adulto-mini-2",
"img/p/guabi-adulto-mini-3"
],
"desc": [
"Pensada para ser um alimento completo e natural para seu pet, a Ração Guabi Natural Cães Adultos Raças Mini e Pequenas Frango e Arroz Integral foi desenvolvida por especialistas em nutrição para fornecer toda a qualidade e saúde para seu pet. Conservado naturalmente, não possui ingredientes transgênicos, corantes e aromatizantes artificiais.",
"A Ração Guabi para Cães é enriquecida com DHA atuando no desenvolvimento da aprendizagem, visão e sistema nervoso, contendo extrato de Yucca auxiliando na redução do odor das fezes. Sendo altamente palatável, a ração é uma fonte rica em ômega 3 e 6, contribui para a pele e pelagem mais bonita e saudável."
],
"specs": [
[
"Marca",
"Guabi Natural"
],
[
"Porte",
"Raças Minis, Raças Pequenas"
],
[
"Tipo da Ração",
"Super Premium Natural"
],
[
"Sabor da Ração",
"Arroz Integral, Frango"
],
[
"Corante",
"Sem corante"
]
]
},
{
"id": "guabi-gato-castrado",
"nome": "Ração Guabi Natural Gatos Adultos Castrados Salmão e Cevada",
"marca": "Guabi Natural",
"cat": "racoes",
"pet": "gato",
"fase": "adulto",
"vars": [
{
"r": "1,5 kg",
"p": 99.9
},
{
"r": "7,5 kg",
"p": 253.9
}
],
"top": 9,
"rec": 1,
"fotos": [
"img/p/guabi-gato-castrado-1",
"img/p/guabi-gato-castrado-2",
"img/p/guabi-gato-castrado-3"
],
"desc": [
"A Ração Guabi Natural Gatos Castrados Salmão e Cevada é um alimento super premium natural formulado para atender as necessidades de gatos adultos pós-castração, que demandam controle de peso e suporte nutricional diferenciado.",
"Com proteínas animais de alta qualidade, grãos integrais e vegetais naturais, o alimento oferece uma nutrição completa, equilibrada e altamente digestível."
],
"specs": [
[
"Marca",
"Guabi Natural"
],
[
"Sabor da Ração",
"Cevada, Salmão"
],
[
"Transgênico",
"Sem transgênico"
],
[
"Corante",
"Sem corante"
],
[
"Indicação",
"Alimentação diária para gatos adultos castrados"
]
]
},
{
"id": "golden-adulto-frango",
"nome": "Ração Golden Formula Cães Adultos Frango, Arroz e Vegetais",
"marca": "Golden",
"cat": "racoes",
"pet": "cao",
"fase": "adulto",
"porte": "medio",
"vars": [
{
"r": "3 kg",
"p": 59.9
},
{
"r": "15 kg",
"p": 179.9
},
{
"r": "20 kg",
"p": 229.9
}
],
"top": 3,
"rec": 1,
"fotos": [
"img/p/golden-adulto-frango-1",
"img/p/golden-adulto-frango-2"
],
"desc": [
"A Golden Formula é um alimento Premium Especial que oferece nutrição completa para cães adultos de diferentes portes.",
"Trazendo o frango como fonte de proteína animal principal, a ração conta com níveis ideais de todos os nutrientes que o seu cachorro precisa para uma vida longa e saudável."
],
"specs": [
[
"Marca",
"Golden"
],
[
"Porte",
"Raças Médias, Raças Grandes"
],
[
"Tipo da Ração",
"Premium Especial"
],
[
"Sabor da Ração",
"Arroz, Frango"
],
[
"Corante",
"Sem corante"
]
]
},
{
"id": "golden-gato-castrado",
"nome": "Ração Golden Gatos Adultos Castrados Salmão",
"marca": "Golden",
"cat": "racoes",
"pet": "gato",
"fase": "adulto",
"vars": [
{
"r": "1 kg",
"p": 33.9
},
{
"r": "3 kg",
"p": 77.9
},
{
"r": "10,1 kg",
"p": 189.9
}
],
"off": 0.18,
"rec": 1,
"fotos": [
"img/p/golden-gato-castrado-1",
"img/p/golden-gato-castrado-2"
],
"desc": [
"A Ração Golden Gatos Adultos Castrados Salmão é uma opção completa e saborosa para gatos castrados que precisam de cuidados específicos na alimentação após a castração. Desenvolvida com ingredientes selecionados, sua fórmula auxilia na manutenção da saúde e no controle das mudanças metabólicas comuns nessa fase da vida, oferecendo uma nutrição equilibrada e adequada para o dia a dia do seu pet.",
"Com sabor salmão e alta palatabilidade, a ração possui níveis reduzidos de calorias e gorduras, além de L-carnitina, nutrientes que ajudam no controle do peso e na prevenção da obesidade. Sua composição também conta com minerais balanceados que contribuem para a saúde do trato urinário e ingredientes especiais que auxiliam na redução do odor das fezes, promovendo mais bem-estar para gatos e tutores."
],
"specs": [
[
"Marca",
"Golden"
],
[
"Sabor da Ração",
"Salmão"
],
[
"Transgênico",
"Com transgênico"
],
[
"Corante",
"Sem corante"
],
[
"Indicação",
"Alimentação diária para gatos castrados"
]
]
},
{
"id": "golden-filhote-pequeno",
"nome": "Ração Golden Formula Cães Filhotes Raças Pequenas Carne, Arroz e Vegetais",
"marca": "Golden",
"cat": "racoes",
"pet": "cao",
"fase": "filhote",
"porte": "pequeno",
"vars": [
{
"r": "1 kg",
"p": 24.9
},
{
"r": "3 kg",
"p": 62.9
},
{
"r": "10,1 kg",
"p": 149.9
}
],
"rec": 1,
"fotos": [
"img/p/golden-filhote-pequeno-1"
],
"desc": [
"A Ração Golden Formula Cães Filhotes Raças Pequenas Carne, Arroz e Vegetais é um alimento premium completo em nutrientes, desenvolvido especialmente para cães filhotes de pequeno porte desde o desmame até a idade adulta. Os grãos são de tamanho adequado, facilitando a mastigação. Contribuindo assim, para o desenvolvimento de músculos, ossos e dentes.",
"A Ração Golden para Filhotes conta com uma combinação de ingredientes de qualidade sendo de alta digestibilidade e fibras que favorecem a saúde intestinal além de auxiliar na redução do odor das fezes. Por conter DHA e proteínas, ainda contribui para o crescimento saudável e favorece a saúde oral."
],
"specs": [
[
"Marca",
"Golden"
],
[
"Porte",
"Raças Minis, Raças Pequenas"
],
[
"Tipo da Ração",
"Premium Especial"
],
[
"Sabor da Ração",
"Arroz, Carne"
],
[
"Corante",
"Sem corante"
]
]
},
{
"id": "golden-senior-mini",
"nome": "Ração Golden Cães Sênior Porte Pequeno Frango e Arroz Mini Bits",
"marca": "Golden",
"cat": "racoes",
"pet": "cao",
"fase": "senior",
"porte": "pequeno",
"vars": [
{
"r": "3 kg",
"p": 59.9
},
{
"r": "10,1 kg",
"p": 139.9
}
],
"rec": 1,
"fotos": [
"img/p/golden-senior-mini-1",
"img/p/golden-senior-mini-2"
],
"desc": [
"A Ração Golden Cães Sênior Porte Pequeno Frango e Arroz Mini Bits foi especialmente desenvolvida para cães de pequeno porte com mais de 7 anos de idade, oferecendo uma alimentação completa, balanceada e rica em nutrientes para essa fase da vida. Produzida com ingredientes selecionados, sua fórmula auxilia na manutenção da saúde e do bem-estar do pet, além de contar com grãos Mini Bits, em tamanho adaptado para facilitar a apreensão e mastigação."
],
"specs": [
[
"Marca",
"Golden"
],
[
"Porte",
"Raças Minis, Raças Pequenas"
],
[
"Tipo da Ração",
"Premium Especial"
],
[
"Sabor da Ração",
"Arroz, Frango"
],
[
"Corante",
"Sem corante"
]
]
},
{
"id": "golden-gato-senior",
"nome": "Ração Golden Gatos Sênior Castrados Frango",
"marca": "Golden",
"cat": "racoes",
"pet": "gato",
"fase": "senior",
"vars": [
{
"r": "1 kg",
"p": 33.9
},
{
"r": "3 kg",
"p": 77.9
}
],
"rec": 1,
"fotos": [
"img/p/golden-gato-senior-1"
],
"desc": [
"A Ração Golden Gatos Sênior Castrados Frango é um alimento desenvolvido especialmente para atender às necessidades de felinos a partir de 10 anos de idade e que passaram pelo procedimento de castração.",
"Formulado com nutrientes balanceados, a Ração Golden para Gatos Sêniores Castrados conta com nutrientes essenciais, como ômega 3, 6 e taurina. Tudo para garantir suporte nutricional adequado à idade e necessidade do pet."
],
"specs": [
[
"Marca",
"Golden"
],
[
"Sabor da Ração",
"Frango"
],
[
"Transgênico",
"Com transgênico"
],
[
"Corante",
"Sem corante"
],
[
"Indicação",
"Alimentação diária para gatos sênior castrados acima de 10 anos"
]
]
},
{
"id": "golden-mega-adulto",
"nome": "Ração Golden Mega para Cães Adultos Raças Grandes Frango, Arroz e Vegetais",
"marca": "Golden",
"cat": "racoes",
"pet": "cao",
"fase": "adulto",
"porte": "grande",
"vars": [
{
"r": "15 kg",
"p": 179.9
}
],
"off": 0.12,
"rec": 1,
"fotos": [
"img/p/golden-mega-adulto-1"
],
"desc": [
"Mais conhecidos como cães de guarda, pela força ou apenas admirados pelo seu porte e beleza, os cães grandes e gigantes têm características próprias e necessidades especiais. A Ração Golden Mega para Cães Adultos Raças Grandes Frango, Arroz e Vegetais foi desenvolvida pensando em suprir estas necessidades.",
"Por seu tamanho e estrutura, estes cães são mais predispostos a desenvolver problemas articulares, por isso a Ração Golden para Cães Gigantes possui condroitina e glicosamina, que contribuem para manutenção da saúde das articulações. Conta com uma combinação de ingredientes de alta digestibilidade e fibras naturais para o bom funcionamento do intestino além de auxiliar na redução do odor das fezes. Ajuda ainda na redução da formação do tártaro."
],
"specs": [
[
"Marca",
"Golden"
],
[
"Porte",
"Raças Grandes"
],
[
"Tipo da Ração",
"Premium Especial"
],
[
"Sabor da Ração",
"Arroz, Frango"
],
[
"Corante",
"Sem corante"
]
]
},
{
"id": "nd-pumpkin-gato",
"nome": "Ração N&D Pumpkin Gatos Adultos Frango e Romã",
"marca": "N&D",
"cat": "racoes",
"pet": "gato",
"fase": "adulto",
"vars": [
{
"r": "400 g",
"p": 59.9
},
{
"r": "1,5 kg",
"p": 190.9
}
],
"novo": 1,
"rec": 1,
"fotos": [
"img/p/nd-pumpkin-gato-1",
"img/p/nd-pumpkin-gato-2",
"img/p/nd-pumpkin-gato-3"
],
"desc": [
"Alimentação completa e balanceada, a Ração N&D Pumpkin Gatos Adultos Frango e Romã é feita sem transgênicos, somente com conservantes naturais, e possui baixa quantidade de carboidratos.",
"A Ração N&D Pumpkin Gatos Adultos é feita com abóbora, legume com características nutricionais excepcionais, rica em fibras solúveis, que promovem a regularidade intestinal, auxilia no combate aos radicais livres e também ajuda no suporte ao sistema cardiovascular, mantendo seu felino sempre saudável."
],
"specs": [
[
"Marca",
"N&D"
],
[
"Sabor da Ração",
"Abóbora, Frango, Romã"
],
[
"Transgênico",
"Sem transgênico"
],
[
"Corante",
"Sem corante"
],
[
"Indicação",
"Alimentação diária para gatos adultos"
]
]
},
{
"id": "nd-tropical-filhote",
"nome": "Ração N&D Tropical Selection para Gatos Filhotes",
"marca": "N&D",
"cat": "racoes",
"pet": "gato",
"fase": "filhote",
"vars": [
{
"r": "400 g",
"p": 46.9
},
{
"r": "1,5 kg",
"p": 146.9
},
{
"r": "7 kg",
"p": 326.9
}
],
"rec": 1,
"fotos": [
"img/p/nd-tropical-filhote-1",
"img/p/nd-tropical-filhote-2",
"img/p/nd-tropical-filhote-3"
],
"desc": [
"A Ração N&D Tropical Selection para Gatos Filhotes oferece uma nutrição completa e balanceada, desenvolvida especialmente para atender às necessidades dos gatos em fase de crescimento. Sua formulação combina carnes de alta qualidade com frutas tropicais e cereais ancestrais, promovendo desenvolvimento saudável, vitalidade e bem-estar desde os primeiros meses de vida.",
"Desenvolvida com um sistema nutricional voltado para carnívoros, a receita utiliza ingredientes livres de transgênicos e passa por um processo produtivo que preserva a biodisponibilidade dos nutrientes. A inclusão de frutas tropicais como kiwi, manga, mamão e banana fornece antioxidantes naturais, contribuindo para o suporte imunológico e o equilíbrio metabólico dos filhotes."
],
"specs": [
[
"Marca",
"N&D"
],
[
"Sabor da Ração",
"Cereais, Frutas, Suíno"
],
[
"Transgênico",
"Sem transgênico"
],
[
"Corante",
"Sem corante"
],
[
"Indicação",
"Melhorar o bem-estar do seu pet com os benefícios das frutas tropicais"
]
]
},
{
"id": "biofresh-adulto-pequeno",
"nome": "Ração Biofresh Cães Adultos Raças Pequenas e Minis",
"marca": "Biofresh",
"cat": "racoes",
"pet": "cao",
"fase": "adulto",
"porte": "pequeno",
"vars": [
{
"r": "1 kg",
"p": 79.9
},
{
"r": "3 kg",
"p": 189.9
},
{
"r": "10,1 kg",
"p": 303.9
},
{
"r": "15 kg",
"p": 479.9
}
],
"novo": 1,
"rec": 1,
"fotos": [
"img/p/biofresh-adulto-pequeno-1",
"img/p/biofresh-adulto-pequeno-2",
"img/p/biofresh-adulto-pequeno-3"
],
"desc": [
"A Ração Biofresh Cães Adultos é inovador e diferente porque possui alta inclusão de ingredientes frescos, diretamente da natureza. O resultado é um alimento completo e equilibrado que se destaca por elevar a nutrição dos cães de raças pequenas e mini ao seu mais alto patamar.",
"A Tecnologia Biofresh garante a preservação deste alimento de forma segura e 100% natural, sem adição de conservantes artificiais."
],
"specs": [
[
"Marca",
"Biofresh"
],
[
"Porte",
"Raças Minis, Raças Pequenas"
],
[
"Tipo da Ração",
"Super Premium Natural"
],
[
"Sabor da Ração",
"Carne, Ervas Frescas, Frutas, Legumes"
],
[
"Corante",
"Sem corante"
]
]
},
{
"id": "biofresh-gato-castrado",
"nome": "Ração Biofresh Gatos Castrados Salmão",
"marca": "Biofresh",
"cat": "racoes",
"pet": "gato",
"fase": "adulto",
"vars": [
{
"r": "400 g",
"p": 45.9
},
{
"r": "1,5 kg",
"p": 153.9
},
{
"r": "7,5 kg",
"p": 399.9
}
],
"off": 0.12,
"rec": 1,
"fotos": [
"img/p/biofresh-gato-castrado-1",
"img/p/biofresh-gato-castrado-2",
"img/p/biofresh-gato-castrado-3"
],
"desc": [
"A Ração Biofresh Gatos Castrados chegou para auxiliar na alimentação e nutrição do seu gato de forma saudável, com fórmula exclusiva especialmente desenvolvida para os gatos castrados, possui níveis ideais de proteínas, legumes e frutas para um bom funcionamento do organismo.",
"Biofresh gatos conta com ingredientes selecionados e frescos que inclui salmão, alecrim, chá verde, blueberry, que juntos, formam um alimento Grain Free bastante saboroso que atrai até os paladares mais exigentes. Com tecnologia diferenciada, que garante a preservação do alimento de forma segura e 100% natural, sem adição de conservantes artificiais e sem transgênicos."
],
"specs": [
[
"Marca",
"Biofresh"
],
[
"Sabor da Ração",
"Alecrim, Blueberry, Chá Verde, Salmão"
],
[
"Transgênico",
"Sem transgênico"
],
[
"Corante",
"Sem corante"
]
]
},
{
"id": "granplus-gato-castrado",
"nome": "Ração GranPlus Gourmet Gatos Adultos Castrados Salmão e Frango",
"marca": "GranPlus",
"cat": "racoes",
"pet": "gato",
"fase": "adulto",
"vars": [
{
"r": "1 kg",
"p": 33.9
},
{
"r": "3 kg",
"p": 81.9
},
{
"r": "10,1 kg",
"p": 174.9
}
],
"top": 12,
"rec": 1,
"fotos": [
"img/p/granplus-gato-castrado-1",
"img/p/granplus-gato-castrado-2"
],
"desc": [
"A Ração GranPlus Gatos Castrados Salmão e Frango é um alimento high premium que atende às necessidades nutricionais dos felinos após a castração, auxiliando no controle de bolas de pelo e na saúde do trato urinário animal.",
"Além de saborosa, sua fórmula reúne ingredientes nobres e proteínas selecionadas, sem corantes ou aromatizantes artificiais, garantindo uma alimentação completa para gatos adultos de todos os portes — até os mais exigentes. Saiba mais sobre o rótulo!"
],
"specs": [
[
"Marca",
"GranPlus"
],
[
"Sabor da Ração",
"Frango, Salmão"
],
[
"Transgênico",
"Sem transgênico"
],
[
"Corante",
"Sem corante"
],
[
"Indicação",
"Alimentação diária para gatos adultos castrados"
]
]
},
{
"id": "whiskas-sache-frango",
"nome": "Ração Úmida Whiskas Sachê Frango ao Molho Gatos Adultos",
"marca": "Whiskas",
"cat": "racoes",
"pet": "gato",
"fase": "adulto",
"vars": [
{
"r": "85 g",
"p": 2.99
}
],
"top": 5,
"rec": 1,
"fotos": [
"img/p/whiskas-sache-frango-1",
"img/p/whiskas-sache-frango-2"
],
"desc": [
"Proporcione ao seu gato uma experiência culinária irresistível com a Ração Úmida Whiskas Sachê Frango ao Molho Gatos Adultos. Esta refeição completa e balanceada é preparada com suculentos pedacinhos de frango, cozidos a vapor para manter a textura e sabor irresistíveis.",
"Além de delicioso, este Sachê para Gato oferece benefícios para a saúde do trato urinário, proporcionando a porção ideal de proteínas, vitaminas e sais minerais para o bem-estar do seu felino. Com ingredientes naturais de alta qualidade, esta ração é uma fonte nutritiva que atende às necessidades nutricionais do seu gato."
],
"specs": [
[
"Marca",
"Whiskas"
],
[
"Sabor da Ração",
"Frango"
],
[
"Corante",
"Com corante natural"
],
[
"Transgênico",
"Sem transgênico"
],
[
"Tipo da Ração",
"Standard"
]
]
},
{
"id": "pedigree-adulto-pequeno",
"nome": "Ração Pedigree Cães Adultos Raças Pequenas e Minis Carne e Vegetais",
"marca": "Pedigree",
"cat": "racoes",
"pet": "cao",
"fase": "adulto",
"porte": "pequeno",
"vars": [
{
"r": "900 g",
"p": 19.9
},
{
"r": "2,7 kg",
"p": 42.9
},
{
"r": "7 kg",
"p": 99.9
}
],
"rec": 1,
"fotos": [
"img/p/pedigree-adulto-pequeno-1",
"img/p/pedigree-adulto-pequeno-2",
"img/p/pedigree-adulto-pequeno-3"
],
"desc": [
"A Ração Pedigree Raças Pequenas Carne e Vegetais é produzida sob rigorosos padrões de qualidade e garante uma alimentação completa para cães pequenos na fase adulta.",
"Sua fórmula premium reúne proteínas de alta qualidade, fibras e nutrientes funcionais em grãos adaptados à mandíbula dos pets, proporcionando uma ótima digestão e músculos fortes, além de pele e pelagem saudáveis. Resumindo: tudo o que o seu pequeno precisa!"
],
"specs": [
[
"Marca",
"Pedigree"
],
[
"Porte",
"Raças Minis, Raças Pequenas"
],
[
"Tipo da Ração",
"Standard"
],
[
"Sabor da Ração",
"Carne, Vegetais"
],
[
"Corante",
"Com corante orgânico sintético idêntico ao natural"
]
]
},
{
"id": "dreamies-carne",
"nome": "Petisco Dreamies para Gatos Adultos Carne Tentadora",
"marca": "Dreamies",
"cat": "petiscos",
"pet": "gato",
"vars": [
{
"r": "40 g",
"p": 6.99
},
{
"r": "80 g",
"p": 10.9
},
{
"r": "150 g",
"p": 15.9
}
],
"off": 0.2,
"fotos": [
"img/p/dreamies-carne-1",
"img/p/dreamies-carne-2",
"img/p/dreamies-carne-3"
],
"desc": [
"O Petisco Dreamies Carne Tentadora Gatos Adultos é uma excelente opção para adestrar e aproximar ainda mais a convivência entre o tutor e o seu pet. Petiscos deliciosos para toda hora, são crocantes por fora e macios por dentro, e o melhor, tem menos de três calorias por pedaço.",
"Cheio de vitaminas e minerais, o Dreamies Carne Tentadora é irresistível, com toda a certeza o seu pet irá amar, basta agitar o pacote que os felinos vão correndo saborear!"
],
"specs": [
[
"Marca",
"Dreamies"
],
[
"Sabor do Petisco",
"Carne"
],
[
"Corante",
"Com corante orgânico sintético idêntico ao natural"
],
[
"Apresentação",
"Embalagens com 40g, 80g ou 150g"
],
[
"Tipo de petisco",
"Petisco"
],
[
"Transgênico",
"Com transgênico"
]
]
},
{
"id": "dentastix-pequeno",
"nome": "Petisco Pedigree Dentastix Cuidado Oral Cães Adultos Raças Pequenas",
"marca": "Pedigree",
"cat": "petiscos",
"pet": "cao",
"vars": [
{
"r": "3 unidades",
"p": 11.9
},
{
"r": "7 unidades",
"p": 17.9
}
],
"top": 6,
"rec": 1,
"fotos": [
"img/p/dentastix-pequeno-1",
"img/p/dentastix-pequeno-2",
"img/p/dentastix-pequeno-3"
],
"desc": [
"O Petisco Pedigree Dentastix Cuidado Oral Cães Adultos Raças Pequenas é um petisco funcional destinado especificamente a cachorros adultos de raças de pequeno porte. Além de saboroso e atrativo, este produto age diretamente na saúde bucal dos pets.",
"Sua fórmula exclusiva auxilia no combate da formação do tártaro e contribui para a saúde das gengivas. Além disso, sua textura e seu formato auxiliam na limpeza dos dentes mais difíceis de serem alcançados na boca do animal."
],
"specs": [
[
"Marca",
"Pedigree"
],
[
"Porte",
"Raças Minis, Raças Pequenas"
],
[
"Corante",
"Sem corante"
],
[
"Apresentação",
"Embalagem com 3 ou 7 unidades"
],
[
"Tipo de petisco",
"Petisco"
],
[
"Transgênico",
"Sem transgênico"
]
]
},
{
"id": "keldog-bifinho",
"nome": "Petisco Keldog Bifinho Churrasco",
"marca": "Keldog",
"cat": "petiscos",
"pet": "cao",
"vars": [
{
"r": "60 g",
"p": 6.29
},
{
"r": "250 g",
"p": 21.9
},
{
"r": "500 g",
"p": 34.9
}
],
"fotos": [
"img/p/keldog-bifinho-1"
],
"desc": [
"O Petisco Keldog Bifinho é mais do que um petisco; é uma demonstração de amor e carinho ao seu pet. Sua textura macia e suculenta possui um sabor autêntico que cria momentos de felicidade enquanto você adestra seu pet.",
"Opção perfeita para cães de todas as raças e portes, o Bifinho Churrasco é uma festa de sabores com toque defumado. Feito com carnes e miúdos 100% selecionados, tornando-o ideal para expressar seu afeto diário."
],
"specs": [
[
"Marca",
"Keldog"
],
[
"Porte",
"Raças Minis, Raças Pequenas, Raças Médias, Raças Grandes"
],
[
"Sabor do Petisco",
"Churrasco"
],
[
"Corante",
"Com corante orgânico sintético idêntico ao natural"
],
[
"Apresentação",
"Embalagens com 60g, 250g, 500g ou 1 kg"
],
[
"Tipo de petisco",
"Bifinho"
]
]
},
{
"id": "churu-gato",
"nome": "Petisco Churu Galinha para Gatos",
"marca": "Churu",
"cat": "petiscos",
"pet": "gato",
"vars": [
{
"r": "56 g",
"p": 24.9
}
],
"top": 8,
"fotos": [
"img/p/churu-gato-1",
"img/p/churu-gato-2",
"img/p/churu-gato-3"
],
"desc": [
"Chegou uma novidade na área! O Petisco Churu Galinha para Gatos é importado e faz um grande sucesso no Japão! O Creme de Churu é uma espécie de purê para nossos amigos felinos que pode ser colocado sobre a ração ou dado como agrado. Eles adoram!",
"O Churu é fabricado pela Inaba e conquistou os gatos de todo o mundo. Seu alto teor de umidade faz com que esse petisco japonês ajude bastante na saúde geral do pet. Sem grãos, conservantes ou corantes artificiais, o Churu Purée tem a sua apresentação em formato de tubo promovendo a interação do pet com o tutor e deixando tudo muito gostoso e divertido."
],
"specs": [
[
"Marca",
"Churu"
],
[
"Sabor do Petisco",
"Galinha"
],
[
"Corante",
"Sem corante"
],
[
"Apresentação",
"Embalagem com 56g"
],
[
"Tipo de petisco",
"Cremoso"
],
[
"Transgênico",
"Sem transgênico"
]
]
},
{
"id": "biscrok-multi",
"nome": "Biscoito Pedigree Biscrok para Cães Adultos Multi",
"marca": "Pedigree",
"cat": "petiscos",
"pet": "cao",
"vars": [
{
"r": "500 g",
"p": 27.9
},
{
"r": "1 kg",
"p": 35.9
}
],
"fotos": [
"img/p/biscrok-multi-1",
"img/p/biscrok-multi-2",
"img/p/biscrok-multi-3"
],
"desc": [
"O Biscoito Pedigree Biscrok Cães Adultos Multi é uma delícia crocante e assada que vai encantar o paladar do seu companheiro canino ajudando a desfrutar de momentos de carinho e conexão.",
"Enriquecidos com Ômega 6, o Petisco Biscrok Multi Sabores promove pelos mais brilhantes e saudáveis. Além disso, o cálcio fortalece ossos e dentes, enquanto as proteínas contribuem para o desenvolvimento muscular."
],
"specs": [
[
"Marca",
"Pedigree"
],
[
"Porte",
"Raças Minis, Raças Pequenas, Raças Médias, Raças Grandes"
],
[
"Sabor do Petisco",
"Frango"
],
[
"Corante",
"Com corante artificial"
],
[
"Apresentação",
"Embalagem com 500g ou 1kg"
],
[
"Tipo de petisco",
"Biscoito"
]
]
},
{
"id": "pipicat-classic",
"nome": "Areia Pipicat Classic para Gatos",
"marca": "Pipicat",
"cat": "higiene",
"pet": "gato",
"vars": [
{
"r": "4 kg",
"p": 14.9
},
{
"r": "12 kg",
"p": 39.9
},
{
"r": "20 kg",
"p": 77.9
}
],
"off": 0.2,
"top": 4,
"rec": 1,
"fotos": [
"img/p/pipicat-classic-1",
"img/p/pipicat-classic-2",
"img/p/pipicat-classic-3"
],
"desc": [
"A Areia Pipicat Classic Odor Block é a melhor opção para o banheiro do seu gato. O produto se destaca por controlar os odores de urina e fezes, além da formação de torrões firmes, o que facilita a higienização da caixa de areia. Seu valor acessível garante um ótimo custo-benefício para os tutores.",
"A areia para gato Pipicat Classic além da neutralização de odores e formação de torrões firmes, oferece os seguintes benefícios:"
],
"specs": [
[
"Marca",
"Pipicat"
],
[
"Porte do gato",
"Pequeno, Médio, Grande"
],
[
"Tipo de Areia",
"Tradicional"
],
[
"Forma torrão?",
"Sim"
],
[
"Tipo do grão",
"Fino"
],
[
"Composição",
"Argila esmectita e aditivo antiodor"
]
]
},
{
"id": "viva-verde-mistos",
"nome": "Areia Higiênica Biodegradável Milho e Mandioca Grãos Mistos Viva Verde",
"marca": "Viva Verde",
"cat": "higiene",
"pet": "gato",
"vars": [
{
"r": "4 kg",
"p": 59.9
},
{
"r": "10 kg",
"p": 169.9
}
],
"top": 10,
"rec": 1,
"fotos": [
"img/p/viva-verde-mistos-1",
"img/p/viva-verde-mistos-2",
"img/p/viva-verde-mistos-3"
],
"desc": [
"A Areia Viva Verde é uma opção natural, prática e segura para quem quer mais eficiência na rotina de limpeza e cuidados com gatos.",
"Produzido exclusivamente com milho e mandioca, o produto é 100% biodegradável e se destaca pela sua tecnologia ecológica e cat friendly."
],
"specs": [
[
"Marca",
"Viva Verde"
],
[
"Porte do gato",
"Pequeno, Médio, Grande"
],
[
"Tipo de Areia",
"Biodegradável"
],
[
"Forma torrão?",
"Sim"
],
[
"Tipo do grão",
"Médio"
],
[
"Composição",
"Mandioca e milho"
]
]
},
{
"id": "pipicat-bianco",
"nome": "Areia Pipicat Bianco para Gatos",
"marca": "Pipicat",
"cat": "higiene",
"pet": "gato",
"vars": [
{
"r": "1,8 kg",
"p": 26.9
}
],
"rec": 1,
"fotos": [
"img/p/pipicat-bianco-1",
"img/p/pipicat-bianco-2",
"img/p/pipicat-bianco-3"
],
"desc": [
"A Areia Pipicat Bianco para gatos é a opção ideal para manter a higiene do banheiro do seu pet. O seu granulado branco é higiênico, atóxico e fácil de fazer recolhimento e descarte.",
"O diferencial da Pipicat Bianco 1,8kg está em seus grãos absorventes que retêm a urina do gato sem formar torrões e com ótimo controle de odores. Além disso, ele é muito confortável, pois seus grãos grandes não machucam as patinhas do animal."
],
"specs": [
[
"Marca",
"Pipicat"
],
[
"Porte do gato",
"Pequeno, Médio, Grande"
],
[
"Tipo de Areia",
"Tradicional"
],
[
"Forma torrão?",
"Não"
],
[
"Tipo do grão",
"Grosso"
],
[
"Composição",
"Diatomita"
]
]
},
{
"id": "super-secao-80x60",
"nome": "Tapete Higiênico Super Secão 80x60cm",
"marca": "Super Secão",
"cat": "higiene",
"pet": "cao",
"vars": [
{
"r": "14 unidades",
"p": 69.9
},
{
"r": "30 unidades",
"p": 117.9
}
],
"off": 0.15,
"rec": 1,
"fotos": [
"img/p/super-secao-80x60-1",
"img/p/super-secao-80x60-2",
"img/p/super-secao-80x60-3"
],
"desc": [
"Ter um lugar adequado para o seu pet fazer xixi é essencial para a saúde, higiene e bem-estar do animal, além de preservar a limpeza da casa. Quando o cachorro faz as necessidades em qualquer lugar, pode gerar odores desagradáveis, sujeira difícil de limpar e até desgaste do mobiliário.",
"O Tapete Higiênico Super Secão foi desenvolvido para resolver esse problema, oferecendo um local seguro, confortável e higiênico para que o seu pet realize suas necessidades, evitando acidentes e mantendo o ambiente sempre limpo."
],
"specs": [
[
"Marca",
"Super Secão"
],
[
"Porte",
"Raças Minis, Raças Pequenas, Raças Médias, Raças Grandes"
],
[
"Quantidade",
"14 unidades, 30 unidades"
],
[
"Fragrância",
"Sem fragrância"
],
[
"Medida do Tapete",
"80 cm x 60 cm"
],
[
"Área de Absorção",
"60 cm x 50 cm"
]
]
},
{
"id": "sanol-neutro",
"nome": "Shampoo Neutro Cães e Gatos Sanol",
"marca": "Sanol",
"cat": "higiene",
"pet": "cao",
"vars": [
{
"r": "500 ml",
"p": 27.9
},
{
"r": "5 L",
"p": 143.9
}
],
"rec": 1,
"fotos": [
"img/p/sanol-neutro-1",
"img/p/sanol-neutro-2",
"img/p/sanol-neutro-3"
],
"desc": [
"O Shampoo Neutro Sanol foi desenvolvido para cães e gatos de todas as raças e idades. Promove limpeza, hidratação e maciez à pelagem, deixando-a muito mais brilhante.",
"Sua fórmula não contém parabenos ou petrolatos e é biodegradável ajudando a preservar o meio ambiente. O shampoo neutro da Sanol possui extrato de camomila que vai acalmar e deixar uma suave e agradável fragrância no seu pet."
],
"specs": [
[
"Marca",
"Sanol"
],
[
"Porte",
"Raças Minis, Raças Pequenas, Raças Médias, Raças Grandes"
],
[
"Tipo de pet",
"Cachorros, Gatos"
],
[
"Fragrância",
"Camomila"
],
[
"Tipo do shampoo",
"Neutro"
],
[
"Indicação",
"Indicado para higienização da pele e da pelagem"
]
]
},
{
"id": "nexgard-spectra",
"nome": "NexGard Spectra 15,1 a 30kg: Antipulgas, Carrapatos e Vermífugo",
"marca": "NexGard",
"cat": "farmacia",
"pet": "cao",
"vars": [
{
"r": "1 tablete",
"p": 116.9
},
{
"r": "3 tabletes",
"p": 311.9
}
],
"off": 0.1,
"rec": 1,
"fotos": [
"img/p/nexgard-spectra-1",
"img/p/nexgard-spectra-2",
"img/p/nexgard-spectra-3"
],
"desc": [
"O NexGard Spectra Antipulgas, Carrapatos e Vermífugo para Cães de 15,1kg a 30kg foi desenvolvido especialmente para cães de porte médio com peso entre 15,1kg e 30kg.",
"NexGard Spectra é o antiparasitário mais completo da categoria, oferecendo proteção contra pulgas, carrapatos (incluindo o carrapato-estrela), ácaros causadores da sarna otodécica, demodécica e sarcóptica, vermes intestinais e auxiliando na prevenção do verme do coração. Sua fórmula proporciona proteção por até 30 dias com apenas uma dose."
],
"specs": [
[
"Marca",
"NexGard"
],
[
"Porte",
"Raças Médias, Raças Grandes"
],
[
"Modo de Aplicação",
"Oral"
],
[
"Indicação",
"Proteção contra pulgas, carrapatos, ácaros da sarna otodécica e vermes intestinais"
],
[
"Tempo de Proteção",
"Até 30 dias"
],
[
"Composição",
"Afoxolaner e milbemicina oxima"
]
]
},
{
"id": "bravecto-transdermal",
"nome": "Antipulgas Bravecto Transdermal para Cães",
"marca": "Bravecto",
"cat": "farmacia",
"pet": "cao",
"vars": [
{
"r": "4,5 a 10 kg",
"p": 154.9
},
{
"r": "10 a 20 kg",
"p": 182.9
},
{
"r": "20 a 40 kg",
"p": 209.9
},
{
"r": "40 a 56 kg",
"p": 228.9
}
],
"top": 11,
"rec": 1,
"fotos": [
"img/p/bravecto-transdermal-1",
"img/p/bravecto-transdermal-2",
"img/p/bravecto-transdermal-3"
],
"desc": [
"O Antipulgas Bravecto Transdermal para cães é um medicamento potente de longa duração que mantém seu animal de estimação protegido de pulgas e carrapatos por até 12 semanas. Basta o parasita estar exposto ao remédio para o pet ficar livre do incômodo e mal-estar.",
"O Bravecto Transdermal é indicado para cachorros com peso entre 4,5 e 10kg. De uso tópico, o produto tem ação rápida na pele do animal, deixando-o livre e protegido contra a infestação de variados parasitas."
],
"specs": [
[
"Marca",
"Bravecto"
],
[
"Porte",
"Raças Pequenas"
],
[
"Modo de Aplicação",
"Tópico"
],
[
"Indicação",
"Proteção contra pulgas e carrapatos"
],
[
"Tempo de Proteção",
"Até 12 semanas"
],
[
"Composição",
"Fluralaner"
]
]
},
{
"id": "frontline-plus-caes",
"nome": "Antipulgas e Carrapatos Frontline Plus para Cães",
"marca": "Frontline",
"cat": "farmacia",
"pet": "cao",
"vars": [
{
"r": "até 10 kg",
"p": 56.9
},
{
"r": "10 a 20 kg",
"p": 64.9
},
{
"r": "20 a 40 kg",
"p": 73.9
},
{
"r": "40 a 60 kg",
"p": 81.9
}
],
"fotos": [
"img/p/frontline-plus-caes-1"
],
"desc": [
"O Frontline Plus até 10kg: antipulgas e carrapatos para cães é o medicamento ideal para pets ativos, que vivem e frequentam ambientes com médio risco de infestação.",
"O remédio para cachorro Frontline Plus até 10kg é apresentado em pipetas de fácil aplicação. Além de facilitar a administração por parte do tutor, basta uma única dose para o seu animal de estimação ficar protegido por um mês contra pulgas, carrapatos e outros parasitas."
],
"specs": [
[
"Marca",
"Frontline"
],
[
"Porte",
"Raças Pequenas"
],
[
"Modo de Aplicação",
"Tópico"
],
[
"Indicação",
"Proteção contra pulgas, carrapatos e piolhos"
],
[
"Tempo de Proteção",
"Até 30 dias"
],
[
"Composição",
"Fipronil e metopreno"
]
]
},
{
"id": "simparic",
"nome": "Antipulgas Simparic para Cães (comprimido mastigável)",
"marca": "Simparic",
"cat": "farmacia",
"pet": "cao",
"vars": [
{
"r": "2,6 a 5 kg",
"p": 67.9
},
{
"r": "5 a 10 kg",
"p": 76.9
},
{
"r": "10 a 20 kg",
"p": 87.9
},
{
"r": "20 a 40 kg",
"p": 103.9
},
{
"r": "40 a 60 kg",
"p": 109.9
}
],
"top": 7,
"rec": 1,
"fotos": [
"img/p/simparic-1",
"img/p/simparic-2",
"img/p/simparic-3"
],
"desc": [
"O Simparic 10mg é um eficiente antipulgas, carrapatos e sarnas de ação rápida que protege o seu cão por até 35 dias. Seus comprimidos mastigáveis e palatáveis ajudam na deglutição do medicamento pelo animal.",
"O antipulgas e carrapatos Simparic 10mg é indicado para o tratamento e prevenção de animais de raças minis contra infestação parasitária. Sua administração é recomendada para cães filhotes, adultos e sênior com peso entre 2,6 e 5kg."
],
"specs": [
[
"Marca",
"Simparic"
],
[
"Porte",
"Raças Minis"
],
[
"Modo de Aplicação",
"Oral"
],
[
"Indicação",
"Proteção contra pulgas, carrapatos e sarnas"
],
[
"Tempo de Proteção",
"Até 35 dias"
],
[
"Composição",
"Sarolaner"
]
]
},
{
"id": "drontal-plus",
"nome": "Vermífugo Drontal Plus + Sabor para Cães 10kg",
"marca": "Drontal",
"cat": "farmacia",
"pet": "cao",
"vars": [
{
"r": "2 Comprimidos",
"p": 36.9
},
{
"r": "4 Comprimidos",
"p": 55.9
}
],
"rec": 1,
"fotos": [
"img/p/drontal-plus-1",
"img/p/drontal-plus-2",
"img/p/drontal-plus-3"
],
"desc": [
"O Drontal Plus Mais Sabor é um medicamento indicado para o tratamento das principais verminoses intestinais e giardíase que acometem os cães, e essa nova fórmula é muito mais palatável, com três vezes mais sabor de carne, facilitando a administração para seu pet.",
"Cada comprimido do Vermífugo Drontal Plus Mais Sabor tem formato de ossinho e trata 10kg de peso corporal e não é necessário que o cão faça jejum ou dieta antes de ingerir o comprimido."
],
"specs": [
[
"Marca",
"Drontal"
],
[
"Porte",
"Raças Minis, Raças Pequenas"
],
[
"Modo de Aplicação",
"Oral"
],
[
"Indicação",
"Proteção contra vermes intestinais e giardíase"
],
[
"Composição",
"Praziquantel, Pamoato de pirantel e Febantel"
],
[
"Apresentação",
"Embalagens com 2 ou 4 comprimidos"
]
]
},
{
"id": "seresto",
"nome": "Coleira Antipulgas Seresto Cães e Gatos (8 meses)",
"marca": "Seresto",
"cat": "farmacia",
"pet": "cao",
"vars": [
{
"r": "até 8 kg",
"p": 150.9
},
{
"r": "acima de 8 kg",
"p": 166.9
}
],
"fotos": [
"img/p/seresto-1",
"img/p/seresto-2"
],
"desc": [
"A Coleira Seresto até 8 kg é indicada para cães de pequeno porte e gatos que precisam de proteção prolongada contra parasitas por até 8 meses.",
"Desenvolvida pela Elanco, referência global em saúde animal, a Seresto auxilia no controle de pulgas, larvas de pulga e carrapatos em cães, além de proteger gatos contra pulgas."
],
"specs": [
[
"Marca",
"Seresto"
],
[
"Porte",
"Raças Minis, Raças Pequenas"
],
[
"Modo de Aplicação",
"Coleira"
],
[
"Indicação",
"Contra pulgas e carrapatos em cães\r\nContra pulgas em gatos"
],
[
"Composição",
"Imidacloprida e flumetrina"
],
[
"Apresentação",
"Embalagem com 1 coleira"
]
]
},
{
"id": "revolution-gatos",
"nome": "Antipulgas Revolution 6% para Gatos",
"marca": "Revolution",
"cat": "farmacia",
"pet": "gato",
"vars": [
{
"r": "até 2,5 kg",
"p": 78.9
},
{
"r": "2,6 a 7,5 kg",
"p": 78.9
}
],
"fotos": [
"img/p/revolution-gatos-1",
"img/p/revolution-gatos-2",
"img/p/revolution-gatos-3"
],
"desc": [
"O Revolution filhotes 6% para cães e gatos é um medicamento eficaz contra pulgas, vermes e sarna para cães e gatos. Além da facilidade de aplicação, outro diferencial do antiparasitário é a proteção do seu animal de estimação com apenas uma dose.",
"O Revolution filhotes é um antiparasitário para cães e gatos indicado para o tratamento de infestação de pulgas, sarnas e vermes. O remédio também pode ser usado contra as seguintes enfermidades:"
],
"specs": [
[
"Marca",
"Revolution"
],
[
"Porte",
"Raças Minis, Raças Pequenas"
],
[
"Modo de Aplicação",
"Tópico"
],
[
"Indicação",
"Proteção contra pulgas, carrapatos e sarnas"
],
[
"Tempo de Proteção",
"Até 30 dias"
],
[
"Composição",
"Selamectina"
]
]
},
{
"id": "kong-classic",
"nome": "Brinquedo Mordedor com Dispenser para Petisco Vermelho Kong Classic",
"marca": "Kong",
"cat": "brinquedos",
"pet": "cao",
"vars": [
{
"r": "PP",
"p": 62.9
},
{
"r": "P",
"p": 102.9
},
{
"r": "M",
"p": 149.9
},
{
"r": "G",
"p": 156.9
}
],
"off": 0.15,
"fotos": [
"img/p/kong-classic-1",
"img/p/kong-classic-2",
"img/p/kong-classic-3"
],
"desc": [
"O Brinquedo Mordedor com Dispenser para Petisco Kong Classic foi desenvolvido para animar e exercitar o seu pet, proporcionando horas de diversão. Ele libera ração ou petisco aos poucos, estimulando a brincadeira e o exercício quando o pet está sozinho.",
"Feito com borracha natural, este produto é o preferido dos cães que gostam de morder. Perfeito para colocar petiscos na parte interior com o intuito de manter os cães ocupados por um longo período."
],
"specs": [
[
"Marca",
"Kong"
],
[
"Porte",
"Raças Pequenas, Raças Médias, Raças Grandes"
],
[
"Cor",
"Vermelho"
],
[
"Material",
"Borracha"
],
[
"Funcionalidade",
"Recompensa e Ativação Mental"
],
[
"Com som",
"Não"
]
]
},
{
"id": "varinha-rainbow",
"nome": "Varinha para Gatos Rainbow Jambo",
"marca": "Jambo",
"cat": "brinquedos",
"pet": "gato",
"vars": [
{
"r": "Tamanho único",
"p": 22.9
}
],
"fotos": [
"img/p/varinha-rainbow-1",
"img/p/varinha-rainbow-2",
"img/p/varinha-rainbow-3"
],
"desc": [
"A Varinha para Gatos Rainbow Jambo é a escolha ideal para manter seu felino ativo e feliz! Indicada especialmente para gatos, a Varinha Colorida auxilia na coordenação física e mental do seu pet, proporcionando diversão garantida. Com um design vibrante e atraente, a Varinha Rainbow Jambo desperta o instinto de caça do seu gatinho, oferecendo uma experiência de brincadeira envolvente e estimulante.",
"Além disso, a pluma da varinha faz um barulho de plástico ao ser manuseada, aumentando ainda mais o interesse do seu gato. Como a varinha precisa ser comandada pelo tutor, ela se torna um excelente meio de interação entre você e seu pet, fortalecendo os laços e garantindo momentos de alegria e entretenimento."
],
"specs": [
[
"Marca",
"Jambo"
],
[
"Cor",
"Colorido"
],
[
"Material",
"Pelúcia, Plástico"
],
[
"Funcionalidade",
"Agitar e Estimular"
],
[
"Com som",
"Não"
]
]
},
{
"id": "arranhador-gato-tubline",
"nome": "Arranhador Papelão Gatô Tubline",
"marca": "Tubline",
"cat": "brinquedos",
"pet": "gato",
"vars": [
{
"r": "Tamanho único",
"p": 89.9
}
],
"fotos": [
"img/p/arranhador-gato-tubline-1",
"img/p/arranhador-gato-tubline-2"
],
"desc": [
"O Arranhador Gatô chegou e a diversão também! Recomendado para gatos de todas as idades e feito com material reciclado e reciclável, este produto irá proporcionar momentos de lazer para os pets e seus tutores.",
"O Arranhador Gatô pode ser usado os dois lado do bloco, além de servir como uma superfície para arranhar, os gatos muitas vezes usam os arranhadores de papelão como uma área de descanso. O Arranhador é ideal para os gatos exercerem o comportamento de forma segura, ao contrário de móveis ou tapetes."
],
"specs": [
[
"Marca",
"Tubline"
],
[
"Cor",
"Marrom"
],
[
"Material",
"Celulose, Papelão"
],
[
"Funcionalidade",
"Para arranhar"
],
[
"Com som",
"Não"
]
]
},
{
"id": "cama-fabrica-pet",
"nome": "Cama Tecido Resistente Fábrica Pet Cinza",
"marca": "Fábrica Pet",
"cat": "camas",
"pet": "cao",
"vars": [
{
"r": "P",
"p": 199.9
},
{
"r": "M",
"p": 239.9
},
{
"r": "G",
"p": 289.9
}
],
"off": 0.2,
"fotos": [
"img/p/cama-fabrica-pet-1",
"img/p/cama-fabrica-pet-2",
"img/p/cama-fabrica-pet-3"
],
"desc": [
"A Cama Tecido Resistente Fábrica Pet Cinza é ideal para proporcionar mais conforto e praticidade no descanso diário de cães e gatos. Com design aconchegante e estrutura bem-acabada, ela cria um espaço perfeito para o pet relaxar com segurança e bem-estar.",
"Produzida em tecido de linho resistente, a cama para cachorro e gato Fábrica Pet oferece maior durabilidade e bom desempenho no uso contínuo. O enchimento em fibra siliconada garante maciez e suporte adequado, enquanto as laterais elevadas proporcionam uma sensação extra de proteção e conforto."
],
"specs": [
[
"Marca",
"Fábrica Pet"
],
[
"Porte",
"Raças Minis, Raças Pequenas, Raças Médias, Raças Grandes"
],
[
"Cor",
"Cinza"
],
[
"Material",
"Poliéster"
],
[
"Possui zíper?",
"Sim"
],
[
"Modo de lavagem",
"Lavar à máquina"
]
]
},
{
"id": "comedouro-duplo-inox",
"nome": "Comedouro Inox Duplo Suporte Baixo Jambo",
"marca": "Jambo",
"cat": "camas",
"pet": "cao",
"vars": [
{
"r": "Nº 1",
"p": 34.9
},
{
"r": "Nº 2",
"p": 39.9
}
],
"fotos": [
"img/p/comedouro-duplo-inox-1"
],
"desc": [
"O Comedouro Inox Duplo Suporte Baixo Jambo é ideal para a água e a ração do seu pet. Feito em aço inox, o que garante resistência e durabilidade, além de facilitar a limpeza.",
"Vem com um suporte baixo com pés emborrachados tornado-o antiderrapante e deixando as vasilhas elevadas do chão, evitando que formigas alcancem a ração."
],
"specs": [
[
"Marca",
"Jambo"
],
[
"Porte",
"Raças Minis, Raças Pequenas, Raças Médias, Raças Grandes"
],
[
"Característica",
"Com suporte, Duplo"
],
[
"Cor",
"Cromado"
],
[
"Material",
"Aço Inox"
]
]
},
{
"id": "fonte-flicks",
"nome": "Bebedouro Fonte Basic Bivolt Flicks",
"marca": "Flicks",
"cat": "camas",
"pet": "gato",
"vars": [
{
"r": "2 L",
"p": 159.9
}
],
"novo": 1,
"fotos": [
"img/p/fonte-flicks-1",
"img/p/fonte-flicks-2",
"img/p/fonte-flicks-3"
],
"desc": [
"O Bebedouro Fonte Basic Bivolt Flicks é a solução ideal para garantir água sempre fresca e limpa para o seu gato. Compacto e funcional, ele se adapta perfeitamente a diferentes ambientes, tornando-se um aliado prático para o dia a dia. A circulação contínua da água atrai os felinos, incentivando o consumo e promovendo a saúde renal e urinária.",
"Com um sistema de filtragem eficiente, a Fonte Basic Flicks elimina impurezas e mantém a água livre de bactérias, odores e sabores desagradáveis. Ele também conta com uma bomba silenciosa, garantindo que o momento de hidratação do seu gato seja tranquilo e confortável."
],
"specs": [
[
"Marca",
"Flicks"
],
[
"Voltagem",
"Bivolt"
],
[
"Cor",
"Cinza"
],
[
"Material",
"Plástico"
]
]
},
{
"id": "caixa-panther",
"nome": "Caixa de Transporte Panther Plast Pet Vermelha",
"marca": "Plast Pet",
"cat": "camas",
"pet": "gato",
"vars": [
{
"r": "Nº 2",
"p": 66.9
},
{
"r": "Nº 3",
"p": 114.9
},
{
"r": "Nº 4",
"p": 177.9
}
],
"fotos": [
"img/p/caixa-panther-1",
"img/p/caixa-panther-2",
"img/p/caixa-panther-3"
],
"desc": [
"A Caixa de Transporte Panther Plast Pet é ideal para transportar seu pet em viagens, idas ao veterinário e passeios. Produzida com materiais de alta resistência e durabilidade, essa caixa de transporte oferece segurança e conforto para o seu animal de estimação.",
"Equipada com sistema de travamento duplo, aberturas para passagem de cinto de segurança e ventilação adequada, a Caixa de Transporte Panther é perfeita para assegurar o bem-estar e a segurança do seu pet em todas as ocasiões. Seu design robusto e funcional proporciona praticidade para os tutores e proteção para os pets."
],
"specs": [
[
"Marca",
"Plast Pet"
],
[
"Porte",
"Raças Minis, Raças Pequenas, Raças Médias"
],
[
"Padrão IATA",
"Não"
],
[
"Indicação",
"Transporte terrestre"
],
[
"Possui Rodinhas?",
"Não"
],
[
"Possui alça?",
"Sim"
]
]
},
{
"id": "peitoral-doco",
"nome": "Peitoral para Cães Signature Doco Rosa",
"marca": "Doco",
"cat": "passeio",
"pet": "cao",
"vars": [
{
"r": "P",
"p": 53.9
},
{
"r": "M",
"p": 71.9
},
{
"r": "G",
"p": 89.9
}
],
"fotos": [
"img/p/peitoral-doco-1",
"img/p/peitoral-doco-2",
"img/p/peitoral-doco-3"
],
"desc": [
"O Peitoral para Cães Doco Signature Rosa é confeccionado em nylon com costura resistente para proporcionar maior durabilidade e conforto, maior resistência a tração do que peitorais de poliéster e o nylon em que é produzido oferece resistência a mofo, envelhecimento e abrasão, fazendo com que o peitoral dure por mais tempo.",
"Levar o pet para passear é um momento importante e utilizar um peitoral confortável e seguro nesse momento. Pensando nisso foi desenvolvido o Peitoral Cães Doco Signature Rosa para proporcionar um peitoral com ajuste de tamanho, facilitando para vestir o pet."
],
"specs": [
[
"Marca",
"Doco"
],
[
"Porte",
"Raças Minis, Raças Pequenas, Raças Médias, Raças Grandes"
],
[
"Cor",
"Rosa"
],
[
"Material",
"Metal, Nylon, Plástico"
],
[
"Diferencial",
"Com trava de segurança"
],
[
"Tipo de Peitoral",
"Formato de 8"
]
]
},
{
"id": "guia-flexi-classic",
"nome": "Guia Retrátil New Classic 3 M Flexi Preta",
"marca": "Flexi",
"cat": "passeio",
"pet": "cao",
"vars": [
{
"r": "Tamanho único",
"p": 66.9
}
],
"fotos": [
"img/p/guia-flexi-classic-1",
"img/p/guia-flexi-classic-2",
"img/p/guia-flexi-classic-3"
],
"desc": [
"A Guia Retrátil New Classic Flexi Preta foi desenvolvida para cães de pequeno porte com até 8 kg.",
"Vem com sistema de travagem confortável e mosquetão cromado de ótima qualidade."
],
"specs": [
[
"Marca",
"Flexi"
],
[
"Porte",
"Raças Minis, Raças Pequenas"
],
[
"Cor",
"Preto"
],
[
"Material",
"Metal, Nylon, Plástico"
],
[
"Diferencial",
"Com sistema de trava e design ergonômico"
],
[
"Tipo da guia",
"Retrátil"
]
]
},
{
"id": "coleira-zeedog-prisma",
"nome": "Coleira para Cães Prisma Zee.Dog",
"marca": "Zee.Dog",
"cat": "passeio",
"pet": "cao",
"vars": [
{
"r": "PP",
"p": 79.9
},
{
"r": "P",
"p": 79.9
},
{
"r": "M",
"p": 79.9
},
{
"r": "G",
"p": 79.9
}
],
"novo": 1,
"fotos": [
"img/p/coleira-zeedog-prisma-1",
"img/p/coleira-zeedog-prisma-2",
"img/p/coleira-zeedog-prisma-3"
],
"desc": [
"A Coleira Prisma para cachorros é fabricada em poliéster resistente e apresenta textura macia que proporciona mais conforto ao pet durante o uso diário. O modelo possui fecho com sistema de segurança de quatro pontos e regulagem prática, permitindo ajustar a coleira de forma adequada ao pescoço do animal.",
"A coleira Zee.Dog para cães é um acessório indispensável para garantir mais segurança e controle nas atividades do dia a dia. Durante passeios em parques, caminhadas pelas ruas ou deslocamentos até o veterinário, a coleira ajuda o tutor a conduzir o pet com tranquilidade e responsabilidade."
],
"specs": [
[
"Marca",
"Zee.Dog"
],
[
"Porte",
"Raças Minis, Raças Pequenas, Raças Médias, Raças Grandes"
],
[
"Cor",
"Colorido"
],
[
"Material",
"Poliéster"
],
[
"Diferencial",
"As coleiras tem textura macia, fecho com sistema de segurança de 4 pontos e regulagem para ajustar bem no pescoço do seu cachorro."
]
]
},
{
"id": "megazoo-calopsita",
"nome": "Ração para Calopsita Mix Megazoo",
"marca": "Megazoo",
"cat": "racoes",
"pet": "passaro",
"vars": [
{
"r": "300 g",
"p": 23.9
}
],
"rec": 1,
"fotos": [
"img/p/megazoo-calopsita-1"
],
"desc": [
"A Ração para Calopsita Mix Megazoo é um alimento indicado para calopsitas e outros psitacídeos de médio porte, como Ring-Necks, roselas, maritacas e tiribas. Sua composição combina 95% de alimentos integrais, incluindo diferentes sementes e grãos, com 5% de Megazoo Vitacare, auxiliando na adaptação das aves a uma alimentação que combina grãos e alimentos extrusados.",
"A fórmula contém adsorventes de micotoxinas, prebióticos, probióticos, inositol, vitaminas, minerais e aminoácidos. Além disso, a produção utiliza câmara hiperbárica, tecnologia que auxilia na segurança do alimento ao minimizar a contaminação por insetos e ácaros. A Ração Mix Megazoo para Calopsitas é uma opção para complementar a alimentação das aves, preferencialmente em conjunto com os alimentos extrusados da linha Megazoo."
],
"specs": [
[
"Marca",
"Megazoo"
],
[
"Espécies",
"Agapornis, Calopsita"
],
[
"Tipo de Ração",
"Super Premium"
],
[
"Indicação",
"Indicada para agapornis, calopsita e demais psitacídeos"
],
[
"Característica",
"Ração com sementes, grãos extrusados, vitaminas, minerais, prebióticos e probióticos."
],
[
"Transgênico",
"Com transgênico"
]
]
},
{
"id": "alcon-canarios",
"nome": "Ração para Canários Club Alcon",
"marca": "Alcon",
"cat": "racoes",
"pet": "passaro",
"vars": [
{
"r": "325 g",
"p": 45.9
}
],
"rec": 1,
"fotos": [
"img/p/alcon-canarios-1"
],
"desc": [
"Com formato e aroma atrativos, a Ração Alcon Club Canário é uma ração Super Premium, feita com ingredientes especiais para atender as necessidades nutricionais de todas as variedades de canários.",
"Possui vitaminas e minerais de alto padrão e prebiótico que promove o crescimento seletivo de bactérias benéficas presentes nos intestinos, melhorando o aproveitamento dos nutrientes. Além disso, Alcon Club Canário facilita o manejo auxiliando na higiene, pois não há necessidade da rotina diária de limpeza dos comedouros, como ocorre com sementes e alimentos frescos, podendo ser fornecida para vários dias."
],
"specs": [
[
"Marca",
"Alcon"
],
[
"Espécies",
"Canário"
],
[
"Tipo de Ração",
"Super Premium"
],
[
"Indicação",
"Indicada para todos os tipos de canários"
],
[
"Característica",
"Ração extrusada completa com prebiótico"
],
[
"Transgênico",
"Com transgênico"
]
]
},
{
"id": "bebedouro-kakatoo",
"nome": "Bebedouro para Pássaros Kakatoo",
"marca": "Kakatoo",
"cat": "camas",
"pet": "passaro",
"vars": [
{
"r": "300 ml",
"p": 20.9
}
],
"fotos": [
"img/p/bebedouro-kakatoo-1"
],
"desc": [
"Indicado para canários, periquitos, diamantes, calopsitas, agapornis, mandarins e outras aves de pequeno porte.",
"Com sua base mais resistente, são muito duráveis mesmo quando utilizados para periquitos, agapornis, calopsitas e outros psitacídeos pequenos."
],
"specs": [
[
"Marca",
"Kakatoo"
],
[
"Cor",
"Azul"
]
]
},
{
"id": "tetramin",
"nome": "Ração Tetramin para Peixes Tropicais Tetra",
"marca": "Tetra",
"cat": "racoes",
"pet": "peixe",
"vars": [
{
"r": "20 g",
"p": 18.9
},
{
"r": "52 g",
"p": 59.9
}
],
"rec": 1,
"fotos": [
"img/p/tetramin-1"
],
"desc": [
"A Ração Tetramin Flakes Tetra foi desenvolvida como alimento diário para todos os peixes tropicais, com uma mistura balanceada de ingredientes de alta qualidade e excelente palatabilidade.",
"Sua composição exclusiva auxilia no desenvolvimento saudável dos peixes e contribui para manter a água do aquário cristalina por mais tempo. Enriquecida com vitaminas, minerais, biotina, ácidos graxos e ômega 3, promove crescimento saudável, mais energia e fortalecimento do sistema imunológico."
],
"specs": [
[
"Marca",
"Tetra"
]
]
},
{
"id": "bettamin",
"nome": "Ração Bettamin Pellets para Bettas Tetra",
"marca": "Tetra",
"cat": "racoes",
"pet": "peixe",
"vars": [
{
"r": "4 g",
"p": 6.99
},
{
"r": "29 g",
"p": 43.9
}
],
"rec": 1,
"fotos": [
"img/p/bettamin-1"
],
"desc": [
"A ração Bettamin Pellets Tetra foi pensada para as necessidades dos peixes betta e desenvolvida em formato de bolinha, possuí uma composição equilibrada que promove a vitalidade do peixe e acentua a sua coloração.",
"Pode ser oferecida de 2 a 3 vezes ao dia de modo que todos os peixes se alimentem em até 5 minutos, caso sobre comida retire do aquário e jogue fora para que não altere os parâmetros do aquário."
],
"specs": [
[
"Marca",
"Tetra"
],
[
"Tipos de Peixe",
"Peixe Betta"
]
]
},
{
"id": "alcon-basic",
"nome": "Ração em Flocos para Peixes Basic Alcon",
"marca": "Alcon",
"cat": "racoes",
"pet": "peixe",
"vars": [
{
"r": "10 g",
"p": 19.9
},
{
"r": "20 g",
"p": 29.9
},
{
"r": "50 g",
"p": 65.9
}
],
"rec": 1,
"fotos": [
"img/p/alcon-basic-1"
],
"desc": [
"A Ração Peixes Basic Alcon é um alimento completo em flocos que abrange uma grande variedade de peixes ornamentais.",
"Composto por ingredientes altamente selecionados e naturais, garante uma alimentação balanceada e muito nutritiva."
],
"specs": [
[
"Marca",
"Alcon"
]
]
},
{
"id": "nutropica-coelho",
"nome": "Ração Nutrópica para Coelho Adulto Super Premium",
"marca": "Nutrópica",
"cat": "racoes",
"pet": "roedor",
"vars": [
{
"r": "500 g",
"p": 49.9
},
{
"r": "1,2 kg",
"p": 99.9
},
{
"r": "2,5 kg",
"p": 169.9
},
{
"r": "5 kg",
"p": 315.9
}
],
"rec": 1,
"fotos": [
"img/p/nutropica-coelho-1",
"img/p/nutropica-coelho-2"
],
"desc": [
"A Ração Nutrópica para Coelhos Adultos é um alimento extrusado completo, formulado cientificamente para atender às necessidades nutricionais de coelhos a partir dos 9 meses de idade. Produzida com matérias-primas naturais e não transgênicas, sua composição inclui alfafa, aveia, ervilha, linhaça e trigo, garantindo uma nutrição equilibrada e de alta qualidade.",
"Desenvolvida sob rigoroso controle de qualidade, essa ração Nutrópica para Coelhos não contém milho nem soja, proporcionando mais saúde e bem-estar ao seu coelho. Com mais de 30 ingredientes selecionados, oferece uma alimentação balanceada, favorecendo a vitalidade e o desenvolvimento saudável do animal."
],
"specs": [
[
"Marca",
"Nutrópica"
],
[
"Espécies",
"Coelho"
],
[
"Tipo de Ração",
"Super Premium"
],
[
"Indicação",
"Indicado para coelhos adultos"
],
[
"Característica",
"Ração extrusada"
]
]
},
{
"id": "megazoo-hamster",
"nome": "Ração Extrusada para Hamster e Gerbil Megazoo",
"marca": "Megazoo",
"cat": "racoes",
"pet": "roedor",
"vars": [
{
"r": "300 g",
"p": 24.9
},
{
"r": "900 g",
"p": 67.9
}
],
"rec": 1,
"fotos": [
"img/p/megazoo-hamster-1"
],
"desc": [
"A Ração Extrusada para Hamster e Gerbil Megazoo foi especialmente formulada para atender às necessidades nutricionais desses pequenos roedores granívoros. Sua composição balanceada inclui grãos, sementes e fontes de proteína animal, como insetos e crustáceos, refletindo a dieta natural de hamsters, gerbils e espécies semelhantes. Produzida com ingredientes de alta qualidade, é um alimento completo que proporciona vitalidade e bem-estar no dia a dia."
],
"specs": [
[
"Marca",
"Megazoo"
],
[
"Espécies",
"Hamsters, Roedores"
],
[
"Tipo de Ração",
"Super Premium"
],
[
"Indicação",
"Indicado para hamster, gerbil e pequenos roedores"
],
[
"Característica",
"Ração extrusada com sementes e cenoura desidratada"
],
[
"Transgênico",
"Com transgênico"
]
]
},
{
"id": "megazoo-chinchila",
"nome": "Ração Extrusada para Chinchila Megazoo",
"marca": "Megazoo",
"cat": "racoes",
"pet": "roedor",
"vars": [
{
"r": "500 g",
"p": 55.9
}
],
"rec": 1,
"fotos": [
"img/p/megazoo-chinchila-1"
],
"desc": [
"A Ração para Chinchila Megazoo é um alimento completo para chinchilas.",
"Os chinchilas são roedores herbívoros, com características mais específicas. A maior particularidade dessa espécie é uma alta tendência de problemas de obstrução intestinal por bolas de pêlo."
],
"specs": [
[
"Marca",
"Megazoo"
],
[
"Espécies",
"Chinchila"
],
[
"Tipo de Ração",
"Super Premium"
],
[
"Indicação",
"Indicado para Chinchila"
],
[
"Característica",
"Ração extrusada completa"
],
[
"Transgênico",
"Sem transgênico"
]
]
}
];
