select public.adicionar_pergunta(
  'Qual florzinha a silva escolheria?',
  '[
    {"texto": "Rosa", "imagem": "https://cdn.pixabay.com/photo/2014/08/15/22/36/roses-419079_1280.jpg", "correta": false},
    {"texto": "Roxinhas", "imagem": "https://static8.depositphotos.com/1407258/1003/i/950/depositphotos_10039751-stock-photo-purple-flowers-texture-closeup.jpg", "correta": true},
    {"texto": "Lírios", "imagem": "https://cdn.pixabay.com/photo/2018/05/11/13/48/flowers-3390630_1280.jpg", "correta": false},
    {"texto": "Girassois", "imagem": "https://cdn.pixabay.com/video/2024/08/27/228423_tiny.jpg", "correta": false},
    {"texto": "Tulipas", "imagem": "https://blog.polipet.com.br/wp-content/uploads/2023/11/Tulipas-1.jpeg", "correta": false},
    {"texto": "Papoulas", "imagem": "https://tse2.mm.bing.net/th/id/OIP.oCNNpCWs1WrrkO_i2O-i-AHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", "correta": false}
  ]'::jsonb
);
select public.adicionar_pergunta(
  'O que as pessoas mais erram sobre aninha quando conhecem ela?',
  '[
    {"texto": "Acham que ela é fechada", "correta": false},
    {"texto": "Acham que ela é brava", "correta": true},
    {"texto": "Acham que ela é tranquila", "correta": false},
    {"texto": "Acham que ela é desligada", "correta": false},
    {"texto": "Acham que ela é animada", "correta": false},
  ]'::jsonb
);

select public.adicionar_pergunta(
  'Qual trident favorita de Anubius?',
  '[
    {"texto": "Canela", "imagem": "https://cdn.awsli.com.br/2500x2500/1030/1030675/produto/194076612/chiclete-tridente-canela-8stzmodiy5.jpg", "correta": false},
    {"texto": "Morango", "imagem": "https://tse1.mm.bing.net/th/id/OIP.GI30q0gseoFEicao6LuspAHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", "correta": false},
    {"texto": "Preto", "imagem": "https://cdn.awsli.com.br/2500x2500/1957/1957771/produto/213590866/_santa-cruz-doces--1--dgq54za9fb.png", "correta": false},
    {"texto": "Blueberry", "imagem": "https://down-br.img.susercontent.com/file/br-11134201-23020-wzo63m10s7mv1f", "correta": true},
    {"texto": "Rosinha", "imagem": "https://down-br.img.susercontent.com/file/br-11134207-7r98o-lsodowvsyhq350", "correta": false},
    {"texto": "Melancia", "imagem": "https://th.bing.com/th/id/OIP.XWO5coCyLHM3CsnpsYAxawHaHa?w=171&h=180&c=7&r=0&o=7&pid=1.7&rm=3", "correta": false}
  ]'::jsonb
);

select public.adicionar_pergunta(
  'Qual rall favorita de ama?',
  '[
    {"texto": "Preto", "imagem": "https://down-br.img.susercontent.com/file/br-11134207-81z1k-me5u89wkbrib1c", "correta": false},
    {"texto": "Menta", "imagem": "https://down-br.img.susercontent.com/file/br-11134207-820m8-mn5p5yfx375tb0", "correta": false},
    {"texto": "Mentol??", "imagem": "https://tse2.mm.bing.net/th/id/OIP.8BWqf_jAzJ2qhUtPPTBRrwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", "correta": false},
    {"texto": "Cereja", "imagem": "https://tse4.mm.bing.net/th/id/OIP.yT2fs34EFoSBBQgiX8Pw6QHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", "correta": false},
    {"texto": "Roxo", "imagem": "https://th.bing.com/th/id/R.f610e8daf4378fdc0209181baa668128?rik=ONvenbzonjg8Tg&riu=http%3a%2f%2fbrandsdist.weebly.com%2fuploads%2f3%2f9%2f4%2f0%2f39407877%2fs622855469811820034_p2_i1_w600.jpeg&ehk=3II8oi1HaWp7G1gIhSEDEMtqKSrdV0SvPxWu92JVC40%3d&risl=&pid=ImgRaw&r=0", "correta": true},
    {"texto": "Morango", "imagem": "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m6617pw9u9hh57", "correta": false}
  ]'::jsonb
);

