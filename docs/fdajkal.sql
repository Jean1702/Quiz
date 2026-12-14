select public.adicionar_pergunta(
  'Qual é a cor favorita da Aninha?',
  '[
    {"texto": "Roxo", "imagem": "https://th.bing.com/th/id/OIP.9u-s2-X3gawTMve0Vy80TQHaM9?w=132&h=180&c=7&r=0&o=7&pid=1.7&rm=3", "correta": true},
    {"texto": "Azul", "imagem": "https://cdn.pixabay.com/photo/2014/06/16/23/40/purple-370132_960_720.png", "correta": false},
    {"texto": "Vermelho", "imagem": "https://tse1.mm.bing.net/th/id/OIP.WgsQ-WEHqQAb8RFqqooBmQHaEP?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", "correta": false},
    {"texto": "Vede", "imagem": "https://img.freepik.com/fotos-premium/tela-verde-com-fundo-verde_873925-13107.jpg", "correta": false},
    {"texto": "Amarelo", "imagem": "https://th.bing.com/th/id/OIP.9e_QVBGQMq3gjLBZG0f_GgHaEK?w=295&h=180&c=7&r=0&o=7&pid=1.7&rm=3", "correta": false},
    {"texto": "Magenta", "imagem": "https://tse2.mm.bing.net/th/id/OIP.o4CmLL4ni1mgUHE5c6-EZwHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", "correta": false},
  ]'::jsonb
);

