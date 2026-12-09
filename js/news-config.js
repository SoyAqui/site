/**
 * КОНФИГУРАЦИЯ НОВОСТЕЙ ПРИХОДА
 *
 * Каждый объект — одна новость. Поля:
 *   id            — уникальный идентификатор (совпадает с именем файла новости без .html)
 *   title         — заголовок для карточки на главной
 *   previewText   — краткое описание (2–3 предложения)
 *   thumbnail     — путь к превью-изображению
 *   fullPageUrl   — путь к полной новости (если не задан, вычисляется как news/<id>.html)
 */

window.newsData = [
{ id: 'news-48',
title: 'Божественная Литургия в честь памяти святого преподобного Стилиана Пафлагонского!',
date: '2026-12-09',
thumbnail: 'assets/images/news/news_48/news-48-thumb.webp?&v=b0e496e1',
photos: [
'1.jpg',
'2.jpg',
'3.jpg',
'4.jpg',
'5.jpg',
'6.jpg',
'7.jpg',
'8.jpg'
]
},
{id: 'news-47',
title: 'Директор Воскресной школы нашего храма Маргарита Александровна Мамонова удостоена благодарности Губернатора Ульяновской области Алексея Юрьевича Русских',
date: '2026-12-08',
thumbnail: 'assets/images/news/news_47/news-47-thumb.webp?&v=5569be96',
photos: [
'1.jpg',
'2.jpg',
'3.jpg',
]
},
{id: 'news-46',
title: 'Молебен святому преподобному Стилиану Пафлагонскому',
date: '2026-12-08',
thumbnail: 'assets/images/news/news_46/news-46-thumb.webp?&v=ab7ec0ab',
photos: [
'1.jpg',
'2.jpg',
'3.jpg',
'4.jpg',
'5.jpg',
'6.jpg',
'7.jpg'
]
},

{ id: 'news-45',
title: 'Божественная Литургия в неделю 27 по Пятидесятнице',
date: '2026-12-07',
thumbnail: 'assets/images/news/news_45/news-45-thumb.webp?&v=b69d5ad0',
photos: [
'1.jpg',
'2.jpg',
'3.jpg',
'4.jpg',
'5.jpg',
'6.jpg',
'7.jpg',
'8.jpg',
'9.jpg',
]
},
{
id: 'news-44',
title: 'Благотоворительная акция "Спасибо, Мама"',
date: '2026-12-06',
thumbnail: 'assets/images/news/news_44/news-44-thumb.webp?&v=833235f2',
photos: [
'1.jpg',
'2.jpg',
'3.jpg',
'4.jpg',
'5.jpg'
]
},
{
id: 'news-43',
title: 'Божественная Литургия день празднования Введения (Входа) во храм Пресвятой Владычицы нашей Богородицы и Приснодевы Марии',
date: '2026-12-05',
thumbnail: 'assets/images/news/news_43/news-43-thumb.webp?&v=9a2aed0d',
photos: [
'1.jpg',
'2.jpg',
'3.jpg',
'4.jpg',
'5.jpg',
'6.jpg',
'7.jpg',
'8.jpg',
'9.jpg',
]
},
{
id: 'news-42',
title: 'Божественная Литургия в Неделю 26 по Пятидесятнице',
date: '2026-12-02',
thumbnail: 'assets/images/news/news_42/news-42-thumb.webp?&v=a82e1ceb',
photos: [
'1.jpg',
'2.jpg',
'3.jpg',
'4.jpg',
'5.jpg',
'6.jpg',
'7.jpg',
'8.jpg',
'9.jpg',
'10.jpg'
]
},
{
id: 'news-40',
title: 'В первый день Рождественского поста прошло собрание членов общества милосердия нашего храма с настоятелем иереем Романом Солодко.',
date: '2026-11-30',
thumbnail: 'assets/images/news/news_40/news-40-thumb.webp?&v=5d14f2fc',
photos: [
'1.jpg',
'2.jpg',
'3.jpg',
'4.jpg',
'5.jpg',
'6.jpg',
'7.jpg',
'8.jpg']
},
{
id: 'news-41',
title: 'Начало Рождественского поста',
date: '2026-11-30',
thumbnail: 'assets/images/news/news_41/news-41-thumb.webp?&v=8f21e208',
photos: [
'1.jpg',
'2.jpg',
'3.jpg',
'4.jpg',
'5.jpg',
'6.jpg',
'7.jpg',
'8.jpg',
'9.jpg',
'10.jpg'
]
},
{
id: 'news-39',
title: '27 и 28 ноября сёстры милосердия нашего Храма посетили детский стационар больницы имени Святого Апостола Андрея Первозванного!',
date: '2026-11-29',
thumbnail: 'assets/images/news/news_39/news-39-thumb.webp?&v=31b4c134',
photos: [
'1.jpg',
'2.jpg',
'3.jpg',
'4.jpg',
'5.jpg',
'6.jpg',
'7.jpg',
'8.jpg',
'9.jpg',
'10.jpg',
'11.jpg'  ]
},

{
id: 'news-38',
title: 'Божественная Литургия в Неделю 25 по Пятидесятнице',
date: '2026-11-22',
thumbnail: 'assets/images/news/news_38/news-38-thumb.webp?v=a5188eb4',
photos: [
'1.jpg',
'2.jpg',
'3.jpg',
'4.jpg',
'5.jpg',
'6.jpg',
'7.jpg',
'8.jpg',
'9.jpg',
'10.jpg'
  ]
},

    {
  id: 'news-37',
  title: 'Сегодня в воскресной школе нашего Храма прошли занятие для детей и их родителей!',
  date: '2026-11-16',
  thumbnail: 'assets/images/news/news_37/news-37-thumb.webp?v=dc1d4965',
  photos: [
    '1.jpg',
    '2.jpg',
    '3.jpg',
    '4.jpg',
    '5.jpg',
    '6.jpg',
    '7.jpg'      
  ]
},
  {
  id: 'news-36',
  title: 'Божественная Литургия в Неделю 23 по Пятидесятнице',
  date: '2026-11-11',
  thumbnail: 'assets/images/news/news_36/news-36-thumb.webp?v=27aede83',
  photos: [
    '1.jpg',
    '2.jpg',
    '3.jpg',
    '4.jpg',
    '5.jpg',
    '6.jpg',
    '7.jpg',
    '8.jpg',
    '9.jpg',
    '10.jpg'      
  ]
},
  {
  id: 'news-35',
  title: 'Всенощное бдение в канун праздника Казанской иконы Божией Матери',
  date: '2026-11-10',
  thumbnail: 'assets/images/news/news_35/news-35-thumb.webp?v=b238db44',
  photos: [
    '1.jpg',
    '2.jpg',
    '3.jpg',
    '4.jpg',
    '5.jpg',
    '6.jpg',
    '7.jpg',
    '8.jpg',
    '9.jpg',
    '10.jpg'      
  ]
},

  {
    id: 'news-34',
    title: 'Молебен преподобному Стилиану Пафлагонскому',
    date: '2026-11-09',
    thumbnail: 'assets/images/news/news_34/news-34-thumb.webp?v=3479b2c1',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg',
      '9.jpg'          
    ]
  },
    {
    id: 'news-33',
    title: 'Божественная Литургия в Неделю 22 по Пятидесятнице',
    date: '2026-11-06',
    thumbnail: 'assets/images/news/news_33/news-33-thumb.webp?v=23b8b12c',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg',
      '9.jpg',
      '10.jpg'      
    ]
  },
  {
    id: 'news-32',
    title: '~ Поздравляем о. Романа со священнической хиротонией! ~',
    date: '2026-11-03',
    thumbnail: 'assets/images/news/news_32/news-32-thumb.webp?v=437ca9c7',
    photos: [
      '1.jpg'  
    ]
  },

  {
    id: 'news-31',
    title: 'Состоялась поездка воспитанников воскресной школы нашего храма в с. Ундоры!',
    date: '2026-10-31',
    thumbnail: 'assets/images/news/news_31/news-31-thumb.webp?v=e9e6ab6f',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg',
      '9.jpg',
      '10.jpg'      
    ]
  },

     {
    id: 'news-30',
    title: 'Божественная Литургия в Неделю 21 по Пятидесятнице',
    date: '2026-10-28',
    thumbnail: 'assets/images/news/news_30/news-30-thumb.webp?v=b51877e6',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg',
      '9.jpg'           
    ]
  },


   {
    id: 'news-29',
    title: 'Занятия в старшей детской группе Воскресной школы провел отец Роман',
    date: '2026-10-25',
    thumbnail: 'assets/images/news/news_29/news-29-thumb.webp?v=498066f2',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg'           
    ]
  },

 {
    id: 'news-28',
    title: 'Отец Сергий и сёстры милосердия в гостях у маленьких пациентов больницы Андрея Первозванного',
    date: '2026-10-22',
    thumbnail: 'assets/images/news/news_28/news-28-thumb.webp?v=29d4961c',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg'    
    ]
  },
  
  {
    id: 'news-27',
    title: 'Божественная Литургия в Неделю 20 по Пятидесятнице',
    date: '2026-10-19',
    thumbnail: 'assets/images/news/news_27/news-27-thumb.webp?v=5f831941',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg',
      '9.jpg',
      '10.jpg'      
    ]
  },

    {
    id: 'news-26',
    title: 'Всенощное бдение и Божественная Литургия в день празднования Покрова Пресвятой Владычицы нашей Богородицы и Приснодевы Марии',
    date: '2026-10-16',
    thumbnail: 'assets/images/news/news_26/news-26-thumb.webp?v=80a67e47',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg',
      '9.jpg',
      '10.jpg',
      '11.jpg'
    ]
  },
  
