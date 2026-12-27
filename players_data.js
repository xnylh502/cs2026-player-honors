// =========================================================================
// CS2026 年选手数据荣誉盘点 —— 数据配置文件
// 使用说明：
// 1. 数据已录入 NAVI（w0nderful、b1t、makazze）与 MOUZ（Spinx、xertioN）2026 赛季真实数据与荣誉。
// 2. 六维雷达图刻度（6 圈同心六边形，第 3 圈红框为基准线，超过第 6 圈最外框自动向外扩展）：
//    - 5 项 Rating 指标 : [0.90, 1.00, 1.04(红框), 1.10, 1.20, 1.30(最外框上限)]
//    - Round Swing     : [-1.20%, 0.00%, +0.40%(红框), +1.20%, +2.10%, +3.00%(最外框上限)]
// 3. 底部双向能量条：
//    - kast            : KAST (贡献值)，中央基准线 72.0%（66.0% 满红 ~ 78.0% 满绿）。
// 4. 选手半身照放入 assets/players/，战队队标放入 assets/teams/。
// =========================================================================

window.CS2026_CONFIG = {
    year: "2026",
    title: "CS2026 选手数据荣誉盘点",
    // 全局统一庄重黑金主题色
    goldTheme: {
        primary: "#e5c372",
        bright: "#fff0bf",
        deep: "#9c7830"
    },
    // 六维雷达图配置（顺时针从 12 点开始，中英文对照；支持 \n 换行）
    axes: [
        {
            key: "playoffsRating",
            label: "Playoffs Rating",
            sub: "(淘汰赛Rating)",
            K: [0.90, 1.00, 1.04, 1.10, 1.20, 1.30],
            avg: 1.04,
            max: 1.48,
            fmt: (v) => Number(v).toFixed(2)
        },
        {
            key: "last3MonthsRating",
            label: "Last 3 Months\nRating",
            sub: "(近三个月Rating)",
            K: [0.90, 1.00, 1.04, 1.10, 1.20, 1.30],
            avg: 1.04,
            max: 1.48,
            fmt: (v) => Number(v).toFixed(2)
        },
        {
            key: "superEliteRating",
            label: "Super-Elite & Major\nAvg Rating",
            sub: "(超级精英赛事及\nMajor平均Rating)",
            K: [0.90, 1.00, 1.04, 1.10, 1.20, 1.30],
            avg: 1.04,
            max: 1.48,
            fmt: (v) => (Number(v) <= 0.0001 ? "—" : Number(v).toFixed(2))
        },
        {
            key: "vsTop10Rating",
            label: "vs Top 10 Rating",
            sub: "(对战Top10战队Rating)",
            K: [0.90, 1.00, 1.04, 1.10, 1.20, 1.30],
            avg: 1.04,
            max: 1.48,
            fmt: (v) => Number(v).toFixed(2)
        },
        {
            key: "roundSwing",
            label: "Round Swing",
            sub: "(回合影响)",
            K: [-1.20, 0.00, 0.40, 1.20, 2.10, 3.00],
            avg: 0.40,
            max: 3.95,
            fmt: (v) => `${Number(v) > 0 ? "+" : ""}${Number(v).toFixed(2)}%`
        },
        {
            key: "bigEventsRating",
            label: "Big Events Rating",
            sub: "(大赛Rating)",
            K: [0.90, 1.00, 1.04, 1.10, 1.20, 1.30],
            avg: 1.04,
            max: 1.48,
            fmt: (v) => Number(v).toFixed(2)
        }
    ],
    // 底部双向能量条配置：CS 核心指标 KAST（中值 72.0%，66.0% 满红 ~ 78.0% 满绿）
    bottomBar: {
        key: "kast",
        label: "KAST",
        sub: "(贡献值)",
        baseline: 72.0,
        maxAbs: 6.0,
        decimals: 1,
        signed: false,
        unit: "%"
    }
};