select public.adicionar_pergunta(
  'O que a Anaconda prefere?',
  '[
    {"texto": "Resenha", "imagem": "https://images.unsplash.com/photo-1485872299829-c673f5194813?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "correta": false},
    {"texto": "Cineminha", "imagem": "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "correta": false},
    {"texto": "Joguinhos", "imagem": "https://images.unsplash.com/photo-1746635732312-0083b7f9423f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "correta": true},
    {"texto": "Trabalhar", "imagem": "https://images.unsplash.com/photo-1773332598414-44a45e364d85?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "correta": false},
  ]'::jsonb
);
select public.adicionar_pergunta(
  'Qual artista/banda favorita do Anal Claro?',
  '[
    {"texto": "Anitta", "imagem": "https://cdn.estadaomatogrosso.com.br/storage/webdisco/2020/06/16/1200x900/b0aa2c3f960479cfc493156d7c5df73f.jpg", "correta": false},
    {"texto": "Lana del Rey", "imagem": "https://www.elplural.com/uploads/s1/51/56/31/1/lanadelrey-071226-1-3_15_1200x675.jpeg", "correta": false},
    {"texto": "Chase Atlantic", "imagem": https://www.nme.com/wp-content/uploads/2021/01/Chase-Atlantic.jpg", "correta": true},
    {"texto": "Artic Monkeys", "imagem": "https://i.etsystatic.com/40015422/r/il/df1c86/4578482846/il_fullxfull.4578482846_o9yg.jpg", "correta": false},
    {"texto": "Isabel la Rosa", "imagem": "https://celebmafia.com/wp-content/uploads/2024/12/isabel-larosa-wows-at-2024-iheartradio-hot-99.5-s-jingle-ball-dc-12.17.2024-1.jpg", "correta": false},
    {"texto": "Mamonas", "imagem": "https://s2.glbimg.com/-d9c5G817BhwAgO57OgMinXFN3E=/1200x/smart/filters:cover():strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2018/N/W/YWabCISgCqO7o8lqsEMQ/mamonas-assassinas-640x480.jpg", "correta": false},
  ]'::jsonb
);
select public.adicionar_pergunta(
  'Qual animal a Anão Clarão mais tem medo?',
  '[
    {"texto": "Urubu", "imagem": "https://s3.amazonaws.com/media.wikiaves.com.br/images/3291/1923156_b7fe7934e17e638d9fc3b2fa7c870fef.jpg", "correta": false},
    {"texto": "Aranhas (dev tem aracnofobia)", "imagem": "https://img.freepik.com/vetores-premium/caracteres-de-desenho-animado-de-aranha-bonitos-ilustracao-vetorial-design-plano_20412-4899.jpg?w=2000", "correta": true},
    {"texto": "Cachorros", "imagem": "https://www.adoropets.com.br/wp-content/uploads/2019/11/chihuahua-bravo.jpg", "correta": false},
    {"texto": "Baratas", "imagem": "https://mundodaspragas.com.br/medias/Quais-sao-os-tipos-mais-comuns-de-baratas.png", "correta": false},
    {"texto": "Formigas", "imagem": "https://meusanimais.com.br/wp-content/uploads/2021/06/rosto-zoom-formiga.jpg?auto=webp&quality=45&width=1920&crop=16:9,smart,safe", "correta": false},
    {"texto": "Rato", "imagem": "https://img.freepik.com/fotos-premium/rato_891336-18954.jpg", "correta": false},
  ]'::jsonb
);

select public.adicionar_pergunta(
  'Qual alimento a ana (ao contrário) prefere?',
  '[
    {"texto": "Salgado", "imagem": "https://images.pexels.com/photos/36977833/pexels-photo-36977833.jpeg", "correta": false},
    {"texto": "Doce", "imagem": "https://images.pexels.com/photos/40561652/pexels-photo-40561652.jpeg", "correta": false},
    {"texto": "Agridoce", "imagem": "https://s.dicio.com.br/agridoce.png", "correta": false},
    {"texto": "Salgado e Doce", "imagem": "https://images.pexels.com/photos/33038475/pexels-photo-33038475.jpeg", "correta": true},
    {"texto": "Salgado e Agridoce", "imagem": "https://tse3.mm.bing.net/th/id/OIP.sl_FdgoBWV15HosxG88vowHaEL?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", "correta": false},
  ]'::jsonb
);
select public.adicionar_pergunta(
  'Qual sorvete favorito da aralc ana?',
  '[
    {"texto": "Morango", "imagem": "https://i.pinimg.com/originals/b8/50/c3/b850c3ee8452dab333f950f986621878.jpg", "correta": false},
    {"texto": "Uva", "imagem": "https://receitadaboa.com.br/wp-content/uploads/2024/09/sorvete-de-uva-freepik.jpg", "correta": false},
    {"texto": "Passas ao Rum 🤮", "imagem": "https://i.pinimg.com/originals/b8/98/b7/b898b7554acd677ac059722b7e952d8f.jpg", "correta": True},
    {"texto": "Baunilha", "imagem": "https://www.guiadasemana.com.br/contentFiles/image/2021/12/FEA/68023_shutterstock-1406131577.jpg", "correta": false},
    {"texto": "Chocolate", "imagem": "https://s2-receitas.glbimg.com/oGDsMrR7Mu3PhWrAJgClQUYxy0Q=/1200x/smart/filters:cover():strip_icc()/i.s3.glbimg.com/v1/AUTH_e84042ef78cb4708aeebdf1c68c6cbd6/internal_photos/bs/2019/V/w/ESsbzoTuG3kA0Wo2VKlQ/shutterstock-1010248351.jpg", "correta": false},
    {"texto": "Abacaxi", "imagem": "https://imgs.mestredofogao.com.br/i/rs:fill:3840/q:50/plain/recipes/52/dish_52313_1.png@webp", "correta": false},
  ]'::jsonb
);