{
    id: 'news-25',
    title: 'Посещение детского стационара больницы имени Святого Апостола Андрея Первозванного',
    date: '2026-10-13',
    thumbnail: 'assets/images/news/news_25/news-25-thumb.webp?v=89f39035',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg'

    ]
  },

{
    id: 'news-24',
    title: 'Всенощное бдение в канун недели 19-й по Пятидесятнице и Божественная Литургия в Храме Святого Апостола Андрея Первозванного!',
    date: '2026-10-10',
    thumbnail: 'assets/images/news/news_24/news-24-thumb.webp?v=6058068f',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg',
      '9.jpg'   
    ]
  },


{
    id: 'news-23',
    title: 'Духовенство третьего благочиния совершили молебен с акафистом перед ковчегом с частью Пояса Пресвятой Богородицы в Спасо-Вознесенском соборе',
    date: '2026-10-07',
    thumbnail: 'assets/images/news/news_23/news-23-thumb.webp?v=c62edbdd',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg'      
    ]
  },

{
    id: 'news-22',
    title: 'Посещение детского стационара больницы имени Святого Апостола Андрея Первозванного!',
    date: '2026-10-04',
    thumbnail: 'assets/images/news/news_22/news-22-thumb.webp?v=0b93f9ef',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg'
    ]
  },