select public.adicionar_pergunta(
  'Qual desenho favorito de ambos?',
  '[
    {"texto": "Avatar a lenda de aang", "correta": true},
    {"texto": "Ben 10", "correta": false},
    {"texto": "Liga da justiça", "correta": false},
    {"texto": "Gravity Falls", "correta": false},
    {"texto": "Como treinar seu dragão", "correta": false},
    {"texto": "Pepa pig", "correta": false}
  ]'::jsonb
);

select public.adicionar_pergunta(
  'Qual séria é a favorita de ana?',
  '[
    {"texto": "Shelorck Holmes",  "correta": true},
    {"texto": "The Umbrella Academy",  "correta": false},
    {"texto": "Prison Break", "correta": false},
    {"texto": "Alice in Borderland",  "correta": false},
    {"texto": "Bridgerton", "correta": false},
    {"texto": "Round 6", "correta": false}
  ]'::jsonb
);

select public.adicionar_pergunta(
  'Qual foi o último livro que amamos leu?',
  '[
    {"texto": "Vermelho, Branco e Sangue Azul", "correta": false},
    {"texto": "Noites Brancas", "correta": false},
    {"texto": "Principe Cruel", "correta": false},
    {"texto": "Assim que Acaba", "correta": false},
    {"texto": "Crime e Castigo", "correta": false}
    {"texto": "Orgulho e preconceito", "correta": true},
  ]'::jsonb
);

select public.adicionar_pergunta(
  'Quantos a ana faz hoje?',
  '[
    {"texto": "16",  "correta": true},
    {"texto": "15",  "correta": false},
    {"texto": "17",  "correta": false},
    {"texto": "19",  "correta": false},
    {"texto": "234",  "correta": false},
    {"texto": "4",  "correta": false}
  ]'::jsonb
);


select public.adicionar_pergunta(
  'Qual energético a ana clara escolheria?',
  '[
    {"texto": "0 original", "imagem": "https://tse2.mm.bing.net/th/id/OIP.kfmRQAw1uTW-aFYUk0bJcwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", "correta": false},
    {"texto": "original", "imagem": "https://th.bing.com/th/id/R.e9b4535367dd78cb341bc6dba915b98f?rik=LRplHBU65VbyBg&pid=ImgRaw&r=0", "correta": false},
    {"texto": "Rosa", "imagem": "https://tse4.mm.bing.net/th/id/OIP.iX3q6Sq9oUhn0EdQ-X-FvgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", "correta": false},
    {"texto": "academia", "imagem": "https://tse3.mm.bing.net/th/id/OIP.7S6HDOQ36Esgu_3ZQnIJXwAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", "correta": false},
    {"texto": "mango loco", "imagem": "https://tse1.mm.bing.net/th/id/OIP.r-kHr33YSEgJZRaulEMt8gHaLR?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", "correta": false},
    {"texto": "tutifruti", "imagem": "https://web-assests.monsterenergy.com/mnst/3f67ce71-791c-44dc-b157-f95b43d6a424.webp", "correta": true}
  ]'::jsonb
);

select public.adicionar_pergunta(
  'Qual a música favorita da ambar ?',
  '[
    {"texto": "Friends", "correta": true},
    {"texto": "Church", "correta": false},
    {"texto": "Into it", "correta": false},
    {"texto": "Meddle About","correta": false},
    {"texto": "Slow Down","correta": false},
    {"texto": "Die For Me", "correta": false}
  ]'::jsonb
);