select public.adicionar_pergunta(
  'Qual animal a anaconda prefere?',
  '[
    {"texto": "Urso Branco", "imagem": "https://thumbs.dreamstime.com/b/foto-do-urso-polar-branco-bonito-64955268.jpg", "correta": false},
    {"texto": "Gato", "imagem": "https://images.pexels.com/photos/96938/pexels-photo-96938.jpeg?cs=srgb&dl=pexels-francesco-ungaro-96938.jpg&fm=jpg", "correta": false},
    {"texto": "Águia Careca", "imagem": "https://media.istockphoto.com/id/1267828809/pt/foto/bald-eagle-haliaeetus-leucocephalus-portrait-of-brown-bird-of-prey-with-white-head-and-yellow.jpg?s=170667a&w=0&k=20&c=CFv9QYx7MWjZsyh7iD-p6Bn9V4ahExWxf9JXOrMy3II=", "correta": false},
    {"texto": "Cachorro", "imagem": "https://i.pinimg.com/474x/92/d9/d9/92d9d9d4b9bc81dc5aa5f908b4f99628.jpg?nii=t", "correta": true},
  ]'::jsonb
);
select public.adicionar_pergunta(
  'AnA prefe?',
  '[
    {"texto": "Pizza", "imagem": "https://images.pexels.com/photos/34718116/pexels-photo-34718116.jpeg", "correta": false},
    {"texto": "Hambuguer", "imagem": "https://images.pexels.com/photos/20525683/pexels-photo-20525683.jpeg", "correta": false},
    {"texto": "Chocolate", "imagem": "https://images.pexels.com/photos/6167328/pexels-photo-6167328.jpeg", "correta": true},
    {"texto": "Churrasco", "imagem": "https://images.pexels.com/photos/40646906/pexels-photo-40646906.jpeg", "correta": false},
   
  ]'::jsonb
);
select public.adicionar_pergunta(
  'A 1141 prefere qual tipo de acessório?',
  '[
    {"texto": "prateado", "imagem": "https://i.pinimg.com/originals/79/98/09/7998095fdc29f8c55f90e785d38cdf64.jpg", "correta": true},
    {"texto": "preto", "imagem": "https://tse4.mm.bing.net/th/id/OIP.Dqnz4sbAI_m0qPPjOlLT4AHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", "correta": false},
    {"texto": "dourado", "imagem": "https://cdn.shopify.com/s/files/1/0045/3699/1778/files/acessorios_dourados_6_480x480.webp?v=1709403273", "correta": false},
    {"texto": "vermelho", "imagem": "https://tse2.mm.bing.net/th/id/OIP.jZEsVCMy1xLqmMVwYdK8tgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", "correta": false},
    {"texto": "azul", "imagem": "https://http2.mlstatic.com/D_NQ_NP_752990-MLB71208325787_082023-O.webp", "correta": false},
  ]'::jsonb
);
select public.adicionar_pergunta(
  'Quanto de katchup a 08 usa?',
  '[
    {"texto": "nada", "imagem": "https://www.jornaldafranca.com.br/wp-content/uploads/2021/08/batata-frita.jpg", "correta": false},
    {"texto": "muito", "imagem": "https://img.freepik.com/fotos-premium/um-prato-de-batatas-fritas-com-ketchup_916107-7307.jpg", "correta": true},

  ]'::jsonb
);

select public.adicionar_pergunta(
  'Como Gonçalves dorme?',
  '[
    {"texto": "de Barriga pra cima", "imagem": "https://tse2.mm.bing.net/th/id/OIP.4adLWQzkobG6jcY26PzqMQHaD5?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", "correta": false},
    {"texto": "de Barriga pra baixo", "imagem": "https://images.rfm.pt/mulher-a-dormir-de-barriga-para-baixo15114199_destaque_2col.jpg", "correta": false},
    {"texto": "de ladinho", "imagem": "https://blog.kinghouse.com.br/wp-content/uploads/2024/05/Designed-by-Freepik-linda-mulher-dormindo-DE-LADO_23-2148832931.jpg", "correta": true},
    {"texto": "Em pé", "imagem": "https://tse1.explicit.bing.net/th/id/OIP.0wP1jA6Gwbpe6YbATr5yPQAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", "correta": false},
    {"texto": "Sentada", "imagem": "https://img.freepik.com/fotos-premium/aluno-dormindo-sentado-em-sua-mesa_13339-278540.jpg", "correta": false},
    {"texto": "Bananeira", "imagem": "https://th.bing.com/th/id/R.eaa05199ba34b50f3712e4d2d48e5577?rik=8BzxuhVTsDx7nw&pid=ImgRaw&r=0", "correta": false},
  ]'::jsonb
);