{
    id: 'news-21',
    title: 'Всенощное бдение в канун дня празднования Всемирного Воздвижения Честного и Животворящего Креста Господня ',
    date: '2026-10-01',
    thumbnail: 'assets/images/news/news_21/news-21-thumb.webp?v=98e5f7c1',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg'
    ]
  },

{
    id: 'news-20',
    title: 'Посещение госпиталя',
    date: '2026-09-28',
    thumbnail: 'assets/images/news/news_20/news-20-thumb.webp?v=a96a0e90',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg'
    ]
  },


  {
    id: 'news-19',
    title: 'Божественная Литургия в день празднования Рождества Пресвятой Владычицы нашей Богородицы и Приснодевы Марии',
    date: '2026-09-25',
    thumbnail: 'assets/images/news/news_19/news-19-thumb.webp?v=e6e40d5c',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg',
      '9.jpg',
      '10.jpg'
    ]
  },
  {
    id: 'news-18',
    title: 'Всенощное бдение в канун дня празднования Рождества Пресвятой Владычицы нашей Богородицы и Приснодевы Марии',
    date: '2026-09-22',
    thumbnail: 'assets/images/news/news_18/news-18-thumb.webp?v=5936f694',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg',
      '9.jpg',
      '10.jpg'
    ]
  },
  {
    id: 'news-17',
    title: 'Неделя 16 по Пятидесятнице, пред Воздвижением',
    date: '2026-09-19',
    thumbnail: 'assets/images/news/news_17/news-17-thumb.webp?v=ab8a6308',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg',
      '9.jpg',
      '10.jpg'
    ]
  },
  {
    id: 'news-16',
    title: 'Посещение военного госпиталя',
    date: '2026-09-16',
    thumbnail: 'assets/images/news/news_16/news-16-thumb.webp?v=29e5cf31',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg'
    ]
  },
  {
    id: 'news-15',
    title: 'Память святой мученицы Наталии',
    date: '2026-09-13',
    thumbnail: 'assets/images/news/news_15/news-15-thumb.webp?v=e76b2f60',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg',
      '9.jpg'
    ]
  },
  {
    id: 'news-14',
    title: 'Мы встречали гостей из Саратова',
    date: '2026-09-10',
    thumbnail: 'assets/images/news/news_14/news-14-thumb.webp?v=ab0a182e',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg',
      '9.jpg',
      '10.jpg'
    ]
  },
  {
    id: 'news-13',
    title: 'Обращение Святейшего Патриарха Московского и всея Руси Кирилла ',
    date: '2026-09-07',
    thumbnail: 'assets/images/news/news_13/news-13-thumb.webp?v=4400df8b',
    photos: [
    ]
  },
  {
    id: 'news-12',
    title: 'Неделя 14 по Пятидесятнице. Божественная Литургия',
    date: '2026-09-04',
    thumbnail: 'assets/images/news/news_12/news-12-thumb.webp?v=19fc4ecd',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',      
    ]
  },
  {
    id: 'news-11',
    title: 'Подарки детям перед началом учебного года',
    date: '2026-09-01',
    thumbnail: 'assets/images/news/news_11/news-11-thumb.webp?v=ac33ced5',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',      
    ]
  },
  {
    id: 'news-10',
    title: 'Божественная литургия и молебен перед началом учебного года',
    date: '2026-08-29',
    thumbnail: 'assets/images/news/news_10/news-10-thumb.webp?v=638ab92a',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg'
    ]
  },
  {
    id: 'news-9',
    title: 'Литургия на праздник Успения Пресвятой Богородицы.',
    date: '2026-08-26',
    thumbnail: 'assets/images/news/news_9/news-9-thumb.webp?v=f59cf4bb',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg',
      '9.jpg',
      '10.jpg'
    ]
  },
  {
    id: 'news-8',
    title: 'Крестный ход с Плащаницей Пресвятой Богородицы.',
    date: '2026-08-23',
    thumbnail: 'assets/images/news/news_8/news-8-thumb.webp?v=be38eb77',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg',
      '9.jpg',
      '10.jpg'
    ]
  },
  {        
    id: 'news-7',
    title: 'Всенощное бдение на Праздник Успения Пресвятой Богородицы',
    date: '2026-08-20',
    thumbnail: 'assets/images/news/news_7/news-7-thumb.webp?v=577f8096',
    photos: [
      '3fiEJBciSc2db_5lZAdxBDg6bV9fGjy5CkjfZBLdEegd6jQWdsf56G6SDa_mZZaA_a_4izsP5H_pFYo97vBKUsVl.jpg',
      'ExciGz-oRb7wzH44rLQVJQjv_0bpCqDJm96olYD-TELJLwESw4vjugtpFpAyJHcEvr3SJ9ZtXeYjvOVAs10j4pld.jpg',
      '_jAiyZuoTRLd-jJxXLwPUB7Xp_mhQ6uTKbkS0p1ijZCNswbiU_ON9b4VUHngqlF8SOk0L0-6DB6gmQHro0qKUQyT.jpg',
      'cqMD1n1PHHRATTn81RdonOb8sBkCGZqj1AtK7s37uh4x30aZcaOeur5dz8IBLX9FrFYb4pq_nK-XkN-PxRY04nu1.jpg',
      'gsSajK3epbLLYGUO1FsWKc_5H_15pl4C5muk-mN-nOAvRMvfIKS1rNdN3e5oWDSxfLY9jOdF6KqTDwbZA9QqVzrb.jpg',
      'iQtaehkJSdNCtg4Ztg2qGcOTBN9bh_5G785uWxGzt-kEq9lLdRrqa6FUnzs8UnEiJAJefF1qJI1OGgbmpMDzFI76.jpg',
      'P-s1LJ28-6Uc1IesrfbQSeNJ-9S54SEr4evzRHlEHI3mMQ3zjcMI00oRsrQByfY7a3hk58i364ntk-z2pWhEKGWI.jpg',
      'rxqRTHv-7PWtKmlJibbUF0lvepF44Xewmg8feSADDLYJSZa0ooRLRpf10iUWtDFkcSgKPRiGkLCZXI7DdsWrzI2B.jpg',
      'TMkfhWy9NECQFgvqozgBQxL8kFA-WveYTRPK5Z-hIUpda_j8DUvYZFwSIjxSGm5fRl_Zrwt5vrDuWl-RbYA1cwt2.jpg',
      'xKwBzohfyXWLTngtJFunr6welpbnwvD1GNxaPBqk_NBb7ZYklWq4VpXJjsrgzQs_4j16UeABqFzWYDrOwEiE48OQ.jpg'
    ]
  },
  {
    id: 'news-6',
    title: 'Молебен в больнице Святого Апостола Андрея Первозванного',
    date: '2026-08-17',
    thumbnail: 'assets/images/news/news_6/news-6-thumb.webp?v=ca440d6b',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg',
      '9.jpg'      
    ]
  },
  {
    id: 'news-5',
    title: 'Паломническая поездка в г. Казань',
    date: '2026-08-14',
    thumbnail: 'assets/images/news/news_5/news-5-thumb.webp?v=c24ae74c',
    photos: [
          '1.jpg',
          '2.jpg',
          '3.jpg',
          '4.jpg',
          '5.jpg',
          '6.jpg',
          '7.jpg',
          '8.jpg'        
        ]
  },
  {
    id: 'news-4',
    title: 'Божественная литургия в храме Святого Апостола Андрея Первозванного!',
    date: '2026-08-11',
    thumbnail: 'assets/images/news/news_4/news-4-thumb.webp?v=eec8c330',
    photos: [
        '1.jpg',
        '2.jpg',
        '3.jpg',
        '4.jpg',
        '5.jpg',
        '6.jpg',
        '7.jpg',
        '8.jpg'        
      ]
  },
  {
    id: 'news-3',
    title: 'Молебен св. блаженной Матроне',
    date: '2026-08-08',
    thumbnail: 'assets/images/news/news_3/news-3-thumb.webp?v=dc9bf24b',
    photos: [
          '1.jpg',
          '2.jpg',
          '3.jpg',
          '4.jpg',
          '5.jpg',
          '6.jpg'
      ]  
  },
  {
    id: 'news-2',
    title: 'Крестный ход',
    date: '2026-08-05',
    thumbnail: 'assets/images/news/news_2/news-2-thumb.webp?v=69313770',
    photos: [
        '1.jpg',
        '2.jpg',
        '3.jpg',
        '4.jpg',
        '5.jpg',
        '6.jpg',
        '7.jpg'
      ]
  },
  {
    id: 'news-1',
    title: 'Божественная литургия в храме во имя святого пророка Илии г. Ульяновска',
    date: '2026-08-02',
    thumbnail: 'assets/images/news/news_1/news-1-thumb.webp?v=a20a52d1',
    photos: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg'
    ]
  },
  

  // === ВАША НОВАЯ НОВОСТЬ КОПИРУЕТСЯ СЮДА ВВЕРХ ===
];
