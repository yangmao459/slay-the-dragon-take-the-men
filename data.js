const DATA = {
  "traits": {
    "武力": {
      "emoji": "⚔️",
      "opposite": "智力"
    },
    "智力": {
      "emoji": "🧠",
      "opposite": "武力"
    },
    "仁爱": {
      "emoji": "💖",
      "opposite": "果决"
    },
    "果决": {
      "emoji": "🪓",
      "opposite": "仁爱"
    },
    "守序": {
      "emoji": "📜",
      "opposite": "自由"
    },
    "自由": {
      "emoji": "🕊️",
      "opposite": "守序"
    },
    "谨慎": {
      "emoji": "🛡️",
      "opposite": "冒险"
    },
    "冒险": {
      "emoji": "🎲",
      "opposite": "谨慎"
    }
  },
  "pairs": [
    [
      "武力",
      "智力"
    ],
    [
      "仁爱",
      "果决"
    ],
    [
      "守序",
      "自由"
    ],
    [
      "谨慎",
      "冒险"
    ]
  ],
  "places": [
    {
      "id": "trade",
      "stage": 1,
      "name": "边境贸易镇",
      "emoji": "🏘️",
      "subtitle": "热闹、混乱、商队扎堆的边境补给点。",
      "description": "如果你想先从人情、交易和市井麻烦里热热身，这里很适合。",
      "men": [
        1,
        2,
        3,
        4
      ],
      "questions": [
        {
          "id": "trade-1",
          "title": "城门口堵车",
          "prompt": "商队、难民和牲口全堵在城门外，哨兵正在按顺序放人。有人提出给你这个“王国第一勇者”插个队。",
          "options": [
            {
              "key": "A",
              "text": "按哨兵的顺序排队，顺便帮忙把堵路的车推开。",
              "effects": [
                {
                  "trait": "守序",
                  "value": 8
                },
                {
                  "trait": "仁爱",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "亮出勇者身份，让人群先给你开条路。",
              "effects": [
                {
                  "trait": "果决",
                  "value": 4
                },
                {
                  "trait": "自由",
                  "value": 8
                }
              ]
            },
            {
              "key": "C",
              "text": "先观察哪条队伍动得最快，再找最省时间的入口。",
              "effects": [
                {
                  "trait": "谨慎",
                  "value": 4
                },
                {
                  "trait": "智力",
                  "value": 8
                }
              ]
            },
            {
              "key": "D",
              "text": "干脆爬上城墙翻进去，反正门就在那边。",
              "effects": [
                {
                  "trait": "冒险",
                  "value": 4
                },
                {
                  "trait": "自由",
                  "value": 8
                }
              ]
            }
          ]
        },
        {
          "id": "trade-2",
          "title": "被扣下的箱子",
          "prompt": "哨兵拦下一只没有申报的箱子，商人坚持里面只是“会轻微呼吸的普通货物”。箱子突然动了一下。",
          "options": [
            {
              "key": "A",
              "text": "让所有人退开，找工具从远处把箱子一点点撬开。",
              "effects": [
                {
                  "trait": "谨慎",
                  "value": 8
                },
                {
                  "trait": "智力",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "直接一脚踹开箱盖，看里面到底是什么。",
              "effects": [
                {
                  "trait": "武力",
                  "value": 8
                },
                {
                  "trait": "冒险",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "先问商人货单、路线和重量，看看他哪句话对不上。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "把箱子搬到空地，说要是真有东西冲出来你负责按住。",
              "effects": [
                {
                  "trait": "武力",
                  "value": 4
                },
                {
                  "trait": "果决",
                  "value": 8
                }
              ]
            }
          ]
        },
        {
          "id": "trade-3",
          "title": "酒馆里的旧账",
          "prompt": "雇佣兵正在和以前的雇主吵尾款。对方人多势众，雇佣兵问你愿不愿意替他“讲讲道理”。",
          "options": [
            {
              "key": "A",
              "text": "坐下来把合同和账单全摊开，先算清楚谁欠谁。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 8
                },
                {
                  "trait": "守序",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "告诉雇主现在把钱结了，不然你亲自替雇佣兵收。",
              "effects": [
                {
                  "trait": "果决",
                  "value": 8
                },
                {
                  "trait": "武力",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "劝双方各退一步，少拿一点总比继续打强。",
              "effects": [
                {
                  "trait": "仁爱",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "问雇佣兵要不要干脆把桌子掀了，你帮他挡人。",
              "effects": [
                {
                  "trait": "武力",
                  "value": 8
                },
                {
                  "trait": "冒险",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "trade-4",
          "title": "集市上的假龙牙",
          "prompt": "有人在卖“恶龙掉下来的牙”，价格贵得离谱。你看了一眼，觉得那东西像猪骨头。",
          "options": [
            {
              "key": "A",
              "text": "当场指出骨头来源，让摊主把招牌摘了。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 8
                },
                {
                  "trait": "守序",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "买一根回去，反正当纪念品也挺好笑。",
              "effects": [
                {
                  "trait": "自由",
                  "value": 8
                },
                {
                  "trait": "冒险",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "悄悄问旁边人有没有上当，免得老人小孩被骗。",
              "effects": [
                {
                  "trait": "仁爱",
                  "value": 4
                },
                {
                  "trait": "谨慎",
                  "value": 8
                }
              ]
            },
            {
              "key": "D",
              "text": "拿牙往石头上一砸，看看是不是龙牙不就知道了。",
              "effects": [
                {
                  "trait": "武力",
                  "value": 8
                },
                {
                  "trait": "果决",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "trade-5",
          "title": "不能问来源的地图",
          "prompt": "商人拿出一张据说能避开龙族巡逻的地图，但明确告诉你：“别问从哪来的，问了我也会撒谎。”",
          "options": [
            {
              "key": "A",
              "text": "买，但先拿别的地图交叉比对路线。",
              "effects": [
                {
                  "trait": "谨慎",
                  "value": 8
                },
                {
                  "trait": "智力",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "不问来源，直接付钱，能用就行。",
              "effects": [
                {
                  "trait": "自由",
                  "value": 8
                },
                {
                  "trait": "果决",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "拒绝来路不明的东西，按官方路线走。",
              "effects": [
                {
                  "trait": "守序",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "压价压到他心疼，再让他额外送一条情报。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "trade-6",
          "title": "离家出走",
          "prompt": "小少爷躲进你的马车，说家里逼他回去参加一场无聊透顶的订婚宴。他请求你假装没看见他。",
          "options": [
            {
              "key": "A",
              "text": "让他躲着，顺便给他准备点吃的和换洗衣服。",
              "effects": [
                {
                  "trait": "仁爱",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "把他送回家，但先替他把订婚宴推掉。",
              "effects": [
                {
                  "trait": "守序",
                  "value": 8
                },
                {
                  "trait": "仁爱",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "告诉他想逃可以，但得自己想办法别拖累你。",
              "effects": [
                {
                  "trait": "果决",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "带上他，反正屠龙路上多一个人也挺有意思。",
              "effects": [
                {
                  "trait": "冒险",
                  "value": 8
                },
                {
                  "trait": "仁爱",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "trade-7",
          "title": "城外怪兽",
          "prompt": "一头被货车惊动的大型魔兽冲进集市。人很多，路很窄，大家都在乱跑。",
          "options": [
            {
              "key": "A",
              "text": "正面拦住怪兽，让其他人赶紧撤。",
              "effects": [
                {
                  "trait": "武力",
                  "value": 12
                },
                {
                  "trait": "仁爱",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "观察它为什么发狂，想办法把它引回城外。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 12
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "先封住最危险的街口，再逐段疏散人群。",
              "effects": [
                {
                  "trait": "果决",
                  "value": 4
                },
                {
                  "trait": "守序",
                  "value": 12
                }
              ]
            },
            {
              "key": "D",
              "text": "跳上货车把它往空地带，边跑边想办法。",
              "effects": [
                {
                  "trait": "冒险",
                  "value": 12
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "rainforest",
      "stage": 1,
      "name": "翡翠雨林",
      "emoji": "🌿",
      "subtitle": "危险捷径，遗迹、怪花和潮湿空气都很有存在感。",
      "description": "这边更野、更奇幻，也更像会把人搞湿搞脏的地方。",
      "men": [
        5,
        6,
        7,
        8
      ],
      "questions": [
        {
          "id": "rainforest-1",
          "title": "会模仿人声的花",
          "prompt": "路边一朵巨大的花突然用王后的声音喊：“勇者，过来一下。”",
          "options": [
            {
              "key": "A",
              "text": "离远一点观察，看它还会模仿谁。",
              "effects": [
                {
                  "trait": "谨慎",
                  "value": 8
                },
                {
                  "trait": "智力",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "过去摸一下，看看它到底会不会咬人。",
              "effects": [
                {
                  "trait": "冒险",
                  "value": 8
                },
                {
                  "trait": "武力",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "先拿树枝戳，真扑过来就直接砍。",
              "effects": [
                {
                  "trait": "武力",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "学王后的声音回它一句，看看它会不会接着学。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "rainforest-2",
          "title": "三条路",
          "prompt": "巫师告诉你三条路分别是“危险”“很危险”和“我不建议”。他拒绝进一步解释。",
          "options": [
            {
              "key": "A",
              "text": "让巫师把三条路的风险逐条讲清楚再选。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "选“危险”的，至少听起来最正常。",
              "effects": [
                {
                  "trait": "谨慎",
                  "value": 8
                },
                {
                  "trait": "守序",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "选“我不建议”的，通常最有意思。",
              "effects": [
                {
                  "trait": "冒险",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "不走路，自己劈一条近路出来。",
              "effects": [
                {
                  "trait": "武力",
                  "value": 8
                },
                {
                  "trait": "果决",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "rainforest-3",
          "title": "独家报道",
          "prompt": "记者想跟着你采访屠龙全过程，并保证“除非特别精彩，否则不会写你摔跤的部分”。",
          "options": [
            {
              "key": "A",
              "text": "同意，但哪些能写、哪些不能写先说清楚。",
              "effects": [
                {
                  "trait": "守序",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "随便写，只要别挡你打架。",
              "effects": [
                {
                  "trait": "自由",
                  "value": 8
                },
                {
                  "trait": "果决",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "要求他把采访费分你一半。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "让他跟紧点，真出事你会顺手救他。",
              "effects": [
                {
                  "trait": "仁爱",
                  "value": 8
                },
                {
                  "trait": "冒险",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "rainforest-4",
          "title": "一窝幼兽",
          "prompt": "你们发现一只受伤的母兽和几只幼崽，正好挡住唯一干燥的路。",
          "options": [
            {
              "key": "A",
              "text": "绕路，哪怕多走半天也别惊动它们。",
              "effects": [
                {
                  "trait": "仁爱",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "慢慢把母兽和幼崽引到路边。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 8
                },
                {
                  "trait": "仁爱",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "直接赶开，时间比这些野兽重要。",
              "effects": [
                {
                  "trait": "果决",
                  "value": 8
                },
                {
                  "trait": "武力",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "抱一只幼崽试试，看看母兽会不会跟着走。",
              "effects": [
                {
                  "trait": "冒险",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "rainforest-5",
          "title": "禁火区",
          "prompt": "精灵非常想在一片写着“严禁明火”的古代遗迹里放烟花，并表示“我会控制大小”。",
          "options": [
            {
              "key": "A",
              "text": "不行，禁火就是禁火。",
              "effects": [
                {
                  "trait": "守序",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "让他放一个最小的，你站旁边盯着。",
              "effects": [
                {
                  "trait": "冒险",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "干脆出去找片空地放个大的。",
              "effects": [
                {
                  "trait": "仁爱",
                  "value": 4
                },
                {
                  "trait": "自由",
                  "value": 8
                }
              ]
            },
            {
              "key": "D",
              "text": "研究遗迹材料，确认烧不起来再让他玩。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "rainforest-6",
          "title": "猎人的陷阱",
          "prompt": "狼人踩中了专门抓魔物的铁夹，嘴上说不用你管，但血已经流了一地。",
          "options": [
            {
              "key": "A",
              "text": "立刻掰开铁夹，把他背去处理伤口。",
              "effects": [
                {
                  "trait": "仁爱",
                  "value": 8
                },
                {
                  "trait": "武力",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "先检查陷阱有没有第二层机关，再动手。",
              "effects": [
                {
                  "trait": "谨慎",
                  "value": 8
                },
                {
                  "trait": "智力",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "他说不用管就先问一句还能不能走，能走就继续。",
              "effects": [
                {
                  "trait": "果决",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "把附近猎人的陷阱全砸了，免得再夹到别人。",
              "effects": [
                {
                  "trait": "武力",
                  "value": 8
                },
                {
                  "trait": "仁爱",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "rainforest-7",
          "title": "雨林洪水",
          "prompt": "暴雨让河水突然上涨，你们要在水淹过来前通过一座快散架的吊桥。",
          "options": [
            {
              "key": "A",
              "text": "立刻冲桥，水再涨就真过不去了。",
              "effects": [
                {
                  "trait": "冒险",
                  "value": 12
                },
                {
                  "trait": "果决",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "找高地等水势变缓，再想办法绕。",
              "effects": [
                {
                  "trait": "谨慎",
                  "value": 12
                },
                {
                  "trait": "智力",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "用绳索加固吊桥，一次一个人过。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 12
                },
                {
                  "trait": "守序",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "直接扛着最重的东西涉水过去。",
              "effects": [
                {
                  "trait": "武力",
                  "value": 12
                },
                {
                  "trait": "仁爱",
                  "value": 4
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "mine",
      "stage": 2,
      "name": "银矿城",
      "emoji": "⛏️",
      "subtitle": "老工业矿城，巷子多，灰尘也多。",
      "description": "比起传说与礼仪，这里更接近平民、矿井和真正的生活麻烦。",
      "men": [
        9,
        10,
        11,
        12
      ],
      "questions": [
        {
          "id": "mine-1",
          "title": "矿井停工",
          "prompt": "矿井深处传来奇怪敲击声，工头说可能只是岩层响，但没人愿意下去。",
          "options": [
            {
              "key": "A",
              "text": "先派人听声辨位，再决定下不下井。",
              "effects": [
                {
                  "trait": "谨慎",
                  "value": 8
                },
                {
                  "trait": "智力",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "自己先下去看看，省得一群人在上面猜。",
              "effects": [
                {
                  "trait": "冒险",
                  "value": 8
                },
                {
                  "trait": "果决",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "让工头按安全规程封井。",
              "effects": [
                {
                  "trait": "守序",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "带上锤子下去，真有东西就打。",
              "effects": [
                {
                  "trait": "武力",
                  "value": 8
                },
                {
                  "trait": "冒险",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "mine-2",
          "title": "受伤的小偷",
          "prompt": "鹿精灵抓住了一个偷药的小孩。药已经被拆开，对方说家里有人生病。",
          "options": [
            {
              "key": "A",
              "text": "先把药给他，钱你来赔。",
              "effects": [
                {
                  "trait": "仁爱",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "让他把人带来，确认真有人生病再说。",
              "effects": [
                {
                  "trait": "谨慎",
                  "value": 8
                },
                {
                  "trait": "智力",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "偷东西还是得处理，但可以替他找救助。",
              "effects": [
                {
                  "trait": "守序",
                  "value": 8
                },
                {
                  "trait": "仁爱",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "药留下，人放走，下次再偷就别怪你。",
              "effects": [
                {
                  "trait": "果决",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "mine-3",
          "title": "今天的头版",
          "prompt": "报童印了一张假报纸，头版写着《王国第一勇者昨夜秘密结婚》，而且卖得很好。",
          "options": [
            {
              "key": "A",
              "text": "让他立刻停印，假新闻不能这么卖。",
              "effects": [
                {
                  "trait": "守序",
                  "value": 8
                },
                {
                  "trait": "果决",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "笑完以后买十份，准备送给朋友。",
              "effects": [
                {
                  "trait": "自由",
                  "value": 8
                },
                {
                  "trait": "仁爱",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "问他销量多少，顺便教他把标题改得更像真的。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "追着他满街跑，抓到再说。",
              "effects": [
                {
                  "trait": "武力",
                  "value": 8
                },
                {
                  "trait": "冒险",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "mine-4",
          "title": "废弃矿车",
          "prompt": "一条老轨道能直接穿过山体，理论上能省半天路，但刹车早就坏了。",
          "options": [
            {
              "key": "A",
              "text": "坐，刹车没有才刺激。",
              "effects": [
                {
                  "trait": "冒险",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "先把制动装置修到勉强能用。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "不用，老老实实走安全路线。",
              "effects": [
                {
                  "trait": "谨慎",
                  "value": 8
                },
                {
                  "trait": "守序",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "坐上去，真停不下来你负责拿脚刹。",
              "effects": [
                {
                  "trait": "武力",
                  "value": 8
                },
                {
                  "trait": "果决",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "mine-5",
          "title": "塌方",
          "prompt": "一小段矿道塌了，里面还有人。矿工少年已经开始搬石头，根本没问你要不要帮忙。",
          "options": [
            {
              "key": "A",
              "text": "和他一起搬石头，先把人弄出来再说。",
              "effects": [
                {
                  "trait": "武力",
                  "value": 8
                },
                {
                  "trait": "仁爱",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "先判断受力点，免得越搬塌得越厉害。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "让所有人按分组和顺序救援。",
              "effects": [
                {
                  "trait": "守序",
                  "value": 8
                },
                {
                  "trait": "果决",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "从旁边挖一条新通道进去。",
              "effects": [
                {
                  "trait": "冒险",
                  "value": 8
                },
                {
                  "trait": "武力",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "mine-6",
          "title": "罢工谈判",
          "prompt": "矿主和工人吵得谁也不让谁。外交官把茶往你面前一放：“你觉得先跟哪边谈？”",
          "options": [
            {
              "key": "A",
              "text": "先听工人，他们是直接承担风险的人。",
              "effects": [
                {
                  "trait": "仁爱",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "先听矿主，账本和产量得先弄清楚。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "把双方叫到一桌，今天必须谈出结果。",
              "effects": [
                {
                  "trait": "果决",
                  "value": 8
                },
                {
                  "trait": "守序",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "你不谈，让他们自己吵，谁先让步算谁的。",
              "effects": [
                {
                  "trait": "自由",
                  "value": 8
                },
                {
                  "trait": "果决",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "mine-7",
          "title": "地下怪声",
          "prompt": "那阵敲击声最后真的从地底钻了出来——是一群因为矿道打进巢穴而暴怒的地下生物。",
          "options": [
            {
              "key": "A",
              "text": "先想办法把地下生物引回巢穴，再封掉误挖的矿道。",
              "effects": [
                {
                  "trait": "仁爱",
                  "value": 12
                },
                {
                  "trait": "智力",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "立刻清剿，矿城不能一直停工。",
              "effects": [
                {
                  "trait": "果决",
                  "value": 12
                },
                {
                  "trait": "武力",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "暂停采矿，调查它们的活动范围。",
              "effects": [
                {
                  "trait": "谨慎",
                  "value": 12
                },
                {
                  "trait": "守序",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "带人下去直接见它们首领，能谈就谈，不能谈再打。",
              "effects": [
                {
                  "trait": "冒险",
                  "value": 12
                },
                {
                  "trait": "智力",
                  "value": 4
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "palace",
      "stage": 2,
      "name": "白蔷薇行宫",
      "emoji": "🌹",
      "subtitle": "表面体面优雅，背地里每个人都在打算盘。",
      "description": "适合一边赴宴一边看贵族们内斗，也适合捡男人。",
      "men": [
        13,
        14,
        15,
        16
      ],
      "questions": [
        {
          "id": "palace-1",
          "title": "进门礼仪",
          "prompt": "管家告诉你觐见领主前必须换衣服、交武器、背完一长串称谓。",
          "options": [
            {
              "key": "A",
              "text": "照做，入乡随俗。",
              "effects": [
                {
                  "trait": "守序",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "衣服可以换，武器不交。",
              "effects": [
                {
                  "trait": "果决",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "全免了，你是来屠龙的，不是来背称谓的。",
              "effects": [
                {
                  "trait": "自由",
                  "value": 8
                },
                {
                  "trait": "武力",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "先问清楚哪几条是真规矩，哪几条只是管家个人爱好。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "palace-2",
          "title": "摔碎的杯子",
          "prompt": "一个新来的女仆摔碎了极贵的酒杯，主管准备当众罚她。礼仪侍者站在旁边，没有说话。",
          "options": [
            {
              "key": "A",
              "text": "替女仆赔钱，让主管别当众罚人。",
              "effects": [
                {
                  "trait": "仁爱",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "要求按行宫规章处理，别临时加罚。",
              "effects": [
                {
                  "trait": "守序",
                  "value": 8
                },
                {
                  "trait": "仁爱",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "让女仆自己说明原因，再决定要不要替她说话。",
              "effects": [
                {
                  "trait": "谨慎",
                  "value": 8
                },
                {
                  "trait": "智力",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "直接告诉主管这事到此为止。",
              "effects": [
                {
                  "trait": "果决",
                  "value": 8
                },
                {
                  "trait": "武力",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "palace-3",
          "title": "不能吃的宴会",
          "prompt": "主厨发现今晚宴会的珍贵蘑菇里混进了一种有毒的，但宴会马上开始，贵族们已经入席。",
          "options": [
            {
              "key": "A",
              "text": "马上停宴，把所有菜撤掉。",
              "effects": [
                {
                  "trait": "果决",
                  "value": 8
                },
                {
                  "trait": "守序",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "悄悄把有问题的几盘换掉，别惊动客人。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "当场告诉大家蘑菇有毒，谁不信谁自己吃。",
              "effects": [
                {
                  "trait": "自由",
                  "value": 8
                },
                {
                  "trait": "果决",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "先确认有没有人已经吃了，优先处理可能中毒的人。",
              "effects": [
                {
                  "trait": "仁爱",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "palace-4",
          "title": "贵族赌局",
          "prompt": "有人邀请你参加一场赌局，赌注是一匹很好的马和一张通往龙城堡的旧通行证。",
          "options": [
            {
              "key": "A",
              "text": "赌，通行证正好有用。",
              "effects": [
                {
                  "trait": "冒险",
                  "value": 8
                },
                {
                  "trait": "果决",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "先观察他们的牌路再决定。",
              "effects": [
                {
                  "trait": "谨慎",
                  "value": 8
                },
                {
                  "trait": "智力",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "不赌，直接想办法合法拿通行证。",
              "effects": [
                {
                  "trait": "守序",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "赌，但你要自己定一种他们没玩过的规则。",
              "effects": [
                {
                  "trait": "自由",
                  "value": 8
                },
                {
                  "trait": "智力",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "palace-5",
          "title": "圣水喷泉",
          "prompt": "恶魔为了混进宴会躲在你披风后面。偏偏正门摆着一座会自动给客人洒圣水的喷泉。",
          "options": [
            {
              "key": "A",
              "text": "把恶魔塞进行李箱里抬进去。",
              "effects": [
                {
                  "trait": "自由",
                  "value": 8
                },
                {
                  "trait": "智力",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "让他自己想办法，混不进去就别进。",
              "effects": [
                {
                  "trait": "果决",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "去找正式豁免，证明他暂时不会害人。",
              "effects": [
                {
                  "trait": "守序",
                  "value": 8
                },
                {
                  "trait": "仁爱",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "先拿一点圣水试试到底会不会真烧他。",
              "effects": [
                {
                  "trait": "冒险",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "palace-6",
          "title": "领地危机",
          "prompt": "精英贵族把一份账本推给你：粮仓只够撑两个月，但领主还准备继续办宴会维持体面。",
          "options": [
            {
              "key": "A",
              "text": "停宴会，缩开支，先保粮食。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 8
                },
                {
                  "trait": "守序",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "开仓救济，粮食不够再去别处买。",
              "effects": [
                {
                  "trait": "仁爱",
                  "value": 8
                },
                {
                  "trait": "冒险",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "逼领主卖掉一部分奢侈品填亏空。",
              "effects": [
                {
                  "trait": "果决",
                  "value": 8
                },
                {
                  "trait": "智力",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "让商人自由进来竞价供粮，谁便宜买谁的。",
              "effects": [
                {
                  "trait": "自由",
                  "value": 8
                },
                {
                  "trait": "智力",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "palace-7",
          "title": "宴会政变",
          "prompt": "宴会进行到一半，有人突然宣布领主“身体不适”，同时卫兵开始封门。显然有人准备今晚换个主人。",
          "options": [
            {
              "key": "A",
              "text": "先控制门口和武器库，别让局面继续乱。",
              "effects": [
                {
                  "trait": "果决",
                  "value": 12
                },
                {
                  "trait": "守序",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "先确认领主是否真的遇害，再决定站哪边。",
              "effects": [
                {
                  "trait": "谨慎",
                  "value": 12
                },
                {
                  "trait": "智力",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "保护宴会里的普通侍从和宾客撤离。",
              "effects": [
                {
                  "trait": "仁爱",
                  "value": 12
                },
                {
                  "trait": "武力",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "趁所有人都乱着，直接去找幕后主使谈条件。",
              "effects": [
                {
                  "trait": "自由",
                  "value": 12
                },
                {
                  "trait": "冒险",
                  "value": 4
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "castle",
      "stage": 3,
      "name": "龙城堡",
      "emoji": "🐉",
      "subtitle": "最终地点。红毯、古堡和龙都在等你。",
      "description": "这里固定会去，前面的账和后面的结局都要在这里清算。",
      "men": [
        17,
        18,
        19,
        20
      ],
      "questions": [
        {
          "id": "castle-1",
          "title": "门自己开了",
          "prompt": "你刚准备踹门，城堡大门自己缓缓打开。里面还铺了一条红毯。",
          "options": [
            {
              "key": "A",
              "text": "停在门外观察一会儿，看看有没有埋伏。",
              "effects": [
                {
                  "trait": "谨慎",
                  "value": 8
                },
                {
                  "trait": "智力",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "直接走红毯进去，来都来了。",
              "effects": [
                {
                  "trait": "冒险",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "先往里面扔块石头试机关。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "一脚把已经打开的门踹得更开。",
              "effects": [
                {
                  "trait": "武力",
                  "value": 8
                },
                {
                  "trait": "果决",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "castle-2",
          "title": "晚餐邀请",
          "prompt": "吸血鬼很礼貌地请你吃饭，并保证酒里没有毒。至于杯子里的红色液体是什么，他没保证。",
          "options": [
            {
              "key": "A",
              "text": "吃，但只碰你确认没问题的东西。",
              "effects": [
                {
                  "trait": "谨慎",
                  "value": 8
                },
                {
                  "trait": "智力",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "喝，真有毒再说。",
              "effects": [
                {
                  "trait": "冒险",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "问清红色液体是什么，不答就不碰。",
              "effects": [
                {
                  "trait": "果决",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "先问他有没有给国王也准备晚餐。",
              "effects": [
                {
                  "trait": "仁爱",
                  "value": 8
                },
                {
                  "trait": "智力",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "castle-3",
          "title": "密道",
          "prompt": "幽灵告诉你有一条密道能直达龙的寝宫，但他每次讲路线都故意漏掉一两个危险机关，因为“这样比较有意思”。",
          "options": [
            {
              "key": "A",
              "text": "让幽灵在前面带路，他漏一个机关你就记一次账。",
              "effects": [
                {
                  "trait": "果决",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "跟，密道当然比正门有意思。",
              "effects": [
                {
                  "trait": "冒险",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "自己画路线，把他说漏的地方全补出来。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "不走，按城堡正路堂堂正正进去。",
              "effects": [
                {
                  "trait": "守序",
                  "value": 8
                },
                {
                  "trait": "武力",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "castle-4",
          "title": "国王的房间",
          "prompt": "你终于找到了国王。国王没被锁，也没受伤，正在城堡里穿着睡衣吃点心，并且看起来一点都不急着回去。",
          "options": [
            {
              "key": "A",
              "text": "先问他到底是不是被绑架的。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "不管他乐不乐意，先把人带回王后那里。",
              "effects": [
                {
                  "trait": "果决",
                  "value": 8
                },
                {
                  "trait": "守序",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "既然他没事，就让他吃完点心再说。",
              "effects": [
                {
                  "trait": "仁爱",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "问他龙在哪，你懒得管这对夫妻到底怎么回事。",
              "effects": [
                {
                  "trait": "自由",
                  "value": 8
                },
                {
                  "trait": "果决",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "castle-5",
          "title": "决斗礼",
          "prompt": "铠甲挡住走廊，坚持按照古老规矩，任何觐见龙的人都必须先和它正式决斗一次。",
          "options": [
            {
              "key": "A",
              "text": "按规矩拔剑，正式打完。",
              "effects": [
                {
                  "trait": "守序",
                  "value": 8
                },
                {
                  "trait": "武力",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "告诉它你赶时间，能不能三招定胜负。",
              "effects": [
                {
                  "trait": "果决",
                  "value": 8
                },
                {
                  "trait": "智力",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "绕过它走，谁规定你非得决斗。",
              "effects": [
                {
                  "trait": "自由",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "接受，而且要求用它没见过的武器打。",
              "effects": [
                {
                  "trait": "冒险",
                  "value": 8
                },
                {
                  "trait": "武力",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "castle-6",
          "title": "第一次见面",
          "prompt": "龙终于出现，第一句话不是威胁，而是：“王后给了你多少钱？”它看起来对你来杀它这件事非常感兴趣。",
          "options": [
            {
              "key": "A",
              "text": "如实告诉龙王后给了什么条件。",
              "effects": [
                {
                  "trait": "守序",
                  "value": 8
                },
                {
                  "trait": "仁爱",
                  "value": 4
                }
              ]
            },
            {
              "key": "B",
              "text": "反问它抓国王到底图什么。",
              "effects": [
                {
                  "trait": "智力",
                  "value": 8
                },
                {
                  "trait": "谨慎",
                  "value": 4
                }
              ]
            },
            {
              "key": "C",
              "text": "告诉它你先来看看值不值得杀。",
              "effects": [
                {
                  "trait": "果决",
                  "value": 8
                },
                {
                  "trait": "自由",
                  "value": 4
                }
              ]
            },
            {
              "key": "D",
              "text": "问它能不能先打一架再聊。",
              "effects": [
                {
                  "trait": "武力",
                  "value": 8
                },
                {
                  "trait": "冒险",
                  "value": 4
                }
              ]
            }
          ]
        },
        {
          "id": "castle-7",
          "title": "最终选择",
          "prompt": "这里不再是普通性格题，而是直接进入结局分支。",
          "finalChoice": true,
          "options": [
            {
              "key": "A",
              "text": "杀龙。🗡️ “来都来了。”",
              "effects": [],
              "dragonDecision": "kill"
            },
            {
              "key": "B",
              "text": "不杀。🤝 “我现在比较想听听你到底为什么抓国王。”",
              "effects": [],
              "dragonDecision": "spare"
            }
          ]
        }
      ]
    }
  ],
  "roles": [
    {
      "id": 1,
      "title": "哨兵",
      "personality": "寡言，细心，做事一板一眼。看起来很难亲近，其实只是习惯先把所有危险都看一遍再说话。别人觉得他无聊，他觉得别人活得太随便。",
      "condition": [
        "守序",
        "谨慎"
      ],
      "philosophy": "他一直觉得，真正靠得住的人要么守规矩，要么至少知道什么时候该停手。你一路上没少惹麻烦，但你做事有分寸，也知道什么不能碰。对他来说，这已经比大多数“英雄”可靠得多。"
    },
    {
      "id": 2,
      "title": "雇佣兵",
      "personality": "脾气直，胃口大，收钱办事。打架的时候很凶，平时反而懒得跟人绕弯。最烦嘴上说得漂亮、真遇到事就往后躲的人。",
      "condition": [
        "武力",
        "果决"
      ],
      "philosophy": "他不在乎你是不是好人，也不怎么在乎你有没有大道理。你敢动手，或者敢在该拍板的时候拍板，他就认你。跟着这种人至少不会死在犹豫里。"
    },
    {
      "id": 3,
      "title": "稀货商人",
      "personality": "笑眯眯的，脑子转得飞快，永远知道哪里有便宜可占。喜欢稀奇古怪的东西，也喜欢稀奇古怪的人。诚信有，但比较灵活。",
      "condition": [
        "智力",
        "自由"
      ],
      "philosophy": "他喜欢两种人：聪明到能看懂局势的，和根本不肯按别人安排活的。你至少占了一样。跟着你，往后的日子大概不会太稳定——这正合他意。"
    },
    {
      "id": 4,
      "title": "小少爷",
      "personality": "娇气，嘴甜，好奇心重，没怎么吃过苦但很爱往危险地方钻。不是坏人，只是从小有人替他收拾残局，所以胆子大得离谱。",
      "condition": [
        "仁爱",
        "冒险"
      ],
      "philosophy": "你要么是真的心软，愿意拉别人一把；要么就是胆子大得让他觉得跟着你会很好玩。无论是哪一种，他都觉得比回家听管家念叨有意思。"
    },
    {
      "id": 5,
      "title": "雨林巫师",
      "personality": "安静，神神叨叨，但不是故弄玄虚。他观察人和动物的习惯很像：先看很久，再突然说一句准确得让人不舒服的话。",
      "condition": [
        "智力",
        "谨慎"
      ],
      "philosophy": "他相信活得久的人都懂两件事：先看懂，再行动。你要么足够聪明，要么至少不会拿自己的命去试每一个陷阱。雨林喜欢这种人，他也是。"
    },
    {
      "id": 6,
      "title": "记者",
      "personality": "话多，胆子大，哪里出事往哪里钻。别人逃命的时候他在记笔记，别人打架的时候他在想标题。很烦，但也真的不怕。",
      "condition": [
        "智力",
        "冒险"
      ],
      "philosophy": "他最怕无聊，也最怕蠢。你显然至少避开了其中一个。跟着你，大概每天都有东西可写；如果哪天真死了，报道标题他都已经想好了。"
    },
    {
      "id": 7,
      "title": "烟火精灵",
      "personality": "高兴的时候满天乱窜，不高兴的时候也满天乱窜。极其讨厌被管，喜欢漂亮、响亮、没什么必要但很好玩的东西。",
      "condition": [
        "自由",
        "冒险"
      ],
      "philosophy": "规矩太多的人会让他熄火，怕东怕西的人也会。你身上至少有一点“管他的，先去看看”的劲。他觉得这就够了。"
    },
    {
      "id": 8,
      "title": "狼人",
      "personality": "看着凶，实际很护短。吃饭快，睡觉沉，不喜欢复杂社交。对弱者有一种自己都不承认的保护欲，但遇到敌人下手很重。",
      "condition": [
        "武力",
        "仁爱"
      ],
      "philosophy": "他愿意跟强者走，也愿意跟不会随便欺负弱者的人走。你至少让他看见了一样。至于另一面够不够，他打算以后自己看。"
    },
    {
      "id": 9,
      "title": "鹿精灵",
      "personality": "温和，慢热，讲话不急。看起来像很好骗，实际上很多事都看在眼里，只是不喜欢戳破。对人的恶意很敏感。",
      "condition": [
        "仁爱",
        "谨慎"
      ],
      "philosophy": "他不会跟着一个随时可能把身边人推进坑里的人。你要么心里还装得下别人，要么至少做事知道留后路。对他来说，都算安全。"
    },
    {
      "id": 10,
      "title": "报童",
      "personality": "机灵，嘴快，认识半座城的人。很会钻巷子、逃票、偷听和把消息卖两遍。心不坏，就是对“规矩”没什么敬意。",
      "condition": [
        "仁爱",
        "自由"
      ],
      "philosophy": "他不喜欢坏心眼的大人，也不喜欢管太宽的大人。你至少没占全。跟着你，既可能有饭吃，也可能有热闹看，他觉得怎么算都不亏。"
    },
    {
      "id": 11,
      "title": "矿工少年",
      "personality": "结实，沉默，干活利索。年纪不大但已经很习惯责任压在肩上。对花里胡哨的东西没兴趣，对“说到做到”非常在意。",
      "condition": [
        "武力",
        "守序"
      ],
      "philosophy": "他信得过能扛事的人，也信得过肯把承诺当回事的人。你至少有一样。至于你到底是不是个好领导，他准备跟着看一阵。"
    },
    {
      "id": 12,
      "title": "退休外交官",
      "personality": "年纪大些，风度很好，笑得也很客气。见过太多人翻脸，所以很少真的惊讶。说话温和，做决定的时候却一点不拖。",
      "condition": [
        "智力",
        "果决"
      ],
      "philosophy": "他这一辈子见过太多“聪明却不敢决定”和“敢决定却根本没想过”的人。你至少跨过了一半门槛。剩下那一半，他不介意边走边教。"
    },
    {
      "id": 13,
      "title": "礼仪侍者",
      "personality": "礼貌得近乎刻板，记得所有人的习惯和餐桌位置。很能忍，也很会照顾人，但对失礼和欺负弱者的行为会突然变得冷冰冰。",
      "condition": [
        "仁爱",
        "守序"
      ],
      "philosophy": "他不要求你优雅，但至少希望你知道人和人之间该有一点体面。你要么待人不差，要么愿意尊重规矩。对他来说，这已经值得效忠。"
    },
    {
      "id": 14,
      "title": "青年主厨",
      "personality": "脾气急，动作快，对火候和时间极其敏感。输了会不爽，赢了会得意。喜欢敢尝试的人，也讨厌别人站在厨房门口磨磨蹭蹭。",
      "condition": [
        "果决",
        "冒险"
      ],
      "philosophy": "菜会糊，机会也会。你敢拍板，或者敢试别人不敢试的东西，他就觉得你至少不会把人生熬成一锅温吞水。"
    },
    {
      "id": 15,
      "title": "流浪恶魔",
      "personality": "嘴欠，懒散，哪里有规矩就想踩一下边。不是特别邪恶，主要是很烦被安排。遇到真正狠的人反而会认真一点。",
      "condition": [
        "果决",
        "自由"
      ],
      "philosophy": "他不想跟一个整天听别人命令的人走，也不想跟一个什么都不敢决定的人走。你至少不像其中一种。他觉得这趟旅程应该不会太憋屈。"
    },
    {
      "id": 16,
      "title": "精英贵族",
      "personality": "年轻、精明、强势，受过最好的教育，也真的有能力。看不起无能的人，但不会因为出身低看不起谁。非常擅长把混乱的事情迅速整理成能执行的方案。",
      "condition": [
        "智力",
        "守序"
      ],
      "philosophy": "他欣赏脑子清楚的人，也欣赏知道怎么让一群人正常运转的人。你至少证明了其中一点。至于另一点，他觉得自己可以补上。"
    },
    {
      "id": 17,
      "title": "吸血鬼",
      "personality": "漂亮，冷淡，生活习惯精细得烦人。见过太多人送死，所以对鲁莽已经失去耐心。真正下决定时却比谁都狠。",
      "condition": [
        "果决",
        "谨慎"
      ],
      "philosophy": "他活得够久，已经不相信“勇敢”本身有什么价值。知道什么时候该停，或者知道什么时候必须下手，才算有用。你至少做到了一个。"
    },
    {
      "id": 18,
      "title": "幽灵少年",
      "personality": "轻飘飘的，爱偷偷出现吓人。死了以后反而比活着时开心，因为再也没人能管他几点睡觉、去哪儿玩。",
      "condition": [
        "自由",
        "谨慎"
      ],
      "philosophy": "他喜欢不会管太多的人，但也不想再死第二次——虽然理论上应该死不了了。你要么给他自由，要么让他觉得安全。他都挺满意。"
    },
    {
      "id": 19,
      "title": "中世纪铠甲",
      "personality": "没人知道铠甲里面到底有没有人。说话非常正式，执行命令极快，对誓言有近乎古怪的执着。偶尔会在完全不合时宜的时候讲骑士笑话。",
      "condition": [
        "果决",
        "守序"
      ],
      "philosophy": "它认可两种人：敢下命令的人，和愿意为自己说过的话负责的人。你符合至少一种。于是它把剑一收，宣布从今天起暂时听你的。"
    },
    {
      "id": 20,
      "title": "龙",
      "personality": "傲慢，聪明，脾气很坏，也确实有傲慢的资本。喜欢强者，也喜欢敢做离谱事情的人。抓走国王的理由目前不保证正经。",
      "condition": [
        "武力",
        "冒险"
      ],
      "philosophy": "龙不缺仆人，也不缺会拍马屁的人。它只对两种东西有兴趣：真能打的，和真敢玩的。你至少让它看见了一样，所以它决定暂时不把你吃掉，顺便跟你走。"
    },
    {
      "id": 21,
      "title": "王子",
      "personality": "教养很好，但并不软弱。长期活在“以后要继承王位”的安排里，所以看起来配合，心里其实很想看看王宫外面到底是什么样。",
      "condition": [],
      "philosophy": "这是国王答应给你的奖赏之一。至于王子本人为什么没反对——他觉得跟着一个刚屠完龙的人出去走走，好像比继续上宫廷礼仪课有意思多了。"
    },
    {
      "id": 22,
      "title": "天使",
      "personality": "温柔，但不是没脾气。救人是职责，吐槽送死的人属于个人爱好。看到勇者明知打不过龙还冲上去时，第一次产生了“凡人到底在想什么”的强烈研究兴趣。",
      "condition": [],
      "philosophy": "你本来已经死了。天使把你捞了回来，本来打算救完就走，结果越想越觉得你这种人放回人间实在让人放心不下。于是他决定亲自跟着。"
    }
  ],
  "endings": {
    "help_kill_strong": {
      "title": "🗡️ 正统屠龙结局",
      "tag": "真帮王后｜杀龙｜武力≥50",
      "summary": "你一路替王后办事，也真的一路杀到了龙面前。龙死了，国王被你带回王都，答应好的王子也归你。至于旅途中那些愿意跟你走的男人，自然也都被你一并带回来了。"
    },
    "help_kill_weak": {
      "title": "😇 送头但被捞回来了",
      "tag": "真帮王后｜杀龙｜武力<50",
      "summary": "你确实认真来杀龙了，可惜没打过。你被龙干脆利落地送走，又被路过的天使顺手捞回人间。最后龙没杀成，但天使觉得你这种人不能没人看着，于是跟你走了。旅途中本来愿意跟你的男人也都还在。"
    },
    "help_spare_strong": {
      "title": "🐉 认真做事但放跑了龙",
      "tag": "真帮王后｜不杀龙｜武力≥50",
      "summary": "你一路替王后办事，也顺利见到了龙。然后你想了想，决定不杀。国王的事情最后还是解决了，龙却跟着你走了。再加上一路上本来就愿意跟你的那些男人，你回去时身后已经跟了一长串。"
    },
    "help_spare_weak": {
      "title": "🐉 很识相的和平路线",
      "tag": "真帮王后｜不杀龙｜武力<50",
      "summary": "你一路都很认真，到了龙面前也很识相地没有硬打。事实证明这决定挺明智：国王的事最后解决了，龙也跟着你走了。王后看着你身后那一长串男人，大概会有很多话想说。"
    },
    "betray_kill_strong": {
      "title": "👑 篡位成功·顺手屠龙",
      "tag": "阳奉阴违｜杀龙｜武力≥50",
      "summary": "你从一开始就没打算只做王后的乖勇者。一路拉人、攒势力、看局势，最后连龙都被你宰了。等你回到王都，这趟任务已经彻底变味：国王没坐稳王位，你先坐上去了。男人除了被你杀掉的龙，其他都归你。"
    },
    "betray_kill_weak": {
      "title": "😇 篡位成功·屠龙失败",
      "tag": "阳奉阴违｜杀龙｜武力<50",
      "summary": "你原本打算一边假装办事，一边把王国整个接过来。前半段很顺，直到你决定亲自去杀龙——然后你被龙杀了。好在天使把你捞了回来。龙没死，但你靠前面攒下的势力照样夺了权，顺便把大多数男人都带走了。"
    },
    "betray_spare_strong": {
      "title": "👑🐉 王位和龙我都要",
      "tag": "阳奉阴违｜不杀龙｜武力≥50",
      "summary": "你从头到尾都没想只做个听命的勇者。到了龙城堡以后，你甚至连龙都没杀。最后王位落到了你手里，王子跟着你，龙也跟着你，旅途中其他男人更是一个没少。你出去了一趟，顺便拿了个王国。"
    },
    "betray_spare_weak": {
      "title": "👑🐉 收益最大化",
      "tag": "阳奉阴违｜不杀龙｜武力<50",
      "summary": "你答应王后的时候就没安好心，到了龙面前也非常识相地没有挑战自己暂时打不过的东西。结果相当划算：王位是你的，龙是你的，王子也是你的，其他男人更是全都被你顺手带走。"
    }
  },
  "regularRoleIds": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19,
    20
  ],
  "specialRoleIds": [
    21,
    22
  ]
};