select public.adicionar_pergunta(
  'Como a oito gosta das unhas?',
  '[
    {"texto": "Compridas", "correta": true},
    {"texto": "Curtas", "correta": false},
  ]'::jsonb
);
select public.adicionar_pergunta(
  'Qual idioma a Ana prefere?',
  '[
    {"texto": "Alemão", "imagem": "https://i.pinimg.com/736x/68/17/8d/68178d594499e85b8f0530449f1e053a.jpg", "correta": true},
    {"texto": "PortuguêS", "imagem": "https://www.infoescola.com/wp-content/uploads/2011/02/bandeira-do-brasil.gif", "correta": false},
    {"texto": "Japonês", "imagem": "https://cdn.pixabay.com/video/2022/09/24/132349-753435434_large.jpg", "correta": false},
    {"texto": "Italiano", "imagem": "https://images.pexels.com/photos/33739152/pexels-photo-33739152.jpeg", "correta": false},
    {"texto": "Inglês", "imagem": "https://plus.unsplash.com/premium_photo-1674591172747-2c1d461d7b68?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "correta": false},
    {"texto": "Russo", "imagem": "https://plus.unsplash.com/premium_photo-1675865395368-538e9b779847?q=80&w=725&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "correta": false},
  ]'::jsonb
);
select public.adicionar_pergunta(
  'Qual aplicativo a Anus usa mais?',
  '[
    {"texto": "tik tok", "imagem": "https://images.unsplash.com/photo-1762340275963-04400d52c393?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "correta": false},
    {"texto": "instagram", "imagem": "https://images.pexels.com/photos/5426401/pexels-photo-5426401.jpeg", "correta": false},
    {"texto": "whatsapp", "imagem": "https://images.unsplash.com/photo-1633354931133-27ac1ee5d853?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "correta": true},
    {"texto": "youtube", "imagem": "https://images.unsplash.com/photo-1762340274205-06b6e0147640?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "correta": false},
  ]'::jsonb
);

select public.adicionar_pergunta(
  'Qual atual filme favorito da ana?',
  '[
    {"texto": "Mensagens para isabela", "correta": false},
    {"texto": "As Vantagens de ser invisível", "correta": false},
    {"texto": "Projeto X", "correta": false},
    {"texto": "Dracula", "correta": false},
    {"texto": "Através da minha Janela", "correta": false},
    {"texto": "Barbie", "correta": false},
  ]'::jsonb
);
select public.adicionar_pergunta(
  '?',
  '[
    {"texto": "", "imagem": "", "correta": false},
    {"texto": "", "imagem": "", "correta": false},
    {"texto": "", "imagem": "", "correta": false},
    {"texto": "", "imagem": "", "correta": false},
    {"texto": "", "imagem": "", "correta": false},
    {"texto": "", "imagem": "", "correta": false},
  ]'::jsonb
);
select public.adicionar_pergunta(
  '?',
  '[
    {"texto": "", "imagem": "", "correta": false},
    {"texto": "", "imagem": "", "correta": false},
    {"texto": "", "imagem": "", "correta": false},
    {"texto": "", "imagem": "", "correta": false},
    {"texto": "", "imagem": "", "correta": false},
    {"texto": "", "imagem": "", "correta": false},
  ]'::jsonb
);
select public.adicionar_pergunta(
  '?',
  '[
    {"texto": "", "imagem": "", "correta": false},
    {"texto": "", "imagem": "", "correta": false},
    {"texto": "", "imagem": "", "correta": false},
    {"texto": "", "imagem": "", "correta": false},
    {"texto": "", "imagem": "", "correta": false},
    {"texto": "", "imagem": "", "correta": false},
  ]'::jsonb
);
select public.adicionar_pergunta(
  '?',
  '[
    {"texto": "", "imagem": "", "correta": false},
    {"texto": "", "imagem": "", "correta": false},
    {"texto": "", "imagem": "", "correta": false},
    {"texto": "", "imagem": "", "correta": false},
    {"texto": "", "imagem": "", "correta": false},
    {"texto": "", "imagem": "", "correta": false},
  ]'::jsonb
);
select public.adicionar_pergunta(
  'Qual desses lugares combina mais comigo?',
  '[
    {"texto": "Cafeteria", "imagem": "https://picsum.photos/seed/cafe1/300/200", "correta": true},
    {"texto": "Cinema", "imagem": "https://picsum.photos/seed/cine1/300/200", "correta": false},
    {"imagem": "https://picsum.photos/seed/parque1/300/200", "correta": false}
  ]'::jsonb
);