// NAVI 2026 赛季三位核心选手真实数据与荣誉（来源：NAVI_2026赛季成绩与选手荣誉.md）
window.PLAYERS_2026 = [
    {
        rank: 1,
        id: "w0nderful",
        displayId: "w0nderful",
        realName: "Ihor Zhdanov · 乌克兰",
        team: "NATUS VINCERE",
        teamAbbr: "NAVI",
        photo: "assets/players/w0nderful.png",
        teamLogo: "assets/teams/navi.png",
        roleTag: "AWPER",
        stats: {
            playoffsRating: 1.20,
            last3MonthsRating: 1.23,
            superEliteRating: 1.06,
            vsTop10Rating: 1.13,
            roundSwing: 1.60,
            bigEventsRating: 1.17,
            kast: 75.7
        },
        honors: {
            first: [
                "ESL Pro League S23 Finals",
                "IEM Atlanta 2026"
            ],
            second: [
                "PGL Major Singapore 2026",
                "BLAST Open Rotterdam 2026",
                "BLAST Rivals Fort Worth 2026"
            ],
            third: [
                "IEM Beijing 2026"
            ],
            mvp: [
                "IEM Atlanta 2026"
            ],
            evp: [
                "PGL Major Singapore 2026",
                "ESL Pro League S23 Finals",
                "BLAST Rivals Fort Worth 2026",
                "IEM Beijing 2026"
            ]
        }
    },
    {
        rank: 2,
        id: "b1t",
        displayId: "b1t",
        realName: "Valeriy Vakhovskiy · 乌克兰",
        team: "NATUS VINCERE",
        teamAbbr: "NAVI",
        photo: "assets/players/b1t.png",
        teamLogo: "assets/teams/navi.png",
        roleTag: "RIFLER",
        stats: {
            playoffsRating: 1.12,
            last3MonthsRating: 1.17,
            superEliteRating: 1.16,
            vsTop10Rating: 1.13,
            roundSwing: 1.00,
            bigEventsRating: 1.15,
            kast: 75.7
        },
        honors: {
            first: [
                "ESL Pro League S23 Finals",
                "IEM Atlanta 2026"
            ],
            second: [
                "PGL Major Singapore 2026",
                "BLAST Open Rotterdam 2026",
                "BLAST Rivals Fort Worth 2026"
            ],
            third: [
                "IEM Beijing 2026"
            ],
            mvp: [],
            evp: [
                "PGL Major Singapore 2026",
                "IEM Atlanta 2026",
                "IEM Beijing 2026"
            ]
        }
    },
    {
        rank: 3,
        id: "makazze",
        displayId: "makazze",
        realName: "Drin Shaqiri · 科索沃",
        team: "NATUS VINCERE",
        teamAbbr: "NAVI",
        photo: "assets/players/makazze.png",
        teamLogo: "assets/teams/navi.png",
        roleTag: "OPENER",
        stats: {
            playoffsRating: 1.08,
            last3MonthsRating: 1.10,
            superEliteRating: 1.06,
            vsTop10Rating: 1.09,
            roundSwing: 0.70,
            bigEventsRating: 1.10,
            kast: 73.5
        },
        honors: {
            first: [
                "ESL Pro League S23 Finals",
                "IEM Atlanta 2026"
            ],
            second: [
                "PGL Major Singapore 2026",
                "BLAST Open Rotterdam 2026",
                "BLAST Rivals Fort Worth 2026"
            ],
            third: [
                "IEM Beijing 2026"
            ],
            mvp: [
                "ESL Pro League S23 Finals"
            ],
            evp: [
                "PGL Major Singapore 2026",
                "BLAST Open Rotterdam 2026",
                "BLAST Rivals Fort Worth 2026"
            ]
        }
    },
    {
        rank: 4,
        id: "Spinx",
        displayId: "Spinx",
        realName: "Lotan Giladi · 以色列",
        team: "MOUZ",
        teamAbbr: "MOUZ",
        photo: "assets/players/spinx.png",
        teamLogo: "assets/teams/mouz.png",
        roleTag: "RIFLER",
        stats: {
            playoffsRating: 1.07,
            last3MonthsRating: 1.18,
            superEliteRating: 1.11,
            vsTop10Rating: 1.08,
            roundSwing: 0.85,
            bigEventsRating: 1.11,
            kast: 75.3
        },
        honors: {
            first: [
                "IEM Beijing 2026",
                "BLAST Bounty Season 2 2026"
            ],
            second: [
                "ESL Pro League S24",
                "BLAST Open Porto 2026"
            ],
            third: [
                "PGL Masters Bucharest 2026",
                "CS Asia Championships 2026",
                "PGL Astana 2026",
                "PGL Cluj-Napoca 2026"
            ],
            mvp: [
                "BLAST Bounty Season 2 2026"
            ],
            evp: [
                "IEM Beijing 2026",
                "ESL Pro League S24",
                "BLAST Open Porto 2026"
            ]
        }
    },
    {
        rank: 18,
        id: "xertioN",
        displayId: "xertioN",
        realName: "Dorian Berman · 以色列 · HLTV #18",
        team: "MOUZ",
        teamAbbr: "MOUZ",
        photo: "assets/players/xertion.png",
        teamLogo: "assets/teams/mouz.png",
        roleTag: "IGL",
        stats: {
            playoffsRating: 1.04,
            last3MonthsRating: 1.09,
            superEliteRating: 1.03,
            vsTop10Rating: 1.07,
            roundSwing: 0.68,
            bigEventsRating: 1.11,
            kast: 74.0
        },
        honors: {
            first: [
                "IEM Beijing 2026",
                "BLAST Bounty Season 2 2026"
            ],
            second: [
                "ESL Pro League S24",
                "BLAST Open Porto 2026"
            ],
            third: [
                "PGL Masters Bucharest 2026",
                "CS Asia Championships 2026",
                "PGL Astana 2026",
                "PGL Cluj-Napoca 2026"
            ],
            mvp: [
                "IEM Beijing 2026"
            ],
            evp: [
                "PGL Cluj-Napoca 2026",
                "PGL Astana 2026",
                "CS Asia Championships 2026"
            ]
        }
    },
    {
        rank: 5,
        id: "molodoy",
        displayId: "molodoy",
        realName: "Danil Golubenko · 哈萨克斯坦",
        team: "FURIA",
        teamAbbr: "FURIA",
        photo: "assets/players/molodoy.png",
        teamLogo: "assets/teams/furia.png",
        roleTag: "AWPER",
        stats: {
            playoffsRating: 1.10,
            last3MonthsRating: 1.20,
            superEliteRating: 1.23,
            vsTop10Rating: 1.12,
            roundSwing: 1.84,
            bigEventsRating: 1.17,
            kast: 74.2
        },
        honors: {
            first: [
                "PGL Major Singapore 2026",
                "BLAST Rivals Hong Kong 2026",
                "PGL Masters Bucharest 2026",
                "Thunderpick World Championship 2026"
            ],
            second: [
                "IEM Cologne Major 2026",
                "IEM Kraków 2026"
            ],
            third: [],
            mvp: [
                "PGL Major Singapore 2026"
            ],
            evp: [
                "IEM Cologne Major 2026",
                "IEM Kraków 2026",
                "Esports World Cup 2026",
                "BLAST Rivals Hong Kong 2026",
                "PGL Masters Bucharest 2026",
                "PGL Astana 2026"
            ]
        }
    },
    {
        rank: 6,
        id: "KSCERATO",
        displayId: "KSCERATO",
        realName: "Kaike Cerato · 巴西",
        team: "FURIA",
        teamAbbr: "FURIA",
        photo: "assets/players/kscerato.png",
        teamLogo: "assets/teams/furia.png",
        roleTag: "RIFLER",
        stats: {
            playoffsRating: 1.18,
            last3MonthsRating: 1.23,
            superEliteRating: 1.20,
            vsTop10Rating: 1.18,
            roundSwing: 1.64,
            bigEventsRating: 1.20,
            kast: 75.9
        },
        honors: {
            first: [
                "PGL Major Singapore 2026",
                "BLAST Rivals Hong Kong 2026",
                "PGL Masters Bucharest 2026",
                "Thunderpick World Championship 2026"
            ],
            second: [
                "IEM Cologne Major 2026",
                "IEM Kraków 2026"
            ],
            third: [],
            mvp: [
                "BLAST Rivals Hong Kong 2026",
                "Thunderpick World Championship 2026"
            ],
            evp: [
                "PGL Major Singapore 2026",
                "IEM Kraków 2026",
                "Esports World Cup 2026",
                "IEM Rio 2026",
                "StarLadder StarSeries Fall 2026"
            ]
        }
    },
    {
        rank: 17,
        id: "latto",
        displayId: "latto",
        realName: "Bruno Rebelatto · 巴西 · HLTV #17",
        team: "LEGACY",
        teamAbbr: "LEGACY",
        photo: "assets/players/latto.png",
        teamLogo: "assets/teams/legacy.png",
        roleTag: "RIFLER",
        stats: {
            playoffsRating: 1.25,
            last3MonthsRating: 1.12,
            superEliteRating: 1.09,
            vsTop10Rating: 1.16,
            roundSwing: 0.97,
            bigEventsRating: 1.12,
            kast: 75.9
        },
        honors: {
            first: [
                "CS Asia Championships 2026",
                "FISSURE Playground 3"
            ],
            second: [],
            third: [
                "Esports World Cup 2026",
                "IEM Atlanta 2026"
            ],
            mvp: [
                "CS Asia Championships 2026",
                "FISSURE Playground 3"
            ],
            evp: [
                "Esports World Cup 2026",
                "IEM Atlanta 2026"
            ]
        }
    },
    {
        rank: 19,
        id: "YEKINDAR",
        displayId: "YEKINDAR",
        realName: "Mareks Gaļinskis · 拉脱维亚 · HLTV #19",
        team: "FURIA",
        teamAbbr: "FURIA",
        photo: "assets/players/yekindar.png",
        teamLogo: "assets/teams/furia.png",
        roleTag: "OPENER",
        stats: {
            playoffsRating: 1.06,
            last3MonthsRating: 1.09,
            superEliteRating: 1.06,
            vsTop10Rating: 1.00,
            roundSwing: 0.35,
            bigEventsRating: 1.08,
            kast: 71.6
        },
        honors: {
            first: [
                "PGL Major Singapore 2026",
                "BLAST Rivals Hong Kong 2026",
                "PGL Masters Bucharest 2026",
                "Thunderpick World Championship 2026"
            ],
            second: [
                "IEM Cologne Major 2026",
                "IEM Kraków 2026"
            ],
            third: [],
            mvp: [
                "PGL Masters Bucharest 2026"
            ],
            evp: [
                "IEM Cologne Major 2026"
            ]
        }
    },
    {
        rank: 20,
        id: "dem0n",
        displayId: "dem0n",
        realName: "Dmytro Myroshnychenko · 乌克兰 · HLTV #20",
        team: "FUT ESPORTS",
        teamAbbr: "FUT",
        photo: "assets/players/dem0n.png",
        teamLogo: "assets/teams/fut.png",
        roleTag: "RIFLER",
        stats: {
            playoffsRating: 1.13,
            last3MonthsRating: 1.17,
            superEliteRating: 1.05,
            vsTop10Rating: 1.04,
            roundSwing: 0.38,
            bigEventsRating: 1.09,
            kast: 72.4
        },
        honors: {
            first: [
                "PGL Bucharest 2026"
            ],
            second: [
                "Esports World Cup 2026"
            ],
            third: [],
            mvp: [],
            evp: [
                "Esports World Cup 2026",
                "PGL Bucharest 2026"
            ]
        }
    },
    {
        rank: 7,
        id: "ZywOo",
        displayId: "ZywOo",
        realName: "Mathieu Herbaut · 法国",
        team: "TEAM VITALITY",
        teamAbbr: "VIT",
        photo: "assets/players/zywoo.png",
        teamLogo: "assets/teams/vitality.png",
        roleTag: "AWPER",
        stats: {
            playoffsRating: 1.35,
            last3MonthsRating: 1.30,
            superEliteRating: 1.50,
            vsTop10Rating: 1.32,
            roundSwing: 3.68,
            bigEventsRating: 1.37,
            kast: 77.4
        },
        honors: {
            first: [
                "IEM Kraków 2026",
                "PGL Cluj-Napoca 2026",
                "BLAST Open Rotterdam 2026",
                "IEM Rio 2026",
                "BLAST Rivals Fort Worth 2026",
                "StarLadder StarSeries Fall 2026",
                "ESL Pro League S24"
            ],
            second: [],
            third: [],
            mvp: [
                "IEM Kraków 2026",
                "PGL Cluj-Napoca 2026",
                "IEM Rio 2026",
                "BLAST Rivals S1 2026",
                "StarLadder StarSeries Fall 2026",
                "ESL Pro League S24"
            ],
            evp: [
                "PGL Major Singapore 2026",
                "IEM Cologne Major 2026",
                "Esports World Cup 2026",
                "BLAST Open Porto 2026",
                "BLAST Open Rotterdam 2026",
                "PGL Masters Bucharest 2026",
                "IEM Atlanta 2026"
            ]
        }
    },
    {
        rank: 8,
        id: "ropz",
        displayId: "ropz",
        realName: "Robin Kool · 爱沙尼亚",
        team: "TEAM VITALITY",
        teamAbbr: "VIT",
        photo: "assets/players/ropz.png",
        teamLogo: "assets/teams/vitality.png",
        roleTag: "LURKER",
        stats: {
            playoffsRating: 1.17,
            last3MonthsRating: 1.21,
            superEliteRating: 1.14,
            vsTop10Rating: 1.15,
            roundSwing: 1.08,
            bigEventsRating: 1.15,
            kast: 76.3
        },
        honors: {
            first: [
                "IEM Kraków 2026",
                "PGL Cluj-Napoca 2026",
                "BLAST Open Rotterdam 2026",
                "IEM Rio 2026",
                "BLAST Rivals Fort Worth 2026",
                "StarLadder StarSeries Fall 2026",
                "ESL Pro League S24"
            ],
            second: [],
            third: [],
            mvp: [
                "BLAST Open Rotterdam 2026"
            ],
            evp: [
                "ESL Pro League S24",
                "PGL Cluj-Napoca 2026",
                "BLAST Rivals S2 2026",
                "BLAST Rivals S1 2026",
                "IEM Rio 2026",
                "StarLadder StarSeries Fall 2026"
            ]
        }
    },
    {
        rank: 9,
        id: "flameZ",
        displayId: "flameZ",
        realName: "Shahar Shushan · 以色列",
        team: "TEAM VITALITY",
        teamAbbr: "VIT",
        photo: "assets/players/flamez.png",
        teamLogo: "assets/teams/vitality.png",
        roleTag: "ENTRY",
        stats: {
            playoffsRating: 1.16,
            last3MonthsRating: 1.16,
            superEliteRating: 1.13,
            vsTop10Rating: 1.13,
            roundSwing: 1.17,
            bigEventsRating: 1.16,
            kast: 75.1
        },
        honors: {
            first: [
                "IEM Kraków 2026",
                "PGL Cluj-Napoca 2026",
                "BLAST Open Rotterdam 2026",
                "IEM Rio 2026",
                "BLAST Rivals Fort Worth 2026",
                "StarLadder StarSeries Fall 2026",
                "ESL Pro League S24"
            ],
            second: [],
            third: [],
            mvp: [],
            evp: [
                "IEM Kraków 2026",
                "ESL Pro League S24",
                "BLAST Open Rotterdam 2026",
                "PGL Cluj-Napoca 2026",
                "BLAST Rivals S1 2026"
            ]
        }
    },
    {
        rank: 10,
        id: "donk",
        displayId: "donk",
        realName: "Danil Kryshkovets · 俄罗斯",
        team: "TEAM SPIRIT",
        teamAbbr: "SPIRIT",
        photo: "assets/players/donk.png",
        teamLogo: "assets/teams/spirit.png",
        roleTag: "RIFLER",
        stats: {
            playoffsRating: 1.26,
            last3MonthsRating: 1.23,
            superEliteRating: 1.32,
            vsTop10Rating: 1.29,
            roundSwing: 2.86,
            bigEventsRating: 1.35,
            kast: 76.4
        },
        honors: {
            first: [
                "Esports World Cup 2026",
                "BLAST Open Porto 2026",
                "PGL Astana 2026"
            ],
            second: [
                "BLAST Rivals Hong Kong 2026",
                "IEM Rio 2026",
                "BLAST Bounty S2 2026"
            ],
            third: [
                "IEM Kraków 2026"
            ],
            mvp: [
                "Esports World Cup 2026",
                "BLAST Open Porto 2026",
                "PGL Astana 2026"
            ],
            evp: [
                "PGL Major Singapore 2026",
                "IEM Cologne Major 2026",
                "IEM Kraków 2026",
                "ESL Pro League S24",
                "BLAST Open Rotterdam 2026",
                "BLAST Rivals S2 2026",
                "IEM Rio 2026"
            ]
        }
    },
    {
        rank: 11,
        id: "sh1ro",
        displayId: "sh1ro",
        realName: "Dmitry Sokolov · 俄罗斯",
        team: "TEAM SPIRIT",
        teamAbbr: "SPIRIT",
        photo: "assets/players/sh1ro.png",
        teamLogo: "assets/teams/spirit.png",
        roleTag: "AWPER",
        stats: {
            playoffsRating: 1.11,
            last3MonthsRating: 1.04,
            superEliteRating: 1.19,
            vsTop10Rating: 1.15,
            roundSwing: 1.32,
            bigEventsRating: 1.13,
            kast: 76.0
        },
        honors: {
            first: [
                "Esports World Cup 2026",
                "BLAST Open Porto 2026",
                "PGL Astana 2026"
            ],
            second: [
                "BLAST Rivals Hong Kong 2026",
                "IEM Rio 2026",
                "BLAST Bounty S2 2026"
            ],
            third: [
                "IEM Kraków 2026"
            ],
            mvp: [],
            evp: [
                "IEM Cologne Major 2026",
                "IEM Kraków 2026",
                "Esports World Cup 2026",
                "BLAST Open Porto 2026",
                "PGL Astana 2026"
            ]
        }
    },
    {
        rank: 12,
        id: "m0NESY",
        displayId: "m0NESY",
        realName: "Ilya Osipov · 俄罗斯",
        team: "TEAM FALCONS",
        teamAbbr: "FALCONS",
        photo: "assets/players/m0nesy.png",
        teamLogo: "assets/teams/falcons.png",
        roleTag: "AWPER",
        stats: {
            playoffsRating: 1.21,
            last3MonthsRating: 1.25,
            superEliteRating: 1.28,
            vsTop10Rating: 1.25,
            roundSwing: 3.31,
            bigEventsRating: 1.29,
            kast: 75.6
        },
        honors: {
            first: [
                "IEM Cologne Major 2026"
            ],
            second: [
                "PGL Astana 2026",
                "BLAST Bounty S1 2026",
                "CS Asia Championships 2026"
            ],
            third: [
                "IEM Rio 2026"
            ],
            mvp: [
                "IEM Cologne Major 2026"
            ],
            evp: [
                "Esports World Cup 2026",
                "BLAST Open Porto 2026",
                "ESL Pro League S24",
                "PGL Cluj-Napoca 2026",
                "BLAST Rivals S2 2026",
                "IEM Rio 2026",
                "PGL Astana 2026",
                "CS Asia Championships 2026"
            ]
        }
    },
    {
        rank: 13,
        id: "NiKo",
        displayId: "NiKo",
        realName: "Nikola Kovač · 波黑",
        team: "TEAM FALCONS",
        teamAbbr: "FALCONS",
        photo: "assets/players/niko.png",
        teamLogo: "assets/teams/falcons.png",
        roleTag: "RIFLER",
        stats: {
            playoffsRating: 1.08,
            last3MonthsRating: 1.07,
            superEliteRating: 1.14,
            vsTop10Rating: 1.07,
            roundSwing: 0.82,
            bigEventsRating: 1.11,
            kast: 73.1
        },
        honors: {
            first: [
                "IEM Cologne Major 2026"
            ],
            second: [
                "PGL Astana 2026",
                "BLAST Bounty S1 2026",
                "CS Asia Championships 2026"
            ],
            third: [
                "IEM Rio 2026"
            ],
            mvp: [
                "BLAST Bounty S1 Finals"
            ],
            evp: [
                "IEM Cologne Major 2026",
                "PGL Cluj-Napoca 2026"
            ]
        }
    },
    {
        rank: 14,
        id: "kyousuke",
        displayId: "kyousuke",
        realName: "Maksim Lukin · 俄罗斯",
        team: "TEAM FALCONS",
        teamAbbr: "FALCONS",
        photo: "assets/players/kyousuke.png",
        teamLogo: "assets/teams/falcons.png",
        roleTag: "RIFLER",
        stats: {
            playoffsRating: 1.16,
            last3MonthsRating: 1.08,
            superEliteRating: 1.15,
            vsTop10Rating: 1.12,
            roundSwing: 0.49,
            bigEventsRating: 1.13,
            kast: 73.6
        },
        honors: {
            first: [
                "IEM Cologne Major 2026"
            ],
            second: [
                "PGL Astana 2026",
                "BLAST Bounty S1 2026",
                "CS Asia Championships 2026"
            ],
            third: [
                "IEM Rio 2026"
            ],
            mvp: [],
            evp: [
                "IEM Cologne Major 2026",
                "PGL Astana 2026",
                "CS Asia Championships 2026"
            ]
        }
    },
    {
        rank: 15,
        id: "Wicadia",
        displayId: "Wicadia",
        realName: "Ali Haydar Yalçın · 土耳其",
        team: "AURORA GAMING",
        teamAbbr: "AURORA",
        photo: "assets/players/wicadia.png",
        teamLogo: "assets/teams/aurora.png",
        roleTag: "RIFLER",
        stats: {
            playoffsRating: 1.10,
            last3MonthsRating: 1.10,
            superEliteRating: 1.14,
            vsTop10Rating: 1.02,
            roundSwing: 0.69,
            bigEventsRating: 1.10,
            kast: 70.9
        },
        honors: {
            first: [],
            second: [
                "ESL Pro League S23 Finals",
                "StarLadder StarSeries Fall 2026"
            ],
            third: [
                "Thunderpick World Championship 2026"
            ],
            mvp: [],
            evp: [
                "ESL Pro League S24",
                "IEM Cologne Major 2026",
                "BLAST Open Rotterdam 2026",
                "ESL Pro League S23 Finals"
            ]
        }
    },
    {
        rank: 16,
        id: "HeavyGod",
        displayId: "HeavyGod",
        realName: "Nikita Martynenko · 以色列",
        team: "G2 ESPORTS",
        teamAbbr: "G2",
        photo: "assets/players/heavygod.png",
        teamLogo: "assets/teams/g2.png",
        roleTag: "RIFLER",
        stats: {
            playoffsRating: 1.09,
            last3MonthsRating: 1.11,
            superEliteRating: 1.21,
            vsTop10Rating: 1.10,
            roundSwing: 1.02,
            bigEventsRating: 1.15,
            kast: 74.2
        },
        honors: {
            first: [
                "Stake Ranked Episode 1"
            ],
            second: [
                "FISSURE Playground 3"
            ],
            third: [
                "PGL Major Singapore 2026"
            ],
            mvp: [],
            evp: [
                "PGL Major Singapore 2026",
                "FISSURE Playground 3",
                "IEM Cologne Major 2026"
            ]
        }
    }
];
